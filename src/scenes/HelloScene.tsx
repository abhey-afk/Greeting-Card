import { useEffect, useRef, useState } from 'react';
import ChapterButton from '../components/ChapterButton';
import CinematicText from '../components/CinematicText';
import SparkSays from '../components/SparkSays';
import type { SparkMood } from '../components/Spark';
import { greetingConfig as c } from '../config/greeting';
import { play } from '../utils/sound';
import type { SceneProps } from './types';

export default function HelloScene({ next, quiet, skip }: SceneProps) {
  const [mood, setMood] = useState<SparkMood>(quiet ? 'confused' : 'fall');
  const [cool, setCool] = useState(false);
  const firstSkip = useRef(skip);
  const landed = mood !== 'fall';
  useEffect(() => {
    if (landed) return;
    if (quiet || skip !== firstSkip.current) { setMood('confused'); return; }
    const timer = setTimeout(() => { setMood('confused'); play('boing'); }, 2300);
    return () => clearTimeout(timer);
  }, [landed, quiet, skip]);
  return <div className="center-content hello-content">
    <h1 tabIndex={-1}><CinematicText text={c.hello.title} /></h1>
    <p className="serif-subtitle chapter-detail">{c.hello.subtitle}</p>
    <SparkSays className="hello-spark" size={132} mood={cool ? 'cool' : mood} text={cool ? c.hello.coolReply : landed ? c.hello.spark : undefined} />
    <p className="hello-message chapter-detail">{c.hello.message}</p>
    <div className="button-stack chapter-detail">
      <ChapterButton onClick={next}>{cool ? c.hello.afterCool : c.hello.curious}</ChapterButton>
      {!cool && <button className="secondary-button" onClick={() => { setCool(true); play('pop'); }}>{c.hello.cool}</button>}
    </div>
    <p className="quiet-note chapter-detail">{c.hello.warning}</p>
  </div>;
}
