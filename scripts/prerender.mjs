// Writes real HTML for every route in every language so all copy is indexable without JavaScript.
import fs from 'node:fs';
import { render, DICTS, LANGS, META, withLang } from '../dist-ssr/entry-server.js';
const tpl = fs.readFileSync('dist/index.html', 'utf8');
const fonts = fs.readdirSync('dist/assets').filter((f) => /^(geist-latin-wght|geist-mono-latin-wght|instrument-serif-latin-400).*woff2$/.test(f));
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const SITE = 'https://www.airpglobal.com';
const pages = Object.keys(META).filter((p) => p !== '/404/');
for (const lang of LANGS) {
  const T = DICTS[lang];
  for (const path of [...pages, ...(lang === 'en' ? ['/404/'] : [])]) {
    const m = T.meta[path], url = SITE + withLang(lang, path), missing = path === '/404/';
    const head = [
      `<meta name="description" content="${esc(m.description)}">`,
      missing ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${url}">`,
      ...(missing ? [] : [...LANGS.map((l) => `<link rel="alternate" hreflang="${l}" href="${SITE + withLang(l, path)}">`), `<link rel="alternate" hreflang="x-default" href="${SITE + path}">`]),
      `<meta property="og:title" content="${esc(m.title)}">`,
      `<meta property="og:description" content="${esc(T.og)}">`,
      `<meta property="og:locale" content="${T.locale}">`,
      `<meta property="og:image" content="${SITE}/og/og-${lang}.jpg">`, '<meta property="og:image:width" content="1200">', '<meta property="og:image:height" content="630">', `<meta property="og:image:alt" content="${esc(m.title)}">`,
      `<meta property="og:type" content="website">`, `<meta property="og:site_name" content="AIRP Global">`,
      `<meta property="og:url" content="${url}">`,
      ...fonts.map((f) => `<link rel="preload" as="font" type="font/woff2" href="/assets/${f}" crossorigin>`),
      '<meta name="twitter:card" content="summary_large_image">',
    ].join('\n');
    const html = tpl.replace('<html lang="en">', `<html lang="${lang}">`)
      .replace(/<title>.*?<\/title>/, () => `<title>${esc(m.title)}</title>`)
      .replace('<!--head-->', () => head).replace('<!--app-->', () => render(path, lang));
    const file = missing ? 'dist/404.html' : `dist${withLang(lang, path)}index.html`;
    fs.mkdirSync(file.replace(/\/[^/]+$/, ''), { recursive: true });
    fs.writeFileSync(file, html);
    console.log('prerendered', file, (html.length / 1024).toFixed(0) + ' KB');
  }
}
// one sitemap for all languages, each URL listing its translations
const alt = (path) => LANGS.map((l) => `<xhtml:link rel="alternate" hreflang="${l}" href="${SITE + withLang(l, path)}"/>`).join('');
fs.writeFileSync('dist/sitemap.xml', '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n'
  + LANGS.flatMap((l) => pages.map((p) => `<url><loc>${SITE + withLang(l, p)}</loc>${alt(p)}</url>`)).join('\n') + '\n</urlset>\n');
fs.rmSync('dist-ssr', { recursive: true, force: true });
process.exit(0);
