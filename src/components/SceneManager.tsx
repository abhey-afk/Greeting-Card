import { useEffect } from 'react';
import useChapterTimeline from '../hooks/useChapterTimeline';
import MysteryScene from '../scenes/MysteryScene';
import EnterMomentScene from '../scenes/EnterMomentScene';
import NameRevealScene from '../scenes/NameRevealScene';
import LetterScene from '../scenes/LetterScene';
import WishesScene from '../scenes/WishesScene';
import NewYearScene from '../scenes/NewYearScene';
import FinalScene from '../scenes/FinalScene';
import type { SceneProps } from '../scenes/types';

const chapters = [MysteryScene, EnterMomentScene, NameRevealScene, LetterScene, WishesScene, NewYearScene, FinalScene];
export default function SceneManager({ chapter, ...props }: SceneProps & { chapter: number }) {
  const root = useChapterTimeline(chapter, props.quiet);
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    if (chapter === 0) return;
    const timer = setTimeout(() => root.current?.querySelector<HTMLHeadingElement>('h1')?.focus({ preventScroll: true }), 550);
    return () => clearTimeout(timer);
  }, [chapter, root]);
  const Scene = chapters[chapter];
  return <section className={'scene scene-' + chapter} ref={root}><Scene {...props} /></section>;
}
