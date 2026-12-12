import React from 'react';
import { Home, User, Layers, FolderGit2, Mail } from 'lucide-react';
import { scrollToSection, useActiveSection } from '../utils/scrollToSection';

const DOCK_ITEMS = [
  { id: 'hero', label: 'Home', icon: Home },
  { id: 'about', label: 'About', icon: User },
  { id: 'skills', label: 'Skills', icon: Layers },
  { id: 'projects', label: 'Projects', icon: FolderGit2 },
  { id: 'contact', label: 'Contact', icon: Mail },
];

const DOCK_SECTION_IDS = DOCK_ITEMS.map((item) => item.id);

export default function MobileBottomNav() {
  const [activeId, setActiveId] = useActiveSection(DOCK_SECTION_IDS);

  const jumpTo = (id) => {
    setActiveId(id);
    scrollToSection(id);
  };

  return (
    <nav
      aria-label="Mobile Navigation Dock"
      className="lg:hidden fixed bottom-3 left-3 right-3 z-40 bg-[#080808] border border-white/[0.16] shadow-2xl p-1.5"
      style={{ paddingBottom: 'max(0.375rem, env(safe-area-inset-bottom))' }}
    >
      <div className="grid grid-cols-5 gap-1 items-center">
        {DOCK_ITEMS.map((item) => {
          const Icon = item.icon;
          const active = activeId === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => jumpTo(item.id)}
              aria-label={item.label}
              aria-current={active ? 'location' : undefined}
              className={`min-h-[44px] flex flex-col items-center justify-center gap-0.5 text-[9px] font-mono uppercase tracking-wider transition-colors cursor-pointer ${
                active
                  ? 'bg-[#D2FF00] text-[#080808] font-bold'
                  : 'text-[#A0A0A0] hover:text-[#FFFFFF]'
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span className="truncate max-w-full px-0.5">{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
