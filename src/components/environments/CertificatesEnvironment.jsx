import React from 'react';

export default function CertificatesEnvironment() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden bg-[#090B0E]/80"
    >
      {/* Subtle Top Gallery Light */}
      <div
        className="absolute top-0 right-[12%] w-[640px] h-[360px]"
        style={{
          background:
            'radial-gradient(ellipse at top, rgba(99, 124, 255, 0.055) 0%, transparent 70%)',
        }}
      />

      {/* Ghosted Archival Watermark */}
      <div className="absolute top-12 right-[-2%] sm:right-[3%] font-display font-bold text-[clamp(4rem,12vw,10rem)] leading-none tracking-tighter text-white/[0.016] uppercase select-none">
        Archive
      </div>

      {/* Fine Archival Framing Lines */}
      <div className="hidden lg:block absolute top-28 bottom-20 left-12 w-px bg-white/[0.025]" />
    </div>
  );
}
