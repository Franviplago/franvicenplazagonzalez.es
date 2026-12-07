import { describe, it, expect, beforeEach } from 'vitest';
import { initStations } from '../src/ui/stations.js';

const mem = () => { const m = {}; return { getItem: k => m[k] ?? null, setItem: (k, v) => { m[k] = v; } }; };
const tap = el => { el.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, clientX: 0, clientY: 0, button: 0 })); window.dispatchEvent(new PointerEvent('pointerup', { clientX: 0, clientY: 0 })); };

beforeEach(() => {
  if (!window.PointerEvent) window.PointerEvent = class extends MouseEvent {};
  document.body.innerHTML = ['formado', 'llenado', 'sellado'].map(id =>
    `<div class="game" data-game="${id}"></div><div class="ch-body" data-gate="${id}"></div>`).join('');
});

describe('station mini-games', () => {
  it('chapter content stays closed until the game is done', () => {
    initStations(() => 'es', mem());
    expect(document.querySelector('[data-gate="formado"]').classList.contains('open')).toBe(false);
  });
  it('assembling the forming station by tapping opens FORMING', () => {
    initStations(() => 'es', mem());
    const box = document.querySelector('[data-game="formado"]');
    for (const [part, slot] of [['heater', 'top'], ['die', 'mid'], ['servo', 'side'], ['sensor', 'front']]) {
      tap(box.querySelector(`[data-part="${part}"]`));
      box.querySelector(`[data-slot="${slot}"]`).click();
    }
    expect(document.querySelector('[data-gate="formado"]').classList.contains('open')).toBe(true);
  });
  it('a wrong slot does not count', () => {
    initStations(() => 'es', mem());
    const box = document.querySelector('[data-game="formado"]');
    tap(box.querySelector('[data-part="heater"]'));
    box.querySelector('[data-slot="front"]').click();
    expect(box.querySelector('.g-status').textContent).toBe('0/4');
  });
  it('filling all ten cavities opens FILLING', () => {
    initStations(() => 'en', mem());
    const box = document.querySelector('[data-game="llenado"]');
    box.querySelectorAll('.g-cav').forEach(c => c.click());
    expect(document.querySelector('[data-gate="llenado"]').classList.contains('open')).toBe(true);
  });
  it('skip opens the chapter too', () => {
    initStations(() => 'de', mem());
    document.querySelector('[data-game="sellado"] .g-skip').click();
    expect(document.querySelector('[data-gate="sellado"]').classList.contains('open')).toBe(true);
  });
  it('a finished station stays open on reload of the page', () => {
    const s = mem();
    initStations(() => 'es', s);
    document.querySelector('[data-game="llenado"] .g-skip').click();
    document.body.innerHTML = '<div class="game" data-game="llenado"></div><div class="ch-body" data-gate="llenado"></div>';
    initStations(() => 'es', s);
    expect(document.querySelector('[data-gate="llenado"]').classList.contains('open')).toBe(true);
  });
});

import { skipGames } from '../src/ui/stations.js';
describe('games switched off', () => {
  it('removes the mini-games and shows every chapter text straight away', () => {
    document.body.innerHTML = `<div class="game" data-game="formado"></div><div class="ch-body" data-gate="formado">A</div>
      <div class="game" data-game="sellado"></div><div class="ch-body" data-gate="sellado">B</div>`;
    skipGames(document);
    expect(document.querySelectorAll('.game')).toHaveLength(0);
    expect([...document.querySelectorAll('.ch-body')].every(b => b.classList.contains('open'))).toBe(true);
  });
});
