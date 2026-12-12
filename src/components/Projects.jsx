import React, { useState, useEffect, useMemo } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowUpRight,
  ExternalLink,
  X,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Layers,
} from 'lucide-react';
import { GithubIcon } from './Icons';
import { projectsData } from '../data/portfolioData';
import AnimatedSection from './AnimatedSection';
import ProjectsEnvironment from './environments/ProjectsEnvironment';

function getArchitectureStages(project) {
  const stack = project.technologies || [];
  if (project.category === 'Discord Bots & Automation') {
    return [
      { stage: '01 / Ingress', label: 'Discord Gateway & Commands', detail: stack.slice(0, 2).join(' · ') },
      { stage: '02 / Core', label: 'Modular Cog & Permission Engine', detail: 'Async Event Loop' },
      { stage: '03 / Storage', label: 'Persistent State & Protocols', detail: stack.slice(2, 4).join(' · ') || 'aiosqlite' },
      { stage: '04 / Output', label: 'Embeds, Logs & Server Sync', detail: project.metrics },
    ];
  }
  if (project.category === 'Data Science & Analytics') {
    return [
      { stage: '01 / Ingest', label: 'Physicochemical Dataset', detail: stack.slice(0, 2).join(' · ') },
      { stage: '02 / EDA', label: 'Distributions & Heatmaps', detail: stack.slice(3, 5).join(' · ') || 'Matplotlib' },
      { stage: '03 / Model', label: 'Normalization & GridSearchCV', detail: 'Random Forest Classifier' },
      { stage: '04 / Eval', label: 'Feature Importance & Metrics', detail: project.metrics },
    ];
  }
  if (project.category === 'Desktop & AI') {
    return [
      { stage: '01 / Trigger', label: 'Global Alt+Space Spotlight', detail: stack.slice(0, 2).join(' · ') },
      { stage: '02 / Index', label: 'Local SQLite File & Doc Index', detail: 'sql.js Full-Text' },
      { stage: '03 / Safety', label: 'Diff Previews & Undo Backups', detail: 'Recycle Bin Guard' },
      { stage: '04 / Runtime', label: 'Multi-Provider AI & UI', detail: project.metrics },
    ];
  }
  return [
    { stage: '01 / Interface', label: 'Client & User Interaction', detail: stack.slice(0, 2).join(' · ') },
    { stage: '02 / Logic', label: 'Application & Domain Layer', detail: stack.slice(2, 4).join(' · ') || 'Type-Safe Core' },
    { stage: '03 / Data', label: 'Persistence & Sync', detail: stack.slice(4, 6).join(' · ') || 'Cloud / Local State' },
    { stage: '04 / Outcome', label: 'Verified Delivery', detail: project.metrics },
  ];
}

const COMPOSITION_VARIANTS = [
  { imgCols: 'lg:col-span-8 lg:order-1', textCols: 'lg:col-span-4 lg:order-2', aspect: 'aspect-[21/10]', headerAbove: false },
  { imgCols: 'lg:col-span-6 lg:order-2', textCols: 'lg:col-span-6 lg:order-1', aspect: 'aspect-[4/3]', headerAbove: false },
  { imgCols: 'lg:col-span-7 lg:order-1', textCols: 'lg:col-span-5 lg:order-2', aspect: 'aspect-[3/2]', headerAbove: true },
  { imgCols: 'lg:col-span-7 lg:order-2', textCols: 'lg:col-span-5 lg:order-1', aspect: 'aspect-[16/10]', headerAbove: false },
];

