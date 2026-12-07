# The Line — código fuente de franvicenplazagonzalez.es

Web-currículum 3D de Francisco Vicente Plaza González (ES/EN/DE). La rama `main` de este repo es la versión compilada que sirve GitHub Pages; esta rama `source` es el código fuente.

## Stack
Vite 6 · three.js 0.170 · GSAP 3 + ScrollTrigger · Lenis · Vitest + jsdom.

## Estructura
- `index.html` — contenido semántico (textos vía `data-i18n`).
- `src/i18n/{es,en,de}.js` — diccionarios (mismas claves en los tres).
- `src/data/` — perfil, países y clientes.
- `src/scene/` — 3D: `renderer.js` (escena, cámara, explosión y montaje), `nbp.js` (máquina nueva estilo NBP 950), `machine.js` + `delta.js` (máquina antigua que explota), `assembly.js` (lógica pura del montaje por scroll), `field.js` (campo de riego final), `scroll.js`.
- `src/ui/` — HMI, CV imprimible (`recruiter.js`), vídeo (`story.js`), países, etc.
- `src/music.js` + `src/sampler.js` — música generativa reggae (muestras FluidR3 GM, CC BY 3.0, en `public/audio`).
- `film/film.html` — vídeo animado (se renderiza con `scripts/film-render.mjs`).
- `tests/` — 115 tests. Los términos personales prohibidos van en `tests/.private-terms` (no se sube).

## Uso
```
npm install
npx vitest run      # tests
npx vite build      # genera dist/
```
Publicar: copiar `dist/*` a la rama `main` (borrando antes `assets/`) y hacer push.

**No editar a mano los archivos compilados de `main`:** cualquier cambio va aquí y luego se recompila.
