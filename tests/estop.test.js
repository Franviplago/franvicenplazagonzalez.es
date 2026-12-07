import { describe, it, expect, beforeEach } from 'vitest';
import { createLine } from '../src/state/line.js';
import { initEstop } from '../src/ui/estop.js';
import { initHmiBar } from '../src/ui/hmibar.js';

beforeEach(() => {
  document.documentElement.className = '';
  document.body.innerHTML = `<button id="estop" aria-pressed="false"></button>
    <div id="estop-overlay" hidden><button id="estop-reset">Reset</button></div>
    <i id="hmi-led"></i><b id="hmi-state"></b><b id="hmi-count"></b><span id="hmi-clock"></span>`;
});

describe('e-stop UI', () => {
  it('latches the page into e-stop and shows the alarm', () => {
    const l = createLine(); l.start(); initEstop(l);
    document.getElementById('estop').click();
    expect(l.state).toBe('estop');
    expect(document.documentElement.classList.contains('is-estop')).toBe(true);
    expect(document.getElementById('estop-overlay').hidden).toBe(false);
    expect(document.getElementById('estop').getAttribute('aria-pressed')).toBe('true');
  });
  it('reset button restores the previous state and hides the alarm', () => {
    const l = createLine(); l.start(); initEstop(l);
    document.getElementById('estop').click();
    document.getElementById('estop-reset').click();
    expect(l.state).toBe('running');
    expect(document.documentElement.classList.contains('is-estop')).toBe(false);
    expect(document.getElementById('estop-overlay').hidden).toBe(true);
  });
  it('focuses the reset button so keyboard users can rearm', () => {
    const l = createLine(); initEstop(l);
    document.getElementById('estop').click();
    expect(document.activeElement.id).toBe('estop-reset');
  });
});

describe('HMI bar', () => {
  it('shows translated state and country count', () => {
    const l = createLine(); let n = 3;
    initHmiBar(l, () => n, () => 'de');
    l.start();
    expect(document.getElementById('hmi-state').textContent).toBe('IN BETRIEB');
    expect(document.getElementById('hmi-count').textContent).toBe('3/17');
    expect(document.getElementById('hmi-led').className).toContain('running');
    l.estop();
    expect(document.getElementById('hmi-state').textContent).toBe('NOT-AUS');
  });
});
