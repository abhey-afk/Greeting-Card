import CinematicText from '../components/CinematicText';
import ChapterButton from '../components/ChapterButton';
import { greetingConfig as c } from '../config/greeting';
import type { SceneProps } from './types';

export default function NameRevealScene({ next }: SceneProps) {
  return <div className="center-content name-content">
    <p className="eyebrow chapter-detail">{c.nameIntroduction}</p>
    <span className="name-overline chapter-detail">THE WORLD CAN WAIT A LITTLE</span>
    <h1 className="name-title" tabIndex={-1}><CinematicText text={c.herName} characters /></h1>
    <div className="name-light-sweep" aria-hidden="true" />
    <p className="description chapter-detail">{c.nameMessage}</p>
    <div className="chapter-detail"><ChapterButton onClick={next}>A letter for you</ChapterButton></div>
  </div>;
}
