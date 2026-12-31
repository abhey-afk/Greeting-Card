import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';

type Spark = {
  x: number; y: number; vx: number; vy: number;
  life: number; max: number; color: string; trail: { x: number; y: number }[];
};
const colors = ['#ffd2a7', '#ff92c2', '#e0b0ff', '#fff2df'];

export default function Atmosphere({ fireworks = false }: { fireworks?: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const reduced = useReducedMotion();
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    let width = 0, height = 0, frame = 0, last = 0, elapsed = 0, nextBurst = .2;
    const stars = Array.from({ length: 65 }, () => ({
      x: Math.random(), y: Math.random(), r: Math.random() * 1.5 + .3, phase: Math.random() * 6,
    }));
    let sparks: Spark[] = [];
    const resize = () => {
      width = innerWidth; height = innerHeight;
      const dpr = Math.min(devicePixelRatio || 1, 2);
      canvas.width = width * dpr; canvas.height = height * dpr;
      canvas.style.width = width + 'px'; canvas.style.height = height + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    const draw = (time: number) => {
      const dt = last ? Math.min((time - last) / 1000, .04) : 0;
      last = time; elapsed += dt;
      ctx.clearRect(0, 0, width, height);
      for (const [i, star] of stars.entries()) {
        const x = star.x * width, y = ((star.y - elapsed * .006) % 1 + 1) % 1 * height;
        ctx.globalAlpha = .2 + (Math.sin(elapsed * .8 + star.phase) + 1) * .28;
        ctx.fillStyle = colors[i % colors.length];
        ctx.beginPath(); ctx.arc(x, y, star.r, 0, Math.PI * 2); ctx.fill();
        if (i % 10 === 0) {
          ctx.strokeStyle = colors[i % colors.length]; ctx.lineWidth = .6;
          ctx.beginPath(); ctx.moveTo(x - 4, y); ctx.lineTo(x + 4, y);
          ctx.moveTo(x, y - 4); ctx.lineTo(x, y + 4); ctx.stroke();
        }
      }
      if (fireworks && !reduced && elapsed > nextBurst) {
        nextBurst = elapsed + .85;
        const x = width * (.12 + Math.random() * .76), y = height * (.13 + Math.random() * .4);
        const color = colors[Math.floor(Math.random() * colors.length)];
        const count = width < 600 ? 60 : 85;
        for (let i = 0; i < count; i++) {
          const angle = Math.PI * 2 * i / count;
          const speed = (width < 600 ? 55 : 80) + Math.random() * 115;
          const life = 1.6 + Math.random() * .8;
          sparks.push({ x, y, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed, life, max: life, color, trail: [] });
        }
      }
      sparks = sparks.filter(p => p.life > 0).slice(-340);
      for (const p of sparks) {
        p.trail.push({ x: p.x, y: p.y });
        if (p.trail.length > 7) p.trail.shift();
        p.life -= dt; p.x += p.vx * dt; p.y += p.vy * dt;
        p.vy += 28 * dt; p.vx *= Math.pow(.985, dt * 60);
        ctx.globalAlpha = Math.max(0, p.life / p.max) * .8;
        ctx.strokeStyle = p.color; ctx.lineWidth = 1.15;
        ctx.beginPath();
        for (const [i, point] of p.trail.entries()) {
          if (i === 0) ctx.moveTo(point.x, point.y); else ctx.lineTo(point.x, point.y);
        }
        ctx.lineTo(p.x, p.y); ctx.stroke();
        ctx.fillStyle = '#fff5e9';
        ctx.beginPath(); ctx.arc(p.x, p.y, 1.3, 0, Math.PI * 2); ctx.fill();
      }
      ctx.globalAlpha = 1;
      if (!reduced && !document.hidden) frame = requestAnimationFrame(draw);
    };
    const visibility = () => {
      cancelAnimationFrame(frame); last = 0;
      if (!document.hidden) frame = requestAnimationFrame(draw);
    };
    const onResize = () => { resize(); if (reduced) draw(performance.now()); };
    resize(); frame = requestAnimationFrame(draw);
    window.addEventListener('resize', onResize);
    document.addEventListener('visibilitychange', visibility);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', onResize);
      document.removeEventListener('visibilitychange', visibility);
    };
  }, [fireworks, reduced]);

  return <><canvas ref={ref} className="atmosphere" aria-hidden="true" />
    <div className="petals" aria-hidden="true">{Array.from({ length: 9 }, (_, i) =>
      <i key={i} style={{ left: (i * 17 % 100) + '%', animationDelay: -i * 3 + 's', animationDuration: 18 + i * 2 + 's' }} />
    )}</div></>;
}
