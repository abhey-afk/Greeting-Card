import { motion, useReducedMotion } from 'framer-motion';
import { Heart } from 'lucide-react';
export default function Envelope({ open, paused }: { open: boolean; paused: boolean }) {
 const preference = useReducedMotion(); const reduced = preference || paused;
 return <div className="envelope-stage" aria-hidden="true">
   <div className="orbit orbit-one"/><div className="orbit orbit-two"/><span className="orbit-star star-one">✦</span><span className="orbit-star star-two">✧</span>
   <motion.div className="envelope" animate={{ y: open ? 12 : reduced ? 0 : [0, -9, 0], rotate: open ? 0 : -7 }} transition={{ duration: reduced ? 0 : open ? .8 : 5, repeat: open || reduced ? 0 : Infinity }}>
     <div className="envelope-back"/>
     <motion.div className="envelope-note" animate={{ y: open ? -100 : 0, opacity: open ? 1 : .65 }} transition={{duration:reduced ? 0 : .85,delay:reduced ? 0 : .25}}><span>just for you</span><span>✧</span></motion.div>
     <div className="envelope-front"/>
     <motion.div className="envelope-flap" animate={{rotateX:open ? 180 : 0}} transition={{duration:reduced ? 0 : .6}}/>
     <motion.div className="wax-seal" animate={{opacity:open ? 0 : 1,scale:open ? .6 : 1}}><Heart size={25} strokeWidth={1}/></motion.div>
   </motion.div><span className="envelope-caption">SEALED WITH A LITTLE LOVE</span>
 </div>
}
