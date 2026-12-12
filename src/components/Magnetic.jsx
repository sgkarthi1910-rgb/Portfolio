import React, { useEffect, useRef } from 'react';

export default function Magnetic({ children, strength = 0.22, className = '' }) {
  const ref = useRef(null);
  const enabledRef = useRef(false);
  const rafRef = useRef(null);

  useEffect(() => {
    const coarse = window.matchMedia('(pointer: coarse)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    enabledRef.current = !coarse && !reduced;

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const handleMouseMove = (e) => {
    if (!enabledRef.current || !ref.current) return;
    const clientX = e.clientX;
    const clientY = e.clientY;

    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      if (!ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      const x = (clientX - (rect.left + rect.width / 2)) * strength;
      const y = (clientY - (rect.top + rect.height / 2)) * strength;
      ref.current.style.transition = 'transform 0.12s ease-out';
      ref.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    });
  };

  const handleMouseLeave = () => {
    if (!ref.current) return;
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    ref.current.style.transition = 'transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)';
    ref.current.style.transform = 'translate3d(0px, 0px, 0)';
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`inline-block ${className}`}
    >
      {children}
    </div>
  );
}
