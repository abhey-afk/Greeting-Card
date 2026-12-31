import { useEffect, useRef, useState } from 'react';
import ChapterButton from '../components/ChapterButton';
import SparkSays from '../components/SparkSays';
import { greetingConfig as c } from '../config/greeting';
import { burstFrom } from '../utils/burst';
import { play } from '../utils/sound';
import type { SceneProps } from './types';

/** Two short beats: Spark interrupts the drama, then runs a very serious scan. */
export default function VibeCheckScene({ next, quiet, skip, setBusy }: SceneProps) {
  const [scanning, setScanning] = useState(false);
  const [step, setStep] = useState(0);
  const panel = useRef<HTMLDivElement>(null), heading = useRef<HTMLHeadingElement>(null);
  const seenSkip = useRef(skip);
  const total = c.vibes.steps.length, done = step >= total;
  useEffect(() => { setBusy(scanning && !done); }, [scanning, done, setBusy]);
  useEffect(() => {
    if (!scanning || done) return;
    if (quiet || seenSkip.current !== skip) { setStep(total); return; }
    const timer = setTimeout(() => setStep(step + 1), 850);
    return () => clearTimeout(timer);
  }, [scanning, step, done, quiet, skip, total]);
  useEffect(() => { if (scanning) heading.current?.focus({ preventScroll: true }); }, [scanning]);
  useEffect(() => { if (done) { burstFrom(panel.current, 'confetti'); play('chime'); } }, [done]);
  if (!scanning) return <div className="center-content interruption">
    <h1 tabIndex={-1}><span className="pop-line">{c.vibes.interruption[0]}</span><em className="pop-line pop-late">{c.vibes.interruption[1]}</em></h1>
    <div className="walk-in"><SparkSays mood="sign" size={150} text={c.vibes.interruptionSpark} /></div>
    <ChapterButton onClick={() => { seenSkip.current = skip; setScanning(true); play('pop'); }}>Continue</ChapterButton>
  </div>;
  return <div className="center-content vibes-content">
    <div className="vibe-panel" ref={panel}>
      <div className="vibe-bar-top" aria-hidden="true"><i /><i /><i /><span>vibe-checker.exe</span></div>
      <h1 ref={heading} tabIndex={-1}>{done ? c.vibes.result : c.vibes.title}</h1>
      <div className="vibe-track" role="progressbar" aria-label="Vibe check" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(Math.min(1, step / total) * 100)}>
        <span style={{ transform: `scaleX(${done ? 1 : (step + .75) / (total + .2)})` }} /></div>
      <p className="vibe-step">{done ? c.vibes.clear : c.vibes.steps[step]}</p>
    </div>
    <SparkSays mood={done ? 'celebrate' : 'inspect'} size={110} text={done ? c.vibes.done : c.vibes.searching} />
    <ChapterButton onClick={next}>A letter for you</ChapterButton>
  </div>;
}
