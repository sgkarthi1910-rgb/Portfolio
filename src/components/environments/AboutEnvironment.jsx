import React from 'react';

export default function AboutEnvironment() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden bg-[#0A0C0F]/65"
    >
      {/* Large Editorial Typographic Watermark */}
      <div className="absolute -top-6 right-[-2%] sm:right-[4%] font-display font-bold text-[clamp(8rem,18vw,16rem)] leading-none tracking-tighter text-white/[0.018] select-none">
        01
      </div>

      {/* Subtle Drafting Geometric Composition on Left */}
      <svg
        viewBox="0 0 420 420"
        className="absolute -left-24 bottom-8 w-[340px] h-[340px] sm:w-[420px] sm:h-[420px] opacity-60"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect
          x="40"
          y="40"
          width="240"
          height="240"
          stroke="rgba(255,255,255,0.045)"
          strokeWidth="1"
        />
        <rect
          x="90"
          y="90"
          width="240"
          height="240"
          stroke="rgba(99,124,255,0.12)"
          strokeWidth="1"
        />
        <line
          x1="40"
          y1="40"
          x2="330"
          y2="330"
          stroke="rgba(255,255,255,0.035)"
          strokeWidth="1"
        />
        <circle
          cx="210"
          cy="210"
          r="6"
          stroke="rgba(99,124,255,0.35)"
          strokeWidth="1"
        />
      </svg>

      {/* Subtle Editorial Horizontal Hairline Accent */}
      <div className="absolute top-1/2 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/[0.04] to-transparent" />
    </div>
  );
}
