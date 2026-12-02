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
    services: string;
    works: string;
    process: string;
    pricing: string;
    about: string;
    contact: string;
    cta: string;
  };
  hero: {
    eyebrow: string;
    tagline: string;
    headlineLine1: string;
    headlineLine2: string;
    headlineAccent: string;
    supportingCopy: string;
    primaryCta: string;
    secondaryCta: string;
    scrollIndicator: string;
    interactiveHint: string;
  };
  capabilities: {
    label: string;
    items: string[];
  };
  about: {
    index: string;
    label: string;
    title: string;
    narrative: string;
    secondaryNarrative: string;
    audienceHeading: string;
    audiences: {
      title: string;
      detail: string;
    }[];
  };
  services: {
    index: string;
    label: string;
    title: string;
    subtitle: string;
    idealForLabel: string;
    deliverablesLabel: string;
    consultCta: string;
  };
  works: {
    index: string;
    label: string;
    title: string;
    subtitle: string;
    filterAll: string;
    filterInteractive: string;
    filterBusiness: string;
    filterLanding: string;
    filterPortfolio: string;
    viewProject: string;
    liveAvailable: string;
    localVerified: string;
    modalTechLabel: string;
    modalFeaturesLabel: string;
    modalStatusLabel: string;
    modalVisitLive: string;
    modalNoLiveNote: string;
    modalConsultSimilar: string;
  };
  process: {
    index: string;
    label: string;
    title: string;
    subtitle: string;
    deliverablePrefix: string;
  };
  pricing: {
    index: string;
    label: string;
    title: string;
    badge: string;
    entryPrefix: string;
    entryAmount: string;
    entryCaption: string;
    clarityNote: string;
    factorsTitle: string;
    cta: string;
    ctaSubtext: string;
  };
  contact: {
    index: string;
    label: string;
    headline: string;
    subtitle: string;
    whatsappCardTitle: string;
    whatsappCardDesc: string;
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
    description: string;
    navTitle: string;
    servicesTitle: string;
    contactTitle: string;
    whatsappLabel: string;
    availabilityNote: string;
    rights: string;
  };
}

