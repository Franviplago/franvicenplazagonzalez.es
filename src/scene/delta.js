import * as THREE from 'three';

// Delta robot (Flexpicker style). Robot frame: x/y horizontal, z up, origin at the base plate centre.
export const DELTA = { f: 0.9, e: 0.32, rf: 0.55, re: 1.35 };
const tan30 = Math.tan(Math.PI / 6);

function angleYZ(x0, y0, z0) {
  const { f, e, rf, re } = DELTA;
  const y1 = -0.5 * tan30 * f;
  y0 -= 0.5 * tan30 * e;
  const a = (x0 * x0 + y0 * y0 + z0 * z0 + rf * rf - re * re - y1 * y1) / (2 * z0);
  const b = (y1 - y0) / z0;
  const d = -(a + b * y1) * (a + b * y1) + rf * (b * b * rf + rf);
  if (d < 0) return null;
  const yj = (y1 - a * b - Math.sqrt(d)) / (b * b + 1);
  const zj = a + b * yj;
  return Math.atan(-zj / (y1 - yj)) + (yj > y1 ? Math.PI : 0);
}

const ARM_ANGLES = [0, (2 * Math.PI) / 3, (4 * Math.PI) / 3];

export function deltaIK(x, y, z) {
  const out = [];
  for (const phi of ARM_ANGLES) {
    const c = Math.cos(phi), s = Math.sin(phi);
    const th = angleYZ(x * c + y * s, y * c - x * s, z);
    if (th === null || Number.isNaN(th)) return null;
    out.push(th);
  }
  return out;
}

// Joint positions for drawing: shoulder, elbow, wrist per arm (robot frame).
export function deltaPose(x, y, z) {
  const th = deltaIK(x, y, z); if (!th) return null;
  const { f, e, rf } = DELTA;
  const arms = ARM_ANGLES.map((phi, i) => {
    const c = Math.cos(phi), s = Math.sin(phi);
    const rot = (px, py, pz) => [px * c - py * s, px * s + py * c, pz];
    const yb = -0.5 * tan30 * f;
    return {
      shoulder: rot(0, yb, 0),
      elbow: rot(0, yb - rf * Math.cos(th[i]), -rf * Math.sin(th[i])),
      wrist: (() => { const w = rot(0, -0.5 * tan30 * e, 0); return [w[0] + x, w[1] + y, w[2] + z]; })()
    };
  });
  return { theta: th, arms };
}

// Pick from the belt (y < 0), place into the tray (y > 0); t in [0,1).
export function pickPlacePath(t, slot = 0) {
  const px = -0.25 + ((slot * 0.37) % 0.5), lift = -0.95, low = -1.32;
  const pick = [px, -0.38], place = [-0.2 + (slot % 3) * 0.2, 0.42];
  const k = ((t % 1) + 1) % 1;
  const ease = u => u * u * (3 - 2 * u);
  if (k < 0.12) return { x: pick[0], y: pick[1], z: lift + (low - lift) * ease(k / 0.12), grip: false };
  if (k < 0.2) return { x: pick[0], y: pick[1], z: low, grip: true };
  if (k < 0.32) return { x: pick[0], y: pick[1], z: low + (lift - low) * ease((k - 0.2) / 0.12), grip: true };
  if (k < 0.55) { const u = ease((k - 0.32) / 0.23); return { x: pick[0] + (place[0] - pick[0]) * u, y: pick[1] + (place[1] - pick[1]) * u, z: lift - Math.sin(u * Math.PI) * 0.08, grip: true }; }
  if (k < 0.67) return { x: place[0], y: place[1], z: lift + (low + 0.08 - lift) * ease((k - 0.55) / 0.12), grip: true };
  if (k < 0.75) return { x: place[0], y: place[1], z: low + 0.08, grip: false };
  const u = ease((k - 0.75) / 0.25);
  return { x: place[0] + (pick[0] - place[0]) * u, y: place[1] + (pick[1] - place[1]) * u, z: lift, grip: false };
}

// Three.js model; robot frame z-up mapped to scene y-up (scene = (x, z, -y)).
export function createDelta(MAT) {
  const g = new THREE.Group(); g.name = 'delta';
  const toScene = ([x, y, z]) => new THREE.Vector3(x, z, -y);
  const blue = new THREE.MeshStandardMaterial({ color: 0x1e88e5, roughness: 0.35, metalness: 0.2 });
  const carbon = new THREE.MeshStandardMaterial({ color: 0x1a1c1f, roughness: 0.4, metalness: 0.5 });
  // housing
  const housing = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.7, 0.32, 6), new THREE.MeshStandardMaterial({ color: 0xe9ecef, metalness: 0.3, roughness: 0.4 }));
  housing.position.y = 0.16; housing.castShadow = true; g.add(housing);
  // upper arms + 2 forearm rods per arm
  const upper = [], rods = [];
  for (let i = 0; i < 3; i++) {
    const u = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.07, 1), carbon); u.castShadow = true; g.add(u); upper.push(u);
    const pair = [0, 1].map(() => { const r = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 1, 8), carbon); g.add(r); return r; });
    rods.push(pair);
  }
  // effector with blue suction gripper
  const eff = new THREE.Group();
  const plate = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.05, 24), new THREE.MeshStandardMaterial({ color: 0xc9ced4, metalness: 0.8, roughness: 0.3 }));
  eff.add(plate);
  for (const [dx, dz] of [[-0.12, -0.12], [0.12, -0.12], [-0.12, 0.12], [0.12, 0.12]]) {
    const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.05, 0.12, 12), blue); cup.position.set(dx, -0.09, dz); eff.add(cup);
  }
  const card = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.02, 0.36), new THREE.MeshStandardMaterial({ color: 0xe6e9ec, metalness: 1, roughness: 0.25 }));
  card.position.y = -0.16; card.visible = false; eff.add(card);
  g.add(eff);

  const place = (mesh, a, b) => {
    const mid = a.clone().add(b).multiplyScalar(0.5), dir = b.clone().sub(a), len = dir.length();
    mesh.position.copy(mid); mesh.scale.set(1, 1, 1);
    mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
    return len;
  };
  const tmpZ = new THREE.Vector3(0, 0, 1), side = new THREE.Vector3();
  let t = 0, slot = 0;
  function pose(time) {
    const p = pickPlacePath(time, slot);
    const P = deltaPose(p.x, p.y, p.z); if (!P) return;
    P.arms.forEach((arm, i) => {
      const S = toScene(arm.shoulder), E = toScene(arm.elbow), W = toScene(arm.wrist);
      // upper arm box along shoulder→elbow
      const mid = S.clone().add(E).multiplyScalar(0.5), dir = E.clone().sub(S);
      upper[i].position.copy(mid); upper[i].scale.set(1, 1, dir.length());
      upper[i].quaternion.setFromUnitVectors(tmpZ, dir.clone().normalize());
      // two parallel rods elbow→wrist
      side.set(-Math.sin(ARM_ANGLES[i] + Math.PI / 2), 0, Math.cos(ARM_ANGLES[i] + Math.PI / 2)).multiplyScalar(0.06);
      rods[i].forEach((r, k) => { const o = side.clone().multiplyScalar(k ? 1 : -1); const len = place(r, E.clone().add(o), W.clone().add(o)); r.scale.y = len; });
    });
    eff.position.copy(toScene([p.x, p.y, p.z]));
    card.visible = p.grip;
  }
  pose(0);
  return {
    group: g,
    update(dt, running) {
      if (!running) return;
      const prev = t; t += dt / 1.3;
      if (Math.floor(t) !== Math.floor(prev)) slot++;
      pose(t % 1);
    }
  };
}
