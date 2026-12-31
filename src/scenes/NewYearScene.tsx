import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import WorldGate from '../components/WorldGate';
import ChapterButton from '../components/ChapterButton';
import EnergySphere from '../components/EnergySphere';
import SparkSays from '../components/SparkSays';
import { greetingConfig as c } from '../config/greeting';
import type { SceneProps } from './types';

const beat = 850;
export default function NewYearScene(props: SceneProps) {
  const { quiet, skip, setBusy, onReveal } = props;
  const [count, setCount] = useState(4);
  const seenSkip = useRef(skip);
  const revealed = quiet || count <= 0;
  useEffect(() => {
    if (revealed) { onReveal(); return; }
    setBusy(true);
    if (seenSkip.current !== skip) { seenSkip.current = skip; setCount(0); return; }
    const timer = setTimeout(() => setCount(count - 1), beat);
    return () => clearTimeout(timer);
  }, [count, revealed, skip, setBusy, onReveal]);
  if (!revealed) return <div className="countdown-stage">
    <h1 className="sr-only" tabIndex={-1}>{c.year} is arriving</h1>
    <EnergySphere duration={beat * 4} />
    <p className="countdown" key={count} role="status">{count < 4 ? count : <span className="sr-only">Get ready</span>}</p>
  </div>;
  return <Reveal {...props} />;
}

function Reveal({ next, quiet, skip, setBusy }: SceneProps) {
  const root = useRef<HTMLDivElement>(null), timeline = useRef<gsap.core.Timeline | null>(null), seenSkip = useRef(skip);
  const [tripped, setTripped] = useState(quiet);
  useLayoutEffect(() => {
    if (quiet) { setBusy(false); return; }
    const context = gsap.context(() => {
      setBusy(true);
      timeline.current = gsap.timeline({ defaults: { ease: 'power3.out' }, onComplete: () => setBusy(false) })
        .fromTo('.reveal-flash', { opacity: .95 }, { opacity: 0, duration: 1.3, ease: 'power2.out' }, 0)
        .from('.year-frame', { scale: .3, opacity: 0, filter: 'blur(18px)', duration: 2, ease: 'expo.out' }, .05)
        .from('.newyear-content>.eyebrow, .hello', { opacity: 0, y: 14, duration: .8, stagger: .15 }, .7)
        .from('.newyear-motto', { y: 20, opacity: 0, letterSpacing: '.65em', duration: 1.4 }, 1)
        .from('.reveal-late', { y: 18, opacity: 0, duration: .8, stagger: .3 }, 1.5);
    }, root);
    return () => { timeline.current = null; context.revert(); };
  }, [quiet, setBusy]);
  useEffect(() => {
    if (seenSkip.current === skip) return;
    seenSkip.current = skip; timeline.current?.progress(1);
  }, [skip]);
  useEffect(() => {
    root.current?.querySelector('h1')?.focus({ preventScroll: true });
    if (quiet) return;
    const timer = setTimeout(() => setTripped(true), 5600);
    return () => clearTimeout(timer);
  }, [quiet]);
  return <div className="center-content newyear-content" ref={root}>
    <div className="reveal-flash" aria-hidden="true" />
    <p className="eyebrow">{c.newYearMessage}</p>
    <h1 tabIndex={-1} className="year-heading"><span className="hello">HELLO</span><span className="sr-only">{c.year}</span></h1>
    <div className="year-frame" aria-hidden="true"><span className="year">{c.year}</span><WorldGate chapter={5} quiet={quiet} mode="year" /></div>
    <p className="newyear-motto">{c.newYearMotto}</p>
    <p className="serif-subtitle reveal-late">{c.newYearWish}</p>
    <div className="reveal-late party-corner"><p className="year-joke">{c.newYearJoke}</p>
      <SparkSays mood="party" size={104} text={tripped ? c.partySpark : undefined} /></div>
    <div className="reveal-late"><ChapterButton onClick={next}>One last thing</ChapterButton></div>
  </div>;
}
