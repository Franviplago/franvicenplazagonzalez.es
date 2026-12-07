import { t } from '../i18n/index.js';
import { esc } from './recruiter.js';
import { createGate } from '../games/gate.js';
import { createAssembly, FORMING_PARTS } from '../games/assembly.js';
import { createFill } from '../games/fill.js';
import { createSeal } from '../games/seal.js';

const CAVITIES = 10;

// Pointer drag helper: drags a floating ghost of `el`, calls onDrop(x, y) where it was released.
function draggable(el, onDrop, onTap) {
  el.addEventListener('pointerdown', e => {
    if (e.button !== undefined && e.button !== 0) return;
    const sx = e.clientX, sy = e.clientY;
    let ghost = null, moved = false;
    const move = ev => {
      if (!moved && Math.hypot(ev.clientX - sx, ev.clientY - sy) < 6) return;
      if (!moved) {
        moved = true;
        const r = el.getBoundingClientRect();
        ghost = el.cloneNode(true); ghost.classList.add('g-ghost');
        Object.assign(ghost.style, { width: r.width + 'px', height: r.height + 'px' });
        document.body.appendChild(ghost);
      }
      ghost.style.transform = `translate(${ev.clientX - 30}px, ${ev.clientY - 20}px)`;
      ev.preventDefault();
    };
    const up = ev => {
      removeEventListener('pointermove', move); removeEventListener('pointerup', up);
      if (ghost) ghost.remove();
      if (moved) onDrop(ev.clientX, ev.clientY); else onTap?.();
    };
    addEventListener('pointermove', move, { passive: false }); addEventListener('pointerup', up);
  });
}
const under = (x, y, sel) => document.elementsFromPoint?.(x, y).find(n => n.matches?.(sel)) || null;
const shake = el => { el.classList.remove('shake'); void el.offsetWidth; el.classList.add('shake'); };

function frame(id, lang, title, help) {
  return `<div class="g-head"><p class="mono g-tag">STATION · ${esc(id.toUpperCase())}</p>
    <h3>${esc(t(lang, title))}</h3><p class="muted">${esc(t(lang, help))}</p></div>
    <div class="g-stage"></div>
    <div class="g-foot"><span class="g-status mono"></span>
      <button class="btn ghost small g-skip">${esc(t(lang, 'g_skip'))}</button>
      <button class="btn small g-next" hidden>${esc(t(lang, 'g_done'))}</button></div>`;
}

function formingGame(stage, lang, done) {
  const a = createAssembly(FORMING_PARTS);
  stage.innerHTML = `<div class="g-forming">
    <div class="g-station">
      <div class="g-frame"></div>
      ${FORMING_PARTS.map(p => `<button class="g-slot slot-${p.slot}" data-slot="${p.slot}" aria-label="${esc(t(lang, p.key))}"><span>${esc(t(lang, p.key))}</span></button>`).join('')}
      <div class="g-web"></div>
    </div>
    <div class="g-tray">${FORMING_PARTS.map(p => `<button class="g-part part-${p.id}" data-part="${p.id}"><i></i>${esc(t(lang, p.key))}</button>`).join('')}</div>
  </div>`;
  let selected = null;
  const tryPlace = (id, slotEl) => {
    if (!slotEl) return;
    if (a.place(id, slotEl.dataset.slot)) {
      slotEl.classList.add('filled', 'fill-' + id);
      stage.querySelector(`[data-part="${id}"]`).classList.add('used');
      selected = null; stage.querySelectorAll('.g-part').forEach(b => b.classList.remove('sel'));
      progress();
      if (a.done) { stage.querySelector('.g-station').classList.add('running'); done(); }
    } else shake(slotEl);
  };
  const progress = () => stage.closest('.game').querySelector('.g-status').textContent = `${a.placed}/${FORMING_PARTS.length}`;
  stage.querySelectorAll('.g-part').forEach(b => draggable(b,
    (x, y) => tryPlace(b.dataset.part, under(x, y, '.g-slot')),
    () => { selected = b.dataset.part; stage.querySelectorAll('.g-part').forEach(o => o.classList.toggle('sel', o === b)); }));
  stage.querySelectorAll('.g-slot').forEach(s => s.addEventListener('click', () => selected && tryPlace(selected, s)));
  progress();
}

function fillingGame(stage, lang, done) {
  const f = createFill(CAVITIES);
  stage.innerHTML = `<div class="g-filling">
    <div class="g-hopper" aria-hidden="true">${Array.from({ length: 6 }, () => '<i class="g-pill src"></i>').join('')}</div>
    <div class="g-blister">${Array.from({ length: CAVITIES }, (_, i) => `<button class="g-cav" data-i="${i}" aria-label="${i + 1}"></button>`).join('')}</div>
  </div>`;
  const progress = () => stage.closest('.game').querySelector('.g-status').textContent = `${f.filled}/${CAVITIES}`;
  const fillCav = el => {
    if (!el || el.classList.contains('full')) return;
    f.fill(Number(el.dataset.i)); el.classList.add('full'); progress();
    if (f.done) { stage.querySelector('.g-blister').classList.add('ok'); done(); }
  };
  stage.querySelectorAll('.g-cav').forEach(c => c.addEventListener('click', () => fillCav(c)));
  stage.querySelectorAll('.g-pill.src').forEach(p => draggable(p, (x, y) => fillCav(under(x, y, '.g-cav'))));
  progress();
}

