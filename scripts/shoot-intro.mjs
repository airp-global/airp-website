// node scripts/shoot-intro.mjs <new outDir> [w] [h]  — Act 0 frames, then the settled hero and a hover ripple.
// Never deletes anything: pass a directory name that does not exist yet.
import { chromium } from 'playwright-core';
import fs from 'node:fs';
const [out = `shots/intro-${Date.now()}`, w = 1440, h = 900] = process.argv.slice(2), base = process.env.BASE ?? 'http://localhost:5173';
fs.mkdirSync(`${out}/frames`, { recursive: true });
const b = await chromium.launch({ channel: 'chrome', args: ['--use-angle=d3d11', '--ignore-gpu-blocklist', ...(process.env.DGPU ? ['--force_high_performance_gpu'] : [])] });
const p = await (await b.newContext({ viewport: { width: +w, height: +h }, isMobile: +w < 700, hasTouch: +w < 700 })).newPage();
const seen = new Set();
const say = (t) => { if (!seen.has(t) && !/Clock/.test(t)) { seen.add(t); console.log(t); } };
p.on('console', (m) => ['error', 'warning'].includes(m.type()) && say(m.type() + ' ' + m.text().slice(0, 900)));
p.on('pageerror', (e) => say('PAGEERROR ' + e.message));
await p.goto(base + '/faq/'); await p.waitForTimeout(3500); // warm the HTTP and shader caches
await p.evaluate(() => sessionStorage.clear());
await p.goto(base, { waitUntil: 'commit' });
for (let i = 0; i < 12; i++) {
  const t = await p.evaluate(() => Math.round(performance.now())).catch(() => -1);
  await p.screenshot({ path: `${out}/frames/${String(i).padStart(2, '0')}-${t}ms.png` }).catch(() => {});
  await p.waitForTimeout(180);
}
await p.waitForTimeout(5000);
await p.screenshot({ path: `${out}/hero.png` });
if (+w > 700) {
  await p.mouse.move(+w * 0.6, +h * 0.4); await p.waitForTimeout(150);
  await p.mouse.move(+w * 0.735, +h * 0.25, { steps: 8 }); await p.waitForTimeout(700);
  await p.screenshot({ path: `${out}/hover.png` });
}
console.log('tier', await p.evaluate(() => document.documentElement.dataset.tier), '| html class:', await p.evaluate(() => document.documentElement.className));
await b.close();
