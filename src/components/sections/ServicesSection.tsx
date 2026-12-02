import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Check } from 'lucide-react';
import { SERVICES_DATA } from '@/data/services';
import { useLanguage } from '@/i18n/context';
import { buildWhatsAppUrl } from '@/utils/whatsapp';
import { cn } from '@/utils/cn';
import { PosterButton } from '@/components/ui/PosterButton';

export function ServicesSection() {
  const { lang, t } = useLanguage();
  const [activeId, setActiveId] = useState<string>(SERVICES_DATA[0].id);

  return (
    <section
      id="services"
      className="relative bg-[#111111] py-20 text-[#F4F0E8] sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#F4F0E8]/20 pb-10 lg:flex-row lg:items-end">
          <div>
            <div className="font-mono text-xs font-bold tracking-[0.2em] text-[#F5E900] uppercase">
              {t.services.folio} — {t.services.label}
            </div>
            <h2 className="mt-3 font-poster text-5xl leading-[0.9] tracking-[-0.02em] text-[#F4F0E8] uppercase sm:text-7xl lg:text-8xl">
              {t.services.title}
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#858585] sm:text-base">
            {t.services.subtitle}
          </p>
        </div>

        {/* Experimental Typographic Service Bands (No repetitive card grid) */}
        <div className="mt-8 divide-y divide-[#F4F0E8]/15 border-b border-[#F4F0E8]/15">
          {SERVICES_DATA.map((service) => {
            const isOpen = activeId === service.id;
            return (
              <div key={service.id} className="group">
                <button
                  type="button"
                  onClick={() => setActiveId(service.id)}
                  onMouseEnter={() => setActiveId(service.id)}
                  aria-expanded={isOpen}
                  className={cn(
                    'flex w-full flex-col gap-3 py-6 text-left transition-colors duration-200 md:flex-row md:items-center md:justify-between md:py-7',
                    isOpen ? 'text-[#F5E900]' : 'text-[#F4F0E8] hover:text-[#F5E900]'
                  )}
                >
                  <div className="flex items-baseline gap-4 sm:gap-7">
                    <span className="font-mono text-xs font-bold tracking-widest text-[#D71935]">
                      {service.code}
                    </span>
                    <span className="font-poster text-3xl leading-none tracking-tight uppercase sm:text-5xl lg:text-6xl">
                      {service.title[lang]}
                    </span>
                  </div>

                  <div className="flex items-center gap-4 pl-8 md:pl-0">
                    <span className="border border-current/30 px-2.5 py-1 font-mono text-[10px] font-bold tracking-[0.16em] uppercase">
                      {service.shortTag[lang]}
                    </span>
                    <ArrowUpRight
                      className={cn(
                        'h-5 w-5 transition-transform duration-300',
                        isOpen && 'rotate-45 text-[#F5E900]'
                      )}
                      aria-hidden="true"
                    />
                  </div>
                </button>

                {/* Kinetic Typographic Specification Reveal */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="mb-8 grid gap-6 border-l-4 border-[#D71935] bg-[#181818] p-6 sm:p-8 lg:grid-cols-12">
                        <div className="lg:col-span-5">
                          <p className="text-base leading-relaxed text-[#F4F0E8]">
                            {service.description[lang]}
                          </p>
                          <div className="mt-4">
                            <span className="font-mono text-[10px] font-bold tracking-[0.18em] text-[#F5E900] uppercase">
                              {t.services.idealForLabel}
                            </span>
                            <p className="mt-1 text-sm text-[#F4F0E8]/75">
                              {service.idealFor[lang]}
                            </p>
                          </div>
                        </div>

                        <div className="lg:col-span-4">
                          <span className="font-mono text-[10px] font-bold tracking-[0.18em] text-[#F5E900] uppercase">
                            {t.services.deliverablesLabel}
                          </span>
                          <ul className="mt-3 space-y-2">
                            {service.deliverables[lang].map((item) => (
                              <li
                                key={item}
                                className="flex items-start gap-2.5 text-sm text-[#F4F0E8]/90"
                              >
                                <Check
                                  className="mt-0.5 h-4 w-4 shrink-0 text-[#F5E900]"
                                  aria-hidden="true"
                                />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="flex items-end lg:col-span-3 lg:justify-end">
                          <PosterButton
                            href={buildWhatsAppUrl(service.whatsappPrompt[lang], lang)}
                            target="_blank"
                            rel="noopener noreferrer"
                            variant="yellow"
                            className="w-full lg:w-auto"
                          >
                            <span>{t.services.consultCta}</span>
                            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                          </PosterButton>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
