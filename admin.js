/* ==========================================================================
   ZhafranCreative — Admin CMS Client Application
   ========================================================================== */

(function () {
  let cmsData = null;
  let isDirty = false;

  const loginScreen = document.getElementById("loginScreen");
  const adminApp = document.getElementById("adminApp");
  const loginForm = document.getElementById("loginForm");
  const loginEmail = document.getElementById("loginEmail");
  const loginPassword = document.getElementById("loginPassword");
  const loginError = document.getElementById("loginError");
  const loginBtn = document.getElementById("loginBtn");

  const saveState = document.getElementById("saveState");
  const publishBtn = document.getElementById("publishBtn");
  const logoutBtn = document.getElementById("logoutBtn");
  const sidebar = document.getElementById("sidebar");
  const sidebarToggle = document.getElementById("sidebarToggle");
  const adminEmailDisplay = document.getElementById("adminEmailDisplay");
  const lastUpdatedDisplay = document.getElementById("lastUpdatedDisplay");
  const toastEl = document.getElementById("toast");

  const portfolioListEl = document.getElementById("portfolioList");
  const pricingListEl = document.getElementById("pricingList");
  const testiListEl = document.getElementById("testiList");
  const faqListEl = document.getElementById("faqList");

  let toastTimer = null;
  function showToast(msg, isError = false) {
    toastEl.textContent = msg;
    toastEl.classList.toggle("is-error", isError);
    toastEl.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("is-visible"), 3400);
  }

  function setDirty(dirty) {
    isDirty = dirty;
    saveState.textContent = dirty ? "Belum disimpan" : "Tersimpan";
    saveState.classList.toggle("is-dirty", dirty);
  }

  function getByPath(obj, pathStr) {
    return pathStr.split(".").reduce((acc, k) => (acc ? acc[k] : undefined), obj);
  }

  function setByPath(obj, pathStr, val) {
    const keys = pathStr.split(".");
    let cur = obj;
    for (let i = 0; i < keys.length - 1; i++) {
      if (!cur[keys[i]]) cur[keys[i]] = {};
      cur = cur[keys[i]];
    }
    cur[keys[keys.length - 1]] = val;
  }

  function esc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /* ------------------------------------------------------------------------
     Image Upload Helper (compresses large images client-side before upload)
     ------------------------------------------------------------------------ */
  async function compressImageIfNeeded(file) {
    if (file.size <= 1200 * 1024) return file;
    return new Promise((resolve) => {
      const img = new Image();
      const url = URL.createObjectURL(file);
      img.onload = () => {
        URL.revokeObjectURL(url);
        const maxDim = 1600;
        let { width, height } = img;
        if (width > maxDim || height > maxDim) {
          const ratio = Math.min(maxDim / width, maxDim / height);
          width = Math.round(width * ratio);
          height = Math.round(height * ratio);
        }
        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, width, height);
        canvas.toBlob(
          (blob) => {
            if (!blob) return resolve(file);
            resolve(new File([blob], file.name.replace(/\.[^.]+$/, ".jpg"), { type: "image/jpeg" }));
          },
          "image/jpeg",
          0.84
        );
      };
      img.onerror = () => {
        URL.revokeObjectURL(url);
        resolve(file);
      };
      img.src = url;
    });
  }

  async function uploadImageFile(file) {
    const readyFile = await compressImageIfNeeded(file);
    const res = await fetch("/api/upload", {
      method: "POST",
      headers: {
        "Content-Type": readyFile.type || "image/jpeg",
        "X-File-Name": encodeURIComponent(readyFile.name || "photo.jpg"),
      },
      body: readyFile,
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      throw new Error(data.error || "Gagal upload gambar.");
    }
    return data.url;
  }

  /* ------------------------------------------------------------------------
     Auth Flow
     ------------------------------------------------------------------------ */
  async function checkAuth() {
    try {
      const res = await fetch("/api/auth", { cache: "no-store" });
      const data = await res.json();
      if (data.authenticated) {
        adminEmailDisplay.textContent = data.email || "lbkexperiment@gmail.com";
        await loadContent();
        loginScreen.classList.add("is-hidden");
        adminApp.classList.remove("is-hidden");
      } else {
        loginScreen.classList.remove("is-hidden");
        adminApp.classList.add("is-hidden");
      }
    } catch {
      loginScreen.classList.remove("is-hidden");
      adminApp.classList.add("is-hidden");
    }
  }

  loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    loginError.textContent = "";
    loginBtn.disabled = true;
    loginBtn.textContent = "Memeriksa...";
    try {
      const res = await fetch("/api/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: loginEmail.value.trim(),
          password: loginPassword.value,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        loginError.textContent = data.error || "Login gagal.";
        return;
      }
      adminEmailDisplay.textContent = data.email;
      await loadContent();
      loginScreen.classList.add("is-hidden");
      adminApp.classList.remove("is-hidden");
      showToast("Berhasil masuk ke Panel CMS!");
    } catch {
      loginError.textContent = "Tidak dapat terhubung ke server.";
    } finally {
      loginBtn.disabled = false;
      loginBtn.textContent = "Masuk ke Panel CMS";
    }
  });

  logoutBtn.addEventListener("click", async () => {
    await fetch("/api/auth", { method: "DELETE" });
    adminApp.classList.add("is-hidden");
    loginScreen.classList.remove("is-hidden");
    loginPassword.value = "";
    showToast("Anda telah keluar.");
  });

  /* ------------------------------------------------------------------------
     Load & Render CMS Content
     ------------------------------------------------------------------------ */
  async function loadContent() {
    const res = await fetch("/api/content", { cache: "no-store" });
    if (!res.ok) throw new Error("Gagal memuat konten CMS.");
    cmsData = await res.json();
    renderAll();
    setDirty(false);
  }

  function renderAll() {
    document.querySelectorAll("[data-bind]").forEach((el) => {
      const path = el.getAttribute("data-bind");
      const val = getByPath(cmsData, path);
      el.value = val ?? "";
    });

    document.getElementById("heroPreviewImg").src = cmsData.hero.mockupImage || "";
    document.getElementById("founderPreviewImg").src = cmsData.founder.photo || "";

    if (cmsData.updatedAt) {
      const dt = new Date(cmsData.updatedAt);
      lastUpdatedDisplay.textContent = `Diperbarui: ${dt.toLocaleString("id-ID")}`;
    }

    renderPortfolioList();
    renderPricingList();
    renderTestiList();
    renderFaqList();
    updateCounts();
  }

  function updateCounts() {
    document.getElementById("portfolioCount").textContent = (cmsData.portfolio?.items || []).length;
    document.getElementById("pricingCount").textContent = (cmsData.pricing || []).length;
    document.getElementById("testiCount").textContent = (cmsData.testimonials?.items || []).length;
    document.getElementById("faqCount").textContent = (cmsData.faq || []).length;
  }

  /* Bind static fields */
  document.querySelectorAll("[data-bind]").forEach((el) => {
    el.addEventListener("input", () => {
      const path = el.getAttribute("data-bind");
      const val = el.type === "number" ? Number(el.value || 0) : el.value;
      setByPath(cmsData, path, val);
      if (path === "hero.mockupImage") document.getElementById("heroPreviewImg").src = val;
      if (path === "founder.photo") document.getElementById("founderPreviewImg").src = val;
      setDirty(true);
    });
  });

  /* Static upload buttons (Hero & Founder) */
  document.querySelectorAll("input[data-upload-target]").forEach((input) => {
    input.addEventListener("change", async () => {
      const file = input.files?.[0];
      if (!file) return;
      showToast("Mengunggah gambar...");
      try {
        const url = await uploadImageFile(file);
        const targetPath = input.getAttribute("data-upload-target");
        const previewId = input.getAttribute("data-preview");
        setByPath(cmsData, targetPath, url);
        const boundInput = document.querySelector(`[data-bind="${targetPath}"]`);
        if (boundInput) boundInput.value = url;
        if (previewId) document.getElementById(previewId).src = url;
        setDirty(true);
        showToast("Gambar berhasil diunggah! Klik Simpan & Publikasikan.");
      } catch (err) {
        showToast(err.message, true);
      } finally {
        input.value = "";
      }
    });
  });

  /* ------------------------------------------------------------------------
     Portfolio CRUD
     ------------------------------------------------------------------------ */
  function renderPortfolioList() {
    const items = cmsData.portfolio?.items || [];
    portfolioListEl.innerHTML = items
      .map(
        (item, idx) => `
      <div class="repeat-card" data-idx="${idx}">
        <div class="repeat-card__header">
          <div class="repeat-card__title-wrap">
            <img src="${esc(item.img)}" alt="${esc(item.title)}" class="repeat-card__mini-thumb" />
            <div>
              <div class="repeat-card__title">${idx + 1}. ${esc(item.title || "Villa Baru")}</div>
              <div class="repeat-card__sub">${esc(item.domain)} &middot; ${esc(item.categoryLabel)}</div>
            </div>
          </div>
          <div class="repeat-card__tools">
            <button type="button" class="btn--icon" data-action="up" title="Geser naik">&#8593;</button>
            <button type="button" class="btn--icon" data-action="down" title="Geser turun">&#8595;</button>
            <button type="button" class="btn--icon" data-action="delete" title="Hapus" style="color:#f3a195;">Hapus</button>
          </div>
        </div>
        <div class="repeat-card__body grid-2">
          <div class="field">
            <label>Nama Villa / Proyek</label>
            <input type="text" data-pf="title" value="${esc(item.title)}" />
          </div>
          <div class="field">
            <label>Domain Tampilan (mis. gabbarvilla.my.id)</label>
            <input type="text" data-pf="domain" value="${esc(item.domain)}" />
          </div>
          <div class="field">
            <label>URL Website Live (https://...)</label>
            <input type="url" data-pf="url" value="${esc(item.url)}" />
          </div>
          <div class="field">
            <label>Kategori Filter</label>
            <select data-pf="category">
              <option value="sembalun" ${item.category === "sembalun" ? "selected" : ""}>Villa Sembalun</option>
              <option value="private" ${item.category === "private" ? "selected" : ""}>Private Villa</option>
              <option value="bungalow" ${item.category === "bungalow" ? "selected" : ""}>Bungalow</option>
            </select>
          </div>
          <div class="field field--full">
            <label>Foto Thumbnail</label>
            <div class="image-picker">
              <img src="${esc(item.img)}" alt="" class="image-picker__thumb" data-pf-preview />
              <div class="image-picker__controls">
                <input type="text" data-pf="img" value="${esc(item.img)}" />
                <label class="btn btn--outline-gold btn--sm upload-label">
                  Upload Foto
                  <input type="file" accept="image/*" class="hidden-file" data-pf-upload />
                </label>
              </div>
            </div>
          </div>
          <div class="field field--full">
            <label>Deskripsi Singkat</label>
            <textarea rows="2" data-pf="desc">${esc(item.desc)}</textarea>
          </div>
          <div class="field">
            <label>Tags (pisahkan koma)</label>
            <input type="text" data-pf="tags" value="${esc((item.tags || []).join(", "))}" />
          </div>
          <div class="field">
            <label>Label Badge di Foto</label>
            <input type="text" data-pf="categoryLabel" value="${esc(item.categoryLabel)}" />
          </div>
          <div class="field field--full">
            <label>Poin Detail Modal (1 baris = 1 poin)</label>
            <textarea rows="3" data-pf="highlights">${esc((item.highlights || []).join("\n"))}</textarea>
          </div>
        </div>
      </div>`
      )
      .join("");

    portfolioListEl.querySelectorAll(".repeat-card").forEach((card) => {
      const idx = Number(card.dataset.idx);
      const item = items[idx];

      card.querySelectorAll("[data-pf]").forEach((input) => {
        input.addEventListener("input", () => {
          const field = input.getAttribute("data-pf");
          if (field === "tags") {
            item.tags = input.value.split(",").map((s) => s.trim()).filter(Boolean);
          } else if (field === "highlights") {
            item.highlights = input.value.split("\n").map((s) => s.trim()).filter(Boolean);
          } else {
            item[field] = input.value;
            if (field === "category") {
              const labelMap = { sembalun: "Villa Sembalun", private: "Private Villa", bungalow: "Bungalow" };
              item.categoryLabel = labelMap[input.value] || item.categoryLabel;
              card.querySelector('[data-pf="categoryLabel"]').value = item.categoryLabel;
            }
          }
          if (field === "title") {
            card.querySelector(".repeat-card__title").textContent = `${idx + 1}. ${item.title || "Villa Baru"}`;
          }
          if (field === "domain" || field === "categoryLabel") {
            card.querySelector(".repeat-card__sub").textContent = `${item.domain} · ${item.categoryLabel}`;
          }
          if (field === "img") {
            card.querySelector("[data-pf-preview]").src = item.img;
            card.querySelector(".repeat-card__mini-thumb").src = item.img;
          }
          setDirty(true);
        });
      });

      const uploadInput = card.querySelector("[data-pf-upload]");
      uploadInput.addEventListener("change", async () => {
        const file = uploadInput.files?.[0];
        if (!file) return;
        showToast("Mengunggah foto portfolio...");
        try {
          const url = await uploadImageFile(file);
          item.img = url;
          card.querySelector('[data-pf="img"]').value = url;
          card.querySelector("[data-pf-preview]").src = url;
          card.querySelector(".repeat-card__mini-thumb").src = url;
          setDirty(true);
          showToast("Foto berhasil diunggah!");
        } catch (err) {
          showToast(err.message, true);
        } finally {
          uploadInput.value = "";
        }
      });

      card.querySelector('[data-action="up"]').addEventListener("click", () => {
        if (idx === 0) return;
        [items[idx - 1], items[idx]] = [items[idx], items[idx - 1]];
        setDirty(true);
        renderPortfolioList();
      });

      card.querySelector('[data-action="down"]').addEventListener("click", () => {
        if (idx >= items.length - 1) return;
        [items[idx + 1], items[idx]] = [items[idx], items[idx + 1]];
        setDirty(true);
        renderPortfolioList();
      });

      card.querySelector('[data-action="delete"]').addEventListener("click", () => {
        if (!confirm(`Hapus portfolio "${item.title}"?`)) return;
        items.splice(idx, 1);
        setDirty(true);
        renderPortfolioList();
        updateCounts();
      });
    });
  }

  document.getElementById("addPortfolioBtn").addEventListener("click", () => {
    cmsData.portfolio.items.unshift({
      id: `villa-${Date.now().toString(36)}`,
      title: "Villa Baru",
      domain: "namavilla.my.id",
      url: "https://",
      category: "sembalun",
      categoryLabel: "Villa Sembalun",
      img: "assets/portfolio-gabbar.jpg",
      desc: "Website direct booking elegan tanpa komisi OTA dengan integrasi WhatsApp.",
      tags: ["Direct Booking", "WhatsApp CTA"],
      highlights: [
        "Desain responsif & cepat di HP maupun laptop",
        "Booking langsung ke WhatsApp tanpa potongan komisi OTA",
      ],
    });
    setDirty(true);
    renderPortfolioList();
    updateCounts();
    showToast("Portfolio baru ditambahkan di urutan paling atas.");
  });

  /* ------------------------------------------------------------------------
     Pricing CRUD
     ------------------------------------------------------------------------ */
  function renderPricingList() {
    const items = cmsData.pricing || [];
    pricingListEl.innerHTML = items
      .map(
        (pkg, idx) => `
      <div class="repeat-card" data-idx="${idx}">
        <div class="repeat-card__header">
          <div>
            <div class="repeat-card__title">${esc(pkg.name || "Paket Baru")}</div>
            <div class="repeat-card__sub">${esc(pkg.price)} ${esc(pkg.period)}</div>
          </div>
          <div class="repeat-card__tools">
            <button type="button" class="btn--icon" data-action="delete" style="color:#f3a195;">Hapus</button>
          </div>
        </div>
        <div class="repeat-card__body grid-2">
          <div class="field">
            <label>Nama Paket</label>
            <input type="text" data-pk="name" value="${esc(pkg.name)}" />
          </div>
          <div class="field">
            <label>Harga (mis. Rp1.499.000)</label>
            <input type="text" data-pk="price" value="${esc(pkg.price)}" />
          </div>
          <div class="field">
            <label>Keterangan Periode (mis. / tahun pertama)</label>
            <input type="text" data-pk="period" value="${esc(pkg.period)}" />
          </div>
          <div class="field">
            <label>Teks Tombol CTA</label>
            <input type="text" data-pk="ctaText" value="${esc(pkg.ctaText)}" />
          </div>
          <div class="field field--full">
            <label>Cocok Untuk (Subjudul Paket)</label>
            <input type="text" data-pk="for" value="${esc(pkg.for)}" />
          </div>
          <div class="field">
            <label>Badge Populer (opsional)</label>
            <input type="text" data-pk="badge" value="${esc(pkg.badge)}" placeholder="Paling Populer" />
          </div>
          <div class="field">
            <label>Highlight Kartu?</label>
            <label class="checkbox-row">
              <input type="checkbox" data-pk="featured" ${pkg.featured ? "checked" : ""} />
              <span>Tampilkan border emas unggulan</span>
            </label>
          </div>
          <div class="field field--full">
            <label>Daftar Fitur (1 baris = 1 fitur)</label>
            <textarea rows="5" data-pk="features">${esc((pkg.features || []).join("\n"))}</textarea>
          </div>
        </div>
      </div>`
      )
      .join("");

    pricingListEl.querySelectorAll(".repeat-card").forEach((card) => {
      const idx = Number(card.dataset.idx);
      const pkg = items[idx];

      card.querySelectorAll("[data-pk]").forEach((input) => {
        const eventName = input.type === "checkbox" ? "change" : "input";
        input.addEventListener(eventName, () => {
          const field = input.getAttribute("data-pk");
          if (field === "featured") {
            pkg.featured = input.checked;
          } else if (field === "features") {
            pkg.features = input.value.split("\n").map((s) => s.trim()).filter(Boolean);
          } else {
            pkg[field] = input.value;
          }
          if (field === "name") card.querySelector(".repeat-card__title").textContent = pkg.name || "Paket";
          if (field === "price" || field === "period") {
            card.querySelector(".repeat-card__sub").textContent = `${pkg.price} ${pkg.period}`;
          }
          setDirty(true);
        });
      });

      card.querySelector('[data-action="delete"]').addEventListener("click", () => {
        if (!confirm(`Hapus paket "${pkg.name}"?`)) return;
        items.splice(idx, 1);
        setDirty(true);
        renderPricingList();
        updateCounts();
      });
    });
  }

  document.getElementById("addPricingBtn").addEventListener("click", () => {
    cmsData.pricing.push({
      id: `pkg-${Date.now().toString(36)}`,
      name: "Paket Baru",
      for: "Cocok untuk kebutuhan villa Anda.",
      price: "Rp1.999.000",
      period: "/ tahun pertama",
      featured: false,
      badge: "",
      ctaText: "Pilih Paket Ini",
      features: ["Desain responsif mobile & desktop", "Booking langsung via WhatsApp"],
    });
    setDirty(true);
    renderPricingList();
    updateCounts();
  });

  /* ------------------------------------------------------------------------
     WhatsApp Testimonials CRUD
     ------------------------------------------------------------------------ */
  function renderTestiList() {
    if (!cmsData.testimonials) {
      cmsData.testimonials = { title1: "Testimoni Asli dari", title2: "Chat WhatsApp Klien", items: [] };
    }
    const items = cmsData.testimonials.items || [];
    testiListEl.innerHTML = items
      .map(
        (t, idx) => `
      <div class="repeat-card" data-idx="${idx}">
        <div class="repeat-card__header">
          <div class="repeat-card__title-wrap">
            ${t.image ? `<img src="${esc(t.image)}" alt="" class="repeat-card__mini-thumb" />` : ""}
            <div>
              <div class="repeat-card__title">${idx + 1}. ${esc(t.name || "Klien")}</div>
              <div class="repeat-card__sub">${t.image ? "Mode Screenshot Asli" : "Mode Chat WA Otomatis"}</div>
            </div>
          </div>
          <div class="repeat-card__tools">
            <button type="button" class="btn--icon" data-action="up">&#8593;</button>
            <button type="button" class="btn--icon" data-action="down">&#8595;</button>
            <button type="button" class="btn--icon" data-action="delete" style="color:#f3a195;">Hapus</button>
          </div>
        </div>
        <div class="repeat-card__body grid-2">
          <div class="field field--full">
            <label>Nama Klien / Nama Villa</label>
            <input type="text" data-ts="name" value="${esc(t.name)}" />
          </div>
          <div class="field field--full">
            <label>Screenshot Chat WA Asli (Opsional — jika diisi, gambar ini yang ditampilkan)</label>
            <div class="image-picker">
              ${t.image ? `<img src="${esc(t.image)}" alt="" class="image-picker__thumb image-picker__thumb--portrait" data-ts-preview />` : `<div class="image-picker__thumb" style="display:flex;align-items:center;justify-content:center;font-size:0.75rem;color:#8fa699;" data-ts-preview-empty>Belum ada screenshot</div>`}
              <div class="image-picker__controls">
                <input type="text" data-ts="image" value="${esc(t.image || "")}" placeholder="Kosongkan untuk tampilan chat otomatis, atau upload screenshot WA..." />
                <div style="display:flex;gap:8px;flex-wrap:wrap;">
                  <label class="btn btn--outline-gold btn--sm upload-label">
                    Upload Screenshot WA
                    <input type="file" accept="image/*" class="hidden-file" data-ts-upload />
                  </label>
                  ${t.image ? `<button type="button" class="btn btn--danger-outline btn--sm" data-ts-clear>Hapus Gambar</button>` : ""}
                </div>
              </div>
            </div>
          </div>
          <div class="field field--full">
            <label>Pesan Utama Testimoni Klien (Sorotan Emas — dipakai jika tidak upload screenshot)</label>
            <textarea rows="3" data-ts="replyMsg">${esc(t.replyMsg || "")}</textarea>
          </div>
          <div class="field">
            <label>Pesan Pembuka Anda (Bubble Hijau Atas)</label>
            <textarea rows="2" data-ts="promptMsg">${esc(t.promptMsg || "")}</textarea>
          </div>
          <div class="field">
            <label>Balasan Penutup Anda (Bubble Hijau Bawah)</label>
            <textarea rows="2" data-ts="thanksMsg">${esc(t.thanksMsg || "")}</textarea>
          </div>
        </div>
      </div>`
      )
      .join("");

    testiListEl.querySelectorAll(".repeat-card").forEach((card) => {
      const idx = Number(card.dataset.idx);
      const item = items[idx];

      card.querySelectorAll("[data-ts]").forEach((input) => {
        input.addEventListener("input", () => {
          const field = input.getAttribute("data-ts");
          item[field] = input.value;
          if (field === "name") {
            card.querySelector(".repeat-card__title").textContent = `${idx + 1}. ${item.name || "Klien"}`;
          }
          setDirty(true);
        });
      });

      const uploadInput = card.querySelector("[data-ts-upload]");
      uploadInput.addEventListener("change", async () => {
        const file = uploadInput.files?.[0];
        if (!file) return;
        showToast("Mengunggah screenshot WhatsApp...");
        try {
          const url = await uploadImageFile(file);
          item.image = url;
          setDirty(true);
          renderTestiList();
          showToast("Screenshot WA berhasil diunggah! Klik Simpan & Publikasikan.");
        } catch (err) {
          showToast(err.message, true);
        } finally {
          uploadInput.value = "";
        }
      });

      const clearBtn = card.querySelector("[data-ts-clear]");
      if (clearBtn) {
        clearBtn.addEventListener("click", () => {
          item.image = "";
          setDirty(true);
          renderTestiList();
        });
      }

      card.querySelector('[data-action="up"]').addEventListener("click", () => {
        if (idx === 0) return;
        [items[idx - 1], items[idx]] = [items[idx], items[idx - 1]];
        setDirty(true);
        renderTestiList();
      });

      card.querySelector('[data-action="down"]').addEventListener("click", () => {
        if (idx >= items.length - 1) return;
        [items[idx + 1], items[idx]] = [items[idx], items[idx + 1]];
        setDirty(true);
        renderTestiList();
      });

      card.querySelector('[data-action="delete"]').addEventListener("click", () => {
        if (!confirm(`Hapus testimoni "${item.name}"?`)) return;
        items.splice(idx, 1);
        setDirty(true);
        renderTestiList();
        updateCounts();
      });
    });
  }

  document.getElementById("addTestiBtn").addEventListener("click", () => {
    if (!cmsData.testimonials) {
      cmsData.testimonials = { title1: "Testimoni Asli dari", title2: "Chat WhatsApp Klien", items: [] };
    }
    cmsData.testimonials.items.push({
      id: `t-${Date.now().toString(36)}`,
      name: "Nama Klien / Villa",
      image: "",
      promptMsg: "Boleh minta sedikit testimoni untuk website barunya ya Pak/Bu? 🙏",
      time1: "10:15 ✓✓",
      replyMsg: "Hasil websitenya sangat memuaskan, rapi, dan mempermudah tamu booking langsung via WhatsApp!",
      time2: "10:22",
      thanksMsg: "Terima kasih banyak atas testimoninya 🙏😊",
      time3: "10:23 ✓✓",
    });
    setDirty(true);
    renderTestiList();
    updateCounts();
    showToast("Kartu testimoni baru ditambahkan.");
  });

  /* ------------------------------------------------------------------------
     FAQ CRUD
     ------------------------------------------------------------------------ */
  function renderFaqList() {
    const items = cmsData.faq || [];
    faqListEl.innerHTML = items
      .map(
        (faq, idx) => `
      <div class="repeat-card" data-idx="${idx}">
        <div class="repeat-card__header">
          <div class="repeat-card__title">FAQ #${idx + 1}</div>
          <div class="repeat-card__tools">
            <button type="button" class="btn--icon" data-action="up">&#8593;</button>
            <button type="button" class="btn--icon" data-action="down">&#8595;</button>
            <button type="button" class="btn--icon" data-action="delete" style="color:#f3a195;">Hapus</button>
          </div>
        </div>
        <div class="repeat-card__body" style="display:flex;flex-direction:column;gap:14px;">
          <div class="field">
            <label>Pertanyaan</label>
            <input type="text" data-fq="q" value="${esc(faq.q)}" />
          </div>
          <div class="field">
            <label>Jawaban</label>
            <textarea rows="3" data-fq="a">${esc(faq.a)}</textarea>
          </div>
        </div>
      </div>`
      )
      .join("");

    faqListEl.querySelectorAll(".repeat-card").forEach((card) => {
      const idx = Number(card.dataset.idx);
      const faq = items[idx];

      card.querySelectorAll("[data-fq]").forEach((input) => {
        input.addEventListener("input", () => {
          faq[input.getAttribute("data-fq")] = input.value;
          setDirty(true);
        });
      });

      card.querySelector('[data-action="up"]').addEventListener("click", () => {
        if (idx === 0) return;
        [items[idx - 1], items[idx]] = [items[idx], items[idx - 1]];
        setDirty(true);
        renderFaqList();
      });

      card.querySelector('[data-action="down"]').addEventListener("click", () => {
        if (idx >= items.length - 1) return;
        [items[idx + 1], items[idx]] = [items[idx], items[idx + 1]];
        setDirty(true);
        renderFaqList();
      });

      card.querySelector('[data-action="delete"]').addEventListener("click", () => {
        if (!confirm("Hapus pertanyaan FAQ ini?")) return;
        items.splice(idx, 1);
        setDirty(true);
        renderFaqList();
        updateCounts();
      });
    });
  }

  document.getElementById("addFaqBtn").addEventListener("click", () => {
    cmsData.faq.push({
      q: "Pertanyaan baru?",
      a: "Tulis jawaban lengkap di sini.",
    });
    setDirty(true);
    renderFaqList();
    updateCounts();
  });

  /* ------------------------------------------------------------------------
     Publish / Save to Neon Postgres via /api/content
     ------------------------------------------------------------------------ */
  publishBtn.addEventListener("click", async () => {
    publishBtn.disabled = true;
    publishBtn.textContent = "Menyimpan...";
    try {
      const res = await fetch("/api/content", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(cmsData),
      });
      const data = await res.json().catch(() => ({}));
      if (res.status === 401) {
        showToast("Sesi berakhir, silakan login ulang.", true);
        adminApp.classList.add("is-hidden");
        loginScreen.classList.remove("is-hidden");
        return;
      }
      if (!res.ok) {
        throw new Error(data.error || "Gagal menyimpan.");
      }
      cmsData.updatedAt = data.updatedAt;
      lastUpdatedDisplay.textContent = `Diperbarui: ${new Date(data.updatedAt).toLocaleString("id-ID")}`;
      setDirty(false);
      showToast("Berhasil disimpan & langsung live di website!");
    } catch (err) {
      showToast(err.message, true);
    } finally {
      publishBtn.disabled = false;
      publishBtn.textContent = "Simpan & Publikasikan";
    }
  });

  /* ------------------------------------------------------------------------
     Backup Export / Import / Reset
     ------------------------------------------------------------------------ */
  document.getElementById("exportJsonBtn").addEventListener("click", () => {
    const blob = new Blob([JSON.stringify(cmsData, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `zhafran-creative-cms-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(a.href);
  });

  document.getElementById("importJsonInput").addEventListener("change", async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const parsed = JSON.parse(await file.text());
      if (!parsed.general || !parsed.hero) throw new Error("Format JSON tidak sesuai.");
      cmsData = parsed;
      renderAll();
      setDirty(true);
      showToast("JSON berhasil diimpor! Klik Simpan & Publikasikan untuk menayangkan.");
    } catch (err) {
      showToast(err.message, true);
    } finally {
      e.target.value = "";
    }
  });

  document.getElementById("resetDefaultBtn").addEventListener("click", async () => {
    if (!confirm("Kembalikan seluruh konten ke versi bawaan awal?")) return;
    try {
      const res = await fetch("/data/default-content.json", { cache: "no-store" });
      cmsData = await res.json();
      renderAll();
      setDirty(true);
      showToast("Konten dikembalikan ke default. Klik Simpan & Publikasikan untuk menerapkan.");
    } catch {
      showToast("Gagal memuat data default.", true);
    }
  });

  /* ------------------------------------------------------------------------
     Navigation Tabs & Mobile Drawer
     ------------------------------------------------------------------------ */
  document.querySelectorAll(".sidebar__item").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".sidebar__item").forEach((b) => b.classList.remove("is-active"));
      document.querySelectorAll(".panel").forEach((p) => p.classList.remove("is-active"));
      btn.classList.add("is-active");
      document.getElementById(`tab-${btn.dataset.tab}`).classList.add("is-active");
      sidebar.classList.remove("is-open");
    });
  });

  sidebarToggle.addEventListener("click", () => {
    sidebar.classList.toggle("is-open");
  });

  window.addEventListener("beforeunload", (e) => {
    if (isDirty) {
      e.preventDefault();
      e.returnValue = "";
    }
  });

  checkAuth();
})();
