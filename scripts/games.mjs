import { chromium } from 'playwright-core';
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader'] });
for (const [w, h, tag] of [[1440, 900, 'desk'], [390, 844, 'phone']]) {
  const p = await b.newPage({ viewport: { width: w, height: h } });
  const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto('http://localhost:4173/#es'); await p.click('#enter-mute'); await p.waitForTimeout(1200);
  for (const id of ['formado', 'llenado', 'sellado']) {
    await p.evaluate(id => document.getElementById('game-' + id).scrollIntoView({ block: 'center' }), id); await p.waitForTimeout(900);
    await p.screenshot({ path: `/tmp/shots/game-${tag}-${id}.png` });
  }
  // play filling by tapping
  const cavs = await p.$$('#game-llenado .g-cav'); for (const c of cavs) await c.click();
  // seal: tap foil then hold press
  await p.evaluate(() => document.getElementById('game-sellado').scrollIntoView({ block: 'center' })); await p.waitForTimeout(500);
  await p.click('#game-sellado .g-foil'); await p.waitForTimeout(300);
  const box = await (await p.$('#game-sellado .g-press')).boundingBox();
  await p.mouse.move(box.x + 20, box.y + 20); await p.mouse.down(); await p.waitForTimeout(1100); await p.mouse.up(); await p.waitForTimeout(400);
  await p.screenshot({ path: `/tmp/shots/game-${tag}-sealed.png` });
  const open = await p.evaluate(() => [...document.querySelectorAll('.ch-body')].map(e => e.dataset.gate + ':' + e.classList.contains('open')).join(' '));
  await p.evaluate(() => document.getElementById('contact').scrollIntoView()); await p.waitForTimeout(1200);
  await p.screenshot({ path: `/tmp/shots/game-${tag}-contact.png` });
  const ov = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  console.log(tag, open, 'overflow', ov, 'errors', JSON.stringify(errs));
  await p.close();
}
await b.close();
