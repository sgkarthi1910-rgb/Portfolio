import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ExternalLink, 
  X, 
  CheckCircle2, 
  ArrowRight,
  Maximize2
} from 'lucide-react';
import { GithubIcon } from './Icons';
import PopUpCard from './PopUpCard';
import AnimatedSection from './AnimatedSection';
import { projectsData } from '../data/portfolioData';
import { sound } from '../utils/sound';

export default function Projects() {
  const [selectedCategory, setSelectedCategory] = useState("All Projects");
  const [activeModalProject, setActiveModalProject] = useState(null);

  // Lock background scrolling and allow ESC key to close when project modal is open
  useEffect(() => {
    if (activeModalProject) {
      const originalOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      const handleKeyDown = (e) => {
        if (e.key === 'Escape') {
          setActiveModalProject(null);
        }
      };
      window.addEventListener('keydown', handleKeyDown);
      return () => {
        document.body.style.overflow = originalOverflow;
        window.removeEventListener('keydown', handleKeyDown);
      };
    }
  }, [activeModalProject]);

  const categories = ["All Projects", "Mobile & Web Apps", "AI & Machine Learning", "Data Science & Analytics"];

  const filteredProjects = selectedCategory === "All Projects" || selectedCategory === "All"
    ? projectsData
    : projectsData.filter((p) => p.category.toLowerCase().includes(selectedCategory.toLowerCase()));

  const handleOpenModal = (project) => {
    sound.click();
    setActiveModalProject(project);
  };

  const handleCloseModal = () => {
    sound.click();
    setActiveModalProject(null);
  };

  const cardGlows = ['cyan', 'purple', 'emerald', 'pink'];

  return (
    <section id="projects" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header with Spring Pop-Up */}
        <AnimatedSection direction="pop" className="flex flex-col items-center text-center mb-14">
          <span className="text-xs uppercase tracking-widest text-indigo-400 font-mono mb-2">
            // Featured Work
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            AI Models, Data Science & <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-sky-300 to-teal-300">Applied Engineering</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-indigo-500 to-sky-400 rounded-full mb-4"></div>
          <p className="text-slate-400 max-w-2xl text-sm sm:text-base font-light">
            Multilingual AI mobile applications, small-business marketing assistants, data science pipelines, and cross-platform apps built by Selva Guru Karthikeyan P.
          </p>
        </AnimatedSection>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => {
            const isActive = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => {
                  sound.click();
                  setSelectedCategory(cat);
                }}
                onMouseEnter={() => sound.hover()}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all duration-200 cursor-pointer ${
                  isActive
                    ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30 scale-105'
                    : 'bg-[#111628] text-slate-300 hover:text-white hover:bg-[#161d33] border border-slate-800'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Projects Grid: Staggered Balanced 2-Column Pop-Up Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {filteredProjects.map((project, idx) => (
            <PopUpCard 
              key={project.id} 
              index={idx} 
              delay={idx * 0.1} 
              glowColor={cardGlows[idx % cardGlows.length]}
              className="h-full"
            >
              <div
                className="group relative h-full rounded-3xl bg-gradient-to-b from-[#111628]/95 via-[#0e1322]/95 to-[#0b0f19]/98 border border-slate-800/80 hover:border-indigo-500/50 shadow-xl transition-[border-color,box-shadow] duration-300 overflow-hidden flex flex-col justify-between"
              >
                {/* Top specular glow line */}
                <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-sky-400/40 to-transparent pointer-events-none z-10 opacity-70 group-hover:opacity-100 transition-opacity" />

                {/* Corner ambient orb */}
                <div className="absolute -top-16 -right-16 w-44 h-44 bg-indigo-500/10 group-hover:bg-sky-500/10 rounded-full blur-2xl pointer-events-none transition-all duration-500" />

                <div>
                  {/* Image & Overlay Header */}
                  <div className="relative h-52 sm:h-56 w-full overflow-hidden bg-[#070913]">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 brightness-95 group-hover:brightness-105"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0e1322] via-[#0e1322]/50 to-transparent" />
                    
                    {/* Badge */}
                    <div className="absolute top-4 left-4 z-10">
                      <span className="px-3.5 py-1 rounded-full text-[11px] font-mono font-medium bg-[#0b0f19]/90 text-sky-300 border border-sky-500/40 backdrop-blur-md shadow-lg flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-sky-400 animate-pulse shadow-[0_0_8px_#38bdf8]"></span>
                        {project.badge}
                      </span>
                    </div>

                    {/* Quick Expand Button */}
                    <button
                      onClick={() => handleOpenModal(project)}
                      className="absolute top-4 right-4 z-10 p-2 rounded-xl bg-[#0b0f19]/80 hover:bg-[#161d33] border border-slate-700/60 text-slate-300 hover:text-white backdrop-blur-md transition-colors cursor-pointer"
                      title="Inspect Architecture"
                    >
                      <Maximize2 className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Body Content */}
                  <div className="p-6 sm:p-7 text-left">
                    <div className="text-xs font-mono text-indigo-400 mb-2 font-medium">
                      {project.category}
                    </div>

                    <h3 className="text-xl font-bold text-white mb-3 group-hover:text-sky-300 transition-colors">
                      {project.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-slate-300 mb-5 leading-relaxed font-light">
                      {project.description}
                    </p>

                    {/* Highlights bullet previews */}
                    <div className="space-y-1.5 mb-5 p-3.5 rounded-2xl bg-white/[0.02] border border-white/[0.05]">
                      {project.highlights.slice(0, 2).map((h, hIdx) => (
                        <div key={hIdx} className="flex items-center gap-2 text-xs text-slate-300 font-light">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                          <span className="truncate">{h}</span>
                        </div>
                      ))}
                    </div>

                    {/* Tech Badges */}
                    <div className="flex flex-wrap gap-1.5 mb-6">
                      {project.technologies.slice(0, 5).map((tech, tIdx) => (
                        <span
                          key={tIdx}
                          className="px-2.5 py-1 rounded-md text-[11px] font-mono bg-white/[0.03] text-slate-300 border border-white/[0.08]"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.technologies.length > 5 && (
                        <span className="px-2 py-1 rounded-md text-[11px] font-mono bg-white/[0.03] text-slate-400">
                          +{project.technologies.length - 5} more
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Footer Actions */}
                <div className="px-6 pb-6 pt-2 border-t border-slate-800/80 flex items-center justify-between">
                  <button
                    onClick={() => handleOpenModal(project)}
                    className="text-xs font-mono text-sky-400 hover:text-sky-300 flex items-center gap-1.5 font-medium cursor-pointer"
                  >
                    <span>View Architecture</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </button>

                  <div className="flex items-center gap-2">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      onClick={() => sound.click()}
                      className="p-2.5 rounded-xl bg-[#111628] hover:bg-[#182038] text-slate-300 hover:text-white border border-slate-800 transition-colors"
                      title="View Source Code"
                    >
                      <GithubIcon className="w-4 h-4" />
                    </a>
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noreferrer"
                      onClick={() => sound.click()}
                      className="p-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-sky-600 hover:brightness-110 text-white transition-all shadow-md shadow-indigo-600/30 cursor-pointer"
                      title="Explore Project"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </div>
            </PopUpCard>
          ))}
        </div>

        {/* Modal for Deep-Dive Architecture Inspection */}
        {typeof document !== 'undefined' && createPortal(
          <AnimatePresence>
            {activeModalProject && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="fixed inset-0 z-[99999] flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-md"
                onClick={handleCloseModal}
              >
                <motion.div 
                  initial={{ opacity: 0, scale: 0.88, y: 32 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.90, y: 24 }}
                  transition={{ type: "spring", stiffness: 350, damping: 26 }}
                  className="relative w-full max-w-2xl max-h-[88vh] overflow-y-auto overscroll-contain rounded-3xl bg-[#0c101c]/98 border border-slate-800 p-6 sm:p-8 shadow-2xl text-left"
                  onClick={(e) => e.stopPropagation()}
                >
                  {/* Top specular glow line */}
                  <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-sky-400/50 to-transparent pointer-events-none" />

                  {/* Close Button */}
                  <button
                    onClick={handleCloseModal}
                    className="absolute top-6 right-6 p-2 rounded-xl bg-slate-900/80 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-700 transition-colors cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>

                  {/* Modal Category & Badge */}
                  <div className="flex items-center gap-3 mb-3">
                    <span className="px-3 py-1 rounded-full text-xs font-mono bg-indigo-950/60 text-indigo-300 border border-indigo-800/40">
                      {activeModalProject.badge}
                    </span>
                    <span className="text-xs font-mono text-sky-400">
                      {activeModalProject.category}
                    </span>
                  </div>

                  {/* Modal Title */}
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-white mb-4">
                    {activeModalProject.title}
                  </h3>

                  {/* Modal Image */}
                  <div className="relative h-60 w-full rounded-2xl overflow-hidden mb-6 border border-slate-800">
                    <img
                      src={activeModalProject.image}
                      alt={activeModalProject.title}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Full Description */}
                  <div className="mb-6">
                    <h4 className="text-sm font-mono text-indigo-300 uppercase tracking-wider mb-2">
                      System Architecture & Overview
                    </h4>
                    <p className="text-slate-300 text-sm leading-relaxed font-light">
                      {activeModalProject.fullDescription}
                    </p>
                  </div>

                  {/* Highlights */}
                  <div className="mb-6">
                    <h4 className="text-sm font-mono text-sky-400 uppercase tracking-wider mb-3">
                      Key Technical Capabilities
                    </h4>
                    <ul className="space-y-2">
                      {activeModalProject.highlights.map((highlight, hIdx) => (
                        <li key={hIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300 font-light">
                          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Technologies */}
                  <div className="mb-8">
                    <h4 className="text-sm font-mono text-slate-400 uppercase tracking-wider mb-3">
                      Integrated Stacks & Frameworks
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {activeModalProject.technologies.map((t, idx) => (
                        <span
                          key={idx}
                          className="px-3 py-1 rounded-lg text-xs font-mono bg-indigo-950/40 text-indigo-200 border border-indigo-800/40"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-4 pt-4 border-t border-slate-800">
                    <a
                      href={activeModalProject.demoUrl}
                      target="_blank"
                      rel="noreferrer"
                      onClick={() => sound.click()}
                      className="flex-1 py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-sky-600 hover:from-indigo-500 hover:to-sky-500 text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-lg shadow-indigo-600/30 transition-all cursor-pointer"
                    >
                      <ExternalLink className="w-4 h-4" />
                      View Live Project
                    </a>
                    <a
                      href={activeModalProject.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      onClick={() => sound.click()}
                      className="py-3 px-5 rounded-xl bg-[#111628] hover:bg-[#182038] text-slate-200 hover:text-white border border-slate-800 font-semibold text-sm flex items-center justify-center gap-2 transition-all cursor-pointer"
                    >
                      <GithubIcon className="w-4 h-4" />
                      View GitHub
                    </a>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}

      </div>
    </section>
  );
}
