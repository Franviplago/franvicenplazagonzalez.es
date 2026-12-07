export function initEstop(line) {
  const btn = document.getElementById('estop');
  const overlay = document.getElementById('estop-overlay');
  const reset = document.getElementById('estop-reset');
  if (!btn || !overlay || !reset) return;
  btn.addEventListener('click', () => line.estop());
  reset.addEventListener('click', () => line.reset());
  line.on(state => {
    const on = state === 'estop';
    document.documentElement.classList.toggle('is-estop', on);
    overlay.hidden = !on;
    btn.setAttribute('aria-pressed', String(on));
    if (on) reset.focus(); else btn.focus({ preventScroll: true });
  });
}
