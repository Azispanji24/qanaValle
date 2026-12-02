# Qanavalle — Experimental Poster Redesign, Asset & QA Report

## 1. Existing Project Audit & Asset Inventory (Phases 1–4)

- Audited existing Vite + React 19 + TypeScript codebase at `d:\qanavalle` (bilingual `ID/EN`, WhatsApp brief builder `6281386979137`, GitHub Pages workflow).
- Consolidated verified assets under `public/assets/`:
  - `public/assets/brand/qanavalle-mark.svg`
  - `public/assets/portfolio/`: `ourgallery.webp`, `aura-bank.webp`, `aura-ventures.webp`, `nexora-labs.webp`, `klipflow.webp`, `portofolio-azis.webp` (all genuine 1440×900 captures from verified local projects).
  - `public/assets/posters/`: `studio-subject-full.webp` (40 KB) & `studio-subject-cutout.webp` (55 KB) — original trademark-free wide-angle reaching-hand editorial photograph generated for Qanavalle with alpha-extracted cutout layering behind/over the Hero poster typography.
- **Selected 6 Verified Local Projects** (no fabricated projects, stats, clients, or fake URLs):
  - `OurGallery` (`D:\Project\ourgallery`) — Interactive Experience (Verified local build)
  - `AuraBank` (`C:\Users\Azis panji Gumilang\Documents\Aura Bank`) — Business Website (`https://azispanji24.github.io/Aura-Bank/`)
  - `Aura Ventures` (`C:\Users\Azis panji Gumilang\Documents\Aura ventures`) — Landing Page (`https://azispanji24.github.io/Aura-ven-company/`)
  - `Nexora Labs` (`C:\Users\Azis panji Gumilang\Documents\Nexora Labs`) — Interactive Experience (`https://azispanji24.github.io/Nexora-Company/`)
  - `KlipFlow AI Studio` (`C:\Users\Azis panji Gumilang\Documents\klipFlow`) — Business Website (Verified local build)
  - `Azis Panjo Portfolio` (`C:\Users\Azis panji Gumilang\Documents\portofolio`) — Portfolio Website (Verified local build)

---

## 2. Reference Poster Principles & Section Architecture (Phase 5 & 7)

Extracted visual principles from the three reference posters (without copying third-party logos, slogans, or trademarks):
1. **01 — Hero Signature Poster (`#9E1022` + `#F5E900` + `#111111`):** Giant Signal Yellow `QANAVALLE` `Anton` monolith overlapped by the reaching-hand cutout subject with mouse parallax + lazy-loaded Three.js 3D perspective floor stripes (`HeroPosterCanvas.tsx`) + `#F4F0E8` editorial headline (`IDEAS. MADE VISIBLE.` / `IDEAS. DIBUAT NYATA.`) + kinetic marquee tape strip.
2. **02 — Selected Works (`#F4F0E8` Paper Exhibition):** Asymmetric full-width lead poster spread (`OurGallery`), offset contrasting pair (`AuraBank` & `Aura Ventures`), and interactive hover exhibition index (`WorksSection.tsx`) with `MaskReveal` and `ProjectModal`.
3. **03 — Services (`#111111` Pitch Black Typographic Index):** 8 stacked condensed `Anton` typographic bands (`ServicesSection.tsx`) expanding inline specifications & direct WhatsApp CTAs—zero repetitive card grids.
4. **04 — Studio Manifesto (`#F4F0E8` Frame × `#9E1022` Core):** Upright & scroll-shifted mirrored floor reflection typography (`NOT TEMPLATE`) framing `"NOT ANOTHER TEMPLATE STUDIO."` / `"Bukan sekadar website. Setiap detail punya alasan."`.
5. **05 — Creative Process (`#F5E900` Signal Yellow Sequence):** 5-stage visual workflow (`01 DISCOVER`, `02 DEFINE`, `03 DESIGN`, `04 BUILD`, `05 LAUNCH`).
6. **06 — Pricing (`#111111` × `#F4F0E8` Split Poster):** Entry tier (`Rp300.000` / `IDR 300,000`) + transparent scope statement + barcode detail + `"MARI DISKUSIKAN PROYEK ANDA"` CTA.
7. **07 — Contact & Footer (`#9E1022` × `#111111`):** `"APA YANG KITA BUAT SELANJUTNYA?"` / `"WHAT ARE WE MAKING NEXT?"`, barcode detail, `+62 813-8697-9137` direct WhatsApp & validated brief form.

---

## 3. 21st.dev Interactive Patterns Adapted (Phase 6)

- **Mask Reveal (`src/components/ui/MaskReveal.tsx`)** — clip-path wipe reveal driven by `IntersectionObserver` + Framer Motion.
- **Magnetic Button (`src/components/ui/PosterButton.tsx`)** — spring-physics pointer pull adapted with brutalist offset borders.
- **Hover Exhibition List (`src/components/sections/WorksSection.tsx`)** — typographic row hover switching live sticky preview frame.
- **Kinetic Text Marquee (`src/components/sections/HeroSection.tsx`)** — high-contrast ticker strip respecting `prefers-reduced-motion`.

---

## 4. Quality Assurance Results (Phase 10 — Verified After Final Edit)

- **`npx tsc --noEmit`:** Passed (`0` errors).
- **`npm run lint` (`oxlint`):** Passed (`0` warnings, `0` errors across 27 files).
- **`npm run build`:** Passed (`dist/` built in 502 ms; Three.js & `HeroPosterCanvas` split into separate lazy chunks).
- **Headless Chrome CDP Audit (`dist/`):**
  - `0` console errors, `0` exceptions, `0` failed network requests.
  - All visible images loaded cleanly (`brokenImgs: []`).
  - Language switcher (`id` -> `en` -> `id`) verified.
  - Works filter (`ALL` = 6 -> `INTERACTIVE` = 2), `ProjectModal` open/close, empty Contact form validation (`role="alert"`), mobile hamburger drawer (`390×844`), and all 5 `https://wa.me/6281386979137?text=...` CTAs verified.
  - Zero horizontal overflow (`overflowX: false`) at `1440×900`, `1280×800`, `1024×768`, `768×1024`, `390×844`, and `360×800`.
