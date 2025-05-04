import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

// Replace 'gaurikholkar' with your actual GitHub username if different
const githubUsername = 'gaurikholkar';
// Replace 'personal-website' with your actual repository name if different
const repoName = 'personal-website';

// https://astro.build/config
export default defineConfig({
  // Update site to your GitHub Pages root URL
  site: `https://${githubUsername}.github.io`,
  // Add the base path, which is your repository name
  base: `/${repoName}`,
  integrations: [mdx(), sitemap()],
});