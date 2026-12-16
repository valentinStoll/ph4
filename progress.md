# Progress

Status per task from docs/PLAN.md. `[x]` done (verifier PASS), `[~]` in progress, `[!]` BLOCKED (reason below).

## Phase 0
- [x] 0.1 Scaffold
- [x] 0.2 Assets and fonts
- [x] 0.3 Test harness
## Phase 1
- [x] 1.1 Tokens and base CSS
- [x] 1.2 Content collection
- [x] 1.3 Layout shell
## Phase 2
- [x] 2.1 MorphNav
- [x] 2.2 Schedule bar
- [x] 2.3 Starter jar
- [x] 2.4 Oven-spring loaf
- [x] 2.5 Reveal motion
## Phase 3
- [x] 3.1 Home page
- [x] 3.2 Recipe page
- [x] 3.1b Above-the-fold sizing (priority fix, Valentin's feedback)
- [x] 3.1b part 2 Layout feedback (Valentin: loaf size, hover photo, recipe hero spacing, BR-01 one-day plan, schedule clock, crumb frame)
- [ ] 3.1c Navigation, mobile and content feedback (a: nav home + no photo preview in MorphNav + mobile bar bug + mobile starter; b: margin notes + kickers; c: photos + starter explanations)
- [x] 3.3 Mobile parts list bar
- [x] 3.4 Starter page
- [x] 3.5 Page transition
- [x] Phase 3 review fixes
## Phase 4
- [ ] 4.1 Recipe PDF
- [ ] 4.2 Favicons and OG images
- [ ] 4.3 404, Impressum, Datenschutz
- [ ] 4.4 GitHub Pages workflow
## Phase 5
- [ ] 5.0 Usability audit
- [ ] 5.1 Anti-slop pass
- [ ] 5.2 Accessibility and performance
- [ ] 5.3 Code review
- [ ] 5.3b Transition variants (low priority; 3 alternatives on /test/transitions/, blue wipe stays default, SPEC unchanged)
- [ ] 5.4 Report

## Build environment notes (read before running anything)
- Commands run in a sandbox. **Binding a local port fails with EPERM**: `astro dev`, `astro preview`, `http-server`, Lighthouse etc. cannot listen. Do not try to work around this.
- Playwright therefore does **not** use a web server. Tests and scripts load the built site from `dist/` through request interception on a fake origin: `context.route('http://ph4.test/**', route => route.fulfill({ path: <file in dist> }))` (map `/x/` → `dist/x/index.html`, unknown → `dist/404.html` with status 404). Shared helper: `scripts/serve-dist.mjs` (`serveDist`, `discoverRoutes`, `routeSlug`, `ORIGIN`, `CHROMIUM_ARGS`). Tests import `test`/`expect` from `tests/fixtures.ts` (serving is automatic). `npm run test:visual` builds then runs Playwright; `npm run shoot -- <task> [--include-test] [--routes=/,/x/]` writes `.shots/<task>/<desktop|laptop|mobile>[-reduced]/<slug>.png`.
- Chromium must run with `--single-process` here (Mach port rendezvous is denied by the sandbox); such a browser dies when a context closes, so the fixture launches one browser per test and shoot.mjs one per variant. Pass `CHROMIUM_ARGS` to any other `chromium.launch()`.
- Playwright browsers live in the repo: `PLAYWRIGHT_BROWSERS_PATH=.playwright-browsers` (git-ignored; set in npm scripts). `~/Library/Caches` is not writable.
- npm cache is `.npm-cache/` (see `.npmrc`). Network: only the npm registry and Playwright CDN.
- Write temp files under `$TMPDIR` or `.shots/`, never `/tmp`. No `rm -rf` (denied); use `rm -r` on specific paths inside the repo if needed.
- In the sandboxed single-process Chromium, redirects (301) served via route interception are not followed (follow-up request bypasses the route → ERR_NAME_NOT_RESOLVED). Always link with trailing slashes; tests check redirects via `fileForPathname` directly.
- Viewports are defined once in `scripts/viewports.mjs`; `shoot.mjs` clears `.shots/<id>/` before shooting.
- Do not `git commit`; the orchestrator commits after verifier PASS.

## Notes for later tasks (from verifier/reviewer)
- `--muted` on raw concrete is ~4.4:1 (below AA): never put muted body text directly on concrete; use ink, or muted only on paper.
- Codes like `ST-00`/`BR-01` need `white-space: nowrap`.
- Global reduced-motion rule ends animations instantly; sprites/animations must set their static reduced-motion state explicitly (e.g. loaf shows last frame).
- Accent only on large elements (SPEC §1): no accent on small labels/numbers.
- 2.2: segment kind `cool` (auskühlen) has no SPEC fill; pick the most conservative (paper/plain with 1px ink border) and note it. Map `schedule.start.day` to day labels in src/lib, not by ad-hoc string matching.
- 3.2/4.1: Schriftfeld "stand" and PDF signature need a date; use an optional `updated` frontmatter date, falling back to the git commit date of the file.
- Focus corners are drawn on `::after` of every focusable element (src/styles/focus.css). Components must NOT use `::after` on links/buttons/summary (e.g. FAQ "+" → use a child `<span aria-hidden>`), or opt into `.focus-outline`.
- Every link is `position: relative` (via `:where`, zero specificity): absolutely positioned children (e.g. hover photo in a recipe row) anchor to the link. Set `position` via a class to override.
- Focusable elements inside `overflow: hidden` need ≥10px room or the corners clip.
- Favicons/OG files are linked from BaseLayout but only exist after 4.2.
- 5.2: MorphNav (React, client:load) ships ~71 KB gzip JS on every page. If mobile perf < 90, consider `client:idle`, or `inert` on the page behind the open dialog (aria-modal hardening).
- Polish (5.1): ScheduleBar mobile notes after a 2-line note drift ~12px below their tick; place each note from its own hour.
- `src/content/` is authoritative; `content/recipes/` placeholders are the original handover and now differ (BR-01 starter segment split 0–9/9–13 as in the mockup; starter keys renamed).
- 3.5: inline component scripts (StarterJar, ScheduleBar clock toggle, reveal) must init on `astro:page-load` and not double-start once View Transitions are on.
- 3.5: View Transitions replace <html> attributes on swap, dropping `reveal-armed`; reveals then fail safe (static, no sweep). To keep the sweep after navigation, re-run the head arming script (`data-astro-rerun`) or re-add the class in `astro:after-swap`.
- 3.1: Final-Mobil-Start shows the starter as a compact ink box (small static jar, 52px heading, "Zum Starter" button) on mobile — follow that mockup on mobile.
- 3.1/3.4: on real pages starter heading/intro come from content or are `TODO(valentin)`, never mockup copy as personal text.
- Display/stencil headings with line-height ~.82–.86 that wrap: umlaut dots (Ü, Ä) collide with the line above. Check wrapped headings on mobile in 3.x; add a bit of padding-top or line-height ≥ .9 for multi-line headings.
- 5.2: a real Chrome DevTools trace of the sweep is not possible in the sandbox (`browser.startTracing` IO fails); Valentin should check it once in a real browser.
- 5.2: if Lighthouse mobile performance < 95 or TBT > 100 ms, port MorphNav to a vanilla island via onEachPageLoad (saves ~67 KB gzip/page); first try client:idle.
- New vanilla component scripts: bind through `onEachPageLoad(selector, init)` (src/lib/pageInit.ts) and return a cleanup; use `REDUCED_MOTION_QUERY` from there. Tests that click the MorphNav must wait for `astro-island:not([ssr])` first.
- REPORT: on desktop the hover photo (mockup position right 230px) covers the end of long names, e.g. "SAUERTEIG-TO…". Faithful to the mockup; mention in REPORT.md.
- 5.1 polish: hide the schedule clock toggle when the active plan has no schedule segments ("zeitplan folgt").
- 5.1 polish: "+30-40 %" in BR-02 step text breaks before "%"; render numbers + % with a non-breaking space (typographic fix, not a content change).
- Phase 3 review: `onEachPageLoad` binds per selector, so two calls with the same selector and different init functions skip the second silently; key by selector + init identity or document it.
- 3.5: re-check the parts sheet flag (inline script using `document.currentScript`) after client-side navigation.
- Phase 3 review: `onEachPageLoad` `name` parameter is unused by callers (keep and document, or drop). Page wipe restarts the cover from 0 when a new navigation starts mid-wipe (one-frame jump; cosmetic).

## Backlog (do not build)
- Equipment page: photo, explanation, maybe an affiliate link per item.
- Technique guides (scoring, stretch & fold, shaping) with Valentin's own photos/videos.
- Short section on the flours Valentin uses and their differences (content to be discussed).

## Order note
- Valentin's feedback of 2026-12-16 assumed 3.2/3.1b were still open; they were already done (3.2, 3.1b, 3.3, 3.4, 3.5 committed). New points therefore run as 3.1b part 2 and 3.1c after the Phase 3 review fixes, before Phase 4. Point 8 (PDF link + preview) is part of 4.1.

## Assumptions
- P3 review fixes: starter hero meta gap is now 10px via `--hero-meta-gap` on `.starter-page` (recipe 14px); recipe hero code sits ~4px lower than before (PageHero wrapper divs). Fluid hero/section sizes live as tokens in tokens.css. The `js` class on <html> gates the mobile parts bar (BaseLayout head script + `astro:after-swap`).
(decisions taken because SPEC was silent; one line each)
- 0.1: npm scripts set `ASTRO_TELEMETRY_DISABLED=1` because Astro telemetry writes to `~/Library/Preferences` (blocked by the sandbox).
- 0.1: `site`/`base` come from env `PH4_SITE` (default `https://example.org`) and `PH4_BASE` (default `/`); `trailingSlash: 'always'`.
- 0.2: Fonts via @fontsource static packages (latin + latin-ext, weights per SPEC only); Rock Salt ships no latin-ext subset, so latin only. Imports must omit `.css` (package `exports` map `./*` → `./*.css`).
- 0.2: Photos duplicated byte-identical into `src/assets/photos/` for `astro:assets`; `public/photos/` stays as-is for plain URLs.
- 0.2: Internal check page lives at `/test/assets/` (noindex, filtered out of the sitemap); remove or keep before deploy is decided in 4.4/5.x.
- 0.3: Chromium launched with `--single-process` on macOS only (`CHROMIUM_ARGS`); CI/Linux uses the normal multi-process browser and shared worker browser.
- 0.3: Smoke test also covers `/test/` routes; shoot.mjs scrolls through each page so `loading="lazy"` images appear in full-page shots.
- 1.1: Texture URLs are root-relative (`url('/assets/…')`) in src CSS; Vite prefixes `PH4_BASE` at build (verified: `/ph4/assets/concrete-a.jpg` with `PH4_BASE=/ph4/`).
- 1.1: Concrete layer A is the `html` (canvas) background, layer B a body-sized `body::before` crossfading via opacity only; both scroll with the content as in the mockups (a fixed layer covered only the first viewport in full-page shots).
- 1.1: Breakpoint 768px (mobile ≤767px). Layout tokens from mockups: page max 1360px, margin 40px / 18px mobile, gutter 48px / 16px mobile (mobile gutter chosen conservatively), body 19px / 16px mobile.
- 1.1: `.t-mono` applies `text-transform: lowercase` (SPEC "lowercase labels"); `--lh-display` .86 (middle of .82–.9); `--sheet #ECEAE4` token for the paper base colour from the SPEC stack.
- 1.1: Reduced motion kills all animations/transitions globally (0.01ms, 1 iteration) and removes the concrete crossfade.
- 1.2: Starter is its own collection `starter` (`src/content/starter/`), recipes in `src/content/recipes/`; recipe loader base overridable via `PH4_CONTENT_DIR` (used only by `npm run test:content`, which is also the first step of `test:visual`).
- 1.2: Photo paths stay `/photos/<file>` in frontmatter; schema checks the file exists in `src/assets/photos/`, `resolvePhoto()` (src/lib/photos.ts) resolves it to `ImageMetadata` for `<Picture>`.
- 1.2: Placeholder fix: BR-01 oven segment `duration: 1,5 h` was unquoted inside a YAML flow map (comma split it into `1` + a stray key); quoted as `"1,5 h"`, value unchanged.
- 1.2: Schema allows empty step `duration` and ingredient `amount: 0` (placeholders), and plans with empty `segments` (then `ticks`/`notes` must be empty too). Ticks and note `at` must lie within first `from` … last `to`. No fields had to be added to the placeholder files.
- 1.2: Internal check page `/test/content/` (noindex, out of sitemap) lists codes/titles/variant and plan counts.
- 1.3: Focus corners are drawn on `::after` with eight flat single-colour background layers (no markup); every `a[href]`, `button`, `summary`, `[tabindex]` gets `position: relative` via zero-specificity `:where()`. Elements that need their own `::after` add `.focus-outline` (accent outline fallback); img/input/select/textarea keep the outline. Corner size: 12px/8px offset globally (Klein-Fokus), 14px/10px offset on buttons (Motion2-Buttons); scale-in from 1.25 over .3s `--ease`.
- 1.3: Focusable elements inside `overflow: hidden` containers need ≥ 10px padding or the corners clip (no automatic fix).
- 1.3: Accent starter CTA keeps its fill on hover (already accent, Final-Start has no hover); focus shows corners. Frame starter button fills accent from the bottom on hover and focus (.35s, Final-Start `.fillup`). CTA label 38px desktop, 30px and wrapping on mobile.
- 1.3: Frame/filled buttons keep their label colour on hover (corners only). Sizes `large` (30px, padding 14/20) and `small` (18px, padding 8/12 from Klein-404).
- 1.3: OG image defaults to `/og/default.png`, favicon links point to `/favicon.ico`, `/favicon.svg`, `/apple-touch-icon.png`; files are produced in task 4.2. `theme-color` = `--concrete` #b7b5b0. Title format `<title> · pH4`.
- 1.3: GitHub URL lives in `src/config.ts` (`GITHUB_URL`, placeholder `https://github.com/`, TODO(valentin)). Footer links sit in a `<nav aria-label="Rechtliches und Quellcode">`.
- 1.3: BaseLayout wraps the default slot in `<main id="inhalt">`; named slot `header` renders before it (for MorphNav). Skip link "Zum Inhalt" is a paper chip top left, shown on focus.
- 1.3: Internal check page `/test/components/` (noindex, out of sitemap); `tests/focus.spec.ts` saves focused-button crops to `.shots/tests/`.
- Review 1: Starter schema keys renamed in `src/content/starter/st-00-starter.md` (`feeding.rhythm` → `feeding.schedule`, `rhythm` → `jarStages`, `text` → `intro`; values unchanged). The `content/` placeholder copy still uses the old key names; src is authoritative.
- Review 1: `schedule.start.day` is an enum `vorabend | tag 1 | tag 2` and `pdf.lines[].part` an enum `vorabend | morgens | mittags | nachmittags | abends | nachts` (SPEC §6 set plus `vorabend`, used by BR-01); constants and the day-index mapping (vorabend 0, tag 1 → 1, tag 2 → 2) live in `src/lib/schedule.ts`.
- Review 1: Text links hover quietly (underline thickens to 2px); no accent colour on link hover. Hover-only effects (`.viewfinder` corners, starter frame fill) are wrapped in `@media (hover: hover)`; focus-visible stays unconditional.
- Review 1: `will-change: opacity` removed from the concrete crossfade layer; 5.2 should check its paint/layer cost in a performance trace.
- Review 1: `<main id="inhalt" tabindex="-1">` so the skip link moves focus there; it has no focus ring (`main:focus { outline: none }`) and is not a tab stop. `absoluteUrl()` and BaseLayout throw if `site` is missing (astro.config.mjs always sets one).
- Review 1: `<Tag label="ging schief|abkürzung">` takes the FAQ content value (`FAQ_TAGS` in content.config.ts, `FaqTag` in src/lib/recipes.ts). Button corner sizes are tokens `--vf-size-button`/`--vf-offset-button` in focus.css.
- Phase 2 [P] tasks run sequentially: `git worktree add` fails in the sandbox (`.git/worktrees` is not writable).
- 2.1: MorphNav hydrates with `client:load` (primary navigation, visible and clickable on first paint; SSR renders the closed pill, so no shift). Mounted in BaseLayout right after the skip link inside `<header class="site-header"><nav aria-label="Hauptnavigation">`; the header is an in-flow spacer (20+44+20px desktop, 12+40+12px mobile, Final-Start / Final-Mobil-Start) so content starts below the fixed pill.
- 2.1: While open the whole frame (pill + panel) is `role="dialog" aria-modal="true" aria-label="Rezepte"` with focus trapped (pill "schließen" + links); closed it is a plain button with `aria-expanded`/`aria-controls`. The panel is unmounted when closed (no hidden tab stops). Click outside also closes (without moving focus); Esc closes and focuses the pill.
- 2.1: Morph = measured pixel width/height transition .5s `--ease` (SPEC, not Motion6's .65,0,.35,1); the frame clips (`overflow: hidden`) only while morphing so focus corners can overhang at rest. Open width `min(760px, 100vw - 2 × page margin)`; panel max-height = viewport minus pill, list scrolls. Panel padding-top 10px (mockup 4px) so the first link's focus corners are not clipped.
- 2.1: Hide on scroll from Motion6 c: translateY out over .4s `cubic-bezier(.65,0,.35,1)` after 120px scrolled, 6px jitter threshold; never while open or focused (Tab to the hidden pill brings it back). Reduced motion: no morph, no slide (instant).
- 2.1: List order Starter (ST-00 → `/starter/`) then recipes by `order`, as in Motion4. Recipe href `/rezepte/<collection id>/` (e.g. `/rezepte/br-01-weizenbrot/`); 3.2 must use the same slug. Preview: loaf photo 220×165 (4:3) AVIF+WebP 1x/2x via `getImage`, decorative (`alt=""`, `aria-hidden`; the link names it); caption mono `code · plan label · plan duration` (starter: `ST-00 · 1:1:1`). The starter has no photo, so hovering it shows an empty concrete box; the panel opens on the first recipe photo. Preview hidden on mobile (≤767px).
- 2.1: `scripts/shoot.mjs --open-nav` adds `<route>-nav-open.png` viewport shots with the panel open. tsconfig.json reformatted by Prettier (it failed `prettier --check`).
- 2.2: Contract: `ScheduleBar` renders one root per plan, `[data-schedule][data-plan="<plan id>"]` (prop `hidden` sets the initial `hidden` attribute; 3.2 switches plans by toggling `hidden`). `data-clock="off|example"` on each root picks dayparts or example clock times; `ScheduleClockToggle` (vanilla inline script, rendered `hidden` until JS runs, buttons `[data-clock-value]` with `aria-pressed`) sets it on every `[data-schedule]` of the page. One toggle per page (fixed label id).
- 2.2: Both orientations are in the markup, switched at 768px by CSS; the drawing is `aria-hidden`, the `<figure>` carries a visually hidden list of segments and notes with example day/clock times plus "danach: genießen".
- 2.2: Fills as in Zeit-Runde5: starter = `repeating-linear-gradient(135deg, …)` hatch (SPEC "light diagonal hatch"; the mockup draws it this way), `cool` (auskühlen) = dither-light like the mockup's auskühlen segment (overrides the earlier "plain" note, since the mockup defines it). Chips white `#fff` per mockup, sit above the ticks (z-index).
- 2.2: Geometry in src/lib/schedule.ts: dayparts nachts 22–6, morgens 6–11, mittags 11–14, nachmittags 14–18, abends 18–22 (from the mockup percentages); bands and day labels < 2.5 h unlabeled; chips only for segments ≥ 2 h; clock marks every full 3rd hour; days split at midnight from `start.day`.
- 2.2: Daypart/clock labels use ink instead of mockup muted (muted on concrete is below AA). Mobile shows no day labels (Zeit-Mobil2 has none). Mobile notes flow in a column (each reserves the space to the next note) so wrapped notes push later ones down instead of overlapping; fixed −6px shift instead of the mockup's −40%.
- 2.2: BR-01 "Über Nacht": the 0–13 h starter segment ("über nacht + morgens") was split into 0–9 "über nacht" and 9–13 "3–4 h" (as in the mockup and the existing step/tick at 9 h) because it was exactly as long as the fridge (13 h), violating "fridge clearly the biggest". The empty "An einem Tag" plan renders `zeitplan folgt · TODO(valentin)`.
- 2.2: Legend (du/starter/teig/kühlschrank/ofen) from the mockups is part of ScheduleBar. Check page `/test/schedule/` (noindex, out of sitemap).
- 2.3: `StarterJar` (src/components/StarterJar.astro, logic in src/lib/starterJar.ts) is a vanilla inline script, `setInterval` 120 ms × 120 ticks = 14.4 s as in `JAR_JS` (texture changes each tick, DOM written only if the string changed); pauses offscreen (IntersectionObserver) and on hidden tab. Server renders tick 88 (stage "verdoppelt", near peak) as the static frame for no-JS and reduced motion; no timer under reduced motion. `<pre aria-hidden>` + visually hidden "ASCII-Glas mit Starter, der aufgeht und wieder fällt." (mockup aria-label). Root exposes `data-stage`, `data-level`, `data-running`.
- 2.3: Starter schema: `jarStages` now exactly 3 entries with a required `time` ("0 h", "4–6 h", "danach", values from Final-Start). Component slots: default (heading/text above rows), `note` (Rock Salt figcaption with arrow, pencil, −2°), `actions` (button).
- 2.3: Row highlight = accent label, inactive labels `--muted` (mockup #6E6B66 is below 3:1 on concrete); weight stays 900 (only 900 is loaded, as in the mockup). Time column always ink (small text: no accent, no muted on concrete). Jar font shrinks below 11px to fit its column (`min(11px, 100cqi / 46.4)`, Martian Mono advance 0.8em); mobile stacks jar above text, labels 28px.
- 2.4: `OvenSpringLoaf` is CSS only (keyframes ported from Final-Start incl. the 92 % hold before the fade); reduced motion sets `animation: none` + last frame explicitly. Default `role="img"` with the mockup aria-label; `decorative` prop for aria-hidden use. No offscreen pausing (pure CSS background animation).
- 2.4: `DimensionLine` is horizontal only (no mockup has a vertical one), absolutely positioned across the parent's width at `bottom` px (home 26 of 64px room, recipe 22 of 56px, `size="s"` 11px label). Drawing aria-hidden; optional `srLabel` gives a spoken text ("Laib etwa 30 cm lang und 20 cm breit"). Mobile uses the same accent line below the photo; the mockup's thin ink line with a chip over the photo (Final-Mobil-Rezept-Ganz) is not ported because SPEC lists the mobile dimension line as an open issue.
- 2.4: `MarginNote` arrows: `down-left` (Final-Start) and `up-left` (Final-Rezept work plan) paths, `-right` variants mirrored with scaleX(-1); `arrow="end"` puts the arrow after the text via row-reverse. Size clamped to 12–17px, rotation to −1.5…−3°. Check page `/test/loaf/` (noindex, out of sitemap).
- 2.5: `Reveal` (src/components/Reveal.astro, `as`, `trigger="load|enter"`) + `initReveal()` (src/lib/reveal.ts, one shared IntersectionObserver, rootMargin bottom −10 %, unobserve after first hit; idempotent via `data-reveal-bound`, runs on module load and on `astro:page-load`). States: `data-revealed` (sweep runs), `data-reveal-done` (all motion styles dropped). Hidden start state only under `html.reveal-armed`, set by an inline head script in BaseLayout when motion is allowed; failsafe removes it after 4 s if the module never ran. No JS / reduced motion: static, fully visible.
- 2.5: Compositor-only port of Motion5 "rasterkante": soft edge = static mask on a window that slides in by transform while the text counter-slides (instead of animating mask-position); 8px blur = static blurred ghost copy (`::before` with `content: attr()`) fading by opacity and narrowing by scaleX (instead of animating filter and letter-spacing); band = radial-gradient dots masked by a linear gradient with solid core, moved by transform. Headless desktop sample: ~16.7 ms average frame, 0 long tasks.
- 2.5: Sweep easing is the Motion5 curve (new token `--ease-sweep` .65,0,.35,1, `--dur-sweep` 1s), not the base `--ease`: with `--ease` the band crosses in ~0.35 s and the sweep no longer reads as ~1 s. Reveal box is `width: fit-content` (sweep spans the text, as in the mockup); centred headings would need extra alignment. Check page `/test/reveal/` (noindex, out of sitemap).

- Review 2: `onEachPageLoad` marks bound elements with `data-page-init` (newline-separated list of the bound selectors, so several inits can share one element) and unmarks them in the `astro:before-swap` cleanup; it replaces `data-reveal-bound`.
- Review 2: Schedule legend is built from the segment kinds present in the plan (order of `SEGMENT_KINDS`), so BR-01 "Über Nacht" now also lists "auskühlen". Shared schedule styles moved to `src/components/ScheduleBar.css` (classes span ScheduleBar/-Horizontal/-Vertical); orientation styles stay scoped in their components.
- Review 2: StarterJar starts its loop at `JAR_STATIC_TICK` (88), so the first animated frame equals the server frame; the jar `<pre>` is `role="img"` with the German aria-label. Its note is a `MarginNote as="figcaption"` (down-left arrow, 15px, −2°, as before).
- Review 2: No-JS MorphNav fallback: `<noscript>` list of the nav links, visually hidden until a link inside has focus, then a paper panel with ink border below the pill (skip-link chip style).
- 3.1: Home intro text is `TODO(valentin): kurzer Einleitungstext.` (mockup copy is personal); the mobile mono line "sauerteig · … · seit holland" is left out. Starter code row right side shows content data (`feeding.ratio · feeding.schedule`) instead of the mockup line; jar note keeps the mockup text "die = striche sind mein gummiband." (describes the `=` band defined in SPEC); recipe count label is "<n> brote" (no "alle selbst erprobt").
- 3.1: Mobile follows Final-Mobil-Start: starter as full-bleed ink box (heading "Erst der Starter" 52px, intro from content, small static ASCII jar, StarterButton `onInk` "Zum Starter" with 35 % accent fill at rest, full fill on hover/focus); the desktop StarterJar block is `display: none` on mobile. The intro CTA and margin note stay on mobile (SPEC order), wordmark 43vw (mockup 168px) on mobile.
- 3.1: Recipe rows (src/components/RecipeList.astro): code stencil (14px on mobile instead of the mockup's mono, SPEC wins), meta = first plan label + duration. Focus/hover corners sit on the name (`.viewfinder` span); the row link's own ::after corners are switched off. Desktop photo position as in the mockup (right 230px, overlapping the end of long names, above them). Mobile photo 4:3 (mockup 3:2, SPEC §2 wins), expands via grid-template-rows; centre row = IntersectionObserver band `-49% 0px -49% 0px`, closest row to the centre wins; mobile active row turns accent without corners (as in the mockup). The list bleeds into the page margin with `overflow-x: clip` because the hidden, scaled-up corners widened the page at 390px.
- 3.1: "Was ich gelernt habe" uses the two-column style; questions are the recipe FAQ questions per tag, deduplicated (currently TODO placeholders); on mobile the two columns stack (mockup mixes them in one list with tags on the right). Column headers are `<h3>` with the Tag component labels ("ging schief" / "abkürzung", not "abkürzungen, die funktionieren").
- 3.2: Recipe page `src/pages/rezepte/[slug].astro` (slug = collection id). All variants/plans are server-rendered with `data-variant`/`data-plan` (inactive `hidden`); `src/lib/recipeControls.ts` (via `onEachPageLoad('[data-recipe]')`) toggles them for the whole page root, rewrites `[data-amount]` cells and sets `aria-pressed`, so a second PartsList copy (3.3 sheet, own `idPrefix`) stays in sync. Controls carry `data-recipe-controls` and are `hidden` until the script runs (no JS: default variant/plan, no toggles, no "andere menge").
- 3.2: Page title keeps the BaseLayout format `<Name> · pH4` (1.3) instead of "<Name> – pH4". Hero "Rezept als PDF" is a mono text link under the meta line (no mockup position); `/pdf/<slug>.pdf` 404s until 4.1. Schedule head shows only "zeiten nur als beispiel" (no "ca. x h arbeit" data) and the existing clock toggle below the heading.
- 3.2: "andere menge" opens a panel in the parts list: factors 0,5× / 1× / 1,5× / 2× (square segments like the clock toggle); g/ml rounded half up to whole units, other units to one decimal (src/lib/scaling.ts). Bake-time hint is a generic rule of thumb marked "schätzung" (`BAKE_TIME_HINTS`, TODO(valentin) to check). Header stays "1 laib".
- 3.2: Parts list footer shows `loaf.basket` as is ("gärkorb oval 30 cm"), not "für meinen …" (grammar differs per basket, e.g. "kastenform mit deckel"; matches the mobile mockup). Stand = `updated` frontmatter (new optional schema field) → git commit date of the file → build date, formatted `MM/JJJJ` (src/lib/recipeStand.ts).
- 3.2: Name uses `hyphens: auto` (lang de) so "Weizenbrot" breaks as WEIZEN-BROT in the 5/12 column; line-height .9 (mockup .82) against umlaut collisions. Work plan: one `<tbody>` per run of consecutive same-phase steps with a `th scope=rowgroup`; on mobile the same table is restyled (phase heading line, duration below the text in ink instead of the mockup muted, since it sits on concrete). Mobile: code + meta in one line above the name (plan label dropped as in the mockup), aside stacked before the work plan, title block as 4 fields without objekt, crumb photo hidden (not in the mobile mockup), FAQ question in body type with the tag right. FAQ first entry open as in Final-Rezept; toggle hover tint rgba(accent,.12) from the mockup.
- 3.2: Sticky aside test lengthens the work plan column in the test, because with the placeholder steps the aside is taller than the work plan and has no room to stick.
- 3.2: A toggle group (Mehl or Plan) is not rendered when the recipe has only one option (BR-01: plan only; BR-05: mehl only).
- 3.1b: Laptop viewport 1512×860 added as Playwright projects `laptop`/`laptop-reduced` and as shoot.mjs variant; desktop-only tests (`startsWith('desktop')`) now skip only mobile projects, the reveal performance samples stay on `desktop`. Above the fold via viewport-height caps: wordmark `clamp(240px, 45vh, 50vw)`, home loaf column `min(7/12, 34vh × 900/581)` pinned right (text column grows), recipe photo column `min(7/12, 52vh × 4/3)`, recipe name `clamp(72px, min(10vw, 14vh), 150px)` (BR-01 now fits one line on desktop/laptop), vertical paddings `clamp(…, 2.8–3.3vh, …)`. Mobile sizes unchanged (already met). SPEC §4/§5 updated with Valentin's authorisation.
- 3.3: `PARTS_LIST_MOBILE_MODE` (`'sheet' | 'stacked'`, src/config.ts, default `sheet`) is read at build time in the recipe page. `stacked`: no bar/dialog/flag script rendered, current stacked layout (verified manually: 0 `data-parts-bar` in dist). `sheet`: an inline script right inside the recipe root sets `data-parts-sheet="on"` while parsing (no layout jump); only then CSS (mobile ≤767px) hides the stacked parts list and shows the bar, so without JS the stacked list stays and no bar shows. The Schriftfeld stays stacked (takes the top rule when the list is hidden), unlike the mockup's sheet which also repeats it.
- 3.3: `PartsSheet` = fixed black bar (56px + 2px rule + safe-area inset; `<button aria-haspopup=dialog aria-expanded aria-controls>`) + native `<dialog>` `showModal()` with a second PartsList (`idPrefix="sheet-parts"`), flat concrete sheet, flat ink scrim (35 %), slide .45s `--ease` via `data-state`; Esc (cancel event), close button ("schließen ↓" bar as in the mockup) and backdrop click close with the slide, instant under reduced motion; focus returns to the bar; `html.parts-sheet-open` locks scroll; sheet closes if the viewport grows past 767px. Swipe-down not built. Page padding: `body:has([data-parts-sheet='on'])` gets bar height + safe-area bottom padding on mobile, so the footer ends above the bar. The bar/close focus ring is the paper outline inset (`.focus-outline`), because viewfinder corners would clip at the screen edge. Count label `n zutaten` is updated by `recipeControls` (counts rows of the active variant; the sheet copy is a second table with the same `data-variant`).
- 3.3: Existing recipe tests now scope to `.recipe-aside` (the page has two parts lists); the "andere menge" test is desktop/laptop only because on mobile the list is in the sheet (covered by tests/parts-sheet.spec.ts). `onEachPageLoad` keys by selector, so the sheet init binds on `[data-recipe][data-parts-sheet="on"]`. `shoot.mjs --open-parts` saves `<route>-parts-open.png` on mobile.
- 3.4: the starter hero's right half is empty on desktop (the jar sits in its own row below, StarterJar reused unchanged); 5.1 may decide whether to move the jar into the hero.
- 3.5: Wipe = fixed `.page-wipe` panel (child of `<html>`, survives Astro's swap) driven by `src/lib/pageWipe.ts`: cover 420ms on `astro:before-preparation` (the navigation loader waits for it), 80ms hold, uncover 420ms after `astro:page-load` (~920ms total, Motion3 curve and scaleX/origin keyframes); back navigation mirrors the direction. The browser's root cross-fade is disabled in `src/styles/transition.css`. Reduced motion: no panel, instant. MorphNav is NOT persisted (re-hydrated per page: closed, current props, no focus on a removed node); focus stays on body after navigation so the next Tab hits the skip link. Reveal re-arms in `astro:after-swap` (html attributes are replaced); the parts-sheet inline flag script re-runs on its own in the swapped body (tested). `onEachPageLoad` got an optional `name` (binding key, default selector) so two inits can share a selector. Mid-wipe frames: `.shots/3.5/frames/`.
- 3.5: page wipe failsafe hides the panel after 6 s if the next page has not loaded (old page visible again until the swap). Acceptable for a static site.

## Blocked
(task, reason, what was tried)

## Questions for Valentin
- BR-01 "An einem Tag": please review the drafted same-day plan (steps and schedule, all marked "Entwurf"), including whether it needs more starter than the overnight plan.
- Mobile bar label: SPEC has the open question "Stückliste" vs "Zutaten · Stückliste". Built as "Stückliste · n zutaten ↑" (SPEC/mockup). Would you prefer "Zutaten · Stückliste"?
- "andere menge": the bake-time hint per factor (`BAKE_TIME_HINTS` in src/lib/scaling.ts, e.g. "backzeit grob 10 min länger", labelled "schätzung") is generic wording I wrote. Please confirm or replace it.
- 3.4: No starter mockup; `src/pages/starter.astro` composed from the recipe family: hero (code, title, subtitle, mono meta line, sized like the recipe hero), StarterJar (full, with note and rhythm rows, intro in its text slot) instead of a photo, then 4/8 body: aside "Fütterung" (definition list verhältnis/mehl/rhythmus from content, no invented amounts) + small own Schriftfeld (objekt/blatt/verhältnis; TitleBlock not reused because it requires recipe plans, no "stand") next to a "So füttere ich ihn" section with a `TODO(valentin)` placeholder (content has no feeding steps). No FAQ (content has none). "Zu allen Rezepten" frame button links to `/#rezepte`. Note text "die = striche sind mein gummiband." reused from home (the same jar caption).
- 3.1b2: Home loaf column = half the row (starts at the viewport centre, pinned right); the intro is pulled up by `max(0, 50 % × 581/900 − 34vh)` into the empty space beside the wordmark (percent margin = row width). At 1512×860 loaf 640×413 at y 349–762, CTA/dimension line unchanged. The wordmark ends left of the centre at 1280 and 1512; if the wordmark ever gets wider the loaf would overlap it.
- 3.1b2: Hover photo anchors to the shrink-wrapped name cell (`left: min(100% + 24px, row edge)`, row = size container). For the longest name (BR-05 at 1512) the row edge is not enough, so the clamp may overshoot the row by 24px (`--photo-bleed`) into the page margin; the photo then covers that row's plan/duration text, never the name. Test tolerance accounts for the −2° rotation (~7px).
- 3.1b2: Recipe hero: top padding clamp(10,1.6vh,28), bottom clamp(28,4.4vh,60), subtitle gap clamp(18,2.8vh,30), subtitle min-height 2 lines on desktop (recipe hero only). Above-the-fold test injects a 2-line subtitle.
- 3.1b2: Schedule clock times: every full third hour of the day (not at each hand-step tick, ticks 1 h apart would overlap), each under its own small axis tick; order below the bar is clock times, then day labels. Daypart labels, `daypartBands`, `ScheduleClockToggle` and `data-clock` removed. Fridge-widest test only for plan `nacht`; same-day plan asserts the fridge is shorter than the longest segment.
- 3.1b2 (BR-01 "An einem Tag", ALL DRAFT, text prefix "Entwurf: " on every step, YAML comments "ENTWURF"): assumptions: starter fed 07:00 and ripe after 3–4 h (bar 3,5 h) at room temperature; autolyse 45 min (bar 1 h); starter + salt 10 min; bulk 4–6 h with 3–4 stretch & folds (bar 5 h, +50 %); preshape/shape 40 min (bar 0,75 h); final proof 1–1,5 h at room temp (bar 1,5 h); oven preheated 50 min at 250 °C starting ~18:25 (tick "ofen vorheizen" during the final proof, so the oven segment is bake time only); banneton 20–30 min in the fridge before scoring (bar 0,5 h); bake 20 min with lid + 20–25 min at 230 °C (bar 0,75 h); cool 2 h. Resulting clock: oven in 19:15, out 20:00, cooled ~22:00; plan duration "ca. 13 h" (07:00 to oven out). Same ingredient list as overnight (more starter might be wanted for a same-day plan, Valentin to decide). Phase names Morgens/Mittags/Nachmittags/Abends.
- 3.1b2 fix round 1: hover photo is as tall as its own row (name line box + 12px, 4:3, i.e. ~123×164px at 1512, smaller than the old 280px) so it never reaches neighbouring names; the row's own plan/duration fades to opacity 0 (.25s) on desktop hover/focus-visible so no text sits under the photo (instant under reduced motion via the global rule).
- 3.1b2: crumb caption is built from data ("krume · <title>", lowercase via CSS); `SITE_NOTES.crumbCaption` removed.
- Home hover photo: to never cover any text it now fits inside its row (about 169×129 px at 1512 instead of 280 px) and the row's plan/duration fade out while hovered. A slightly larger photo (~190 px) would be possible by also using the row padding. Is the smaller photo OK?
