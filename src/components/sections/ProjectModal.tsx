import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, ExternalLink, Info, MessageCircle, X } from 'lucide-react';
import { useLanguage } from '@/i18n/context';
import type { ProjectItem } from '@/types';
import { buildWhatsAppUrl } from '@/utils/whatsapp';
import { MagneticButton } from '@/components/ui/MagneticButton';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const { lang, t } = useLanguage();

  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#05070B]/85 p-4 backdrop-blur-md sm:p-6"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-[rgba(148,163,184,0.22)] bg-[#090E17] p-6 shadow-2xl sm:p-8"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="font-mono text-xs tracking-[0.16em] text-[#67E8F9] uppercase">
                    {project.categoryLabel[lang]}
                  </span>
                  <span className="text-[#94A3B8]/40">·</span>
                  <span className="font-mono text-xs text-[#94A3B8]">
                    {project.yearNote}
                  </span>
                </div>
                <h3
                  id="project-modal-title"
                  className="mt-2 font-display text-2xl font-bold text-[#F8FAFC] sm:text-3xl"
                >
                  {project.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label={t.a11y.closeModal}
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[rgba(148,163,184,0.2)] bg-[#101827] text-[#94A3B8] transition-colors hover:text-[#F8FAFC]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {/* Genuine Screenshot */}
            <div className="mt-6 overflow-hidden rounded-xl border border-[rgba(148,163,184,0.18)] bg-[#05070B]">
              <img
                src={project.screenshot}
                alt={project.screenshotAlt[lang]}
                className="aspect-[16/10] w-full object-cover object-top"
              />
            </div>

            {/* Description */}
            <p className="mt-6 text-base leading-relaxed text-[#94A3B8]">
              {project.description[lang]}
            </p>

            {/* Details Grid */}
            <div className="mt-7 grid gap-6 sm:grid-cols-2">
              <div className="rounded-xl border border-[rgba(148,163,184,0.16)] bg-[#101827]/70 p-5">
                <h4 className="font-mono text-xs font-medium tracking-[0.16em] text-[#67E8F9] uppercase">
                  {t.works.modalFeaturesLabel}
                </h4>
                <ul className="mt-3.5 space-y-2.5">
                  {project.features[lang].map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2.5 text-sm text-[#F8FAFC]/90"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#3B82F6]"
                        aria-hidden="true"
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col justify-between gap-5 rounded-xl border border-[rgba(148,163,184,0.16)] bg-[#101827]/70 p-5">
                <div>
                  <h4 className="font-mono text-xs font-medium tracking-[0.16em] text-[#67E8F9] uppercase">
                    {t.works.modalTechLabel}
                  </h4>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-[rgba(148,163,184,0.18)] bg-[#05070B] px-2.5 py-1 font-mono text-xs text-[#F8FAFC]/90"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="border-t border-[rgba(148,163,184,0.14)] pt-4">
                  <p className="font-mono text-[11px] text-[#94A3B8] uppercase">
                    {t.works.modalStatusLabel}
                  </p>
                  <p className="mt-1 text-sm font-medium text-[#F8FAFC]">
                    {project.statusLabel[lang]}
                  </p>
                  {!project.liveUrl && (
                    <p className="mt-1.5 flex items-start gap-2 text-xs text-[#94A3B8]">
                      <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#67E8F9]" aria-hidden="true" />
                      <span>{t.works.modalNoLiveNote}</span>
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Footer Actions */}
            <div className="mt-8 flex flex-col gap-3 border-t border-[rgba(148,163,184,0.16)] pt-6 sm:flex-row sm:justify-end">
              {project.liveUrl && (
                <MagneticButton
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="secondary"
                >
                  <span>{t.works.modalVisitLive}</span>
                  <ExternalLink className="h-4 w-4 text-[#67E8F9]" aria-hidden="true" />
                </MagneticButton>
              )}

              <MagneticButton
                href={buildWhatsAppUrl(
                  lang === 'id'
                    ? `Halo Qanavalle! Saya melihat proyek ${project.title} di portofolio dan ingin berdiskusi untuk membuat website serupa.`
                    : `Halo Qanavalle! Saya melihat proyek ${project.title} di portofolio dan ingin berdiskusi untuk membuat website serupa.`,
                  lang
                )}
                target="_blank"
                rel="noopener noreferrer"
                variant="primary"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>{t.works.modalConsultSimilar}</span>
              </MagneticButton>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
