import { chromium } from 'playwright-core';
const url = process.argv[2] || 'http://localhost:4173/';
const out = process.argv[3] || '/tmp/shots';
const scrolls = (process.argv[4] || '0').split(',').map(Number);
const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--no-sandbox'] });
for (const [w, h, tag] of [[1440, 900, 'desk'], [360, 780, 'phone']]) {
  for (const lang of (process.argv[5] || 'en').split(',')) {
    const page = await browser.newPage({ viewport: { width: w, height: h } });
    const errs = [];
    page.on('pageerror', e => errs.push(e.message));
    page.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
    await page.goto(url + '#' + lang, { waitUntil: 'networkidle' });
    await page.waitForTimeout(800);
    await page.waitForSelector('#enter-mute', { state: 'visible', timeout: 8000 }); await page.click('#enter-mute');
    await page.waitForTimeout(2700);
    const ov = await page.evaluate(() => { const o = document.documentElement.scrollWidth - innerWidth; const wide = [...document.querySelectorAll('body *')].filter(e => e.getBoundingClientRect().right > innerWidth + 1).slice(0, 4).map(e => e.tagName + '.' + e.className + ':' + Math.round(e.getBoundingClientRect().right)); return o + ' ' + wide.join(' | '); });
    for (const f of scrolls) {
      await page.evaluate(f => { const H = document.documentElement.scrollHeight - innerHeight; window.scrollTo(0, H * f); }, f);
      await page.waitForTimeout(2200);
      await page.screenshot({ path: `${out}/${tag}-${lang}-${String(f).replace('.', '')}.png` });
    }
    console.log(tag, lang, 'overflow', ov, 'errors', JSON.stringify(errs.slice(0, 5)), 'webgl', await page.evaluate(() => !document.documentElement.classList.contains('no-webgl')));
    await page.close();
  }
}
await browser.close();
