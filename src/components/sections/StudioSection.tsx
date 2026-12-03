import type { ReactNode } from 'react';
import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { useLanguage } from '@/i18n/context';

const DEADPOOL_SRC = `${import.meta.env.BASE_URL}assets/posters/studio-deadpool.webp`;

interface FloatingTile {
  id: string;
  label: string;
  positionClass: string;
  baseRotate: number;
  depthX: number;
  depthY: number;
  floatDelay: number;
  isCircle?: boolean;
  bgClass: string;
  textClass: string;
  borderClass?: string;
  zClass: string;
  renderContent: () => ReactNode;
}

const FLOATING_TILES: FloatingTile[] = [
  {
    id: 'react',
    label: 'React UI Architecture',
    positionClass: 'left-[2%] top-[12%] sm:left-[5%] sm:top-[13%] md:left-[7%] lg:left-[8%] lg:top-[14%]',
    baseRotate: -16,
    depthX: -18,
    depthY: -14,
    floatDelay: 0,
    bgClass: 'bg-gradient-to-br from-[#0F2744] via-[#0B1B2E] to-[#060E18]',
    textClass: 'text-[#61DAFB]',
    borderClass: 'border-[#61DAFB]/35',
    zClass: 'z-30',
    renderContent: () => (
      <div className="flex flex-col items-center justify-center">
        <svg viewBox="0 0 32 32" className="h-7 w-7 sm:h-9 sm:w-9" fill="none" aria-hidden="true">
          <circle cx="16" cy="16" r="2.6" fill="currentColor" />
          <ellipse cx="16" cy="16" rx="12" ry="4.6" stroke="currentColor" strokeWidth="1.6" />
          <ellipse cx="16" cy="16" rx="12" ry="4.6" stroke="currentColor" strokeWidth="1.6" transform="rotate(60 16 16)" />
          <ellipse cx="16" cy="16" rx="12" ry="4.6" stroke="currentColor" strokeWidth="1.6" transform="rotate(120 16 16)" />
        </svg>
      </div>
    ),
  },
  {
    id: 'ts',
    label: 'TypeScript Engineering',
    positionClass: 'right-[3%] top-[11%] sm:right-[5%] sm:top-[12%] md:right-[7%] lg:right-[8%] lg:top-[13%]',
    baseRotate: 14,
    depthX: 20,
    depthY: -16,
    floatDelay: 0.4,
    bgClass: 'bg-gradient-to-br from-[#1D4E89] via-[#13355E] to-[#0B1E38]',
    textClass: 'text-[#93C5FD]',
    borderClass: 'border-[#93C5FD]/35',
    zClass: 'z-30',
    renderContent: () => (
      <span className="font-display text-xl font-black tracking-tight sm:text-3xl">Ts</span>
    ),
  },
  {
    id: 'tw',
    label: 'Tailwind System Styling',
    positionClass: 'left-[2%] top-[39%] sm:left-[4%] sm:top-[38%] md:left-[6%] lg:left-[7%] lg:top-[38%]',
    baseRotate: -22,
    depthX: -14,
    depthY: 10,
    floatDelay: 0.8,
    bgClass: 'bg-gradient-to-br from-[#123347] via-[#0B2231] to-[#06131C]',
    textClass: 'text-[#38BDF8]',
    borderClass: 'border-[#38BDF8]/30',
    zClass: 'z-20',
    renderContent: () => (
      <span className="font-display text-lg font-extrabold tracking-tight sm:text-2xl">Tw</span>
    ),
  },
  {
    id: 'figma',
    label: 'Figma Art Direction',
    positionClass: 'right-[2%] top-[37%] sm:right-[4%] sm:top-[37%] md:right-[6%] lg:right-[7%] lg:top-[37%]',
    baseRotate: 18,
    depthX: 16,
    depthY: 12,
    floatDelay: 1.1,
    bgClass: 'bg-gradient-to-br from-[#2B262D] via-[#1B181C] to-[#110F12]',
    textClass: 'text-[#F4F0E8]',
    borderClass: 'border-[#F4F0E8]/25',
    zClass: 'z-20',
    renderContent: () => (
      <svg viewBox="0 0 24 32" className="h-6 w-6 sm:h-8 sm:w-8" fill="none" aria-hidden="true">
        <path d="M8 16a4 4 0 1 1 4-4v4H8Z" fill="#A259FF" />
        <path d="M12 4H8a4 4 0 1 0 0 8h4V4Z" fill="#F24E1E" />
        <path d="M12 4h4a4 4 0 0 1 0 8h-4V4Z" fill="#FF7262" />
        <circle cx="16" cy="16" r="4" fill="#1ABCFE" />
        <path d="M12 20H8a4 4 0 1 0 4 4v-4Z" fill="#0ACF83" />
      </svg>
    ),
  },
  {
    id: 'three',
    label: '3D Spatial Motion',
    positionClass: 'left-[4%] bottom-[17%] sm:left-[8%] sm:bottom-[15%] md:left-[12%] lg:left-[14%] lg:bottom-[14%]',
    baseRotate: 15,
    depthX: -22,
    depthY: 18,
    floatDelay: 0.6,
    bgClass: 'bg-gradient-to-br from-[#2C2823] via-[#191613] to-[#0D0B0A]',
    textClass: 'text-[#F5E900]',
    borderClass: 'border-[#F5E900]/40',
    zClass: 'z-30',
    renderContent: () => (
      <span className="font-mono text-lg font-black tracking-tighter sm:text-2xl">3D</span>
    ),
  },
  {
    id: 'spark',
    label: 'Qanavalle Motion Core',
    positionClass: 'right-[5%] bottom-[19%] sm:right-[9%] sm:bottom-[17%] md:right-[13%] lg:right-[15%] lg:bottom-[15%]',
    baseRotate: -12,
    depthX: 24,
    depthY: 16,
    floatDelay: 1.4,
    isCircle: true,
    bgClass: 'bg-gradient-to-br from-[#EF233C] via-[#C9132B] to-[#7D0817]',
    textClass: 'text-[#F4F0E8]',
    borderClass: 'border-[#F4F0E8]/40',
    zClass: 'z-30',
    renderContent: () => (
      <span className="font-poster text-xl leading-none tracking-tight sm:text-3xl">Q</span>
    ),
  },
];

