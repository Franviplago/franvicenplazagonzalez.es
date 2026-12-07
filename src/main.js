import { profile } from './data/profile.js';
import { pickLang, applyLang, t } from './i18n/index.js';
import { initRecruiter, esc } from './ui/recruiter.js';
import { initStory } from './ui/story.js';
import { createLine } from './state/line.js';
import { initEstop } from './ui/estop.js';
import { initHmiBar } from './ui/hmibar.js';
import { initScene, prefersLight, isLite } from './scene/renderer.js';
import { initScroll } from './scene/scroll.js';
import { initGlobe } from './scene/globe.js';
import { initPills } from './scene/pills.js';
import { createCollection } from './state/collect.js';
import { renderCountries, markSealed } from './ui/countries.js';
import { renderCountryCard } from './ui/countrycard.js';
import { initPreloader } from './ui/preloader.js';
import { initFolder } from './ui/folder.js';
import { createAudio } from './audio.js';
import { initStations, skipGames } from './ui/stations.js';
// mini-games are off for now; set to true to bring them back
const GAMES_ON = false;

export const line = createLine();
let countFn = () => 0;
export const setCountSource = fn => { countFn = fn; hmi?.render(); };
let hmi = null;
let scroller = null;
export const light = prefersLight();
export const lite = isLite();
export let scene = null;

let lang = 'en';
const store = {
  get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* private mode */ } }
};
const listeners = [];
export const onLang = fn => listeners.push(fn);
export const getLang = () => lang;

