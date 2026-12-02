import { lazy, Suspense } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowRight, Compass } from 'lucide-react';
import { useLanguage } from '@/i18n/context';
import { MagneticButton } from '@/components/ui/MagneticButton';

const HeroOrbitalScene = lazy(
  () => import('@/components/three/HeroOrbitalScene')
);

export function HeroSection() {
  const { t } = useLanguage();

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden bg-[#05070B] pt-24 pb-16"
    >
      {/* Subtle architectural grid & ambient dark luxury lighting */}
      <div
        aria-hidden="true"
        className="bg-architectural-grid pointer-events-none absolute inset-0 opacity-60"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-[-10%] h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(37,99,255,0.22),transparent_68%)] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-[-8%] h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(103,232,249,0.08),transparent_70%)] blur-3xl"
      />

      {/* Interactive 3D WebGL Canvas */}
      <Suspense
        fallback={
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_70%_45%,rgba(37,99,255,0.14),transparent_55%)]"
          />
        }
      >
        <HeroOrbitalScene ariaLabel={t.a11y.heroCanvasLabel} />
      </Suspense>

      {/* Dark gradient scrim for crisp left-column typography legibility */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#05070B] via-[#05070B]/82 to-[#05070B]/35 md:via-[#05070B]/70 md:to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#05070B] to-transparent"
      />

      {/* Editorial Foreground Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="mb-6 inline-flex flex-wrap items-center gap-3 rounded-full border border-[rgba(148,163,184,0.18)] bg-[#090E17]/80 px-4 py-1.5 backdrop-blur-md"
          >
            <span className="h-2 w-2 rounded-full bg-[#3B82F6] shadow-[0_0_10px_#3B82F6]" />
            <span className="font-mono text-[11px] font-medium tracking-[0.18em] text-[#94A3B8] uppercase">
              {t.hero.eyebrow}
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-4xl leading-[1.03] font-bold tracking-tight text-[#F8FAFC] sm:text-5xl md:text-6xl lg:text-[4.25rem]"
          >
            <span className="block">{t.hero.headlineLine1}</span>
            <span className="block">{t.hero.headlineLine2}</span>
            <span className="mt-1 block bg-gradient-to-r from-[#F8FAFC] via-[#67E8F9] to-[#3B82F6] bg-clip-text text-transparent">
              {t.hero.headlineAccent}
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-xl text-base leading-relaxed text-[#94A3B8] sm:text-lg md:text-xl"
          >
            {t.hero.supportingCopy}
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="mt-3 font-mono text-xs tracking-wider text-[#67E8F9]/90"
          >
            “{t.hero.tagline}”
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center"
          >
            <MagneticButton href="#contact" variant="primary">
              <span>{t.hero.primaryCta}</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
            </MagneticButton>
            <MagneticButton href="#works" variant="secondary">
              <Compass className="h-4 w-4 text-[#67E8F9]" aria-hidden="true" />
              <span>{t.hero.secondaryCta}</span>
            </MagneticButton>
          </motion.div>

          {/* Bottom scroll & 3D interaction bar */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.45 }}
            className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-[rgba(148,163,184,0.14)] pt-6 text-xs text-[#94A3B8]"
          >
            <a
              href="#capabilities"
              className="inline-flex items-center gap-2.5 transition-colors hover:text-[#F8FAFC]"
            >
              <ArrowDown className="h-3.5 w-3.5 text-[#3B82F6]" aria-hidden="true" />
              <span className="font-mono tracking-wider uppercase">{t.hero.scrollIndicator}</span>
            </a>
            <span className="hidden font-mono text-[11px] tracking-wide text-[#94A3B8]/80 md:inline">
              {t.hero.interactiveHint}
            </span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
