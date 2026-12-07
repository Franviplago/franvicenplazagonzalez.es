import { chromium } from 'playwright-core';
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader'] });
const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
const errs = []; p.on('pageerror', e => errs.push(e.message)); p.on('console', m => m.type()==='error' && errs.push(m.text()));
await p.goto('http://localhost:4173/#es'); await p.waitForTimeout(8000); console.log(await p.textContent('#pl-log'));
console.log(JSON.stringify(errs), await p.evaluate(() => { const b = document.getElementById('enter-mute').getBoundingClientRect(); const el = document.elementFromPoint(b.x+b.width/2, b.y+b.height/2); return [document.getElementById('pl-enter').hidden, el && (el.id || el.className)]; }));
await b.close();