function PerspectiveGridBackdrop() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1200 760"
      preserveAspectRatio="none"
      className="pointer-events-none absolute inset-0 h-full w-full opacity-35"
    >
      {/* Perspective floor & side rays converging behind the central subject */}
      <g stroke="rgba(244, 240, 232, 0.18)" strokeWidth="1.2">
        <line x1="600" y1="360" x2="0" y2="0" />
        <line x1="600" y1="360" x2="260" y2="0" />
        <line x1="600" y1="360" x2="600" y2="0" />
        <line x1="600" y1="360" x2="940" y2="0" />
        <line x1="600" y1="360" x2="1200" y2="0" />
        <line x1="600" y1="360" x2="0" y2="300" />
        <line x1="600" y1="360" x2="1200" y2="300" />
        <line x1="600" y1="360" x2="0" y2="620" />
        <line x1="600" y1="360" x2="1200" y2="620" />
        <line x1="600" y1="360" x2="160" y2="760" />
        <line x1="600" y1="360" x2="420" y2="760" />
        <line x1="600" y1="360" x2="780" y2="760" />
        <line x1="600" y1="360" x2="1040" y2="760" />
      </g>
      <g stroke="rgba(244, 240, 232, 0.14)" strokeWidth="1" fill="none">
        <rect x="330" y="180" width="540" height="360" />
        <rect x="210" y="110" width="780" height="500" />
        <rect x="90" y="45" width="1020" height="630" />
      </g>
    </svg>
  );
}

