// Writes real HTML for every route so all copy is indexable without JavaScript.
import fs from 'node:fs';
import { render, META, OG_DESCRIPTION } from '../dist-ssr/entry-server.js';
const tpl = fs.readFileSync('dist/index.html', 'utf8');
const fonts = fs.readdirSync('dist/assets').filter((f) => /^(geist-latin-wght|geist-mono-latin-wght|instrument-serif-latin-400).*woff2$/.test(f));
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
for (const [path, m] of Object.entries(META)) {
  const url = 'https://www.airpglobal.com' + path;
  const head = [
    `<meta name="description" content="${esc(m.description)}">`,
    path === '/404/' ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${url}">`,
    `<meta property="og:title" content="${esc(m.title)}">`,
    `<meta property="og:description" content="${esc(OG_DESCRIPTION)}">`,
    '<meta property="og:image" content="https://www.airpglobal.com/og-image.png">',
    `<meta property="og:url" content="${url}">`,
    ...fonts.map((f) => `<link rel="preload" as="font" type="font/woff2" href="/assets/${f}" crossorigin>`),
    '<meta name="twitter:card" content="summary_large_image">',
  ].join('\n');
  const html = tpl.replace(/<title>.*?<\/title>/, () => `<title>${esc(m.title)}</title>`)
    .replace('<!--head-->', () => head).replace('<!--app-->', () => render(path));
  const file = path === '/404/' ? 'dist/404.html' : `dist${path}index.html`;
  fs.mkdirSync(file.replace(/\/[^/]+$/, ''), { recursive: true });
  fs.writeFileSync(file, html);
  console.log('prerendered', file, (html.length / 1024).toFixed(0) + ' KB');
}
fs.rmSync('dist-ssr', { recursive: true, force: true });
process.exit(0);