function setLang(l) {
  lang = l;
  applyLang(lang);
  document.querySelectorAll('[data-lang]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
  store.set('fp-lang', lang);
  if (location.hash.slice(1) !== lang) history.replaceState(null, '', '#' + lang);
  renderGauges();
  listeners.forEach(fn => fn(lang));
}

function renderMachines() {
  const chips = list => list.map(m => `<span class="chip">${esc(m)}</span>`).join('');
  document.getElementById('m-blister').innerHTML = chips(profile.machines.blister);
  document.getElementById('m-sealing').innerHTML = chips(profile.machines.sealing);
}

function renderGauges() {
  const s = profile.stack;
  const rows = [['sk_auto', s.automation], ['sk_hmi', s.hmi], ['sk_field', s.field], ['sk_ai', s.ai], ['sk_cab', [t(lang, 'cab')]]];
  document.getElementById('gauges').innerHTML = rows.map(([k, items]) =>
    `<div class="gauge"><b>${esc(t(lang, k))}</b><div class="chips">${items.map(i => `<span class="chip${i.length > 40 ? ' wrap' : ''}">${esc(i)}</span>`).join('')}</div></div>`).join('');
}

function initNav() {
  document.querySelectorAll('[data-go]').forEach(b => b.addEventListener('click', e => {
    e.preventDefault();
    if (scroller) scroller.goTo(b.dataset.go); else document.getElementById(b.dataset.go)?.scrollIntoView({ behavior: 'smooth' });
  }));
  const startBtn = document.getElementById('btn-start');
  startBtn?.addEventListener('click', () => (line.state === 'running' ? line.stop() : line.start()));
  line.on(st => { if (startBtn) startBtn.textContent = t(lang, st === 'running' ? 'btn_stop' : 'btn_start'); });
  document.querySelectorAll('[data-lang]').forEach(b => b.addEventListener('click', () => setLang(b.dataset.lang)));
  addEventListener('hashchange', () => { const h = location.hash.slice(1); if (['de', 'en', 'es'].includes(h) && h !== lang) setLang(h); });
  document.getElementById('btn-copy')?.addEventListener('click', async e => {
    const b = e.currentTarget;
    try { await navigator.clipboard.writeText(profile.email); b.textContent = t(lang, 'copied'); setTimeout(() => (b.textContent = t(lang, 'btn_copy')), 1600); } catch (err) { /* blocked */ }
  });
}

document.documentElement.classList.add('js');
renderMachines();
initEstop(line);
hmi = initHmiBar(line, () => countFn(), getLang);
onLang(() => hmi.render());
initNav();
initRecruiter(getLang, profile);
setLang(pickLang({ hash: location.hash, stored: store.get('fp-lang'), nav: navigator.language }));

const audio = createAudio();
scene = initScene(document.getElementById('gl'), line, { light, lite, onBreak: () => {
  // the visitor "broke" the old machine: shake, red flash, clunk
  const h = document.documentElement; h.classList.remove('broke'); void h.offsetWidth; h.classList.add('broke');
  setTimeout(() => h.classList.remove('broke'), 900);
  [0, 120, 260].forEach(t => setTimeout(() => audio.clack(), t));
} });
if (location.search.includes('debug')) window.__scene = scene;
scroller = initScroll(scene, { light, lite, onProgress: p => { audio.setProgress(p); scene?.setProgress(p); } });
const sndBtn = document.getElementById('btn-sound');
const syncSnd = () => { if (sndBtn) { sndBtn.textContent = audio.enabled ? 'SOUND ON' : 'SOUND OFF'; sndBtn.setAttribute('aria-pressed', String(audio.enabled)); } };
sndBtn?.addEventListener('click', () => { if (audio.enabled) audio.disable(); else { audio.enable(); audio.music(line.state === 'running'); } syncSnd(); });
line.on(st => { audio.music(st === 'running', st === 'estop'); if (st === 'estop') audio.alarm(); });
initFolder(getLang, () => audio.clack());
initStory(getLang, { onOpen: () => audio.music(false, true), onClose: () => audio.music(line.state === 'running') });
initPreloader(line, getLang, sound => {
  if (sound) audio.enable();
  syncSnd();
  if (scene) scene.assemble({ instant: light }).eventCallback('onComplete', () => line.start());
  else line.stop();
});

// countries: collection + DOM list + globe
const safeStore = { getItem: k => store.get(k), setItem: (k, v) => store.set(k, v) };
const collection = createCollection(Object.values(profile.countries).flat(), safeStore);
const listEl = document.getElementById('country-list');
const sealCount = document.getElementById('seal-count');
let globe = null;
const cardEl = document.getElementById('country-card');
let shown = null;
const showCard = code => { shown = code; cardEl.innerHTML = code ? renderCountryCard(code, lang) : ''; cardEl.classList.toggle('on', !!code); if (code) { cardEl.classList.remove('pop'); void cardEl.offsetWidth; cardEl.classList.add('pop'); } };
const pick = code => { const on = collection.toggle(code); globe?.focus(code); showCard(on ? code : null); };
const drawList = () => renderCountries(listEl, profile.countries, collection, lang, pick);
collection.on((code, n, on) => { audio.clack(); markSealed(listEl, code, on !== false); sealCount.textContent = collection.count; hmi.render(); });
sealCount.textContent = collection.count;
setCountSource(() => collection.count);
onLang(() => { drawList(); if (shown) showCard(shown); }); drawList();
if (scene) {
  globe = initGlobe(document.getElementById('globe'), profile.geo, collection, { light, onPick: pick });
  const pills = initPills(document.getElementById('hero-pills'), 'F.PLAZA', { light });
  line.on(st => { globe?.setPaused(st === 'estop'); pills?.setPaused(st === 'estop'); });
}

// station mini-games gate each chapter
const session = { getItem: k => { try { return sessionStorage.getItem(k); } catch (e) { return null; } }, setItem: (k, v) => { try { sessionStorage.setItem(k, v); } catch (e) { /* ignore */ } } };
if (GAMES_ON) {
  const stations = initStations(getLang, session, { onDone: () => { audio.clack(); setTimeout(() => scroller?.refresh(), 750); } });
  onLang(() => stations.rerender());
} else skipGames(document);
