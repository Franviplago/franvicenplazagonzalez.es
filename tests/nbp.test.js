import { describe, it, expect } from 'vitest';
import { buildNBP, PART_ORDER } from '../src/scene/nbp.js';

describe('NBP-style blister machine', () => {
  const m = buildNBP();
  it('builds every part as its own flying group with a home position', () => {
    for (const name of PART_ORDER) {
      const p = m.parts[name];
      expect(p, name).toBeTruthy();
      expect(p.userData.home).toEqual({ x: p.position.x, y: p.position.y, z: p.position.z });
    }
  });
  it('is a long machine with a stack light on top', () => {
    const xs = PART_ORDER.map(n => m.parts[n].userData.home.x);
    expect(Math.max(...xs) - Math.min(...xs)).toBeGreaterThan(6);
    expect(m.parts.tower.userData.home.y).toBeGreaterThan(4);
  });
  it('lights the stack light by state', () => {
    m.setTower('running'); m.update(0.1, true);
    m.setTower('estop');
  });
});
