import React from 'react';
import { ArrowUp } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import Magnetic from './Magnetic';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-white/[0.08] bg-[#08090B] py-14">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-8 pb-10 border-b border-white/[0.08]">
          <div className="text-left space-y-2 max-w-md">
            <p className="font-display text-lg font-semibold text-[#F2F4F8]">
              {personalInfo.name}
            </p>
            <p className="text-xs font-mono text-[#9DA5B4]">
              Designed &amp; engineered with precision in {personalInfo.location}.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-8">
            <nav
              aria-label="Footer Navigation"
              className="flex flex-wrap items-center gap-5 text-xs font-mono uppercase tracking-wider text-[#9DA5B4]"
            >
              <a href="#hero" className="hover:text-[#F2F4F8] transition-colors">
                Home
              </a>
              <a href="#about" className="hover:text-[#F2F4F8] transition-colors">
                About
              </a>
              <a href="#skills" className="hover:text-[#F2F4F8] transition-colors">
                Expertise
              </a>
              <a href="#projects" className="hover:text-[#F2F4F8] transition-colors">
                Projects
              </a>
              <a href="#experience" className="hover:text-[#F2F4F8] transition-colors">
                Journey
              </a>
              <a href="#certificates" className="hover:text-[#F2F4F8] transition-colors">
                Credentials
              </a>
              <a href="#contact" className="hover:text-[#F2F4F8] transition-colors">
                Contact
              </a>
            </nav>

            <Magnetic>
              <button
                type="button"
                onClick={scrollToTop}
                aria-label="Back to top"
                className="inline-flex items-center gap-2 px-4 py-2 bg-[#101216] border border-white/[0.12] hover:border-[#637CFF] text-xs font-mono uppercase tracking-wider text-[#F2F4F8] transition-colors cursor-pointer"
              >
                <span>Top</span>
                <ArrowUp className="w-3.5 h-3.5 text-[#637CFF]" />
              </button>
            </Magnetic>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] font-mono text-[#5A6270]">
          <span>
            &copy; {new Date().getFullYear()} {personalInfo.name}. All rights reserved.
          </span>
          <span>AI &amp; DATA SCIENCE · DISCORD BOT DEVELOPMENT</span>
        </div>
      </div>
    </footer>
  );
}
