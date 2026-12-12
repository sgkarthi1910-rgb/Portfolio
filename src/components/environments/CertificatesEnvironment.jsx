import React from 'react';

export default function CertificatesEnvironment() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden bg-[#080808]"
    >
      <div className="absolute top-12 right-[-2%] sm:right-[3%] font-display font-bold text-[clamp(4rem,12vw,10rem)] leading-none tracking-tighter text-white/[0.02] uppercase select-none">
        Archive
      </div>
    </div>
  );
}
