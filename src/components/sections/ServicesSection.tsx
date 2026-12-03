import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Check } from 'lucide-react';
import { SERVICES_DATA } from '@/data/services';
import { useLanguage } from '@/i18n/context';
import { buildWhatsAppUrl } from '@/utils/whatsapp';
import { cn } from '@/utils/cn';
import {
  KineticHeadline,
  RevealBlock,
} from '@/components/ui/MotionPrimitives';
import { POSTER_EASE } from '@/utils/motion';
import { PosterButton } from '@/components/ui/PosterButton';

const PEEKING_CHARACTER_SRC = `${import.meta.env.BASE_URL}assets/posters/services-peeking-character.webp`;

export function ServicesSection() {
  const { lang, t } = useLanguage();
  const prefersReducedMotion = useReducedMotion();
  const [activeId, setActiveId] = useState<string>(SERVICES_DATA[0].id);

  return (
    <section
      id="services"
      className="relative bg-[#111111] py-20 text-[#F4F0E8] sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header with Deadpool resting flush on top of thickened white divider line */}
        <div className="flex flex-col justify-between gap-4 border-b-4 border-[#F4F0E8] lg:flex-row lg:items-end lg:gap-8">
          <div className="pb-4 lg:pb-8">
            <div className="font-mono text-xs font-bold tracking-[0.2em] text-[#F5E900] uppercase">
              {t.services.folio} — {t.services.label}
            </div>
            <h2 className="mt-3 font-poster text-5xl leading-[0.9] tracking-[-0.02em] text-[#F4F0E8] uppercase sm:text-7xl lg:text-8xl">
              <KineticHeadline text={t.services.title} />
            </h2>
          </div>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: POSTER_EASE }}
            className="flex shrink-0 justify-end self-end"
          >
            <img
              src={PEEKING_CHARACTER_SRC}
              alt="Deadpool resting arms directly above Services section white line"
              width={612}
              height={249}
              loading="lazy"
              className="block h-auto w-[270px] object-contain object-bottom drop-shadow-[0_-4px_14px_rgba(0,0,0,0.5)] select-none sm:w-[340px] lg:w-[410px] xl:w-[450px]"
            />
          </motion.div>
        </div>

        {/* Experimental Typographic Service Bands */}
        <div className="mt-8 divide-y divide-[#F4F0E8]/15 border-b border-[#F4F0E8]/15">
          {SERVICES_DATA.map((service, idx) => {
            const isOpen = activeId === service.id;
            return (
              <RevealBlock key={service.id} delay={idx * 0.04} y={14}>
                <div className="group">
                  <button
                    type="button"
                    onClick={() => setActiveId(service.id)}
                    onMouseEnter={() => setActiveId(service.id)}
                    aria-expanded={isOpen}
                    className={cn(
                      'flex w-full cursor-pointer flex-col gap-3 py-6 text-left transition-colors duration-200 md:flex-row md:items-center md:justify-between md:py-7',
                      isOpen ? 'text-[#F5E900]' : 'text-[#F4F0E8] hover:text-[#F5E900]'
                    )}
                  >
                    <div className="flex items-baseline gap-4 sm:gap-7">
                      <span className="font-mono text-xs font-bold tracking-widest text-[#D71935]">
                        {service.code}
                      </span>
                      <span
                        className={cn(
                          'font-poster text-3xl leading-none tracking-tight uppercase transition-transform duration-300 sm:text-5xl lg:text-6xl',
                          isOpen ? 'translate-x-1.5' : 'group-hover:translate-x-1.5'
                        )}
                      >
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
                        transition={{ duration: 0.28, ease: POSTER_EASE }}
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
                              {service.deliverables[lang].map((item, dIdx) => (
                                <motion.li
                                  key={item}
                                  initial={prefersReducedMotion ? false : { opacity: 0, x: -8 }}
                                  animate={{ opacity: 1, x: 0 }}
                                  transition={{ duration: 0.22, delay: dIdx * 0.04 }}
                                  className="flex items-start gap-2.5 text-sm text-[#F4F0E8]/90"
                                >
                                  <Check
                                    className="mt-0.5 h-4 w-4 shrink-0 text-[#F5E900]"
                                    aria-hidden="true"
                                  />
                                  <span>{item}</span>
                                </motion.li>
                              ))}
                            </ul>
                          </div>

                          <div className="flex items-end lg:col-span-3 lg:justify-end">
                            <PosterButton
                              href={buildWhatsAppUrl(service.whatsappPrompt[lang], lang)}
                              target="_blank"
                              rel="noopener noreferrer"
                              variant="yellow"
                              data-cursor="CHAT"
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
              </RevealBlock>
            );
          })}
        </div>
      </div>
    </section>
  );
}
