import { t } from '../i18n/index.js';
import { COUNTRY_INFO } from '../data/countries.js';

export const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const regionName = (code, lang) => { try { return new Intl.DisplayNames([lang], { type: 'region' }).of(code); } catch (e) { return code; } };

export function renderRecruiter(p, lang) {
  const T = k => esc(t(lang, k));
  const jobs = p.jobs.map(j => `
    <li data-job="${esc(j.id)}"><span class="rc-when">${esc(j.from)} – ${j.to ? esc(j.to) : T('rc_now')}</span>
      <div><b>${T('jt_' + j.id)}</b><span class="rc-org">${esc(j.org)} · ${esc(j.place)}</span>
      <p class="rc-desc">${T('jd_' + j.id)}</p></div></li>`).join('');
  const edu = p.education.map(e => `
    <li><span class="rc-when">${e.id === 'ai-master' ? T('e_ai_to') : esc(e.from) + ' – ' + esc(e.to)}</span>
      <div><b>${T('e_' + e.id.replace('-master', ''))}</b><span class="rc-org">${esc(e.org)}</span></div></li>`).join('');
  const lv = { native: 'lv_native', fluent: 'lv_fluent', B2: 'lv_b2' };
  const langs = p.languages.map(l => `<li><b>${T('lg_' + l.id)}</b> · ${T(lv[l.level])}</li>`).join('');
  const skills = [['auto', 'automation'], ['hmi', 'hmi'], ['field', 'field'], ['ai', 'ai']]
    .map(([k, s]) => `<li><b>${T('sk_' + k)}</b> ${p.stack[s].map(esc).join(' · ')}</li>`).join('');
  const countries = Object.values(p.countries).flat().map(c => {
    const cl = COUNTRY_INFO[c]?.clients || [];
    return `<li><b>${esc(regionName(c, lang))}</b>${cl.length ? ' · ' + cl.map(esc).join(', ') : ''}</li>`;
  }).join('');
  const web = esc(p.web || ''), webLabel = esc((p.web || '').replace(/^https?:\/\//, ''));
  return `
  <header class="rc-head">
    ${p.photo ? `<img class="rc-photo" src="${esc(p.photo)}" alt="${esc(p.name)}" width="120" height="144">` : ''}
    <div class="rc-id"><h2>${esc(p.name)}</h2><p class="rc-role">${esc(p.roleLine)}</p>
      <ul class="rc-contact">
        <li>${T('rc_loc')}</li>
        <li><a href="mailto:${esc(p.email)}">${esc(p.email)}</a></li>
        ${web ? `<li><a href="${web}">${webLabel}</a></li>` : ''}
        <li><a href="${esc(p.linkedin)}" target="_blank" rel="noopener">LinkedIn</a></li>
      </ul></div>
  </header>
  <section class="rc-summary"><h3>${T('rc_summary')}</h3><p>${T('rc_profile')}</p></section>
  <div class="rc-grid">
    <div>
      <section><h3>${T('rc_exp')}</h3><ul class="rc-list">${jobs}</ul></section>
      <section><h3>${T('rc_edu')}</h3><ul class="rc-list">${edu}</ul></section>
    </div>
    <aside>
      <section><h3>${T('rc_skills')}</h3><ul class="rc-tags">${skills}</ul><p class="rc-cab"><b>${T('sk_cab')}.</b> ${T('cab')}</p></section>
      <section><h3>${T('rc_lang')}</h3><ul class="rc-langs">${langs}</ul></section>
      <section><h3>${T('rc_machines')}</h3><ul class="rc-tags">
        <li><b>${T('rc_blister')}</b> ${p.machines.blister.map(esc).join(' · ')}</li>
        <li><b>${T('rc_sealing')}</b> ${p.machines.sealing.map(esc).join(' · ')}</li></ul></section>
      <section><h3>${T('rc_countries')}</h3><ul class="rc-countries">${countries}</ul></section>
    </aside>
  </div>`;
}

export function initRecruiter(getLang, profile) {
  const dlg = document.getElementById('recruiter');
  const body = document.getElementById('recruiter-body');
  if (!dlg || !body) return;
  const open = () => {
    body.innerHTML = renderRecruiter(profile, getLang());
    if (dlg.showModal) dlg.showModal(); else dlg.setAttribute('open', '');
  };
  document.querySelectorAll('[data-open-recruiter]').forEach(b => b.addEventListener('click', open));
  document.getElementById('recruiter-close')?.addEventListener('click', () => dlg.close?.());
  document.getElementById('recruiter-print')?.addEventListener('click', () => { try { window.print(); } catch (e) { /* sandboxed */ } });
  dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close?.(); });
  return { open };
}
