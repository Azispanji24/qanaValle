import { ArrowUpRight, SlidersHorizontal } from 'lucide-react';
import { PRICING_FACTORS } from '@/data/pricing';
import { useLanguage } from '@/i18n/context';
import { buildWhatsAppUrl } from '@/utils/whatsapp';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { SpotlightCard } from '@/components/ui/SpotlightCard';
import { MagneticButton } from '@/components/ui/MagneticButton';

export function PricingSection() {
  const { lang, t } = useLanguage();

  return (
    <section
      id="pricing"
      className="relative border-t border-[rgba(148,163,184,0.14)] bg-[#05070B] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index={t.pricing.index}
          label={t.pricing.label}
          title={t.pricing.title}
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-12">
          {/* Entry Pricing Anchor Card */}
          <div className="lg:col-span-5">
            <SpotlightCard
              className="h-full border-[#3B82F6]/35 bg-[#101827]/90"
              innerClassName="p-7 sm:p-9 flex flex-col justify-between"
            >
              <div>
                <span className="inline-flex items-center gap-2 rounded-full border border-[#3B82F6]/45 bg-[#2563FF]/15 px-3.5 py-1 font-mono text-[11px] font-medium tracking-[0.16em] text-[#67E8F9] uppercase">
                  {t.pricing.badge}
                </span>

                <p className="mt-7 text-sm font-medium text-[#94A3B8]">
                  {t.pricing.entryPrefix}
                </p>
                <div className="mt-2 font-display text-4xl font-bold tracking-tight text-[#F8FAFC] sm:text-5xl">
                  {t.pricing.entryAmount}
                </div>

                <p className="mt-5 text-sm leading-relaxed text-[#94A3B8] sm:text-base">
                  {t.pricing.entryCaption}
                </p>
              </div>

              <div className="mt-8 border-t border-[rgba(148,163,184,0.16)] pt-6">
                <MagneticButton
                  href={buildWhatsAppUrl(undefined, lang)}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="primary"
                  className="w-full justify-center"
                >
                  <span>{t.pricing.cta}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </MagneticButton>
                <p className="mt-3 text-center text-xs text-[#94A3B8]">
                  {t.pricing.ctaSubtext}
                </p>
              </div>
            </SpotlightCard>
          </div>

          {/* 6 Scope Factors */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-[rgba(148,163,184,0.16)] bg-[#090E17] p-6 sm:p-8">
              <div className="flex items-center gap-2.5">
                <SlidersHorizontal className="h-4 w-4 text-[#3B82F6]" aria-hidden="true" />
                <span className="font-mono text-xs font-medium tracking-[0.18em] text-[#67E8F9] uppercase">
                  {t.pricing.factorsTitle}
                </span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[#94A3B8]">
                {t.pricing.clarityNote}
              </p>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {PRICING_FACTORS.map((factor, idx) => (
                  <div
                    key={factor.id}
                    className="rounded-xl border border-[rgba(148,163,184,0.14)] bg-[#05070B]/70 p-4 transition-colors hover:border-[#3B82F6]/35"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs text-[#3B82F6]">
                        0{idx + 1}
                      </span>
                      <span className="font-mono text-[10px] text-[#94A3B8]">
                        {factor.exampleRange[lang]}
                      </span>
                    </div>
                    <h3 className="mt-2 font-display text-base font-semibold text-[#F8FAFC]">
                      {factor.title[lang]}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#94A3B8]">
                      {factor.description[lang]}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
