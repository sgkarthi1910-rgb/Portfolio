import React from 'react';

export default function ProjectsEnvironment() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden bg-[#080808]"
    >
      <div className="absolute top-10 left-[-2%] sm:left-[2%] font-display font-bold text-[clamp(4.5rem,13vw,11.5rem)] leading-none tracking-tighter text-white/[0.02] uppercase whitespace-nowrap select-none">
        Selected Work
      </div>
    </div>
  );
}
