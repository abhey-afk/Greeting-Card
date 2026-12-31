export const sceneOrder = ['hello', 'envelope', 'moment', 'name', 'vibes', 'letter', 'wishes', 'mission', 'newyear', 'final'] as const;
export type SceneId = (typeof sceneOrder)[number];
export const sceneLabels: Record<SceneId, string> = {
  hello: 'Hello, you', envelope: 'Top secret delivery', moment: 'Enter the moment', name: 'Your name in light', vibes: 'A quick vibe check',
  letter: 'The letter', wishes: 'Three wishes', mission: 'One tiny mission', newyear: 'Hello 2027', final: 'One last thing',
};
export type EnvelopePhase = 'idle' | 'scan' | 'open';
export type SceneProps = {
  quiet: boolean;
  next: () => void;
  replay: () => void;
  /** Increments whenever the visitor asks to skip the current animation. */
  skip: number;
  requestSkip: () => void;
  /** Tells the shell whether there is an animation worth skipping. */
  setBusy: (busy: boolean) => void;
  phase: EnvelopePhase;
  onReveal: () => void;
};
