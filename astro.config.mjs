// @ts-check
import { defineConfig } from 'astro/config';
import { SITE } from './src/data/site.ts';

// https://astro.build/config
export default defineConfig({
  site: SITE.url,
  // GitHub Pages project site (https://<user>.github.io/<repo>)? Uncomment and set:
  // base: '/<repo>',
});
