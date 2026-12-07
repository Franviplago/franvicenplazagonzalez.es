// Generative feel-good progressive reggae, driven by scroll and played with real recorded instruments.
// Top of the page: a warm pad and the skank. Scrolling down adds one-drop drums, a round finger bass,
// organ bubble, bongos, a pan-flute melody, rhodes, a bright pluck arpeggio that opens and closes,
// kalimba sparkles, dub echo shots with soft sweeps, shaker and, at the end, a steppers kick.
export const BPM = 86;
export const LAYERS = ['pad', 'skank', 'drop', 'bass', 'bubble', 'perc', 'flute', 'keys', 'pluck', 'bells', 'dub', 'shaker', 'steppers'];
export const INSTRUMENTS = { skank: 'electric_guitar_muted', bubble: 'drawbar_organ', bass: 'electric_bass_finger', flute: 'pan_flute', keys: 'electric_piano_1', bells: 'kalimba', dub: 'electric_guitar_clean' };

export function layersForProgress(p) {
  const x = Math.min(1, Math.max(0, Number(p) || 0));
  const extra = Math.floor(x * (LAYERS.length - 2) + 1e-9);
  return LAYERS.slice(0, 2 + extra);
}

export const SCALE = [7, 9, 11, 0, 2, 4, 6]; // G major
// sunny I-IV-V-I / vi-IV-V-I:  Gadd9 Cadd9 D7 G | Em7 Cadd9 D6 G
export const PROGRESSION = [
  [43, [0, 4, 7, 14]], [48, [0, 4, 7, 14]], [50, [0, 4, 7, 10]], [43, [0, 4, 7, 11]],
  [52, [0, 3, 7, 10]], [48, [0, 4, 7, 14]], [50, [0, 4, 7, 9]], [43, [0, 4, 7, 14]]
];
export const chordAt = bar => PROGRESSION[((bar % 8) + 8) % 8];

// pan-flute phrases, [step, midi, lengthInSteps]
const PHRASES = [
  [[0, 71, 2], [2, 74, 2], [4, 79, 4], [8, 78, 2], [10, 76, 2], [12, 74, 4]],
  [[0, 72, 3], [3, 76, 3], [6, 79, 2], [8, 81, 4], [12, 79, 4]],
  [[2, 78, 2], [4, 76, 2], [6, 74, 2], [8, 74, 2], [10, 76, 2], [12, 78, 4]],
  [[0, 79, 6], [8, 74, 4], [12, 71, 4]],
  [[0, 71, 2], [2, 76, 2], [4, 79, 2], [6, 83, 4], [12, 81, 4]],
  [[0, 79, 2], [2, 76, 2], [4, 72, 4], [8, 76, 2], [10, 79, 6]],
  [[0, 78, 2], [2, 81, 2], [4, 78, 2], [6, 74, 2], [8, 76, 4], [12, 78, 4]],
  [[0, 79, 12]]
];
export function melodyFor(bar) {
  const b = ((bar % 16) + 16) % 16, base = PHRASES[b % 8];
  return b < 8 ? base : base.map(([s, n, l], i) => [s, i === base.length - 1 && n < 79 ? n + 12 : n, l]);
}

// bright plucked arpeggio of the chord, two octaves up (the progressive touch)
const PLUCK_STEPS = [[0, 0], [3, 1], [6, 2], [8, 3], [10, 2], [13, 1]];
export function pluckFor(bar) {
  const [root, iv] = chordAt(bar), out = Array(16).fill(null);
  const shift = Math.floor(bar / 4) % 2; // the pattern turns every four bars
  PLUCK_STEPS.forEach(([s, k]) => { out[(s + shift * 2) % 16] = root + 24 + iv[(k + shift) % iv.length]; });
  return out;
}

// round reggae bass: rests on the one; [step, midi, lengthInSteps]
const BASS_A = [[2, 0, 2], [4, 0, 1], [6, 4, 2], [8, 7, 2], [11, 4, 1], [12, 2, 2], [14, 0, 2]];
const BASS_B = [[2, 0, 3], [6, 0, 1], [7, 2, 1], [8, 4, 2], [10, 7, 2], [13, 5, 1], [14, 4, 2]];
export function bassFor(bar) {
  let root = chordAt(bar)[0]; if (root > 47) root -= 12;
  const third = chordAt(bar)[1][1];
  return (bar % 2 ? BASS_B : BASS_A).map(([s, i, l]) => [s, root + (i === 4 ? third : i), l]);
}

