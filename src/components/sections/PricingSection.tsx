import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { useLanguage } from '@/i18n/context';
import { buildWhatsAppUrl } from '@/utils/whatsapp';
import { MaskReveal } from '@/components/ui/MaskReveal';
import { RevealBlock } from '@/components/ui/MotionPrimitives';
import { POSTER_EASE } from '@/utils/motion';
import { PosterButton } from '@/components/ui/PosterButton';

export function PricingSection() {
  const { lang, t } = useLanguage();
  const prefersReducedMotion = useReducedMotion();
  const deadpoolSrc = `${import.meta.env.BASE_URL}assets/posters/pricing-shush-deadpool.webp`;

  return (
    <section
      id="pricing"
      className="relative overflow-x-clip border-b-2 border-[#111111] bg-[#F4F0E8] py-20 text-[#111111] sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:gap-7">
          {/* Shushing Deadpool Cutout — top-anchored above card on mobile, standing beside "Mulai dari Rp300.000" on desktop */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, x: -24, y: 14 }}
            whileInView={{ opacity: 1, x: 0, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: POSTER_EASE }}
            className="pointer-events-none relative z-10 -mb-[3px] flex shrink-0 justify-end pr-6 lg:mb-0 lg:w-[155px] lg:justify-center lg:pr-0 xl:w-[195px]"
          >
            <motion.img
              src={deadpoolSrc}
              alt=""
              aria-hidden="true"
              width={394}
              height={939}
              loading="lazy"
              decoding="async"
              whileHover={prefersReducedMotion ? undefined : { rotate: -1.5, scale: 1.02 }}
              className="pointer-events-auto block h-44 w-auto origin-bottom select-none object-contain drop-shadow-[0_14px_20px_rgba(17,17,17,0.22)] lg:h-auto lg:w-full"
            />
          </motion.div>

          <RevealBlock className="min-w-0 flex-1">
            <div className="grid items-stretch border-2 border-[#111111] bg-[#111111] text-[#F4F0E8] shadow-[10px_10px_0_#9E1022] transition-shadow duration-300 hover:shadow-[14px_14px_0_#9E1022] lg:grid-cols-12">
              {/* Left Typographic Entry Anchor */}
              <div className="flex flex-col justify-between bg-[#111111] p-7 sm:p-10 lg:col-span-7 lg:p-9 xl:p-14">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="font-mono text-xs font-bold tracking-[0.2em] text-[#F5E900] uppercase">
                      {t.pricing.folio} — {t.pricing.label}
                    </span>
                    <span className="inline-flex items-center gap-2 bg-[#D71935] px-3 py-1 font-mono text-[10px] font-bold tracking-[0.18em] text-[#F4F0E8] uppercase">
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#F5E900]"
                      />
                      <span>{t.pricing.badge}</span>
                    </span>
                  </div>

                  <p className="mt-10 font-mono text-xs font-bold tracking-[0.18em] text-[#F4F0E8]/75 uppercase">
                    {t.pricing.prefix}
                  </p>

                  <MaskReveal delay={0.08}>
                    <motion.h2
                      initial={prefersReducedMotion ? false : { scale: 0.94 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true, amount: 0.25 }}
                      transition={{ duration: 0.55, ease: POSTER_EASE }}
                      className="mt-2 origin-left font-poster text-6xl leading-[0.88] tracking-[-0.03em] text-[#F5E900] uppercase sm:text-7xl lg:text-[4.35rem] xl:text-[6.25rem]"
                    >
                      {t.pricing.amount}
                    </motion.h2>
                  </MaskReveal>
                </div>

                <div className="mt-10 border-t border-[#F4F0E8]/20 pt-5 font-mono text-[11px] font-bold tracking-[0.18em] text-[#F4F0E8]/75 uppercase">
                  {t.pricing.scopeTitle}
                </div>
              </div>

              {/* Right Editorial Explanation & CTA */}
              <div className="flex flex-col justify-between border-t-2 border-[#111111] bg-[#F4F0E8] p-7 text-[#111111] sm:p-10 lg:col-span-5 lg:border-l-2 lg:border-t-0 lg:p-10 xl:p-12">
                <div>
                  <div
                    aria-hidden="true"
                    className="mb-6 h-5 w-28 poster-barcode text-[#111111] transition-transform duration-300 hover:scale-x-105"
                  />
                  <p className="text-base font-medium leading-relaxed text-[#111111] sm:text-lg">
                    {t.pricing.note}
                  </p>
                </div>

                <div className="mt-10">
                  <PosterButton
                    href={buildWhatsAppUrl(undefined, lang)}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="red"
                    data-cursor="BOOK"
                    className="w-full"
                  >
                    <span>{t.pricing.cta}</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </PosterButton>
                </div>
              </div>
            </div>
          </RevealBlock>
        </div>
      </div>
    </section>
  );
}
