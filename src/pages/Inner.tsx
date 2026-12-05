import { useState } from 'react';
import { FAQ, FAQ_CATEGORIES, ROADMAP, TOKENOMICS, WHITEPAPER } from '../content/pages';
import { LINKS } from '../content/site';
import { Icon } from '../ui/icons';
import { Button, Glass, Heading } from '../ui/kit';

export function Tokenomics() {
  const T = TOKENOMICS;
  return (
    <div className="page">
      <Heading as="h1" label={T.badge} lines={<>Token <em>Economics</em></>} lead={T.lead} />
      <Glass as="section" className="supply-card"><p className="label">{T.supplyLabel}</p><strong className="supply">{T.supply}</strong><p>{T.supplyUnit}</p><ul>{T.facts.map((f) => <li key={f}><Icon name="check" size={16} /> {f}</li>)}</ul></Glass>
      <div className="trust">{T.items.map((t) => <Glass as="article" key={t.name}><strong className="pct" style={{ borderColor: t.color }}>{t.pct}%</strong><h2>{t.name}</h2><code>{t.amount}</code><p>{t.text}</p></Glass>)}</div>
      <h2 className="sub">Full Allocation Table</h2>
      <Glass className="compare table-scroll"><table>
        <thead><tr><th scope="col">Category</th><th scope="col">%</th><th scope="col">Amount</th><th scope="col">Vesting</th></tr></thead>
        <tbody>{T.items.map((t) => <tr key={t.name}><th scope="row">{t.full}</th><td>{t.pct}%</td><td>{t.amount}</td><td>{t.vesting}</td></tr>)}</tbody>
        <tfoot><tr><th scope="row">TOTAL</th><td>100%</td><td>1,000,000,000 AIRP</td><td>Fixed supply — no minting</td></tr></tfoot>
      </table></Glass>
      <p className="warn"><Icon name="warning" size={20} /><span><b>Smart Contract Address:</b> Will be published at Token Generation Event (TGE) exclusively via <a href="https://www.airpglobal.com">airpglobal.com</a> and verified social channels.</span></p>
    </div>
  );
}

export function Roadmap() {
  return (
    <div className="page">
      <Heading as="h1" lines={<>Development <em>Roadmap</em></>} lead={ROADMAP.lead} />
      <ol className="phases">{ROADMAP.phases.map((p, i) => <Glass as="li" key={p.title}><span className={`status s${i}`}>{p.status}</span><h2>{p.title}</h2><ul>{p.items.map((x) => <li key={x}>{x}</li>)}</ul></Glass>)}</ol>
      <p className="note">{ROADMAP.note}</p>
    </div>
  );
}

export function Whitepaper() {
  const W = WHITEPAPER;
  return (
    <div className="page">
      <Heading as="h1" label="Technical Documentation" lines={<>AIRP Global <em>Whitepaper</em></>} lead={W.lead} />
      <p className="badge">{W.facts.map((f) => <span key={f}>{f}</span>)}</p>
      <div className="split">
        <Glass as="section"><h2>Table of Contents</h2><ol className="toc">{W.toc.map((t) => <li key={t}>{t}</li>)}</ol></Glass>
        <div className="stack">
          <Glass as="section"><h2>Whitepaper v2.0</h2><p>{W.download}</p><Button gold href={LINKS.whitepaperPdf} cursor="Open"><Icon name="download" size={18} /> Download Whitepaper PDF</Button></Glass>
          {W.summary.map(([n, t, d]) => <Glass as="article" key={n} className="chapter-card"><span className="num">{n}</span><div><h3>{t}</h3><p>{d}</p></div></Glass>)}
        </div>
      </div>
    </div>
  );
}

const linkify: Record<string, [string, string]> = { 'X (@airpglobal)': [LINKS.x, 'X (@airpglobal)'], 'Telegram channel': [LINKS.telegram, 'Telegram channel'] };
const withLinks = (a: string) => a.split(/(X \(@airpglobal\)|Telegram channel)/).map((s, i) => linkify[s] ? <a key={i} href={linkify[s][0]} target="_blank" rel="noopener">{s}</a> : s);

export function Faq() {
  const [cat, setCat] = useState<(typeof FAQ_CATEGORIES)[number]>('All');
  return (
    <div className="page narrow">
      <Heading as="h1" label="Help Center" lines={<>Frequently Asked <em>Questions</em></>} lead="Everything you need to know about AIRP Global, the presale, wallets, and token mechanics." />
      <div className="tabs" role="group" aria-label="Filter questions">{FAQ_CATEGORIES.map((c) => <button type="button" key={c} aria-pressed={c === cat} onClick={() => setCat(c)}>{c}</button>)}</div>
      <div className="faq">{FAQ.map((f) => <details key={f.q} name="faq" className="glass" hidden={cat !== 'All' && !f.cat.includes(cat)}><summary>{f.q}<i /></summary><p>{withLinks(f.a)}</p></details>)}</div>
      <p className="note">Still have questions? <a href={`mailto:${LINKS.email}`}>{LINKS.email}</a></p>
    </div>
  );
}
export const NotFound = () => <div className="page"><Heading as="h1" lines="Page not found" lead="This address does not exist on airpglobal.com." /><Button href="/">Home</Button></div>;
