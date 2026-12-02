import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Eye } from 'lucide-react';
import { PROJECTS_DATA } from '@/data/projects';
import { useLanguage } from '@/i18n/context';
import type { ProjectCategoryKey, ProjectItem } from '@/types';
import { cn } from '@/utils/cn';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { SpotlightCard } from '@/components/ui/SpotlightCard';
import { ProjectModal } from './ProjectModal';

export function WorksSection() {
  const { lang, t } = useLanguage();
  const [selectedCategory, setSelectedCategory] =
    useState<ProjectCategoryKey>('all');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const filters: { key: ProjectCategoryKey; label: string }[] = [
    { key: 'all', label: t.works.filterAll },
    { key: 'interactive', label: t.works.filterInteractive },
    { key: 'business', label: t.works.filterBusiness },
    { key: 'landing', label: t.works.filterLanding },
    { key: 'portfolio', label: t.works.filterPortfolio },
  ];

  const visibleProjects =
    selectedCategory === 'all'
      ? PROJECTS_DATA
      : PROJECTS_DATA.filter((p) => p.categoryKey === selectedCategory);

  return (
    <section
      id="works"
      className="relative border-t border-[rgba(148,163,184,0.14)] bg-[#05070B] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            index={t.works.index}
            label={t.works.label}
            title={t.works.title}
            subtitle={t.works.subtitle}
          />

          {/* Category Filter Pills */}
          <div
            role="tablist"
            aria-label={t.works.label}
            className="flex flex-wrap gap-2"
          >
            {filters.map((f) => {
              const active = selectedCategory === f.key;
              return (
                <button
                  key={f.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(f.key)}
                  className={cn(
                    'rounded-full border px-4 py-2 text-xs font-medium tracking-wide transition-all duration-200',
                    active
                      ? 'border-[#3B82F6] bg-[#2563FF]/15 text-[#F8FAFC]'
                      : 'border-[rgba(148,163,184,0.18)] bg-[#090E17] text-[#94A3B8] hover:border-[rgba(148,163,184,0.35)] hover:text-[#F8FAFC]'
                  )}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Project Cards Grid */}
        <div className="mt-14 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {visibleProjects.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.05 }}
              className="flex"
            >
              <SpotlightCard
                className="flex w-full flex-col bg-[#090E17]"
                innerClassName="flex flex-col justify-between p-5"
              >
                <div>
                  {/* Verified Screenshot Frame */}
                  <button
                    type="button"
                    onClick={() => setActiveProject(project)}
                    aria-label={`${t.works.viewProject}: ${project.title}`}
                    className="group/img relative block w-full overflow-hidden rounded-xl border border-[rgba(148,163,184,0.16)] bg-[#05070B] focus-visible:outline-2 focus-visible:outline-[#67E8F9]"
                  >
                    <div className="aspect-[16/10] w-full overflow-hidden">
                      <img
                        src={project.screenshot}
                        alt={project.screenshotAlt[lang]}
                        loading="lazy"
                        width={1440}
                        height={900}
                        className="h-full w-full object-cover object-top transition-transform duration-500 group-hover/img:scale-[1.04]"
                      />
                    </div>
                    <div className="pointer-events-none absolute inset-0 flex items-end justify-between bg-gradient-to-t from-[#05070B]/85 via-transparent to-transparent p-3.5 opacity-0 transition-opacity duration-300 group-hover/img:opacity-100">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#090E17]/90 px-3 py-1 font-mono text-[11px] text-[#F8FAFC]">
                        <Eye className="h-3.5 w-3.5 text-[#67E8F9]" aria-hidden="true" />
                        {t.works.viewProject}
                      </span>
                    </div>
                  </button>

                  {/* Metadata */}
                  <div className="mt-5 flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] tracking-[0.14em] text-[#67E8F9] uppercase">
                      {project.categoryLabel[lang]}
                    </span>
                    <span
                      className={cn(
                        'shrink-0 whitespace-nowrap rounded-full border px-2.5 py-0.5 font-mono text-[10px]',
                        project.status === 'live'
                          ? 'border-[#3B82F6]/40 bg-[#2563FF]/10 text-[#67E8F9]'
                          : 'border-[rgba(148,163,184,0.2)] bg-[#101827] text-[#94A3B8]'
                      )}
                    >
                      {project.statusLabel[lang]}
                    </span>
                  </div>

                  <h3 className="mt-2.5 font-display text-xl font-semibold text-[#F8FAFC]">
                    {project.title}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-[#94A3B8]">
                    {project.summary[lang]}
                  </p>

                  {/* Tech Badges */}
                  <ul className="mt-4 flex flex-wrap gap-1.5" aria-label={t.works.modalTechLabel}>
                    {project.technologies.slice(0, 4).map((tech) => (
                      <li
                        key={tech}
                        className="rounded-md border border-[rgba(148,163,184,0.16)] bg-[#101827]/80 px-2.5 py-1 font-mono text-[11px] text-[#94A3B8]"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-[rgba(148,163,184,0.14)] pt-4">
                  <button
                    type="button"
                    onClick={() => setActiveProject(project)}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#F8FAFC] transition-colors hover:text-[#67E8F9]"
                  >
                    <span>{t.works.viewProject}</span>
                    <ArrowUpRight className="h-4 w-4 text-[#3B82F6]" aria-hidden="true" />
                  </button>

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-xs text-[#94A3B8] underline decoration-[rgba(148,163,184,0.35)] underline-offset-4 transition-colors hover:text-[#67E8F9]"
                    >
                      Live URL
                    </a>
                  )}
                </div>
              </SpotlightCard>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Project Detail Modal */}
      <ProjectModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
    </section>
  );
}
