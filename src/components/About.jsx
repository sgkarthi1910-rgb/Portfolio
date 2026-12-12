import React from 'react';
import { personalInfo, educationData } from '../data/portfolioData';
import AnimatedSection from './AnimatedSection';

export default function About() {
  const edu = educationData[0];

  return (
    <section
      id="about"
      className="relative py-20 sm:py-28 lg:py-36 bg-[#F3F3F0] text-[#111111] overflow-hidden"
    >
      {/* Oversized Cropped Watermark Index */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-10 right-[-4%] font-display font-bold text-[clamp(10rem,24vw,22rem)] leading-none tracking-tighter text-[#111111]/[0.04] select-none"
      >
        01
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
        {/* Top Section Index Bar */}
        <AnimatedSection className="flex items-baseline justify-between gap-4 pb-8 mb-12 lg:mb-16 border-b border-[#111111]/15 text-left">
          <div className="flex items-baseline gap-4">
            <span className="px-2 py-1 bg-[#D2FF00] text-[#111111] font-display text-2xl sm:text-3xl font-bold leading-none">
              01
            </span>
            <span className="text-xs font-mono uppercase tracking-[0.22em] text-[#555555]">
              Profile &amp; Engineering Architecture
            </span>
          </div>
          <span className="hidden sm:inline text-[11px] font-mono uppercase tracking-widest text-[#555555]">
            SPECIFICATION // SGK
          </span>
        </AnimatedSection>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column */}
          <AnimatedSection className="lg:col-span-5 text-left space-y-10">
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-[#111111] leading-[1.06] tracking-tight">
              Engineering intelligent systems{' '}
              <span className="font-light text-[#555555]">
                with architectural clarity.
              </span>
            </h2>

            <dl className="border-t border-[#111111]/20 text-xs">
              <div className="py-3.5 border-b border-[#111111]/12 flex max-sm:flex-col max-sm:items-start max-sm:gap-1 items-center justify-between gap-4">
                <dt className="font-mono uppercase tracking-wider text-[#555555]">
                  01.1 / Base
                </dt>
                <dd className="text-[#111111] font-semibold">{personalInfo.location}</dd>
              </div>
              <div className="py-3.5 border-b border-[#111111]/12 flex max-sm:flex-col max-sm:items-start max-sm:gap-1 items-center justify-between gap-4">
                <dt className="font-mono uppercase tracking-wider text-[#555555]">
                  01.2 / Timezone
                </dt>
                <dd className="font-mono text-[#555555]">{personalInfo.timezone}</dd>
              </div>
              {edu && (
                <div className="py-3.5 border-b border-[#111111]/12 flex max-sm:flex-col max-sm:items-start max-sm:gap-1 items-center justify-between gap-4">
                  <dt className="font-mono uppercase tracking-wider text-[#555555]">
                    01.3 / Degree
                  </dt>
                  <dd className="text-[#111111] font-medium sm:text-right">
                    B.Tech AI &amp; Data Science ({edu.period})
                  </dd>
                </div>
              )}
              <div className="py-3.5 border-b border-[#111111]/20 flex max-sm:flex-col max-sm:items-start max-sm:gap-1 items-center justify-between gap-4">
                <dt className="font-mono uppercase tracking-wider text-[#555555]">
                  01.4 / Focus
                </dt>
                <dd className="px-2 py-0.5 bg-[#D2FF00] text-[#111111] font-mono font-semibold">
                  AI &amp; ML · Discord Bots · Mobile &amp; Web
                </dd>
              </div>
            </dl>
          </AnimatedSection>

          {/* Right Column */}
          <AnimatedSection delay={0.08} className="lg:col-span-7 text-left space-y-10">
            <div className="space-y-6">
              {personalInfo.bio.map((paragraph, idx) => (
                <div
                  key={idx}
                  className="grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4 items-baseline"
                >
                  <span className="sm:col-span-2 text-[11px] font-mono font-semibold text-[#111111]">
                    <span className="px-1 bg-[#D2FF00]">¶ 0{idx + 1}</span>
                  </span>
                  <p className="sm:col-span-10 text-base sm:text-[17px] text-[#111111]/85 leading-[1.78] font-normal">
                    {paragraph}
                  </p>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8 pt-8 border-t border-[#111111]/15">
              <div className="space-y-2.5 border-l-2 border-[#111111] pl-4">
                <h3 className="text-[11px] font-mono font-semibold uppercase tracking-widest text-[#111111]">
                  <span className="px-1 py-0.5 bg-[#D2FF00] mr-1.5">01.A</span>
                  Methodology
                </h3>
                <p className="text-sm text-[#555555] leading-relaxed">
                  {personalInfo.approach}
                </p>
              </div>
              <div className="space-y-2.5 border-l-2 border-[#111111] pl-4">
                <h3 className="text-[11px] font-mono font-semibold uppercase tracking-widest text-[#111111]">
                  <span className="px-1 py-0.5 bg-[#D2FF00] mr-1.5">01.B</span>
                  Trajectory
                </h3>
                <p className="text-sm text-[#555555] leading-relaxed">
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
