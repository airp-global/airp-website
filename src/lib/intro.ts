import gsap from 'gsap';
import { journey, scrollTo } from './scroll';

/**
 * Act 0. Values the world reads every frame:
 * form: particles 0 (scattered) -> 1 (assembled coin) · reveal: camera 0 (at the coin) -> 1 (hero pose)
 * earth: planet brightness · spin: the single coin flip.
 * Hard rule: the curtain never holds the page longer than MAX ms, and any input ends it.
 */
const MAX = 1500;
export const intro = { form: 1, reveal: 1, earth: 0, spin: 0, active: false };
let curtain: (() => void) | null = null;
let stageReady = false;
let ended = true;
let tween: gsap.core.Timeline | null = null;

const reveal = (fast: boolean) => {
  document.documentElement.classList.remove('intro');
  intro.active = false;
  curtain?.();
  gsap.to(intro, { form: 1, duration: fast ? 0.35 : 0.2 });
  gsap.to(intro, { reveal: 1, duration: fast ? 1.4 : 2.5, ease: 'power3.inOut', overwrite: 'auto' });
  if (!fast) gsap.to(intro, { spin: Math.PI * 2, duration: 2.5, ease: 'power3.inOut' });
};
export function endIntro(fast = true) {
  if (ended) return;
  ended = true;
  tween?.kill();
  reveal(fast);
}

/** Called by the Preloader. `onTick` receives 0..100. */
export function startIntro(onTick: (n: number) => void, onDone: () => void) {
  if (!document.documentElement.classList.contains('intro')) return () => {};
  ended = false;
  curtain = onDone;
  intro.active = true;
  intro.form = 0;
  intro.reveal = 0;
  scrollTo(0, true);
  let raf = 0, shown = 0;
  const loop = () => {
    const age = performance.now(); // since navigation start
    // The counter reports whichever is slower, real readiness or the film, and is capped by MAX.
    const goal = stageReady ? Math.max(intro.form, age / MAX) : Math.min(0.72, age / MAX) ;
    shown = Math.max(shown, Math.min(1, age >= MAX ? 1 : goal));
    onTick(Math.round(shown * 100));
    if (age >= MAX) return endIntro(intro.form < 0.5);
    if (!ended) raf = requestAnimationFrame(loop);
  };
  raf = requestAnimationFrame(loop);
  const stop = (e: Event) => { if (!(e instanceof KeyboardEvent) || e.key !== 'Tab') endIntro(); };
  const evs = ['wheel', 'touchmove', 'keydown', 'pointerdown'];
  evs.forEach((e) => addEventListener(e, stop, { passive: true, once: true }));
  return () => { cancelAnimationFrame(raf); evs.forEach((e) => removeEventListener(e, stop)); };
}

/** The world has compiled and drawn its first frame. */
export function worldReady() {
  if (stageReady) return;
  stageReady = true;
  const left = (MAX - performance.now()) / 1000;
  // Not enough time left for the particle film: let the curtain end on schedule instead of rushing it.
  if (!ended && left > 0.45) tween = gsap.timeline().to(intro, { form: 1, duration: left - 0.1, ease: 'power2.inOut' });
}
export const earthReady = () => { gsap.to(intro, { earth: 1, duration: journey.reduced ? 0 : 1.2, delay: intro.active ? 0.2 : 0, ease: 'power2.out' }); };
