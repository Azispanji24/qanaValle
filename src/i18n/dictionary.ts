import type { Language } from '@/types';

export interface TranslationDictionary {
  meta: {
    title: string;
    description: string;
  };
  a11y: {
    skipToContent: string;
    openMenu: string;
    closeMenu: string;
    switchLanguage: string;
    heroCanvasLabel: string;
    closeModal: string;
  };
  nav: {
    home: string;
    works: string;
    services: string;
    studio: string;
    process: string;
    pricing: string;
    contact: string;
    cta: string;
  };
  hero: {
    editionTag: string;
    locationLabel: string;
    headlineWord1: string;
    headlineWord2: string;
    headlineWord3: string;
    supportingCopy: string;
    primaryCta: string;
    secondaryCta: string;
    scrollTag: string;
    marqueeItems: string[];
  };
  works: {
    folio: string;
    label: string;
    title: string;
    subtitle: string;
    filterAll: string;
    filterInteractive: string;
    filterBusiness: string;
    filterLanding: string;
    filterPortfolio: string;
    featuredTag: string;
    viewProject: string;
    archiveTitle: string;
    liveAvailable: string;
    localVerified: string;
    modalTechLabel: string;
    modalFeaturesLabel: string;
    modalStatusLabel: string;
    modalVisitLive: string;
    modalNoLiveNote: string;
    modalConsultSimilar: string;
  };
  services: {
    folio: string;
    label: string;
    title: string;
    subtitle: string;
    idealForLabel: string;
    deliverablesLabel: string;
    consultCta: string;
  };
  studio: {
    folio: string;
    label: string;
    stampTop: string;
    stampBottom: string;
    headline: string;
    manifesto: string;
    pillars: {
      code: string;
      title: string;
      copy: string;
    }[];
  };
  process: {
    folio: string;
    label: string;
    title: string;
    deliverablePrefix: string;
  };
  pricing: {
    folio: string;
    label: string;
    badge: string;
    prefix: string;
    amount: string;
    note: string;
    scopeTitle: string;
    cta: string;
  };
  contact: {
    folio: string;
    label: string;
    headlineLine1: string;
    headlineLine2: string;
    headlineLine3: string;
    subtitle: string;
    whatsappDirectLabel: string;
    whatsappDirectBtn: string;
    copyNumber: string;
    copiedNumber: string;
    formTitle: string;
    formHonestNote: string;
    nameLabel: string;
    namePlaceholder: string;
    orgLabel: string;
    orgPlaceholder: string;
    typeLabel: string;
    typePlaceholder: string;
    budgetLabel: string;
    budgetPlaceholder: string;
    messageLabel: string;
    messagePlaceholder: string;
    submitCta: string;
    validationNameRequired: string;
    validationNameMin: string;
    projectTypeOptions: string[];
    budgetOptions: string[];
  };
  footer: {
    edition: string;
    description: string;
    navTitle: string;
    servicesTitle: string;
    contactTitle: string;
    rights: string;
  };
}

