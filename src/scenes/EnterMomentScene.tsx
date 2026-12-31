import { ArrowDown } from 'lucide-react';
import ChapterButton from '../components/ChapterButton';
import CinematicText from '../components/CinematicText';
import { greetingConfig as c } from '../config/greeting';
import type { SceneProps } from './types';

export default function EnterMomentScene({ next }: SceneProps) {
  return <div className="moment-scroll"><div className="moment-pin">
    <div className="tunnel-depth" aria-hidden="true">{Array.from({ length: 5 }, (_, i) => <span key={i} style={{ animationDelay: -i * 1.7 + 's' }} />)}</div>
    <div className="center-content moment-content">
      <p className="eyebrow">LEAVE THE EVERYDAY BEHIND</p>
      <div className="moment-depth"><h1 tabIndex={-1}><CinematicText text={c.cinematicLines[0]} /></h1></div>
      <p className="serif-subtitle moment-second">{c.cinematicLines[1]}</p>
      <div className="chapter-detail"><ChapterButton onClick={next}>There’s more</ChapterButton></div>
      <p className="scroll-invitation"><ArrowDown size={13} /> Scroll slowly, or continue when you’re ready.</p>
    </div>
  </div></div>;
}
