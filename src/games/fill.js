// FILLING: drop a tablet into every cavity of the blister.
export function createFill(n) {
  const got = new Set();
  return {
    total: n,
    get filled() { return got.size; },
    get done() { return got.size === n; },
    has: i => got.has(i),
    fill(i) { if (Number.isInteger(i) && i >= 0 && i < n) got.add(i); return got.size; }
  };
}
