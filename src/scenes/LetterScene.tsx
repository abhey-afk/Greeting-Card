import { useEffect, useState } from 'react';
import { Heart, Sparkles } from 'lucide-react';
import ChapterButton from '../components/ChapterButton';
import CinematicText from '../components/CinematicText';
import SparkSays from '../components/SparkSays';
import { greetingConfig as c } from '../config/greeting';
import type { SceneProps } from './types';

export default function LetterScene({ next, quiet, skip, requestSkip }: SceneProps) {
  const [initialSkip] = useState(skip);
  const [complete, setComplete] = useState(quiet);
  useEffect(() => {
    if (complete) return;
    if (quiet || skip !== initialSkip) { setComplete(true); return; }
    const timer = setTimeout(() => setComplete(true), 5800);
    return () => clearTimeout(timer);
  }, [complete, quiet, skip, initialSkip]);
  return <div className="letter-layout">
    <div className="letter-side"><p className="eyebrow">WORDS FROM THE HEART</p>
      <h1 tabIndex={-1}><CinematicText text="A little note." /><br /><em><CinematicText text="A lot of warmth." /></em></h1>
      <p className="description chapter-detail">Take your time.<br />These words are here for you.</p>
      <span className="letter-decoration" aria-hidden="true">✧</span>
    </div>
    <div className="letter-sheet"><div className="read-all">{!complete && <button className="secondary-button" onClick={requestSkip}>Read all</button>}</div>
    <article className="letter-paper">
      <span className="paper-crease crease-one" aria-hidden="true" /><span className="paper-crease crease-two" aria-hidden="true" />
      <div className="paper-header"><span>A LETTER FOR {c.herName.toUpperCase()}</span><Sparkles size={17} /><span>{c.year}</span></div>
      <h2>Hey {c.herName},</h2>
      {c.letter.map((paragraph, i) => <p className="letter-paragraph" key={i}>{paragraph}</p>)}
      {c.signatureLead && <p className="signature-lead">{c.signatureLead}</p>}<p className="signature">– {c.senderName}</p>
      <Heart className="paper-heart" size={30} strokeWidth={1} />
    </article></div>
    <div className="letter-next"><SparkSays mood="hide" size={84} text={c.letterSpark} /><ChapterButton onClick={next}>I have three wishes for you</ChapterButton></div>
  </div>;
}
