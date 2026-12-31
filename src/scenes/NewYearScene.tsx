import WorldGate from '../components/WorldGate';
import ChapterButton from '../components/ChapterButton';
import { greetingConfig as c } from '../config/greeting';
import type { SceneProps } from './types';

export default function NewYearScene({ next, quiet }: SceneProps) {
  return <div className="center-content newyear-content">
    <p className="eyebrow chapter-detail">{c.newYearMessage}</p>
    <h1 tabIndex={-1} className="year-heading"><span className="hello">HELLO</span><span className="sr-only">{c.year}</span></h1><div className="year-frame" aria-hidden="true"><span className="year">{c.year}</span><WorldGate chapter={5} quiet={quiet} mode="year" /></div>
    <p className="newyear-motto">{c.newYearMotto}</p>
    <p className="serif-subtitle chapter-detail">{c.newYearWish}</p>
    <div className="chapter-detail"><ChapterButton onClick={next}>One last thing</ChapterButton></div>
    <span className="year-flourish" aria-hidden="true">✧</span>
  </div>;
}
