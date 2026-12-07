const KEY = 'fp-countries';

export function createCollection(codes, storage) {
  const valid = new Set(codes);
  const got = new Set();
  const fns = [];
  try {
    const saved = JSON.parse(storage?.getItem(KEY) || '[]');
    if (Array.isArray(saved)) saved.forEach(c => valid.has(c) && got.add(c));
  } catch (e) { /* ignore corrupted or blocked storage */ }
  const save = () => { try { storage?.setItem(KEY, JSON.stringify([...got])); } catch (e) { /* ignore */ } };
  const c = {
    get count() { return got.size; },
    total: valid.size,
    has: code => got.has(code),
    on(fn) { fns.push(fn); },
    remove(code) {
      if (!got.has(code)) return got.size;
      got.delete(code); save();
      fns.forEach(fn => fn(code, got.size, false));
      return got.size;
    },
    toggle(code) {
      if (!valid.has(code)) return false;
      if (got.has(code)) { c.remove(code); return false; }
      c.add(code); return true;
    },
    add(code) {
      if (!valid.has(code) || got.has(code)) return got.size;
      got.add(code);
      save();
      fns.forEach(fn => fn(code, got.size, true));
      return got.size;
    }
  };
  return c;
}
