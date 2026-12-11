import React from 'react';

export default function ExperienceEnvironment() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden bg-[#08090B]/75"
    >
      {/* Large Ghosted Timeline Year Watermark */}
      <div className="absolute top-12 right-[-2%] sm:right-[4%] font-display font-bold text-[clamp(5.5rem,15vw,13rem)] leading-none tracking-tighter text-white/[0.018] select-none">
        24—28
      </div>

      {/* Subtle Vertical Timeline Drafting Axis & Measurement Ticks */}
      <div className="hidden lg:block absolute top-0 bottom-0 left-[22%] w-px bg-white/[0.035]" />
      <svg
        viewBox="0 0 200 600"
        className="hidden lg:block absolute top-24 left-[22%] -translate-x-1/2 w-24 h-[480px] opacity-50"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {[60, 140, 220, 300, 380, 440].map((y, idx) => (
          <g key={y}>
            <line
              x1="88"
              y1={y}
              x2="112"
              y2={y}
              stroke={idx % 2 === 0 ? 'rgba(99,124,255,0.35)' : 'rgba(255,255,255,0.12)'}
              strokeWidth="1"
            />
          </g>
        ))}
      </svg>
    </div>
  );
}
