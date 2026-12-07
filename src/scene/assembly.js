// Scroll-driven assembly: pieces fly in from the sides of the page and dock into the machine.
export const EXPLODE = { start: 0.008, end: 0.07 };
export const ASSEMBLY = { start: 0.08, end: 0.74 };
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
export const easeOut = k => 1 - Math.pow(1 - k, 3);

// 0..1 progress of part i of n for a page scroll progress p; windows overlap so several pieces fly at once
export function partProgress(p, i, n, { start = ASSEMBLY.start, end = ASSEMBLY.end, overlap = 4 } = {}) {
  if (p >= end) return 1;
  if (p <= start) return 0;
  const span = end - start, w = span * Math.min(1, overlap / (n + overlap - 1));
  const a = start + (n > 1 ? i * (span - w) / (n - 1) : 0);
  return clamp((p - a) / w);
}

export const rnd = s => { const x = Math.sin(s * 78.233 + 12.9898) * 43758.5453; return x - Math.floor(x); };
// where a piece comes from: hidden beyond the left (even) or right (odd) edge of the screen, turned
export function fromFor(home, i) {
  const side = i % 2 ? 1 : -1;
  return {
    x: side * (13 + rnd(i) * 4),
    y: Math.max(0.8, home.y + (rnd(i + 7) - 0.4) * 4),
    z: home.z + 0.5 + rnd(i + 3) * 2,
    rx: (rnd(i + 11) - 0.5) * 5, ry: side * (1.5 + rnd(i + 13) * 2), rz: (rnd(i + 17) - 0.5) * 4
  };
}

// pose along a gentle arc; lands exactly at home with no rotation
export function flyPose(k, home, from) {
  if (k >= 1) return { x: home.x, y: home.y, z: home.z, rx: 0, ry: 0, rz: 0 };
  const e = easeOut(clamp(k)), lift = Math.sin(e * Math.PI) * 1.2;
  const l = (a, b) => a + (b - a) * e;
  return { x: l(from.x, home.x), y: l(from.y, home.y) + lift, z: l(from.z, home.z), rx: l(from.rx, 0), ry: l(from.ry, 0), rz: l(from.rz, 0) };
}

// the final jump from the factory to the irrigation field
export function jumpState(k) {
  const x = clamp(k);
  return { machine: x < 0.5, field: x > 0.5, flash: Math.round((1 - Math.abs(2 * x - 1)) * 1000) / 1000 };
}

// the old machine blowing apart at the first scroll
export const explodeProgress = p => clamp((p - EXPLODE.start) / (EXPLODE.end - EXPLODE.start));
const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
export function burstPose(e, home, i, centre = { x: 0, y: 2, z: 0 }) {
  if (e <= 0) return { x: home.x, y: home.y, z: home.z, rx: 0, ry: 0, rz: 0, s: 1 };
  let dx = home.x - centre.x, dy = home.y - centre.y + 0.6, dz = home.z - centre.z + 0.8;
  const len = Math.hypot(dx, dy, dz) || 1; dx /= len; dy /= len; dz /= len;
  const d = Math.pow(e, 0.55) * (6 + rnd(i + 21) * 6), spin = e * (3 + rnd(i + 5) * 6);
  return {
    x: home.x + dx * d, y: home.y + dy * d + Math.sin(e * Math.PI) * 1.5, z: home.z + dz * d,
    rx: spin * (rnd(i + 1) - 0.5) * 2, ry: spin * (rnd(i + 2) - 0.5) * 2, rz: spin * (rnd(i + 3) - 0.5) * 2,
    s: e >= 1 ? 0 : 1 - smooth(0.55, 1, e)
  };
}
// the new machine's pieces grow out of the blast while the old ones vanish
export const emerge = e => (e >= 1 ? 1 : smooth(0.45, 0.95, e));
