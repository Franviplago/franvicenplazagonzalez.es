import { PRIVATE } from './private-terms.js';
import { describe, it, expect } from 'vitest';
import { profile } from '../src/data/profile.js';
import { DICTS } from '../src/i18n/index.js';

describe('profile', () => {
  it('lists 17 countries across four continents', () => {
    const c = profile.countries;
    expect(Object.keys(c)).toEqual(['europe', 'americas', 'asia', 'oceania']);
    expect(Object.values(c).flat()).toHaveLength(17);
  });
  it('never contains private data', () => {
    const all = JSON.stringify(profile) + JSON.stringify(DICTS);
    expect(all).not.toMatch(PRIVATE);
  });
  it('shows the AI master as finishing 06/2027', () => {
    expect(profile.education.find(e => e.id === 'ai-master').to).toBe('06/2027');
  });
  it('has the public contact details', () => {
    expect(profile.email).toBe('franvi@hotmail.com');
    expect(profile.linkedin).toBe('https://www.linkedin.com/in/francisco-vicente-plaza-gonzalez-13a93b105');
  });
});

import { readFileSync } from 'node:fs';
describe('index.html', () => {
  it('never contains private data', () => {
    const html = readFileSync(process.cwd() + '/index.html', 'utf8');
    expect(html).not.toMatch(PRIVATE);
  });
});
