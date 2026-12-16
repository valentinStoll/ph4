# pH4 – build plan

Work top to bottom. A task is done only when every acceptance check passes and the verifier agent approved it. After each task: commit, tick it in `progress.md`.

Legend: **[P]** = can run in parallel with other [P] tasks of the same phase (separate git worktree), everything else sequential.

## Phase 0 – Setup
- **0.1 Scaffold.** Astro (latest) + `@astrojs/react` + TypeScript strict, `@astrojs/sitemap`. Scripts `dev`, `build`, `check`, `test:visual`. Prettier. `.gitignore` incl. `content/rohmaterial-aus-chat.md`.
  ✔ `npm run build` and `npm run check` pass on an empty page.
- **0.2 Assets and fonts.** Copy `public/assets/*` and `public/photos/*`; self-host the fonts listed in SPEC §1 (`@fontsource/...` or local woff2). Convert photos to AVIF/WebP via `astro:assets`.
  ✔ A test page shows every font and texture; no request to Google Fonts in the network log.
- **0.3 Test harness.** Playwright with two projects (desktop 1280×800, mobile 390×844, reduced-motion variant). Script `scripts/shoot.mjs` that saves full-page screenshots of every route into `.shots/<task>/`.
  ✔ `npm run test:visual` runs and produces screenshots.

## Phase 1 – Foundation
- **1.1 Tokens and base CSS.** CSS custom properties from SPEC §1, concrete background with crossfade, millimetre paper utility class `.mm-paper`, typography classes, 12-column grid, reduced-motion handling.
  ✔ Token page matches SPEC values exactly (verifier compares hex/fonts).
- **1.2 Content collection.** Zod schema from SPEC §9; three placeholder recipes from `content/recipes/` (BR-01 Weizenbrot, BR-02 Vollkornbrot, BR-05 Sauerteig-Toast) + starter `ST-00`.
  ✔ `astro check` validates; an invalid frontmatter fails the build.
- **1.3 Layout shell.** `BaseLayout` (head, meta, OG, favicon links, footer), `Footer`, button component with viewfinder corners, starter button with fill-from-bottom, tags.
  ✔ Keyboard focus shows viewfinder corners in accent on every interactive element.

## Phase 2 – Components ([P] where marked)
- **2.1 [P] MorphNav** (React island). SPEC §3 incl. hide-on-scroll, Esc, focus trap, hover photo preview.
  ✔ Works with keyboard only; axe has no violations; no layout shift on open.
- **2.2 [P] Schedule bar** (`ScheduleBar`, static Astro + small island for the clock toggle). Horizontal and vertical variants from recipe data, SPEC §6.
  ✔ For both plans of BR-01: no overlapping labels/notes at 1280 and 390 (check via bounding boxes in Playwright), fridge segment widest, "genießen" same height as bar.
- **2.3 [P] Starter jar** (ASCII animation island) + rhythm rows in sync.
  ✔ Loop ~14s, rows highlight in sync, static under reduced motion.
- **2.4 [P] Oven-spring loaf** (CSS sprite) + dimension line + Rock Salt margin note component with arrow SVG.
  ✔ Matches `Final-Start` reference visually.
- **2.5 [P] Reveal motion** (Fade & Sweep with dotted edge, IntersectionObserver utility).
  ✔ Smooth at 60 fps in a Chrome performance trace (no long tasks > 50 ms during the sweep); off under reduced motion.

## Phase 3 – Pages
- **3.1 Home page** per SPEC §4. Recipe rows from the collection, hover photo, mobile active row by scroll position.
  ✔ Visual compare with `reference/mockups/Final-Start.dc.html` and `Final-Mobil-Start.dc.html`.
