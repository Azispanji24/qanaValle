import type { PricingFactor } from '@/types';

export const PRICING_FACTORS: PricingFactor[] = [
  {
    id: 'pages',
    title: {
      id: 'Jumlah Halaman & Struktur',
      en: 'Number of Pages & Structure',
    },
    description: {
      id: 'Single landing page ringkas vs website multi-halaman dengan arsitektur konten yang lebih luas.',
      en: 'A focused single landing page vs a multi-page company or community website.',
    },
    exampleRange: {
      id: '1 Halaman – Multi-Halaman',
      en: 'Single Page – Multi-Page',
    },
  },
  {
    id: 'complexity',
    title: {
      id: 'Kompleksitas Desain & 3D',
      en: 'Design & 3D Complexity',
    },
    description: {
      id: 'Tata letak editorial standar vs pengalaman interaktif kustom, animasi scroll, dan elemen WebGL/3D.',
      en: 'Clean editorial layout vs bespoke interactive choreography and WebGL/3D scenes.',
    },
    exampleRange: {
      id: 'Klasik – Interaktif 3D',
      en: 'Clean Editorial – Interactive 3D',
    },
  },
  {
    id: 'features',
    title: {
      id: 'Fitur & Fungsionalitas',
      en: 'Features & Functionality',
    },
    description: {
      id: 'Filter katalog, modal interaktif, sistem dwibahasa (ID/EN), kalkulator, atau fitur khusus lainnya.',
      en: 'Category filters, interactive modals, bilingual ID/EN support, or custom utilities.',
    },
    exampleRange: {
      id: 'Dasar – Kustom',
      en: 'Essential – Custom',
    },
  },
  {
    id: 'integrations',
    title: {
      id: 'Integrasi Pihak Ketiga',
      en: 'Third-Party Integrations',
    },
    description: {
      id: 'Integrasi WhatsApp terstruktur, analitik, peta lokasi, formulir eksternal, atau API backend.',
      en: 'Structured WhatsApp routing, analytics, maps, external forms, or backend APIs.',
    },
    exampleRange: {
      id: 'WhatsApp – API / Backend',
      en: 'WhatsApp – API / Backend',
    },
  },
  {
    id: 'content',
    title: {
      id: 'Kesiapan Konten & Aset',
      en: 'Content & Asset Readiness',
    },
    description: {
      id: 'Apakah teks, foto, dan materi brand sudah tersedia atau perlu disusun dan dirapikan bersama.',
      en: 'Whether copywriting, imagery, and brand assets are ready or crafted collaboratively.',
    },
    exampleRange: {
      id: 'Siap Pakai – Dibantu Kurasi',
      en: 'Client-Provided – Co-Crafted',
    },
  },
  {
    id: 'scope',
    title: {
      id: 'Ruang Lingkup & Tenggat',
      en: 'Overall Scope & Timeline',
    },
    description: {
      id: 'Kebutuhan revisi desain, penyesuaian khusus, serta jadwal pengerjaan yang ditargetkan.',
      en: 'Revision depth, deployment support, and target delivery schedule.',
    },
    exampleRange: {
      id: 'Fleksibel Sesuai Brief',
      en: 'Tailored to Brief',
    },
  },
];
