import type { ProjectItem } from '@/types';

const BASE = import.meta.env.BASE_URL;

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: 'ikapmi-bandung',
    title: 'IKAPMI Bandung',
    categoryKey: 'landing',
    categoryLabel: {
      id: 'Portal Komunitas',
      en: 'Community Portal',
    },
    summary: {
      id: 'Portal web resmi Ikatan Keluarga & Alumni PMUQI Regional Bandung dengan database alumni dan panduan kampus.',
      en: 'Official community & alumni network portal for IKAPMI Regional Bandung featuring an alumni database and campus guides.',
    },
    description: {
      id: 'Platform digital resmi IKAPMI Regional Bandung yang mengusung semangat "Sadulur Ngahiji di Tatar Sunda" sebagai simpul silaturahmi 300+ alumni Pesantren Modern Ummul Quro Al-Islami di Bandung Raya, lengkap dengan database alumni, informasi perkuliahan di 10+ kampus, warta, dan galeri kegiatan.',
      en: 'Official digital platform for IKAPMI Regional Bandung connecting 300+ alumni across 10+ universities in Bandung Raya, complete with an alumni database registry, university admission guides, editorial newsroom, and activity gallery.',
    },
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Vite'],
    features: {
      id: [
        'Direktori & pendaftaran Database Alumni terstruktur untuk 300+ anggota',
        'Panduan Kampus & Informasi Perkuliahan Bandung Raya',
        'Halaman Struktur Kepengurusan, Pelindung, Warta, dan Galeri Regional',
        'Antarmuka editorial bersih dengan navigasi responsif desktop & mobile',
      ],
      en: [
        'Structured Alumni Database registry supporting 300+ regional members',
        'Greater Bandung University Guide & Academic Information hub',
        'Leadership directory, editorial newsroom, and event gallery',
        'Clean editorial UI with responsive desktop and mobile navigation',
      ],
    },
    screenshot: `${BASE}assets/portfolio/ikapmi-bandung.webp`,
    screenshotAlt: {
      id: 'Tangkapan layar website resmi IKAPMI Regional Bandung menampilkan hero Sadulur Ngahiji di Tatar Sunda',
      en: 'Screenshot of official IKAPMI Regional Bandung website hero section',
    },
    liveUrl: 'https://ikapmibandung.id/',
    status: 'live',
    statusLabel: {
      id: 'Live Preview Tersedia',
      en: 'Live Preview Available',
    },
    yearNote: 'EXHIBITION / 01',
  },
  {
    id: 'elkaafie-center',
    title: 'El-Kaafie Center',
    categoryKey: 'business',
    categoryLabel: {
      id: 'Konsultan Pendidikan',
      en: 'Education Consultant',
    },
    summary: {
      id: 'Platform web resmi El-Kaafie Center untuk persiapan kuliah Universitas Al-Azhar Mesir, Ma’had SMA & Yordania.',
      en: 'Official Next.js web platform for El-Kaafie Center guiding students into Al-Azhar Cairo & Jordan universities.',
    },
    description: {
      id: 'Platform web modern El-Kaafie Center ("Gerbang Resmi. Kuliah Timur Tengah.") yang menghadirkan pendaftaran Kelas Persiapan Bahasa Arab Markaz Tathwir, simulasi ujian Tahdid Mustawa & bimbingan Hadatsah Muadalah (99% kelulusan), informasi studi Mesir & Yordania, hingga pengurusan berkas & asrama Kairo.',
      en: 'Modern web application for El-Kaafie Center featuring Markaz Tathwir Arabic preparation class registration, Tahdid Mustawa test simulation & Hadatsah Muadalah mentoring (99% pass rate), Egypt & Jordan study pathways, and integrated WhatsApp consultation.',
    },
    technologies: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Vercel'],
    features: {
      id: [
        'Hero interaktif & etalase Program Persiapan Al-Azhar Mesir & Yordania',
        'Alur pendaftaran Kelas Bahasa Arab Markaz Tathwir & simulasi Tahdid Mustawa',
        'Statistik kelulusan, galeri kegiatan mahasiswa, dan halaman Artikel edukasi',
        'Integrasi konsultasi langsung WhatsApp admin & tampilan responsif mobile',
      ],
      en: [
        'Interactive hero & program showcase for Al-Azhar Egypt and Jordan pathways',
        'Online Arabic Prep Class & Tahdid Mustawa exam simulation workflows',
        'Outcome metrics, student gallery showcase, and admissions articles',
        'Direct WhatsApp admin integration across desktop and mobile viewports',
      ],
    },
    screenshot: `${BASE}assets/portfolio/elkaafie-center.webp`,
    screenshotAlt: {
      id: 'Tangkapan layar website El-Kaafie Center Gerbang Resmi Kuliah Timur Tengah',
      en: 'Screenshot of El-Kaafie Center Middle East Education Consultancy website',
    },
    liveUrl: 'https://elkaafieedu-web.vercel.app/',
    status: 'live',
    statusLabel: {
      id: 'Live Preview Tersedia',
      en: 'Live Preview Available',
    },
    yearNote: 'EXHIBITION / 02',
  },
  {
    id: 'dashboard-agen-villa',
    title: 'Dashboard Agen Villa',
    categoryKey: 'business',
    categoryLabel: {
      id: 'Dashboard Keuangan',
      en: 'Finance Dashboard',
    },
    summary: {
      id: 'Dasbor manajemen keuangan dan pemantauan multi-villa berbasis React, Recharts, dan sinkronisasi spreadsheet.',
      en: 'Multi-villa finance intelligence & operations dashboard built with React, Recharts, and spreadsheet sync.',
    },
    description: {
      id: 'Aplikasi web terpusat untuk pemilik & agen properti dalam memantau performa beberapa unit villa sekaligus: ringkasan pendapatan, beban operasional, piutang booking, grafik arus kas harian/mingguan/bulanan, ekspor laporan Excel, serta analisis keuangan AI.',
      en: 'Centralized web dashboard enabling villa owners and agents to track multi-property performance: live revenue KPIs, operating expenses, outstanding bookings, daily/weekly/monthly cashflow charts, Excel exports, and AI financial insights.',
    },
    technologies: ['React 18', 'Vite', 'Tailwind CSS v4', 'Recharts', 'FastAPI'],
    features: {
      id: [
        'Ringkasan KPI real-time & grafik perbandingan pendapatan vs pengeluaran (Recharts)',
        'Filter multi-properti per unit villa beserta navigasi periode bulanan & tahunan',
        'Modul Manajemen Villa, Daftar Transaksi, Pantau Pembayaran & Ekspor Excel',
        'Kontrol akses peran (Owner & Staf Admin) dengan Analisis AI & Log Audit',
      ],
      en: [
        'Real-time KPI cards & interactive revenue vs expense charts (Recharts)',
        'Multi-villa selector with monthly and yearly period navigation',
        'Villa Management, Transactions, Payment Tracking & Excel Report exports',
        'Role-based access control (Owner & Admin Staff) with AI Insights & Audit Logs',
      ],
    },
    screenshot: `${BASE}assets/portfolio/dashboard-villa-agen.webp`,
    screenshotAlt: {
      id: 'Tangkapan layar antarmuka Dashboard Agen Villa menampilkan ringkasan keuangan dan grafik performa',
      en: 'Screenshot of Dashboard Agen Villa showing financial overview KPIs and analytics chart',
    },
    status: 'verified-local',
    statusLabel: {
      id: 'Build Lokal Terverifikasi',
      en: 'Verified Local Build',
    },
    yearNote: 'EXHIBITION / 03',
  },
  {
    id: 'aurabank',
    title: 'AuraBank',
    categoryKey: 'business',
    categoryLabel: {
      id: 'Website Bisnis',
      en: 'Business Website',
    },
    summary: {
      id: 'Konsep terminal perbankan digital modern dengan kartu 3D interaktif dan simulator aset.',
      en: 'Next-generation digital neobank web concept featuring an interactive 3D card and asset simulator.',
    },
    description: {
      id: 'AuraBank dirancang dengan tema Cyber Obsidian yang presisi untuk menampilkan ekosistem perbankan digital: kartu Platinum Quantum 3D yang merespons kursor, simulasi dashboard kapital, analitik radial, dan tabungan berjangka.',
      en: 'AuraBank combines a precision dark-mode financial aesthetic with interactive web engineering: a cursor-responsive 3D Platinum Quantum card, live capital dashboard simulator, radial asset analytics, and yield vaults.',
    },
    technologies: ['HTML5', 'CSS3', 'Tailwind CSS', 'JavaScript'],
    features: {
      id: [
        'Simulasi kartu Platinum Quantum 3D berbasis CSS & pointer tracking',
        'Simulator transaksi & penukaran aset interaktif',
        'Grafik analitik radial & sparkline pertumbuhan aset',
        'Navigasi glassmorphism dengan indikator status sistem',
      ],
      en: [
        'Pointer-reactive 3D CSS Platinum Quantum card showcase',
        'Interactive capital transfer & dashboard simulator',
        'Radial portfolio allocation & sparkline trend visuals',
        'Glassmorphic navigation bar with live status indicator',
      ],
    },
    screenshot: `${BASE}assets/portfolio/aura-bank.webp`,
    screenshotAlt: {
      id: 'Tangkapan layar website AuraBank menampilkan hero gelap dan kartu 3D Platinum Quantum',
      en: 'Screenshot of AuraBank website showing dark hero and 3D Platinum Quantum card',
    },
    liveUrl: 'https://azispanji24.github.io/Aura-Bank/',
    status: 'live',
    statusLabel: {
      id: 'Live Preview Tersedia',
      en: 'Live Preview Available',
    },
    yearNote: 'EXHIBITION / 04',
  },
  {
    id: 'aura-ventures',
    title: 'Aura Ventures',
    categoryKey: 'landing',
    categoryLabel: {
      id: 'Landing Page',
      en: 'Landing Page',
    },
    summary: {
      id: 'Landing page modal ventura institusional berdesain editorial dengan sistem dwibahasa ID/EN.',
      en: 'Editorial institutional venture capital landing page with native ID/EN bilingual switching.',
    },
    description: {
      id: 'Aura Ventures menghadirkan pendekatan tata letak Swiss-editorial yang bersih dan berwibawa. Dilengkapi pengalih bahasa Indonesia/Inggris instan, bagian tesis investasi, etalase portofolio, profil kepemimpinan, dan ruang berita.',
      en: 'Aura Ventures applies a restrained Swiss-editorial grid system to convey institutional clarity. Includes instant ID/EN language switching, investment thesis pillars, portfolio grid, leadership section, and newsroom.',
    },
    technologies: ['HTML5', 'Tailwind CSS', 'CSS3', 'JavaScript'],
    features: {
      id: [
        'Sistem dwibahasa ID/EN dinamis pada seluruh konten halaman',
        'Komposisi editorial bersih dengan hierarki tipografi tegas',
        'Enam bagian terstruktur: About, Thesis, Portfolio, Leadership, News, Contact',
        'Responsif rapi di desktop maupun mobile',
      ],
      en: [
        'Dynamic ID/EN bilingual toggle across page content',
        'Editorial layout with high-contrast typographic hierarchy',
        'Six structured sections: About, Thesis, Portfolio, Leadership, News, Contact',
        'Responsive grid system tailored across viewports',
      ],
    },
    screenshot: `${BASE}assets/portfolio/aura-ventures.webp`,
    screenshotAlt: {
      id: 'Tangkapan layar website Aura Ventures dengan tata letak editorial kontras tinggi',
      en: 'Screenshot of Aura Ventures website featuring high-contrast editorial layout',
    },
    liveUrl: 'https://azispanji24.github.io/Aura-ven-company/',
    status: 'live',
    statusLabel: {
      id: 'Live Preview Tersedia',
      en: 'Live Preview Available',
    },
    yearNote: 'EXHIBITION / 05',
  },
  {
    id: 'nexora-labs',
    title: 'Nexora Labs',
    categoryKey: 'interactive',
    categoryLabel: {
      id: 'Interactive Experience',
      en: 'Interactive Experience',
    },
    summary: {
      id: 'Konsep website studio teknologi futuristik dengan visual wireframe geometris interaktif.',
      en: 'Futuristic technology studio website concept featuring interactive geometric wireframe visuals.',
    },
    description: {
      id: 'Nexora Labs mengeksplorasi estetika dark-tech yang menggabungkan tipografi serif-sans kontras tinggi dengan objek wireframe geometris di hero section, matriks solusi 6 layanan, dan etalase studi kasus.',
      en: 'Nexora Labs explores a dark-tech aesthetic pairing high-contrast typography with a central geometric wireframe centerpiece, a 6-card solutions matrix, and structured project showcases.',
    },
    technologies: ['HTML5', 'Tailwind CSS', 'Canvas / Web Interaction', 'JavaScript'],
    features: {
      id: [
        'Hero futuristik dengan visual geometri wireframe terpusat',
        'Matriks kapabilitas & solusi rekayasa digital',
        'Animasi scroll-reveal terarah antar bagian halaman',
        'Navigasi tetap responsif di berbagai ukuran layar',
      ],
      en: [
        'Futuristic hero centered around geometric wireframe visuals',
        'Digital engineering solutions & capability matrix',
        'Scroll-triggered section reveal transitions',
        'Responsive dark-mode layout across screen sizes',
      ],
    },
    screenshot: `${BASE}assets/portfolio/nexora-labs.webp`,
    screenshotAlt: {
      id: 'Tangkapan layar website Nexora Labs dengan latar gelap dan wireframe geometris',
      en: 'Screenshot of Nexora Labs website with dark backdrop and geometric wireframe',
    },
    liveUrl: 'https://azispanji24.github.io/Nexora-Company/',
    status: 'live',
    statusLabel: {
      id: 'Live Preview Tersedia',
      en: 'Live Preview Available',
    },
    yearNote: 'EXHIBITION / 06',
  },
];
