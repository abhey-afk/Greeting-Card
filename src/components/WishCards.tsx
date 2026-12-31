import { useLayoutEffect, useRef, useState } from 'react';
import type { PointerEvent } from 'react';
import { Plus, Minus } from 'lucide-react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import gsap from 'gsap';
import { greetingConfig as config } from '../config/greeting';

function WishArt({ index }: { index: number }) {
  return <div className={'wish-art wish-art-' + index} aria-hidden="true">
    {index === 0 ? <><div className="wish-orb" /><div className="orb-orbit" />{Array.from({ length: 9 }, (_, i) => <i key={i} style={{ '--i': i } as React.CSSProperties} />)}</>
      : index === 1 ? <><svg viewBox="0 0 240 125"><path d="M20 115Q130 100 170 15M45 125Q138 97 192 23M85 128Q160 83 218 20" /><path className="trail-tip" d="m170 3 3 9 9 3-9 3-3 9-3-9-9-3 9-3Z" /></svg></>
      : <svg viewBox="0 0 240 125">{[0, 1, 2, 3].map(i => <path key={i} style={{ animationDelay: -i + 's' }} d={'M-10 ' + (55 + i * 12) + ' Q50 ' + (10 + i * 16) + ' 120 ' + (55 + i * 12) + ' T250 ' + (55 + i * 12)} />)}</svg>}
  </div>;
}

function WishCard({ index, quiet }: { index: number; quiet: boolean }) {
  const [active, setActive] = useState(false);
  const ref = useRef<HTMLButtonElement>(null);
  const x = useMotionValue(0), y = useMotionValue(0);
  const rotateX = useSpring(x, { stiffness: 160, damping: 20 });
  const rotateY = useSpring(y, { stiffness: 160, damping: 20 });
  const wish = config.wishes[index];
  useLayoutEffect(() => {
    if (quiet || !active) return;
    const context = gsap.context(() => {
      gsap.timeline().fromTo('.wish-message', { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: .55, ease: 'power2.out' })
        .fromTo('.wish-art', { scale: .9 }, { scale: 1, duration: .8, ease: 'back.out(1.4)' }, 0);
    }, ref);
    return () => context.revert();
  }, [active, quiet]);
  const tilt = (event: PointerEvent<HTMLButtonElement>) => {
    if (quiet || event.pointerType !== 'mouse') return;
    const bounds = event.currentTarget.getBoundingClientRect();
    x.set(-((event.clientY - bounds.top) / bounds.height - .5) * 10);
    y.set(((event.clientX - bounds.left) / bounds.width - .5) * 10);
  };
  return <div className="wish-entry"><motion.button ref={ref} className={'wish-card ' + (active ? 'revealed' : '')}
    style={{ rotateX: quiet ? 0 : rotateX, rotateY: quiet ? 0 : rotateY }} whileTap={{ scale: .98 }}
    onPointerMove={tilt} onPointerLeave={() => { x.set(0); y.set(0); }}
    onClick={() => setActive(!active)} aria-expanded={active} aria-controls={'wish-' + index}>
    <span className="wish-number">WISH 0{index + 1}</span><WishArt index={index} />
    <h2>{wish.title}</h2><span className="wish-copy wish-message" id={'wish-' + index}>{active ? wish.message : 'A little wish, waiting to be opened.'}</span>
    <span className="wish-action">{active ? 'Close wish' : 'Unwrap this wish'}{active ? <Minus size={14} /> : <Plus size={14} />}</span>
  </motion.button></div>;
}
export default function WishCards({ quiet = false }: { quiet?: boolean }) {
  return <div className="wish-grid">{config.wishes.map((wish, i) => <WishCard key={wish.title} index={i} quiet={quiet} />)}</div>;
}
