import { describe, it, expect } from 'vitest';
import { pickLang, DICTS } from '../src/i18n/index.js';

describe('pickLang', () => {
  it('uses the hash first', () => expect(pickLang({ hash: '#de', stored: 'es', nav: 'en-US' })).toBe('de'));
  it('falls back to EN for unknown hash and unsupported browser language', () =>
    expect(pickLang({ hash: '#xx', stored: null, nav: 'fr-FR' })).toBe('en'));
  it('uses the stored choice before the browser', () => expect(pickLang({ stored: 'es', nav: 'de-DE' })).toBe('es'));
  it('reads the browser prefix', () => expect(pickLang({ nav: 'de-CH' })).toBe('de'));
  it('survives no input at all', () => expect(pickLang({})).toBe('en'));
});

describe('dictionaries', () => {
  it('have identical keys in de, en and es', () => {
    const en = Object.keys(DICTS.en).sort();
    expect(Object.keys(DICTS.de).sort()).toEqual(en);
    expect(Object.keys(DICTS.es).sort()).toEqual(en);
  });
  it('have no empty values', () => {
    for (const l of ['de', 'en', 'es']) for (const [k, v] of Object.entries(DICTS[l])) expect(v, `${l}.${k}`).toBeTruthy();
  });
  it('chapter titles are only the station names', () => {
    expect([DICTS.es.ch1, DICTS.es.ch2, DICTS.es.ch3]).toEqual(['FORMADO', 'LLENADO', 'SELLADO']);
    expect([DICTS.de.ch1, DICTS.de.ch2, DICTS.de.ch3]).toEqual(['FORMEN', 'FÜLLEN', 'SIEGELN']);
    expect([DICTS.en.ch1, DICTS.en.ch2, DICTS.en.ch3]).toEqual(['FORMING', 'FILLING', 'SEALING']);
  });
});

describe('tone of the FORMING chapter', () => {
  it('suggests adaptability without stressing humble origins', () => {
    const all = ['de', 'en', 'es'].map(l => DICTS[l].f_p1 + DICTS[l].f_p2 + DICTS[l].f_p3).join(' ');
    expect(all).not.toMatch(/nada a favor|nadie te abre|nothing was ever|nobody clears|nie etwas geschenkt|niemand den Weg|humilde|humble/i);
    expect(DICTS.es.f_p3).toMatch(/adapto/);
  });
});
