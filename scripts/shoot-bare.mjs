// node scripts/shoot-bare.mjs out.png [scrollY] [w] [h]  — the WebGL layer alone
import { chromium } from 'playwright-core';
const [out, y = 0, w = 1440, h = 900] = process.argv.slice(2);
const b = await chromium.launch({ channel: 'chrome', args: ['--use-angle=d3d11', '--ignore-gpu-blocklist', ...(process.env.DGPU ? ['--force_high_performance_gpu'] : [])] });
const p = await b.newPage({ viewport: { width: +w, height: +h } });
p.on('console', (m) => m.type() === 'error' && console.log(m.text().slice(0, 700)));
await p.goto((process.env.BASE ?? 'http://localhost:5173') + '/' + (process.env.Q ?? '')); await p.waitForTimeout(6500);
await p.evaluate((v) => scrollTo(0, v === 'end' ? 1e6 : +v), y); await p.waitForTimeout(2500);
await p.addStyleTag({ content: '#root > *:not(.world){opacity:0!important} .rail,.nav{display:none!important}' }); await p.waitForTimeout(2500);
await p.screenshot({ path: out }); await b.close();
