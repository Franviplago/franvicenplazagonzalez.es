import { t } from '../i18n/index.js';

export function initHmiBar(line, getCount, getLang, total = 17) {
  const led = document.getElementById('hmi-led');
  const st = document.getElementById('hmi-state');
  const cnt = document.getElementById('hmi-count');
  const clock = document.getElementById('hmi-clock');
  const render = () => {
    if (st) st.textContent = t(getLang(), 'hmi_' + line.state);
    if (led) led.className = 'led ' + line.state;
    if (cnt) cnt.textContent = `${getCount()}/${total}`;
  };
  line.on(render);
  render();
  if (clock) {
    const tick = () => { clock.textContent = new Date().toLocaleTimeString('de-DE', { hour12: false }); };
    tick();
    setInterval(() => { if (line.state !== 'estop') tick(); }, 1000);
  }
  return { render };
}
