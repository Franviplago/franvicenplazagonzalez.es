import * as THREE from 'three';
import gsap from 'gsap';

export const ASSEMBLY_ORDER = ['base', 'frame', 'cabinet', 'forming', 'hopper', 'sealing', 'punch', 'doors', 'hmi', 'tower'];
// x positions of the stations along the line (machine runs left → right)
export const ST = { roll: -5.6, forming: -3.2, hopper: -0.9, sealing: 1.4, punch: 3.2, out: 5.2 };
export const TABLE_Y = 2.6;

export const MAT = {
  steel: new THREE.MeshStandardMaterial({ color: 0x9aa1a9, metalness: 0.9, roughness: 0.3 }),
  brushed: new THREE.MeshStandardMaterial({ color: 0x7f868e, metalness: 0.9, roughness: 0.42 }),
  dark: new THREE.MeshStandardMaterial({ color: 0x1c1f23, metalness: 0.4, roughness: 0.6 }),
  black: new THREE.MeshStandardMaterial({ color: 0x0d0e10, metalness: 0.2, roughness: 0.7 }),
  orange: new THREE.MeshStandardMaterial({ color: 0xff4f00, emissive: 0xff4f00, emissiveIntensity: 0.35, roughness: 0.4 }),
  glass: new THREE.MeshStandardMaterial({ color: 0xcfe9ff, metalness: 0, roughness: 0.05, transparent: true, opacity: 0.07, depthWrite: false, side: THREE.DoubleSide }),
  green: new THREE.MeshStandardMaterial({ color: 0x1f8f3a, roughness: 0.5 }),
  rubber: new THREE.MeshStandardMaterial({ color: 0x15161a, roughness: 0.9 })
};

const box = (w, h, d, mat, x = 0, y = 0, z = 0) => {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
  m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true; return m;
};
const cyl = (r, h, mat, x = 0, y = 0, z = 0, seg = 32, open = false) => {
  const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, seg, 1, open), mat);
  m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true; return m;
};
const group = (name, ...kids) => { const g = new THREE.Group(); g.name = name; kids.forEach(k => g.add(k)); return g; };

function hmiTexture() {
  const c = document.createElement('canvas'); c.width = 512; c.height = 320;
  const x = c.getContext && c.getContext('2d');
  if (!x) return null;
  x.fillStyle = '#0d1a14'; x.fillRect(0, 0, 512, 320);
  x.fillStyle = '#ff4f00'; x.fillRect(0, 0, 512, 44);
  x.fillStyle = '#0c0d0f'; x.font = 'bold 26px monospace'; x.fillText('F.PLAZA · LINE 01', 14, 31);
  x.fillStyle = '#9fe3c0'; x.font = '22px monospace';
  ['FORMING   OK', 'FILLING   OK', 'SEALING   OK', 'COUNTRIES 15', 'STATUS    AVAILABLE'].forEach((l, i) => x.fillText(l, 18, 90 + i * 42));
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; return tex;
}

