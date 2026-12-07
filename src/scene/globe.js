import * as THREE from 'three';

const R = 1;
const ll2v = (lat, lon, r = R) => {
  const phi = (90 - lat) * Math.PI / 180, th = (lon + 180) * Math.PI / 180;
  return new THREE.Vector3(-r * Math.sin(phi) * Math.cos(th), r * Math.cos(phi), r * Math.sin(phi) * Math.sin(th));
};
const HOME = [39.3, -2.6]; // La Mancha

export function initGlobe(canvas, geo, collection, { light = false, onPick = null } = {}) {
  let renderer;
  try { renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true }); } catch (e) { canvas.style.display = 'none'; return null; }
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 50);
  camera.position.set(0, 0.4, 4.4);
  camera.lookAt(0, 0, 0);
  const world = new THREE.Group(); scene.add(world);

  // dotted sphere (fibonacci points)
  const N = 2600, pos = new Float32Array(N * 3);
  for (let i = 0; i < N; i++) {
    const y = 1 - (i / (N - 1)) * 2, r = Math.sqrt(1 - y * y), th = i * 2.39996323;
    pos.set([Math.cos(th) * r * R, y * R, Math.sin(th) * r * R], i * 3);
  }
  const dg = new THREE.BufferGeometry(); dg.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  world.add(new THREE.Points(dg, new THREE.PointsMaterial({ color: 0x6b727b, size: 0.018, sizeAttenuation: true })));
  world.add(new THREE.Mesh(new THREE.SphereGeometry(R * 0.985, 48, 32), new THREE.MeshBasicMaterial({ color: 0x0e1013, transparent: true, opacity: 0.85 })));
  const ring = new THREE.Mesh(new THREE.TorusGeometry(R * 1.18, 0.003, 6, 120), new THREE.MeshBasicMaterial({ color: 0x3a3f46 }));
  ring.rotation.x = Math.PI / 2.2; scene.add(ring);

  const home = new THREE.Mesh(new THREE.SphereGeometry(0.028, 16, 12), new THREE.MeshBasicMaterial({ color: 0xe9c98a }));
  home.position.copy(ll2v(...HOME, R * 1.01)); world.add(home);

  const markers = {};
  const offMat = new THREE.MeshBasicMaterial({ color: 0xeceef0 });
  const onMat = new THREE.MeshBasicMaterial({ color: 0xff4f00 });
  for (const [code, [lat, lon]] of Object.entries(geo)) {
    const m = new THREE.Mesh(new THREE.SphereGeometry(0.026, 16, 12), offMat);
    m.position.copy(ll2v(lat, lon, R * 1.02)); m.userData.code = code;
    const halo = new THREE.Mesh(new THREE.RingGeometry(0.04, 0.05, 32), new THREE.MeshBasicMaterial({ color: 0xff4f00, transparent: true, opacity: 0, side: THREE.DoubleSide }));
    halo.position.copy(m.position); halo.lookAt(new THREE.Vector3(0, 0, 0)); halo.userData.halo = true;
    world.add(m, halo); markers[code] = { m, halo, arc: null };
  }
  const arcMat = new THREE.LineBasicMaterial({ color: 0xff4f00, transparent: true, opacity: 0.85 });
  function seal(code) {
    const k = markers[code]; if (!k) return;
    k.m.material = onMat; k.halo.material.opacity = 0.9;
    if (!k.arc) {
      const a = ll2v(...HOME, R), b = k.m.position.clone().setLength(R);
      const mid = a.clone().add(b).multiplyScalar(0.5); mid.setLength(R + 0.25 + a.distanceTo(b) * 0.35);
      const pts = new THREE.QuadraticBezierCurve3(a, mid, b).getPoints(48);
      k.arc = new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), arcMat); world.add(k.arc);
    }
    k.flash = 1;
  }
  function unseal(code) {
    const k = markers[code]; if (!k) return;
    k.m.material = offMat; k.halo.material.opacity = 0;
    if (k.arc) { world.remove(k.arc); k.arc.geometry.dispose(); k.arc = null; }
  }
  Object.keys(markers).forEach(c => collection.has(c) && seal(c));
  collection.on((code, n, on) => (on === false ? unseal(code) : seal(code)));

  // interaction
  const ray = new THREE.Raycaster(), ptr = new THREE.Vector2();
  let rotY = -0.6, rotX = 0.35, vel = 0, drag = null, moved = 0;
  canvas.addEventListener('pointerdown', e => { drag = { x: e.clientX, y: e.clientY, ry: rotY, rx: rotX }; moved = 0; canvas.setPointerCapture?.(e.pointerId); canvas.style.cursor = 'grabbing'; });
  canvas.addEventListener('pointermove', e => {
    if (!drag) return;
    const dx = e.clientX - drag.x, dy = e.clientY - drag.y; moved = Math.max(moved, Math.abs(dx) + Math.abs(dy));
    rotY = drag.ry + dx * 0.008; rotX = Math.max(-1, Math.min(1, drag.rx + dy * 0.006));
  });
  canvas.addEventListener('pointerup', e => {
    canvas.style.cursor = 'grab';
    const was = drag; drag = null;
    if (!was || moved > 6) return;
    const r = canvas.getBoundingClientRect();
    ptr.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(ptr, camera);
    const hit = ray.intersectObjects(Object.values(markers).map(k => k.m))[0];
    if (hit) onPick ? onPick(hit.object.userData.code) : collection.toggle(hit.object.userData.code);
  });

  // focus a country (from the DOM list)
  let target = null;
  function focus(code) {
    const k = markers[code]; if (!k) return;
    const [lat, lon] = geo[code];
    target = { y: -(lon + 90) * Math.PI / 180, x: lat * Math.PI / 180 * 0.8 };
  }

  function resize() {
    const r = canvas.getBoundingClientRect(); if (!r.width) return;
    renderer.setSize(r.width, r.height, false); camera.aspect = r.width / r.height; camera.updateProjectionMatrix();
  }
  new ResizeObserver(resize).observe(canvas); resize();

  let onScreen = false;
  new IntersectionObserver(([en]) => { onScreen = en.isIntersecting; }).observe(canvas);
  let paused = false;
  const clock = new THREE.Clock();
  renderer.setAnimationLoop(() => {
    const dt = Math.min(clock.getDelta(), 0.05);
    if (!onScreen || paused) return;
    if (target) {
      const d = (target.y - rotY) % (Math.PI * 2);
      rotY += (((d + Math.PI * 3) % (Math.PI * 2)) - Math.PI) * 0.08; rotX += (target.x - rotX) * 0.08;
      if (Math.abs(target.x - rotX) < 0.002) target = null;
    } else if (!drag && !light) rotY += dt * 0.12;
    world.rotation.set(rotX, rotY, 0);
    for (const k of Object.values(markers)) {
      if (k.flash > 0) { k.flash = Math.max(0, k.flash - dt * 1.2); const s = 1 + k.flash * 2.5; k.halo.scale.set(s, s, s); }
    }
    renderer.render(scene, camera);
  });
  return { focus, setPaused: p => { paused = p; } };
}
