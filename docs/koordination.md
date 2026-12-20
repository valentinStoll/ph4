# Koordination der Agenten

Rule from Valentin (2026-12-19): work in parallel where it is safe. Tasks that only touch their own new files (new drawings as own components, analyses, drafts) may run at the same time. Changes to the same components or pages (e.g. WorkPlan, PartsList, home page, recipe page, BaseLayout, global styles, content files, tests of those) run one after another. Every agent commits only its own files, with a pathspec (`git commit -- <files>`), never `git add -A` or `git commit -a`.

## Rules

1. Before starting, add your row to "Aktiv" below (agent, task, files you will create or change). Commit only this file with a pathspec.
2. A file listed by another active agent is locked. If you need it, write a request under "Anfragen" and wait, or ask the orchestrator.
3. Shared tree: only one agent at a time runs `npm run build`, `npm run build:*` or the full Playwright suite in the repo (the "Bau-Schlüssel" below). Analysis agents use the snapshot build `.shots/aesthetik/stand-dist/` (serve it with `serveDist(context, { distDir: '.shots/aesthetik/stand-dist' })`) and never build in the repo.
4. Never switch branches, stash, reset or checkout files in the shared tree while others work.
5. Temp scripts: `scripts/.tmp-<agent>-*.mjs`; shots: your own folder under `.shots/`. Delete your temp scripts at the end.
6. When done, move your row to "Fertig" with your commit hashes.

## Bau-Schlüssel

Holder: orchestrator. Agents build only in their own copies; the orchestrator runs the full suite in the repo after each wave. Big order of 2026-12-20, see progress.md. The orchestrator ran the full suite after O and N: 3731 passed, 0 failed. The orchestrator owns docs/koordination.md, src/pages/test/mehl.astro and src/pages/test/grafiken.astro during this phase; agents report to the orchestrator instead of editing either.

## Aktiv

| Agent | Task | Files |
|---|---|---|
| Anhänger W (Fable) | hang tag at the recipe heading, built into the recipe pages and the starter page; test page without variant a | src/components/ObjectTag*.astro, TitleBlock.astro, BakersFields.astro, src/lib/loafBox.ts, src/lib/objectTagPlacements.ts, the hero/title-block parts of src/pages/rezepte/[slug].astro and src/pages/starter.astro, PageHero.astro (only if needed), src/pages/test/objektkarte*, tests/objektkarte.spec.ts, tests/recipe.spec.ts (card parts) |
| Rezepte X (Opus) | recipe texts and preselection (point 4) | src/content/recipes/*.md, src/lib/recipes.ts, src/content.config.ts, src/lib/recipeControls* (preselection only), src/lib/stepDrawings.ts (only the `total` labels and the stitch check), schedule data, recipe text tests; not [slug].astro or starter.astro |
| Mehl Y (Fable) | flour part 5: preview on heading hover, headings, half sentence when closed | src/components/FlourFinder.astro, src/components/flour-finder/*, FlourTable.astro, FlourOverview.astro, HomeFoldSection.astro, src/styles/menu-card.css, src/lib/flourFinderRows.ts, src/lib/variantPhotos.ts (read only unless needed), the flour part of src/pages/index.astro, tests/home.spec.ts |

## Anfragen

(none)

## Fertig

| Agent | Task | Commits |
|---|---|---|
| Karte V | hang tag left, three placement proposals on /test/objektkarte (paused at a clean point) | ca985f7 |
| Arbeitsplan U | work plan with one picture per step, dots, auto-advance, REPORT section 24 | ed6cb16, d9cc242 |
| Karte S | object card on one grid, starter card, /test/objektkarte a and b, REPORT section 22 | 47f3a4d, 3c6b363 |
| Stil T | drawing style point 5, REPORT section 23 | 6a199c6, 26d16cc |
| Mehl Q | flour finder fixes, open bar for the flour sheet, REPORT section 20 | 6bea83b |
| Rezepte R | recipe texts point 3 | e8f398b |
| Stil P | style analysis addendum (Fable) | 30f83f3 |
| Einbau O | flour finder 05 live on the home page, REPORT.md section 19 | 0ffbd0b, 483ddee, 8275156 |
| Rezepte N | fold steps, toast, drawing titles, 02 placed | f3c5d35, b80eda7, 54506b0 |
| Einbau L | work-step drawings built in, REPORT.md section 18 | 622b9dc, 3dbf7fa, 0f12c42, eb258ce, b9d4154, e3227ad, ee2c40c |
| Mehl M | 05 finishing touches | 5d7facc, 57edce9 |
| Mehl K | 05 with Valentin's choices, list proposals | f019aac, a1d531d, ab3b5a4 |
| Grafik I | drawings round 5 | 2e696cc, 917b347 |
| Stil J | style analysis report | fbfbffa |
| Grafik I | drawings round 4 | 4bff3a0, 665b0ef, 1060dc1, 2f65980, 5d99398, 741a5d7 |
| Mehl H | bread drawings, name lists, version 05 (points 2–4) | 2166371, 23ee241 |
| Mehl G | flour bag proposals (point 1) | 672328d |
| Mehl 01/03/04 | flour finder versions on /test/mehl | b6bfc04, d2eb2a4, c226c51 |
| Grafiken Runde 2/3 | work-step drawings rework | da90e73 … d681720 |
| Fixes | Ciabatta notes, BR-01 toggle | e9302bc, 1842335, c7b9d1c |
| Grafik A–D | work-step drawings 01–07 on /test/grafiken | 482d033, 56edd43, 9ce7207, ebbbcda, b4b9656, 7f1da77, 743657d |
| Mehl E | flour pantry variants B, C on /test/mehl | 9eaccc5 |
| Antworten F | Valentin's answers 1, 2, 3, 5 on part 2 | 810aa84, d1cb7aa, 2ec822d, 4685a2e |
| Einbau Teil 2 | Valentin's answers and points A to E, REPORT.md section 16 | 26f3655 … 19a1f5d |
| Agent 21 | stopped by Valentin (aesthetics round restarts later), no document | none |
| Einbau Teil 1 | points 01 to 16, REPORT.md section 15 | 8c34b71 … 76def6f |
