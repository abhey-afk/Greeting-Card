import { useEffect } from 'react';
import useChapterTimeline from '../hooks/useChapterTimeline';
import HelloScene from '../scenes/HelloScene';
import MysteryScene from '../scenes/MysteryScene';
import EnterMomentScene from '../scenes/EnterMomentScene';
import NameRevealScene from '../scenes/NameRevealScene';
import VibeCheckScene from '../scenes/VibeCheckScene';
import LetterScene from '../scenes/LetterScene';
import WishesScene from '../scenes/WishesScene';
import MissionScene from '../scenes/MissionScene';
import NewYearScene from '../scenes/NewYearScene';
import FinalScene from '../scenes/FinalScene';
import type { SceneId, SceneProps } from '../scenes/types';

const chapters = {
  hello: HelloScene, envelope: MysteryScene, moment: EnterMomentScene, name: NameRevealScene, vibes: VibeCheckScene,
  letter: LetterScene, wishes: WishesScene, mission: MissionScene, newyear: NewYearScene, final: FinalScene,
};
export default function SceneManager({ chapter, ...props }: SceneProps & { chapter: SceneId }) {
  const root = useChapterTimeline(chapter, props.quiet, props.skip, props.setBusy);
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    if (chapter === 'hello') return;
    const timer = setTimeout(() => root.current?.querySelector<HTMLHeadingElement>('h1')?.focus({ preventScroll: true }), 550);
    return () => clearTimeout(timer);
  }, [chapter, root]);
  const Scene = chapters[chapter];
  return <section className={'scene scene-' + chapter} ref={root}><Scene {...props} /></section>;
}
