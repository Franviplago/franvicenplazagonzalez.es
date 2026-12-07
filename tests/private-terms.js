import { existsSync, readFileSync } from 'node:fs';
// Terms that must never appear on the site. Generic ones live here; personal ones (address, birth year,
// employment details) are kept in tests/.private-terms (one per line, not committed) so the source can be shared.
const local = new URL('./.private-terms', import.meta.url);
const personal = existsSync(local) ? readFileSync(local, 'utf8').split('\n').map(s => s.trim()).filter(Boolean) : [];
const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
export const PRIVATE = new RegExp(['\\+34', '\\+49', 'humilde', ...personal.map(esc)].join('|'), 'i');
