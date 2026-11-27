// @ts-check
import { defineConfig } from 'astro/config';
import { SITE } from './src/data/site.ts';

// https://astro.build/config
export default defineConfig({
  site: SITE.url,
  // GitHub Pages: the deploy workflow passes --site/--base, so nothing to change here.
  // Deploying a sub-path elsewhere? Set it here: base: '/<path>',
});
