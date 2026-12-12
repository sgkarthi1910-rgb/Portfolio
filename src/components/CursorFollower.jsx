import React, { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function CursorFollower() {
  const [visible, setVisible] = useState(false);
  const [cursorLabel, setCursorLabel] = useState('');
  const [isInteractive, setIsInteractive] = useState(false);
  const visibleRef = useRef(false);
  const labelRef = useRef('');
  const interactiveRef = useRef(false);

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
      if (!visibleRef.current) {
        visibleRef.current = true;
        setVisible(true);
      }
    };

    const handleOver = (e) => {
      const labeled = e.target?.closest?.('[data-cursor]');
      const nextLabel = labeled ? labeled.getAttribute('data-cursor') || '' : '';
      if (nextLabel !== labelRef.current) {
        labelRef.current = nextLabel;
        setCursorLabel(nextLabel);
      }

      const clickable = Boolean(e.target?.closest?.('a, button, [role="button"], [data-cursor]'));
      if (clickable !== interactiveRef.current) {
        interactiveRef.current = clickable;
        setIsInteractive(clickable);
      }
    };

    const handleLeave = () => {
      visibleRef.current = false;
      setVisible(false);
      if (labelRef.current !== '') {
        labelRef.current = '';
        setCursorLabel('');
      }
      if (interactiveRef.current) {
        interactiveRef.current = false;
        setIsInteractive(false);
      }
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseover', handleOver, { passive: true });
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseover', handleOver);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [mouseX, mouseY]);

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
        className={`flex items-center justify-center rounded-full transition-[transform,opacity,background-color,border-color] duration-200 ${
          hasLabel
            ? 'px-3.5 py-1.5 bg-[#D2FF00] text-[#0C0C0D] font-mono text-[10px] font-semibold tracking-widest uppercase shadow-lg shadow-[#D2FF00]/20 scale-100'
            : isInteractive
            ? 'w-6 h-6 border border-[#D2FF00] bg-[#D2FF00]/15 scale-150'
            : 'w-6 h-6 border border-[#D2FF00]/75 bg-transparent scale-100'
        }`}
      >
        {hasLabel ? cursorLabel : null}
      </div>
    </motion.div>
  );
}
