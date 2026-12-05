import { actStore } from './scroll';

/** Optional ambience, off by default, synthesised: no files, and nothing runs until the visitor asks for it. */
const ROOT = [55, 49, 58.27, 65.41, 43.65, 51.91, 41.2, 61.74, 55]; // one root note per Act
let ctx: AudioContext | null = null, master: GainNode, voices: OscillatorNode[] = [], off = () => {};

const tune = () => { const f = ROOT[actStore.get() - 1]; voices.forEach((v, i) => v.frequency.setTargetAtTime(f * [1, 1.5, 2, 3][i], ctx!.currentTime, 2.5)); };
const tick = (e: PointerEvent) => {
  if (!ctx || e.pointerType !== 'mouse' || !(e.target as Element).closest?.('a, button, summary') || (e.target as Element).closest('a, button, summary')!.contains(e.relatedTarget as Node)) return;
  const o = ctx.createOscillator(), g = ctx.createGain(), t = ctx.currentTime;
  o.frequency.setValueAtTime(1900, t);
  o.frequency.exponentialRampToValueAtTime(900, t + 0.04);
  g.gain.setValueAtTime(0.035, t);
  g.gain.exponentialRampToValueAtTime(0.0001, t + 0.06);
  o.connect(g).connect(master);
  o.start(t);
  o.stop(t + 0.07);
};

export function setSound(on: boolean) {
  if (on && !ctx) {
    ctx = new AudioContext();
    master = ctx.createGain();
    master.gain.value = 0;
    master.connect(ctx.destination);
    const low = ctx.createBiquadFilter(), lfo = ctx.createOscillator(), sway = ctx.createGain();
    low.type = 'lowpass';
    low.frequency.value = 320;
    lfo.frequency.value = 0.06;
    sway.gain.value = 120;
    lfo.connect(sway).connect(low.frequency);
    lfo.start();
    low.connect(master);
    voices = [0.5, 0.22, 0.16, 0.05].map((v, i) => {
      const o = ctx!.createOscillator(), g = ctx!.createGain();
      o.type = i ? 'triangle' : 'sine';
      o.detune.value = [0, 4, -5, 7][i];
      g.gain.value = v;
      o.connect(g).connect(low);
      o.start();
      return o;
    });
  }
  if (!ctx) return;
  void ctx.resume();
  off();
  off = () => {};
  master.gain.setTargetAtTime(on ? 0.16 : 0, ctx.currentTime, on ? 1.2 : 0.25);
  if (!on) { const c = ctx; setTimeout(() => { if (master.gain.value < 0.01) void c.suspend(); }, 1500); return; }
  tune();
  const un = actStore.subscribe(tune);
  addEventListener('pointerover', tick, { passive: true });
  off = () => { un(); removeEventListener('pointerover', tick); };
}
