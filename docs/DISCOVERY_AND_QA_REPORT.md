# Qanavalle — Project Discovery, Portfolio Selection & QA Report

## 1. Local Project Discovery Inventory (Phase 1)

Inspected workspace and accessible development folders without modifying any original project files:

| # | Project Name | Directory | Framework / Stack | Pages / Scope | Local Execution / Status |
|---|---|---|---|---|---|
| 1 | **OurGallery** | `D:\Project\ourgallery` | React 19, TypeScript, Vite 8, Tailwind CSS v4, Framer Motion, Lenis | Multi-chapter visual storytelling engine (4 chapters + AI Recipe Studio modal) | Verified `tsc -b && vite build` passes; rendered & captured |
| 2 | **AuraBank** | `C:\Users\Azis panji Gumilang\Documents\Aura Bank` | HTML5, CSS3, Tailwind CSS, JavaScript | 4 main sections + interactive 3D card & dashboard simulator | Rendered & captured; live URL verified in user portfolio |
| 3 | **Aura Ventures** | `C:\Users\Azis panji Gumilang\Documents\Aura ventures` | HTML5, CSS3, Tailwind CSS, JavaScript | 6 sections + ID/EN bilingual toggle | Rendered & captured; live URL verified in user portfolio |
| 4 | **Nexora Labs** | `C:\Users\Azis panji Gumilang\Documents\Nexora Labs` | HTML5, Tailwind CSS, JavaScript, Canvas wireframe | 6 sections + 3D wireframe centerpiece & solutions matrix | Rendered & captured; live URL verified in user portfolio |
| 5 | **KlipFlow** | `C:\Users\Azis panji Gumilang\Documents\klipFlow` | React 18, Tailwind CSS, Radix UI, Framer Motion, FastAPI | 3 frontend routes (`Dashboard`, `Processing`, `Results`) + backend | Existing `frontend/build` rendered & captured cleanly |
| 6 | **Azis Panjo Portfolio** | `C:\Users\Azis panji Gumilang\Documents\portofolio` | HTML5, Tailwind CSS, GSAP | Single-page editorial portfolio with cursor image follower | Rendered & captured cleanly |
| 7 | **PasarIn** | `C:\Users\Azis panji Gumilang\Documents\Pasarln` | HTML5, CSS3, Tailwind CSS, JavaScript | 8 e-commerce sections | Minor hero graphic overlap at 1440px in live render |
| 8 | **Smart Tiered AI** | `C:\Users\Azis panji Gumilang\Documents\magangReform` | React 18, TypeScript, Vite 5, Python backend | 9 dashboard views | Frontend builds, but displays loading state when Python backend is offline |
| 9 | **YANDIAN.TECH** | `C:\Users\Azis panji Gumilang\Documents\portfolio-yandian` | HTML5, CSS3, JS | 5 static pages (`index`, `projects`, `experience`, `gallery`, `contact`) | Alternative portfolio variant |
| 10 | **SART** | `C:\Users\Azis panji Gumilang\Documents\SART` | PHP MVC, MySQL | Marketplace for mural & art services | Requires Apache/PHP + MySQL runtime |
| 11 | **Inventaris Lab** | `D:\inventaris-lab` | PHP, MySQL | Lab inventory CRUD & reporting | Requires Apache/PHP + MySQL runtime |
| 12 | **GalleryKita** | `D:\Project\gallerykita` | React 18, Vite 6, TypeScript, Tailwind CSS | Earlier version of memory book | Superseded by `OurGallery` |
| 13 | **Safari Hewan** | `D:\Azis panji Gumilang\Documents\interaktifAnak` | React 19, TypeScript, Vite 8 | 6-scene PAUD educational app | Credited in README to Liana Nurfatimah (university UTS project); excluded from Qanavalle agency showcase |
| 14 | **Burcok Reform** | `D:\Azis panji Gumilang\Documents\burcokreform` | HTML/CSS prototype | UI prototype (`ai-pipeline/ui`) | Early prototype |
| 15 | **LTX Clone (`cloth`)** | `C:\Users\Azis panji Gumilang\Documents\cloth` | HTML/CSS | Cloned reference page (`LTX — The world model`) | Excluded (not original client/studio work) |
| 16 | **yynoon** | `C:\Users\Azis panji Gumilang\Documents\yynoon` | Next.js + Framer Motion | Default `create-next-app` starter | Excluded (incomplete boilerplate) |

---

## 2. Portfolio Selection Scoring Matrix (Phase 2)

Weighting: **Visual Design (25%) + User Experience (20%) + Technical Implementation (20%) + Functionality (15%) + Responsiveness (10%) + Originality (10%)**.

