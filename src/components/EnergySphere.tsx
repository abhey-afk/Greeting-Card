import { useEffect, useRef } from 'react';

/** A spark that swells into an orbiting sphere of light. Canvas 2D, no per-frame React work. */
export default function EnergySphere({ duration }: { duration: number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current, ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    const size = canvas.offsetWidth, dpr = Math.min(devicePixelRatio || 1, 1.5), count = innerWidth < 650 ? 260 : 620;
    canvas.width = canvas.height = size * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const points = Array.from({ length: count }, () => {
      const z = Math.random() * 2 - 1, a = Math.random() * Math.PI * 2, r = Math.sqrt(1 - z * z), shell = .75 + Math.random() * .6;
      return [Math.cos(a) * r * shell, z * shell, Math.sin(a) * r * shell, Math.random()];
    });
    const begin = performance.now();
    let frame = 0;
    const draw = (now: number) => {
      const t = (now - begin) / 1000, p = Math.min(1, t * 1000 / duration), grow = p * p * (3 - 2 * p), radius = 3 + grow * size * .29, turn = t * (.8 + p * 2.6);
      ctx.clearRect(0, 0, size, size); ctx.globalCompositeOperation = 'lighter';
      const glow = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, radius * 1.7 + 6);
      glow.addColorStop(0, '#fff6dc'); glow.addColorStop(.16, '#ffd694cc'); glow.addColorStop(.5, '#d6698c44'); glow.addColorStop(1, '#0000');
      ctx.globalAlpha = .75; ctx.fillStyle = glow; ctx.fillRect(0, 0, size, size);
      for (const [x, y, z, seed] of points) {
        if (seed > p * 1.6) continue;
        const cos = Math.cos(turn), sin = Math.sin(turn), px = x * cos - z * sin, pz = x * sin + z * cos, depth = 1 / (1.9 - pz * .6);
        ctx.globalAlpha = Math.max(.08, .3 + pz * .5); ctx.fillStyle = seed > .5 ? '#ffd9a0' : '#ffb3cd';
        ctx.beginPath(); ctx.arc(size / 2 + px * radius * depth * 1.9, size / 2 + (y + px * .22) * radius * depth * 1.9, (.6 + seed) * depth * 2, 0, Math.PI * 2); ctx.fill();
      }
      frame = requestAnimationFrame(draw);
    };
    frame = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(frame);
  }, [duration]);
  return <canvas ref={ref} className="energy-sphere" aria-hidden="true" />;
}
