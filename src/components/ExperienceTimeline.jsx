import React from 'react';
import {
  experienceData,
  educationData,
  certificationsData,
} from '../data/portfolioData';
import AnimatedSection from './AnimatedSection';
import ExperienceEnvironment from './environments/ExperienceEnvironment';

export default function ExperienceTimeline() {
  return (
    <section id="experience" className="relative py-16 sm:py-20 lg:py-32 border-b border-white/[0.08] overflow-hidden">
      <ExperienceEnvironment />
      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
        {/* Header */}
        <AnimatedSection className="mb-10 lg:mb-16 text-left">
          <p className="text-xs font-mono uppercase tracking-widest text-[#637CFF] mb-3">
            04 / Journey
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#F2F4F8] tracking-tight">
            Experience &amp; Education
          </h2>
        </AnimatedSection>

        {/* Experience & Education Rows with Large Year Typography */}
        <div className="max-lg:space-y-4 lg:border-t lg:border-white/[0.08]">
          {experienceData.map((exp, idx) => (
            <AnimatedSection key={idx} delay={idx * 0.05}>
              <div className="max-lg:p-5 max-lg:rounded-lg max-lg:bg-[#101216]/80 max-lg:border max-lg:border-white/[0.08] lg:py-12 lg:border-b lg:border-white/[0.08] grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 lg:gap-10 items-start text-left">
                <div className="lg:col-span-3 flex items-baseline justify-between lg:block">
                  <div className="font-display text-3xl sm:text-4xl font-bold text-[#5A6270] tracking-tight">
                    {exp.period}
                  </div>
                  <span className="text-[11px] font-mono uppercase tracking-widest text-[#637CFF] lg:mt-2 block">
                    {exp.type}
                  </span>
                </div>

                <div className="lg:col-span-9 space-y-4">
                  <div>
                    <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#F2F4F8]">
                      {exp.role}
                    </h3>
                    <p className="text-sm font-mono text-[#9DA5B4] mt-1">
                      {exp.organization}
                    </p>
                  </div>

                  <p className="text-sm sm:text-base text-[#D1D5DB] leading-relaxed font-light max-w-3xl">
                    {exp.description}
                  </p>

                  <ul className="space-y-2 pt-2">
                    {exp.bullets.map((bullet, bIdx) => (
                      <li
                        key={bIdx}
                        className="flex items-start gap-3 text-sm text-[#9DA5B4]"
                      >
                        <span
                          aria-hidden="true"
                          className="w-1.5 h-1.5 rounded-full bg-[#637CFF] mt-2 shrink-0"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </AnimatedSection>
          ))}

          {educationData.map((edu, idx) => (
            <AnimatedSection key={idx} delay={0.1}>
              <div className="max-lg:p-5 max-lg:rounded-lg max-lg:bg-[#101216]/80 max-lg:border max-lg:border-white/[0.08] lg:py-12 lg:border-b lg:border-white/[0.08] grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 lg:gap-10 items-start text-left">
                <div className="lg:col-span-3 flex items-baseline justify-between lg:block">
                  <div className="font-display text-3xl sm:text-4xl font-bold text-[#5A6270] tracking-tight">
                    {edu.period}
                  </div>
                  <span className="text-[11px] font-mono uppercase tracking-widest text-[#637CFF] lg:mt-2 block">
                    Education
                  </span>
                </div>

                <div className="lg:col-span-9 space-y-3">
                  <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#F2F4F8]">
                    {edu.degree}
                  </h3>
                  <p className="text-sm font-mono text-[#9DA5B4]">
                    {edu.institution}
                  </p>
                  <p className="text-sm sm:text-base text-[#D1D5DB] leading-relaxed font-light max-w-3xl pt-1">
                    {edu.details}
                  </p>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>

        {/* Certifications & Achievements Editorial Strip */}
        <AnimatedSection delay={0.12} className="pt-12 lg:pt-16 text-left">
          <h3 className="text-xs font-mono uppercase tracking-widest text-[#9DA5B4] mb-6 lg:mb-8">
            Certifications &amp; Recognitions
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 max-lg:gap-3 lg:border-t lg:border-l lg:border-white/[0.08]">
            {certificationsData.map((cert, idx) => (
              <div
                key={idx}
                className="p-5 lg:p-6 max-lg:rounded-lg border max-lg:border-white/[0.08] lg:border-0 lg:border-r lg:border-b lg:border-white/[0.08] bg-[#101216]/75 lg:bg-[#101216]/50 hover:bg-[#101216] transition-colors flex flex-col justify-between gap-4 lg:gap-6"
              >
                <div className="flex items-center justify-between text-[11px] font-mono">
                  <span className="text-[#637CFF] uppercase tracking-wider">
                    {cert.badge}
                  </span>
                  <span className="text-[#5A6270]">{cert.date}</span>
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-[#F2F4F8] leading-snug mb-1.5">
                    {cert.title}
                  </h4>
                  <p className="text-xs text-[#9DA5B4]">{cert.issuer}</p>
                </div>
              </div>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
