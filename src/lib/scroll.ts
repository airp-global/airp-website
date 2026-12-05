import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

/**
 * Scroll -> journey time.
 * journey.t runs 1 -> 10: the integer part is the Act, the fraction is progress inside it.
 * Act boundaries come from the real heights of the [data-act] sections, so copy and camera stay in sync.
 * The WebGL world reads this object every frame; React never re-renders on scroll.
 */
export const journey = { t: 1, p: 0, page: '/', reduced: false, px: 0, py: 0, bars: [] as number[], layers: [] as number[], trust: 0, blocked: false, join: false, pass: null as HTMLElement | null };
/** The time the world should show: 1 on subpages, one held frame per Act with reduced motion. */
export const viewTime = () => {
  if (journey.page !== '/') return 1;
  if (!journey.reduced) return journey.t;
  const a = Math.min(9, Math.floor(journey.t));
  return a === 1 ? 1 : a === 9 ? 10 : a + 0.6;
};
export const ACT_NAMES = ['Genesis', 'Network', 'Ledger', 'Nodes', 'Protocol', 'Supply', 'Vault', 'Gate', 'Consensus'];

// Module level, because page effects run before the App effect that calls initScroll().
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
  journey.reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
}

let lenis: Lenis | null = null;
let bounds: number[] = [0, 1];
let act = 1;
const actSubs = new Set<() => void>();
const setAct = (a: number) => { if (a !== act) { act = a; actSubs.forEach((f) => f()); } };
export const actStore = { get: () => act, subscribe: (f: () => void) => { actSubs.add(f); return () => { actSubs.delete(f); }; } };

function toTime(p: number) {
  const n = bounds.length - 1;
  let i = 0;
  while (i < n - 1 && p >= bounds[i + 1]) i++;
  return 1 + i + Math.min(1, Math.max(0, (p - bounds[i]) / (bounds[i + 1] - bounds[i] || 1)));
}

export function initScroll() {
  const onMove = (e: PointerEvent) => {
    if (e.pointerType === 'touch') return;
    journey.px = (e.clientX / innerWidth) * 2 - 1;
    journey.py = (e.clientY / innerHeight) * 2 - 1;
    journey.blocked = !!(e.target as Element).closest?.('.glass, .nav');
  };
  addEventListener('pointermove', onMove, { passive: true });
  if (journey.reduced) return () => removeEventListener('pointermove', onMove);

  // Lenis only smooths the wheel. Native scroll position, keyboard, touch and anchors keep working.
  lenis = new Lenis({ lerp: 0.09, smoothWheel: true });
  lenis.on('scroll', ScrollTrigger.update);
  const raf = (time: number) => lenis?.raf(time * 1000);
  gsap.ticker.add(raf);
  gsap.ticker.lagSmoothing(0);
  // A key press or scrollbar drag must win over the tail of a wheel animation.
  const yieldToNative = (e: KeyboardEvent | MouseEvent) => {
    if (e instanceof MouseEvent && e.clientX < document.documentElement.clientWidth) return;
    // stop()+start() resets the animation; scrollTo(immediate) is a no-op when the target is unchanged.
    if (lenis?.isScrolling === 'smooth') { lenis.stop(); lenis.start(); }
  };
  addEventListener('keydown', yieldToNative, true);
  addEventListener('mousedown', yieldToNative, true);
  return () => {
    removeEventListener('keydown', yieldToNative, true);
    removeEventListener('mousedown', yieldToNative, true);
    removeEventListener('pointermove', onMove);
    gsap.ticker.remove(raf);
    lenis?.destroy();
    lenis = null;
  };
}

/** Connects the homepage's Act sections to the journey. */
export function bindJourney(root: HTMLElement) {
  const update = () => {
    journey.t = toTime(journey.p);
    setAct(Math.min(9, Math.floor(journey.t)));
  };
  const measure = () => {
    const h = root.offsetHeight;
    if (h <= innerHeight) return; // page is being swapped out
    bounds = [...root.querySelectorAll<HTMLElement>('[data-act]')].map((s) => s.offsetTop / h).concat(1);
    // when does each statistic cross the middle of the screen? The runway light bars use the same moments.
    const top = root.getBoundingClientRect().top;
    const centred = (sel: string) => [...root.querySelectorAll(sel)].map((el) => {
      const b = el.getBoundingClientRect();
      return toTime((b.top - top + b.height / 2 - innerHeight / 2) / (h - innerHeight));
    });
    journey.bars = centred('.numbers > li');
    journey.layers = centred('.layers > li');
    journey.trust = centred('.trust')[0] ?? 0;
    update();
  };
  const tween = gsap.to(journey, {
    p: 1, ease: 'none', onUpdate: update,
    scrollTrigger: { trigger: root, start: 'top top', end: 'bottom bottom', scrub: journey.reduced ? true : 1.1 },
  });
  measure();
  // Fonts can change section heights after first layout.
  const ro = new ResizeObserver(() => { measure(); ScrollTrigger.refresh(); });
  ro.observe(root);
  return () => {
    ro.disconnect();
    tween.scrollTrigger?.kill();
    tween.kill();
    journey.p = 0;
    journey.t = 1;
    setAct(1);
  };
}

export function scrollTo(target: number | HTMLElement, immediate = false) {
  if (lenis) {
    lenis.resize();
    lenis.scrollTo(target, { immediate, force: true, duration: 2.2, easing: (x) => 1 - Math.pow(1 - x, 4) });
  } else if (typeof target === 'number') window.scrollTo(0, target);
  else target.scrollIntoView();
}
export const lockScroll = (on: boolean) => {
  document.documentElement.classList.toggle('locked', on);
  if (on) lenis?.stop(); else lenis?.start();
};
