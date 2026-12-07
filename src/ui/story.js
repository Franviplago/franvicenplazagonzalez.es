// Animated one-minute story film, with captions in the visitor's language.
const LANGS = { es: 'Español', en: 'English', de: 'Deutsch' };

export function storyMarkup(lang) {
  const tracks = Object.entries(LANGS).map(([l, name]) =>
    `<track kind="subtitles" src="film/story.${l}.vtt" srclang="${l}" label="${name}"${l === lang ? ' default' : ''}>`).join('');
  return `<video class="story-video" controls playsinline preload="metadata" poster="film/poster.jpg" width="1280" height="720">
    <source src="film/story.mp4" type="video/mp4">${tracks}</video>`;
}

export function initStory(getLang, { onOpen = () => {}, onClose = () => {} } = {}) {
  const dlg = document.getElementById('story'), body = document.getElementById('story-body');
  if (!dlg || !body) return;
  const close = () => { body.querySelector('video')?.pause(); dlg.close?.(); };
  const open = () => {
    body.innerHTML = storyMarkup(getLang());
    if (dlg.showModal) dlg.showModal(); else dlg.setAttribute('open', '');
    onOpen();
    const v = body.querySelector('video');
    try { const p = v?.play?.(); p?.catch?.(() => {}); } catch (e) { /* jsdom */ }
  };
  document.querySelectorAll('[data-open-story]').forEach(b => b.addEventListener('click', open));
  document.getElementById('story-close')?.addEventListener('click', close);
  dlg.addEventListener('click', e => { if (e.target === dlg) close(); });
  dlg.addEventListener('close', () => { body.innerHTML = ''; onClose(); });
  return { open, close };
}
