import { defineConfig } from 'vite';
import { prerenderPlugin } from './src/seo/prerender.js';
import en from './src/i18n/en.js';
export default defineConfig({
  base: './',
  plugins: [prerenderPlugin(en)],
  test: { environment: 'jsdom' }
});
