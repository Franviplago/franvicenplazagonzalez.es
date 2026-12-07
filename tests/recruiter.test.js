import { PRIVATE } from './private-terms.js';
import { describe, it, expect } from 'vitest';
import { renderRecruiter } from '../src/ui/recruiter.js';
import { profile } from '../src/data/profile.js';

describe('renderRecruiter', () => {
  const html = renderRecruiter(profile, 'en');
  it('includes contact details', () => {
    expect(html).toContain('franvi@hotmail.com');
    expect(html).toContain(profile.linkedin);
  });
  it('lists every employer', () => {
    for (const org of ['Insece S.L.', 'Romaco Pharmatechnik GmbH', 'ACCIONA', 'SEMI-MAESSA']) expect(html).toContain(org);
  });
  it('shows the master as in progress', () => expect(html).toContain('06/2027'));
  it('is translated', () => {
    expect(renderRecruiter(profile, 'de')).toContain('Erfahrung');
    expect(renderRecruiter(profile, 'es')).toContain('Experiencia');
  });
  it('escapes data values', () => {
    const evil = { ...profile, email: '<img src=x onerror=1>' };
    expect(renderRecruiter(evil, 'en')).not.toContain('<img src=x');
  });
});

import { renderCountries } from '../src/ui/countries.js';
import { createCollection } from '../src/state/collect.js';
describe('country list', () => {
  it('renders every country as a button and seals on click', () => {
    const el = document.createElement('div');
    const col = createCollection(Object.values(profile.countries).flat(), null);
    renderCountries(el, profile.countries, col, 'es', c => col.add(c));
    expect(el.querySelectorAll('button[data-code]').length).toBe(17);
    el.querySelector('[data-code="FJ"]').click();
    expect(col.has('FJ')).toBe(true);
  });
});

describe('recruiter dates', () => {
  it('does not repeat the master end date', () => {
    expect(renderRecruiter(profile, 'es')).not.toContain('06/2027 · 06/2027');
  });
});

describe('complete printable CV', () => {
  const es = renderRecruiter(profile, 'es');
  it('has a photo with alt text', () => {
    expect(es).toMatch(/<img[^>]+src="[^"]*fran-portrait\.jpg"[^>]+alt="Francisco/);
  });
  it('shows location and the website, but never the street or a phone', () => {
    expect(es).toContain('Villarta (Cuenca)');
    expect(es).toContain('franvicenplazagonzalez.es');
    expect(es).not.toMatch(PRIVATE);
  });
  it('has a profile summary', () => expect(es).toContain('rc-summary'));
  it('describes every job, not only the last two', () => {
    for (const j of profile.jobs) expect(es).toContain(`data-job="${j.id}"`);
    expect((es.match(/class="rc-desc"/g) || []).length).toBe(profile.jobs.length);
  });
  it('lists skills, machines and countries with clients', () => {
    expect(es).toContain('Machine Expert');
    expect(es).toContain('HM 750');
    expect(es).toContain('N 960');
    expect(es).toContain('India');
    expect(es).toContain('Ajanta');
    expect(es).toContain('Ferring');
  });
  it('translates the new sections', () => {
    expect(renderRecruiter(profile, 'de')).toContain('Kenntnisse');
    expect(renderRecruiter(profile, 'en')).toContain('Skills');
  });
});
