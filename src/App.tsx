import { lazy, Suspense, useEffect, useState } from 'react';
import { t } from './i18n';
import { Router, useRouter } from './lib/router';
import { initScroll } from './lib/scroll';
import { detectTier, webglAvailable } from './lib/quality';
import type { Tier } from './lib/quality';
import Claim from './pages/Claim';
import Home from './pages/Home';
import Presale from './pages/Presale';
import { Faq, NotFound, Roadmap, Tokenomics, Whitepaper } from './pages/Inner';
import { Footer, Nav, SoundToggle } from './ui/chrome';
import { Cursor, Logo } from './ui/kit';
import { Preloader } from './ui/Preloader';

const Stage = lazy(() => import('./world/Stage'));

/** One canvas for the whole site. Mounted after first paint so HTML owns the LCP. */
function World() {
  const [tier, setTier] = useState<Tier | null>(null);
  useEffect(() => {
    if (!webglAvailable()) return;
    let alive = true;
    const id = setTimeout(() => detectTier().then((t) => { if (alive) { document.documentElement.dataset.tier = t; setTier(t); } }), 60);
    // Draw one glass panel early, all but invisible: the browser builds its GPU programs now, not on the first scroll.
    const g = document.createElement('div');
    g.className = 'glass';
    g.style.cssText = 'position:fixed;left:0;top:0;width:300px;height:160px;z-index:30;opacity:.01;pointer-events:none';
    document.body.append(g);
    const off = setTimeout(() => g.remove(), 5000);
    return () => { alive = false; clearTimeout(id); clearTimeout(off); g.remove(); };
  }, []);
  return <div className="world" aria-hidden="true">{tier && <Suspense fallback={null}><Stage tier={tier} /></Suspense>}</div>;
}

const PAGES: Record<string, () => React.ReactNode> = { '/tokenomics/': Tokenomics, '/roadmap/': Roadmap, '/presale/': Presale, '/claim/': Claim, '/whitepaper/': Whitepaper, '/faq/': Faq, '/404/': NotFound };

function Page() {
  const { path } = useRouter();
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: 0.12 });
    document.querySelectorAll('[data-reveal]').forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [path]);
  if (path === '/') return <main id="main" tabIndex={-1}><Home /></main>;
  const C = PAGES[path];
  return <><main id="main" tabIndex={-1} key={path}><C /></main><Footer /></>;
}

export default function App({ path }: { path: string }) {
  useEffect(() => initScroll(), []);
  return (
    <Router initial={path}>
      <a className="skip" href="#main">{t().ui.skipToContent}</a>
      <Preloader />
      <World />
      <Nav />
      <Page />
      <div className="wipe" aria-hidden="true"><Logo size={132} /></div>
      <SoundToggle />
      <Cursor />
    </Router>
  );
}
