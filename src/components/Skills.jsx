import React, { useState } from 'react';
import { skillsData } from '../data/portfolioData';
import AnimatedSection from './AnimatedSection';
import SkillsEnvironment from './environments/SkillsEnvironment';

export default function Skills() {
  const [hoveredSkill, setHoveredSkill] = useState(null);

  return (
    <section id="skills" className="relative py-24 sm:py-32 border-b border-white/[0.08] overflow-hidden">
      <SkillsEnvironment />
      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Sticky Editorial Header + Interactive Detail Readout */}
          <AnimatedSection className="lg:col-span-4 lg:sticky lg:top-24 text-left space-y-6">
            <div>
              <p className="text-xs font-mono uppercase tracking-widest text-[#637CFF] mb-3">
                02 / Expertise
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#F2F4F8] tracking-tight leading-tight">
                Technical Stack &amp; Design Craft
              </h2>
            </div>

            <p className="text-sm text-[#9DA5B4] leading-relaxed">
              Organized across languages, frontend and backend systems, databases, ML frameworks, and visual tooling.
            </p>

            {/* Interactive Hover Detail Box */}
            <div className="p-4 bg-[#101216] border border-white/[0.08] min-h-[88px] flex flex-col justify-center">
              {hoveredSkill ? (
                <>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-[#637CFF] mb-1">
                    {hoveredSkill.category}
                  </span>
                  <div className="text-sm font-medium text-[#F2F4F8]">
                    {hoveredSkill.name}
                  </div>
                  <div className="text-xs font-mono text-[#9DA5B4] mt-0.5">
                    {hoveredSkill.note}
                  </div>
                </>
              ) : (
                <span className="text-xs font-mono text-[#5A6270]">
                  Hover any technology to inspect its role in my workflow.
                </span>
              )}
            </div>
          </AnimatedSection>

          {/* Right: Structured Typography-Based Matrix */}
          <div className="lg:col-span-8 border-t border-white/[0.08]">
            {skillsData.map((group, idx) => (
              <AnimatedSection key={group.category} delay={Math.min(idx * 0.04, 0.2)}>
                <div className="py-7 border-b border-white/[0.08] grid grid-cols-1 sm:grid-cols-12 gap-4 sm:gap-6 items-baseline text-left">
                  <div className="sm:col-span-4 flex items-baseline gap-3">
                    <span className="text-[11px] font-mono text-[#5A6270]">
                      0{idx + 1}
                    </span>
                    <h3 className="text-sm font-semibold text-[#F2F4F8]">
                      {group.category}
                    </h3>
                  </div>

                  <div className="sm:col-span-8 flex flex-wrap gap-x-5 gap-y-2.5">
                    {group.skills.map((skill) => {
                      const isHovered = hoveredSkill?.name === skill.name;
                      return (
                        <button
                          key={skill.name}
                          type="button"
                          onMouseEnter={() =>
                            setHoveredSkill({ ...skill, category: group.category })
                          }
                          onFocus={() =>
                            setHoveredSkill({ ...skill, category: group.category })
                          }
                          className={`text-sm sm:text-base font-medium transition-colors cursor-default text-left focus:outline-none ${
                            isHovered
                              ? 'text-[#637CFF]'
                              : 'text-[#D1D5DB] hover:text-[#637CFF]'
                          }`}
                        >
                          {skill.name}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
