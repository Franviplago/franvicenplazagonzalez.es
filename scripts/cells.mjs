import { chromium } from 'playwright-core';
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader'] });
const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
const errs = []; p.on('pageerror', e => errs.push(e.message));
await p.goto('http://localhost:4173/#es'); await p.click('#enter-mute'); await p.waitForTimeout(2500);
await p.screenshot({ path: '/tmp/shots/c-hero.png' });
for (const s of await p.$$('.g-skip')) await s.click();
await p.waitForTimeout(1200);
for (const id of ['machines', 'sellado']) {
  await p.evaluate(id => { const e = document.getElementById(id); window.scrollTo(0, e.getBoundingClientRect().top + scrollY - innerHeight * 0.25); }, id);
  await p.waitForTimeout(3500);
  await p.screenshot({ path: `/tmp/shots/c-${id}.png` });
}
console.log('errors', JSON.stringify(errs));
await b.close();
