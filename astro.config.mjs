// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Static website. The two legal routes are drafts until reviewed.
export default defineConfig({
  site: 'https://itdudesolutions.de',
  base: '/',
  integrations: [sitemap({
    filter: (page) => !['/impressum/', '/datenschutz/'].includes(new URL(page).pathname),
  })],
});
