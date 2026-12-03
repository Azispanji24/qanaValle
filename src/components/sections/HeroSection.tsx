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
      return { isMobile: true, cardWidth: 194, height: '365px' };
    }
    if (window.innerWidth < 768) {
      return { isMobile: true, cardWidth: 216, height: '405px' };
    }
    if (window.innerWidth < 1280) {
      return { isMobile: false, cardWidth: 220, height: '620px' };
    }
    return { isMobile: false, cardWidth: 252, height: '730px' };
  });

  useEffect(() => {
    const update = () => {
      if (window.innerWidth < 640) {
        setMetrics({ isMobile: true, cardWidth: 194, height: '365px' });
      } else if (window.innerWidth < 768) {
        setMetrics({ isMobile: true, cardWidth: 216, height: '405px' });
      } else if (window.innerWidth < 1280) {
        setMetrics({ isMobile: false, cardWidth: 220, height: '620px' });
      } else {
        setMetrics({ isMobile: false, cardWidth: 252, height: '730px' });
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

      {/* RIGHT COLUMN DESKTOP/TABLET (md+): Top-anchored Hanging QANAVALLE Lanyard ID Card */}
      {!badgeMetrics.isMobile && (
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: -32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.72, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none absolute inset-x-0 top-14 z-30 mx-auto hidden w-full max-w-7xl justify-end px-5 sm:px-7 md:flex lg:px-8"
        >
          <div
            data-cursor="DRAG"
            className="pointer-events-auto w-full md:w-[41.666667%] lg:w-[33.333333%]"
          >
            <LanyardBadge
              cardWidth={badgeMetrics.cardWidth}
              height={badgeMetrics.height}
              strapText="QANAVALLE"
              strapLabel="STUDIO"
              strapColor="#111111"
              inkColor="#F5E900"
              flipButton={false}
              front={<QanavalleCardFront lang={lang} />}
              back={<QanavalleCardBack lang={lang} />}
            />
          </div>
        </motion.div>
      )}

      {/* Main Poster Stage — Balanced Inset Width QANAVALLE Lockup + Content / Hanging ID Card */}
      <div className="relative z-20 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-5 pb-8 pt-6 sm:px-7 md:justify-start md:pt-20 lg:px-8 lg:pb-10 lg:pt-24 xl:pt-28">
        {/* TOP TITLE: QANAVALLE with cinematic opening reveal + cursor parallax */}
        <div
          className="relative z-10 w-full overflow-hidden py-1"
          style={{
            transform: prefersReducedMotion
              ? undefined
              : `translate3d(${parallax.x * -4}px, ${parallax.y * -2}px, 0)`,
            transition: 'transform 160ms ease-out',
          }}
        >
          <motion.div
            aria-label="QANAVALLE"
            initial={prefersReducedMotion ? false : { y: '90%', opacity: 0 }}
            animate={{ y: '0%', opacity: 1 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="w-full select-none text-center font-poster text-[20.5vw] leading-[0.8] tracking-[-0.025em] text-[#F5E900] uppercase drop-shadow-[0_6px_0_rgba(17,17,17,0.4)] sm:text-[19.5vw] md:text-left md:text-[18.5vw] md:drop-shadow-[0_10px_0_rgba(17,17,17,0.4)] lg:text-[18vw] xl:text-[15.25rem]"
          >
            QANAVALLE
          </motion.div>
        </div>

        <div className="relative z-20 mt-3 w-full sm:mt-4 md:mt-5">
          <div className="grid w-full items-start gap-6 md:grid-cols-12 md:gap-4">
            {/* LEFT COLUMN: centered on mobile (<768px), flush-left aligned with Q on tablet/desktop */}
            <div className="order-1 flex flex-col items-center text-center md:col-span-7 md:items-start md:text-left lg:col-span-8">
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.58, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
                className="inline-flex max-w-full items-center border-2 border-[#111111] bg-[#111111] px-3 py-1.5 shadow-[5px_5px_0_#F5E900] sm:px-4 sm:py-2 md:shadow-[6px_6px_0_#F5E900]"
              >
                <h1 className="whitespace-nowrap font-poster text-[8.8vw] leading-[0.88] tracking-[-0.015em] text-[#F4F0E8] uppercase sm:text-[7.4vw] md:text-[4.8vw] lg:text-[5.2vw] xl:text-[4.4rem]">
                  <span>{t.hero.headlineWord1} </span>
                  <span className="text-[#F5E900]">{t.hero.headlineWord2} </span>
                  <span>{t.hero.headlineWord3}</span>
                </h1>
              </motion.div>

              {/* Interactive Lanyard ID Card on MOBILE (<768px) */}
              {badgeMetrics.isMobile && (
                <div className="mt-2 mb-2 flex w-full justify-center">
                  <LanyardBadge
                    cardWidth={badgeMetrics.cardWidth}
                    height={badgeMetrics.height}
                    strapText="QANAVALLE"
                    strapLabel="STUDIO"
                    strapColor="#111111"
                    inkColor="#F5E900"
                    flipButton={false}
                    front={<QanavalleCardFront lang={lang} />}
                    back={<QanavalleCardBack lang={lang} />}
                  />
                </div>
              )}

              {/* Single-Line Editorial Poster Copy Block */}
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
                className="mx-auto mt-5 w-full max-w-full border-2 border-[#111111] bg-[#F4F0E8] px-3.5 py-2.5 text-[#111111] shadow-[5px_5px_0_#111111] sm:mt-6 sm:w-fit sm:px-5 sm:py-3 md:mx-0 md:px-3.5 lg:px-5"
              >
                <p className="text-center font-display text-[13px] font-bold leading-snug tracking-tight text-[#111111] sm:whitespace-nowrap sm:text-[13.5px] md:text-left md:text-[10.8px] lg:text-[14.5px] xl:text-[16px]">
                  {t.hero.supportingCopy}
                </p>
              </motion.div>

              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
                className="mt-4 flex w-full flex-wrap items-center justify-center gap-2.5 sm:mt-5 sm:gap-4 md:mt-6 md:justify-start"
              >
                <PosterButton
                  href="#contact"
                  variant="yellow"
                  data-cursor="START"
                  className="min-h-[44px] px-3.5 py-2.5 text-[11px] sm:px-6 sm:py-3.5 sm:text-xs"
                >
                  <span>{t.hero.primaryCta}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </PosterButton>
                <PosterButton
                  href="#works"
                  variant="paper"
                  data-cursor="WORKS"
                  className="min-h-[44px] px-3.5 py-2.5 text-[11px] sm:px-6 sm:py-3.5 sm:text-xs"
                >
                  <span>{t.hero.secondaryCta}</span>
                  <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
                </PosterButton>
              </motion.div>
            </div>

            {/* RIGHT COLUMN SPACER DESKTOP/TABLET (md+): reserves room for the hanging Lanyard ID Card */}
            {!badgeMetrics.isMobile && (
              <div aria-hidden="true" className="md:order-2 md:col-span-5 lg:col-span-4" />
            )}
          </div>
        </div>
      </div>

      {/* Brutalist Signal Yellow Kinetic Marquee Tape */}
      <div
        aria-hidden="true"
        className="group relative z-20 overflow-hidden border-y-2 border-[#111111] bg-[#F5E900] py-2.5 text-[#111111] sm:py-3"
      >
        <div className="animate-marquee flex w-max items-center gap-10 font-poster text-lg tracking-wider uppercase group-hover:[animation-play-state:paused] sm:text-2xl">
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
