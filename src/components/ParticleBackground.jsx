import React, { useEffect, useRef } from 'react';

/**
 * ParticleBackground:
 * Ultra-modern, visible, high-performance background engine for an AI & Software Engineering portfolio.
 * 
 * Features:
 * - Enterprise dark canvas (#0b0f19)
 * - Dynamic AI Neural Graph with visible traveling data packets (neural pulses)
 * - Interactive cursor filaments and proximity illumination
 * - Subtle telemetry radar scan sweep
 * - Deep ambient floating gradient light blooms (Linear/Vercel/Stripe standard)
 * - High-speed 60fps canvas with zero external image dependencies
 */
export default function ParticleBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    let animationFrameId;
    let isTabVisible = true;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const isMobile = () => window.innerWidth < 768;

    const setCanvasDimensions = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    setCanvasDimensions();

    // Mouse tracking for interactive connection
    const mouse = {
      x: width * 0.5,
      y: height * 0.35,
      targetX: width * 0.5,
      targetY: height * 0.35,
      active: false
    };

    // Ambient floating glow blooms
    const ambientBlooms = [
      {
        baseX: 0.22,
        baseY: 0.18,
        radius: 420,
        color: 'rgba(99, 102, 241, 0.13)', // Indigo
        speedX: 0.0005,
        speedY: 0.0007,
        phase: 0
      },
      {
        baseX: 0.78,
        baseY: 0.32,
        radius: 450,
        color: 'rgba(56, 189, 248, 0.10)', // Sky Cyan
        speedX: -0.0006,
        speedY: 0.0004,
        phase: Math.PI * 0.5
      },
      {
        baseX: 0.45,
        baseY: 0.72,
        radius: 420,
        color: 'rgba(139, 92, 246, 0.11)', // Violet
        speedX: 0.0004,
        speedY: -0.0005,
        phase: Math.PI
      },
      {
        baseX: 0.88,
        baseY: 0.88,
        radius: 360,
        color: 'rgba(16, 185, 129, 0.07)', // Emerald
        speedX: -0.0003,
        speedY: 0.0006,
        phase: Math.PI * 1.5
      }
    ];

    // AI & Neural Network nodes
    const nodeCount = isMobile() ? 26 : 52;
    const nodes = [];

    for (let i = 0; i < nodeCount; i++) {
      nodes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.45,
        vy: (Math.random() - 0.5) * 0.45,
        radius: Math.random() * 1.8 + 1.2,
        baseAlpha: Math.random() * 0.4 + 0.3,
        pulseSpeed: Math.random() * 0.03 + 0.015,
        pulsePhase: Math.random() * Math.PI * 2,
        color: Math.random() > 0.4 ? '#818cf8' : (Math.random() > 0.5 ? '#38bdf8' : '#34d399')
      });
    }

    // Active data packets traveling across node links
    const maxPackets = isMobile() ? 10 : 22;
    const packets = [];

    // Helper to spawn a packet between two connected nodes
    const spawnPacket = () => {
      if (packets.length >= maxPackets || nodes.length < 2) return;
      const fromIdx = Math.floor(Math.random() * nodes.length);
      const fromNode = nodes[fromIdx];

      // Find candidate connected neighbors
      const maxConnectDistSq = 125 * 125;
      const neighbors = [];
      for (let j = 0; j < nodes.length; j++) {
        if (j === fromIdx) continue;
        const dx = nodes[j].x - fromNode.x;
        const dy = nodes[j].y - fromNode.y;
        if (dx * dx + dy * dy < maxConnectDistSq) {
          neighbors.push(j);
        }
      }

      if (neighbors.length > 0) {
        const toIdx = neighbors[Math.floor(Math.random() * neighbors.length)];
        packets.push({
          fromIdx,
          toIdx,
          progress: 0,
          speed: Math.random() * 0.012 + 0.010,
          color: Math.random() > 0.4 ? '#38bdf8' : (Math.random() > 0.5 ? '#818cf8' : '#34d399'),
          size: Math.random() * 1.2 + 2.0
        });
      }
    };

    // Pre-populate some initial packets
    for (let i = 0; i < maxPackets / 2; i++) {
      spawnPacket();
    }

    // Grid spacing for technical dot grid
    const dotSpacing = 36;

    let lastTime = performance.now();
    let simTime = 0;

    const render = (time) => {
      animationFrameId = requestAnimationFrame(render);

      if (!isTabVisible) return;

      const dt = Math.min((time - lastTime) / 1000, 0.1);
      lastTime = time;
      simTime += dt;

      // Smooth mouse interpolation
      mouse.x += (mouse.targetX - mouse.x) * 0.08;
      mouse.y += (mouse.targetY - mouse.y) * 0.08;

      // 1. Dark Enterprise Canvas Background (#0b0f19)
      ctx.fillStyle = '#0b0f19';
      ctx.fillRect(0, 0, width, height);

      // 2. Render Soft Ambient Gradient Blooms
      for (const b of ambientBlooms) {
        const ox = Math.cos(simTime * b.speedX * 1000 + b.phase) * 75;
        const oy = Math.sin(simTime * b.speedY * 1000 + b.phase) * 60;
        const bx = width * b.baseX + ox + (mouse.x - width * 0.5) * 0.04;
        const by = height * b.baseY + oy + (mouse.y - height * 0.5) * 0.04;

        const grad = ctx.createRadialGradient(bx, by, 0, bx, by, b.radius);
        grad.addColorStop(0, b.color);
        grad.addColorStop(1, 'transparent');

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(bx, by, b.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      // 3. Subtle Telemetry Radar Scan Sweep
      const scanPeriod = 11; // seconds
      const scanProgress = (simTime % scanPeriod) / scanPeriod;
      const scanY = scanProgress * (height + 200) - 100;

      const scanGrad = ctx.createLinearGradient(0, scanY - 60, 0, scanY + 60);
      scanGrad.addColorStop(0, 'rgba(56, 189, 248, 0)');
      scanGrad.addColorStop(0.5, 'rgba(99, 102, 241, 0.04)');
      scanGrad.addColorStop(1, 'rgba(56, 189, 248, 0)');
      ctx.fillStyle = scanGrad;
      ctx.fillRect(0, scanY - 60, width, 120);

      // 4. Subtle Technical Blueprint Dot Grid
      const startX = dotSpacing * 0.5;
      const startY = dotSpacing * 0.5;

      for (let x = startX; x < width; x += dotSpacing) {
        for (let y = startY; y < height; y += dotSpacing) {
          const dx = x - mouse.x;
          const dy = y - mouse.y;
          const distSq = dx * dx + dy * dy;

          // Proximity to scan line
          const distToScan = Math.abs(y - scanY);
          const scanFactor = distToScan < 60 ? (1 - distToScan / 60) * 0.09 : 0;

          if (mouse.active && distSq < 36000) {
            const factor = 1 - Math.sqrt(distSq) / 190;
            ctx.fillStyle = `rgba(99, 102, 241, ${0.10 + factor * 0.28 + scanFactor})`;
            ctx.fillRect(x - 0.8, y - 0.8, 1.6, 1.6);
          } else if (scanFactor > 0) {
            ctx.fillStyle = `rgba(56, 189, 248, ${0.08 + scanFactor})`;
            ctx.fillRect(x - 0.6, y - 0.6, 1.2, 1.2);
          } else {
            ctx.fillStyle = 'rgba(148, 163, 184, 0.075)';
            ctx.fillRect(x - 0.5, y - 0.5, 1.0, 1.0);
          }
        }
      }

      // 5. Interactive Data & AI Neural Network Nodes
      const maxConnectDist = isMobile() ? 85 : 125;
      const maxConnectDistSq = maxConnectDist * maxConnectDist;

      // Update positions
      for (let i = 0; i < nodes.length; i++) {
        const ni = nodes[i];

        ni.x += ni.vx;
        ni.y += ni.vy;

        // Wrap boundaries smoothly
        if (ni.x < -15) ni.x = width + 15;
        else if (ni.x > width + 15) ni.x = -15;
        if (ni.y < -15) ni.y = height + 15;
        else if (ni.y > height + 15) ni.y = -15;

        // Mouse subtle repulsion
        if (mouse.active) {
          const mdx = mouse.x - ni.x;
          const mdy = mouse.y - ni.y;
          const mDistSq = mdx * mdx + mdy * mdy;
          if (mDistSq < 22000 && mDistSq > 10) {
            const mDist = Math.sqrt(mDistSq);
            const force = (1 - mDist / 148) * 0.35;
            ni.x -= (mdx / mDist) * force;
            ni.y -= (mdy / mDist) * force;
          }
        }
      }

      // Draw connections between neighboring nodes
      for (let i = 0; i < nodes.length; i++) {
        const ni = nodes[i];

        for (let j = i + 1; j < nodes.length; j++) {
          const nj = nodes[j];
          const dx = nj.x - ni.x;
          const dy = nj.y - ni.y;
          const distSq = dx * dx + dy * dy;

          if (distSq < maxConnectDistSq) {
            const dist = Math.sqrt(distSq);
            const alpha = (1 - dist / maxConnectDist) * 0.22;
            ctx.strokeStyle = `rgba(129, 140, 248, ${alpha})`;
            ctx.lineWidth = 0.8;
            ctx.beginPath();
            ctx.moveTo(ni.x, ni.y);
            ctx.lineTo(nj.x, nj.y);
            ctx.stroke();
          }
        }

        // Connect nearby nodes to cursor
        if (mouse.active) {
          const mdx = mouse.x - ni.x;
          const mdy = mouse.y - ni.y;
          const mDistSq = mdx * mdx + mdy * mdy;
          if (mDistSq < 170 * 170) {
            const mDist = Math.sqrt(mDistSq);
            const alpha = (1 - mDist / 170) * 0.35;
            const grad = ctx.createLinearGradient(ni.x, ni.y, mouse.x, mouse.y);
            grad.addColorStop(0, `rgba(99, 102, 241, ${alpha * 0.5})`);
            grad.addColorStop(1, `rgba(56, 189, 248, ${alpha})`);
            ctx.strokeStyle = grad;
            ctx.lineWidth = 1.0;
            ctx.beginPath();
            ctx.moveTo(ni.x, ni.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.stroke();
          }
        }
      }

      // 6. Draw Traveling Neural Data Packets (Visible Dynamic Activity)
      if (Math.random() < 0.22) {
        spawnPacket();
      }

      for (let pIdx = packets.length - 1; pIdx >= 0; pIdx--) {
        const p = packets[pIdx];
        const fromNode = nodes[p.fromIdx];
        const toNode = nodes[p.toIdx];

        if (!fromNode || !toNode) {
          packets.splice(pIdx, 1);
          continue;
        }

        p.progress += p.speed;

        if (p.progress >= 1.0) {
          // Packet reached destination
          packets.splice(pIdx, 1);
          continue;
        }

        // Interpolate position
        const px = fromNode.x + (toNode.x - fromNode.x) * p.progress;
        const py = fromNode.y + (toNode.y - fromNode.y) * p.progress;

        // Draw glowing packet streak
        const trailLen = 0.12;
        const tailProgress = Math.max(0, p.progress - trailLen);
        const tx = fromNode.x + (toNode.x - fromNode.x) * tailProgress;
        const ty = fromNode.y + (toNode.y - fromNode.y) * tailProgress;

        const packetGrad = ctx.createLinearGradient(tx, ty, px, py);
        packetGrad.addColorStop(0, 'rgba(56, 189, 248, 0)');
        packetGrad.addColorStop(1, p.color);

        ctx.strokeStyle = packetGrad;
        ctx.lineWidth = p.size;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(tx, ty);
        ctx.lineTo(px, py);
        ctx.stroke();

        // Bright luminous head
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(px, py, p.size * 0.75, 0, Math.PI * 2);
        ctx.fill();
      }

      // 7. Draw Nodes with subtle breathing pulse
      for (let i = 0; i < nodes.length; i++) {
        const ni = nodes[i];
        const pulse = Math.sin(simTime * 2.2 + ni.pulsePhase) * 0.3 + 0.7;
        const alpha = ni.baseAlpha * pulse;

        // Outer aura for larger nodes
        if (ni.radius > 2.0) {
          ctx.fillStyle = ni.color;
          ctx.globalAlpha = alpha * 0.25;
          ctx.beginPath();
          ctx.arc(ni.x, ni.y, ni.radius * 2.8, 0, Math.PI * 2);
          ctx.fill();
        }

        // Inner solid core
        ctx.fillStyle = ni.color;
        ctx.globalAlpha = alpha;
        ctx.beginPath();
        ctx.arc(ni.x, ni.y, ni.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1.0;
      }

      // 8. Subtle Vignette Border for Clean Depth
      const vigGrad = ctx.createRadialGradient(
        width * 0.5, height * 0.5, Math.min(width, height) * 0.35,
        width * 0.5, height * 0.5, Math.max(width, height) * 0.75
      );
      vigGrad.addColorStop(0, 'transparent');
      vigGrad.addColorStop(1, 'rgba(8, 11, 20, 0.65)');
      ctx.fillStyle = vigGrad;
      ctx.fillRect(0, 0, width, height);
    };

    animationFrameId = requestAnimationFrame(render);

    const handleResize = () => setCanvasDimensions();
    const handleMouseMove = (e) => {
      mouse.targetX = e.clientX;
      mouse.targetY = e.clientY;
      mouse.active = true;
    };
    const handleMouseLeave = () => {
      mouse.active = false;
    };
    const handleMouseEnter = () => {
      mouse.active = true;
    };
    const handleVisibilityChange = () => {
      isTabVisible = !document.hidden;
      if (isTabVisible) lastTime = performance.now();
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);
    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-[#0b0f19]">
      <canvas 
        ref={canvasRef} 
        className="block w-full h-full"
      />
    </div>
  );
}
