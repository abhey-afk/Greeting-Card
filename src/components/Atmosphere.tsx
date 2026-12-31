import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';
import { FireworksPool } from '../animations/FireworksPool';
import { burstEvent, type BurstDetail } from '../utils/burst';
import { play } from '../utils/sound';

export default function Atmosphere({ fireworks = false, calm = false, burst = false }: { fireworks?: boolean; calm?: boolean; burst?: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const reduced = useReducedMotion();
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    let width = 0, height = 0, frame = 0, last = 0, elapsed = 0, nextBurst = .15, secondaryAt = 0;
    let secondaryX = 0, secondaryY = 0, burstDone = false, pattern = 0;
    const stars = Array.from({ length: calm ? 24 : 65 }, () => ({ x: Math.random(), y: Math.random(), r: Math.random() * 1.2 + .3, phase: Math.random() * 6 }));
    const pool = new FireworksPool();
    const resize = () => {
      width = innerWidth; height = innerHeight;
      const dpr = Math.min(devicePixelRatio || 1, 1.5);
      canvas.width = width * dpr; canvas.height = height * dpr;
      canvas.style.width = width + 'px'; canvas.style.height = height + 'px'; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    const draw = (time: number) => {
      const dt = last ? Math.min((time - last) / 1000, .04) : 0; last = time; elapsed += dt;
      ctx.clearRect(0, 0, width, height);
      for (const star of stars) {
        ctx.globalAlpha = .16 + (Math.sin(elapsed * .6 + star.phase) + 1) * (calm ? .12 : .23);
        ctx.fillStyle = '#f6d3ad';
        ctx.beginPath(); ctx.arc(star.x * width, ((star.y - elapsed * (calm ? .002 : .005)) % 1 + 1) % 1 * height, star.r, 0, Math.PI * 2); ctx.fill();
      }
      if (burst && !burstDone && !reduced && elapsed > .5) { const x = width * (width > 640 ? .72 : .5); pool.burst(x, height * .5, 0, width < 650, 0); pool.petals(x, height * .5, 26); play('chime'); burstDone = true; }
      if (fireworks && !reduced && elapsed > nextBurst) {
        nextBurst = elapsed + (pattern < 5 ? .38 : 1.1);
        const x = width * (.12 + Math.random() * .76), y = height * (.12 + Math.random() * .35);
        pool.burst(x, y, pattern++ % 4, width < 650); if (pattern % 3 === 0) pool.petals(x, y, 8); if (pattern < 9) play('boom');
        secondaryX = x; secondaryY = y; secondaryAt = elapsed + .65;
      }
      if (secondaryAt && elapsed > secondaryAt) {
        pool.burst(secondaryX + 22, secondaryY + 15, 1, true, 0); secondaryAt = 0;
      }
      pool.render(ctx, dt);
      if (!reduced && !document.hidden) frame = requestAnimationFrame(draw);
    };
    const visibility = () => { cancelAnimationFrame(frame); last = 0; if (!document.hidden) frame = requestAnimationFrame(draw); };
    const onResize = () => { resize(); if (reduced) draw(performance.now()); };
    const onBurst = (event: Event) => {
      if (reduced) return;
      const { x, y, kind } = (event as CustomEvent<BurstDetail>).detail;
      if (kind === 'confetti') pool.confetti(x, y); else if (kind === 'petals') pool.petals(x, y); else pool.sparkle(x, y);
    };
    window.addEventListener(burstEvent, onBurst);
    resize(); frame = requestAnimationFrame(draw);
    window.addEventListener('resize', onResize); document.addEventListener('visibilitychange', visibility);
    return () => { cancelAnimationFrame(frame); window.removeEventListener(burstEvent, onBurst); window.removeEventListener('resize', onResize); document.removeEventListener('visibilitychange', visibility); };
  }, [fireworks, calm, reduced, burst]);
  return <><canvas ref={ref} className="atmosphere" aria-hidden="true" />
    <div className={'petals ' + (calm ? 'petals-calm' : '')} aria-hidden="true">{Array.from({ length: calm ? 3 : 7 }, (_, i) =>
      <i key={i} style={{ left: (i * 17 % 100) + '%', animationDelay: -i * 3 + 's', animationDuration: 20 + i * 2 + 's' }} />)}</div>
  </>;
}
