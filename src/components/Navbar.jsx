import React, { useState, useEffect } from 'react';
import { FileText } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import { scrollToSection, useActiveSection } from '../utils/scrollToSection';

const NAV_LINKS = [
  { label: 'Home', href: '#hero', id: 'hero' },
  { label: 'About', href: '#about', id: 'about' },
  { label: 'Expertise', href: '#skills', id: 'skills' },
  { label: 'Projects', href: '#projects', id: 'projects' },
  { label: 'Journey', href: '#experience', id: 'experience' },
  { label: 'Credentials', href: '#certificates', id: 'certificates' },
  { label: 'Contact', href: '#contact', id: 'contact' },
];

const NAV_SECTION_IDS = NAV_LINKS.map((link) => link.id);

export default function Navbar({ onOpenResume }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useActiveSection(NAV_SECTION_IDS);

  useEffect(() => {
    const handleScroll = () => {
      const next = window.scrollY > 24;
      setIsScrolled((prev) => (prev === next ? prev : next));
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 text-[#FFFFFF] ${
        isScrolled
          ? 'bg-[#080808]/95 backdrop-blur-md border-b border-white/[0.12]'
          : 'bg-[#080808]/80 backdrop-blur-sm border-b border-white/[0.06]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="h-16 flex items-center justify-between gap-4">
          {/* Brand */}
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              setActiveSection('hero');
              scrollToSection('hero');
            }}
            className="flex items-center gap-2.5 group focus:outline-none focus-visible:ring-1 focus-visible:ring-[#D2FF00]"
          >
            <span className="font-display font-bold text-sm tracking-wider text-[#FFFFFF] group-hover:text-[#D2FF00] transition-colors">
              {personalInfo.initials}
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    setActiveSection(link.id);
                    scrollToSection(link.id);
                  }}
                  className={`relative px-3.5 py-2 text-xs font-mono uppercase tracking-wider transition-colors ${
                    isActive
                      ? 'text-[#FFFFFF]'
                      : 'text-[#A0A0A0] hover:text-[#FFFFFF]'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute bottom-0.5 left-3.5 right-3.5 h-[2px] bg-[#D2FF00]"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Desktop Utility Controls */}
          <div className="hidden lg:flex items-center gap-2">
            <button
              type="button"
              onClick={onOpenResume}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 border bg-[#111111] hover:bg-[#D2FF00] border-white/[0.16] hover:border-[#D2FF00] text-[11px] font-display font-bold uppercase tracking-wider text-[#FFFFFF] hover:text-[#080808] transition-colors cursor-pointer"
            >
              <FileText className="w-3 h-3" />
              <span>Resume</span>
            </button>
          </div>

          {/* Mobile Quick Resume */}
          <div className="lg:hidden flex items-center">
            <button
              type="button"
              onClick={onOpenResume}
              className="inline-flex items-center gap-1.5 px-3 min-h-[38px] bg-[#111111] border border-white/[0.16] hover:border-[#D2FF00] text-[11px] font-display font-bold uppercase tracking-wider text-[#FFFFFF] transition-colors cursor-pointer"
            >
              <FileText className="w-3.5 h-3.5 text-[#D2FF00]" />
              <span>Resume</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
