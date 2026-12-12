import React from 'react';
import {
  experienceData,
  educationData,
  certificationsData,
} from '../data/portfolioData';
import AnimatedSection from './AnimatedSection';

export default function ExperienceTimeline() {
  return (
    <section
      id="experience"
      className="relative py-20 sm:py-28 lg:py-36 bg-[#F3F3F0] text-[#111111] overflow-hidden"
    >
      {/* Ghosted Timeline Year Watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-12 right-[-2%] sm:right-[4%] font-display font-bold text-[clamp(5.5rem,15vw,13rem)] leading-none tracking-tighter text-[#111111]/[0.04] select-none"
      >
        24—28
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
        <AnimatedSection className="pb-8 lg:pb-12 mb-10 lg:mb-14 border-b border-[#111111]/15 text-left space-y-3">
          <div className="flex items-baseline gap-4">
            <span className="px-2 py-1 bg-[#D2FF00] text-[#111111] font-display text-2xl sm:text-3xl font-bold leading-none">
              04
            </span>
            <span className="text-xs font-mono uppercase tracking-[0.22em] text-[#555555]">
              Chronology &amp; Academic Track
            </span>
          </div>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-[#111111] tracking-[-0.03em] leading-none uppercase">
            Experience <span className="font-light text-[#555555]">&amp; Education</span>
          </h2>
        </AnimatedSection>

        <div className="relative border-l border-[#111111]/18 pl-6 sm:pl-10 space-y-12 lg:space-y-16">
          {experienceData.map((exp, idx) => (
            <AnimatedSection key={idx} delay={idx * 0.05} className="relative">
              <span
                aria-hidden="true"
                className="absolute -left-[29px] sm:-left-[45px] top-2 w-2.5 h-2.5 bg-[#D2FF00] border border-[#111111]"
              />

              <div className="pb-12 lg:pb-14 border-b border-[#111111]/12 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-10 items-start text-left">
                <div className="lg:col-span-3 flex items-baseline justify-between lg:block">
                  <div className="font-display text-3xl sm:text-4xl font-bold text-[#111111] tracking-tight">
                    {exp.period}
                  </div>
                  <span className="inline-block px-2 py-0.5 bg-[#D2FF00] text-[#111111] text-[10px] font-mono font-bold uppercase tracking-widest lg:mt-2">
                    {exp.type}
                  </span>
                </div>

                <div className="lg:col-span-9 space-y-4">
                  <div>
                    <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#111111]">
                      {exp.role}
                    </h3>
                    <p className="text-xs sm:text-sm font-mono text-[#555555] mt-1">
                      {exp.organization}
                    </p>
                  </div>

                  <p className="text-sm sm:text-base text-[#111111]/85 leading-relaxed font-normal max-w-3xl">
                    {exp.description}
                  </p>

                  <ul className="space-y-2 pt-2">
                    {exp.bullets.map((bullet, bIdx) => (
                      <li
                        key={bIdx}
                        className="flex items-start gap-3 text-sm text-[#555555]"
                      >
                        <span
                          aria-hidden="true"
                          className="text-[10px] font-mono text-[#111111] font-bold mt-1 shrink-0"
                        >
                          —
                        </span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </AnimatedSection>
          ))}

          {educationData.map((edu, idx) => (
            <AnimatedSection key={idx} delay={0.1} className="relative">
              <span
                aria-hidden="true"
                className="absolute -left-[29px] sm:-left-[45px] top-2 w-2.5 h-2.5 bg-[#111111]"
              />

              <div className="pb-6 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-10 items-start text-left">
                <div className="lg:col-span-3 flex items-baseline justify-between lg:block">
                  <div className="font-display text-3xl sm:text-4xl font-bold text-[#111111] tracking-tight">
                    {edu.period}
                  </div>
                  <span className="inline-block px-2 py-0.5 bg-[#D2FF00] text-[#111111] text-[10px] font-mono font-bold uppercase tracking-widest lg:mt-2">
                    Education
                  </span>
                </div>

                <div className="lg:col-span-9 space-y-3">
                  <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#111111]">
                    {edu.degree}
                  </h3>
                  <p className="text-xs sm:text-sm font-mono text-[#555555]">
                    {edu.institution}
                  </p>
                  <p className="text-sm sm:text-base text-[#111111]/85 leading-relaxed font-normal max-w-3xl pt-1">
                    {edu.details}
                  </p>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>

        <AnimatedSection delay={0.12} className="pt-14 lg:pt-20 text-left">
          <h3 className="text-xs font-mono uppercase tracking-widest text-[#555555] mb-6 lg:mb-8">
            Selected Milestones &amp; Recognitions
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-white/[0.12]">
            {certificationsData.map((cert, idx) => (
              <div
                key={idx}
                className="p-5 lg:p-6 border-r border-b border-white/[0.12] bg-[#080808] hover:bg-[#111111] transition-colors flex flex-col justify-between gap-4 lg:gap-6"
              >
                <div className="flex items-center justify-between text-[11px] font-mono">
                  <span className="px-1.5 py-0.5 bg-[#D2FF00] text-[#080808] font-semibold uppercase tracking-wider">
                    {cert.badge}
                  </span>
                  <span className="text-[#A0A0A0]">{cert.date}</span>
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-[#FFFFFF] leading-snug mb-1.5">
                    {cert.title}
                  </h4>
                  <p className="text-xs text-[#A0A0A0]">{cert.issuer}</p>
                </div>
              </div>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
