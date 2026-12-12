import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import HeroEnvironment from './environments/HeroEnvironment';

export default function Hero() {
  const parallaxRef = useRef(null);
  const reducedMotionRef = useRef(false);
  const rafRef = useRef(null);

  useEffect(() => {
    reducedMotionRef.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const handleMouseMove = (e) => {
    if (!parallaxRef.current || reducedMotionRef.current) return;
    const nx = (e.clientX / window.innerWidth - 0.5) * 2;
    const ny = (e.clientY / window.innerHeight - 0.5) * 2;

    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      if (!parallaxRef.current) return;
      parallaxRef.current.style.transform = `translate3d(${nx * -16}px, ${ny * -12}px, 0)`;
    });
  };

  return (
    <section
      id="hero"
      onMouseMove={handleMouseMove}
      className="relative min-h-[100svh] lg:min-h-[94svh] flex flex-col justify-between pt-20 pb-24 sm:pt-28 sm:pb-24 lg:pt-32 lg:pb-16 bg-[#080808] text-[#FFFFFF] overflow-hidden"
    >
      <HeroEnvironment parallaxRef={parallaxRef} />

      {/* Top Location & Degree Tag */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-5 sm:px-8 pt-2">
        <div className="flex items-center justify-between gap-3 pb-4 sm:pb-6 text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.14em] sm:tracking-[0.18em] text-[#A0A0A0]">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="px-1.5 sm:px-2 py-0.5 bg-[#D2FF00] text-[#080808] font-bold shrink-0">
              00
            </span>
            <span className="truncate">Tamil Nadu, India</span>
          </div>

          <span className="inline-block px-2.5 sm:px-3 py-1 bg-[#D2FF00] text-[#080808] font-semibold -rotate-2 select-none shrink-0 text-[10px] sm:text-[11px]">
            AI &amp; DS · 2024–2028
          </span>
        </div>
      </div>

      {/* Asymmetric Editorial Hero Composition */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-5 sm:px-8 my-auto py-6 sm:py-12 lg:py-14">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end text-left"
        >
          {/* Left 8 Cols: Commanding 2-Line Serif Name + Bio + Primary CTA */}
          <div className="lg:col-span-8 space-y-6 sm:space-y-7">
            <div className="flex items-start gap-5">
              <div
                aria-hidden="true"
                style={{
                  writingMode: 'vertical-rl',
                  transform: 'rotate(180deg)',
                }}
                className="hidden xl:flex items-center gap-3 pt-2 text-[10px] font-mono uppercase tracking-[0.28em] text-[#A0A0A0]/70 select-none shrink-0"
              >
                <span>FOLIO // 00</span>
                <span className="w-px h-10 bg-white/[0.2]" />
                <span className="text-[#D2FF00]">SGK—2028</span>
              </div>

              <h1 className="font-serif-editorial text-[clamp(2.55rem,10.5vw,6.25rem)] lg:text-[clamp(2.85rem,6.6vw,6.25rem)] leading-[0.92] tracking-[-0.03em] font-normal text-[#FFFFFF] max-w-full">
                <span className="block">Selva Guru</span>
                <span className="block sm:pl-[3%] whitespace-nowrap">
                  <span className="relative inline-block">
                    Karthikeyan
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 320 18"
                      fill="none"
                      className="absolute -bottom-1.5 left-0 w-full h-2.5 sm:h-4 text-[#D2FF00]"
                      preserveAspectRatio="none"
                    >
                      <path
                        d="M3 13C78 5 215 3 317 11"
                        stroke="currentColor"
                        strokeWidth="3.2"
                        strokeLinecap="round"
                      />
                    </svg>
                  </span>{' '}
                  <span className="italic text-[#D2FF00]">P.</span>
                </span>
              </h1>
            </div>

            <p className="text-[15px] sm:text-xl text-[#A0A0A0] leading-relaxed max-w-2xl font-normal">
              I&apos;m an AI &amp; Data Science student building things that actually ship—from a 600-command Discord server bot in Python and a Scikit-Learn wine-quality classifier to Krishi AgroAssist, a multilingual React Native app for farmers.
            </p>

            {/* Primary CTA (Full-width on small mobile, inline on sm+) */}
            <div className="font-display pt-1">
              <a
                href="#projects"
                data-cursor="OPEN"
                className="group w-full sm:w-auto min-h-[46px] inline-flex items-center justify-center gap-2.5 px-6 py-3 bg-[#D2FF00] hover:bg-[#E0FF4D] text-[#080808] text-xs font-bold uppercase tracking-wider transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D2FF00]"
              >
                <span>See selected work</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </a>
            </div>
          </div>

          {/* Right 4 Cols: Open Colophon Merged with Background */}
          <aside className="lg:col-span-4 lg:pb-2 space-y-5 max-lg:pt-5 max-lg:border-t max-lg:border-white/[0.14] lg:border-l lg:border-white/[0.14] lg:pl-8">
            <div className="space-y-1.5">
              <p className="font-display text-xs font-bold uppercase tracking-wider text-[#D2FF00]">
                Currently building with
              </p>
              <p className="text-xs sm:text-sm text-[#CCCCCC] leading-relaxed">
                Python (discord.py, Scikit-Learn), Flutter, React Native, TypeScript, and clean interface systems.
              </p>
            </div>

            <div className="font-mono pt-3.5 border-t border-white/[0.12] flex flex-wrap gap-x-5 gap-y-2 text-xs font-medium text-[#FFFFFF]">
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noreferrer"
                className="underline decoration-white/30 hover:text-[#D2FF00] hover:decoration-[#D2FF00] underline-offset-4 transition-colors"
              >
                GitHub
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noreferrer"
                className="underline decoration-white/30 hover:text-[#D2FF00] hover:decoration-[#D2FF00] underline-offset-4 transition-colors"
              >
                LinkedIn
              </a>
              <a
                href={personalInfo.discord}
                target="_blank"
                rel="noreferrer"
                className="underline decoration-white/30 hover:text-[#D2FF00] hover:decoration-[#D2FF00] underline-offset-4 transition-colors"
              >
                Discord
              </a>
              <a
                href={`mailto:${personalInfo.email}`}
                className="underline decoration-white/30 hover:text-[#D2FF00] hover:decoration-[#D2FF00] underline-offset-4 transition-colors"
              >
                Email
              </a>
            </div>
          </aside>
        </motion.div>
      </div>

      {/* Bottom Anchor (hidden on mobile where MobileBottomNav docks) */}
      <div className="hidden lg:flex relative z-10 max-w-7xl w-full mx-auto px-5 sm:px-8 items-center justify-between text-[11px] font-mono uppercase tracking-wider text-[#A0A0A0]">
        <a
          href="#about"
          className="inline-flex items-center gap-2 hover:text-[#D2FF00] transition-colors"
        >
          <span className="w-4 h-[2px] bg-[#D2FF00]" aria-hidden="true" />
          <span>Read more below ↓</span>
        </a>
        <span className="text-[#A0A0A0]/75">{personalInfo.status}</span>
      </div>
    </section>
  );
}
