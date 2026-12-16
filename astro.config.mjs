// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import devPdf from './scripts/dev-pdf.mjs';

// Deployment target is configurable so the GitHub Pages workflow can set
// the final origin and sub-path without code changes.
const site = process.env.PH4_SITE ?? 'https://example.org';
const base = process.env.PH4_BASE ?? '/';

export default defineConfig({
  site,
  base,
  output: 'static',
  trailingSlash: 'always',
  integrations: [
    react(),
    // `astro dev` only: renders /pdf/<slug>.pdf and the preview on demand (see scripts/dev-pdf.mjs).
    devPdf(),
    // Internal check pages (/test/) the PDF print pages (/pdf/) and the image sources (/og/) stay out of the sitemap.
    sitemap({
      filter: (page) => !/\/(test|pdf|og)\//.test(new URL(page).pathname),
    }),
  ],
});
