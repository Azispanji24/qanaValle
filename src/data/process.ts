import type { ProcessStep } from '@/types';

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: { id: 'DISCOVER', en: 'DISCOVER' },
    subtitle: {
      id: 'Pahami ide & konteks brand.',
      en: 'Understand the idea.',
    },
    description: {
      id: 'Menggali karakter bisnis, audiens, dan tujuan konversi utama sebelum menentukan konsep visual.',
      en: 'Uncovering brand voice, target audience, and conversion intent before sketching.',
    },
    output: {
      id: 'Creative Brief',
      en: 'Creative Brief',
    },
  },
  {
    number: '02',
    title: { id: 'DEFINE', en: 'DEFINE' },
    subtitle: {
      id: 'Tentukan arah & struktur.',
      en: 'Find the direction.',
    },
    description: {
      id: 'Merumuskan hierarki konten, alur poster antar bagian, serta arah tipografi dan komposisi.',
      en: 'Establishing content hierarchy, art direction, and expressive typographic rhythm.',
    },
    output: {
      id: 'Art Direction',
      en: 'Art Direction',
    },
  },
  {
    number: '03',
    title: { id: 'DESIGN', en: 'DESIGN' },
    subtitle: {
      id: 'Bentuk pengalaman visual.',
      en: 'Shape the experience.',
    },
    description: {
      id: 'Menggabungkan tata letak asimetris, palet kontras tinggi, dan interaksi kursor yang bermakna.',
      en: 'Composing bold color blocks, layered depth, and purposeful interactions.',
    },
    output: {
      id: 'Visual System',
      en: 'Visual System',
    },
  },
  {
    number: '04',
    title: { id: 'BUILD', en: 'BUILD' },
    subtitle: {
      id: 'Wujudkan jadi fungsional.',
      en: 'Make it functional.',
    },
    description: {
      id: 'Menerjemahkan poster menjadi kode React/TypeScript cepat, responsif, aksesibel, dan teruji.',
      en: 'Engineering responsive, high-speed frontend code with motion and WhatsApp conversion.',
    },
    output: {
      id: 'Production Code',
      en: 'Production Code',
    },
  },
  {
    number: '05',
    title: { id: 'LAUNCH', en: 'LAUNCH' },
    subtitle: {
      id: 'Hidupkan di hadapan publik.',
      en: 'Bring it to life.',
    },
    description: {
      id: 'Audit lintas layar, optimasi aset & SEO, lalu siap dipublikasikan ke domain Anda.',
      en: 'Cross-viewport QA, SEO optimization, and seamless handover for live launch.',
    },
    output: {
      id: 'Live Release',
      en: 'Live Release',
    },
  },
];
