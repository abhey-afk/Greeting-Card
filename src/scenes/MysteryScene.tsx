import { Heart } from 'lucide-react';
import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import Envelope from '../components/Envelope';
import CinematicText from '../components/CinematicText';
import ChapterButton from '../components/ChapterButton';
import { greetingConfig as c } from '../config/greeting';
import type { SceneProps } from './types';

export default function MysteryScene({ quiet, next, opening = false }: SceneProps) {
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
      <p className="eyebrow">A MOMENT, JUST FOR YOU</p>
      <h1 tabIndex={-1}><CinematicText text={c.introTitle[0]} /><br /><em><CinematicText text={c.introTitle[1]} /></em></h1>
      <p className="description chapter-detail">{c.introDescription}</p>
      <div className="chapter-detail intro-action"><ChapterButton onClick={next} disabled={opening}>{opening ? 'Opening your surprise...' : 'Open Your Surprise'}</ChapterButton></div>
      <p className="quiet-note chapter-detail"><Heart size={12} />{c.openingMessage}</p>
    </div>
    <div className="envelope-camera" ref={camera}><Envelope open={opening} paused={quiet} /></div>
    <div className="intro-footnote"><span>AN EXPERIENCE IN SEVEN CHAPTERS</span><span>Made to be felt. Not rushed.</span><span className="tiny-star">✦</span></div>
  </>;
}
