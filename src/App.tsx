import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, Sparkles, Moon, Pause, Play } from 'lucide-react';
import { greetingConfig as c } from './config/greeting';
import Atmosphere from './components/Atmosphere';
import SceneDecor from './components/SceneDecor';
import SceneManager from './components/SceneManager';
import WorldGate from './components/WorldGate';
import ExperienceLoader from './components/ExperienceLoader';

const labels = ['The mystery', 'Enter the moment', 'Your name in light', 'The letter', 'Three wishes', 'New beginnings', 'One last thing'];
export default function App() {
  const [chapter, setChapter] = useState(0), [opening, setOpening] = useState(false), [paused, setPaused] = useState(false);
  const [transitioning, setTransitioning] = useState(false);
  const reduced = useReducedMotion(), quiet = Boolean(reduced || paused);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const app = useRef<HTMLDivElement>(null);
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);
  const go = useCallback((target: number) => {
    const destination = Math.max(0, Math.min(6, target));
    if (destination === chapter) return;
    setTransitioning(true);
    setChapter(destination);
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [chapter]);
  const next = useCallback(() => go(chapter + 1), [chapter, go]);
  const open = useCallback(() => {
    if (opening) return;
    setOpening(true);
    timer.current = setTimeout(() => { setOpening(false); go(1); }, quiet ? 0 : 1800);
  }, [opening, quiet, go]);
  const replay = useCallback(() => {
    if (timer.current) clearTimeout(timer.current);
    setOpening(false); go(0);
  }, [go]);
  useEffect(() => {
    if (quiet || !matchMedia('(pointer: fine)').matches) return;
    const target = app.current;
    if (!target) return;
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
  return <MotionConfig reducedMotion={quiet ? 'always' : 'user'}><div ref={app} className={'app cinema ' + (quiet ? 'motion-paused ' : '') + (opening ? 'opening ' : '')} data-scene={chapter}>
    <ExperienceLoader /><SceneDecor /><WorldGate chapter={chapter} quiet={quiet} />
    {!paused && <Atmosphere fireworks={chapter === 5} calm={chapter === 3 || chapter === 6} burst={opening} />}
    <div className="cursor-light" aria-hidden="true" /><div className="opening-flash" aria-hidden="true" />
    <header className="site-header">
      <a className="wordmark" href="#invitation" onClick={event => { event.preventDefault(); replay(); }} aria-label="For you, return to invitation"><Sparkles size={19} strokeWidth={1} />for you<span className="wordmark-dot">.</span></a>
      <div className="header-right"><span className="edition">A NEW YEAR NOTE <span>·</span> {c.year}</span>
        <button className="icon-button" onClick={() => setPaused(!paused)} aria-label={paused ? 'Resume animations' : 'Pause animations'} aria-pressed={paused}>{paused ? <Play size={15} /> : <Pause size={15} />}</button>
      </div>
    </header>
    <main id="invitation"><AnimatePresence mode="wait">
      <motion.div key={chapter} className="chapter-shell" inert={transitioning} initial="initial" animate="enter" exit="exit" variants={{ initial: { opacity: 0 }, enter: { opacity: 1 }, exit: { opacity: 0 } }} onAnimationComplete={phase => { if (phase === 'enter') setTransitioning(false); }} transition={{ duration: quiet ? 0 : .35 }}>
        <SceneManager chapter={chapter} quiet={quiet} next={chapter === 0 ? open : next} opening={opening} replay={replay} />
      </motion.div>
    </AnimatePresence></main>
    <footer className="site-footer"><div className="footer-caption"><Moon size={12} /><span>A LITTLE NEW YEAR MAGIC</span></div>
      <div className="scene-progress" aria-label={'Chapter ' + (chapter + 1) + ' of 7: ' + labels[chapter]}>{labels.map((label, i) => <span key={label} className={i === chapter ? 'active' : i < chapter ? 'complete' : ''} />)}<span className="scene-count">0{chapter + 1} / 07</span></div>
      <div className="footer-end">{chapter > 0 ? <button className="back-button" onClick={() => go(chapter - 1)}><ArrowLeft size={13} />Back</button> : <span>TAKE YOUR TIME. THIS IS YOUR MOMENT.</span>}</div>
    </footer>
  </div></MotionConfig>;
}
