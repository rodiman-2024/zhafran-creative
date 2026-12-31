/* ==========================================================================
   ZhafranCreative — Interactive Behaviors, Calculator, Modal & Bilingual i18n
   ========================================================================== */

(function () {
  let WA_NUMBER = "6285801112024";

  /* ------------------------------------------------------------------------
     1. Sticky Navbar & Mobile Menu
     ------------------------------------------------------------------------ */
  const navbar = document.getElementById("navbar");
  const hamburgerBtn = document.getElementById("hamburgerBtn");
  const mobileMenu = document.getElementById("mobileMenu");

  function handleScroll() {
    if (window.scrollY > 24) {
      navbar.classList.add("is-scrolled");
    } else {
      navbar.classList.remove("is-scrolled");
    }
  }
  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();

  hamburgerBtn.addEventListener("click", () => {
    const isOpen = hamburgerBtn.classList.toggle("is-open");
    mobileMenu.classList.toggle("is-open", isOpen);
    hamburgerBtn.setAttribute("aria-expanded", String(isOpen));
  });

  mobileMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      hamburgerBtn.classList.remove("is-open");
      mobileMenu.classList.remove("is-open");
      hamburgerBtn.setAttribute("aria-expanded", "false");
    });
  });

  /* ------------------------------------------------------------------------
     2. Interactive Hero Villa Booking Mockup
     ------------------------------------------------------------------------ */
  const checkinOptions = ["12 Jan", "18 Jan", "24 Jan", "2 Feb"];
  const nightsOptions = [2, 3, 4, 5];
  const guestOptions = [2, 3, 4, 6];
  let NIGHTLY_RATE = 1200000;

  let checkinIdx = 0;
  let nightsIdx = 0;
  let guestIdx = 0;
  let currentLang = "id";

  const checkinVal = document.getElementById("checkinVal");
  const checkoutVal = document.getElementById("checkoutVal");
  const guestsVal = document.getElementById("guestsVal");
  const mockupFeedback = document.getElementById("mockupFeedback");

  function formatRupiah(num) {
    return "Rp" + num.toLocaleString("id-ID");
  }

  function computeCheckout(checkinStr, nights) {
    const [dayStr, month] = checkinStr.split(" ");
    const checkoutDay = parseInt(dayStr, 10) + nights;
    return `${checkoutDay} ${month}`;
  }

  function renderMockupState() {
    const checkin = checkinOptions[checkinIdx];
    const nights = nightsOptions[nightsIdx];
    const guests = guestOptions[guestIdx];
    checkinVal.textContent = checkin;
    checkoutVal.textContent = computeCheckout(checkin, nights);
    guestsVal.textContent = currentLang === "id" ? `${guests} orang` : `${guests} guests`;
  }

  document.getElementById("checkinField").addEventListener("click", () => {
    checkinIdx = (checkinIdx + 1) % checkinOptions.length;
    renderMockupState();
    mockupFeedback.classList.remove("is-visible");
  });

  document.getElementById("checkoutField").addEventListener("click", () => {
    nightsIdx = (nightsIdx + 1) % nightsOptions.length;
    renderMockupState();
    mockupFeedback.classList.remove("is-visible");
  });

  document.getElementById("guestsField").addEventListener("click", () => {
    guestIdx = (guestIdx + 1) % guestOptions.length;
    renderMockupState();
    mockupFeedback.classList.remove("is-visible");
  });

  document.getElementById("mockupBookBtn").addEventListener("click", () => {
    const checkin = checkinOptions[checkinIdx];
    const nights = nightsOptions[nightsIdx];
    const checkout = computeCheckout(checkin, nights);
    const guests = guestOptions[guestIdx];
    const total = formatRupiah(nights * NIGHTLY_RATE);

    if (currentLang === "id") {
      mockupFeedback.innerHTML = `<strong>Simulasi Booking Berhasil!</strong> ${nights} malam (${checkin} – ${checkout}) &middot; ${guests} orang &middot; Estimasi <strong>${total}</strong> (0% komisi OTA) langsung terkirim ke WhatsApp pemilik villa.`;
    } else {
      mockupFeedback.innerHTML = `<strong>Booking Preview Ready!</strong> ${nights} nights (${checkin} – ${checkout}) &middot; ${guests} guests &middot; Total <strong>${total}</strong> (0% OTA commission) sent straight to the villa owner's WhatsApp.`;
    }
    mockupFeedback.classList.add("is-visible");
  });

  /* ------------------------------------------------------------------------
     3. Commission Savings Calculator
     ------------------------------------------------------------------------ */
  const revenueSlider = document.getElementById("revenueSlider");
  const monthlyRevenueDisplay = document.getElementById("monthlyRevenueDisplay");
  const otaLossDisplay = document.getElementById("otaLossDisplay");
  const directSaveDisplay = document.getElementById("directSaveDisplay");

  function updateCalculator() {
    const monthlyMillion = parseInt(revenueSlider.value, 10);
    const monthlyRp = monthlyMillion * 1000000;
    const yearlyOtaCommission = Math.round(monthlyRp * 12 * 0.18);

    monthlyRevenueDisplay.textContent = formatRupiah(monthlyRp);
    otaLossDisplay.textContent = formatRupiah(yearlyOtaCommission);
    const suffix = currentLang === "id" ? "/ tahun" : "/ year";
    directSaveDisplay.textContent = `+${formatRupiah(yearlyOtaCommission)} ${suffix}`;
  }

  revenueSlider.addEventListener("input", updateCalculator);
  updateCalculator();

  /* ------------------------------------------------------------------------
     4. Portfolio Category Filter & Preview Modal
     ------------------------------------------------------------------------ */
  const filterBtns = document.querySelectorAll(".filter-btn");
  const portfolioCards = document.querySelectorAll(".portfolio-card");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      const filter = btn.dataset.filter;

      portfolioCards.forEach((card) => {
        const match = filter === "all" || card.dataset.category === filter;
        card.classList.toggle("is-hidden", !match);
      });
    });
  });

  const projectData = {
    gabbar: {
      domain: "gabbarvilla.my.id",
      url: "https://www.gabbarvilla.my.id/",
      title: "Gabbar Villa",
      img: "assets/portfolio-gabbar.jpg",
      desc: {
        id: "Website direct booking untuk Gabbar Villa dengan tampilan modern-elegan, galeri fasilitas lengkap, dan tombol reservasi langsung ke WhatsApp pemilik villa.",
        en: "Direct-booking website for Gabbar Villa featuring an elegant modern layout, full amenity gallery, and instant WhatsApp reservations."
      },
      highlights: {
        id: [
          "Tampilan mobile-first yang ringan & cepat dibuka dari iklan maupun Google",
          "Ringkasan kamar, fasilitas, dan lokasi yang jelas tanpa tamu banyak tanya",
          "Tombol booking langsung ke WhatsApp tanpa potongan komisi OTA",
          "Domain resmi gabbarvilla.my.id dengan sertifikat SSL aman"
        ],
        en: [
          "Fast mobile-first layout built for social media and Google visitors",
          "Clear room, amenity, and location highlights to boost guest confidence",
          "Direct WhatsApp reservation flow with zero OTA commissions",
          "Live on gabbarvilla.my.id with full HTTPS security"
        ]
      }
    },
    miradarma: {
      domain: "villamiradarma.my.id",
      url: "https://www.villamiradarma.my.id/",
      title: "Villa Miradarma",
      img: "assets/portfolio-miradarma.jpg",
      desc: {
        id: "Landing page ramah keluarga untuk Villa Miradarma yang menonjolkan kenyamanan properti, rincian kapasitas tamu, dan akses booking langsung.",
        en: "Family-friendly landing page for Villa Miradarma showcasing property comfort, guest capacity details, and frictionless direct booking."
      },
      highlights: {
        id: [
          "Presentasi visual properti yang rapi & terpercaya",
          "Informasi tarif, fasilitas utama, dan peta lokasi terintegrasi",
          "Alur pemesanan langsung via WhatsApp dalam 1 klik",
          "Siap dibagikan di bio Instagram, Google Maps, dan status WhatsApp"
        ],
        en: [
          "Clean, trustworthy editorial presentation of the villa",
          "Integrated rates, key amenities, and map directions",
          "One-click direct booking via WhatsApp",
          "Ready to share on Instagram bio, Google Maps, and WhatsApp"
        ]
      }
    },
    griliya: {
      domain: "vilagriliyasm.my.id",
      url: "https://www.vilagriliyasm.my.id/",
      title: "Vila Griliya SM",
      img: "assets/portfolio-griliya.jpg",
      desc: {
        id: "Website konsep modern dan bersih untuk Vila Griliya SM yang mempermudah calon tamu melihat suasana villa sekaligus langsung menghubungi admin.",
        en: "Clean, modern villa website for Vila Griliya SM designed to showcase the atmosphere and convert visitors into WhatsApp inquiries."
      },
      highlights: {
        id: [
          "Struktur landing page persuasif khusus bisnis penginapan",
          "Galeri foto beresolusi tinggi yang tetap ringan di jaringan seluler",
          "Integrasi tombol konsultasi & booking cepat via WhatsApp",
          "Optimasi struktur halaman untuk pencarian Google lokal"
        ],
        en: [
          "Persuasive hospitality landing page structure",
          "Crisp photo gallery optimized for fast mobile loading",
          "Quick inquiry and booking buttons linked straight to WhatsApp",
          "Local SEO friendly page structure for Google Search"
        ]
      }
    },
    hn: {
      domain: "hnvillasembalun.my.id",
      url: "https://www.hnvillasembalun.my.id/",
      title: "HN Villa Sembalun",
      img: "assets/portfolio-hn.jpg",
      desc: {
        id: "Website resmi untuk HN Villa Sembalun yang menampilkan pesona penginapan di dataran tinggi Sembalun dengan reservasi langsung tanpa perantara.",
        en: "Official website for HN Villa Sembalun highlighting highland Sembalun hospitality with commission-free direct reservations."
      },
      highlights: {
        id: [
          "Menonjolkan panorama alam dan suasana sejuk khas Sembalun",
          "Detail tipe kamar, kapasitas, dan fasilitas ditampilkan ringkas",
          "Akses cepat booking WhatsApp langsung ke pengelola villa",
          "Desain responsif yang nyaman dilihat di HP maupun desktop"
        ],
        en: [
          "Highlights the cool mountain atmosphere and scenic views of Sembalun",
          "Concise room types, capacity, and amenity presentation",
          "Direct WhatsApp booking straight to the villa host",
          "Responsive layout tailored for both mobile and desktop guests"
        ]
      }
    },
    sakura: {
      domain: "villasakurasembalun.my.id",
      url: "https://www.villasakurasembalun.my.id/",
      title: "Villa Sakura Sembalun",
      img: "assets/portfolio-sakura.jpg",
      desc: {
        id: "Tampilan visual estetik untuk Villa Sakura Sembalun lengkap dengan katalog unit, informasi menginap, dan tombol pemesanan langsung.",
        en: "Aesthetic showcase website for Villa Sakura Sembalun complete with unit catalog, stay details, and direct booking CTAs."
      },
      highlights: {
        id: [
          "Visual hangat dan estetik sesuai karakter Villa Sakura Sembalun",
          "Informasi fasilitas, peraturan menginap, dan lokasi Google Maps",
          "Memudahkan tamu luar kota & wisatawan langsung booking tanpa ragu",
          "Domain resmi villasakurasembalun.my.id aktif 24 jam"
        ],
        en: [
          "Warm aesthetic design aligned with Villa Sakura Sembalun's character",
          "Clear amenities, house info, and Google Maps integration",
          "Builds instant trust for out-of-town travelers and tourists",
          "Live 24/7 on villasakurasembalun.my.id"
        ]
      }
    },
    dayana: {
      domain: "dayanabungalows.my.id",
      url: "https://www.dayanabungalows.my.id/",
      title: "Dayana Bungalows",
      img: "assets/portfolio-dayana.jpg",
      desc: {
        id: "Website boutique bungalow bernuansa tropis hangat untuk Dayana Bungalows yang siap menerima tamu domestik maupun wisatawan mancanegara.",
        en: "Warm tropical boutique bungalow website for Dayana Bungalows ready to welcome both domestic and international travelers."
      },
      highlights: {
        id: [
          "Menampilkan keunikan arsitektur bungalow dan suasana taman tropis",
          "Navigasi sederhana agar tamu langsung menemukan informasi penting",
          "Integrasi WhatsApp direct booking tanpa potongan komisi OTA",
          "Kecepatan akses tinggi & ramah pencarian Google"
        ],
        en: [
          "Showcases the bungalow architecture and tropical garden vibe",
          "Simple navigation so guests find essential info immediately",
          "Commission-free direct WhatsApp booking integration",
          "Fast loading speed and search-friendly markup"
        ]
      }
    },
    bale: {
      domain: "balesembalun.my.id",
      url: "https://www.balesembalun.my.id/",
      title: "Bale Sembalun",
      img: "assets/portfolio-bale.png",
      desc: {
        id: "Konsep website eco-luxury retreat untuk Bale Sembalun yang memadukan kehangatan arsitektur lokal dengan kemudahan pemesanan digital.",
        en: "Eco-luxury retreat website for Bale Sembalun blending local architectural warmth with effortless digital direct booking."
      },
      highlights: {
        id: [
          "Nuansa editorial tenang yang mencerminkan karakter Bale Sembalun",
          "Galeri kamar, ruang santai, dan pemandangan sekitar yang menggugah",
          "Alur pemesanan langsung via WhatsApp dengan pesan siap kirim",
          "Meningkatkan citra premium properti di mata calon tamu"
        ],
        en: [
          "Serene editorial aesthetic reflecting Bale Sembalun's identity",
          "Inviting gallery of rooms, lounges, and surrounding highland scenery",
          "Pre-filled WhatsApp direct booking flow for effortless reservations",
          "Elevates brand positioning for discerning travelers"
        ]
      }
    },
    alin: {
      domain: "villaalinsembalun.my.id",
      url: "https://www.villaalinsembalun.my.id/",
      title: "Villa Alin Sembalun",
      img: "assets/portfolio-alin.jpg",
      desc: {
        id: "Landing page strategis untuk Villa Alin Sembalun dengan ringkasan fasilitas lengkap, foto kamar jernih, dan tombol reservasi 1-klik.",
        en: "Conversion-focused landing page for Villa Alin Sembalun featuring clear room photography, full amenities, and 1-click booking."
      },
      highlights: {
        id: [
          "Ringkasan lengkap fasilitas & keunggulan lokasi di Sembalun",
          "Desain responsif yang rapi saat dibuka dari Instagram maupun Google Maps",
          "Tombol booking WhatsApp langsung masuk ke pemilik/admin villa",
          "Siap menerima reservasi langsung 24/7 tanpa potongan komisi"
        ],
        en: [
          "Complete amenity overview and prime Sembalun location highlights",
          "Responsive layout optimized for Instagram and Google Maps traffic",
          "Direct WhatsApp booking sent straight to the villa host",
          "Ready for 24/7 commission-free direct reservations"
        ]
      }
    }
  };

  const modal = document.getElementById("portfolioModal");
  const modalImg = document.getElementById("modalImg");
  const modalDomain = document.getElementById("modalDomain");
  const modalTitle = document.getElementById("modalTitle");
  const modalDesc = document.getElementById("modalDesc");
  const modalHighlights = document.getElementById("modalHighlights");
  const modalLiveBtn = document.getElementById("modalLiveBtn");
  const modalWaBtn = document.getElementById("modalWaBtn");

  function openModal(projectKey) {
    const item = projectData[projectKey];
    if (!item) return;

    modalImg.src = item.img;
    modalImg.alt = item.title;
    modalDomain.textContent = item.domain;
    modalTitle.textContent = item.title;
    modalDesc.textContent = item.desc[currentLang];
    modalHighlights.innerHTML = item.highlights[currentLang].map((text) => `<li>${text}</li>`).join("");
    modalLiveBtn.href = item.url;

    const waText = encodeURIComponent(
      `Halo Zhafran/Rudy dari ZhafranCreative, saya tertarik membuat website villa seperti portfolio ${item.title} (${item.domain}).`
    );
    modalWaBtn.href = `https://wa.me/${WA_NUMBER}?text=${waText}`;

    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  document.querySelectorAll(".portfolio-preview-btn").forEach((btn) => {
    btn.addEventListener("click", () => openModal(btn.dataset.project));
  });

  document.getElementById("modalClose").addEventListener("click", closeModal);
  document.getElementById("modalBackdrop").addEventListener("click", closeModal);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("is-open")) {
      closeModal();
    }
  });

  /* ------------------------------------------------------------------------
     5. FAQ Accordion
     ------------------------------------------------------------------------ */
  const faqItems = document.querySelectorAll(".faq-item");
  faqItems.forEach((item) => {
    const btn = item.querySelector(".faq-item__q");
    btn.addEventListener("click", () => {
      const isOpen = item.classList.contains("is-open");
      faqItems.forEach((other) => {
        other.classList.remove("is-open");
        other.querySelector(".faq-item__q").setAttribute("aria-expanded", "false");
      });
      if (!isOpen) {
        item.classList.add("is-open");
        btn.setAttribute("aria-expanded", "true");
      }
    });
  });

  /* ------------------------------------------------------------------------
     6. Scroll Reveal Observer
     ------------------------------------------------------------------------ */
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  /* ------------------------------------------------------------------------
     7. Bilingual Language Switcher (ID / EN)
     ------------------------------------------------------------------------ */
  const translations = {
    id: {
      "nav.services": "Layanan",
      "nav.portfolio": "Portfolio",
      "nav.testimonials": "Testimoni",
      "nav.process": "Proses",
      "nav.pricing": "Harga",
      "nav.faq": "FAQ",
      "nav.cta": "Konsultasi Gratis",

      "hero.eyebrow": "WEBSITE UNTUK VILLA & PENGINAPAN",
      "hero.titleLine1": "Terima Booking Langsung,",
      "hero.titleLine2": "Tanpa Potongan Komisi",
      "hero.desc":
        "Tamu bisa booking otomatis di website atau langsung deal via WhatsApp tanpa banyak tanya, karena semua informasi penting sudah diringkas lengkap di dalam website.",
      "hero.pill1": "Booking otomatis",
      "hero.pill2": "Booking via WhatsApp",
      "hero.ctaPrimary": "Konsultasi Gratis via WhatsApp",
      "hero.ctaSecondary": "Lihat Portofolio",
      "hero.priceFrom": "Mulai",
      "hero.priceNote": "sudah termasuk domain & hosting",

      "mockup.waTitle": "Tamu chat langsung",
      "mockup.waSub": "Via WhatsApp Anda",
      "mockup.perNight": "/ malam",
      "mockup.checkin": "Check-in",
      "mockup.checkout": "Check-out",
      "mockup.guests": "Tamu",
      "mockup.cta": "Booking sekarang",

      "stats.s1": "Potongan Komisi OTA",
      "stats.s2Val": "3–7 Hari",
      "stats.s2": "Website Siap Live",
      "stats.s3": "Mobile & SEO Friendly",
      "stats.s4Val": "Gratis",
      "stats.s4": "Domain & Hosting Tahun 1",

      "directFlow.title1": "Terima Booking Langsung",
      "directFlow.titleFrom": "dari",
      "directFlow.title2": "Website Villa Anda",
      "directFlow.step1": "Tamu",
      "directFlow.step2": "Website Villa",
      "directFlow.step3": "Booking WhatsApp",
      "directFlow.c1Title": "Villa Tampil Berkelas & Dipercaya",
      "directFlow.c1Desc": "Tampilan rapi sesuai gaya villa Anda, membuat calon tamu lebih yakin memesan.",
      "directFlow.c2Title": "Kamar & Harga Jelas",
      "directFlow.c2Desc": "Tipe kamar, fasilitas, dan harga tampil jelas, jadi tamu tidak perlu bertanya berulang.",
      "directFlow.c3Title": "Booking Otomatis & via WhatsApp",
      "directFlow.c3Desc": "Tamu pilih tanggal, kamar, dan jumlah tamu. Ringkasannya langsung siap Anda konfirmasi lewat WhatsApp.",
      "directFlow.c4Title": "Nyaman Dibuka dari Instagram, TikTok & Google",
      "directFlow.c4Desc": "Tampil rapi di HP, jadi tamu dari mana pun mudah langsung booking.",

      "services.eyebrow": "FITUR & LAYANAN UNGGULAN",
      "services.title": "Semua yang Dibutuhkan Villa Anda untuk Mengubah Pengunjung Menjadi Tamu",
      "services.subtitle":
        "Dirancang khusus untuk karakter bisnis hospitality — elegan di mata turis lokal maupun mancanegara, dan praktis untuk operasional harian Anda.",
      "calc.badge": "Simulasi Penghematan Komisi",
      "calc.title": "Berapa Besar Komisi OTA yang Bisa Anda Hemat Setiap Tahun?",
      "calc.desc":
        "Geser estimasi omzet booking bulanan villa Anda untuk melihat berapa banyak profit yang hilang jika 100% bergantung pada komisi OTA (rata-rata 18%).",
      "calc.sliderLabel": "Omzet Booking / Bulan",
      "calc.otaLoss": "Potongan OTA (~18% / tahun)",
      "calc.directSave": "Profit Kembali ke Kantong Anda",
      "calc.roiNote": "Investasi website mulai Rp1,49 juta — balik modal bahkan dari 1–2 booking langsung.",

      "services.c1Title": "Booking Otomatis & WhatsApp",
      "services.c1Desc":
        "Tamu memilih tanggal check-in, check-out, dan jumlah orang, lalu detail reservasi langsung masuk ke WhatsApp atau email Anda secara rapi.",
      "services.c2Title": "Desain Mewah Khas Hospitality",
      "services.c2Desc":
        "Tampilan visual bergaya boutique resort yang meningkatkan kepercayaan tamu dan membuat properti Anda tampil sekelas hotel bintang lima.",
      "services.c3Title": "Galeri & Detail Fasilitas Lengkap",
      "services.c3Desc":
        "Tampilkan foto kamar, kolam renang, kapasitas, peraturan menginap, hingga peta lokasi agar tamu siap deal tanpa tanya berulang-ulang.",
      "services.c4Title": "Dukungan Multi-Bahasa (ID / EN)",
      "services.c4Desc":
        "Siap menjangkau wisatawan domestik maupun turis mancanegara dengan tombol ganti bahasa Indonesia dan Inggris yang instan.",
      "services.c5Title": "SEO Google & Google Maps",
      "services.c5Desc":
        "Struktur website cepat dan teroptimasi agar nama villa Anda mudah ditemukan saat calon tamu mencari penginapan di Google Search & Maps.",
      "services.c6Title": "Sinkronisasi Kalender & iCal",
      "services.c6Desc":
        "Cegah double booking! Ketersediaan tanggal dapat dihubungkan dengan kalender Airbnb, Booking.com, atau dikelola mudah lewat HP.",

      "portfolio.eyebrow": "PORTOFOLIO WEBSITE & KONSEP VILLA",
      "portfolio.title": "Portofolio Website & Konsep Villa yang Sudah Kami Bangun",
      "portfolio.subtitle":
        "Kumpulan website live & konsep villa yang dirancang khusus untuk memaksimalkan direct booking tanpa komisi OTA. Klik langsung untuk melihat websitenya.",
      "portfolio.fAll": "Semua (8)",
      "portfolio.fSembalun": "Villa Sembalun",
      "portfolio.fPrivate": "Private Villa",
      "portfolio.fBungalow": "Bungalow",
      "portfolio.p1Desc":
        "Website direct booking elegan untuk private villa dengan galeri fasilitas lengkap dan reservasi instan ke WhatsApp.",
      "portfolio.p2Desc":
        "Landing page ramah keluarga untuk Villa Miradarma dengan rincian kamar, lokasi peta, dan tombol booking cepat.",
      "portfolio.p3Desc":
        "Konsep website modern dan bersih untuk Vila Griliya SM yang memudahkan tamu cek fasilitas serta langsung deal via WA.",
      "portfolio.p4Desc":
        "Website hospitality bernuansa sejuk pegunungan Sembalun dengan highlight view bukit & alur booking praktis.",
      "portfolio.p5Desc":
        "Tampilan visual estetik untuk Villa Sakura Sembalun lengkap dengan katalog unit, harga per malam, dan integrasi Maps.",
      "portfolio.p6Desc":
        "Website tropis hangat untuk Dayana Bungalows yang siap menjangkau tamu domestik maupun wisatawan mancanegara.",
      "portfolio.p7Desc":
        "Konsep website boutique retreat bernuansa kearifan lokal Sembalun dengan fokus pengalaman menginap yang menenangkan.",
      "portfolio.p8Desc":
        "Landing page penginapan strategis di Sembalun dengan ringkasan fasilitas, foto kamar jelas, dan reservasi 1-klik ke WA.",
      "portfolio.visitSite": "Kunjungi Web ↗",
      "portfolio.detailBtn": "Detail",
      "modal.visitLive": "Buka Website Live ↗",

      "process.eyebrow": "ALUR PENGERJAAN",
      "process.title": "Proses Mudah, Transparan, dan Tanpa Ribet Teknis",
      "process.subtitle":
        "Anda cukup kirim foto, daftar harga, dan informasi dasar villa — seluruh desain, copywriting, domain, dan pengaturan booking kami bereskan.",
      "process.s1Title": "Konsultasi & Kirim Materi",
      "process.s1Desc":
        "Diskusi singkat via WhatsApp untuk menentukan gaya desain, tipe kamar, alur booking, serta memilih nama domain terbaik untuk villa Anda.",
      "process.s2Title": "Desain & Pengembangan",
      "process.s2Desc":
        "Tim ZhafranCreative menyusun tampilan editorial, merapikan foto, menulis copywriting persuasif, dan membangun sistem booking otomatis.",
      "process.s3Title": "Preview & Revisi",
      "process.s3Desc":
        "Anda bisa mencoba langsung link preview di HP maupun laptop dan memberikan masukan revisi sampai tampilan benar-benar sesuai harapan.",
      "process.s4Title": "Launch & Panduan Kelola",
      "process.s4Desc":
        "Website resmi tayang di domain Anda lengkap dengan SSL aman, terhubung ke WhatsApp & Google Maps, plus dukungan purna jual.",

      "pricing.eyebrow": "PAKET & INVESTASI",
      "pricing.title": "Harga Transparan, Tanpa Biaya Tersembunyi",
      "pricing.subtitle":
        "Semua paket sudah termasuk domain, hosting cepat, sertifikat keamanan SSL, dan desain responsif untuk HP & desktop.",
      "pricing.popular": "Paling Populer",
      "pricing.oneTime": "/ tahun pertama",
      "pricing.starting": "/ mulai dari",
      "pricing.choose": "Pilih Paket Ini",
      "pricing.discuss": "Diskusi Kebutuhan",
      "pricing.p1For": "Cocok untuk 1 unit villa, homestay, atau cabin.",
      "pricing.p1f1": "Landing page eksklusif 1 properti",
      "pricing.p1f2": "Tombol & form booking langsung ke WhatsApp",
      "pricing.p1f3": "Galeri foto, fasilitas & integrasi Google Maps",
      "pricing.p1f4": "Gratis Domain (.com / .my.id) & Hosting 1 tahun",
      "pricing.p1f5": "SSL HTTPS aman & mobile friendly",
      "pricing.p1f6": "Estimasi pengerjaan 3–4 hari kerja",

      "pricing.p2For": "Ideal untuk villa multi-kamar, glamping & boutique hotel.",
      "pricing.p2f1": "Website multi-halaman (hingga 5 tipe kamar/unit)",
      "pricing.p2f2": "Form booking otomatis + hitung total malam & harga",
      "pricing.p2f3": "Kalender ketersediaan kamar (update mudah)",
      "pricing.p2f4": "Fitur Multi-Bahasa (Indonesia & English)",
      "pricing.p2f5": "Optimasi SEO Google Lokal & Google Business",
      "pricing.p2f6": "Gratis Domain .com, Hosting 1 tahun & revisi 3x",

      "pricing.p3For": "Untuk manajemen properti, banyak villa, atau resort.",
      "pricing.p3f1": "Desain 100% custom untuk multi-properti",
      "pricing.p3f2": "Integrasi Payment Gateway (QRIS, VA, Kartu Kredit)",
      "pricing.p3f3": "Sinkronisasi iCal dengan Airbnb & Booking.com",
      "pricing.p3f4": "Dashboard admin ubah harga, promo & blokir tanggal",
      "pricing.p3f5": "Email konfirmasi reservasi otomatis ke tamu",
      "pricing.p3f6": "Support prioritas & maintenance 3 bulan",

      "founder.title1": "Anda Merawat Tamu,",
      "testimonials.title1": "Testimoni Asli dari",
      "testimonials.title2": "Chat WhatsApp Klien",
      "founder.title2": "Saya Bantu Menarik Tamu Baru",
      "founder.p1":
        "Halo, saya Zhafran/Rudy. Mengelola villa sudah cukup menyita waktu Anda. Urusan website, desain, hingga alur pemesanan tamu, biar saya yang tangani sepenuhnya.",
      "founder.p2":
        "Fokus saya satu: membantu calon tamu merasa yakin dan menghubungi Anda lewat WhatsApp untuk memesan. Anda cukup fokus pada pelayanan terbaik bagi tamu.",
      "founder.cta": "Konsultasi Gratis via WhatsApp",

      "faq.eyebrow": "PERTANYAAN UMUM",
      "faq.title": "Hal yang Sering Ditanyakan Pemilik Villa",
      "faq.q1": "Apakah harga sudah termasuk domain dan hosting?",
      "faq.a1":
        "Ya, semua paket sudah termasuk domain pilihan Anda (misalnya namavilla.com) dan hosting cepat untuk 1 tahun pertama beserta sertifikat keamanan SSL (HTTPS). Anda tidak perlu pusing membeli layanan terpisah.",
      "faq.q2": "Apakah saya tetap bisa memakai Airbnb / Traveloka sambil punya website sendiri?",
      "faq.a2":
        "Tentu saja! Website sendiri justru melengkapi OTA Anda. Tamu yang menemukan villa Anda lewat Instagram, TikTok, Google Maps, atau tamu repeat order dapat diarahkan untuk booking langsung di website agar Anda hemat 15–20% komisi.",
      "faq.q3": "Berapa lama proses pembuatan website sampai siap online?",
      "faq.a3":
        "Untuk paket Starter Villa rata-rata selesai dalam 3–4 hari kerja sejak materi (foto & info harga) diterima. Untuk paket Signature Hospitality sekitar 5–7 hari kerja, sedangkan Custom Resort menyesuaikan kelengkapan fitur.",
      "faq.q4": "Bagaimana jika nanti saya ingin mengubah harga atau foto villa?",
      "faq.a4":
        "Sangat mudah. Anda akan mendapatkan panduan singkat untuk memperbarui harga/foto sendiri, atau cukup kirim pesan ke WhatsApp tim ZhafranCreative jika ingin kami bantu update secara praktis.",
      "faq.q5": "Berapa biaya perpanjangan di tahun berikutnya?",
      "faq.a5":
        "Di tahun berikutnya Anda hanya perlu memperpanjang domain dan hosting saja (mulai sekitar Rp450.000 – Rp650.000 per tahun), tanpa biaya komisi per booking sedikit pun.",
      "faq.q6": "Bagaimana sistem pembayarannya?",
      "faq.a6":
        "Cukup DP 50% di awal untuk memulai desain dan pendaftaran domain, lalu pelunasan 50% setelah website selesai Anda review dan siap dipublikasikan secara penuh.",

      "ctaBanner.eyebrow": "MULAI HARI INI",
      "ctaBanner.title": "Siap Terima Booking Langsung untuk Villa Anda?",
      "ctaBanner.desc":
        "Konsultasi gratis tanpa komitmen. Ceritakan konsep villa atau penginapan Anda, dan kami bantu rekomendasikan desain serta fitur terbaiknya.",
      "ctaBanner.btn": "Chat WhatsApp Sekarang",

      "footer.tagline":
        "Studio digital spesialis pembuatan website direct booking yang elegan untuk villa, glamping, homestay, dan boutique resort di seluruh Indonesia.",
      "footer.navTitle": "Navigasi",
      "footer.contactTitle": "Kontak Langsung",
      "footer.hours": "Senin – Minggu, 09.00 – 21.00 WIB",
      "footer.serviceArea": "Melayani seluruh Indonesia",
      "footer.rights": "Seluruh hak cipta dilindungi.",
      "modal.cta": "Buat Website Seperti Ini"
    },
    en: {
      "nav.services": "Services",
      "nav.portfolio": "Portfolio",
      "nav.testimonials": "Testimonials",
      "nav.process": "Process",
      "nav.pricing": "Pricing",
      "nav.faq": "FAQ",
      "nav.cta": "Free Consultation",

      "hero.eyebrow": "WEBSITES FOR VILLAS & BOUTIQUE STAYS",
      "hero.titleLine1": "Accept Direct Bookings,",
      "hero.titleLine2": "Zero Commission Fees",
      "hero.desc":
        "Guests can book automatically on your website or confirm directly via WhatsApp with zero friction, because every essential detail is clearly presented.",
      "hero.pill1": "Automated booking",
      "hero.pill2": "WhatsApp booking",
      "hero.ctaPrimary": "Free Consultation via WhatsApp",
      "hero.ctaSecondary": "View Portfolio",
      "hero.priceFrom": "Starts at",
      "hero.priceNote": "includes domain & hosting",

      "mockup.waTitle": "Guests chat directly",
      "mockup.waSub": "Straight to your WhatsApp",
      "mockup.perNight": "/ night",
      "mockup.checkin": "Check-in",
      "mockup.checkout": "Check-out",
      "mockup.guests": "Guests",
      "mockup.cta": "Book now",

      "stats.s1": "OTA Commission Cut",
      "stats.s2Val": "3–7 Days",
      "stats.s2": "Launch Turnaround",
      "stats.s3": "Mobile & SEO Ready",
      "stats.s4Val": "Free",
      "stats.s4": "Year-1 Domain & Hosting",

      "directFlow.title1": "Accept Direct Bookings",
      "directFlow.titleFrom": "from",
      "directFlow.title2": "Your Villa Website",
      "directFlow.step1": "Guest",
      "directFlow.step2": "Villa Website",
      "directFlow.step3": "WhatsApp Booking",
      "directFlow.c1Title": "Classy & Trustworthy Villa Presence",
      "directFlow.c1Desc": "Tailored design matching your villa's style so prospective guests feel confident booking directly.",
      "directFlow.c2Title": "Clear Rooms & Pricing",
      "directFlow.c2Desc": "Room types, amenities, and rates are displayed clearly so guests don't ask repetitive questions.",
      "directFlow.c3Title": "Automated & WhatsApp Booking",
      "directFlow.c3Desc": "Guests select dates, rooms, and guest count — sending a ready-to-confirm summary straight to WhatsApp.",
      "directFlow.c4Title": "Seamless from Instagram, TikTok & Google",
      "directFlow.c4Desc": "Looks crisp on mobile screens so travelers from any channel can book effortlessly.",

      "services.eyebrow": "SERVICES & FEATURES",
      "services.title": "Everything Your Villa Needs to Turn Visitors Into Direct Guests",
      "services.subtitle":
        "Crafted specifically for hospitality — refined for domestic and international travelers, effortless for your daily operations.",
      "calc.badge": "Commission Savings Simulator",
      "calc.title": "How Much OTA Commission Could You Save Every Year?",
      "calc.desc":
        "Adjust your estimated monthly booking revenue to see how much profit goes to OTA fees (averaging 18%) versus direct bookings.",
      "calc.sliderLabel": "Monthly Booking Revenue",
      "calc.otaLoss": "OTA Commission (~18% / year)",
      "calc.directSave": "Profit Kept in Your Pocket",
      "calc.roiNote": "Websites start from Rp1.49M — pays for itself in just 1–2 direct bookings.",

      "services.c1Title": "Automated & WhatsApp Booking",
      "services.c1Desc":
        "Guests pick check-in, check-out, and guest count, sending clean reservation summaries directly to your WhatsApp or inbox.",
      "services.c2Title": "Boutique Hospitality Design",
      "services.c2Desc":
        "Editorial, luxury resort aesthetics that build instant trust and elevate your property to five-star digital presentation.",
      "services.c3Title": "Complete Galleries & Amenities",
      "services.c3Desc":
        "Showcase rooms, pools, capacity, house rules, and map location so guests are ready to book without repetitive questions.",
      "services.c4Title": "Bilingual Support (ID / EN)",
      "services.c4Desc":
        "Welcome both local travelers and international tourists with seamless Indonesian and English language switching.",
      "services.c5Title": "Google SEO & Maps Ready",
      "services.c5Desc":
        "Fast-loading, search-optimized structure so travelers easily discover your villa on Google Search and Google Maps.",
      "services.c6Title": "Calendar & iCal Sync",
      "services.c6Desc":
        "Prevent double bookings by syncing availability with Airbnb and Booking.com calendars or updating right from your phone.",

      "portfolio.eyebrow": "WEBSITE PORTFOLIO & VILLA CONCEPTS",
      "portfolio.title": "Live Villa Websites & Concepts We Have Built",
      "portfolio.subtitle":
        "Explore our curated portfolio of real villa websites and hospitality concepts built to drive commission-free direct bookings.",
      "portfolio.fAll": "All (8)",
      "portfolio.fSembalun": "Sembalun Villas",
      "portfolio.fPrivate": "Private Villas",
      "portfolio.fBungalow": "Bungalows",
      "portfolio.p1Desc":
        "Elegant direct-booking website for Gabbar Villa with full amenity galleries and instant WhatsApp reservations.",
      "portfolio.p2Desc":
        "Family-friendly landing page for Villa Miradarma showcasing room details, map location, and quick booking CTAs.",
      "portfolio.p3Desc":
        "Clean, modern villa website for Vila Griliya SM built to present amenities clearly and drive WhatsApp bookings.",
      "portfolio.p4Desc":
        "Cool highland hospitality website for HN Villa Sembalun highlighting mountain views and effortless booking.",
      "portfolio.p5Desc":
        "Aesthetic visual showcase for Villa Sakura Sembalun featuring unit catalog, nightly rates, and Maps integration.",
      "portfolio.p6Desc":
        "Warm tropical website for Dayana Bungalows ready to welcome both domestic and international guests.",
      "portfolio.p7Desc":
        "Boutique eco-retreat concept for Bale Sembalun blending local charm with serene direct-booking UX.",
      "portfolio.p8Desc":
        "Conversion-focused landing page for Villa Alin Sembalun with crisp room photos and 1-click WhatsApp booking.",
      "portfolio.visitSite": "Visit Site ↗",
      "portfolio.detailBtn": "Details",
      "modal.visitLive": "Open Live Website ↗",

      "process.eyebrow": "HOW IT WORKS",
      "process.title": "Simple, Transparent Process — Zero Technical Hassle",
      "process.subtitle":
        "Just share your photos, rates, and basic property info — we handle design, copywriting, domain setup, and booking flows.",
      "process.s1Title": "Consultation & Brief",
      "process.s1Desc":
        "Quick WhatsApp chat to align on design style, room types, booking flow, and pick the best domain name for your villa.",
      "process.s2Title": "Design & Development",
      "process.s2Desc":
        "ZhafranCreative crafts the editorial layout, polishes photography, writes persuasive copy, and wires up booking flows.",
      "process.s3Title": "Preview & Revisions",
      "process.s3Desc":
        "Test the live preview on your phone and laptop and share feedback until every detail matches your vision.",
      "process.s4Title": "Launch & Handover",
      "process.s4Desc":
        "Your site goes live on your custom domain with HTTPS security, WhatsApp & Google Maps links, plus friendly after-sales support.",

      "pricing.eyebrow": "PACKAGES & PRICING",
      "pricing.title": "Transparent Pricing, Zero Hidden Fees",
      "pricing.subtitle":
        "Every package includes domain registration, fast hosting, SSL security, and responsive design for mobile & desktop.",
      "pricing.popular": "Most Popular",
      "pricing.oneTime": "/ first year",
      "pricing.starting": "/ starting from",
      "pricing.choose": "Choose Package",
      "pricing.discuss": "Discuss Project",
      "pricing.p1For": "Perfect for a single villa, homestay, or cabin.",
      "pricing.p1f1": "Exclusive single-property landing page",
      "pricing.p1f2": "Direct WhatsApp booking button & form",
      "pricing.p1f3": "Photo gallery, amenities & Google Maps embed",
      "pricing.p1f4": "Free Domain (.com / .my.id) & 1-Year Hosting",
      "pricing.p1f5": "Secure HTTPS SSL & mobile-first layout",
      "pricing.p1f6": "3–4 business days turnaround",

      "pricing.p2For": "Ideal for multi-room villas, glamping & boutique hotels.",
      "pricing.p2f1": "Multi-page website (up to 5 room/unit types)",
      "pricing.p2f2": "Automated booking form + night & total calculator",
      "pricing.p2f3": "Easy-to-update room availability calendar",
      "pricing.p2f4": "Bilingual switcher (Indonesian & English)",
      "pricing.p2f5": "Local Google SEO & Google Business optimization",
      "pricing.p2f6": "Free .com Domain, 1-Year Hosting & 3x revisions",

      "pricing.p3For": "Built for villa management groups & multi-property resorts.",
      "pricing.p3f1": "100% bespoke multi-property architecture",
      "pricing.p3f2": "Payment Gateway (QRIS, VA, Credit Cards)",
      "pricing.p3f3": "iCal calendar sync with Airbnb & Booking.com",
      "pricing.p3f4": "Admin dashboard for rates, promos & date blocks",
      "pricing.p3f5": "Automated booking confirmation emails",
      "pricing.p3f6": "Priority support & 3-month maintenance",

      "founder.title1": "You Take Care of Your Guests,",
      "testimonials.title1": "Real Testimonials from",
      "testimonials.title2": "Client WhatsApp Chats",
      "founder.title2": "I Help Bring New Guests In",
      "founder.p1":
        "Hi, I'm Zhafran/Rudy. Managing a villa already takes enough of your time. Let me handle your website, design, and guest booking flow completely.",
      "founder.p2":
        "My focus is simple: helping prospective guests feel confident and message you directly on WhatsApp to book. You just focus on delivering the best hospitality.",
      "founder.cta": "Free Consultation via WhatsApp",

      "faq.eyebrow": "FREQUENTLY ASKED QUESTIONS",
      "faq.title": "Common Questions from Villa Owners",
      "faq.q1": "Does the price include domain and hosting?",
      "faq.a1":
        "Yes, every package includes your chosen domain (e.g., yourvilla.com), fast hosting for the first year, and HTTPS SSL security. No extra accounts needed.",
      "faq.q2": "Can I still list on Airbnb / Booking.com while having my own website?",
      "faq.a2":
        "Absolutely! Your own website complements OTAs. Guests who find you via Instagram, TikTok, Google Maps, or repeat guests can book directly so you save 15–20% commission.",
      "faq.q3": "How long does it take to launch?",
      "faq.a3":
        "Starter Villa takes 3–4 business days once photos and rates are shared. Signature Hospitality takes 5–7 business days, and Custom Resort depends on integrations.",
      "faq.q4": "What if I want to update prices or photos later?",
      "faq.a4":
        "Easy! You receive a quick guide to edit rates and photos yourself, or simply message ZhafranCreative on WhatsApp whenever you want our team to update it.",
      "faq.q5": "What is the renewal cost after the first year?",
      "faq.a5":
        "You only renew your domain and hosting (around Rp450,000 – Rp650,000 per year), with zero commission fees per booking.",
      "faq.q6": "How does payment work?",
      "faq.a6":
        "50% deposit upfront to kick off design and domain registration, and the remaining 50% once you review and approve the finished website.",

      "ctaBanner.eyebrow": "GET STARTED TODAY",
      "ctaBanner.title": "Ready to Receive Direct Bookings for Your Villa?",
      "ctaBanner.desc":
        "Free, no-obligation consultation. Tell us about your villa or resort and we will recommend the best design and booking setup.",
      "ctaBanner.btn": "Chat on WhatsApp Now",

      "footer.tagline":
        "Digital studio specializing in luxury direct-booking websites for villas, glamping, homestays, and boutique resorts across Indonesia.",
      "footer.navTitle": "Navigation",
      "footer.contactTitle": "Direct Contact",
      "footer.hours": "Mon – Sun, 09.00 – 21.00 WIB",
      "footer.serviceArea": "Serving all across Indonesia",
      "footer.rights": "All rights reserved.",
      "modal.cta": "Build a Website Like This"
    }
  };

  const langSwitch = document.getElementById("langSwitch");
  const langSwitchBtn = document.getElementById("langSwitchBtn");
  const currentLangLabel = document.getElementById("currentLangLabel");
  const langOptions = document.querySelectorAll(".lang-switch__option");

  function setLanguage(lang) {
    currentLang = lang;
    document.documentElement.lang = lang;
    currentLangLabel.textContent = lang.toUpperCase();

    langOptions.forEach((opt) => {
      opt.classList.toggle("is-active", opt.dataset.lang === lang);
    });

    const dict = translations[lang];
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) {
        el.textContent = dict[key];
      }
    });

    renderMockupState();
    updateCalculator();
    mockupFeedback.classList.remove("is-visible");
  }

  langSwitchBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    const isOpen = langSwitch.classList.toggle("is-open");
    langSwitchBtn.setAttribute("aria-expanded", String(isOpen));
  });

  langOptions.forEach((opt) => {
    opt.addEventListener("click", () => {
      setLanguage(opt.dataset.lang);
      langSwitch.classList.remove("is-open");
      langSwitchBtn.setAttribute("aria-expanded", "false");
    });
  });

  document.addEventListener("click", (e) => {
    if (!langSwitch.contains(e.target)) {
      langSwitch.classList.remove("is-open");
      langSwitchBtn.setAttribute("aria-expanded", "false");
    }
  });

  /* ------------------------------------------------------------------------
     8. Live CMS Hydration (Loads published edits from /api/content)
     ------------------------------------------------------------------------ */
  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function applyCmsContent(data) {
    if (!data || typeof data !== "object") return;

    const g = data.general || {};
    const h = data.hero || {};
    const f = data.founder || {};
    const cta = data.ctaBanner || {};

    // 1. General & Contact
    if (g.whatsappNumber) {
      const cleanWa = String(g.whatsappNumber).replace(/[^0-9]/g, "");
      if (cleanWa) {
        WA_NUMBER = cleanWa;
        document.querySelectorAll('a[href*="wa.me/"]').forEach((a) => {
          a.href = a.href.replace(/wa\.me\/[0-9]+/, `wa.me/${WA_NUMBER}`);
        });
      }
    }

    if (g.brandMain) {
      document.querySelectorAll(".brand__name").forEach((el) => (el.textContent = g.brandMain));
    }
    if (g.brandSub) {
      document.querySelectorAll(".brand__sub").forEach((el) => (el.textContent = g.brandSub));
    }
    if (g.startingPrice) {
      const el = document.querySelector(".price-strip__value");
      if (el) el.textContent = g.startingPrice;
    }
    if (g.priceNote) {
      translations.id["hero.priceNote"] = g.priceNote;
      const el = document.querySelector('[data-i18n="hero.priceNote"]');
      if (el && currentLang === "id") el.textContent = g.priceNote;
    }
    if (g.whatsappDisplay) {
      const ctaWa = document.querySelector(".cta-banner__actions span.cta-banner__phone");
      if (ctaWa) ctaWa.textContent = `WhatsApp: ${g.whatsappDisplay}`;
      const footerWa = document.querySelector('.footer__col a[href*="wa.me/"]');
      if (footerWa) footerWa.textContent = `WhatsApp: +62 ${g.whatsappDisplay.replace(/^0/, "")}`;
    }
    if (g.email) {
      document.querySelectorAll('a[href^="mailto:"]').forEach((a) => {
        a.href = `mailto:${g.email}`;
        a.textContent = `Email: ${g.email}`;
      });
    }
    if (g.hours) {
      translations.id["footer.hours"] = g.hours;
      const el = document.querySelector('[data-i18n="footer.hours"]');
      if (el && currentLang === "id") el.textContent = g.hours;
    }
    if (g.serviceArea) {
      translations.id["footer.serviceArea"] = g.serviceArea;
      const el = document.querySelector('[data-i18n="footer.serviceArea"]');
      if (el && currentLang === "id") el.textContent = g.serviceArea;
    }
    if (g.footerTagline) {
      translations.id["footer.tagline"] = g.footerTagline;
      const el = document.querySelector('[data-i18n="footer.tagline"]');
      if (el && currentLang === "id") el.textContent = g.footerTagline;
    }

    // 2. Hero & Mockup
    const heroMap = [
      ["hero.eyebrow", h.eyebrow],
      ["hero.titleLine1", h.titleLine1],
      ["hero.titleLine2", h.titleLine2],
      ["hero.desc", h.desc],
      ["hero.pill1", h.pill1],
      ["hero.pill2", h.pill2],
      ["hero.ctaPrimary", h.ctaPrimary],
      ["hero.ctaSecondary", h.ctaSecondary],
    ];
    heroMap.forEach(([key, val]) => {
      if (!val) return;
      translations.id[key] = val;
      if (currentLang === "id") {
        document.querySelectorAll(`[data-i18n="${key}"]`).forEach((el) => (el.textContent = val));
      }
    });

    if (h.mockupUrl) {
      const el = document.querySelector(".browser-mockup__url");
      if (el) el.textContent = h.mockupUrl;
    }
    if (h.mockupImage) {
      const el = document.querySelector(".mockup-photo");
      if (el) el.src = h.mockupImage;
    }
    if (h.mockupVillaName) {
      const el = document.querySelector(".mockup-title");
      if (el) el.textContent = h.mockupVillaName;
    }
    if (h.mockupPrice && Number(h.mockupPrice) > 0) {
      NIGHTLY_RATE = Number(h.mockupPrice);
      const el = document.querySelector(".mockup-price span");
      if (el) el.textContent = formatRupiah(NIGHTLY_RATE);
    }
    if (h.mockupRating) {
      const el = document.querySelector(".mockup-rating span");
      if (el) el.textContent = h.mockupRating;
    }

    // 3. Portfolio Dynamic Render
    if (data.portfolio && Array.isArray(data.portfolio.items)) {
      if (data.portfolio.eyebrow) {
        translations.id["portfolio.eyebrow"] = data.portfolio.eyebrow;
        const el = document.querySelector('[data-i18n="portfolio.eyebrow"]');
        if (el) el.textContent = data.portfolio.eyebrow;
      }
      if (data.portfolio.title) {
        translations.id["portfolio.title"] = data.portfolio.title;
        const el = document.querySelector('[data-i18n="portfolio.title"]');
        if (el) el.textContent = data.portfolio.title;
      }
      if (data.portfolio.subtitle) {
        translations.id["portfolio.subtitle"] = data.portfolio.subtitle;
        const el = document.querySelector('[data-i18n="portfolio.subtitle"]');
        if (el) el.textContent = data.portfolio.subtitle;
      }

      const items = data.portfolio.items;
      const allBtn = document.querySelector('.filter-btn[data-filter="all"]');
      if (allBtn) {
        translations.id["portfolio.fAll"] = `Semua (${items.length})`;
        translations.en["portfolio.fAll"] = `All (${items.length})`;
        allBtn.textContent = currentLang === "id" ? `Semua (${items.length})` : `All (${items.length})`;
      }

      // Sync modal lookup map
      Object.keys(projectData).forEach((k) => delete projectData[k]);
      items.forEach((item) => {
        projectData[item.id] = {
          domain: item.domain || "",
          url: item.url || "#",
          title: item.title || "Villa",
          img: item.img || "assets/portfolio-gabbar.jpg",
          desc: { id: item.desc || "", en: item.desc || "" },
          highlights: {
            id: Array.isArray(item.highlights) ? item.highlights : [],
            en: Array.isArray(item.highlights) ? item.highlights : [],
          },
        };
      });

      const grid = document.querySelector(".portfolio-grid");
      if (grid) {
        grid.innerHTML = items
          .map(
            (item) => `
          <article class="portfolio-card reveal is-visible" data-category="${escapeHtml(item.category || "private")}">
            <a href="${escapeHtml(item.url || "#")}" target="_blank" rel="noopener noreferrer" class="portfolio-card__browser" aria-label="Kunjungi ${escapeHtml(item.title)}">
              <div class="mini-browser-bar">
                <span class="dot dot--terra"></span>
                <span class="dot dot--gold"></span>
                <span class="dot dot--forest"></span>
                <span class="mini-browser-bar__url">${escapeHtml(item.domain)}</span>
              </div>
              <div class="portfolio-card__img-wrap">
                <img src="${escapeHtml(item.img)}" alt="${escapeHtml(item.title)}" loading="lazy" />
                <span class="portfolio-card__tag">${escapeHtml(item.categoryLabel || "Villa")}</span>
              </div>
            </a>
            <div class="portfolio-card__body">
              <h3 class="portfolio-card__title">${escapeHtml(item.title)}</h3>
              <p class="portfolio-card__desc">${escapeHtml(item.desc)}</p>
              <div class="portfolio-card__meta">
                ${(item.tags || []).map((t) => `<span>${escapeHtml(t)}</span>`).join("")}
              </div>
              <div class="portfolio-card__actions">
                <a href="${escapeHtml(item.url || "#")}" target="_blank" rel="noopener noreferrer" class="btn btn--gold btn--xs">
                  ${currentLang === "id" ? "Kunjungi Web &#8599;" : "Visit Site &#8599;"}
                </a>
                <button type="button" class="btn btn--outline-gold btn--xs portfolio-preview-btn" data-project="${escapeHtml(item.id)}">
                  ${currentLang === "id" ? "Detail" : "Details"}
                </button>
              </div>
            </div>
          </article>`
          )
          .join("");

        // Re-bind filter and modal buttons
        const freshCards = grid.querySelectorAll(".portfolio-card");
        const activeFilterBtn = document.querySelector(".filter-btn.is-active");
        const activeFilter = activeFilterBtn ? activeFilterBtn.dataset.filter : "all";
        freshCards.forEach((card) => {
          const match = activeFilter === "all" || card.dataset.category === activeFilter;
          card.classList.toggle("is-hidden", !match);
        });

        filterBtns.forEach((btn) => {
          btn.onclick = () => {
            filterBtns.forEach((b) => b.classList.remove("is-active"));
            btn.classList.add("is-active");
            const filter = btn.dataset.filter;
            grid.querySelectorAll(".portfolio-card").forEach((card) => {
              const match = filter === "all" || card.dataset.category === filter;
              card.classList.toggle("is-hidden", !match);
            });
          };
        });

        grid.querySelectorAll(".portfolio-preview-btn").forEach((btn) => {
          btn.addEventListener("click", () => openModal(btn.dataset.project));
        });
      }
    }

    // 4. Pricing Dynamic Render
    if (Array.isArray(data.pricing) && data.pricing.length > 0) {
      const pricingGrid = document.querySelector(".pricing-grid");
      if (pricingGrid) {
        pricingGrid.innerHTML = data.pricing
          .map((pkg) => {
            const msg = encodeURIComponent(
              `Halo ZhafranCreative, saya tertarik dengan paket ${pkg.name} (${pkg.price}).`
            );
            const btnClass = pkg.featured ? "btn btn--gold btn--full btn--glow" : "btn btn--outline-gold btn--full";
            return `
              <article class="pricing-card ${pkg.featured ? "pricing-card--featured" : ""} reveal is-visible">
                ${pkg.badge ? `<span class="pricing-card__badge">${escapeHtml(pkg.badge)}</span>` : ""}
                <div class="pricing-card__head">
                  <span class="pricing-card__tier">${escapeHtml(pkg.name)}</span>
                  <p class="pricing-card__for">${escapeHtml(pkg.for)}</p>
                  <div class="pricing-card__price">
                    <strong>${escapeHtml(pkg.price)}</strong>
                    <span>${escapeHtml(pkg.period)}</span>
                  </div>
                </div>
                <ul class="pricing-card__list">
                  ${(pkg.features || []).map((feat) => `<li>${escapeHtml(feat)}</li>`).join("")}
                </ul>
                <a href="https://wa.me/${WA_NUMBER}?text=${msg}" target="_blank" rel="noopener noreferrer" class="${btnClass}">
                  ${escapeHtml(pkg.ctaText || "Pilih Paket Ini")}
                </a>
              </article>`;
          })
          .join("");
      }
    }

    // 5. Testimonials Dynamic Render & Lightbox
    if (data.testimonials && Array.isArray(data.testimonials.items)) {
      if (data.testimonials.title1) {
        translations.id["testimonials.title1"] = data.testimonials.title1;
        const el = document.querySelector('[data-i18n="testimonials.title1"]');
        if (el && currentLang === "id") el.textContent = data.testimonials.title1;
      }
      if (data.testimonials.title2) {
        translations.id["testimonials.title2"] = data.testimonials.title2;
        const el = document.querySelector('[data-i18n="testimonials.title2"]');
        if (el && currentLang === "id") el.textContent = data.testimonials.title2;
      }

      const testiGrid = document.getElementById("testimonialsGrid");
      if (testiGrid && data.testimonials.items.length > 0) {
        const waIconSvg = `<svg class="wa-footer-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20.52 3.48A11.82 11.82 0 0 0 12.06 0C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.14 1.6 5.95L0 24l6.33-1.66a11.86 11.86 0 0 0 5.73 1.46h.01c6.55 0 11.9-5.34 11.9-11.9 0-3.18-1.24-6.17-3.45-8.42ZM12.07 21.8h-.01a9.86 9.86 0 0 1-5.03-1.38l-.36-.21-3.76.98 1-3.66-.24-.38a9.82 9.82 0 0 1-1.51-5.25c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.13 1.03 7 2.9a9.82 9.82 0 0 1 2.9 7c0 5.45-4.44 9.89-9.89 9.89Z" fill="currentColor" /></svg>`;
        const zoomSvg = `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="11" cy="11" r="7" stroke="currentColor" stroke-width="1.8" /><path d="M11 8V14M8 11H14M20 20L16.2 16.2" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" /></svg>`;

        testiGrid.innerHTML = data.testimonials.items
          .map((item, idx) => {
            const inner = item.image
              ? `<img src="${escapeHtml(item.image)}" alt="Testimoni WhatsApp ${escapeHtml(item.name)}" class="wa-chat-screenshot" loading="lazy" />`
              : `<div class="wa-chat-body">
                  ${item.promptMsg ? `<div class="wa-bubble wa-bubble--out"><p>${escapeHtml(item.promptMsg)}</p><span class="wa-time">${escapeHtml(item.time1 || "10:15 ✓✓")}</span></div>` : ""}
                  <div class="wa-bubble wa-bubble--in wa-bubble--highlight"><p>${escapeHtml(item.replyMsg || "")}</p><span class="wa-time">${escapeHtml(item.time2 || "10:20")}</span></div>
                  ${item.thanksMsg ? `<div class="wa-bubble wa-bubble--out"><p>${escapeHtml(item.thanksMsg)}</p><span class="wa-time">${escapeHtml(item.time3 || "10:22 ✓✓")}</span></div>` : ""}
                </div>`;
            return `
              <article class="wa-testi-card reveal is-visible" data-testi-idx="${idx}">
                <div class="wa-chat-frame">
                  <button type="button" class="wa-zoom-btn" aria-label="Perbesar testimoni" data-zoom-idx="${idx}">${zoomSvg}</button>
                  ${inner}
                </div>
                <div class="wa-testi-card__footer">${waIconSvg}<strong>${escapeHtml(item.name)}</strong></div>
              </article>`;
          })
          .join("");
        bindTestimonialLightbox();
      }
    }

    // 5b. Founder Section
    if (f.photo) {
      const img = document.querySelector(".founder-card__img");
      if (img) img.src = f.photo;
    }
    const founderMap = [
      ["founder.title1", f.title1],
      ["founder.title2", f.title2],
      ["founder.p1", f.p1],
      ["founder.p2", f.p2],
      ["founder.cta", f.cta],
    ];
    founderMap.forEach(([key, val]) => {
      if (!val) return;
      translations.id[key] = val;
      if (currentLang === "id") {
        document.querySelectorAll(`[data-i18n="${key}"]`).forEach((el) => (el.textContent = val));
      }
    });

    // 6. FAQ Dynamic Render
    if (Array.isArray(data.faq) && data.faq.length > 0) {
      const faqList = document.querySelector(".faq-list");
      if (faqList) {
        faqList.innerHTML = data.faq
          .map(
            (item, idx) => `
          <div class="faq-item ${idx === 0 ? "is-open" : ""} reveal is-visible">
            <button type="button" class="faq-item__q" aria-expanded="${idx === 0 ? "true" : "false"}">
              <span>${escapeHtml(item.q)}</span>
              <span class="faq-item__icon" aria-hidden="true"></span>
            </button>
            <div class="faq-item__a">
              <p>${escapeHtml(item.a)}</p>
            </div>
          </div>`
          )
          .join("");

        const freshFaqItems = faqList.querySelectorAll(".faq-item");
        freshFaqItems.forEach((item) => {
          const btn = item.querySelector(".faq-item__q");
          btn.addEventListener("click", () => {
            const isOpen = item.classList.contains("is-open");
            freshFaqItems.forEach((other) => {
              other.classList.remove("is-open");
              other.querySelector(".faq-item__q").setAttribute("aria-expanded", "false");
            });
            if (!isOpen) {
              item.classList.add("is-open");
              btn.setAttribute("aria-expanded", "true");
            }
          });
        });
      }
    }

    // 7. CTA Banner
    const ctaMap = [
      ["ctaBanner.eyebrow", cta.eyebrow],
      ["ctaBanner.title", cta.title],
      ["ctaBanner.desc", cta.desc],
      ["ctaBanner.btn", cta.btn],
    ];
    ctaMap.forEach(([key, val]) => {
      if (!val) return;
      translations.id[key] = val;
      if (currentLang === "id") {
        document.querySelectorAll(`[data-i18n="${key}"]`).forEach((el) => (el.textContent = val));
      }
    });
  }

  async function hydrateFromCms() {
    if (window.location.protocol === "file:") return;
    try {
      const res = await fetch("/api/content", { cache: "no-store" });
      if (!res.ok) return;
      const data = await res.json();
      applyCmsContent(data);
    } catch {
      // Static fallback already rendered
    }
  }

  function bindTestimonialLightbox() {
    const lb = document.getElementById("waLightbox");
    const lbContent = document.getElementById("waLightboxContent");
    const lbTitle = document.getElementById("waLightboxTitle");
    if (!lb || !lbContent || !lbTitle) return;

    function closeLb() {
      lb.classList.remove("is-open");
      lb.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
    }

    document.querySelectorAll(".wa-testi-card").forEach((card) => {
      card.onclick = () => {
        const frame = card.querySelector(".wa-chat-frame");
        const nameEl = card.querySelector(".wa-testi-card__footer strong");
        if (!frame) return;
        const clone = frame.cloneNode(true);
        const btn = clone.querySelector(".wa-zoom-btn");
        if (btn) btn.remove();
        lbContent.innerHTML = clone.innerHTML;
        lbTitle.textContent = nameEl ? nameEl.textContent : "";
        lb.classList.add("is-open");
        lb.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden";
      };
    });

    const closeBtn = document.getElementById("waLightboxClose");
    const backdrop = document.getElementById("waLightboxBackdrop");
    if (closeBtn) closeBtn.onclick = closeLb;
    if (backdrop) backdrop.onclick = closeLb;
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && lb.classList.contains("is-open")) closeLb();
    });
  }

  bindTestimonialLightbox();
  hydrateFromCms();
})();