export function buildMachine() {
  const root = new THREE.Group(); root.name = 'machine';
  const L = 10.4, D = 1.9;

  // base: plinth + levelling feet
  const base = group('base', box(L, 0.35, D, MAT.dark, 0, 0.42, 0));
  for (const x of [-4.8, -1.6, 1.6, 4.8]) for (const z of [-0.75, 0.75]) {
    base.add(cyl(0.05, 0.3, MAT.steel, x, 0.15, z, 12), cyl(0.16, 0.05, MAT.rubber, x, 0.02, z, 20));
  }
  // frame: stainless lower body with door seams and the green model band
  const frame = group('frame', box(L, 2.0, D, MAT.steel, 0, 1.6, 0), box(L + 0.1, 0.06, D + 0.1, MAT.brushed, 0, TABLE_Y, 0));
  for (const x of [-3.5, -1.2, 1.2, 3.5]) frame.add(box(0.025, 1.8, 0.02, MAT.dark, x, 1.6, D / 2 + 0.005));
  frame.add(box(1.6, 0.18, 0.02, MAT.green, 3.9, 0.95, D / 2 + 0.01));
  // electrical cabinet at the far end
  const cabinet = group('cabinet', box(1.3, 3.9, 1.6, MAT.dark, 5.9, 2.35, 0));
  for (let i = 0; i < 6; i++) cabinet.add(box(0.9, 0.04, 0.02, MAT.black, 5.9, 1.0 + i * 0.12, 0.81));
  cabinet.add(box(0.06, 0.4, 0.04, MAT.steel, 5.35, 2.6, 0.82));
  // forming station: heater plates + moving tool
  const formTool = group('formTool', box(1.4, 0.5, 1.1, MAT.brushed, 0, 0, 0), box(1.3, 0.08, 1.0, MAT.orange, 0, -0.29, 0));
  formTool.position.set(ST.forming, TABLE_Y + 0.75, 0);
  const forming = group('forming', box(1.7, 1.4, 0.25, MAT.steel, ST.forming, TABLE_Y + 0.7, -0.75), box(0.12, 1.4, 0.12, MAT.steel, ST.forming - 0.7, TABLE_Y + 0.7, 0.5), box(0.12, 1.4, 0.12, MAT.steel, ST.forming + 0.7, TABLE_Y + 0.7, 0.5), formTool);
  // filling: round stainless hopper bowl on a column
  const bowl = cyl(0.85, 0.55, MAT.steel, 0, 0, 0, 48, true);
  const bowlFloor = cyl(0.84, 0.04, MAT.brushed, 0, -0.25, 0, 48);
  const bowlG = group('bowl', bowl, bowlFloor); bowlG.position.set(ST.hopper, TABLE_Y + 1.9, -0.2);
  const hopper = group('hopper', bowlG, cyl(0.12, 1.2, MAT.steel, ST.hopper, TABLE_Y + 1.0, -0.2, 16), box(0.9, 0.12, 0.7, MAT.brushed, ST.hopper, TABLE_Y + 0.25, 0));
  // sealing: big heated roller + counter roller
  const rollA = cyl(0.55, 1.3, MAT.brushed, 0, 0, 0, 40); rollA.rotation.x = Math.PI / 2; rollA.name = 'rollA';
  const rollB = cyl(0.3, 1.3, MAT.steel, 0, 0, 0, 32); rollB.rotation.x = Math.PI / 2; rollB.name = 'rollB';
  const rA = group('rollAG', rollA); rA.position.set(ST.sealing, TABLE_Y + 0.62, 0);
  const rB = group('rollBG', rollB); rB.position.set(ST.sealing + 0.95, TABLE_Y + 0.38, 0);
  const sealing = group('sealing', rA, rB, box(2.3, 1.6, 0.25, MAT.steel, ST.sealing + 0.4, TABLE_Y + 0.8, -0.78), cyl(0.38, 0.5, MAT.steel, ST.sealing + 0.4, TABLE_Y + 1.75, -0.4, 32));
  // foil roll above sealing
  const foilRoll = cyl(0.36, 1.1, new THREE.MeshStandardMaterial({ color: 0xe8ebee, metalness: 1, roughness: 0.2 }), 0, 0, 0, 32);
  foilRoll.rotation.x = Math.PI / 2; foilRoll.name = 'foilRoll';
  const fr = group('foilRollG', foilRoll); fr.position.set(ST.sealing + 0.4, TABLE_Y + 1.75, -0.05);
  sealing.add(fr);
  // punch station
  const punchTool = group('punchTool', box(1.1, 0.45, 1.0, MAT.brushed), box(1.0, 0.06, 0.9, MAT.dark, 0, -0.25, 0));
  punchTool.position.set(ST.punch, TABLE_Y + 0.7, 0);
  const punch = group('punch', box(1.4, 1.5, 0.25, MAT.steel, ST.punch, TABLE_Y + 0.75, -0.75), punchTool);
  // polycarbonate hood
  const doors = group('doors');
  for (const [x, w] of [[-3.3, 3.2], [0.2, 3.6], [3.3, 2.6]]) {
    doors.add(box(w, 1.9, 0.02, MAT.glass, x, TABLE_Y + 0.98, D / 2));
    doors.add(box(w, 0.04, 0.05, MAT.brushed, x, TABLE_Y + 1.92, D / 2), box(0.04, 1.9, 0.05, MAT.brushed, x - w / 2, TABLE_Y + 0.98, D / 2));
  }
  doors.add(box(L - 0.6, 0.02, D, MAT.glass, -0.3, TABLE_Y + 1.94, 0));
  // operator panel on a swing arm
  const tex = hmiTexture();
  const screen = new THREE.Mesh(new THREE.PlaneGeometry(0.95, 0.6), tex ? new THREE.MeshBasicMaterial({ map: tex }) : new THREE.MeshBasicMaterial({ color: 0x0d1a14 }));
  screen.position.set(0, 0.05, 0.051);
  const panelBody = box(1.15, 0.95, 0.1, MAT.dark);
  const estopKnob = cyl(0.07, 0.06, new THREE.MeshStandardMaterial({ color: 0xd0000a, roughness: 0.35 }), 0.42, -0.36, 0.08, 20);
  estopKnob.rotation.x = Math.PI / 2;
  const panel = group('panel', panelBody, screen, estopKnob);
  panel.position.set(2.4, TABLE_Y + 2.55, 1.15); panel.rotation.x = -0.12;
  const hmi = group('hmi', panel, box(0.07, 1.2, 0.07, MAT.steel, 2.4, TABLE_Y + 1.6, 1.08));
  // stack light: red / amber / green
  const lamp = (c, y, n) => { const m = cyl(0.13, 0.2, new THREE.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: 0.08, roughness: 0.3, transparent: true, opacity: 0.92 }), 5.9, y, 0, 24); m.name = n; return m; };
  const tower = group('tower', cyl(0.04, 0.5, MAT.steel, 5.9, 4.55, 0, 12), lamp(0x1fd060, 4.9, 'lampG'), lamp(0xffb000, 5.12, 'lampA'), lamp(0xff2020, 5.34, 'lampR'), cyl(0.13, 0.05, MAT.dark, 5.9, 5.47, 0, 24));

  root.add(base, frame, cabinet, forming, hopper, sealing, punch, doors, hmi, tower);
  return root;
}

