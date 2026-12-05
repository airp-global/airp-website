import { journey } from './scroll';

/** Page change: the coin flips once, its rim closes over the page, then opens on the next one. Never blocks input. */
let busy = 0;
export function wipe(swap: () => void) {
  const el = document.querySelector<HTMLElement>('.wipe');
  if (!el || journey.reduced) return swap();
  clearTimeout(busy);
  el.className = 'wipe';
  void el.offsetWidth;
  el.className = 'wipe close';
  busy = window.setTimeout(() => {
    swap();
    el.className = 'wipe open';
    busy = window.setTimeout(() => { el.className = 'wipe'; }, 720);
  }, 430);
}
