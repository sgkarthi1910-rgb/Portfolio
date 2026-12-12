import React from 'react';
import { motion } from 'framer-motion';

const MARQUEE_ITEMS = [
  'IDEAS INTO ENGINEERED REALITY',
  'DIGITAL SPACE / 001',
  'CODE / STRUCTURE / EXPERIMENT',
  'SYSTEMS ARCHITECTURE',
  'AI & DATA SCIENCE',
  'MODULAR SOFTWARE',
];

export default function EditorialBanner() {
  return (
    <section
      aria-label="Editorial Manifesto Banner"
      className="relative bg-[#080808] text-[#FFFFFF] overflow-hidden"
    >
      {/* Subtle Restrained Moving Detail */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-1/2 -translate-y-1/2 w-[360px] h-[360px] sm:w-[480px] sm:h-[480px] opacity-35"
      >
        <svg viewBox="0 0 400 400" className="w-full h-full animate-slow-orbit" fill="none">
          <circle
            cx="200"
            cy="200"
            r="175"
            stroke="rgba(255,255,255,0.14)"
            strokeWidth="1"
            strokeDasharray="4 12"
          />
          <circle cx="200" cy="25" r="2.5" fill="#D2FF00" />
        </svg>
      </div>

      {/* Main Asymmetric Editorial Composition */}
      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 pt-14 pb-12 sm:pt-20 sm:pb-16 lg:pt-24 lg:pb-20">
        {/* Top Technical Annotations */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-6 mb-8 sm:mb-12 border-b border-white/[0.12] text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.22em] text-[#A0A0A0]">
          <div className="flex items-center gap-2.5">
            <span className="w-2 h-2 rounded-full border border-[#D2FF00]" aria-hidden="true" />
            <span className="text-[#FFFFFF]">DIGITAL SPACE / 001</span>
          </div>
          <span className="text-[#A0A0A0]">CODE / STRUCTURE / EXPERIMENT</span>
        </div>

        {/* Asymmetric Headline + Supporting Text */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end text-left">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-8"
          >
            <h2 className="font-display font-bold uppercase tracking-[-0.045em] leading-[0.88] text-[clamp(2.35rem,7.4vw,6.25rem)] text-[#FFFFFF]">
              <span className="block">Ideas Into</span>
              <span className="block sm:pl-[6%]">
                Engineered{' '}
                <span className="text-[#D2FF00]">Reality.</span>
              </span>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-4 lg:pb-2"
          >
            <div className="border-l-2 border-[#D2FF00] pl-4">
              <p className="text-sm sm:text-base text-[#A0A0A0] leading-relaxed font-light">
                Exploring technology. Building systems. Creating meaningful digital experiences through code.
              </p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Subtle Bottom Horizontal Text Marquee */}
      <div className="relative z-10 border-t border-white/[0.12] bg-[#080808] py-3 overflow-hidden select-none">
        <div className="flex w-max animate-editorial-marquee">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center shrink-0">
              {MARQUEE_ITEMS.map((item, idx) => (
                <span
                  key={`${dup}-${idx}`}
                  className="inline-flex items-center gap-6 px-5 text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.24em] text-[#A0A0A0] whitespace-nowrap"
                >
                  <span>{item}</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-[#D2FF00]/75" aria-hidden="true" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
