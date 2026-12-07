// SEALING: lay the aluminium lidding foil over the blister, then hold the heated plate.
export function isAligned(foil, blister, tol) {
  return Math.abs(foil.x - blister.x) <= tol && Math.abs(foil.y - blister.y) <= tol &&
    Math.abs(foil.w - blister.w) <= tol && Math.abs(foil.h - blister.h) <= tol;
}

export function createSeal(blister, { tol = 14, holdMs = 800 } = {}) {
  let aligned = false, done = false;
  return {
    get aligned() { return aligned; },
    get done() { return done; },
    drop(foil) { aligned = isAligned(foil, blister, tol); return aligned; },
    press(ms) { if (aligned && ms >= holdMs) done = true; return done; }
  };
}
