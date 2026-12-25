// Builds the whitepaper PDFs, one per language, from scripts/whitepaper/content/*.mjs.
//   node scripts/whitepaper/build.mjs            all languages
//   node scripts/whitepaper/build.mjs tr         one language
// Output: public/whitepaper/AIRP-Global-Whitepaper-XX.pdf (and public/whitepaper.pdf = English, for old links)
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { chromium } from 'playwright-core';
import { markPath } from '../../src/lib/logo.ts';

const ROOT = path.resolve(import.meta.dirname, '../..');
const url = (p) => pathToFileURL(path.join(ROOT, p)).href;
const LANGS = (process.argv[2] ? [process.argv[2]] : ['en', 'tr', 'ru']);
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// Same figures as the website (src/content/pages.ts). Never translated.
const ALLOC = [
  { pct: 15, amount: '150,000,000', color: '#E8C98A' }, { pct: 20, amount: '200,000,000', color: '#3FA9FF' },
  { pct: 20, amount: '200,000,000', color: '#7CF4FF' }, { pct: 15, amount: '150,000,000', color: '#2A6FA8' },
  { pct: 15, amount: '150,000,000', color: '#EEF2F7' }, { pct: 10, amount: '100,000,000', color: '#A88B55' },
  { pct: 5, amount: '50,000,000', color: '#8A94A6' },
];
// Vesting bars in months from TGE: [kind, from, to]. kind: lin = linear, lock = locked/cliff, tge = released at TGE, gov = governance, fade = gradual (unspecified pace)
const VEST = [
  [0, 1, 2, 3, 4].map((m) => ['tge', m, m]),
  [['lin', 0, 24]],
  [['lock', 0, 12], ['fade', 12, 20]],
  [['lin', 0, 12]],
  [['lock', 0, 6], ['lin', 6, 24]],
  [['lin', 0, 36]],
  [['gov', 0, 36]],
];

