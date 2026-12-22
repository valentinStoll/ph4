// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import devPdf from './scripts/dev-pdf.mjs';
import aesthetik, { AESTHETIK_DIST, aesthetikBuild } from './scripts/aesthetik-integration.mjs';

// Deployment target is configurable so the GitHub Pages workflow can set
// the final origin and sub-path without code changes. The fallback is the
// planned domain (Valentin, 2026-12-22: "eigene Domain, ph4-sauerteig.de"),
// at the root. It only names the origin for the sitemap: canonical, og:url,
// the robots.txt sitemap line and the PDF address still appear only when
// PH4_SITE is set, as the workflow does (docs/livegang.md, "Domain").
const site = process.env.PH4_SITE ?? 'https://ph4-sauerteig.de';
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
    // Internal check pages (/test/), the PDF print pages (/pdf/), the image sources (/og/) and the aesthetics gallery stay out of the sitemap,
    // and so does the Impressum (noindex, Valentin 2026-12-22).
    sitemap({
      filter: (page) => !/\/(test|pdf|og|aesthetik|impressum)\//.test(new URL(page).pathname),
    }),
  ],
});
