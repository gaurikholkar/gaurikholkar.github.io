import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  // Update site to your custom domain
  site: 'https://gauri-k.com',
  base: '/',
  integrations: [mdx(), sitemap()],
});