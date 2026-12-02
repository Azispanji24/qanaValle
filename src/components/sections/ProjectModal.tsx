import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, ExternalLink, Info, MessageCircle, X } from 'lucide-react';
import { useLanguage } from '@/i18n/context';
import type { ProjectItem } from '@/types';
import { buildWhatsAppUrl } from '@/utils/whatsapp';
import { PosterButton } from '@/components/ui/PosterButton';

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
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#111111]/88 p-4 backdrop-blur-sm sm:p-6"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto border-2 border-[#111111] bg-[#F4F0E8] p-6 text-[#111111] shadow-[10px_10px_0_#D71935] sm:p-8"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b-2 border-[#111111] pb-4">
              <div>
                <div className="flex flex-wrap items-center gap-2 font-mono text-xs font-bold tracking-[0.14em] text-[#9E1022] uppercase">
                  <span>{project.yearNote}</span>
                  <span>·</span>
                  <span>{project.categoryLabel[lang]}</span>
                </div>
                <h3
                  id="project-modal-title"
                  className="mt-2 font-poster text-4xl leading-none uppercase sm:text-5xl"
                >
                  {project.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label={t.a11y.closeModal}
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center border-2 border-[#111111] bg-[#111111] text-[#F5E900] transition-colors hover:bg-[#D71935] hover:text-[#F4F0E8]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {/* Verified Screenshot */}
            <div className="mt-6 border-2 border-[#111111] bg-[#111111]">
              <img
                src={project.screenshot}
                alt={project.screenshotAlt[lang]}
                className="aspect-[16/10] w-full object-cover object-top"
              />
            </div>

            {/* Description */}
            <p className="mt-6 text-base font-medium leading-relaxed text-[#111111]/85">
              {project.description[lang]}
            </p>

            {/* Details Split */}
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <div className="border-2 border-[#111111] bg-white/60 p-4">
                <h4 className="font-mono text-xs font-bold tracking-[0.16em] text-[#9E1022] uppercase">
                  {t.works.modalFeaturesLabel}
                </h4>
                <ul className="mt-3 space-y-2">
                  {project.features[lang].map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2 text-sm font-medium text-[#111111]"
                    >
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#D71935]"
                        aria-hidden="true"
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col justify-between gap-4 border-2 border-[#111111] bg-[#111111] p-4 text-[#F4F0E8]">
                <div>
                  <h4 className="font-mono text-xs font-bold tracking-[0.16em] text-[#F5E900] uppercase">
                    {t.works.modalTechLabel}
                  </h4>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="border border-[#F4F0E8]/30 px-2.5 py-1 font-mono text-xs"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="border-t border-[#F4F0E8]/20 pt-3">
                  <p className="font-mono text-[10px] tracking-wider text-[#F4F0E8]/70 uppercase">
                    {t.works.modalStatusLabel}
                  </p>
                  <p className="mt-1 font-mono text-xs font-bold text-[#F5E900]">
                    {project.statusLabel[lang]}
                  </p>
                  {!project.liveUrl && (
                    <p className="mt-1.5 flex items-start gap-1.5 text-xs text-[#F4F0E8]/75">
                      <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{t.works.modalNoLiveNote}</span>
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Modal Actions */}
            <div className="mt-7 flex flex-col gap-3 border-t-2 border-[#111111] pt-5 sm:flex-row sm:justify-end">
              {project.liveUrl && (
                <PosterButton
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="outline-dark"
                >
                  <span>{t.works.modalVisitLive}</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </PosterButton>
              )}

              <PosterButton
                href={buildWhatsAppUrl(
                  `Halo Qanavalle! Saya melihat proyek ${project.title} dan tertarik membuat website serupa.`,
                  lang
                )}
                target="_blank"
                rel="noopener noreferrer"
                variant="red"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>{t.works.modalConsultSimilar}</span>
              </PosterButton>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
