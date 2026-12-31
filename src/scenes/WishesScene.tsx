import { useState } from 'react';
import ChapterButton from '../components/ChapterButton';
import CinematicText from '../components/CinematicText';
import SparkSays from '../components/SparkSays';
import type { SparkMood } from '../components/Spark';
import WishCards from '../components/WishCards';
import { greetingConfig as c } from '../config/greeting';
import type { SceneProps } from './types';

const moods: SparkMood[] = ['excited', 'proud', 'sleepy'];
export default function WishesScene({ next, quiet }: SceneProps) {
  const [last, setLast] = useState<number | null>(null);
  return <div className="wishes-content">
    <p className="eyebrow">IF I COULD WISH YOU THREE THINGS</p>
    <h1 tabIndex={-1}><CinematicText text="A year full of" /> <em><CinematicText text="good things." /></em></h1>
    <p className="description chapter-detail">Three little wishes. Tap a card to unwrap it.</p>
    <WishCards quiet={quiet} onOpen={setLast} />
    <SparkSays className="wishes-spark" size={92} mood={last === null ? 'idle' : moods[last]} text={last === null ? `Go on, ${c.herName}. They don’t bite.` : c.wishes[last].spark} />
    <ChapterButton onClick={next}>One tiny mission</ChapterButton>
  </div>;
}
