import React from 'react';
import { personalInfo, educationData } from '../data/portfolioData';
import AnimatedSection from './AnimatedSection';
import AboutEnvironment from './environments/AboutEnvironment';

export default function About() {
  const edu = educationData[0];

  return (
    <section id="about" className="relative py-16 sm:py-20 lg:py-32 border-b border-white/[0.08] overflow-hidden">
      <AboutEnvironment />
      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Editorial Statement + Metadata */}
          <AnimatedSection className="lg:col-span-5 text-left space-y-10">
            <div>
              <p className="text-xs font-mono uppercase tracking-widest text-[#637CFF] mb-4">
                01 / About
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#F2F4F8] leading-[1.15] tracking-tight">
                Engineering intelligent systems with a designer&apos;s eye for clarity.
              </h2>
            </div>

            {/* Editorial Metadata Table */}
            <dl className="border-t border-white/[0.08] text-xs max-lg:border max-lg:rounded-lg max-lg:bg-[#101216]/80 max-lg:px-4">
              <div className="py-3.5 border-b border-white/[0.08] flex max-sm:flex-col max-sm:items-start max-sm:gap-1 items-center justify-between gap-4">
                <dt className="font-mono uppercase tracking-wider text-[#5A6270]">Base</dt>
                <dd className="text-[#F2F4F8] font-medium">{personalInfo.location}</dd>
              </div>
              <div className="py-3.5 border-b border-white/[0.08] flex max-sm:flex-col max-sm:items-start max-sm:gap-1 items-center justify-between gap-4">
                <dt className="font-mono uppercase tracking-wider text-[#5A6270]">Timezone</dt>
                <dd className="font-mono text-[#9DA5B4]">{personalInfo.timezone}</dd>
              </div>
              {edu && (
                <div className="py-3.5 border-b border-white/[0.08] flex max-sm:flex-col max-sm:items-start max-sm:gap-1 items-center justify-between gap-4">
                  <dt className="font-mono uppercase tracking-wider text-[#5A6270]">Degree</dt>
                  <dd className="text-[#F2F4F8] sm:text-right">B.Tech AI &amp; Data Science ({edu.period})</dd>
                </div>
              )}
              <div className="py-3.5 lg:border-b border-white/[0.08] flex max-sm:flex-col max-sm:items-start max-sm:gap-1 items-center justify-between gap-4">
                <dt className="font-mono uppercase tracking-wider text-[#5A6270]">Focus</dt>
                <dd className="text-[#637CFF] font-mono">AI &amp; ML · Discord Bots · Mobile &amp; Web</dd>
              </div>
            </dl>
          </AnimatedSection>

          {/* Right Column: Authentic Narrative + Approach & Goals */}
          <AnimatedSection delay={0.08} className="lg:col-span-7 text-left space-y-8">
            <div className="space-y-5 text-base sm:text-[17px] text-[#D1D5DB] leading-[1.75] font-light">
              {personalInfo.bio.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 lg:gap-8 pt-6 lg:pt-8 border-t border-white/[0.08]">
              <div className="max-lg:p-4 max-lg:rounded-lg max-lg:bg-[#101216]/75 max-lg:border max-lg:border-white/[0.08]">
                <h3 className="text-xs font-mono uppercase tracking-widest text-[#637CFF] mb-2.5">
                  Approach
                </h3>
                <p className="text-sm text-[#9DA5B4] leading-relaxed">
                  {personalInfo.approach}
                </p>
              </div>
              <div className="max-lg:p-4 max-lg:rounded-lg max-lg:bg-[#101216]/75 max-lg:border max-lg:border-white/[0.08]">
                <h3 className="text-xs font-mono uppercase tracking-widest text-[#637CFF] mb-2.5">
                  Direction
                </h3>
                <p className="text-sm text-[#9DA5B4] leading-relaxed">
                  {personalInfo.goals}
                </p>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
