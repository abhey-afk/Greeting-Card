import { Heart } from 'lucide-react';
import { useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import Envelope from '../components/Envelope';
import EnvelopeScan from '../components/EnvelopeScan';
import ChattyButton from '../components/ChattyButton';
import Spark from '../components/Spark';
import CinematicText from '../components/CinematicText';
import ChapterButton from '../components/ChapterButton';
import { greetingConfig as c } from '../config/greeting';
import type { SceneProps } from './types';

export default function MysteryScene({ quiet, next, phase }: SceneProps) {
  const opening = phase === 'open', started = phase !== 'idle';
  const [awake, setAwake] = useState(false);
  const camera = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    if (!opening || quiet) return;
    const context = gsap.context(() => {
      gsap.timeline().to(camera.current, { scale: 1.18, z: 70, duration: .9, ease: 'power2.inOut' })
        .to(camera.current, { scale: 3.3, opacity: 0, filter: 'blur(10px)', duration: .8, ease: 'power3.in' });
    });
    return () => context.revert();
  }, [opening, quiet]);
  return <>
    <div className="intro-copy">
      <p className="eyebrow">TOP SECRET NEW YEAR DELIVERY</p>
      <h1 tabIndex={-1}><CinematicText text={c.introTitle[0]} /><br /><em><CinematicText text={c.introTitle[1]} /></em></h1>
      <p className="description chapter-detail">{c.introDescription}</p>
      <div className="chapter-detail intro-action"><ChapterButton onClick={next} disabled={started}>{started ? 'Opening your surprise...' : 'Open Your Surprise'}</ChapterButton></div>
      <p className="quiet-note chapter-detail"><Heart size={12} />{c.openingMessage}</p>
    </div>
    <div className="envelope-camera" ref={camera}><Envelope open={opening} paused={quiet} />
      {phase === 'scan' ? <EnvelopeScan />
        : phase === 'idle' && <ChattyButton className="sleepy-guard" label="A tiny sleeping star" lines={c.secrets.sleepy} onTap={count => setAwake(count === 2)}><Spark mood={awake ? 'shock' : 'sleepy'} size={62} /></ChattyButton>}</div>
    <div className="intro-footnote"><span>CONFIDENTIALITY: EXTREMELY SERIOUS</span><span>Made to be felt. Not rushed.</span><span className="tiny-star">✦</span></div>
  </>;
}
