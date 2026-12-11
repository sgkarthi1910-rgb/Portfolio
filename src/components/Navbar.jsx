import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Command, Terminal, FileText } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

const NAV_LINKS = [
  { label: 'Home', href: '#hero', id: 'hero' },
  { label: 'About', href: '#about', id: 'about' },
  { label: 'Expertise', href: '#skills', id: 'skills' },
  { label: 'Projects', href: '#projects', id: 'projects' },
  { label: 'Journey', href: '#experience', id: 'experience' },
  { label: 'Credentials', href: '#certificates', id: 'certificates' },
  { label: 'Contact', href: '#contact', id: 'contact' },
];

export default function Navbar({ onOpenCommandPalette, onOpenTerminal, onOpenResume }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          setIsScrolled(window.scrollY > 24);
          const scrollPosition = window.scrollY + 180;
          for (let i = NAV_LINKS.length - 1; i >= 0; i--) {
            const el = document.getElementById(NAV_LINKS[i].id);
            if (el && el.offsetTop <= scrollPosition) {
              setActiveSection(NAV_LINKS[i].id);
              break;
            }
          }
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
        isScrolled || mobileMenuOpen
          ? 'bg-[#08090B]/95 backdrop-blur-md border-b border-white/[0.08]'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="h-16 flex items-center justify-between gap-4">
          {/* Brand */}
          <a
            href="#hero"
            className="flex items-center gap-2.5 group focus:outline-none focus-visible:ring-1 focus-visible:ring-[#637CFF]"
          >
            <span className="font-display font-bold text-sm tracking-wider text-[#F2F4F8] group-hover:text-[#637CFF] transition-colors">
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
                  className={`relative px-3.5 py-2 text-xs font-mono uppercase tracking-wider transition-colors ${
                    isActive
                      ? 'text-[#F2F4F8]'
                      : 'text-[#9DA5B4] hover:text-[#F2F4F8]'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute bottom-0.5 left-3.5 right-3.5 h-[1.5px] bg-[#637CFF]"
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
              onClick={onOpenCommandPalette}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 bg-[#101216] hover:bg-[#15181E] border border-white/[0.08] text-[11px] font-mono text-[#9DA5B4] hover:text-[#F2F4F8] transition-colors cursor-pointer"
              title="Quick Navigation (Ctrl+K)"
              aria-label="Open command palette"
            >
              <Command className="w-3 h-3" />
              <span>K</span>
            </button>

            <button
              type="button"
              onClick={onOpenTerminal}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 bg-[#101216] hover:bg-[#15181E] border border-white/[0.08] text-[11px] font-mono text-[#9DA5B4] hover:text-[#F2F4F8] transition-colors cursor-pointer"
              title="Open Interactive Terminal"
              aria-label="Open interactive terminal"
            >
              <Terminal className="w-3 h-3 text-[#637CFF]" />
              <span>CLI</span>
            </button>

            <button
              type="button"
              onClick={onOpenResume}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#101216] hover:bg-[#15181E] border border-white/[0.12] hover:border-[#637CFF]/60 text-[11px] font-mono uppercase tracking-wider text-[#F2F4F8] transition-colors cursor-pointer"
            >
              <FileText className="w-3 h-3 text-[#637CFF]" />
              <span>Resume</span>
            </button>
          </div>

          {/* Mobile Quick Resume + Menu Toggle */}
          <div className="lg:hidden flex items-center gap-2">
            <button
              type="button"
              onClick={onOpenResume}
              className="inline-flex items-center gap-1.5 px-3 min-h-[38px] rounded-md bg-[#101216] border border-white/[0.12] text-[11px] font-mono uppercase tracking-wider text-[#F2F4F8] active:scale-[0.98] transition-all cursor-pointer"
            >
              <FileText className="w-3.5 h-3.5 text-[#637CFF]" />
              <span>Resume</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="p-2 min-w-[40px] min-h-[40px] flex items-center justify-center rounded-md bg-[#101216] border border-white/[0.08] text-[#9DA5B4] hover:text-[#F2F4F8] transition-colors cursor-pointer"
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Smooth Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden bg-[#08090B] border-b border-white/[0.08] shadow-2xl"
          >
            <nav aria-label="Mobile Navigation" className="px-5 py-4 flex flex-col space-y-1">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <a
                    key={link.id}
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      setMobileMenuOpen(false);
                      const target = document.getElementById(link.id);
                      if (target) {
                        setTimeout(() => {
                          target.scrollIntoView({ behavior: 'smooth' });
                        }, 60);
                      }
                    }}
                    className={`min-h-[44px] px-3.5 rounded-md flex items-center justify-between text-xs font-mono uppercase tracking-wider transition-colors ${
                      isActive
                        ? 'bg-[#101216] text-[#F2F4F8] border-l-2 border-[#637CFF]'
                        : 'text-[#9DA5B4] hover:text-[#F2F4F8] active:bg-[#101216]/60'
                    }`}
                  >
                    <span>{link.label}</span>
                    {isActive && <span className="w-1.5 h-1.5 rounded-full bg-[#637CFF]" />}
                  </a>
                );
              })}
              <div className="pt-3 mt-2 border-t border-white/[0.08] grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenTerminal?.();
                  }}
                  className="min-h-[44px] rounded-md inline-flex items-center justify-center gap-1.5 px-3 bg-[#101216] border border-white/[0.08] text-xs font-mono text-[#F2F4F8] cursor-pointer"
                >
                  <Terminal className="w-3.5 h-3.5 text-[#637CFF]" />
                  <span>CLI</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenResume?.();
                  }}
                  className="min-h-[44px] rounded-md inline-flex items-center justify-center gap-1.5 px-3 bg-[#637CFF] text-[#08090B] text-xs font-mono font-semibold uppercase tracking-wider cursor-pointer"
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>Resume</span>
                </button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
