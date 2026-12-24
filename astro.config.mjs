import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://vpnlab.cc',
  trailingSlash: 'always',
  integrations: [
    sitemap({
      filter: (page) =>
        !page.includes('/search/') &&
        !page.includes('/go/') &&
        !page.includes('/404'),
    }),
  ],
  build: {
    format: 'directory',
  },
});
