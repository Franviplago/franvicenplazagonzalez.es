import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { SHOTS } from './renderer.js';

gsap.registerPlugin(ScrollTrigger);

const SECTIONS = ['formado', 'llenado', 'sellado', 'contact'];
const SHOT_SECTIONS = ['formado', 'llenado', 'machines', 'sellado', 'contact'];

// Wire scroll: smooth scrolling, chapter tint on <body>, active nav item, camera flight between stations.
export function initScroll(scene, { light, lite = false, onProgress } = {}) {
  let lenis = null;
  if (!light && !lite) { // native scrolling is better on touch screens
    lenis = new Lenis({ lerp: 0.09 });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(t => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  }

  SECTIONS.forEach((id, i) => {
    const el = document.getElementById(id); if (!el) return;
    ScrollTrigger.create({
      trigger: el, start: 'top 60%', end: 'bottom 40%',
      onToggle: self => {
        if (self.isActive) {
          document.body.dataset.ch = String(i + 1);
          document.querySelectorAll('.hmi-nav button').forEach(b => b.classList.toggle('on', b.dataset.go === id));
        } else if (i === 0 && self.direction < 0) {
          document.body.dataset.ch = '0';
          document.querySelectorAll('.hmi-nav button').forEach(b => b.classList.remove('on'));
        }
      }
    });
  });

  if (scene) {
    const c = scene.cam;
    const to = s => ({ px: s.p[0], py: s.p[1], pz: s.p[2], lx: s.l[0], ly: s.l[1], lz: s.l[2], ease: 'power1.inOut' });
    SHOT_SECTIONS.forEach((id, i) => {
      const el = document.getElementById(id); if (!el) return;
      const from = i === 0 ? SHOTS.hero : SHOTS[SHOT_SECTIONS[i - 1]];
      gsap.fromTo(c, to(from), {
        ...to(SHOTS[id]), immediateRender: false,
        scrollTrigger: { trigger: el, start: 'top bottom', end: 'top 25%', scrub: light ? true : 1.2 }
      });
    });
  }

  // the jump from the factory to the irrigation field, across the contact section
  if (scene?.setJump) {
    ScrollTrigger.create({ trigger: '#contact', start: 'top 80%', end: 'top 30%', scrub: light ? true : 0.6, onUpdate: self => scene.setJump(self.progress) });
  }

  if (onProgress) {
    ScrollTrigger.create({ start: 0, end: 'max', onUpdate: self => onProgress(self.progress) });
  }

  const goTo = id => {
    const el = document.getElementById(id); if (!el) return;
    if (lenis) lenis.scrollTo(el, { offset: -60, duration: 1.6 }); else el.scrollIntoView();
  };
  return { lenis, goTo, refresh: () => ScrollTrigger.refresh() };
}
