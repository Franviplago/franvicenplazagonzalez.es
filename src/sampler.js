// Real instrument samples (FluidR3 GM soundfont, CC BY 3.0, via gleitz/midi-js-soundfonts).
// Each instrument is recorded every three semitones; notes in between are pitch-shifted by at most a tone.
export const SAMPLE_MAP = {
  electric_guitar_muted: ['A3', 'C4', 'Eb4', 'Gb4', 'A4', 'C5', 'Eb5', 'Gb5'],
  electric_guitar_clean: ['A3', 'C4', 'Eb4', 'Gb4', 'A4', 'C5', 'Eb5', 'Gb5'],
  drawbar_organ: ['A2', 'C3', 'Eb3', 'Gb3', 'A3', 'C4', 'Eb4', 'Gb4', 'A4', 'C5'],
  electric_piano_1: ['A3', 'C4', 'Eb4', 'Gb4', 'A4', 'C5', 'Eb5'],
  pan_flute: ['A3', 'C4', 'Eb4', 'Gb4', 'A4', 'C5', 'Eb5', 'Gb5', 'A5'],
  electric_bass_finger: ['A1', 'C2', 'Eb2', 'Gb2', 'A2', 'C3', 'Eb3'],
  kalimba: ['A3', 'C4', 'Eb4', 'Gb4', 'A4', 'C5', 'Eb5', 'Gb5', 'A5'],
  woodblock: ['C5']
};

const PC = { C: 0, Db: 1, D: 2, Eb: 3, E: 4, F: 5, Gb: 6, G: 7, Ab: 8, A: 9, Bb: 10, B: 11 };
export function noteToMidi(name) {
  const m = /^([A-G]b?)(-?\d)$/.exec(name);
  return m ? PC[m[1]] + (Number(m[2]) + 1) * 12 : NaN;
}

export function nearestSample(midi, notes) {
  let best = notes[0], d = Infinity;
  for (const n of notes) { const dd = Math.abs(noteToMidi(n) - midi); if (dd < d) { d = dd; best = n; } }
  return { note: best, rate: Math.pow(2, (midi - noteToMidi(best)) / 12) };
}

export function createSampler(ctx, base = 'audio/') {
  const buffers = {};
  let ready = false;
  async function load(instruments = Object.keys(SAMPLE_MAP)) {
    const jobs = [];
    for (const inst of instruments) for (const n of SAMPLE_MAP[inst]) {
      jobs.push(fetch(`${base}${inst}/${n}.mp3`).then(r => r.arrayBuffer()).then(b => ctx.decodeAudioData(b)).then(buf => { buffers[inst + '/' + n] = buf; }).catch(() => {}));
    }
    await Promise.all(jobs);
    ready = Object.keys(buffers).length > 0;
    return ready;
  }
  // play a note; returns false when that instrument is not loaded (caller falls back to synthesis)
  function play(inst, midi, t, dur, vel, out, { attack = 0.004, release = 0.12, detune = 0 } = {}) {
    const notes = SAMPLE_MAP[inst]; if (!notes) return false;
    const { note, rate } = nearestSample(midi, notes);
    const buf = buffers[inst + '/' + note]; if (!buf) return false;
    const src = ctx.createBufferSource(); src.buffer = buf; src.playbackRate.value = rate; src.detune.value = detune;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(vel, t + attack);
    g.gain.setValueAtTime(vel, t + Math.max(attack, dur)); g.gain.exponentialRampToValueAtTime(0.0001, t + dur + release);
    src.connect(g); g.connect(out); src.start(t); src.stop(t + dur + release + 0.05);
    return true;
  }
  return { load, play, get ready() { return ready; } };
}
