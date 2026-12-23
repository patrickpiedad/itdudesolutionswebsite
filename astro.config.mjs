// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Static website.
export default defineConfig({
  site: 'https://itdudesolutions.de',
  base: '/',
  integrations: [sitemap()],
});
