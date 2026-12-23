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

Aesthetics round (branch design/aesthetik). Build copies are $TMPDIR/ae-<nr>.

| Agent | Task | Files |
|---|---|---|
| K (Opus) | consistency proposals only, patches + before/after | docs/nacht/k-konsistenz.md, docs/nacht/k-vorschlaege/ |
| H (Fable, resumed) | HP findings S2 S3 S4 K1 K7 + SPEC rules | HomeLessons.css, reveal.ts, home starter rows, FlourOverview, BakeMode.astro CSS, SPEC |
| FX (Opus) | clear fixes from SP/OG/PF | datenschutz.astro, content/recipes+faq commas, BaseLayout og meta, homeLessons.ts, bakeMode.ts, textures |

## Anfragen

(none)

## Fertig

| Agent | Task | Commits |
|---|---|---|
| HP (Opus) | point 2b review | e1b262c |
| H (Fable) | point 2 responsive pass | 414d6fd … 7bcc9f1 |
| PF (Opus) | point 6 audit phase 1 | fe7aae6 |
| BR (Opus) | point 3 browser check phase 1 | ba3404f |
| RM (Opus) | point 4 recipe maths audit | c728cf0 |
| SP (Opus) | point 5 spelling audit | eabbd91 |
| RD (Opus) | point 8 README draft | 55aa91a |
| I6 (Opus) | night round integration, full suite green | 2183386 … 1604cea |
| OG (Opus) | point 7 link preview audit | c3780b1 |
| FQ (Fable) | live FAQ lab notebook (draft C, sheet 3) | f0878f1 |
| HA (Fable) | all hands in one language + SPEC rule | bf50a36, 1a651db |
| G (Fable) | 404 flat loaf with flour rings | b665ebc |
| M Marken (Opus) | all draft marks off | 616a30d, 75e633f, 7c602fc, 44da14b, fb05db7, 6e76ce0, b45a697 |
| T5 (Opus) | content answers A–K | 5882512 … e55cb86 (14) |
| G (Fable) | finger test hand, 404 flat loaf | 0780e4b, 5975318 |
| P (Fable) | PDF tips at their steps, note priority, iron plate | d2d3392, 296a15d |
| W (Fable) | /mehl/ chapter 01 leaders back, chapter 02 spacing | f810e81 |
| FQ (Fable) | note-sheet variants 1–4 of draft C | 0d9be74 |
| U Umbrüche (Fable) | recipe head with long names, line-break pass | 8e47b6b, af6b93e |
| Z (Fable) | schedule labels as lettering in the fill | 14cfc9a |
| W (Fable) | flour rows, tool wall, oval basket 0,75× | 359527d, bc22757, 0b2b6fe |
| V1 (Fable) | home loaf note, home names in iron, microscope caption | d44a999, b2aa316, 432c05e |
| K4 Bäcker (Fable) | toast overnight timetable, one morning feeding | none ($TMPDIR/k4-toast-nacht.md) |
| FQ (Fable) | four FAQ layout drafts A–D on /aesthetik/nacht/faq/ | 61fa996 |
| R (Opus) | FAQ 05 and 18 out, draft mark list (51 entries) | b7226e5, bb1dbcf |
| K3 Bäcker (Fable) | FAQ 16 check: correct, "helles Weizenmehl" proposed | none ($TMPDIR/k3-frage16.md) |
| P (Fable) | cast iron and site style on PDF sheet A | 15945c6 |
| KO Abgleich (Opus) | read-only consistency pass, 19 findings | none (report $TMPDIR/ko-bericht.md) |
| T4 (Opus) | baker answers, toast overnight, draft marks off, microscope caption, oval basket | ee1b629, 56018dc, 457ba9a, d943562 |
| EI (Fable) | cast iron G-1–G-6, type plate fifth row | 953cc1e, 59e1578 |
| T3 PDF (Opus) | part 6 texts on sheet A, tip drafts, column head | 76615c4, e88514e |
| G Grafiken (Fable) | seed crust and finger test drawings, focaccia bake in the pot, Dellen in the pot | be94f5c, c6f57b9, 0f66b14 |
| T1 Rezepte (Opus) | text pass part 4, renames incl. slugs | 7bc65eb, 6365eb3, e891de9, 093a521 |
| B1 (Fable) | starter photo centred on the starter, plate 1:1:1 + 5–7 tage, head recomposed | 463470e, a7d0700, 863f3e5 |
| B2 (Fable) | cast-iron plan, test page /aesthetik/nacht/gusseisen/ | b4795ea |
| T2 Seiten (Opus) | text pass part 5: home, FAQ, equipment question, mehl; starter word pending | 99da09c, ab20fee |
| K Bäcker (Fable) | baker review 2 (part 3, toast overnight, ciabatta) | 7080d3c |
| B3 (Fable) | flour dust attached to the wall, drift kept | 5d37bb6 |
| I5 Integration (Opus) | open ends of round Anpassungen, SPEC, baselines, manifest, gates | 0386f50 … 2045663 (7) |
| EC (Fable) | F-E4b grid, F4a cast-iron plate, F5a blind emboss, F-Staub b drifting dust | 02819d3, 528412b, 78c03ae, b963d3f, 33a5a76 |
| A3 (Fable) | starter head (tag at heading, plate over row labels), plate field "fütterung"; photo zoom reverted | bd00893, 7247e6f (fecb1a4 reverted by bae5874) |
| A1 (Fable) | home loaf bigger/heading smaller; scoring film to the schedule heading (a) | ab6089b, 3bcd92f |
| A2 (Fable) | sieve film moved to the head of /mehl/ | ad22791 |
| A5 (Opus) | /test/ pages and ?transition switch removed | 08d4a6b |
| A4 (Opus) | hydration line out, "Meine Empfehlung" bolder, Focaccia options, Toast PDF title | 19ce974, 3776e79, 9fd08e1, 629d692 |
| A6 (Opus) | history findings neutralised in HEAD docs; rewrite runbook (not run) | 3aa97c9, ac1b751, fc0a1e3, a42fae0 |
| I4 Integration (Opus) | baselines, manifest, test fixes, export-texts, gates | 16d8bde, 075087b, 9d41773, 432ee0c, 20a976a, 8dbd002, 8764094 |
| F Handy-Durchgang (Fable) | phone pass, centred graphics, SPEC | 96dae55, ba53679, b9bb210, fce1f4f |
| E5 Seitenweit (Opus) | Z-01/02/03/04b/05/07/08, N9-03/07/12, T-07, T-10, N7-07, N7-03b, N4-08, N4-09, N8-05, N8-08 | 70159ed, 8de10bb, ac05f2f, 46b7362, a3ef4f9, 8376c1f, a8c112f |
| E4 Rezeptseite Bedienung (Opus) | N5-02b, N5-03c, N5-04b, landscape bake mode | 1735f08, 55d5cc5, 26f7431, 35c6133, e613ca8 |
| E2 Startseite + Equipment (Opus) | N4-01, N8-01b, N8-02, N8-07, N4-06 | 8edf492, a606e3b, 04247b6, d385082, db920d7 |
| E1 Rezeptseite Bilder (Opus) | stipple-film runtime, N4-02, N2-02, N2-04, K-4, N9-10, N9-11; N4-03 left out | beb6d72, 3c06d8f, 93569a4, cbc3eac, 6a4ec5e, 1d9a662, 6b7ad41 |
| E3 Starter + Mehl + PDF (Opus) | N6-A + N9-05 + N9-08, N2-01b, N2-03, Z-04b on /mehl/; N4-05 left out | 5636584, a3910a2, 9393ff3, 34b6694, 0eed364, c4a2261, 48267df |
| I3 Integration (Opus) | gates, home baselines (loaf), manifest, text docs, full suite | b2a1303, 62a493e, e052b04, 3c977d7 |
| L Livegang-Vorbereitung (Opus) | Impressum, footer, domain default, licence, privacy drafts, runbook | 1816567, 72333c4, c724052, 1d5bcb9, e8c2176, ec8b0c7 |
| W3 Kleinkram (Opus) | autolyse note, tag shadow, starter lagerung + caption, sieve mark, PDF digits | d1eaf1a, 9497d29, 41cc3c6, 2f1f76c, 6f5b618, 749e2ea |
| P Geschichte (Opus) | read-only privacy audit of history and protocols | (report only) |
| W2 FAQ (Opus) | register, no questions on recipes, Lieblingsbrot + Discard back, feeding draft | b091e55, 813b3d2, a506b80, 1d92612, d294a18 (SPEC lines inside W1's 9d28216) |
| W1 Laib V-B (Opus) | V-B replaces the real loaf | 9d28216 |
| TF2 Technik-Fixes 2 (Opus) | base-path warnings, CLS, starter table headers | 73c9734, 9736d5d, 0961527, fb1cb2e |
| V Prüfung Nachtseiten (Opus) | read-only verification of all night pages | (report only) |
| G Livegang-Generalprobe (Opus) | workflow build, Pages checks, Lighthouse, runbook | 5ca9ffc |
| N10 Gesamtbild (Fable) | night round: next version, conflicts, 3-band plan, question sheet | 4742b3c, 53cffc4 |
| N9 Details (Fable) | night round: 12 small surprises | f6257a5, 4d74a49 |
| N2 Grafiken (Fable) | night round: 4 animated stipple drawings | ac2408a, 9967dac, 72ad8ae |
| N6 PDF (Fable) | night round: PDF check + 3 sheet variants | 5b2ad2c, aaf2848 |
| N8 Equipment (Fable) | night round: equipment in 3 places, half sections, 5 neglected spots | 0bc7cc9, bb6998c |
| I2 Integration (Opus) | gates, 2 full suites, manifest, text doc generator | 0ad5e55, ad827d0, ef1bc41 |
| N7 Handy (Fable) | night round: 7 phone drafts | 789430f, 3532642 |
| N3 20 % besser (Fable) | night round: 8 systemic levers | fb33609, cfb04e8, 058bf24 |
| N4 Erster Eindruck (Fable) | night round: 9 first-view drafts | 74b19af, 236b618, 0070461, 51ec9de |
| GD Durchsicht (Fable) | full visual review, 18 findings fixed | 888f484, 23df9c2, 2200988, 976c83c, 913b199, 146b8fa, cb4edb1, 9fb7fce, 7d304cc, 55f6b01, e965c06, 8248bd1, 013c4f4 |
| N2 Grafiken (Fable) | night round: 3 animated stipple drawings | ac2408a, 9967dac |
| N5 Bewegung (Fable) | night round: 4 movements × 3 variants | d23af72, cd71ab2, 38b42b0, 4a3ace5 |
| N1 Texturen (Fable) | night round: 10 CC0 textures on the real pages, 4 combinations | 98de12e, 14a3cc3, 6a8652c |
| TF Technik-Fixes (Opus) | OG jpeg, .npmrc, visible TODO, concrete fallback (+ orchestrator night infra e36b1bc) | 41af362, bd4475c, 2f884c8, 10d4a97 |
| MS Mehl-Seite | flour page /mehl/, home block, nav | 8027ed7, a5e4c68, 52198e9, c024d44 |
| HS Handschrift | own hand font replaces Rock Salt and Caveat | 6015722, f0eb7b7 |
| 28 Prüfer | check, 4 fixes, videos, gallery, ergebnis.md | b2e0afa, 4225f1c, 2efe184, 30f6e49, 67505c3, 781635f, 6976694, 3d69e02 |
| 32 Gesamtrichtungen II | six more whole-page directions | fbd0816 |
| 31 Echtheit | analysis: why the site looks computer-made | 1cad1cb |
| 27b Umsetzer B Rest | last 6 versions of area B | 5ed9a69 … 4092435 |
| 27 Umsetzer B | themes 1–3 and 32 of 38 versions, paused, rest in 27b | 9de41b5 … b1e3583 |
| 26 Umsetzer A | all 28 versions of area A | e4103a7 … f326761 |
| 29 Gestrichen | list of the 35 dropped versions | 8a0b77d |
| 30 Gesamtrichtungen | three whole-page directions, sketches | 35e5476 |
| 20 Basis | switch infra, panel, build:aesthetik, gallery skeleton, pixel baseline; also touched src/layouts/BaseLayout.astro (3 lines), tsconfig.json (exclude dist-aesthetik), tests/aesthetik-fixtures.ts, tests/aesthetik-normal-build.json | 87012cc, 25bd953 |
| 25 Kurator | selection, areas A and B | 73696b8 |
| 23 Bewegung | 12 proposals | ad1f789 |
| 24 Farbe und Typo | 3 themes, 9 type proposals | d46911d |
| 22 Bildsprache | 12 proposals | 4c2d9ba |
| 21 Richtung | moodboard and direction | 745af14 |
| Starter AI | starter head: subtitle under the heading, tag on the line, rise curve at the right, REPORT section 33 | 59ea586, decedf8 |
| Grafik AG | five small drawings in the style, caption proposals, REPORT section 31 | 2c10ac6, 7bdb57a |
| Anhänger AH | starter tag next to the heading, flour headings parts 2 and 3, REPORT section 32 | 8417472, 4235163, 629068e |
| Kasten AF | square light picture, dark caption strip, arrows below, REPORT section 30 | 04bb2db |
| Grafik AE | Stockgare, tin and tray, cut in 05, pot 11 cm, docs/grafik-uebersicht.md, REPORT section 29 | 4dfdcb6 |
| Arbeitsplan Z | work plan box with arrows, REPORT section 28 | 7e1cb8a, 2e65164 |
| Anhänger W | hang tag at the heading, recipe and starter pages, REPORT section 25 | 4756da7, 267b255 (BR-01 baselines renewed by the orchestrator: f3b12e9) |
| Mehl Y | flour point 5, REPORT section 27 | e91b7f8 |
| Rezepte X | recipes point 4, REPORT section 26 | f30e813 |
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
