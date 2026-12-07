import { describe, it, expect, vi } from 'vitest';
import { createGate } from '../src/games/gate.js';
import { createAssembly, FORMING_PARTS } from '../src/games/assembly.js';
import { createFill } from '../src/games/fill.js';
import { createSeal, isAligned } from '../src/games/seal.js';

const mem = () => { const m = {}; return { getItem: k => m[k] ?? null, setItem: (k, v) => { m[k] = v; } }; };

describe('gate', () => {
  it('opens when completed and remembers it for the visit', () => {
    const s = mem(); const g = createGate('formado', s); const fn = vi.fn(); g.on(fn);
    expect(g.open).toBe(false);
    g.complete();
    expect(g.open).toBe(true);
    expect(fn).toHaveBeenCalledWith({ skipped: false });
    expect(createGate('formado', s).open).toBe(true);
  });
  it('skipping also opens it, flagged as skipped', () => {
    const g = createGate('llenado', mem()); const fn = vi.fn(); g.on(fn);
    g.skip();
    expect(g.open).toBe(true);
    expect(fn).toHaveBeenCalledWith({ skipped: true });
  });
  it('survives storage that throws', () => {
    const bad = { getItem() { throw new Error('x'); }, setItem() { throw new Error('x'); } };
    const g = createGate('sellado', bad); g.complete();
    expect(g.open).toBe(true);
  });
});

describe('forming station assembly', () => {
  it('has four parts with a slot each', () => {
    expect(FORMING_PARTS).toHaveLength(4);
    expect(new Set(FORMING_PARTS.map(p => p.slot)).size).toBe(4);
  });
  it('accepts a part only in its own slot', () => {
    const a = createAssembly(FORMING_PARTS);
    const [p0, p1] = FORMING_PARTS;
    expect(a.place(p0.id, p1.slot)).toBe(false);
    expect(a.place(p0.id, p0.slot)).toBe(true);
    expect(a.placed).toBe(1);
  });
  it('completes when every part is in place', () => {
    const a = createAssembly(FORMING_PARTS);
    FORMING_PARTS.forEach(p => a.place(p.id, p.slot));
    expect(a.done).toBe(true);
  });
});

describe('blister filling', () => {
  it('fills each cavity once and completes at ten', () => {
    const f = createFill(10);
    f.fill(0); f.fill(0);
    expect(f.filled).toBe(1);
    for (let i = 0; i < 10; i++) f.fill(i);
    expect(f.done).toBe(true);
  });
  it('ignores cavities out of range', () => {
    const f = createFill(10); f.fill(12); f.fill(-1);
    expect(f.filled).toBe(0);
  });
});

describe('foil sealing', () => {
  const blister = { x: 100, y: 100, w: 200, h: 120 };
  it('needs the foil aligned within tolerance', () => {
    expect(isAligned({ x: 104, y: 97, w: 200, h: 120 }, blister, 12)).toBe(true);
    expect(isAligned({ x: 140, y: 100, w: 200, h: 120 }, blister, 12)).toBe(false);
  });
  it('seals only when aligned and pressed long enough', () => {
    const s = createSeal(blister, { tol: 12, holdMs: 800 });
    expect(s.press(1000)).toBe(false);          // not aligned yet
    s.drop({ x: 102, y: 101, w: 200, h: 120 });
    expect(s.press(500)).toBe(false);           // too short
    expect(s.press(900)).toBe(true);
    expect(s.done).toBe(true);
  });
});
