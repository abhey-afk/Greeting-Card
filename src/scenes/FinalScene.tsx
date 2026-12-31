import { RotateCcw } from 'lucide-react';
import ChapterButton from '../components/ChapterButton';
import CinematicText from '../components/CinematicText';
import { greetingConfig as c } from '../config/greeting';
import type { SceneProps } from './types';

export default function FinalScene({ replay }: SceneProps) {
  return <div className="center-content final-content">
    <p className="eyebrow">{c.finalIntroduction}</p>
    <div className="final-heart" aria-hidden="true"><svg viewBox="0 0 100 100"><path className="heart-draw" d="M50 80C36 69 12 52 12 32C12 9 40 7 50 27C60 7 88 9 88 32C88 52 64 69 50 80Z" /></svg></div>
    <h1 tabIndex={-1}><CinematicText text={c.finalMessage} /></h1>
    <p className="final-greeting">Happy New Year {c.year}, <em>{c.herName}.</em></p>
    <div className="chapter-detail"><ChapterButton onClick={replay!} icon={<RotateCcw size={16} />}>Experience Again</ChapterButton></div>
    <p className="quiet-note chapter-detail">{c.finalFootnote}</p>
  </div>;
}
