import { motion } from 'framer-motion';
import { useLanguage } from '@/i18n/context';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ScrollRevealText } from '@/components/ui/ScrollRevealText';

export function AboutSection() {
  const { t } = useLanguage();

  return (
    <section id="about" className="relative bg-[#05070B] py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-12">
          {/* Left Sticky Header Column */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <SectionHeading
                index={t.about.index}
                label={t.about.label}
                title={t.about.title}
              />
              <p className="mt-6 text-base leading-relaxed text-[#94A3B8]">
                {t.about.secondaryNarrative}
              </p>
            </div>
          </div>

          {/* Right Scroll Storytelling + Audience Segments */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-[rgba(148,163,184,0.16)] bg-[#090E17]/70 p-6 sm:p-10">
              <ScrollRevealText
                text={t.about.narrative}
                className="font-display text-2xl leading-[1.35] font-medium text-[#F8FAFC] sm:text-3xl"
              />
            </div>

            <div className="mt-10">
              <p className="mb-5 font-mono text-xs font-medium tracking-[0.2em] text-[#67E8F9] uppercase">
                {t.about.audienceHeading}
              </p>
              <div className="grid gap-4 sm:grid-cols-2">
                {t.about.audiences.map((aud, idx) => (
                  <motion.div
                    key={aud.title}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.45, delay: idx * 0.06 }}
                    className="rounded-xl border border-[rgba(148,163,184,0.16)] bg-[#090E17]/60 p-5 transition-colors hover:border-[#3B82F6]/40"
                  >
                    <div className="mb-2 flex items-center justify-between">
                      <span className="font-mono text-xs text-[#3B82F6]">
                        0{idx + 1}
                      </span>
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 rounded-full bg-[#67E8F9]/60"
                      />
                    </div>
                    <h3 className="font-display text-lg font-semibold text-[#F8FAFC]">
                      {aud.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#94A3B8]">
                      {aud.detail}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
