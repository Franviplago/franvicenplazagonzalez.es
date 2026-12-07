import { describe, it, expect } from 'vitest';
import { partProgress, flyPose, fromFor, jumpState, ASSEMBLY } from '../src/scene/assembly.js';

describe('scroll assembly', () => {
  const n = 16;
  it('nothing is in place before the range starts and everything is after it ends', () => {
    for (let i = 0; i < n; i++) {
      expect(partProgress(ASSEMBLY.start, i, n)).toBe(0);
      expect(partProgress(ASSEMBLY.end, i, n)).toBe(1);
    }
  });
  it('each part only moves forward as you scroll down', () => {
    for (let i = 0; i < n; i += 5) {
      let prev = 0;
      for (let p = 0; p <= 1; p += 0.01) { const k = partProgress(p, i, n); expect(k).toBeGreaterThanOrEqual(prev); prev = k; }
    }
  });
  it('parts arrive in order, overlapping like a flock', () => {
    const mid = (ASSEMBLY.start + ASSEMBLY.end) / 2;
    expect(partProgress(mid, 0, n)).toBeGreaterThanOrEqual(partProgress(mid, n - 1, n));
    const both = [...Array(n).keys()].filter(i => { const k = partProgress(mid, i, n); return k > 0 && k < 1; });
    expect(both.length).toBeGreaterThan(1);
  });
  it('brings each part in from beyond the edge of the screen, alternating left and right', () => {
    const home = { x: 0, y: 1, z: 0 };
    const a = fromFor(home, 0), b = fromFor(home, 1);
    expect(a.x).toBeLessThan(-12);
    expect(b.x).toBeGreaterThan(12);
    expect(a.y).toBeGreaterThan(0.5);
    expect(Math.abs(a.rx) + Math.abs(a.ry) + Math.abs(a.rz)).toBeGreaterThan(0.5);
  });
  it('flies from the start pose to exactly the home pose', () => {
    const home = { x: 1, y: 2, z: 3 }, from = fromFor(home, 2);
    const p0 = flyPose(0, home, from), p1 = flyPose(1, home, from);
    expect(p0.x).toBeCloseTo(from.x); expect(p0.rz).toBeCloseTo(from.rz);
    expect([p1.x, p1.y, p1.z, p1.rx, p1.ry, p1.rz]).toEqual([1, 2, 3, 0, 0, 0]);
  });
});

describe('jump to the field', () => {
  it('shows the machine before, the field after and a flash in between', () => {
    expect(jumpState(0)).toEqual({ machine: true, field: false, flash: 0 });
    expect(jumpState(1)).toEqual({ machine: false, field: true, flash: 0 });
    expect(jumpState(0.5).flash).toBe(1);
    expect(jumpState(0.49).machine).toBe(true);
    expect(jumpState(0.51).field).toBe(true);
  });
});

import { EXPLODE, explodeProgress, burstPose, emerge } from '../src/scene/assembly.js';
describe('the old machine blows apart first', () => {
  it('stays intact at the top of the page and is gone once the explosion range is passed', () => {
    expect(explodeProgress(0)).toBe(0);
    expect(explodeProgress(EXPLODE.end)).toBe(1);
    expect(EXPLODE.end).toBeLessThanOrEqual(ASSEMBLY.start);
  });
  it('pieces fly outwards, spin and shrink away', () => {
    const home = { x: 3, y: 2, z: 0 };
    const a = burstPose(0, home, 4), b = burstPose(0.6, home, 4), c = burstPose(1, home, 4);
    expect([a.x, a.y, a.z, a.s]).toEqual([3, 2, 0, 1]);
    expect(b.x).toBeGreaterThan(3.5);
    expect(Math.abs(b.rx) + Math.abs(b.rz)).toBeGreaterThan(0.3);
    expect(c.s).toBe(0);
  });
  it('the new machine pieces appear out of the blast', () => {
    expect(emerge(0)).toBe(0);
    expect(emerge(0.3)).toBe(0);
    expect(emerge(1)).toBe(1);
    expect(emerge(0.7)).toBeGreaterThan(0);
  });
});
