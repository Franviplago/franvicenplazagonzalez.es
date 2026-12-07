import { chromium } from 'playwright-core';
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] });
for (const [w, h, n] of [[1280, 800, 'd'], [390, 844, 'm']]) {
  const p = await b.newPage({ viewport: { width: w, height: h } });
  await p.goto('http://localhost:4173/#es', { waitUntil: 'domcontentloaded' }); await p.waitForTimeout(3000);
  await p.evaluate(() => document.getElementById('enter-mute')?.click()); await p.waitForTimeout(2500);
  await p.screenshot({ path: `/tmp/hero-${n}.jpg`, type: 'jpeg', quality: 70 });
}
await b.close();
