import React from 'react';

export default function ContactEnvironment() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden bg-[#0A0C10]/85"
    >
      {/* Restrained Accent Rim-Light Behind Closing Headline */}
      <div
        className="absolute -bottom-32 -left-24 w-[760px] h-[540px]"
        style={{
          background:
            'radial-gradient(circle at center, rgba(99, 124, 255, 0.085) 0%, rgba(99, 124, 255, 0.02) 45%, transparent 72%)',
        }}
      />

      {/* Large Abstract Geometric Arcs & Horizon Composition */}
      <svg
        viewBox="0 0 800 600"
        className="absolute right-[-10%] top-[-8%] w-[620px] h-[480px] sm:w-[820px] sm:h-[620px] opacity-65"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle
          cx="520"
          cy="220"
          r="260"
          stroke="rgba(255,255,255,0.045)"
          strokeWidth="1"
        />
        <circle
          cx="520"
          cy="220"
          r="180"
          stroke="rgba(99,124,255,0.16)"
          strokeWidth="1"
          strokeDasharray="4 8"
        />
        <line
          x1="120"
          y1="220"
          x2="780"
          y2="220"
          stroke="rgba(255,255,255,0.04)"
          strokeWidth="1"
        />
        <line
          x1="520"
          y1="0"
          x2="520"
          y2="520"
          stroke="rgba(255,255,255,0.04)"
          strokeWidth="1"
        />
      </svg>
    </div>
  );
}
