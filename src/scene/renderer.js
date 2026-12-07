import * as THREE from 'three';
import gsap from 'gsap';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { buildNBP, PART_ORDER } from './nbp.js';
import { buildField, FIELD_SHOT } from './field.js';
import { partProgress, flyPose, fromFor, jumpState, explodeProgress, rnd, easeOut } from './assembly.js';
import { buildMachine, setTower as setOldTower, part as oldPart, MAT as OLDMAT, TABLE_Y } from './machine.js';
import { createDelta } from './delta.js';

export function hasWebGL() {
  try {
    const c = document.createElement('canvas');
    return !!(window.WebGLRenderingContext && (c.getContext('webgl2') || c.getContext('webgl')));
  } catch (e) { return false; }
}

const mq = q => (window.matchMedia ? window.matchMedia(q).matches : false);
// no motion at all: only when the visitor asked for reduced motion
export function prefersLight() { return mq('(prefers-reduced-motion: reduce)'); }
// cheaper rendering on phones/tablets (lower resolution, no shadows), motion stays on
export function isLite() { return mq('(pointer: coarse)') || (typeof innerWidth === 'number' && innerWidth < 700); }

// Camera stops along the machine: hero overview, then each module, then pull back before the jump.
export const SHOTS = {
  hero: { p: [7.5, 6.0, 18.5], l: [0.2, 2.3, 0] },
  formado: { p: [-3.5, 4.8, 14], l: [-1.4, 2.4, 0] },
  llenado: { p: [3.5, 6.2, 13.5], l: [-0.6, 2.6, 0] },
  machines: { p: [11, 5.0, 11], l: [0.8, 2.5, 0] },
  sellado: { p: [7.5, 4.4, 11.5], l: [1.4, 2.6, 0] },
  contact: { p: [3.5, 7.5, 17], l: [0, 2.2, 0] }
};

