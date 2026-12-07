import { t } from '../i18n/index.js';

export function initFolder(getLang, onOpen) {
  const btn = document.getElementById('folder-btn'), panel = document.getElementById('folder-panel');
  if (!btn || !panel) return;
  const act = btn.querySelector('.folder-act');
  btn.addEventListener('click', () => {
    const open = panel.hidden;
    panel.hidden = !open;
    btn.setAttribute('aria-expanded', String(open));
    if (act) act.textContent = t(getLang(), open ? 'fo_close' : 'fo_open');
    if (open) onOpen?.();
  });
}
