import { PRIVATE } from './private-terms.js';
import { describe, it, expect } from 'vitest';
import { readFileSync, existsSync } from 'node:fs';
import { prerender } from '../src/seo/prerender.js';
import en from '../src/i18n/en.js';

const html = readFileSync('index.html', 'utf8');
const FULL = 'Francisco Vicente Plaza González';

describe('search engine basics', () => {
  it('puts the full name in the title, description and main heading', () => {
    expect(html).toMatch(new RegExp(`<title>${FULL}[^<]*</title>`));
    expect(html).toMatch(new RegExp(`<meta name="description" content="${FULL}`));
    expect(html.replace(/<\/span>\s*<span>/g, ' ')).toMatch(/<h1[^>]*>[\s\S]*Francisco Vicente[\s\S]*Plaza González[\s\S]*<\/h1>/);
  });
  it('declares the canonical URL and a social preview', () => {
    expect(html).toContain('<link rel="canonical" href="https://franvicenplazagonzalez.es/">');
    expect(html).toContain('property="og:image" content="https://franvicenplazagonzalez.es/img/og.jpg"');
    expect(html).toContain('name="twitter:card" content="summary_large_image"');
    expect(existsSync('public/img/og.jpg')).toBe(true);
  });
  it('describes the person in JSON-LD', () => {
    const m = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
    const ld = JSON.parse(m[1]);
    expect(ld['@type']).toBe('Person');
    expect(ld.name).toBe(FULL);
    expect(ld.sameAs).toContain('https://www.linkedin.com/in/francisco-vicente-plaza-gonzalez-13a93b105');
    expect(ld.url).toBe('https://franvicenplazagonzalez.es/');
    expect(JSON.stringify(ld)).not.toMatch(PRIVATE);
  });
  it('ships robots.txt and a sitemap', () => {
    expect(readFileSync('public/robots.txt', 'utf8')).toContain('Sitemap: https://franvicenplazagonzalez.es/sitemap.xml');
    expect(readFileSync('public/sitemap.xml', 'utf8')).toContain('<loc>https://franvicenplazagonzalez.es/</loc>');
  });
});

describe('prerender', () => {
  it('fills translatable elements with real text so crawlers see content without JavaScript', () => {
    const out = prerender('<p class="x" data-i18n="f_p1"></p><button data-i18n="btn_recruiter">old</button>', en);
    expect(out).toContain(`<p class="x" data-i18n="f_p1">${en.f_p1.replace(/&/g, '&amp;')}</p>`);
    expect(out).toContain('>CV in 30 seconds</button>');
  });
  it('escapes text and leaves unknown keys alone', () => {
    expect(prerender('<b data-i18n="zz">keep</b>', en)).toBe('<b data-i18n="zz">keep</b>');
    expect(prerender('<b data-i18n="k"></b>', { k: '<i>&' })).toBe('<b data-i18n="k">&lt;i&gt;&amp;</b>');
  });
});
