import * as THREE from 'three';

// 5×7 dot-matrix glyphs
const FONT = {
  F: ['11111', '10000', '10000', '11110', '10000', '10000', '10000'],
  '.': ['00000', '00000', '00000', '00000', '00000', '01100', '01100'],
  P: ['11110', '10001', '10001', '11110', '10000', '10000', '10000'],
  L: ['10000', '10000', '10000', '10000', '10000', '10000', '11111'],
  A: ['01110', '10001', '10001', '11111', '10001', '10001', '10001'],
  Z: ['11111', '00001', '00010', '00100', '01000', '10000', '11111']
};

export function dotMatrix(text) {
  const cells = [];
  [...text].forEach((ch, i) => {
    const g = FONT[ch]; if (!g) return;
    g.forEach((row, y) => [...row].forEach((v, x) => { if (v === '1') cells.push([i * 6 + x, y]); }));
  });
  return { cells, cols: text.length * 6 - 1, rows: 7 };
}

// A foil blister sheet spelling the name; pills pop up under the cursor and can be pushed out.
export function initPills(container, text, { light = false } = {}) {
  const canvas = document.createElement('canvas');
  canvas.className = 'pills-canvas';
  container.appendChild(canvas);
  let renderer;
  try { renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true }); } catch (e) { canvas.remove(); return null; }
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100);
  scene.add(new THREE.HemisphereLight(0xffffff, 0x222222, 1.1));
  const dl = new THREE.DirectionalLight(0xffffff, 2.4); dl.position.set(-3, 6, 8); scene.add(dl);

  const { cells, cols, rows } = dotMatrix(text);
  const P = 0.34, W = cols * P, H = rows * P;
  const sheet = new THREE.Mesh(new THREE.BoxGeometry(W + 0.5, H + 0.5, 0.04), new THREE.MeshStandardMaterial({ color: 0xd9dde2, metalness: 1, roughness: 0.28 }));
  scene.add(sheet);
  const cav = new THREE.InstancedMesh(new THREE.SphereGeometry(0.13, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0xcfd8de, transparent: true, opacity: 0.22, roughness: 0.1 }), cols * rows);
  const m = new THREE.Matrix4(), q = new THREE.Quaternion(), qx = new THREE.Quaternion().setFromEuler(new THREE.Euler(Math.PI / 2, 0, 0)), v = new THREE.Vector3(), s = new THREE.Vector3(1, 0.55, 1);
  let k = 0;
  for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {
    m.compose(v.set(x * P - W / 2 + P / 2, H / 2 - y * P - P / 2, 0.02), qx, s); cav.setMatrixAt(k++, m);
  }
  scene.add(cav);
  const pill = new THREE.InstancedMesh(new THREE.CapsuleGeometry(0.075, 0.1, 6, 14), new THREE.MeshStandardMaterial({ color: 0xff4f00, roughness: 0.35, emissive: 0x401000 }), cells.length);
  scene.add(pill);
  const st = cells.map(([x, y]) => ({ bx: x * P - W / 2 + P / 2, by: H / 2 - y * P - P / 2, z: 0.03, vz: 0, out: false, t: 0, vy: 0, py: 0, rot: 0 }));

  const ptr = new THREE.Vector2(9, 9), ray = new THREE.Raycaster(), plane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0), hit = new THREE.Vector3();
  let has = false;
  const toLocal = e => {
    const r = canvas.getBoundingClientRect();
    ptr.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(ptr, camera); has = !!ray.ray.intersectPlane(plane, hit);
  };
  addEventListener('pointermove', toLocal, { passive: true });
  canvas.addEventListener('pointerdown', e => {
    toLocal(e); if (!has) return;
    st.forEach(p => { if (!p.out && Math.hypot(p.bx - hit.x, p.by - hit.y) < 0.36) { p.out = true; p.t = 0; p.vz = 2.2; p.vy = 1.2 + Math.random(); p.py = 0; } });
  });

  function resize() {
    const r = container.getBoundingClientRect(); if (!r.width) return;
    renderer.setSize(r.width, r.height, false); camera.aspect = r.width / r.height;
    const fit = Math.max((W + 0.6) / camera.aspect, H + 0.6) / (2 * Math.tan((camera.fov * Math.PI) / 360));
    camera.position.set(0, -0.35, fit * 1.12); camera.lookAt(0, 0, 0); camera.updateProjectionMatrix();
  }
  new ResizeObserver(resize).observe(container); resize();
  let onScreen = true, paused = false;
  new IntersectionObserver(([en]) => { onScreen = en.isIntersecting; }).observe(container);
  const clock = new THREE.Clock();
  renderer.setAnimationLoop(() => {
    const dt = Math.min(clock.getDelta(), 0.05);
    if (!onScreen || paused) return;
    st.forEach((p, i) => {
      let x = p.bx, y = p.by, z;
      if (p.out) {
        p.t += dt; p.vz -= 9.8 * dt * 0.6; p.py += p.vy * dt; p.rot += dt * 6;
        z = 0.03 + p.vz * p.t; y = p.by + p.py;
        if (p.t > 2.6) { p.out = false; p.z = -0.4; }
        q.setFromEuler(new THREE.Euler(p.rot, p.rot * 0.7, Math.PI / 2));
      } else {
        const d = has ? Math.hypot(x - hit.x, y - hit.y) : 9;
        const target = 0.03 + (light ? 0 : Math.max(0, 0.5 - d) * 0.9);
        p.z += (target - p.z) * 0.18;
        z = p.z;
        q.setFromEuler(new THREE.Euler(0, 0, Math.PI / 2 + (z - 0.03) * 1.5));
      }
      m.compose(v.set(x, y, z), q, s.set(1, 1, 1)); pill.setMatrixAt(i, m);
      s.set(1, 0.55, 1);
    });
    pill.instanceMatrix.needsUpdate = true;
    sheet.rotation.x = (has ? ptr.y * 0.06 : 0); sheet.rotation.y = has ? ptr.x * 0.05 : 0;
    cav.rotation.copy(sheet.rotation); pill.rotation.copy(sheet.rotation);
    renderer.render(scene, camera);
  });
  return { setPaused: p => { paused = p; } };
}
