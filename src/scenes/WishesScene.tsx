import { useEffect, useState } from 'react';
import ChapterButton from '../components/ChapterButton';
import CinematicText from '../components/CinematicText';
import WishCards from '../components/WishCards';
import { greetingConfig as c } from '../config/greeting';
import type { SceneProps } from './types';

export default function WishesScene({ next, quiet }: SceneProps) {
  const [count, setCount] = useState<number | null>(null);
  useEffect(() => {
    if (count === null) return;
    if (count === 0) { next(); return; }
    const timer = setTimeout(() => setCount(count - 1), quiet ? 180 : 850);
    return () => clearTimeout(timer);
  }, [count, quiet, next]);
  return <div className="wishes-content">
    <p className="eyebrow">IF I COULD WISH YOU THREE THINGS</p>
    <h1 tabIndex={-1}><CinematicText text="A year full of" /> <em><CinematicText text="good things." /></em></h1>
    <p className="description chapter-detail">Three little wishes. All meant for you.</p>
    <WishCards quiet={quiet} />
    {count === null ? <ChapterButton onClick={() => setCount(3)}>Step into {c.year}</ChapterButton>
      : <div className="countdown-sphere"><p className="countdown" key={count} role="status" aria-live="polite">{count}</p></div>}
  </div>;
}
