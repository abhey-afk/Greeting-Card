import { useState } from 'react';
import { RotateCcw, Share2 } from 'lucide-react';
import ChapterButton from '../components/ChapterButton';
import ChattyButton from '../components/ChattyButton';
import CinematicText from '../components/CinematicText';
import { greetingConfig as c } from '../config/greeting';
import type { SceneProps } from './types';

export default function FinalScene({ replay }: SceneProps) {
  const [message, setMessage] = useState('');
  const share = async () => {
    // Only the plain address and a name-free line are shared.
    const data = { ...c.share, url: location.origin + location.pathname };
    if (navigator.share) {
      try { await navigator.share(data); return; } catch (error) { if ((error as DOMException).name === 'AbortError') return; }
    }
    try { await navigator.clipboard.writeText(data.url); setMessage('Link copied. Pass the magic on.'); }
    catch { setMessage('Copy this link: ' + data.url); }
  };
  return <div className="center-content final-content">
    <p className="eyebrow">{c.finalIntroduction}</p>
    <ChattyButton className="final-heart-egg" label="A glowing heart" lines={['♡', '♡ ♡', c.secrets.heart]}>
      <span className="final-heart"><svg viewBox="0 0 100 100" aria-hidden="true"><path className="heart-draw" d="M50 80C36 69 12 52 12 32C12 9 40 7 50 27C60 7 88 9 88 32C88 52 64 69 50 80Z" /></svg></span>
    </ChattyButton>
    <h1 tabIndex={-1}><CinematicText text={c.finalMessage} /></h1>
    <p className="final-greeting">Happy New Year {c.year}, <em>{c.herName}.</em></p>
    <div className="button-stack chapter-detail"><ChapterButton onClick={replay} icon={<RotateCcw size={16} />}>Experience Again</ChapterButton>
      <button className="secondary-button" onClick={share}><Share2 size={14} />Share this surprise</button></div>
    <p className="share-message" role="status">{message}</p>
    <p className="quiet-note chapter-detail">{c.finalFootnote}</p>
  </div>;
}
