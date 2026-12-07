import { chromium } from 'playwright-core';
import { pathToFileURL } from 'node:url';
const times = process.argv.slice(2).map(Number);
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] });
const p = await b.newPage({ viewport: { width: 1280, height: 720 } });
await p.goto(pathToFileURL(process.cwd() + '/film/film.html').href);
for (const t of times) { await p.evaluate(t => render(t), t); await p.screenshot({ path: `/tmp/fr-${t}.jpg`, type: 'jpeg', quality: 85 }); }
await b.close();