export function drumsFor(bar) {
  const b = ((bar % 8) + 8) % 8;
  return { fill: b === 7, ghost: b % 2 === 1 };
}

const hz = n => 440 * Math.pow(2, (n - 69) / 12);

export function createMusic(ctx, dest, { sampler = null } = {}) {
  const master = ctx.createGain(); master.gain.value = 0;
  const tone = ctx.createBiquadFilter(); tone.type = 'highshelf'; tone.frequency.value = 3500; tone.gain.value = 3;
  const low = ctx.createBiquadFilter(); low.type = 'lowshelf'; low.frequency.value = 110; low.gain.value = -4;
  const comp = ctx.createDynamicsCompressor(); comp.threshold.value = -16; comp.ratio.value = 3; comp.attack.value = 0.01; comp.release.value = 0.2;
  master.connect(low); low.connect(tone); tone.connect(comp); comp.connect(dest);

  const spb = 60 / BPM, sixteenth = spb / 4, bar16 = sixteenth * 16, swing = sixteenth * 0.14;

  // big psychedelic space: long stereo reverb
  const verb = ctx.createConvolver();
  const len = Math.floor(ctx.sampleRate * 2.2), ir = ctx.createBuffer(2, len, ctx.sampleRate);
  for (let c = 0; c < 2; c++) { const d = ir.getChannelData(c); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3.2); }
  verb.buffer = ir;
  const verbIn = ctx.createGain(); verbIn.gain.value = 1;
  const verbLP = ctx.createBiquadFilter(); verbLP.type = 'lowpass'; verbLP.frequency.value = 7500;
  const verbOut = ctx.createGain(); verbOut.gain.value = 0.26;
  verbIn.connect(verbLP); verbLP.connect(verb); verb.connect(verbOut); verbOut.connect(master);

  // dub tape delay: ping-pong, darkening feedback, slight wow
  const dL = ctx.createDelay(3), dR = ctx.createDelay(3);
  dL.delayTime.value = spb * 0.75; dR.delayTime.value = spb * 1.5;
  const fbL = ctx.createGain(), fbR = ctx.createGain(); fbL.gain.value = 0.38; fbR.gain.value = 0.38;
  const dHP = ctx.createBiquadFilter(); dHP.type = 'highpass'; dHP.frequency.value = 380;
  const dLP = ctx.createBiquadFilter(); dLP.type = 'lowpass'; dLP.frequency.value = 4200;
  const panL = ctx.createStereoPanner ? ctx.createStereoPanner() : ctx.createGain();
  const panR = ctx.createStereoPanner ? ctx.createStereoPanner() : ctx.createGain();
  if (panL.pan) { panL.pan.value = -0.7; panR.pan.value = 0.7; }
  const delayIn = ctx.createGain();
  delayIn.connect(dHP); dHP.connect(dLP); dLP.connect(dL);
  dL.connect(fbL); fbL.connect(dR); dR.connect(fbR); fbR.connect(dL);
  dL.connect(panL); dR.connect(panR);
  const dOut = ctx.createGain(); dOut.gain.value = 0.42;
  panL.connect(dOut); panR.connect(dOut); dOut.connect(master); dOut.connect(verbIn);
  const wow = ctx.createOscillator(), wowG = ctx.createGain(); wow.frequency.value = 0.35; wowG.gain.value = 0.0025;
  wow.connect(wowG); wowG.connect(dL.delayTime); wowG.connect(dR.delayTime); wow.start();

  // sidechain pump for the sustained layers
  const pump = ctx.createGain(); pump.gain.value = 1; pump.connect(master); pump.connect(verbIn);
  const PUMPED = new Set(['pad']);

  const bus = {}, send = {}, rev = {};
  const REVERB = { pad: .35, skank: .2, drop: .18, bass: 0, bubble: .1, perc: .15, flute: .35, keys: .25, pluck: .3, bells: .35, dub: .4, shaker: .05, steppers: .03 };
  for (const l of LAYERS) {
    const g = ctx.createGain(); g.gain.value = 0; g.connect(PUMPED.has(l) ? pump : master); bus[l] = g;
    const s = ctx.createGain(); s.gain.value = 0; s.connect(delayIn); send[l] = s;
    const r = ctx.createGain(); r.gain.value = 0; r.connect(verbIn); rev[l] = r;
  }
  const human = t => t + (Math.random() - 0.5) * 0.01;
  const vel = v => v * (0.82 + Math.random() * 0.28);

  let noise = null;
  const noiseBuf = () => {
    if (noise) return noise;
    noise = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
    const d = noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    return noise;
  };
  const env = (g, t, a, peak, dec) => { g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(Math.max(peak, 0.0002), t + a); g.gain.exponentialRampToValueAtTime(0.0001, t + a + dec); };
  const osc = (type, f, t, dur, out, detune = 0) => { const o = ctx.createOscillator(); o.type = type; o.frequency.setValueAtTime(f, t); o.detune.value = detune; o.connect(out); o.start(t); o.stop(t + dur + 0.1); return o; };
  const noiseHit = (t, dur, type, freq, peak, out, q = 1.1) => {
    const s = ctx.createBufferSource(); s.buffer = noiseBuf();
    const f = ctx.createBiquadFilter(); f.type = type; f.frequency.value = freq; f.Q.value = q;
    const g = ctx.createGain(); env(g, t, 0.002, peak, dur);
    s.connect(f); f.connect(g); g.connect(out); s.start(t, Math.random() * 0.5); s.stop(t + dur + 0.05);
  };
  // output for a layer, with dub-delay and reverb send amounts
  const out = (layer, delayAmt = 0, verbAmt = REVERB[layer] || 0) => {
    const g = ctx.createGain(); g.connect(bus[layer]);
    if (delayAmt) { const w = ctx.createGain(); w.gain.value = delayAmt; g.connect(w); w.connect(send[layer]); }
    if (verbAmt) { const w = ctx.createGain(); w.gain.value = verbAmt; g.connect(w); w.connect(rev[layer]); }
    return g;
  };
  const drum = (t, f0, f1, dec, peak, dst) => { const g = ctx.createGain(); g.connect(dst); env(g, t, 0.003, peak, dec); const o = osc('sine', f0, t, dec + 0.05, g); o.frequency.exponentialRampToValueAtTime(f1, t + dec * 0.45); };
  const sample = (inst, midi, t, dur, v, dst, opts) => {
    if (sampler?.ready && sampler.play(inst, midi, t, dur, v, dst, opts)) return;
    const g = ctx.createGain(); env(g, t, opts?.attack || 0.01, v * 0.45, dur); g.connect(dst);
    const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 2200; f.connect(g);
    osc('triangle', hz(midi), t, dur, f);
  };
  const duck = t => { pump.gain.cancelScheduledValues(t); pump.gain.setValueAtTime(0.7, t); pump.gain.linearRampToValueAtTime(1, t + spb * 0.7); };

  const play = {
    pad(t, s, bar) { // airy, warm chord pad in the middle-high register
      if (s) return;
      const [root, iv] = chordAt(bar), o = out('pad', 0);
      const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 3200; lp.connect(o);
      const hp = ctx.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 260; hp.connect(lp);
      iv.forEach((i, k) => {
        const g = ctx.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(0.026, t + 0.6); g.gain.linearRampToValueAtTime(0.0001, t + bar16 + 0.5); g.connect(hp);
        osc('triangle', hz(root + 12 + i), t, bar16 + 0.6, g, k % 2 ? 6 : -6);
        const sw = ctx.createGain(); sw.gain.value = 0.35; sw.connect(g); osc('sawtooth', hz(root + 24 + i), t, bar16 + 0.6, sw, k % 2 ? -9 : 9);
      });
    },
    skank(t, s, bar) { // guitar + organ chop on 2 and 4, a happy double chop every other bar
      const hit = s === 4 || s === 12 || (bar % 2 === 1 && s === 14);
      if (!hit) return;
      const [root, iv] = chordAt(bar), o = out('skank', bar % 4 === 3 && s === 12 ? 0.55 : 0.18);
      iv.slice(1, 4).forEach((i, k) => sample(INSTRUMENTS.skank, root + 24 + (i % 12), human(t) + k * 0.006, 0.1, vel(s === 14 ? 0.32 : 0.5), o, { release: 0.05 }));
      sample(INSTRUMENTS.bubble, root + 24 + iv[1], t, 0.09, vel(0.16), o, { release: 0.04 });
    },
    drop(t, s, bar) { // one drop: kick + rimshot on 3, swung hats, tom fill every 8 bars
      const d = drumsFor(bar);
      if (d.fill && s >= 10) { if (s % 2 === 0 || s === 15) drum(human(t), 260 - (s - 10) * 20, 120, 0.16, vel(0.24), out('drop', s === 15 ? 0.5 : 0)); return; }
      if (s === 8) {
        drum(t, 110, 50, 0.3, 0.46, bus.drop); duck(t);
        const o = out('drop', d.ghost ? 0.3 : 0);
        sample('woodblock', 76, t, 0.05, 0.3, o, { release: 0.03 }); noiseHit(t, 0.06, 'bandpass', 2600, 0.12, o, 2.5);
      }
      if (d.ghost && (s === 3 || s === 14)) noiseHit(human(t), 0.025, 'bandpass', 2800, 0.04, bus.drop, 2.5);
      if (s % 2 === 0) noiseHit(human(t), s % 4 === 2 ? 0.07 : 0.025, 'highpass', 8200, vel(s % 4 === 2 ? 0.04 : 0.02), bus.drop);
    },
    bass(t, s, bar) {
      const n = bassFor(bar).find(([st]) => st === s); if (!n) return;
      sample(INSTRUMENTS.bass, n[1], human(t), n[2] * sixteenth * 0.9, vel(0.8), out('bass'), { release: 0.07 });
    },
    bubble(t, s, bar) { // organ bubble on the off 16ths
      if (s % 2 === 0) return;
      const [root, iv] = chordAt(bar), hi = s % 4 === 3, o = out('bubble');
      (hi ? iv.slice(1, 3) : [iv[0]]).forEach(i => sample(INSTRUMENTS.bubble, root + 12 + (hi ? 12 : 0) + (i % 12), human(t), 0.07, vel(hi ? 0.17 : 0.13), o, { release: 0.04 }));
    },
    perc(t, s, bar) { // bongos and a cowbell-ish tick
      const pat = bar % 2 ? [3, 6, 7, 11, 14] : [2, 5, 10, 13, 15];
      if (!pat.includes(s)) return;
      const hi = s % 2 === 1;
      drum(human(t), hi ? 620 : 420, hi ? 520 : 330, 0.08, vel(0.09), out('perc'));
      noiseHit(t, 0.01, 'bandpass', hi ? 4200 : 2600, 0.02, bus.perc, 4);
    },
    flute(t, s, bar) { // pan flute melody; breathes every other four bars
      if (Math.floor(bar / 4) % 2 === 1 && bar % 4 !== 3) return;
      const n = melodyFor(bar).find(([st]) => st === s); if (!n) return;
      sample(INSTRUMENTS.flute, n[1], human(t), n[2] * sixteenth, vel(0.42), out('flute', 0.3), { attack: 0.03, release: 0.25 });
    },
    keys(t, s, bar) { // rhodes pushed on the 'and'
      if (s !== 2 && s !== 10) return;
      const [root, iv] = chordAt(bar), o = out('keys', 0.12);
      iv.slice(1).forEach((i, k) => sample(INSTRUMENTS.keys, root + 12 + i, human(t) + k * 0.01, spb * 0.8, vel(0.2), o, { release: 0.3 }));
    },
    pluck(t, s, bar) { // bright filtered pluck arpeggio, delayed: the progressive shimmer
      const n = pluckFor(bar)[s]; if (!n) return;
      const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.Q.value = 3;
      const open = 0.5 - 0.5 * Math.cos(((bar % 16) / 16) * Math.PI * 2);
      f.frequency.setValueAtTime(1800 + open * 3500, t); f.frequency.exponentialRampToValueAtTime(700, t + 0.25);
      const g = ctx.createGain(); env(g, t, 0.003, vel(0.06), 0.28); f.connect(g); g.connect(out('pluck', 0.35));
      osc('square', hz(n), t, 0.32, f); osc('triangle', hz(n + 12), t, 0.32, f, 4);
    },
    bells(t, s, bar) { // kalimba sparkle
      if (bar % 2 === 0 || ![3, 6, 11].includes(s)) return;
      const [root, iv] = chordAt(bar);
      sample(INSTRUMENTS.bells, root + 24 + iv[[1, 2, 3][[3, 6, 11].indexOf(s)]] % 24, human(t), 0.4, vel(0.22), out('bells', 0.3), { release: 0.6 });
    },
    dub(t, s, bar) { // happy echo shots and a soft upward sweep into every 8th bar
      if (bar % 2 === 0 && s === 15) sample(INSTRUMENTS.dub, chordAt(bar)[0] + 31, t, 0.1, 0.3, send.dub, { release: 0.05 });
      if (bar % 8 === 6 && s === 8) {
        const d = bar16 * 1.5, src = ctx.createBufferSource(); src.buffer = noiseBuf(); src.loop = true;
        const f = ctx.createBiquadFilter(); f.type = 'bandpass'; f.Q.value = 3; f.frequency.setValueAtTime(800, t); f.frequency.exponentialRampToValueAtTime(7000, t + d);
        const g = ctx.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(0.03, t + d * 0.95); g.gain.linearRampToValueAtTime(0.0001, t + d);
        src.connect(f); f.connect(g); g.connect(out('dub', 0.2)); src.start(t); src.stop(t + d + 0.1);
      }
    },
    shaker(t, s) { noiseHit(human(t), 0.035, 'highpass', 6500, vel(s % 2 ? 0.014 : 0.024), bus.shaker); },
    steppers(t, s) {
      if (s % 4 === 0) drum(t, 105, 50, 0.22, 0.22, bus.steppers);
      if (s % 4 === 2) noiseHit(human(t), 0.1, 'highpass', 7400, 0.026, bus.steppers);
    }
  };

  let timer = null, step = 0, next = 0, progress = 0;
  function applyLayers(at) {
    const on = new Set(layersForProgress(progress));
    for (const l of LAYERS) {
      const v = on.has(l) ? 1 : 0;
      bus[l].gain.setTargetAtTime(v, at, 1.6); send[l].gain.setTargetAtTime(v, at, 1.6); rev[l].gain.setTargetAtTime(v, at, 1.6);
    }
  }
  function tick(until = ctx.currentTime + 0.12) {
    while (next < until) {
      const bar = Math.floor(step / 16), s = step % 16, t = next + (s % 2 ? swing : 0);
      if (s === 0) applyLayers(next);
      const on = layersForProgress(progress);
      for (const l of LAYERS) if (on.includes(l) || bus[l].gain.value > 0.02) play[l](t, s, bar);
      next += sixteenth; step++;
    }
  }
  return {
    get playing() { return !!timer; },
    setProgress(p) { progress = Math.min(1, Math.max(0, p)); },
    start() {
      if (timer) return;
      step = 0; next = ctx.currentTime + 0.05;
      applyLayers(ctx.currentTime);
      master.gain.cancelScheduledValues(ctx.currentTime);
      master.gain.setTargetAtTime(1.3, ctx.currentTime, 0.9);
      timer = setInterval(tick, 25); tick();
    },
    render(seconds) { // offline preview: progress swept from 0 to 1
      step = 0; next = 0.05; master.gain.setValueAtTime(1.3, 0);
      while (next < seconds) { progress = next / seconds; tick(next + sixteenth * 16); }
    },
    stop(hard = false) {
      if (!timer) return;
      clearInterval(timer); timer = null;
      master.gain.cancelScheduledValues(ctx.currentTime);
      master.gain.setTargetAtTime(0.0001, ctx.currentTime, hard ? 0.02 : 0.8);
    }
  };
}