| Project | Visual (25%) | UX (20%) | Tech (20%) | Func (15%) | Resp (10%) | Orig (10%) | Weighted Score | Decision | Category |
|---|---:|---:|---:|---:|---:|---:|---:|---|---|
| **OurGallery** | 92 | 90 | 94 | 88 | 88 | 95 | **91.3** | Selected | Interactive Experience |
| **AuraBank** | 90 | 86 | 82 | 84 | 86 | 86 | **86.0** | Selected | Business Website |
| **Aura Ventures** | 88 | 86 | 82 | 82 | 86 | 84 | **84.9** | Selected | Landing Page |
| **KlipFlow AI Studio** | 85 | 84 | 86 | 82 | 84 | 82 | **84.2** | Selected | Business Website |
| **Nexora Labs** | 88 | 84 | 83 | 80 | 85 | 82 | **84.1** | Selected | Interactive Experience |
| **Azis Panjo Portfolio** | 86 | 84 | 82 | 78 | 84 | 86 | **83.4** | Selected | Portfolio Website |
| PasarIn | 78 | 82 | 80 | 82 | 84 | 78 | 80.4 | Excluded | — |
| Smart Tiered AI | 74 | 72 | 86 | 70 | 80 | 82 | 76.8 | Excluded (requires live backend) | — |

All 6 selected projects feature **genuine screenshots** captured directly from live rendered local builds/HTML pages via headless Chrome (`1440×900`), compressed to WebP (`31 KB – 86 KB`) in `public/projects/`.

---

## 3. 21st.dev Design Research & Adaptation (Phase 3)

Explored `https://21st.dev/` open-source React + Tailwind + Motion patterns and adapted the following into Qanavalle's own components:

1. **Spotlight Card** (`src/components/ui/SpotlightCard.tsx`): Adapted pointer-tracking radial gradient border and surface illumination to `#090E17` / `#101827` surfaces with `#2563FF` / `#67E8F9` accents.
2. **Scroll-Driven Typography Reveal** (`src/components/ui/ScrollRevealText.tsx`): Adapted `framer-motion` `useScroll` + `useTransform` word-by-word reveal for the About studio narrative, respecting `prefers-reduced-motion`.
3. **Interactive 3D Hero Architecture** (`src/components/three/HeroOrbitalScene.tsx`): Built with `three` WebGLRenderer (dark metallic torus-knot core, wireframe geodesic cage, electric-blue orbital rings, cyan satellite nodes, particle field, pointer parallax, mobile LOD, and SVG/CSS WebGL fallback).
4. **Sticky Glassmorphic Navbar & Magnetic CTA Buttons** (`Navbar.tsx`, `MagneticButton.tsx`): Adapted transparent-to-blurred sticky navigation and sliding sheen CTAs.

---

## 4. Quality Assurance Report (Phase 7)

Verified after the final code edit against the production build (`npm run build` -> `dist/`):

- **TypeScript (`npx tsc --noEmit`):** Passed (`0` errors).
- **Linter (`npm run lint` / `oxlint`):** Passed (`0` warnings, `0` errors across 31 files).
- **Production Build (`npm run build`):** Passed in 344 ms with chunk splitting (`HeroOrbitalScene` lazy-loaded, `three-vendor`, `motion-vendor`, `icons-vendor`).
- **Headless Chrome Automated E2E & Multi-Viewport Verification:**
  - Zero console errors, zero uncaught exceptions, zero failed network requests.
  - All 6 project WebP screenshots loaded cleanly (`naturalWidth > 0`).
  - Language switcher (`id` default -> `en` -> `id`) verified (`document.documentElement.lang` and hero copy update accurately).
  - Works category filter (`All` = 6 cards, `Interactive Experience` = 2 cards) verified.
  - Project modal open & close verified.
  - Contact form validation (`role="alert"`) verified on empty submission.
  - All 5 WhatsApp CTAs verified to use `https://wa.me/6281386979137?text=...`.
  - Horizontal overflow (`scrollWidth <= innerWidth`) verified `false` across all 6 target viewports: `1440×900`, `1280×800`, `1024×768`, `768×1024`, `390×844` (including mobile drawer toggle), and `360×800`.

### Known Limitations
- Because no backend server is used, the contact brief builder submits inquiries by opening `wa.me/6281386979137` with a validated, prefilled WhatsApp message (explicitly disclosed in the UI).
- Lighthouse CLI was not run in this environment; performance optimizations (lazy-loaded 3D chunk, WebP screenshots, `prefers-reduced-motion`, mobile Three.js LOD) were verified via build bundle inspection and headless Chrome CDP checks.
