import { t } from '../i18n/index.js';
import { esc } from './recruiter.js';

export function renderCountries(el, countries, collection, lang, onPick) {
  let dn = null;
  try { dn = new Intl.DisplayNames([lang], { type: 'region' }); } catch (e) { /* old browser */ }
  el.innerHTML = Object.entries(countries).map(([ct, codes]) => `
    <div class="ct"><h4>${esc(t(lang, 'ct_' + ct))}</h4><div class="chips">${codes.map(c =>
      `<button class="chip${collection.has(c) ? ' sealed' : ''}" data-code="${esc(c)}" aria-pressed="${collection.has(c)}">${esc(dn ? dn.of(c) : c)}</button>`).join('')}</div></div>`).join('');
  el.querySelectorAll('[data-code]').forEach(b => b.addEventListener('click', () => onPick(b.dataset.code)));
}

export function markSealed(el, code, on = true) {
  const b = el.querySelector(`[data-code="${code}"]`);
  if (b) { b.classList.toggle('sealed', on); b.setAttribute('aria-pressed', String(on)); }
}