- **3.1b Above-the-fold sizing** (priority fix from Valentin's feedback). Target viewport laptop 1512×860 (14" MacBook minus browser chrome), added as Playwright project "laptop" in `scripts/viewports.mjs` and used by `shoot.mjs` and the tests. Scale sizes down proportionally (wordmark, recipe title, hero photo, spacing) with clamp() using vh/vw so large screens still get large type; keep design, hierarchy, proportions; do not remove or reorder elements.
  ✔ At 1512×860 without scrolling: home shows the "pH4" wordmark, the complete oven-spring loaf incl. dimension line, and the CTA "Zuerst: Starter füttern"; recipe page BR-01 shows heading, photo, toggles and the headings of Stückliste and Arbeitsplan. Asserted in Playwright via bounding boxes (bottom ≤ viewport height). 1280×800 and 390×844 not worse; mobile first screen shows at least wordmark + loaf. SPEC §4/§5 updated with the new sizes and the above-the-fold rule.
- **3.1b part 2 – Layout feedback** (Valentin, added after 3.1b was done; same above-the-fold criteria stay binding). Update SPEC §4–§6 accordingly.
  1. Home: the oven-spring loaf may be larger, extending from the left up to the horizontal centre (50vw); wordmark, loaf and starter CTA stay above the fold at 1512×860.
  2. Home recipe list hover photo must not cover the name: start ~24px after the end of the name (measured per row); if there is no room, fall back to the right edge but never over the text.
  3. Recipe hero: heading a bit higher, more room below it for a 1–2 line subtitle, more space between subtitle and the first divider; 3.1b criteria still hold.
  4. BR-01 plan "An einem Tag": draft work-plan steps and schedule (same-day bulk 4–6 h at room temperature, no fridge, bake the same evening; banneton 20–30 min in the fridge before scoring). Every assumption in progress.md; texts marked as drafts.
  5. Beispiel-Zeitplan: remove the clock toggle; always show example clock times aligned to their ticks below the bar, no overlaps, readable at 1512, 1280, 390.
  6. Crumb photo frame like Stückliste/Schriftfeld: 2px ink border, paper background, caption bar at the bottom with black label "detail a" and mono caption "krume · <recipe name>", separated by 2px ink rules.
  ✔ Each point checked in Playwright where measurable (photo never overlaps name box; schedule clock labels don't overlap and sit under their ticks; above-the-fold tests green).
- **3.1c Navigation, mobile and content feedback** (Valentin). Update SPEC where relevant.
  - (a) MorphNav wordmark links to "/", "Start" first entry in the open panel; every page has an obvious way home. Mobile bug: Stückliste must be the bottom bar on the very first load and after View-Transition navigation; closed bar state CSS-only; Playwright tests for cold load and home → recipe. Mobile home: fix the starter button against Final-Mobil-Start; show the animated starter jar on mobile (reduced motion static); loaf animation unchanged.
  - (a, also) Remove the photo preview from the MorphNav panel (desktop and mobile): the open panel shows only the list of links ("Start" first). Remove the now unused preview code and image generation; update SPEC §3 (Valentin no longer wants the preview).
  - (b) Margin notes: every note attached to a meaningful target, arrow pointing exactly at it on desktop and mobile; remove notes without a sensible target. Kicker/eyebrow lines (esp. with " · "): keep only informative ones, consistent style, no decorative filler.
  - (c) Photos: oval loaf photo → BR-02 Vollkornbrot; BR-01 Weizenbrot gets the round loaf (question for Valentin). Starter page + home starter section: draft explanations (marked as drafts) on feeding ratio (1:1:1, when 1:2:2), temperature and timing, flour choice (rye whole grain usually best; Valentin often uses wheat whole grain to keep rye out of the bread since ~half the starter weight is flour that ends up in the dough; converting rye → wheat starter by feeding wheat for a few feedings); details may be paraphrased from the private raw notes, never copied verbatim.
- **3.2 Recipe page** per SPEC §5: hero, flour/plan toggles (swap amounts and steps client-side), parts list, title block, work plan, schedule, FAQ, "andere menge" scaling.
  ✔ Visual compare with `Final-Rezept` and `Final-Mobil-Rezept-Ganz`; toggles change content without reload; scaling 0.5×/1.5× correct.
- **3.3 Mobile parts list bar** (bottom sheet) + fallback stacked mode behind a flag.
  ✔ Bar never covers the last content (padding), opens and closes with keyboard and touch.
- **3.4 Starter page** `/starter`.
- **3.5 Page transition** blue wipe with View Transitions.
  ✔ Works on navigation between home and recipe; instant under reduced motion.

## Phase 4 – Extras
- **4.1 Recipe PDF** pages + build script, SPEC §8.
  ✔ One A4 PDF per recipe in `dist/pdf/`, visually compared with `PDF3-4-Lebendig-Spalte`.
  Plus (Valentin): the "Rezept als PDF" link moves down the recipe page (after Arbeitsplan/Zeitplan, before the FAQ) with a small preview image of the PDF's first page next to it, generated at build from the PDF and framed like the crumb photo.
- **4.2 Favicons and OG images** (SPEC §10), generated at build.
- **4.3 404, Impressum, Datenschutz.**
- **4.4 GitHub Pages workflow** (`.github/workflows/deploy.yml`, not triggered: `workflow_dispatch` only), configurable `site`/`base`.

## Phase 5 – Polish and review
- **5.0 Usability audit**: test the whole site like a first-time visitor on desktop (1512, 1280) and mobile (390), keyboard and touch: can every page be reached and left, is anything hidden, unclear, not clickable or not intuitive? Fix what is clearly broken; list the rest with suggestions in REPORT.md.
- **5.1 Anti-slop pass** (Hallmark skill if available), compare every page against the mockups once more.
- **5.2 Accessibility and performance**: Lighthouse a11y ≥ 95, performance ≥ 90 on mobile for home and BR-01.
- **5.3 Code review** by the reviewer agent: naming, dead code, duplication; fix findings.
- **5.3b Transition variants (low priority, after all other open tasks, before 5.4)**: build 3 alternative page-transition variants for Valentin to compare, without replacing the blue wipe and without changing SPEC. On brand (concrete, millimetre paper, Klein blue, stencil type, technical-plan motif), ~0.6–1 s, reduced motion = instant. Test page `/test/transitions/` (noindex, not in sitemap) with buttons to try each on a real navigation (switch via query parameter or localStorage; default stays the blue wipe). REPORT.md describes each variant in 2 lines.
- **5.4 Report**: write `REPORT.md` for Valentin (German): what was built, what deviates from the mockups and why, open TODOs (all `TODO(valentin)`), how to run it locally. Plus screenshot overview in `.shots/final/`.
