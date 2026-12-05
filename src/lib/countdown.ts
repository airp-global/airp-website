import { useEffect, useState } from 'react';
import { PRESALE_START } from '../content/site';

const pad = (n: number) => String(n).padStart(2, '0');
export function remaining(now: number) {
  const diff = Math.max(0, Date.parse(PRESALE_START) - now);
  return [
    pad(Math.floor(diff / 86400000)), pad(Math.floor((diff % 86400000) / 3600000)),
    pad(Math.floor((diff % 3600000) / 60000)), pad(Math.floor((diff % 60000) / 1000)),
  ];
}
/** Starts at 00 so prerendered HTML and first client render match, then ticks. */
export function useCountdown() {
  const [v, setV] = useState(['00', '00', '00', '00']);
  useEffect(() => {
    const tick = () => setV(remaining(Date.now()));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);
  return v;
}
