# pH4

A personal reference book of tested sourdough recipes, built as a static website.
The content is German; the code is English.

**Target domain:** https://ph4-sauerteig.de

## What it is

pH4 collects my own sourdough recipes, the way I actually bake them. It is not a blog and
not a tutorial.

The design treats bread baking as precise craft: grams, percentages, times, sequences. Each
recipe is laid out like a technical drawing, with a parts list, a work plan, a title block and
dimension lines. Above that sits a personal layer of pencil notes in the margin. The visual
language draws on technical drawing, brutalism and minimalism, with references to
architecture, fashion and art, and uses it to present a traditional craft. The palette is
small: black, paper, pencil grey and one blue accent.

## Engineering notes

- **Astro, static output.** `output: 'static'`, no server. Interactive parts (plan and
  amount toggles, flour variants, navigation, bake mode) are small Astro `<script>` modules
  that enhance server-rendered HTML; pages work without them. No UI framework runtime is
  shipped.
- **Scaled recipe amounts.** Every recipe can be scaled to 0.5×, 0.75×, 1×, 1.5× and 2×
  (`src/lib/scaling.ts`). The state lives in the URL (`?menge=2`, together with `?plan=` and
  `?variante=`), so a scaled recipe can be linked (`src/lib/recipeControls.ts`).
- **Generated print PDFs.** After `astro build`, `scripts/build-pdfs.mjs` renders a print page
  per recipe × flour variant × plan × amount to a one-page A4 PDF with headless Chromium and
  checks that nothing overflows the sheet. That is currently 150 PDFs for 7 recipes, plus a
  preview image per recipe. File naming: `src/lib/pdfAssets.ts`.
- **Step drawings as SVG.** The work steps (stretch and fold, coil fold, shaping, scoring,
  baking, feeding the starter, …) are hand-drawn-style SVG components
  (`src/components/step-graphics/`).
- **Schedule bar.** Each plan has an example schedule drawn as a horizontal bar on wide
  screens and a vertical one on phones; screen readers get a plain list instead
  (`src/components/ScheduleBar.astro`, `src/lib/schedule.ts`).
- **Accessibility.** Semantic HTML, a visible focus style (viewfinder corners,
  `src/styles/focus.css`), `prefers-reduced-motion` respected for all motion, and an axe
  run per route against WCAG 2.2 AA (`tests/accessibility.spec.ts`).
- **Performance.** No client JavaScript on pages that do not need it. Photos go through
  `astro:assets` as AVIF and WebP with explicit sizes. Fonts are self-hosted via
  `@fontsource` with `font-display: swap`.
- **Tests.** Playwright runs against the built `dist/` at 1280 px desktop, a 14" laptop size,
  390 px mobile and phone landscape, each also with reduced motion; it includes screenshot
  baselines (`tests/regression.spec.ts`). Content frontmatter is validated with Zod schemas
  (`src/content.config.ts`), and invalid content must fail the build
  (`npm run test:content`).

## Local development

Requires Node 22 (as in the deploy workflow).

    npm ci
    PLAYWRIGHT_BROWSERS_PATH=.playwright-browsers npx playwright install chromium   # once
    npm run dev           # dev server
    npm run build         # astro build + print PDFs + icons
    npm run preview       # serve the build
    npm run check         # astro check
    npm run test:visual   # content check, build, Playwright tests, screenshots

Chromium is needed for the PDFs, the icons and the tests.

## Deployment

`.github/workflows/deploy.yml` deploys to GitHub Pages. It runs only when started by hand
(`workflow_dispatch`); there is no deploy on push. The job installs Chromium, runs
`npm run check`, `npm run test:content` and `npm run build`, and uploads `dist/`.
Site origin and base path come from the workflow inputs or the repository variables
`PH4_SITE` and `PH4_BASE` (for the custom domain: `https://ph4-sauerteig.de` and `/`).

## Licence

The code is MIT licensed, see [`LICENSE`](LICENSE).

The content is not: texts, photos, video, drawings and the handwriting are © Valentin Stoll,
all rights reserved, including where they are written as SVG or drawing code. Fonts and
textures keep their own licences (SIL OFL 1.1, CC0 and others). Details in
[`CONTENT-LICENSE.md`](CONTENT-LICENSE.md) and [`licenses/`](licenses/).
