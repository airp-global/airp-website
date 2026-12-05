// Social card: a still of Act 1. Usage (dev server running): node scripts/og-image.mjs
import { chromium } from 'playwright-core';
import sharp from 'sharp';
const b = await chromium.launch({ channel: 'chrome', args: ['--force_high_performance_gpu'] });
const p = await b.newPage({ viewport: { width: 1600, height: 840 } });
await p.addInitScript(() => { sessionStorage.airpIntro = 1; });
await p.goto((process.env.BASE ?? 'http://localhost:5173') + '/?quality=high');
await p.addStyleTag({ content: '.nav,.rail,.sound,.hero .actions,.hero-foot,.cursor{visibility:hidden!important}.hero .mega{margin-top:90px}' });
await p.waitForTimeout(9000);
await sharp(await p.screenshot()).resize(1200, 630).png({ palette: false, compressionLevel: 9 }).toFile('public/og-image.png');
await b.close();
