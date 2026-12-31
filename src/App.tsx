import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, FastForward, Pause, Play, RotateCcw, Sparkles, Volume2, VolumeX } from 'lucide-react';
import { greetingConfig as c } from './config/greeting';
import Atmosphere from './components/Atmosphere';
import SceneDecor from './components/SceneDecor';
import SceneManager from './components/SceneManager';
import WorldGate from './components/WorldGate';
import ExperienceLoader from './components/ExperienceLoader';
import { scanLength } from './components/EnvelopeScan';
import { sceneLabels, sceneOrder, type EnvelopePhase, type SceneId } from './scenes/types';
import { burstAt } from './utils/burst';
import { setSound } from './utils/sound';

const worlds: Partial<Record<SceneId, number>> = { hello: 0, envelope: 0, moment: 1, name: 2 };

export default function App() {
  const [index, setIndex] = useState(0), [phase, setPhase] = useState<EnvelopePhase>('idle'), [paused, setPaused] = useState(false);
  const [transitioning, setTransitioning] = useState(false), [run, setRun] = useState(0);
  const [skip, setSkip] = useState(0), [busy, setBusy] = useState(false), [sound, updateSound] = useState(false), [revealed, setRevealed] = useState(false);
  const chapter = sceneOrder[index];
  const reduced = useReducedMotion(), quiet = Boolean(reduced || paused);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const app = useRef<HTMLDivElement>(null);
  const clear = () => { if (timer.current) clearTimeout(timer.current); timer.current = null; };
  useEffect(() => clear, []);
  const go = useCallback((target: number) => {
    clear();
    const destination = Math.max(0, Math.min(sceneOrder.length - 1, target));
    setPhase('idle');
    if (destination === index) return;
    setTransitioning(true); setBusy(false); setRevealed(false);
    setIndex(destination);
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [index]);
  const openEnvelope = useCallback(() => {
    if (phase !== 'idle') return;
    if (quiet) { go(index + 1); return; }
    setPhase('scan'); setBusy(true);
    timer.current = setTimeout(() => {
      setPhase('open');
      timer.current = setTimeout(() => go(index + 1), 1800);
    }, scanLength);
  }, [phase, quiet, go, index]);
  const next = useCallback(() => { if (chapter === 'envelope') openEnvelope(); else go(index + 1); }, [chapter, go, index, openEnvelope]);
  const replay = useCallback(() => {
    go(0);
    if (index === 0) setRun(value => value + 1);
  }, [go, index]);
  const requestSkip = useCallback(() => {
    if (phase !== 'idle') { go(index + 1); return; }
    setSkip(value => value + 1);
  }, [phase, go, index]);
  const onReveal = useCallback(() => setRevealed(true), []);
  const toggleSound = () => updateSound(setSound(!sound));
  useEffect(() => () => { setSound(false); }, []);
  useEffect(() => {
    const visibility = () => { if (sound) setSound(!document.hidden); };
    document.addEventListener('visibilitychange', visibility);
    return () => document.removeEventListener('visibilitychange', visibility);
  }, [sound]);
  useEffect(() => {
    const target = app.current;
    if (quiet || !target) return;
    if (!matchMedia('(pointer: fine)').matches) {
      const touch = (event: PointerEvent) => { if (!(event.target as Element).closest('button,a,.letter-paper')) burstAt(event.clientX, event.clientY); };
      target.addEventListener('pointerdown', touch);
      return () => target.removeEventListener('pointerdown', touch);
    }
    let frame = 0, x = 50, y = 50;
    const move = (event: PointerEvent) => {
      x = event.clientX / innerWidth * 100; y = event.clientY / innerHeight * 100;
      if (!frame) frame = requestAnimationFrame(() => {
        target.style.setProperty('--cursor-x', x + '%'); target.style.setProperty('--cursor-y', y + '%'); frame = 0;
      });
    };
    target.addEventListener('pointermove', move);
    return () => { target.removeEventListener('pointermove', move); cancelAnimationFrame(frame); };
  }, [quiet]);
  const dark = chapter === 'newyear' && !revealed && !quiet;
  return <MotionConfig reducedMotion={quiet ? 'always' : 'user'}><div ref={app} className={'app cinema ' + (quiet ? 'motion-paused ' : '') + (phase === 'open' ? 'opening ' : '') + (dark ? 'lights-out' : '')} data-scene={chapter}>
    <ExperienceLoader /><SceneDecor /><WorldGate chapter={worlds[chapter] ?? 4} quiet={quiet} />
    {!paused && <Atmosphere fireworks={chapter === 'newyear' && revealed} calm={chapter === 'letter' || chapter === 'final'} burst={phase === 'open'} />}
    <div className="cursor-light" aria-hidden="true" /><div className="opening-flash" aria-hidden="true" />
    {!quiet && index > 0 && <div className="scene-sweep" key={'sweep-' + index} aria-hidden="true" />}
    <header className="site-header">
      <a className="wordmark" href="#invitation" onClick={event => { event.preventDefault(); replay(); }} aria-label={'For ' + c.herName + ', return to the beginning'}><Sparkles size={19} strokeWidth={1} />for {c.herName}<span className="wordmark-dot">.</span></a>
      <div className="header-right">
        {busy && !quiet && <button className="skip-button" onClick={requestSkip}>Skip<FastForward size={13} /><span className="sr-only"> animation</span></button>}
        <button className="icon-button" onClick={toggleSound} aria-label={sound ? 'Turn sound off' : 'Turn sound on'} aria-pressed={sound}>{sound ? <Volume2 size={16} /> : <VolumeX size={16} />}</button>
        <button className="icon-button" onClick={() => setPaused(!paused)} aria-label={paused ? 'Resume animations' : 'Pause animations'} aria-pressed={paused}>{paused ? <Play size={15} /> : <Pause size={15} />}</button>
      </div>
    </header>
    <main id="invitation"><AnimatePresence mode="wait">
      <motion.div key={chapter + run} className="chapter-shell" inert={transitioning} initial="initial" animate="enter" exit="exit" variants={{ initial: { opacity: 0 }, enter: { opacity: 1 }, exit: { opacity: 0 } }} onAnimationComplete={stage => { if (stage === 'enter') setTransitioning(false); }} transition={{ duration: quiet ? 0 : .35 }}>
        <SceneManager chapter={chapter} quiet={quiet} next={next} replay={replay} skip={skip} requestSkip={requestSkip} setBusy={setBusy} phase={phase} onReveal={onReveal} />
      </motion.div>
    </AnimatePresence></main>
    <footer className="site-footer">
      <div className="footer-side">{index > 0 && <button className="back-button" onClick={() => go(index - 1)}><ArrowLeft size={13} />Back</button>}</div>
      <div className="scene-progress" role="img" aria-label={'Chapter ' + (index + 1) + ' of ' + sceneOrder.length + ': ' + sceneLabels[chapter]}>{sceneOrder.map((id, i) => <span key={id} className={i === index ? 'active' : i < index ? 'complete' : ''} />)}</div>
      <div className="footer-side footer-restart">{index > 0 && <button className="back-button" onClick={replay}><RotateCcw size={12} />Restart</button>}</div>
    </footer>
  </div></MotionConfig>;
}
