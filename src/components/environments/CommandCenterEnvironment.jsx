import React from 'react';

export default function CommandCenterEnvironment() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden bg-[#090B0F]/85"
    >
      {/* Subtle Top-Left Workstation Ambient Glow */}
      <div
        className="absolute -top-24 -left-24 w-[620px] h-[420px]"
        style={{
          background:
            'radial-gradient(circle at center, rgba(99, 124, 255, 0.075) 0%, transparent 70%)',
        }}
      />

      {/* Ghosted Telemetry Watermark */}
      <div className="absolute top-10 right-[-2%] sm:right-[3%] font-display font-bold text-[clamp(3.75rem,11vw,9.5rem)] leading-none tracking-tighter text-white/[0.016] uppercase select-none">
        Workspace
      </div>

      {/* Subtle Horizontal & Vertical Drafting Guides */}
      <div className="hidden lg:block absolute top-0 bottom-0 left-[38%] w-px bg-white/[0.03]" />
      <div className="absolute top-24 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/[0.04] to-transparent" />
    </div>
  );
}
