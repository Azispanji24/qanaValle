import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Box,
  Building2,
  Check,
  Code2,
  Layers,
  RefreshCw,
  Rocket,
  Sparkles,
  Users,
} from 'lucide-react';
import { SERVICES_DATA } from '@/data/services';
import { useLanguage } from '@/i18n/context';
import type { ServiceItem } from '@/types';
import { buildWhatsAppUrl } from '@/utils/whatsapp';
import { cn } from '@/utils/cn';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { SpotlightCard } from '@/components/ui/SpotlightCard';
import { MagneticButton } from '@/components/ui/MagneticButton';

const ICON_MAP: Record<ServiceItem['iconName'], React.ComponentType<{ className?: string }>> = {
  Code2,
  Rocket,
  Building2,
  Sparkles,
  Users,
  Layers,
  Box,
  RefreshCw,
};

export function ServicesSection() {
  const { lang, t } = useLanguage();
  const [activeId, setActiveId] = useState<string>(SERVICES_DATA[0].id);

  const activeService =
    SERVICES_DATA.find((service) => service.id === activeId) ?? SERVICES_DATA[0];
  const ActiveIcon = ICON_MAP[activeService.iconName];

  return (
    <section
      id="services"
      className="relative border-t border-[rgba(148,163,184,0.14)] bg-[#090E17] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index={t.services.index}
          label={t.services.label}
          title={t.services.title}
          subtitle={t.services.subtitle}
        />

        {/* Asymmetric Interactive Layout: Service Selector + Detailed Spotlight Inspector */}
        <div className="mt-14 grid gap-8 lg:grid-cols-12">
          {/* Interactive 8-Service Grid */}
          <div className="grid gap-3.5 sm:grid-cols-2 lg:col-span-7">
            {SERVICES_DATA.map((service, idx) => {
              const Icon = ICON_MAP[service.iconName];
              const isActive = service.id === activeService.id;

              return (
                <motion.button
                  key={service.id}
                  type="button"
                  onClick={() => setActiveId(service.id)}
                  onMouseEnter={() => setActiveId(service.id)}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.4, delay: idx * 0.04 }}
                  aria-pressed={isActive}
                  className={cn(
                    'group relative flex flex-col justify-between rounded-2xl border p-5 text-left transition-all duration-300',
                    isActive
                      ? 'border-[#3B82F6]/65 bg-[#101827] shadow-[0_0_32px_-12px_rgba(37,99,255,0.45)]'
                      : 'border-[rgba(148,163,184,0.16)] bg-[#05070B]/70 hover:border-[rgba(59,130,246,0.35)] hover:bg-[#101827]/60'
                  )}
                >
                  <div>
                    <div className="mb-4 flex items-center justify-between">
                      <span
                        className={cn(
                          'inline-flex h-10 w-10 items-center justify-center rounded-xl border transition-colors',
                          isActive
                            ? 'border-[#3B82F6]/50 bg-[#2563FF]/15 text-[#67E8F9]'
                            : 'border-[rgba(148,163,184,0.16)] bg-[#090E17] text-[#94A3B8] group-hover:text-[#F8FAFC]'
                        )}
                      >
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="font-mono text-xs text-[#94A3B8]">
                        {service.code}
                      </span>
                    </div>

                    <h3 className="font-display text-lg font-semibold text-[#F8FAFC]">
                      {service.title[lang]}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#94A3B8]">
                      {service.description[lang]}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-[rgba(148,163,184,0.12)] pt-3">
                    <span className="font-mono text-[10px] tracking-[0.16em] text-[#67E8F9]/85 uppercase">
                      {service.shortTag[lang]}
                    </span>
                    <ArrowUpRight
                      className={cn(
                        'h-4 w-4 transition-transform duration-300',
                        isActive
                          ? 'translate-x-0.5 -translate-y-0.5 text-[#3B82F6]'
                          : 'text-[#94A3B8] group-hover:text-[#F8FAFC]'
                      )}
                      aria-hidden="true"
                    />
                  </div>
                </motion.button>
              );
            })}
          </div>

          {/* Right Sticky Detail Inspector */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <SpotlightCard
                className="bg-[#101827]/85"
                innerClassName="p-6 sm:p-8 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-2 rounded-full border border-[#3B82F6]/40 bg-[#2563FF]/10 px-3 py-1 font-mono text-[11px] font-medium text-[#67E8F9]">
                      <span>{activeService.code}</span>
                      <span>·</span>
                      <span>{activeService.shortTag[lang]}</span>
                    </span>
                    <ActiveIcon className="h-6 w-6 text-[#3B82F6]" aria-hidden="true" />
                  </div>

                  <h3 className="mt-6 font-display text-2xl font-semibold text-[#F8FAFC] sm:text-3xl">
                    {activeService.title[lang]}
                  </h3>

                  <p className="mt-4 text-base leading-relaxed text-[#94A3B8]">
                    {activeService.description[lang]}
                  </p>

                  <div className="mt-7 rounded-xl border border-[rgba(148,163,184,0.16)] bg-[#05070B]/70 p-4">
                    <p className="font-mono text-[11px] font-medium tracking-[0.16em] text-[#67E8F9] uppercase">
                      {t.services.idealForLabel}
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#F8FAFC]/90">
                      {activeService.idealFor[lang]}
                    </p>
                  </div>

                  <div className="mt-6">
                    <p className="font-mono text-[11px] font-medium tracking-[0.16em] text-[#94A3B8] uppercase">
                      {t.services.deliverablesLabel}
                    </p>
                    <ul className="mt-3 space-y-2.5">
                      {activeService.deliverables[lang].map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-3 text-sm text-[#F8FAFC]/90"
                        >
                          <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#2563FF]/20 text-[#67E8F9]">
                            <Check className="h-3 w-3" aria-hidden="true" />
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-8 border-t border-[rgba(148,163,184,0.16)] pt-6">
                  <MagneticButton
                    href={buildWhatsAppUrl(activeService.whatsappPrompt[lang], lang)}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="primary"
                    className="w-full justify-center"
                  >
                    <span>{t.services.consultCta}</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </MagneticButton>
                </div>
              </SpotlightCard>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
