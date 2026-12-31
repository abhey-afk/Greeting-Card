import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';
export default function Atmosphere({ fireworks = false }: { fireworks?: boolean }) {
 const ref = useRef<HTMLCanvasElement>(null);
 const reduced = useReducedMotion();
 useEffect(() => {
  const canvas=ref.current; if(!canvas) return;
  const ctx=canvas.getContext('2d'); if(!ctx) return;
  let width=0,height=0,frame=0,last=0,elapsed=0,nextBurst=.3;
  const stars=Array.from({length:55},()=>({x:Math.random(),y:Math.random(),r:Math.random()*1.3+.3,phase:Math.random()*6}));
  let sparks: {x:number;y:number;vx:number;vy:number;life:number;max:number}[]=[];
  const resize=()=>{width=innerWidth;height=innerHeight;const dpr=Math.min(devicePixelRatio||1,2);canvas.width=width*dpr;canvas.height=height*dpr;canvas.style.width=width+'px';canvas.style.height=height+'px';ctx.setTransform(dpr,0,0,dpr,0,0);};
  const draw=(time:number)=>{
   const dt=Math.min((time-last)/1000||0,.04);last=time;elapsed+=dt;
   ctx.clearRect(0,0,width,height);
   for(const star of stars){ctx.globalAlpha=.2+(Math.sin(elapsed*.6+star.phase)+1)*.25;ctx.fillStyle='#f5d7a4';ctx.beginPath();ctx.arc(star.x*width,((star.y-elapsed*.007)%1+1)%1*height,star.r,0,Math.PI*2);ctx.fill();}
   if(fireworks&&!reduced&&elapsed>nextBurst){nextBurst=elapsed+1.25;const x=width*(.15+Math.random()*.7),y=height*(.12+Math.random()*.4);for(let i=0;i<65;i++){const angle=Math.PI*2*i/65,speed=35+Math.random()*100;const life=1.4+Math.random();sparks.push({x,y,vx:Math.cos(angle)*speed,vy:Math.sin(angle)*speed,life,max:life});}}
   sparks=sparks.filter(p=>p.life>0).slice(-260);
   for(const p of sparks){p.life-=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=22*dt;p.vx*=Math.pow(.98,dt*60);ctx.globalAlpha=Math.max(0,p.life/p.max)*.8;ctx.fillStyle='#f5d7a4';ctx.beginPath();ctx.arc(p.x,p.y,1.5,0,Math.PI*2);ctx.fill();}
   ctx.globalAlpha=1;if(!reduced&&!document.hidden)frame=requestAnimationFrame(draw);
  };
  const visibility=()=>{cancelAnimationFrame(frame);last=0;if(!document.hidden)frame=requestAnimationFrame(draw);};
  resize();frame=requestAnimationFrame(draw);window.addEventListener('resize',resize);document.addEventListener('visibilitychange',visibility);
  return()=>{cancelAnimationFrame(frame);window.removeEventListener('resize',resize);document.removeEventListener('visibilitychange',visibility);};
 },[fireworks,reduced]);
 return <><canvas ref={ref} className="atmosphere" aria-hidden="true"/><div className="petals" aria-hidden="true">{Array.from({length:7},(_,i)=><i key={i} style={{left:(i*17%100)+'%',animationDelay:-i*3+'s',animationDuration:18+i*2+'s'}}/>)}</div></>;
}
