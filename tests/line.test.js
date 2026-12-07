import { describe, it, expect, vi } from 'vitest';
import { createLine } from '../src/state/line.js';

describe('line state machine', () => {
  it('boots, starts, e-stops and resets back to running', () => {
    const l = createLine();
    expect(l.state).toBe('booting');
    l.start(); l.estop();
    expect(l.state).toBe('estop');
    l.reset();
    expect(l.state).toBe('running');
  });
  it('e-stop during boot resets to booting', () => {
    const l = createLine(); l.estop(); l.reset();
    expect(l.state).toBe('booting');
  });
  it('second e-stop keeps the original previous state', () => {
    const l = createLine(); l.start(); l.estop(); l.estop(); l.reset();
    expect(l.state).toBe('running');
  });
  it('reset outside e-stop is ignored', () => {
    const l = createLine(); l.start(); l.reset();
    expect(l.state).toBe('running');
  });
  it('start and stop are ignored while in e-stop', () => {
    const l = createLine(); l.estop(); l.start();
    expect(l.state).toBe('estop');
  });
  it('stop goes to idle', () => {
    const l = createLine(); l.start(); l.stop();
    expect(l.state).toBe('idle');
  });
  it('notifies listeners with state and previous', () => {
    const l = createLine(); const fn = vi.fn();
    l.on(fn); l.start(); l.estop();
    expect(fn).toHaveBeenNthCalledWith(1, 'running', 'booting');
    expect(fn).toHaveBeenNthCalledWith(2, 'estop', 'running');
  });
});
