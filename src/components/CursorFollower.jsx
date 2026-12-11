import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function CursorFollower() {
  const [visible, setVisible] = useState(false);
  const [cursorLabel, setCursorLabel] = useState('');

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const smoothX = useSpring(mouseX, { stiffness: 320, damping: 28, mass: 0.5 });
  const smoothY = useSpring(mouseY, { stiffness: 320, damping: 28, mass: 0.5 });

  useEffect(() => {
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reducedMotion) return;

    const handleMove = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!visible) setVisible(true);

      const target = e.target?.closest?.('[data-cursor]');
      if (target) {
        setCursorLabel(target.getAttribute('data-cursor') || '');
      } else {
        setCursorLabel('');
      }
    };

    const handleLeave = () => setVisible(false);

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [mouseX, mouseY, visible]);

  if (!visible) return null;

  const hasLabel = Boolean(cursorLabel);

  return (
    <motion.div
      aria-hidden="true"
      style={{
        x: smoothX,
        y: smoothY,
        translateX: '-50%',
        translateY: '-50%',
      }}
      className="pointer-events-none fixed top-0 left-0 z-[90]"
    >
      <div
        className={`flex items-center justify-center rounded-full transition-all duration-200 ${
          hasLabel
            ? 'px-3.5 py-1.5 bg-[#637CFF] text-[#08090B] font-mono text-[10px] font-semibold tracking-widest uppercase shadow-lg shadow-[#637CFF]/20'
            : 'w-6 h-6 border border-[#637CFF]/50 bg-transparent'
        }`}
      >
        {hasLabel ? cursorLabel : null}
      </div>
    </motion.div>
  );
}
