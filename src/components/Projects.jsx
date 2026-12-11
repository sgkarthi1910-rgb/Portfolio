import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, ExternalLink, X, CheckCircle2 } from 'lucide-react';
import { GithubIcon } from './Icons';
import { projectsData } from '../data/portfolioData';
import AnimatedSection from './AnimatedSection';
import ProjectsEnvironment from './environments/ProjectsEnvironment';

export default function Projects() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeProject, setActiveProject] = useState(null);

  useEffect(() => {
    if (!activeProject) return;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setActiveProject(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeProject]);

  const categories = [
    'All',
    ...Array.from(new Set(projectsData.map((p) => p.category))),
  ];

  const visibleProjects =
    selectedCategory === 'All'
      ? projectsData
      : projectsData.filter((p) => p.category === selectedCategory);

  return (
    <section id="projects" className="relative py-16 sm:py-20 lg:py-32 border-b border-white/[0.08] overflow-hidden">
      <ProjectsEnvironment />
      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
        {/* Section Header + Minimal Filter */}
        <AnimatedSection className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 lg:gap-8 pb-8 lg:pb-12 border-b border-white/[0.08] text-left">
          <div>
            <p className="text-xs font-mono uppercase tracking-widest text-[#637CFF] mb-3">
              03 / Selected Work
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#F2F4F8] tracking-tight leading-none">
              Project Gallery
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects"
            className="flex flex-wrap gap-2"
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
                  className={`px-3 py-1.5 max-lg:rounded-md text-[11px] sm:text-xs font-mono uppercase tracking-wider transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#637CFF] text-[#08090B] font-semibold'
                      : 'bg-[#101216] text-[#9DA5B4] hover:text-[#F2F4F8] border border-white/[0.08]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </AnimatedSection>

        {/* Alternating Editorial Project Compositions */}
        <div className="max-lg:pt-6 max-lg:space-y-6 lg:divide-y lg:divide-white/[0.08]">
          {visibleProjects.map((project, idx) => {
            const indexNumber = String(idx + 1).padStart(2, '0');
            const isReversed = idx % 2 === 1;

            return (
              <AnimatedSection key={project.id} className="max-lg:p-4 sm:max-lg:p-6 max-lg:rounded-lg max-lg:bg-[#101216]/80 max-lg:border max-lg:border-white/[0.08] lg:py-24 text-left">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-12 items-center">
                  {/* Image Preview Column */}
                  <div
                    className={`lg:col-span-7 ${
                      isReversed ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    <button
                      type="button"
                      data-cursor="EXPLORE"
                      onClick={() => setActiveProject(project)}
                      className="group relative block w-full aspect-[16/10] bg-[#101216] border border-white/[0.08] max-lg:rounded-md overflow-hidden cursor-pointer focus:outline-none focus-visible:ring-1 focus-visible:ring-[#637CFF]"
                      aria-label={`Explore ${project.title}`}
                    >
                      <img
                        src={project.image}
                        alt={project.title}
                        loading="lazy"
                        className="w-full h-full object-cover opacity-90 lg:opacity-80 group-hover:opacity-100 group-hover:scale-[1.03] transition-all duration-500"
                      />
                    </button>
                  </div>

                  {/* Editorial Content Column */}
                  <div
                    className={`lg:col-span-5 space-y-5 lg:space-y-6 ${
                      isReversed ? 'lg:order-1' : 'lg:order-2'
                    }`}
                  >
                    <div className="flex items-baseline justify-between gap-4 border-b border-white/[0.08] pb-3 lg:pb-4">
                      <span className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#5A6270]/60 leading-none">
                        {indexNumber}
                      </span>
                      <span className="text-[11px] font-mono uppercase tracking-widest text-[#637CFF]">
                        {project.badge}
                      </span>
                    </div>

                    <div>
                      <h3 className="font-display text-xl sm:text-2xl lg:text-3xl font-semibold text-[#F2F4F8] tracking-tight leading-snug mb-2.5 lg:mb-3">
                        {project.title}
                      </h3>
                      <p className="text-sm sm:text-base text-[#9DA5B4] leading-relaxed">
                        {project.description}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 max-lg:rounded bg-[#0B0D10] lg:bg-[#101216] border border-white/[0.08] text-[11px] font-mono text-[#D1D5DB]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="pt-4 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-4">
                      <div className="flex items-center gap-5">
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="min-h-[36px] inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-[#F2F4F8] hover:text-[#637CFF] transition-colors"
                        >
                          <GithubIcon className="w-3.5 h-3.5" />
                          <span>GitHub</span>
                        </a>
                        <a
                          href={project.demoUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="min-h-[36px] inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-[#F2F4F8] hover:text-[#637CFF] transition-colors"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                          <span>Live Demo</span>
                        </a>
                      </div>

                      <button
                        type="button"
                        onClick={() => setActiveProject(project)}
                        className="min-h-[36px] inline-flex items-center gap-1 text-xs font-mono uppercase tracking-wider text-[#637CFF] hover:text-[#7D93FF] transition-colors cursor-pointer"
                      >
                        <span>Explore</span>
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

      {/* Interactive Case Study Modal */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {activeProject && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-sm"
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
                  className="w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-[#101216] border border-white/[0.12] text-left"
                >
                  <div className="relative aspect-[16/9] w-full bg-[#08090B] border-b border-white/[0.08]">
                    <img
                      src={activeProject.image}
                      alt={activeProject.title}
                      className="w-full h-full object-cover"
                    />
                    <button
                      type="button"
                      onClick={() => setActiveProject(null)}
                      aria-label="Close modal"
                      className="absolute top-4 right-4 p-2 bg-[#08090B]/90 border border-white/[0.15] text-[#F2F4F8] hover:border-[#637CFF] transition-colors cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="p-6 sm:p-10 space-y-6">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                      <span className="text-[#637CFF] uppercase tracking-widest">
                        {activeProject.badge} · {activeProject.category}
                      </span>
                      <span className="text-[#9DA5B4]">{activeProject.metrics}</span>
                    </div>

                    <h3
                      id="case-study-title"
                      className="font-display text-2xl sm:text-3xl font-bold text-[#F2F4F8]"
                    >
                      {activeProject.title}
                    </h3>

                    <p className="text-sm sm:text-base text-[#D1D5DB] leading-relaxed font-light">
                      {activeProject.fullDescription}
                    </p>

                    <div className="pt-4 border-t border-white/[0.08]">
                      <h4 className="text-xs font-mono uppercase tracking-widest text-[#9DA5B4] mb-4">
                        Key Implementation Highlights
                      </h4>
                      <ul className="space-y-2.5">
                        {activeProject.highlights.map((item, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-2.5 text-sm text-[#D1D5DB]"
                          >
                            <CheckCircle2 className="w-4 h-4 text-[#637CFF] shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-4 border-t border-white/[0.08]">
                      <h4 className="text-xs font-mono uppercase tracking-widest text-[#9DA5B4] mb-3">
                        Technology Stack
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {activeProject.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="px-2.5 py-1 bg-[#08090B] border border-white/[0.08] text-xs font-mono text-[#D1D5DB]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="pt-6 border-t border-white/[0.08] flex flex-wrap items-center gap-4">
                      <a
                        href={activeProject.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#637CFF] hover:bg-[#7D93FF] text-[#08090B] text-xs font-mono font-semibold uppercase tracking-wider transition-colors"
                      >
                        <GithubIcon className="w-4 h-4" />
                        <span>View Repository</span>
                      </a>
                      <a
                        href={activeProject.demoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#08090B] border border-white/[0.15] hover:border-white/[0.3] text-[#F2F4F8] text-xs font-mono uppercase tracking-wider transition-colors"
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
