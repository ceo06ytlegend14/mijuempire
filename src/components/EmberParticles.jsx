import React, { useEffect, useRef } from 'react';

export default function EmberParticles({ enabled = true }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!enabled) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let rafId;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const count = 34;
    const sparks = Array.from({ length: count }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: 0.7 + Math.random() * 1.9,
      vx: (Math.random() - 0.5) * 0.28,
      vy: -(0.16 + Math.random() * 0.42),
      alpha: 0.18 + Math.random() * 0.55,
      phase: Math.random() * Math.PI * 2,
      hue: Math.random() > 0.3 ? 40 : 18, // burnished gold or crimson-amber
    }));

    const draw = (t) => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const s of sparks) {
        s.x += s.vx + Math.sin(t * 0.0008 + s.phase) * 0.14;
        s.y += s.vy;
        if (s.y < -10) {
          s.y = canvas.height + 10;
          s.x = Math.random() * canvas.width;
        }
        if (s.x < -10) s.x = canvas.width + 10;
        if (s.x > canvas.width + 10) s.x = -10;

        const twinkle = 0.55 + 0.45 * Math.sin(t * 0.0024 + s.phase);
        const a = s.alpha * twinkle;

        const grad = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, s.r * 3.4);
        grad.addColorStop(0, `hsla(${s.hue}, 100%, 78%, ${a})`);
        grad.addColorStop(0.5, `hsla(${s.hue}, 95%, 56%, ${a * 0.45})`);
        grad.addColorStop(1, `hsla(${s.hue}, 90%, 45%, 0)`);

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r * 3.4, 0, Math.PI * 2);
        ctx.fill();
      }
      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-[5] opacity-80"
      aria-hidden="true"
    />
  );
}