/* ---------------- drawing helpers (SVG) ---------------- */
const logo = (s = 30) => `<svg width="${s}" height="${s}" viewBox="0 0 512 512"><circle cx="256" cy="256" r="244" fill="#070B14" stroke="#E8C98A" stroke-width="14"/><path d="${markPath}" fill="#E8C98A"/></svg>`;
/** An isometric block: the motif of the whole document. */
const cube = (s = 22, stroke = '#E8C98A', fill = 'rgba(63,169,255,.10)') => `<svg width="${s}" height="${s}" viewBox="0 0 40 40"><path d="M20 3 36 12v16L20 37 4 28V12Z" fill="${fill}" stroke="${stroke}" stroke-width="1.6" stroke-linejoin="round"/><path d="M4 12l16 9 16-9M20 21v16" fill="none" stroke="${stroke}" stroke-width="1.6" stroke-linejoin="round" opacity=".8"/></svg>`;
function donut(c) {
  const R = 74, r = 50, cx = 90, cy = 90; let a = -Math.PI / 2, out = '';
  ALLOC.forEach((it) => {
    const b = a + (it.pct / 100) * Math.PI * 2 - 0.018;
    const p = (ang, rad) => `${(cx + Math.cos(ang) * rad).toFixed(2)} ${(cy + Math.sin(ang) * rad).toFixed(2)}`;
    const large = b - a > Math.PI ? 1 : 0;
    out += `<path d="M${p(a, R)}A${R} ${R} 0 ${large} 1 ${p(b, R)}L${p(b, r)}A${r} ${r} 0 ${large} 0 ${p(a, r)}Z" fill="${it.color}"/>`;
    a = b + 0.018;
  });
  return `<svg viewBox="0 0 180 180" class="donut">${out}<circle cx="90" cy="90" r="44" fill="none" stroke="rgba(232,201,138,.25)" stroke-width=".6"/><text x="90" y="88" text-anchor="middle" class="d1">1B</text><text x="90" y="104" text-anchor="middle" class="d2">AIRP</text></svg>`;
}
function gantt(c) {
  const W = 640, L = 118, rowH = 30, top = 8, H = top + VEST.length * rowH + 34, x = (m) => L + (m / 36) * (W - L - 6);
  let s = `<svg viewBox="0 0 ${W} ${H}" class="gantt"><defs><pattern id="hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="6" height="6" fill="rgba(232,201,138,.07)"/><line x1="0" y1="0" x2="0" y2="6" stroke="rgba(232,201,138,.55)" stroke-width="1.4"/></pattern><linearGradient id="fade" x1="0" x2="1"><stop offset="0" stop-color="#3FA9FF" stop-opacity=".9"/><stop offset="1" stop-color="#3FA9FF" stop-opacity="0"/></linearGradient><linearGradient id="lin" x1="0" x2="1"><stop offset="0" stop-color="#2A6FA8"/><stop offset="1" stop-color="#7CF4FF"/></linearGradient></defs>`;
  for (let m = 0; m <= 36; m += 6) s += `<line x1="${x(m)}" x2="${x(m)}" y1="${top - 4}" y2="${top + VEST.length * rowH}" stroke="rgba(238,242,247,.08)"/><text x="${x(m)}" y="${top + VEST.length * rowH + 16}" text-anchor="middle" class="gt">${m}</text>`;
  s += `<text x="${x(36)}" y="${H - 2}" text-anchor="end" class="gt muted">${esc(c.monthLabel)}</text>`;
  VEST.forEach((bars, i) => {
    const y = top + i * rowH;
    s += `<text x="0" y="${y + 19}" class="gl">${esc(c.vesting.rows[i][0])}</text>`;
    for (const [k, a, b] of bars) {
      const fill = k === 'lin' ? 'url(#lin)' : k === 'lock' ? 'url(#hatch)' : k === 'fade' ? 'url(#fade)' : k === 'tge' ? '#E8C98A' : 'none';
      if (k === 'gov') s += `<rect x="${x(a)}" y="${y + 9}" width="${x(b) - x(a)}" height="12" rx="6" fill="none" stroke="rgba(138,148,166,.7)" stroke-dasharray="3 4"/>`;
      else if (k === 'tge') s += `<circle cx="${x(a) + 5}" cy="${y + 15}" r="${a ? 4 : 5.5}" fill="#E8C98A"/>`;
      else s += `<rect x="${x(a)}" y="${y + 9}" width="${Math.max(2, x(b) - x(a))}" height="12" rx="6" fill="${fill}"${k === 'lock' ? ' stroke="rgba(232,201,138,.5)" stroke-width=".8"' : ''}/>`;
    }
  });
  return s + '</svg>';
}
const legend = (c) => `<div class="legend"><span><i class="lg lin"></i>${esc(c.vesting.legend[0])}</span><span><i class="lg lock"></i>${esc(c.vesting.legend[1])}</span><span><i class="lg tge"></i>${esc(c.vesting.legend[2])}</span><span><i class="lg gov"></i>${esc(c.vesting.legend[3])}</span></div>`;
function stack() {
  // four isometric plates: the four protocol layers
  let s = '<svg viewBox="0 0 220 250" class="stack">';
  const cols = ['#7CF4FF', '#3FA9FF', '#2A6FA8', '#E8C98A'];
  for (let i = 3; i >= 0; i--) {
    const y = 40 + i * 50;
    s += `<path d="M110 ${y} 200 ${y + 32} 110 ${y + 64} 20 ${y + 32}Z" fill="rgba(63,169,255,${0.05 + i * 0.03})" stroke="${cols[i]}" stroke-width="1.4"/><path d="M20 ${y + 32}v8l90 32 90-32v-8" fill="none" stroke="${cols[i]}" stroke-width="1.4" opacity=".7"/><text x="110" y="${y + 37}" text-anchor="middle" class="sn">0${i + 1}</text>`;
  }
  return s + '<line x1="110" y1="10" x2="110" y2="40" stroke="#E8C98A" stroke-dasharray="2 4"/><circle cx="110" cy="8" r="3" fill="#E8C98A"/></svg>';
}

