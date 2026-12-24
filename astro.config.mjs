import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { writeFileSync } from 'node:fs'; import { fileURLToPath } from 'node:url';
import { CHECKED_ISO, GUIDE_DATES } from './src/data/config.ts';
// Cloudflare answers a missing trailing slash with a temporary 307. These rules make it a permanent 301.
const redirects = { name: 'redirects', hooks: { 'astro:build:done': ({ dir, pages }) => {
  const paths = pages.map((p) => p.pathname.replace(/\/$/, '')).filter((p) => p && p !== '404');
  writeFileSync(fileURLToPath(new URL('_redirects', dir)), ['/sitemap.xml /sitemap-index.xml 301', ...paths.map((p) => `/${p} /${p}/ 301`)].join('\n') + '\n');
} } };
export default defineConfig({
  site: 'https://mygolfbay.com',
  outDir: './html', // the finished website: this folder is the web root
  image: { service: { entrypoint: './image-service.mjs' } },
  trailingSlash: 'always',
  integrations: [redirects, sitemap({ namespaces: { news: false, xhtml: false, image: false, video: false }, serialize: (item) => ({ ...item, lastmod: GUIDE_DATES[item.url.split('/').filter(Boolean).pop()]?.checked ?? CHECKED_ISO }) })],
});
