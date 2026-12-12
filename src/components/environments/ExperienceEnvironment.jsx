import React from 'react';

export default function ExperienceEnvironment() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden bg-[#0C0C0D]"
    >
      {/* Ghosted Timeline Year Watermark */}
      <div className="absolute top-12 right-[-2%] sm:right-[4%] font-display font-bold text-[clamp(5.5rem,15vw,13rem)] leading-none tracking-tighter text-white/[0.018] select-none">
        24—28
      </div>
    </div>
  );
}
