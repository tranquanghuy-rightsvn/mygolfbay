import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { CHECKED_ISO } from './src/data/config.ts';
export default defineConfig({
  site: 'https://mygolfbay.com',
  outDir: './html', // the finished website: this folder is the web root
  image: { service: { entrypoint: './image-service.mjs' } },
  trailingSlash: 'always',
  integrations: [sitemap({ namespaces: { news: false, xhtml: false, image: false, video: false }, serialize: (item) => ({ ...item, lastmod: CHECKED_ISO }) })],
});
