import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { useLanguage } from '@/i18n/context';

export function StudioSection() {
  const { t } = useLanguage();
  const containerRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const echoShift = useTransform(scrollYProgress, [0, 1], [-18, 18]);

  return (
    <section
      id="studio"
      ref={containerRef}
      className="relative bg-[#F4F0E8] p-4 text-[#111111] sm:p-8 lg:p-12"
    >
      {/* Poster Exhibition Inner Crimson Block (Inspired by Poster 2 & 3 Framing) */}
      <div className="relative mx-auto max-w-7xl overflow-hidden border-2 border-[#111111] bg-[#9E1022] px-5 py-12 text-[#F4F0E8] sm:px-10 sm:py-16 lg:px-14 lg:py-20">
        <div
          aria-hidden="true"
          className="poster-grain pointer-events-none absolute inset-0 mix-blend-overlay"
        />

        {/* Top & Corner Poster Stamps */}
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-4 font-mono text-xs font-bold tracking-[0.2em] uppercase">
          <span className="bg-[#111111] px-3 py-1 text-[#F5E900]">
            {t.studio.stampTop}
          </span>
          <span className="text-[#F4F0E8]/90">
            {t.studio.folio} — {t.studio.label}
          </span>
        </div>

        {/* Upright + Mirrored Floor-Reflection Typography (Poster 2 Visual Principle) */}
        <div
          aria-hidden="true"
          className="pointer-events-none relative my-8 select-none overflow-hidden text-center"
        >
          <div className="font-poster text-[17vw] leading-[0.82] tracking-[-0.03em] text-[#F4F0E8]/20 uppercase sm:text-[13vw] lg:text-[9.5rem]">
            NOT TEMPLATE
          </div>
          <motion.div
            style={prefersReducedMotion ? undefined : { y: echoShift }}
            className="origin-top -scale-y-100 skew-x-[-14deg] font-poster text-[17vw] leading-[0.82] tracking-[-0.03em] text-[#F4F0E8]/10 uppercase sm:text-[13vw] lg:text-[9.5rem]"
          >
            NOT TEMPLATE
          </motion.div>
        </div>

        {/* Central Manifesto Overlay */}
        <div className="relative z-20 -mt-20 sm:-mt-28 lg:-mt-36">
          <h2 className="max-w-4xl font-poster text-5xl leading-[0.9] tracking-[-0.02em] text-[#F4F0E8] uppercase sm:text-7xl lg:text-[6.25rem]">
            {t.studio.headline}
          </h2>

          <p className="mt-6 max-w-2xl border-l-4 border-[#F5E900] pl-5 font-display text-xl font-semibold text-[#F5E900] sm:text-2xl">
            {t.studio.manifesto}
          </p>

          {/* 3 Concise Editorial Pillars */}
          <div className="mt-12 grid gap-6 border-t-2 border-[#F4F0E8]/25 pt-10 md:grid-cols-3">
            {t.studio.pillars.map((pillar) => (
              <div key={pillar.code} className="flex flex-col justify-between">
                <div>
                  <span className="inline-flex h-7 w-7 items-center justify-center bg-[#F5E900] font-mono text-xs font-bold text-[#111111]">
                    {pillar.code}
                  </span>
                  <h3 className="mt-4 font-display text-xl font-bold text-[#F4F0E8] uppercase">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#F4F0E8]/85">
                    {pillar.copy}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 flex items-center justify-between border-t border-[#F4F0E8]/20 pt-4 font-mono text-[11px] font-bold tracking-[0.2em] text-[#F4F0E8]/80 uppercase">
            <span>{t.studio.stampBottom}</span>
            <span>QANAVALLE // STUDIO</span>
          </div>
        </div>
      </div>
    </section>
  );
}
