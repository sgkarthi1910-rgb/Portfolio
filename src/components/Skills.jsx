import React, { useState, useMemo } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { skillsData, projectsData } from '../data/portfolioData';
import AnimatedSection from './AnimatedSection';

function findRelatedProjects(skillName) {
  const tokens = skillName
    .toLowerCase()
    .split(/[\s&/()]+/)
    .filter((t) => t.length >= 3 && t !== 'and' && t !== 'the');

  return projectsData.filter((proj) => {
    const haystack = [
      proj.title,
      proj.description,
      proj.fullDescription,
      ...proj.technologies,
    ]
      .join(' ')
      .toLowerCase();

    return tokens.some((tok) => haystack.includes(tok));
  });
}

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedSkill, setSelectedSkill] = useState(() => ({
    ...skillsData[0].skills[0],
    category: skillsData[0].category,
  }));

  const categories = useMemo(
    () => ['All', ...skillsData.map((g) => g.category)],
    []
  );

  const visibleGroups = useMemo(
    () =>
      activeCategory === 'All'
        ? skillsData
        : skillsData.filter((g) => g.category === activeCategory),
    [activeCategory]
  );

  const relatedProjects = useMemo(
    () => (selectedSkill ? findRelatedProjects(selectedSkill.name) : []),
    [selectedSkill]
  );

  const openProjectInLab = (projectId) => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
    window.dispatchEvent(new CustomEvent('open-project-lab', { detail: projectId }));
  };

  return (
    <section
      id="skills"
      className="relative py-20 sm:py-28 lg:py-36 bg-[#080808] text-[#FFFFFF] border-t border-b border-white/[0.12] overflow-hidden"
    >
      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
        <AnimatedSection className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 lg:pb-12 border-b border-white/[0.14] text-left">
          <div className="space-y-3">
            <div className="flex items-baseline gap-4">
              <span className="px-2 py-1 bg-[#D2FF00] text-[#080808] font-display text-2xl sm:text-3xl font-bold leading-none">
                02
              </span>
              <span className="text-xs font-mono uppercase tracking-[0.22em] text-[#A0A0A0]">
                Technical Matrix &amp; Capabilities
              </span>
            </div>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-[#FFFFFF] tracking-[-0.03em] leading-none uppercase">
              Stack <span className="font-light text-[#A0A0A0]">Specimen</span>
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter technology domains"
            className="flex flex-wrap gap-1.5"
          >
            {categories.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-3 py-1.5 text-[11px] font-mono uppercase tracking-wider transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#D2FF00] text-[#080808] font-semibold'
                      : 'bg-[#111111] text-[#A0A0A0] hover:text-[#FFFFFF] border border-white/[0.12]'
                  }`}
                >
                  {cat === 'Frameworks and Libraries'
                    ? 'Frameworks & ML'
                    : cat === 'Other Technical Skills'
                    ? 'Design & EDA'
                    : cat}
                </button>
              );
            })}
          </div>
        </AnimatedSection>

        <div className="pt-10 lg:pt-14 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Left Sticky Specification Readout */}
          <AnimatedSection className="lg:col-span-4 lg:sticky lg:top-24 text-left space-y-6">
            <div className="border-t-2 border-[#D2FF00] pt-5 space-y-5">
              <div className="flex items-center justify-between gap-2 pb-3 border-b border-white/[0.1] text-[10px] font-mono uppercase tracking-widest">
                <span className="text-[#D2FF00]">SPEC // ACTIVE TOKEN</span>
                <span className="text-[#A0A0A0] truncate">{selectedSkill.category}</span>
              </div>

              <div>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#FFFFFF] tracking-tight">
                  {selectedSkill.name}
                </h3>
                <p className="text-xs font-mono text-[#A0A0A0] mt-1.5">
                  {selectedSkill.note}
                </p>
              </div>

              <div className="pt-4 border-t border-white/[0.1] space-y-2.5">
                <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-widest text-[#A0A0A0]">
                  <span>Referenced Builds</span>
                  <span className="text-[#D2FF00]">
                    {String(relatedProjects.length).padStart(2, '0')}
                  </span>
                </div>

                {relatedProjects.length > 0 ? (
                  <div className="divide-y divide-white/[0.08] border-t border-white/[0.08]">
                    {relatedProjects.map((proj) => (
                      <button
                        key={proj.id}
                        type="button"
                        onClick={() => openProjectInLab(proj.id)}
                        className="w-full py-2.5 text-left flex items-center justify-between gap-3 transition-colors cursor-pointer group"
                      >
                        <div className="min-w-0">
                          <div className="text-xs font-medium text-[#FFFFFF]/90 group-hover:text-[#D2FF00] transition-colors truncate">
                            {proj.title}
                          </div>
                          <div className="text-[10px] font-mono text-[#A0A0A0]">
                            {proj.badge}
                          </div>
                        </div>
                        <ArrowUpRight className="w-3.5 h-3.5 text-[#A0A0A0] group-hover:text-[#D2FF00] shrink-0" />
                      </button>
                    ))}
                  </div>
                ) : (
                  <p className="text-xs font-mono text-[#A0A0A0] pt-1">
                    Applied across foundational engineering and visual architecture.
                  </p>
                )}
              </div>
            </div>
          </AnimatedSection>

          {/* Right: Swiss Typographic Rows */}
          <div className="lg:col-span-8 border-t border-white/[0.14] divide-y divide-white/[0.1] text-left">
            {visibleGroups.map((group, idx) => {
              const hasActiveInGroup = group.skills.some(
                (s) => s.name === selectedSkill?.name
              );

              return (
                <AnimatedSection
                  key={group.category}
                  delay={Math.min(idx * 0.04, 0.2)}
                >
                  <div className="py-7 sm:py-9 grid grid-cols-1 sm:grid-cols-12 gap-4 sm:gap-6 items-baseline">
                    <div className="sm:col-span-4 flex items-baseline gap-3">
                      <span
                        className={`text-xs font-mono ${
                          hasActiveInGroup ? 'text-[#D2FF00]' : 'text-[#A0A0A0]'
                        }`}
                      >
                        0{idx + 1}
                      </span>
                      <h3 className="font-display text-base sm:text-lg font-semibold text-[#FFFFFF] tracking-tight">
                        {group.category}
                      </h3>
                    </div>

                    <div className="sm:col-span-8 flex flex-wrap gap-x-5 gap-y-2.5">
                      {group.skills.map((skill) => {
                        const isSelected = selectedSkill?.name === skill.name;
                        const matchCount = findRelatedProjects(skill.name).length;

                        return (
                          <button
                            key={skill.name}
                            type="button"
                            onClick={() =>
                              setSelectedSkill({ ...skill, category: group.category })
                            }
                            onMouseEnter={() =>
                              setSelectedSkill({ ...skill, category: group.category })
                            }
                            onFocus={() =>
                              setSelectedSkill({ ...skill, category: group.category })
                            }
                            className={`inline-flex items-baseline gap-1.5 text-sm sm:text-base font-mono transition-colors cursor-pointer pb-0.5 border-b ${
                              isSelected
                                ? 'text-[#D2FF00] border-[#D2FF00] font-semibold'
                                : 'text-[#FFFFFF]/85 border-transparent hover:text-[#FFFFFF] hover:border-white/30'
                            }`}
                          >
                            <span>{skill.name}</span>
                            {matchCount > 0 && (
                              <sup className="text-[10px] text-[#A0A0A0]">
                                {matchCount}
                              </sup>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </AnimatedSection>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
