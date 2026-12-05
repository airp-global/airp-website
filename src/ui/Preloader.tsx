import { useEffect, useRef, useState } from 'react';
import { t } from '../i18n';
import { endIntro, startIntro } from '../lib/intro';

/** Markup is in the prerendered HTML; CSS shows it only while <html class="intro"> is set by the inline head script. */
export function Preloader() {
  const n = useRef<HTMLSpanElement>(null);
  const [gone, setGone] = useState(false);
  useEffect(() => startIntro((v) => { if (n.current) n.current.textContent = String(v).padStart(3, '0'); }, () => setGone(true)), []);
  if (gone) return null;
  return <div className="preloader"><span ref={n} aria-hidden="true">000</span><button type="button" onClick={() => endIntro()}>{t().ui.skip}</button></div>;
}

/** Letter-by-letter blur-to-sharp. The full sentence stays one accessible string and real text. */
export function Letters({ text, from = 0, serif = false }: { text: string; from?: number; serif?: boolean }) {
  let i = from;
  const body = text.split(' ').map((w, k) => (
    <span key={k}>{k > 0 && ' '}<span className="word">{[...w].map((c, j) => <span className="ch" key={j} style={{ '--i': i++ } as React.CSSProperties}>{c}</span>)}</span></span>
  ));
  return serif ? <em>{body}</em> : <>{body}</>;
}
