import React from 'react';

export default function GlobalEnvironment() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Layer 1 & 3: Base Midnight + Subtle Architectural Grid */}
      <div className="absolute inset-0 bg-[#08090B]" />
      <div className="absolute inset-0 architectural-grid opacity-60" />

      {/* Layer 3b: Full-height Vertical Column Guide Rails */}
      <div className="max-w-7xl mx-auto h-full px-5 sm:px-8 relative">
        <div className="absolute inset-y-0 left-5 sm:left-8 w-px bg-white/[0.035]" />
        <div className="hidden lg:block absolute inset-y-0 left-1/3 w-px bg-white/[0.02]" />
        <div className="hidden lg:block absolute inset-y-0 left-2/3 w-px bg-white/[0.02]" />
        <div className="absolute inset-y-0 right-5 sm:right-8 w-px bg-white/[0.035]" />
      </div>

      {/* Layer 2: Fine Studio Film Grain / Noise Texture */}
      <svg
        className="absolute inset-0 w-full h-full opacity-[0.035] mix-blend-overlay"
        xmlns="http://www.w3.org/2000/svg"
      >
        <filter id="studio-noise">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.82"
            numOctaves="3"
            stitchTiles="stitch"
          />
        </filter>
        <rect width="100%" height="100%" filter="url(#studio-noise)" />
      </svg>

      {/* Subtle Edge Vignette for Depth */}
      <div className="absolute inset-0 studio-vignette" />
    </div>
  );
}
