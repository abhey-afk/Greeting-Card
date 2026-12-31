import { Heart, Sparkles } from 'lucide-react';
import ChapterButton from '../components/ChapterButton';
import CinematicText from '../components/CinematicText';
import { greetingConfig as c } from '../config/greeting';
import type { SceneProps } from './types';

export default function LetterScene({ next }: SceneProps) {
  return <div className="letter-layout">
    <div className="letter-side"><p className="eyebrow">WORDS FROM THE HEART</p>
      <h1 tabIndex={-1}><CinematicText text="A little note." /><br /><em><CinematicText text="A lot of warmth." /></em></h1>
      <p className="description chapter-detail">Take your time.<br />These words are here for you.</p>
      <span className="letter-decoration" aria-hidden="true">✧</span>
    </div>
    <article className="letter-paper">
      <div className="paper-header"><span>A LETTER FOR YOU</span><Sparkles size={17} /><span>{c.year}</span></div>
      <h2>Hey {c.herName},</h2>
      {c.letter.map((paragraph, i) => <p className="letter-paragraph" key={i}>{paragraph}</p>)}
      <p className="signature-lead">{c.signatureLead}</p><p className="signature">{c.senderName}</p>
      <Heart className="paper-heart" size={30} strokeWidth={1} />
    </article>
    <div className="letter-next"><ChapterButton onClick={next}>I have three wishes for you</ChapterButton></div>
  </div>;
}
