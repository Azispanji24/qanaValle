import { lazy, Suspense, useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDownRight, ArrowRight } from 'lucide-react';
import { useLanguage } from '@/i18n/context';
import { PosterButton } from '@/components/ui/PosterButton';
import LanyardBadge from '@/components/ui/lanyard-badge';
import {
  QanavalleCardBack,
  QanavalleCardFront,
} from '@/components/ui/QanavalleIdCardFaces';

const HeroPosterCanvas = lazy(
  () => import('@/components/three/HeroPosterCanvas')
);

function useResponsiveBadgeMetrics() {
  const [metrics, setMetrics] = useState<{
    isMobile: boolean;
    cardWidth: number;
    height: string;
  }>(() => {
    if (typeof window === 'undefined') {
      return { isMobile: false, cardWidth: 230, height: '620px' };
    }
    if (window.innerWidth < 640) {
      return { isMobile: true, cardWidth: 162, height: '320px' };
    }
    if (window.innerWidth < 768) {
      return { isMobile: true, cardWidth: 186, height: '360px' };
    }
    if (window.innerWidth < 1280) {
      return { isMobile: false, cardWidth: 220, height: '580px' };
    }
    return { isMobile: false, cardWidth: 252, height: '650px' };
  });

  useEffect(() => {
    const update = () => {
      if (window.innerWidth < 640) {
        setMetrics({ isMobile: true, cardWidth: 162, height: '320px' });
      } else if (window.innerWidth < 768) {
        setMetrics({ isMobile: true, cardWidth: 186, height: '360px' });
      } else if (window.innerWidth < 1280) {
        setMetrics({ isMobile: false, cardWidth: 220, height: '580px' });
      } else {
        setMetrics({ isMobile: false, cardWidth: 252, height: '650px' });
      }
    };
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  return metrics;
}

export function HeroSection() {
  const { lang, t } = useLanguage();
  const prefersReducedMotion = useReducedMotion();
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const badgeMetrics = useResponsiveBadgeMetrics();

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

      {/* Main Poster Stage */}
      <div className="relative z-20 mx-auto flex w-full max-w-7xl flex-1 items-center px-4 pb-8 pt-2 sm:px-6 lg:px-8 lg:pb-10 lg:pt-4">
        <div className="grid w-full items-center gap-6 md:grid-cols-12 md:gap-4">
          {/* LEFT / MAIN EDITORIAL TYPOGRAPHY COLUMN */}
          <div className="order-1 flex flex-col items-start md:col-span-7 lg:col-span-7">
            {/* Dominant QANAVALLE Display Monolith (100% Readable, Zero Overlap) */}
            <div
              className="w-full select-none"
              style={{
                transform: prefersReducedMotion
                  ? undefined
                  : `translate3d(${parallax.x * -6}px, ${parallax.y * -4}px, 0)`,
                transition: 'transform 160ms ease-out',
              }}
            >
              <div
                aria-label="QANAVALLE"
                className="w-full text-center font-poster text-[18.2vw] leading-[0.84] tracking-[-0.025em] text-[#F5E900] uppercase drop-shadow-[0_6px_0_rgba(17,17,17,0.35)] sm:text-[16.4vw] md:text-left md:text-[9.6vw] lg:text-[9.8vw] xl:text-[8.8rem]"
              >
                QANAVALLE
              </div>
            </div>

            {/* Interactive Lanyard ID Card on MOBILE (<768px): placed cleanly between QANAVALLE and Headline */}
            {badgeMetrics.isMobile && (
              <div className="mt-2 mb-4 w-full">
                <LanyardBadge
                  cardWidth={badgeMetrics.cardWidth}
                  height={badgeMetrics.height}
                  strapText="QANAVALLE"
                  strapLabel="STUDIO"
                  strapColor="#111111"
                  inkColor="#F5E900"
                  flipLabels={
                    lang === 'id'
                      ? { showFront: 'DEPAN', showBack: 'BALIK' }
                      : { showFront: 'FRONT', showBack: 'FLIP' }
                  }
                  front={<QanavalleCardFront lang={lang} />}
                  back={<QanavalleCardBack lang={lang} />}
                />
              </div>
            )}

            {/* Editorial Headline Box cleanly BELOW QANAVALLE */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.62, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="mt-3 inline-block border-2 border-[#111111] bg-[#111111] px-4 py-3 shadow-[5px_5px_0_#F5E900] sm:mt-5 sm:px-6 sm:py-5 md:shadow-[6px_6px_0_#F5E900]"
            >
              <h1 className="font-poster text-[2.25rem] leading-[0.9] tracking-[-0.02em] text-[#F4F0E8] uppercase sm:text-5xl md:text-[3.25rem] lg:text-[4rem] xl:text-[4.35rem]">
                <span className="block">{t.hero.headlineWord1}</span>
                <span className="block text-[#F5E900]">{t.hero.headlineWord2}</span>
                <span className="block">{t.hero.headlineWord3}</span>
              </h1>
            </motion.div>

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.2 }}
              className="mt-4 max-w-md border-l-4 border-[#F5E900] bg-[#111111]/88 px-3.5 py-2 text-xs font-medium leading-relaxed text-[#F4F0E8] sm:mt-5 sm:px-4 sm:py-2.5 sm:text-base"
            >
              {t.hero.supportingCopy}
            </motion.p>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.28 }}
              className="mt-4 flex w-full flex-wrap items-center gap-2.5 sm:mt-6 sm:gap-4"
            >
              <PosterButton
                href="#contact"
                variant="yellow"
                className="min-h-[44px] px-4 py-2.5 sm:px-6 sm:py-3.5"
              >
                <span>{t.hero.primaryCta}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </PosterButton>
              <PosterButton
                href="#works"
                variant="paper"
                className="min-h-[44px] px-4 py-2.5 sm:px-6 sm:py-3.5"
              >
                <span>{t.hero.secondaryCta}</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </PosterButton>
            </motion.div>

            <div className="mt-4 inline-block sm:mt-5">
              <a
                href="#works"
                className="inline-block border border-[#F4F0E8]/25 bg-[#111111] px-3 py-1.5 font-mono text-[10px] font-bold tracking-[0.18em] text-[#F5E900] uppercase transition-colors hover:bg-[#F5E900] hover:text-[#111111] sm:text-[11px]"
              >
                {t.hero.scrollTag}
              </a>
            </div>
          </div>

          {/* RIGHT COLUMN DESKTOP/TABLET (md+): Interactive Hanging QANAVALLE Lanyard ID Card */}
          {!badgeMetrics.isMobile && (
            <div className="md:order-2 md:col-span-5 lg:col-span-5">
              <div className="relative -mt-20">
                <LanyardBadge
                  cardWidth={badgeMetrics.cardWidth}
                  height={badgeMetrics.height}
                  strapText="QANAVALLE"
                  strapLabel="STUDIO"
                  strapColor="#111111"
                  inkColor="#F5E900"
                  flipLabels={
                    lang === 'id'
                      ? { showFront: 'DEPAN', showBack: 'BALIK' }
                      : { showFront: 'FRONT', showBack: 'FLIP' }
                  }
                  front={<QanavalleCardFront lang={lang} />}
                  back={<QanavalleCardBack lang={lang} />}
                />
              </div>
            </div>
          )}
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
