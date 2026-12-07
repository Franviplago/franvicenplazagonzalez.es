import { describe, it, expect } from 'vitest';
import { layersForProgress, LAYERS, chordAt, BPM, PROGRESSION, melodyFor, drumsFor, SCALE, INSTRUMENTS, pluckFor, bassFor } from '../src/music.js';

describe('scroll-driven arrangement', () => {
  it('opens bright: a warm pad and the reggae skank', () =>
    expect(layersForProgress(0)).toEqual(['pad', 'skank']));
  it('has every layer at the bottom of the page', () => expect(layersForProgress(1)).toEqual(LAYERS));
  it('only grows as you scroll down', () => {
    let prev = 0;
    for (let p = 0; p <= 1.0001; p += 0.02) {
      const n = layersForProgress(p).length;
      expect(n).toBeGreaterThanOrEqual(prev); prev = n;
    }
  });
  it('clamps out-of-range progress', () => {
    expect(layersForProgress(-1)).toEqual(layersForProgress(0));
    expect(layersForProgress(3)).toEqual(LAYERS);
  });
  it('is feel-good progressive reggae, nothing dark', () => {
    expect(LAYERS.length).toBeGreaterThanOrEqual(10);
    for (const l of ['pad', 'skank', 'drop', 'bass', 'bubble', 'perc', 'flute', 'pluck', 'bells', 'dub', 'steppers']) expect(LAYERS).toContain(l);
    for (const l of ['drone', 'acid']) expect(LAYERS).not.toContain(l);
  });
  it('plays the melodic parts with recorded instruments', () => {
    expect(INSTRUMENTS.flute).toBe('pan_flute');
    expect(INSTRUMENTS.bass).toBe('electric_bass_finger');
    expect(INSTRUMENTS.bubble).toBe('drawbar_organ');
  });
  it('sits at an easy reggae tempo', () => {
    expect(BPM).toBeGreaterThanOrEqual(80);
    expect(BPM).toBeLessThanOrEqual(96);
  });
});

describe('harmony and lines', () => {
  it('is in a major key (G major)', () => expect([...SCALE].sort((a, b) => a - b)).toEqual([0, 2, 4, 6, 7, 9, 11]));
  it('uses an eight-bar progression that starts and ends home on a major chord', () => {
    expect(PROGRESSION).toHaveLength(8);
    expect(chordAt(0)).toEqual(chordAt(8));
    expect(chordAt(0)[1][1]).toBe(4);
    expect(PROGRESSION.filter(([, iv]) => iv[1] === 4).length).toBeGreaterThanOrEqual(5);
  });
  it('the flute changes from bar to bar and stays in key', () => {
    const phrases = new Set(Array.from({ length: 8 }, (_, b) => JSON.stringify(melodyFor(b))));
    expect(phrases.size).toBeGreaterThanOrEqual(5);
    for (let b = 0; b < 16; b++) for (const [, n] of melodyFor(b)) expect(SCALE).toContain(((n % 12) + 12) % 12);
  });
  it('the pluck line has 16 steps in key, in a bright register', () => {
    const a = pluckFor(0);
    expect(a).toHaveLength(16);
    for (const n of a) if (n) { expect(SCALE).toContain(n % 12); expect(n).toBeGreaterThanOrEqual(67); }
  });
  it('the bass rests on the one and is round, not sub-deep', () => {
    for (let bar = 0; bar < 8; bar++) {
      const notes = bassFor(bar);
      expect(notes.find(([s]) => s === 0)).toBeUndefined();
      for (const [, n] of notes) { expect(n).toBeGreaterThanOrEqual(36); expect(n).toBeLessThanOrEqual(55); }
    }
  });
  it('drums play a fill on the last bar of every eight', () => {
    expect(drumsFor(7).fill).toBe(true);
    expect(drumsFor(3).fill).toBe(false);
    expect(drumsFor(15).fill).toBe(true);
  });
});
