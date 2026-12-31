import { useState } from 'react';
import { Sun, Sparkles, Feather, Plus, Minus } from 'lucide-react';
import { motion } from 'framer-motion';
import { greetingConfig as config } from '../config/greeting';
const icons=[Sun,Sparkles,Feather];
export default function WishCards(){const [opened,setOpened]=useState<number[]>([]);
 return <div className="wish-grid">{config.wishes.map((wish,i)=>{const Icon=icons[i];const active=opened.includes(i);return <motion.button key={wish.title} className={'wish-card '+(active?'revealed':'')} whileHover={{y:-6,rotateX:3}} onClick={()=>setOpened(active?opened.filter(v=>v!==i):[...opened,i])} aria-expanded={active} aria-controls={'wish-'+i}>
  <span className="wish-number">0{i+1}</span><Icon className="wish-icon" size={38} strokeWidth={1}/><h2>{wish.title}</h2><span className="wish-copy" id={'wish-'+i}>{active?wish.message:'A little wish, just for you.'}</span><span className="wish-action">{active?'Close wish':'Unwrap this wish'}{active?<Minus size={14}/>:<Plus size={14}/>}</span>
 </motion.button>})}</div>;
}
