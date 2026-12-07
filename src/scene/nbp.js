import * as THREE from 'three';

// Procedural model of a modern pharma blister machine in the style of the Noack NBP 950:
// left module (PVC reel, servo forming, feeder) under a navy header, central HMI on a column,
// right "balcony" module (lidding-foil reel, rotary sealing drum, rollers, punching, discharge bins),
// all on a stainless plinth behind polycarbonate doors, with a stack light on top.
export const PART_ORDER = ['plinth', 'cabinetL', 'cabinetR', 'frameL', 'wallR', 'header', 'reelUnit', 'forming', 'web', 'feeder', 'hmi', 'sealing', 'foilReel', 'rollers', 'punch', 'bins', 'doorsL', 'doorsR', 'tower'];
export const TABLE = 1.95;

export const MAT = {
  stainless: new THREE.MeshStandardMaterial({ color: 0xd7dbdf, metalness: 1, roughness: 0.27 }),
  brushed: new THREE.MeshStandardMaterial({ color: 0xb9bfc5, metalness: 0.9, roughness: 0.38 }),
  panel: new THREE.MeshStandardMaterial({ color: 0xe8ebee, metalness: 0.15, roughness: 0.42 }),
  grey: new THREE.MeshStandardMaterial({ color: 0x9aa2ab, metalness: 0.4, roughness: 0.5 }),
  dark: new THREE.MeshStandardMaterial({ color: 0x2b3038, metalness: 0.45, roughness: 0.5 }),
  black: new THREE.MeshStandardMaterial({ color: 0x14161a, metalness: 0.2, roughness: 0.7 }),
  navy: new THREE.MeshStandardMaterial({ color: 0x1d2b45, metalness: 0.35, roughness: 0.45 }),
  blue: new THREE.MeshStandardMaterial({ color: 0x2f6fd6, metalness: 0.1, roughness: 0.35 }),
  film: new THREE.MeshStandardMaterial({ color: 0x6aa6ff, metalness: 0, roughness: 0.2, transparent: true, opacity: 0.55, side: THREE.DoubleSide }),
  foil: new THREE.MeshStandardMaterial({ color: 0xcfd3d8, metalness: 1, roughness: 0.18 }),
  glass: new THREE.MeshStandardMaterial({ color: 0xdcecff, metalness: 0, roughness: 0.06, transparent: true, opacity: 0.12, depthWrite: false, side: THREE.DoubleSide }),
  orange: new THREE.MeshStandardMaterial({ color: 0xff5a14, roughness: 0.4 }),
  pill: new THREE.MeshStandardMaterial({ color: 0xfff2e6, roughness: 0.5 }),
  lampR: new THREE.MeshStandardMaterial({ color: 0x5a1210, emissive: 0xff2a1a, emissiveIntensity: 0, roughness: 0.3 }),
  lampY: new THREE.MeshStandardMaterial({ color: 0x5a4810, emissive: 0xffc21a, emissiveIntensity: 0, roughness: 0.3 }),
  lampG: new THREE.MeshStandardMaterial({ color: 0x12401e, emissive: 0x2bff6a, emissiveIntensity: 0, roughness: 0.3 })
};

const mesh = (geo, mat, x = 0, y = 0, z = 0) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true; return m; };
const box = (w, h, d, mat, x, y, z) => mesh(new THREE.BoxGeometry(w, h, d), mat, x, y, z);
// cylinder lying along z (rollers, reels) or standing (axis 'y')
const cyl = (r, len, mat, x, y, z, axis = 'z', seg = 40) => {
  const m = mesh(new THREE.CylinderGeometry(r, r, len, seg), mat, x, y, z);
  if (axis === 'z') m.rotation.x = Math.PI / 2; else if (axis === 'x') m.rotation.z = Math.PI / 2;
  return m;
};
// rounded-edge panel
const slab = (w, h, d, mat, x, y, z, r = 0.04) => {
  const s = new THREE.Shape(), hw = w / 2 - r, hh = h / 2 - r;
  s.moveTo(-hw, -h / 2); s.lineTo(hw, -h / 2); s.quadraticCurveTo(w / 2, -h / 2, w / 2, -hh); s.lineTo(w / 2, hh); s.quadraticCurveTo(w / 2, h / 2, hw, h / 2);
  s.lineTo(-hw, h / 2); s.quadraticCurveTo(-w / 2, h / 2, -w / 2, hh); s.lineTo(-w / 2, -hh); s.quadraticCurveTo(-w / 2, -h / 2, -hw, -h / 2);
  const g = new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: false }); g.translate(0, 0, -d / 2);
  return mesh(g, mat, x, y, z);
};

