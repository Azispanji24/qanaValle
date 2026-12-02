import type { ProjectItem } from '@/types';

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: 'ourgallery',
    title: 'OurGallery',
    categoryKey: 'interactive',
    categoryLabel: {
      id: 'Interactive Experience',
      en: 'Interactive Experience',
    },
    summary: {
      id: 'Buku memori digital interaktif berbasis design recipe dengan 4 dunia visual berbeda.',
      en: 'Recipe-driven interactive digital memory book rendering 4 distinct atmospheric visual chapters.',
    },
    description: {
      id: 'OurGallery mengubah koleksi foto menjadi bab cerita hidup melalui Visual Engine berbasis TypeScript. Setiap bab memiliki atmosfer unik—mulai dari efek gelombang laut, kunang-kunang hutan, refleksi neon Tokyo, hingga polaroid interaktif.',
      en: 'OurGallery transforms photo collections into living story chapters powered by a TypeScript Visual Engine. Each chapter renders a distinct atmosphere—from ocean parallax and wave shaders to Tokyo neon reels and interactive polaroid stacks.',
    },
    technologies: ['React 19', 'TypeScript', 'Vite', 'Tailwind CSS v4', 'Framer Motion', 'Lenis'],
    features: {
      id: [
        'ThemeOrchestrator & VisualEngine berbasis skema JSON/TS',
        'Efek partikel kanvas, shader gelombang, dan smooth scroll Lenis',
        'Modal AI Recipe Studio & navigasi daftar isi interaktif',
        'Mendukung prefers-reduced-motion & adaptive motion control',
      ],
      en: [
        'Composable ThemeOrchestrator & VisualEngine driven by typed recipes',
        'Canvas particle fields, wave layer shaders & Lenis smooth scroll',
        'Interactive AI Recipe Studio modal & table of contents drawer',
        'Built-in prefers-reduced-motion & adaptive motion controls',
      ],
    },
    screenshot: `${import.meta.env.BASE_URL}projects/ourgallery.webp`,
    screenshotAlt: {
      id: 'Tangkapan layar antarmuka OurGallery menampilkan bab Amalfi Sun & Azure Tides',
      en: 'Screenshot of OurGallery interface showcasing the Amalfi Sun & Azure Tides chapter',
    },
    status: 'verified-local',
    statusLabel: {
      id: 'Build Lokal Terverifikasi',
      en: 'Verified Local Build',
    },
    yearNote: 'React + Motion',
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
    screenshot: `${import.meta.env.BASE_URL}projects/aura-bank.webp`,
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
    yearNote: 'Fintech Concept',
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
    screenshot: `${import.meta.env.BASE_URL}projects/aura-ventures.webp`,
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
    yearNote: 'Editorial Concept',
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
      id: 'Konsep website studio teknologi futuristik dengan visual bola wireframe 3D interaktif.',
      en: 'Futuristic technology studio website concept featuring an interactive 3D wireframe sphere.',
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
    screenshot: `${import.meta.env.BASE_URL}projects/nexora-labs.webp`,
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
    yearNote: 'Tech Studio Concept',
  },
  {
    id: 'klipflow',
    title: 'KlipFlow AI Studio',
    categoryKey: 'business',
    categoryLabel: {
      id: 'Website Bisnis',
      en: 'Business Website',
    },
    summary: {
      id: 'Aplikasi web full-stack AI Video Clipper dengan alur pemrosesan video berdurasi panjang menjadi klip vertikal.',
      en: 'Full-stack AI Video Clipper web application interface turning long-form videos into vertical clips.',
    },
    description: {
      id: 'KlipFlow adalah aplikasi web studio AI dengan antarmuka React + Radix UI + Framer Motion yang terhubung ke backend pemrosesan video. Mencakup input URL/unggah file, halaman pemrosesan real-time, dan halaman pratinjau hasil klip.',
      en: 'KlipFlow is a full-stack AI studio web app built with React, Radix UI, and Framer Motion connected to a Python video processing backend. Includes URL/upload ingestion, multi-stage processing view, and clip preview dashboard.',
    },
    technologies: ['React', 'Tailwind CSS', 'Radix UI', 'Framer Motion', 'FastAPI'],
    features: {
      id: [
        'Alur multi-halaman: Dashboard, Processing Status & Clip Results',
        'Dual input mode: tautan video atau unggah file langsung',
        'Modal pratinjau klip & sistem komponen Radix UI terstruktur',
        'Desain dark studio dengan fokus kegunaan yang jelas',
      ],
      en: [
        'Multi-route architecture: Dashboard, Processing & Clip Results',
        'Dual ingestion UI: URL submission and direct file upload',
        'Interactive clip preview modal built on Radix UI primitives',
        'Focused dark studio interface with clear workflow feedback',
      ],
    },
    screenshot: `${import.meta.env.BASE_URL}projects/klipflow.webp`,
    screenshotAlt: {
      id: 'Tangkapan layar aplikasi web KlipFlow AI Studio',
      en: 'Screenshot of KlipFlow AI Studio web application',
    },
    status: 'verified-local',
    statusLabel: {
      id: 'Build Lokal Terverifikasi',
      en: 'Verified Local Build',
    },
    yearNote: 'Fullstack Web App',
  },
  {
    id: 'azis-portfolio',
    title: 'Azis Panjo Portfolio',
    categoryKey: 'portfolio',
    categoryLabel: {
      id: 'Portofolio',
      en: 'Portfolio Website',
    },
    summary: {
      id: 'Website portofolio creative developer dengan tipografi editorial dan efek pratinjau mengikuti kursor.',
      en: 'Creative developer portfolio featuring editorial typography and physics-based cursor image follower.',
    },
    description: {
      id: 'Eksplorasi portofolio personal minimalis yang memadukan kontras tipografi serif-sans berukuran besar dengan animasi GSAP serta interaksi pratinjau proyek yang mengikuti gerakan kursor secara halus.',
      en: 'A minimal personal portfolio exploring oversized serif-sans typographic contrast, GSAP motion choreography, and a physics-smoothed cursor image follower across project rows.',
    },
    technologies: ['HTML5', 'Tailwind CSS', 'GSAP', 'JavaScript'],
    features: {
      id: [
        'Efek cursor image follower bertenaga GSAP quickTo',
        'Tipografi editorial oversized dengan kontras tinggi',
        'Tata letak daftar karya responsif untuk desktop & mobile',
        'Akses cepat menuju proyek dan profil profesional',
      ],
      en: [
        'Physics-smoothed GSAP quickTo project image follower',
        'Oversized editorial typography with deliberate whitespace',
        'Clean responsive project list across desktop & mobile',
        'Direct links to published builds and developer profiles',
      ],
    },
    screenshot: `${import.meta.env.BASE_URL}projects/portofolio-azis.webp`,
    screenshotAlt: {
      id: 'Tangkapan layar website portofolio Azis Panjo Creative Developer',
      en: 'Screenshot of Azis Panjo Creative Developer portfolio website',
    },
    status: 'verified-local',
    statusLabel: {
      id: 'Build Lokal Terverifikasi',
      en: 'Verified Local Build',
    },
    yearNote: 'Creative Portfolio',
  },
];
