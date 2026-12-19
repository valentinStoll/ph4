// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import devPdf from './scripts/dev-pdf.mjs';
import ideas, { IDEAS_DIST, ideasBuild } from './scripts/ideas-integration.mjs';

// Deployment target is configurable so the GitHub Pages workflow can set
// the final origin and sub-path without code changes.
const site = process.env.PH4_SITE ?? 'https://example.org';
const base = process.env.PH4_BASE ?? '/';

export default defineConfig({
  site,
  base,
  output: 'static',
  // Ideas round: `npm run build:ideen` builds the prototypes into their own folder.
  ...(ideasBuild() ? { outDir: `./${IDEAS_DIST}` } : {}),
  trailingSlash: 'always',
  integrations: [
    // `astro dev` only: renders /pdf/<slug>.pdf and the preview on demand (see scripts/dev-pdf.mjs).
    devPdf(),
    // Ideas round: gallery /ideen/ in dev and in the ideas build only (see scripts/ideas-integration.mjs).
    ideas(),
    // Internal check pages (/test/) the PDF print pages (/pdf/), the image sources (/og/) and the ideas gallery stay out of the sitemap.
    sitemap({
      filter: (page) => !/\/(test|pdf|og|ideen)\//.test(new URL(page).pathname),
    }),
  ],
});
