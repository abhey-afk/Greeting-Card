/** Small original synth. Nothing is created until the visitor turns sound on. */
let context: AudioContext | null = null, master: GainNode | null = null, enabled = false;

function start() {
  const ctx = new AudioContext();
  const output = ctx.createGain();
  output.gain.value = 0; output.connect(ctx.destination);
  const filter = ctx.createBiquadFilter(), pad = ctx.createGain(), lfo = ctx.createOscillator(), depth = ctx.createGain();
  filter.type = 'lowpass'; filter.frequency.value = 650; pad.gain.value = .045;
  lfo.frequency.value = .07; depth.gain.value = .018;
  lfo.connect(depth).connect(pad.gain); lfo.start();
  for (const frequency of [130.81, 196, 246.94, 329.63]) {
    const voice = ctx.createOscillator();
    voice.type = 'sine'; voice.frequency.value = frequency; voice.detune.value = Math.random() * 8 - 4;
    voice.connect(filter); voice.start();
  }
  filter.connect(pad).connect(output);
  context = ctx; master = output;
}
export function setSound(on: boolean) {
  enabled = on;
  if (on && !context) { try { start(); } catch { enabled = false; return false; } }
  if (!context || !master) return enabled;
  master.gain.cancelScheduledValues(context.currentTime);
  if (on) { void context.resume(); master.gain.setValueAtTime(0, context.currentTime); master.gain.linearRampToValueAtTime(1, context.currentTime + .6); }
  else { master.gain.setValueAtTime(0, context.currentTime); void context.suspend(); }
  return enabled;
}
function note(frequency: number, delay: number, length: number, volume: number, type: OscillatorType = 'sine', slide = 1) {
  if (!context || !master) return;
  const at = context.currentTime + delay, voice = context.createOscillator(), gain = context.createGain();
  voice.type = type; voice.frequency.setValueAtTime(frequency, at); voice.frequency.exponentialRampToValueAtTime(frequency * slide, at + length);
  gain.gain.setValueAtTime(0, at); gain.gain.linearRampToValueAtTime(volume, at + .015); gain.gain.exponentialRampToValueAtTime(.0001, at + length);
  voice.connect(gain).connect(master); voice.start(at); voice.stop(at + length + .05);
}
export function play(name: 'chime' | 'pop' | 'boom' | 'boing') {
  if (!enabled) return;
  if (name === 'chime') [659.25, 830.61, 987.77, 1318.5].forEach((f, i) => note(f, i * .08, .9, .07));
  if (name === 'pop') note(520, 0, .14, .1, 'triangle', 1.9);
  if (name === 'boing') note(300, 0, .4, .09, 'triangle', .45);
  if (name === 'boom') { note(95, 0, .9, .3, 'sine', .4); [1568, 2093, 2637].forEach((f, i) => note(f, .12 + i * .06, .6, .025)); }
}
