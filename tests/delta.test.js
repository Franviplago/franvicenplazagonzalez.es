import { describe, it, expect } from 'vitest';
import { deltaIK, DELTA, deltaPose, pickPlacePath } from '../src/scene/delta.js';
import { buildHM, HM_PARTS } from '../src/scene/hm.js';

describe('delta robot kinematics', () => {
  it('reaches the pick and place points of its cycle', () => {
    for (let t = 0; t < 1; t += 0.05) {
      const p = pickPlacePath(t);
      expect(deltaIK(p.x, p.y, p.z), `t=${t.toFixed(2)}`).not.toBeNull();
    }
  });
  it('refuses points outside the workspace', () => expect(deltaIK(0, 0, -10)).toBeNull());
  it('keeps every forearm at its real length', () => {
    const pose = deltaPose(0.15, -0.2, -1.2);
    for (const arm of pose.arms) {
      const d = Math.hypot(arm.elbow[0] - arm.wrist[0], arm.elbow[1] - arm.wrist[1], arm.elbow[2] - arm.wrist[2]);
      expect(d).toBeCloseTo(DELTA.re, 3);
    }
  });
});

describe('HM strip sealing machine', () => {
  it('has the parts seen in the photo', () => {
    const names = []; buildHM().traverse(o => o.name && names.push(o.name));
    for (const p of HM_PARTS) expect(names).toContain(p);
  });
});
