'use client';

import { useEffect, useRef } from 'react';
import { useReducedMotion } from '@/hooks/useReducedMotion';

interface Particle {
  x: number;
  y: number;
  radius: number;
  baseAlpha: number;
  phase: number;
  speed: number;
  depth: number;
  tint: string;
}

export default function RealisticCosmos() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let rafId = 0;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    let mouseX = width / 2;
    let mouseY = height / 2;
    let targetX = width / 2;
    let targetY = height / 2;

    const palette = ['#f4f4f2', '#d7d9df', '#c8c1ff', '#b8bbc2'];
    const count = Math.min(Math.floor((width * height) / 9500), 160);
    const particles: Particle[] = [];

    for (let i = 0; i < count; i++) {
      const depth = Math.random() * 0.75 + 0.25;
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: (Math.random() * 1.1 + 0.25) * depth,
        baseAlpha: Math.random() * 0.42 + 0.1,
        phase: Math.random() * Math.PI * 2,
        speed: Math.random() * 0.012 + 0.004,
        depth,
        tint: palette[Math.floor(Math.random() * palette.length)],
      });
    }

    const onResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const onMouseMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
    };

    window.addEventListener('resize', onResize, { passive: true });
    if (!reducedMotion) {
      window.addEventListener('mousemove', onMouseMove, { passive: true });
    }

    const render = () => {
      mouseX += (targetX - mouseX) * 0.035;
      mouseY += (targetY - mouseY) * 0.035;

      const offsetX = (mouseX - width / 2) * 0.04;
      const offsetY = (mouseY - height / 2) * 0.04;

      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        let alpha = p.baseAlpha;
        if (!reducedMotion) {
          p.phase += p.speed;
          alpha = Math.max(0.05, Math.min(0.85, p.baseAlpha + Math.sin(p.phase) * 0.2));
        }

        const px = p.x - offsetX * p.depth;
        const py = p.y - offsetY * p.depth;

        ctx.globalAlpha = alpha;
        ctx.fillStyle = p.tint;
        ctx.beginPath();
        ctx.arc(px, py, p.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.globalAlpha = 1;
      if (!reducedMotion) {
        rafId = requestAnimationFrame(render);
      }
    };

    render();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('mousemove', onMouseMove);
    };
  }, [reducedMotion]);

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden select-none" aria-hidden="true">
      <canvas ref={canvasRef} className="w-full h-full block opacity-75" />
    </div>
  );
}
