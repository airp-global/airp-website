import { useEffect, useRef, useState } from 'react';
import type { ButtonHTMLAttributes, PointerEvent, ReactNode } from 'react';
import { Link } from '../lib/router';
import { markPath } from '../lib/logo';
import { useCountdown } from '../lib/countdown';
import { journey } from '../lib/scroll';

export const Logo = ({ size = 34 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 512 512" aria-hidden="true">
    <circle cx="256" cy="256" r="244" fill="#070B14" stroke="#E8C98A" strokeWidth="14" />
    <path d={markPath} fill="#E8C98A" />
  </svg>
);

/* ---------- buttons: chrome pill, conic rim, magnetic hover, press ripple ---------- */
const magnet = {
  onPointerMove(e: PointerEvent<HTMLElement>) {
    if (e.pointerType !== 'mouse' || journey.reduced) return;
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${(e.clientX - r.left - r.width / 2) * 0.18}px`);
    e.currentTarget.style.setProperty('--my', `${(e.clientY - r.top - r.height / 2) * 0.28}px`);
  },
  onPointerLeave(e: PointerEvent<HTMLElement>) {
    e.currentTarget.style.setProperty('--mx', '0px');
    e.currentTarget.style.setProperty('--my', '0px');
  },
  onPointerDown(e: PointerEvent<HTMLElement>) {
    const el = e.currentTarget, r = el.getBoundingClientRect();
    el.style.setProperty('--rx', `${e.clientX - r.left}px`);
    el.style.setProperty('--ry', `${e.clientY - r.top}px`);
    el.classList.remove('pressed');
    void el.offsetWidth;
    el.classList.add('pressed');
  },
};
type BtnProps = { href?: string; gold?: boolean; cursor?: string; children: ReactNode } & ButtonHTMLAttributes<HTMLButtonElement>;
export function Button({ href, gold, cursor = 'Enter', children, ...rest }: BtnProps) {
  const cls = gold ? 'btn btn-gold' : 'btn';
  const body = <span className="btn-label">{children}</span>;
  if (href && /^\/(?!.*\.\w+$)/.test(href)) return <Link href={href} className={cls} data-cursor={cursor} {...magnet}>{body}</Link>;
  if (href) return <a href={href} className={cls} data-cursor={cursor} target="_blank" rel="noopener" {...magnet}>{body}</a>;
  return <button type="button" className={cls} data-cursor={cursor} {...magnet} {...rest}>{body}</button>;
}

export const Glass = ({ as: T = 'div', className = '', children }: { as?: 'div' | 'article' | 'li' | 'section'; className?: string; children: ReactNode }) =>
  <T className={`glass ${className}`} data-reveal>{children}</T>;

export const Chapter = ({ n, name }: { n: number; name: string }) =>
  <p className="chapter" aria-hidden="true">{String(n).padStart(2, '0')} — {name}</p>;

export function Heading({ label, lines, as: T = 'h2', lead }: { label?: string; lines: ReactNode; as?: 'h1' | 'h2'; lead?: ReactNode }) {
  return (
    <header className="heading" data-reveal>
      {label && <p className="label">{label}</p>}
      <T className="display">{lines}</T>
      {lead && <p className="lead">{lead}</p>}
    </header>
  );
}

/** Real value is in the HTML; the count-up only replays it when the panel arrives. */
export function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current!, m = value.match(/^(\D*)([\d.]+)(.*)$/);
    if (!m || journey.reduced) return;
    const end = parseFloat(m[2]), dec = (m[2].split('.')[1] ?? '').length;
    let raf = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const step = (now: number) => {
        const k = Math.min(1, Math.max(0, (now - t0) / 1800));
        el.textContent = k === 1 ? value : m[1] + (end * (1 - Math.pow(1 - k, 4))).toFixed(dec) + m[3];
        if (k < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    }, { threshold: 0.6 });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); el.textContent = value; };
  }, [value]);
  return <span ref={ref}>{value}</span>;
}

/* ---------- split-flap ---------- */
function Flap({ char }: { char: string }) {
  const [prev, setPrev] = useState(char);
  useEffect(() => {
    if (char === prev) return;
    const id = setTimeout(() => setPrev(char), 420);
    return () => clearTimeout(id);
  }, [char, prev]);
  return (
    <span className="flap">
      <span className="flap-top">{char}</span>
      <span className="flap-bottom">{prev}</span>
      {char !== prev && <><span className="flap-top flap-fall">{prev}</span><span className="flap-bottom flap-rise">{char}</span></>}
    </span>
  );
}
export const SplitFlap = ({ text }: { text: string }) => (
  <span className="flaps"><span className="sr">{text}</span><span aria-hidden="true">{[...text].map((c, i) => <Flap key={i} char={c === ' ' ? ' ' : c} />)}</span></span>
);

/** Departures board: rows start blank and clatter into place once, when the board is seen. Real text stays in the DOM throughout. */
export function Departure({ text, delay = 0 }: { text: string; delay?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [shown, setShown] = useState(text);
  useEffect(() => {
    if (journey.reduced) return;
    let id = 0, step = -delay;
    const draw = () => setShown([...text].map((c, i) => (step < i ? ' ' : step < i + 7 && c !== ' ' ? 'ABCDEFGHIKLMNOPRSTUVY'[(i * 7 + delay) % 21] : c)).join(''));
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      id = window.setInterval(() => { step++; draw(); if (step > text.length + 7) clearInterval(id); }, 75);
    }, { threshold: 1, rootMargin: '0px 0px -12% 0px' });
    if (ref.current!.getBoundingClientRect().top > innerHeight) { draw(); io.observe(ref.current!); }
    return () => { io.disconnect(); clearInterval(id); };
  }, [text, delay]);
  return <span className="flaps" ref={ref}><span className="sr">{text}</span><span aria-hidden="true">{[...shown].map((c, i) => <Flap key={i} char={c} />)}</span></span>;
}

export function Countdown({ labels = ['Days', 'Hours', 'Mins', 'Secs'] }: { labels?: string[] }) {
  const v = useCountdown();
  return (
    <div className="countdown" role="timer" aria-live="off">
      {v.map((n, i) => <div key={labels[i]}><SplitFlap text={n} /><span className="label">{labels[i]}</span></div>)}
    </div>
  );
}

/* ---------- custom cursor: accompanies the native one, never replaces it ---------- */
export function Cursor() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!matchMedia('(hover: hover) and (pointer: fine)').matches || journey.reduced) return;
    const el = ref.current!, label = el.firstElementChild as HTMLElement;
    let x = 0, y = 0, cx = 0, cy = 0, raf = 0;
    const loop = () => {
      cx += (x - cx) * 0.2; cy += (y - cy) * 0.2;
      el.style.transform = `translate3d(${cx}px,${cy}px,0)`;
      raf = Math.abs(x - cx) + Math.abs(y - cy) > 0.1 ? requestAnimationFrame(loop) : 0;
    };
    const move = (e: globalThis.PointerEvent) => {
      x = e.clientX; y = e.clientY;
      const t = (e.target as Element).closest?.('[data-cursor], a, button, input, summary');
      el.classList.add('on');
      el.classList.toggle('big', !!t?.hasAttribute('data-cursor'));
      label.textContent = t?.getAttribute('data-cursor') ?? '';
      if (!raf) raf = requestAnimationFrame(loop);
    };
    const leave = () => el.classList.remove('on');
    addEventListener('pointermove', move, { passive: true });
    document.documentElement.addEventListener('pointerleave', leave);
    return () => { removeEventListener('pointermove', move); document.documentElement.removeEventListener('pointerleave', leave); cancelAnimationFrame(raf); };
  }, []);
  return <div ref={ref} className="cursor" aria-hidden="true"><span /></div>;
}
