// node scripts/shoot-t.mjs <outDir> "2.0,2.1,..." [w] [h]  — frames at exact journey times; BARE=1 hides the HTML, FPS=1 measures
import { chromium } from 'playwright-core';
import fs from 'node:fs';
const [out, list, w = 1440, h = 900] = process.argv.slice(2), base = process.env.BASE ?? 'http://localhost:5173';
fs.mkdirSync(out, { recursive: true });
const b = await chromium.launch({ channel: 'chrome', args: ['--use-angle=d3d11', '--ignore-gpu-blocklist', ...(process.env.DGPU ? ['--force_high_performance_gpu'] : [])] });
const p = await (await b.newContext({ viewport: { width: +w, height: +h }, isMobile: +w < 700, hasTouch: +w < 700 })).newPage();
const seen = new Set(), say = (t) => { if (!seen.has(t) && !/Clock/.test(t)) { seen.add(t); console.log(t); } };
p.on('console', (m) => ['error', 'warning'].includes(m.type()) && say(m.text().slice(0, 900)));
p.on('pageerror', (e) => say('PAGEERROR ' + e.message));
await p.goto(base + '/' + (process.env.Q ?? '')); await p.waitForTimeout(8000);
if (process.env.BARE) await p.addStyleTag({ content: '.journey,.nav,.rail,.cursor{opacity:0!important}' });
for (const t of list.split(',').map(Number)) {
  await p.evaluate((t) => { const r = document.querySelector('.journey'), a = [...document.querySelectorAll('[data-act]')], s = a[Math.floor(t) - 1]; scrollTo(0, (s.offsetTop + s.offsetHeight * (t % 1)) / r.offsetHeight * (r.offsetHeight - innerHeight)); }, t);
  await p.waitForTimeout(process.env.FPS ? 2600 : 2100);
  if (process.env.FPS) console.log(t, await p.evaluate(() => new Promise((r) => { let c = 0; const t0 = performance.now(); const s = () => { c++; performance.now() - t0 < 900 ? requestAnimationFrame(s) : r(Math.round(c / ((performance.now() - t0) / 1000))); }; s(); })), 'fps');
  await p.screenshot({ path: `${out}/${t.toFixed(2)}.png` });
}
await b.close();
