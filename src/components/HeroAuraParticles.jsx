import React, { useEffect, useRef } from 'react';

/**
 * Lightweight slow-motion aerodynamic aura particles drifting past the runner.
 */
export function HeroAuraParticles() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = null;
    let w = (canvas.width = canvas.offsetWidth || 1200);
    let h = (canvas.height = canvas.offsetHeight || 900);

    const particles = Array.from({ length: 38 }, (_, i) => {
      const seed = Math.sin(i * 78.233) * 43758.5453;
      const frac = seed - Math.floor(seed);
      return {
        x: ((i * 97) % w),
        y: frac * h,
        len: 14 + (i % 5) * 10,
        r: 1 + (i % 3) * 0.65,
        speed: 0.25 + (i % 6) * 0.08,
        alpha: 0.12 + (i % 4) * 0.08,
      };
    });

    const handleResize = () => {
      if (!canvas) return;
      w = canvas.width = canvas.offsetWidth || 1200;
      h = canvas.height = canvas.offsetHeight || 900;
    };
    window.addEventListener('resize', handleResize);

    const draw = () => {
      ctx.clearRect(0, 0, w, h);

      for (const p of particles) {
        // Drift slowly backward (leftward) to evoke slow-motion sprint past camera
        p.x -= p.speed;
        p.y += p.speed * 0.12;
        if (p.x < -60) {
          p.x = w + 40;
        }
        if (p.y > h + 20) {
          p.y = -20;
        }

        const grad = ctx.createLinearGradient(p.x, p.y, p.x + p.len, p.y - p.len * 0.12);
        grad.addColorStop(0, `rgba(186, 230, 253, ${p.alpha})`);
        grad.addColorStop(1, 'rgba(125, 211, 252, 0)');

        ctx.strokeStyle = grad;
        ctx.lineWidth = p.r;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(p.x + p.len, p.y - p.len * 0.12);
        ctx.stroke();
      }

      rafId = window.requestAnimationFrame(draw);
    };

    rafId = window.requestAnimationFrame(draw);

    return () => {
      window.removeEventListener('resize', handleResize);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="w-full h-full pointer-events-none"
    />
  );
}
