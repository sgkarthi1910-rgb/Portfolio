import React, { useEffect, useRef } from 'react';

export default function HeroEnvironment({ parallaxRef }) {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let cols = 36;
    let rows = 30;
    let rafId = null;
    let isVisible = true;
    const startTime = performance.now();

    const pointer = { x: -9999, y: -9999, active: false };
    const ripples = [];
    let smoothedBoost = new Float32Array(cols * rows);

    const resize = () => {
      const rect = container.getBoundingClientRect();
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const isMobile = window.innerWidth < 640;
      cols = isMobile ? 20 : 36;
      rows = isMobile ? 18 : 30;
      smoothedBoost = new Float32Array(cols * rows);
    };

    const sampleField = (nx, ny, t) => {
      const w1 = Math.sin(nx * 5.0 + t * 0.55) * Math.cos(ny * 4.2 - t * 0.4);
      const w2 = 0.55 * Math.sin((nx + ny) * 6.5 - t * 0.6);
      const w3 = 0.35 * Math.cos((nx - ny) * 7.8 + t * 0.35);
      const raw = (w1 + w2 + w3 + 1.9) / 3.8;

      // Shrink dots smoothly to zero at edges
      const edgeX = Math.sin(Math.PI * nx);
      const edgeY = Math.sin(Math.PI * ny);
      const edgeMask = Math.pow(Math.max(0, edgeX * edgeY), 0.4);

      return Math.max(0, Math.min(1, raw * edgeMask));
    };

    const drawFrame = (now) => {
      const t = reducedMotion ? 0 : (now - startTime) * 0.001;
      ctx.clearRect(0, 0, width, height);

      const padX = Math.max(12, width * 0.04);
      const padY = Math.max(12, height * 0.06);
      const gridW = width - padX * 2;
      const gridH = height - padY * 2;
      const stepX = gridW / Math.max(1, cols - 1);
      const stepY = gridH / Math.max(1, rows - 1);
      const maxRadius = Math.min(stepX, stepY) * 0.45;

      for (let i = ripples.length - 1; i >= 0; i--) {
        if (now - ripples[i].born > 1400) ripples.splice(i, 1);
      }

      for (let r = 0; r < rows; r++) {
        const ny = r / Math.max(1, rows - 1);
        const py = padY + r * stepY;

        for (let c = 0; c < cols; c++) {
          const nx = c / Math.max(1, cols - 1);
          const px = padX + c * stepX;
          const idx = r * cols + c;

          const baseZ = sampleField(nx, ny, t);

          let targetBoost = 0;
          if (!reducedMotion && pointer.active) {
            const dx = px - pointer.x;
            const dy = py - pointer.y;
            const dist = Math.hypot(dx, dy);
            if (dist < 120) {
              const falloff = 1 - dist / 120;
              targetBoost +=
                falloff * 0.52 +
                Math.sin(falloff * Math.PI * 2 - t * 4.5) * 0.14 * falloff;
            }
          }

          if (!reducedMotion && ripples.length > 0) {
            for (let k = 0; k < ripples.length; k++) {
              const rp = ripples[k];
              const age = (now - rp.born) * 0.001;
              const radius = age * 260;
              const d = Math.hypot(px - rp.x, py - rp.y);
              const band = Math.abs(d - radius);
              if (band < 40) {
                targetBoost += (1 - band / 40) * Math.max(0, 1 - age / 1.4) * 0.6;
              }
            }
          }

          smoothedBoost[idx] += (targetBoost - smoothedBoost[idx]) * 0.18;
          const z = Math.max(0, Math.min(1, baseZ + smoothedBoost[idx]));

          const radius = z * maxRadius;
          if (radius < 0.35) continue;

          // Highest ~3-5% peaks turn solid lime
          if (z > 0.72) {
            ctx.fillStyle = '#D2FF00';
          } else {
            const alpha = 0.25 + z * 0.2;
            ctx.fillStyle = `rgba(237, 232, 224, ${alpha.toFixed(3)})`;
          }

          ctx.beginPath();
          ctx.arc(px, py, radius, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Tiny lime crosshair at cursor
      if (!reducedMotion && pointer.active && window.innerWidth >= 640) {
        ctx.strokeStyle = '#D2FF00';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(pointer.x - 6, pointer.y);
        ctx.lineTo(pointer.x + 6, pointer.y);
        ctx.moveTo(pointer.x, pointer.y - 6);
        ctx.lineTo(pointer.x, pointer.y + 6);
        ctx.stroke();
      }
    };

    const loop = (now) => {
      if (!isVisible || document.hidden || reducedMotion) return;
      drawFrame(now);
      rafId = requestAnimationFrame(loop);
    };

    const startLoop = () => {
      if (reducedMotion) {
        drawFrame(performance.now());
        return;
      }
      if (!rafId && isVisible && !document.hidden) {
        rafId = requestAnimationFrame(loop);
      }
    };

    const stopLoop = () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    const handlePointerMove = (e) => {
      if (reducedMotion) return;
      const rect = container.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      if (x >= 0 && x <= rect.width && y >= 0 && y <= rect.height) {
        pointer.x = x;
        pointer.y = y;
        pointer.active = true;
      } else {
        pointer.active = false;
      }
    };

    const handleTouchStart = (e) => {
      if (reducedMotion || !e.touches?.[0]) return;
      const rect = container.getBoundingClientRect();
      const x = e.touches[0].clientX - rect.left;
      const y = e.touches[0].clientY - rect.top;
      if (x >= 0 && x <= rect.width && y >= 0 && y <= rect.height) {
        ripples.push({ x, y, born: performance.now() });
      }
    };

    const handleVisibility = () => {
      if (document.hidden) {
        stopLoop();
      } else {
        startLoop();
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
        if (isVisible) {
          startLoop();
        } else {
          stopLoop();
        }
      },
      { threshold: 0.05 }
    );

    resize();
    startLoop();
    observer.observe(container);
    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', handlePointerMove, { passive: true });
    window.addEventListener('touchstart', handleTouchStart, { passive: true });
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      stopLoop();
      observer.disconnect();
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handlePointerMove);
      window.removeEventListener('touchstart', handleTouchStart);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      style={{
        '--field-cream': '#EDE8E0',
        '--field-lime': '#D2FF00',
      }}
      className="pointer-events-none absolute inset-0 z-[5] overflow-hidden"
    >
      {/* Visual Area (Right Side — tucked cleanly beside headline on mobile, full size on sm+) */}
      <div
        ref={(el) => {
          containerRef.current = el;
          if (parallaxRef) parallaxRef.current = el;
        }}
        className="pointer-events-none absolute top-28 right-2 w-[195px] h-[135px] opacity-45 sm:opacity-100 sm:top-32 sm:right-6 sm:w-[420px] sm:h-[320px] lg:top-32 lg:right-10 lg:w-[500px] lg:h-[360px] will-change-transform"
      >
        <canvas ref={canvasRef} aria-hidden="true" className="block w-full h-full" />
      </div>
    </div>
  );
}
