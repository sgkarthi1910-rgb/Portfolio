import React, { useRef, useState, useCallback } from 'react';
import { motion } from 'framer-motion';

/**
 * PopUpCard: High-performance, physics-driven pop-up card component.
 * Features:
 * - Fluid spring-driven scroll entry ("pop-up" from y: 16, scale: 0.97 -> 1.0)
 * - Ultra-smooth spring-based hover elevation and subtle 3D micro-tilt
 * - Dynamic cursor-following ambient spotlight
 * - Animated luminous border beam (Linear / Raycast / Vercel style)
 * - Stacking isolation to guarantee zero overlying/clipping with neighboring cards
 */
export default function PopUpCard({
  children,
  className = '',
  innerClassName = '',
  delay = 0,
  index = 0,
  hoverScale = 1.015,
  interactive = true,
  glowColor = 'purple' // 'purple' | 'cyan' | 'pink' | 'emerald'
}) {
  const cardRef = useRef(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });

  // Staggered calculation for organic cascade on scroll
  const computedDelay = delay || (index ? index * 0.08 : 0);

  const handleMouseMove = useCallback((e) => {
    if (!cardRef.current) return;
    if (typeof window !== 'undefined' && (window.innerWidth < 1024 || (window.matchMedia && window.matchMedia('(pointer: coarse)').matches))) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setMousePos({ x, y });

    // Subtle 3D micro-tilt
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -3.5;
    const rotateY = ((x - centerX) / centerX) * 3.5;
    setTilt({ rotateX, rotateY });
  }, []);

  const handleMouseLeave = useCallback(() => {
    setIsHovered(false);
    setTilt({ rotateX: 0, rotateY: 0 });
  }, []);

  const glowStyles = {
    purple: {
      border: 'hover:border-indigo-500/60',
      shadow: 'hover:shadow-[0_20px_45px_-12px_rgba(99,102,241,0.25)]',
      spotlight: 'rgba(99, 102, 241, 0.12)',
      beam: 'from-indigo-500 to-sky-400'
    },
    cyan: {
      border: 'hover:border-sky-400/60',
      shadow: 'hover:shadow-[0_20px_45px_-12px_rgba(56,189,248,0.25)]',
      spotlight: 'rgba(56, 189, 248, 0.12)',
      beam: 'from-sky-400 to-teal-400'
    },
    pink: {
      border: 'hover:border-violet-500/60',
      shadow: 'hover:shadow-[0_20px_45px_-12px_rgba(139,92,246,0.25)]',
      spotlight: 'rgba(139, 92, 246, 0.12)',
      beam: 'from-violet-500 to-fuchsia-400'
    },
    emerald: {
      border: 'hover:border-emerald-400/60',
      shadow: 'hover:shadow-[0_20px_45px_-12px_rgba(16,185,129,0.25)]',
      spotlight: 'rgba(16, 185, 129, 0.12)',
      beam: 'from-emerald-400 to-teal-300'
    }
  };

  const currentGlow = glowStyles[glowColor] || glowStyles.purple;
  const isFullHeight = className.includes('h-full');

  return (
    <div 
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      className={`relative isolate group/card w-full hover:z-30 [perspective:1000px] ${isFullHeight ? 'h-full' : ''} ${className}`}
    >
      <motion.div
        initial={{
          opacity: 0,
          y: 16,
          scale: 0.97
        }}
        whileInView={{
          opacity: 1,
          y: 0,
          scale: 1
        }}
        viewport={{ once: true, amount: 0.12, margin: '0px 0px -20px 0px' }}
        transition={{
          type: "spring",
          stiffness: 240,
          damping: 22,
          mass: 0.75,
          delay: computedDelay
        }}
        animate={interactive && isHovered ? {
          rotateX: tilt.rotateX,
          rotateY: tilt.rotateY,
          y: -5,
          scale: hoverScale,
          transition: {
            type: "spring",
            stiffness: 350,
            damping: 25,
            mass: 0.5
          }
        } : {
          rotateX: 0,
          rotateY: 0,
          y: 0,
          scale: 1,
          transition: {
            type: "spring",
            stiffness: 300,
            damping: 25
          }
        }}
        className={`relative w-full ${isFullHeight ? 'h-full' : ''} rounded-3xl transform-gpu transition-[border-color,box-shadow] duration-300 ${currentGlow.border} ${currentGlow.shadow} ${innerClassName}`}
      >
        {/* Animated Luminous Border Beam on Hover (Linear / Vercel style) */}
        {interactive && isHovered && (
          <div 
            className="absolute -inset-[1px] rounded-3xl pointer-events-none z-20 overflow-hidden"
            style={{
              maskImage: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
              WebkitMaskImage: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
              maskComposite: 'exclude',
              WebkitMaskComposite: 'xor',
              padding: '1.5px'
            }}
          >
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[240%] h-[240%] bg-[conic-gradient(from_0deg,transparent_0_300deg,rgba(99,102,241,0.95)_330deg,rgba(56,189,248,1)_355deg,transparent_360deg)] animate-[spin_3.5s_linear_infinite]" />
          </div>
        )}

        {/* Dynamic Interactive Spotlight following cursor */}
        {interactive && isHovered && (
          <div
            className="absolute inset-0 rounded-3xl pointer-events-none transition-opacity duration-300 z-20"
            style={{
              background: `radial-gradient(450px circle at ${mousePos.x}px ${mousePos.y}px, ${currentGlow.spotlight}, transparent 70%)`
            }}
          />
        )}

        {children}
      </motion.div>
    </div>
  );
}
