import { chromium } from 'playwright-core';
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox','--use-gl=swiftshader'] });
for (const lang of ['es','de']) {
  const p = await b.newPage({ viewport: { width: 1280, height: 900 } });
  await p.goto(`http://localhost:4173/#${lang}`, { waitUntil: 'domcontentloaded' }); await p.waitForTimeout(2500);
  await p.evaluate(() => document.querySelector('[data-open-recruiter]').click());
  await p.waitForTimeout(800);
  await p.screenshot({ path: `/tmp/cv-screen-${lang}.png` });
  await p.emulateMedia({ media: 'print' }); await p.waitForTimeout(300);
  await p.pdf({ path: `/tmp/cv-${lang}.pdf`, format: 'A4', printBackground: true, preferCSSPageSize: true });
}
await b.close();
