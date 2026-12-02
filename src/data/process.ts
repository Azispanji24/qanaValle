import type { ProcessStep } from '@/types';

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: { id: 'Discovery', en: 'Discovery' },
    subtitle: {
      id: 'Memahami bisnis, audiens, dan tujuan Anda',
      en: 'Understanding business, audience, and goals',
    },
    description: {
      id: 'Kami menggali konteks brand, karakter target pelanggan, permasalahan website saat ini, serta target konversi utama sebelum menulis satu baris desain pun.',
      en: 'We examine your brand context, target audience, existing bottlenecks, and primary conversion objectives before designing a single pixel.',
    },
    output: {
      id: 'Ringkasan Kebutuhan & Tujuan Proyek',
      en: 'Project Brief & Success Criteria',
    },
  },
  {
    number: '02',
    title: { id: 'Strategy', en: 'Strategy' },
    subtitle: {
      id: 'Menentukan struktur, konten, dan arah visual',
      en: 'Defining structure, content, and design direction',
    },
    description: {
      id: 'Menyusun arsitektur informasi, alur navigasi, pesan utama, serta arah visual dan interaksi yang paling relevan bagi calon pelanggan Anda.',
      en: 'Mapping information hierarchy, user navigation flow, core messaging, and the visual direction tailored to your audience.',
    },
    output: {
      id: 'Arsitektur Halaman & Arah Konsep',
      en: 'Information Architecture & Concept Direction',
    },
  },
  {
    number: '03',
    title: { id: 'Design', en: 'Design' },
    subtitle: {
      id: 'Mengembangkan konsep visual dan pengalaman pengguna',
      en: 'Developing visual concept and user experience',
    },
    description: {
      id: 'Merancang sistem warna, tipografi, tata letak responsif, serta detail micro-interaction agar tampilan terasa premium dan mudah digunakan.',
      en: 'Crafting the color system, typography scale, responsive grid layouts, and purposeful micro-interactions for visual clarity and trust.',
    },
    output: {
      id: 'Sistem Desain & Antarmuka Responsif',
      en: 'Visual Design System & UI Blueprint',
    },
  },
  {
    number: '04',
    title: { id: 'Development', en: 'Development' },
    subtitle: {
      id: 'Membangun website yang responsif dan fungsional',
      en: 'Building the responsive and functional website',
    },
    description: {
      id: 'Mengubah desain menjadi kode frontend yang bersih, modular, cepat dimuat, dilengkapi elemen interaktif serta integrasi konversi WhatsApp.',
      en: 'Engineering clean, modular frontend code with fast load times, responsive layouts, interactive elements, and WhatsApp conversion flows.',
    },
    output: {
      id: 'Aplikasi Web Siap Uji',
      en: 'Functional Production-Ready Build',
    },
  },
  {
    number: '05',
    title: { id: 'Testing', en: 'Testing' },
    subtitle: {
      id: 'Menguji fungsionalitas, kompatibilitas, dan performa',
      en: 'Checking functionality, compatibility, and performance',
    },
    description: {
      id: 'Memeriksa tampilan di berbagai ukuran layar (desktop hingga mobile), menguji seluruh tombol, formulir, aksesibilitas keyboard, dan stabilitas build.',
      en: 'Auditing every breakpoint from desktop to mobile, verifying all interactive controls, forms, keyboard navigation, and build integrity.',
    },
    output: {
      id: 'Laporan Audit QA & Perbaikan',
      en: 'Cross-Viewport QA Verification',
    },
  },
  {
    number: '06',
    title: { id: 'Launch', en: 'Launch' },
    subtitle: {
      id: 'Menyiapkan deployment dan serah terima proyek',
      en: 'Preparing deployment and clean handover',
    },
    description: {
      id: 'Menyiapkan aset produksi, metadata SEO, panduan penggunaan lokal, serta pendampingan saat website siap dipublikasikan ke domain Anda.',
      en: 'Finalizing production build assets, SEO metadata, documentation, and smooth handover ready for live deployment.',
    },
    output: {
      id: 'Website Tayang & Dokumentasi Lengkap',
      en: 'Live-Ready Release & Documentation',
    },
  },
];
