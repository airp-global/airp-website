import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { LINKS, NAV, TAGLINE } from '../content/site';
import { Link, useRouter } from '../lib/router';
import { ACT_NAMES, actStore, lockScroll, scrollTo } from '../lib/scroll';
import { setSound } from '../lib/sound';
import { connectMetaMask } from '../lib/wallet';
import { Icon } from './icons';
import { Button, Logo } from './kit';

/** Same behaviour as before: opens the wallet on /presale/, otherwise goes there. */
export function ConnectWallet({ gold = false }: { gold?: boolean }) {
  const { path, navigate } = useRouter();
  return <Button gold={gold} cursor="Connect" onClick={() => (path === '/presale/' ? connectMetaMask() : navigate('/presale/'))}>Connect Wallet</Button>;
}

export function Nav() {
  const { path } = useRouter();
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    if (!open) return;
    lockScroll(true);
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') { setOpen(false); toggle.current?.focus(); } };
    const wide = () => { if (innerWidth > 1020) setOpen(false); };
    addEventListener('keydown', key);
    addEventListener('resize', wide);
    return () => { removeEventListener('keydown', key); removeEventListener('resize', wide); lockScroll(false); };
  }, [open]);
  return (
    <header className={open ? 'nav open' : 'nav'}>
      <Link href="/" className="brand"><Logo /><span>AIRP Global</span></Link>
      <button ref={toggle} type="button" className="burger" aria-expanded={open} aria-controls="menu" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}><i /><i /></button>
      <nav id="menu" aria-label="Main">
        {NAV.map((n) => <Link key={n.href} href={n.href} onClick={() => setOpen(false)} aria-current={path === n.href ? 'page' : undefined}>{n.label}</Link>)}
      </nav>
      <div className="nav-cta"><ConnectWallet /></div>
    </header>
  );
}

/** Off by default; the audio code does nothing until this is pressed. */
export function SoundToggle() {
  const [on, setOn] = useState(false);
  return <button type="button" className="sound" aria-pressed={on} onClick={() => { setSound(!on); setOn(!on); }}><i aria-hidden="true" /><i aria-hidden="true" /><i aria-hidden="true" /><span>Sound</span></button>;
}

export function ProgressRail() {
  const act = useSyncExternalStore(actStore.subscribe, actStore.get, () => 1);
  return (
    <nav className="rail" aria-label="Journey">
      {ACT_NAMES.map((name, i) => (
        <a key={name} href={`#act-${i + 1}`} aria-label={name} className={act === i + 1 ? 'on' : act > i + 1 ? 'past' : ''} aria-current={act === i + 1 ? 'step' : undefined}
          onClick={(e) => { e.preventDefault(); const el = document.getElementById(`act-${i + 1}`); if (el) scrollTo(el); }}>
          <span>{name}</span><i />
        </a>
      ))}
    </nav>
  );
}

export function Footer() {
  return (
    <footer className="footer glass">
      <div className="footer-brand">
        <Link href="/" className="brand"><Logo /><span>AIRP Global</span></Link>
        <p>{TAGLINE}</p>
        <div className="social">
          <a href={LINKS.x} target="_blank" rel="noopener" aria-label="AIRP Global on X"><Icon name="x" size={20} /></a>
          <a href={LINKS.telegram} target="_blank" rel="noopener" aria-label="AIRP Global on Telegram"><Icon name="telegram" size={20} /></a>
        </div>
      </div>
      <nav aria-label="Pages"><h2>Pages</h2>{NAV.map((n) => <Link key={n.href} href={n.href}>{n.label}</Link>)}</nav>
      <nav aria-label="Resources"><h2>Resources</h2>
        <Link href="/whitepaper/">Documentation</Link>
        <span className="soon">Audit Report <small>Coming Soon</small></span>
        <span className="soon">Brand Kit <small>Coming Soon</small></span>
        <a href={`mailto:${LINKS.email}`}>Contact</a>
      </nav>
      <div className="legal"><span>© 2026 AIRP Global. All rights reserved.</span><a href={`mailto:${LINKS.email}`}>{LINKS.email}</a></div>
    </footer>
  );
}
