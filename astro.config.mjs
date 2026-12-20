// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import devPdf from './scripts/dev-pdf.mjs';
import aesthetik, { AESTHETIK_DIST, aesthetikBuild } from './scripts/aesthetik-integration.mjs';

// Deployment target is configurable so the GitHub Pages workflow can set
// the final origin and sub-path without code changes.
const site = process.env.PH4_SITE ?? 'https://example.org';
const base = process.env.PH4_BASE ?? '/';

export default defineConfig({
  site,
  base,
  output: 'static',
  // Aesthetics round: `npm run build:aesthetik` builds the variants into their own folder.
  ...(aesthetikBuild() ? { outDir: `./${AESTHETIK_DIST}` } : {}),
  trailingSlash: 'always',
  integrations: [
    // `astro dev` only: renders /pdf/<slug>.pdf and the preview on demand (see scripts/dev-pdf.mjs).
    devPdf(),
    // Aesthetics round: gallery /aesthetik/ in dev and in the aesthetics build only (see scripts/aesthetik-integration.mjs).
    aesthetik(),
    // Internal check pages (/test/), the PDF print pages (/pdf/), the image sources (/og/) and the aesthetics gallery stay out of the sitemap.
    sitemap({
      filter: (page) => !/\/(test|pdf|og|aesthetik)\//.test(new URL(page).pathname),
    }),
  ],
});
