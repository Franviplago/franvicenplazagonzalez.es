import { describe, it, expect } from 'vitest';
import { noteToMidi, nearestSample, SAMPLE_MAP } from '../src/sampler.js';

describe('sampler', () => {
  it('converts sample note names to midi', () => {
    expect(noteToMidi('A4')).toBe(69);
    expect(noteToMidi('C4')).toBe(60);
    expect(noteToMidi('Eb3')).toBe(51);
    expect(noteToMidi('Gb5')).toBe(78);
  });
  it('picks the closest recorded note and the playback rate to reach the target', () => {
    const { note, rate } = nearestSample(70, ['A3', 'C4', 'A4', 'C5']);
    expect(note).toBe('A4');
    expect(rate).toBeCloseTo(Math.pow(2, 1 / 12), 6);
  });
  it('never pitch-shifts more than two semitones within an instrument range', () => {
    const notes = SAMPLE_MAP.pan_flute;
    for (let m = 57; m <= 81; m++) expect(Math.abs(Math.log2(nearestSample(m, notes).rate) * 12)).toBeLessThanOrEqual(2);
  });
  it('lists every instrument the soundtrack uses', () => {
    for (const k of ['electric_guitar_muted', 'drawbar_organ', 'electric_bass_finger', 'kalimba', 'pan_flute']) expect(SAMPLE_MAP[k]?.length).toBeGreaterThan(3);
  });
});
