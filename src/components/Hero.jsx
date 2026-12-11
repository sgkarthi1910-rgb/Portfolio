import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight, ArrowDown, Mail } from 'lucide-react';
import { GithubIcon, LinkedinIcon, DiscordIcon } from './Icons';
import { personalInfo } from '../data/portfolioData';
import Magnetic from './Magnetic';
import HeroEnvironment from './environments/HeroEnvironment';

export default function Hero() {
  const visualRef = useRef(null);
  const [coords, setCoords] = useState({ x: 50, y: 50 });

  const handleVisualMove = (e) => {
    if (!visualRef.current) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = visualRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));
    const y = Math.max(0, Math.min(100, ((e.clientY - rect.top) / rect.height) * 100));
    setCoords({ x, y });
  };

  return (
    <section
      id="hero"
      className="relative max-lg:min-h-0 max-lg:pt-20 max-lg:pb-10 lg:min-h-[100svh] flex flex-col justify-between pt-24 pb-8 border-b border-white/[0.08] overflow-hidden"
    >
      <HeroEnvironment />

      {/* Top Editorial Metadata Bar */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-5 sm:px-8 pt-4">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-white/[0.08] text-[11px] font-mono uppercase tracking-widest text-[#9DA5B4]"
        >
          <div className="flex items-center gap-2.5">
            <span className="w-2 h-2 rounded-full bg-[#637CFF]" aria-hidden="true" />
            <span>{personalInfo.status}</span>
          </div>
          <div className="flex items-center gap-6">
            <span>{personalInfo.location}</span>
            <span className="hidden sm:inline text-[#5A6270]">/</span>
            <span className="hidden sm:inline">B.TECH AI &amp; DATA SCIENCE (2024–2028)</span>
          </div>
        </motion.div>
      </div>

      {/* Main Oversized Asymmetric Typography */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-5 sm:px-8 my-auto py-6 sm:py-10 lg:py-14">
        <div className="mb-7 sm:mb-10 lg:mb-14 text-left">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
          >
            <h1 className="font-display font-bold tracking-[-0.035em] leading-[0.96] lg:leading-[0.94] text-[clamp(2.1rem,8.8vw,7.25rem)] text-[#F2F4F8] uppercase">
              <span className="block">Selva Guru</span>
              <span className="block sm:pl-[8%] text-[#F2F4F8]">
                Karthikeyan{' '}
                <span className="text-[#637CFF]">P.</span>
              </span>
            </h1>
          </motion.div>
        </div>

        {/* Asymmetric Split: Custom Geometric Identity Visual (Left) + Intro & CTA (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
          {/* Left: Custom Interactive Coordinate & Neural Grid Visual */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div
              ref={visualRef}
              onMouseMove={handleVisualMove}
              className="relative h-40 sm:h-52 lg:h-60 w-full bg-[#101216] border border-white/[0.08] max-lg:rounded-lg overflow-hidden select-none"
            >
              {/* Hairline Coordinate Crosshairs */}
              <div
                aria-hidden="true"
                className="absolute top-0 bottom-0 w-px bg-[#637CFF]/35 transition-all duration-75"
                style={{ left: `${coords.x}%` }}
              />
              <div
                aria-hidden="true"
                className="absolute left-0 right-0 h-px bg-[#637CFF]/35 transition-all duration-75"
                style={{ top: `${coords.y}%` }}
              />

              {/* Geometric SVG Composition */}
              <svg
                viewBox="0 0 400 240"
                className="w-full h-full opacity-80"
                aria-hidden="true"
              >
                <circle
                  cx="200"
                  cy="120"
                  r="74"
                  fill="none"
                  stroke="rgba(255,255,255,0.08)"
                  strokeWidth="1"
                />
                <circle
                  cx="200"
                  cy="120"
                  r="42"
                  fill="none"
                  stroke="rgba(99,124,255,0.35)"
                  strokeWidth="1"
                  strokeDasharray="3 4"
                />
                <line
                  x1="40"
                  y1="120"
                  x2="360"
                  y2="120"
                  stroke="rgba(255,255,255,0.05)"
                  strokeWidth="1"
                />
                <line
                  x1="200"
                  y1="20"
                  x2="200"
                  y2="220"
                  stroke="rgba(255,255,255,0.05)"
                  strokeWidth="1"
                />
                <rect
                  x="176"
                  y="96"
                  width="48"
                  height="48"
                  fill="none"
                  stroke="rgba(255,255,255,0.16)"
                  strokeWidth="1"
                />
              </svg>

              {/* Corner Telemetry Labels */}
              <div className="absolute top-3 left-3.5 text-[10px] font-mono text-[#9DA5B4] uppercase tracking-wider">
                SYS // AI + BOT ARCHITECTURE
              </div>
              <div className="absolute bottom-3 left-3.5 text-[10px] font-mono text-[#5A6270]">
                X:{Math.round(coords.x).toString().padStart(3, '0')} · Y:
                {Math.round(coords.y).toString().padStart(3, '0')}
              </div>
              <div className="absolute bottom-3 right-3.5 text-[10px] font-mono text-[#637CFF]">
                SGK—2028
              </div>
            </div>
          </motion.div>

          {/* Right: Editorial Intro, Magnetic CTA & Socials */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 text-left space-y-7 lg:pl-6"
          >
            <div className="space-y-3">
              <p className="text-xs font-mono uppercase tracking-widest text-[#637CFF]">
                {personalInfo.title}
              </p>
              <p className="text-lg sm:text-xl text-[#D1D5DB] leading-relaxed font-light max-w-2xl">
                {personalInfo.tagline}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center justify-between gap-5 pt-5 lg:pt-6 border-t border-white/[0.08]">
              <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-3 sm:gap-4">
                <Magnetic className="w-full sm:w-auto">
                  <a
                    href="#projects"
                    data-cursor="OPEN"
                    className="w-full sm:w-auto min-h-[44px] justify-center inline-flex items-center gap-2 px-4 sm:px-6 py-3 max-lg:rounded-md bg-[#637CFF] hover:bg-[#7D93FF] text-[#08090B] text-xs font-mono font-semibold uppercase tracking-wider transition-colors"
                  >
                    <span>Explore Projects</span>
                    <ArrowDownRight className="w-4 h-4 shrink-0" />
                  </a>
                </Magnetic>

                <a
                  href="#contact"
                  className="w-full sm:w-auto min-h-[44px] justify-center inline-flex items-center gap-2 px-4 sm:px-5 py-3 max-lg:rounded-md bg-[#101216] hover:bg-[#15181E] border border-white/[0.12] text-[#F2F4F8] text-xs font-mono uppercase tracking-wider transition-colors"
                >
                  <span>Contact</span>
                </a>
              </div>

              {/* Integrated Socials */}
              <div className="flex items-center gap-4 text-xs font-mono text-[#9DA5B4]">
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  className="hover:text-[#F2F4F8] transition-colors inline-flex items-center gap-1.5"
                >
                  <GithubIcon className="w-4 h-4" />
                  <span className="hidden sm:inline">GH</span>
                </a>
                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="hover:text-[#F2F4F8] transition-colors inline-flex items-center gap-1.5"
                >
                  <LinkedinIcon className="w-4 h-4" />
                  <span className="hidden sm:inline">IN</span>
                </a>
                <a
                  href={personalInfo.discord}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Discord"
                  className="hover:text-[#F2F4F8] transition-colors inline-flex items-center gap-1.5"
                >
                  <DiscordIcon className="w-4 h-4" />
                  <span className="hidden sm:inline">DC</span>
                </a>
                <a
                  href={`mailto:${personalInfo.email}`}
                  aria-label="Email"
                  className="hover:text-[#637CFF] transition-colors inline-flex items-center gap-1.5"
                >
                  <Mail className="w-4 h-4" />
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Scroll Indicator */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-5 sm:px-8 pt-4">
        <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-widest text-[#5A6270]">
          <a
            href="#about"
            className="inline-flex items-center gap-2 hover:text-[#F2F4F8] transition-colors"
          >
            <ArrowDown className="w-3.5 h-3.5 text-[#637CFF]" />
            <span>Scroll to explore</span>
          </a>
          <span>00 / INDEX</span>
        </div>
      </div>
    </section>
  );
}
