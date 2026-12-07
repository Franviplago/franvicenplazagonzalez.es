import { chromium } from 'playwright-core';
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] });
const p = await b.newPage({ viewport: { width: 1280, height: 800 } });
const errs = []; p.on('pageerror', e => errs.push(e.message));
await p.goto('http://localhost:4173/#es', { waitUntil: 'domcontentloaded' }); await p.waitForTimeout(3000);
console.log(await p.evaluate(() => ({ games: document.querySelectorAll('.game').length, open: [...document.querySelectorAll('.ch-body')].map(b => b.classList.contains('open') && getComputedStyle(b).display !== 'none') })), errs);
await b.close();
