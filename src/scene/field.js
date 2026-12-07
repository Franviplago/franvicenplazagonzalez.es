import * as THREE from 'three';

// Irrigation field at the end of the page: a centre pivot sweeping a green field with water falling
// from its spans, pop-up sprinklers, a solar array feeding the pump house, trees and an evening sky.
export const FIELD_SHOT = { p: [23, 6.5, 21], l: [-1, 1.8, -5] };

const M = {
  steel: new THREE.MeshStandardMaterial({ color: 0xdfe3e7, metalness: 0.85, roughness: 0.32 }),
  galv: new THREE.MeshStandardMaterial({ color: 0xb4bcc4, metalness: 0.8, roughness: 0.45 }),
  tyre: new THREE.MeshStandardMaterial({ color: 0x1a1a1c, roughness: 0.9 }),
  solar: new THREE.MeshStandardMaterial({ color: 0x1d3a73, metalness: 0.6, roughness: 0.25 }),
  wall: new THREE.MeshStandardMaterial({ color: 0xf1e6d2, roughness: 0.8 }),
  roof: new THREE.MeshStandardMaterial({ color: 0xb5532f, roughness: 0.7 }),
  leaf: new THREE.MeshStandardMaterial({ color: 0x4f8f3a, roughness: 0.8 }),
  trunk: new THREE.MeshStandardMaterial({ color: 0x6b4a2f, roughness: 0.9 }),
  orange: new THREE.MeshStandardMaterial({ color: 0xff5a14, roughness: 0.5 }),
  green: new THREE.MeshStandardMaterial({ color: 0x2bff6a, emissive: 0x2bff6a, emissiveIntensity: 2 })
};
const mesh = (g, m, x = 0, y = 0, z = 0) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); o.castShadow = true; o.receiveShadow = true; return o; };
const rotZ = (o, a) => { o.rotation.z = a; return o; };

