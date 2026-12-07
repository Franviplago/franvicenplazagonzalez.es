import { describe, it, expect, vi, beforeEach } from 'vitest';
import { bootLines, initPreloader } from '../src/ui/preloader.js';
import { createAudio } from '../src/audio.js';
import { createLine } from '../src/state/line.js';
import { initFolder } from '../src/ui/folder.js';

describe('boot log', () => {
  it('ends at 100% in every language', () => {
    for (const l of ['de', 'en', 'es']) expect(bootLines(l).at(-1)).toMatch(/100%$/);
  });
});

describe('audio', () => {
  it('never creates an AudioContext before it is enabled', () => {
    const spy = vi.fn(); window.AudioContext = spy;
    const a = createAudio(); a.clack(); a.setProgress(0.5); a.music(true);
    expect(spy).not.toHaveBeenCalled();
  });
});

describe('preloader', () => {
  beforeEach(() => {
    document.body.innerHTML = `<div id="preloader"><span id="pl-pct"></span><pre id="pl-log"></pre><i id="pl-bar"></i>
      <div id="pl-enter" hidden><button id="enter-sound"></button><button id="enter-mute"></button></div></div>`;
  });
  it('entering without sound hides the loader and calls onEnter(false)', async () => {
    const onEnter = vi.fn();
    initPreloader(createLine(), () => 'en', onEnter, { fast: true });
    await new Promise(r => setTimeout(r, 30));
    expect(document.getElementById('pl-enter').hidden).toBe(false);
    document.getElementById('enter-mute').click();
    expect(onEnter).toHaveBeenCalledWith(false);
    expect(document.getElementById('preloader').classList.contains('done')).toBe(true);
  });
});

describe('folder', () => {
  it('toggles the confidential panel and aria-expanded', () => {
    document.body.innerHTML = `<button id="folder-btn" aria-expanded="false"><span class="folder-act"></span></button><div id="folder-panel" hidden></div>`;
    initFolder(() => 'en');
    const b = document.getElementById('folder-btn');
    b.click();
    expect(document.getElementById('folder-panel').hidden).toBe(false);
    expect(b.getAttribute('aria-expanded')).toBe('true');
    b.click();
    expect(document.getElementById('folder-panel').hidden).toBe(true);
  });
});
