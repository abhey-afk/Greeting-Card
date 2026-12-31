import { useEffect, useRef, useState } from 'react';
import ChapterButton from '../components/ChapterButton';
import SparkSays from '../components/SparkSays';
import type { SparkMood } from '../components/Spark';
import { greetingConfig as c } from '../config/greeting';
import { burstFrom } from '../utils/burst';
import { play } from '../utils/sound';
import type { SceneProps } from './types';

const spots = [[17, 24], [79, 17], [50, 47], [20, 78], [82, 76]];
const moods: SparkMood[] = ['hide', 'excited', 'cool', 'shock', 'sleepy', 'dance'];

export default function MissionScene({ next }: SceneProps) {
  const [found, setFound] = useState<number[]>([]);
  const sky = useRef<HTMLDivElement>(null);
  const count = found.length, done = count === spots.length;
  const collect = (index: number, star: HTMLButtonElement) => {
    if (found.includes(index)) return;
    burstFrom(star); play('pop');
    setFound([...found, index]);
  };
  useEffect(() => {
    if (!count) return;
    // Collected stars leave the page, so hand keyboard focus to whatever is next.
    sky.current?.querySelector<HTMLElement>('.lost-star, .mission-complete')?.focus({ preventScroll: true });
    if (done) { burstFrom(sky.current, 'confetti'); play('chime'); }
  }, [count, done]);
  return <div className="center-content mission-content">
    <h1 className="chapter-detail" tabIndex={-1}>{c.mission.title}</h1>
    <p className="description chapter-detail">{c.mission.subtitle}</p>
    <div className="mission-sky chapter-detail" ref={sky}>
      {spots.map(([x, y], i) => !found.includes(i) && <button key={i} className="lost-star" style={{ left: x + '%', top: y + '%' }}
        aria-label={'Collect star ' + (i + 1)} onClick={event => collect(i, event.currentTarget)}>
        <svg viewBox="0 0 40 40" style={{ animationDelay: -i * .7 + 's' }} aria-hidden="true"><path d="M20 3 25 15 38 16 28 24 31 37 20 30 9 37 12 24 2 16 15 15Z" /></svg>
      </button>)}
      {done && <p className="mission-complete" tabIndex={-1}><strong>{c.mission.progress[5]}</strong>{c.mission.complete}</p>}
    </div>
    <div className="mission-status chapter-detail">
      <div className="mission-pips" aria-hidden="true">{spots.map((_, i) => <span key={i} className={i < count ? 'lit' : ''}>★</span>)}</div>
      <p role="status">{count}/5 · {c.mission.progress[count]}</p>
    </div>
    <SparkSays mood={moods[count]} size={88} text={c.mission.spark[count]} className="chapter-detail" />
    <div className="button-stack chapter-detail">{done
      ? <ChapterButton onClick={next}>Step into {c.year}</ChapterButton>
      : <button className="secondary-button" onClick={next}>Skip the mission</button>}</div>
  </div>;
}