/** Tokens in circulation, in millions, at months 0, 6, 12, 24 and 36 after the TGE (rows of the vesting table). */
const CIRC = [0, 6, 12, 24, 36].map((m) => [m, [
  37.5 + 28.125 * Math.min(4, m), // presale: 25%, then four monthly parts
  (200 * Math.min(24, m)) / 24, 18.75, // ecosystem, opening pool
  (150 * Math.min(12, m)) / 12, (150 * Math.min(18, Math.max(0, m - 6))) / 18, (100 * Math.min(36, m)) / 36, // marketing, team, staking
]]);
function circulation(c) {
  const W = 640, H = 210, base = 172, bw = 62, gap = (W - 5 * bw) / 5, sc = 140 / 800;
  let s = `<svg viewBox="0 0 ${W} ${H + 22}" class="gantt">`;
  CIRC.forEach(([m, parts], i) => {
    const x = gap / 2 + i * (bw + gap); let y = base;
    parts.forEach((v, k) => { const h = v * sc; y -= h; if (h) s += `<rect x="${x}" y="${y.toFixed(1)}" width="${bw}" height="${Math.max(0, h - 0.8).toFixed(1)}" fill="${ALLOC[k].color}"/>`; });
    s += `<text x="${x + bw / 2}" y="${(y - 7).toFixed(1)}" text-anchor="middle" class="gl">${Math.round(parts.reduce((a, b) => a + b, 0))}M</text><text x="${x + bw / 2}" y="${base + 16}" text-anchor="middle" class="gt">${m}</text>`;
  });
  s += `<line x1="0" x2="${W}" y1="${base}" y2="${base}" stroke="rgba(238,242,247,.2)"/><text x="${W}" y="${base + 32}" text-anchor="end" class="gt">${esc(c.monthLabel)}</text></svg>`;
  return s + `<div class="legend wrap">${ALLOC.slice(0, 6).map((a, i) => `<span><i class="sw" style="background:${a.color}"></i>${esc(c.vesting.rows[i][0])}</span>`).join('')}</div>`;
}
const termsBody = (c) => `<h1>${esc(c.terms.title)}</h1><p class="lead">${esc(c.terms.lead)}</p><dl class="terms">${c.terms.items.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>`;
/** The Sale Terms page on its own, for phones and wallet apps that cannot show a PDF. */
const termsPage = (c) => `<!doctype html><html lang="${c.lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>${esc(c.terms.title)} — AIRP Global</title><style>
body{margin:0;background:#060A13;color:#EEF2F7;font:17px/1.6 system-ui,sans-serif}main{max-width:720px;margin:auto;padding:28px 20px 60px}h1{font-size:2rem;line-height:1.15;font-weight:500;margin:22px 0 10px}.lead{color:#C2CAD6}dl{margin:26px 0}dl div{padding:16px 0;border-top:1px solid rgba(238,242,247,.14)}dt{color:#E8C98A;font-weight:600}dd{margin:4px 0 0}a{display:inline-block;padding:14px 22px;border-radius:99px;background:#E8C98A;color:#14100a;text-decoration:none;font-weight:600}</style></head><body><main>${logo(40)}${termsBody(c)}<a href="/whitepaper/${c.file}">${esc(c.terms.more)}</a></main></body></html>`;

