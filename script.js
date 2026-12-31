/* ==========================================================================
   ZhafranCreative — Interactive Behaviors, Calculator, Modal & Bilingual i18n
   ========================================================================== */

(function () {
  const WA_NUMBER = "6285801112024";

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
  const NIGHTLY_RATE = 1200000;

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
    svara: {
      domain: "svaraubud.com",
      title: "Svara Ubud Sanctuary",
      img: "assets/portfolio-ubud.jpg",
      desc: {
        id: "Website direct booking bernuansa tropis mewah untuk private infinity pool villa di Ubud. Dirancang untuk memaksimalkan reservasi dari Instagram Ads dan Google Search.",
        en: "Luxury tropical direct-booking website for a private infinity pool villa in Ubud. Engineered to convert Instagram Ads and Google Search visitors effortlessly."
      },
      highlights: {
        id: [
          "Form booking otomatis lengkap dengan kalkulasi jumlah malam",
          "Tersedia pilihan bahasa Indonesia & Inggris untuk turis asing",
          "Galeri foto berkecepatan tinggi dengan tampilan editorial",
          "Notifikasi reservasi instan langsung ke WhatsApp admin villa"
        ],
        en: [
          "Automated booking form with instant multi-night calculation",
          "Bilingual Indonesian & English experience for international guests",
          "Fast-loading editorial gallery optimized for mobile screens",
          "Instant reservation details sent directly to the villa WhatsApp"
        ]
      }
    },
    kala: {
      domain: "kalahighland.id",
      title: "Kala Highland Cabin",
      img: "assets/portfolio-cabin.jpg",
      desc: {
        id: "Landing page bernuansa hangat untuk glamping dan wooden cabin di pegunungan. Memudahkan tamu memilih tipe kabin, paket BBQ, serta rute menuju lokasi.",
        en: "Warm editorial landing page for a highland glamping and wooden cabin retreat, showcasing cabin types, BBQ add-ons, and easy directions."
      },
      highlights: {
        id: [
          "Katalog tipe kabin lengkap dengan kapasitas & fasilitas",
          "Pilihan paket add-on (BBQ Dinner, Floating Breakfast, Bonfire)",
          "Integrasi peta Google Maps & petunjuk akses kendaraan",
          "Tombol booking WhatsApp dengan format pesan otomatis"
        ],
        en: [
          "Cabin catalog with clear capacity and amenities breakdown",
          "Add-on packages showcase (BBQ Dinner, Breakfast, Bonfire)",
          "Integrated Google Maps and clear road access info",
          "Pre-filled WhatsApp booking messages for zero friction"
        ]
      }
    },
    nusa: {
      domain: "nusalokaresort.com",
      title: "Nusa Loka Beach Resort",
      img: "assets/portfolio-resort.jpg",
      desc: {
        id: "Website multi-halaman untuk boutique resort tepi pantai dengan kalender ketersediaan real-time, sinkronisasi iCal OTA, dan opsi pembayaran online.",
        en: "Multi-page beachfront boutique resort website featuring real-time availability calendar, OTA iCal sync, and online payment support."
      },
      highlights: {
        id: [
          "Halaman khusus tiap tipe suite & beachfront villa",
          "Sinkronisasi kalender iCal dengan Airbnb & Booking.com",
          "Dukungan pembayaran QRIS, Virtual Account, dan Kartu Kredit",
          "Optimasi SEO lokal untuk kata kunci penginapan tepi pantai"
        ],
        en: [
          "Dedicated pages for every suite and beachfront villa type",
          "Two-way iCal calendar sync with Airbnb & Booking.com",
          "Supports QRIS, Virtual Account, and Credit Card payments",
          "Local SEO structure tailored for beachfront resort searches"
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

    const waText = encodeURIComponent(
      `Halo ZhafranCreative, saya tertarik membuat website villa dengan gaya seperti portfolio ${item.title}.`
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

      "portfolio.eyebrow": "CONTOH HASIL & PORTFOLIO",
      "portfolio.title": "Desain Website yang Membuat Tamu Langsung Jatuh Hati",
      "portfolio.subtitle":
        "Setiap proyek kami racik sesuai karakter arsitektur dan suasana unik properti Anda — bukan template pasaran.",
      "portfolio.fAll": "Semua",
      "portfolio.fVilla": "Villa Bali",
      "portfolio.fGlamping": "Glamping & Cabin",
      "portfolio.fResort": "Boutique Resort",
      "portfolio.p1Desc":
        "Website direct booking untuk private pool villa di Ubud dengan kalkulator harga per malam, galeri HD, dan konfirmasi instan via WhatsApp.",
      "portfolio.p2Desc":
        "Landing page hangat untuk glamping & wooden cabin di dataran tinggi lengkap dengan paket staycation, add-on BBQ, dan jadwal check-in.",
      "portfolio.p3Desc":
        "Website multi-kamar untuk boutique resort tepi pantai dengan kalender ketersediaan, payment gateway, dan pengalaman mobile super mulus.",
      "portfolio.viewDetail": "Lihat Detail Demo",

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

      "portfolio.eyebrow": "CURATED WORK & PORTFOLIO",
      "portfolio.title": "Websites Crafted to Make Guests Fall in Love at First Click",
      "portfolio.subtitle":
        "Every site is tailored to the architecture, mood, and story of your property — never generic templates.",
      "portfolio.fAll": "All",
      "portfolio.fVilla": "Bali Villa",
      "portfolio.fGlamping": "Glamping & Cabin",
      "portfolio.fResort": "Boutique Resort",
      "portfolio.p1Desc":
        "Direct-booking website for an Ubud private pool villa with nightly rate calculator, HD gallery, and instant WhatsApp booking.",
      "portfolio.p2Desc":
        "Warm highland landing page for a wooden cabin & glamping retreat with staycation packages, BBQ add-ons, and check-in guide.",
      "portfolio.p3Desc":
        "Multi-room beachfront boutique resort website featuring availability calendar, online payments, and silky mobile UX.",
      "portfolio.viewDetail": "Inspect Demo Details",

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
})();