export function initScene(canvas, line, { webgl = hasWebGL(), light = prefersLight(), lite = isLite(), onBreak = () => {} } = {}) {
  if (!webgl) { document.documentElement.classList.add('no-webgl'); return null; }
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: !lite, alpha: true, powerPreference: 'high-performance' });
  } catch (e) { document.documentElement.classList.add('no-webgl'); return null; }
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, light || lite ? 1.25 : 1.75));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.95;
  renderer.shadowMap.enabled = !light && !lite;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;

  const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 200);
  const cam = { px: SHOTS.hero.p[0], py: SHOTS.hero.p[1], pz: SHOTS.hero.p[2], lx: SHOTS.hero.l[0], ly: SHOTS.hero.l[1], lz: SHOTS.hero.l[2] };

  scene.add(new THREE.HemisphereLight(0xe6edf5, 0x1a1410, 0.6));
  const key = new THREE.DirectionalLight(0xffffff, 2.4);
  key.position.set(6, 12, 9); key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048);
  Object.assign(key.shadow.camera, { left: -16, right: 16, top: 12, bottom: -10, near: 1, far: 60 });
  key.shadow.bias = -0.0004;
  const rim = new THREE.DirectionalLight(0xff7a33, 1.2); rim.position.set(-8, 5, -6);
  scene.add(key, rim);

  const floor = new THREE.Mesh(new THREE.CircleGeometry(18, 64), new THREE.ShadowMaterial({ opacity: 0.4 }));
  floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; scene.add(floor);

  const nbp = buildNBP();
  nbp.group.traverse(o => { if (o.isMesh && o.material?.transparent) o.castShadow = false; });
  const rig = new THREE.Group(); rig.add(nbp.group); scene.add(rig);
  const parts = PART_ORDER.map((name, i) => { const g = nbp.parts[name]; const home = g.userData.home; return { g, home, from: fromFor(home, i) }; });

  // the previous machine (blister line + delta robot cell) greets the visitor and blows apart on the first scroll
  const old = new THREE.Group(); old.position.x = -2.6; old.scale.setScalar(0.8); scene.add(old);
  const oldMachine = buildMachine(); old.add(oldMachine);
  oldMachine.traverse(o => { if (o.isMesh && o.material?.transparent) o.castShadow = false; });
  const cell = new THREE.Group(); cell.position.set(8.6, 0, 0); old.add(cell);
  for (const [x, z] of [[-1.1, -1.05], [1.1, -1.05], [-1.1, 1.05], [1.1, 1.05]]) {
    const post = new THREE.Mesh(new THREE.BoxGeometry(0.12, 4.4, 0.12), OLDMAT.brushed); post.position.set(x, 2.2, z); post.castShadow = true; cell.add(post);
  }
  for (const [w, d, x, z] of [[2.4, 0.1, 0, -1.05], [2.4, 0.1, 0, 1.05], [0.1, 2.2, -1.1, 0], [0.1, 2.2, 1.1, 0]]) {
    const beam = new THREE.Mesh(new THREE.BoxGeometry(w, 0.12, d), OLDMAT.brushed); beam.position.set(x, 4.4, z); cell.add(beam);
  }
  const beltIn = new THREE.Mesh(new THREE.BoxGeometry(4.2, 0.08, 0.62), OLDMAT.rubber); beltIn.position.set(-0.9, TABLE_Y - 0.25, 0.38); cell.add(beltIn);
  const delta = createDelta(OLDMAT); delta.group.position.set(0, TABLE_Y - 0.21 + 1.32 + 0.17, 0); cell.add(delta.group);
  const rollA = oldPart(oldMachine, 'rollAG'), rollB = oldPart(oldMachine, 'rollBG');
  const shards = [
    ...oldMachine.children.map(o => ({ o, centre: { x: 0, y: 2.6, z: 0 } })),
    ...cell.children.map(o => ({ o, centre: { x: 0, y: 2.4, z: 0 } }))
  ].map(({ o, centre }, i) => ({ o, centre, i, home: { x: o.position.x, y: o.position.y, z: o.position.z }, rot: o.rotation.clone(), scale: o.scale.clone() }));
  let broke = false;

  const field = buildField();
  field.group.visible = false; scene.add(field.group);
  const fog = new THREE.Fog(0xf6d7b0, 30, 95);

  let progress = 0, jump = 0, assembled = light;
  const clamp01 = x => Math.max(0, Math.min(1, x));

  // the old machine breaks with real physics: pieces are thrown out, fall, bounce, rest and fade;
  // scrolling back to the top rebuilds it (pieces drop back into place)
  const GRAVITY = 16, burst = { mode: 'home', t: 0 };
  old.updateMatrixWorld(true);
  shards.forEach(sh => {
    const b = new THREE.Box3().setFromObject(sh.o);
    sh.bot = Math.max(0.05, sh.home.y - b.min.y / old.scale.y);
    sh.pos = new THREE.Vector3(sh.home.x, sh.home.y, sh.home.z);
    sh.vel = new THREE.Vector3(); sh.rr = new THREE.Vector3(); sh.w = new THREE.Vector3(); sh.ss = 1; sh.delay = 0;
  });
  function applyShard(sh) {
    sh.o.position.copy(sh.pos);
    sh.o.rotation.set(sh.rot.x + sh.rr.x, sh.rot.y + sh.rr.y, sh.rot.z + sh.rr.z);
    const k = Math.max(sh.ss, 0.001); sh.o.scale.set(sh.scale.x * k, sh.scale.y * k, sh.scale.z * k);
  }
  function placeOld(e) {
    if (assembled) { old.visible = e < 1; return; }
    if (e > 0.12 && (burst.mode === 'home' || burst.mode === 'in')) {
      burst.mode = 'out'; burst.t = 0; old.visible = true;
      shards.forEach(sh => {
        const { home, centre, i } = sh;
        let dx = home.x - centre.x, dy = home.y - centre.y + 0.6, dz = home.z - centre.z + 0.5;
        const len = Math.hypot(dx, dy, dz) || 1; dx /= len; dy /= len; dz /= len;
        const sp = 5 + rnd(i + 21) * 6;
        sh.vel.set(dx * sp, dy * sp + 3 + rnd(i + 9) * 3, dz * sp);
        const w = 4 + rnd(i + 5) * 6;
        sh.w.set((rnd(i + 1) - 0.5) * 2 * w, (rnd(i + 2) - 0.5) * 2 * w, (rnd(i + 3) - 0.5) * 2 * w);
        sh.delay = Math.min(0.12, len * 0.02);
      });
    } else if (e === 0 && (burst.mode === 'out' || burst.mode === 'gone')) {
      const fromSky = burst.mode === 'gone';
      burst.mode = 'in'; burst.t = 0; old.visible = true;
      shards.forEach(sh => {
        const i = sh.i;
        sh.from = fromSky
          ? { p: new THREE.Vector3(sh.home.x, sh.home.y + 5 + rnd(i + 31) * 3, sh.home.z), r: new THREE.Vector3((rnd(i + 1) - 0.5) * 0.6, (rnd(i + 2) - 0.5) * 0.6, (rnd(i + 3) - 0.5) * 0.6), s: 1 }
          : { p: sh.pos.clone(), r: sh.rr.clone(), s: sh.ss };
      });
    }
  }
  function stepOld(dt) {
    const mode = burst.mode;
    if (mode === 'home' || mode === 'gone') return;
    burst.t += dt; const T = burst.t;
    if (mode === 'out') {
      const drag = Math.exp(-0.6 * dt);
      shards.forEach(sh => {
        if (T < sh.delay) return;
        const v = sh.vel;
        v.y -= GRAVITY * dt; v.multiplyScalar(drag);
        sh.pos.addScaledVector(v, dt); sh.rr.addScaledVector(sh.w, dt);
        if (sh.pos.y < sh.bot) {
          sh.pos.y = sh.bot;
          if (v.y < -1.2) { v.y = -v.y * 0.32; v.x *= 0.6; v.z *= 0.6; sh.w.multiplyScalar(0.55); }
          else { v.y = 0; const fr = Math.exp(-6 * dt); v.x *= fr; v.z *= fr; sh.w.multiplyScalar(fr); }
        }
        if (T > 0.9) { const u = clamp01((T - 0.9) / 0.5); sh.ss = 1 - u * u * (3 - 2 * u); sh.pos.y -= dt * u * 1.5; }
        applyShard(sh);
      });
      if (T > 1.4) { burst.mode = 'gone'; old.visible = false; }
    } else if (mode === 'in') {
      let done = true;
      shards.forEach(sh => {
        const u = clamp01((T - sh.i * 0.025) / 0.9); if (u < 1) done = false;
        const e = easeOut(u), f = sh.from, h = sh.home;
        sh.pos.set(f.p.x + (h.x - f.p.x) * e, f.p.y + (h.y - f.p.y) * e, f.p.z + (h.z - f.p.z) * e);
        sh.rr.copy(f.r).multiplyScalar(1 - e); sh.ss = f.s + (1 - f.s) * e;
        applyShard(sh);
      });
      if (done) burst.mode = 'home';
    }
  }
  // new machine: parts stay hidden until their turn, then fly in from beyond the screen edges
  function placeParts() {
    const e = assembled ? 1 : explodeProgress(progress);
    placeOld(e);
    if (e > 0.12 && !broke) { broke = true; onBreak(); } else if (e === 0) broke = false;
    parts.forEach(({ g, home, from }, i) => {
      const k = assembled ? 1 : partProgress(progress, i, parts.length);
      g.visible = k > 0;
      const p = flyPose(k, home, from);
      g.position.set(p.x, p.y, p.z); g.rotation.set(p.rx, p.ry, p.rz);
    });
  }
  placeParts();

  const flash = document.querySelector('.jump-flash');
  function applyJump() {
    const j = jumpState(jump);
    rig.visible = j.machine; floor.visible = j.machine;
    field.group.visible = j.field;
    scene.background = j.field ? field.sky : null;
    scene.fog = j.field ? fog : null;
    if (flash) flash.style.opacity = String(j.flash);
    document.body.classList.toggle('in-field', j.field);
  }

  // drag to rotate (springs back)
  let drag = null, yaw = 0, yawVel = 0;
  canvas.addEventListener('pointerdown', e => { drag = { x: e.clientX, yaw }; });
  addEventListener('pointerup', () => { drag = null; });
  addEventListener('pointermove', e => { if (drag) yaw = Math.max(-0.9, Math.min(0.9, drag.yaw + (e.clientX - drag.x) * 0.004)); });

  function resize() {
    const w = innerWidth, h = innerHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.fov = w / h < 1 ? 58 : 36;
    // push the machine to the right half on wide screens so text can sit on the left
    if (w > 900) camera.setViewOffset(w, h, -w * 0.14, 0, w, h); else camera.clearViewOffset();
    camera.updateProjectionMatrix();
  }
  addEventListener('resize', resize); resize();

  const running = () => line.state === 'running';
  const syncState = state => { nbp.setTower(state); setOldTower(oldMachine, state); if (state === 'estop') gsap.globalTimeline.pause(); else gsap.globalTimeline.resume(); };
  line.on(syncState); syncState(line.state);

  const clock = new THREE.Clock();
  const look = new THREE.Vector3();
  let visible = true;
  document.addEventListener('visibilitychange', () => { visible = !document.hidden; });
  renderer.setAnimationLoop(() => {
    const dt = Math.min(clock.getDelta(), 0.05);
    if (!visible) return;
    if (line.state !== 'estop') {
      if (!drag) { yawVel += (0 - yaw) * 0.02; yawVel *= 0.85; yaw += yawVel; }
      rig.rotation.y = yaw;
      if (!light) { nbp.update(dt, running()); if (old.visible && running()) { delta.update(dt, true); if (rollA) rollA.rotation.z -= dt * 1.6; if (rollB) rollB.rotation.z += dt * 2.9; } if (field.group.visible) field.update(dt); stepOld(dt); }
      if (jump > 0) { // fly up out of the hall, land above the field
        const j = Math.min(1, jump), up = j < 0.5 ? j * 2 : (1 - j) * 2;
        const s = j < 0.5 ? { p: [cam.px, cam.py, cam.pz], l: [cam.lx, cam.ly, cam.lz] } : FIELD_SHOT;
        camera.position.set(s.p[0], s.p[1] + up * up * 14, s.p[2] + up * 4);
        camera.lookAt(look.set(s.l[0], s.l[1] + up * 6, s.l[2]));
      } else {
        camera.position.set(cam.px, cam.py, cam.pz);
        camera.lookAt(look.set(cam.lx, cam.ly, cam.lz));
      }
    }
    renderer.render(scene, camera);
  });

  return {
    camera, cam, nbp, field,
    setProgress(p) { progress = p; if (!assembled) placeParts(); },
    setJump(k) { jump = Math.max(0, Math.min(1, k)); applyJump(); },
    // the preloader waits on this; the real assembly is driven by scroll
    assemble: () => gsap.to({}, { duration: 0.2 }),
    dispose() { renderer.setAnimationLoop(null); renderer.dispose(); }
  };
}
