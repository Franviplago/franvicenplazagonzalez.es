import { describe, it, expect, vi, afterEach } from 'vitest';
import { hasWebGL, prefersLight, isLite, initScene } from '../src/scene/renderer.js';
import { createLine } from '../src/state/line.js';

afterEach(() => { document.documentElement.className = ''; vi.restoreAllMocks(); });

describe('scene fallback', () => {
  it('reports no WebGL in a canvas without a context', () => expect(hasWebGL()).toBe(false));
  it('scene falls back without WebGL', () => {
    const c = document.createElement('canvas');
    expect(initScene(c, createLine(), { webgl: false })).toBeNull();
    expect(document.documentElement.classList.contains('no-webgl')).toBe(true);
  });
  it('touch phones still animate, but in lite mode', () => {
    window.matchMedia = q => ({ matches: q.includes('coarse'), addEventListener() {} });
    expect(prefersLight()).toBe(false);
    expect(isLite()).toBe(true);
  });
  it('prefersLight follows reduced motion', () => {
    window.matchMedia = q => ({ matches: q.includes('reduce'), addEventListener() {} });
    expect(prefersLight()).toBe(true);
    window.matchMedia = () => ({ matches: false, addEventListener() {} });
    expect(prefersLight()).toBe(false);
  });
});