function groundTexture() {
  if (typeof document === 'undefined') return null;
  const c = document.createElement('canvas'); c.width = c.height = 1024;
  const x = c.getContext && c.getContext('2d'); if (!x) return null;
  x.fillStyle = '#c9b77a'; x.fillRect(0, 0, 1024, 1024);
  for (let i = 0; i < 1024; i += 16) { x.fillStyle = i % 32 ? '#bfa96c' : '#cdbd84'; x.fillRect(0, i, 1024, 8); }
  // the irrigated circle, green rings
  const cx = 512, cy = 432;
  for (let r = 300; r > 0; r -= 10) { x.fillStyle = (r / 10) % 2 ? '#6fae4c' : '#79b955'; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill(); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}
function skyTexture() {
  if (typeof document === 'undefined') return null;
  const c = document.createElement('canvas'); c.width = 4; c.height = 256;
  const x = c.getContext && c.getContext('2d'); if (!x) return null;
  const g = x.createLinearGradient(0, 0, 0, 256);
  g.addColorStop(0, '#6fa4d8'); g.addColorStop(0.55, '#f6c99a'); g.addColorStop(1, '#ffe6c4');
  x.fillStyle = g; x.fillRect(0, 0, 4, 256);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

export function buildField() {
  const root = new THREE.Group(); root.name = 'field';
  const tex = groundTexture();
  const ground = mesh(new THREE.CircleGeometry(60, 96), new THREE.MeshStandardMaterial({ color: tex ? 0xffffff : 0x79b955, map: tex, roughness: 0.95 }));
  ground.rotation.x = -Math.PI / 2; ground.castShadow = false;
  if (tex) { tex.repeat.set(1, 1); }
  root.add(ground);

  // centre pivot: tower at (0,0,-4), spans reach 13 m
  const C = new THREE.Vector3(0, 0, -4), SPAN = 13, H = 2.6;
  const pivot = new THREE.Group(); pivot.position.copy(C); root.add(pivot);
  root.add(mesh(new THREE.CylinderGeometry(0.35, 0.5, 3.1, 16), M.galv, C.x, 1.55, C.z));
  root.add(mesh(new THREE.BoxGeometry(0.6, 0.5, 0.4), M.steel, C.x + 0.5, 1.2, C.z));
  root.add(mesh(new THREE.SphereGeometry(0.07, 10, 8), M.green, C.x + 0.5, 1.5, C.z + 0.21));
  const arm = new THREE.Group(); pivot.add(arm);
  arm.add(rotZ(mesh(new THREE.CylinderGeometry(0.09, 0.09, SPAN, 12), M.galv, SPAN / 2, H + 0.4, 0), Math.PI / 2));
  for (let s = 0; s < 5; s++) { // trusses under each span
    const x0 = (s * SPAN) / 5, x1 = ((s + 1) * SPAN) / 5, mid = (x0 + x1) / 2;
    const v = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(x0, H + 0.4, 0), new THREE.Vector3(mid, H - 0.35, 0), new THREE.Vector3(x1, H + 0.4, 0)]);
    arm.add(new THREE.Line(v, new THREE.LineBasicMaterial({ color: 0x9aa3ad })));
    arm.add(rotZ(mesh(new THREE.CylinderGeometry(0.03, 0.03, x1 - x0, 6), M.galv, mid, H - 0.35, 0), Math.PI / 2));
    // A-frame tower on wheels at the end of each span
    for (const dz of [-0.7, 0.7]) {
      const leg = mesh(new THREE.CylinderGeometry(0.05, 0.05, H + 0.6, 8), M.galv, x1, (H + 0.4) / 2, dz / 2);
      leg.rotation.x = dz > 0 ? -0.26 : 0.26; arm.add(leg);
      const w = mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.28, 20), M.tyre, x1, 0.42, dz); w.rotation.x = Math.PI / 2; arm.add(w);
    }
    arm.add(mesh(new THREE.BoxGeometry(0.3, 0.25, 0.3), M.orange, x1, 0.9, 0));
  }
  arm.add(rotZ(mesh(new THREE.ConeGeometry(0.22, 0.5, 12), M.galv, SPAN + 0.3, H + 0.25, 0), Math.PI / 2));

  // water from the drop nozzles along the arm
  const DROPS = 900;
  const dropGeo = new THREE.BufferGeometry();
  const dp = new Float32Array(DROPS * 3), seed = new Float32Array(DROPS);
  for (let i = 0; i < DROPS; i++) { seed[i] = Math.random(); dp[i * 3] = 0.6 + Math.random() * (SPAN - 0.4); }
  dropGeo.setAttribute('position', new THREE.BufferAttribute(dp, 3));
  const dropMat = new THREE.PointsMaterial({ color: 0xd6f0ff, size: 0.11, transparent: true, opacity: 0.9, depthWrite: false });
  const drops = new THREE.Points(dropGeo, dropMat); arm.add(drops);

  // pop-up sprinklers in the foreground, rotating jets
  const sprinklers = [];
  for (const [x, z] of [[6, 7], [11, 3], [2, 9.5]]) {
    const g = new THREE.Group(); g.position.set(x, 0, z); root.add(g);
    g.add(mesh(new THREE.CylinderGeometry(0.06, 0.08, 0.5, 10), M.galv, 0, 0.25, 0));
    const n = 220, geo = new THREE.BufferGeometry(), pos = new Float32Array(n * 3);
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const jet = new THREE.Points(geo, dropMat); g.add(jet);
    sprinklers.push({ g, geo, n, off: Math.random() * 6 });
  }

  // solar array and pump house
  for (let r = 0; r < 3; r++) for (let i = 0; i < 9; i++) {
    const p = mesh(new THREE.BoxGeometry(1.0, 0.05, 1.6), M.solar, -16 + i * 1.15, 1.1, -15 - r * 2.4); p.rotation.x = -0.5; root.add(p);
    root.add(mesh(new THREE.CylinderGeometry(0.04, 0.04, 1.1, 6), M.galv, -16 + i * 1.15, 0.55, -15 - r * 2.4));
  }
  root.add(mesh(new THREE.BoxGeometry(2.6, 1.8, 2.0), M.wall, -6.5, 0.9, -12));
  const roof = mesh(new THREE.ConeGeometry(2.05, 1.0, 4), M.roof, -6.5, 2.3, -12); roof.rotation.y = Math.PI / 4; roof.scale.set(1, 1, 0.8); root.add(roof);
  root.add(rotZ(mesh(new THREE.CylinderGeometry(0.08, 0.08, 6, 8), M.galv, -3.3, 0.15, -8), Math.PI / 2.6));

  // trees on the edge
  for (let i = 0; i < 14; i++) {
    const a = (i / 14) * Math.PI * 1.2 + 2.2, r = 26 + Math.random() * 6;
    const x = Math.cos(a) * r, z = Math.sin(a) * r - 6, s = 0.8 + Math.random() * 0.8;
    root.add(mesh(new THREE.CylinderGeometry(0.15 * s, 0.2 * s, 1.6 * s, 8), M.trunk, x, 0.8 * s, z));
    root.add(mesh(new THREE.SphereGeometry(1.2 * s, 12, 10), M.leaf, x, 2.2 * s, z));
  }

  const sky = skyTexture();
  let t = 0;
  function update(dt) {
    t += dt;
    arm.rotation.y = -0.6 + t * 0.06;
    const a = drops.geometry.attributes.position;
    for (let i = 0; i < DROPS; i++) {
      const ph = (t * 0.9 + seed[i]) % 1;
      a.array[i * 3 + 1] = H + 0.1 - ph * (H + 0.1);
      a.array[i * 3 + 2] = (seed[i] - 0.5) * 0.9 * (0.3 + ph);
    }
    a.needsUpdate = true;
    for (const s of sprinklers) {
      const p = s.geo.attributes.position, ang = Math.sin(t * 0.7 + s.off) * 1.3 + s.off;
      for (let i = 0; i < s.n; i++) {
        const ph = ((i / s.n) + t * 0.8) % 1, d = ph * 5.5;
        p.array[i * 3] = Math.cos(ang) * d; p.array[i * 3 + 2] = Math.sin(ang) * d;
        p.array[i * 3 + 1] = 0.5 + Math.sin(ph * Math.PI) * 1.8 - ph * 0.5;
      }
      p.needsUpdate = true;
    }
  }
  update(0);
  return { group: root, update, sky };
}
