# Performance and accessibility (task 5.2)

Lighthouse cannot run in the build sandbox (no local port, no DevTools-driven Chrome). The numbers below are proxies measured with
`node scripts/measure-perf.mjs` (Playwright + CDP, Chromium, 390x844, DPR 2, `Emulation.setCPUThrottlingRate` 4x, median of 3 runs,
first 5 s after load). Limits of the proxy:

- Network throttling is not applied: the site is served by request interception, which bypasses `Network.emulateNetworkConditions`.
  LCP/FCP are therefore CPU-bound only and far too optimistic; the transferred bytes are the honest network indicator.
- Transferred bytes are what GitHub Pages sends: text (HTML/CSS/JS) as gzip size, binary files as is.
- TBT is the sum of `longtask` entries minus 50 ms each; CLS from `layout-shift` entries without recent input.

## Before / after

| Metric (390x844, 4x CPU) | Home before | Home after | BR-01 before | BR-01 after |
| --- | --- | --- | --- | --- |
| JS (gzip) | 78.1 KB | 10.6 KB | 77.9 KB | 10.5 KB |
| CSS (gzip) | 6.7 KB | 6.8 KB | 8.6 KB | 8.7 KB |
| Fonts | 173.3 KB | 143.4 KB | 198.7 KB | 143.7 KB |
| Images | 2458 KB | 647 KB | 1178 KB | 276 KB |
| HTML (gzip) | 9.2 KB | 7.2 KB | 12.5 KB | 10.4 KB |
| Total | 2725 KB | 815 KB | 1476 KB | 449 KB |
| TBT | 0 ms | 0 ms | 0 ms | 18 ms (one 81 ms task, not script) |
| CLS | 0 | 0 | 0 | 0 |
| LCP (CPU-bound only) | 136 ms | 120 ms | 148 ms | 148 ms |

TBT was already below 50 ms per task before the change; the JS size, not main-thread time, was the problem (React runtime for one nav).

## What changed

1. **MorphNav is vanilla TypeScript** (`src/lib/morphNav.ts`, bound through `onEachPageLoad`) instead of a React island. Markup is plain
   Astro (`MorphNav.astro`); the link list lives in a `<template>` and is cloned into the panel on open (the panel is still absent
   from the DOM while closed). Behaviour, classes, aria attributes, focus trap, Esc, outside-tap swallow (B-060), inert background, scroll hide
   and the morph are unchanged; the existing nav tests are the guard. `react`, `react-dom`, `@astrojs/react` and their types were removed
   (nothing else used them). `client:idle` was not tried separately: it would not have reduced the 69 KB of React JS, only delayed it.
2. **Textures**: concrete A/B (2 x 540 KB JPEG, on every page) now AVIF (~90 KB each) through `image-set()` with the JPEG as fallback;
   the loaf sprite (1.3 MB PNG, home and starter) is lossless WebP (364 KB) with the PNG as fallback. Created by
   `scripts/optimize-textures.mjs` (originals stay for the PDF and OG pages).
3. **Fonts**: the `@fontsource/*/latin-ext-*` CSS files ship without `unicode-range`, so every page downloaded the seven latin-ext faces
   although no German glyph needs them. They are now declared in `src/styles/fonts.css` with the proper `unicode-range` and load only on demand.
   The four above-the-fold faces (stencil 900, display 900, Schibsted 400, Martian Mono 400, latin) are preloaded in `BaseLayout.astro`.
   All faces already use `font-display: swap` and only the weights from SPEC are shipped.
4. **Images**: checked, no change needed. Recipe photos are `astro:assets` Pictures (AVIF + WebP + JPEG fallback) with width/height and `sizes`;
   the BR-0x hero photo is `loading="eager" fetchpriority="high"`, everything below is lazy.
5. **Concrete crossfade** (`body::before`, opacity animation): idle for 4 s on BR-01 shows 0 style recalculations, 0 layouts and 3 ms
   task time, so the animation runs on the compositor and causes no repaint. Nothing to fix. (On home the loaf sprite animation costs
   about 240 style recalcs in 4 s, 26 ms total, which is negligible.) A real DevTools trace is still worth one look by Valentin.
6. **No client JS where not needed**: `/pdf/*` and `/og/*` ship no script at all. 404 ships only router, nav and the page-wipe script
   (`BaseLayout`); impressum and datenschutz add the reveal script. No page ships a framework runtime any more.

Remaining weight on home: loaf sprite 364 KB (needed for the animation, lazy-loading would delay the LCP-adjacent hero) and the two concrete
tiles 180 KB. The second concrete tile (B, crossfade layer) could be deferred if mobile LCP on a slow network turns out to suffer.

## Accessibility checklist (task 5.2)

Automated in `tests/accessibility.spec.ts` for every page (home, starter, 3 recipes, impressum, datenschutz, 404) in all 7 Playwright projects:

- axe with `wcag2a`, `wcag2aa`, `wcag21a`, `wcag21aa`, `wcag22aa` and `best-practice` tags: 0 violations. That covers aria-* validity,
  link distinguishability (`link-in-text-block`), form labels, image alt, landmarks, touch target size (WCAG 2.5.8 `target-size`).
- `lang="de"`, a unique non-empty `<title>` per page, exactly one h1, no skipped heading level, every `<img>` has an `alt`.
- Text contrast: axe reports `color-contrast` as "needs review" everywhere because the background is a texture image, so the test computes it:
  every visible text node against its nearest opaque background (or the darkest concrete pixel). Body text ink on concrete/paper is far above AA.
- One real finding fixed: the dimension-line label (12 px, accent blue on concrete) was 3.7:1 worst case (about 4.2:1 on the mean tone). The label is
  now ink; the dimension line and its ticks stay accent. This is a small change to the mockup look driven by AA.
- Not covered here: Lighthouse itself (cannot run), screen reader pass.
