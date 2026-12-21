// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { fileURLToPath } from 'node:url';
import projectData from './src/data/projects.json' with { type: 'json' };

const SITE = 'https://smartcitydholera.in';

// Placeholder project pages are marked noindex, so keep them out of the sitemap too.
const noindexUrls = new Set(
  projectData.projects
    .filter((p) => p.placeholder)
    .map((p) => `${SITE}/projects/${p.slug}/`),
);

export default defineConfig({
  site: SITE,
  trailingSlash: 'always',
  build: { format: 'directory', inlineStylesheets: 'auto' },
  prefetch: { prefetchAll: false, defaultStrategy: 'hover' },
  compressHTML: true,
  integrations: [
    sitemap({
      filter: (page) => !noindexUrls.has(page) && !page.includes('/404'),
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
    resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
  },
});
