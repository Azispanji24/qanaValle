import { lazy, Suspense, useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDownRight, ArrowRight } from 'lucide-react';
import { useLanguage } from '@/i18n/context';
import { PosterButton } from '@/components/ui/PosterButton';

const HeroPosterCanvas = lazy(
  () => import('@/components/three/HeroPosterCanvas')
);

const CHARACTER_SRC = `${import.meta.env.BASE_URL}assets/posters/hero-character.webp`;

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
      {/* Print grain & studio vignette */}
      <div
        aria-hidden="true"
        className="poster-grain pointer-events-none absolute inset-0 z-10 mix-blend-overlay"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_62%_32%,#D71935_0%,#9E1022_52%,#640813_100%)]"
      />

      {/* 3D Architectural Perspective Floor Stage */}
      <Suspense fallback={null}>
        <HeroPosterCanvas ariaLabel={t.a11y.heroCanvasLabel} />
      </Suspense>

      {/* Top Editorial Registration Bar */}
      <div className="relative z-20 mx-auto flex w-full max-w-7xl items-center justify-between px-4 pt-3 font-mono text-[10px] font-bold tracking-[0.18em] text-[#F4F0E8]/90 uppercase sm:px-6 sm:text-[11px] lg:px-8">
        <span>{t.hero.editionTag}</span>
        <span className="hidden sm:inline">{t.hero.locationLabel}</span>
      </div>

      {/* Main Poster Stage */}
      <div className="relative z-20 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-4 pb-6 pt-3 sm:px-6 lg:px-8 lg:pb-10 lg:pt-4">
        {/* DOMINANT FULL-WIDTH TYPOGRAPHY: QANAVALLE (100% Legible, Zero Clipping) */}
        <div
          className="relative select-none"
          style={{
            transform: prefersReducedMotion
              ? undefined
              : `translate3d(${parallax.x * -7}px, ${parallax.y * -4}px, 0)`,
            transition: 'transform 160ms ease-out',
          }}
        >
          <div className="mb-1 flex items-center justify-between font-mono text-[10px] font-bold tracking-[0.2em] text-[#F5E900] uppercase sm:text-xs">
            <span>QNV // 01</span>
            <span>DIGITAL POSTER EXHIBITION</span>
          </div>

          <div
            aria-label="QANAVALLE"
            className="w-full text-center font-poster text-[18.2vw] leading-[0.84] tracking-[-0.025em] text-[#F5E900] uppercase drop-shadow-[0_6px_0_rgba(17,17,17,0.35)] sm:text-[16.8vw] md:text-[16.2vw] lg:text-left lg:text-[14.8vw] xl:text-[13.2rem]"
          >
            QANAVALLE
          </div>
        </div>

        {/* LAYERED FOREGROUND COMPOSITION:
            - Mobile (<768px): Centered character cleanly below QANAVALLE, compact headline + side-by-side touch CTAs
            - Tablet/Desktop (768px+): Left editorial copy & CTAs clear below QANAVALLE, Right character focal point */}
        <div className="relative mt-3 grid items-end gap-5 sm:mt-4 md:mt-5 md:grid-cols-12 md:gap-6 lg:mt-4">
          {/* New Hero Character Focal Point (460x1024 RGBA proportional cutout) */}
          <div className="order-1 flex justify-center md:order-2 md:col-span-5 md:justify-end lg:col-span-6 lg:pr-6">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
              className="relative flex justify-center md:-mt-6 lg:-mt-14 xl:-mt-16"
              style={{
                transform: prefersReducedMotion
                  ? undefined
                  : `translate3d(${parallax.x * 12}px, ${parallax.y * 8}px, 0)`,
                transition: 'transform 140ms ease-out',
              }}
            >
              {/* Soft dark backdrop contrast aura behind suit for sharp edge separation */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-4 top-[10%] bottom-[12%] -z-10 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(17,17,17,0.52)_0%,transparent_72%)] blur-xl"
              />

              {/* Grounded elliptical contact shadow on the yellow perspective floor */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-2 left-1/2 -z-10 h-5 w-36 -translate-x-1/2 rounded-full bg-[#111111]/80 blur-sm sm:w-44"
              />

              <img
                src={CHARACTER_SRC}
                alt="Qanavalle hero tactical character standing in crossed-leg pose"
                width={460}
                height={1024}
                className="relative z-10 h-[235px] w-auto object-contain drop-shadow-[0_18px_28px_rgba(17,17,17,0.65)] sm:h-[300px] md:h-[390px] lg:h-[430px] xl:h-[490px]"
              />
            </motion.div>
          </div>

          {/* Editorial Poster Headline & Conversion Actions (Clear below QANAVALLE baseline) */}
          <div className="order-2 flex flex-col items-start md:order-1 md:col-span-7 md:pb-2 lg:col-span-6 lg:pb-4">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.62, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="inline-block border-2 border-[#111111] bg-[#111111] px-4 py-3 shadow-[5px_5px_0_#F5E900] sm:px-6 sm:py-5 md:shadow-[6px_6px_0_#F5E900]"
            >
              <h1 className="font-poster text-[2.25rem] leading-[0.9] tracking-[-0.02em] text-[#F4F0E8] uppercase sm:text-5xl md:text-[3.4rem] lg:text-[4rem] xl:text-[4.35rem]">
                <span className="block">{t.hero.headlineWord1}</span>
                <span className="block text-[#F5E900]">{t.hero.headlineWord2}</span>
                <span className="block">{t.hero.headlineWord3}</span>
              </h1>
            </motion.div>

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.2 }}
              className="mt-3.5 max-w-md border-l-4 border-[#F5E900] bg-[#111111]/88 px-3.5 py-2 text-xs font-medium leading-relaxed text-[#F4F0E8] sm:mt-5 sm:px-4 sm:py-2.5 sm:text-base"
            >
              {t.hero.supportingCopy}
            </motion.p>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.28 }}
              className="mt-4 flex w-full flex-wrap items-center gap-2.5 sm:mt-6 sm:gap-4"
            >
              <PosterButton href="#contact" variant="yellow" className="min-h-[44px] px-4 py-2.5 sm:px-6 sm:py-3.5">
                <span>{t.hero.primaryCta}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </PosterButton>
              <PosterButton href="#works" variant="paper" className="min-h-[44px] px-4 py-2.5 sm:px-6 sm:py-3.5">
                <span>{t.hero.secondaryCta}</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </PosterButton>
            </motion.div>

            <div className="mt-3.5 inline-block sm:mt-5">
              <a
                href="#works"
                className="inline-block border border-[#F4F0E8]/25 bg-[#111111] px-3 py-1.5 font-mono text-[10px] font-bold tracking-[0.18em] text-[#F5E900] uppercase transition-colors hover:bg-[#F5E900] hover:text-[#111111] sm:text-[11px]"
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
        className="relative z-20 overflow-hidden border-y-2 border-[#111111] bg-[#F5E900] py-2.5 text-[#111111] sm:py-3"
      >
        <div className="animate-marquee flex w-max items-center gap-10 font-poster text-lg tracking-wider uppercase sm:text-2xl">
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
