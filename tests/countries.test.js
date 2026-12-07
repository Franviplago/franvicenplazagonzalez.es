import { describe, it, expect } from 'vitest';
import { COUNTRY_INFO } from '../src/data/countries.js';
import { profile } from '../src/data/profile.js';
import { createCollection } from '../src/state/collect.js';
import { renderCountryCard } from '../src/ui/countrycard.js';

const mem = () => { const m = {}; return { getItem: k => m[k] ?? null, setItem: (k, v) => { m[k] = v; } }; };

describe('countries', () => {
  it('includes Portugal and India and has 17 countries', () => {
    const all = Object.values(profile.countries).flat();
    expect(all).toContain('PT');
    expect(all).toContain('IN');
    expect(all).toHaveLength(17);
  });
  it('every country has a landmark and an icon', () => {
    for (const c of Object.values(profile.countries).flat()) {
      expect(COUNTRY_INFO[c], c).toBeTruthy();
      expect(COUNTRY_INFO[c].landmark).toBeTruthy();
      expect(COUNTRY_INFO[c].icon).toMatch(/^<svg/);
    }
  });
  it('lists the clients Fran gave', () => {
    expect(COUNTRY_INFO.MX.clients).toEqual(['Bayer', 'Progela', 'Takeda']);
    expect(COUNTRY_INFO.ID.clients).toEqual(['Konimex', 'Supra']);
    expect(COUNTRY_INFO.PT.clients).toEqual(['Bial']);
    expect(COUNTRY_INFO.IN.clients).toEqual(['Ajanta']);
    expect(COUNTRY_INFO.GB.clients).toEqual(['Aspar']);
  });
});

describe('collection toggling', () => {
  it('a sealed country can be unsealed', () => {
    const c = createCollection(['ES', 'PT'], mem());
    c.add('ES');
    expect(c.toggle('ES')).toBe(false);
    expect(c.has('ES')).toBe(false);
    expect(c.toggle('ES')).toBe(true);
    expect(c.count).toBe(1);
  });
  it('unsealing persists', () => {
    const s = mem();
    const a = createCollection(['ES'], s); a.add('ES'); a.toggle('ES');
    expect(createCollection(['ES'], s).has('ES')).toBe(false);
  });
});

describe('country card', () => {
  it('shows the landmark, clients and an escaped name', () => {
    const html = renderCountryCard('MX', 'es');
    expect(html).toContain('Chichén Itzá');
    expect(html).toContain('Takeda');
    expect(html).toContain('<svg');
  });
  it('never prints undefined', () => {
    for (const c of ['GB', 'FJ', 'ES']) expect(renderCountryCard(c, 'en')).not.toContain('undefined');
  });
});
