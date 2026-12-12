import React, { useState, useEffect, useMemo } from 'react';
import { createPortal } from 'react-dom';
import {
  Search,
  Terminal,
  FileText,
  Mail,
  FolderGit2,
  ExternalLink,
  ArrowRight,
  User,
  Layers,
  Award,
  ShieldCheck,
} from 'lucide-react';
import { personalInfo, projectsData } from '../data/portfolioData';
import { sound } from '../utils/sound';

export default function CommandPalette({
  isOpen,
  onClose,
  onOpenTerminal,
  onOpenResume,
}) {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);

  const actions = useMemo(
    () => [
      {
        id: 'about',
        title: 'About Selva Guru Karthikeyan P',
        subtitle: 'AI & Data Science background, engineering philosophy',
        icon: User,
        category: 'Section',
        perform: () => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' }),
      },
      {
        id: 'skills',
        title: 'Technology Universe (Skills)',
        subtitle: 'Interactive constellation of languages, ML, mobile, and web tools',
        icon: Layers,
        category: 'Section',
        perform: () => document.getElementById('skills')?.scrollIntoView({ behavior: 'smooth' }),
      },
      {
        id: 'projects',
        title: 'Project Laboratory',
        subtitle: 'Explore AI models, Discord bots, desktop & mobile applications',
        icon: FolderGit2,
        category: 'Section',
        perform: () => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' }),
      },
      {
        id: 'certificates',
        title: 'Certifications & Credential Vault',
        subtitle: 'Verified certificates, credential IDs, and archive previews',
        icon: ShieldCheck,
        category: 'Section',
        perform: () =>
          document.getElementById('certificates')?.scrollIntoView({ behavior: 'smooth' }),
      },
      {
        id: 'experience',
        title: 'Professional Journey & Timeline',
        subtitle: 'Hackathons, internships, Discord bot engineering, and education',
        icon: Award,
        category: 'Section',
        perform: () =>
          document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' }),
      },
      {
        id: 'resume',
        title: 'View / Download Resume (CV)',
        subtitle: 'Open formatted resume modal with PDF & ATS print options',
        icon: FileText,
        category: 'Document',
        perform: onOpenResume,
      },
      {
        id: 'terminal',
        title: 'Open Developer CLI',
        subtitle: 'Launch interactive terminal emulator with quick commands',
        icon: Terminal,
        category: 'Workspace',
        perform: onOpenTerminal,
      },
      {
        id: 'contact',
        title: 'Contact & Direct Message',
        subtitle: `${personalInfo.email} · Send message or copy email`,
        icon: Mail,
        category: 'Contact',
        perform: () => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }),
      },
      {
        id: 'github',
        title: 'Open GitHub Profile',
        subtitle: 'github.com/sgkarthi1910-rgb',
        icon: ExternalLink,
        category: 'External',
        perform: () => window.open(personalInfo.github, '_blank', 'noopener,noreferrer'),
      },
      {
        id: 'linkedin',
        title: 'Connect on LinkedIn',
        subtitle: 'linkedin.com/in/selva-guru-karthikeyan-409a43376',
        icon: ExternalLink,
        category: 'External',
        perform: () => window.open(personalInfo.linkedin, '_blank', 'noopener,noreferrer'),
      },
      {
        id: 'discord',
        title: 'Connect on Discord',
        subtitle: 'discord.com/users/1192870797191159829',
        icon: ExternalLink,
        category: 'External',
        perform: () => window.open(personalInfo.discord, '_blank', 'noopener,noreferrer'),
      },
      ...projectsData.map((proj) => ({
        id: `proj-${proj.id}`,
        title: proj.title,
        subtitle: `${proj.badge} · ${proj.technologies.slice(0, 4).join(', ')}`,
        icon: FolderGit2,
        category: 'Project',
        perform: () => {
          document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
          window.dispatchEvent(new CustomEvent('open-project-lab', { detail: proj.id }));
        },
      })),
    ],
    [onOpenResume, onOpenTerminal]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (act) =>
        act.title.toLowerCase().includes(q) ||
        act.subtitle.toLowerCase().includes(q) ||
        act.category.toLowerCase().includes(q)
    );
  }, [actions, query]);

  useEffect(() => {
    if (!isOpen) return;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = originalOverflow;
    };
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (isOpen) {
          onClose();
        } else {
          sound.click();
          window.dispatchEvent(new CustomEvent('open-command-palette'));
        }
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const handleSelect = (act) => {
    sound.click();
    act.perform();
    onClose();
    setQuery('');
    setSelectedIndex(0);
  };

  const handleKeyNav = (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % Math.max(1, filtered.length));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex(
        (prev) => (prev - 1 + Math.max(1, filtered.length)) % Math.max(1, filtered.length)
      );
    } else if (e.key === 'Enter' && filtered[selectedIndex]) {
      e.preventDefault();
      handleSelect(filtered[selectedIndex]);
    }
  };

  if (!isOpen || typeof document === 'undefined') return null;

  return createPortal(
    <div
      className="fixed inset-0 z-[99999] flex items-start justify-center pt-16 sm:pt-24 px-4 bg-black/80 backdrop-blur-sm animate-fadeIn"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Command Palette"
    >
      <div
        className="w-full max-w-xl bg-[#0B0D11] border border-white/[0.12] shadow-2xl overflow-hidden text-left"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input Bar */}
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-white/[0.1] bg-[#131316]">
          <Search className="w-4 h-4 text-[#D2FF00] shrink-0" />
          <input
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIndex(0);
            }}
            onKeyDown={handleKeyNav}
            placeholder="Jump to section, project, resume, GitHub..."
            className="flex-1 bg-transparent text-[#EAE6DF] text-sm font-mono outline-none placeholder:text-[#62656E]"
            autoFocus
          />
          <kbd className="px-2 py-0.5 text-[10px] font-mono bg-[#0C0C0D] text-[#9A9DA6] border border-white/[0.12]">
            ESC
          </kbd>
        </div>

        {/* Results List */}
        <div className="max-h-80 overflow-y-auto p-2 space-y-1">
          {filtered.length === 0 ? (
            <div className="p-8 text-center text-[#9DA5B4] text-xs font-mono">
              No matching commands found for &quot;{query}&quot;.
            </div>
          ) : (
            filtered.map((act, idx) => {
              const Icon = act.icon;
              const isSelected = selectedIndex === idx;
              return (
                <button
                  key={act.id}
                  type="button"
                  onClick={() => handleSelect(act)}
                  onMouseEnter={() => setSelectedIndex(idx)}
                  className={`w-full flex items-center justify-between p-3 text-left cursor-pointer transition-colors border ${
                    isSelected
                      ? 'bg-[#D2FF00]/10 border-[#D2FF00]/50 text-[#EAE6DF]'
                      : 'border-transparent hover:bg-[#131316] text-[#C4C8D0]'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className={`p-2 shrink-0 ${
                        isSelected
                          ? 'bg-[#D2FF00] text-[#0C0C0D]'
                          : 'bg-[#131316] border border-white/[0.1] text-[#D2FF00]'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs sm:text-sm font-medium flex items-center gap-2">
                        <span className="truncate">{act.title}</span>
                        <span className="text-[10px] font-mono px-1.5 py-0.5 bg-[#08090B] text-[#9DA5B4] border border-white/[0.08] shrink-0">
                          {act.category}
                        </span>
                      </div>
                      <div className="text-[11px] font-mono text-[#5A6270] truncate mt-0.5">
                        {act.subtitle}
                      </div>
                    </div>
                  </div>

                  {isSelected && (
                    <ArrowRight className="w-4 h-4 text-[#D2FF00] shrink-0 ml-2" />
                  )}
                </button>
              );
            })
          )}
        </div>

        {/* Footer shortcuts helper */}
        <div className="px-4 py-2.5 bg-[#0C0C0D] border-t border-white/[0.1] flex items-center justify-between text-[11px] font-mono text-[#62656E]">
          <div className="flex items-center gap-4">
            <span>↑↓ Navigate</span>
            <span>↵ Execute</span>
          </div>
          <span className="text-[#D2FF00]">SGK // CMD PALETTE</span>
        </div>
      </div>
    </div>,
    document.body
  );
}
