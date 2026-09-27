import React, { useEffect, useRef } from 'react';

/**
 * CustomCursor:
 * High-performance, visible, fluid professional cursor effect.
 * 
 * Features:
 * - Precision zero-latency glowing core dot
 * - Elastic, inertia-driven follower ring with velocity elongation
 * - Luminous trailing ribbon wake & floating light embers on canvas
 * - Outward expanding ripple shockwave on click
 * - Responsive expansion and frosted illumination over interactive elements
 */
export default function CustomCursor() {
  const canvasRef = useRef(null);
  const dotRef = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
    // Only initialize on desktop devices with fine pointer (mouse/trackpad)
    if (typeof window === 'undefined') return;
    if (window.matchMedia && window.matchMedia('(pointer: coarse)').matches) {
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;

    const setCanvasSize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    };

    window.addEventListener('resize', setCanvasSize);

    let isVisible = false;
    let isHovered = false;
    let isMouseDown = false;

    // Mouse coordinates (target and smoothed)
    const mouse = {
      x: -100,
      y: -100,
      targetX: -100,
      targetY: -100,
      prevX: -100,
      prevY: -100,
      vx: 0,
      vy: 0,
      speed: 0
    };

    // Elastic follower ring
    const ring = {
      x: -100,
      y: -100,
      vx: 0,
      vy: 0,
      scale: 1
    };

    // Trail points for continuous smooth ribbon
    const trail = [];
    const maxTrailPoints = 18;

    // Embers spawned during motion
    const embers = [];
    const maxEmbers = 30;

    // Click ripples
    const ripples = [];

    const handleMouseMove = (e) => {
      mouse.targetX = e.clientX;
      mouse.targetY = e.clientY;

      // Immediately place the core dot with zero latency
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      }

      if (!isVisible) {
        isVisible = true;
        mouse.x = e.clientX;
        mouse.y = e.clientY;
        ring.x = e.clientX;
        ring.y = e.clientY;
        mouse.prevX = e.clientX;
        mouse.prevY = e.clientY;
      }

      const moveDist = Math.hypot(e.clientX - mouse.prevX, e.clientY - mouse.prevY);

      // Record trail point for smooth ribbon
      if (moveDist > 2) {
        trail.push({
          x: e.clientX,
          y: e.clientY,
          time: performance.now(),
          speed: moveDist
        });
        if (trail.length > maxTrailPoints) {
          trail.shift();
        }

        // Spawn dynamic glowing ember
        if (moveDist > 4 && embers.length < maxEmbers && Math.random() < 0.45) {
          embers.push({
            x: e.clientX + (Math.random() - 0.5) * 6,
            y: e.clientY + (Math.random() - 0.5) * 6,
            vx: (Math.random() - 0.5) * 0.8 - (e.clientX - mouse.prevX) * 0.08,
            vy: (Math.random() - 0.5) * 0.8 - (e.clientY - mouse.prevY) * 0.08,
            radius: Math.random() * 2.2 + 1.2,
            alpha: 0.8,
            decay: Math.random() * 0.04 + 0.03,
            color: Math.random() > 0.4 ? 'rgba(56, 189, 248, ' : 'rgba(99, 102, 241, '
          });
        }

        mouse.prevX = e.clientX;
        mouse.prevY = e.clientY;
      }
    };

    const handleMouseDown = (e) => {
      isMouseDown = true;
      // Spawn ripple shockwave
      ripples.push({
        x: e.clientX,
        y: e.clientY,
        radius: 8,
        maxRadius: isHovered ? 60 : 45,
        alpha: 0.85,
        color: isHovered ? 'rgba(56, 189, 248, ' : 'rgba(99, 102, 241, '
      });
    };

    const handleMouseUp = () => {
      isMouseDown = false;
    };

    const handleMouseLeave = () => {
      isVisible = false;
    };

    const handleMouseEnter = () => {
      isVisible = true;
    };

    const handleMouseOver = (e) => {
      const target = e.target;
      if (!target) return;
      if (
        target.closest('button') ||
        target.closest('a') ||
        target.closest('[role="button"]') ||
        target.closest('input') ||
        target.closest('textarea') ||
        target.closest('select') ||
        target.closest('.cursor-pointer') ||
        target.closest('.group\\/card')
      ) {
        isHovered = true;
      } else {
        isHovered = false;
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mousedown', handleMouseDown, { passive: true });
    window.addEventListener('mouseup', handleMouseUp, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);
    window.addEventListener('mouseover', handleMouseOver, { passive: true });

    let animationFrameId;

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      ctx.clearRect(0, 0, width, height);

      if (!isVisible) {
        if (dotRef.current) dotRef.current.style.opacity = '0';
        if (ringRef.current) ringRef.current.style.opacity = '0';
        return;
      }

      // Smooth mouse coordinates for physics
      mouse.vx = mouse.targetX - mouse.x;
      mouse.vy = mouse.targetY - mouse.y;
      mouse.x += mouse.vx * 0.75;
      mouse.y += mouse.vy * 0.75;
      mouse.speed = Math.hypot(mouse.vx, mouse.vy);

      // Follower spring physics
      const dx = mouse.targetX - ring.x;
      const dy = mouse.targetY - ring.y;
      ring.vx = ring.vx * 0.70 + dx * 0.14;
      ring.vy = ring.vy * 0.70 + dy * 0.14;
      ring.x += ring.vx;
      ring.y += ring.vy;

      // Elongation stretch based on velocity
      const velocity = Math.hypot(ring.vx, ring.vy);
      const stretch = Math.min(velocity * 0.016, 0.40);
      const angle = Math.atan2(ring.vy, ring.vx);

      // Target scale for states
      let targetScale = 1.0;
      if (isMouseDown) {
        targetScale = 0.78;
      } else if (isHovered) {
        targetScale = 1.75;
      }
      ring.scale += (targetScale - ring.scale) * 0.20;

      // 1. Draw Continuous Trailing Ribbon Wake
      const now = performance.now();
      // Remove stale points
      while (trail.length > 0 && now - trail[0].time > 320) {
        trail.shift();
      }

      if (trail.length > 1) {
        for (let i = 0; i < trail.length - 1; i++) {
          const p1 = trail[i];
          const p2 = trail[i + 1];
          const ageRatio = (now - p1.time) / 320; // 0 (new) to 1 (old)
          const alpha = (1 - ageRatio) * 0.35;
          const lineWidth = Math.max(1, (1 - ageRatio) * 6);

          ctx.strokeStyle = `rgba(56, 189, 248, ${alpha})`;
          ctx.lineWidth = lineWidth;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(p1.x, p1.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.stroke();
        }
      }

      // 2. Draw Drifting Embers
      for (let i = embers.length - 1; i >= 0; i--) {
        const e = embers[i];
        e.x += e.vx;
        e.y += e.vy;
        e.alpha -= e.decay;

        if (e.alpha <= 0) {
          embers.splice(i, 1);
          continue;
        }

        ctx.fillStyle = `${e.color}${e.alpha})`;
        ctx.beginPath();
        ctx.arc(e.x, e.y, e.radius * e.alpha, 0, Math.PI * 2);
        ctx.fill();
      }

      // 3. Draw Click Ripples
      for (let i = ripples.length - 1; i >= 0; i--) {
        const r = ripples[i];
        r.radius += (r.maxRadius - r.radius) * 0.18 + 1.2;
        r.alpha -= 0.04;

        if (r.alpha <= 0 || r.radius >= r.maxRadius) {
          ripples.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.strokeStyle = `${r.color}${r.alpha})`;
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      // 4. Update Core Dot
      if (dotRef.current) {
        dotRef.current.style.opacity = '1';
        const dotScale = isMouseDown ? 0.6 : (isHovered ? 0.45 : 1.0);
        dotRef.current.style.transform = `translate3d(${mouse.targetX}px, ${mouse.targetY}px, 0) scale(${dotScale})`;
      }

      // 5. Update Follower Ring
      if (ringRef.current) {
        ringRef.current.style.opacity = '1';
        const scaleX = ring.scale * (1 + stretch);
        const scaleY = ring.scale * (1 - stretch * 0.35);
        ringRef.current.style.transform = `translate3d(${ring.x}px, ${ring.y}px, 0) rotate(${angle}rad) scale(${scaleX}, ${scaleY})`;

        if (isHovered) {
          ringRef.current.style.borderColor = 'rgba(56, 189, 248, 0.95)';
          ringRef.current.style.backgroundColor = 'rgba(56, 189, 248, 0.14)';
          ringRef.current.style.boxShadow = '0 0 24px rgba(56, 189, 248, 0.4)';
        } else if (isMouseDown) {
          ringRef.current.style.borderColor = 'rgba(99, 102, 241, 1)';
          ringRef.current.style.backgroundColor = 'rgba(99, 102, 241, 0.28)';
          ringRef.current.style.boxShadow = '0 0 18px rgba(99, 102, 241, 0.55)';
        } else {
          ringRef.current.style.borderColor = 'rgba(129, 140, 248, 0.7)';
          ringRef.current.style.backgroundColor = 'rgba(99, 102, 241, 0.06)';
          ringRef.current.style.boxShadow = '0 0 14px rgba(99, 102, 241, 0.25)';
        }
      }
    };

    animationFrameId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', setCanvasSize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, []);

  return (
    <>
      {/* Luminous Ribbon Wake Canvas */}
      <canvas
        ref={canvasRef}
        className="pointer-events-none fixed inset-0 z-[9998] overflow-hidden select-none"
        style={{ touchAction: 'none' }}
      />

      {/* DOM Interactive Cursor Elements */}
      <div 
        className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden select-none"
        style={{ touchAction: 'none' }}
      >
        {/* Precision Core Dot (Zero Latency) */}
        <div
          ref={dotRef}
          className="fixed top-0 left-0 w-2.5 h-2.5 rounded-full bg-gradient-to-tr from-sky-400 to-indigo-400 shadow-[0_0_12px_rgba(56,189,248,1)] -translate-x-1/2 -translate-y-1/2 will-change-transform transition-[opacity,transform] duration-75 ease-out"
        />

        {/* Outer Elastic Follower Ring with Velocity Deformation */}
        <div
          ref={ringRef}
          className="fixed top-0 left-0 w-8 h-8 rounded-full border-2 border-indigo-400/70 shadow-[0_0_18px_rgba(99,102,241,0.3)] -translate-x-1/2 -translate-y-1/2 will-change-transform backdrop-blur-[1px] transition-[border-color,background-color,box-shadow,opacity] duration-150 flex items-center justify-center"
        >
          {/* Subtle interior focal indicator */}
          <div className="w-1 h-1 rounded-full bg-sky-300/60" />
        </div>
      </div>
    </>
  );
}
