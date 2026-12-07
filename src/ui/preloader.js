const LOG = {
  en: ['> POWER ON · 24 V DC OK', '> LOADING F.PLAZA PLC PROGRAM v2026', '> CHECKING SAFETY CIRCUIT · E-STOP OK', '> SERVO AXES 1–6 · REFERENCED', '> HMI CONNECTED · zenon RUNTIME', '> LANGUAGES ES / DE / EN · OK'],
  de: ['> NETZ EIN · 24 V DC OK', '> LADE F.PLAZA SPS-PROGRAMM v2026', '> PRÜFE SICHERHEITSKREIS · NOT-AUS OK', '> SERVOACHSEN 1–6 · REFERENZIERT', '> HMI VERBUNDEN · zenon RUNTIME', '> SPRACHEN ES / DE / EN · OK'],
  es: ['> ALIMENTACIÓN · 24 V DC OK', '> CARGANDO PROGRAMA PLC F.PLAZA v2026', '> COMPROBANDO CIRCUITO DE SEGURIDAD · SETA OK', '> EJES SERVO 1–6 · REFERENCIADOS', '> HMI CONECTADA · RUNTIME zenon', '> IDIOMAS ES / DE / EN · OK']
};

export function bootLines(lang) {
  const l = LOG[lang] || LOG.en;
  return [...l, `> ${lang === 'de' ? 'BEREIT' : lang === 'es' ? 'LISTO' : 'READY'} · 100%`];
}

export function initPreloader(line, getLang, onEnter, { fast = false } = {}) {
  const root = document.getElementById('preloader');
  if (!root) { onEnter(false); return; }
  const log = document.getElementById('pl-log'), pct = document.getElementById('pl-pct'), bar = document.getElementById('pl-bar'), enter = document.getElementById('pl-enter');
  const lines = bootLines(getLang());
  let i = 0;
  const step = () => {
    if (i < lines.length) {
      log.textContent += (i ? '\n' : '') + lines[i];
      const p = Math.round(((i + 1) / lines.length) * 100);
      if (pct) pct.textContent = p + '%';
      if (bar) bar.style.width = p + '%';
      i++;
      setTimeout(step, fast ? 0 : 260 + Math.random() * 220);
    } else {
      enter.hidden = false;
      document.getElementById('enter-sound')?.focus();
    }
  };
  step();
  const go = sound => {
    root.classList.add('done');
    root.setAttribute('aria-hidden', 'true');
    setTimeout(() => root.remove(), 900);
    onEnter(sound);
  };
  document.getElementById('enter-sound')?.addEventListener('click', () => go(true));
  document.getElementById('enter-mute')?.addEventListener('click', () => go(false));
}
