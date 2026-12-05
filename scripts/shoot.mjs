// node scripts/shoot.mjs [width] [height] [outDir] [--reduced] [--pages]
import { chromium } from 'playwright-core';
import fs from 'node:fs';
const [w = 1440, h = 900, out = 'shots'] = process.argv.slice(2).filter((a) => !a.startsWith('--'));
const flag = (f) => process.argv.includes(f), base = process.env.BASE ?? 'http://localhost:5173';
fs.mkdirSync(out, { recursive: true });
const b = await chromium.launch({ channel: 'chrome', args: ['--use-angle=d3d11', ...(process.env.DGPU ? ['--force_high_performance_gpu'] : []), '--enable-gpu', '--ignore-gpu-blocklist'] });
const ctx = await b.newContext({ viewport: { width: +w, height: +h }, isMobile: +w < 700, hasTouch: +w < 700, deviceScaleFactor: 1, reducedMotion: flag('--reduced') ? 'reduce' : 'no-preference' });
const p = await ctx.newPage();
p.on('console', (m) => ['error', 'warning'].includes(m.type()) && console.log(m.type(), m.text().slice(0, 300)));
p.on('pageerror', (e) => console.log('PAGEERROR', e.message));
p.on('response', (r) => r.status() >= 400 && console.log(r.status(), r.url()));
p.on('request', (r) => !r.url().startsWith(base) && !/^(data|blob):/.test(r.url()) && console.log('EXTERNAL', r.url()));
const overflow = () => p.evaluate(() => document.documentElement.scrollWidth - innerWidth);
if (flag('--pages')) {
  for (const n of ['tokenomics', 'roadmap', 'presale', 'whitepaper', 'faq', 'nope']) {
    await p.goto(`${base}/${n}/`); await p.waitForTimeout(3000);
    await p.screenshot({ path: `${out}/${n}.png` });
    console.log(n, await p.title(), 'overflow', await overflow());
  }
} else {
  await p.goto(base); await p.waitForTimeout(6000);
  const info = await p.evaluate(() => ({ tier: document.documentElement.dataset.tier, H: document.querySelector('.journey').offsetHeight, acts: [...document.querySelectorAll('[data-act]')].map((s) => [+s.dataset.act, s.offsetTop, s.offsetHeight]) }));
  console.log('GPU', await p.evaluate(() => { const g = document.createElement('canvas').getContext('webgl2'); return g.getParameter(g.getExtension('WEBGL_debug_renderer_info').UNMASKED_RENDERER_WEBGL); }));
  console.log('tier', info.tier, 'overflow', await overflow(), '\nact start%:', info.acts.map(([n, t]) => `${n}:${(t / info.H * 100).toFixed(1)}`).join(' '), 'total', (info.H / h).toFixed(1) + ' screens');
  const at = flag('--fine') ? [0.1, 0.3, 0.5, 0.7, 0.9] : [0.45];
  for (const [n, top, hh] of info.acts) for (const f of n === 1 ? [0, ...at.slice(1)] : n === 9 ? [1] : at) {
    const y = ((top + hh * f) / info.H) * (info.H - h);
    await p.evaluate((v) => window.scrollTo(0, v), y);
    await p.waitForTimeout(2600);
    const fps = await p.evaluate(() => new Promise((r) => { let c = 0; const t0 = performance.now(); const s = () => { c++; performance.now() - t0 < 600 ? requestAnimationFrame(s) : r(Math.round(c / ((performance.now() - t0) / 1000))); }; s(); }));
    console.log(`act ${n}@${f} t=${await p.evaluate(() => document.querySelector('canvas')?.dataset.t)} fps=${fps}`);
    await p.screenshot({ path: `${out}/act${n}-${f}.png` });
  }
}
await b.close();