export default function Projects() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeProject, setActiveProject] = useState(null);

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(projectsData.map((p) => p.category)))],
    []
  );

  const visibleProjects = useMemo(
    () =>
      selectedCategory === 'All'
        ? projectsData
        : projectsData.filter((p) => p.category === selectedCategory),
    [selectedCategory]
  );

  useEffect(() => {
    const handleOpenLab = (e) => {
      const targetId = e.detail;
      const found = projectsData.find((p) => p.id === targetId);
      if (found) {
        setSelectedCategory('All');
        setActiveProject(found);
      }
    };
    window.addEventListener('open-project-lab', handleOpenLab);
    return () => window.removeEventListener('open-project-lab', handleOpenLab);
  }, []);

  useEffect(() => {
    if (!activeProject) return;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setActiveProject(null);
      } else if (e.key === 'ArrowRight') {
        const idx = visibleProjects.findIndex((p) => p.id === activeProject.id);
        if (idx !== -1 && visibleProjects.length > 1) {
          setActiveProject(visibleProjects[(idx + 1) % visibleProjects.length]);
        }
      } else if (e.key === 'ArrowLeft') {
        const idx = visibleProjects.findIndex((p) => p.id === activeProject.id);
        if (idx !== -1 && visibleProjects.length > 1) {
          setActiveProject(
            visibleProjects[(idx - 1 + visibleProjects.length) % visibleProjects.length]
          );
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeProject, visibleProjects]);

  const activeIndex = activeProject
    ? visibleProjects.findIndex((p) => p.id === activeProject.id)
    : -1;

  const navigateModal = (dir) => {
    if (activeIndex === -1 || visibleProjects.length <= 1) return;
    const nextIdx =
      (activeIndex + dir + visibleProjects.length) % visibleProjects.length;
    setActiveProject(visibleProjects[nextIdx]);
  };

  return (
    <section
      id="projects"
      className="relative py-20 sm:py-28 lg:py-36 bg-[#080808] text-[#FFFFFF] overflow-hidden"
    >
      <ProjectsEnvironment />
      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
        <AnimatedSection className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 lg:gap-8 pb-8 lg:pb-12 border-b border-white/[0.14] text-left">
          <div className="space-y-3">
            <div className="flex items-baseline gap-4">
              <span className="px-2 py-1 bg-[#D2FF00] text-[#0C0C0D] font-display text-2xl sm:text-3xl font-bold leading-none">
                03
              </span>
              <span className="text-xs font-mono uppercase tracking-[0.22em] text-[#9A9DA6]">
                Technical Exhibition &amp; Case Studies
              </span>
            </div>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-[#EAE6DF] tracking-[-0.03em] leading-none uppercase">
              Selected <span className="font-light text-[#9A9DA6]">Works</span>
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects"
            className="flex flex-wrap gap-1.5"
          >
            {categories.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1.5 text-[11px] sm:text-xs font-mono uppercase tracking-wider transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#D2FF00] text-[#0C0C0D] font-semibold'
                      : 'bg-[#131316] text-[#9A9DA6] hover:text-[#EAE6DF] border border-white/[0.12]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </AnimatedSection>

        <div className="divide-y divide-white/[0.12]">
          {visibleProjects.map((project, idx) => {
            const indexNumber = String(idx + 1).padStart(2, '0');
            const variant = COMPOSITION_VARIANTS[idx % COMPOSITION_VARIANTS.length];

            return (
              <AnimatedSection
                key={project.id}
                className="relative py-16 sm:py-24 lg:py-28 text-left"
              >
                {variant.headerAbove && (
                  <div className="mb-8 lg:mb-12 pb-6 border-b border-white/[0.1] flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                    <div className="flex items-baseline gap-4">
                      <span className="font-display text-4xl sm:text-6xl font-bold text-[#D2FF00] leading-none">
                        {indexNumber}
                      </span>
                      <h3 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-[#EAE6DF] tracking-tight leading-tight">
                        {project.title}
                      </h3>
                    </div>
                    <span className="text-[11px] font-mono uppercase tracking-widest text-[#9A9DA6] shrink-0">
                      {project.badge}
                    </span>
                  </div>
                )}

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                  <div className={`relative ${variant.imgCols}`}>
                    <motion.button
                      type="button"
                      data-cursor="INSPECT"
                      onClick={() => setActiveProject(project)}
                      initial={{ clipPath: 'inset(6% 0% 6% 0%)', opacity: 0.7 }}
                      whileInView={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
                      viewport={{ once: true, amount: 0.15 }}
                      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                      className={`group relative block w-full ${variant.aspect} bg-[#131316] border border-white/[0.15] hover:border-[#D2FF00] overflow-hidden cursor-pointer focus:outline-none focus-visible:ring-1 focus-visible:ring-[#D2FF00] transition-colors`}
                      aria-label={`Inspect ${project.title}`}
                    >
                      <img
                        src={project.image}
                        alt={project.title}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover opacity-90 lg:opacity-80 group-hover:opacity-100 group-hover:scale-[1.03] transition-[transform,opacity] duration-500"
                      />
                    </motion.button>
                  </div>

                  <div className={`${variant.textCols} space-y-5 lg:space-y-6`}>
                    {!variant.headerAbove && (
                      <>
                        <div className="flex items-baseline justify-between gap-4 border-b border-white/[0.12] pb-3 lg:pb-4">
                          <span className="font-display text-4xl sm:text-5xl font-bold text-[#EAE6DF]/35 leading-none">
                            {indexNumber}
                          </span>
                          <span className="text-[11px] font-mono uppercase tracking-widest text-[#D2FF00]">
                            {project.badge}
                          </span>
                        </div>

                        <h3 className="font-display text-xl sm:text-2xl lg:text-3xl font-bold text-[#EAE6DF] tracking-tight leading-snug">
                          {project.title}
                        </h3>
                      </>
                    )}

                    <p className="text-sm sm:text-base text-[#9A9DA6] leading-relaxed font-light">
                      {project.description}
                    </p>

                    <div className="flex flex-wrap gap-x-3 gap-y-1.5 pt-1 text-[11px] font-mono text-[#C4C8D0]">
                      {project.technologies.map((tech, tIdx) => (
                        <span key={tech} className="inline-flex items-center gap-3">
                          <span>{tech}</span>
                          {tIdx < project.technologies.length - 1 && (
                            <span className="text-[#62656E]">/</span>
                          )}
                        </span>
                      ))}
                    </div>

                    <div className="pt-4 border-t border-white/[0.12] flex flex-wrap items-center justify-between gap-4">
                      <div className="flex items-center gap-5">
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="min-h-[36px] inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-[#EAE6DF] hover:text-[#D2FF00] transition-colors"
                        >
                          <GithubIcon className="w-3.5 h-3.5" />
                          <span>GitHub</span>
                        </a>
                        <a
                          href={project.demoUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="min-h-[36px] inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-[#EAE6DF] hover:text-[#D2FF00] transition-colors"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                          <span>Live Demo</span>
                        </a>
                      </div>

                      <button
                        type="button"
                        onClick={() => setActiveProject(project)}
                        className="min-h-[36px] inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-[#131316] border border-[#D2FF00]/60 hover:bg-[#D2FF00] hover:text-[#0C0C0D] text-xs font-mono uppercase tracking-wider text-[#D2FF00] transition-colors cursor-pointer"
                      >
                        <span>Case Study</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </AnimatedSection>
            );
          })}
        </div>
      </div>

      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {activeProject && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-sm"
                onClick={() => setActiveProject(null)}
                role="dialog"
                aria-modal="true"
                aria-labelledby="case-study-title"
              >
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  onClick={(e) => e.stopPropagation()}
                  className="w-full max-w-4xl max-h-[92vh] overflow-y-auto bg-[#0C0C0D] border border-white/[0.16] text-left"
                >
                  <div className="sticky top-0 z-20 flex items-center justify-between gap-3 px-4 sm:px-6 py-3 bg-[#0C0C0D]/95 border-b border-white/[0.1]">
                    <div className="flex items-center gap-2 text-[11px] font-mono text-[#D2FF00] uppercase tracking-widest">
                      <Layers className="w-3.5 h-3.5" />
                      <span>Case Study</span>
                      {activeIndex !== -1 && (
                        <span className="text-[#62656E]">
                          // {String(activeIndex + 1).padStart(2, '0')} of{' '}
                          {String(visibleProjects.length).padStart(2, '0')}
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-2">
                      {visibleProjects.length > 1 && (
                        <>
                          <button
                            type="button"
                            onClick={() => navigateModal(-1)}
                            aria-label="Previous project"
                            className="p-1.5 bg-[#131316] border border-white/[0.12] hover:border-[#D2FF00] text-[#EAE6DF] transition-colors cursor-pointer"
                          >
                            <ChevronLeft className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => navigateModal(1)}
                            aria-label="Next project"
                            className="p-1.5 bg-[#131316] border border-white/[0.12] hover:border-[#D2FF00] text-[#EAE6DF] transition-colors cursor-pointer"
                          >
                            <ChevronRight className="w-4 h-4" />
                          </button>
                        </>
                      )}
                      <button
                        type="button"
                        onClick={() => setActiveProject(null)}
                        aria-label="Close modal"
                        className="p-1.5 bg-[#131316] border border-white/[0.16] text-[#EAE6DF] hover:border-[#D2FF00] transition-colors cursor-pointer"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  <div className="relative aspect-[16/9] w-full bg-[#131316] border-b border-white/[0.1]">
                    <img
                      src={activeProject.image}
                      alt={activeProject.title}
                      decoding="async"
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="p-5 sm:p-8 lg:p-10 space-y-7">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                      <span className="text-[#D2FF00] uppercase tracking-widest">
                        {activeProject.badge} · {activeProject.category}
                      </span>
                      <span className="px-2.5 py-1 bg-[#131316] border border-white/[0.1] text-[#9A9DA6]">
                        {activeProject.metrics}
                      </span>
                    </div>

                    <div className="space-y-3">
                      <h3
                        id="case-study-title"
                        className="font-display text-2xl sm:text-3xl font-bold text-[#EAE6DF]"
                      >
                        {activeProject.title}
                      </h3>
                      <p className="text-sm sm:text-base text-[#C4C8D0] leading-relaxed font-light">
                        {activeProject.fullDescription}
                      </p>
                    </div>

                    <div className="pt-5 border-t border-white/[0.1] space-y-3">
                      <h4 className="text-xs font-mono uppercase tracking-widest text-[#9A9DA6]">
                        System Architecture &amp; Workflow
                      </h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                        {getArchitectureStages(activeProject).map((node) => (
                          <div
                            key={node.stage}
                            className="p-3.5 bg-[#131316] border border-white/[0.1] space-y-1.5"
                          >
                            <span className="text-[10px] font-mono uppercase tracking-wider text-[#D2FF00] block">
                              {node.stage}
                            </span>
                            <div className="text-xs font-semibold text-[#EAE6DF]">
                              {node.label}
                            </div>
                            <div className="text-[11px] font-mono text-[#9A9DA6]">
                              {node.detail}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="pt-5 border-t border-white/[0.1]">
                      <h4 className="text-xs font-mono uppercase tracking-widest text-[#9A9DA6] mb-4">
                        Technical Implementation &amp; Verified Outcomes
                      </h4>
                      <ul className="space-y-2.5">
                        {activeProject.highlights.map((item, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-2.5 text-sm text-[#C4C8D0]"
                          >
                            <CheckCircle2 className="w-4 h-4 text-[#D2FF00] shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-5 border-t border-white/[0.1]">
                      <h4 className="text-xs font-mono uppercase tracking-widest text-[#9A9DA6] mb-3">
                        Technology Stack
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {activeProject.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="px-2.5 py-1 bg-[#131316] border border-white/[0.1] text-xs font-mono text-[#EAE6DF]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="pt-6 border-t border-white/[0.1] flex flex-wrap items-center gap-4">
                      <a
                        href={activeProject.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#D2FF00] hover:bg-[#E0FF4D] text-[#0C0C0D] text-xs font-mono font-semibold uppercase tracking-wider transition-colors"
                      >
                        <GithubIcon className="w-4 h-4" />
                        <span>View Repository</span>
                      </a>
                      <a
                        href={activeProject.demoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#131316] border border-white/[0.16] hover:border-[#D2FF00] text-[#EAE6DF] text-xs font-mono uppercase tracking-wider transition-colors"
                      >
                        <ExternalLink className="w-4 h-4" />
                        <span>Live Demo</span>
                      </a>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </section>
  );
}
