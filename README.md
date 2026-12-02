# QANAVALLE — Digital Creative Studio

> **“Digital Experiences, Crafted Beyond Ordinary.”**

Official agency website for **Qanavalle**, an independent digital creative studio specializing in website design, website development, and interactive digital experiences.

---

## Technology Stack

- **Framework:** React 19 + TypeScript (`tsc -b`) + Vite 8
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`) with custom Dark Luxury × Electric Blue design tokens (`#05070B`, `#090E17`, `#101827`, `#2563FF`, `#3B82F6`, `#67E8F9`)
- **3D Experience:** Three.js (`HeroOrbitalScene.tsx`, lazy-loaded WebGL sculpture with mouse parallax, mobile LOD, reduced-motion respect, and SVG/CSS fallback)
- **Motion:** Framer Motion (`<MotionConfig reducedMotion="user">`) + scroll-linked typography reveals
- **Icons:** `lucide-react`
- **Bilingual i18n:** Centralized ID / EN dictionary (`src/i18n/dictionary.ts`) with `localStorage` persistence and `document.documentElement.lang` synchronization (default: Bahasa Indonesia)
- **Conversion:** Direct WhatsApp integration (`6281386979137`) with validated structured inquiry builder

---

## Project Structure

```text
d:\qanavalle\
├── index.html                  # SEO metadata, Open Graph, JSON-LD, Google Fonts
├── vite.config.ts              # Vite + React + Tailwind v4 + manual vendor chunks
├── public/
│   ├── favicon.svg
│   ├── robots.txt
│   ├── sitemap.xml
│   └── projects/               # Genuine verified screenshots (.webp)
└── src/
    ├── App.tsx
    ├── index.css
    ├── types/index.ts
    ├── utils/
    │   ├── cn.ts
    │   └── whatsapp.ts
    ├── i18n/
    │   ├── context.ts
    │   ├── dictionary.ts
    │   └── LanguageContext.tsx
    ├── data/
    │   ├── services.ts         # 8 core services
    │   ├── projects.ts         # 6 verified portfolio projects
    │   ├── process.ts          # 6-phase workflow
    │   └── pricing.ts          # Entry pricing & scope factors
    └── components/
        ├── layout/             # Navbar, Footer
        ├── three/              # HeroOrbitalScene (WebGL)
        ├── ui/                 # BrandMark, SpotlightCard, MagneticButton, ScrollRevealText, SectionHeading, ScrollProgressBar
        └── sections/           # Hero, CapabilitiesStrip, About, Services, Works, ProjectModal, Process, Pricing, Contact
```

---

## Local Development

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm run dev

# 3. Typecheck & lint
npx tsc --noEmit
npm run lint
```

## Production Build & Preview

```bash
# Build optimized production bundle to dist/
npm run build

# Preview production build locally
npm run preview
```

## Deployment

The production output in `dist/` is static and ready to deploy on **Vercel**, **Netlify**, **Cloudflare Pages**, or **GitHub Pages**:

- **Build command:** `npm run build`
- **Output directory:** `dist`
- **Node version:** 20+

For deeper project discovery, portfolio selection scoring, 21st.dev research notes, and QA verification results, see [`docs/DISCOVERY_AND_QA_REPORT.md`](./docs/DISCOVERY_AND_QA_REPORT.md).
