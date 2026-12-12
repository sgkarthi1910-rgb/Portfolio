import React from 'react';
import { ArrowUp } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import Magnetic from './Magnetic';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative z-10 border-t border-white/[0.12] bg-[#080808] text-[#FFFFFF] py-14">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-8 pb-10 border-b border-white/[0.1]">
          <div className="text-left space-y-2 max-w-md">
            <p className="font-display text-lg font-semibold text-[#FFFFFF]">
              {personalInfo.name}
            </p>
            <p className="text-xs font-mono text-[#A0A0A0]">
              Designed &amp; engineered with precision in {personalInfo.location}.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-8">
            <nav
              aria-label="Footer Navigation"
              className="flex flex-wrap items-center gap-5 text-xs font-mono uppercase tracking-wider text-[#A0A0A0]"
            >
              <a href="#hero" className="hover:text-[#D2FF00] transition-colors">
                Home
              </a>
              <a href="#about" className="hover:text-[#D2FF00] transition-colors">
                About
              </a>
              <a href="#skills" className="hover:text-[#D2FF00] transition-colors">
                Expertise
              </a>
              <a href="#projects" className="hover:text-[#D2FF00] transition-colors">
                Projects
              </a>
              <a href="#experience" className="hover:text-[#D2FF00] transition-colors">
                Journey
              </a>
              <a href="#certificates" className="hover:text-[#D2FF00] transition-colors">
                Credentials
              </a>
              <a href="#contact" className="hover:text-[#D2FF00] transition-colors">
                Contact
              </a>
            </nav>

            <Magnetic>
              <button
                type="button"
                onClick={scrollToTop}
                aria-label="Back to top"
                className="inline-flex items-center gap-2 px-4 py-2 bg-[#111111] border border-white/[0.15] hover:border-[#D2FF00] text-xs font-mono uppercase tracking-wider text-[#FFFFFF] transition-colors cursor-pointer"
              >
                <span>Top</span>
                <ArrowUp className="w-3.5 h-3.5 text-[#D2FF00]" />
              </button>
            </Magnetic>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] font-mono text-[#A0A0A0]/70">
          <span>
            &copy; {new Date().getFullYear()} {personalInfo.name}. All rights reserved.
          </span>
          <span>AI &amp; DATA SCIENCE · DISCORD BOT DEVELOPMENT</span>
        </div>
      </div>
    </footer>
  );
}
