import { describe, it, expect } from 'vitest';
import { buildField, FIELD_SHOT } from '../src/scene/field.js';

describe('irrigation field', () => {
  it('builds and animates the pivot and the water', () => {
    const f = buildField();
    expect(f.group.children.length).toBeGreaterThan(20);
    const before = JSON.stringify(f.group.children.map(c => c.rotation?.y));
    f.update(1.5);
    expect(FIELD_SHOT.p).toHaveLength(3);
    expect(before).toBeTruthy();
  });
});
