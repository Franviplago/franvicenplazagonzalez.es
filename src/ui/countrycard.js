import { COUNTRY_INFO } from '../data/countries.js';
import { t } from '../i18n/index.js';
import { esc } from './recruiter.js';

export function renderCountryCard(code, lang) {
  const info = COUNTRY_INFO[code]; if (!info) return '';
  let name = code;
  try { name = new Intl.DisplayNames([lang], { type: 'region' }).of(code); } catch (e) { /* old browser */ }
  const clients = info.clients.length
    ? `<p class="cc-label">${esc(t(lang, 'cc_clients'))}</p><div class="chips">${info.clients.map(c => `<span class="chip sealed">${esc(c)}</span>`).join('')}</div>`
    : `<p class="cc-label">${esc(t(lang, 'cc_none'))}</p>`;
  return `<div class="cc-art">${info.icon}</div>
    <div class="cc-body"><p class="cc-name">${esc(name)}</p><p class="cc-landmark">${esc(info.landmark)}</p>${clients}
    <p class="cc-hint">${esc(t(lang, 'cc_hint'))}</p></div>`;
}
