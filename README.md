# QANAVALLE — Experimental Poster Web Experience

> **“Ideas. Made Visible.” / “Kami merancang dan membangun pengalaman digital dengan karakter.”**

Official website for **Qanavalle**, an independent digital creative studio reimagined as an interactive exhibition of experimental editorial posters, bold typography, and functional web engineering.

---

## Creative & Technical Stack

- **Framework:** React 19 + TypeScript (`tsc -b`) + Vite 8 (`base: './'`)
- **Styling & Identity:** Tailwind CSS v4 (`@tailwindcss/vite`) — Deep Red (`#9E1022`), Bright Red (`#D71935`), Signal Yellow (`#F5E900`), Off-White Paper (`#F4F0E8`), Pitch Black (`#111111`), Neutral Gray (`#858585`)
- **Typography:** `Anton` (condensed display poster lettering), `Space Grotesk` (editorial subheads), `Plus Jakarta Sans` (body), `JetBrains Mono` (folio & registration metadata)
- **3D Poster Stage:** Three.js (`HeroPosterCanvas.tsx`) — lazy-loaded architectural perspective floor projections & kinetic frame blades responding to pointer tilt (with CSS 3D fallback)
- **Motion:** Framer Motion (`<MotionConfig reducedMotion="user">`) — spring magnetic buttons, clip-path mask reveals, scroll-linked echo shift, kinetic marquee strip
- **Bilingual i18n:** Centralized ID / EN dictionary (`src/i18n/dictionary.ts`) with `localStorage` persistence (default: Bahasa Indonesia)
- **WhatsApp Conversion:** Prefilled validated brief builder and direct CTAs targeting `6281386979137` (`+62 813-8697-9137`)

---

## Project Structure

```text
d:\qanavalle\
├── .github/workflows/deploy.yml      # GitHub Pages auto-deploy workflow
├── index.html                        # SEO metadata, Google Fonts, JSON-LD
├── vite.config.ts                    # Vite + React + Tailwind v4
├── public/
│   ├── .nojekyll
│   ├── favicon.svg
│   ├── robots.txt
│   ├── sitemap.xml
│   └── assets/
│       ├── brand/qanavalle-mark.svg
│       ├── posters/
│       │   ├── studio-subject-cutout.webp
│       │   └── studio-subject-full.webp
│       ├── portfolio/                # Verified project screenshots (.webp)
│       └── textures/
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
    │   ├── projects.ts               # 6 verified local projects
    │   ├── services.ts               # 8 services
    │   └── process.ts                # 5-stage workflow
    └── components/
        ├── layout/                   # Navbar, Footer
        ├── three/                    # HeroPosterCanvas
        ├── ui/                       # BrandMark, MaskReveal, PosterButton, ScrollProgressBar
        └── sections/                 # Hero, Works, ProjectModal, Services, Studio, Process, Pricing, Contact
```

---

## Local Development & Deployment

```bash
# Install dependencies
npm install

# Run local development server
npm run dev

# Typecheck, lint, and production build
npx tsc --noEmit
npm run lint
npm run build
```

Live GitHub Pages URL: `https://azispanji24.github.io/qanaValle/`
Detailed audit, asset analysis, and QA results: [`docs/DISCOVERY_AND_QA_REPORT.md`](./docs/DISCOVERY_AND_QA_REPORT.md).
