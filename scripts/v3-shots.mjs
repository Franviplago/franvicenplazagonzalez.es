import { chromium } from 'playwright-core';
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const p = await b.newPage({ viewport: { width: +(process.env.W||1280), height: +(process.env.H||760) } });
const errs = []; p.on('pageerror', e => errs.push(e.message));
await p.goto('http://localhost:4173/#es', { waitUntil: 'domcontentloaded' }); await p.waitForTimeout(3500);
await p.evaluate(() => document.getElementById('enter-mute')?.click()); await p.waitForTimeout(1500);
const H = await p.evaluate(() => document.documentElement.scrollHeight - innerHeight);
const contact = await p.evaluate(() => document.getElementById('contact').getBoundingClientRect().top + scrollY);
const stops = [['a', 0], ['b', 0.03], ['c', 0.07], ['d', 0.15], ['e', 0.3], ['f', 0.5]];
for (const [n, f] of stops) {
  await p.evaluate(y => window.scrollTo(0, y), Math.round(f * H)); await p.waitForTimeout(f === 0.03 ? 700 : 2600);
  await p.screenshot({ path: `/tmp/v1-${n}.jpg`, type: 'jpeg', quality: 70 });
}
console.log(errs.slice(0, 5));
await b.close();
