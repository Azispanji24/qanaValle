import { motion, useReducedMotion } from 'framer-motion';
import { PROCESS_STEPS } from '@/data/process';
import { useLanguage } from '@/i18n/context';

export function ProcessSection() {
  const { lang, t } = useLanguage();
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="process"
      className="relative border-y-2 border-[#111111] bg-[#F5E900] py-20 text-[#111111] sm:py-28"
    >
      <div
        aria-hidden="true"
        className="poster-halftone pointer-events-none absolute inset-0 opacity-45"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col justify-between gap-4 border-b-2 border-[#111111] pb-8 lg:flex-row lg:items-end">
          <div>
            <div className="font-mono text-xs font-bold tracking-[0.2em] text-[#9E1022] uppercase">
              {t.process.folio} — {t.process.label}
            </div>
            <h2 className="mt-2 font-poster text-5xl leading-[0.9] tracking-[-0.02em] text-[#111111] uppercase sm:text-7xl lg:text-8xl">
              {t.process.title}
            </h2>
          </div>
          <span className="font-mono text-xs font-bold tracking-[0.2em] uppercase">
            01 → 05 // SEQUENCE
          </span>
        </div>

        {/* 5-Stage Editorial Sequence */}
        <div className="mt-12 grid gap-4 md:grid-cols-5">
          {PROCESS_STEPS.map((step, idx) => (
            <motion.div
              key={step.number}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className="flex flex-col justify-between border-2 border-[#111111] bg-[#F4F0E8] p-5 shadow-[4px_4px_0_#111111] transition-transform duration-200 hover:-translate-y-1"
            >
              <div>
                <div className="flex items-center justify-between border-b-2 border-[#111111] pb-3">
                  <span className="font-poster text-4xl leading-none text-[#9E1022]">
                    {step.number}
                  </span>
                  <span className="h-2.5 w-2.5 bg-[#111111]" aria-hidden="true" />
                </div>

                <h3 className="mt-5 font-poster text-3xl leading-none text-[#111111] uppercase">
                  {step.title[lang]}
                </h3>
                <p className="mt-2 font-mono text-[11px] font-bold tracking-wide text-[#9E1022] uppercase">
                  {step.subtitle[lang]}
                </p>
                <p className="mt-3 text-xs font-medium leading-relaxed text-[#111111]/80">
                  {step.description[lang]}
                </p>
              </div>

              <div className="mt-6 border-t border-[#111111]/20 pt-3 font-mono text-[10px] font-bold tracking-[0.14em] text-[#111111] uppercase">
                <span className="text-[#858585]">{t.process.deliverablePrefix}: </span>
                <span>{step.output[lang]}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
