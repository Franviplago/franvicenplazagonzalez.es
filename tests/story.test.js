import { describe, it, expect, vi } from 'vitest';
import { storyMarkup, initStory } from '../src/ui/story.js';

describe('story film player', () => {
  it('offers captions in the three languages and shows the current one by default', () => {
    const html = storyMarkup('de');
    for (const l of ['es', 'en', 'de']) expect(html).toContain(`story.${l}.vtt`);
    expect(html).toMatch(/srclang="de"[^>]*default/);
    expect(html).not.toMatch(/srclang="es"[^>]*default/);
    expect(html).toContain('playsinline');
    expect(html).toContain('poster=');
  });
  it('opens from any [data-open-story] button and pauses the soundtrack while it plays', () => {
    document.body.innerHTML = `<button data-open-story></button><dialog id="story"><button id="story-close"></button><div id="story-body"></div></dialog>`;
    const dlg = document.getElementById('story'); dlg.showModal = vi.fn(); dlg.close = vi.fn();
    const onOpen = vi.fn();
    initStory(() => 'es', { onOpen });
    document.querySelector('[data-open-story]').click();
    expect(dlg.showModal).toHaveBeenCalled();
    expect(onOpen).toHaveBeenCalled();
    expect(document.querySelector('#story-body video')).not.toBeNull();
  });
});
