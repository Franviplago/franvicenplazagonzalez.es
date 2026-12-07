import { chromium } from 'playwright-core';
import { readFileSync, writeFileSync } from 'node:fs';
const src = readFileSync('src/sampler.js', 'utf8').replace(/^export /gm, '') + readFileSync('src/music.js', 'utf8').replace(/^export /gm, '').replace(/^import .*$/gm, '') + '\nwindow.createMusic = createMusic; window.createSampler = createSampler;';
const secs = Number(process.argv[2] || 75);
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] });
const p = await b.newPage();
await p.route('http://local/**', r => { const u = new URL(r.request().url()).pathname; if (u === '/') return r.fulfill({ body: '<html><body></body></html>', contentType: 'text/html' }); try { return r.fulfill({ body: readFileSync('public' + u), contentType: 'audio/mpeg' }); } catch { return r.fulfill({ status: 404 }); } });
await p.goto('http://local/');
await p.addScriptTag({ content: src });
const data = await p.evaluate(async secs => {
  const sr = 44100, ctx = new OfflineAudioContext(2, sr * secs, sr);
  const sampler = createSampler(ctx, '/audio/'); await sampler.load(); createMusic(ctx, ctx.destination, { sampler }).render(secs - 1);
  const buf = await ctx.startRendering();
  const L = buf.getChannelData(0), R = buf.getChannelData(1);
  let peak = 0; const out = new Int16Array(L.length * 2);
  for (let i = 0; i < L.length; i++) { peak = Math.max(peak, Math.abs(L[i])); out[i * 2] = Math.max(-1, Math.min(1, L[i])) * 32767; out[i * 2 + 1] = Math.max(-1, Math.min(1, R[i])) * 32767; }
  return { peak, b64: btoa(String.fromCharCode(...new Uint8Array(out.buffer).slice(0, 0))) , pcm: Array.from(new Uint8Array(out.buffer)) };
}, secs);
console.log('peak', data.peak.toFixed(3));
const pcm = Buffer.from(data.pcm);
const h = Buffer.alloc(44);
h.write('RIFF', 0); h.writeUInt32LE(36 + pcm.length, 4); h.write('WAVE', 8); h.write('fmt ', 12); h.writeUInt32LE(16, 16); h.writeUInt16LE(1, 20); h.writeUInt16LE(2, 22); h.writeUInt32LE(44100, 24); h.writeUInt32LE(44100 * 4, 28); h.writeUInt16LE(4, 32); h.writeUInt16LE(16, 34); h.write('data', 36); h.writeUInt32LE(pcm.length, 40);
writeFileSync('/tmp/the-line-music.wav', Buffer.concat([h, pcm]));
await b.close();
