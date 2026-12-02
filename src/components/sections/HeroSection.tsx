import { lazy, Suspense, useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDownRight, ArrowRight } from 'lucide-react';
import { useLanguage } from '@/i18n/context';
import { PosterButton } from '@/components/ui/PosterButton';

const HeroPosterCanvas = lazy(
  () => import('@/components/three/HeroPosterCanvas')
);

const SUBJECT_SRC = `${import.meta.env.BASE_URL}assets/posters/studio-subject-cutout.webp`;

export function HeroSection() {
  const { t } = useLanguage();
  const prefersReducedMotion = useReducedMotion();
  const [parallax, setParallax] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (prefersReducedMotion) return;
    const onMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      setParallax({ x: nx, y: ny });
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, [prefersReducedMotion]);

  return (
    <section
      id="home"
      className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-[#9E1022] pt-20 text-[#F4F0E8]"
    >
      {/* Print grain & subtle vignette */}
      <div
        aria-hidden="true"
        className="poster-grain pointer-events-none absolute inset-0 z-10 mix-blend-overlay"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_60%_35%,#D71935_0%,#9E1022_52%,#640813_100%)]"
      />

      {/* 3D Architectural Perspective Floor & Frame Blades */}
      <Suspense fallback={null}>
        <HeroPosterCanvas ariaLabel={t.a11y.heroCanvasLabel} />
      </Suspense>

      {/* Top Editorial Registration Bar */}
      <div className="relative z-20 mx-auto flex w-full max-w-7xl items-center justify-between px-4 pt-4 font-mono text-[11px] font-medium tracking-[0.18em] text-[#F4F0E8]/85 uppercase sm:px-6 lg:px-8">
        <span>{t.hero.editionTag}</span>
        <span className="hidden sm:inline">{t.hero.locationLabel}</span>
      </div>

      {/* Main Poster Stage */}
      <div className="relative z-20 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-end px-4 pb-10 pt-6 sm:px-6 lg:px-8 lg:pb-14">
        {/* Giant Background Monolith Wordmark (QANAVALLE in Signal Yellow #F5E900) */}
        <div
          aria-hidden="true"
          className="pointer-events-none relative -mx-2 select-none sm:-mx-4"
          style={{
            transform: prefersReducedMotion
              ? undefined
              : `translate3d(${parallax.x * -10}px, ${parallax.y * -6}px, 0)`,
            transition: 'transform 160ms ease-out',
          }}
        >
          <div className="flex items-end justify-between px-2 font-mono text-[10px] font-bold tracking-[0.2em] text-[#F5E900] uppercase sm:text-xs">
            <span>QNV // 01</span>
            <span>DIGITAL POSTER EXHIBITION</span>
          </div>
          <div className="font-poster text-[16.8vw] leading-[0.82] tracking-[-0.03em] text-[#F5E900] uppercase sm:text-[17.2vw] lg:text-[15vw] xl:text-[13.5rem]">
            QANAVALLE
          </div>
        </div>

        {/* Subject + Headline Layered Poster Composition */}
        <div className="relative -mt-6 grid items-end gap-6 sm:-mt-16 lg:-mt-32 lg:grid-cols-12 lg:gap-8">
          {/* Foreground Cutout Editorial Subject Overlapping Giant Yellow Typography */}
          <div className="order-1 flex justify-center lg:order-2 lg:col-span-6 lg:justify-end">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-[68%] max-w-[260px] sm:max-w-[360px] lg:max-w-[450px]"
              style={{
                transform: prefersReducedMotion
                  ? undefined
                  : `translate3d(${parallax.x * 16}px, ${parallax.y * 10}px, 0)`,
                transition: 'transform 140ms ease-out',
              }}
            >
              <img
                src={SUBJECT_SRC}
                alt="Qanavalle art-directed studio subject reaching toward the camera"
                width={900}
                height={1200}
                className="relative z-10 h-auto w-full object-contain drop-shadow-[0_28px_36px_rgba(17,17,17,0.72)]"
              />
            </motion.div>
          </div>

          {/* Left Editorial Poster Headline & Conversion Actions */}
          <div className="order-2 lg:order-1 lg:col-span-6 lg:pb-4">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-20 inline-block border-2 border-[#111111] bg-[#111111] px-5 py-4 shadow-[6px_6px_0_#F5E900] sm:px-7 sm:py-6"
            >
              <h1 className="font-poster text-5xl leading-[0.9] tracking-[-0.02em] text-[#F4F0E8] uppercase sm:text-6xl md:text-7xl">
                <span className="block">{t.hero.headlineWord1}</span>
                <span className="block text-[#F5E900]">{t.hero.headlineWord2}</span>
                <span className="block">{t.hero.headlineWord3}</span>
              </h1>
            </motion.div>

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.22 }}
              className="mt-5 max-w-md border-l-4 border-[#F5E900] bg-[#111111]/85 px-4 py-2.5 text-sm font-medium leading-relaxed text-[#F4F0E8] sm:text-base"
            >
              {t.hero.supportingCopy}
            </motion.p>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-6 flex flex-wrap items-center gap-4"
            >
              <PosterButton href="#contact" variant="yellow">
                <span>{t.hero.primaryCta}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </PosterButton>
              <PosterButton href="#works" variant="paper">
                <span>{t.hero.secondaryCta}</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </PosterButton>
            </motion.div>

            <div className="mt-5 inline-block">
              <a
                href="#works"
                className="inline-block border border-[#F4F0E8]/25 bg-[#111111] px-3 py-1.5 font-mono text-[11px] font-bold tracking-[0.18em] text-[#F5E900] uppercase transition-colors hover:bg-[#F5E900] hover:text-[#111111]"
              >
                {t.hero.scrollTag}
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Brutalist Signal Yellow Kinetic Marquee Tape */}
      <div
        aria-hidden="true"
        className="relative z-20 overflow-hidden border-y-2 border-[#111111] bg-[#F5E900] py-3 text-[#111111]"
      >
        <div className="animate-marquee flex w-max items-center gap-10 font-poster text-xl tracking-wider uppercase sm:text-2xl">
          {[...t.hero.marqueeItems, ...t.hero.marqueeItems].map((item, idx) => (
            <span key={`${item}-${idx}`} className="inline-flex items-center gap-10">
              <span>{item}</span>
              <span className="inline-block h-2.5 w-2.5 bg-[#D71935]" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
