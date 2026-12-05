import { createContext, useCallback, useContext, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import type { AnchorHTMLAttributes, MouseEvent, ReactNode } from 'react';
import { META } from '../content/site';
import { getLang, splitLang, t, withLang } from '../i18n';
import { journey, scrollTo } from './scroll';
import { wipe } from './wipe';

/**
 * Minimal History-API router: the WebGL canvas outlives page changes, back/forward stay native.
 * Paths inside the app have no language prefix; the address bar does (/tr/faq/).
 */
export const normalize = (p: string) => {
  const s = p.replace(/index\.html$/, '').replace(/\/*$/, '/');
  return s in META && s !== '/404/' ? s : '/404/';
};
const Ctx = createContext<{ path: string; navigate: (to: string) => void }>({ path: '/', navigate: () => {} });
export const useRouter = () => useContext(Ctx);
const useIso = typeof window === 'undefined' ? useEffect : useLayoutEffect;

export function Router({ initial, children }: { initial: string; children: ReactNode }) {
  const [path, setPath] = useState(initial);
  const restore = useRef<number | null>(null);
  const shown = useRef(initial);

  useEffect(() => {
    history.scrollRestoration = 'manual';
    const saved = history.state?.y;
    if (saved) requestAnimationFrame(() => scrollTo(saved, true));
    let timer = 0;
    const save = () => { clearTimeout(timer); timer = window.setTimeout(() => history.replaceState({ y: scrollY }, ''), 150); };
    const pop = (e: PopStateEvent) => {
      clearTimeout(timer);
      const y = e.state?.y ?? 0, next = normalize(splitLang(location.pathname)[1]);
      if (next !== shown.current) { restore.current = y; setPath(next); }
      else if (!location.hash) scrollTo(y, true);
    };
    addEventListener('scroll', save, { passive: true });
    addEventListener('popstate', pop);
    return () => { removeEventListener('scroll', save); removeEventListener('popstate', pop); clearTimeout(timer); };
  }, []);

  useIso(() => {
    journey.page = path;
    journey.join = false;
    document.title = t().meta[path].title;
    if (shown.current === path) return;
    shown.current = path;
    scrollTo(restore.current ?? 0, true);
    restore.current = null;
    document.getElementById('main')?.focus({ preventScroll: true });
  }, [path]);

  const navigate = useCallback((to: string) => {
    const url = withLang(getLang(), to);
    if (url === location.pathname) return scrollTo(0);
    history.replaceState({ y: scrollY }, '');
    history.pushState({ y: 0 }, '', url);
    wipe(() => { if (location.pathname === url) setPath(normalize(to)); });
  }, []);
  const value = useMemo(() => ({ path, navigate }), [path, navigate]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function Link({ href, onClick, ...rest }: AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) {
  const { navigate } = useRouter();
  return (
    <a href={withLang(getLang(), href)} {...rest} onClick={(e: MouseEvent<HTMLAnchorElement>) => {
      onClick?.(e);
      if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      navigate(href);
    }} />
  );
}
