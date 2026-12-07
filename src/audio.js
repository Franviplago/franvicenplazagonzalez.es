import { createMusic } from './music.js';
import { createSampler } from './sampler.js';

// Synthesised machine sounds and soundtrack. Nothing is created until enable() runs from a user click.
export function createAudio() {
  let ctx = null, track = null, on = false, progress = 0, sampler = null;
  const a = {
    get enabled() { return on; },
    enable() {
      try {
        const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
        ctx = ctx || new AC(); ctx.resume?.(); on = true;
        if (!sampler) { sampler = createSampler(ctx, (import.meta.env?.BASE_URL || '/') + 'audio/'); sampler.load(); }
      } catch (e) { on = false; }
    },
    disable() { a.music(false); on = false; },
    setProgress(p) { progress = p; track?.setProgress(p); },
    music(run, hard = false) {
      if (!on || !ctx) return;
      if (!track) track = createMusic(ctx, ctx.destination, { sampler });
      track.setProgress(progress);
      if (run) track.start(); else track.stop(hard);
    },
    clack() {
      if (!on || !ctx) return;
      const len = 0.08, buf = ctx.createBuffer(1, ctx.sampleRate * len, ctx.sampleRate), d = buf.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / d.length, 4);
      const s = ctx.createBufferSource(), g = ctx.createGain(), f = ctx.createBiquadFilter();
      f.type = 'bandpass'; f.frequency.value = 1800; g.gain.value = 0.25;
      s.buffer = buf; s.connect(f); f.connect(g); g.connect(ctx.destination); s.start();
    },
    alarm() {
      if (!on || !ctx) return;
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.type = 'square'; o.frequency.value = 880; g.gain.value = 0.04;
      o.connect(g); g.connect(ctx.destination); o.start();
      [0.25, 0.5, 0.75].forEach((t, i) => o.frequency.setValueAtTime(i % 2 ? 880 : 660, ctx.currentTime + t));
      o.stop(ctx.currentTime + 1);
    }
  };
  return a;
}
