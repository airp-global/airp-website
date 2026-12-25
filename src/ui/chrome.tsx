import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { LINKS, NAV } from '../content/site';
import { DICTS, getLang, LANGS, useT, withLang } from '../i18n';
import { Link, useRouter } from '../lib/router';
import { actStore, lockScroll, scrollTo } from '../lib/scroll';
import { setSound } from '../lib/sound';
import { connectMetaMask } from '../lib/wallet';
import { Icon } from './icons';
import { Button, Logo } from './kit';

/** Same behaviour as before: opens the wallet on /presale/, otherwise goes there. */
export function ConnectWallet({ gold = false }: { gold?: boolean }) {
  const { path, navigate } = useRouter(), T = useT();
  return <Button gold={gold} cursor={T.ui.cursor.connect} onClick={() => (path === '/presale/' || path === '/claim/' ? connectMetaMask() : navigate('/presale/'))}>{T.ui.connect}</Button>;
}

/** Plain links: a language is a full page load, so every page stays real, indexable HTML. */
export function Languages() {
  const { path } = useRouter(), T = useT(), here = getLang();
  return (
    <div className="langs" role="group" aria-label={T.ui.language}>
      {LANGS.map((l) => <a key={l} href={withLang(l, path === '/404/' ? '/' : path)} hrefLang={l} lang={l} aria-current={l === here ? 'true' : undefined} title={DICTS[l].name}>{DICTS[l].label}</a>)}
    </div>
  );
}

export function Nav() {
  const { path } = useRouter(), T = useT();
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
      <button ref={toggle} type="button" className="burger" aria-expanded={open} aria-controls="menu" aria-label={open ? T.ui.closeMenu : T.ui.openMenu} onClick={() => setOpen(!open)}><i /><i /></button>
      <nav id="menu" aria-label={T.ui.mainNav}>
        {NAV.map((n, i) => <Link key={n.href} href={n.href} onClick={() => setOpen(false)} aria-current={path === n.href ? 'page' : undefined}>{T.nav[i]}</Link>)}
      </nav>
      <div className="nav-cta"><Languages /><ConnectWallet /></div>
    </header>
  );
}

/** Off by default; the audio code does nothing until this is pressed. */
export function SoundToggle() {
  const [on, setOn] = useState(false), T = useT();
  return <button type="button" className="sound" aria-pressed={on} onClick={() => { setSound(!on); setOn(!on); }}><i aria-hidden="true" /><i aria-hidden="true" /><i aria-hidden="true" /><span>{T.ui.sound}</span></button>;
}

export function ProgressRail() {
  const act = useSyncExternalStore(actStore.subscribe, actStore.get, () => 1), T = useT();
  return (
    <nav className="rail" aria-label={T.ui.journey}>
      {T.acts.map((name, i) => (
        <a key={i} href={`#act-${i + 1}`} aria-label={name} className={act === i + 1 ? 'on' : act > i + 1 ? 'past' : ''} aria-current={act === i + 1 ? 'step' : undefined}
          onClick={(e) => { e.preventDefault(); const el = document.getElementById(`act-${i + 1}`); if (el) scrollTo(el); }}>
          <span>{name}</span><i />
        </a>
      ))}
    </nav>
  );
}

export function Footer() {
  const T = useT();
  return (
    <footer className="footer glass">
      <div className="footer-brand">
        <Link href="/" className="brand"><Logo /><span>AIRP Global</span></Link>
        <p>{T.tagline}</p>
        <div className="social">
          <a href={LINKS.x} target="_blank" rel="noopener" aria-label={T.ui.onX}><Icon name="x" size={20} /></a>
          <a href={LINKS.telegram} target="_blank" rel="noopener" aria-label={T.ui.onTelegram}><Icon name="telegram" size={20} /></a>
        </div>
        <Languages />
      </div>
      <nav aria-label={T.ui.pages}><h2>{T.ui.pages}</h2>{NAV.map((n, i) => <Link key={n.href} href={n.href}>{T.nav[i]}</Link>)}</nav>
      <nav aria-label={T.ui.resources}><h2>{T.ui.resources}</h2>
        <Link href="/claim/">{T.ui.claim}</Link>
        <Link href="/whitepaper/">{T.ui.documentation}</Link>
        <span className="soon">{T.ui.audit} <small>{T.ui.comingSoon}</small></span>
        <span className="soon">{T.ui.brandKit} <small>{T.ui.comingSoon}</small></span>
        <a href={`mailto:${LINKS.email}`}>{T.ui.contact}</a>
      </nav>
      <div className="legal"><span>{T.ui.rights}</span><a href={`mailto:${LINKS.email}`}>{LINKS.email}</a></div>
    </footer>
  );
}
