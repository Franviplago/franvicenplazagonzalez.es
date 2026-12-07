import { describe, it, expect, vi } from 'vitest';
import { createCollection } from '../src/state/collect.js';

const mem = () => { const m = {}; return { getItem: k => m[k] ?? null, setItem: (k, v) => { m[k] = v; } }; };
const codes = ['ES', 'DE', 'CH'];

describe('country collection', () => {
  it('counts a country once', () => {
    const c = createCollection(codes, mem());
    c.add('ES'); c.add('ES');
    expect(c.count).toBe(1);
  });
  it('ignores unknown codes', () => {
    const c = createCollection(codes, mem());
    expect(c.add('XX')).toBe(0);
  });
  it('survives a storage that throws', () => {
    const bad = { getItem() { throw new Error('denied'); }, setItem() { throw new Error('denied'); } };
    const c = createCollection(codes, bad);
    expect(c.add('DE')).toBe(1);
  });
  it('restores from storage', () => {
    const s = mem();
    createCollection(codes, s).add('CH');
    expect(createCollection(codes, s).has('CH')).toBe(true);
  });
  it('notifies listeners and reports total', () => {
    const c = createCollection(codes, mem()); const fn = vi.fn();
    c.on(fn); c.add('DE');
    expect(fn).toHaveBeenCalledWith('DE', 1, true);
    expect(c.total).toBe(3);
  });
  it('ignores corrupted storage', () => {
    const s = mem(); s.setItem('fp-countries', '{not json');
    expect(createCollection(codes, s).count).toBe(0);
  });
});

import { dotMatrix } from '../src/scene/pills.js';
describe('dotMatrix', () => {
  it('spells F.PLAZA on a 7-row grid with one blank column between letters', () => {
    const d = dotMatrix('F.PLAZA');
    expect(d.rows).toBe(7);
    expect(d.cols).toBe(7 * 6 - 1);
    expect(d.cells).toContainEqual([0, 0]);
    expect(d.cells.every(([x, y]) => x < d.cols && y < 7)).toBe(true);
  });
});
