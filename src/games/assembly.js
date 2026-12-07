// FORMING: put each part of the forming station into its slot.
export const FORMING_PARTS = [
  { id: 'heater', slot: 'top', key: 'g1_heater' },
  { id: 'die', slot: 'mid', key: 'g1_die' },
  { id: 'servo', slot: 'side', key: 'g1_servo' },
  { id: 'sensor', slot: 'front', key: 'g1_sensor' }
];

export function createAssembly(parts) {
  const want = new Map(parts.map(p => [p.id, p.slot]));
  const done = new Set();
  return {
    get placed() { return done.size; },
    get done() { return done.size === parts.length; },
    isPlaced: id => done.has(id),
    place(id, slot) {
      if (want.get(id) !== slot) return false;
      done.add(id); return true;
    }
  };
}
