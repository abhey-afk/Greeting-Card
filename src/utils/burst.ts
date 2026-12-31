export type BurstKind = 'sparkle' | 'confetti' | 'petals';
export type BurstDetail = { x: number; y: number; kind: BurstKind };
export const burstEvent = 'surprise:burst';

/** Ask the shared particle canvas for a burst. Harmless when animations are paused. */
export function burstAt(x: number, y: number, kind: BurstKind = 'sparkle') {
  window.dispatchEvent(new CustomEvent<BurstDetail>(burstEvent, { detail: { x, y, kind } }));
}
export function burstFrom(element: Element | null | undefined, kind: BurstKind = 'sparkle') {
  if (!element) return;
  const box = element.getBoundingClientRect();
  burstAt(box.left + box.width / 2, box.top + box.height / 2, kind);
}
