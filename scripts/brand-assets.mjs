// Social preview images (one per language) and app icons, all from the site's own artwork.
//   node scripts/brand-assets.mjs
// Writes public/og/og-{en,tr,ru,ko}.jpg (1200×630), public/apple-touch-icon.png, public/icon-192.png,
// public/icon-512.png and public/favicon.ico.
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { chromium } from 'playwright-core';
import sharp from 'sharp';
import { markPath } from '../src/lib/logo.ts';

const ROOT = path.resolve(import.meta.dirname, '..');
const url = (p) => pathToFileURL(path.join(ROOT, p)).href;
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const mark = (s, ring = true) => `<svg width="${s}" height="${s}" viewBox="0 0 512 512">${ring ? '<circle cx="256" cy="256" r="244" fill="#070B14" stroke="#E8C98A" stroke-width="14"/>' : ''}<path d="${markPath}" fill="#E8C98A"/></svg>`;
const fonts = ['node_modules/@fontsource-variable/geist/index.css', 'node_modules/@fontsource-variable/geist-mono/index.css', 'node_modules/@fontsource/instrument-serif/400-italic.css', 'node_modules/@fontsource/noto-sans-kr/500.css']
  .map((f) => `<link rel="stylesheet" href="${url(f)}">`).join('');

const OG = {
  en: { title: ['Powering the', 'Global', 'Airport Economy'], line: 'Presale · January 1, 2027 · airpglobal.com', serif: true },
  tr: { title: ['', 'Küresel', 'Havalimanı Ekonomisine Güç Veriyoruz'], line: 'Ön satış · 1 Ocak 2027 · airpglobal.com', serif: true },
  ru: { title: ['Двигатель', 'глобальной', 'экономики аэропортов'], line: 'Предпродажа · 1 января 2027 г. · airpglobal.com', serif: false },
  ko: { title: ['', '글로벌', '공항 경제를 움직이는 인프라'], line: '프리세일 · 2027년 1월 1일 · airpglobal.com', serif: false },
};

const b = await chromium.launch({ channel: 'chrome' });
fs.mkdirSync(path.join(ROOT, 'public/og'), { recursive: true });
for (const [lang, o] of Object.entries(OG)) {
  const p = await b.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
  const tmp = path.join(import.meta.dirname, `.og-${lang}.html`);
  fs.writeFileSync(tmp, `<!doctype html><html lang="${lang}"><head>${fonts}<style>
    *{margin:0;box-sizing:border-box} body{width:1200px;height:630px;overflow:hidden;background:#020308;color:#EEF2F7;font-family:'Geist Variable','Noto Sans KR',sans-serif;position:relative}
    img{position:absolute;right:-40px;top:-170px;width:620px;opacity:.95}
    .veil{position:absolute;inset:0;background:linear-gradient(90deg,#020308 38%,rgba(2,3,8,.75) 58%,rgba(2,3,8,0) 80%)}
    .brand{position:absolute;left:72px;top:64px;display:flex;align-items:center;gap:16px;font-size:26px;font-weight:500}
    h1{position:absolute;left:72px;bottom:150px;width:700px;font-weight:430;font-size:${lang === 'en' ? 74 : lang === 'tr' ? 64 : 60}px;line-height:1.02;letter-spacing:-.04em}
    h1 em{font-family:${o.serif ? "'Instrument Serif',serif" : 'inherit'};font-style:${o.serif ? 'italic' : 'normal'};font-weight:${o.serif ? 400 : 500};color:#E8C98A;letter-spacing:-.02em}
    h1 span:last-child{display:block} :lang(ko) h1{line-height:1.18;letter-spacing:-.02em;word-break:keep-all}
    p{position:absolute;left:72px;bottom:72px;font-family:'Geist Mono Variable','Noto Sans KR',monospace;font-size:21px;letter-spacing:.06em;color:#E8C98A;display:flex;align-items:center;gap:16px}
    p::before{content:'';width:44px;height:2px;background:#E8C98A}
    .url{position:absolute;right:72px;bottom:72px;font-family:'Geist Mono Variable',monospace;font-size:18px;letter-spacing:.12em;color:#8C97AA}
  </style></head><body><img src="${url('scripts/whitepaper/art/cover.jpg')}"><div class="veil"></div>
  <div class="brand">${mark(48)}AIRP Global</div>
  <h1>${o.title[0] ? `<span>${esc(o.title[0])}</span> ` : ''}<em>${esc(o.title[1])}</em> <span>${esc(o.title[2])}</span></h1>
  <p>${esc(o.line)}</p></body></html>`);
  // a file page, so the local artwork and fonts are allowed to load
  await p.goto(pathToFileURL(tmp).href, { waitUntil: 'networkidle' });
  fs.rmSync(tmp);
  await p.evaluate(() => document.fonts.ready);
  const png = await p.screenshot({ type: 'png' });
  await sharp(png).jpeg({ quality: 86, mozjpeg: true }).toFile(path.join(ROOT, `public/og/og-${lang}.jpg`));
  console.log('og', lang);
  await p.close();
}

// icons: the gold mark on the site's dark ground, with breathing room for iOS rounding
const p = await b.newPage({ viewport: { width: 512, height: 512 } });
await p.setContent(`<body style="margin:0;background:#070B14;display:grid;place-items:center;width:512px;height:512px">${mark(400, false).replace('<svg', '<svg style="display:block"')}</body>`);
const big = await p.screenshot({ type: 'png' });
await p.setContent(`<body style="margin:0;background:transparent">${mark(512)}</body>`);
const round = await p.screenshot({ type: 'png', omitBackground: true, clip: { x: 8, y: 8, width: 512, height: 512 } });
await b.close();
await sharp(big).resize(180).png().toFile(path.join(ROOT, 'public/apple-touch-icon.png'));
await sharp(big).resize(192).png().toFile(path.join(ROOT, 'public/icon-192.png'));
await sharp(big).resize(512).png().toFile(path.join(ROOT, 'public/icon-512.png'));
// favicon.ico holding 16, 32 and 48 px PNGs
const sizes = [16, 32, 48], imgs = await Promise.all(sizes.map((s) => sharp(round).resize(s).png().toBuffer()));
const head = Buffer.alloc(6 + 16 * sizes.length);
head.writeUInt16LE(0, 0); head.writeUInt16LE(1, 2); head.writeUInt16LE(sizes.length, 4);
let off = head.length;
sizes.forEach((s, i) => {
  const e = 6 + i * 16;
  head.writeUInt8(s, e); head.writeUInt8(s, e + 1); head.writeUInt16LE(1, e + 4); head.writeUInt16LE(32, e + 6);
  head.writeUInt32LE(imgs[i].length, e + 8); head.writeUInt32LE(off, e + 12); off += imgs[i].length;
});
fs.writeFileSync(path.join(ROOT, 'public/favicon.ico'), Buffer.concat([head, ...imgs]));
console.log('icons done');
