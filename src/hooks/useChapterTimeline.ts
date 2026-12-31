import { useEffect, useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type { SceneId } from '../scenes/types';

gsap.registerPlugin(ScrollTrigger);

/** GSAP owns chapter content; Framer owns the outer chapter crossfade only. */
export default function useChapterTimeline(chapter: SceneId, quiet: boolean, skip: number, setBusy: (busy: boolean) => void) {
  const root = useRef<HTMLElement>(null);
  const master = useRef<gsap.core.Timeline | null>(null);
  const seenSkip = useRef(skip);
  useLayoutEffect(() => {
    if (!root.current || quiet) { setBusy(false); return; }
    // This chapter choreographs itself in stages.
    if (chapter === 'newyear' || chapter === 'vibes') return;
    const context = gsap.context(() => {
      const select = gsap.utils.selector(root);
      setBusy(true);
      const timeline = gsap.timeline({ defaults: { ease: 'power3.out' }, onComplete: () => setBusy(false) });
      master.current = timeline;
      const words = select('.kinetic-word');
      const letters = select('.kinetic-letter');
      if (words.length) timeline.from(words, { yPercent: 110, rotateX: -12, opacity: 0, duration: 1.15, stagger: .075 }, .12);
      if (letters.length) timeline.from(letters, {
        opacity: 0, y: 65, z: -180, rotateX: -70, filter: 'blur(12px)', duration: 1.5, stagger: .065,
      }, chapter === 'name' ? .35 : .1);
      const details = select('.chapter-detail');
      if (details.length) timeline.from(details, { y: 18, opacity: 0, duration: .9, stagger: .14 }, chapter === 'final' ? 1.2 : .45);
      const secondary = select('.moment-second');
      if (secondary.length) timeline.from(secondary, { opacity: 0, y: 28, filter: 'blur(8px)', duration: 1.3 }, 1.45);
      if (chapter === 'letter') {
        timeline.from('.letter-paper', { rotateX: -62, rotateZ: -3, y: 45, opacity: 0, transformOrigin: 'top center', duration: 1.3 }, 0)
          .fromTo('.letter-paper', { clipPath: 'inset(-5% -10% 68% -10%)' }, { clipPath: 'inset(-5% -10% -10% -10%)', duration: 1.5, ease: 'power2.inOut' }, .45)
          .from('.paper-crease', { opacity: 1, duration: 1.8, stagger: .15 }, .5)
          .from('.letter-paragraph', { opacity: 0, y: 14, duration: .8, stagger: .55 }, 1.35)
          .from(gsap.utils.toArray('.signature-lead'), { opacity: 0, duration: .5 }, '-=.2')
          .fromTo('.signature', { clipPath: 'inset(-20% 100% -20% 0)' }, { clipPath: 'inset(-20% -5% -20% 0)', duration: 1.1, ease: 'power1.inOut' });
      }
      if (chapter === 'wishes') timeline.from('.wish-entry', { y: 60, rotateY: -18, opacity: 0, duration: 1.1, stagger: .18 }, .2);
      if (chapter === 'final') {
        timeline.from('.final-heart', { scale: .65, opacity: 0, duration: 1.3 }, .05);
        timeline.from('.final-greeting', { opacity: 0, y: 15, duration: 1.3 }, 2);
      }
      const media = gsap.matchMedia();
      media.add('(min-width: 1000px)', () => {
        if (chapter === 'moment') {
          gsap.to('.moment-depth', { y: -70, scale: .92, opacity: .6, ease: 'none',
            scrollTrigger: { trigger: '.moment-scroll', start: 'top 100px', end: '+=420', scrub: .7, pin: '.moment-pin', pinSpacing: true },
          });
          gsap.to('.tunnel-depth', { '--tunnel-scale': 1.8, ease: 'none',
            scrollTrigger: { trigger: '.moment-scroll', start: 'top 100px', end: '+=420', scrub: .7 },
          });
        }
        if (chapter === 'letter') {
          gsap.to('.letter-side', { y: 65, ease: 'none',
            scrollTrigger: { trigger: '.letter-layout', start: 'top center', end: 'bottom center', scrub: .7 },
          });
        }
      });
      return () => media.revert();
    }, root);
    return () => { master.current = null; context.revert(); };
  }, [chapter, quiet, setBusy]);
  useEffect(() => {
    if (seenSkip.current === skip) return;
    seenSkip.current = skip;
    master.current?.progress(1);
  }, [skip]);
  return root;
}
