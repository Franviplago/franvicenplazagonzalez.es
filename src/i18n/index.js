import de from './de.js';
import en from './en.js';
import es from './es.js';

export const DICTS = { de, en, es };
export const LANGS = ['de', 'en', 'es'];

const ok = l => (LANGS.includes(l) ? l : null);

export function pickLang({ hash, stored, nav } = {}) {
  return ok((hash || '').replace('#', '')) || ok(stored) || ok((nav || '').slice(0, 2).toLowerCase()) || 'en';
}

export function t(lang, key) {
  return DICTS[lang]?.[key] ?? DICTS.en[key] ?? key;
}

export function applyLang(lang, root = document) {
  const d = DICTS[lang] || DICTS.en;
  root.documentElement && (root.documentElement.lang = lang);
  root.querySelectorAll('[data-i18n]').forEach(el => {
    const v = d[el.dataset.i18n];
    if (v != null) el.textContent = v;
  });
  root.querySelectorAll('[data-i18n-aria]').forEach(el => {
    const v = d[el.dataset.i18nAria];
    if (v != null) el.setAttribute('aria-label', v);
  });
}