function sealingGame(stage, lang, done) {
  stage.innerHTML = `<div class="g-sealing">
    <div class="g-seal-bed"><div class="g-blister filled">${Array.from({ length: CAVITIES }, () => '<span class="g-cav full"></span>').join('')}</div></div>
    <div class="g-side">
      <button class="g-foil" aria-label="${esc(t(lang, 'g_place'))}"><span>${esc(t(lang, 'g_foil'))}</span></button>
      <button class="btn g-press" disabled><span class="g-press-bar"></span><b>${esc(t(lang, 'g_press'))}</b></button>
    </div>
  </div>`;
  const bed = stage.querySelector('.g-blister'), foil = stage.querySelector('.g-foil'), press = stage.querySelector('.g-press'), bar = press.querySelector('.g-press-bar');
  const r0 = () => { const r = bed.getBoundingClientRect(); return { x: r.left, y: r.top, w: r.width, h: r.height }; };
  const seal = { s: null };
  const lay = () => {
    seal.s = createSeal(r0(), { tol: 1, holdMs: 800 });
    seal.s.drop(r0());
    bed.classList.add('lidded'); foil.classList.add('used'); press.disabled = false; press.focus();
  };
  draggable(foil, (x, y) => {
    const r = bed.getBoundingClientRect();
    // generous target: anywhere over the blister counts as laying the foil on it
    if (x >= r.left - 20 && x <= r.right + 20 && y >= r.top - 20 && y <= r.bottom + 20) lay(); else shake(foil);
  }, lay);
  let start = 0, raf = 0;
  const tick = () => {
    const ms = performance.now() - start;
    bar.style.width = Math.min(100, (ms / 800) * 100) + '%';
    if (seal.s.press(ms)) { cancelAnimationFrame(raf); bed.classList.add('sealed'); press.disabled = true; done(); return; }
    raf = requestAnimationFrame(tick);
  };
  const down = e => { if (press.disabled || !seal.s) return; e.preventDefault(); start = performance.now(); raf = requestAnimationFrame(tick); };
  const upEv = () => { cancelAnimationFrame(raf); if (!seal.s?.done) bar.style.width = '0'; };
  press.addEventListener('pointerdown', down); addEventListener('pointerup', upEv);
  press.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && !e.repeat) down(e); });
  press.addEventListener('keyup', upEv);
}

const GAMES = { formado: ['g_title1', 'g_help1', 'g_ok1', formingGame], llenado: ['g_title2', 'g_help2', 'g_ok2', fillingGame], sellado: ['g_title3', 'g_help3', 'g_ok3', sealingGame] };

export function initStations(getLang, storage, { onDone } = {}) {
  const gates = {};
  document.querySelectorAll('.game[data-game]').forEach(box => {
    const id = box.dataset.game, [title, help, ok, game] = GAMES[id];
    const body = document.querySelector(`.ch-body[data-gate="${id}"]`);
    const gate = createGate(id, storage); gates[id] = gate;
    const reveal = () => { body?.classList.add('open'); box.classList.add('done'); };
    const render = () => {
      const lang = getLang();
      box.innerHTML = frame(id, lang, title, help);
      if (gate.open) { reveal(); box.querySelector('.g-status').textContent = t(lang, ok); box.querySelector('.g-skip').hidden = true; box.classList.add('collapsed'); return; }
      game(box.querySelector('.g-stage'), lang, () => gate.complete());
      box.querySelector('.g-skip').addEventListener('click', () => gate.skip());
    };
    gate.on(({ skipped }) => {
      reveal();
      const lang = getLang();
      box.querySelector('.g-status').textContent = skipped ? '' : t(lang, ok);
      box.querySelector('.g-skip').hidden = true;
      const next = box.querySelector('.g-next'); next.hidden = false;
      next.addEventListener('click', () => body?.scrollIntoView({ behavior: 'smooth', block: 'start' }), { once: true });
      if (skipped) box.classList.add('collapsed');
      onDone?.(id, skipped);
    });
    render();
    box._render = render;
  });
  return { gates, rerender: () => document.querySelectorAll('.game[data-game]').forEach(b => b._render?.()) };
}

// Mini-games switched off: drop them and open every chapter body.
export function skipGames(root = document) {
  root.querySelectorAll('.game').forEach(g => g.remove());
  root.querySelectorAll('.ch-body').forEach(b => b.classList.add('open'));
}
