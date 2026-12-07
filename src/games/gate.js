// A station gate: closed until its mini-game is completed or skipped. Remembered for the visit.
export function createGate(id, storage) {
  const key = 'fp-gate-' + id, fns = [];
  let open = false;
  try { open = storage?.getItem(key) === '1'; } catch (e) { /* blocked storage */ }
  const finish = skipped => {
    if (open) return;
    open = true;
    try { storage?.setItem(key, '1'); } catch (e) { /* ignore */ }
    fns.forEach(fn => fn({ skipped }));
  };
  return {
    get open() { return open; },
    on(fn) { fns.push(fn); },
    complete: () => finish(false),
    skip: () => finish(true)
  };
}
