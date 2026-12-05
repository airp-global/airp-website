import { useState } from 'react';
import { FAQ } from '../content/pages';
import { LINKS } from '../content/site';
import { getLang, useT } from '../i18n';
import { Icon } from '../ui/icons';
import { Button, Glass, Heading, HL } from '../ui/kit';

export function Tokenomics() {
  const T = useT().tokenomics;
  return (
    <div className="page">
      <Heading as="h1" label={T.badge} lines={<HL h={T.title} />} lead={T.lead} />
      <Glass as="section" className="supply-card"><p className="label">{T.supplyLabel}</p><strong className="supply">{T.supply}</strong><p>{T.supplyUnit}</p><ul>{T.facts.map((f) => <li key={f}><Icon name="check" size={16} /> {f}</li>)}</ul></Glass>
      <div className="trust">{T.items.map((t, i) => <Glass as="article" key={i}><strong className="pct" style={{ borderColor: t.color }}>{t.pct}%</strong><h2>{t.name}</h2><code>{t.amount}</code><p>{t.text}</p></Glass>)}</div>
      <h2 className="sub">{T.tableTitle}</h2>
      <Glass className="compare table-scroll"><table>
        <thead><tr>{T.tableHead.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
        <tbody>{T.items.map((t, i) => <tr key={i}><th scope="row">{t.full}</th><td>{t.pct}%</td><td>{t.amount}</td><td>{t.vesting}</td></tr>)}</tbody>
        <tfoot><tr><th scope="row">{T.total[0]}</th><td>100%</td><td>1,000,000,000 AIRP</td><td>{T.total[1]}</td></tr></tfoot>
      </table></Glass>
      <p className="warn"><Icon name="warning" size={20} /><span><b>{T.contract[0]}</b> {T.contract[1]} <a href="https://www.airpglobal.com">airpglobal.com</a> {T.contract[2]}</span></p>
    </div>
  );
}

export function Roadmap() {
  const R = useT().roadmap;
  return (
    <div className="page">
      <Heading as="h1" lines={<HL h={R.title} />} lead={R.lead} />
      <ol className="phases">{R.phases.map((p, i) => <Glass as="li" key={i}><p className="phase-head"><span className="when">{p.when}</span><span className={`status s${i}`}>{p.status}</span></p><h2>{p.title}</h2><ul>{p.items.map((x) => <li key={x}>{x}</li>)}</ul></Glass>)}</ol>
      <p className="note">{R.note}</p>
    </div>
  );
}

export function Whitepaper() {
  const T = useT(), W = T.whitepaper;
  return (
    <div className="page">
      <Heading as="h1" label={W.label} lines={<HL h={W.title} />} lead={W.lead} />
      <p className="badge">{W.facts.map((f) => <span key={f}>{f}</span>)}</p>
      <div className="split">
        <Glass as="section"><h2>{W.tocTitle}</h2><ol className="toc">{W.toc.map((t) => <li key={t}>{t}</li>)}</ol></Glass>
        <div className="stack">
          <Glass as="section"><h2>{W.version}</h2><p>{W.download}</p><Button gold href={`/whitepaper/AIRP-Global-Whitepaper-${getLang().toUpperCase()}.pdf`} cursor={T.ui.cursor.open}><Icon name="download" size={18} /> {W.downloadBtn}</Button></Glass>
          {W.summary.map(([n, t, d]) => <Glass as="article" key={n} className="chapter-card"><span className="num">{n}</span><div><h3>{t}</h3><p>{d}</p></div></Glass>)}
        </div>
      </div>
    </div>
  );
}

/** The two channel names inside an answer become links, in whatever language the answer is written. */
const withLinks = (a: string, names: string[]) => a.split(new RegExp(`(${names.map((n) => n.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`)).map((s, i) =>
  s === names[0] ? <a key={i} href={LINKS.x} target="_blank" rel="noopener">{s}</a> : s === names[1] ? <a key={i} href={LINKS.telegram} target="_blank" rel="noopener">{s}</a> : s);

export function Faq() {
  const F = useT().faq;
  // categories filter on the English keys; only the labels are translated
  const [cat, setCat] = useState(0);
  const keys = ['All', 'Presale', 'Token', 'Wallets', 'Security'] as const;
  return (
    <div className="page narrow">
      <Heading as="h1" label={F.label} lines={<HL h={F.title} />} lead={F.lead} />
      <div className="tabs" role="group" aria-label={F.filter}>{F.cats.map((c, i) => <button type="button" key={c} aria-pressed={i === cat} onClick={() => setCat(i)}>{c}</button>)}</div>
      <div className="faq">{FAQ.map((f, i) => <details key={i} name="faq" className="glass" hidden={cat !== 0 && !f.cat.includes(keys[cat] as never)}><summary>{F.items[i].q}<i /></summary><p>{withLinks(F.items[i].a, F.links)}</p></details>)}</div>
      <p className="note">{F.still} <a href={`mailto:${LINKS.email}`}>{LINKS.email}</a></p>
    </div>
  );
}

export function NotFound() {
  const T = useT();
  return <div className="page"><Heading as="h1" lines={T.notFound.title} lead={T.notFound.lead} /><Button href="/">{T.ui.home}</Button></div>;
}
