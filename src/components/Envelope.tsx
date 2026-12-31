import { motion, useReducedMotion, useMotionValue, useSpring } from 'framer-motion';
import { Heart, Sparkles } from 'lucide-react';
import type { PointerEvent } from 'react';
import { greetingConfig as c } from '../config/greeting';

export default function Envelope({ open, paused }: { open: boolean; paused: boolean }) {
  const preference = useReducedMotion();
  const reduced = preference || paused;
  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const rotateX = useSpring(tiltX, { stiffness: 100, damping: 18 });
  const rotateY = useSpring(tiltY, { stiffness: 100, damping: 18 });

  function tilt(event: PointerEvent<HTMLDivElement>) {
    if (reduced || event.pointerType !== 'mouse') return;
    const bounds = event.currentTarget.getBoundingClientRect();
    tiltX.set(-(event.clientY - bounds.top - bounds.height / 2) / 30);
    tiltY.set((event.clientX - bounds.left - bounds.width / 2) / 30);
  }

  return (
    <div className={'envelope-stage ' + (open ? 'is-opening' : '')} aria-hidden="true"
      onPointerMove={tilt} onPointerLeave={() => { tiltX.set(0); tiltY.set(0); }}>
      <div className="gift-halo" />
      <div className="orbit orbit-one" /><div className="orbit orbit-two" />
      <div className="orbit orbit-three" />
      <span className="orbit-star star-one">✦</span>
      <span className="orbit-star star-two">✧</span>
      <span className="orbit-star star-three">✦</span>
      <div className="floating-note note-one"><Sparkles size={14} /><span>a little magic inside</span></div>
      <div className="floating-note note-two"><Heart size={13} /><span>made just for {c.herName}</span></div>
      <span className="floating-heart heart-one">♡</span>
      <span className="floating-heart heart-two">♡</span>
      <motion.div className="gift-tilt" style={{ rotateX: reduced ? 0 : rotateX, rotateY: reduced ? 0 : rotateY }}>
        <motion.div className="envelope"
          animate={{ y: open ? 12 : reduced ? 0 : [0, -13, 0], rotate: open ? 0 : -8 }}
          transition={{ duration: reduced ? 0 : open ? .8 : 5, repeat: open || reduced ? 0 : Infinity }}>
          <div className="envelope-back" />
          <motion.div className="envelope-note"
            animate={{ y: open ? -115 : -12, opacity: open ? 1 : .9, rotateX: open ? [-55, 8, 0] : 0 }}
            transition={{ duration: reduced ? 0 : .85, delay: reduced ? 0 : .25 }}>
            <span>for {c.herName}</span><Heart size={22} strokeWidth={1} />
          </motion.div>
          <div className="envelope-front"><span className="envelope-emboss">a little love, enclosed.</span></div>
          <motion.div className="envelope-flap" animate={{ rotateX: open ? 180 : 0 }} transition={{ duration: reduced ? 0 : .6 }} />
          <motion.div className="wax-seal" animate={{ opacity: open ? 0 : 1, scale: open ? .6 : 1 }}>
            <Heart size={25} strokeWidth={1.2} />
          </motion.div>
          <div className="envelope-shimmer" />
        </motion.div>
      </motion.div>
      <span className="envelope-caption"><span /> SEALED WITH A LITTLE LOVE <span /></span>
    </div>
  );
}
