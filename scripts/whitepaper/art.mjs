// Renders the site's own 3D ledger, without any HTML, as artwork for the whitepaper.
// Needs the dev server: npm run dev, then node scripts/whitepaper/art.mjs
import { chromium } from 'playwright-core';
const base = process.env.BASE ?? 'http://localhost:5173';
const only = process.argv[2];
const shots = [
  // name, journey time, width, height (CSS px; rendered at 2x)
  ['cover', 1.0, 1000, 1414],
  ['ledger', 3.6, 1600, 900],
  ['closing', 9.9, 1000, 1414],
];
const b = await chromium.launch({ channel: 'chrome', args: ['--use-angle=d3d11', '--ignore-gpu-blocklist'] });
for (const [name, t, w, h] of shots.filter((s) => !only || s[0] === only)) {
  const p = await (await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 2 })).newPage();
  await p.goto(base + '/?quality=high');
  await p.waitForTimeout(7000);
  await p.addStyleTag({ content: '.journey,.nav,.rail,.cursor,.sound,.preloader,.skip{opacity:0!important}' });
  await p.evaluate((t) => { const r = document.querySelector('.journey'), a = [...document.querySelectorAll('[data-act]')], s = a[Math.floor(t) - 1]; scrollTo(0, (s.offsetTop + s.offsetHeight * (t % 1)) / r.offsetHeight * (r.offsetHeight - innerHeight)); }, t);
  await p.waitForTimeout(3500);
  await p.screenshot({ path: `scripts/whitepaper/art/${name}.jpg`, type: 'jpeg', quality: 90 });
  console.log('rendered', name);
}
await b.close();