export const part = (m, name) => m.getObjectByName(name);

export function setTower(machine, state) {
  const on = { running: 'lampG', idle: 'lampA', booting: 'lampA', estop: 'lampR' }[state];
  for (const n of ['lampG', 'lampA', 'lampR']) {
    const l = part(machine, n); if (!l) continue;
    l.material.emissiveIntensity = n === on ? 2.4 : 0.08;
  }
}

// Repeating mechanical motions; none in light mode.
export function createLoops(machine, { light }) {
  if (light) return [];
  const loops = [];
  const ft = part(machine, 'formTool'), pt = part(machine, 'punchTool'), bowl = part(machine, 'bowl');
  if (ft) loops.push(gsap.to(ft.position, { y: ft.position.y - 0.32, duration: 0.45, ease: 'power2.inOut', yoyo: true, repeat: -1, repeatDelay: 0.25, paused: true }));
  if (pt) loops.push(gsap.to(pt.position, { y: pt.position.y - 0.3, duration: 0.3, ease: 'power3.in', yoyo: true, repeat: -1, repeatDelay: 0.4, paused: true }));
  if (bowl) loops.push(gsap.to(bowl.rotation, { y: Math.PI * 2, duration: 6, ease: 'none', repeat: -1, paused: true }));
  return loops;
}

// Drop the parts into place one after another.
export function assemble(machine, { instant = false } = {}) {
  const tl = gsap.timeline();
  ASSEMBLY_ORDER.forEach((name, i) => {
    const p = part(machine, name); if (!p) return;
    if (instant) return;
    tl.from(p.position, { y: p.position.y + 7, duration: 0.7, ease: 'back.out(1.4)' }, i * 0.16);
    tl.from(p.scale, { x: 0.001, y: 0.001, z: 0.001, duration: 0.35, ease: 'power2.out' }, i * 0.16);
  });
  return tl;
}
