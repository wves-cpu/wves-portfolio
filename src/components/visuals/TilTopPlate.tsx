'use client';

import { useEffect, useRef } from 'react';
import { useReducedMotion } from '@/hooks/useReducedMotion';

export default function TilTopPlate({ className = '' }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let time = 0;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    // Subtle floating dust motes illuminated by warm amber key light
    const motes = Array.from({ length: 42 }, (_, i) => ({
      x: ((i * 37.3) % 100) / 100,
      y: ((i * 61.7) % 100) / 100,
      r: (i % 3) * 0.55 + 0.5,
      s: (i % 5) * 0.00018 + 0.00012,
      a: (i % 4) * 0.08 + 0.14,
    }));

    const draw = () => {
      const rect = canvas.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;
      if (w === 0 || h === 0) return;

      // Deep charcoal gallery backdrop
      const bg = ctx.createRadialGradient(w * 0.62, h * 0.42, w * 0.02, w * 0.5, h * 0.5, w * 0.78);
      bg.addColorStop(0, '#2a1a10');
      bg.addColorStop(0.32, '#140e0b');
      bg.addColorStop(0.7, '#090707');
      bg.addColorStop(1, '#050506');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      // Diagonal soft tungsten light shaft
      ctx.save();
      const shaft = ctx.createLinearGradient(w * 0.78, 0, w * 0.25, h);
      shaft.addColorStop(0, 'rgba(255, 165, 95, 0.16)');
      shaft.addColorStop(0.45, 'rgba(255, 140, 66, 0.05)');
      shaft.addColorStop(1, 'rgba(255, 140, 66, 0)');
      ctx.fillStyle = shaft;
      ctx.beginPath();
      ctx.moveTo(w * 0.58, 0);
      ctx.lineTo(w * 0.94, 0);
      ctx.lineTo(w * 0.46, h);
      ctx.lineTo(w * 0.08, h);
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      // Acoustic glass ribbons (layered flowing sine harmonics)
      const ribbons = 14;
      for (let r = 0; r < ribbons; r++) {
        const norm = r / (ribbons - 1);
        const yBase = h * (0.28 + norm * 0.44);
        const amp = h * (0.045 + Math.sin(norm * Math.PI) * 0.09);
        const freq = 0.0055 + norm * 0.002;
        const phase = time * (0.5 + norm * 0.3) + r * 0.42;

        const grad = ctx.createLinearGradient(0, yBase, w, yBase);
        const peakAlpha = 0.08 + Math.sin(norm * Math.PI) * 0.42;
        grad.addColorStop(0, 'rgba(255, 140, 66, 0)');
        grad.addColorStop(0.28, `rgba(255, 168, 102, ${peakAlpha * 0.4})`);
        grad.addColorStop(0.55, `rgba(255, 204, 153, ${peakAlpha})`);
        grad.addColorStop(0.76, `rgba(255, 140, 66, ${peakAlpha * 0.55})`);
        grad.addColorStop(1, 'rgba(255, 140, 66, 0)');

        ctx.beginPath();
        for (let x = 0; x <= w; x += 6) {
          const env = Math.sin((x / w) * Math.PI);
          const y =
            yBase +
            Math.sin(x * freq + phase) * amp * env +
            Math.cos(x * freq * 1.9 - phase * 0.7) * (amp * 0.28) * env;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.15 + Math.sin(norm * Math.PI) * 1.1;
        ctx.stroke();
      }

      // Brushed obsidian acoustic sphere centered slightly right
      const cx = w * 0.62;
      const cy = h * 0.48;
      const radius = Math.min(w, h) * 0.19;

      // Soft amber halo
      const halo = ctx.createRadialGradient(cx, cy, radius * 0.6, cx, cy, radius * 1.9);
      halo.addColorStop(0, 'rgba(255, 140, 66, 0.22)');
      halo.addColorStop(0.5, 'rgba(255, 140, 66, 0.05)');
      halo.addColorStop(1, 'rgba(255, 140, 66, 0)');
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(cx, cy, radius * 1.9, 0, Math.PI * 2);
      ctx.fill();

      // Sphere body
      const sphere = ctx.createRadialGradient(
        cx + radius * 0.38,
        cy - radius * 0.35,
        radius * 0.08,
        cx,
        cy,
        radius
      );
      sphere.addColorStop(0, '#5a3a26');
      sphere.addColorStop(0.28, '#1d1511');
      sphere.addColorStop(0.75, '#0b0908');
      sphere.addColorStop(1, '#050505');
      ctx.fillStyle = sphere;
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.fill();

      // Rim highlight arc
      ctx.strokeStyle = 'rgba(255, 198, 148, 0.48)';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.arc(cx, cy, radius - 0.5, -Math.PI * 0.42, Math.PI * 0.22);
      ctx.stroke();

      // Secondary small suspended counterweight sphere
      const s2x = w * 0.34;
      const s2y = h * 0.56 + Math.sin(time * 0.9) * 5;
      const r2 = radius * 0.26;
      const sphere2 = ctx.createRadialGradient(
        s2x + r2 * 0.4,
        s2y - r2 * 0.35,
        r2 * 0.1,
        s2x,
        s2y,
        r2
      );
      sphere2.addColorStop(0, '#c87f4d');
      sphere2.addColorStop(0.45, '#241812');
      sphere2.addColorStop(1, '#080706');
      ctx.fillStyle = sphere2;
      ctx.beginPath();
      ctx.arc(s2x, s2y, r2, 0, Math.PI * 2);
      ctx.fill();

      // Subtle orbiting ellipse ring
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(-0.24);
      ctx.scale(1, 0.32);
      ctx.strokeStyle = 'rgba(255, 168, 102, 0.26)';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.arc(0, 0, radius * 1.65, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      // Warm illuminated dust motes
      for (const m of motes) {
        const mx = ((m.x + time * m.s * 18) % 1) * w;
        const my = ((m.y - time * m.s * 9 + 10) % 1) * h;
        ctx.fillStyle = `rgba(255, 208, 168, ${m.a})`;
        ctx.beginPath();
        ctx.arc(mx, my, m.r, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!reducedMotion) {
        time += 0.016;
        rafId = requestAnimationFrame(draw);
      }
    };

    draw();

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, [reducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      className={`w-full h-full block ${className}`}
      aria-label="TilTop abstract acoustic light sculpture"
    />
  );
}
