import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://gauri-k.com',
  base: '/',
  redirects: {
    '/publications': '/research',
    '/talks': '/research',
    '/resources': '/',
    '/posts': '/',
    '/bookmarks': '/',
    '/tags': '/',
  },
  integrations: [
    mdx(),
    sitemap({
      filter: (page) =>
        page === 'https://gauri-k.com/' ||
        page === 'https://gauri-k.com/research/',
    }),
  ],
});