export function StudioSection() {
  const { lang, t } = useLanguage();
  const containerRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [pointerOffset, setPointerOffset] = useState({ x: 0, y: 0 });

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const bgWordShift = useTransform(scrollYProgress, [0, 1], [-14, 14]);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const onMove = (e: PointerEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      if (e.clientY < rect.top - 120 || e.clientY > rect.bottom + 120) return;
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      setPointerOffset({ x: nx, y: ny });
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, [prefersReducedMotion]);

  const topLine = lang === 'id' ? 'BUKAN SEKADAR' : 'NOT ANOTHER';
  const bottomLine = lang === 'id' ? 'TEMPLATE.' : 'TEMPLATE STUDIO.';
  const scriptLeft = lang === 'id' ? '"Bukan sekadar website."' : '"Not just a website."';
  const scriptRight = lang === 'id' ? '"Setiap detail punya alasan."' : '"Every detail has a reason."';

  return (
    <section
      id="studio"
      ref={containerRef}
      className="relative bg-[#F4F0E8] p-3 text-[#111111] sm:p-8 lg:p-12"
    >
      {/* Poster Exhibition Inner Crimson Canvas */}
      <div className="relative mx-auto max-w-7xl overflow-hidden border-2 border-[#111111] bg-[#7D0A19] text-[#F4F0E8]">
        {/* Radial stage spotlight behind Deadpool */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_42%,#C91A30_0%,#8E0E1F_48%,#47040C_100%)]"
        />
        <PerspectiveGridBackdrop />
        <div
          aria-hidden="true"
          className="poster-grain pointer-events-none absolute inset-0 mix-blend-overlay"
        />

        {/* Upper Poster Meta Bar */}
        <div className="relative z-30 flex flex-wrap items-center justify-between gap-3 px-4 pt-6 font-mono text-[10px] font-bold tracking-[0.2em] uppercase sm:px-8 sm:pt-8 sm:text-xs lg:px-12">
          <span className="border border-[#F5E900]/40 bg-[#111111] px-3 py-1 text-[#F5E900]">
            {t.studio.stampTop}
          </span>
          <span className="text-[#F4F0E8]/90">
            {t.studio.folio} — {t.studio.label}
          </span>
        </div>

        {/* POSTER-1 INSPIRED CENTRAL COMPOSITION STAGE */}
        <div className="relative mt-4 flex min-h-[470px] flex-col items-center justify-end overflow-hidden px-3 pt-4 sm:mt-2 sm:min-h-[600px] sm:px-6 lg:min-h-[700px] lg:px-10">
          {/* Giant Monumental Condensed Typography Spanning Behind Deadpool */}
          <motion.div
            style={prefersReducedMotion ? undefined : { y: bgWordShift }}
            className="pointer-events-none relative z-10 w-full select-none text-center"
          >
            <h2 aria-label={t.studio.headline} className="w-full uppercase">
              <span className="block whitespace-nowrap font-poster text-[11.5vw] leading-[0.84] tracking-[-0.025em] text-[#F4F0E8]/92 drop-shadow-[0_10px_24px_rgba(0,0,0,0.45)] sm:text-[10.8vw] md:text-[9.8vw] lg:text-[8.6rem]">
                {topLine}
              </span>
              <span className="mt-1 block whitespace-nowrap font-poster text-[17.5vw] leading-[0.8] tracking-[-0.03em] text-[#F4F0E8]/88 drop-shadow-[0_14px_30px_rgba(0,0,0,0.5)] sm:text-[14.5vw] lg:text-[12.2rem]">
                {bottomLine}
              </span>
            </h2>
          </motion.div>

          {/* Diagonal Handwritten/Script Manifesto Quotes tucked cleanly into open red zones */}
          <p
            style={{ fontFamily: 'var(--font-script)' }}
            className="pointer-events-none absolute left-[6%] top-[59%] z-20 hidden -rotate-6 text-2xl font-bold tracking-wide text-[#F4F0E8]/95 drop-shadow-[0_4px_12px_rgba(0,0,0,0.65)] md:block lg:left-[8%] lg:top-[58%] lg:text-[2rem]"
          >
            {scriptLeft}
          </p>
          <p
            style={{ fontFamily: 'var(--font-script)' }}
            className="pointer-events-none absolute right-[5%] top-[59%] z-20 hidden rotate-6 text-2xl font-bold tracking-wide text-[#F5E900] drop-shadow-[0_4px_12px_rgba(0,0,0,0.65)] md:block lg:right-[7%] lg:top-[58%] lg:text-[2rem]"
          >
            {scriptRight}
          </p>

          {/* 6 Floating 3D Creative & Web Stack App Icons Orbiting Subject */}
          {FLOATING_TILES.map((tile) => (
            <div
              key={tile.id}
              aria-label={tile.label}
              title={tile.label}
              className={`absolute ${tile.positionClass} ${tile.zClass} select-none`}
              style={{
                transform: prefersReducedMotion
                  ? `rotate(${tile.baseRotate}deg)`
                  : `translate3d(${pointerOffset.x * tile.depthX}px, ${pointerOffset.y * tile.depthY}px, 0) rotate(${tile.baseRotate}deg)`,
                transition: 'transform 200ms ease-out',
              }}
            >
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.75 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.25 }}
                animate={
                  prefersReducedMotion
                    ? undefined
                    : {
                        y: [0, -7, 0],
                      }
                }
                transition={{
                  opacity: { duration: 0.5, delay: tile.floatDelay * 0.15 },
                  scale: { duration: 0.5, delay: tile.floatDelay * 0.15 },
                  y: {
                    duration: 3.6 + tile.floatDelay,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: tile.floatDelay * 0.35,
                  },
                }}
                className={`group relative flex h-12 w-12 cursor-default items-center justify-center border ${tile.borderClass ?? 'border-white/25'} ${tile.bgClass} ${tile.textClass} ${
                  tile.isCircle ? 'rounded-full' : 'rounded-[15px] sm:rounded-[20px]'
                } shadow-[0_18px_30px_rgba(0,0,0,0.58),inset_0_1px_1px_rgba(255,255,255,0.3)] transition-transform duration-300 hover:scale-110 sm:h-16 sm:w-16 lg:h-[76px] lg:w-[76px]`}
              >
                {/* Specular 3D Top Gloss Rim */}
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-x-2 top-1 h-2 bg-gradient-to-b from-white/25 to-transparent ${
                    tile.isCircle ? 'rounded-full' : 'rounded-t-lg'
                  }`}
                />
                {tile.renderContent()}
              </motion.div>
            </div>
          ))}

          {/* Foreground Heroic Deadpool Standing in Front of Giant Typography */}
          <div
            className="relative z-20 -mt-20 flex justify-center sm:-mt-32 lg:-mt-44"
            style={{
              transform: prefersReducedMotion
                ? undefined
                : `translate3d(${pointerOffset.x * 8}px, ${pointerOffset.y * 4}px, 0)`,
              transition: 'transform 180ms ease-out',
            }}
          >
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="relative flex justify-center"
            >
              {/* Ground floor shadow beneath boots */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-1 left-1/2 h-6 w-[72%] -translate-x-1/2 rounded-full bg-[#111111]/75 blur-lg"
              />
              <img
                src={DEADPOOL_SRC}
                alt="Deadpool double thumbs-up studio poster centerpiece"
                width={527}
                height={891}
                loading="lazy"
                className="relative z-10 h-[310px] w-auto object-contain object-bottom drop-shadow-[0_22px_28px_rgba(0,0,0,0.72)] select-none sm:h-[420px] lg:h-[510px]"
              />
            </motion.div>
          </div>
        </div>

        {/* Lower Manifesto Anchor + 3 Studio Pillars */}
        <div className="relative z-30 border-t-2 border-[#111111] bg-[#111111] px-5 py-9 text-[#F4F0E8] sm:px-10 sm:py-11 lg:px-12">
          {/* Manifesto Strip */}
          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="mb-7 border-l-4 border-[#F5E900] pl-4 font-display text-lg font-semibold text-[#F5E900] sm:text-xl"
          >
            {t.studio.manifesto}
          </motion.p>

          <div className="grid gap-6 border-t border-[#F4F0E8]/15 pt-7 md:grid-cols-3">
            {t.studio.pillars.map((pillar, idx) => (
              <motion.div
                key={pillar.code}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="group flex flex-col justify-between border border-transparent p-3 transition-colors duration-200 hover:border-[#F5E900]/30 hover:bg-[#171717]"
              >
                <div>
                  <span className="inline-flex h-7 w-7 items-center justify-center bg-[#F5E900] font-mono text-xs font-bold text-[#111111] transition-transform duration-200 group-hover:scale-110">
                    {pillar.code}
                  </span>
                  <h3 className="mt-3.5 font-display text-lg font-bold tracking-tight text-[#F4F0E8] uppercase transition-colors duration-200 group-hover:text-[#F5E900] sm:text-xl">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#F4F0E8]/80">
                    {pillar.copy}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-2 border-t border-[#F4F0E8]/15 pt-4 font-mono text-[10px] font-bold tracking-[0.2em] text-[#F4F0E8]/75 uppercase sm:text-[11px]">
            <span>{t.studio.stampBottom}</span>
            <span>QANAVALLE // STUDIO</span>
          </div>
        </div>
      </div>
    </section>
  );
}
