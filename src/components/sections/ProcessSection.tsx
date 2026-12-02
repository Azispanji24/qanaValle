import { motion } from 'framer-motion';
import { PROCESS_STEPS } from '@/data/process';
import { useLanguage } from '@/i18n/context';
import { SectionHeading } from '@/components/ui/SectionHeading';

export function ProcessSection() {
  const { lang, t } = useLanguage();

  return (
    <section
      id="process"
      className="relative border-t border-[rgba(148,163,184,0.14)] bg-[#090E17] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index={t.process.index}
          label={t.process.label}
          title={t.process.title}
          subtitle={t.process.subtitle}
        />

        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {PROCESS_STEPS.map((step, idx) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.05 }}
              className="group relative flex flex-col justify-between rounded-2xl border border-[rgba(148,163,184,0.16)] bg-[#05070B]/80 p-6 transition-colors duration-300 hover:border-[#3B82F6]/45"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-2xl font-semibold text-[#3B82F6]">
                    {step.number}
                  </span>
                  <span
                    aria-hidden="true"
                    className="h-px w-12 bg-gradient-to-r from-[#2563FF]/60 to-transparent transition-all duration-300 group-hover:w-20"
                  />
                </div>

                <h3 className="mt-5 font-display text-2xl font-semibold text-[#F8FAFC]">
                  {step.title[lang]}
                </h3>
                <p className="mt-1 text-xs font-medium tracking-wide text-[#67E8F9]/90">
                  {step.subtitle[lang]}
                </p>

                <p className="mt-4 text-sm leading-relaxed text-[#94A3B8]">
                  {step.description[lang]}
                </p>
              </div>

              <div className="mt-6 border-t border-[rgba(148,163,184,0.12)] pt-4">
                <span className="font-mono text-[10px] tracking-[0.16em] text-[#94A3B8] uppercase">
                  {t.process.deliverablePrefix}
                </span>
                <p className="mt-1 text-xs font-semibold text-[#F8FAFC]/90">
                  {step.output[lang]}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