export const DICTIONARY: Record<Language, TranslationDictionary> = {
  id: {
    meta: {
      title: 'Qanavalle — Studio Digital & Jasa Pembuatan Website Profesional',
      description:
        'Qanavalle adalah studio kreatif digital independen yang merancang dan membangun website modern, landing page konversi tinggi, hingga pengalaman web interaktif 3D mulai dari Rp300.000.',
    },
    a11y: {
      skipToContent: 'Lewati ke konten utama',
      openMenu: 'Buka menu navigasi',
      closeMenu: 'Tutup menu navigasi',
      switchLanguage: 'Ganti bahasa ke English',
      heroCanvasLabel: 'Objek 3D interaktif Qanavalle yang merespons gerakan kursor',
      closeModal: 'Tutup pratinjau proyek',
    },
    nav: {
      home: 'Beranda',
      services: 'Layanan',
      works: 'Karya',
      process: 'Proses',
      pricing: 'Harga',
      about: 'Tentang',
      contact: 'Kontak',
      cta: 'Konsultasi WhatsApp',
    },
    hero: {
      eyebrow: 'STUDIO KREATIF DIGITAL INDEPENDEN',
      tagline: 'Digital Experiences, Crafted Beyond Ordinary.',
      headlineLine1: 'KAMI MEMBANGUN',
      headlineLine2: 'PENGALAMAN DIGITAL',
      headlineAccent: 'YANG MENGGERAKKAN BRAND.',
      supportingCopy:
        'Dari desain strategis hingga pengalaman digital interaktif, Qanavalle mengubah ide menjadi website yang bermakna.',
      primaryCta: 'Mulai Proyek',
      secondaryCta: 'Lihat Karya Kami',
      scrollIndicator: 'Gulir untuk eksplorasi',
      interactiveHint: 'Gerakkan kursor untuk berinteraksi dengan objek 3D',
    },
    capabilities: {
      label: 'KAPABILITAS INTI',
      items: [
        'Web Design',
        'Web Development',
        'Interactive Experiences',
        'Responsive Interfaces',
        'Digital Solutions',
      ],
    },
    about: {
      index: '01',
      label: 'TENTANG QANAVALLE',
      title: 'Dirancang dengan presisi, dibangun untuk berdampak.',
      narrative:
        'Qanavalle adalah studio kreatif digital yang berfokus membangun website melalui perpaduan desain yang terarah, pengembangan yang matang, dan interaksi yang berkesan.',
      secondaryNarrative:
        'Kami tidak menjual template generik. Setiap proyek dimulai dari pemahaman mendalam terhadap karakter brand, kebutuhan audiens, dan tujuan bisnis agar website Anda benar-benar bekerja sebagai aset digital yang kredibel.',
      audienceHeading: 'SIAPA YANG KAMI BANTU',
      audiences: [
        {
          title: 'UMKM & Bisnis Lokal',
          detail: 'Meningkatkan kepercayaan pelanggan dan mempermudah konversi langsung via WhatsApp.',
        },
        {
          title: 'Startup & Korporat',
          detail: 'Antarmuka web modern berstandar internasional yang cepat, terstruktur, dan skalabel.',
        },
        {
          title: 'Komunitas & Organisasi Mahasiswa',
          detail: 'Portal informasi, publikasi kegiatan, dan identitas digital yang rapi dan mudah dikelola.',
        },
        {
          title: 'Personal Brand & Profesional',
          detail: 'Portofolio dan profil digital berkarakter kuat untuk menampilkan karya terbaik Anda.',
        },
      ],
    },
    services: {
      index: '02',
      label: 'LAYANAN KAMI',
      title: 'Solusi web terkurasi untuk setiap tahap pertumbuhan.',
      subtitle:
        'Pilih layanan sesuai kebutuhan bisnis, organisasi, atau personal brand Anda. Setiap proyek dikembangkan responsif dan teroptimasi.',
      idealForLabel: 'Cocok untuk',
      deliverablesLabel: 'Cakupan utama',
      consultCta: 'Konsultasikan Layanan Ini',
    },
    works: {
      index: '03',
      label: 'KARYA TERPILIH',
      title: 'Eksplorasi nyata yang dibangun dan terverifikasi.',
      subtitle:
        'Setiap karya di bawah ini berasal langsung dari arsip proyek pengembangan lokal yang telah diaudit desain, struktur kode, dan tampilannya.',
      filterAll: 'Semua',
      filterInteractive: 'Interactive Experience',
      filterBusiness: 'Website Bisnis',
      filterLanding: 'Landing Page',
      filterPortfolio: 'Portofolio',
      viewProject: 'Lihat Detail',
      liveAvailable: 'Live Preview Tersedia',
      localVerified: 'Build Lokal Terverifikasi',
      modalTechLabel: 'Teknologi',
      modalFeaturesLabel: 'Fitur Utama',
      modalStatusLabel: 'Status Proyek',
      modalVisitLive: 'Buka Live Preview',
      modalNoLiveNote:
        'Proyek ini merupakan build terverifikasi di lingkungan lokal tanpa domain deployment publik.',
      modalConsultSimilar: 'Buat Website Serupa',
    },
    process: {
      index: '04',
      label: 'ALUR KERJA',
      title: 'Proses terstruktur dari konsep hingga peluncuran.',
      subtitle:
        'Enam tahapan yang menjaga kejelasan strategi, kualitas visual, dan keandalan teknis di setiap proyek.',
      deliverablePrefix: 'Output',
    },
    pricing: {
      index: '05',
      label: 'INVESTASI & HARGA',
      title: 'Transparan, fleksibel, dan disesuaikan dengan ruang lingkup.',
      badge: 'PENAWARAN AWAL',
      entryPrefix: 'Solusi website mulai dari',
      entryAmount: 'Rp300.000',
      entryCaption:
        'Harga Rp300.000 adalah titik awal untuk kebutuhan landing page sederhana. Untuk kebutuhan bisnis, fitur khusus, atau pengalaman interaktif kompleks, penawaran disusun secara custom sesuai ruang lingkup proyek.',
      clarityNote:
        'Kami tidak memaksakan paket kaku. Estimasi biaya akhir ditentukan secara transparan berdasarkan faktor berikut:',
      factorsTitle: 'FAKTOR PENENTU BIAYA PROYEK',
      cta: 'Diskusikan Proyek Anda',
      ctaSubtext: 'Konsultasi awal gratis via WhatsApp tanpa komitmen.',
    },
    contact: {
      index: '06',
      label: 'HUBUNGI KAMI',
      headline: 'MARI BANGUN SESUATU YANG BERMAKNA.',
      subtitle:
        'Ceritakan ide, target audiens, atau kebutuhan website Anda. Kami siap membantu merumuskan solusi terbaiknya.',
      whatsappCardTitle: 'Konsultasi Langsung via WhatsApp',
      whatsappCardDesc:
        'Jalur tercepat untuk berdiskusi mengenai konsep website, estimasi pengerjaan, dan penawaran harga yang sesuai.',
      whatsappDirectBtn: 'Chat di WhatsApp Sekarang',
      copyNumber: 'Salin Nomor',
      copiedNumber: 'Nomor Tersalin',
      formTitle: 'Ringkasan Kebutuhan Proyek',
      formHonestNote:
        'Formulir ini memvalidasi detail kebutuhan Anda lalu membuka WhatsApp dengan pesan terstruktur secara otomatis.',
      nameLabel: 'Nama Anda *',
      namePlaceholder: 'Contoh: Budi Santoso',
      orgLabel: 'Bisnis / Organisasi (Opsional)',
      orgPlaceholder: 'Contoh: Kedai Kopi Nusantara / HIMATIF',
      typeLabel: 'Jenis Website (Opsional)',
      typePlaceholder: 'Pilih jenis kebutuhan...',
      budgetLabel: 'Kisaran Anggaran (Opsional)',
      budgetPlaceholder: 'Pilih kisaran anggaran...',
      messageLabel: 'Ceritakan Kebutuhan Anda (Opsional)',
      messagePlaceholder:
        'Jelaskan tujuan website, referensi gaya, atau fitur yang diinginkan...',
      submitCta: 'Kirim Brief ke WhatsApp',
      validationNameRequired: 'Mohon isi nama Anda terlebih dahulu.',
      validationNameMin: 'Nama minimal terdiri dari 2 karakter.',
      projectTypeOptions: [
        'Landing Page',
        'Website Bisnis / UMKM',
        'Website Portofolio',
        'Website Komunitas & Organisasi',
        'Desain UI/UX',
        'Website Interaktif / 3D',
        'Redesign Website',
        'Lainnya / Konsultasi Umum',
      ],
      budgetOptions: [
        'Mulai dari Rp300.000 (Landing Page Dasar)',
        'Rp500.000 – Rp1.500.000',
        'Rp1.500.000 – Rp3.500.000',
        'Rp3.500.000+ (Custom / Interaktif Kompleks)',
        'Belum tahu — butuh saran',
      ],
    },
    footer: {
      description:
        'Studio kreatif digital independen untuk desain, pengembangan website modern, dan pengalaman digital interaktif.',
      navTitle: 'Navigasi',
      servicesTitle: 'Layanan Utama',
      contactTitle: 'Kontak Langsung',
      whatsappLabel: 'WhatsApp Resmi',
      availabilityNote: 'Melayani UMKM, komunitas, profesional, startup, dan korporat.',
      rights: 'Seluruh hak cipta dilindungi.',
    },
  },
  en: {
    meta: {
      title: 'Qanavalle — Digital Creative Studio & Web Development',
      description:
        'Qanavalle is an independent digital creative studio crafting modern websites, high-converting landing pages, and interactive 3D web experiences starting at IDR 300,000.',
    },
    a11y: {
      skipToContent: 'Skip to main content',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
      switchLanguage: 'Switch language to Bahasa Indonesia',
      heroCanvasLabel: 'Qanavalle interactive 3D sculpture responding to pointer movement',
      closeModal: 'Close project preview',
    },
    nav: {
      home: 'Home',
      services: 'Services',
      works: 'Works',
      process: 'Process',
      pricing: 'Pricing',
      about: 'About',
      contact: 'Contact',
      cta: 'WhatsApp Us',
    },
    hero: {
      eyebrow: 'INDEPENDENT DIGITAL CREATIVE STUDIO',
      tagline: 'Digital Experiences, Crafted Beyond Ordinary.',
      headlineLine1: 'WE BUILD',
      headlineLine2: 'DIGITAL EXPERIENCES',
      headlineAccent: 'THAT MOVE BRANDS FORWARD.',
      supportingCopy:
        'From strategic design to immersive digital experiences, Qanavalle transforms ideas into meaningful websites.',
      primaryCta: 'Start a Project',
      secondaryCta: 'Explore Our Works',
      scrollIndicator: 'Scroll to explore',
      interactiveHint: 'Move pointer to interact with the 3D sculpture',
    },
    capabilities: {
      label: 'CORE CAPABILITIES',
      items: [
        'Web Design',
        'Web Development',
        'Interactive Experiences',
        'Responsive Interfaces',
        'Digital Solutions',
      ],
    },
    about: {
      index: '01',
      label: 'ABOUT QANAVALLE',
      title: 'Engineered with precision, designed to resonate.',
      narrative:
        'Qanavalle is a digital creative studio focused on building websites that combine purposeful design, thoughtful engineering, and memorable interactions.',
      secondaryNarrative:
        'We avoid cookie-cutter agency templates. Every build begins with understanding your brand voice, audience behavior, and conversion goals so your site performs as a credible digital flagship.',
      audienceHeading: 'WHO WE BUILD FOR',
      audiences: [
        {
          title: 'SMEs & Local Businesses',
          detail: 'Establish instant trust and convert visitors directly into WhatsApp inquiries.',
        },
        {
          title: 'Startups & Corporates',
          detail: 'Fast, structured, modern web interfaces built to international visual standards.',
        },
        {
          title: 'Communities & Student Orgs',
          detail: 'Accessible information hubs, event showcases, and clean digital identities.',
        },
        {
          title: 'Personal Brands & Freelancers',
          detail: 'Distinctive portfolios and digital profiles that present your best work clearly.',
        },
      ],
    },
    services: {
      index: '02',
      label: 'SERVICES',
      title: 'Tailored web solutions across every stage of growth.',
      subtitle:
        'Select the capability that fits your business, organization, or personal brand. Every build is responsive, fast, and thoughtfully crafted.',
      idealForLabel: 'Ideal for',
      deliverablesLabel: 'Key deliverables',
      consultCta: 'Inquire About This Service',
    },
    works: {
      index: '03',
      label: 'SELECTED WORKS',
      title: 'Verified builds from our development archive.',
      subtitle:
        'Every showcased project below was audited directly from our local development repository with authentic screenshots and verified stacks.',
      filterAll: 'All',
      filterInteractive: 'Interactive Experience',
      filterBusiness: 'Business Website',
      filterLanding: 'Landing Page',
      filterPortfolio: 'Portfolio Website',
      viewProject: 'Inspect Project',
      liveAvailable: 'Live Preview Available',
      localVerified: 'Verified Local Build',
      modalTechLabel: 'Technologies',
      modalFeaturesLabel: 'Key Features',
      modalStatusLabel: 'Development Status',
      modalVisitLive: 'Open Live Preview',
      modalNoLiveNote:
        'This project is a verified local build without a public deployment URL.',
      modalConsultSimilar: 'Build Something Similar',
    },
    process: {
      index: '04',
      label: 'OUR PROCESS',
      title: 'A disciplined workflow from discovery to launch.',
      subtitle:
        'Six transparent stages ensuring strategic clarity, refined visual craft, and reliable engineering.',
      deliverablePrefix: 'Outcome',
    },
    pricing: {
      index: '05',
      label: 'PRICING & SCOPE',
      title: 'Honest entry pricing with custom scope flexibility.',
      badge: 'ENTRY TIER',
      entryPrefix: 'Professional websites starting at',
      entryAmount: 'IDR 300,000',
      entryCaption:
        'IDR 300,000 is our entry tier for a focused starter landing page. Larger business websites, custom features, or interactive 3D builds are quoted transparently based on your exact scope.',
      clarityNote:
        'Rather than forcing rigid packages, your final quotation depends on six concrete parameters:',
      factorsTitle: 'WHAT DETERMINES FINAL PRICING',
      cta: 'Discuss Your Project',
      ctaSubtext: 'Free initial consultation via WhatsApp with zero obligation.',
    },
    contact: {
      index: '06',
      label: 'CONTACT',
      headline: "LET'S BUILD SOMETHING MEANINGFUL.",
      subtitle:
        'Share your goals, timeline, or website idea. We will help translate it into a clear, actionable plan.',
      whatsappCardTitle: 'Direct WhatsApp Consultation',
      whatsappCardDesc:
        'The fastest channel to discuss your concept, timeline, and custom quotation directly.',
      whatsappDirectBtn: 'Chat on WhatsApp',
      copyNumber: 'Copy Number',
      copiedNumber: 'Number Copied',
      formTitle: 'Project Brief Builder',
      formHonestNote:
        'This form validates your inputs locally and opens WhatsApp with a pre-filled structured inquiry message.',
      nameLabel: 'Your Name *',
      namePlaceholder: 'e.g. Alex Pratama',
      orgLabel: 'Business / Organization (Optional)',
      orgPlaceholder: 'e.g. Studio Kopi / Student Council',
      typeLabel: 'Project Type (Optional)',
      typePlaceholder: 'Select project type...',
      budgetLabel: 'Budget Range (Optional)',
      budgetPlaceholder: 'Select budget range...',
      messageLabel: 'Project Details (Optional)',
      messagePlaceholder:
        'Describe your goals, visual references, or features you have in mind...',
      submitCta: 'Send Brief via WhatsApp',
      validationNameRequired: 'Please enter your name before continuing.',
      validationNameMin: 'Name must be at least 2 characters.',
      projectTypeOptions: [
        'Landing Page',
        'Business / SME Website',
        'Portfolio Website',
        'Community & Organization Website',
        'UI/UX Design',
        'Interactive / 3D Website',
        'Website Redesign',
        'Other / General Consultation',
      ],
      budgetOptions: [
        'Starting from IDR 300,000 (Starter Landing Page)',
        'IDR 500,000 – IDR 1,500,000',
        'IDR 1,500,000 – IDR 3,500,000',
        'IDR 3,500,000+ (Custom / Interactive Build)',
        'Not sure yet — need guidance',
      ],
    },
    footer: {
      description:
        'An independent digital creative studio specializing in website design, modern web engineering, and interactive digital experiences.',
      navTitle: 'Navigation',
      servicesTitle: 'Core Services',
      contactTitle: 'Direct Contact',
      whatsappLabel: 'Official WhatsApp',
      availabilityNote: 'Partnering with SMEs, communities, professionals, startups, and corporates.',
      rights: 'All rights reserved.',
    },
  },
};