/* ---------------- page frame ---------------- */
function pages(c) {
  const P = []; // [id, title, html]
  const sec = (id, n, title, body, extra = '') => P.push([id, title, `<section class="page ${extra}"><div class="kicker"><span>${String(n).padStart(2, '0')}</span>${cube(14)}<span>${esc(title)}</span></div><div class="fit">${body}</div></section>`, n]);
  const lead = (t) => `<p class="lead">${esc(t)}</p>`;
  const h1 = (t) => `<h1>${esc(t)}</h1>`;
  const list = (a) => `<ul class="ticks">${a.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>`;
  const table = (head, rows, cls = '') => `<table class="${cls}"><thead><tr>${head.map((h) => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((v, i) => i ? `<td>${v}</td>` : `<th>${esc(v)}</th>`).join('')}</tr>`).join('')}</tbody></table>`;
  const T = (t) => `<span>${esc(t[0])}</span> <em>${esc(t[1])}</em> <span>${esc(t[2])}</span>`;

  // cover
  P.push(['cover', null, `<section class="page cover"><img class="art" src="${url('scripts/whitepaper/art/cover.jpg')}"><div class="veil"></div>
    <div class="brand">${logo(40)}<b>AIRP Global</b></div>
    <div class="cover-body"><p class="tag">${esc(c.cover.kicker)}</p><h1 class="title">${T(c.cover.title)}</h1><p class="lead">${esc(c.cover.lead)}</p>
      <dl class="cover-facts">${c.cover.facts.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl></div>
    <div class="cover-foot"><span>${esc(c.version)} · ${esc(c.date)}</span><span>www.airpglobal.com</span></div></section>`]);
  P.push(['terms', c.terms.title, `<section class="page"><div class="kicker">${cube(14)}<span>${esc(c.terms.title)}</span></div><div class="fit">${termsBody(c)}</div></section>`, '–']);
  P.push(['toc', null, '']); // filled once page numbers are known

  const S = c.summary;
  sec('summary', 1, S.title, `${h1(S.title)}${lead(S.lead)}<div class="cols2">${S.body.map((b) => `<p>${esc(b)}</p>`).join('')}</div>
    <div class="kpis">${S.kpis.map(([v, l]) => `<div><b>${esc(v)}</b><span>${esc(l)}</span></div>`).join('')}</div>
    <h2>${esc(S.snapshot)}</h2><dl class="facts">${S.facts.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>`);

  const M = c.market, A = c.architecture;
  sec('market', 2, M.title, `${h1(M.title)}${lead(M.lead)}<div class="bigstats">${M.stats.map(([v, l, s]) => `<div class="panel"><b>${esc(v)}</b><span>${esc(l)}</span><small>${esc(s)}</small></div>`).join('')}</div>
    <h2>${esc(M.gapsTitle)}</h2><div class="grid2">${M.gaps.map(([t, d], i) => `<div class="panel"><span class="idx">0${i + 1}</span><h3>${esc(t)}</h3><p>${esc(d)}</p></div>`).join('')}</div>
    <h2>${esc(A.compareTitle)}</h2>${table(A.compareHead, A.compare.map(([f, a, b]) => [f, `<span class="ok">${esc(a)}</span>`, `<span class="no">${esc(b)}</span>`]), 'cmp')}<p class="fine">${esc(M.sources)}</p>`);

  sec('architecture', 3, A.title, `${h1(A.title)}${lead(A.lead)}<div class="arch">${stack()}<ol class="layers">${A.layers.map(([t, s, d], i) => `<li class="panel"><span class="idx">0${i + 1}</span><div><h3>${esc(t)}</h3><small>${esc(s)}</small><p>${esc(d)}</p></div></li>`).join('')}</ol></div>
    <h2>${esc(A.forTitle)}</h2><div class="grid3">${A.for.map(([t, d]) => `<div class="panel">${cube(20)}<h3>${esc(t)}</h3><p>${esc(d)}</p></div>`).join('')}</div>`);

  const U = c.utility;
  sec('utility', 4, U.title, `${h1(U.title)}${lead(U.lead)}<div class="grid3 tall">${U.cols.map(([t, a], i) => `<div class="panel"><span class="idx">0${i + 1}</span><h3>${esc(t)}</h3>${list(a)}</div>`).join('')}</div>
    <h2>${esc(U.exampleTitle)}</h2>${table(U.exampleHead, U.example.map(([a, b, d]) => [a, esc(b), `<b class="gold">${esc(d)}</b>`]))}
    <div class="callout"><h3>${esc(U.mechTitle)}</h3><p>${esc(U.mech)}</p></div>`, 'with-art');

  const K = c.tokenomics;
  sec('tokenomics', 5, K.title, `${h1(K.title)}${lead(K.lead)}<div class="supply panel"><span>${esc(K.supplyLabel)}</span><b>1,000,000,000 <small>AIRP</small></b><p>${esc(K.supplyNote)}</p></div>
    <div class="alloc">${donut(c)}${table(K.head, [...ALLOC.map((a, i) => [K.items[i], `<i class="sw" style="background:${a.color}"></i>${a.pct}%`, `${a.amount} AIRP`]), [K.total, '100%', '1,000,000,000 AIRP']], 'alloc-t')}</div>`);

  const PR = c.presale;
  sec('presale', 6, PR.title, `${h1(PR.title)}${lead(PR.lead)}${table(PR.head, PR.rows.map(([k, v]) => [k, esc(v)]), 'spec')}
    <h2>${esc(PR.stepsTitle)}</h2><ol class="steps">${PR.steps.map(([t, d], i) => `<li><span>${i + 1}</span><h3>${esc(t)}</h3><p>${esc(d)}</p></li>`).join('')}</ol>
    <p class="warn">${esc(PR.notice)}</p>`);

  const V = c.vesting;
  sec('vesting', 7, V.title, `${h1(V.title)}${lead(V.lead)}<div class="panel chart">${gantt(c)}${legend(c)}<p class="fine">${esc(V.chartNote)}</p></div>
    ${table([c.tokenomics.head[0], V.title], V.rows.map(([k, v]) => [k, esc(v)]), 'spec')}<div class="callout"><h3>${esc(V.enforceTitle)}</h3><p>${esc(V.enforce)}</p></div>`);

  const TR = c.treasury, max = Math.max(...TR.funds.map((f) => f[1]));
  const LQ = c.liquidity;
  sec('liquidity', 8, LQ.title, `${h1(LQ.title)}${lead(LQ.lead)}<h2>${esc(LQ.launchTitle)}</h2><p>${esc(LQ.launch)}</p>${table(LQ.head, LQ.scen.map((r) => [r[0], ...r.slice(1).map(esc)]), 'spec')}
    <h2>${esc(LQ.circTitle)}</h2><div class="panel chart">${circulation(c)}</div><p class="fine">${esc(LQ.circNote)}</p><div class="callout"><h3>${esc(LQ.whyTitle)}</h3><p>${esc(LQ.why)}</p></div>`);

  sec('treasury', 9, TR.title, `${h1(TR.title)}${lead(TR.lead)}<h2>${esc(TR.fundsTitle)}</h2><div class="panel bars">${TR.funds.map(([k, v]) => `<div><span>${esc(k)}</span><i><u style="width:${(v / max) * 100}%"></u></i><b>${v}%</b></div>`).join('')}</div>
    <h2>${esc(TR.controlsTitle)}</h2><ul class="checks">${TR.controls.map((x) => `<li>${cube(16)}<span>${esc(x)}</span></li>`).join('')}</ul>`);

  const TE = c.technical;
  sec('technical', 10, TE.title, `${h1(TE.title)}${lead(TE.lead)}<div class="flow">${TE.flow.map((f, i) => `${i ? '<i class="arrow"></i>' : ''}<div class="node">${cube(26)}<span>${esc(f)}</span></div>`).join('')}</div>
    <div class="grid3 blocks">${TE.blocks.map(([t, a]) => `<div class="panel"><h3>${esc(t)}</h3>${list(a)}</div>`).join('')}</div>`);

  const D = c.deployment;
  sec('deployment', 11, D.title, `${h1(D.title)}${lead(D.lead)}<img class="band" src="${url('scripts/whitepaper/art/ledger.jpg')}"><div class="stages">${D.stages.map(([t, d], i) => `<div class="panel"><span class="idx">${esc(t)}</span><div class="pips">${'<i class="on"></i>'.repeat(i + 1)}${'<i></i>'.repeat(2 - i)}</div><p>${esc(d)}</p></div>`).join('')}</div>
    <div class="callout"><h3>${esc(D.focusTitle)}</h3><p>${esc(D.focus)}</p></div>`);

  const R = c.roadmap;
  sec('roadmap', 12, R.title, `${h1(R.title)}${lead(R.lead)}<ol class="road">${R.phases.map(([q, st, t, a], i) => `<li class="panel ${i ? '' : 'now'}"><p class="phase-head"><b>${esc(q)}</b><span class="status s${i}">${esc(st)}</span></p><h3>${esc(t)}</h3>${list(a)}</li>`).join('')}</ol><p class="fine">${esc(R.note)}</p>`);

  const G = c.governance;
  sec('governance', 13, G.title, `${h1(G.title)}${lead(G.lead)}<div class="grid2 gov"><div class="panel"><span class="idx">01</span><h3>${esc(G.now[0])}</h3><p>${esc(G.now[1])}</p></div><div class="panel"><span class="idx">02 · DAO</span><h3>${esc(G.next[0])}</h3><p>${esc(G.next[1])}</p></div></div>
    <h2>${esc(G.paramsTitle)}</h2>${table(G.head, G.params.map(([k, v]) => [k, esc(v)]), 'spec')}<p class="fine">${esc(G.note)}</p>`);

  const SE = c.security, lvl = (k) => `<span class="lvl ${k}">${esc(SE.levels[k])}</span>`;
  sec('security', 14, SE.title, `${h1(SE.title)}${lead(SE.lead)}<div class="grid3 checks6">${SE.checks.map(([t, d]) => `<div class="panel">${cube(20)}<h3>${esc(t)}</h3><p>${esc(d)}</p></div>`).join('')}</div>
    <h2>${esc(SE.matrixTitle)}</h2>${table(SE.matrixHead, SE.matrix.map(([r, l, im, m]) => [r, lvl(l), lvl(im), esc(m)]), 'matrix')}`);
  P.push(['risk', SE.title, `<section class="page"><div class="kicker"><span>14</span>${cube(14)}<span>${esc(SE.title)}</span></div><div class="fit"><h1>${esc(SE.statementTitle)}</h1><ul class="risks">${SE.statement.map((x) => `<li>${esc(x)}</li>`).join('')}</ul><p class="warn big">${esc(SE.warning)}</p></div></section>`, null]);

  const LG = c.legal;
  sec('legal', 15, LG.title, `${h1(LG.title)}<div class="legal">${LG.items.map(([t, d]) => `<div><h3>${esc(t)}</h3><p>${esc(d)}</p></div>`).join('')}</div>`);

  const CH = c.channels;
  P.push(['channels', CH.title, `<section class="page"><div class="kicker">${cube(14)}<span>${esc(CH.title)}</span></div><div class="fit">${h1(CH.title)}${lead(CH.lead)}
    <div class="grid2 chan">${CH.list.map(([k, v]) => `<div class="panel"><span class="idx">${esc(k)}</span><b>${esc(v)}</b></div>`).join('')}</div>
    <div class="callout"><h3>${esc(CH.contract[0])}</h3><p>${esc(CH.contract[1])}</p></div><p class="warn"><b>${esc(CH.warning[0])}.</b> ${esc(CH.warning[1])}</p></div></section>`, null]);

  P.push(['closing', null, `<section class="page closing"><img class="art" src="${url('scripts/whitepaper/art/closing.jpg')}"><div class="veil"></div><div class="closing-body">${logo(56)}<h1 class="title">${T(c.closing.title)}</h1><p class="official">${esc(c.official)}</p></div><div class="cover-foot"><span>${esc(c.version)} · ${esc(c.date)}</span><span>www.airpglobal.com</span></div></section>`]);

  // contents, now that every page has a number
  const toc = P.map(([id, title, , n], i) => [id, title, n, i + 1]).filter(([id, t, n]) => t && n);
  P[2][2] = `<section class="page"><div class="kicker">${cube(14)}<span>${esc(c.contents)}</span></div><h1>${esc(c.contents)}</h1><ol class="toc">${toc.map(([id, t, n, pg]) => `<li><a href="#${id}"><span class="n">${n === '–' ? n : String(n).padStart(2, '0')}</span><span class="t">${esc(t)}</span><i></i><span class="p">${String(pg).padStart(2, '0')}</span></a></li>`).join('')}</ol>
    <div class="toc-art">${cube(30)}${cube(22, '#3FA9FF')}${cube(16, '#7CF4FF')}</div></section>`;
  // header and footer on every inner page
  const total = P.length;
  return P.map(([id, title, html], i) => (id === 'cover' || id === 'closing') ? html : html.replace('<section class="page', `<section id="${id}" data-id="${id}" class="page`).replace(/<\/section>$/, `<header class="run"><span>${logo(14)}${esc(c.header)}</span><span>${esc(c.version)}</span></header><footer class="run"><span>www.airpglobal.com</span><span>${String(i + 1).padStart(2, '0')} / ${total}</span></footer></section>`)).join('\n');
}

const CSS = fs.readFileSync(path.join(import.meta.dirname, 'style.css'), 'utf8');
function html(c) {
  const fonts = ['node_modules/@fontsource-variable/geist/index.css', 'node_modules/@fontsource-variable/geist-mono/index.css', 'node_modules/@fontsource/instrument-serif/400-italic.css',
  ];
  return `<!doctype html><html lang="${c.lang}"><head><meta charset="utf-8"><title>${esc(c.header)}</title>${fonts.map((f) => `<link rel="stylesheet" href="${url(f)}">`).join('')}<style>${CSS}</style></head><body>${pages(c)}</body></html>`;
}

fs.mkdirSync(path.join(ROOT, 'public/whitepaper'), { recursive: true });
const browser = await chromium.launch({ channel: 'chrome' });
for (const lang of LANGS) {
  const c = (await import(`./content/${lang}.mjs`)).default;
  const file = path.join(import.meta.dirname, `.build-${lang}.html`);
  fs.writeFileSync(file, html(c));
  const page = await browser.newPage();
  await page.goto(pathToFileURL(file).href, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  // enlarge sparse pages (up to 22%) so none is left half empty; the overflow check below still guards the limit
  await page.evaluate(() => document.querySelectorAll('.page:has(> .fit)').forEach((p) => {
    const f = p.querySelector('.fit'), end = p.querySelector('footer.run').getBoundingClientRect().top - 14;
    for (let z = 1.22; z >= 0.9; z -= 0.02) { f.style.zoom = z; if (f.getBoundingClientRect().bottom <= end) return; }
    f.style.zoom = 0.9;
  }));
  // a page whose content does not fit would silently lose its bottom: fail loudly instead
  const over = await page.evaluate(() => [...document.querySelectorAll('.page')].map((p, i) => [i + 1, p.dataset.id, Math.round(p.querySelector('.fit') ? p.querySelector('.fit').getBoundingClientRect().bottom - p.querySelector('footer.run').getBoundingClientRect().top : p.scrollHeight - p.clientHeight)]).filter(([, , d]) => d > 1));
  if (over.length) console.log(`  ${lang}: overflowing pages`, JSON.stringify(over));
  const out = path.join(ROOT, 'public/whitepaper', c.file);
  await page.pdf({ path: out, format: 'A4', printBackground: true, preferCSSPageSize: true, tagged: true, outline: true });
  fs.writeFileSync(path.join(ROOT, `public/whitepaper/terms-${lang}.html`), termsPage(c));
  if (process.env.PNG) await page.screenshot({ path: file.replace('.html', '.png'), fullPage: true });
  console.log('built', path.relative(ROOT, out), (fs.statSync(out).size / 1024).toFixed(0) + ' KB');
  if (lang === 'en') fs.copyFileSync(out, path.join(ROOT, 'public/whitepaper.pdf'));
  await page.close();
  if (!process.env.KEEP) fs.rmSync(file);
}
await browser.close();
