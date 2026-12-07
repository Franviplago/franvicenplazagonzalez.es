// Machine line state: booting → idle/running, with an emergency stop that latches until reset.
export function createLine() {
  const fns = [];
  const line = {
    state: 'booting',
    prev: null,
    on(fn) { fns.push(fn); return () => fns.splice(fns.indexOf(fn), 1); },
    start() { set('running'); },
    stop() { set('idle'); },
    estop() {
      if (line.state === 'estop') return;
      line.prev = line.state;
      set('estop', true);
    },
    reset() {
      if (line.state !== 'estop') return;
      const back = line.prev || 'idle';
      line.prev = null;
      set(back, true);
    }
  };
  function set(next, force = false) {
    if (!force && line.state === 'estop') return;
    if (next === line.state) return;
    const before = line.state;
    line.state = next;
    fns.forEach(fn => fn(next, before));
  }
  return line;
}
