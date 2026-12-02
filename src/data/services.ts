import type { ServiceItem } from '@/types';

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'website-development',
    code: '01',
    iconName: 'Code2',
    title: {
      id: 'Website Development',
      en: 'Website Development',
    },
    shortTag: {
      id: 'FULL ENGINEERING',
      en: 'FULL ENGINEERING',
    },
    description: {
      id: 'Pengembangan website modern dengan arsitektur bersih, performa cepat, dan fondasi SEO teknis yang kuat dari awal hingga siap tayang.',
      en: 'End-to-end modern website engineering with clean architecture, fast loading performance, and solid technical SEO foundations.',
    },
    idealFor: {
      id: 'Startup, bisnis berkembang, dan perusahaan yang butuh website kustom berjangka panjang.',
      en: 'Startups, growing businesses, and companies needing a custom, long-term web presence.',
    },
    deliverables: {
      id: [
        'Arsitektur frontend responsif (React / TypeScript / Modern Web)',
        'Optimasi performa & Core Web Vitals',
        'Struktur SEO & metadata terintegrasi',
      ],
      en: [
        'Responsive frontend architecture (React / TypeScript / Modern Web)',
        'Performance & Core Web Vitals optimization',
        'Structured SEO & metadata integration',
      ],
    },
    whatsappPrompt: {
      id: 'Halo Qanavalle! Saya tertarik dengan layanan Website Development dan ingin berdiskusi mengenai kebutuhan project saya.',
      en: 'Halo Qanavalle! Saya tertarik dengan layanan Website Development dan ingin berdiskusi mengenai kebutuhan project saya.',
    },
  },
  {
    id: 'landing-page',
    code: '02',
    iconName: 'Rocket',
    title: {
      id: 'Landing Page Development',
      en: 'Landing Page Development',
    },
    shortTag: {
      id: 'CONVERSION FOCUSED',
      en: 'CONVERSION FOCUSED',
    },
    description: {
      id: 'Halaman penawaran satu tujuan yang dirancang untuk menarik perhatian dalam hitungan detik dan mengarahkan pengunjung menjadi leads WhatsApp.',
      en: 'Single-goal campaign or product pages engineered to capture attention quickly and convert visitors into WhatsApp inquiries.',
    },
    idealFor: {
      id: 'UMKM, peluncuran produk, event, dan kampanye pemasaran digital.',
      en: 'SMEs, product launches, events, and targeted digital campaigns.',
    },
    deliverables: {
      id: [
        'Copywriting struktur konversi & hierarki visual jelas',
        'Tombol CTA & integrasi WhatsApp langsung',
        'Loading ringan dan responsif di perangkat mobile',
      ],
      en: [
        'Conversion-focused layout & visual hierarchy',
        'Direct WhatsApp CTA & inquiry integration',
        'Lightweight, mobile-first loading speed',
      ],
    },
    whatsappPrompt: {
      id: 'Halo Qanavalle! Saya ingin membuat Landing Page untuk bisnis/produk saya dan ingin berkonsultasi.',
      en: 'Halo Qanavalle! Saya ingin membuat Landing Page untuk bisnis/produk saya dan ingin berkonsultasi.',
    },
  },
  {
    id: 'business-website',
    code: '03',
    iconName: 'Building2',
    title: {
      id: 'Business Website',
      en: 'Business Website',
    },
    shortTag: {
      id: 'COMPANY PROFILE',
      en: 'COMPANY PROFILE',
    },
    description: {
      id: 'Website profil bisnis dan katalog layanan yang membangun otoritas brand di mata calon klien, mitra, maupun investor.',
      en: 'Credible company profiles and service showcases designed to build immediate trust with prospective clients and partners.',
    },
    idealFor: {
      id: 'UMKM naik kelas, bisnis lokal, agensi, dan perusahaan B2B/B2C.',
      en: 'Scaling SMEs, local businesses, agencies, and B2B/B2C enterprises.',
    },
    deliverables: {
      id: [
        'Multi-section profil, layanan, portofolio & kontak',
        'Dukungan bilingual (Indonesia & English) opsional',
        'Tampilan profesional di desktop hingga smartphone',
      ],
      en: [
        'Structured profile, services, works & contact sections',
        'Optional bilingual (ID & EN) architecture',
        'Consistent luxury presentation across all devices',
      ],
    },
    whatsappPrompt: {
      id: 'Halo Qanavalle! Saya membutuhkan Business Website / Company Profile untuk usaha saya.',
      en: 'Halo Qanavalle! Saya membutuhkan Business Website / Company Profile untuk usaha saya.',
    },
  },
  {
    id: 'portfolio-website',
    code: '04',
    iconName: 'Sparkles',
    title: {
      id: 'Portfolio Website',
      en: 'Portfolio Website',
    },
    shortTag: {
      id: 'PERSONAL BRAND',
      en: 'PERSONAL BRAND',
    },
    description: {
      id: 'Etalase karya berkarakter editorial untuk mempresentasikan studi kasus, keahlian, dan identitas personal Anda secara elegan.',
      en: 'Editorial-grade personal showcases crafted to present your case studies, skills, and creative identity with distinction.',
    },
    idealFor: {
      id: 'Desainer, developer, kreator, fotografer, freelancer, dan konsultan profesional.',
      en: 'Designers, developers, creators, freelancers, and independent consultants.',
    },
    deliverables: {
      id: [
        'Galeri proyek dengan modal atau detail studi kasus',
        'Tipografi editorial & micro-interaction halus',
        'Integrasi kontak & tautan profesional',
      ],
      en: [
        'Curated project gallery with interactive previews',
        'Editorial typography & refined micro-interactions',
        'Direct contact & professional links',
      ],
    },
    whatsappPrompt: {
      id: 'Halo Qanavalle! Saya ingin membuat Portfolio Website untuk personal brand saya.',
      en: 'Halo Qanavalle! Saya ingin membuat Portfolio Website untuk personal brand saya.',
    },
  },
  {
    id: 'community-organization',
    code: '05',
    iconName: 'Users',
    title: {
      id: 'Community & Organization Website',
      en: 'Community & Organization Website',
    },
    shortTag: {
      id: 'PUBLIC HUB',
      en: 'PUBLIC HUB',
    },
    description: {
      id: 'Platform informasi resmi untuk memperkenalkan visi, program kerja, dokumentasi kegiatan, dan alur pendaftaran anggota baru.',
      en: 'Official digital hubs for presenting mission, programs, event archives, and member onboarding clearly.',
    },
    idealFor: {
      id: 'Komunitas kreatif, organisasi mahasiswa (UKM/Himpunan), yayasan, dan lembaga sosial.',
      en: 'Creative communities, student organizations, nonprofits, and local associations.',
    },
    deliverables: {
      id: [
        'Struktur informasi program, kegiatan & profil organisasi',
        'Aksesibilitas tinggi dan navigasi ramah semua kalangan',
        'Alur ajakan bergabung atau kolaborasi yang jelas',
      ],
      en: [
        'Clear program, activity & organization structure',
        'High accessibility and intuitive mobile navigation',
        'Guided onboarding or partnership call-to-actions',
      ],
    },
    whatsappPrompt: {
      id: 'Halo Qanavalle! Kami tertarik membuat website untuk komunitas / organisasi kami.',
      en: 'Halo Qanavalle! Kami tertarik membuat website untuk komunitas / organisasi kami.',
    },
  },
  {
    id: 'ui-ux-design',
    code: '06',
    iconName: 'Layers',
    title: {
      id: 'UI/UX Design',
      en: 'UI/UX Design',
    },
    shortTag: {
      id: 'SYSTEM & CRAFT',
      en: 'SYSTEM & CRAFT',
    },
    description: {
      id: 'Perancangan sistem desain, tata letak, hierarki informasi, dan pengalaman pengguna yang intuitif sebelum memasuki tahap coding.',
      en: 'Systematic interface design, information architecture, and intuitive user flows crafted before implementation.',
    },
    idealFor: {
      id: 'Tim produk, developer, atau bisnis yang membutuhkan desain antarmuka terarah dan konsisten.',
      en: 'Product teams, founders, or developers seeking cohesive, high-craft interface systems.',
    },
    deliverables: {
      id: [
        'Design system (warna, tipografi, komponen konsisten)',
        'Wireframe hingga high-fidelity responsive layout',
        'Spesifikasi interaksi dan aksesibilitas kontras',
      ],
      en: [
        'Cohesive design tokens (color, type scale, spacing)',
        'Desktop and mobile responsive interface specs',
        'Interaction states & WCAG contrast validation',
      ],
    },
    whatsappPrompt: {
      id: 'Halo Qanavalle! Saya membutuhkan jasa UI/UX Design untuk website atau produk digital saya.',
      en: 'Halo Qanavalle! Saya membutuhkan jasa UI/UX Design untuk website atau produk digital saya.',
    },
  },
  {
    id: 'interactive-website',
    code: '07',
    iconName: 'Box',
    title: {
      id: 'Interactive Website',
      en: 'Interactive Website',
    },
    shortTag: {
      id: '3D & MOTION',
      en: '3D & MOTION',
    },
    description: {
      id: 'Website imersif dengan elemen 3D WebGL, scroll storytelling, dan animasi terarah untuk brand yang ingin tampil tak terlupakan.',
      en: 'Immersive web experiences combining WebGL 3D visuals, scroll storytelling, and purposeful motion for standout brands.',
    },
    idealFor: {
      id: 'Brand kreatif, teknologi, peluncuran produk unggulan, dan kampanye visual berkelas.',
      en: 'Tech ventures, creative brands, flagship product launches, and experiential campaigns.',
    },
    deliverables: {
      id: [
        'Integrasi Three.js / WebGL ringan & responsif',
        'Koreografi animasi scroll yang tetap menjaga FPS',
        'Fallback aman untuk perangkat mobile & reduced-motion',
      ],
      en: [
        'Lightweight, cursor-reactive Three.js / WebGL scenes',
        'Performance-conscious scroll choreography',
        'Graceful fallbacks for mobile & reduced-motion',
      ],
    },
    whatsappPrompt: {
      id: 'Halo Qanavalle! Saya tertarik membangun Interactive / 3D Website untuk brand saya.',
      en: 'Halo Qanavalle! Saya tertarik membangun Interactive / 3D Website untuk brand saya.',
    },
  },
  {
    id: 'website-redesign',
    code: '08',
    iconName: 'RefreshCw',
    title: {
      id: 'Website Redesign',
      en: 'Website Redesign',
    },
    shortTag: {
      id: 'MODERNIZATION',
      en: 'MODERNIZATION',
    },
    description: {
      id: 'Pembaruan total website lama yang terasa usang, lambat, atau kurang rapi di HP menjadi antarmuka modern yang siap mengonversi.',
      en: 'Complete modernization of outdated, slow, or non-responsive websites into sharp, high-performing digital flagships.',
    },
    idealFor: {
      id: 'Bisnis atau organisasi yang sudah memiliki website namun ingin menaikkan standar visual dan performanya.',
      en: 'Businesses or organizations with an existing site ready to elevate design, speed, and conversion.',
    },
    deliverables: {
      id: [
        'Audit UX, kecepatan & responsivitas tampilan lama',
        'Desain ulang antarmuka modern dengan struktur lebih jelas',
        'Perbaikan aksesibilitas & optimasi CTA konversi',
      ],
      en: [
        'UX, speed & mobile responsiveness audit',
        'Modern visual overhaul with clearer hierarchy',
        'Accessibility upgrades & conversion CTA refinement',
      ],
    },
    whatsappPrompt: {
      id: 'Halo Qanavalle! Saya ingin melakukan Website Redesign untuk website yang sudah ada saat ini.',
      en: 'Halo Qanavalle! Saya ingin melakukan Website Redesign untuk website yang sudah ada saat ini.',
    },
  },
];
