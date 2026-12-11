import React from 'react';

export default function ProjectsEnvironment() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden bg-[#0A0C0F]/80"
    >
      {/* Top Studio Gallery Spotlight */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[380px]"
        style={{
          background:
            'radial-gradient(ellipse at top, rgba(99, 124, 255, 0.065) 0%, transparent 70%)',
        }}
      />

      {/* Large Ghosted Editorial Gallery Typography */}
      <div className="absolute top-10 left-[-2%] sm:left-[2%] font-display font-bold text-[clamp(4.5rem,13vw,11.5rem)] leading-none tracking-tighter text-white/[0.016] uppercase whitespace-nowrap select-none">
        Selected Work
      </div>

      {/* Subtle Alternating Horizontal Studio Banding */}
      <div
        className="absolute top-[42%] left-0 right-0 h-[420px] opacity-40"
        style={{
          background:
            'linear-gradient(180deg, transparent 0%, rgba(16, 18, 22, 0.7) 50%, transparent 100%)',
        }}
      />
    </div>
  );
}
