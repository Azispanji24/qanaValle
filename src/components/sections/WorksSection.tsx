import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { PROJECTS_DATA } from '@/data/projects';
import { useLanguage } from '@/i18n/context';
import type { ProjectCategoryKey, ProjectItem } from '@/types';
import { cn } from '@/utils/cn';
import { MaskReveal } from '@/components/ui/MaskReveal';
import {
  KineticHeadline,
  RevealBlock,
} from '@/components/ui/MotionPrimitives';
import { POSTER_EASE } from '@/utils/motion';
import { ProjectModal } from './ProjectModal';

const RECLINING_CHARACTER_SRC = `${import.meta.env.BASE_URL}assets/posters/works-reclining-character.webp`;

export function WorksSection() {
  const { lang, t } = useLanguage();
  const prefersReducedMotion = useReducedMotion();
  const [selectedCategory, setSelectedCategory] =
    useState<ProjectCategoryKey>('all');
  const [hoveredId, setHoveredId] = useState<string | null>(PROJECTS_DATA[0].id);
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const allFilters: { key: ProjectCategoryKey; label: string }[] = [
    { key: 'all', label: t.works.filterAll },
    { key: 'interactive', label: t.works.filterInteractive },
    { key: 'business', label: t.works.filterBusiness },
    { key: 'landing', label: t.works.filterLanding },
    { key: 'portfolio', label: t.works.filterPortfolio },
  ];
  const filters = allFilters.filter(
    (f) => f.key === 'all' || PROJECTS_DATA.some((p) => p.categoryKey === f.key)
  );

  const visibleProjects =
    selectedCategory === 'all'
      ? PROJECTS_DATA
      : PROJECTS_DATA.filter((p) => p.categoryKey === selectedCategory);

  const leadProject = visibleProjects[0];
  const secondaryPair = visibleProjects.slice(1, 3);
  const indexProjects =
    selectedCategory === 'all' ? visibleProjects : visibleProjects;

  const hoveredProject =
    indexProjects.find((p) => p.id === hoveredId) ?? indexProjects[0];

  return (
    <section
      id="works"
      className="relative border-b-2 border-[#111111] bg-[#F4F0E8] py-20 text-[#111111] sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Editorial Header */}
        <div className="flex flex-col justify-between gap-6 border-b-2 border-[#111111] pb-10 lg:flex-row lg:items-end">
          <div className="text-center sm:text-left">
            <div className="font-mono text-xs font-bold tracking-[0.2em] text-[#9E1022] uppercase">
              {t.works.folio} — {t.works.label}
            </div>
            {/* Reclining character resting right on top of KARYA PILIHAN. */}
            <div className="relative mx-auto mt-4 -mb-1 inline-block sm:mx-0 sm:-mb-1.5 lg:-mb-2">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-4 bottom-0 h-2.5 rounded-full bg-[#111111]/35 blur-[3px]"
              />
              <img
                src={RECLINING_CHARACTER_SRC}
                alt="Reclining character resting above Karya Pilihan heading"
                width={725}
                height={178}
                className="relative z-10 h-auto w-[270px] object-contain drop-shadow-[0_4px_8px_rgba(17,17,17,0.3)] sm:w-[310px] lg:w-[380px]"
              />
            </div>
            <h2 className="relative z-0 font-poster text-[3.5rem] leading-[0.88] tracking-[-0.02em] text-[#111111] uppercase sm:text-7xl lg:text-8xl">
              <KineticHeadline text={t.works.title} />
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm font-medium leading-relaxed text-[#111111]/75 sm:mx-0 sm:text-base">
              {t.works.subtitle}
            </p>
          </div>

          {/* Filter Strip with sliding layoutId pill */}
          <div
            role="tablist"
            aria-label={t.works.label}
            className="flex flex-wrap justify-center gap-2 sm:justify-start"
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
                    'relative cursor-pointer border-2 border-[#111111] px-3.5 py-2 font-mono text-[11px] font-bold tracking-[0.14em] uppercase transition-colors',
                    active
                      ? 'text-[#F5E900]'
                      : 'bg-[#F4F0E8] text-[#111111] hover:bg-[#9E1022] hover:text-[#F4F0E8]'
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="worksFilterActiveBg"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 bg-[#111111]"
                    />
                  )}
                  <span className="relative z-10">{f.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* FEATURED FULL-WIDTH POSTER SPREAD (Lead Project) */}
        {leadProject && (
          <RevealBlock>
            <article className="mt-12 grid items-center gap-8 border-2 border-[#111111] bg-[#111111] p-5 text-[#F4F0E8] shadow-[8px_8px_0_#9E1022] transition-shadow duration-300 hover:shadow-[11px_11px_0_#9E1022] sm:p-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <MaskReveal>
                  <button
                    type="button"
                    data-cursor="OPEN"
                    onClick={() => setActiveProject(leadProject)}
                    aria-label={`${t.works.viewProject}: ${leadProject.title}`}
                    className="group relative block w-full cursor-pointer overflow-hidden border-2 border-[#F4F0E8]/20 bg-[#05070B]"
                  >
                    <img
                      src={leadProject.screenshot}
                      alt={leadProject.screenshotAlt[lang]}
                      width={1440}
                      height={900}
                      className="aspect-[16/10] w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.035]"
                    />
                    <span className="absolute left-3 top-3 bg-[#F5E900] px-2.5 py-1 font-mono text-[10px] font-bold tracking-wider text-[#111111] uppercase">
                      {t.works.featuredTag}
                    </span>
                  </button>
                </MaskReveal>
              </div>

              <div className="flex flex-col justify-between lg:col-span-5">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] font-bold tracking-[0.16em] uppercase">
                    <span className="text-[#F5E900]">
                      {leadProject.categoryLabel[lang]}
                    </span>
                    <span className="border border-[#F4F0E8]/30 px-2 py-0.5 text-[#F4F0E8]">
                      {leadProject.status === 'live'
                        ? t.works.liveAvailable
                        : t.works.localVerified}
                    </span>
                  </div>

                  <h3 className="mt-4 font-poster text-4xl leading-[0.95] text-[#F4F0E8] uppercase sm:text-5xl lg:text-6xl">
                    {leadProject.title}
                  </h3>

                  <p className="mt-4 text-sm leading-relaxed text-[#F4F0E8]/80 sm:text-base">
                    {leadProject.description[lang]}
                  </p>

                  <ul className="mt-5 flex flex-wrap gap-1.5">
                    {leadProject.technologies.map((tech) => (
                      <li
                        key={tech}
                        className="border border-[#F4F0E8]/25 px-2.5 py-1 font-mono text-[11px] text-[#F4F0E8]/90 transition-colors hover:border-[#F5E900]/60"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-4 border-t border-[#F4F0E8]/15 pt-5">
                  <button
                    type="button"
                    data-cursor="OPEN"
                    onClick={() => setActiveProject(leadProject)}
                    className="group inline-flex cursor-pointer items-center gap-2 bg-[#D71935] px-5 py-3 font-mono text-xs font-bold tracking-[0.14em] text-[#F4F0E8] uppercase transition-colors hover:bg-[#F5E900] hover:text-[#111111]"
                  >
                    <span>{t.works.viewProject}</span>
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </button>

                  {leadProject.liveUrl && (
                    <a
                      href={leadProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-cursor="LIVE"
                      className="font-mono text-xs font-bold tracking-wider text-[#F5E900] underline underline-offset-4 transition-opacity hover:opacity-80"
                    >
                      LIVE URL ↗
                    </a>
                  )}
                </div>
              </div>
            </article>
          </RevealBlock>
        )}

        {/* ASYMMETRIC OFFSET POSTER PAIR (Projects #2 & #3) */}
        {secondaryPair.length > 0 && (
          <div className="mt-10 grid gap-8 lg:grid-cols-12">
            {secondaryPair.map((project, idx) => (
              <RevealBlock
                key={project.id}
                delay={idx * 0.08}
                className={cn(
                  idx === 0 ? 'lg:col-span-7' : 'lg:col-span-5 lg:mt-10'
                )}
              >
                <article
                  className={cn(
                    'h-full border-2 border-[#111111] p-5 transition-all duration-300 hover:-translate-y-1.5 sm:p-6',
                    idx === 0
                      ? 'bg-[#9E1022] text-[#F4F0E8] shadow-[6px_6px_0_#111111] hover:shadow-[10px_10px_0_#111111]'
                      : 'bg-[#F4F0E8] text-[#111111] shadow-[6px_6px_0_#111111] hover:shadow-[10px_10px_0_#111111]'
                  )}
                >
                  <div className="flex items-center justify-between gap-2 font-mono text-[11px] font-bold tracking-[0.15em] uppercase">
                    <span className={idx === 0 ? 'text-[#F5E900]' : 'text-[#9E1022]'}>
                      {project.yearNote} — {project.categoryLabel[lang]}
                    </span>
                    <span
                      className={cn(
                        'whitespace-nowrap border px-2 py-0.5 text-[10px]',
                        idx === 0
                          ? 'border-[#F4F0E8]/40 text-[#F4F0E8]'
                          : 'border-[#111111] text-[#111111]'
                      )}
                    >
                      {project.status === 'live'
                        ? t.works.liveAvailable
                        : t.works.localVerified}
                    </span>
                  </div>

                  <h3 className="mt-3 font-poster text-4xl leading-[0.95] uppercase sm:text-5xl">
                    {project.title}
                  </h3>

                  <MaskReveal delay={idx * 0.08} className="mt-5">
                    <button
                      type="button"
                      data-cursor="OPEN"
                      onClick={() => setActiveProject(project)}
                      aria-label={`${t.works.viewProject}: ${project.title}`}
                      className="group block w-full cursor-pointer overflow-hidden border-2 border-[#111111] bg-[#111111]"
                    >
                      <img
                        src={project.screenshot}
                        alt={project.screenshotAlt[lang]}
                        width={1440}
                        height={900}
                        className="aspect-[16/10] w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.045]"
                      />
                    </button>
                  </MaskReveal>

                  <p
                    className={cn(
                      'mt-4 text-sm leading-relaxed',
                      idx === 0 ? 'text-[#F4F0E8]/90' : 'text-[#111111]/80'
                    )}
                  >
                    {project.summary[lang]}
                  </p>

                  <div className="mt-5 flex items-center justify-between border-t border-current/20 pt-4">
                    <button
                      type="button"
                      data-cursor="OPEN"
                      onClick={() => setActiveProject(project)}
                      className="group inline-flex cursor-pointer items-center gap-2 font-mono text-xs font-bold tracking-[0.14em] uppercase hover:underline"
                    >
                      <span>{t.works.viewProject}</span>
                      <ArrowUpRight
                        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </button>

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-cursor="LIVE"
                        className="font-mono text-xs font-bold underline underline-offset-4"
                      >
                        LIVE URL ↗
                      </a>
                    )}
                  </div>
                </article>
              </RevealBlock>
            ))}
          </div>
        )}

        {/* INTERACTIVE HOVER EXHIBITION INDEX (All Verified Projects) */}
        <div className="mt-16 border-t-2 border-[#111111] pt-10">
          <div className="mb-6 flex items-center justify-between font-mono text-xs font-bold tracking-[0.18em] text-[#9E1022] uppercase">
            <span>{t.works.archiveTitle}</span>
            <span>{indexProjects.length} VERIFIED ITEMS</span>
          </div>

          <div className="grid gap-8 lg:grid-cols-12">
            {/* Typographic Row List */}
            <div className="divide-y-2 divide-[#111111] border-y-2 border-[#111111] lg:col-span-7">
              {indexProjects.map((project, idx) => {
                const isHighlighted = hoveredProject?.id === project.id;
                return (
                  <article
                    key={project.id}
                    onMouseEnter={() => setHoveredId(project.id)}
                    className="group"
                  >
                    <button
                      type="button"
                      onClick={() => setActiveProject(project)}
                      onFocus={() => setHoveredId(project.id)}
                      className={cn(
                        'flex w-full items-center justify-between gap-4 px-3 py-5 text-left transition-all duration-200 sm:px-5',
                        isHighlighted
                          ? 'bg-[#111111] text-[#F5E900]'
                          : 'bg-transparent text-[#111111] hover:bg-[#111111] hover:text-[#F5E900]'
                      )}
                    >
                      <div className="flex items-baseline gap-4">
                        <span className="font-mono text-xs font-bold opacity-70">
                          0{idx + 1}
                        </span>
                        <span className="font-poster text-2xl tracking-tight uppercase sm:text-4xl">
                          {project.title}
                        </span>
                      </div>

                      <div className="flex items-center gap-3">
                        <span className="hidden font-mono text-[11px] font-bold tracking-wider uppercase sm:inline">
                          {project.categoryLabel[lang]}
                        </span>
                        <ArrowUpRight className="h-5 w-5 shrink-0" aria-hidden="true" />
                      </div>
                    </button>
                  </article>
                );
              })}
            </div>

            {/* Sticky Interactive Preview Window on Desktop with smooth crossfade */}
            {hoveredProject && (
              <div className="hidden lg:col-span-5 lg:block">
                <div className="sticky top-24 border-2 border-[#111111] bg-[#111111] p-4 text-[#F4F0E8] shadow-[6px_6px_0_#D71935]">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={hoveredProject.id}
                      initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
                      transition={{ duration: 0.22, ease: POSTER_EASE }}
                    >
                      <div className="mb-3 flex items-center justify-between font-mono text-[11px] font-bold uppercase">
                        <span className="text-[#F5E900]">{hoveredProject.title}</span>
                        <span>{hoveredProject.categoryLabel[lang]}</span>
                      </div>
                      <button
                        type="button"
                        data-cursor="OPEN"
                        onClick={() => setActiveProject(hoveredProject)}
                        aria-label={`${t.works.viewProject}: ${hoveredProject.title}`}
                        className="group block w-full cursor-pointer overflow-hidden border border-[#F4F0E8]/20"
                      >
                        <img
                          src={hoveredProject.screenshot}
                          alt={hoveredProject.screenshotAlt[lang]}
                          width={1440}
                          height={900}
                          className="aspect-[16/10] w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                        />
                      </button>
                      <p className="mt-3 text-xs leading-relaxed text-[#F4F0E8]/80">
                        {hoveredProject.summary[lang]}
                      </p>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <ProjectModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
    </section>
  );
}
