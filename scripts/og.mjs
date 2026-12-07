import { chromium } from 'playwright-core';
import { pathToFileURL } from 'node:url';
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox', '--allow-file-access-from-files'] });
const p = await b.newPage({ viewport: { width: 1200, height: 630 } });
await p.goto(pathToFileURL(process.cwd() + '/scripts/og.html').href); await p.waitForTimeout(500);
await p.screenshot({ path: 'public/img/og.jpg', type: 'jpeg', quality: 88 });
await b.close();
