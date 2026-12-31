import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/** GSAP owns chapter content; Framer owns the outer chapter crossfade only. */
export default function useChapterTimeline(chapter: number, quiet: boolean) {
  const root = useRef<HTMLElement>(null);
  useLayoutEffect(() => {
    if (!root.current || quiet) return;
    const context = gsap.context(() => {
      const select = gsap.utils.selector(root);
      const timeline = gsap.timeline({ defaults: { ease: 'power3.out' } });
      const words = select('.kinetic-word');
      const letters = select('.kinetic-letter');
      if (words.length) timeline.from(words, { yPercent: 110, rotateX: -12, opacity: 0, duration: 1.15, stagger: .075 }, .12);
      if (letters.length) timeline.from(letters, {
        opacity: 0, y: 65, z: -180, rotateX: -70, filter: 'blur(12px)', duration: 1.5, stagger: .065,
      }, chapter === 2 ? .35 : .1);
      const details = select('.chapter-detail');
      if (details.length) timeline.from(details, { y: 18, opacity: 0, duration: .9, stagger: .14 }, chapter === 6 ? 1.2 : .45);
      const secondary = select('.moment-second');
      if (secondary.length) timeline.from(secondary, { opacity: 0, y: 28, filter: 'blur(8px)', duration: 1.3 }, 1.45);
      if (chapter === 3) {
        timeline.from('.letter-paper', { rotateX: -28, rotateZ: -3, y: 45, opacity: 0, transformOrigin: 'top center', duration: 1.35 }, 0);
        select('.letter-paragraph').forEach((paragraph) => {
          gsap.from(paragraph, { opacity: .1, y: 12, duration: .8,
            scrollTrigger: { trigger: paragraph, start: 'top 94%', toggleActions: 'play none none none' },
          });
        });
      }
      if (chapter === 4) timeline.from('.wish-entry', { y: 60, rotateY: -18, opacity: 0, duration: 1.1, stagger: .18 }, .2);
      if (chapter === 5) {
        timeline.from('.year-frame', { scale: .66, opacity: 0, filter: 'blur(18px)', duration: 2, ease: 'expo.out' }, .5);
        timeline.from('.newyear-motto', { y: 20, opacity: 0, letterSpacing: '.65em', duration: 1.4 }, 1.7);
      }
      if (chapter === 6) {
        timeline.from('.final-heart', { scale: .65, opacity: 0, duration: 1.3 }, .05);
        timeline.from('.final-greeting', { opacity: 0, y: 15, duration: 1.3 }, 2);
      }
      const media = gsap.matchMedia();
      media.add('(min-width: 1000px)', () => {
        if (chapter === 1) {
          gsap.to('.moment-depth', { y: -70, scale: .92, opacity: .6, ease: 'none',
            scrollTrigger: { trigger: '.moment-scroll', start: 'top 100px', end: '+=420', scrub: .7, pin: '.moment-pin', pinSpacing: true },
          });
          gsap.to('.tunnel-depth', { '--tunnel-scale': 1.8, ease: 'none',
            scrollTrigger: { trigger: '.moment-scroll', start: 'top 100px', end: '+=420', scrub: .7 },
          });
        }
        if (chapter === 3) {
          gsap.to('.letter-side', { y: 65, ease: 'none',
            scrollTrigger: { trigger: '.letter-layout', start: 'top center', end: 'bottom center', scrub: .7 },
          });
        }
      });
      return () => media.revert();
    }, root);
    return () => context.revert();
  }, [chapter, quiet]);
  return root;
}