function canvasTex(w, h, draw) {
  if (typeof document === 'undefined') return null;
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const x = c.getContext && c.getContext('2d'); if (!x) return null;
  draw(x, w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}
const hmiTex = () => canvasTex(512, 340, (x, w, h) => {
  x.fillStyle = '#eef2f6'; x.fillRect(0, 0, w, h);
  x.fillStyle = '#1d2b45'; x.fillRect(0, 0, w, 46);
  x.fillStyle = '#fff'; x.font = 'bold 24px sans-serif'; x.fillText('F.PLAZA · BLISTER LINE', 16, 31);
  x.fillStyle = '#2bbf5a'; x.beginPath(); x.arc(w - 26, 23, 10, 0, 7); x.fill();
  const tiles = [['FORMING', '148 °C'], ['FILLING', '100 %'], ['SEALING', '210 °C'], ['OUTPUT', '320 /min'], ['COUNTRIES', '17'], ['STATUS', 'AVAILABLE']];
  tiles.forEach(([k, v], i) => {
    const cx = 16 + (i % 3) * 164, cy = 66 + Math.floor(i / 3) * 128;
    x.fillStyle = '#fff'; x.fillRect(cx, cy, 150, 112); x.strokeStyle = '#c9d2dc'; x.strokeRect(cx, cy, 150, 112);
    x.fillStyle = '#5b6b7d'; x.font = '15px sans-serif'; x.fillText(k, cx + 12, cy + 28);
    x.fillStyle = i === 5 ? '#ff5a14' : '#1d2b45'; x.font = 'bold 26px sans-serif'; x.fillText(v, cx + 12, cy + 74);
  });
  x.fillStyle = '#ff5a14'; x.fillRect(16, h - 30, w * 0.7, 10);
});
const headerTex = () => canvasTex(1024, 96, (x, w, h) => {
  x.fillStyle = '#1d2b45'; x.fillRect(0, 0, w, h);
  x.fillStyle = '#7fa6e6'; x.font = 'bold 40px sans-serif'; x.fillText('F.PLAZA', 360, 60);
  x.fillStyle = '#c9d6ee'; x.font = '26px sans-serif'; x.fillText('BLISTER LINE · 950', 540, 60);
});

// recentre a part so it can fly as one piece around its own middle
function finish(g) {
  const b = new THREE.Box3().setFromObject(g), c = b.getCenter(new THREE.Vector3());
  g.children.forEach(k => k.position.sub(c));
  g.position.copy(c);
  g.userData.home = { x: c.x, y: c.y, z: c.z };
  return g;
}

export function buildNBP() {
  const root = new THREE.Group(); root.name = 'nbp';
  const parts = {};
  const P = (name, fill) => { const g = new THREE.Group(); g.name = name; fill(g); parts[name] = finish(g); root.add(g); return g; };
  const L0 = -4.3, L1 = 0.05, R0 = 0.35, R1 = 4.45, D = 2.0; // module extents (x) and depth

  P('plinth', g => {
    g.add(box(R1 - L0 + 0.2, 0.3, D + 0.1, MAT.stainless, (L0 + R1) / 2, 0.2, 0));
    g.add(box(R1 - L0 + 0.1, 0.12, 0.04, MAT.dark, (L0 + R1) / 2, 0.12, D / 2 + 0.04));
    for (const x of [L0 + 0.2, (L0 + R1) / 2, R1 - 0.2]) for (const z of [-0.8, 0.8]) g.add(cyl(0.07, 0.1, MAT.black, x, 0.05, z, 'y', 16));
  });
  P('cabinetL', g => {
    g.add(box(L1 - L0, 1.25, D - 0.1, MAT.panel, (L0 + L1) / 2, 0.98, -0.05));
    for (let i = 0; i < 3; i++) {
      const x = L0 + 0.75 + i * 1.45;
      g.add(slab(1.32, 1.05, 0.04, MAT.panel, x, 0.98, D / 2 - 0.06));
      g.add(box(0.05, 0.3, 0.05, MAT.stainless, x + 0.55, 1.0, D / 2 - 0.01));
    }
  });
  P('cabinetR', g => {
    g.add(box(R1 - R0, 1.05, D - 0.1, MAT.brushed, (R0 + R1) / 2, 0.88, -0.05));
    g.add(slab(1.6, 0.85, 0.04, MAT.stainless, R0 + 0.95, 0.88, D / 2 - 0.06));
  });
  P('frameL', g => {
    for (const x of [L0, L1]) for (const z of [-D / 2 + 0.05, D / 2 - 0.05]) g.add(box(0.09, 2.15, 0.09, MAT.stainless, x, 2.68, z));
    g.add(box(L1 - L0, 0.06, D, MAT.stainless, (L0 + L1) / 2, TABLE - 0.25, 0));
    g.add(box(L1 - L0, 1.9, 0.05, MAT.panel, (L0 + L1) / 2, 2.7, -D / 2 + 0.03));
  });
  P('wallR', g => {
    g.add(box(R1 - R0, 2.5, 0.12, MAT.stainless, (R0 + R1) / 2, 2.65, -0.55));
    for (const x of [R0, R1]) g.add(box(0.09, 2.5, 0.09, MAT.stainless, x, 2.65, 0.85));
    g.add(box(R1 - R0, 0.08, 1.5, MAT.stainless, (R0 + R1) / 2, 3.93, 0.15));
    g.add(box(R1 - R0, 0.05, 1.45, MAT.brushed, (R0 + R1) / 2, 1.42, 0.2));
  });
  P('header', g => {
    const h = box(L1 - L0 + 0.1, 0.42, D + 0.05, MAT.navy, (L0 + L1) / 2, 3.95, 0);
    g.add(h);
    const tex = headerTex();
    if (tex) { const face = new THREE.Mesh(new THREE.PlaneGeometry(L1 - L0, 0.4), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.5 })); face.position.set((L0 + L1) / 2, 3.95, D / 2 + 0.035); g.add(face); }
  });
  P('reelUnit', g => {
    g.add(box(0.75, 1.85, 1.5, MAT.panel, L0 - 0.55, 1.28, 0.05));
    g.add(cyl(0.78, 0.48, MAT.blue, L0 - 0.55, 1.55, 0.95));
    g.add(cyl(0.22, 0.52, MAT.stainless, L0 - 0.55, 1.55, 0.95));
    g.add(cyl(0.05, 0.9, MAT.stainless, L0 - 0.55, 1.55, 0.7));
    g.add(cyl(0.06, 1.2, MAT.stainless, L0 - 0.1, 2.05, 0.4));
  });
  P('forming', g => {
    const x = -2.85;
    g.add(box(1.15, 0.45, 0.95, MAT.stainless, x, TABLE - 0.02, 0.1));
    g.add(box(1.05, 0.28, 0.85, MAT.dark, x, TABLE + 0.62, 0.1));
    g.add(box(1.15, 0.12, 0.95, MAT.orange, x, TABLE + 0.42, 0.1));
    for (const dx of [-0.45, 0.45]) for (const dz of [-0.3, 0.5]) g.add(cyl(0.045, 0.75, MAT.stainless, x + dx, TABLE + 0.4, 0.1 + dz, 'y', 16));
    g.add(cyl(0.2, 0.55, MAT.black, x, TABLE + 1.05, -0.45, 'y'));
    g.add(box(0.36, 0.2, 0.36, MAT.dark, x, TABLE + 1.4, -0.45));
    g.add(box(0.5, 0.35, 0.5, MAT.blue, x - 0.85, TABLE - 0.05, 0.1));
  });
  P('web', g => {
    g.add(box(6.7, 0.012, 0.56, MAT.film, -1.0, TABLE + 0.22, 0.1));
  });
  P('feeder', g => {
    const x = -1.35;
    const hop = mesh(new THREE.CylinderGeometry(0.5, 0.16, 0.65, 32, 1, true), MAT.stainless, x, TABLE + 1.65, 0.0); g.add(hop);
    g.add(cyl(0.5, 0.06, MAT.stainless, x, TABLE + 1.98, 0.0, 'y'));
    for (let i = 0; i < 4; i++) g.add(cyl(0.05, 0.9, MAT.glass, x - 0.3 + i * 0.2, TABLE + 0.85, 0.1, 'y', 12));
    g.add(box(1.1, 0.22, 0.75, MAT.stainless, x, TABLE + 0.4, 0.1));
    g.add(box(1.0, 0.06, 0.6, MAT.dark, x, TABLE + 0.28, 0.1));
    g.add(cyl(0.12, 0.7, MAT.brushed, x + 0.25, TABLE + 1.4, 0.0, 'y'));
    g.add(box(0.15, 1.2, 0.15, MAT.stainless, x, TABLE + 1.1, -0.6));
  });
  P('hmi', g => {
    g.add(box(0.18, 2.0, 0.18, MAT.stainless, 0.2, TABLE + 0.75, 0.75));
    g.add(box(0.12, 0.12, 0.5, MAT.stainless, 0.2, TABLE + 1.72, 0.95));
    const frame = slab(1.0, 0.7, 0.07, MAT.dark, 0.2, TABLE + 1.72, 1.24, 0.05); frame.rotation.x = -0.18; g.add(frame);
    const tex = hmiTex();
    const screen = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.6), tex ? new THREE.MeshBasicMaterial({ map: tex, toneMapped: false }) : MAT.panel);
    screen.position.set(0.2, TABLE + 1.72, 1.285); screen.rotation.x = -0.18; g.add(screen);
  });
  P('sealing', g => {
    g.add(cyl(0.5, 0.7, MAT.stainless, 1.45, TABLE + 0.55, 0.1));
    g.add(cyl(0.52, 0.06, MAT.dark, 1.45, TABLE + 0.55, 0.47));
    g.add(cyl(0.26, 0.66, MAT.brushed, 1.45, TABLE + 1.3, 0.1));
    g.add(box(0.75, 0.3, 0.75, MAT.orange, 1.45, TABLE + 1.68, 0.1));
    g.add(box(0.9, 1.6, 0.25, MAT.dark, 1.45, TABLE + 0.9, -0.38));
  });
  P('foilReel', g => {
    g.add(cyl(0.6, 0.26, MAT.foil, 3.35, TABLE + 1.35, 0.15));
    g.add(cyl(0.2, 0.3, MAT.dark, 3.35, TABLE + 1.35, 0.15));
    g.add(cyl(0.05, 0.75, MAT.stainless, 3.35, TABLE + 1.35, -0.15));
  });
  P('rollers', g => {
    for (const [x, y, r] of [[2.15, 3.55, 0.12], [2.55, 3.1, 0.1], [2.1, 2.85, 0.08], [2.85, 3.65, 0.09], [3.95, 2.55, 0.1], [2.45, 2.5, 0.14], [0.85, 2.9, 0.09]]) {
      g.add(cyl(r, 0.6, MAT.brushed, x, y, 0.12)); g.add(cyl(r * 0.4, 0.66, MAT.dark, x, y, 0.12));
    }
    g.add(box(1.35, 0.01, 0.42, MAT.foil, 2.75, 3.3, 0.12));
  });
  P('punch', g => {
    g.add(box(0.95, 0.75, 0.85, MAT.stainless, 3.25, TABLE + 0.1, 0.1));
    g.add(box(0.85, 0.12, 0.7, MAT.dark, 3.25, TABLE + 0.52, 0.1));
    g.add(cyl(0.16, 0.5, MAT.black, 3.25, TABLE + 0.85, -0.25, 'y'));
    g.add(box(0.6, 0.06, 0.55, MAT.foil, 3.95, TABLE - 0.25, 0.25));
  });
  P('bins', g => {
    for (const x of [3.15, 3.95]) { g.add(box(0.7, 0.85, 0.75, MAT.stainless, x, 0.8, 0.62)); g.add(box(0.6, 0.04, 0.05, MAT.dark, x, 1.05, 1.0)); }
  });
  const door = (g, x0, x1, y0, y1, z) => {
    const w = x1 - x0, h = y1 - y0, cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
    const pane = new THREE.Mesh(new THREE.PlaneGeometry(w, h), MAT.glass); pane.position.set(cx, cy, z); g.add(pane);
    g.add(box(w, 0.05, 0.05, MAT.stainless, cx, y0, z), box(w, 0.05, 0.05, MAT.stainless, cx, y1, z));
    for (let i = 0; i <= 2; i++) g.add(box(0.05, h, 0.05, MAT.stainless, x0 + (w * i) / 2, cy, z));
  };
  P('doorsL', g => door(g, L0, L1, TABLE - 0.22, 3.72, D / 2 + 0.02));
  P('doorsR', g => door(g, R0, R1, TABLE - 0.5, 3.9, 0.98));
  P('tower', g => {
    g.add(cyl(0.035, 0.6, MAT.stainless, 4.25, 4.25, 0.5, 'y', 12));
    const lamps = [MAT.lampG, MAT.lampY, MAT.lampR];
    lamps.forEach((m, i) => g.add(cyl(0.085, 0.16, m, 4.25, 4.6 + i * 0.17, 0.5, 'y', 20)));
    g.add(cyl(0.085, 0.05, MAT.dark, 4.25, 5.12, 0.5, 'y', 20));
  });

  // moving blister cavities on the web (instanced)
  const N = 48, cav = new THREE.InstancedMesh(new THREE.SphereGeometry(0.06, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), MAT.film, N);
  cav.rotation.x = Math.PI; cav.castShadow = false;
  const pills = new THREE.InstancedMesh(new THREE.SphereGeometry(0.035, 10, 8), MAT.pill, N);
  parts.web.add(cav, pills);
  const webHome = parts.web.userData.home;
  const dummy = new THREE.Object3D();
  let travel = 0;
  function updateWeb(dt) {
    travel = (travel + dt * 0.45) % 0.3;
    for (let i = 0; i < N; i++) {
      const col = Math.floor(i / 3), row = i % 3;
      const x = -3.3 + col * 0.3 + travel, z = 0.1 - 0.15 + row * 0.15;
      dummy.position.set(x - webHome.x, -(TABLE + 0.215 - webHome.y), z - webHome.z); dummy.updateMatrix(); cav.setMatrixAt(i, dummy.matrix);
      const filled = x > -1.35;
      dummy.position.set(x - webHome.x, TABLE + 0.25 - webHome.y, z - webHome.z); dummy.scale.setScalar(filled && x < 3.0 ? 1 : 0.0001); dummy.updateMatrix(); pills.setMatrixAt(i, dummy.matrix); dummy.scale.setScalar(1);
    }
    cav.instanceMatrix.needsUpdate = true; pills.instanceMatrix.needsUpdate = true;
  }
  updateWeb(0);

  const spin = [];
  parts.reelUnit.children.slice(1, 3).forEach(m => spin.push([m, 0.8]));
  parts.sealing.children.slice(0, 3).forEach((m, i) => spin.push([m, i === 2 ? -2.2 : 1.1]));
  parts.foilReel.children.slice(0, 2).forEach(m => spin.push([m, -0.7]));
  parts.rollers.children.forEach((m, i) => { if (m.geometry?.type === 'CylinderGeometry') spin.push([m, i % 2 ? 2 : -2]); });

  function setTower(state) {
    MAT.lampG.emissiveIntensity = state === 'running' ? 2.4 : 0;
    MAT.lampY.emissiveIntensity = state === 'idle' || state === 'booting' ? 2 : 0;
    MAT.lampR.emissiveIntensity = state === 'estop' ? 3 : 0;
  }
  function update(dt, running) {
    if (!running) return;
    updateWeb(dt);
    // rollers turn about their own axis (cylinders lying along z were rotated on x, so spin on local y)
    spin.forEach(([m, w]) => { m.rotation.y += dt * w; });
  }
  return { group: root, parts, update, setTower };
}
