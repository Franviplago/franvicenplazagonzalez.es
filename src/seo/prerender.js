// Build-time prerender: writes the default-language text into every [data-i18n] element,
// so search engines and link previews see real content before any JavaScript runs.
const escapeHtml = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export function prerender(html, dict) {
  return html.replace(/(<([a-z][a-z0-9]*)\b[^>]*\bdata-i18n="([^"]+)"[^>]*>)([^<]*)(<\/\2>)/g,
    (m, open, tag, key, inner, close) => (key in dict ? open + escapeHtml(dict[key]) + close : m));
}

export function prerenderPlugin(dict) {
  return { name: 'prerender-i18n', transformIndexHtml: html => prerender(html, dict) };
}
