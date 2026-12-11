import React from 'react';

export default function SkillsEnvironment() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden bg-[#08090B]/70"
    >
      {/* Dual-Density Technical Blueprint Grid */}
      <div
        className="absolute inset-0 blueprint-grid opacity-80"
        style={{
          maskImage:
            'linear-gradient(to bottom, transparent 0%, black 12%, black 88%, transparent 100%)',
          WebkitMaskImage:
            'linear-gradient(to bottom, transparent 0%, black 12%, black 88%, transparent 100%)',
        }}
      />

      {/* Technical Schematic Connection Lines & Crosshairs */}
      <svg
        viewBox="0 0 1200 700"
        className="absolute inset-0 w-full h-full opacity-55"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Schematic Routing Path */}
        <path
          d="M 80 140 H 320 L 360 180 V 420 L 400 460 H 920"
          stroke="rgba(99, 124, 255, 0.16)"
          strokeWidth="1"
        />
        <path
          d="M 1120 110 H 840 L 800 150 V 310"
          stroke="rgba(255, 255, 255, 0.05)"
          strokeWidth="1"
          strokeDasharray="4 6"
        />

        {/* Blueprint Node Crosshairs */}
        {[
          [320, 140],
          [360, 420],
          [840, 110],
          [920, 460],
        ].map(([cx, cy], i) => (
          <g key={i}>
            <line
              x1={cx - 6}
              y1={cy}
              x2={cx + 6}
              y2={cy}
              stroke="rgba(99, 124, 255, 0.45)"
              strokeWidth="1"
            />
            <line
              x1={cx}
              y1={cy - 6}
              x2={cx}
              y2={cy + 6}
              stroke="rgba(99, 124, 255, 0.45)"
              strokeWidth="1"
            />
          </g>
        ))}
      </svg>

      {/* Subtle Blueprint Coordinate Labels */}
      <div className="hidden lg:block absolute top-8 right-10 text-[10px] font-mono tracking-widest text-[#5A6270]/70">
        BLUEPRINT // SEC.02 — SCALE 1:1
      </div>
      <div className="hidden lg:block absolute bottom-8 left-10 text-[10px] font-mono tracking-widest text-[#5A6270]/70">
        AXES [X:024 / Y:120]
      </div>
    </div>
  );
}
