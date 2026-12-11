import React from 'react';

export default function HeroEnvironment() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
    >
      {/* Restrained Directional Studio Key-Light (Upper Right) */}
      <div
        className="absolute -top-32 right-[-10%] w-[780px] h-[680px]"
        style={{
          background:
            'radial-gradient(circle at center, rgba(99, 124, 255, 0.095) 0%, rgba(99, 124, 255, 0.025) 42%, transparent 72%)',
        }}
      />

      {/* Subtle Secondary Counter-Light (Bottom Left) */}
      <div
        className="absolute bottom-[-20%] left-[-10%] w-[560px] h-[560px]"
        style={{
          background:
            'radial-gradient(circle at center, rgba(255, 255, 255, 0.025) 0%, transparent 65%)',
        }}
      />

      {/* Asymmetric Architectural & 3D-Inspired Perspective Wireframe */}
      <div className="absolute top-[6%] right-[-6%] sm:right-[2%] w-[480px] h-[480px] sm:w-[680px] sm:h-[680px] opacity-80">
        <svg
          viewBox="0 0 600 600"
          className="w-full h-full"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Outer Slow-Rotating Precision Ring */}
          <g
            className="animate-slow-orbit"
            style={{ transformOrigin: '300px 300px' }}
          >
            <circle
              cx="300"
              cy="300"
              r="250"
              stroke="rgba(255,255,255,0.055)"
              strokeWidth="1"
              strokeDasharray="4 10"
            />
            <circle cx="300" cy="50" r="2.5" fill="#637CFF" fillOpacity="0.6" />
            <circle cx="550" cy="300" r="2" fill="rgba(255,255,255,0.35)" />
          </g>

          {/* Static Concentric Architectural Arcs */}
          <circle
            cx="300"
            cy="300"
            r="195"
            stroke="rgba(255,255,255,0.045)"
            strokeWidth="1"
          />
          <path
            d="M 155 155 A 205 205 0 0 1 445 155"
            stroke="rgba(99,124,255,0.22)"
            strokeWidth="1"
          />

          {/* Isometric / Perspective 3D Wireframe Planes */}
          <g className="animate-slow-drift">
            <polygon
              points="300,130 445,215 300,300 155,215"
              stroke="rgba(255,255,255,0.075)"
              strokeWidth="1"
            />
            <polygon
              points="300,190 415,257 300,324 185,257"
              stroke="rgba(99,124,255,0.22)"
              strokeWidth="1"
            />
            <polygon
              points="300,250 385,300 300,350 215,300"
              stroke="rgba(255,255,255,0.055)"
              strokeWidth="1"
            />
            {/* Connecting Vertical Edges */}
            <line
              x1="300"
              y1="130"
              x2="300"
              y2="350"
              stroke="rgba(255,255,255,0.05)"
              strokeWidth="1"
            />
            <line
              x1="155"
              y1="215"
              x2="215"
              y2="300"
              stroke="rgba(255,255,255,0.04)"
              strokeWidth="1"
            />
            <line
              x1="445"
              y1="215"
              x2="385"
              y2="300"
              stroke="rgba(255,255,255,0.04)"
              strokeWidth="1"
            />
          </g>

          {/* Fine Coordinate Crosshairs */}
          <line
            x1="40"
            y1="300"
            x2="560"
            y2="300"
            stroke="rgba(255,255,255,0.03)"
            strokeWidth="1"
          />
          <line
            x1="300"
            y1="40"
            x2="300"
            y2="560"
            stroke="rgba(255,255,255,0.03)"
            strokeWidth="1"
          />
        </svg>
      </div>

      {/* Fine Right-Edge Measurement Ruler Ticks (Desktop) */}
      <div className="hidden xl:flex flex-col justify-between items-end absolute right-6 top-32 bottom-24 w-8 text-[9px] font-mono text-[#5A6270]/60 select-none">
        {['00', '20', '40', '60', '80', '100'].map((mark) => (
          <div key={mark} className="flex items-center gap-1.5">
            <span>{mark}</span>
            <span className="w-2.5 h-px bg-white/[0.12]" />
          </div>
        ))}
      </div>
    </div>
  );
}
