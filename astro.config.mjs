// @ts-check
import { defineConfig } from 'astro/config';

import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  // TODO: vor Deployment auf die echte Domain anpassen
  site: 'https://meine-domain.de',
  integrations: [sitemap()]
});