export const DICTIONARY: Record<Language, TranslationDictionary> = {
  id: {
    meta: {
      title: 'QANAVALLE — Experimental Digital Studio & Web Experiences',
      description:
        'Studio kreatif digital independen. Kami merancang dan membangun pengalaman digital berkarakter, tipografi eksperimental, dan website interaktif mulai dari Rp300.000.',
    },
    a11y: {
      skipToContent: 'Lewati ke konten utama',
      openMenu: 'Buka menu navigasi',
      closeMenu: 'Tutup menu navigasi',
      switchLanguage: 'Ganti bahasa ke English',
      heroCanvasLabel: 'Panggung poster interaktif 3D Qanavalle yang merespons kursor',
      closeModal: 'Tutup pratinjau proyek',
    },
    nav: {
      home: 'Beranda',
      works: 'Karya',
      services: 'Layanan',
      studio: 'Studio',
      process: 'Proses',
      pricing: 'Harga',
      contact: 'Kontak',
      cta: 'Mulai Proyek',
    },
    hero: {
      editionTag: 'EXHIBITION 01 // DIGITAL CREATIVE STUDIO',
      locationLabel: 'IDN — INDEPENDENT',
      headlineWord1: 'IDEAS.',
      headlineWord2: 'DIBUAT',
      headlineWord3: 'NYATA.',
      supportingCopy: 'Kami merancang dan membangun pengalaman digital dengan karakter.',
      primaryCta: 'Mulai Proyek',
      secondaryCta: 'Lihat Karya',
      scrollTag: 'GULIR PAMERAN ↓',
      marqueeItems: [
        'EXPERIMENTAL POSTER WEB',
        'EDITORIAL TYPOGRAPHY',
        'INTERACTIVE 3D EXPERIENCES',
        'QANAVALLE DIGITAL STUDIO',
        'CUSTOM WEB ENGINEERING',
      ],
    },
    works: {
      folio: '02 // SELECTED WORKS',
      label: 'PAMERAN KARYA TERVERIFIKASI',
      title: 'KARYA PILIHAN.',
      subtitle:
        'Proyek nyata yang diaudit langsung dari arsip pengembangan lokal—ditampilkan sebagai poster digital independen.',
      filterAll: 'SEMUA (6)',
      filterInteractive: 'INTERACTIVE',
      filterBusiness: 'BISNIS',
      filterLanding: 'LANDING',
      filterPortfolio: 'PORTOFOLIO',
      featuredTag: 'POSTER PILIHAN',
      viewProject: 'Buka Studi Kasus',
      archiveTitle: 'INDEKS PAMERAN LAINNYA',
      liveAvailable: 'LIVE PREVIEW',
      localVerified: 'VERIFIED BUILD',
      modalTechLabel: 'Teknologi',
      modalFeaturesLabel: 'Fitur Terverifikasi',
      modalStatusLabel: 'Status Proyek',
      modalVisitLive: 'Kunjungi Live URL',
      modalNoLiveNote:
        'Build lokal terverifikasi tanpa domain publik eksternal.',
      modalConsultSimilar: 'Buat Website Serupa via WhatsApp',
    },
    services: {
      folio: '03 // SERVICES',
      label: 'KAPABILITAS & LAYANAN',
      title: 'APA YANG KAMI BANGUN.',
      subtitle:
        'Klik atau arahkan kursor pada tiap baris layanan untuk melihat cakupan, audiens ideal, dan konsultasi langsung.',
      idealForLabel: 'Cocok untuk',
      deliverablesLabel: 'Deliverables',
      consultCta: 'Diskusikan Layanan Ini',
    },
    studio: {
      folio: '04 // STUDIO',
      label: 'FILOSOFI STUDIO',
      stampTop: 'LOST IN THE NOISE?',
      stampBottom: 'CRAFTED WITH INTENT',
      headline: 'BUKAN SEKADAR TEMPLATE.',
      manifesto: 'Bukan sekadar website. Setiap detail punya alasan.',
      pillars: [
        {
          code: 'A',
          title: 'Pemikiran Independen',
          copy: 'Setiap struktur halaman dan komposisi lahir dari karakter brand Anda, bukan dari template SaaS massal.',
        },
        {
          code: 'B',
          title: 'Desain Berkesadaran',
          copy: 'Tipografi, kontras warna, ruang kosong, dan lapisan visual bekerja bersama memandu perhatian pengunjung.',
        },
        {
          code: 'C',
          title: 'Eksekusi Fungsional',
          copy: 'Kode bersih, responsif di semua ukuran layar, cepat dimuat, dan siap mengonversi pengunjung lewat WhatsApp.',
        },
      ],
    },
    process: {
      folio: '05 // CREATIVE PROCESS',
      label: 'ALUR EKSEKUSI',
      title: 'LIMA BABAK EKSEKUSI.',
      deliverablePrefix: 'OUTPUT',
    },
    pricing: {
      folio: '06 // PRICING',
      label: 'INVESTASI PROYEK',
      badge: 'TITIK AWAL',
      prefix: 'Mulai dari',
      amount: 'Rp300.000',
      note: 'Rp300.000 adalah harga awal untuk kebutuhan landing page sederhana. Biaya akhir disesuaikan secara transparan berdasarkan ruang lingkup, jumlah halaman, kompleksitas desain/interaksi, dan fitur yang dibutuhkan.',
      scopeTitle: 'DITENTUKAN OLEH RUANG LINGKUP · HALAMAN · KOMPLEKSITAS · FUNGSIONALITAS',
      cta: 'MARI DISKUSIKAN PROYEK ANDA',
    },
    contact: {
      folio: '07 // CONTACT',
      label: 'MARI BERKOLABORASI',
      headlineLine1: 'APA YANG',
      headlineLine2: 'KITA BUAT',
      headlineLine3: 'SELANJUTNYA?',
      subtitle:
        'Kirim ringkasan kebutuhan Anda—formulir ini memvalidasi input lalu langsung menyusun pesan WhatsApp ke Qanavalle.',
      whatsappDirectLabel: 'JALUR LANGSUNG WHATSAPP',
      whatsappDirectBtn: 'Chat via WhatsApp Sekarang',
      copyNumber: 'Salin Nomor',
      copiedNumber: 'Tersalin',
      formTitle: 'FORM BRIEF WHATSAPP',
      formHonestNote:
        'Tanpa database pihak ketiga: setelah validasi, pesan terstruktur Anda langsung dibuka di WhatsApp.',
      nameLabel: 'Nama Anda *',
      namePlaceholder: 'Contoh: Azis / Rina',
      orgLabel: 'Brand / Organisasi (Opsional)',
      orgPlaceholder: 'UMKM, Komunitas, Startup, Personal...',
      typeLabel: 'Jenis Website (Opsional)',
      typePlaceholder: 'Pilih kategori...',
      budgetLabel: 'Estimasi Anggaran (Opsional)',
      budgetPlaceholder: 'Pilih kisaran...',
      messageLabel: 'Catatan Proyek (Opsional)',
      messagePlaceholder: 'Ceritakan ide, gaya visual, atau target peluncuran...',
      submitCta: 'Kirim Brief ke WhatsApp',
      validationNameRequired: 'Mohon isi nama Anda terlebih dahulu.',
      validationNameMin: 'Nama minimal 2 karakter.',
      projectTypeOptions: [
        'Website Development',
        'Landing Page',
        'Business Website',
        'Portfolio Website',
        'Community Website',
        'UI/UX Design',
        'Interactive Web Experience',
        'Website Redesign',
      ],
      budgetOptions: [
        'Mulai dari Rp300.000 (Landing Page Dasar)',
        'Rp500.000 – Rp1.500.000',
        'Rp1.500.000 – Rp3.500.000',
        'Rp3.500.000+ (Custom / Interaktif)',
        'Belum pasti — butuh diskusi',
      ],
    },
    footer: {
      edition: 'EXHIBITION EDITION // QANAVALLE',
      description:
        'Studio kreatif digital independen. Merancang website berkarakter dan pengalaman web interaktif.',
      navTitle: 'NAVIGASI',
      servicesTitle: 'LAYANAN',
      contactTitle: 'KONTAK',
      rights: 'Seluruh hak cipta dilindungi.',
    },
  },
  en: {
    meta: {
      title: 'QANAVALLE — Experimental Digital Studio & Web Experiences',
      description:
        'Independent digital creative studio designing and engineering bold websites, editorial typography, and interactive digital experiences starting at IDR 300,000.',
    },
    a11y: {
      skipToContent: 'Skip to main content',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
      switchLanguage: 'Switch language to Bahasa Indonesia',
      heroCanvasLabel: 'Qanavalle interactive 3D poster stage responding to pointer movement',
      closeModal: 'Close project preview',
    },
    nav: {
      home: 'Home',
      works: 'Works',
      services: 'Services',
      studio: 'Studio',
      process: 'Process',
      pricing: 'Pricing',
      contact: 'Contact',
      cta: 'Start Project',
    },
    hero: {
      editionTag: 'EXHIBITION 01 // DIGITAL CREATIVE STUDIO',
      locationLabel: 'IDN — INDEPENDENT',
      headlineWord1: 'IDEAS.',
      headlineWord2: 'MADE',
      headlineWord3: 'VISIBLE.',
      supportingCopy: 'We design and build digital experiences with a point of view.',
      primaryCta: 'Start a Project',
      secondaryCta: 'Explore Works',
      scrollTag: 'SCROLL EXHIBITION ↓',
      marqueeItems: [
        'EXPERIMENTAL POSTER WEB',
        'EDITORIAL TYPOGRAPHY',
        'INTERACTIVE 3D EXPERIENCES',
        'QANAVALLE DIGITAL STUDIO',
        'CUSTOM WEB ENGINEERING',
      ],
    },
    works: {
      folio: '02 // SELECTED WORKS',
      label: 'VERIFIED EXHIBITION ARCHIVE',
      title: 'SELECTED WORKS.',
      subtitle:
        'Real projects audited directly from our local development environment—curated as independent digital posters.',
      filterAll: 'ALL (6)',
      filterInteractive: 'INTERACTIVE',
      filterBusiness: 'BUSINESS',
      filterLanding: 'LANDING',
      filterPortfolio: 'PORTFOLIO',
      featuredTag: 'FEATURED POSTER',
      viewProject: 'Inspect Poster',
      archiveTitle: 'EXHIBITION INDEX',
      liveAvailable: 'LIVE PREVIEW',
      localVerified: 'VERIFIED BUILD',
      modalTechLabel: 'Technologies',
      modalFeaturesLabel: 'Verified Features',
      modalStatusLabel: 'Project Status',
      modalVisitLive: 'Open Live Preview',
      modalNoLiveNote:
        'Verified local build without an external public deployment URL.',
      modalConsultSimilar: 'Build Similar via WhatsApp',
    },
    services: {
      folio: '03 // SERVICES',
      label: 'STUDIO CAPABILITIES',
      title: 'WHAT WE CRAFT.',
      subtitle:
        'Select or hover any typographic row to inspect ideal clients, deliverables, and direct inquiry actions.',
      idealForLabel: 'Ideal for',
      deliverablesLabel: 'Deliverables',
      consultCta: 'Inquire About This',
    },
    studio: {
      folio: '04 // STUDIO',
      label: 'STUDIO MANIFESTO',
      stampTop: 'LOST IN THE NOISE?',
      stampBottom: 'CRAFTED WITH INTENT',
      headline: 'NOT ANOTHER TEMPLATE STUDIO.',
      manifesto: 'Independent thinking. Intentional design. Digital execution.',
      pillars: [
        {
          code: 'A',
          title: 'Independent Thinking',
          copy: 'Every page composition is art-directed around your brand voice rather than recycled agency templates.',
        },
        {
          code: 'B',
          title: 'Intentional Design',
          copy: 'Oversized typography, bold color contrast, and layered motion work together to hold attention.',
        },
        {
          code: 'C',
          title: 'Digital Execution',
          copy: 'Clean, responsive code built for real-world speed, accessibility, and direct WhatsApp conversion.',
        },
      ],
    },
    process: {
      folio: '05 // CREATIVE PROCESS',
      label: 'WORKFLOW SEQUENCE',
      title: 'FIVE STAGES TO LAUNCH.',
      deliverablePrefix: 'OUTPUT',
    },
    pricing: {
      folio: '06 // PRICING',
      label: 'PROJECT INVESTMENT',
      badge: 'STARTING TIER',
      prefix: 'Starting at',
      amount: 'IDR 300,000',
      note: 'IDR 300,000 is our entry rate for a focused landing page. Final quotation is tailored transparently based on project scope, number of pages, design/interaction complexity, and required functionality.',
      scopeTitle: 'DETERMINED BY SCOPE · PAGES · COMPLEXITY · FUNCTIONALITY',
      cta: "LET'S DISCUSS YOUR PROJECT",
    },
    contact: {
      folio: '07 // CONTACT',
      label: 'START A CONVERSATION',
      headlineLine1: 'WHAT ARE',
      headlineLine2: 'WE MAKING',
      headlineLine3: 'NEXT?',
      subtitle:
        'Share your project outline—this brief builder validates locally and opens a prefilled WhatsApp conversation with Qanavalle.',
      whatsappDirectLabel: 'DIRECT WHATSAPP LINE',
      whatsappDirectBtn: 'Chat on WhatsApp Now',
      copyNumber: 'Copy Number',
      copiedNumber: 'Copied',
      formTitle: 'WHATSAPP BRIEF BUILDER',
      formHonestNote:
        'No third-party database: once validated, your structured inquiry opens directly in WhatsApp.',
      nameLabel: 'Your Name *',
      namePlaceholder: 'e.g. Alex / Nadia',
      orgLabel: 'Brand / Organization (Optional)',
      orgPlaceholder: 'SME, Community, Startup, Personal...',
      typeLabel: 'Project Type (Optional)',
      typePlaceholder: 'Select category...',
      budgetLabel: 'Estimated Budget (Optional)',
      budgetPlaceholder: 'Select range...',
      messageLabel: 'Project Notes (Optional)',
      messagePlaceholder: 'Tell us about your idea, aesthetic, or timeline...',
      submitCta: 'Send Brief via WhatsApp',
      validationNameRequired: 'Please enter your name first.',
      validationNameMin: 'Name must be at least 2 characters.',
      projectTypeOptions: [
        'Website Development',
        'Landing Page',
        'Business Website',
        'Portfolio Website',
        'Community Website',
        'UI/UX Design',
        'Interactive Web Experience',
        'Website Redesign',
      ],
      budgetOptions: [
        'Starting at IDR 300,000 (Starter Landing Page)',
        'IDR 500,000 – IDR 1,500,000',
        'IDR 1,500,000 – IDR 3,500,000',
        'IDR 3,500,000+ (Custom / Interactive)',
        'Not sure yet — let us advise',
      ],
    },
    footer: {
      edition: 'EXHIBITION EDITION // QANAVALLE',
      description:
        'Independent digital creative studio crafting expressive websites and interactive digital experiences.',
      navTitle: 'NAVIGATION',
      servicesTitle: 'SERVICES',
      contactTitle: 'CONTACT',
      rights: 'All rights reserved.',
    },
  },
};
