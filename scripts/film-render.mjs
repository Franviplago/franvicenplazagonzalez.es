import { chromium } from 'playwright-core';
import { pathToFileURL } from 'node:url';
import { spawn } from 'node:child_process';
import { renameSync, writeFileSync } from 'node:fs';
const FPS = 30, out = '/tmp/film';
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] });
const p = await b.newPage({ viewport: { width: 1280, height: 720 } });
await p.goto(pathToFileURL(process.cwd() + '/film/film.html').href);
const scenes = await p.evaluate(() => SCENES);
const only = process.argv[2];
for (const [name, a, e] of scenes) {
  if (only && only !== name) continue;
  const tmp = `${out}/${name}.part.mp4`;
  const ff = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-crf', '20', '-preset', 'veryfast', '-pix_fmt', 'yuv420p', '-r', String(FPS), '-f', 'mp4', tmp]);
  const done = new Promise((res, rej) => ff.on('close', c => c === 0 ? res() : rej(new Error(name + ' ffmpeg ' + c))));
  const n = Math.round((e - a) * FPS);
  for (let i = 0; i < n; i++) {
    await p.evaluate(t => render(t), a + i / FPS);
    const buf = await p.screenshot({ type: 'jpeg', quality: 92 });
    if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
  }
  ff.stdin.end(); await done; renameSync(tmp, `${out}/${name}.mp4`); console.log('scene', name, n);
}
writeFileSync(`${out}/list.txt`, scenes.map(([n]) => `file '${out}/${n}.mp4'`).join('\n'));
await b.close();
