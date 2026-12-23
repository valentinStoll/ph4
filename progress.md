# Progress

Status per task from docs/PLAN.md. `[x]` done (verifier PASS), `[~]` in progress, `[!]` BLOCKED (reason below).

## Standing notes (Valentin, round 12, block 73)

- **Ciabatta yield:** the amount for 1× ("2 Ciabatta") comes anew once Valentin has baked it; the `TODO(valentin)` stays until then.
- **No push to GitHub until the site is finished.** Until Valentin says the site is done, nothing is pushed (no branch, no `main`).
- **Disk rule (round 12):** after every round keep only the current and the previous round's screenshots in `.shots/`; delete older ones (and `test-results/`).

## Aesthetics round, restart (2026-12-21, branch design/aesthetik) — IN PROGRESS

- Started after Valentin's go, from tag `sicherung-vor-aesthetik` (d61a449) on the new branch `design/aesthetik`.
- Brief: docs/aesthetik/0-auftrag.md.
- Inspiration, not requirements: incoming/aesthetik-inspiration.md and the notes here (stipple loaf, ASCII jar, inspiration list). Moodboard first.
- Models:
  - Fable: 21–27.
  - Opus: 20 (infrastructure and pixel baseline) and 28 (checker).
- If an agent has to stop early, stop at a clean point and record the state here.
- Steps:
  - [x] 20 Basis (Opus): switch infra (?stil=, ?thema=, panel, build:aesthetik, /aesthetik gallery), pixel baseline, 87012cc, 25bd953. dist/ byte-identical except PDF dates; 3995 passed, 0 failed; baseline in .shots/aesthetik/20-basis/ (never record it next to another browser run)
  - [x] 21 Richtung (Fable): moodboard (21-moodboard.md) and direction (21-richtung.md), 745af14. Recommended direction: "Rohbau mit Protokoll".
  - [x] 22 Bildsprache (Fable): 12 proposals 22-1 … 22-12, 4c2d9ba
  - [x] 23 Bewegung (Fable): 12 proposals 23-1 … 23-12, ad1f789. Strongest block per 23: 23-1b, 23-2b, 23-11a (the cut as the one gesture).
  - [x] 24 Farbe und Typografie (Fable): 3 themes (Rohbau, Rauch, Gusseisen) and 9 type proposals, d46911d. Note: today's contrast on dark concrete spots is below AA for small grey/blue text; focus corners on black 2.1:1.
  - [x] 25 Kurator (Fable): 25-auswahl.md, 73696b8. All 33 proposals, 66 of 101 versions plus 3 themes; area A "Dinge" (26, 28 versions), area B "Wand, Takt, Schrift" (27, 38 versions plus themes). 22 open questions for Valentin at the end of the doc.
  - Valentin's adjusted plan (verbatim, 2026-12-21, after "Bisher hat mir noch nichts richtig gefallen"):
    > 1. 27 macht Thema 3 fertig.
    > 2. 26 und 27 bauen danach alle geplanten Fassungen weiter wie ursprünglich vorgesehen, auch die "braven". Die will ich mir alle ansehen.
    > 3. Parallel, nur als Dokument, nichts bauen:
    >    - 29: Liste der 35 vom Kurator gestrichenen Fassungen, mit kurzer Beschreibung, damit ich selbst entscheide, ob welche zurückkommen.
    >    - 30: die drei Gesamtrichtungen (Bauplan, Monolith, Katalog) als Skizzen-Dokument.
    > 4. Danach Prüfer 28 und Galerie wie geplant.
    > Die Richtungen werden erst gebaut, wenn ich das Dokument gesehen habe.
    > Start nach 2:40 Uhr. Bei Abbruch sauber anhalten und Stand in progress.md.
  - Agent cap 3: 26, 27 and 30 run first; 29 (Opus, doc only) starts when one of them finishes.
  - [x] 29 gestrichene Fassungen (Opus): docs/aesthetik/29-gestrichen.md, 8a0b77d. 35 versions (13 from 22, 11 from 23, 11 type from 24); 29 tagged kühn, 4 mittel, 2 zurückhaltend; checkboxes for Valentin.
  - [x] 30 Gesamtrichtungen (Fable): docs/aesthetik/30-gesamtrichtungen.md, 35e5476; 18 sketches in .shots/aesthetik/30/. Recommends Bauplan as frame plus Monolith's full-width recipe list and black baking block. 11 open questions. Not built until Valentin has seen it.
  - [ ] 26 and 27 Umsetzer (Fable): paused, resumed at 02:40 via SendMessage.
    - 26 DONE: all 28 versions of area A built (last f326761); normal build byte-identical, check/prettier clean; full suite 5196 passed, 4 failed (3 in B's 2311b test from hidden A draft marks, fix assigned to 27; 1 flaky bugs-k B-094). Copy ae-26.
    - 26 (area A, 28 versions), earlier state: 2202a e4103a7, 2202b 13886a0, 2202c 85e8406, 2202d 6006dd1, 2305a 69a0575, 2305b 35c6694 done (6/28). Next in 25's order: 2204 a/b, then the jar.
    - 27 STOPPED 2026-12-21 (paused until 2026-12-23 20:00 Berlin). Built: themes 1–3 and 32 of 38 versions (last b1e3583, 2405b). Left: 2407a (half done, UNCOMMITTED in the tree: src/aesthetik/2407-one-label/, tests/aesthetik-2407.spec.ts, hunks in AreaBHead.astro and registry-b.ts; leave untouched), 2406a, 2406b, 2408a, 2409a, 2409b. Also open: fix the locator in tests/aesthetik-2311.spec.ts:87 to visible draft marks only (3 failures in the full suite since area A's hidden marks). Resume 27 via SendMessage.
    - Valentin's decision (verbatim, 2026-12-21), an exception to the model rule:
      > Ja, den Rest mit Opus fertig machen, als Ausnahme von der Modellregel:
      > - die 6 offenen Fassungen (2407a, 2406a, 2406b, 2408a, 2409a, 2409b) mit Opus bauen, dabei die halbe Arbeit an 2407a weiterführen;
      > - danach Prüfer 28 mit Opus auf allen 66 Fassungen, inklusive Ein-Zeilen-Fix im Test, Videos und Galerie, und ergebnis.md.
      > Bei Abbruch sauber anhalten und Stand in progress.md festhalten.
    - [x] 27b Umsetzer B Rest (Opus): 2407a 5ed9a69, 2406a ecdf153, 2406b 5fb10c3, 2408a 12f292b, 2409a 9f94b21, 2409b 4092435. All 66 versions and 3 themes built. Normal build byte-identical, check/prettier clean.
    - [x] 28 Prüfer (Opus): 62 ok, 4 fixed (2209a 4225f1c, 2308b 2efe184, 2402c 67505c3, 2406b 30f6e49), 0 nicht gelungen; test fix b2e0afa; gallery 781635f; docs 6976694 (28-pruefung.md), 3d69e02 (ergebnis.md). Gates: build 150 PDFs, normal build 703/703 byte-identical, 620/620 pixel-identical without switches, check 0/0/0, prettier clean, test:content green, full suite 5547 passed 0 failed. 140 videos in .shots/aesthetik/28-check/videos/.
  - ROUND DONE (2026-12-21): waiting for Valentin's choice. Open for his go: 33 Echtheit on /aesthetik/echtheit/ (Fable). Sketch sources of 30 and 32 live only in $TMPDIR/ae-30/scratch30 and $TMPDIR/ae-32; kept until Valentin decides on directions.
  - New order from Valentin (verbatim, 2026-12-21), drafts only, nothing on the site changes:
    > 1. WEITERE GESAMTRICHTUNGEN (wie Agent 30, als Skizzen)
    > - Die Gesamtrichtungen sind viel eher, was ich will, als die Einzelfassungen. Mach mir weitere, durchgespielt an Startseite, Rezeptseite und Mehl-Teil, bei 1512 und 390.
    > - Zwei Arten:
    >   a) Ein Teil zeigt mir etwas komplett anderes, mutig und deutlich verschieden.
    >   b) Ein Teil nimmt die bestehende Seite und bringt sie deutlich in einen anderen Stil, als hätte ein anderer Designer daran gearbeitet. Daraus will ich mir Inspiration ziehen, wo meine Seite hinkönnte.
    > - Inspiration: incoming/aesthetik-inspiration.md.
    >
    > 2. ANALYSE: WARUM WIRKT DIE SEITE NICHT ECHT?
    > - Ich finde die Seite schon ganz gut, aber Formen, Grafiken, Texturen und Illustrationen wirken noch sehr vom Computer erstellt, wie KI-generiert, nicht real. Zum Beispiel das Etikett. Ich kann nicht genau sagen, woran es liegt, vielleicht an fehlenden kleinen Details.
    > - Analysiere, woran das liegt, und mach konkrete Vorschläge, wie die Seite echter und handgemachter wirkt. Zeig sie als Vorher/Nachher an wenigen Beispielen (z. B. Etikett, eine Arbeitsschritt-Grafik, Laib, Textur).
    > - Hypothesen als Anstoß, keine Vorgabe: alles gleich perfekt (gleiche Strichstärke, glatte Kurven), keine Schwankung wie bei echter Tinte; Punktraster als sich wiederholendes Kachelmuster statt unregelmäßiger Punktierung; Texturen gleichmäßig über allem statt Abnutzung mit Grund und Ort (Ecken, Knicke, Mehlspuren); Objekte aus dem Kopf gezeichnet statt nach echtem Vorbild, ohne Eigenheiten; Elemente ohne Materialität (Papierstärke, Lochverstärkung, Stempel, Schatten); überall dasselbe Detailniveau.
    > - Sag mir auch, welche echten Vorlagen (Fotos von Texturen, Materialien, Objekten) ich liefern könnte, die am meisten bringen würden.
    >
    > Danach Bericht mit Bildern, ich entscheide.
  - Fable is not available until 2026-12-23 20:00. Plan: 31 (Opus, analysis = Opus per CLAUDE.md) writes the analysis part of task 2 now (diagnosis with crops of today's site, ranked proposals, reference photos list). The drawn before/after examples of task 2 and the new directions of task 1 are design work: Fable afterwards, unless Valentin allows Opus.
  - [x] 31 Echtheit-Analyse (Opus): docs/aesthetik/31-echtheit.md, 1cad1cb; 4 sketches "Skizze, Opus" in .shots/aesthetik/31/; brief for 5+1 before/after sheets for Fable inside the doc.
  - [x] 32 Weitere Gesamtrichtungen (Opus, Valentin 2026-12-21: "die gesamtrichtungen sollen mit opus entstehen"): docs/aesthetik/32-gesamtrichtungen.md, fbd0816; 36 sketches in .shots/aesthetik/32/ (a1 Fachblatt, a2 Fahrplan, a3 Kopierheft; b1 Raster, b2 Magazin, b3 Tafel). Recommends b1 as frame plus a2 schedule line and a1 tables.
  - [ ] 33 Echtheit umsetzen (STARTED 2026-12-21 ~22:50 as E33, Fable, on /aesthetik/echtheit/ in the aesthetics build; Valentin: "Go für die Echtheits-Testseite, mit Fable."; uses his own font Leonie Handschrift; shots .shots/echtheit/). Original note: start only on Valentin's explicit Go, when Fable works again or he resets the limit). Valentin (verbatim, 2026-12-21):
    > WICHTIG: Noch nicht starten. Nur in progress.md vormerken. Gestartet wird erst, wenn ich ausdrücklich Go sage (wenn Fable wieder geht).
    >
    > Die Echtheits-Analyse (docs/aesthetik/31-echtheit.md) finde ich top. Setz alle Vorschläge daraus um, auf einer eigenen Testseite (z. B. /test/echtheit), als Vorher/Nachher, nichts auf der echten Seite ändern. Ich entscheide danach, was auf die echte Seite kommt. Dazu gehören auch die fünf (bzw. sechs) Vorher/Nachher-Blätter aus dem Fable-Auftrag im Dokument.
    >
    > Fragen von Agent 31: Für die Testseite ja zu allem: kleiner harter Schatten am Etikett, 6-px-Raster darf fallen, leichtes Zittern an Hand und Teig.
    >
    > Handschrift: Ich mache meine Handschrift mit Calligraphr als Schrift mit mehreren Varianten pro Buchstabe und lege die Datei in incoming/. Bis dahin auf der Testseite mit Platzhalter arbeiten.
    - Scope: all proposals of 31 plus the 5 (+1 optional) before/after sheets from 31's Fable brief, on a test page only. Note: src/pages/test/ pages ARE in the normal build (only out of the sitemap), so a new /test/echtheit would break the byte-identical normal build of this round; build it as /aesthetik/echtheit/ in the aesthetics build (injected route under src/aesthetik/), unless Valentin wants it in /test/. Model: Fable (drawing). Handwriting: placeholder until Valentin's Calligraphr font is in incoming/.
    - Next after 27: 28 checker (Opus), gallery, ergebnis.md, then stop for Valentin's choice. Directions from 30 are built only after Valentin has seen the doc.
  - [ ] 28 Prüfer (Opus): pixel identity without switches, tests, videos at 1512 and 390, at most 2 fixes
  - [ ] Gallery /aesthetik and docs/aesthetik/ergebnis.md, then stop; Valentin chooses.
- Build copies: $TMPDIR/ae-<nr>. Valentin runs the delete command at the end of the round.

## Go after the pause (2026-12-20, branch design/ideen) — IN PROGRESS

Valentin's answers, short form; the full text is in the agent briefs:
- **Order of work:** finish Karte V first, including the full suite, then everything else.
- **Hang tag:** It refers to the large loaf photo at the top. It hangs at the heading, as close as possible, with the position chosen per heading. It may be a tick smaller, may reach over the photo, but never covers the loaf. The 3° tilt is right. Variant a goes from the test page. On the starter page the jar stays as it is.
- **Work plan:**
  - The picture series runs in a box at the far right of the work plan, and the text runs normally again.
  - Arrows left and right instead of dots everywhere, never two rows of dots.
  - Picture size is fine, a tick smaller is allowed.
  - The 1.5 s rate is right. After a click the series resumes by itself after a few seconds.
  - The short titles "Spannen" and "Einrollen" are wanted.
  - The order at the bake step, the toast tin and the 34 px temperature stay. Drawings 03 and 03b stay as they are.
  - Starter drawing 07 also becomes a series with arrows.
- **Drawings:**
  - Bring the Stockgare drawing into the new style.
  - Focaccia bake drawing with a tray. Ciabatta bake drawings with steam and without, on a tray.
  - The scoring drawing for the loaves is in the wrong place and not yet in the style.
  - Then a systematic overview for Valentin: per recipe and step, what is there, what is missing and what does not fit the style.
- **Recipes:**
  - The Vernähen sentence applies to the round basket too. Without "die Naht vernähen", with "den Teig" instead of "kleine Teiglaschen", and without "vom hinteren bis zum vorderen Ende".
  - Toast sugar stays in the mixing step.
  - The Ciabatta overnight schedule uses 2.5 h.
  - Folding is "4×" everywhere, also for Focaccia and Baguette. Only Ciabatta keeps "4–5×".
  - Preselection: a normal visit shows the first variant of the button bar. A variant link selects its own variant.
- **Flour:**
  - Saatenbrot, Focaccia and Ciabatta show a preview photo on hover over their heading, with no photo row.
  - Phone bags stay as they are.
  - Part 1 is called "Meine Mehle". Parts 2 and 3 need new heading proposals that everyone understands; "Mehl-Finder" fits the content but is too technical.
  - The half sentence is visible when closed too.
- **Questions:**
  - Q19 (loaf tin in the phase column) and Q20 (fridge in the schedule): marked screenshots.
  - Q17: the pot's 11 cm come from Valentin's own list (docs/ideen/entscheidungen-valentin.md, I-05: "Ikea VARDAGEN Topf, Gusseisen, 3 l, ø 22 cm, 11 cm hoch"). The orchestrator decides the height.
    - Decision: the pot body (without the lid knob) is 11 cm in every drawing, matching Valentin's measure and the equipment label.
- **Afterwards:** a report with screenshots at 1512 and 390.

Results (2026-12-21):
- AG, 2c10ac6 and 7bdb57a: five small drawings in the style; caption proposals in REPORT section 31.
- AH, 8417472, 4235163 and 629068e: flour headings "Anderes Mehl, anderes Brot" and "Was kann ich heute backen?"; REPORT section 32.
- AI, 59ea586 and decedf8: starter head with the subtitle under the heading, the tag further right, and a rise curve drawing at the far right (a proposal); REPORT section 33.
- Gates:
  - Combined state of AG and AH: 3945 passed and 0 failed.
  - Final state after AI, run by AI on exactly that HEAD: 3951 passed and 0 failed; build 150 PDFs, check 0/0/0, prettier clean.
- Build copies still to delete (Valentin runs the command at the end of the round): $TMPDIR/grafik-ag, anhaenger-ah, starter-ai, orch-gate.

Starter head feedback (Valentin, 2026-12-21, verbatim):
> Feedback Starterseite: passt noch nicht. Der Text (Untertitel) kommt wieder unter die Überschrift, dafür hängt der Anhänger weiter rechts. Was ganz rechts hinkommt, müssen wir noch schauen. Schlag eine stilvolle und sinnvolle Variante vor und setz sie direkt um, morgen korrigieren wir gegebenenfalls. Das vor der Ästhetik-Runde erledigen.
- Agent AI (Fable) does it before the aesthetics round.

Valentin's answers on the go report (2026-12-21, short form):
- **Flour headings:** part 2 is "Anderes Mehl, anderes Brot", part 3 is "Was kann ich heute backen?". These are Valentin's own words, not drafts.
- **Approved:** the home recipe-list photos stay; the handgriff in the dark strip; the longer toast plan; "naht unten" in the toast drawing; the Ciabatta drawings; the tag at Focaccia and Ciabatta.
- **Two-line captions:** propose shorter words, report only.
- **Small drawings:** Formen, Stückgare, Dellen, Delle im Schnitt and Teilen are brought into the style, all uniform.
- **Scoring and Stockgare rise:** the orchestrator decides. Decision: both stay as built (the cut as an enlarged detail without the pot, the honestly computed rise).
- **Starter tag:** reposition it; too much space on the right.
- **Next:** a short report once this is done and checked.
- **Then, in any case, the aesthetics round with Fable:**
  - Use incoming/aesthetik-inspiration.md and the notes here (stipple loaf, ASCII jar, inspiration list) as inspiration, not as requirements.
  - Everything as switchable variants with a gallery. Nothing changes on the site.
  - If an agent has to stop early, stop at a clean point and record the state here.

Results of the go (2026-12-20/21):
- V closed: full suite 4015 passed.
- Commits, one line each:
  - W, 4756da7 and 267b255: hang tag at the heading, recipe and starter pages; REPORT section 25.
  - X, f30e813: Vernähen sentence, toast note without sugar, ciabatta 2.5 h, "4×" labels, first variant preselected; REPORT section 26.
  - Y, e91b7f8: preview at single-recipe titles, "Meine Mehle", half sentence shown when closed; REPORT section 27.
  - Z, 7e1cb8a and 2e65164: box at the right, arrows, resume after 5 s, short titles, starter series; REPORT section 28.
  - AE, 4dfdcb6: Stockgare, tin and tray, the cut as frame 4 of 05, pot 11 cm, docs/grafik-uebersicht.md; REPORT section 29.
  - AF, 04bb2db: 192 px square, dark caption strip, arrows below, note lines removed; REPORT section 30.
  - Orchestrator: BR-01 baselines f3b12e9, overview to 192 px 1954c4e.
- Final gates on 1954c4e: build 150 PDFs with no warning, check 0/0/0, prettier clean, test:content clean, texte unchanged, 3945 passed and 0 failed.
- Shots in .shots/go-endstand/ and .shots/fragen-19-20/.

Addendum, work plan box (Valentin, verbatim):
> Nachtrag zum Kasten im Arbeitsplan, der gefällt mir noch nicht ganz. So stelle ich ihn mir vor:
> - Das Bild ist quadratisch, mit hellem Hintergrund.
> - Darunter ein dunkler Teil, in dem die Beschriftung klein steht. Sie erklärt nur jeweils den Schritt.
> - Was wegkommt: Zeilen wie "schüssel ¼ drehen, insgesamt 4×" und "beschriftungen entwurf".
> - Die Pfeile stehen außerhalb des Kastens, darunter.
- Runs after agent AE (graphics) as agent AF (Fable), because both touch the work plan.

## Big order "Großer Auftrag" (2026-12-20, branch design/ideen) — IN PROGRESS

Valentin's order with points 1–7 (flour finder, "Alles zum Mehl" section, recipes, work plan, drawing style, object card, .shots/ideen). The full text is in the session transcript; the agents get it word for word in their briefs. Model rule as in CLAUDE.md. The aesthetics round stays stopped.

Waves (files do not overlap within a wave):
- Wave 1:
  - Q (Fable): flour finder fixes and the whole "Alles zum Mehl" section, points 1 and 2.
  - R (Opus): recipe texts, point 3. It also checks the oven temperatures and proposes the preselected variants.
  - S (Fable): object card in place, plus the /test/objektkarte variants a) and b), point 6.
- Wave 2:
  - T (Fable): drawing style, point 5.
- Wave 3:
  - U (Fable): work plan rebuilt with one picture per step and dots, point 4. It runs after R and T.
- Orchestrator: gates, full suite, the report with all changed texts word for word, screenshots at 1512 and 390.

Results of the big order (2026-12-20):
- Q, 6bea83b: flour finder jump fixed (cause: the hidden checkbox at the top of the bag took focus); smaller; photos only at the variant names; the variant names at 17 px; the flour sheet parts open as a black bar. REPORT section 20.
- R, e8f398b: fold sentence moved to a margin note; Saatenbrot shaping; the Vernähen sentence (draft); toast notes; ciabatta overnight bulk 2–3 h. REPORT section 21.
- S, 47f3a4d and 3c6b363: object card on one grid, with the loaf top right; starter card with drawing 07 frame 4; /test/objektkarte a and b. REPORT section 22.
- T, 6a199c6 and 26d16cc: drawing style proposals 1–6, 8, 9, 11–15; 03b caption shortened; temperature in 06 at 34 px. REPORT section 23.
- U, ed6cb16 and d9cc242: work plan with one picture per step, dots and auto-advance every 1.5 s; the phase column without drawings; oven pictures for toast, focaccia and ciabatta. REPORT section 24.
- Orchestrator gates on HEAD 48fbc96: build 150 PDFs with no warning, check 0/0, prettier clean, test:content clean, 3859 passed and 0 failed. Shots in .shots/auftrag-gross/.
- Open: the phone dots are only 22–44 px wide (rule: 44 px touch targets); Valentin decides between two rows and the current state.

Object card decision (Valentin, 2026-12-20, verbatim):
> Objektkarte: Wir nehmen Variante b, den hängenden Anhänger mit Schnur. Die handgezeichneten Pfeile der Randnotizen bleiben so.
> Position auf den Rezeptseiten: Loch und Schnur links, das Etikett hängt nach rechts herunter. Die Karte wird dafür kleiner. Die Schnur wird nicht am Foto festgemacht, sondern irgendwo anders. Mach mir dazu Vorschläge, wo sie hängen könnte. Die Karte darf ins bzw. über das Foto ragen, aber nur so, dass sie den Laib im Foto nicht verdeckt. Bitte bei allen Rezepten und Varianten prüfen.
> Bau die Vorschläge auf /test/objektkarte, ich entscheide dann.
- Agent V (Fable) builds the placement proposals on /test/objektkarte. Nothing changes on the site.

Note for the aesthetics round (Valentin, 2026-12-20): the stipple loaf and the ASCII jar stay untouched for now. In the aesthetics round Valentin wants proposals for how they could look nicer.

Note for the aesthetics round (Valentin, 2026-12-20): incoming/aesthetik-inspiration.md is an inspiration document for the aesthetics round. It is inspiration, not a requirement. Nothing is done with it now.

The moodboard approach is ours, in the aesthetics round itself: first collect ideas and aesthetics, then build on them.

## Valentin's answers on part 2 (Antworten, 2026-12-19, branch design/ideen) — DONE

Report: REPORT.md, section "17. Antworten zu Teil 2". Shots: `.shots/antworten/` (before/after). Commits: 1+2 `810aa84` · 3 `d1cb7aa` · 5 `2ec822d`. Answer 4 needs no change.

Final gates: build clean with 150 PDFs, check 0/0/0, prettier clean, content test and text export fine, full Playwright suite 3604 passed, 1124 skipped, 0 failed (seven projects, one run, 8.6 min). No regression baseline renewed.

- [x] 1+2 Flour pantry: no starter in the bars or the key; shares are whole percent of the dough's own flour (flours weighed into the dough, starter left out). The live `FlourPantry.astro` takes its rows from agent E's `src/lib/flourPantryRows.ts` (`pantryGroups`, `doughFlourMix`), so the page and both variants on `/test/mehl` show the same values. `flourMix`, `MixPart`, `MixPartId` removed from `src/lib/flourMixes.ts` (no caller left). Light flour ticked on load through the `checked` attribute, styled only when the script enabled the boxes.
- [x] 3 Ciabatta pieces follow the amount (1, 1, 2, 3, 4). New optional step fields `textByFactor` / `pdfByFactor` (`src/content.config.ts`, `src/lib/stepVersions.ts`); the work plan carries each wording as `<template data-factors>` and `recipeControls.ts` puts in the one of the factor (`WorkPlanStepText.astro` renders a step text); the PDF sheet prints the line of its factor; the divide drawing has one version per number of pieces (`data-factors`, `data-pieces`), and `stepDrawingsOf` checks the text of every factor.
- [x] 5 Toast flour toggle on phones: `recipe-toggles__segments--tight` (set at build time when the names do not fit 390px with the usual padding) gets 6px side padding and a width-driven font size below 390px.

Assumptions (Antworten):

- 1: the flour of the toast's Kochstück counts as flour of the dough.
- 2: the preselection is not stored; every load starts with the light flour only.
- 3: `text` / `pdf` stay the 1× wording, the other factors are written out in full in the recipe (no templating of Valentin's sentences); at 3 and 4 pieces the pieces in the drawing are narrower so the tray fits the phase column; the note under the one-piece drawing is "nicht teilen" (draft).
- 5: only a group that would not fit is set tighter (today the toast); other toggles are untouched.

Drafts (marked "entwurf" or `TODO(valentin)`): "Nicht teilen" (step text at 0,5× and 0,75×), "nicht teilen" (PDF line and drawing note). The draft "starter" in the key is gone.

Open for Valentin: his margin note "nicht mehr formen, nur teilen. …" also stands at 0,5× and 0,75×; the schedule note "teilen" does not follow the amount; BR-01's toggle is 1px too wide at 360px (older, untouched).

Follow-up fixes (2026-12-20, Valentin's answers to the three open points above; REPORT.md section 17 "Nachtrag", shots `.shots/fixes/`):

- [x] BR-07 `e9302bc`: at 0,5× and 0,75× the margin note "nicht mehr formen, nur teilen. …" and the schedule note "teilen" are not shown; at 1×, 1,5×, 2× unchanged. New optional fields `noteFactors` (step) and `factors` (schedule note) in `src/content.config.ts`; `noteShowsAt` in `src/lib/stepVersions.ts`; the notes carry `data-note-factors` (work plan, both schedule drawings with the stroke, the spoken list) and `recipeControls.ts` hides them at other amounts. Without JS the 1× state stands. `pickTip` takes the sheet's factor (no sheet showed the note before or after). Assumption: the schedule tick at that time stays, only the note goes.
- [x] BR-01 `1842335`: flour toggle fits 360px. `RecipeToggles.astro` judges per group at which phone width the names stop fitting (390 / 375 / 360) and sets it tighter only below that (`--tight`, `--tight-below-390`, `--tight-below-375`); BR-01 gets 6px side padding below 375px, names stay 17px. The fit is judged with 0.48em per sign (BR-01's names are wider than the 0.4615em average). The test skip for BR-01 at 360px is gone.
- Final gates: build clean with 150 PDFs, check 0/0/0, prettier clean, content test and text export fine, full Playwright suite 3614 passed, 1126 skipped, 0 failed (seven projects, one run, 8.7 min). No regression baseline renewed.

## Flour finder: version 01 "Tüten" chosen, proposals for the details (2026-12-20, branch design/ideen) — IN PROGRESS

Valentin (verbatim):
> Entscheidung zu /test/mehl: Wir nehmen Fassung 01 mit den Tüten. Dazu folgende Anpassungen, bitte jeweils als Vorschläge auf /test/mehl, nichts auf der Seite ändern:
> 1. Mehltüten: schöner machen und überarbeiten. Sie sollen sich etwas voneinander unterscheiden. Mach mir dafür verschiedene Vorschläge. Meine Idee: verschiedene Getreidekörner auf der Packung, und die Körnung besser darstellen (Vollkorn gröber als weißes Mehl usw.).
> 2. Unten keine Fotos, sondern nur Grafiken der Brote. Entwickle dafür Varianten, die alle zusammenpassen. Nimm dir gern Inspiration an den echten Fotos. Leitlinie:
> - Weizenbrot, Vollkornbrot, Roggenmischbrot und Saatenbrot sind jeweils ein länglicher Laib. Sie sehen sich ziemlich ähnlich, mit kleinen Unterschieden.
> - Weizenbrot geht am meisten auf, weil es die meiste Spannung hat. Also am höchsten und mit dem sichtbarsten Ohr.
> - Vollkornbrot geht etwas weniger auf und hat eine grobe Struktur.
> - Roggenbrot geht noch etwas weniger auf und ist von der Textur her am dunkelsten.
> - Saatenbrot geht ähnlich auf wie Vollkorn, hat aber Samen oben drauf.
> - Toast sieht aus wie der Toast mit den 3 Wölbungen.
> - Focaccia passt eigentlich.
> - Ciabatta passt eigentlich auch, vielleicht noch etwas verbessern. Ciabatta hat eine hohe Hydration, ist am fluffigsten und hat die meiste Oberflächenspannung (nicht verwechseln mit der Spannung, durch die das Ohr entsteht).
> 3. Die Linie unter den Brot-Grafiken fällt weg.
> 4. Die Aufzählung mit den Brotnamen darunter:
> - Desktop: Beim Hover wird jeweils das passende Bild angezeigt.
> - Mobile: wieder das Augen-Symbol, das Bild geht auf, mit dem X in der Ecke.
> - Mobile und Desktop: Klick auf den Namen führt zum Rezept.
> - Die Aufzählung schöner darstellen und wenn möglich nicht ganz so klein, solange es gut aussieht.
> Ästhetik-Runde bleibt gestoppt bis zu meinem Go.

Correction to point 4 (Valentin, verbatim; replaces the wording above, forwarded to agent H):
> 4. Die Aufzählung mit den Brotnamen darunter:
> - Desktop: Beim Hover wird jeweils das echte Foto des Brots angezeigt.
> - Mobile: wieder das Augen-Symbol, das Foto geht auf, mit dem X in der Ecke.
> - Mobile und Desktop: Klick auf den Namen führt zum Rezept.
> - Die Aufzählung schöner darstellen und wenn möglich nicht ganz so klein, solange es gut aussieht.

- /test/mehl now shows 01 as it is, then the proposals: bags (`src/components/flour-finder/proposals/bags.astro`), breads and name list (`proposals/breads.astro`), and 01 with all points as a whole (`05-tueten-neu.astro`). 03 and 04 are off the page (files kept until Valentin says otherwise). The live FlourPantry stays.
- Agents: G (bags, point 1) and H (bread drawings and name list, points 2 to 4) in parallel, own files only, building in their own copies.
- Done: G `672328d` (bags A kernel in section + window, B ear + lupe, C sack + stamp + heap; shots .shots/mehl-g/). H `2166371` (bread sets A Ansicht, B Halbschnitt, C Schrägsicht; lists 1 photo at the name, 2 photo in the field), `23ee241` (05 = 01 with set A and list 2, bags as in 01; switch via BREAD_SET / NAME_LIST); shots and videos .shots/mehl-h/. Breads without a photo get no eye and no hover picture. Valentin's choice (verbatim):
  > Entscheidungen zu /test/mehl (weiter nur auf der Testseite):
  > 1. Mehltüten: die Tüte von Vorschlag B, aber das, was auf der Tüte ist, von Vorschlag C, auch mit dem Mehlhaufen davor.
  > 2. Brote: Satz A, mit Anpassungen. Vom Prinzip her passen alle.
  > - Weizen, Vollkorn und Roggenmisch: Die zwei Linien unten am Brot stören mich etwas, sie sind zu groß. Diese Grafiken insgesamt noch etwas schöner darstellen.
  > - Weizenbrot: Das Ohr als schwarze Klinge ist etwas zu kräftig, geht aber in die richtige Richtung.
  > - Toast, Focaccia und Ciabatta: Im Vergleich zu den Laiben noch zu simpel. Im Stil anpassen, damit sie etwas detaillierter wirken.
  > - Toast: die Wölbungen nicht ganz so tief.
  > 3. Foto am Namen: Liste 1 (Foto erscheint am Namen). Dabei jeweils das richtige Foto, also das, das auch auf der Rezeptseite kommt. Beim Weizenbrot gibt es z. B. drei Varianten mit drei verschiedenen Fotos. Brote ohne Foto zeigen "foto folgt", wie sonst überall auf der Website. Der Rezept-Code (BR-01 …) über dem Namen bleibt.
  > 4. Darstellung der Liste: Mit "Liste" meinte ich eigentlich, wie die Liste unten geschrieben und dargestellt ist. Zum Beispiel, dass die Schriften so klein sind und komisch umbrechen, und wie angezeigt wird, dass man ein Brot backen kann usw. Dazu bitte nochmal Vorschläge.
  > Danach meine Wahl zu einer Fassung zusammenbauen, mit den Vorschlägen zur Liste daneben zum Vergleich. Die Ästhetik-Runde bleibt gestoppt.
- Agent K builds this: 05 with his choices, list-display proposals in proposals/list.astro (the check page shows 01, 05, then the list proposals, then the first-round proposals).

## Flour finder new design and small fixes (2026-12-20, branch design/ideen) — DONE (superseded by the section above)

Valentin (verbatim):
> "Was kann ich mit meinem Mehl backen?" neu gestalten. Alle bisherigen Fassungen (auf der Seite und auf /test/mehl) sind verworfen. Frage: Ich habe Mehl zu Hause oder will welches kaufen. Was kann ich damit backen? Prinzip bleibt: Mehle auswählen, dann sehen, welche Varianten damit gehen. Keine Prozente, keine Anteile, keine Mehl-Leisten. Der Starter spielt hier keine Rolle. Ziel ist eine wirklich schöne Lösung, im Sinne der obersten Leitlinie und des Ästhetik-Leitbilds, kein Tabellen- oder Dashboard-Look. Wenig Text. Anstoß (keine Vorgabe): Mehle als Tüten im Strich der Equipment-Zeichnungen, die ausgewählten Brote erscheinen mit ihrem Foto bzw. ihrer Zeichnung. Bau 3 deutlich unterschiedliche, sorgfältig gestaltete Fassungen auf /test/mehl (1512 und 390), Videos der Interaktion dazu. Nichts auf der Seite ändern, ich wähle aus.
> Ciabatta: Die Randnotiz "nicht mehr formen, nur teilen …" fällt bei 0,5× und 0,75× weg. Ebenso die Zeitplan-Notiz "teilen" bei 0,5× und 0,75×.
> Weizenbrot: Umschalter bei 360 px Breite 1 px zu breit, beheben wie beim Toast.

- 85c5799: /test/mehl reset; it globs src/components/flour-finder/NN-*.astro. Variants B and C removed (FlourPantryQuiet, FlourPantryMinimal, flour-mix-fills.css). The live FlourPantry stays until Valentin chooses.
- Running: version 01 "tueten" (flour bags, Valentin's impulse), version 02 "kontaktbogen" (photo contact sheet). Queued: version 03 (typographic direction), then the two small fixes (Ciabatta notes, BR-01 toggle at 360 px). At most 2 agents at once (token-intensive).

## Flour finder 05 finishing touches, recipes and fold steps (2026-12-20, branch design/ideen) — RUNNING

Valentin (verbatim):
> Mehl-Finder, Fassung 05 ("tueten neu") passt. Dazu:
> - Liste: A.
> - Brote, die man nicht backen kann: Die Brot-Grafik wird trotzdem ganz normal gezeigt, nur ausgegraut. Ein Laib mit mehreren Varianten wird nur ausgegraut, wenn keine seiner Varianten geht. Die einzelnen Varianten zeigen weiter ihre Quadrate aus Liste A. Focaccia und Ciabatta werden genauso ausgegraut.
> - Weizen-Ohr: noch leichter.
> - Toast: unten wirklich eckig, kein Trapez.
> - Die anderen Brot-Grafiken passen alle.
>
> Rezepte und Handgriffe: Die Handgriffe sind jetzt mit den Grafiken deutlicher beschrieben, die Rezepte müssen daran angepasst werden, danach kommen die Grafiken dazu. Die Grafiken erklären schon viel, der Text dazu kann kurz bleiben. Der Arbeitsplan soll nicht ultra lang werden.
> - Bei allen Broten außer Toast: erst Runden Dehnen und Falten (Grafik 1), dann Runden Coil Folds (Grafik 2). Das muss in den Rezepten ergänzt werden.
> - Toast: Der Teig ist schon so fest, dort nur eine Runde Dehnen und Falten.
> - Anzahl der Runden: Sag mir, was dazu jetzt in den Rezepten steht. Nichts daran ändern, ich entscheide.

- Agent M done: 5d7facc (list A only, proposals/list.astro removed; unbakeable breads greyed: --muted at half opacity, a bread with variants only when none works), 57edce9 (lighter wheat ear, toast with upright sides and square base). Shots .shots/mehl-m/.
- Valentin on the fold steps (verbatim):
  > Falten in den Rezepten:
  > - "Dehnen und Falten" bleibt der Begriff. Dehnen = den Teig hochziehen (Grafik 1), Falten = Coil Folds (Grafik 2).
  > - Ablauf bei allen Broten außer Toast: Meistens ist die erste Runde nur Dehnen, ab dann Coil Folds, je nachdem wie weit der Teig schon ist. Kurz halten, die Grafiken erklären den Rest.
  > - Rundenzahlen bleiben wie bisher, nur Ciabatta: 4–5 Runden.
  > - Toast: nach dem Kneten 30 min Pause, dann einmal falten. Der Satz "Hier wird geknetet, nicht gefaltet." muss dazu passend geändert werden.
  > - Toast: "bis der Teig den Fenstertest besteht" kommt raus, den mache ich nicht.
  > - Zeitplan, PDF und FAQ entsprechend anpassen.
- Valentin (verbatim, final wording of the decision and corrections):
  > Mehl-Finder: Fassung 05 passt (Grauton und Toast-Ecken so lassen). Bitte jetzt auf der fertigen Seite einbauen, anstelle der bisherigen Fassung.
  > Titel der Grafiken: Grafik 1 "Dehnen", Grafik 2 "Falten (Coil Folds)".
  > Toast: nach dem Kneten 30 min Pause, dann eine Runde Dehnen (nicht falten). Die Notiz entsprechend, nicht "nur einmal gefaltet".
  > Rezepttexte ohne Doppelpunkt- oder Gedankenstrich-Strukturen, ganze Sätze.
- Check page titles renamed (01 "Dehnen", 02 "Falten (Coil Folds)").
- Agent L done (REPORT.md section 18): 01 at Dehnen und Falten (BR-01–04, 06, 07, 08), 03 + 03b at the shaping step (BR-01–03), 05 + 06 at the bake step (BR-01–04), 07 on the starter page; not placed: 02 (no step says it), 04 Vernähen (no step says it), BR-04 shaping ("straff formen" only); none in the PDFs. Work plan BR-01 overnight at 1512 now about 3100px tall (was 1240). Full suite 3737 passed.
- Valentin (verbatim, night plan 2026-12-20):
  > Ich gehe schlafen. Heute Nacht:
  > - Die zwei laufenden Agenten (Mehl-Finder, Falt-Texte) machen fertig.
  > - Danach den Nachtrag zur Stilanalyse schreiben, ausnahmsweise mit Fable statt Opus. Wie vereinbart: alles, was sich seit dem Bericht an den Grafiken geändert hat, keine komplett neue Analyse, nichts an der Seite ändern.
  > - Danach nichts Weiteres starten. Deine Fragen zum Arbeitsplan (Länge, Saatenbrot, Vernähen, Titelzeilen, Deckel, "insgesamt 4×") beantworte ich morgen.
- Running in parallel with L: agent O (Opus 5.5) builds version 05 into the home page in place of FlourPantry (own copy; full suite after L).
- Queued after agent L: agent N (Opus 5.5) rewrites the fold steps, schedule, PDF lines and FAQ, then places drawing 02 at the folds.
- Agent L (build-in) told: place 01 at the current fold steps, not 02, no text changes; the fold texts change after Valentin decides the round counts.
- Night results (2026-12-20):
  - Agent O: flour finder 05 live on the home page, /test/mehl and the old versions and proposals removed, photo rule in src/lib/variantPhotos.ts. REPORT.md section 19. Commits 0ffbd0b, 483ddee, 8275156.
  - Agent N: fold steps, Ciabatta 4–5 rounds, toast (no window test, one round Dehnen after 30 min), drawing titles, 02 at every fold step, 01 only at the toast. Commits f3c5d35, b80eda7, 54506b0. The toast timeline is unchanged: the rest and the stretch sit inside the bulk.
  - Orchestrator: full gates in the repo. Build 150 PDFs with no warning, check 0/0/0, prettier clean, 3731 passed and 0 failed. TEXTE.md regenerated (5341ea4).
  - Agent P (Fable): addendum to docs/grafik-stil-analyse.md, section "Nachtrag (2026-12-20)", with seven questions in N.8 (30f83f3).
  - Open for Valentin:
    - Ciabatta overnight bulk 2–2,5 h?
    - Toast bulk counted from the end of kneading?
    - Should the salt note go at the toast kneading step?
    - Should the variant names in the finder stay outside the type scale?
    - Addendum N.8 questions 1–7.
    - Plus the work-plan questions from before.

## Work-step drawings: build-in, and style analysis addendum (2026-12-20, branch design/ideen) — QUEUED

Valentin (verbatim):
> Runde 5, 03b: Die Grafik passt so. Bild 3 mit der Strichlinie passt auch.
> - Beschriftung Bild 3 "unterkante haftet, zieht sich unter" ist unverständlich. Gemeint ist: Man fasst den Teig unten an und zieht ihn in sich hinein, sodass sich die Kugel formt. Bitte verständlicher formulieren (bleibt als Entwurf markiert).
> - Titel: "Auf der Arbeitsfläche spannen".
> - Dass 03b rund endet und in 04 ein länglicher Laib liegt, ist egal, so lassen.
> Die Arbeitsschritt-Grafiken jetzt an den passenden Stellen einbauen.

> Stilanalyse: Sobald der Mehl-Umbau und der Einbau der Grafiken fertig sind, einen kurzen Nachtrag zu docs/grafik-stil-analyse.md schreiben. Darin alles, was sich seit dem Bericht an den Grafiken geändert hat, z. B. 03b in Draufsicht, Topfgriffe als Ösen, Brot-Grafiken und Tüten im Mehl-Finder, eingebaute Grafiken, und auch alles Weitere, was sich bis dahin ändert. Keine komplett neue Analyse, nichts ändern.

- fff66c6: frame 3 caption now "unten fassen und nach innen ziehen, so formt sich die kugel" (draft), title "Auf der Arbeitsfläche spannen".
- 50d48d9: new photos in, one format per bread. Running: agent L builds the drawings into the work plan and the starter page; then the addendum to the style analysis (after L, flour finder K is done).

## Work-step drawings, round 5 (2026-12-20, branch design/ideen) — DONE, waiting for Valentin

Valentin (verbatim):
> Feedback zu Runde 4 (weiter nur auf /test/grafiken):
> 03b Rolle auf der Arbeitsfläche spannen: Noch zu verwirrend. Die Seitenansicht (Bild 3) fällt weg, die Folge bleibt in der Draufsicht. Der Ablauf richtig: Die Hände umfassen den Teig unten an der Seite, die zum Körper zeigt, und ziehen ihn über die Arbeitsfläche zu sich. Die Unterkante haftet an der Fläche und wird dabei unter den Teig gezogen, so spannt sich die Oberfläche. Dann den Teig etwas drehen und wiederholen, bis eine runde Kugel mit richtiger Spannung entsteht. Bilder und Beschriftungen danach ausrichten. Recherchiere den Handgriff vorher selbst (z. B. "tension pull" / "bench shaping boule").
> - Hände: minimal mehr hinter dem Teig, wirklich nur ganz wenig.
> - Endform: rund, nicht länglich.
> 2 Coil Fold: passt jetzt so.
> 5 und 6 Topf: Griffe als einfache Öse statt im Schnitt.
> Die anderen Grafiken passen.

- Done: 2e696cc (08/03b top view only, five frames, round ball at the end), 917b347 (pot handles as simple loops in shared-pot.ts). Shots .shots/grafiken/runde-5/.

## Work-step drawings, round 4 (2026-12-20, branch design/ideen) — DONE (agent I), waiting for Valentin

Valentin (verbatim):
> Feedback zu den Grafiken auf /test/grafiken (weiter nur auf der Testseite):
> 1. und 2.: In beiden dieselbe Schüssel verwenden wie in Grafik 1.
> 2. Coil Fold: Der Teig wirkt noch etwas zu gleichmäßig gebogen. In der Realität klebt er beim Hochheben fast noch in der Schüssel und ist flüssiger als dargestellt. Geh von einem Teig mit hoher Hydration aus, der richtig wabbelig ist.
> 3. Einrollen: Danach eine zusätzliche Grafik, bevor der Teig in den Gärkorb kommt: Die aufgerollte Rolle wird auf der Arbeitsfläche mit beiden Händen zum Körper gezogen und dabei gedreht. Der Teig haftet leicht an der Fläche, so spannt sich die Oberfläche und die Rolle wird zu einer straffen runden Form.
> 4. Vernähen: Die Teigfinger ein kleines Stück kürzer.
> 5. und 6. Topf: Er wirkt im Verhältnis zu den anderen Bestandteilen und Grafiken noch zu simpel. Bitte überarbeiten und gern etwas höher machen, sodass der Teig in Grafik 6 nicht mehr über den Topf hinausragt.

- /test/grafiken lists the new drawing as `08-*.astro`, shown as "03b" after 03.
- Agent I stopped mid-work (paused). Uncommitted in the tree, untouched by others: changes to step-graphics 01, 02, 04, 05, 06 and new shared-bowl.ts, shared-hand.ts, shared-pot.ts. Its last note: 02 done (dough hangs in thin sheets, still stuck to the bowl floor); next were 04 (shorter fingers) and the pot (05/06); 08 not started. Resume the same agent later (or another model if Valentin says so).
- Valentin (verbatim, on resuming):
  > Mach mit Fable bei den Grafiken der Runde 4 weiter, wo der Agent stehengeblieben ist.
  > Grafik 2 Coil Fold: Die Idee ist verstanden, aber nur ein bisschen davon zeigen, nicht so stark wie ich es beschrieben habe. Der Teig soll zusammenhängen und an einem Stück herunterhängen, nicht in dünnen Bahnen.
  > Wenn Runde 4 fertig ist: Ein Agent geht über alle Grafiken der gesamten Seite (Arbeitsschritt-Grafiken, Equipment-Zeichnungen, Zeichnungen im Arbeitsplan, Mehl-Tüten, Brot-Grafiken usw.) und analysiert, ob und wo man etwas vereinheitlichen sollte, damit alle im gleichen Stil sind. Das Ergebnis als Bericht mit Vorschlägen an mich, noch nichts ändern.
- Done: 4bff3a0 (01 shared bowl and hand), 665b0ef (02 bowl from 01, dough in one piece), 1060dc1 (new 08 shown as 03b, five frames), 2f65980 (04 shorter flaps), 5d99398 (05 taller pot in section, shared-pot.ts), 741a5d7 (06 same pot, loaf under the rim). Shots .shots/grafiken/runde-4/.
- Done: agent J, style analysis fbfbffa (docs/grafik-stil-analyse.md, sheets .shots/stil-j/); was: agent J, style analysis of every drawing on the site, report only (docs/grafik-stil-analyse.md), no changes.
- Starts when one of the flour agents G/H is done (very token-intensive work: at most 2 agents at once, CLAUDE.md).

## Work-step drawings and flour pantry variants (2026-12-19, branch design/ideen) — IN PROGRESS

- Check page `/test/grafiken` (b00526e) globs `src/components/step-graphics/NN-*.astro`. Done: 05 (b4b9656), 06 (7f1da77), 07 (743657d). Running: 01, 02 (agent A), 03, 04 (agent B). Nothing built into the work plan or the starter page until Valentin's feedback.
- Queued: agent E, two calmer variants of "Was kann ich mit meinem Mehl backen?" on `/test/mehl` (live version stays); then agent F, Valentin's answers below. At most 2 to 3 agents at once (CLAUDE.md).
- Valentin's answers on the open points of part 2 (verbatim):
  > 1. Starter in der Mehl-Auswahl: Der Starter hat dort nichts zu suchen. Er zählt nicht als Mehl, das fehlen kann, und gehört nicht in die Leiste.
  > 2. Vorauswahl: Das helle Mehl (T55/T65/550 S-Fit) ist beim Laden angehakt.
  > 3. Ciabatta: Die Zahl der Stücke richtet sich nach der Menge. Bei 0,5× und 0,75× wird der Teig nicht geteilt (1 Stück), bei 1× in 2 Stücke, bei 1,5× in 3, bei 2× in 4. Text ("In 4 Streifen teilen" ist veraltet), Mengen-Beschriftung und Zeichnung passen sich daran an.
  > 4. Notiz am Handy in Schwarz: passt so.
  > 5. "WEIZENVOLLKORN" im Mehl-Umschalter beim Toast am Handy: beheben, sodass der Name ganz lesbar ist. Screenshot vorher/nachher.

## Aesthetics round, first start (2026-12-19) — STOPPED by Valentin

Started in parallel with build-in part 2, stopped on Valentin's request before any result: more work-step drawings come first, then the round starts again from scratch on the then current site, only after his explicit go.

What exists:

- Brief (Valentin, verbatim) and model assignment (agent 28 opus, all others fable): docs/aesthetik/0-auftrag.md.
- docs/koordination.md (2ab6576): rules for parallel agents, still valid.
- Agent 21 (direction) was stopped while looking at the site: no document written, only screenshots in `.shots/aesthetik/21/` (git-ignored, state of b814071) and a snapshot build `.shots/aesthetik/stand-dist/`. Both are outdated for the restart.
- No tag `sicherung-vor-aesthetik`, no branch `design/aesthetik` yet.

## Build-in, part 2 (Einbau Teil 2, 2026-12-19, branch design/ideen) — DONE, points 17 to 25

Brief: Valentin's answers and points A to E, one commit per point, nothing pushed. Report: REPORT.md, section "16. Einbau, Teil 2" (per point: change, commit, screenshots under `.shots/einbau2/`, hydration table, crop box, drafts, open questions).

Commits: 17 `26f3655` · 18 `3b47068` · 19 `56a4891` (+ `1513b01`) · 20 `71b5043` · 21 `651f13e` · 22 `a6a3fc7` · 23 `27b3462` · 24 `b814071` · 25 `3435b8d`.

Final gates: build clean with 150 PDFs, check 0/0/0, content test and text export fine, prettier clean, full Playwright suite 3535 passed, 1019 skipped, 0 failed (seven projects, one run). No regression baseline renewed.

Done:

- [x] 17 Hydration computed everywhere: oat drink counts as water, Quellstück water does not, rest water with the salt does (`src/lib/bakersFields.ts`, role `soaker-water`). BR-04 80 % → 70 %.
- [x] 18 Home loaf shows "ca. 25 × 20 cm" (`HomeIntro.astro`).
- [x] 19 Phones and touch: the note of the chosen plan always stands (`PlanToggle.astro`, class `plan-toggle--note-stands`); its first line is ink there (AA).
- [x] 20 Landbrot crumb photo re-cropped into the new file `src/assets/photos/weizenbrot-krume-mittig.jpg` (box left 0, top 68, 1428 × 1448 of `weizenbrot-krume-quadrat.jpg`); no existing photo touched.
- [x] 21 (A) Hydration and shares are the second row of the Schriftfeld (`TitleBlock.astro` slot `second-row`, `BakersFields.astro`); box under the parts list removed; toast shows "butter ca. 10 %".
- [x] 22 (B) A name the head breaks breaks on the way (`src/lib/rowOpens.ts`: pieces `line`/`hyphen`, 20-step keyframes, carriage-return path).
- [x] 23 (C) Schedule: time axis first (1.4 s), then texts in turn (2 to 3 s) (`src/lib/scheduleDraws.ts`).
- [x] 24 (D) Work-plan drawings for toast (rolls, tin rise), focaccia (dimples, dimple in section), ciabatta (divide); the cut drawing is gone there (`src/lib/stepDrawings.ts`, `StepDrawings.astro`).
- [x] 25 (E) "Was kann ich mit meinem Mehl backen?" replaces the flour matrix: `FlourPantry.astro`, `src/lib/flourMixes.ts`, `src/lib/flourPantry.ts`; `HomeFoldSection` got a `draft` prop; `FlourMatrix.astro` and `flourKinds.ts` removed. Section id `mehl-vorrat`, home section `flour-pantry` (between `flour-overview` and `lessons`).

Assumptions (Einbau part 2):

- 18: only "ca. 25 × 20 cm" on the home page, no height.
- 19: applies to phones and every touch device; with a mouse unchanged. Standing note's first line is ink instead of accent (accent 13px on concrete is 3.70:1).
- 20: 84 px margin on all sides, limited by the photo's left edge; cut from the version with Valentin's look, JPEG q92. The recipe page shows no crumb at 390.
- 21: fields sit under "objekt" (phones: under blatt/stand), labels 9px; not in the PDF. Label "butter" is a draft.
- 22: carriage-return path with exponent 4; a hyphen fades in with p².
- 23: 1.4 s axis plus 2 to 3 s texts (up to 4.4 s); printed texts first in quick succession, then the notes letter by letter.
- 24: start level in the toast tin is free (half height), no measure; the ciabatta step text says "In 4 Streifen teilen" while the drawing shows two pieces (text untouched); some phases are taller than their text because of the drawing.
- 25: the starter's flour is its own part of the bar ("starter", draft) and never counts as missing; nothing is preselected and the choice is not stored; shares are whole percent by largest remainder; breads with one variant share the last card; "fehlt:" names the light flours in full.

Drafts (all marked "entwurf" or `TODO(valentin)`): "butter"; drawing notes "formen", "stückgare", "dellen", "delle im schnitt", "teilen"; drawing labels "naht unten", "start", "bis zum boden", "federt zurück", "teigkarte", "abstand"; title "Was kann ich mit meinem Mehl backen?"; key "starter"; count line "kann ich backen: n von 15"; hidden texts "Laib etwa 25 cm lang und 20 cm breit" and "Mehlmischung: …".

## Build-in of the idea decisions (Einbau, 2026-12-19, branch design/ideen) — DONE, points 01 to 16

Brief: Valentin's decisions after the ideas round (docs/ideen/17-auswahl.md), built into the normal build without a switch, one commit per point. Start tag `sicherung-nach-ideen`. Nothing pushed. Report: REPORT.md, section "15. Einbau der Ideen" (per point: change, commit, screenshots under `.shots/einbau/`, drafts, I-10 numbers, layout-shift findings, open questions).

Commits: 01 `8c34b71` · 02 `ee4689e` · 03 `dab4241` · 04 `cb576e7` · 05 `39bef3c` · 06 `171f05d` · 07 `3a40b7d` (+ `6a9902d`) · 08 `f5c67ac` · 09 `cb1d616` · 10 `edc847d` · 11 `887742c` · 11b `de15ba7` · 12 `d22593f` · 13 `30862f5` · 14 no commit (nothing to change, see below) · 15 `1935398` · 16 `4522b8c`.

Final gates: build clean with 150 PDFs (was 120, new step 0,75×), check 0/0/0, prettier clean, content test and text export fine, full Playwright suite 3503 passed, 1021 skipped, 0 failed (seven projects, two runs: 1841 and 1662).

Done:

- [x] 01 `8c34b71` I-02 b for good: the row opens, the name walks into the recipe head as pieces of the head itself (uniform scale, no cross-fade of two sizes). Code `src/lib/rowOpens.ts`, `src/styles/row-opens.css`; tests in `tests/transition.spec.ts`. Full suite after 01: 3565 passed, 0 failed outside the retired prototype specs.
- [x] 02 `ee4689e` I-05 b for good: equipment drawings after Valentin's set (`src/components/EquipmentFigure.astro`, `EquipmentSheet.astro`), one drawing beside each section of "Was brauche ich am Anfang?", new section "Gärkorb" (draft), new question "Welches Equipment benutze ich?" (draft) with his measures. Tests in `tests/faq-accordion.spec.ts`. Gates: build 120 PDFs clean, check 0/0/0, prettier, test:content, texte, 2195 tests of the affected specs passed.

Built after the pause (all done):

- [x] 03 I-06 b: flour matrix as a menu card above the overview, dot sizes in a few fixed steps; before/after shots. Planned: first card inside `.menu-cards`, flour name + dotted leader per row, bread codes as column heads, three even dot sizes, legend marked as draft.
- [x] 04 I-09 b: schedule draws itself in about 3 s, compositor-only, labels staggered, hand notes typed letter by letter when the pen reaches them (planned: one stepped clip-path per note, no DOM changes while it runs).
- [x] 05 I-10 form C: fields like the title block under the parts list (HYDRATION, then "ca." shares). Rule from Valentin: starter is fed 1:1:1, so half whole-wheat flour, half water; shares only for breads with whole grain, rye, spelt or seeds in the dough itself. Compare hydration with incoming/rezept-varianten.md and list mismatches.
- [x] 06 I-11 b (digits keep their place, width reserved) · [x] 07 I-12 (a on phones, b on desktop) · [x] 08 I-13 b (gauge shows the dough rising, no jar)
- [x] 09 BR-04: light flours as one entry "T65/T55/550 S-Fit"; note for BR-06/BR-07 Pizzamehl (waiting for Valentin's flour data)
- [x] 10 remove the switch and every discarded idea (`?idee=`, panel, runtime, gallery, `build:ideen`, registries, `src/lib/ideas.ts`, `src/ideas/`, `tests/ideen-*`)
- [x] 11 I-02 b follow-up (Valentin): the name travels with the final line breaks of the recipe head from the first to the last frame, at every width. Today it starts on one line and parts into its lines on the way; planned change in `src/lib/rowOpens.ts`: all pieces share one transform (the head's block, scaled), frame shots at start, middle, end.
  - Valentin's feedback on 01 (2026-12-19), part of 11: the name now lands too high first and then slides down to its final place. It must arrive at its final position in ONE continuous movement, with the final line breaks from the first frame. No overshoot, no second movement. Check at every width; frame shots at start, middle, end plus a video.
- [x] 11b I-05 b labels (Valentin's feedback on 02): replace the "·" in the equipment labels (e.g. "gusseisen · 3 l") with a comma or a line break; the middle dot is used only very sparingly.
- [x] 12 plan toggle: the handwritten note ("meine empfehlung …") must not push the work plan down on hover; measure layout shift on hover, tap and toggle on every page type at 1512 and 390, fix clear bugs, list findings in REPORT.md.
- [x] 13 BR-06 and BR-07: "an einem tag" is the recommendation and preselected on load; "meine empfehlung" moves to that option, texts word for word.
- [x] 14 crumb photo Landbrot: use `src/assets/photos/weizenbrot-krume-quadrat.jpg` on the recipe page and in the flour overview; crop only into a NEW file if a frame needs it, motif centred; before/after shots.
- [x] 15 amounts (Valentin, 2026-12-19, verbatim; his item "12", renumbered to avoid a clash):
  > Mengen: neue Stufe 0,75×. Beschriftungen im Kopf der Stückliste:
  >
  > - Laib-Brote: 0,5× "mini Laib" · 0,75× "kleiner Laib" · 1× "1 Laib" · 1,5× "großer Laib" · 2× "2 Laibe"
  > - Gärkorb-Hinweis: 0,5× "kleinerer gärkorb" · 0,75× "gärkorb oval 25 × 15 cm" · 1× "gärkorb rund ø 22 cm" · 1,5× "größerer gärkorb" · 2× "2 gärkörbe". Überall auf der Seite und im PDF, wo bisher "gärkorb rund ø 22 cm oder oval 25 × 15 cm" steht, entsprechend anpassen.
  > - Toast: "mini Toast" · "kleiner Toast" · "1 Toastbrot" · "großer Toast" · "2 Toastbrote". Formhinweis darunter wie beim Gärkorb: 0,5× und 0,75× "kleinere form" · 1× wie bisher · 1,5× "größere form" · 2× "2 formen".
  > - Focaccia: "mini Focaccia" · "kleines Focaccia" · "1 Focaccia" · "großes Focaccia" · "2 Focaccias"
  > - Ciabatta: "1 Ciabatta" · "1 großes Ciabatta" · "2 Ciabatta" · "3 Ciabatta" · "4 Ciabatta" (TODO(valentin) bleibt)
  >
  > Backzeit-Hinweis, PDF und Hydration-Felder (I-10) laufen bei 0,75× mit.

  Notes: the labels map in order to 0,5× · 0,75× · 1× · 1,5× · 2×. A new factor adds PDFs (today 120), so the gate's PDF count changes: state the new count. The 0,75× bake-time hint needs wording; if none exists, use a TODO(valentin) placeholder like the other factors. URL `menge=` handles 0.75 (P-08).
- [x] 16 addition to 15 (Valentin, 2026-12-19, verbatim), built as its own commit after 15:
  > - Toast: Statt des Gärkorb-Hinweises steht beim Toast die Form. 1× "kastenform 21,5 × 12 cm" (0,5×/0,75× "kleinere form", 1,5× "größere form", 2× "2 formen").
  > - Maße der Brote: Die Laibmaße (ca. 25 × 20 cm, Höhe ca. 10 cm) gelten nicht nur auf der Startseite, sondern auch auf allen Rezeptseiten der Laib-Brote (Weizen, Vollkorn, Roggenmisch, Saaten).
  > - Toast-Maße auf der Rezeptseite: die Form, 21,5 × 12 cm, Höhe 11 cm.
  > - Focaccia und Ciabatta: Form und Maße TODO(valentin), reiche ich nach.
  > - Equipment-Frage "Welches Equipment benutze ich?": Kastenform als weitere Zeichnung ergänzen: Städter Brotbackform mit Deckel, Edelstahl, 21,5 × 12 × 11 cm, 2,36 l.

  Notes: replaces the TODO(valentin) placeholders of the hero dimension lines of BR-01 to BR-04 and BR-05 (tin) and the toast tin size; BR-06 and BR-07 keep TODO(valentin). The tin drawing follows the other equipment drawings, no logo, label without "·". PDF and parts sheet show the new values.
- [x] REPORT.md section, final full suite, `docs(einbau): report`.

Notes on single points:

- 11: two causes of the second movement: the hero photo had no height before it loaded (an author `aspect-ratio: auto` on the img switched off the ratio from its width/height attributes), so the head stood 57px too high at the swap; and the letter after an automatic hyphen was measured on the line above. Both fixed; pieces share one block transform.
- 12: the notes share one reserved place (`.plan-toggle__notes`); beside the toggle when the heading row has room (decided on load and on resize, never on hover), else on a line of their own that is always there. Layout-shift measurements in REPORT.md.
- 13: the one-day plan is the first plan of BR-06 and BR-07 (the first plan is the default everywhere: page, URL, short PDF name), so its button is first, as on the toast.
- 14: both places already show `weizenbrot-krume-quadrat.jpg` whole (square frame, no crop, measured from 900 to 1920px); no new file, no crop. Open question to Valentin where he sees a wrong crop.
- 15: `SCALE_FACTORS` 0.5/0.75/1/1.5/2; `TIN_HINTS` beside `BASKET_HINTS`; basket at 1× is "gärkorb rund ø 22 cm" everywhere; bake-time hint at 0,75× is a placeholder without a number.
- 16: `loaf.heightCm`, `loaf.sizeApprox`, `loaf.sizeOf` in the schema; BR-01 to BR-04 "ca. 25 × 20 cm, höhe ca. 10 cm", BR-05 "form 21,5 × 12 cm, höhe 11 cm" and tin line "kastenform 21,5 × 12 cm"; BR-06 hero measure is a placeholder now; equipment kind `loaf-tin`.
- Pizzamehl (BR-06, BR-07): it can replace T55; not built, waiting for Valentin's flour data.
- Honest note: after commit 07 two tests were red until `cb1d616` (review P-12 selector) and `6a9902d` (flat CSS rule); regression baselines of the work plan were renewed in 08 and 12 after looking at the diffs.

Open notes:

- The prototype tests (`tests/ideen-a.spec.ts`, `tests/ideen-b.spec.ts`, `tests/ideen-fixtures.ts`) left with point 10. `dist-ideen/` is stale and no longer used.
- The I-10 mockup "Variante C" is not in the repo; point 05 follows Valentin's description (fields in the style of the Schriftfeld).
- Screenshots: `.shots/einbau/01/` to `.shots/einbau/16/` and `.shots/einbau/videos/` (list per point in REPORT.md; the 01 shots show the state before point 11).

Assumptions (Einbau):

- 01: the hover colour of the chosen name turns ink over the half beat while the rules part (was: at once); the recipe head is ink.
- 01: with a transition variant chosen on /test/transitions/ the row does not open (the variant handles the page change).
- 02: drawings are rendered at a fixed 1,25 px per unit and never scale; pieces with a measure share 4 units per cm. Oval basket seen from above (shows the oval), oval roaster from its long side (only its length is given). The pot's 11 cm are drawn without the knob.
- 02: only the round basket's ø 22 cm is blue (as in version b), every other dimension line is ink.
- 02: "Gusseisen, 3 l" and "Gusseisen, 4,7 l" and "8 cm hoch" stand as a mono line under the name, because a dimension line cannot show them. The kneading machine sentence is the answer text, not a caption.
- 02: the text column of the answer with drawings is the left half (wider than the usual 60ch at 1512); phones stack text, then drawing.

- 03: legend wording is a draft; on phones the flour name stands on its own line above the leader.
- 04: timings chosen by me (pen 2.1 s, notes done at about 3 s).
- 05: Quellstück water and Haferdrink count as water; whole percent, computed per factor from the shown grams; no fields in the PDF.
- 06: decimal alignment (whole number right-aligned in a fixed slot).
- 07: step-to-ingredient table only for BR-01 and BR-07.
- 08: the dough ball grows uniformly with the cube root of the volume; notes "schnitt" / "stockgare" are drafts.
- 11: on phones the two-line name lies over the row's photo in the first frame of the travel.
- 12: on phones the line under the plan toggle stays empty while no note shows.
- 13: button order of BR-06/BR-07 is "An einem Tag", "Über Nacht" (first plan = default).
- 15: loaf yields stay lowercase in the header ("mini laib"); 0,75× bake-time hint without a number.
- 16: the height stands on the one dimension line under the photo; the tin is drawn from its long side, its 12 cm width stands in the mono line; the home page keeps "Länge × Breite" (not ordered).

Drafts written for Valentin in 02 (marked "entwurf" on the page, `TODO(valentin)` in `src/content/faq/general.md`):

- Section "Gärkorb": "Einen Gärkorb würde ich mir von Anfang an besorgen, weil er für die Gare wirklich wichtig ist. Im Notfall geht am Anfang aber auch eine Schüssel. Was du dabei beachten solltest, steht weiter oben bei der Frage zum zu kleinen Gärkorb."
- Question "Welches Equipment benutze ich?" with answer "Das sind die Sachen, mit denen ich backe. Die Knetmaschine hilft und macht es entspannter, vor allem beim Toast, den man länger kneten muss." Labels: Gärkorb rund · Gärkorb oval (8 cm hoch) · Ikea VARDAGEN Topf (gusseisen · 3 l) · Le Creuset ovaler Bräter (gusseisen · 4,7 l) · Starterglas · Klinge · Knetmaschine.

## Design round, phase C: implementation (2026-12-19, branch design/final)

Plan `docs/design/10-plan.md`, one commit per measure. M-07 ("foto folgt" in mono) and M-12 (mill video pausable) are dropped by Valentin and not built; none of Q-01 … Q-07 is built.

- M-01 `58d5097` motion tokens (`--dur-half`, `--dur-panel`, two curves) · M-02 `c4105f2` viewfinder corners close in from 8px · M-03 `9c05d8b` type scale tokens · M-04 `5c0e2ca` plan toggle 20px / 40px · M-05 `92fd926` one button size · M-06 `b865c3d` `--section-gap`, `--page-end-gap` · M-08 `6824a67` crumb preview and overlay fade in · M-09 `8624456` parts sheet closes in 0.35s · M-10 `82a3fc7` FAQ tag above the question (phone) · M-11 `d0fd3a5` "Über pH4" head 72px · M-13 `f5e0e6b` mono minimum 10px · M-14 `b27e085` PDF tip weight 400 · M-15 `c376f84` "S-Fit" glued in the web parts list · M-16 `4943110` Merkhilfe heads right-aligned.
- Tests for the measures: `tests/design.spec.ts`.

Assumptions (design round, phase C):

- M-02: inside the menu panel (it clips, `overflow-y: auto`, 10px top padding) the corners travel 2px instead of 8px, so they never leave the panel. Full-width phone buttons ("PDF laden", "Noch Fragen?") keep their hidden corners at the final offset, as before.
- M-03: the plan names "Handy-Menü-Links 18 → 20", but the menu links are 30px at every width; the only 18px in the phone menu is the stencil wordmark (stencil sizes are out of scope). Nothing changed there. The FAQ answer subheading on the phone stays 18px.
- M-03: phone sizes that the plan does not name stay as they are (17, 22, 26, 28px display steps); phone rules use a token where the value is one. Card values (18px) use `--fs-step`. The home lead's leading went 1.4 → 1.45 with all running text (first screen still holds; baseline `home-mobile` renewed).
- M-03: the 404 title is `clamp(40px, 6vw, 72px)` (the two ends are scale steps; the former `8vh` bound is gone, so 1280 × 800 and 1512 × 860 both show 72px).
- M-05: on phone landscape the 404 lead has 12px instead of 20px below it, so the 62px button stays on the first screen (B-064).
- M-06: on the recipe page only the page end changed (plan); the 34px between its sections on the phone stay.
- M-08: the preview leaves without a fade (plan: no delay on leaving; two previews never overlap while sweeping across names). The 70ms are the token `--delay-intent`.
- M-16: the rule lives in `PartsList.astro` (the Merkhilfe is its feed table), not in `starter.astro`.

## Review round with 6 agents (2026-12-18, branch review/agenten)

- Backup tag `sicherung-2026-12-18` (9b3085a) on the end of round 12; build/overnight frozen since.
- Phase 1 reviews (docs/review/1-3), phase 2 plan (4-plan.md: 15 umsetzen, 39 fragen, 13 verworfen), phase 3: P-01…P-14 committed one by one and all passed the check (6-pruefung.md); P-15 not done (Saatenbrot night sheets would not fit A4). Nothing reverted.
- FAQ: Claude Code drafts 15, 16, 18, 25, 26, 28 and the topic "Mehl" removed, 24 rewritten from Valentin's note (draft); no Valentin FAQ text changed.
- Recipe pages keep variant/plan/amount in the URL (`?variante=&plan=&menge=`; defaults omitted).
- Checks: build clean, check 0/0/0, test:content 4/4, prettier clean, full Playwright 2937 passed, 0 failed, 891 skipped.
- Result and all open questions for Valentin (F-01…F-41): docs/review/5-ergebnis.md.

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
- [x] 3.1c Navigation, mobile and content feedback ( nav home + no photo preview in MorphNav + mobile bar bug + mobile starter; b: margin notes + kickers; c: photos + starter explanations)
- [x] 3.3 Mobile parts list bar
- [x] 3.4 Starter page
- [x] 3.5 Page transition
- [x] Phase 3 review fixes
## Phase 4
- [x] 4.1 Recipe PDF
- [x] 4.2 Favicons and OG images
- [x] 4.3 404, Impressum, Datenschutz
- [x] 4.4 GitHub Pages workflow
## Phase 5
- [x] 5.0 Usability audit
- [x] 5.1 Anti-slop pass
- [x] 5.2 Accessibility and performance
- [x] 5.3 Code review
- [x] 5.3b Transition variants (low priority; 3 alternatives on /test/transitions/, blue wipe stays default, SPEC unchanged)
- [x] 5.4 Report

## Quality loop (active since 2026-12-16)
Valentin finds the site far from finished. Mode: BUGS.md is the work list. Rounds: one read-only critic per lens (a first-time visitor, b one-thumb mobile, c baking BR-01 from the page, d design critic vs SPEC/mockups, e broken things) at 1512/1280/390 → findings in BUGS.md → builder fixes highest severity in small batches → verifier re-checks → mark fixed, commit "fix: …" per batch. Repeat until a full round finds no high and at most a few medium. Then 5.1 (part 1 committed as a9ef5f6, verification pending) → 5.4;
Loop status 2026-12-16: rounds a, b, c, d, e, a2, b2 done; b2 found 0 high / 2 medium → stop criterion met; batches 1–8 committed. Open: B-005, B-015 (low), plus "needs Valentin" rows. 5.3b only if usage is left.

## Where to continue
**Round 5 mode (2026-12-17, Valentin):** no open-ended quality loop. Work through the fixed list in "Round 5" below, in order, one commit per numbered block; then write REPORT.md (per block, screenshots at 1512 and 390 in .shots/final/) and stop. QA batch M (B-108, B-109, B-111) was not started when its builder stopped (no changes left behind); it is not part of round 5 and stays open in BUGS.md.

## Round 12 (Valentin's blocks 68–77, 2026-12-18)

- [x] 68. Mehl note (correction to 63/65): on every width the note "welches mehl was ergibt? hier lang" stands under the variant description (inside `.recipe-variant-info`), its short arrow points straight up at the middle of the description (MarginNote `arrowDirection="up"`, `tipAt="50%"`); it crosses no line and no text. The side note beside the boxes and its script are gone (RecipeToggles). Round 11 desktop check written into REPORT.md.
- [x] 69. "Über pH4" as variant B: its own sheet (HomeSheet: 2px ink frame, lighter paper `--sheet`), heading, text and Valentin's photo (src/assets/photos/valentin.jpg, unchanged) inside; no DETAIL bar.
- [x] 70. Photos never cut. Cause of the wrong crumb crop: `astro dev` serves `/_image?href=…` without a content hash and with `Cache-Control: max-age=31536000`; the file was replaced under the same name, so the browser kept the old crop. Dev-only middleware (src/middleware.ts) now sends `no-cache` for `/_image`. The build uses hashed names (all 115 variants checked). Row previews take the file's ratio; DetailPhoto has no `object-fit: cover` any more. Audit table in REPORT.md.
- [x] 71. Phones: 30px between the recipe list and the Mehl sheet, as between the other sections.
- [x] 72. Touch devices: an eye button next to each bread name in "Welches Mehl ergibt welches Brot?" opens the crumb photo in a native modal dialog (src/lib/crumbOverlay.ts): X top right, closes on a tap outside the photo and on Escape, scroll lock, focus back to the eye, "foto folgt" without a photo. The name stays the recipe link; desktop keeps the hover popup and shows no eye.
- [x] 73. Standing notes at the top of this file (Ciabatta yield, no push until the site is finished).
- [x] 74. docs/FAQ-REVIEW.md: all 29 FAQ questions with answers, numbered by category, with their origin. FAQ itself unchanged.
- [x] 75. BR-02 variant labels "Hell/Dunkel mit Weizen (+ Dinkel)" everywhere (ids and `?variante=` values unchanged, old links work). Crumb captions "krume vom <variante>" in lower case (src/lib/crumbCaption.ts), one crumb frame per variant whenever a recipe has more than one. All other "·" listed in REPORT.md, not changed (waits for Valentin).
- [x] 77. The Mehl note no longer moves on a variant switch: all variant descriptions share one grid cell, the inactive ones `visibility: hidden` (out of the accessibility tree), so the box keeps the height of the recipe's longest description on every width and the note and its arrow sit fixed below it. Older tests adjusted: above-the-fold counts the note's height as slack (since block 68 the Stückliste on BR-01 starts about 25px below the first screen at 1280×800 and 3px below at 1512×860; question to Valentin in REPORT.md), round 8 hints wait for the switch, B-099 checks every crumb placeholder, round 5/8/10 allow the touch eye svgs. The overlay is named by `aria-label` (no hidden h2 in the page outline).
- [x] 76. "Mehle" and "Welches Mehl ergibt welches Brot?" together on one sheet (HomeSheet, kicker "Alles zum Mehl" in Mono, accent, uppercase), split by a 2px ink rule; 120px to the recipes above and the FAQ below on desktop, 30/34px on phones.

- [x] Answers round 12: (1) spacing above the Stückliste reduced (hero padding, variant info, recipe body), text size unchanged; the strict above-the-fold test is back for every variant recipe. (3) Toast photos belong to Buttertoast only; Dinkel- and Weizenvollkorn show "foto folgt". (2) Caption "krume vom vollkornbrot, hell mit weizen" stays. "·" list done as decided (1/14 stay; 2/3/6/7 gone; 4/5/9/10/13 comma; 11 PDF duration in its own right column; 8/12 one part per line); PDF notes spacing tightened so all 120 sheets fit.

Assumptions (round 12):

- Checks: build clean, astro check 0/0/0, test:content 4/4, prettier clean, full Playwright 2879 passed, 0 failed, 847 skipped (after 77); after the answers 2891 passed, 0 failed, 853 skipped. Report: REPORT.md "Runde 12" and "Runde 12, Antworten".

- "·" Nr. 8: the starter OG card keeps "1:1:1 / am Tag vor dem Backen, sonst alle 5–7 Tage" because the starter page still shows it in the Fütterung box; asked Valentin in REPORT.md.
- 69/76: "Rahmen im Stil der Seite, helleres Papier" = the 2px ink frame of the Stückliste and title block, background `--sheet`, square corners, no mm grid.
- 75: The caption follows the pattern "krume vom <variante>"; for single-variant recipes the bread's own name. Focaccia and Ciabatta take "von der" (correct German article). BR-02's labels are flour mixes, not bread names, so its captions name the bread first: "krume vom vollkornbrot, hell mit weizen". The toast variants share the Buttertoast photo (marked "foto folgt") and their captions name the variant shown.
- 72: Touch = `(hover: none) and (pointer: coarse)`. The eye is rendered `hidden` and shown by the script, so there is no dead button without JS. Screen-reader texts: "Krume von <brot> ansehen", "Schließen", overlay heading "Krume: <brot>", photo alt "Anschnitt von <brot>". Overlay photo up to 1200px wide WebP in its own ratio, loaded only on tap.
- 70: The dev middleware could not be tried here (the sandbox blocks the dev server port); test steps for Valentin are in REPORT.md.

## Round 11 (Valentin's blocks 65–67, 2026-12-18)

- [x] 65. Mehl note on narrow windows and phones (correction to 63): where the note does not fit beside the boxes (block 63 rule, desktop unchanged), "welches mehl was ergibt? hier lang" now stands under the variant description instead of between boxes and description (FlourOverviewNote). Its arrow runs up a free lane right of the description's lines (on phones the description keeps 36px free on the right while the note shows), turns in the strip under the boxes and points up, tip 3px below the middle of the last box group (block 25). RecipeToggles decides side or below and writes `data-flour-note` on the recipe root; the note redraws on resize, font load and variant switch. Measured on BR-01/02/05 at 1512/1280/1024/820/390: tip dx 0, dy 3, no text crossed (sampled path points); margin-notes.spec now samples this long arrow instead of its 1px svg box. Shots b65-mehl-notiz-{1512,820,390}-br02, b65-mehl-notiz-390-br01.
- [x] 66. Photo workflow (Valentin's second version of the block, which replaced tools/foto.sh): inbox `incoming/fotos/` (tracked with .gitkeep only; everything else in incoming/ is now git-ignored), `tools/fotos.sh` (executable) and `npm run fotos`. For every HEIC/JPG there whose `src/assets/photos/<name>.jpg` is missing or older: HEIC → JPG with sips (intermediate file in incoming/fotos/.zwischen/, removed afterwards), JPG as it is, then `.venv/bin/python tools/photo_look.py <jpg> src/assets/photos/<name>.jpg --width 1600 --strength 0.6`; at the end a list (processed, up to date, ignored, failed). No crop; spaces in names work; missing .venv (or numpy/Pillow) stops with the install command. README "Fotos" (the three steps), CLAUDE.md "Photos" rule (tell Valentin at session start when incoming/fotos/ holds unprocessed photos; never edit photos myself). Tested here end to end with Valentin's .venv in a scratch copy and synthetic images (spaces in the name, EXIF rotation 6, re-run skip, newer file re-run, missing .venv); the HEIC step could not run here (the sandbox blocks sips' temp folder).
- [x] 67. "Über pH4" on the home page: Valentin's new text, verbatim (src/content/site.ts › ABOUT: three paragraphs, the subheading "Wie alles angefangen hat" as an h3 in the site's in-text subheading style (Display 24px uppercase, as on the starter page and in the FAQ answers), three paragraphs). His photo stands beside the whole section (heading and text), right on desktop (grid 8/12 + 4/12, gap 56px like the recipe page), and between heading and text on phones. Until src/assets/photos/valentin.jpg exists: the DetailPhoto frame with "foto folgt" (4:3); once the file is there it is picked up automatically (findPhoto) and the frame takes the photo's own ratio (block 62). The old about paragraph (HOME_INTRO.about) is gone. Shots b67-ueber-1512, b67-ueber-390, b67-ueber-390-weiter.

Assumptions (round 11):

- 65: On windows where the description and boxes are separated by the toggles' bottom rule (tablet widths), the arrow crosses that rule (it cannot reach the boxes otherwise); it crosses no text. The fixed "Stückliste" bar on phones is left out of the overlap test, since it floats over everything that scrolls under it.
- 66: photo_look.py ignores the EXIF rotation tag (and sips keeps it when converting HEIC), so a portrait iPhone photo would come out sideways; fotos.sh first writes an upright copy when the tag is set (rotation only, JPG quality 95; no crop, no colour change) and leaves photo_look.py untouched. Script output is English (CLAUDE.md: log output in English); the README section is titled "Fotos" as asked, its body in English like the rest of the README. Other files in incoming/fotos/ (e.g. .mov) are listed as ignored. If both name.HEIC and name.jpg lie there, the newer one wins, the other counts as up to date.
- Checks: build clean, astro check 0/0, test:content 4/4, prettier clean, full Playwright 2795 passed, 0 failed, 841 skipped. Report: REPORT.md "Runde 11" (with the fotos.sh test steps for Valentin).
- 67: The photo frame has no caption bar (DetailPhoto's caption is optional now), so no caption text is invented; alt text "Valentin". "Handy über dem Text" read as: section heading first (every home section starts with its heading), then the photo, then the text. Paragraph spacing 0.7em as in the FAQ answers.

## Round 10 (Valentin's blocks 62–64, 2026-12-18)

Answers to the round 9 questions: (1) card heads stay Mono; (2) settled by block 62 (no crop any more).

- [x] 62. Photos Valentin crops and grades himself are never cropped, re-fitted or re-graded (he applies tools/photo_look.py himself); existing photos stay as they are. The frame takes the photo's own ratio and shows it whole: crumb frames (DetailPhoto: a photo always sets the ratio, `ratio` only shapes the 4:3 "foto folgt" frame), hero photos (Picture height from the file's ratio, no 4:3 box for real photos), the overview hover popup (168px wide, height from the photo). Every existing photo is already in its frame's ratio, so only BR-01 changes: Valentin's new square Weizenbrot crumb (src/assets/photos/weizenbrot-krume-quadrat.jpg, 1600 × 1600, committed as delivered) shows square and uncut at full column width; the DETAIL bar is as wide. Shots b62-br-01-krume-1512, b62-overview-popup-1512, b62-br-01-390 (no crumb frame on phones).
- [x] 63. Recipe page (replaces block 59): the small link under the Mehl boxes is gone. Instead a handwritten note in the style of the other tips (MarginNote, Rock Salt 14px, pencil) "welches mehl was ergibt? hier lang" with a short curved arrow at the boxes; the whole note is one link to "Welches Mehl ergibt welches Brot?" on the home page (#mehl-uebersicht, opens the section). Block 25 arrow rules: beside the last box group the arrow points left, tip 18px right of the boxes at 48 % of their height; under them (narrow windows, phones, no JS) it points up, tip 5–7px below the boxes at 50 % of their width. A small script shows the side drawing when it fits in the row without wrapping, else the one under. Measured on BR-01/02/03/05 at 1512, 1280, 1024, 820, 390: beside at 1512/1280 (and BR-01/03 at 1024), under otherwise; nothing covered. margin-notes.spec checks it like every other note. Shots b63-br-0{1,2,3,5}-{1512,390}.
- [x] 64. Home "Welches Mehl ergibt welches Brot?" (replaces block 60): the photo symbol is gone; with a fine pointer the bread names are underlined with dots in the accent colour (2px, 4px below the text), hovering a name shows its photo as before. Touch: no dotted line, only the link. Shots b64-overview-1512 (hover on Landbrot), b64-overview-390.

Assumptions (round 10):

- 63: The note is lowercase like the other handwritten tips; its text gets an underline on hover (it is a link). "Rechts neben den Mehl-Kästen" read as right of the last box group (BR-02: right of Weizen | Weizen + Dinkel).
- 62: The rule also covers hero photos and the overview popup, not only the DETAIL frame ("nicht mehr beschneiden"); today all hero photos are 4:3, so nothing visible changes there. Placeholders ("foto folgt") stay 4:3, so the BR-01 frame changes height when switching between Landbrot (square) and the other variants.

## Round 9 (Valentin's blocks 57–61, 2026-12-18)

Answers to the round 8 questions: (1) Ciabatta 1× = "2 Ciabatta" is right; the TODO stays until Valentin confirms it while baking. (2) The frame shrinks with the photo, no paper beside it (= block 57). (3) Crop "mittig": Valentin made the photo himself with tools/photo_look.py from b56-crop-mittig.jpg and saved it as src/assets/photos/weizenbrot-krume-quadrat.jpg (committed as is, never to be overwritten); `.venv/` is git-ignored.

- [x] 57. Detail photos fill their frame: a photo always sets the frame to its own ratio (DetailPhoto has no `fit`/contain any more; `ratio` only shapes the placeholder). In the recipe aside the crumb sits in a slot (`.recipe-aside__crumb`, carries data-variant/hidden) that is a size container; in the fitting aside (BR-01, square crumb) the slot takes the height left over and the frame inside is a square as large as that allows plus a 34px caption bar, so photo, frame and "DETAIL | krume · weizenbrot" bar shrink together and share one width. Measured: 1512×982 frame 255px (photo 251), aside 934px; 1280×800 frame 73px (photo 69), aside 752px; 1512×1400 full column. Other recipes' crumbs are 4:3 photos in 4:3 frames (unchanged, already filled). Shots b57-br-01-1512x982, b57-br-01-1280x800.
- [x] 57, Valentin's correction (same round): crumb photos are always as on the Focaccia page, a 4:3 frame in the full column width with the photo filling it (cover), caption bar as wide. The square BR-01 photo is cut a little at top and bottom. The shrinking frame and the round 7 rule "the BR-01 aside fits 1280×800 / 1512×982" are gone; the sticky aside is taller than those screens again, like the other recipes'. DetailPhoto: `ratio` sets the frame (photo always cover); without it the frame takes the photo's own ratio (starter jar, square).
- [x] 58. Plan toggle moved from the toggles band into the Arbeitsplan heading row: new PlanToggle.astro (heading left, toggle far right; compact one-line segments, 34px, Display 16px, same frame/accent as the Mehl toggles, small mono label "plan"); RecipeToggles keeps only the flour variants (recipes with one variant have no toggles band any more). Phones: under the heading, full width (44px tap targets). The block 51 notes moved along: left of the toggle in the free part of the heading row when it has room (22ch wide, centred on the toggle; at 1512 always), else on their own line under the toggle, right-aligned (1280, 1024; on phones left-aligned); measured on BR-01/02/05/07 at 1512, 1280, 1024, 390: the buttons never move, no overlap. Shots b58-br-01-{nacht,tag}-{1512,390}, b58-br-05-{nacht,tag}-{1512,390}.
- [x] 59. Recipe page link "welches mehl ergibt welches brot? →": no longer alone on its own line, but in the toggles' row, right-aligned directly under the last Mehl box (BR-02: under Weizen | Weizen + Dinkel), 6px below it (8px on phones); mono 11px like the labels, muted, no underline until hover. Same on all recipe pages with variants. The toggle groups are top-aligned now, so the boxes stay level although the last group is taller by the link row. Shots b59-br-0{1,2,3,5}-{1512,390}.
- [x] 60. Home "Welches Mehl ergibt welches Brot?": a small photo symbol (13 × 11px: a frame with a hill and a sun, drawn with lines; no camera, no video) in the accent colour right after every bread name; hovering the name or the symbol shows the photo (or "foto folgt"). Fine pointer only; touch shows neither symbol nor photo, only the link. Shots b60-overview-1512 (hover on the symbol at Landbrot), b60-overview-390.
- [x] 61. Fonts in "Mehle" and "Welches Mehl ergibt welches Brot?": descriptions now in the body font (Schibsted Grotesk 400, upright, 17px / 16px on phones, muted) instead of Source Serif 4 italic; flour names (both sections) and protein values in Martian Mono 13px (were Schibsted Grotesk 500, 19px / 18px); headings stay Big Shoulders Display, card heads Martian Mono, bread names Schibsted Grotesk 500 accent, intro and small print Schibsted Grotesk, notes and "foto folgt" Rock Salt (now 400 in the popup, no faux bold). Source Serif 4 is gone from the site (token, @font-face, @fontsource package). Checked with Chromium's used-font report (CDP): only self-hosted fonts, no system fallback, at 1512 and 390 (test in tests/round9.spec.ts). Shots b61-{uebersicht,mehle}-nachher-{1512,390}; "vorher" = b60-overview-1512 and b54-mehle-*.

Assumptions (round 9):

- 61: Mono at 13px, the top of the SPEC range for mono (9–13px). The small card heads (recipe or brand name, mono caps, accent) are read as labels and stay Mono; if they are meant as headings, they would become Display (asked in REPORT). Bread names are neither heading, label nor flour spec: they stay in the body font.
- 59: "Gedämpft" on the concrete background: `--muted` reaches only 3.2:1 there (AA needs 4.5), so the link uses a mix of 45 % ink and 55 % muted (4.75:1), visibly lighter than the labels. The colour stays on hover; only the underline appears.
- 58: The toggle keeps its small "plan" label (the group's accessible name and the same pattern as "mehl"). Where the note has no room beside the toggle, its own line under it pushes the Arbeitsplan down while it shows (as in block 51).
- 57: (superseded by Valentin's correction) the shrinking frame with a label-only caption bar below 210px.

## Round 8 (Valentin's blocks 50–56, 2026-12-18)

- [x] 50. Variant hints replaced with Valentin's texts (BR-01, BR-02, BR-03, BR-05; `note` per variant, wording exact). Variants without a note before (Pain de Campagne, Dunkel · Weizen + Dinkel, Buttertoast) now have one. tests/round8.spec.ts checks every hint by clicking through the toggles.
- [x] 51. Plan buttons without "empfohlen"; the recommended plan stays preselected (breads and Saatenbrot über nacht, toast an einem Tag, Focaccia and Ciabatta now `recommendedPlan: nacht`). New plan field `choiceNote` (Valentin's lowercase wording); a handwritten note (Rock Salt 13px, pencil, the lead "meine empfehlung" in accent) appears on hover or keyboard focus, on touch on tap (hidden again on a tap elsewhere). It sits right of the plan buttons, centred on them, when the toggles row has room; otherwise (and always on phones) as its own line under them. Notes are children of the toggles, so the hovered buttons never move. Buttons point at their note with aria-describedby. Measured on BR-01…07 at 1512, 1280, 1024, 820 and 390: no overlap anywhere. Shots b51-br-01-{nacht,tag}-{1512,390}, b51-br-05-{nacht,tag}-{1512,390}.
- [x] 52. Stückliste header per factor in Valentin's words: new `loaf.scaledYields` (0,5× / 1,5× / 2×) next to `yieldLabel` (1×), used on the page, in the mobile sheet bar and on the PDF sheets. Toast "kleinere Form · 1 Toastbrot · größere Form · 2 Toastbrote", Focaccia "kleines Focaccia · 1 Focaccia · großes Focaccia · 2 Focaccias", Ciabatta "1 · 2 · 3 · 4 Ciabatta" (TODO(valentin): noch nicht final bestätigt, in br-07-ciabatta.md). Capitals as Valentin wrote them.
- [x] 53. Recipe button label "Noch Fragen? →" (was "Was ich gelernt habe →"), same place (last sidebar box on desktop, after the Arbeitsplan on mobile), same target (home FAQ).
- [x] 54. Mehle: handwritten note "hier wird das mehl noch ganz traditionell gemahlen" with an arrow at the mill video (block 25 rules: the tip on the video's body, nothing covered); Luna e Terra Weizenmehl "Type unbekannt." removed, line "Für helle Brote, gemischt mit stärkerem Mehl."; the three rule paragraphs replaced by Valentin's small print right under the cards (13px, muted, no box). Data field `rules` → `finePrint`. MarginNote got an arrow pointing right. Shots b54-mehle-{1512,390}.
- [x] 55. "Welches Mehl ergibt welches Brot?": camera icons gone (CrumbPhotoPopup and its /test/crumb-photo/ page deleted). Every bread name links to its recipe with that variant preselected: `/rezepte/<slug>/?variante=<id>`, read in recipeControls (unknown ids keep the default; BR-02 sets both axis rows). With a fine pointer, hovering the name (or keyboard focus on the link) shows a framed 176px popup under it, right-aligned: the variant's crumb photo, or the "foto folgt" area; one size on every row. Touch: link only. Pure CSS, the lazy image loads on first show. Shots b55-overview-photo-1512, b55-overview-foto-folgt-1512, b55-overview-390, b55-link-br-02-{1512,390}.
- [x] 56. Weizenbrot (Landbrot) crumb photo, new attempt. The source of the old photo is **IMG_1226** (IMG_1209 is a whole loaf without a cut; pixel difference 185 vs 2307 against the old crop). New square over the full short side (4284 × 4284 of 4284 × 5712), no margins, no padding: the slice centre is at about 36 % of the image height, so the window can go no higher than the top edge (top 0), which centres the cut face best (at 46 % of the square). Film & Teal at 0.6, 1600 × 1600 → src/assets/photos/weizenbrot-krume-quadrat.jpg. Three crop windows for Valentin (look applied): .shots/final/b56-crop-{mittig (top 714, image centre), hoeher (top 0, live), tiefer (top 1071)}.jpg, side by side in b56-crops-vergleich.jpg; full-resolution crops without the look in .shots/media/crops/b56-crop-*.jpg. Shot b56-br-01-1512 (the crumb frame is desktop only; no 390 view of it exists).
  The look was applied with a sharp port of tools/photo_look.py (same maths, other grain random numbers, lanczos3 resize), because numpy and Pillow cannot be installed here. **To do for Valentin**, for the exact original look:
  ```sh
  python3 tools/photo_look.py .shots/media/crops/b56-crop-hoeher.jpg src/assets/photos/weizenbrot-krume-quadrat.jpg --width 1600 --strength 0.6
  ```

Assumptions (round 8):

- 56: "mittig / etwas höher / etwas tiefer" read as the position of the crop window in the photo (image centre, top edge, between centre and bottom). The live one is "höher", because only it centres the cut face. The aside layout from round 7 stays: at 1512 × 982 the square photo shrinks to fit the screen and sits centred in the full-width frame, so the paper shows left and right of it. The image file itself has no margins; asked in REPORT whether the frame should shrink with the photo instead.

- 55: Only a variant's own `crumbPhoto` counts (Landbrot, Dunkel · Weizen + Dinkel); the toast rows show "foto folgt" because the toast photos are marked as to be replaced. The URL parameter is German (`?variante=`) and is only read on arrival; switching toggles afterwards does not rewrite the URL. Keyboard focus on a bread link shows the photo like hover does (no extra decision: the old camera popup did the same).

- 54: "daneben" for the video note: on desktop left of the video, in the free space under the Windotter rows, arrow pointing right at the video's middle; on phones there is no room beside the video, so the note sits under it with the arrow pointing up.

- 53: Only the label text changed; the black "?" field on the left stays (it is the box's design, like the other sidebar boxes), so the button reads "? | NOCH FRAGEN? →".
- 52: Valentin's four words per recipe are read in factor order (0,5× / 1× / 1,5× / 2×). For Ciabatta that makes 1× "2 Ciabatta" (it said "4 ciabatta" before); marked TODO and asked in REPORT.
- 51: "daneben" read as right of the plan buttons (right of the hovered button would cover the other button). Where the row has no room (BR-02 and BR-05 at 1512, several at 1280) the note takes its own line under the buttons, which moves the content below it down while shown; nothing is covered. The lead "meine empfehlung" is in the accent colour (SPEC allows pencil or accent for margin notes).
- 51: base.css sets transition-duration 0.01ms for reduced motion on every element; with the default `transition-property: all` that makes every style change run a 0.01ms transition. Invisible, but tests that measure right after a class change must wait two frames (tests/round8.spec.ts does).
## Round 7 (Valentin's blocks 41–43 and his answers to the round 6 questions, 2026-12-18)

- [x] 41. Home order Mehle → "Welches Mehl ergibt welches Brot?" → FAQ; overview as menu cards (accent heading, flour · dotted leader · accent bread name · camera icon, italic serif description, hover row background), stacked on mobile; Valentin's texts verbatim; light flours "T65/T55/550 S-Fit" everywhere; no "noch nicht gebacken"; toast base "Buttertoast".
- [x] Answer 1: `tested` removed from schema and all recipe files ("noch nicht gebacken" gone from data and pages).
- [x] Answer 2: merged light flours keep their amounts (the 550 S-Fit water: BR-02 note "gleiche Wassermenge", BR-03 390 g was the S-Fit value, BR-05 had no separate S-Fit value); `unconfirmed` and "TODO(valentin): menge" removed.
- [x] Answer 4: basket line per factor (1× "gärkorb oval 25 × 15 cm", 0,5× "kleinerer gärkorb", 1,5× "größerer gärkorb", 2× "2 gärkörbe"; tins, trays, cloths keep "bei 1×: …"); "oval 30 cm" replaced in BR-01..04 data (Stückliste, PDF), content/ placeholders and SPEC. Reference mockups untouched.
- [x] Answers 3 and 5: no change (blue hover stays, captions stay lowercase).
- [x] Answer 6: logo variant C (leichte Prägung, two flat drop-shadows) on the home wordmark only; off in forced colours. Other places stay open.
- [x] 44. Overview layout as incoming/referenz-mehl-brot.html: one card per recipe, stacked full width, rows inside (flour, dotted leader, bread, camera), card radius 20px, padding 8px, row radius = 20 − 8 − 1; side-by-side screenshot with the reference.
- [x] 45. BR-01 crumb photo cropped square (new file `weizenbrot-krume-quadrat.jpg`, 1150 × 1150 from the 1200 × 1600 shot, original kept); a square crumb gets a square frame and fills it (cover), other crumbs keep the 4:3 frame. Desktop only (the crumb frame is hidden on mobile). Sticky-aside test track lengthened (aside 1071px at 1512).
- [x] 46. Mill video large (clamp 240–320px wide, 2px ink frame) right of the Molen de Windotter rows on desktop (table leaves a column free), under its rows on mobile; no popup, no trigger at the brand name. Poster `muehle-windotter-poster.jpg` (640 × 844) taken from a frame of Valentin's mp4 with Chromium (no ffmpeg). Without files: a calm "video folgt" area in the video ratio.
- [x] 48. Mill video MP4 only (WebM source and the WebM ffmpeg line removed); the crumb video (IMG_1234) is off the site: CrumbVideo.astro and /test/crumb-video/ deleted (the older progress notes about it are history). public/media/ is not ignored and is committed (mp4 + poster).
- [x] 47. Photos per variant: BR-01 Landbrot and BR-02 Dunkel · Weizen + Dinkel carry the current loaf and crumb photos (`variants[].photo`, `crumbPhoto`); the other variants of these two show the "foto folgt" area, switching with the Mehl toggle (hero and crumb frame). Toast keeps its photos with a small "foto folgt" tag on hero and crumb; BR-03, 04, 06, 07 never had photos and show the placeholder. Placeholder: calm sheet-tone area in 4:3, "foto folgt" in Rock Salt. Overview camera icons only at Landbrot and Dunkel · Weizen + Dinkel. The fallback mechanism (`data-variant-fallback`) is gone.
- [x] 49. "Mehle" as menu cards (shared src/styles/menu-card.css with the overview): one card per brand, rows name · dotted line · "<value> Eiweiß", Valentin's line in italics; Addendum: Valentin supplied the Luna e Terra protein values (Weizenmehl 10,6 g, Weizenvollkorn 10,6 g, Dinkelvollkorn 14,2 g, Roggenvollkorn 9,5 g); `protein` is now required and the no-value rule is gone. Video beside the Windotter rows (below on mobile). Fibre stays in the data only.
- [x] 42. Concentric radii as CSS variables (src/styles/radii.css, class `concentric`): rule 1 inner = outer − gap − border, rule 2 floor at half the own radius else back to the own radius (branch-free with clamp/max), rule 3 rx / ry per axis. Own radii: card 20px, row 12px, frame 0. Applied: overview and Mehle card rows 11px, mill video frame 7px (desktop) and its picture 1px; on mobile the frame gap is 20px, so frame and picture fall back to their own 0. All other nested boxes are square (outer 0). Smoke test now requires every radius to come from a variable.
- [x] Answers round 7 (Valentin, 2026-12-18): (1) "14,1 g Eiweiß" stays written out. (2) While photos are missing the variant with photos is preselected: new optional `defaultVariant` (src/content.config.ts, `getDefaultVariant` in src/lib/recipes.ts) used by page, toggles, PDF default sheet and preview; BR-01 `defaultVariant: herzhaft` (Landbrot), BR-02 already starts on Dunkel · Weizen + Dinkel. Toggle order unchanged. (3) BR-01 aside fits 1280×800 and 1512×982: with a square crumb photo the aside gets `max-height: 100dvh − 48px` and the crumb frame gives way (grid row ≤ the column-wide square, `recipe-aside--fit`); the photo stays square, centred on the frame's paper, caption bar full width. Photo side: 69px at 1280×800, 251px at 1512×982, 349px at 1920×1080. All BR-01 crumb frames (also the "foto folgt" ones) are square now. Shots r7a-aside-{before,after}-{1280x800,1512x982}. (4) CLAUDE.md and base.css: rounded cards allowed with concentric radii (block 42), the light emboss allowed on the logo only. (5) Basket at 1×: "gärkorb rund ø 22 cm oder oval 25 × 15 cm" everywhere (BR-01..04, content/ templates, SPEC, tests); 0,5×/1,5×/2× hints unchanged. Sizes glued ("25 × 15", "ø 22", glueUnits) so the line never breaks inside a size.
- **To revert when all BR-01 / BR-02 variant photos exist:** remove `defaultVariant: herzhaft` from src/content/recipes/br-01-weizenbrot.md (Pain de Campagne is first again); BR-02 needs no change. Then the BR-01 tests that name Landbrot as preselected (tests/round7.spec.ts "Answers round 7", tests/recipe.spec.ts hero test) and the BR-01 regression baselines change back.
- [x] 43. Vollkorn variant boxes: at ≥ 816px all four boxes plus plan sit on one row (already before). Between ~768 and 816px the groups wrapped with staggered left edges (label widths "basis" vs "vollkorn" differ). Labels on recipes with variant axes now share one width (8ch), so Hell | Dunkel sits directly above Weizen | Weizen + Dinkel. Mobile already stacked like that. Shots b43-before-784 / b43-after-{784,1280,1512,390}.

Assumptions (round 7):
- 42: Own default radii are not given; card 20px (the reference), row 12px, framed media 0 (the 2px ink frames are square everywhere else). Buttons, pills, accordions, the nav pill and photo frames have no radius on the site, so nothing changes there.
- Answers round 7 (3): the frame and its caption bar keep the column width and only the photo shrinks (centred, paper beside it), so the "detail · krume" caption stays readable even at 1280×800 where the photo is only 69px. The fit applies only to recipes with a square crumb photo (BR-01); other asides were not part of the answer (see questions).
- Answers round 7 (2): BR-01 Landbrot's note is two lines at 1280, so the Stückliste header starts ~20px below the first screen at 1280×800; the above-the-fold test allows the note's extra lines as slack instead of changing spacing or the text.
- 43: Kept the wrap at narrow desktop widths instead of shrinking the boxes; only the label width is evened out (only on recipes with axes, other recipes unchanged).
- 49: The value reads "14,1 g Eiweiß" on every row (Valentin's list wrote "Eiweiß" only at Windotter). Brand heading "Luna e Terra" as in his list (was "Luna e Terra (Demeter)"). Flour names as in his list (the Dutch names in brackets are gone). The intro sentence and the three rules below stay. The table column heads are gone with the table.
- 47: The recipe-level photos stay in the data for the home list hover photo and the OG images (BR-01 there shows the Landbrot photo). The "foto folgt" tag is on the recipe page only, not on the home hover photo.
- 46/48: "Autoplay" respects prefers-reduced-motion (CLAUDE.md): then the poster stays and a tap plays the loop once. The video loads and plays only near the viewport and pauses outside it.
- 41: CLAUDE.md says "no rounded cards" and base.css "no border-radius"; Valentin now asks explicitly for cards with concentric radii, so his request wins. Only the overview cards and their hover rows are rounded. Card radius 16px (not given), row hover area 8px inside the card frame.
- 41: Italic serif = Source Serif 4 italic 400, self-hosted via @fontsource (token `--font-serif`, fallback Georgia). Used only for the overview descriptions.
- 41: Card headings are the recipe titles in uppercase; BR-05 gets `overviewTitle: Toast` for Valentin's "TOAST". The heading links to the recipe.
- 41/44: Card background = `--sheet`, frame 1px `--concrete` (reference .5px), hover background ink at 5 %. Block 44: cards stacked in the full content width (Valentin: "in voller Breite"; the reference caps its section at 760px, not taken over). Type sizes stay at the site's readable scale (flour 19px, bread 18px, description 17px; reference 15/14/14). BR-02 rows in Valentin's list order via `overviewOrder`.
- 41: The crumb-photo icon is now the camera icon of the mill video (Valentin: "Kamera-Icon"); its popup opens to the left of the icon in the cards.
- 41: "T65/T55/550 S-Fit" is also used in the Stückliste ingredient names and the toggle flour lines ("immer"); the variant notes (Valentin's texts) are unchanged.

## Round 6 (Valentin's list, blocks 28–40, 2026-12-18)
One commit per block, then REPORT.md (screenshots 1512 / 390 in .shots/final/) and stop. No new texts where none is given.
- [x] 28. S-Fit under Heimatsmühle; FAQ "weiter oben"; Merkhilfe keeps "bald backen".
- [x] 29. BR-01 to BR-07 published without draft flag, no "entwurf" anywhere; BR-08 off the site (data kept). Urgent fix (Valentin): recipes vanished, cause and URL list in REPORT.md; test "BR-01 to BR-07 are online, BR-08 is not".
- [x] 30. Nav: wordmark leads home with the accent hover; no "Start" link, Starter first.
- [x] 31. Test page /test/logo/: three subtle lifts for the textured wordmark (soft shadow, light emboss, paper edge) next to the current look, plus three other places (nav pill, section headings, Stückliste bar). Nothing used live.
- [x] 32. Home starter: the line "1:1:1 · am tag vor dem backen, sonst alle 5–7 tage" is gone; sentence "Da sich hier alles um Sauerteig dreht, brauchen wir zuerst einen aktiven Starter." with "aktiven" in italics.
- [x] 33. Times: home rows without plan or time; recipe totals are rough "ca. N h"; recommended plan marked ("empfohlen") on BR-01 to BR-04 (Über Nacht) and BR-05 (An einem Tag); BR-06/07 unchanged.
- [x] 34. "Welches Mehl ergibt welches Brot?" and "Mehle": own sections with a "Was ich gelernt habe" heading, folding like the FAQ; no "basis" in the overview; "noch nicht gebacken" per Valentin's list; picture icon with crumb photo per bread (hidden until a photo exists, demo on /test/crumb-photo/). Table design unchanged.
- [x] 35. T65, T55 and 550 S-Fit as one light flour entry: BR-02 Hell "T65, T55 oder 550 S-Fit" (Dunkel = 1050), BR-03 Mischbrot the same, BR-05 "550 S-Fit, T55 oder T65"; flour and liquid amounts of the changed variants marked "TODO(valentin): menge". Old amounts side by side in REPORT.md.
- [x] 36. Every flour variant has a hint line, the first one too; without a note "TODO(valentin): hinweis zu dieser variante". Existing hint texts unchanged.
- [x] 37. Amount labels: loaf breads (BR-01 to BR-04) say "kleiner laib", "1 laib", "großer laib", "2 laibe" in the Stückliste head (page, sheet, PDF); toast, focaccia, ciabatta keep "<Faktor> menge".
- [x] 38. Link "welches mehl ergibt welches brot?" in the same place on all recipes with variants: own line, left, under the toggles (as on BR-02).
- [x] 39. Starter page: Merkhilfe "1:5:5" without "(abends)"; Schriftfeld "objekt STARTER" repaired (before/after screenshots); jar caption "So sieht mein aktiver Starter vor dem Backen aus (hier als Weizenvollkorn-Starter)."
- [x] 40. Mill video: cause found (public/media/ and its three files were never made, no ffmpeg here); sources now try MP4 first. BR-01 crumb photo: whole portrait shot, trimmed 2 % per side, shown whole in the 4:3 frame.

Assumptions (round 6):

- Block 40: the mill video "does not work" because none of its files exist: public/media/muehle-windotter.mp4, public/media/muehle-windotter.webm, public/media/muehle-windotter-poster.jpg (the folder public/media/ does not exist). OriginVideo checks for them at build time and shows "video folgt" without them. The ffmpeg commands are in "Round 5" item 6 above; then `npm run build`. Source order is now MP4 (H.264) before WebM, so Safari takes the safe file. BR-01 crumb: new crop of IMG_1226 at full size, 2 % off each side (4112×5484, portrait), live file 1200×1600 without the look (photo_look.py still needs Valentin, command unchanged, .shots/media/crops/weizenbrot-krume.jpg updated). A portrait frame would make the sticky aside taller than the screen (the "Was ich gelernt habe" box became unreachable), so the frame stays 4:3 and the photo sits in it whole (object-fit: contain, paper left and right; new DetailPhoto `fit="contain"` for all recipe crumbs, the 4:3 ones look as before). On mobile the crumb photo is not shown (as before).

- Block 39: the Schriftfeld grid assumed pairs of fields after "objekt"; the starter page has only "blatt", which got the column rule and an empty cell beside it. A lone last field now spans both columns without that rule (the recipe pages have four fields and are unchanged; mobile shows only "blatt" anyway). The caption is stored with Valentin's exact wording and capitals; the caption bar sets its mono text lowercase like every photo caption on the site ("krume · weizenbrot"), so it reads lowercase on the page.

- Block 38: the link is a full-width item of the toggle row (desktop), 6px under the toggles; mobile already stacked it under them (unchanged). To keep the Stückliste bar and "Arbeitsplan" starting in the first screen at 1280×800 after blocks 33–38 added lines, the space under the toggles is a bit tighter (toggle row padding 18/12 instead of 18/18, hint line 8px instead of 12px above, body gap clamp(20px, 3vh, 56px) instead of clamp(24px, 3.3vh, 56px)). The above-the-fold test now measures the real BR-01 subtitle (subtitles are final since round 5) instead of an injected two-line one.

- Block 37: "oben" = the yield in the black Stückliste head (it said "0,5× menge"); the factor buttons below the list keep "0,5× / 1× / 1,5× / 2×". Written lowercase like the existing "1 laib" in that mono head. "Laib-Brote" = recipes without an own yield label (BR-01 to BR-04). Unchanged: Toast "1 toastbrot" / "0,5× menge" / "1,5× menge" / "2× menge"; Focaccia "1 blech" / "N× menge"; Ciabatta "4 ciabatta" / "N× menge". The basket line keeps "bei 1×: …".

- Block 36: "every variant" = every variant of the recipes with a flour toggle (BR-01, 02, 03, 05); recipes with one variant have no toggle and no hint line. The placeholder is page-side (no new content text in the files): BR-01 Pain de Campagne, BR-02 Dunkel · Weizen + Dinkel and BR-05 Hell show it. TEXTE.md lists them as TODO.

- Block 35: BR-02 Hell rows 175 g T65 + 110 g T55 became one row of 285 g (their sum, which the variant notes already gave for 550 S-Fit); BR-03 Mischbrot keeps 460 g; BR-05 keeps 25 g (Kochstück) and 415/265 g. Marked unconfirmed (new ingredient flag `unconfirmed`, Stückliste shows "TODO(valentin): menge" under the name, also in the bottom sheet): the merged light flour rows and the water (BR-02 Hell, BR-03 Mischbrot) or the dough Haferdrink (BR-05, all three variants). Dunkel rows now read "Weizenmehl 1050" (the "(oder T65)" is gone, Dunkel = 1050). The variant notes still mention T65/T55 (block 36: notes are not changed). BR-01 and BR-04 are not part of the list and are unchanged.

- Block 34: both sections use one new component (HomeFoldSection): the heading (72px Display, 34px on mobile, Reveal sweep, as "Was ich gelernt habe") sits in a native <details> summary with the FAQ "+"; both start closed. The black title bar on top of each sheet is gone because its title is now the heading; rows, columns, rules and millimetre paper are unchanged. The recipe link "welches mehl ergibt welches brot?" (#mehl-uebersicht) opens the section. The column "im vergleich zur basis" is now "geschmack" (the mobile label it already had); the first variant's empty cell is hidden on mobile. The BR-02 toggle row label "basis" on the recipe page is not in the overview and stays. "noch nicht gebacken" now comes from the data (`tested`), so the recipe pages follow it too: untested = BR-01 Pain de Campagne, BR-02 Hell · Weizen + Dinkel and Hell · Weizen, all BR-05 variants (T55); tested = BR-01 Weißbrot and Landbrot, BR-02 both Dunkel variants, BR-03 both. Question: the toast "Hell" (T55) is the base you baked; the rule "all with T65 or T55" marks it as not baked. The crumb icon needs `crumbPhoto` on a variant; none is set ("Fotos kommen später"). The above-the-fold test for recipes now asks that the Stückliste bar and "Arbeitsplan" start in the first screen at 1280×800 (the info line under the toggles is always there now). tests/starter.spec.ts expected the old block-32 sentence and is updated here.

- Block 33: the recipe totals already were rounded ("ca. 24 h", no spans like "23–25 h" anywhere as a total); each matches the Beispiel-Zeitplan from the morning starter feed to the end of baking (e.g. BR-01 overnight: 12,5 h → 36,4 h = ca. 24 h). Unchanged. The recommendation is a small second line "empfohlen" on the plan button (same style as the flours line on the Mehl buttons); the recommended plan is also the one pressed when the page opens (new field `recommendedPlan`). Home rows keep only code and name. Focaccia and Ciabatta as before: both open on "Über Nacht" (first plan), no mark; totals Focaccia ca. 24 h / ca. 10 h, Ciabatta ca. 27 h / ca. 10 h.

- Block 32: italics, not bold: the body font has a real italic cut loaded (fonts.css), bold would be synthesised. The code "ST-00" stays alone on the rule above the jar; the feeding data stays on /starter/ and in the og card.

- Block 31: all lifts are CSS `filter: drop-shadow` on a wrapper, so they follow the clipped, textured glyphs (B soft shadow 0 3px 4px at 28 % ink; C emboss with a light edge up-left and a dark one down-right; D a 2px paper edge plus a small shadow). The page follows /test/texture/ (noindex, not linked, out of the sitemap, stripped from the deploy). The other places are shown with variant B only.

- Block 30: the camera icon (OriginVideo, mill video) had no blue hover in the code, only the default ink. "Same blue hover" is read as the accent colour (--accent, the blue of focus corners and nav links): the wordmark "pH4" in the nav pill and the camera trigger (name + icon) both turn accent on hover (fine pointer only), with the same short colour transition. Touch has no hover.

- Block 29: visibility depends only on `published`; `draft` had no effect on the site and is gone from BR-01 to BR-07 (optional in the schema, BR-08 keeps it). Unpublished recipes are now left out by default (BR-08 everywhere: page, home, nav, overview, sitemap, PDFs, og image); `PH4_SHOW_UNPUBLISHED=1` shows them for a preview with the "entwurf" tag. `PH4_ONLY_PUBLISHED` is gone. A published recipe may lack photos (BR-03, 04, 06, 07 show "foto folgt" frames), so the schema rule "published needs photos" is removed. The flour list still says "Baguette" as a use of T65 (Valentin's flour text, not the recipe). TEXTE.md lists only published recipes. Urgent fix: Valentin saw BR-03 and others vanish; the repo and the build were right, most likely his dev server (running since 2026-12-17) combined the new rule with the old flags. Restart `npm run dev`.

- Block 28: 550 S-Fit is the last row of Heimatsmühle (after the two whole-grain flours, the order of the old list); its row text is unchanged. The brand "S-Fit" is gone.

## Round 5 (Valentin's fixed list, 2026-12-17)
Inputs copied from ~/Downloads to incoming/ (untracked): rezept-varianten.md, "ScreenRecording_09-27-2026 19-31-08_1.mov".
- [x] 1. Home intro: Valentin's lead, second paragraph, CTA lead and wordmark note, verbatim (src/content/site.ts › HOME_INTRO). 1512×860: wordmark ends y 409, lead starts 436, CTA ends 826, loaf ends 826. Shots .shots/final/b1-home-1512.jpg, -390.jpg.
- [x] 2. Starter page: Valentin's subtitle and section texts verbatim; no intro beside the jar (stage rows centred next to it); stage 2 "3–4 h / verdoppelt, jetzt backen" with the note "im winter eher 4–6 h"; Fütterung rows incl. Lagerung (same PartsList as the recipe Stückliste); notes at "Temperatur und Zeit" and at "Roggenanteil"; heading "Weizen auf Roggen umstellen"; Merkhilfe table (PartsList feed with three columns); jar photo re-cropped around the opening. Shots .shots/final/b2-starter-1512.jpg, -390.jpg.
- [x] 3. Recipes from rezepte-sauerteig.md + rezept-varianten.md: BR-01 now 290 g T65 + 285 g T55 + 365 g Wasser with the source plans (overnight ca. 24 h from 21:00, same day ca. 12 h from 09:30); flour toggles with a working-title name and the flours small below it (one `label` field per variant, BR-02 per axis option); BR-02 two rows (Basis × Vollkorn, four amount sets); BR-03 Mild / Herzhaft; BR-05 Hell / Dinkelvollkorn / Weizenvollkorn; untested variants show "noch nicht gebacken" and their note under the toggles; variants without their own photo (`variants[].photo`) show the base photo with "foto folgt"; link "welches mehl ergibt welches brot?" to /#mehl-uebersicht; one PDF per variant × plan × factor. Shots .shots/final/b3-*.
- [x] 4. Flour overview on home: section #mehl-uebersicht (FlourOverview.astro) right below the recipe list, Stückliste language; one group per recipe with variants, rows variant / mehl / im vergleich zur basis (`variants[].taste`). Shots .shots/final/b4-mehl-uebersicht-1512.jpg, -390.jpg.
- [x] 5. FAQ: grouped by topic (variant A, round 4) with tags on each question; answer-width variants stay on /test/faq-layout/ until Valentin picks; the Mehl answer's group headings (Helle Weizenmehle, …) now use the equipment subheading style (Display, uppercase, 24px / 18px mobile). Shots .shots/final/b5-faq-mehl-1512.jpg, -390.jpg.
- [x] 6. Media: BR-02 crumb from IMG_1182 (4:3 crop of the whole slice, like BR-01) in the detail frame; mill name "Molen de Windotter" in the flour table with dotted underline, camera icon and a framed popup (hover/focus on desktop, tap on mobile, Escape closes) that plays the loop; until the files exist the popup shows "video folgt". Shots .shots/final/b6-br-02-krume-*.jpg, b6-muehle-popup-*.jpg.
  **To do for Valentin (no ffmpeg here; AVFoundation/avconvert and Quick Look hang or are blocked in the sandbox; the recording is HEVC 1170×1542, 9.9 s):**
  ```sh
  # Look for the three photos (needs `python3 -m pip install numpy pillow` once)
  python3 tools/photo_look.py .shots/media/crops/vollkornbrot-krume.jpg src/assets/photos/vollkornbrot-krume.jpg --width 1600
  python3 tools/photo_look.py .shots/media/crops/weizenbrot.jpg src/assets/photos/weizenbrot.jpg --width 2000
  python3 tools/photo_look.py .shots/media/crops/weizenbrot-krume.jpg src/assets/photos/weizenbrot-krume.jpg --width 1600
  python3 tools/photo_look.py .shots/media/crops/starter-glas.jpg src/assets/photos/starter-glas.jpg --width 1400
  # Mill loop as a boomerang (forward, then reversed), 336 px wide (2x the 168 px popup), no audio.
  # Optional: put -ss <start> -t <length> before -i to use only a part (keep 3-5 s).
  IN="incoming/ScreenRecording_09-27-2026 19-31-08_1.mov"
  BOOM="scale=336:-2,fps=30,split[a][b];[b]reverse[r];[a][r]concat=n=2:v=1"
  ffmpeg -i "$IN" -an -filter_complex "$BOOM" -c:v libx264 -profile:v high -crf 27 -pix_fmt yuv420p -movflags +faststart public/media/muehle-windotter.mp4
  ffmpeg -i "$IN" -frames:v 1 -vf "scale=336:-2" -y public/media/muehle-windotter-poster.jpg
  ```
  Then `npm run build`; the popup picks the files up automatically (OriginVideo.astro). (Round 7, block 48: Valentin supplied the mp4; MP4 only, no WebM; the popup became an inline video, block 46.)
- [x] 7. Design: home wordmark with a barely visible white worn-print texture clipped to the letters (public/assets/wear-fine.png from scripts/make-wear-texture.mjs); /test/texture/ shows A flat (live) · B fein · C kräftig on the starter CTA, a pressed toggle and a still frame of the page wipe; nothing applied until Valentin picks. Shots .shots/final/b7-home-*.jpg, b7-test-texture-*.jpg.
- [x] 8. Leftovers: sheet lines are never cut at a comma (B-092 rule, tests/bugs-j.spec.ts); checked every step against its sheet line, restored the scoring depth "1 cm" in the bake lines (BR-01…BR-04) and "ca. 4 h ab starter" in the baguette Stockgare; new test: every °C, cm and lid time of a step is on its sheet line (tests/round5.spec.ts). tools/photo_look.py was already committed (711ab36).
- [x] 9. Home structure: intro = wordmark + lead + loaf, no button; "Erst der Starter" right after it with Valentin's sentence, jar with stage rows and the only starter button "So füttere ich ihn" (same block on mobile, order heading, sentence, jar, rows, button; the ink box is gone); then Rezepte, Mehl-Übersicht, FAQ, "Über pH4" with the second paragraph. Loaf note "damit dein brot genauso aufgeht". Jar: note removed, mono scale labels "start" (at the = band) and "×2" (twice the fed level) on home and /starter/. Shots .shots/final/b9-*.
- [x] 10. FAQ only on home: no recipe FAQ or hint section; recipe-only questions moved to the general FAQ (draft); sidebar button "? | WAS ICH GELERNT HABE →" (after the Arbeitsplan closing line on mobile).
- [x] 11. Recipe subtitles (final, also meta description): Valentin's eight sentences verbatim; the page already used the subtitle as meta and og description.
- [x] 12. Meta descriptions home + starter (site.ts › META_DESCRIPTIONS; the starter subtitle on the page is unchanged).
- [x] 13. Starter row tag "ST-00 →" in every Stückliste (PartsList, also in the mobile sheet; link box 44px tall on touch, tag moves whole to the next line when the cell is narrow)
- [x] 14. Saatenbrot seed crust step + "1 Handvoll · Leinsamen für die Kruste" (not scaled)
- [x] 15. PDF: short lines (Stückliste, steps per daypart, one tip), nothing cut; sentence next to the preview unchanged
- [x] 16. Variant names (correction, the working titles are replaced): Weizenbrot Pain de Campagne · Weißbrot · Landbrot; Vollkornbrot Hell · Dunkel (Basis axis); Roggenmischbrot Mischbrot · Bauernbrot. Everywhere (buttons, overview, PDF).
- [x] 17. Starter times everywhere exactly 1:1:1 → 3–6 h, 1:3:3 → 8–12 h, 1:5:5 → 10–16 h; once in FAQ and Merkhilfe "im Sommer schneller, im Winter langsamer"; grep for other time values, list in REPORT.md.
- [x] 18. FAQ: drop "oder schreib mir"; Klopftest and Klebeband am Glas as FAQ entries, removed as recipe margin notes.
- [x] 19. Recipe margin notes exactly as given (all recipes: autolyse, salz, gärkorb where a basket is used; per recipe BR-02 dinkel variant, BR-03, BR-04, BR-05 only if not in the steps, BR-06, BR-07 ×2, BR-08); all other recipe margin notes removed; steps unchanged.
- [x] 20. Legal: no Impressum; short /datenschutz page linked in the footer (GitHub Pages hosting with IP logs, no cookies, no tracking, local fonts; Verantwortlich Valentin Stoll, e-mail TODO(valentin)).
- [x] 21. Home intro, Valentin's wording exactly ("pH4 ist mein persönliches Notizbuch für Sauerteig-Rezepte. …").
- [x] 22. Flours as their own home section directly above the FAQ, grouped by brand (video linked once per brand).
- [x] 23. Readable tables (flour table and "Welches Mehl ergibt welches Brot?"): clear rows, spacing, calm type; stacked rows on mobile.
- [x] 24. List in REPORT.md every FAQ entry not from Valentin's own answers (doc "pH4 Texte"); do not delete.
- [x] 25. Margin-note arrows on all pages: point at the middle of the meant line/paragraph, never overlap, slight variation; starter jar note "im winter eher 4–6 h" right of its text; one screenshot per note.
- [x] 26. Merkhilfe: times only once, in the right column (values as in 17).
- [x] 27. "Über pH4": text untouched (Valentin edits it himself).

Assumptions (round 5):

- Block 27: "Über pH4" (src/content/site.ts › HOME_INTRO.about) is untouched in blocks 21–27; Valentin edits it himself. No commit changed it in this round after block 9.

- Block 26: the Merkhilfe's first row said "in 3–6 h backen"; it now says "bald backen" (the other rows already had no times: "nachmittags backen", "nächster Morgen"). The times stay only in the right column: 3–6 h, 8–12 h, 10–16 h (values from block 17). "bald backen" is my wording, see Questions.

- Block 25: two new arrow kinds in MarginNote. `up`: the note sits under the text, its arrow rises from the top of the note and the tip lands just below the middle of the meant text (work plan steps, starter notes on mobile, jar note and wordmark note on mobile). `left`: the note sits beside the block, centred on its height, and the arrow points left at the middle of the block (starter section notes, jar note and wordmark note on desktop). Tip position (44–56 %), arrow size and rotation vary a little per step. The work plan wraps step text and notes in a box as wide as the step text, so "middle" is the middle of the text, not of the column. BR-06 has two notes on one step: they sit side by side, tips at about 37 % and 63 % of the step text. The jar note "im winter eher 4–6 h" now sits right of "verdoppelt, jetzt backen" (under it on mobile, where there is no room beside it). The flour note on the starter page no longer points at the word "Roggenanteil" (the word sits at the end of a line at 1512, and the arrow crossed text); it points at the middle of its paragraph, which is the Roggenanteil sentence. The script that placed it is gone. The loaf note on the home page is unchanged: it points at the loaf's ear, a drawing, not text. The crumb-video note only exists on a test page. Tests: margin-notes.spec checks every tip against the middle zone of its text (4px tolerance) and checks that no note or arrow overlaps any text line or other note on home, /starter/ and all eight recipes.

- Block 24: FAQ entries not from Valentin's own answers (doc "pH4 Texte"), none deleted (also in REPORT.md): Teig & Gare: "Die Stockgare lief 12–16 Stunden." (BR-04), "Wohin mit den Saaten?" (BR-04), "Geht es beim Toast auch ohne Kochstück?" (BR-05, answer is Valentin's tip word for word, question mine), "Wann wird der Toast gebacken, damit er mild bleibt?" (BR-05). Backen & Aufbewahren: "Woran erkenne ich, dass das Brot fertig ist?" (block 18, from his margin note), "Der Laib reißt seitlich auf statt nach oben." (BR-01), "Der Teig lässt sich warm schlecht einschneiden." (BR-01), "Die Kruste am Ausbund wird fast schwarz." (BR-03, reworded in batch L), "Der Toast geht in der Form nicht bis zum Deckel auf." (BR-05, answer marked as Valentin's text, question mine). Mehl: "Der Teig riss beim Dehnen und war zu flüssig." (BR-06). All other entries are his texts from round 4.

- Block 23: both tables keep the Stückliste look (black head bar, millimetre paper, ink rule above each brand/recipe). New: thin concrete rules between rows (token --rule-thin, colour --concrete), 14px row padding, 17px text, column labels 11px muted mono. At 390 every row is a stacked block: name on top, then each value with a small label above it, a thin rule between blocks. No new colours or fonts.

- Block 22: the section heading is "Mehle" (the old table title), in the black head bar like "Welches Mehl ergibt welches Brot?"; the intro sentence sits on the sheet under the bar, the three rules stay below it. Brands in the order of the list: Molen de Windotter, Heimatsmühle, S-Fit, Luna e Terra (Demeter). S-Fit is its own brand as in the list, although the old data named Heimatsmühle as its origin. The mill video sits once in the Windotter brand row; the other brands have no video. Rows that said "wie oben" now repeat the text they referred to. The FAQ entry "Welche Mehle verwende ich?" is gone (its whole answer was the table).
- Block 20: /impressum/ is gone (page, footer link, sitemap, text export); the footer shows datenschutz and github. /datenschutz/ keeps its three headed sections (Verantwortlich, Hosting, Cookies, Tracking und Schriften), each two whole sentences; the e-mail address is "TODO(valentin): E-Mail-Adresse". Meta description "Wie pH4 mit deinen Daten umgeht." Not a legal review: Valentin should have the text checked before going live.
- Block 19: placement: the autolyse note sits at the autolyse step (BR-05 at the Kochstück mixing step, BR-06 at the mixing step, both have no autolyse); the salt note at the salt step (BR-06 mixes and salts in one step, so it is a second note there); "gärkorb großzügig bemehlen" at the step that puts the loaf into the basket (BR-01 to BR-04; BR-05/06 bake in a tin, BR-07 on paper, BR-08 in a cloth). BR-02's Dinkel note shows only for the two Dinkel variants (new optional `extraNote` with `variants`). BR-05 "form gut mit butter einfetten" is not added: the shaping step already says "in die gefettete Form legen" — QUESTION for Valentin: add it anyway? All other notes are gone; steps unchanged.
- Block 19: the PDF tip is now the first note that fits one line, "gärkorb großzügig bemehlen" for BR-01 to BR-04; it is set to never wrap (umlauts made it two lines in the old 260px box). BR-05 to BR-08 still show the tip placeholder.
- Block 18: "oder schreib mir" was never on the site, only a TODO comment in general.md; the comment is gone (the open question in "Questions" is answered by this). Klebeband am Glas was already a FAQ answer ("Woran erkenne ich, dass die Stockgare fertig ist?"), so no second entry. Klopftest is a new entry "Woran erkenne ich, dass das Brot fertig ist?" under Backen & Aufbewahren, written from Valentin's margin note (draft, listed in REPORT.md block 24). Both margin notes are gone from all recipes (10 notes).
- Block 17: changed to 3–6 h: the 16 recipe steps "bis verdoppelt" and their 12 starter bars in the Beispiel-Zeitplan, jar stage 2 (starter page and home), the starter page text "nach etwa 3–6 h". Merkhilfe peaks 3–6 / 8–12 / 10–16 h (the 1:3:3 TODO is gone), with the line "im Sommer schneller, im Winter langsamer" under it; FAQ "Mein Starter ist zu früh fertig" now says "grob von 10–16 h" plus the same line. The Zeitplan bars keep their drawn length (3,5 h) and the recipe totals ("ca. 24 h") are unchanged; only the labels changed.
- Block 17 grep, deviating starter times still on the site (kept, listed for REPORT.md): starter page jar note "im winter eher 4–6 h" (block 25 moves it); starter page margin note "Bei 26–28 °C … nach 2–3 h" (warm proof, a different condition); Merkhilfe left column "in 3–6 h backen" (block 26 removes times there). The "ab dem Starter gerechnet …" times in the recipes are bulk-proof times, not starter peaks.
- Block 16: only the labels changed; the ids (malzig/mild/herzhaft, file names of the PDFs) stay, so links keep working. Mapping in Valentin's order: BR-01 Malzig → Pain de Campagne, Mild → Weißbrot, Herzhaft → Landbrot; BR-02 Basis Mild → Hell, Herzhaft → Dunkel; BR-03 Mild → Mischbrot, Herzhaft → Bauernbrot. The PDF sheet had no variant name yet; it now shows it as the first mono line under the Stückliste (only for recipes with several variants).
- Block 15: the sheets already had the recipe as short lines (own "pdf" wording per step, never cut); reviewed all 67 distinct lines against their steps. Put back what was missing: "bemehlen" in every bake line (dropped in block 8), Ciabatta "mit papier aufs heiße blech", Baguette "aufs heiße blech ziehen". To keep BR-04 overnight (0,5×/1,5×/2×) on one page, the space above each daypart on the sheet is 3px smaller (all sheets). The tip stays one line; recipes without a fitting note still show the "TODO(valentin): ein kurzer Tipp" placeholder until block 19's notes.
- Block 14: the shaping step used to end "mit der Naht nach oben in den bemehlten Gärkorb legen"; with the new seed step after it that would put the loaf in the basket twice, so the shaping step now ends at "Dann straff formen." and the bowl hint stays there ("Statt Gärkorb geht auch eine Schüssel mit Tuch, …"). Its 40 min are split 35 + 5 min (the seed step). The old seed-crust margin note is gone (it is now the step).
- Block 14: to keep the overnight sheets on one A4 page two BR-04 sheet lines are shorter: "abgedeckt in kühlschrank" and "oben anfeuchten, in leinsamen, saatenseite unten in gärkorb". The Handvoll row is an ingredient with `fixed: true`; page and PDF never scale it.
- Block 13: the starter row is found by the ingredient name "Starter"; the code ST-00 is fixed in PartsList. The PDF Stückliste has no tag (paper, no link). Hover fills the tag ink like a stamp.
- Block 11: the BR-08 subtitle runs to three lines in the 1512 hero (the hero reserves two); left as is, nothing below overlaps.
- Block 10: nine recipe-only questions moved into the general FAQ (Teig & Gare, Backen & Aufbewahren, Mehl), each marked draft in a comment with its source recipe; colons in three answers rewritten as commas or periods. The recipe FAQ placeholders ("TODO(valentin)" questions) were dropped, not moved.
- Block 10: the PDF tip now comes from the recipe notes only (there is no recipe FAQ to pick from). The "Was ich gelernt habe" link points to the home FAQ heading (#gelernt). The PDF section keeps the bottom space the recipe FAQ used to give, so the tilted sheet clears the footer rule.
- Block 10: the label never wraps (checked at 320, 390, 1280 and 1512); on mobile the hidden viewfinder corners are not scaled, so the full-width box does not widen the page.
- Block 9: "×2" sits at twice the fed level (true doubling), not at the jar animation's peak (which rises higher). The loaf note keeps its anchor on the loaf's ear area, two lines ("damit dein brot / genauso aufgeht"). On desktop the lead now sits at the loaf's middle (no button below it any more). The mobile home uses the same starter block as desktop (Valentin listed stage rows), so the Final-Mobil-Start ink box was removed; the unused starter `intro` and `jarNote` fields were removed from the data.
- Block 8: the sheet bake line says "kalt stürzen, 1 cm einschneiden" without "leicht bemehlen": with it the BR-04 overnight sheets at 0,5×/1,5×/2× (with the bake-time hint) no longer fit one A4 page. The light dusting stays in the step text on the page. The BR-03 "30–60 min kürzer als beim Weizenbrot" is a comparison, not an instruction, and stays off the sheet.
- Block 7: the texture is generated (seeded white specks and a few short scratches on transparent PNG, 512 px tile at 256 px), not a photo scan; only the letters get it (background-clip: text), forced colours show plain text. The page wipe variants are shown as a still panel; the halftone edges of the wipe are not part of the preview.
- Block 6: BR-02 crumb crop keeps the whole slice with margin and part of the hand below (same framing as the BR-01 crumb after "zu sehr gecroppt"); live without the look until photo_look.py runs. The old krume.jpg stays in src/assets/photos (unused by BR-02 now).
- Block 6: the popup is 168 px wide, portrait like the recording, under the name; the video loops while it is open and pauses when it closes; reduced motion shows the poster, a tap plays it once. The producer → video mapping is data (flours.yaml › originVideos). No poster could be extracted here, so the popup shows a framed "video folgt" until the files exist.
- Block 4: taste lines are shortened from "Im Vergleich zur Basis" (only taste, crust and crumb, no dough handling). The base variant reads "basis". The toast whole-grain variants have no comparison line in the files: "TODO(valentin): geschmack im Vergleich zu Hell". Only recipes with more than one flour variant are listed; untested variants carry the same "noch nicht gebacken" tag.
- Block 3: preheat stays 50 min (Valentin's round-4 rule) although the source files say 45 min. Question: 45 or 50?
- Block 3: tested = only the variants the source calls the base (BR-01 Malzig, BR-02 Herzhaft · Weizen + Dinkel, BR-05 Hell). BR-03 has no tested base in the files any more (the old 20 % version used T65); both Mild and Herzhaft are marked "noch nicht gebacken". Question: which ones have you actually baked?
- Block 3: the "noch nicht gebacken" tag sits in a small info line under the toggles (with the variant's note), not inside the button, so the buttons stay name + flours only.
- Block 3: BR-03 "Roggen 10 %" variant removed (not in the source files). BR-04 Saatenbrot only at normal size (the size factors stay the generic andere menge, no second loaf size).
- Block 3: all lid-off bake temperatures are 220 °C (checked by tests/round5.spec.ts).
- Block 3: BR-01 FAQ and margin notes kept; the variant notes are Valentin's lines from rezept-varianten.md, colons rewritten as plain sentences.
- Block 2: Merkhilfe 1:3:3 peak "6–8 h" is not in incoming/rezepte-sauerteig.md (it has 1:2:2 → 5–6 h and 1:5:5 → 10–12 h); interpolated from that logic and shown with "TODO(valentin): bestätigen".
- Block 2: the "Wann ich füttere" draft section is replaced by the Merkhilfe (same content as a table); the old "Roggen auf Weizen umstellen" draft is replaced by Valentin's "Weizen auf Roggen umstellen".
- Block 2: Fütterung box: it already was the recipe Stückliste component (black bar, mm paper, numbered rows); kept the label-then-value order (a mono value before the label, as in the ingredient rows, would read "1:1:1 Verhältnis"). Lagerung added as row 04.
- Block 2: notes: "Temperatur und Zeit" note sits in a 14em column right of the text (under it on mobile); the flour note's arrow tip is placed by a small script on the word "Roggenanteil" (desktop); without JS and on mobile it sits under the text with an up arrow. The arrow crosses the line above the word slightly.
- Block 2: the starter `intro` stays in the data for the home starter box (still a draft there); it is no longer shown on /starter/.
- Block 2: jar photo re-crop: square 2650 px around the jar opening (centre of the rim) from IMG_1190.jpg. tools/photo_look.py cannot run here (no numpy/Pillow), so the live photo is the plain crop without the look for now; the command in "Media round 4" (.shots/media/crops/starter-glas.jpg is the new crop) produces the graded version.
- Block 1: the second paragraph is "set apart" by space (22px) and a smaller size (15px vs 20px lead), no rule (Q5: rules only where needed). The CTA lead is 15px semibold, 10px above the CTA.
- Block 1: the wordmark note sits right of the wordmark's top (Rock Salt 16px, arrow pointing down-left at the "4"); on mobile there is no room beside the wordmark, so a second instance sits under it with an up-left arrow (only one is displayed at a time).
- Block 1: mobile portrait: the full text comes before the loaf (order text, loaf, CTA lead, CTA as before), so the loaf is no longer in the first mobile screen; only the wordmark and the intro's start are (tests/above-the-fold.spec.ts).
- Block 1: phone landscape (360–390px high) cannot show Valentin's full text and the CTA in the first screen without cutting the text; the text is never cut, so there only the intro's start must be in the first screen (tests/landscape.spec.ts).

## Valentin round 4 (2026-12-17): new BR-01 media + general FAQ texts
Order: (1) media from incoming/ (photos BR-01 hero + detail, crumb squeeze video, 3 variants on /test/crumb-video/), (2) general FAQ content, then continue "Where to continue".
Status:
- [x] 2. General FAQ: committed in f5b00ec (Valentin's texts, flour table), then restructured by topic (variant A, Valentin's decision) and the flour list rebuilt from incoming/mehl-uebersicht.md (commit "feat(faq): general FAQ by topic, corrected flour list").
  Structure: entries carry `topic` (GENERAL_FAQ_TOPICS in src/lib/faqTopics.ts: Erste Schritte, Starter, Teig & Gare, Backen & Aufbewahren, Mehl, Equipment) and an optional tag (ging schief / abkürzung). The former "erste schritte" entries have no tag. Flour list: Ballaststoffe kept in flours.yaml (`fiber`), never shown; "keine Angabe" → "–"; intro and the three rule sentences kept as written before (not the list's shorter "Faustregeln"); "wie oben" kept word for word.
- [x] 1. Media: photos done; video variants built, web files need Valentin's ffmpeg run (see "Media round 4").

Assumptions (round 4):
- Flour table at 390: each flour as a compact stacked block (name, origin, then label/value rows), no horizontal scrolling. Cleaner than a 5-column table scrolled sideways inside an accordion; group subheadings stay.
- Topic headings: Display 56px (mobile 28px), between the 72px section heading and the 40px questions; 48px gap between topics (mobile 28px). In a topic where any question has a tag, the tag column is reserved for all so the questions line up (untagged questions leave it empty); topics without tags have no tag column.
- "Move the toast question to BR-05": there was no toast question in the general FAQ; Valentin's toast entry was added to BR-05 (abkürzung). The BR-05 TODO placeholder question stays.

Questions for Valentin (round 4):
- "Mein Starter ist zu früh fertig": please confirm "8 bis 12 h" for a 1:5:5 feed (you marked it as to be confirmed).
- "Woher bekomme ich einen Starter?": you want "oder schreib mir" added. Context: the site has no contact option yet (Impressum data is still open, C13). Add it once a contact option exists; which one (mail, Instagram)?
- Flour list: "Wie wird das Brot fluffiger?" says "Welche Mehle ich benutze, findest du weiter unten." With the topic order the Mehl topic is indeed further down (after Teig & Gare), so it still fits; say if you want a link there instead.

## Media round 4 (2026-12-17)
Photos (done, commit c22ef3b). Contact sheet: .shots/media/contact-sheet.jpg (candidates + current photos), final picks .shots/media/chosen.jpg.
- BR-01 hero = IMG_1209 (the only whole-loaf shot), crop "hero A": 4:3 around the loaf with a little table around it, 2000×1500. Chosen over the full-width crop because the loaf fills the frame like rund.jpg did.
- BR-01 detail = IMG_1226, 4:3 around the whole slice with the cut loaf below (Valentin asked for the whole bread, not a close crop), 1600×1200.
- Starter page = IMG_1190, square crop around the jar (a 4:3 landscape crop would cut the jar), 1400×1400, framed DetailPhoto below the Fütterung block, alt text and caption as given.
- rund.jpg and krume.jpg stay in src/assets/photos (krume.jpg is still BR-02's crumb).
- Look: Valentin replaced tools/photo_look.py with the original standalone script (numpy + Pillow only). It cannot run in this sandbox: neither package is installed and pip cannot reach PyPI (the proxy certificate is rejected, OSStatus -26276). The live photos were made with a Node approximation (removed now, nothing else used it). **To do for Valentin** (crops are prepared at full resolution in .shots/media/crops/, same boxes as the live photos; needs `python3 -m pip install numpy pillow` once):
  ```sh
  python3 tools/photo_look.py .shots/media/crops/weizenbrot.jpg src/assets/photos/weizenbrot.jpg --width 2000
  python3 tools/photo_look.py .shots/media/crops/weizenbrot-krume.jpg src/assets/photos/weizenbrot-krume.jpg --width 1600
  python3 tools/photo_look.py .shots/media/crops/starter-glas.jpg src/assets/photos/starter-glas.jpg --width 1400
  ```
  Then `npm run build`; BR-01's first-screen regression baselines need an update (`npx playwright test tests/regression.spec.ts -g "first screen baseline" --update-snapshots`).
- Missing JPGs were first only HEIC; HEIC decoding fails in the sandbox (black frames), Valentin converted them with sips.

Video (variants built, the file itself still needs Valentin): IMG_1234.mov is 4.9 s, HEVC 3840×2160 with an audio track. There is no ffmpeg here, and AVFoundation decoding hangs in the sandbox, so the web files are not made yet. Run these in the repo root (ffmpeg rotates the iPhone clip upright on its own; crop is a centred 4:3; the look is approximated with eq/colorbalance at the same 60 % strength; no grain in video, it costs too much bitrate):

```sh
mkdir -p public/media
LOOK="crop='min(iw,ih*4/3)':'min(ih,iw*3/4)',scale=960:720:flags=lanczos,colorchannelmixer=rr=1.036:bb=0.928,eq=saturation=0.92:contrast=0.92:brightness=0.03,colorbalance=rs=-0.012:gs=0.004:bs=0.012:rh=0.009:bh=-0.009,format=yuv420p"
# A and B: muted loop, H.264 + WebM (target ≤ 1.5 MB each)
ffmpeg -i incoming/IMG_1234.mov -an -vf "$LOOK" -c:v libx264 -profile:v high -preset slow -crf 26 -maxrate 2M -bufsize 4M -movflags +faststart public/media/krume-federt.mp4
ffmpeg -i incoming/IMG_1234.mov -an -vf "$LOOK" -c:v libvpx-vp9 -b:v 0 -crf 38 -row-mt 1 public/media/krume-federt.webm
# C: scroll scrubbing needs a keyframe on every frame (bigger file; if over 1.5 MB use -crf 30 or scale=640:480 in LOOK)
ffmpeg -i incoming/IMG_1234.mov -an -vf "$LOOK" -c:v libx264 -preset slow -crf 28 -g 1 -movflags +faststart public/media/krume-federt-scrub.mp4
# Poster: first frame, then the exact photo look
ffmpeg -i incoming/IMG_1234.mov -frames:v 1 -vf "crop='min(iw,ih*4/3)':'min(ih,iw*3/4)'" -y public/media/poster-raw.jpg
python3 tools/photo_look.py public/media/poster-raw.jpg public/media/krume-federt-poster.jpg --width 800 && rm public/media/poster-raw.jpg
ls -la public/media
```
Only the squeeze part: put `-ss <start> -t <length>` before `-i` (whole clip is 4.9 s, inside the 3–6 s target). After that `npm run build`; /test/crumb-video/ picks the files up automatically (missing files = poster with "video folgt").

/test/crumb-video/ (CrumbVideo.astro, frames at the recipe aside width; pick one):
- A Hover/Tipp: the photo stands; hover (mouse) or tap plays the squeeze once in place, then the photo returns.
  Quiet by default, the motion is a small reward for curiosity; on touch it needs a tap.
- B Schleife: the video loops silently while the frame is in view, handwritten "federt zurück" points at it.
  Most visible; motion keeps running next to the work plan, which can distract while reading.
- C Scroll: the squeeze follows the scroll position while the frame passes through the viewport.
  Playful and tied to reading; needs the keyframe-dense file and feels odd when scrolling fast.
- Recommendation: A. It keeps the reference-book calm of the recipe page and still shows the spring-back on demand.
All: muted, playsinline, no audio track, sources attach ~300 px before the frame is in view, fixed 4:3 frame (no layout shift, heights measured equal before/after play), reduced motion = poster with a 44 px play button (nothing loads until it is pressed). Checked with a recorded dummy WebM: A plays once on hover and on tap (390) and returns to the photo; B loops in view and pauses outside; C maps scroll to time (1.84 → 2.75 s over 600 px); no horizontal overflow at 390. Real seeking for C could not be tested here (the test server has no range requests; GitHub Pages has).

## FAQ polish round 4 (variants for Valentin, 2026-12-17)
Answer structure is live (Valentin's wording split only, verified word for word): paragraphs at blank lines, `### ` lines are subheadings (src/lib/answerBlocks.ts). Valentin round 4: subheadings bigger and heavier, now the starter page subheading style (Display 900, uppercase, 24px; 18px on mobile, below the 22px questions). Split: Was brauche ich am Anfang (with the 4 subheadings as given), Mein Brot geht im Ofen kaum auf, Der Teig klebt am Gärkorb fest, Mein Gärkorb ist eigentlich zu klein, Woher bekomme ich einen Starter, Wie oft backe ich, Discard. Answers of up to 4 sentences stay one paragraph. QA Q26 added.

Pick one each (screenshots in .shots/r4-variants/, `<page>-<1512|1280|390>-<a|b|c>.jpg`):
- /test/faq-layout/ (answer width; FaqItem prop `answerLayout`, live site unchanged):
  - A Lesebreite + Randspalte: answer aligned with the question text, ~70 characters; right side holds the tag and "aus: ‹topic›". On 390 the tag and topic sit as one small line below the answer.
  - B Zwei Spalten: long answers (3+ blocks) in two columns from 1100 px, short answers stay one column at 60ch.
  - C Volle Breite: full content width at 22 px; lines run to ~120 characters at 1512, too long to read comfortably.
  - **Recommendation: A.** Keeps a readable measure on every width and fills the empty right side with useful information. One question: the tag then shows twice in an open item (left in the question row, right next to the answer); I would keep only "aus: ‹topic›" on the right.
- /test/flour-table/: DECIDED by Valentin ("Mehle auch in einer Tabelle im Stückliste-Stil"): variant A is live as FlourTable.astro; variant B and the test page are removed.
  - A Eine Tabelle: mm paper, black header bar, Mehl (Herkunft small below) · Eiweiß · Besonderheit · Wofür, group rows, rules only between groups; at 390 each row becomes a block with labelled lines.
  - B Karten: one square card per flour in a 4-column grid (1 column at 390), Eiweiß large.
  - **Recommendation: A.** The Eiweiß values stand in one column and can be compared at a glance, which is the point of the list (Valentin's first rule: the baking strength is in the protein). The cards look tidy but spread the values over rows and leave gaps where a group has one flour.

## Recipe drafts round 4 (2026-12-17, from incoming/rezepte-sauerteig.md)
All of BR-02…BR-08 and the starter page now follow Valentin's source file. Everything stays `draft: true`; BR-01 is unchanged (its page values win, differences below). 220 °C without lid on every loaf, preheat 50 min. No regression baseline changed.
- **Loaves BR-02/03/04:**
  - Grundablauf from the file: autolyse 45 min, starter + 30 min, salt + 30 min.
  - Folds every 30 min until the file's target; preshape + 20 min; fridge 12–14 h; cool at least 2 h.
  - Same-day: Stückgare, then a preheat step; the "20–30 min in the fridge" tip is a margin note, because same-day steps must not mention the fridge.
- **BR-02:** new amounts (285 g 1050/T65, 160 g Weizenvollkorn, 130 g Dinkelvollkorn, 400 g Wasser, 120 g Starter, 11 g Salz); 3 gentle folds, +30–40 %.
- **BR-03:** amounts unchanged; second flour toggle "Roggen 10 %" (260 T65 / 255 T55 / 60 Roggenvollkorn / 375 Wasser).
- **BR-04:**
  - Amounts as instructed; Quellstück at least 2 h ahead and fully cooled.
  - +30–40 %; basket at most two thirds full.
  - Large 1,5× via the existing scaling only.
- **BR-05:**
  - The Kochstück toast is the standard; Dinkelvollkorn is the second toggle.
  - Valentin's tip "Das Kochstück kannst du auch weglassen…" is word for word, as an abkürzung FAQ "Geht es auch ohne Kochstück?" (question wording drafted).
  - The FAQ "Wie bleibt die Krume länger weich?" was removed, because the Kochstück answers it.
  - Overnight plan kept (fridge overnight, 1–2 h at room temperature).
  - 200 °C with lid, 35–40 min.
- **BR-06 Focaccia:**
  - 500 g T55, 390 g Wasser, 120 g Starter, 15 ml Olivenöl, 10 g Salz; tin 30 × 20 cm.
  - 22–25 min at 220 °C on the lowest rack.
- **BR-07 Ciabatta:**
  - Baked on the tray with steam: 240 °C, 10 min steam + 10–15 min.
  - Sandwich-roll variant as a margin note.
- **BR-08 Baguette:**
  - Shaping and Stückgare in the cloth as one step; scoring as its own step.
  - 250 °C with steam for 10 min, then about 12 min at 230 °C; length 35 cm.
- **ST-00:** new section "Wann ich füttere" (1:1:1 / 1:2:2 / 1:5:5 / from the fridge), all "Entwurf:".
- **PDF lines:** shortened again for every changed recipe so each sheet stays on one A4 page.
- **Tests:** tests/bugs-j.spec.ts follows the new BR-04 wording ("kochendem", "mindestens 2 h") and the split steps.

Assumptions (recipe drafts round 4):
- Plan `duration` counts from the morning feed to the end of baking, in whole hours.
- Fridge segments where the file gives a range: 13 h for loaves, 14 h for focaccia, 16 h for ciabatta and baguette (bake in the morning).
- Schedule start times:
  - Loaves: overnight 21:00, same-day 09:30, so autolyse is at 13:00 as in the file.
  - Ciabatta, baguette and toast same-day: 06:30.
  - Toast, ciabatta and baguette overnight: 18:00, with one "starter über nacht" segment, because two starter chips overlap at 768–800 px (B-088).
- Toast overnight Stockgare is drawn at 4 h, the upper end of 3–4 h.
- Durations the file doesn't give stay empty (toast kneading, focaccia mixing, baguette scoring).
- New margin notes are drafts taken from the file's tips.
- New labels: "backform, ca. 30 × 20 cm", "blech mit backpapier" and "bemehltes geschirrtuch".
- Plan order: overnight stays the default for ciabatta and baguette, though the file calls same-day "klassisch". See the question below.

Questions for Valentin (recipe drafts round 4):
- BR-01: the file differs from the page, and the page was kept:
  1. Flour: 290 g T65 + 285 g T55 (file) or 350 + 225 (page)?
  2. Preheat: 45 min (file) or 50 (page)?
  3. Without lid: 210–220 °C, 20–25 min (file) or 220 °C (page)?
  4. Fridge: 12–14 h (file) or 10–14 h (page)?
  5. Stockgare: 5–6 h from the starter (file) or 4–6 h (page)? Should BR-01 also get the separate starter and salt steps the other loaves now have?
  6. Add the German-flour variant (290 g 550 S-Fit + 285 g 1050, 375 g Wasser) as a second flour toggle?
  7. The same-day "20–30 min basket in the fridge" tip is only an FAQ entry on BR-01. Add it as a margin note?
- Saatenbrot 1,5×: the scaling gives 713/150/578/180/16,5/45/90/30 g; the file says 715/150/580/180/16/45/90/30 g. Is the rounding OK? The 1,5× bake hint is global ("grob 10 min länger"), while the file says +5 min. A per-recipe hint would need new UI, so it wasn't built.
- The global bake-time hints are wrong for baguette, ciabatta, focaccia and toast. Should they be hidden on those recipes, or get their own values?
- Ciabatta and baguette: should same-day become the default plan, since the file calls it "klassisch"?
- Toast: add Weizenvollkorn as a third flour option? Add "two toasts with one tin" as an FAQ entry?
- Focaccia protein: at least 13 % (FAQ) or 12 g (file)?
- BR-04 FAQ "Bei Raumtemperatur reichen 4–6 h": the page now says 5–6 h. Should the answer change?
- Dimensions still open: loaf and basket sizes for BR-02…BR-05 and BR-07, and the baguette width.

## Valentin feedback round 3 (2026-12-17)
Quality process: docs/QA.md is the checklist (built from all feedback). builder runs on the session model (model line removed from .claude/agents/builder.md, uncommitted, Valentin's file); reviewer stays Sonnet. Questions for Valentin always carry the original explanation/context.
BUGS.md B-076…B-086. Batches: F content + SPEC (B-081 FAQ placement, B-082 unagreed elements, B-084 closing line + Stockgare note, B-086 answers) → G PDF (B-077 no dev toolbar, B-078 section without meta/rule, B-085 PDF per plan × factor) → H layout (B-079 home FAQ accordions, B-080 mobile FAQ questions, B-083 mobile starter CTA below the loaf) → I schedule handwriting (B-076) → QA matrix → 5.1–5.4.
Valentin's answers (apply, update SPEC/content, mark content as draft):
- C1: mobile bar label stays "Stückliste"; hover photo size stays; pill/tap sizes stay; close control stays top; no toggles in the sheet; domain/site config unchanged until launch; GitHub footer link https://github.com/valentinStoll for now; paper focus corners on dark surfaces ok; dimension label ink, line blue ok.
- C2: recipe PDF matches the current page setting: one PDF per plan × amount factor at build; download button links to the matching file.
- C3: toast keeps an optional overnight plan (same-day stays default).
- C4: rund.jpg = Weizenbrot (BR-01), oval.jpg = Vollkornbrot (BR-02). Correct.
- C5: loaves: with lid 250 °C, without lid 220 °C (fix every draft that says 230 °C).
- C6: doneness: colour only a rough guide (not too dark); main sign: turn the loaf over and knock on the bottom, it sounds hollow; thermometer as the safe method, especially for big loaves.
- C7: temperatures (water, room) only as tips (margin notes or FAQ), not in step texts. Do not mention pot size.
- C8: starter: always prepare a bit more than the recipe needs, so enough is left for a fresh starter (some is lost on jar, spoon and through fermentation). Mention it where the starter is prepared.
- C9: "2×" stays open-ended ("2× menge"); no claim whether two loaves or one big one.
- C10: toast yield label "1 toastbrot", show the tin size (TODO(valentin) for the actual size).
- C11: bake-time hint for other amounts directly next to the bake time in the step where the time appears (not elsewhere).
- C12: Saatenbrot: 30 g Leinsamen soaked with 60 g hot water for at least 1 h, better overnight or until cooled (Quellstück); plus 20 g Hanfsamen added with the salt. Base dough = Weizenbrot dough unless the notes say otherwise (assumption → Questions).
- C13: open, do not invent: Impressum data, Ciabatta/Baguette data, starter timing per temperature, total duration of the overnight plan, core temperature (notes say 96–98 °C; keep only if already in drafts and mark it).

## Valentin feedback round 2 (2026-12-16, after the night session)
BUGS.md B-065…B-075. Order: R0 restore work-plan margin notes (removed in 1abc191) + visual/element regression baselines (home, starter, BR-01, PDF page at 1512×860 and 390×844; verifier runs them every batch) → A small layout (B-066 jar arrow, B-067 Fütterung as Stückliste, B-069 hero centring, B-070 "detail") → B PDF (B-072) → C diagonal schedule notes (B-071) → C2 PDF section layout A (B-075, added later the same day) → D wipe rework (B-068) → E content drafts + `published` (B-073, B-074) → quality loop lenses → 5.1–5.4 again.

## Build environment notes (read before running anything)
- Commands run in a sandbox. **Binding a local port fails with EPERM**: `astro dev`, `astro preview`, `http-server`, Lighthouse etc. cannot listen. Do not try to work around this.
- Playwright therefore does **not** use a web server. Tests and scripts load the built site from `dist/` through request interception on a fake origin: `context.route('http://ph4.test/**', route => route.fulfill({ path: <file in dist> }))` (map `/x/` → `dist/x/index.html`, unknown → `dist/404.html` with status 404). Shared helper: `scripts/serve-dist.mjs` (`serveDist`, `discoverRoutes`, `routeSlug`, `ORIGIN`, `CHROMIUM_ARGS`). Tests import `test`/`expect` from `tests/fixtures.ts` (serving is automatic). `npm run test:visual` builds then runs Playwright; `npm run shoot -- <task> [--include-test] [--routes=/,/x/]` writes `.shots/<task>/<desktop|laptop|mobile>[-reduced]/<slug>.png`.
- Chromium must run with `--single-process` here (Mach port rendezvous is denied by the sandbox); such a browser dies when a context closes, so the fixture launches one browser per test and shoot.mjs one per variant. Pass `CHROMIUM_ARGS` to any other `chromium.launch()`.
- Playwright browsers live in the repo: `PLAYWRIGHT_BROWSERS_PATH=.playwright-browsers` (git-ignored; set in npm scripts). `~/Library/Caches` is not writable.
- npm cache is `.npm-cache/` (see `.npmrc`). Network: only the npm registry and Playwright CDN.
- Write temp files under `$TMPDIR` or `.shots/`, never `/tmp`. No `rm -rf` (denied); use `rm -r` on specific paths inside the repo if needed.
- In the sandboxed single-process Chromium, redirects (301) served via route interception are not followed (follow-up request bypasses the route → ERR_NAME_NOT_RESOLVED). Always link with trailing slashes; tests check redirects via `fileForPathname` directly.
- Viewports are defined once in `scripts/viewports.mjs`; `shoot.mjs` clears `.shots/<id>/` before shooting.
- Disk space (Valentin, 2026-12-16): keep at most the current and the previous screenshot round in `.shots/`; before each new shoot delete older round folders (`rm -r .shots/<id>` on specific paths only). Prefer JPEG or smaller full-page shots where pixel-exact comparison is not needed. Before each batch run `df -h ~`: under 2 GB free → clean `.shots/` first; still under 2 GB → stop and note it here.
- Regression guard: `tests/regression.spec.ts` (projects laptop 1512x860 and mobile 390x844 only) checks element presence plus `toHaveScreenshot` baselines in `tests/regression.spec.ts-snapshots/` (committed; names carry project and `darwin`). The verifier runs `npx playwright test tests/regression.spec.ts` on EVERY batch. When a batch INTENTIONALLY changes a page, the builder updates only the affected baselines (`npx playwright test tests/regression.spec.ts -g "<test name>" --update-snapshots`) and the verifier LOOKS at the new baseline images before accepting them. Rebuild (`npm run build`) first, the tests read `dist/`.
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
- `src/content/` is authoritative; `content/recipes/` placeholders are the original handover and now differ (BR-01 starter segment split 0–9/9–13 as in the mockup; starter keys renamed).
- 3.5: inline component scripts (StarterJar, ScheduleBar clock toggle, reveal) must init on `astro:page-load` and not double-start once View Transitions are on.
- 3.5: View Transitions replace <html> attributes on swap, dropping `reveal-armed`; reveals then fail safe (static, no sweep). To keep the sweep after navigation, re-run the head arming script (`data-astro-rerun`) or re-add the class in `astro:after-swap`.
- 3.1: Final-Mobil-Start shows the starter as a compact ink box (small static jar, 52px heading, "Zum Starter" button) on mobile — follow that mockup on mobile.
- 3.1/3.4: on real pages starter heading/intro come from content or are `TODO(valentin)`, never mockup copy as personal text.
- Display/stencil headings with line-height ~.82–.86 that wrap: umlaut dots (Ü, Ä) collide with the line above. Check wrapped headings on mobile in 3.x; add a bit of padding-top or line-height ≥ .9 for multi-line headings.
- 5.2: a real Chrome DevTools trace of the sweep is not possible in the sandbox (`browser.startTracing` IO fails); Valentin should check it once in a real browser.
- 5.4: REPORT.md must say the PDF preview is a screenshot of the print page (not rasterised from the PDF), and that the PDFs are nearly empty until Valentin fills `pdf.lines`/`pdf.tip`.
- New vanilla component scripts: bind through `onEachPageLoad(selector, init)` (src/lib/pageInit.ts) and return a cleanup; use `REDUCED_MOTION_QUERY` from there. Tests that click the MorphNav must wait for `.morph-nav[data-morph-nav-ready]` first.
- REPORT: on desktop the hover photo (mockup position right 230px) covers the end of long names, e.g. "SAUERTEIG-TO…". Faithful to the mockup; mention in REPORT.md.
- Phase 3 review: `onEachPageLoad` binds per selector, so two calls with the same selector and different init functions skip the second silently; key by selector + init identity or document it.
- 3.5: re-check the parts sheet flag (inline script using `document.currentScript`) after client-side navigation.
- Phase 3 review: `onEachPageLoad` `name` parameter is unused by callers (keep and document, or drop). Page wipe restarts the cover from 0 when a new navigation starts mid-wipe (one-frame jump; cosmetic).

## Backlog (do not build)
- Equipment page: photo, explanation, maybe an affiliate link per item.
- Technique guides (scoring, stretch & fold, shaping) with Valentin's own photos/videos.
- Short section on the flours Valentin uses and their differences (content to be discussed).

## Order note
- Valentin's feedback of 2026-12-16 assumed 3.2/3.1b were still open; they were already done (3.2, 3.1b, 3.3, 3.4, 3.5 committed). New points therefore run as 3.1b part 2 and 3.1c after the Phase 3 review fixes, before Phase 4. Point 8 (PDF link + preview) is part of 4.1.
- 5.3: `NOTE_SHOTS` debug overlay in tests/margin-notes.spec.ts draws the target dot ~25px off on mobile (live geometry is correct); fix the overlay so debug shots can be trusted.

## Assumptions
- P3 review fixes: starter hero meta gap is now 10px via `--hero-meta-gap` on `.starter-page` (recipe 14px); recipe hero code sits ~4px lower than before (PageHero wrapper divs). Fluid hero/section sizes live as tokens in tokens.css. The `js` class on <html> gates the mobile parts bar (BaseLayout head script + `astro:after-swap`).
- bugs-b3: No PostCSS/custom-media plugin is installed and @custom-media cannot be shared across Astro component styles, so the mobile-layout condition `(max-width: 767px), (pointer: coarse) and (max-height: 500px)` is written literally in every CSS query and once as `MOBILE_QUERY` in src/lib/pageInit.ts for JS. The two `min-width: 768px` desktop-only queries (base.css grid spans, RecipeList meta fade) were changed to exclude short touch viewports. Image `sizes` attributes still use max-width 767px (only affects which source is picked). New `landscape` (844x390 touch) entry in scripts/viewports.mjs and Playwright project that runs only tests/landscape.spec.ts; shoot.mjs now also shoots it. Landscape home shows the full-height PH4 hero (unchanged hero sizing, not a new design).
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

- 3.1c(a) Mobile Stückliste bar on cold load: could NOT reproduce in the Playwright Chromium harness (bar was already visible after a cold goto), so the root cause is a best assessment: the closed bar and the hidden stacked list were gated on `html.js` (class set by a head script and re-added after View-Transition swaps) plus `data-parts-sheet`; the existing tests always waited for the page script (`data-active-factor`) and so never looked at the first paint. Any ordering/timing issue of the `js` flag (head script vs. swapped `<html>` attributes, cached/restored document) leaves the stacked list. Fix: the state is now pure CSS on the statically rendered `data-parts-sheet="on"`; the `js` class was removed entirely (head script, after-swap listener); `<noscript><style>` in BaseLayout head restores the stacked list and hides the bar without JS. New test blocks all bundled `*.js` and asserts bar visible/stacked list hidden on a cold load; the home → recipe test also asserts the stacked list is hidden. If Valentin still sees it, ask for browser and whether it is the dev server (`astro dev` injects CSS late).
- 3.1c(a) MorphNav: wordmark is `<a href="/" aria-label="pH4, zur Startseite">` next to the toggle `<button>` inside `.morph-nav__bar` (same size/gap as before, tab order: skip link, wordmark, toggle, panel links). Panel is list only, one column, 420px wide (was 760 with photo), "Start" first (code `START`, href home). Preview, `getImage`, `previewCaption`/photo props and preview tests removed; SPEC §3 updated. Footer "pH4" is a link to "/" too. The home page itself still shows the wordmark link (same page, harmless).
- 3.1c(a) Mobile starter box: button fixed to the mockup (inline-flex, 40px high, padding 0 14px, 18px label, 2px paper border, accent fill 35 % from the bottom). Animated `StarterJar` (new prop `artOnly`: jar only) replaces the static compact jar; it sits below the text at full box width instead of in a 120px right column, because the 58-column art would shrink to ~2.6px there (354px width gives ~7.6px, still decorative). `COMPACT_JAR` removed. A second hidden jar instance is in the DOM on desktop (display none, never animates since it is not intersecting).
- 3.1c(a) focus.spec distinguishes same-named elements (header and footer "pH4") by tab index.

- 5.1: mobile home starter box is ~523px tall (jar below text, ~120px black gap above the jar's surface); consider cropping the empty top rows of the jar art on mobile.

### 3.1c (b) Margin notes and kicker lines
- Margin note inventory (all real pages; the schedule-bar hand notes have no arrows and stay):
  - Home loaf note "das ohr! …": was an arrow pointing at nothing. Now anchored (MarginNote `anchored`): tip on the ear of the loaf's last frame (72 % / 22 % of the loaf, 80 % on mobile, 12px text kept inside the column), arrow down-right, text above the loaf edge. Target hook `data-note-target="loaf-ear"`.
  - Jar note "die = striche sind mein gummiband" (home desktop block, starter page): arrow now rises from below the jar along its right edge to the right `=` of the rubber band (jar art is addressed in em/rows via `--band-row`, advance 0.7em). Same on mobile (starter page). Home mobile uses the art-only jar without a note (as before).
  - Work plan step notes: mechanism anchors the arrow tip on the bottom-left of the step text (`data-note-target="step-text"`). The only one (BR-01 step 050) was later removed as a duplicate of the closing line (see kicker audit below).
  - Removed notes: BR-01 step 050 note (duplicate); all other notes found a target.
- Tests: `tests/margin-notes.spec.ts` computes the tip from the end of the `[data-arrow-shaft]` path (screen matrix) and asserts <= 12px to the target at 1512, 1280, 390 (+ reduced projects). `NOTE_SHOTS=<dir>` writes zoomed screenshots with tip (red) and target (blue).
- Kicker audit (keep/drop):
  - Home "ST-00" code (keep: sheet code) and "1:1:1 · einmal täglich, bei zimmertemperatur" (keep: starter rhythm, not repeated in that section; real values joined by "·").
  - Home "3 brote" (keep: count). Recipe rows "über nacht / ca. 24 h" (keep: plan and duration).
  - Recipe hero "BR-01" code (keep). Hero meta "über nacht · ca. 24 h · 1 laib" -> with 2+ plans only "ca. 24 h" (plan name is in the toggle right below, "1 laib" in the Stückliste header); single-plan recipes (BR-05, no toggle) keep "<plan label> · <duration>", e.g. "an einem tag · ca. 12 h".
  - Work-plan note "geh nach dem teig, nicht nach der uhr" (BR-01 step 050, both plans) removed from `src/content/recipes/br-01-weizenbrot.md`: it duplicated the closing line "Geh nach dem Teig, nicht nach der Uhr." about 300px below on the same screen. The `content/recipes` handover copy keeps it. The note mechanism and its test stay (test skips while no note exists).
  - Mobile `--fs-mono` stays 12px globally (nav, skip link, jar times use it); instead "3 brote" gets 10px on mobile like the hero and row meta.
  - Starter hero meta "1:1:1 · einmal täglich, …" (drop: repeated in the "Fütterung" block on the same screen).
  - "zeiten nur als beispiel" next to "Beispiel-Zeitplan" (drop: heading already says it; `SITE_NOTES.scheduleCaption` removed).
  - "antippen zum aufklappen" next to the FAQ heading (drop: instruction filler, the +/x icons say it).
  - Kept as functional labels, not kickers: toggle label "plan", table heads, Stückliste "1 laib" and footer, dimension-line labels, crumb caption "krume · <name>" (Valentin's spec), "· schätzung" on the bake-time hint (placeholder).
  - Style unified: Martian Mono `--fs-mono` (12px, mobile 10px), lowercase; hero meta moved from 11px to the token. SPEC §5 got a "Kicker lines" rule and the margin-note rule.

- 3.1c(c) photos: oval.jpg (whole-grain look) now BR-02, BR-01 uses rund.jpg (assumption). BR-01 loaf dimensions (30 x 20 cm, oval basket) are TODO(valentin) and do not fit a round loaf; left unchanged.
- 3.1c(c) starter drafts (every paragraph prefixed "Entwurf: ", `sections` in st-00-starter.md; intro replaced by a draft too). Claims and sources (R = raw notes, V = Valentin's message): 1:1:1 = starter:flour:water by weight, 50/50/50 example (V, R); 1:2:2 when warmer or longer until baking, slower with more food (V, R "über 24 °C ... 1:2:2"); warmer faster / cooler slower (V); about 4–6 h at room temperature (jarStages in content); over 24 °C feed twice daily or 1:2:2 (R); cold starter wakes faster with ~45 °C water (R); rye whole grain usually best, wheat whole grain when the bread should have no rye since about half the starter weight is flour that ends up in the dough (V); T65 almost as good as whole grain (R); rye to wheat by feeding wheat for a few feedings (V); intro: wheat whole-grain starter, fed once daily, bake when doubled (R, jarStages). Page: sections sit under "So füttere ich ihn" (right column), the TODO placeholder is now an HTML comment.
- 3.1c (c) text fixes after verification: starter ready time 3–4 h after 1:1:1 feeding (raw notes; the 4–6 h was the bulk-ferment figure); 45 °C is the feeding water, starter kept warm afterwards (raw notes context); "T65 mit Malz" (raw-note qualifier kept); "über 24 °C" without "deutlich". The 50 g/50 g/50 g example is illustrative only (no source). "1:2:2 arbeitet langsamer und hält länger durch" is an inference, not stated by Valentin. Home starter section only got the one-sentence intro (compact layout); the full explanation lives on /starter/.
- 4.1: Preview image = Playwright screenshot of the `/pdf/<slug>/` print page (A4 794x1123 CSS px, 2x, resized to 480 px wide, webp), not a rasterised PDF page; same page the PDF is rendered from. PDF written via CDP `Page.printToPDF` (base64), because `page.pdf()` fails with IO.read in the sandbox.
- 4.1: File size ("pdf · NNN kb") is filled by `scripts/build-pdfs.mjs` into the built recipe HTML (marker `__PDF_SIZE__`), since PDFs exist only after `astro build`.
- 4.1: Ringed value rule (src/lib/pdfLines.ts): the first percentage value ("+50 %", "30–40 %") in the PDF lines. Content `pdf.lines` are still TODO(valentin) placeholders, so no ring shows yet.
- 4.1: Closing line "geh nach dem teig, nicht nach der uhr." (from the mockup) lives in `SITE_NOTES.pdfClosing` (TODO(valentin) confirm). Site URL at sidebar bottom = host + base of `PH4_SITE`/`PH4_BASE` (example.org for now).
- 4.1: `/pdf/*` is excluded from the sitemap (astro.config.mjs). The build fails on missing PDF, page count != 1, or content overflowing the A4 sheet.
- 4.1: PDF is ~710 kb (embedded textures).
- 4.2: Icons and OG images are rendered after `astro build` by `scripts/build-icons.mjs` (Chromium over `serveDist`, like build-pdfs) from noindex source pages `src/pages/og/[slug].astro` (`/og/icon/`, `/og/default/`, `/og/starter/`, one per recipe; excluded from the sitemap). Output goes to `dist/` only (not `public/`), so `astro dev` has no icon files.
- 4.2: Home and all pages without an own image share `og/default.png` (title "Sauerteig-Rezepte", meta "stückliste · arbeitsplan · zeitplan", no personal text); recipes use `og/<slug>.png`, the starter `og/starter.png`. Card follows Klein-Vorschau variant a scaled x3.16; title is 112 px so "Vollkornbrot" fits one line (no hyphenation).
- 4.2: Favicon artwork (variant i): concrete tile, ink stencil "PH4" (uppercase like the wordmark, 56 % of the tile), stippled loaf inside the tile (left/right 6 %, top 22 %, opacity .45). 16/32/48 ICO (PNG entries), 180 apple-touch and 512 `icon-512.png` are downscaled from one 512 render. `favicon.svg` carries the same artwork on a flat concrete tone (no texture): loaf as embedded 160 px palette PNG, latin-900 font embedded as base64 (~27 kb).
- 4.2: OG images are PNG (not AVIF/WebP) because link-preview crawlers need PNG/JPEG. The round loaf not fitting the Toast card is a known SPEC issue and was not addressed.
- 4.2: OG meta lines wrap inside the left column (max 520px, loaf is right 46 %); a wrapped line starts with the "·" separator instead of ending on it. build-icons fails if the measured text (Range rect / scrollWidth) is wider than the column or within 24px of the loaf.
- 4.3: 404 follows Klein-404 variant b with the mockup texts ("Passiert mir auch manchmal. Alle Rezepte, die funktionieren, findest du auf der Startseite." is mockup copy, confirm wording). Built as `dist/404.html`; button goes to `withBase('/#rezepte')`. Loaf is the last OvenSpringLoaf frame with animation off, scaleY(.45), opacity .5 (static, so reduced motion needs no special case). 404 is `noindex`; it is not in the sitemap (Astro excludes 404 by itself).
- 4.3: Impressum and Datenschutz are indexable (SPEC defines nothing), structure only: headings per § 5 DDG / DSGVO topics, every body is a `TODO(valentin)` line. New component `LegalSection`. Heading choices (Anbieter, Kontakt, Verantwortlich für den Inhalt, Haftung; Verantwortlicher, Hosting, Cookies/Tracking/Schriften, Rechte) are conservative guesses; no legal claims written.
- 4.3: `/404.html` is not discovered by `discoverRoutes` (not an index.html), so the generic smoke test skips it; `tests/legal-pages.spec.ts` covers it.
- 4.3: On mobile the 404 loaf leaves its absolute bottom-right spot and flows as a full-width static block below the button (no mobile 404 mockup). Noindex pages (404, test pages) emit no canonical link and no og:url.
- 4.4: Workflow is workflow_dispatch only; site/base resolve as input > repo variable (PH4_SITE/PH4_BASE) > default (https://<owner lowercased>.github.io, /<repo>/). Node 22; actions checkout@v4, setup-node@v4, configure-pages@v5, upload-pages-artifact@v3, deploy-pages@v4 (majors from memory, not verified online). No .nojekyll (deploy-pages does not run Jekyll). CHROMIUM_ARGS is already empty on linux, so scripts unchanged. No README existed; created a minimal README.md with the deploy section (English).

- review-4: the PDF sidebar texture is a 1024 px / q70 mozjpeg copy of concrete-a.jpg that `scripts/build-pdfs.mjs` writes to `dist/pdf/concrete-print.jpg` at build time (no extra committed asset). PDFs went from ~730 kb to ~201-207 kb.
- review-4: the PDF preview width is read from the `width` attribute of the preview `<img>` in the built recipe page (source: `PDF_PREVIEW` in src/config.ts); no second constant.
- review-4: shared render helper `scripts/render-dist.mjs` fails on any same-origin response >= 400 or failed request; font check `scripts/font-check.mjs` loads each face and compares loaded FontFace families (replaces `document.fonts.check`).
- review-4: print page mono text 9px -> 10px; "So mach ich's:" is an `<h2>` with unchanged look. Overflow guard proven by injecting CSS: `.parts__row{padding:120px 0}` trips "sidebar .parts ends N px below the sheet", `.closing{margin-top:850px}` trips "notes run 32px into the signature" (both reverted).
- review-4: 404 loaf mobile margin uses `calc(var(--space-s) - 35%)` (percentage of the container width) instead of 100vw.
- review-4: deploy workflow defaults base to `/` for `<owner>.github.io` repos, validates site/base, runs `npm run test:content` (no browser needed), uses `fetch-depth: 0`.
- 5.0: Audit method and findings are in `docs/usability-audit.md`. Fixes: footer link/wordmark hit areas (mobile only, padding with negative margin, row gap 30px; on mobile the viewfinder focus corners of these links are therefore larger than Klein-Fokus, desktop unchanged), "andere menge" hit area, `scroll-padding-block: 72px` on `html`, 44px minimum on mobile toggles, scale factors and (opt-in `touchTarget` on Button) the PDF and starter-page buttons; the 404 button and home "Zum Starter" (SPEC §2 item 4: 40px) keep their specified sizes. MorphNav makes the rest of <body> inert while open and marks the current link with aria-current. The pill's 36px inner targets are unchanged (would alter the approved pill size).
- 5.1: Mobile schedule notes are absolutely positioned and centred on their own hour (line-height 1.2) instead of flow-stacked; the 11px hand font wraps to two lines in the 144px column, which used to push later notes down 15-17px.
- 5.1: PDF block top margin on recipe pages is `--space-xl` (96px) instead of `--space-2xl` (120px) so the gap after the schedule legend matches the section rhythm tokens; numbers + short units get a non-breaking space via `glueUnits` (src/lib/typography.ts), applied to work plan steps, FAQ and the PDF sheet.
- 5.1: Starter hero right half (desktop) and the mobile home starter box gap are left unchanged: neither SPEC nor the mockups prescribe a different layout (see docs/anti-slop-pass.md).
- bugs-b2: scaling wording is count-free (header "2× menge", basket "bei 1×: <basket>"); optional `loaf.yieldLabel` (default "1 laib") labels 1× only.
- bugs-b2: B-004 not changed: SPEC §2 says codes are stencil, the mockup uses Martian Mono 10px; SPEC wins.
- bugs-b2: the sheet's inner list header keeps only the yield ("2× menge") under the sheet's black title bar; the list h2 stays visually hidden as the dialog label.
- bugs-b2: PDF preview image link is aria-hidden with tabindex -1 (button is the accessible link).
- bugs-b4: overnight plan phases relabelled to the example clock times and the oven segment split into preheat note + bake (derived from step 080 text, no new baking facts); small g/ml amounts below 20 scale in 0,5 g steps.

- bugs-b5: B-040 focus corners on ink use the paper colour via --vf-color (set on .starter-button--on-ink); parts bar/sheet already use paper outlines. SPEC says accent corners everywhere; see Questions.
- bugs-b5: B-043 auskühlen has no SPEC pattern; chose a plain white fill so it differs from dough's dither-light.
- bugs-b5: B-038 landscape home uses two columns (text left, loaf right, loaf 56vh wide-based) with the short-touch condition `(min-width: 768px) and (pointer: coarse) and (max-height: 500px)`.
- bugs-b5: B-048 range glue uses U+2060 word joiner after the dash plus nbsp before the unit.

- bugs-b7: B-052 keeps NBSP only between a number and its unit; words wrap in cells. B-056 moves the yield into the sheet bar (the sheet's PartsList keeps just a visually hidden h2). B-053/54/55 use `(min-width: 768px) and (pointer: coarse) and (max-height: 500px)`; starter jar text becomes ~7px there (58vh cap).
- bugs-b8: swallow-click window is 500 ms; schedule note nudge assumes the 360 column (slightly generous at 390); Schriftfeld cell padding is 6px below 400px; 404 landscape layout is a grid (text + loaf), no new design.

- 5.2: MorphNav is vanilla (src/lib/morphNav.ts, markup in MorphNav.astro with the list in a `<template>`); React and @astrojs/react removed. The panel id is the static `morph-nav-panel`. Hydration waits in tests/shoot became `.morph-nav[data-morph-nav-ready]`. Numbers and the a11y checklist are in docs/performance.md; `node scripts/measure-perf.mjs` re-measures (no network throttling possible, bytes are gzip size for text).
- 5.2: Dimension-line label text is now ink instead of accent (12px accent on concrete is 3.7-4.2:1, below AA); line and ticks stay accent. Small deviation from the mockup, driven by AA; revert only together with a darker accent for text.
- 5.2: Concrete textures are AVIF via `image-set()` with the JPEG fallback and the loaf sprite is WebP with a PNG fallback (scripts/optimize-textures.mjs, run by hand; AVIF quality 50 is visually close at display size). latin-ext fonts are declared with unicode-range in fonts.css because the @fontsource latin-ext CSS has none.
- 5.3: The deploy workflow strips `dist/test/` and `dist/assets/grade-sprite.jpg` after the build (only the built /test/ pages reference the sprite; verified by grep over dist). robots.txt disallows `/test/` as a second line of defence. The media-query guard allows one intentional broader copy, `(max-width: 767px), (pointer: coarse)` (touch hit areas in PartsList and Footer), listed in tests/media-query-sync.spec.ts. Module-level document listeners in pageWipe.ts and reveal.ts (`astro:before-preparation`, `astro:page-load`, `astro:after-swap`) are registered once per document lifetime and intentionally never removed. One time wait remains (bugs-b8: click swallow is a 500 ms timer, `SWALLOW_EXPIRED_MS`). Prettier is not enforced (33 files already differ, no CI step); not reformatted.
- 5.3b: transition variants (blatt, schriftfeld, schalung) load lazily only when localStorage `ph4-transition` is set (via /test/transitions/ or `?transition=`); default blue wipe unchanged (+~1 KB gzip for the switch). Tests assert the swapped title instead of the route announcer, which does not exist in this setup for the default wipe either. /test/ is stripped from deploys, so Valentin tries variants locally.

- B-072 (recipe PDF): the `pdf:` frontmatter field (lines, tip) is removed from the schema and the recipes; the sheet is derived from the default plan (`deriveSheetLines`, `pickTip` in `src/lib/pdfLines.ts`): one line per step grouped by its phase (lowercased, so "tag 2" is a label), text condensed to the head of the step (up to first comma/full stop/bracket, cut at " und " when > 34 chars) + first %/°C value + duration unless the head already names them. Tip = first step note, else first non-TODO FAQ answer, else the `TODO(valentin)` placeholder; prefixed "tipp: " as in the mockup. Placeholder steps (BR-02, BR-05) render their TODO text unchanged. Label column widened 110 → 128 px so "nachmittags" does not touch the text.
- B-072 root cause of the missing texture in dev: the concrete texture `dist/pdf/concrete-print.jpg` was only generated by `build-pdfs.mjs`, so `astro dev` got a 404. It is now a committed public file `public/pdf/concrete-print.jpg` (1024 px, q70 mozjpeg copy of concrete-a.jpg). `printBackground: true` and `print-color-adjust: exact` were already set; added to html/body too. build-pdfs now fails when the PDF embeds fewer than 2 images. PDF rendering was verified by rasterising with pdf.js (installed outside the repo, in the scratchpad), because pdftoppm/sips are unavailable.
- B-072 dev route could not be run (no port binding, no `astro dev`). The render logic is `renderPrintAssets` in `scripts/dev-pdf.mjs` (CDP `Page.printToPDF` with `printBackground`, same as build); `tests/pdf.spec.ts` calls it against dist and checks one page, embedded textures, no 4xx. Middleware wiring (matchPdfAsset, origin from `server.httpServer.address()`) was verified by code reading and the existing matcher test only.

- B-071: horizontal schedule notes are all rotated upwards (31-55 degrees, angle cycled by note index, collision search picks another angle first, then shifts sideways with a 1px leader). Layout is computed at build time for a nominal 800px bar (`NOTE_LAYOUT_BAR_PX` in src/lib/schedule.ts, about the 1280px viewport); below ~1280px (768-1279) notes could touch, untested. Schema fields `row`/`align` kept but ignored by the horizontal layout (the vertical layout never used them). The arrow prefix of horizontal notes was dropped (the note starts at its tick). SPEC §6 still describes the old stacked notes (not changed per rules).
- B-075: the recipe PDF is its own section "Rezept zum Mitnehmen" after the Beispiel-Zeitplan (the old small "Rezept als PDF" item is gone; one entry point, the "PDF laden" button). The file size is not known when Astro renders, so the page carries a `__PDF_SIZE__` marker that `scripts/build-pdfs.mjs` replaces with the real byte size of the generated PDF (deterministic, same build run); `astro dev` omits the size ("a4 · 1 seite"). The preview (794x1123 webp) is a screenshot of the very print page the PDF is rendered from, not a rasterised PDF (no extra rasteriser dependency). The short line is a neutral draft marked `TODO(valentin)` in the source. Full-width mobile button keeps 10px side room for the viewfinder corners and its hidden corners are not scaled up (they widened the page by 36px).
- B-071 follow-up: schedule note layout is now computed for a 600px bar (the bar is 602px wide at a 768px viewport, not 800 as assumed before); tests/schedule-notes.spec.ts also checks 1024, 800 and 768px viewports.

- B-068 (page wipe rework): panel now moves by translateX only (was scaleX), with halftone-dot edges in the reveal band's dot recipe, easing read from the `--ease-sweep` token, cover 420 ms / uncover 500 ms (SPEC ~920 ms total, the former 80 ms hold is replaced by a "page ready" wait: fonts, first-viewport images, 2 frames, capped at 800 ms). New page's reveal sweeps are paused (`html.wipe-hold`) until the uncover starts. A navigation started mid-wipe finishes/reverses the cover from the current offset. Reduced motion stays instant (no opacity change). Focus handling unchanged (body/skip link, as before).

- B-073/B-074 (published + drafts): `published` (required) and `draft` (required) added to the recipe schema; `photos` became optional, but a published recipe must have photos (schema refine, placeholder frame "foto folgt" otherwise). `getVisibleRecipes()` in src/lib/recipes.ts is the single source for home, MorphNav, rezepte/pdf/og routes (sitemap, PDFs and og PNGs derive from the routes). Dev (`!import.meta.env.PROD`) shows all; production only published. Conservative choice for testing the dev view without `astro dev`: env `PH4_SHOW_DRAFTS=1` on `npm run build` includes unpublished recipes (drafts build); never deploy it. Tag "entwurf" = dashed 1px ink mono label (DraftTag.astro); placed in the meta column of the home row, MorphNav item, recipe hero meta. tests/published.spec.ts greps dist for unpublished slug/code/title and checks both plans (same day without fridge); scripts/recipe-sources.mjs gives tests the built recipe ids.
- B-073 content assumptions: BR-02..BR-08 plans are generated from one pattern (BR-01 overnight timing; same-day = same minus fridge, with final proof 1-1,5 h and preheat during it). BR-01's same-day plan lost its 20-30 min fridge step and the fridge wording (rule "no fridge"); the "Gärkorb kühlen" tip moved into a FAQ entry. Plan durations "ca. 24 h" / "ca. 13 h" copied from BR-01 (open question B-027 applies to all). Bake values for BR-03/04 follow BR-01 (BR-04: 25-30 min open phase, "länger backen"); BR-06/07/08 and the toast bake have TODO(valentin) texts but their schedule bars still use the BR-01 oven length (40-45 min, toast 1 h). BR-04 base amounts = BR-01 (assumption; "groß" = 1,5×). BR-05 keeps same-day as first plan (notes recommend it), overnight plan added as second. Loaf sizes/baskets of the new recipes are placeholders (TODO). OG title shrinks for words longer than 12 letters (Roggenmischbrot), home row name does the same on mobile.

- Batch F (round 3, C1–C13): bake temperatures are 250 °C with lid and 220 °C without lid in every draft with a bake step (BR-01 to BR-04; BR-03 FAQ no longer names 230 °C). Step texts carry no water/room temperatures and no pot size; the old FAQ "großen Topf" is now "50–60 min vorheizen". The 45 °C water tip stays only inside the FAQ "Der Starter ist kalt und träge" and on the starter page.
- Batch F: new step flag `bake: true` (content.config.ts) marks the step where the bake time appears; the bake-time hint renders there (WorkPlan `[data-factor-hint]`), no longer in the Stückliste. BR-05 to BR-08 steps with "TODO: Temperatur und Zeit" carry the flag too.
- Batch F (B-082): removed from the recipe pages: the BR-04 variant "Groß (1,5×)" (rendered as a Mehl toggle with a 1,5× label that no one asked for); the hint paragraph in the Stückliste scale panel (moved next to the bake time). Checked against SPEC §5, nothing else on the recipe pages is outside the list (hero, toggles, Stückliste, Schriftfeld, crumb photo, Arbeitsplan, Zeitplan, PDF section, FAQ). The generic PDF section text and "Dinkelvollkorn" toggle are listed under Questions.
- Batch F (B-081): data model: new collection `generalFaq` (`src/content/faq/general.md`, entries + `draft: true`); `getGeneralFaq()` and `getLessonColumns(entries)` feed the home page; recipe `faq` may be empty; RecipeFaq ends with a link to `/#gelernt`. Only entries that occurred in several recipes plus the starter question moved.
- Batch F (B-084): the closing line is a plain `<p>` in Rock Salt (pencil, −1.5°, no arrow), not a MarginNote (it has no target). The Stockgare note of BR-01 (and its same-day copy) is now "klebeband ans gefäß: anfangsstand markieren, dann siehst du die +50 %." (from the existing tape-mark FAQ answer). BR-01 now has three work-plan notes (salt, tape, doneness); recipe.spec expects 3.
- Batch F (C10): toast `yieldLabel: "1 toastbrot"`; tin size shown through the existing basket line with TODO(valentin).
- Batch F (C1): GitHub footer link is https://github.com/valentinStoll; SPEC §3/§5/§11 record the other confirmations.

- Batch G (B-085, C2): one PDF per plan × amount factor (the four factors 0,5× 1× 1,5× 2× that the Stückliste offers): 8 recipes × 2 plans × 4 = 64 PDFs, 13,1 MB, rendering ~23 s (before: 8 PDFs, ~3 s), dist 21 → 34 MB. Slightly above the ~60 guide value, but kept complete because a subset would break "the button downloads the PDF for the current setting" (QA Q15); size is far below 40 MB. Names from `pdfSheetName` (src/lib/pdfAssets.ts): default plan at 1× keeps `<slug>.pdf` (old links stay valid, no duplicate file), others `<slug>-<plan>-<factor>x.pdf` with "-" for the decimal point (`br-01-weizenbrot-tag-1-5x.pdf`). Print pages live at `/pdf/<sheet>/` (route `src/pages/pdf/[sheet].astro`; SPEC §8 still says `/pdf/[slug]`). The sheet meta names amount and plan ("2× menge · bei 1×: gärkorb oval 30 cm", "über nacht · ca. 24 h"); the bake-time hint follows the bake step's line as on the page, except where that step is still a TODO placeholder (BR-06/07/08: the hint would push the sheet past one page and has no time to adjust). The PDFs always use the default flour variant (BR-05 "Dinkelvollkorn" is a placeholder without amounts). `.closing` margin on the sheet 26 → 22 px so the 10-step overnight plan of BR-05 fits.
- Batch G (B-077): previews are only generated by scripts/build-pdfs.mjs from dist (no dev UI exists there); the dev middleware removes `astro-dev-toolbar` before printing/screenshotting, so dev PDFs and previews never show it either. One static preview per recipe (default plan, 1×).
- Batch G (B-078): "a4 · 1 seite · <size>" meta line and the `__PDF_SIZE__` patching removed; button 16 px under the text. On mobile the full-width button label is now centred (the touch button is inline-flex, text-align had no effect).
- Batch H (B-079): one shared accordion `src/components/FaqItem.astro` (native `<details>`, works without JS; Enter/Space/touch from the browser, expanded state exposed by Chromium's accessibility tree, so no aria-expanded attribute is added) used by the recipe FAQ and the home lessons. Home items omit the tag (the column heading names it) and all start closed; the recipe FAQ keeps its first entry open as before. Questions keep the recipe size (Display 40 px) in the half-width home columns, so the same element looks the same (QA Q8).
- Batch H (B-080): mobile FAQ questions now Display 900 uppercase 22 px / line-height 1 (before: body 16 px), answers body 16 px; desktop unchanged (Display 40 px vs body 19 px). Same on home and recipe pages. SPEC does not fix the mobile question face (the body-type question came from Final-Mobil-Rezept-Ganz); Valentin's request wins.
- Batch H (B-083): mobile portrait hero order is lead, loaf (with dimension line), CTA; the CTA sits ~10 px under the dimension label, label 22 px, code 13 px, min-height 44 px (≈ 44 px). Phone landscape keeps the CTA under the text (B-053). The hero CTA (`StarterButton` `cta`) no longer wraps on any viewport (`flex-wrap: nowrap`, `white-space: nowrap`; QA Q6).
- Batch I (B-076): horizontal schedule notes are laid out in src/lib/schedule.ts (`layoutHorizontalNotes`, nominal 600 px bar). Ticks closer than 56 px (4 × note height) form a cluster; a cluster fans out linearly from 55° (first) to 30° (last), the flat end raised in 1° steps if the last note would reach more than 90 px past the bar; isolated notes get 42° ± a fixed variation (−5…+5°). Each note starts 13–22 px above its tick (cycled by note index, so no common baseline), joined by a slightly bowed SVG pencil stroke (MarginNote arrow ink: `--pencil`, stroke-width 2, round caps) leaning 14° steeper than its text (max 72°). Collisions (note boxes and strokes, quad test) are resolved by lifting the start (3 px steps) or shifting it right (4 px steps) while the stroke stays ≥ 22°; the angles are never changed, so the fan stays monotonic. The mobile vertical layout is unchanged (one note per hour in a column; a staggered start would only hurt reading there).
- Batch I (B-087, condensing superseded by B-092 in batch J): the PDF sheet keeps the bake step (`bake: true`) clause by clause ("topf 50 min bei 250 °C vorheizen · einschneiden · 20 min mit deckel 250 °C · 20–25 min ohne deckel 220 °C"; "bei" dropped only before a clause-final temperature), values taken from the step text. To keep BR-04 "über nacht" at 0,5×/1,5×/2× on one page, other derived lines got shorter: "und" → "+" in condensed heads (as in the schedule notes), the fridge line without "abgedeckt" ("in den kühlschrank · 10–14 h"), and the sheet's bake-time hint without the word "backzeit" (it directly follows the bake times). The recipe page is unchanged.
- Batch J (B-091): weighed amounts in step texts ("<number> g" / "<number> ml", decimal comma) scale like the parts list (`splitStepAmounts` / `scaleStepText` in src/lib/scaling.ts, same rounding as `scaleAmount`). Recipe page: the work plan renders them as `[data-amount]` spans (1× in the HTML, rewritten by the existing recipe script; `white-space: nowrap` keeps number and unit together). PDF: every sheet line is passed through `scaleStepText`. Ranges ("20–25 g") are left unscaled (none in the content); FAQ answers and margin notes are not scaled (only steps were asked for).
- Batch J (B-088): a horizontal chip moves left (CSS `right: max(6px, <next chip width> + 10px − <distance between the two segment ends>)`, computed per chip in `buildScheduleView` as `chipInset`, chip width from its character count in `ch` of the mono chip font) when the next chip, right-aligned in a short segment, reaches past its segment start. At 1512 nothing moves (regression baselines unchanged); chips are vertically centred by the anchor's own mono font (0.5 px lower than before). The last chip ("auskühlen") still reaches over the short oven segment as before (SPEC "right-aligned inside the segment" was already not met there; unchanged).
- Batch J (B-090): the ringed value pattern accepts the word joiner that glueUnits inserts after a range dash, so "+30–40 %" is ringed whole.
- Batch J (B-092, supersedes B-089): no automatic shortening any more. Each step has an optional `pdf` wording (schema, SPEC §9, README-UEBERGABE); the sheet shows `pdf`, else the full step text (only "Entwurf:" prefix and final full stop dropped), followed by " · <duration>" unless the line already contains the duration or it is the bake step. All steps of the 8 recipes got hand-shortened draft wordings (comment `# pdf lines: Entwurf, TODO(valentin): prüfen` at `plans:`): lower case, "und" → "+" where it joins two items, "3–4 Mal" → "3–4×", explanations in brackets dropped ("so bleibt genug …"), BR-05 "zugeben/einarbeiten" → "rein" (as in its schedule notes), "herausdrücken" → "rausdrücken", "sobald der Teig noch 1,5–2 cm unterhalb des Formrands ist" → "bei 1,5–2 cm unter formrand". Every ingredient, amount, temperature and action is kept; TODO markers stay visible.
- Batch J (B-092, layout): to fit the uncut lines of the longest plans (BR-04 and BR-05 "über nacht") on one A4 page the handwritten column is Caveat 27 px / line-height 1.1 (SPEC "~29px"), line gap 3 px, daypart rule 8 + 6 px, daypart column 124 px ("nachmittags" is 115 px), closing 16 px and tip 18 px above. All 64 PDFs are one page.
- Batch J (B-092, tip): the tip is one line: the first step note, else the first non-placeholder FAQ answer, with at most 32 characters including "tipp: " (`MAX_TIP_CHARS`, Rock Salt 12 px in the mockup's 260 px box). No current note or answer is that short, so every sheet shows "TODO(valentin): ein kurzer Tipp".
- Batch K (B-093): legal pages drop the sublines ("Angaben zum Anbieter dieser Seite." / "Wie diese Seite mit Daten umgeht."; builder texts, not Valentin's); `PageHero` `subtitle` is optional. No rule above legal H2s; sections are separated by the 48 px gap only.
- Batch K (B-094): home "Zum Starter" (mobile starter box) is 44 px tall instead of SPEC §4's 40 px: QA Q6 / accessibility touch target wins (width unchanged, 122 px). `.button`, `.starter-button`, `.recipe-toggles__button`, `.parts-list__factor`, `.parts-list__scale-toggle` never wrap. The 404 button gets the touch size (44 px). /starter/ "Zu allen Rezepten" moved into the text column (`.starter-work`), 16 px under the last section; the page keeps 96 px before the footer (`.starter-body` padding-bottom).
- Batch K (B-095): /starter/ rules only between sections (none under "So füttere ich ihn", none after the last section). The Schriftfeld "mehl" field is dropped (repeats Fütterung row 02 and the photo caption); the starter Schriftfeld is objekt (desktop only) + blatt, so on mobile it shows only "blatt ST-00" (same as the recipe keeps blatt).
- Batch K (B-096): home lessons: no rule under any topic heading and none closing a topic, on all viewports (SPEC §4 "no rule between topics", QA Q5); rules only between questions. Mobile: 40 px between "Was ich gelernt habe" (34 px) and the first topic (28 px, size kept per SPEC); flour sheet title 24 px on mobile (Stückliste title size). The "werte pro 100 g" bar label is gone on all viewports (the intro sentence says it). Mobile stacked flour rows show Eiweiß as a labelled row (eiweiß · besonderheit · wofür, same 92 px label column) instead of top right next to the name. Mobile tag column is fixed at 96 px ("ging schief" measures 95 px), tag right-aligned before the "+"; this also applies to the recipe FAQ on mobile.
- Batch K (B-097): mobile home: a recipe row with keyboard focus (`:focus-visible`) is the only `data-active` row (the centre-row observer is overridden while it has focus) and is kept inside the viewport minus the html scroll-padding (72 px) frame by frame for 450 ms while the photos resize (`scrollIntoView({ block: 'nearest' })` only when it leaves). Mouse/touch scrolling is unchanged (B-021 stays open).
- Batch K (B-098): `-webkit-tap-highlight-color: transparent` on `html` (inherited everywhere).
- Batch K (B-099): one placeholder style: centred label (own absolutely positioned span), 2 px ink border; inside a frame that already draws the edge the duplicate is dropped (home row: no extra outline; detail photo: no inner border).
- Batch K (B-100): recipe Schriftfeld on mobile shows blatt + stand (plan, dauer hidden like objekt). Mobile PDF button spans the text column (the 10 px inset is gone; focus corners sit in the 18 px page margin).
- Batch K (B-101): vertical schedule day labels reuse the desktop `dayBands` (same labels, same ≥ 2.5 h rule), mono 10 px, placed 8 px under the clock time at each day start, left edge of the 62 px axis column ("vorabend" needs the full column, right-aligned it overflowed 2 px).
- Batch L (B-102): horizontal schedule chips are placed by a small client pass (`src/lib/scheduleChips.ts`, script in ScheduleBarHorizontal.astro, ResizeObserver + `document.fonts.ready`): each chip goes to the rightmost free stretch of its own segment, 6 px from the segment ends (Zeit-Runde5 inset) and 2 px clear of every hand-step tick; a chip that fits nowhere is hidden (`hidden` on `.sh__chip-anchor`), its label and duration stay in the figure's screen-reader list and in the work plan. Without JS the server placement (right end, `chipInset`) stays. Dropped at 1512 and 1280: "auskühlen 2 h" on every overnight plan (65 px segment, 77 px chip) and the "stockgare" chip on the overnight plans of BR-01, 02, 03, 06, 07, 08 (fold ticks every ~15 px); at 800 also most starter chips and the same-day "auskühlen"/"stockgare" of BR-01. Before: 52 chip problems at 1512/1280 (chips outside their segment or over ticks), 348 over 768–1512; after: 0.
- Batch L (B-103): the bake-time hint is rendered after the bake step's margin note (outside `[data-note-target]`), so the doneness arrow keeps its 1× position at every factor; text "<hint>\u00A0·\u00A0schätzung" so "· schätzung" never wraps alone. New recipe field `bakeTimeHint` (default true); `false` on BR-05, 06, 07, 08 (tin and tray bakes): no hint on the page and on their PDF sheets.
- Batch L (B-104): step amounts include ranges ("10–15 g", en dash or hyphen, with or without word joiner); each end is rounded like the parts list (below 20 g half grams, else whole grams), the dash is kept as written: BR-02 "10–15 g Wasser" → 0,5× "5–7,5 g", 1,5× "15–23 g", 2× "20–30 g", on the page and on the PDF sheets.
- Batch L (B-105): recipes with several flour variants (BR-03, BR-05) get PDFs per variant × plan × factor. Default variant keeps the old names; another variant adds its id after the slug (`br-05-sauerteig-toast-dinkelvollkorn.pdf`, `…-dinkelvollkorn-nacht-2x.pdf`, `br-03-roggenmischbrot-roggen-10-…`). Button and preview link follow the Mehl toggle (`data-pdf-default-variant`). The preview image stays the default sheet's (one per recipe). The sheet does not name the variant in its meta line (its Stückliste shows the flours). 80 PDFs (was 64), 16,1 MB, ~26 s, all one A4 page.
- Batch L (B-106): BR-03 FAQ answer "T65 mit Malz bräunt schneller." reworded to "Mit Malz im T65 wird die Kruste schneller braun." (same fact; draft, not Valentin's text). tests/paraphrase.spec.ts now also checks the rendered text of home, /starter/ and every recipe page (all text nodes of `main`, hidden plans/variants/answers included, joined in reading order) for 6-word runs from the raw notes.
- Batch L (B-107): "Entwurf: " stays in the data and in docs/TEXTE.md but is stripped at render by `stripDraftMarker` (`src/lib/draftText.ts`, also exports `TODO_MARKER`): work-plan steps, PDF lines, home starter intro (both layouts), /starter/ intro and sections.
- Batch L (B-110): new field `loaf.sizePlaceholder` (default false); true on BR-01, 02, 03, 04, 05, 07, 08 (frontmatter comments mark their sizes TODO; BR-08 width TODO). BR-06 keeps its numbers (30 × 20 cm is the tin size from Valentin's notes, the comment only asks to check). With the flag the hero line reads "TODO(valentin): maße" and the hidden text "<noun>, TODO(valentin): maße". Noun: "Laib" for recipes without their own `yieldLabel` (default "1 laib"), otherwise the recipe title (Sauerteig-Toast, Focaccia, Ciabatta, Baguette); the hero photo alt of those is the plain title instead of "…, der ganze Laib".

## Blocked
(task, reason, what was tried)

## Questions for Valentin

- Answered round 7 answers (removed from this list): Eiweiß written out, preselect the variant with photos, BR-01 aside must fit laptop screens.
- Answered round 7 (removed from this list): toast tag, light-flour amounts, blue hover (keep), factor buttons (keep, basket line changes), jar caption (lowercase stays), logo lift (C on the logo only; other places later).
- Round 7 follow-up: at 1280×800 the BR-01 crumb photo is only 69px. Keep it, or should something else in the aside give way (e.g. the "Was ich gelernt habe" box moves below the Arbeitsplan as on mobile)?
- Round 7 follow-up: the other recipes' asides are taller than a laptop screen too (BR-02 1010px, BR-03 989px, BR-05 1144px at 1280×800; BR-05 does not fit even without the photo). Should they fit as well?
- Round 7 follow-up: BR-01 Landbrot's note is two lines, so at 1280×800 the Stückliste header starts ~20px below the first screen. OK?
- Round 6, urgent fix: please restart `npm run dev` (it runs since 2026-12-17 and may still hold the old flags).

- PDF (B-092): the `pdf` lines are my hand-shortened drafts of your step texts (nothing dropped, see Assumptions batch J); please check or rewrite them. The sheet tip must now be one line (about 26 characters after "tipp: "), and none of your notes or FAQ answers is that short, so every sheet shows "TODO(valentin): ein kurzer Tipp". Write a short note (e.g. the mockup had "salz geht auch erst beim 1. falten"), or should there be a separate field for the sheet tip?
- PDF (B-092): to fit the uncut lines, the handwriting on the sheet is 27 px instead of ~29 px. OK, or would you rather shorten the lines further?
- (Superseded by B-092: lines are no longer shortened automatically; "abgedeckt" is back.) PDF sheet (batch I, B-087): the full bake step now needs up to five handwritten lines; to keep every sheet on one A4 page the fridge line reads "in den kühlschrank · 10–14 h" (without "abgedeckt") and "mehl und wasser" became "mehl + wasser". OK, or would you rather drop "topf … vorheizen" from the bake line (it is a separate step in the same-day plan anyway)?
- Please review the drafted starter texts (marked 'Entwurf'): intro, 1:1:1 / 1:2:2, temperature, flour, rye to wheat.
- BR-01 "An einem Tag": please review the drafted same-day plan (steps and schedule, all marked "Entwurf"), including whether it needs more starter than the overnight plan.
- "andere menge": the bake-time hint per factor (`BAKE_TIME_HINTS` in src/lib/scaling.ts, e.g. "backzeit grob 10 min länger", labelled "schätzung") is generic wording I wrote. Please confirm or replace it.
- 3.4: No starter mockup; `src/pages/starter.astro` composed from the recipe family: hero (code, title, subtitle, mono meta line, sized like the recipe hero), StarterJar (full, with note and rhythm rows, intro in its text slot) instead of a photo, then 4/8 body: aside "Fütterung" (definition list verhältnis/mehl/rhythmus from content, no invented amounts) + small own Schriftfeld (objekt/blatt/verhältnis; TitleBlock not reused because it requires recipe plans, no "stand") next to a "So füttere ich ihn" section with a `TODO(valentin)` placeholder (content has no feeding steps). No FAQ (content has none). "Zu allen Rezepten" frame button links to `/#rezepte`. Note text "die = striche sind mein gummiband." reused from home (the same jar caption).
- 3.1b2: Home loaf column = half the row (starts at the viewport centre, pinned right); the intro is pulled up by `max(0, 50 % × 581/900 − 34vh)` into the empty space beside the wordmark (percent margin = row width). At 1512×860 loaf 640×413 at y 349–762, CTA/dimension line unchanged. The wordmark ends left of the centre at 1280 and 1512; if the wordmark ever gets wider the loaf would overlap it.
- 3.1b2: Hover photo anchors to the shrink-wrapped name cell (`left: min(100% + 24px, row edge)`, row = size container). For the longest name (BR-05 at 1512) the row edge is not enough, so the clamp may overshoot the row by 24px (`--photo-bleed`) into the page margin; the photo then covers that row's plan/duration text, never the name. Test tolerance accounts for the −2° rotation (~7px).
- 3.1b2: Recipe hero: top padding clamp(10,1.6vh,28), bottom clamp(28,4.4vh,60), subtitle gap clamp(18,2.8vh,30), subtitle min-height 2 lines on desktop (recipe hero only). Above-the-fold test injects a 2-line subtitle.
- 3.1b2: Schedule clock times: every full third hour of the day (not at each hand-step tick, ticks 1 h apart would overlap), each under its own small axis tick; order below the bar is clock times, then day labels. Daypart labels, `daypartBands`, `ScheduleClockToggle` and `data-clock` removed. Fridge-widest test only for plan `nacht`; same-day plan asserts the fridge is shorter than the longest segment.
- 3.1b2 (BR-01 "An einem Tag", ALL DRAFT, text prefix "Entwurf: " on every step, YAML comments "ENTWURF"): assumptions: starter fed 07:00 and ripe after 3–4 h (bar 3,5 h) at room temperature; autolyse 45 min (bar 1 h); starter + salt 10 min; bulk 4–6 h with 3–4 stretch & folds (bar 5 h, +50 %); preshape/shape 40 min (bar 0,75 h); final proof 1–1,5 h at room temp (bar 1,5 h); oven preheated 50 min at 250 °C starting ~18:25 (tick "ofen vorheizen" during the final proof, so the oven segment is bake time only); banneton 20–30 min in the fridge before scoring (bar 0,5 h); bake 20 min with lid + 20–25 min at 230 °C (bar 0,75 h); cool 2 h. Resulting clock: oven in 19:15, out 20:00, cooled ~22:00; plan duration "ca. 13 h" (07:00 to oven out). Same ingredient list as overnight (more starter might be wanted for a same-day plan, Valentin to decide). Phase names Morgens/Mittags/Nachmittags/Abends.
- 3.1b2 fix round 1: hover photo is as tall as its own row (name line box + 12px, 4:3, i.e. ~123×164px at 1512, smaller than the old 280px) so it never reaches neighbouring names; the row's own plan/duration fades to opacity 0 (.25s) on desktop hover/focus-visible so no text sits under the photo (instant under reduced motion via the global rule).
- 3.1b2: crumb caption is built from data ("krume · <title>", lowercase via CSS); `SITE_NOTES.crumbCaption` removed.
- Starter timing: the jar rows (from the mockup) say "verdoppelt" at 4–6 h, your raw notes say about 3–4 h after a 1:1:1 feeding. The drafted text now says 3–4 h. Which is right for your starter? (Then the jar row should match.)
- 404 / Impressum / Datenschutz: the 404 text is copied from the approved mockup (variant b); all legal texts are TODO(valentin) placeholders. Please supply name, address, contact (Impressum § 5 DDG) and review the Datenschutz structure (hosting provider, cookies/fonts statement).
- Mobile sheet: the black sheet bar carries "Stückliste", the list's own header only shows the yield ("2× menge"). OK, or should the yield move into the bar?
- B-021: on mobile home the centre row's photo expanding/collapsing while scrolling shifts everything below by ~276px (SPEC §5.5). Keep, or reserve the photo space / overlay the photo instead?
- B-027: BR-01 "über nacht" says "ca. 24 h", but its example schedule runs vorabend 21:00 → tag 2 07:30 (34,5 h). Which total is right, or should the schedule change?
- B-031: BR-01 takes the starter "aus dem Kühlschrank", the starter page says fed daily at room temperature; how much to feed to get the 120 g?
- (Data supplied round 4 via incoming/rezepte-sauerteig.md; photos still open.) B-073: Ciabatta and Baguette: the notes hold no data (amounts, hydration, bake). Please supply them (and the Baguette shaping sketch), plus photos for BR-03, 04, 06, 07, 08 before publishing.
- B-073: Please review the drafted FAQ answers (paraphrased from your notes, impersonal wording) and the subtitles (all TODO).
- Answered round 3 (removed from this list): Arbeitsplan duplicate note and closing line, photos oval/rund, mobile bar label, hover photo size, pill and tap sizes, GitHub footer link, close control position, toggles in the sheet, domain, paper focus corners, dimension label colour, bake temperatures 250/220 °C, doneness, water/room temperatures and pot size, "2× menge" meaning, toast yield label, PDF per plan × factor, toast overnight plan, Saatenbrot seed amounts.
- (Superseded round 4: BR-04 amounts now from incoming/rezepte-sauerteig.md.) Saatenbrot BR-04 (batch F): your notes say 30 g Leinsamen soaked with 60 g hot water (at least 1 h, better overnight or until cooled) plus 20 g Hanfsamen with the salt, but do not name the base dough. I assumed the Weizenbrot dough (350 T65, 225 T55, 365 Wasser, 120 Starter, 11 Salz) because the old draft used it. Is that right, or does the seed bread need more water for the seeds? In the overnight plan the Quellstück is set up the evening before, in the same-day plan in the morning (about 1 h before mixing). The "groß 1,5×" variant is removed (you never asked for it).
- Doneness (batch F): the knock-on-the-bottom / colour / thermometer hint is a margin note (Rock Salt, draft wording) on the bake step of BR-01 to BR-04, and was set as one tip because it is not a question in the FAQ (I may not write new questions). The core temperature 96–98 °C stays only in the existing BR-01 FAQ "Krume feucht und klebrig" and is marked in the file as TODO(valentin): confirm. Is 96–98 °C right for your loaves, and do you want the hint as a note, a step, or a FAQ entry?
- Starter amount (batch F): every "Starter füttern" step now says to prepare a bit more than the recipe needs so enough is left for a fresh starter. The actual extra amount (e.g. +20 g) is not given anywhere; tell me the number if you want it in the text and in the Stückliste.
- FAQ placement (batch F): moved to the home page once ("Was ich gelernt habe", file `src/content/faq/general.md`): "Wann ist die Stockgare fertig?" (was in 7 recipes), "Der Teig ist zu fest." (2), "Im Ofen geht das Brot kaum auf." (2, pot size removed), "Der Starter ist kalt und träge." (2). BR-01's three questions (Laib reißt seitlich auf, Krume feucht, einschneiden warm) stay on BR-01 because they exist only there, although they would also fit "general". Move them too? BR-02 now has no own questions, only the link to the general ones.
- Toast BR-05 (batch F): yield label is "1 toastbrot"; the basket line reads "kastenform mit deckel, TODO(valentin): größe" (the 25 × 11 cm on the dimension line is still a placeholder). Please give the tin size. The Mehl toggle on BR-05 offers a second flour variant "Dinkelvollkorn" with an empty TODO ingredient list; SPEC names Dinkelvollkorn as an example, so I left it, but it is an unfilled toggle. Keep or hide until you have amounts?
- Bake-time hint for other amounts (batch F): now shown only directly after the bake step text (hidden at 1×), wording still the generic estimate ("TODO(valentin): backzeit grob 15–20 min länger" etc., labelled "schätzung"). Confirm or replace the three wordings in `src/content/site.ts`.
- (Done in batch L, B-105: PDFs now also follow the Mehl toggle, BR-03 and BR-05 have sheets per variant.) PDF flour variant (batch G): the downloadable PDFs follow plan and amount, but always print the default flour (Mehl) variant, because only BR-05 has a second variant and its "Dinkelvollkorn" amounts are still TODO. Once that variant has real amounts, should the PDF also follow the Mehl toggle (that doubles BR-05's PDFs from 8 to 16)?
- BR-05 overnight PDF (batch G): the sheet's tip is taken from the first margin note of the plan, which for the overnight plan reads "Am selben Tag: kräftig kneten …" (it came over from the same-day draft). Please check that note; it also sits very close to the signature on the sheet.
- Batch L (B-103): the bake-time hint for other amounts ("backzeit grob 15–20 min länger" etc.) is meant for a loaf. It is now switched off for the toast, focaccia, ciabatta and baguette (`bakeTimeHint: false`). Do you want hints for those (e.g. tin: longer, tray bakes: about the same), and with which wording?
- Batch L (B-110): the hero dimension line now says "TODO(valentin): maße" on BR-01, 02, 03, 04, 05, 07, 08 because their sizes are placeholders. Please give length × width of each loaf (and the toast tin, the ciabatta and baguette pieces). BR-06 shows 30 × 20 cm (the tin from your notes): right?
- Batch L (B-102): on the desktop Beispiel-Zeitplan a chip that does not fit inside its segment without covering a hand-step tick is left out (e.g. "auskühlen 2 h" on every overnight bar, "stockgare" where the folds sit close together); the times are still in the work plan. OK, or would you rather have such labels outside the bar?
- Batch L (B-106): the BR-03 FAQ answer ("Die Kruste am Ausbund wird fast schwarz.") is a reworded draft: "Mit Malz im T65 wird die Kruste schneller braun. Die offene Phase kürzen oder nach dem Deckel etwas kühler weiterbacken." Please replace it with your own words if you like.

## Own handwriting font (2026-12-21, branch design/aesthetik, tag sicherung-vor-handschrift)

Valentin (verbatim):
> Meine eigene Handschrift-Schrift ist fertig (Calligraphr, mit Zufallsvarianten und Ligaturen). Die Dateien liegen in incoming/handschrift/ (Schriftdatei und ein Zip).
>
> Sie ersetzt ab jetzt jede Handschrift auf der Seite, überall: Rock Salt und Caveat, auf allen Seiten, in den Rezepten, im Zeitplan und in den PDFs.
>
> Bitte:
> 1. Schau dir die Dateien an (Format, Zeichen, Varianten, Ligaturen) und wandle die Schrift in ein passendes Webformat um.
> 2. Prüf, ob alle Zeichen da sind, die auf der Seite in Handschrift vorkommen (deine Liste von vorhin). Fehlt etwas, sag mir welche.
> 3. Prüf, ob die Zufallsvarianten und Ligaturen im Browser und im PDF wirklich greifen.
> 4. Ersetze Rock Salt und Caveat überall durch meine Schrift.
> Mit Opus. Danach Bericht mit Screenshots bei 1512 und 390.

- This is a deliberate change of the real site: the normal build changes. The aesthetics checksums (tests/aesthetik-normal-build.json) and the pixel baseline of agent 20 are renewed after the change.
- Character list from the scan of 161 built pages (Rock Salt + Caveat): `%&'()+,-./0123456789:?BCDGHLMOPSTUVWabcdefghijklmnopqrstuvwyz°×ßäöü–←`
- [x] HS Handschrift (Opus): 6015722, f0eb7b7. Font "Leonie Handschrift" Regular as src/assets/fonts/leonie-handschrift-400.woff2 (all 364 glyphs, liga 14, calt 3 variants by neighbour, not random). Rock Salt and Caveat removed. --hand-scale 1.6, PDF hand 23 px. Gates green, full suite 5543 passed (3 renewed baselines; aesthetik-2405 desktop-reduced flaky also before). Glyph bugs for Valentin to fix in Calligraphr: four.ss02 (every "24 °C"), five / one.ss01 / four.ss03 float, ß dot, ? too high, l too short. Aesthetics pixel-baseline re-record was stopped (round closed; my brief was wrong).

## New flour page (2026-12-21, queued after HS)

Valentin (verbatim):
> Neue Mehl-Seite. Bitte umsetzen, im heutigen Stil der Seite (die Gesamtrichtung der Ästhetik ist noch nicht entschieden).
>
> 1. NAVIGATION
> - Die Navigation bleibt, wie sie ist, nur ein Punkt "Mehl" kommt dazu: Starter, Mehl, Rezepte.
>
> 2. STARTSEITE
> - "Alles zum Mehl" wandert komplett auf die neue Mehl-Seite.
> - Zwischen Starter und Rezepten kommt stattdessen ein Mehl-Block: links Überschrift, ein kurzer Satz und ein Link zur Mehl-Seite, rechts die Reihe der Mehltüten (wie im Mehl-Finder). Der Text ist ein Entwurf.
>
> 3. MEHL-SEITE
> - Keine drei Aufklapp-Blöcke mehr. Die Seite soll eine flüssige Geschichte erzählen, vom Korn zum Brot:
>   - kurze Einleitung
>   - 01 Woher meine Mehle kommen: Mühlen, Marken, Steckbriefe
>   - 02 Was ich daraus backe: die Speisekarte (Mischung, Brot)
>   - 03 Was kannst du heute backen?: der Mehl-Finder
> - Alles ist offen, man scrollt einfach durch. Die Kapitel sind nummeriert.
> - Zwischen den Kapiteln steht jeweils ein kurzer Übergang in Handschrift, der zum nächsten Kapitel überleitet.
> - Die drei bestehenden Elemente (Mühlen und Marken, Speisekarte, Finder) übernimmst du größtenteils, aber überarbeite sie so, dass sie zusammen eine stimmige Seite ergeben.
> - Überarbeite auch die Story: Überschriften, Einleitung und Übergänge als Entwürfe vorschlagen, markiert als "entwurf". Meine Texte schreibe ich am Ende selbst.
> - Mach die Seite gern noch besser, wo du Potenzial siehst.
>
> 4. VORSCHLÄGE
> - Mach mir im Bericht zusätzlich Vorschläge, was man an der Mehl-Seite noch ändern oder ergänzen könnte, getrennt von dem, was du umgesetzt hast.
>
> Danach Bericht mit Screenshots bei 1512 und 390, alle Entwürfe wörtlich.

- Runs AFTER HS (both touch FlourOverview, the normal-build checksums and the baselines). Model Opus (build-in and draft texts; Fable is not available until 2026-12-23 20:00).
- [x] MS Mehl-Seite (Opus): 8027ed7, a5e4c68, 52198e9, c024d44. /mehl/ with three open chapters (#herkunft, #speisekarte, #finder), two hand transitions, home flour block "Dann das Mehl", nav item. All new words drafts in src/content/site.ts FLOUR_PAGE. Gates green, full suite 5626 passed (1 flaky aesthetik-2404 passes on rerun), no renewed baselines. 8 proposals and 5 questions in the report. (Valentin: "mehl seite kannst du schon starten"). No aesthetics pixel baseline (round closed, waits for Valentin's decision); only keep the suite green.

## Valentin's feedback on the nine whole-page directions (30 and 32), 2026-12-21

Verbatim:
> - Monolith: sehr ästhetisch, aber insgesamt too much. Den oberen Bereich (Kopf) und die Plakatschrift finde ich sehr cool, auch auf der Rezeptseite. Weiter unten machen die vielen großen schwarzen Blöcke alles unruhig, und weil die Schriftstile alle gleich sind, heben sich die Bereiche (z. B. Starter und Rezepte) nicht voneinander ab. Auf der Mehl-Seite gefällt mir nur, wie das Mühlen-Video aussieht. Der Stil ist fundamental anders und schwer zu kombinieren. Vorstellbar: einzelne obere Sections etwas mehr in diesem Stil, muss aber geprüft werden.
> - a1 Fachblatt: richtig cool, wäre eine gute alternative Designsprache. Ich mag die Wärme, die Aufgeräumtheit, die Übersichtlichkeit, dass es nicht überladen ist und mehr Abstände hat. Direkt übernehmen lässt sich wenig.
> - a3 Kopierheft: Start- und Mehl-Seite eher nicht. Die Rezeptseite ist cool und greift den Notizbuch-Stil gut auf. Die Typografie ist etwas too much. Die einzelnen, relativ aufgeräumten, manchmal andersfarbigen Notizbuchseiten gefallen mir. Idee: vereinzelt mit herausgerissenen Seiten auch auf unserer Seite arbeiten.
> - Bauplan: coole Idee, die technischen Elemente passen zu unserem Stil, aber die Seite wird zu schlicht, zu geordnet und teilweise unübersichtlich. Eher weniger relevant.
> - Katalog: cool für eine Sauerteig-Seite, passt aber nicht zu unserer Ästhetik und Sprache.
> - a2 Fahrplan: gefällt mir gar nicht.
> - b1 Raster: ganz cool und schön aufgeräumt, aber dadurch, dass alles so perfekt aufgeräumt ist, etwas langweilig. Durch das Raster gibt es oft unnötig viel Freiraum, und der Rest ist dafür gequetscht.
> - b2 Magazin: schön gemacht, geht in Richtung Katalog. Weder besonders gut noch besonders schlecht, eher keine Inspirationsquelle.
> - b3 Tafel: eigentlich ganz cool, die einzelnen Tafeln sind übersichtlich, und es sind ein paar coole Ideen drin, z. B. das Diagramm bei der Stückliste (will ich aber eher nicht auf meiner Seite) und der Arbeitsplan als Karten. Die Ästhetik wäre teilweise mit unserer kombinierbar, konkret übernehmen möchte ich aber nichts.
>
> Nächster Schritt (erst nach meinem Go, mit Fable): Nimm mein Feedback zu den neun Gesamtrichtungen als Grundlage und mach mir neue Vorschläge, wie sich daraus etwas für meine Seite entwickeln lässt. Wie viele Richtungen, wie du kombinierst und was du daraus machst, entscheidest du selbst. Als Skizzen, auf der echten Seite nichts ändern.

- [x] 34 Weiterentwicklung der Richtungen (Synthese-Skizzen): GO from Valentin 2026-12-21, with Opus instead of Fable (verbatim: "Go für die Synthese-Skizzen aus meinem Feedback zu den neun Gesamtrichtungen, ABER mit Opus statt Fable."). Running. Correction by Valentin (2026-12-21): only his verbatim feedback counts; my paraphrases ("Ruhe" for a1, b3 work plan as cards, "ruhigere Schrift"/"andersfarbig" as ingredients for a3) are struck; nothing concrete from b3. Sent to 34. Base: the feedback above, docs 30 and 32, sketches in .shots/aesthetik/30/ and 32/ (sources in $TMPDIR/ae-30/scratch30 and $TMPDIR/ae-32). Sketches only, nothing on the real site. Note: the new flour page (MS) and the own hand font (HS) are the current state to sketch from. Done: f91a9d6, docs/aesthetik/34-synthese.md, 18 sketches in .shots/aesthetik/34/ (s1 Plakat und Heft, s2 Bogen, s3 Plakat über dem Bogen; recommends s3).

## Taking over aesthetics versions onto the real site (2026-12-21, tag sicherung-vor-uebernahme)

Valentin (verbatim):
> Entscheidungen aus der Ästhetik-Galerie. Diese Fassungen auf die echte Seite übernehmen, mit meinen Anmerkungen:
>
> - Farbthema 1 (Rohbau): gut. Thema 2 ist mir zu bräunlich, die Farben sind alle gleich. Thema 3 ist viel zu schwarz.
> - 2202a Laib, Licht: gefällt mir. Ich will eine Animation. Wenn der Laib so realistisch aussieht, muss das Aufgehen und Aufreißen des Laibs auch realistisch umgesetzt werden. 2305 (Einschnitt geht auf) muss für den neuen Laib ohnehin neu gemacht werden.
> - 2203c Glas gezeichnet: ja, aber ohne den doppelten Text im Glas selbst.
> - 2207a "foto folgt" als Rahmen: ja.
> - 2211b zwei Schwärzen: ja, weil der Kühlschrank nachts ist und Schwarz dort passt. Der Ofen muss dann aber wieder hell sein.
> - 2212a Nummern an den Zeichnungen: ja. Den Topf so lassen.
> - 2306b Glas, Blasen steigen: ja.
> - 2307b Anhänger losgelassen: ja, das mit dem Antippen ist cool.
> - 2309b Hover zwei Stellungen: ja.
> - 2311b Fotos am Schnitt, mit Stempel: ja.
> - 2312b Takt gerade: ja.
> - 2401a Protokoll-Schrift Tinte: ja.
> - 2402b Größensprung: ja. Über die FAQ-Section reden wir aber noch, optisch, inhaltlich und in der Struktur.
> - 2404a Tabellenziffern: ja.
> - 2405a Laufweite dezent: ja.
> - 2406a Menü mit Code: ja.
> - 2407a Ein Etikett: ja.
> - 2408a Lesetext 500: ja.
>
> Alles andere nicht übernehmen (2201, 2204, 2205, 2206, 2208, 2209, 2210, 2301, 2302, 2303, 2304, 2305, 2308, 2310, 2403, 2409).
>
> Zur Info:
> - 2201: Die Idee mit der Körnung ist gut, aber lieber eine echte Textur statt einer generierten. Über Texturen reden wir noch, auch ob man mehrere kombiniert.
> - 2204: B gefällt mir eigentlich, aber der Kontrast ist zu groß und lenkt den Blick zu sehr auf den Backschritt und weg vom restlichen Rezept und den Grafiken.
> - Generell: Die Animationen waren fast alle schlecht. Vieles hatte ich so schon entschieden, und es gab kaum Verbesserungen.
>
> Ablauf:
> - Alles außer dem Laib jetzt übernehmen, mit Opus.
> - Den Laib (2202a mit der neuen Animation) startest du automatisch, sobald Fable heute Abend wieder geht, mit Fable.
> - Für die nächsten 2 Stunden ausnahmsweise: so viele Agenten gleichzeitig wie nötig, höchstens 5. Danach gilt wieder die normale Regel mit 2 bis 3.

- Agent cap: up to 5 until 2026-12-21 22:00, then 2–3 again. Changed by Valentin (verbatim): "Änderung: Bis 21:50 dürfen bis zu 7 Agenten gleichzeitig laufen. Danach gilt wieder die normale Regel mit 2 bis 3."
- Split (Opus, parallel, separate files):
  - [x] U1 Farbe und Schrift: thema 1 6d2244e, 2312b b5ef6de, 2309b ebf8766, 2401a 2f5efcf, 2404a 091870a, 2405a 7a4570a (not on title-block fields and flour toggle: they wrapped), 2407a 678ba16, 2408a 6976542, 2402b 1317fcf. Contrast on the darkest 1 %: ink 6.78, grey 4.91, pencil 5.18. Leftovers for U6: MorphNav padding transition (2309b); redundant rules in DraftTag/DetailPhoto; round7.spec.ts:281 (mill video < 240 px) red, probably from MS2.
  - [x] U2 Glas: 2203c 53b69c1 (the stage word field inside the jar removed; the stage stays only in the rows beside it; jar text max 13 px), 2306b 4da8fb0 (14 bubbles, ×2 mark turns blue). For U6: switches 2203/2306 now without effect; aesthetik-2203/2306 specs will fail; folders can be cleaned.
  - [x] U3 Zeitplan und Zeichnungen: 2211b 16c8c86 (fridge black with light dots; oven light with 1px ink grooves on white, an assumption: SPEC had oven = ink), 2212a 43a3f07, 2207a 6bdde3a. For U6: aesthetics switches 2211/2212/2207 now double-apply, their default tests fail; PhotoPlaceholder still imports PhotoPendingFrame from src/aesthetik; move the figure rule into DetailPhoto; SPEC §1/§6 outdated. For U1: hard-coded colours left in ScheduleBar.css.
  - [x] U4 Anhänger, Fotos, Menü: 2307b bd1e354 (tag touches photo or parts-list edge briefly while swinging: Valentin 2026-12-21 "passt so, er darf beim Schwingen ruhig kurz drüberhängen"), 2311b b0a8cfd, 2406a 9c938c0 (rows 45 px). For U6: switches 2307/2311 double-apply, 2406 folder unused, aesthetik-2406 spec fails. (U4's photo note was wrong: weissbrot, weissbrot-krume and valentin have edited .jpg versions in src/assets/photos/, newer than the .heic.)
  - [ ] U5 Laib (Fable): 2202a plus a new realistic rise-and-burst animation (replaces 2305). Tried 2026-12-21 20:05: Fable not available until 2026-12-23 20:00. A session-only reminder resumes it on 2026-12-23 20:04; if the session has ended, resume it by hand.
  - [ ] U6 Integration (Opus): running. Scope:: aesthetics registry/gallery marks "übernommen", variant tests, normal-build checksums, shared baselines after review, full gates, report with screenshots

## Flour page, round 2 (queued: Fable, start automatically after U5 Laib)

Valentin (verbatim, 2026-12-21):
> Feedback zur Mehl-Seite:
>
> Fragen:
> 1. MH-00 passt.
> 2. Alte Überschriften weg.
> 3. "Was kannst du heute backen?" passt so.
> 4. Ja, auch zwischen Einleitung und Kapitel 01 einen Übergang (Entwurf).
>
> Deine Vorschläge:
> 1. Tüten-Symbol an jedem Mehl in 01: ja, sehr gut.
> 2. Tüten-Symbole in der Speisekarte: ja, wenn das optisch schön umsetzbar ist und nicht zu overloaded wirkt.
> 3. Querschnitt durchs Korn im Kopf rechts: ja, sehr gute Idee.
> 4. Links zum Hersteller: erstmal nicht.
> 5. Notiz auf den Rezeptseiten: "Welches Mehl für welches Brot".
> 6. Keine eigene Tafel "Eiweiß statt Type", das ist so in Ordnung. Aber oben kurz sagen, dass ich auf den Eiweißgehalt achte, damit man weiß, warum ich ihn angebe (Entwurf).
> 7. Weg zurück zu Rezepten oder Starter am Seitenende: ja, wobei der Finder unten ja auch schon zu den Broten führt.
> 8. "entwurf" näher ans Wort: ja.
>
> Generell: Die drei Abschnitte sind noch zu lang für das, was sie eigentlich sein müssten. Entweder bekommen wir sie kleiner und noch schöner strukturiert, oder wir müssen doch wieder mit Einklappen arbeiten. Mach mir dazu Vorschläge und setz den besten um.
>
> Modell: Fable. Automatisch starten, sobald Fable heute Abend wieder geht, nach dem Laib.

- Fable is available again on 2026-12-23 20:00, not tonight. Order: U5 Laib first; when its report arrives, start MS2 (Fable). It may run in parallel with U6 if files do not overlap (cap 2–3).
- Builds on the takeover state (U1–U4, U6): new palette, 2406a menu, 2311b photos.
- Valentin (verbatim, 2026-12-21 20:1x): "Modell: Struktur, Kürzen und Texte mit Opus, sofort. Nur die neuen Zeichnungen (Korn-Querschnitt, Tüten-Symbole) mit Fable, nachdem Fable wieder geht. / Ab jetzt Fable nur noch gezielt für die wichtigsten Gestaltungsaufgaben: neue Zeichnungen, Animationen und Gestaltungsentwürfe. Alles andere, auch Einbau, Struktur und Texte, mit Opus. Reihenfolge für Fable: 1. Laib mit Animation, 2. Echtheits-Testseite, 3. Synthese-Skizzen, 4. Zeichnungen der Mehl-Seite. Echtheits-Testseite und Synthese-Skizzen erst nach meinem Go." (Model rule added to CLAUDE.md.)
- [x] MS2 Mehl-Seite Runde 2 (Opus): 14a0691, dbf82ba, c985727. Option A (two columns from 1100 px, no hidden text): 01 1461→1062 px, 02 1320→903 px at 1512; on phones 02 unchanged. Drawing slots reserved (grain-section in the head, flour-bag x10 in 01, mix-bag x12 in 02). Questions: lower-case "welches mehl für welches brot"; fold 02 on phones (option C)?; tighter finder?
- [ ] MS3 Mehl-Seite drawings: grain cross-section, bag symbols (Fable). Valentin: "die mehl seite kommt noch vor der synthese skizzen"; synthesis now runs on Opus, so the Fable queue is: 1. loaf, 2. authenticity test page (after go), 3. flour page drawings.

## Valentin's answers and new points after the takeover (2026-12-21, verbatim)

> 1. Ofen: bleibt hell, braucht aber ein anderes Muster. Vertikale Linien passen hier nicht.
> 2. Glas: keine Legende. Die Blasen passen.
> 3. Anhänger: darf beim Schwingen kurz drüberhängen (hatte ich schon gesagt).
> 4. Notiz "welches mehl für welches brot": klein, aber noch weiter nach oben. Darf fast schon den Text der Variantenbeschreibungen berühren.
>    Kapitel 02 am Handy: nicht einklappen, passt so.
> 5. Laufweite im Schriftfeld: Welches Schriftfeld meinst du? Zeig es mir mit einem Screenshot. Tendenziell ist Umbrechen nicht so gut.
> 6. Synthese-Skizzen: schauen wir uns später an.
>
> Zwei neue Punkte:
> - Anhänger am Handy überarbeiten: viel, viel kleiner machen. Er soll oben hängen, entweder neben oder über dem Titel, oder drunter, auch leicht über der rechten oberen Ecke des Fotos. Immer je nachdem, wo gerade genug Platz für den kleinen Anhänger ist.
> - Starter, oben rechts: die Grafik mit der Aufgeh-Kurve (×2, 3–6 h) entfernen. Dort soll mit Fable etwas Passendes gefunden werden, gerne vorab Vorschläge.

- Q5: the "Schriftfeld" is the fields of the hang tag (ObjectTag card). Screenshots .shots/schriftfeld/ (today vs with tracking: the loaf drawing wraps to its own row, the card grows ~30 px). Tracking stays off there unless Valentin says otherwise.
- [ ] N1 (Opus, after U6): oven pattern (light, not vertical lines; show 2–3 options, build the best), remove the jar legend, move the flour note up close to the variant description, phone tag much smaller at the top where space allows, remove StarterRiseCurve at the starter head (leave the space clean for Fable).
- Fable queue: 1. loaf, 2. authenticity test page (after go), 3. flour page drawings, 4. starter head graphic (proposals first).

## Fable available again, queue started (2026-12-21, evening)

> Fable geht wieder. Starte jetzt die Fable-Aufgaben in der Reihenfolge: 1. Laib mit Animation, 3. Zeichnungen der Mehl-Seite, 4. Vorschläge für die Starter-Grafik. Die geplante Erinnerung für den 23.12. ist damit hinfällig.

- Reminder for 2026-12-23 cancelled.
- [x] U5 Laib (Fable): aac35b9 (2202a is the real loaf), 4e77272 (canvas oven-spring animation, 7 s, once; tap bakes again; reduced motion shows the baked loaf as one image). Shots .shots/uebernahme/u5/. Open for Valentin: canvas instead of SVG/CSS (3.7 kB script + 333 kB points vs. ~3 MB sprite), tempo 7 s, tap to rebake, light burst surface, OG image still old loaf. Notes for integration handed to U6.
- [x] MS3 Mehl-Zeichnungen (Fable): 8293901, 74458f5. Grain cross-section (wheat kernel, lengthwise, wall detail, three milling brackets with the finder bag names) in the /mehl/ head from 1024 px, hidden on phones. Bag symbols 14×19 px at all 10 flours of 01 (empty grain = hell, half = 1050, full = Vollkorn). Chapter 02: tried, overloaded, slots stay empty (shots versuch-02-*). Drafts: "mehlkörper", "schale", "keimling", alt text. Reference: Wikimedia Commons "Wheat-kernel nutrition.png". Assumption: Luna e Terra "Weizenmehl" = hell bag. SPEC §12 and checksums handed to U6. Shots .shots/mehl-zeichnungen/.
- [x] ST Starter-Grafik proposals (Fable): abd37a8, docs/starter-grafik-vorschlaege.md, six proposals (p1 ratio, p2 week, p3 type plate, p4 culture/microscope, p5 pH scale, p6 empty), images .shots/starter-grafik/. Recommendation p5, then p4, then p6. Waiting for Valentin's pick; nothing built. Proposals only, doc docs/starter-grafik-vorschlaege.md.
- [x] U6 Integration (Opus): 35e97bd, 3f45265, 67cefca, 7467347, 7775860, 967b0c3, fb03b26, 875aecc, b21cac4, 6a31f1d. Full suite 5027 passed, 4 failed: 2 known flaky, 2 real ones (objektkarte.spec:918 BR-02 at 1728, the tag covers the title after the 2405a tracking, goes to N1; paraphrase.spec br-05 caption "1,5–2 cm unter dem rand" too close to the raw notes, a text question for Valentin). Fixed a real bug: lazy photos behind the closed cut never loaded (photoCut.ts). Theme switch removed; LoafVariants removed from home. Shots .shots/uebernahme/gesamt/.
- [x] N1 (Opus): 89658e8, 3ae20f4, 2eb80a4, 1513192, 558bc92, 3448054, 438aea5, b26717a, 96dd650, a03a5b7, 1bacace, 15f4071, c1c6d3b, 9a4ab92, 6c69a2e. Oven = option B heat waves (A stipple, C hatch rejected); jar legend gone; flour note up; phone tag 104×≤60 px (beside a one-line title, BR-05 beside "TOAST", else over the photo corner); BR-02 1728 fixed; rise curve removed; ink token. Fixed recipe.spec:496, above-the-fold:81, BR-05 phone conflict, round10:152. Full suite 5112 passed, 5 failed (flaky round7 #43; home and starter baselines from L2/ST2). Open for Valentin: phone tag shows only "blatt" + drawing; slight touches of the photo frame at br-01 mild, br-02 standard, br-03 mild; reserved description height (block 77). Shots .shots/n1/.
- [x] I1 integration (Opus): ffe643b (mask only [data-type-plate-date], home and starter baselines), 17149ed (real loaf bug: tap showed the baked loaf for a frame), 50839ce (manifest normalises the starter build day), d711226 (phone plaque test retries). Full suite 5115 passed, 2 flaky (pass alone).

## Valentin's answers on loaf, starter, flour page, BR-05 (2026-12-21, 22:40, verbatim)

> LAIB
> - Canvas: passt, mir egal wie das umgesetzt ist.
> - 7 Sekunden: ja, perfekt.
> - Neubacken beim Antippen: ja.
> - Rissfläche: wie sie aussieht ist gut, nur die Größe nicht (siehe unten).
> - Vorschaubild für Links: ja, den neuen Laib.
> - Feedback: sieht sehr gut aus. Aber schau dir meine Laib-Bilder an, der reißt ganz anders auf. Erstmal ist der Schnitt ein bisschen länger. Sobald das Brot aufgeht, geht der Schnitt bzw. dann Riss erst mal in die Breite, erst dann klappt sich das Ohr hoch und wird "braun", also in dem Fall dunkel.
>   Überdenk das Ganze mit Fable nochmal, mach einen Plan, wie man das noch realistischer darstellen kann, aber im gleichen Punkte-Stil wie jetzt. Dann auch direkt umsetzen.
>
> STARTER
> - Die Starterseite soll den Namen nicht erklären.
> - Oben p3.
> - Am Handy: p3 kann ganz klein noch irgendwo sein, als kleine Plakette. Ist nicht so relevant, dass man sie unbedingt gut lesen muss.
> - p4 bitte unten noch irgendwo einbauen, das ist cool.
>
> MEHL-SEITE
> - Luna e Terra "Weizenmehl" soll komplett raus.
> - Fehler mit "Weizenvollkorn" über der Punktlinie am Handy: ja, beheben.
> - Tüten in 01: okay, aber irgendwie ein bisschen zu spielerisch, so klein vor dem Text. Wie wäre es, wenn wir die Mehltüten aus 03 nehmen, ein bisschen verkleinern und dann etwas größer als die jetzigen dort zeigen? Nicht in der gleichen Größe wie der Text, sondern wirklich als kleine Grafik.
> - Korn-Grafik oben: coole Idee, finde ich stark. Allerdings brauchen wir eine andere Art und Weise zu beschreiben, was jeweils in die Mehle kommt. Die 1050-Klammer und die Mehlnamen in der Zeichnung stellen wir eh anders dar, und das Tüten-Symbol wird eh ein anderes. Die Aleuronschicht müssen wir nicht so genau darstellen; falls doch, dann lieber mit der Bäcker-Brille.
> - Die Handnotiz "zuerst das mehl selbst: wo ich es kaufe" kommt neben die 01-Überschrift. Gleiches gilt für die anderen Handnotizen über den Überschriften 02 und 03.
> - "aus diesen mehlen mische ich meine brote": benutz das Wort "backe" statt "mische".
> - Die 01 02 03 Kapitel-Hinweise oben anders darstellen, vielleicht auch etwas größer.
> - Die Verlinkung zu Rezepte und Starter unten kommt doch raus.
> - Gib mir für die Mehl-Seite zu diesen Kritikpunkten nochmal eine oder mehrere überarbeitete Varianten.
>
> BR-05
> - Die Bildunterschrift "1,5–2 cm unter dem rand" umformulieren.
>
> p3: Beim Datum immer das heutige Datum nehmen, es soll sich jeden Tag aktualisieren.
> BR-05: Formulier du die Bildunterschrift um, als Entwurf.
> Die nächsten 2 Stunden dürfen wieder bis zu 7 Agenten gleichzeitig laufen. Danach gilt wieder die normale Regel mit 2 bis 3.

- Agent cap: up to 7 until 00:40 on 2026-12-22, then 2–3 again.
- N1: all tasks committed (89658e8, 3ae20f4, 2eb80a4, 1513192, 558bc92, 3448054, 438aea5, b26717a, 96dd650); full gates running.
- [x] L2 Laib, second version (Fable): f41ba56 (docs/laib-plan.md), 1927d2f. Score 85 %, burst first in width (D shape, 5.3 cm), ear folds up only after the burst is 97 % open, then darkens edge first; settle 2 %. 302 kB points. Home baselines stale again (renew in the final integration). Found above-the-fold:81 BR-01 failure (807.8 > 800), handed to N1. Shots .shots/laib-2/ (nachher-vergleich-fotos.png). Open for Valentin: burst surface light vs darker, ear height 1.5 cm, the even black line under the ear.
- [x] ST2 Starter (Fable): 9abff30 (type plate ST-00 top right from 1024 px, 104×74 plaque below; date TT.MM.JJJJ set by inline script, build date as no-JS fallback; fields from the starter content: Weizenvollkorn, 1:1:1, Kühlschrank), ce42838 (culture field in the left column under the top photo, 1 yeast per 100 rods, seeded), 2598614 (tests), 9de0dd0 (SPEC line). Drafts: "kultur / weizensauer", field names, both labels of p4. Final integration: mask [data-type-plate-date] in the starter regression shot; starter baselines. Seen at 768: the Fütterung list overflows the left column (not ST2's). Shots .shots/starter-2/.
- [x] M4 Mehl-Seite direct orders (Opus): 50f3b2a, 1aa79b8, ef224b5, 8ed7972, 9a1408f, dd4d1ec, 54258b8. Luna e Terra Weizenmehl removed (no recipe or blend used it; the MS3 assumption about its bag is moot). Phone: leader + protein move under the name as one unit when the row does not fit. Hand notes beside the chapter headings from 1280 px; below that (incl. phones) they stay above the number with the arrow turned down. "backe". Way back removed. Normal-build manifest needs a refresh. Shots .shots/mehl-4/.
- [x] MV Mehl-Seite variants (Fable): 3b45943, docs/mehl-varianten.md, shots .shots/mehl-varianten/ (V1 Reihe, V2 Stückliste, V3 Sieb). Recommends mixing: grain V3 Sieb, bags 48 px (V2) with the shelf line of V3, chapter markers as the V1 Schriftfeld. Waiting for Valentin's pick.
- [x] K1 (Opus): 81b3798 (OG card reads public/assets/loaf-baked.webp, follows L2 automatically; favicon stays), 9f37812 (BR-05 caption "1,5–2 cm unter dem rand" → "1,5–2 cm luft zum rand", draft via TODO(valentin) in DRAFT_CAPTIONS; no visible "entwurf" because words in drawings carry no draft mark, Valentin 2026-12-20). Shots .shots/k1/. Found recipe.spec:496 mobile BR-02 Schriftfeld cut 6, handed to N1.
- [ ] After all: one integration pass with the full suite and baseline renewal.
- [x] E33 Echtheits-Testseite (Fable): 48b9a23, 8044387. /aesthetik/echtheit/ (aesthetics build only, linked from the gallery): 15 pairs E1–E10 (E3a/b, E5a/b, E6a/b, E7a–c, E9a–d) and sheets B1–B6. Strongest per E33: E3/B1 label, E5b/B2 dough points, E9a/B4 proofing baskets, E4 printed grid, E8 stamp. Weak: E1, E2 (needs scans), E10, E9d. Waiting for Valentin's pick. Normal-build manifest stale at HEAD (loaf, starter): final integration. Shots .shots/echtheit/.

## Night order (2026-12-21, verbatim; start ONLY after Valentin's "GUTE NACHT GO")

> Wir wollen in den nächsten 1–2 Tagen live gehen. Agenten: wieder die normale Regel mit 2 bis 3 gleichzeitig.
>
> 1. Gesamt-Durchsicht (Fable, direkt ändern): Alle Seiten nochmal von der Darstellung prüfen: ob noch irgendwas zu nah an was anderem ist, irgendwas falsch beschrieben ist, irgendwas noch nicht klar ist, irgendwas fehlt usw. Beispiel: Die Pfeile der Handnotizen sehen teilweise noch nicht gut aus, Pfeilspitze und der lange Pfeilstrich überlappen sich. Da die Pfeile überarbeiten. Genau solche Kleinigkeiten meine ich.
> 2. Bäcker-Prüfung (Fable, nur vorschlagen und bewerten): Ein Bäckerprofi schaut sich alles an, ob das passt, was ich als Hobbybäcker empfehle, oder ob es irgendwo Nachbesserungsbedarf gibt. Er soll bewerten, ob etwas für mich und meine Seite relevant ist. Kleine Abweichungen vom Lehrbuch sind in Ordnung.
> 3. FAQ überarbeiten (direkt ändern; Gestaltung mit Fable, Rest mit Opus): Prüfen, welche Fragen drin bleiben und welche nicht so relevant sind, wie wir die Fragen besser strukturieren können. Die Tags mit Abkürzung überarbeiten und vereinheitlichen, schauen ob wir noch andere brauchen und wie wir die Tags sortieren bzw. darstellen. Außerdem überlegen, ob die FAQ so unten auf der Startseite bleibt oder ganz anders dargestellt wird. Die Texte gehe ich danach eh nochmal selbst durch.
> 4. Text-Dokument (Opus, nur die Textvorschläge mit Fable, falls das geht): Alle Texte der Seite sammeln und ein Dokument schreiben, in dem ich pro Text den aktuellen Text sehe, 1–2 Vorformulierungen von dir (nur dort, wo du Bedarf siehst) und selbst meine Änderungen eintragen kann. Das soll mir morgen das Durchschauen aller Texte deutlich erleichtern.
> 5. Livegang (Opus): Prüfen, was alles noch gemacht werden muss, bevor die Seite live geht.
> 6. Zukunft (Opus): Überlegen, wie wir die Seite darauf vorbereiten, dass man in Zukunft ganz leicht neue Mehle, neue Rezepte usw. einfügen kann, ohne viel neu generieren oder viele Schleifen mit dir drehen zu müssen. Ziel: Ein Rezept mit ein paar Bildern soll innerhalb von 1–2 h auf der Seite sein.
> 7. Technischer Check (Opus): Ladezeit, Bildgrößen, Barrierefreiheit (Kontrast, Tastatur, Screenreader), kaputte Links, Favicon und Vorschaubilder aller Seiten.
> 8. Safari (Opus): Seite in Safari am Mac und iPhone prüfen, vor allem Animationen und Schriften.
> 9. Rechtliches (Opus): Datenschutzerklärung und ob ich als private, nicht-kommerzielle Seite ein Impressum brauche. Nur recherchieren und berichten.
> 10. Repo (Opus): Prüfen, ob im Repo etwas liegt, das nicht öffentlich sein sollte (Rohnotizen, incoming/, .shots/ usw.), bevor es auf GitHub geht.
>
> Außerdem: Go für die Echtheits-Testseite, mit Fable. (E33 already running since ~22:50.)

Planned order (2–3 agents; read-only first, editing tasks one after another, the text document last so it shows the final texts):
- Wave A: 2 Bäcker (Fable, read-only), 10 Repo (Opus, read-only), 9 Rechtliches (Opus, research).
- Wave B: 3 FAQ (Opus structure + Fable design), 5 Livegang, 6 Zukunft (both Opus, docs only).
- Wave C: 1 Gesamt-Durchsicht (Fable, edits across all pages; alone among editors).
- Wave D: 7 Technischer Check and 8 Safari (Opus; report plus clear technical fixes only). Safari: WebKit via Playwright here; a real iPhone check stays Valentin's.
- Wave E: 4 Text-Dokument (Opus, proposals with Fable), then the final integration with the full suite.

## Flour variants decision (2026-12-21, verbatim)

> 1. Variante 3 (Sieb) so nehmen.
> 2. Okay, wenn das Korn am Handy nicht abgebildet wird.
> 3. Schmalere Fassung. Unter den Text rücken am Desktop fände ich blöd.
> 4. Fachlich passt das so: Typenmehle ohne Keimling, 1050 mit mehr Schale, nur Vollkorn mit allem.
> 5. Tüte ohne Namensfeld passt.
> 6. Die neuen Wörter passen.

- [x] M5 (Opus) V3 Sieb: 0ea6849, 4886669, 652183c, 9423912. SieveDiagram (wide from 1340 px, narrow 276 px for 1024–1339), hidden on phones; SmallFlourBag 56 px on a shelf line; chapter markers as ink fields (focus corners in paper colour). Phone row: name, then protein below without leader (as the mockup; replaces M4's leader unit). Dead MS3 code removed. Open: round10:152 expects no SVG in #speisekarte (M4's note arrow), test fix pending. Question for Valentin: a middle size from ~1200 px. Shots .shots/mehl-5/.

## Valentin's answers and the second authenticity round (2026-12-22, ~00:10, verbatim)

> LAIB
> - Ohrhöhe 1,5 cm: passt.
> - Rissfläche: egal, passt schon.
> - Linie unter dem Ohr: ja, unruhiger.
> - Ich finde die Grafik echt schon gut, würde aber gerne noch 2 weitere Varianten von Grafik und Animation sehen. Es soll wirklich so natürlich wie möglich sein, wie das Brot aufgeht: bisschen unregelmäßig, der Schnitt am Anfang nicht ganz gerade, sondern mit leichter Rundung, kleine Mikrorisse beim Aufgehen usw.
>
> STARTER
> - Fragen 1–5: passt alles soweit. Nur "kultur / weizensauer" wird zu "sauerteigkultur weizen".
> - Das Mikrobiom-Bild nur noch zentrieren, unter dem anderen Bild.
> - Oben bei der Anleitung die Grafik anders darstellen. Hier passt es glaube ich, das gar nicht als Bildreihe im Kasten zu machen, sondern die 4 Schritte ausgebreitet nebeneinander. Dann füllt es auch wieder die Seite aus.
>
> MEHL-SEITE
> - Mittlere Größe ab etwa 1200 px: ja, von mir aus.
>
> ECHTHEIT, bitte umsetzen:
> - E1, E2: passt.
> - E3b: ja.
> - E4: nicht, höchstens die Verschiebung des Gitters. Der Kontrast mit schwarzen Linien ist mir zu hoch. Vorstellen könnte ich mir eine sehr abgeschwächte Version, gerne nochmal zeigen und den Vergleich machen.
> - E5a: dann für alle Grafiken anpassen.
> - E6a: passt gut, dann wirkt die Grafik skizzenhafter.
> - E7a: ja. E7b: nein. E7c: nein, checkt man nicht.
> - E8: nein, ist zu extrem, und dass es ein Stempel ist, checkt man auch nicht.
> - E9a: ja. E9b: nein, sieht nicht gut aus. E9c: nein, sieht nicht gut aus. E9d: ja.
> - E10: ja, von mir aus, man sieht keinen Unterschied.
> - Blätter: B1b mit Schatten, aber was macht der grau/braune Ring um das Loch? Geht das auch ohne? Für die restlichen B gilt, was ich bei E gesagt habe.
> - Scans/Fotos: Es bleibt bei den gezeichneten Fassungen. Einzig Texturen können wir schauen, ob wir nochmal welche aus dem Internet finden.
> - Den Mehlstaub könnte man vielleicht auch noch in den Hintergrund machen. Dazu gerne einen Vorschlag.
> - Den Rest bitte direkt einbauen.
>
> Zweite Echtheits-Runde, mit Fable. Die erste Runde war schon gut, aber irgendwie hab ich mir mehr erhofft. Jetzt mehr Fokus auf das, was wir noch nicht hatten, zum Beispiel:
> - Material und Texturen
> - Drucktechnik
> - Grafikstil neu denken
> - Licht und Fotos
> Das sind Richtungen, keine Vorgaben. Eigene Ideen sind ausdrücklich erwünscht.
> Hol dir auch Inspiration aus dem, was wir bei der Designer-Runde hatten: incoming/aesthetik-inspiration.md (Le Labo, Aesop, Flamingo Estate, Berghain, 44 Label Group, Parts of Four, Vintage Armani, Public Domain Review, technical schematic, Makro, Chiaroscuro, Wabi-Sabi) und die Leitlinie von pH4.
> Direkt als Testseite mit Vorher/Nachher wie in Runde 1. An der echten Seite nichts ändern.
>
> und btw. das GUTE NACHT GO gilt jetzt. du kannst damit anfangen

Night queue (2–3 agents; editing tasks one after another; Fable first for go-live work):
- [x] UE Echtheit takeover (Opus): a511134 E10, 623a2b6 E2, 4a9541b E1, 5beafec E7a, 3015010 E9a, cb330c5 E9d, f6ac252 E5a, 4a645f5 E6a, 719ba95 E3b (no ring; the shadow shows through the hole), 27432cd/2ed7464 SPEC, 9c03754/a75cfe2 tests, b17430f baseline + manifest. Full suite 5176 passed; open: regression "home / elements are present" expects ≥5 lesson topics (FAQ now 4 groups) → S3. Nail head is a plain circle (smoke test radius rule). Shots .shots/echtheit-uebernahme/.
- [x] BP Bäcker-Prüfung (Fable): a9cd5cf, docs/baecker-pruefung.md. 31 findings (1 falsch: "Roggenmischbrot" with 20 % rye is a Weizenmischbrot by the Leitsätze; 21 missverständlich; 9 Geschmackssache). Top: kitchen temperature missing; day plan without the evening feeding; soakers and Kochstück too long warm; toast and ciabatta times tight; protein as strength only holds for light wheat. Questions for Valentin in the doc.
- [x] LG (Opus): ed16147, docs/livegang.md. Must-do: visible "TODO(valentin): maße" on Focaccia and Ciabatta heads (for GD/TS to fix technically: no TODO text visible); privacy page lacks the mail address and several mandatory points; 12 "entwurf" marks and many "foto folgt"; repo public with history or a fresh branch; uni email in all commits; .npmrc with a local cache path breaks npm ci on Linux; an Impressum page recommended (MStV §18); Pages source "GitHub Actions", main fast-forward. No secrets, the raw notes were never committed, no EXIF/GPS. Questions for Valentin in the doc.
- [x] S3 (Opus): f5e7765 ("sauerteigkultur / weizen"), cd33241 (culture centred under the photo), 9abc4cd (feeding steps 07 as 4 frames side by side from 740 px column width, 2×2 at 390, stacked below 384; no carousel on the starter page; "STARTER FÜTTERN" no longer in each strip), e0d9f1f (sieve medium 454 px for 1200–1339), 30a8a58 (home topics from data). Shots .shots/starter-3/, .shots/mehl-6/. Question: are the plate field names and the culture labels approved by "Fragen 1–5 passt"? Original task: "sauerteigkultur weizen", culture field centred under the photo, the 4 instruction steps spread side by side, flour sieve middle size from ~1200 px.
- [x] L3 Laib variants (Fable): 3d8db00 (real loaf: uneven line under the ear), 7ab152b (plan), b8f4ed8 (/aesthetik/laib/: today, V-A natural irregular, V-B after mischbrot.jpg with white floured cap and dark burst; shots .shots/laib-3/). Open: gallery link to /aesthetik/laib/, SPEC line for the uneven line, home baselines stale again. Original task: 2 more variants of drawing and animation (natural, irregular, slightly curved score, micro cracks); line under the ear more uneven.
- [x] FQ1 (Opus): c4d2ff8, a6dfefa, docs/faq-ueberarbeitung.md. 21 of 24 questions (1 merged, 2 dropped: Lieblingsbrot, Discard; full text in the doc), 4 groups, tags "ging schief" / "abkürzung" / "faustregel" (new), page refs in data. Placement options A/B/C, recommends C. 9 questions for Valentin in the doc.
- [x] FQ2 (Fable): 5b16d32, 8ff7b64. Version 2 "Spalten rechts" (kind + page code in two columns before the +), legend with a CSS-only filter, anchors per group and question, option C: the full list stays on home, ST-00 shows its 4 questions, BR-05 2, BR-02 1. Baselines home and starter affected. Questions for Valentin in docs/faq-ueberarbeitung.md (version 2 or 3, keep the filter, page questions open or only links). Shots .shots/faq-2/.
- [x] ZK Zukunft (Opus): f7a3878, docs/zukunft.md. Today a new recipe with 3 photos takes ~6–9 h plus 2–4 loops; target 1–2 h after 5 changes (~17–23 h of work): tests read the recipes, `npm run pruefen`, step drawings chosen by step text, a template plus `npm run neu:rezept`, safe defaults instead of hand-measured values. The dry run with a dummy BR-09: 23 tests red from fixed lists/rules; "foto folgt" despite photos; no slot for a third photo. Questions for Valentin in the doc.
- [x] E2R (Fable): e6cc703, 6f7b730, a123828. /aesthetik/echtheit-2/ with 14 pairs F1–F12, F-E4 a/b, F-Staub a/b; docs/aesthetik/echtheit-2.md; textures from ambientCG (CC0). Top 5: F9 exploded loaf, F2a fair-faced concrete, F10 pot as a plate, F6a blue dot plate, F12a chiaroscuro. Gallery links to echtheit-2 and laib added. Manifest to refresh in the final integration. Shots .shots/echtheit-2/. Original task: new directions plus the weakened E4, flour dust in the background, internet textures (licence-checked).
- [ ] GD Gesamt-Durchsicht (Fable, edits) = night 1. Running since ~01:57 (doc docs/durchsicht.md).
- [x] TS Technik + Safari analysis (Opus): ac6e595 (scripts/check-links.mjs, check-pages.mjs, check-safari.mjs), 3e13efa docs/technik-check.md. No broken links (29,398 internal + 74 anchors), axe 0 violations on 12 pages at 1280/390, keyboard ok. WebKit could not start in the sandbox: Safari only code-checked; Valentin must run `node scripts/check-safari.mjs webkit` and check on his iPhone (list in the doc). Should fix: OG PNGs ~760 KB; handwriting metric overrides unsupported in Safari (his font file: his decision); mill video 3.5 MB (his material). TS downloaded WebKit into $TMPDIR/ts-browsers; possible hanging WebKit process: Valentin can run `pkill -f ts-browsers/webkit`.
- [ ] TF technical fixes (Opus, running): OG to JPEG, .npmrc cache line, visible TODO maße, concrete fallback, unlinked originals.
- [x] TX1 (Opus): 2d0f973 (scripts/texte-durchsicht.mjs + hinweise, export-texts fixes), b581529 (docs/texte-durchsicht.md + .tsv, TEXTE.md regenerated). 1629 texts (168 Valentin, 1152 draft, 309 labels), 159 with hints, 27 visible drafts under 12 marks.
- [x] TX2 (Fable): ab3be2f. Proposals for 130 of 1629 texts (93 distinct, 55 with two), reasons in the hints, placeholders instead of invented values, top 10 with jump links at the top. Note: the regenerator drops the summary section; I2 builds it into scripts/texte-durchsicht.mjs and links GD's findings.
- [ ] I2 final integration with the full suite.
- Agent cap (Valentin, 2026-12-22): up to 4 from 02:00 to 04:00, otherwise 2–3.
- Running: TF (Opus), GD (Fable). Next: I2 final integration after both.

## TF technical fixes (2026-12-22, ~02:10)
- Commits 41af362 (.npmrc out of the index, ignored; docs/livegang.md note), bd4475c (concrete JPEG fallback in @supports not), 2f884c8 (no visible TODO: dimension line hidden without sizes, contact sentence only with CONTACT_EMAIL, placeholder tip dropped on PDFs, TODO marker stripped from the bake-time hints), 10d4a97 (OG images as JPEG, about 110 KB each instead of 780 KB; manifest refreshed incl. S3).
- Gates in its copy: build 150 PDFs clean, check 0/0/0, prettier, test:content, check-links 0, check-pages axe 0; 814 specs passed, 1 flaky (bugs-k starter back link ~16px, for I2).
- Not changed: unlinked original JPEGs in dist/_astro (eager glob in src/lib/photos.ts; risk > benefit).
- For Valentin to confirm: the privacy page now names no contact until CONTACT_EMAIL is set (a must before go-live); the bake-time hints for 0,5×–2× stay visible as "schätzung", only the TODO marker is gone.
- Copies: tf, tf-extra, tf-verify, tf-dist-before.
- Orchestrator: aesthetik-integration now copies og/*.jpg too (e36b1bc).

## Extra order for the night (Valentin, 2026-12-22, ~02:10, verbatim)
"Zusatzauftrag für die Nacht. Ich habe noch einiges an Zeit. Du hast mittlerweile so viel Kontext, du weißt, was am besten für die Seite ist und in welche Richtung ich will. Nutz das. Ich gebe nichts Spezifisches vor, du entscheidest selbst.

Alles als Testseiten oder Entwürfe unter /aesthetik/, an der echten Seite ändert sich dadurch nichts. Beim Modell: Fable ruhig lockerer verteilen, ich hab jetzt echt genug. Heute Nacht kann ruhig viel mit Fable laufen.

1. Textur-Suche: Such im Web nach frei nutzbaren Texturen, lade Kandidaten herunter, notiere Quelle und Lizenz und zeig sie mir auf einer Testseite direkt auf meiner Seite eingesetzt, auch kombiniert.
2. Weitere Grafiken wie der Laib: 3–4 Stück, mit Animation. Die Motive suchst du aus.
3. "20 % besser": Schau auf die ganze Seite und zeig mir die Änderungen, die die Seite insgesamt nochmal deutlich besser machen, als Skizzen mit Vorher/Nachher.
4. Erster Eindruck: nicht nur der Kopf der Startseite, sondern überall. Stellen, bei denen man beim ersten Sehen denkt "wow, das ist stark": richtig durchdacht, richtig schön, richtig gut designed, richtig ästhetisch. Entwürfe dafür.
5. Bewegung: Die Animationen der Ästhetik-Runde waren fast alle schlecht, der Laib ist jetzt gut. Entwirf wenige, dafür richtig gute Bewegungen für die Seite, jeweils mit Varianten zum Vergleichen.
6. PDF-Rezepte: prüfen, ob sie zum neuen Stand passen, und Gestaltungsvarianten zeigen.
7. Handy: die Seite am Handy als eigenes Erlebnis, Entwürfe.
8. Equipment: Das wollte ich eh nochmal anpassen und überarbeiten. Generell: Vorschläge, alles nochmal zu verbessern, was ich jetzt ein bisschen vernachlässigt habe und was vom Stil vielleicht noch hinterherhängt.
9. Kleine Überraschungen: Details, die man erst beim zweiten Hinsehen entdeckt.
10. Denk dir selbst noch weitere sinnvolle Aufträge aus und mach sie, je nachdem, ob noch Zeit übrig ist.

Reihenfolge und Umfang entscheidest du. Am Morgen will ich einen Bericht für alles: was fertig ist, wo ich es ansehe und welche Fragen offen sind."

### Plan (orchestrator)
- Infra e36b1bc: every test page is a folder src/aesthetik/nacht/<slug>/ with Page.astro + meta.ts; index /aesthetik/nacht/ (linked from /aesthetik/). Common brief: scratchpad nacht-common.md.
- Cap: up to 4 agents until 04:00 (GD counts), then 2–3.
- Wave 1 (Fable): N1 texturen, N2 grafiken (3–4 animated drawings), N5 bewegung.
- Queue: I2 integration (Opus, after GD), N4 erster-eindruck (Fable), N3 zwanzig-prozent (Fable), N7 handy (Fable), N8 equipment + neglected areas (Fable), N6 pdf (check Opus-level, variants Fable; one Fable agent), N9 details (Fable), N10 own tasks (candidates: 404 and empty states, print styles of the recipe page, recipe index page, footer/colophon, OG previews as designed objects).

### N1 Texturen done (02:40)
- Commits 98de12e, 14a3cc3, 6a8652c. Page /aesthetik/nacht/texturen/: real pages in frames, texture injected; 10 tiles (all CC0, ambientCG + Poly Haven, licence pages checked 2026-12-22; QUELLEN.md), 4 combinations K-1..K-4. Top 3: T-01 concrete with grain (wall), T-09 brushed steel (type plate), T-02 exposed concrete with joints on the page grid. 8 questions on the page.
- Note: src/aesthetik/echtheit-2/make-textures.mjs measures on the colour original, not the grey tile (target values slightly off; untouched).
- Copies: n-texturen, n-texturen-dl (~150 MB).
- Started N4 erster-eindruck (Fable).

### N5 Bewegung done (~02:50)
- Commits d23af72, cd71ab2, 38b42b0, 4a3ace5. Page /aesthetik/nacht/bewegung/: diagnosis of round 1 on top ("eine Bewegung zeigt, was sich geändert hat, oder sie folgt der Hand"); N5-01 Nachwiegen (a today, b scale 0,4 s, c line = weight), N5-02 Zeitplan rechnet um (c: night closes, then day stretches, 1,3 s), N5-03 Schritt erledigt (new function; c bookmark bar), N5-04 Blatt am Finger (phone; b drag 1:1). Picks 01b, 02c, 03c, 04b; top 3: 02c, 03c, 01b. 6 questions.
- Caveats: seen as stills only; N5-04 needs a real iPhone (Safari ≥16.4); N5-02 built on Weizenbrot only.
- Copy n-bewegung. Started N3 zwanzig-prozent (Fable).

### N2 Grafiken done (~02:55)
- Commits ac2408a, 9967dac. Page /aesthetik/nacht/grafiken/: N2-01a starter rises to double (6,5 s), N2-01b rises and falls, leaving the high-water mark (8,5 s); N2-02 crumb in section (dough rises, pores open, ear, crust browns, 7 s); N2-03 drum sieve, flour falls into a mound, bran stays (7,5 s). Places: starter head (replaces the ASCII jar; home starter block uses the same StarterJar), crumb frame on recipes without photo, flour page head (phone). 60 fps in throttled Chromium; dot files 64–170 kB. Top 3: N2-02, N2-01b, N2-03. 7 questions; 4th motif (blade scoring) offered as a question.
- Copy n-grafiken (+ dist-check).
- Started N7 handy (Fable).

### GD Gesamt-Durchsicht done (~03:00)
- 18 findings fixed, list with shots in docs/durchsicht.md. Commits 888f484, 23df9c2, 2200988, 976c83c, 913b199, 146b8fa, cb4edb1, 9fb7fce, 7d304cc, 55f6b01, e965c06, 8248bd1, 013c4f4.
- Main: hand-note arrows redrawn (MarginNote.astro: one arc, hook–tip–hook head of constant size, 1,8 px, per-note small irregularity); recipes and starter in one column 768–1023 px; home 768/360 collisions; schedule at 768; FAQ filter rule and one-line key; parts names spacing; privacy comma; sieve word.
- Decisions Valentin may overturn: tablet one column; loaf arrow to the top of the ear; FAQ key without numbers under 380 px; 1,8 px arrow line.
- Text/content findings for Valentin (untouched): BR-05 step 030 note vs. starter already mixed in; type plate "angesetzt" + today's date reads as started today; handwriting "?" too high and "240 °C" as "24 0" in the Ciabatta PDF (font file); BR-05 "Kneten" image second line empty; visible "entwurf" marks (7 flour, 2 home, 1 starter), "foto folgt" on all recipes but toast.
- Open for I2: aesthetik-echtheit.spec.ts:49 timed out in all projects; no full run after the last two test commits.
- Copies gd, gd2. Started I2 integration (Opus).

### N4 Erster Eindruck done
- Commits 74b19af, 236b618, 0070461, 51ec9de. Page /aesthetik/nacht/erster-eindruck/: 9 stills beside the real pages at 1280/390: N4-01 loaf in front of a bigger logo; N4-02 dimension sheet (loaf in three views with the recipe's sizes) instead of the empty photo frame; N4-03 poster head (black block, BR-05); N4-04 dark field microscope on the starter; N4-05 flour title dusted through a stencil; N4-06 register of all 21 questions; N4-07 tool wall for equipment; N4-08 privacy "dreimal null"; N4-09 404 "soll und ist". Top 3: N4-02, N4-01, N4-04. Warns: at most one of the black fields (03, 05, 07) next to 04. 11 questions.
- Note: drafts use cut-outs of the built real page (make-layers.mjs); rerun when the real page changes. My brief wrongly said "red" as signal colour; the agent correctly used the site's blue accent.
- Copy n-erster-eindruck.

### N3 20 % besser done
- Commits fb33609, cfb04e8, 058bf24. Page /aesthetik/nacht/zwanzig-prozent/: real pages today vs. with levers, scroll-linked; 8 levers ranked by effect per effort: Z-01 one poster size for section headings (72/44 px), Z-02 more air on phones, Z-03 no orphans (text-wrap pretty/balance), Z-04 ink rules (a; b also square cards on /mehl/, reverses round-7 radii), Z-05 title block footer on every page, Z-06 previous/next sheet, Z-07 blue only measures or selects, Z-08 optical left edge of big headings. Top 3: Z-01, Z-05, Z-02 (+Z-03 without question). Z-01..04+07 ≈ half a day, Z-05/06 a day. 9 questions.
- Copy n-zwanzig-prozent (+dist-check, zp-tools).

### N7 Handy done
- Commits 789430f, 3532642. Page /aesthetik/nacht/handy/: diagnosis (8 merely-shrunk spots at 390), then N7-01 bake mode (one step per screen, 24 px, swipe/thumb button, wake lock), N7-02 clock in the step (a times only, b with bar; no alarm), N7-03 bar at the thumb (a menu in bottom bar, b no menu), N7-04 starter clock (localStorage), N7-05 landscape bake mode, N7-06 "wann anfangen?" forward/backward schedule, N7-07 touch targets <44 px table (menu 36 px, 8 home links 20 px, 35 on /mehl/). Top 3: N7-01(+05), N7-06, N7-04. 9 questions.
- Caveats: wake lock only with a stubbed API; bake mode draft only 1× and first flour variant.
- Copy n-handy.

### I2 final integration done (~03:40)
- Commits 0ad5e55 (generator writes TX2's summary itself; GD's 5 text findings as hints; TF-hidden placeholders marked "steht heute nicht auf der seite"), ad827d0 (text doc regenerated: 22 visible drafts, "Deine Fassung:" empty), ef1bc41 (manifest after GD's CSS).
- Gates: build 150 PDFs clean, build:aesthetik, check 0/0/0, prettier, test:content, texte unchanged. Full suite twice: 5481 passed; remaining fails media-query-sync (night pages) and tag-swing mobile (known flaky, 5/5 alone). No baseline renewed: all 12 regression baselines within tolerance. aesthetik-echtheit:49 passes with dist-aesthetik.
- Orchestrator fixed media-query-sync: night pages texturen and erster-eindruck now use the full MOBILE_QUERY (commit after 0815004); test green.
- Copy i2.

### N8 Equipment done
- Commits 0bc7cc9, bb6998c. Page /aesthetik/nacht/equipment/: N8-01 three places (a own sheet EQ-00 "Bestand" on one shelf line with sizes and recipe/step links; b tool wall after N4-07 with data sheet; c tidied FAQ answer), N8-02 half sections (view left, section with dough right), N8-03 tools under the parts list with step; neglected: N8-04 print view (today 9 pages → one A4 sheet), N8-05 own link preview per page, N8-06 menu, N8-07 about pH4, N8-08 Impressum sheet IM-00. Ranked list of 24 spots in docs/aesthetik/nacht/equipment.md. Top 3: N8-02, N8-01a+03, N8-04. 11 questions (4 tools have no sentence from Valentin; oval banneton and roaster used by no recipe).
- REAL-SITE FINDING: /impressum/ leads to the 404 (no Impressum page yet; LG recommended one). For the morning report.
- Copy n-equipment; scratchpad n8/.
- N10 first own task: N2 resumed for the 4th motif (blade scoring), which it had offered.

### N6 PDF done
- Commits 5b2ad2c, aaf2848. Page /aesthetik/nacht/pdf/: check of the 150 PDFs (one template src/pages/pdf/[sheet].astro): fits colours/fonts, no TODO/entwurf, one page each. Mismatches N6-P01 "24 0 °C" on all 10 Ciabatta sheets (fix: font-feature-settings "calt" 0 on digits, one line), P02 old lighter concrete, P03 old parts list, P04 no drawing/hydration, P05 no schedule, P06 handwriting is the rule, P07 built for screen (14,5 % ink). Variants with real sample PDFs: N6-A drawing sheet (title block, schedule, notes field), N6-B kitchen sheet (tick boxes, big temperatures), N6-C pocket fold A6. Picks: A as new PDF, fix P01 now, B as second button. 10 questions.
- Copies n-pdf, n-pdf-tools, n-pdf-out, n-pdf-npmcache. Big shots in .shots/nacht/pdf/ (45 + 22 MB).
- Started N10 Gesamtbild (Fable): one coherent "nächste Fassung", plan in 3 bands (before go-live / soon / later), question sheet with copy-all-answers button.

### N2 second pass done
- Commit 72ad8ae: N2-04 Einschneiden (5,5 s): the floured dough of the home loaf from 52° above, blade draws one slightly curved cut with a small hook, the cut gapes behind it, flour tears in short cracks; ends where the home loaf starts. Place: the bake step of the work plan (today has a step drawing there: add or replace?). 16 900 dots, 77 kB. Questions now 8 on the page.
- Started V (Opus, read-only): verifies every night page in the aesthetics build (1280/390, console errors, frames load, motion replays, reduced motion).

### N9 Details done
- Commits f6257a5, 4d74a49. Page /aesthetik/nacht/details/: 12 details on the real pages in frames, each with "heute / mit detail" and "zeig mir wo": N9-01 type plate counts days since a fixed start date (fixes GD's "angesetzt" finding; needs Valentin's date), N9-02 true scale under the loaf, N9-03 footer rule as pH scale with 4 marked, N9-04 total dough weight row, N9-05 punch mark on PDFs, N9-06 revision triangle, N9-07 selection colour of paper/ink, N9-08 real mm grid in PDFs, N9-09 construction lines on hover (bowl only), N9-10 "winter" underlined Dec–Feb, N9-11 water line in the hydration field, N9-12 title block in the console. Top 3: 01, 02, 03. 13 questions.
- Caveats: pH 4 (3,5–4,3) for ripe sourdough from the agent's knowledge, not looked up; example date 01.03.2025 and step 060 are marked examples (TODO(valentin)).
- Copy n-details.
- Started G Livegang-Generalprobe (Opus): build as the workflow, Pages-like checks, Lighthouse (DoD ≥95), German runbook → docs/livegang-probe.md.

### N10 Gesamtbild done (~04:10)
- Commits 4742b3c, 53cffc4. Page /aesthetik/nacht/gesamtbild/: #fassung (heute / vor dem Livegang = band a / nächste Fassung, composed live from N1, N3, N9 modules, stills of N4/N2/N6), #widersprueche (12 conflicts decided: one new black = N4-04 dark field; Z-04a, round cards stay; printing via PDF N6-A; T-01 not T-02; N5-03c before N7-01; equipment first in the FAQ), #plan (band a ≈ 1 day before go-live: N6-P01 "24 0", N8-08 Impressum, Z-03, Z-01, Z-02, N7-07, N9-01, link-preview words, N9-07, N9-03; band b ≈ 10 days; band c later), #fragen: 87 questions deduplicated with recommendations, "antworten kopieren" (localStorage only).
- Its 3 questions: build band a before go-live? only one new black? photos for recipes without image before go-live?
- Copy n-gesamtbild; scratchpad n10/.

### G Livegang-Generalprobe done (~04:25)
- Commit 5ca9ffc, docs/livegang-probe.md (23-step runbook). Workflow reproduced (npm ci, check, test:content, build) for github.io/ph4/ and a custom domain root: works, 150 PDFs; 28 773 links, 0 broken; canonical/OG absolute; 404 fine; sitemap 11 pages; no /aesthetik/, /test/, maps, private files; raw notes never in git; no visible TODO (TODO comments in HTML source on 7 recipes + starter; bake-time hints JS keep a TODO prefix in source); "entwurf" 12 (home 3, mehl 8, starter 1); 73,9 MB / 698 files.
- Lighthouse 13.9.1 (copy only): accessibility 100 on home, BR-01, BR-03, mehl, starter, privacy, phone and desktop (DoD met); best practices 100; SEO 92 (robots.txt, sandbox artefact); performance desktop 93–100, phone 66–100 (served uncompressed locally); CLS 0,134 on BR-01 phone.
- New: the /ph4/ build has 3 Vite warnings (CSS url('/assets/…') of wear-fine, wear-coarse, paper-fine; output URLs correct) → DoD "no warnings"; 90 files / 17,6 MB only used by /test/ pages stay after the workflow deletes dist/test; stipple-sprite.webp and icon-512.png unreferenced. Node 26 locally vs 22 in the workflow (not tested with 22).
- Blockers (Valentin): Impressum (none; footer link missing), CONTACT_EMAIL, privacy additions, 12 "entwurf" + bake-time hints to confirm, repo history/email decision. Questions: Impressum data; history or fresh branch; bake-time hints right?; github.io/ph4 or own domain; skip building test pages in deploy?
- Copies g-probe (full clone), g-npm-cache, g-lh-prof-*, g-* (rm command in the doc).
- Started TF2 (Opus): the 3 Vite warnings, CLS on BR-01 phone, td-has-header on the starter, without visual change.

### V verification of the night pages done (~04:30)
- All 10 pages + index ok at 1280/390/reduced: every frame loads, every button acts, films replay, reduced motion still, 9 sample PDFs download, copy fallback works without secure context. Builds clean. Tests: 1356 passed; n5-02c flaky under load; aesthetik-2405 "?stil=2405b no line breaks differently, recipe" now reproducibly red (old proposal, not night round; likely after GD's layout changes) — for the morning report.
- Orchestrator fixed (commit after this entry's start): equipment "heute" link previews loaded /og/*.jpg that dev does not have → now assets of its folder; gesamtbild lead said 85 questions, sheet has 87.
- Small, left as notes: pdf page "10." hangs left of the measure; handy N7-01 at 390 "AB JETZT" touches the WEITER bar; erster-eindruck N4-04 phone circle cut on the right (intended?); copied answer lines carry question id and proposal id; the fixed "ästhetik" panel button covers the left text edge while scrolling (old gallery button); in dev the real pages in frames lack PDF previews and favicons (build-only files).
- Copies v-nacht, v-nacht2, v2shots, vcrop.
- Follow-ups after V: eb03a31 (pdf: "10." inside the measure), 9a1a706 (handy N7-01: step clock as a strip on the button bar, fast "weiter" no longer falls back a step).

### TF2 done (~05:15)
- Commits 73c9734 (texture URLs as --texture-* in tokens.css: /ph4/ build 0 warnings instead of 3), 9736d5d (CLS: flour buttons, variant text and plan button revealed by a small inline script before first paint; BR-01 phone CLS 0,134 → 0, BR-03 0,099 → 0), 0961527 (starter tables: row labels as th scope=row, look unchanged), fb1cb2e (manifest).
- Gates in its copy: both builds clean, check 0/0/0, prettier, test:content, texte unchanged; affected spec files 1686 + 644 green; pixel regression unchanged; Lighthouse a11y 100.
- Copies tf2, tf2-*.
- Orchestrator: final full run on HEAD in $TMPDIR/final-0522.

### Final run and morning report (05:20–05:40)
- Final run on HEAD (copy final-0522): both builds clean (150 PDFs, 0 warnings), check 0/0/0, prettier, test:content; suite 5857 passed, 3 failed: tag-swing mobile and nacht-handy "ab jetzt" (both green alone), bugs-k starter back link (flaky, 1 in ~36): fixed in 80ad764 (both boxes measured in one pass after fonts.ready), 90/90 green.
- Morning report: docs/morgenbericht-2026-12-22.md (where to look, what changed on the real site, go-live blockers, open questions, cleanup command).
- Night round finished; no agent running.

## Valentin's answers to last night's open questions (2026-12-22, morning, verbatim)
LAIB
- Ich nehme V-B, so wie er jetzt ist. Er ersetzt den echten Laib. Die anderen Laib-Fragen sind damit nicht mehr relevant.

FAQ
- Darstellung: Option 3 nehmen.
- Filter: passt.
- Fragen direkt auf den Seiten: Beim Starter finde ich es okay, bei den Broten nicht. Wenn da nur 1–2 Fragen stehen, sieht das komisch aus. Bei den Broten also bitte nicht.
- "faustregel": ja, voll gut.
- "Lieblingsbrot" und "Discard": Die habe ich beide selbst formuliert, die sollen drinbleiben.
- Fütterung: Wenn man den Starter aus dem Kühlschrank nimmt, füttert man direkt. Wenn man dann am nächsten Tag backt, füttert man morgens ein paar Stunden vorher nochmal. Bitte die FAQ-Antwort daran angleichen, als Entwurf.

REZEPTSEITE
- Ofen mit Hitzewellen: ja, top.
- Anhänger am Handy: passt schon, am Handy dürfen weniger Infos gezeigt werden. "blatt" ohne den Brotnamen finde ich etwas verwirrend, aber passt jetzt schon.
- Anhänger berührt am Handy die Fotoecke: in Ordnung.
- Mehl-Notiz: Abstand so lassen, das haben wir, damit nichts springt. Du könntest höchstens den Text, der weniger Zeilen braucht, mittiger ausrichten, damit der Abstand nicht ganz so groß aussieht. Aber nicht, dass der Text dann unschön springt. Probier es aus und entscheide, was besser aussieht.
- Etikett, Schatten durch das Loch: ja.
- Randnotizen brechen leicht anders um: in Ordnung.

STARTER
- "angesetzt" mit dem heutigen Datum: passt so.
- Feldnamen: "lagerung" statt "lager", ansonsten passt es. Die Entwurfs-Marken dort können weg.
- Mikroskop-Bild: vielleicht noch eine Bildunterschrift mit kurzer Erklärung, als Entwurf.
- "STARTER FÜTTERN" nicht mehr in jedem Streifen: in Ordnung.

SONSTIGES
- Mühlen-Video: bleibt so.
- Sieb-Grafik: Die Wörter hatte ich freigegeben, die "entwurf"-Marke kann weg.
- "24 0 °C" im Ciabatta-PDF: bitte beheben.
- Die Autolyse-Notiz "autolyse lasse ich meistens weg. starter kommt bei mir direkt mit rein." bei BR-05 und BR-06 streichen, dort ist der Starter schon im Schritt.

### Plan (orchestrator)
- "Option 3" = FQ2's Fassung 3 "Register" (docs/faq-ueberarbeitung.md: numbers 01–21 left, kind and code right as plain type without frame, "ging schief" in blue).
- Three Opus agents in parallel on disjoint files, no baseline renewal inside them; then I3 integration renews baselines after review and runs the full suite:
  - W1 Laib: V-B from /aesthetik/laib/ replaces OvenSpringLoaf on the real site (incl. still image and OG preview source loaf-baked.webp).
  - W2 FAQ: Fassung 3 register; questions on recipe pages removed (starter keeps them); Lieblingsbrot and Discard back with Valentin's own wording; feeding answer aligned as draft.
  - W3 Kleinkram: mehl note centring (try, decide), tag shadow through the hole, starter "lagerung" + drop draft marks there + microscope caption (draft), sieve "entwurf" mark off, "24 0 °C" in PDFs, autolyse note out of BR-05 and BR-06.

### W1 Laib V-B done
- Commit 9d28216: V-B is the home loaf (same drawing/animation/tap/reduced still as the test page; public/assets/loaf-oven-spring.bin 400 kB and loaf-baked.webp byte-equal to loaf-b.*; generator now scripts/loaf-oven-spring.mjs; ovenSpringLoaf.ts reads file version 3); note arrow on the top of the ear (desktop 72 %/16 %); OG previews show V-B; /aesthetik/laib/ shows "heute · v-b" + V-A. Docs: laib-plan "Entscheidung", SPEC line.
- For I3: home first-screen baselines (laptop, mobile, ~7 % pixels) and the manifest (loaf script, index css, HTML) change. Orchestrator updated the dot-data size in docs/technik-check.md.
- Copy w1.

## Go-live decisions (Valentin, 2026-12-22, verbatim)
"Entscheidungen zum Livegang:
- Repo: Tendenz ganze Geschichte öffentlich. Mein Maßstab: Jemand, der meine Bewerbung bekommt und auf GitHub schaut, soll nichts Komisches finden, und kein Fremder soll sensible persönliche Sachen über mich erfahren. Alles, was ich auch auf Social Media teilen würde, ist in Ordnung. Durchsuch bitte die ganze Geschichte und alle Protokolle (progress.md, REPORT.md, docs/ usw.) nach Stellen, die dazu nicht passen, z. B. Flüche oder Persönliches in meinen wörtlichen Anweisungen. Nur berichten, nichts ändern.
- Uni-Mail in den Commits: ist mir egal, darf bleiben.
- Das Repo valentinStoll/ph4 gibt es noch, gepusht ist noch nichts.
- Domain: eigene Domain, ph4-sauerteig.de, muss ich noch kaufen.
- Lizenz: Code MIT, Texte, Fotos, Zeichnungen und Handschrift ausgenommen.
- Mailadresse: eine neue, die ich noch erstellen muss.
- Impressum: Anschrift kläre ich noch.
- valentin.jpg: von mir bzw. meiner Freundin, passt so.
- Maße für Focaccia und Ciabatta: kommen noch, werden nachgetragen."

"- Impressum: Ich gebe vorerst keine Anschrift an, das ist meine Entscheidung. Bau die Impressum-Seite mit Name und Kontakthinweis per Mail. Bereite sie so vor, dass ich eine Adresse später nur noch einfügen muss: die Seite mit noindex und die Adresse als Bild statt als Text."

### Plan
- L Livegang-Vorbereitung (Opus): Impressum page (name, mail contact hint, noindex, address slot as image, prepared but empty), footer link, domain ph4-sauerteig.de as site URL (base /), licence (MIT for code, exclusions), README licence section, privacy additions from docs/livegang.md as far as factual.
- P Privacy audit of the whole history and all protocols (Opus, read-only, report only) — starts when a slot is free (cap 3: W2, W3, L running).

### W2 FAQ done
- Commits b091e55 (register: numbers 01–23 in a 60 px column, kind and code as plain mono right; on phones in one line above the question), 813b3d2 (no questions on recipe pages, "Noch Fragen? →" as before FQ2), a506b80 (Lieblingsbrot and Discard back in Valentin's wording; feeding sentence draft: "Abends den Starter rausstellen und direkt füttern, morgens nochmal füttern und am Nachmittag einmal kurz den Teig machen."), 1d92612, d294a18. SPEC lines landed inside W1's 9d28216.
- "ging schief" stays black with a 3 px blue mark (blue small type on concrete only 3,85:1). Discard tagged faustregel (proposal). Starter shows 5 questions (06–10).
- Not changed, near the feeding rule: starter field "fütterung" lacks the second feeding on bake day; Merkhilfe "nächster Morgen · 1:5:5" and "zu früh fertig" describe evening-feed-bake-morning. texte-durchsicht-hinweise Fund 3 now answered (I3).
- For I3: manifest (FaqItem css, PageQuestions chunk gone, LessonsLink css new, HTML pages).
- Copy w2. Started P (read-only history audit).

### P history audit done (report only)
- 862 commits, all branches and tags, all patches, commit messages, quotes, binary metadata. Clean: no swearing, raw notes never in git, no secrets, no phone/address, no other private mail, no EXIF/GPS, incoming/ and .shots/ never tracked.
- 13 low findings, all also in HEAD (so a history rewrite would remove nothing): internal usage-limit/model-quota talk (CLAUDE.md agents section, progress.md), two colloquial words in quotes, a family member as test persona in docs/review/3-usability.md and docs/OFFENE-FRAGEN.md, absolute local paths in two docs, the application purpose stated openly, question whether the handwriting font name is a real person's first name.
- Verdict: full history public is fine as is; optional small HEAD edits. Note: origin/main and origin/build/overnight exist locally at c4c0847 (first commit, 2026-12-15) — maybe it was pushed once; check with `git ls-remote origin`.
- Work folder p-audit.

### W3 Kleinkram done
- d1eaf1a autolyse note out of BR-05/BR-06 (both plans); 9497d29 tag: shadow visible through the hole (hole cut through paper only, shadow has its own offset hole; no box-shadow); 41cc3c6 starter "lagerung", field TODO marks gone, microscope caption draft "Weizensauerteig unter dem Mikroskop, als Schema: Hefezellen und Milchsäurebakterien, ungefähr im echten Größenverhältnis." (figure/figcaption); 2f1f76c sieve "entwurf" mark gone; 6f5b618 + 749e2ea "24 0 °C" fixed via HandDigits (calt off on digit runs) on all 150 sheets, text identical; website handwriting has no such gap.
- Flour note centring tried and NOT taken: at 1280 the short text floats between rule and arrow (arrow 14 px away instead of ~2), both text ends move on switching; only at 390 slightly better. Shots .shots/einbau-1222/w3/flour/.
- For I3: manifest (mehl, objectTagPlacements, starter css; HTML of starter, mehl, recipes, pdf). Regression baselines green in its copy.
- Note: TEXTE.md does not cover type plate, microscope caption, sieve words (export-texts does not know those components).
- Copies w3, w3-before, swc, w3-* files.

### L Livegang-Vorbereitung done
- Commits 1816567 (domain default ph4-sauerteig.de, base /; workflow still builds github.io/ph4/ until repo variables PH4_SITE/PH4_BASE are set; no CNAME file, Actions deploy ignores it), 72333c4 (Impressum /impressum/: Anbieter Valentin Stoll, contact line "Eine E-Mail-Adresse für den Kontakt folgt." as draft until CONTACT_EMAIL; noindex, no canonical, not in sitemap; IMPRINT_ADDRESS_IMAGE slot + `npm run impressum:anschrift -- "Zeile 1" "Zeile 2"` renders the PNG; alt "Postanschrift von Valentin Stoll, als Bild" + draft sentence offering the address by mail; footer "impressum · datenschutz · github"), c724052 (privacy drafts: GitHub B.V. hosting, Art. 6 (1) f, USA/DPF/SCC, local video, sessionStorage, links, rights, "Stand: Dezember 2026"), 1d5bcb9 (tests), e8c2176 (LICENSE MIT + CONTENT-LICENSE.md: texts, photos, video, drawings, handwriting font reserved; third-party font licences in licenses/, Rock Salt Apache text added), ec8b0c7 (docs/livegang*.md to the decisions, DNS steps).
- Questions: origin of the real site's textures (concrete-a/b, paper-fine, wear-*, dither-*, stipple/grade sprites, pdf concrete) undocumented (CONTENT-LICENSE "not yet clarified"); test switch ?transition writes localStorage "ph4-transition" on the real site (remove before go-live?); video counted as protected content (ok?); privacy sentences are research, not legal advice.
- Copy l. Started I3 integration (Opus).

### I3 integration done
- Commits b2a1303 (export-texts knows type plate, microscope caption, sieve words; TEXTE.md 1519 texts), 62a493e (texte-durchsicht: `settled` hints for this morning's decisions; generator fixed for the Impressum group; FAQ proposals remapped after the renumbering 03→04 … 20→22; 126 proposals), e052b04 (home first-screen baselines laptop+mobile: loaf V-B and its note; the pH4 note's line break "für den / pH-Wert" was already so at I2, within tolerance), 3c977d7 (manifest, every line explained).
- Gates on 3c977d7: both builds clean (base path 0 warnings), aesthetics build, check 0/0/0, prettier, test:content, texte unchanged, check-links 0/0; full suite 5901 passed, 1 failed (tag-swing mobile, known flaky, 5/5 alone).
- Copies i3, i3-old, i3-final; scratchpad i3/.
- No agent running.

## Decisions on the night test pages (Valentin, 2026-12-22, ~14:20, verbatim)
"Entscheidungen zu den Nacht-Testseiten. Alles Gewählte darf vor dem Livegang direkt eingebaut werden, so viel wie geht. Livegang mache ich heute Abend oder morgen.

TEXTUREN
- Der Hintergrund bleibt, wie er heute ist.
- Übernehmen: T-07, T-10 und K-4 (Zeichenfelder als Lichtpause, nur das Papier der Arbeitsschritte ändert sich).
- Die heutigen Texturen stammen von einer Seite, deren Texturen man verwenden darf.

GRAFIKEN
- N2-01b ist gut, übernehmen.
- N2-02 übernehmen, wo noch kein Foto ist. "foto folgt" soll noch als Hinweis stehen. Die Krume kommt dahin, wo die Krume eigentlich hinkommt.
- N2-03 ist eine coole Grafik für die Mehl-Seite. Die Mehl-/Korn-Grafik bleibt oben. N2-03 woanders auf der Seite platzieren, wo es gut aussieht.
- N2-04 übernehmen, eventuell ein bisschen kleiner, damit der Arbeitsplan nicht allzu groß wird. Sie kommt dazu, weil der Stil ja ganz anders ist. Die Anleitung bleibt gleich, es ist nur noch eine schöne Zusatzgrafik.

20 PROZENT
- Übernehmen: Z-01, Z-02, Z-04b, Z-05, Z-07, Z-08.
- Z-03: Ich merke keinen Unterschied, entscheide du, ob übernehmen.
- Z-06: nicht übernehmen.
- Generell nochmal ein Fable-Durchgang, der die Handy-Sachen alle optimiert, z. B. Startseite, Umbruch bei "Starter". Außerdem schauen, welche Grafiken noch zentriert gehören usw.

ERSTER EINDRUCK
- N4-01 übernehmen.
- N4-02 bei Rezept ohne Foto (BR-02) übernehmen. Das Maßblatt steht da, wo der Laib normalerweise steht.
- N4-03 übernehmen, aber nur, wenn es nicht noch mehr Probleme macht und sich dadurch alles verschiebt. Gerne dann auch mit Textur. Entscheide selbst, ob es sich lohnt und geht, ohne dass alles nochmal neu ausgerichtet werden muss.
- N4-04 nicht umsetzen.
- N4-05 nur umsetzen, wenn der Balken oben am Desktop durchgezogen wird, die Grafik dann entsprechend invertiert und rechts neben der Überschrift platziert. Nur umsetzen, wenn es so geht. Dann braucht der Starter oben eigentlich auch einen schwarzen Hintergrund, damit es einheitlich ist. Das dann auch umsetzen.
- N4-06, N4-07, N4-09 umsetzen.
- N4-08 umsetzen, sofern das stimmt. Prüf, wofür die drei Nullen stehen und ob jede davon wahr ist.

BEWEGUNG
- N5-01a, wie heute, nichts ändern.
- N5-02b nehmen.
- N5-03c übernehmen.
- N5-04b übernehmen.

HANDY
- Backmodus (N7-01/N7-05): coole Idee, aber hochkant mit Knopf sprengt es jetzt den Scope. Stattdessen: Der Backmodus wird nur aktiviert, wenn man das Handy quer stellt. Probier das aus und implementier es. Dazu ein kleiner unauffälliger Hinweis auf der Rezeptseite. Das ist dann eher ein Hidden Feature fürs Handy, aber ein sehr cooles. Falls es nicht geht oder buggt, eigenständig weglassen.
- N7-02, N7-04, N7-06 weglassen. Der Beispiel-Zeitplan reicht.
- N7-03 nur b, kein mitlaufendes Menü.
- N7-07 einbauen, aber schauen, dass es keine Probleme macht. Ansonsten selbst wieder ausbauen.

PDF
- Zeichnungsblatt A übernehmen, nur diese eine Version.
- Auf dem Blatt steht der Name des Brotes, nicht der Überbegriff Weizenbrot. Die Zeile "mehl: pain de campagne" kommt dann raus, weil das der Name des Brotes ist.

EQUIPMENT UND VERNACHLÄSSIGTES
- N8-01b als Abschnitt auf der Startseite übernehmen. Inhaltlich prüfen: Der Topf ist z. B. für alle Laibe gleich, also entweder Ikea oder Le Creuset. Den kann man auch für Focaccia verwenden, wenn man mag, oder dort eben ein normales Backblech.
- N8-02 Halbschnitt passt.
- N8-03 nein, weglassen, ist too much.
- N8-04 nein, wir haben ja jetzt schon ein PDF ausgewählt.
- N8-05 passt.
- N8-06 nicht umsetzen.
- N8-07 und N8-08 passen, übernehmen. Falls sich N8-08 mit der neuen Impressum-Seite überschneidet, führ beides zusammen.

DETAILS
- Ja: N9-03, N9-07, N9-10, N9-11, N9-12.
- N9-05 ja, wenn es zum anderen Stil passt.
- N9-08 ja, falls noch relevant, ansonsten nicht.
- Nein: N9-01, N9-02, N9-04, N9-06, N9-09.
- Bei N9-03 den pH-Wert vor dem Einbau nachschlagen, falls dort eine Zahl steht.

Am Ende will ich wieder einen Bericht: was eingebaut ist, wo ich es ansehe und was du weggelassen hast."

### Plan (orchestrator), tag sicherung-vor-nacht-einbau before wave 1
- Wave 1 (3 Opus agents, disjoint files, no global CSS):
  - E1 Rezeptseite Bilder: N2-02 crumb (recipes without photo, "foto folgt" stays), N4-02 dimension sheet on BR-02 in the loaf/photo spot, N2-04 scoring film at the bake step (smaller), K-4 blueprint paper of step drawings, N9-10, N9-11, N4-03 only if it does not shift everything.
  - E2 Startseite + Equipment: N4-01, N8-01b tool wall section on home (+ content check of tools per recipe), N8-02 half sections, N8-07 about, N4-06 FAQ register first view.
  - E3 Starter + Mehl + PDF: N2-01b starter jar (home starter block too), N2-03 sieve film elsewhere on /mehl/, N4-05 only as specified (+ black starter head), Z-04b square cards on /mehl/, N6-A drawing sheet (bread name, no "mehl:" line), N9-05 if it fits, N9-08 if relevant.
- Wave 2: E4 Rezeptseite Interaktion (N5-02b, N5-03c, N5-04b, N7-03b, landscape bake mode with a quiet hint), E5 global (Z-01, Z-02, Z-03 decided: take it, harmless, Z-04b rules, Z-05 + N9-03 footer, Z-07, Z-08, N9-07, N9-12, N7-07, T-07, T-10, N4-08 verified, N4-09, N8-05, N8-08 merged with Impressum, texture origin note in CONTENT-LICENSE).
- Wave 3: F phone pass (Fable) over everything; then I4 integration + full suite; report.
- Not built (Valentin): textures background change, N4-04, N5-01 (stays), Z-06, N7-01 portrait/N7-02/04/06, N7-03a, N8-03, N8-04, N8-06, N9-01/02/04/06/09, PDF variants B/C.

### E3 Starter + Mehl + PDF done
- 5636584 PDF sheet A for all 150 sheets (DrawingSheet, SheetSchedule, sheetModel, fit script; title = bread/variant name, no "mehl:" line where the variant is the bread name; BR-02 keeps "Vollkornbrot" + mehl field because its variants are flour mixes; 11,9 MB instead of 29 MB) with N9-05 punch mark and N9-08 real mm grid; a3910a2 + 9393ff3 stippled starter jar (N2-01b) on /starter/ and home, lines "gefüttert / verdoppelt / fällt wieder zusammen" follow the film; 34b6694 sieve film (N2-03) at the foot of chapter 01 beside "Wie stark ein Mehl ist …"; 0eed364 Z-04b square cards on /mehl/ only; c4a2261 TEXTE.md; 48267df regression test fix.
- LEFT OUT: N4-05 and the black starter head (condition not met: the 250 px drawing does not fit beside the heading in a band; on /starter/ tag and plate hang over the band edge; would need a PageHero rebuild). Prototype shots .shots/einbau-nacht/e3/proto-n405-*.
- Mistake: 0eed364 staged all of tests/round7.spec.ts incl. E1's unfinished hunks (told E1).
- For I4: baselines pdf-br-01, starter, home (mask + E2); manifest (StarterJar, public/assets/films/, all pdf pages, mehl, starter, index). public/pdf/concrete-print.jpg now unused. scripts/texte-durchsicht.mjs still refers to old PDF tip rows.
- Question for Valentin: BR-05 sheet title is just the variant name, e.g. "Dinkelvollkorn" — ok?
- Copy e3.

### E1 Rezeptseite Bilder done
- beb6d72 shared stipple-film runtime (src/lib/stippleFilm.ts, StippleFilm.astro; lazy dot loading; files in public/assets/films/), 3c06d8f N4-02 dimension sheet in the 4:3 photo frame with "foto folgt" on every loaf with sizes and no loaf photo (BR-02 Hell mit Weizen, also BR-01 Pain de Campagne = BR-01's default variant, BR-03 Bauernbrot, BR-04; Focaccia/Ciabatta keep the frame), 93569a4 N2-02 crumb film in the crumb frame where no crumb photo (not on phones, as today), cbc3eac N2-04 scoring film 200 px under the bake step text on loaves, 6a4ec5e K-4 blueprint paper on step drawings and the carousel (sheet-kraft, ambientCG Paper006 CC0; also on /starter/ feeding steps), 1d9a662 N9-10 winter underline Dec–Feb, 6b7ad41 N9-11 water line + tests/einbau-e1.spec.ts.
- LEFT OUT: N4-03 poster head (would realign the whole head incl. nav on black, tag place, tablet layout; 1–1,5 days; conflicts with the dimension sheet).
- For I4: regression BR-01 first screen + work plan, starter first screen; manifest (films, textures).
- Copy e1.
- E5 got: sheet-kraft licence line, N7-03b (owns MorphNav). Started E4 Rezeptseite Bedienung (Opus).

### E2 Startseite + Equipment done
- 8edf492 N4-01 (loaf in front of the bigger wordmark, the wall gets a loaf-shaped hole that grows while baking; whole loaf on the first phone screen; arrow note on the ear, hidden on phone/tablet portrait/landscape phone), a606e3b N8-07 (about: same words, two columns, last line in handwriting), 04247b6 N8-01b + N8-02 (section "Equipment" /#equipment between recipes and FAQ: black plate with 8 tools to scale, CSS-only selection, data sheet with sizes, text and recipes computed from data; pot and roaster: BR-01–04 + BR-06 "wahlweise" + draft sentence after Valentin's rule; the two FAQ equipment answers end with a link to the wall; half sections), d385082 N4-06 (register entry view: per topic a column with big number, "n fragen", questions with number and a kind square; 4 columns from 1200 px; phones keep the list), db920d7.
- Deviation: questions stay Display 24 px per SPEC §4.6 (draft had body text) → at 1512×860 22 of 23 fit the first screen.
- Questions: Focaccia recipe says "Form (backform ca. 30 × 20 cm)" vs. "normales Backblech" — change the recipe?; oval banneton in no recipe, blade and loaf tin without his sentence ("notiz folgt"); many new draft words (list in its report: Equipment, "8 teile, ein maßstab", field names …); register "n fragen" shows the topic total with a filter set; SPEC §4.6 outdated (I4/F to update).
- For I4: home baselines, manifest (index, starter, recipes with EquipmentFigure, faq-layout test page, chunks). Foreign failures it saw: design M-13 small labels in LoafSheet (E1 N4-02), round5 "foto folgt" (E1).
- Copies e2, e2tools.

### E4 Rezeptseite Bedienung done
- 1735f08 N5-02b schedule segments travel 0,7 s on plan switch (pairing by name, label, kind; ghost bars for dropped segments; checked on all 7 two-plan recipes; reduced motion jumps), 55d5cc5 N5-03c bookmark bar + pencil ticks (sessionStorage per recipe and plan; 44 px targets; hidden in print), 26f7431 N5-04b parts sheet follows the finger 1:1 (touch-action none only on bar and close button), 35c6133 tests, e613ca8 landscape bake mode on touch phones (SHORT_TOUCH_LANDSCAPE_QUERY): one step per page with number, phase, text, "kommt jetzt rein" amounts, notes, carousels; swipe or "← / weiter →"; wake-lock toggle only where supported; no clock; opens at the bookmark and moves it; portrait returns to the same step; quantity and flour variant carried over (also from URL); "zur seite"/Esc closes until portrait; hint "quer halten: backmodus" 10 px mono above the work plan on touch phones only.
- Not tested on a real iPhone/Safari (wake lock, rotation, snap end, hint placement).
- New draft words: "quer halten: backmodus", "zur seite", "weiter", "bildschirm an lassen / bleibt an", "kommt jetzt rein", "dauer …", aria labels; not in export-texts/TEXTE.md yet (I4).
- Privacy: bookmark in sessionStorage → sent to E5 (legal pages).
- For I4: regression br-01 work plan (laptop, mobile), maybe first screen mobile; manifest (recipe pages). Full suite in its copy: 150 red also on plain HEAD (pending baselines/manifest from all E agents), its own 2 fixed.
- Copies e4, e4b, e4h, e4probe.

### E5 Seitenweit done
- 70159ed Z-01 (display 72 px desktop as min(72px, 8.5vw), 44 px phone, leading 0.9), Z-02 (phone: sections 64, page end 80, work plan 17 px), Z-03 smaller (pretty for paragraphs, balance for headings; not in work plan and step carousel, margin notes hang on today's breaks), Z-07 ink links, Z-08 edge bearing (inline script, 0.04em without JS).
- 8de10bb Z-04a/b square cards site-wide (radii.css to 0; this lifts the round-7 rounded-card exception in CLAUDE.md, to tell Valentin), N9-07 selection, T-07 flour paper (footer, home sheet, menu cards, equipment sheet, photos, placeholders, mm paper; not hero; background unchanged), T-10 flour dust on black (parts list head, step label, type plate), N7-07 targets (none under 44 px at 390 on home, /mehl/, recipe, /starter/), N7-03b menu no longer follows/hides on phones; CONTENT-LICENSE texture table (sheet-flour, ink-flour-dust Poly Haven; sheet-kraft ambientCG, all CC0) + today's textures "from a site whose textures may be used" (source name TODO(valentin)).
- ac05f2f Z-05 footer title block (sheet, title, stand; home "blatt Start / blätter 9"; all sheets list) + N9-03 pH scale with mark at 4 (sources: Oshiro et al. 2020 doi:10.12938/bmfh.2019-038 "approximately 4.0"; Sevgili et al. 2023 doi:10.1016/j.crfs.2023.100479 wheat sourdoughs pH 4.05–4.80; no number as text), N9-12 ASCII title block after the doctype and once in the console (line "werkzeug" draft).
- 46b7362 N4-08 three zeros all true (0 cookies, 0 tracking, 0 foreign fonts); storage sentence extended to E4's bookmark (draft). a3ef4f9 N4-09 404 "soll und ist" (V-B photo flattened, dashed target outline; words draft; no animation), N8-08 imprint as title block (verantwortlich/anschrift/kontakt; address only with image; "Eine E-Mail-Adresse folgt" draft; noindex kept). 8376c1f N8-05 per-page link previews (starter type plate, flour bags, recipe photo or loaf). a8c112f tests/e5-seitenweit.spec.ts.
- Left out: nothing (Z-03 in smaller scope).
- For I4: regression laptop+mobile home/starter/br-01 first screen/br-01 work plan, starter feeding list laptop; pdf br-01 (E1 sheet A); manifest. Pre-existing red: design M-13 drawing labels < 10 px on br-01 (E1), durchsicht:144 loaf note tablet (E2). scripts/export-texts.mjs reads only LegalSection in the imprint (5 of 10 lines after N8-08), does not know footer fields, zeros, soll/ist → TEXTE.md not regenerated (I4). Open: /test/transitions/ ships and writes localStorage after a click (zeros still true) → decide whether /test/ ships.
- Copies e5, e5base.
- Started wave 3: F Handy-Durchgang (Fable).

### F Handy-Durchgang done (Fable)
- 96dae55 home on phones: "Erst der Starter" one line at 44 px (was 64 px, two touching lines; F's reading of "Umbruch bei Starter"), starter jar 28 px closer, centred at 767; stage rows min(28px,7vw); "Sauerteig-Toast" one word; equipment: overflow at 360 fixed, 3/3/2, drawing centred, side by side from 600 px; flour shelf five in a row from 540 px. ba53679 starter jar, stage rows, Merkhilfe cell padding 6 px (360 overflow). b9bb210 recipe title min(64px,15.8vw) ("Vollkornbrot" whole at 390), no 48 px dimension gap where no line ever shows (BR-04, Focaccia, Ciabatta), schedule legend ratios. fce1f4f SPEC after the night build-in, §13 Phones.
- Only inside MOBILE_QUERY; desktop 1280/1512 pixel-identical on 13 pages. Shots .shots/einbau-nacht/f/{before,after}.
- Left alone with reasons: dimension sheet left (tag), step boxes left (SPEC §12), variant text spacing (round 12), bake-mode hint, feeding steps single column at 360, about 64 px.
- Open for Valentin: is the one-line 44 px "Erst der Starter" what he meant; recipe titles 61.6 px at 390; Safari ≥ 16 for container queries; no real iPhone.
- For I4: mobile baselines (home, starter first screen, starter feeding list, br-01 first screen, br-01 work plan, pdf br-01), manifest; reds: bugs-k:100/220/242 (unrecorded), design M-13, round5:123, durchsicht:144.
- Copies f, f-distbase, ftools, fsheets, fclips, f-*.log. Started I4.

### I4 Integration done
- 16d8bde dimension-sheet words grow to 10 px on narrow sheets (SPEC §12; M-13 also measured rotated words as 0 px), 075087b assertions follow the night decisions (bugs-k:100/220/242, round5:123, durchsicht:144, round11 ×2, 2402, 2209, 2310, echtheit-2, zwanzig-prozent), 9d41773 archive variants over the new page marked "nicht mehr schaltbar" (2205a/b, 2208a/b, 2402c, 2403a/b/c, 2405b; code and gallery kept) + handy test page draft N7-03a pins its own menu, 432ee0c 12 baselines renewed (each diff tied to N4-01, F, N2-01b, T-10, T-07, N4-02, N5-03c, K-4, N2-04, Z-02/03, sheet A; 3 stable re-runs; 20-basis untouched), 20a976a manifest (hash ignores the N9-12 ASCII title block with build date/commit), 8dbd002 export-texts (imprint title block 12 lines, footer fields, zeros, 404, dimension sheet, films alt, bookmark, bake mode, tool wall, register) → TEXTE.md 1623 texts (440 fertig, 1172 entwurf, 11 TODO), 8764094 base-path: bake-mode concrete texture via --concrete-a (0 warnings).
- Gates on 8764094: build 150 PDFs clean, base path 0 warnings, build:aesthetik, check 0/0/0, prettier, test:content, texte stable, check-links 0 broken, full suite 5786 passed, 0 failed, 1527 skipped, no flaky.
- Open: footer "stand" shows build month → manifest breaks in January (regenerate then); whether /test/ ships; docs/texte-durchsicht.md not regenerated (needs git).
- Copies i4, i4b, i4base, i4-*, i4b-*.

## Small adjustments and answers (Valentin, 2026-12-22, ~21:20, verbatim)

> Kleine Anpassungen:
>
> 1. Einschneiden-Grafik (das detaillierte Bild bei Tag 2 in den Rezepten): gefällt mir da noch nicht, das steht so random rum. Ich finde die Grafik echt cool, weiß aber nicht, wo man sie einsetzen könnte. Möglichkeiten:
>    a) unter den Arbeitsplan, wo noch ein bisschen Platz ist, neben der Überschrift vom Beispiel-Zeitplan;
>    b) die Extra-Grafik weglassen, aber das Einschneiden mit dem Messer vorher in den Laib auf der Startseite integrieren. Das heißt dort eine neue Animation, basierend auf dem aufgehenden Laib, den wir gerade haben, aber davor eben noch mit Schnitt. Keine Ahnung, ob das so sinnvoll ist;
>    c) einfach ganz weglassen, auch okay.
>    Entscheide, was am besten aussieht.
>
> 2. Startseite: Überschrift einen Tick kleiner und den Laib größer. Gerade stört mich, dass man so eine kleine Ecke der 4 hinter dem Laib sieht, aber nicht checkt, dass das von der 4 kommt. Und ein größerer Laib schaut auch nochmal cool aus.
>
> 3. Die Sieb-Grafik unten bei 01 auf der Mehl-Seite steht da auch irgendwie so kontaktlos. Am besten passt sie oben, dort wo das mit den gesiebten Mehlen ist. Vielleicht auch einfach weglassen, wenn du keine Lösung findest, die dich wirklich überzeugt.
>
> 4. Den blauen Strich bei der Hydration am Etikett-Anhänger wegmachen. Der irritiert doch.
>
> Allgemeine kleine Verbesserungen:
>
> 5. Starter-Bild richtig zentrieren (Detail-Shot).
>
> 6. "Meine Empfehlung" beim Plan soll schon hervorgehoben werden, entweder dicker geschrieben oder wieder in Blau.
>
> 7. Starterseite: Der Tag hängt da irgendwie so kontaktlos in der Mitte. Den Tag lieber näher an die Überschrift, dafür die Plakette ein bisschen weiter nach links, am besten über das "gefüttert, verdoppelt, …", oder halt wie es gut ausschaut. Setz mir einfach was Schönes um.

> Antworten auf die offenen Fragen:
>
> - Schriftname "Leonie Handschrift": passt so.
> - Video bei den geschützten Inhalten: passt.
> - Die kleinen Funde aus der Durchsicht der Geschichte: Dass das Repo auch für Bewerbungen gedacht ist, passt. Die anderen Sachen würde ich rausmachen, falls das geht. Wenn es nicht geht, ist das auch nicht schlimm, mir ist das nicht peinlich. In erster Linie ist das ein privates Projekt.
> - Alle Test-Schalter (?transition usw.) und die Testseiten unter /test/ vor dem Livegang ausbauen. Ganz wichtig.
> - Ausnahme für runde Karten in CLAUDE.md: streichen.
> - "Erst der Starter" am Handy in einer Zeile: passt.
> - Rezepttitel am Handy etwas kleiner: passt. Die Namen werden mit den Texten aber nochmal geändert, dann müssen wir alles nochmal auf Umbrüche usw. prüfen.
> - Fragen-Register: Schriftgröße so lassen.
>
> Fütterung:
> - Merkhilfe "nächster Morgen, 1:5:5, 10–16 h": stimmt so. Man kann auch nur am Tag vor dem Backen füttern, dann mit höherem Verhältnis.
> - Typenschild, Feld "fütterung": ändern in "vor dem backen, sonst alle 5–7 tage", als Entwurf.
> - Die FAQ-Antworten kommen eh nochmal gesondert mit den Texten.
>
> Focaccia: Ich backe sie tatsächlich im Topf. Man kann sie aber auch in einer Backform oder auf dem Blech machen. Nenn die Optionen, im Rezept und beim Equipment, als Entwurf.
>
> PDF-Titel:
> - Toast: "Dinkelvollkorn Toast" oder so, also mit dem Wort Toast.
> - Vollkornbrot: passt so.
>
> Modell und Agenten: Gerne wieder Fable verwenden, wo es besser ist als Opus, nicht geizen. Die nächste halbe Stunde bis zu 10 Agenten, danach bis zu 6.

### Plan (orchestrator)
- CLAUDE.md: rounded-card exception struck; new model/agent line. Later: re-check all line breaks when Valentin's new recipe names come with the texts.
- Agents (round "A" = Anpassungen): A1 home loaf bigger + heading smaller + scoring decision a/b/c (Fable), A2 sieve on /mehl/ (Fable), A3 starter page: detail shot centred, tag near heading, plaque, type-plate field text (Fable), A4 recipe: hydration line removed, "Meine Empfehlung" highlighted, Focaccia options (recipe + equipment), Toast PDF title (Opus), A5 remove all test switches and /test/ pages (Opus), A6 history findings: clean in HEAD, plan a history rewrite (Opus). Then integration I5 and report.

## Decisions on the second authenticity round (Valentin, 2026-12-22, ~21:28, verbatim)

> Entscheidungen zur zweiten Echtheits-Runde, bitte einbauen:
>
> - F4a übernehmen.
> - F5a übernehmen.
> - F-E4b übernehmen.
> - F-Staub b (ein Teil treibt langsam) nehmen. Auf jeden Fall auf der Mehl-Seite, aber auf Starter- und Rezeptseiten passt es auch gut. Ich sehe auf der Testseite zwar die Bewegung nicht, aber es hört sich ganz cool an. Prüf bitte, ob die Bewegung wirklich sichtbar ist.
> - Nein, bleibt wie heute: F1, F2, F3, F6, F7, F8, F9, F10, F11, F12.

- Plan: one Fable agent "EC" (build-in of F4a cast-iron black surface, F5a blind emboss of the mark, F-E4b weakened shifted grid, F-Staub b on /mehl/, /starter/, recipe pages with motion made truly visible), started as soon as a slot is free (cap 6 after 21:50); avoids A1–A4 files until they are done. CLAUDE.md: emboss now also allowed for F5a.

### A6 done
- 3aa97c9 quota talk, ac1b751 colloquial words ("20 % besser", quotes marked "sinngemäß"), fc0a1e3 neutral test persona, a42fae0 repo-relative paths. Remaining in CLAUDE.md, progress.md, docs/koordination.md, src/aesthetik/nacht/* and tests/nacht-zwanzig-prozent.spec.ts: listed by A6; the history rewrite would clean them too.
- History rewrite: feasible without force-push (no finding in or before c4c0847 = origin/main, origin/build/overnight). fast-export | filter | fast-import, ~1 min for 938 commits; build and check pass on the result; all hashes after commit 6 change (hash references in files rewritten, map old→new written); all local branches/tags/stash rewritten. Runbook $TMPDIR/a6-runbook.md with bundle backup and rollback. Not run: needs Valentin's go and `git ls-remote origin` (no GitHub credentials in the sandbox). Extra finding: author address is the uni mail on all commits (Valentin said earlier the uni mail may stay).
- Copies a6-clone, a6-mirror.git, a6-rewritten*.git, a6-build, a6-*.txt.
- Started EC (Fable).

### A4 done
- 19ce974 N9-11 water line removed from BakersFields (test inverted), 3776e79 "Meine Empfehlung" bolder in ink (double-stroked look, ~7:1) instead of blue: blue on concrete measured ~3.8:1 < AA 4.5 and the note shows permanently on phones (assumption, tell Valentin; blue variant shots plan-*-after.png), 9fd08e1 Focaccia draft "topf, backform ca. 30 × 20 cm oder blech" + tool wall: pot/roaster list BR-06 normally, "wahlweise" removed, draft sentence "Auch die Focaccia backe ich im Topf. Sie geht aber genauso in einer Backform oder auf dem Blech." (PDF footer two lines, fits), 629d692 Toast PDF titles "Dinkelvollkorn Toast"/"Weizenvollkorn Toast" (Buttertoast unchanged; no hyphen as Valentin wrote) + tests/anpassung-a4.spec.ts.
- For I5: scripts/export-texts.mjs drop TOOL_WALL.optional (toolWord('optional'), ~599–603), then npm run texte; baselines: bakers fields, plan note phone, BR-06 parts list, tool wall sheet pot/roaster, toast PDF. recipe.spec:718 digit roll fails on mobile also before A4 (check). Shots .shots/anpassungen/a4/. Copies a4, a4base.

### A5 done
- 08d4a6b (51 files): all 14 src/pages/test/* deleted (assumption: deleted, not moved to a test-only build; their checks now run on real pages), ?transition / localStorage ph4-transition removed (pageVariants.ts deleted, pageWipe keeps the blue wipe), FaqItem test widths removed, robots/sitemap/check-links/serve-dist/shoot no longer know /test/, deploy workflow only removes grade-sprite.jpg, loafBox.ts moved to tests/. Kept as real features: sessionStorage row memory + bookmark, URL params variante/plan/menge/mehl; ?stil/?thema only in the PH4_AESTHETIK build. New tests/anpassung-a5.spec.ts (no /test/, no transition switch, no localStorage, only the four params). Specs moved to real pages: loaf, reveal, starter-jar, schedule, morphnav, focus, objektkarte; transition-variants.spec deleted.
- Full suite aborted (machine load); touched specs 1761 green. For I5: manifest (pageVariants gone), accessibility.spec:17 30 s timeout too tight under load (27.8 s alone), comment "/test/logo" in index.astro:301 after A1, unused public/assets/dither-*.png left. Copies a5, a5-*.log.

### A2 done (Fable)
- ad22791: sieve film out of the foot of chapter 01 (small print alone again); ≥1200 px over the "fein gesiebt" column of the grain graphic (148 px, centred, head not taller); <1024 px it is the head picture right of "MEHL" (768: 190 px, phone 96 px, head ~10 px taller); 1024–1199 not shown/loaded (narrow upright grain graphic, no room). Assumptions: no film 1024–1199; draft words "bleibt im sieb"/"fällt durch" dropped; at very low windows (1512×600) film reaches the height of the menu pill (no overlap). Open for Valentin: 148 px instead of 220 on desktop ok?
- tests/anpassung-a2.spec.ts, round8 small-print check back to pre-N2-03. export-texts/TEXTE.md own lines only (A3's "fütterung" line still uncommitted in export-texts). No baselines. accessibility.spec all-routes 30 s timeout (load). Shots .shots/anpassungen/a2/. Copy a2.

### A1 done (Fable)
- ab6089b home: loaf ~20 % bigger, wordmark ~8 % smaller on laptop/desktop/phone sideways (loafX 0.94 / loafY 0.36 / loafWidth 1.12; 1512×860: type 621 instead of 673 px, loaf 696 instead of 572 px); the small block of the 4 now fully behind the loaf (also behind the raw dough), stem and wing read clearly; pH4 note moved to the stem of the 4; phones/tablet portrait unchanged (loaf already fills the width). 1280×620: loaf note over the stem as before.
- 3bcd92f scoring film: decision a) — right in the heading line of "Beispiel-Zeitplan", 220 px, over the bar end where "einschneiden, ab in den ofen" is written (phone 112 px); removed from the bake step. b) mocked only: existing film does not fit the home loaf view, black tool crosses the ear note, delays oven spring 2–3 s → not calm. c) not needed.
- For I5: export-texts SCORING_FILM_LABEL now in src/pages/rezepte/[slug].astro (replace workPlanSource by recipePage, new row title), SPEC §4 points 2/3 and §5 line 122, baselines home laptop, br-01 work plan laptop + mobile, manifest. Shots .shots/anpassungen/a1/{vorher,nachher,proto}. Copies a1, a1-*.log.

### A3 done (Fable)
- 7247e6f starter head: tag right after "STARTER" (13 px), subtitle as wide as the title (5 lines), jar 28 px up into its film frame, plate's left edge on the line of "GEFÜTTERT / VERDOPPELT / FÄLLT" from 1024 px (very tall windows: 30–80 px right of the line); phones/tablet unchanged. bd00893 plate field "fütterung" = "vor dem backen, / sonst alle 5–7 tage" (draft, 16 px two lines); the 1:1:1 ratio is no longer on the plate (prop removed; still in the feeding list) → ask Valentin.
- fecb1a4 (photo shown 1.2 % larger from the lower-left corner to centre the starter) reverted by the orchestrator in bae5874: it crops 17 px and breaks Valentin's standing rule "photos whole, never cropped"; effect only 2–3 px. In the file itself the jar sits left of centre (more steel on the right) → real centring needs Valentin's own crop; asked.
- For I5: tests/objektkarte.spec.ts starter tag test (patch $scratchpad/a3-objektkarte-spec.patch, against ed98de4), STARTER_TAG_SPOT comment in src/lib/objectTagPlacements.ts, baseline starter laptop, manifest, /og/starter.jpg (plate). nacht-* specs red in the normal build: check. Shots .shots/anpassungen/a3/. Copies a3, a3-logs, a3-*.

### EC done (Fable)
- 02819d3 F-E4b: millimetre-paper grids and the tag shifted, 2.5 %/5 % ink (PDFs unchanged). 528412b F4a: cast iron (Metal046B CC0, ink-iron.avif/webp) on the black equipment plate on home (only large black field; T-10 not there), licence line. 78c03ae F5a: colourless "PH4" emboss bottom right in the last row of every recipe parts list (76 px room; long names wrap before it; not in print/forced colours; smoke allows this one text-shadow). b963d3f F-Staub b: dust on the concrete behind all sheets on /mehl/, /starter/, recipe pages (not home/legal); lying part scrolls with the wall, two drifting layers fixed in the viewport sway 6–8 px/s (test page had ~0.26 px/s, why Valentin saw nothing); translate only, build-time SVG tiles, no JS; reduced motion still. 33a5a76 tests/anpassung-ec.spec.ts.
- Assumptions: drift runs continuously (inherent in "treibt"; exception to "no loops"); new tokens --dur-flour, --ease-sway; lying dust ~30 % thinner than on the test page.
- Open for Valentin: cast iron place ok; emboss only in parts lists; dust also drifts through the free-standing grain drawing on /mehl/.
- For I5: manifest (new textures/SVGs/CSS), TEXTE.md stale (A4 lines). Shots .shots/anpassungen/ec/. Copies ec, ec-*, old-*.png, dbg.mjs, crop-tmp.mjs.
- Started I5 integration.

## Answers and corrections (Valentin, 2026-12-22, late evening, verbatim)

> Antworten und Korrekturen:
>
> 1. Starter-Bild zentrieren: Ich meine das Foto. Du darfst es dafür auch zuschneiden.
>
> 2. Typenschild:
>    - 1:1:1 soll zurück aufs Schild.
>    - "vor dem backen, sonst alle 5–7 tage" ist für das Schild zu groß. Nimm nur "5–7 tage".
>    - Das Schild ist jetzt zu weit links, und oben wirkt alles sehr eng.
>
> 3. Gusseisen (F4a): Und die anderen schwarzen Flächen? Auch kleinere, vielleicht sogar bei den großen Überschriften, falls das geht. Ich würde die Textur gerne öfter sehen. Mach dazu mal einen Plan.
>
> 4. Prägung in der Zutatenliste: passt.
>
> 5. Mehlstaub: So nicht. Der bewegt sich ja beim Scrollen mit. Das will ich nicht. Er soll fest auf dem Hintergrund bleiben.
>
> 6. Sieb: Größer wäre cooler, aber einen größeren Kopf will ich nicht. Passt so.
>
> 7. "Meine Empfehlung" dicker: passt.
>
> 8. Einschneiden neben der Überschrift "Beispiel-Zeitplan": passt.
>
> 9. Geschichte umschreiben: alles klar, machen wir, wenn kein Agent mehr läuft.

### Plan (orchestrator)
- B1 (Fable) starter: photo centred, cropping allowed (via CSS on the delivered file, the file stays; exception to the uncropped-photo rule for this photo), plate: 1:1:1 back, field "fütterung" = "5–7 tage" (draft), plate less far left, more air at the top.
- B2 (Fable) cast-iron plan: all black surfaces incl. small ones and possibly the big headings; proposals with shots on a test page under /aesthetik/, no real-site change.
- B3 (Fable) dust: the drifting layers stay fixed on the background (scroll with the wall); drift itself kept slow (to confirm with Valentin).
- I5 keeps running; a short I6 renews what B1/B3 change. Then the history rewrite (A6 runbook) when no agent runs; needs `git ls-remote origin` from Valentin.

## Text revision (Valentin, 2026-12-22, night, verbatim)

> Text-Überarbeitung. Im Anhang ist ph4-texte-gesamtstand.md, das Ergebnis meines Text-Durchgangs. Bitte umsetzen: die Aufträge aus Teil 2 und die Texte aus Teil 4, 5 und 6. Die Regeln für die Texte stehen im Dokument.
>
> Wichtig: Das Dokument beruht auf dem Build ce824a3. Seitdem ist viel eingebaut worden. Deshalb:
> - Was im Dokument als "(geändert)" markiert ist oder in Teil 4 steht, gilt.
> - Bei allem anderen gewinnt der heutige Stand der Seite. Teil 7 ("nicht angeschaut") darf nichts zurückdrehen, was seit dem Build geändert wurde, z. B. "lagerung", die Mailadresse oder das Typenschild.
> - FAQ: Die Seite hat inzwischen 23 Fragen, das Dokument 21. Ordne die Texte über den Fragetext zu, nicht über die Nummer. "Lieblingsbrot" und "Discard" bleiben.
> - PDF: Teil 6 beschreibt noch das alte Blatt. Übertrag die Texte sinngemäß auf das Zeichnungsblatt A.
> - Datenschutz: Die drei Nullen und die rechtlichen Ergänzungen von heute bleiben. Bring den Text aus dem Dokument damit in Einklang.
> - Equipment: Das steht jetzt als Werkzeugwand auf der Startseite. Bring die Equipment-Frage aus dem Dokument damit in Einklang.
> - Neue Namen (Halbvollkornbrot, Weizenroggenbrot): Sie sind länger als die alten. Danach alles nochmal auf Umbrüche prüfen, vor allem am Handy.
>
> Antworten auf die offenen Fragen aus Teil 1:
> 1. Toast mit Dinkelvollkorn: Die kürzere Zeit kommt als Handnotiz dazu.
> 2. Gesamtdauer: kein Zusatz "ab der Autolyse", das ist sonst zu viel Text.
> 3. Raumtemperatur: 22 °C stimmt. Wo genau, entscheidest du, vielleicht auch als Handnotiz, falls das geht.
> 4. Maße für Focaccia und Ciabatta: kommen noch.
> 5. Tipps in den PDFs von Toast, Focaccia und Ciabatta: Schreib selbst etwas, ich überprüfe nur noch. Als Entwurf.
> 6. Mailadresse: ist erledigt.
> 7. "weizig" bei "Dunkel mit Weizen" auf der Mehl-Seite: auch raus, und eine Alternative finden. Als Entwurf.
>
> Bäcker-Agent: Bitte die Fragen aus Teil 3 prüfen lassen. Zusätzlich:
> - Toast über Nacht: Ist es sinnvoller, den Toast direkt in den Kühlschrank zu stellen und morgens aufgehen zu lassen, oder ihn abends angehen zu lassen, dann in den Kühlschrank zu stellen und morgens zu backen? Ich habe das zweite schon gemacht, da ist der Teig etwas eingefallen, ich hatte ihn aber auch zu lange gehen lassen.
> - Ciabatta: Ich stelle es zur Stockgare nicht warm.
>
> Neue Grafiken (Saatenkruste, Fingerprobe): Vorher nachlesen, wie man es wirklich macht, vor allem die Fingerprobe.
>
> Am Ende will ich einen Bericht: was eingebaut ist, wo du vom Dokument abgewichen bist und was der Bäcker-Agent sagt.

- Document: incoming/ph4-texte-gesamtstand.md (git-ignored, 1795 lines; same as ~/Downloads copy). Never commit it.
### Plan (orchestrator)
- K Bäcker (Fable, report only): part 3 + toast overnight + ciabatta not warm.
- T1 Rezepte (Opus): part 4 (7 recipes, plans, schedules, notes, tags), renames BR-02 Halbvollkornbrot / BR-03 Weizenroggenbrot everywhere (slugs too: site not live), part 2 words (Küchenmaschine, Gärkorb, Raumtemperatur), times rule, Toast-Dinkel hand note, 22 °C note.
- Later when slots free: T2 other texts (part 5: home incl. FAQ by question text + equipment question vs. tool wall, starter, mehl incl. "weizig", 404, privacy in line with the zeros, aria), G graphics (Fable: seed crust, finger test, research first), T3 PDF part 6 onto sheet A + own tips for toast/focaccia/ciabatta (drafts), then consistency pass + line-break check (phones) + integration + report.

## History rewrite go (Valentin, 2026-12-22, night, verbatim)

> Hier die Ausgabe von git ls-remote origin:
>
> c4c0847faf5750c81f79701bc9a56a059aa89771	HEAD
> c4c0847faf5750c81f79701bc9a56a059aa89771	refs/heads/build/overnight
> c4c0847faf5750c81f79701bc9a56a059aa89771	refs/heads/main
>
> Dort liegt nur c4c0847. Du darfst die Geschichte umschreiben, sobald kein Agent mehr läuft. Mach vorher die Sicherung aus deiner Anleitung.

- Plan: run A6's runbook ($TMPDIR/a6-runbook.md) after the text round, when no agent runs; bundle backup first; re-run the pattern scan on the then-current HEAD (new commits since A6).

### I5 done
- 0386f50 export-texts (TOOL_WALL.optional out, scoring film label from rezepte/[slug].astro) → TEXTE.md 1622 texts (`npm run texte` reads dist/: only in a copy with a fresh build), d59d0d4 SPEC (A1, A2, A3, A4, EC incl. continuous-drift exception, no /test/, domain + mail), f496221 comments, ca207dc tests (objektkarte starter tag, anpassung-a3 photo whole, anpassung-a1 timing, aesthetik-2310 schedule back in view, accessibility test.slow), 88b1a42 fix: flour-dust tiles produced 3 build warnings / would break under /ph4/ → URLs with base path as CSS variables (B3 took it over). The gate grep was case-sensitive and missed "[WARN]" → use `grep -iE` (briefs updated). 86badc4 baselines (home laptop A1; starter laptop A3+EC; br-01 work plan laptop+mobile A1+EC; regression runs reduced motion with animations paused), 2045663 manifest.
- Gates: build 150 PDFs 0 warnings, /ph4/ and domain builds 0 warnings, build:aesthetik, check 0/0/0, prettier, test:content, texte, check-links 0. Full suite 5772 passed, 1 failed (nacht-handy:152 desktop-reduced timeout under load, 6/6 alone), 1594 skipped.
- After B1/B3: TEXTE.md, starter + dust baselines, manifest, full suite. Open: unused public/assets/dither-*.png. Copies i5, i5b, i5-*.log, i5b-*.log.
- Started T2 (other page texts).

### B3 done (Fable)
- 5d37bb6: drifting layers were position: fixed (stayed while the wall scrolled); now page-long layers in the same container as the lying dust, scroll with the concrete; slow drift kept relative to the wall (3–8 px/s). Translate only, no JS, reduced motion still, no dust in print/forced colours. Proof: 300 px scroll → 0 changed pixels on /mehl/ at six widths, /starter/, recipe (shots .shots/anpassungen/b3/). Scroll frame time unchanged (median 16.7 ms). Switch prepared: tokens.css `--flour-drift: paused` stills it fully (assumption "fest" = scrolls with the wall, drift stays; ask Valentin). Manifest changes; no baselines. SPEC §7 updated by the orchestrator. Copies b3, b3-dist-before, b3-scripts.
- Started G (Fable): seed-crust and finger-test drawings.

### K Bäcker-Prüfung 2 done (Fable, report only)
- 7080d3c docs/baecker-pruefung-2.md. Verdicts: Focaccia one day stimmt; overnight stimmt mit Einschränkung (cold cast-iron pot: morning may take 2–3 h); bake hints 0.5×/0.75× stimmt, 1.5× rather "10–15 min länger" + "größerer topf", 2× ÄNDERN (2× = 2 loaves baked one after another, each as long as 1×; draft "backzeit pro laib wie bei 1×. der zweite laib wartet im kühlschrank."); banneton effect right, reason not quite (draft: absorbs moisture); protein → fluffier stimmt; starter 2–3 h to peak at 26–28 °C is the fast edge (King Arthur 4–6 h); Halbvollkornbrot not in the Leitsätze but honest, Weizenroggenbrot follows the logic (officially Weizenmischbrot); BR-03 variant "Mischbrot" legally means 50/50 → draft "Hell mit Roggen"; flouring the hot pot his way; total durations within ½ h except toast overnight; soaker fine; focaccia in the pot 25–30 min is the lower edge (draft doneness cue); toast overnight: shape and straight into the fridge (Perfect Loaf), fridge time "8–12 h" does not fit the flow (14–16 h actual) → draft "12–16 h", total "ca. 25 h"; ciabatta at 22 °C without warmth fits, rather 6 h, cue draft.
- None of this is built in (times/amounts are Valentin's): goes to Valentin as questions in the final report.

## Answers on docs/zukunft.md and the synthesis sketches (Valentin, 2026-12-22, night, verbatim)

> Zum Zukunft-Dokument (docs/zukunft.md), meine Antworten:
>
> 1. Drittes Foto: nicht unbedingt nötig.
> 2. Jedes Rezept mit beiden Plänen ("über Nacht" und "an einem Tag"): keine Pflicht, wäre aber cool.
> 3. Eine vorhandene Brot-Zeichnung für ein neues Brot leihen: nein, das finde ich nicht gut.
> 4. Die Seite wählt die Anleitungsgrafiken selbst, wenn die passenden Wörter im Schritt stehen: ja.
> 5. Ein neues Rezept läuft erst als unsichtbare Vorschau, bis ich es freigebe: ja.
>
> Die Synthese-Skizzen von Agent 34: Davon nehmen wir nichts.
>
> Start des Umbaus: nach dem Livegang.
>
> "Ohne Deckel immer 220 °C" und "Backzeit-Hinweis nur bei Laiben im Topf" sind keine festen Regeln für neue Rezepte.

- Recorded in docs/zukunft.md ("Antworten von Valentin") and docs/aesthetik/34-synthese.md (decision: nothing taken). The rebuild (zukunft proposals 1–8) starts after go-live; nothing started now.

### T2 done (Opus), starter word pending
- 99da09c FAQ answers mapped by question text (all 21 of the document word for word; Lieblingsbrot, Discard unchanged), question now "Wie oft backe ich?" (anchor #frage-wie-oft-backe-ich), "Mehl-Seite" link in the fluffier answer (new `[Wörter](/adresse/)` syntax in answerBlocks.ts/FaqItem), equipment question: no text, only the link to the tool wall (schema allows an empty answer only there), "Küchenmaschine" on the tool wall, jar alt "Glas mit Starter, der aufgeht und wieder zusammenfällt." ab20fee home lead, flour block sentence, /mehl/ texts (protein sentence, chapter half-sentences, transitions, T65 row, small print, "im schrank", count sentence), sieve alt.
- Deviations: privacy keeps the heading "Cookies, Tracking und Schriften" + the fonts sentence (third zero; video sentence refers to it); equipment answer = link only (the drawing is the tool wall now); draft marks removed where Valentin rewrote the text himself (feeding paragraph, Gärkorb section) — ask whether all marks on his document texts go; 404/privacy otherwise already matched.
- "weizig" done by T1 in the recipe file (check draft mark). Pending: "Zimmertemperatur" → "Raumtemperatur" in src/content/starter/st-00-starter.md after B1. For integration: export-texts hardcodes old texts (lead, jar, flour block, /mehl/ 848–992, FAQ link syntax); baselines home + /mehl/; round7:242 expects "größerer gärkorb" (T1's 7bc65eb). Copies t2, t2fix (keep t2).

### B2 Gusseisen-Plan done (Fable, test page only)
- b4795ea: /aesthetik/nacht/gusseisen/ (order 12; real pages in frames at 1512 and 390, each proposal switchable, "meine empfehlung"/"alle"/"keiner", dust-on-iron switch), docs/aesthetik/nacht/gusseisen.md, tests/nacht-gusseisen.spec.ts. Rule: black that is an object (plate, plate sign, tile, head, bar) becomes cast iron; black that is print stays ink (exception: the pH4 wordmark); T-10 dust stays on the iron; under ~40 px no texture.
- Ranking: G-1 starter type plate (recommended), G-2 pH4 on home (recommended; darkened 40 %), G-3 /mehl/ tiles 01–03 (recommended), G-4 heads (parts list, feeding, Merkhilfe, bake mode) + step-drawing labels (recommended), G-5 controls (phone parts bar, sheet head, "weiter", question-mark field: possible), G-6 page titles + 404 (rather not), G-7 section headings (no: gimmick), G-8 fridge in the schedule (no). Headings via background-clip: text work technically (contrast ~7.0:1) but only pH4 looks good.
- Recommendation: build G-1–G-4, keep dust on the iron (surfaces.css + index.astro; iron tile 88 kB then loads on starter, mehl, recipes; baselines start/starter/mehl/recipe). Questions to Valentin: G-1–G-4 yes/no each; G-5 all / bar + "weiter" / none; G-6 anyway?; dust on iron or iron only.

### B1 done (Fable)
- 463470e photo: the rim was already centred in the file (circle at 700,699 of 1400); the starter sits 24 px left, 14 px low (camera tilt). Frame now shows the 1200 px square around the starter (zoom 1.167; rim runs out of the frame on all four sides; "whole jar + starter centred" would leave 8/18 px uneven steel). CSS only (PHOTO_CUT in starter.astro, exception noted in a comment; file untouched); DetailPhoto gets optional `widths` (starter 480/960/1400). Overlay proof .shots/anpassungen/b1/nachher-foto-overlay-*.png, variants foto-varianten.png.
- a7d0700 plate: ratio prop back (TypePlate + 3 callers + starter.astro); field "fütterung" one line "1:1:1 | 5–7 TAGE" (engraved divider, 20 px, plate stays 316 × 224 with four fields; "5–7 tage" draft). Assumption: both values share one field.
- 863f3e5 head: plate back at the right end (right edge on the end of the rhythm rows, top on the tag card top); tag 24 px after the heading, at least 424 px from the left (59 px at 1512×860, 84 px at 1280×800); subtitle 4 lines again; A3's 28 px jar lift removed. 1024–1259: plate right, no tag (as before A3); tablet/phone layout unchanged.
- Tests: anpassung-b1.spec.ts new, starter-schild, anpassung-a3 adapted. For integration: regression starter laptop, manifest (photo widths, CSS, og/starter.jpg), export-texts FEEDING patch $scratchpad/b1-export-texts.patch, STARTER_TAG_SPOT comment ("24 px and more"). Open for Valentin: tighter crop with the rim cut ok?; "1:1:1 | 5–7 TAGE" in one field ok?; tag gap up to 84 px on smaller windows ok? Copies b1, b1x, b1-*.log.
- Orchestrator: "Zimmertemperatur" → "Raumtemperatur" in st-00-starter.md (T2's pending word).

## Tool wall texts (Valentin, 2026-12-23, ~00:00, verbatim)

> Texte für die Werkzeugwand, bitte einbauen:
> - Klinge: "Das ist ein klassisches Bäckermesser, eine Rasierklinge an einem Stab. Damit schneide ich den Teig kurz vor dem Backen ein, damit das Brot im Ofen genau an dieser Stelle aufreißt."
> - Die "Brotbackform" ist eher meine Toastform, ich verwende sie nur dafür. Bitte so nennen. Text: "Das ist meine Toastform. Der Deckel hält den Teig beim Backen in Form, deshalb wird der Toast auf allen Seiten gerade und schön eckig."
> - Gärkorb oval: "Den ovalen Gärkorb nehme ich vor allem für den länglichen Bräter, weil er dem Laib gleich die passende Form gibt. Er ist etwas kleiner als der runde und passt deshalb gut zur 0,75-fachen Menge."
> - Ich habe mir noch einen größeren ovalen Gärkorb gekauft. Die Maße reiche ich nach.

- Built by the orchestrator: TOOL_WORDS (his own words, no draft mark) in src/content/tools.ts, shown after the FAQ words and before the draft notes; the tin is "Städter Toastform mit Deckel" (FAQ equipment list); tests tool-wall (+ words test), nacht-equipment. Gates in copy "wall": build clean, check 0/0/0, tool-wall 19/19. The larger oval banneton: not added until the measures come (needs a drawing at scale). "gebraucht in" of the oval basket stays as computed (no recipe names it in a step).

### T1 done (Opus)
- 7bc65eb bake-time hints + 1.5× basket line, 6365eb3 schema/work plan/title breaks, e891de9 BR-01–07 with renames (br-02-halbvollkornbrot, br-03-weizenroggenbrot; links, PDF/OG names, tests), 093a521 specs. Work plan and schedule show the same times; all plans start the evening before with feeding; column "nr." instead of "ag"; "bei etwa 22 °C" as a small hand note under the bulk duration (BR-01–04, 06, 07, both plans; not toast); toast Dinkelvollkorn hand note "mit dinkelvollkorn sind es eher 2,5–3,5 h." (draft); crumb captions; "2 Ciabattas"; "größerer gärkorb, größerer topf"; word rules in recipes + drawing 09; "weizig" → "Dunkle Krume und ein kräftiger, voller Geschmack." (draft).
- Deviations: 22 °C under the duration, not a margin note, "in der küche" dropped (narrow column); BR-04 one hand-grip only in the schedule; schedule clock times chosen (day plans start 21:00 the evening before, night 11 h / ciabatta 9.5 h, toast fridge drawn 12 h); BR-02 "10–15 g Wasser" gone as in the document (2 tests skipped with comment); new bulk drawings with targets (BR-03 +40 %, focaccia +40 %/+70 %); ciabatta one piece without "Nicht teilen"; focaccia drawing still shows a tin though the text says pot (TODO); toast rise "1–2 cm"; PDF lines only kept correct (part 6 for T3); soft hyphens "HALBVOLL-/KORNBROT", "WEIZEN-/ROGGENBROT"; photo file vollkornbrot-krume.jpg kept; BR-08 untouched; bake mode does not show the hand note under the duration.
- Open: longer names → two-line title on desktop, tag below, left column taller than the photo: above-the-fold BR-03 1280×800 parts head 805 > 800; einbau-e1:21 BR-02 head jumps 10 px (1280) when switching to the photo variant → design task (U). Leftover old words: src/aesthetik/* (archive), tokens.css comment, docs/SPEC.md names. Questions for Valentin: Dinkel note wording, "weizig" replacement, focaccia drawing with pot, schedule clock times. Baselines: recipe-br-01*, pdf-br-01*, manifest. Copy t1.
- Started T3 (PDF) and U (Fable: recipe head + line breaks). G told: T1 is in; focaccia pot drawing.

## Answers (Valentin, 2026-12-23, ~00:30, verbatim)

> Antworten auf die offenen Fragen:
>
> BÄCKER-PRÜFUNG
> - Backzeit bei 2×: deinen Entwurf übernehmen ("backzeit pro laib wie bei 1×. der zweite laib wartet im kühlschrank.").
> - Bei 1,5×: "10–15 min länger" passt.
> - Focaccia im Topf: passt, mit dem Zeichen, woran man erkennt, dass sie fertig ist.
> - Ciabatta bei 22 °C: 6 h passt auch.
> - Starter im Ofen mit Licht bei 26–28 °C: "2–4 h" statt "2–3 h".
> - Toast über Nacht: Mein Gedanke war, dass Toast nicht mehr so lange braucht, den will man ja in der Regel nicht so sauer. Ich mache den Teig über Nacht auch meistens erst abends. Pass den Zeitplan so an, dass er näher an die 8–12 h im Kühlschrank kommt, also Teig abends machen.
> - BR-03: Der Variantenname "Mischbrot" bleibt.
>
> TEXTE
> - Die Entwurfsmarken bei allen Texten aus meinem Dokument können weg.
> - Starterseite, Bildunterschrift am Mikroskop-Bild: kürzen zu "der starter unter dem mikroskop".
> - Ovaler Gärkorb: Den kann man genauso wie den runden nehmen. Er soll bei den Rezepten auftauchen wie der runde.
>
> STARTERSEITE
> - Foto-Ausschnitt: passt.
> - Abstand des Anhängers: passt.
> - Typenschild: Bei "1:1:1 | 5–7 TAGE" checkt man nicht, dass man das alle 5–7 Tage macht. Es darf eine Zeile dazukommen: "fütterung: 1:1:1" und "rhythmus: alle 5–7 tage".
>
> MEHLSTAUB
> - Ganz still, kein Treiben mehr.
>
> GUSSEISEN
> - Ja: G-1, G-2, G-3, G-4, G-5, G-6.
> - Nein: G-7, G-8.
>
> - Der Mehlstaub bleibt auch auf dem Eisen liegen.

### Plan (orchestrator)
- Orchestrator: dust still (`--flour-drift: paused`), SPEC + test.
- T4 (Opus): baker changes (2× and 1.5× bake hints, focaccia doneness cue, ciabatta 6 h, starter "2–4 h", toast overnight plan: dough in the evening, fridge closer to 8–12 h), draft marks off for all texts from his document, microscope caption, oval basket listed like the round one on the tool wall.
- EI (Fable): cast iron G-1–G-6 (dust stays on the iron) + type plate fifth row ("fütterung: 1:1:1", "rhythmus: alle 5–7 tage").

## Answers (Valentin, 2026-12-23, ~00:45, verbatim)

> Antworten:
> - Handnotiz "mit dinkelvollkorn sind es eher 2,5–3,5 h.": passt.
> - "Dunkle Krume und ein kräftiger, voller Geschmack." als Ersatz für "weizig": passt.
> - Die Uhrzeiten im Beispiel-Zeitplan schaue ich mir an, wenn alles fertig ist.
> - Titel am Desktop: Der Umbruch "HALBVOLL-/KORNBROT" liest sich unglücklich. Wenn getrennt werden muss, dann "HALB-/VOLLKORNBROT".

- Sent to U (title break HALB-/VOLLKORNBROT) and T4 (both drafts confirmed: marks off; clock times untouched except the toast restructure).
- Orchestrator: dust still (tokens.css --flour-drift: paused), test 'all dust lies still', SPEC; copy still: build clean, anpassung-ec 39/39. Started T4 (Opus) and EI (Fable).

## Privacy page (Valentin, 2026-12-23, ~01:00, verbatim)

> Datenschutzseite: Ich will dort nur das Allernötigste. Kürz sie auf die Pflichtangaben nach Art. 13 DSGVO, je Punkt ein kurzer Absatz in einfachen Sätzen: Verantwortlicher mit Mailadresse, was beim Aufruf verarbeitet wird und wozu (GitHub Pages, IP-Adresse), Rechtsgrundlage, Empfänger und USA, Speicherdauer, Rechte der Besucher mit Beschwerderecht. Dazu ein Satz, was die Seite im Browser ablegt. Die Sätze zu Schriften und Video können raus. Zeig mir danach den ganzen Text.
>
> Datenschutzseite: Der Text passt so, die Entwurfsmarken können weg. Die drei Nullen bleiben.
>
> Streich den Absatz "Links" und die Sätze zu Schriften und Video im Absatz "Cookies, Tracking und Schriften". Der Teil zum Browser-Speicher bleibt.

- Read as: keep today's text (it already covers the Art. 13 points), remove all draft marks (also under the third zero), keep the three zeros, strike "Links" and the fonts and video sentences; heading "Cookies und Tracking". Done by the orchestrator (T4 told to keep off the file). Copy ds: build clean, check 0/0/0, legal-pages/e5/bugs-k/bugs-b5/design/accessibility 177 passed; 2 red not from this page (design M-03 '"+" matches the question… title block' line count 3 on desktop; e5 N7-07 tap target "A 20px" on home/mehl/recipe/starter at mobile, likely T2's FAQ link) → integration.

### G done (Fable)
- be94f5c drawings 10-saatenkruste (3 panels: wet the top, press into the linseed, seed side down in the banneton, seam up) and 11-fingerprobe (4 panels: floured finger pressed in; enlarged: "zu früh / federt sofort zurück", "genau richtig / federt langsam zurück", "zu spät / die delle bleibt"), shared-basket.ts (05 byte-identical); c6f57b9 wiring by step words (SAID_GRAPHICS, tests/texte-g.spec.ts guards), focaccia bake drawing 06 now the open pot with the dimpled focaccia. Research: Perfect Loaf poke test, America's Test Kitchen, King Arthur seed coating (sources in component comments; cold dough from the fridge always springs back fast).
- Where: BR-04 step 090 both plans; finger test in the day plans BR-01/02/03 step 080, BR-04 100 (night plans do not mention it); focaccia bake step. Shots .shots/texte/g/ (alle-bilder/…). Words are drafts. "zu früh/zu spät" added from research. PDF sheet A shows no step drawings.
- Open: focaccia "Dellen" drawing still the 20 × 30 tin → sent back to G. Done in 0f66b14: round pot from above (ø 22 cm, two handles), 14 dimples in rows 2-3-4-3-2, rows 23 px instead of 26.6 px so five fit; test frame 164 × 140. step-graphics:342 once red on mobile under load, green on retry. Red not from G: step-carousel:567 laptop (box under the duration, likely T1's notes); nacht-handy:34 unclear. Baselines: work plans BR-01–04, 06; manifest. Copies g, g2, g3.
- Valentin (2026-12-23): domain steps 1–3 done (verified at GitHub, A/AAAA + www CNAME at INWX, mail records unchanged and mail arrives, repo variables PH4_SITE/PH4_BASE set); steps 4–7 open. docs/livegang.md updated.

### T3 done (Opus)
- 76615c4, e88514e: part 6 texts on sheet A (all 150 PDFs), column head "nr.", tip line in hand under "geh nach dem teig…" (src/content/sheetTips.ts), step note equal to the tip not repeated, work-plan lines per part 6, tests/texte-t3.spec.ts.
- Own tip drafts (TODO(valentin) in source, no visible mark since hand): BR-05 butter after the dough is smooth; BR-06 olive oil generously; BR-07 flour the bench heavily.
- Deviations: titles keep the bread names (22.12 decision); "line under the parts list" split over head/foot/title block; no "So mach ich's:" (sheet A has no notes page); times in the dauer column, not in the text (cooling, toast "(ab kneten)", focaccia "ruhen"); toast "(während der teig geht)" dropped per document; BR-04 keeps "in den gärkorb"; "(dinkel 2,5–3,5 h)" on all toast sheets.
- Open: fitting drops hand notes on some sheets (toast overnight and BR-04 2× down to 0) → integration / ask Valentin. export-texts and texte-durchsicht do not know SHEET_TIPS yet. Red not from T3: anpassung-a4 "focaccia names the pot", pdf.spec:490 same-day vorabend (T1). Baselines pdf-br-01* and previews. Copy t3.

### EI done (Fable)
- 953cc1e type plate five rows (angesetzt, mehl, fütterung 1:1:1, rhythmus alle 5–7 tage, lagerung), 316 × 258, phone 104 × 85; export-texts adapted, TEXTE.md plate lines by hand.
- 59e1578 cast iron G-1–G-6 in surfaces.css (wordmark in index.astro): plate, parts-list/feeding/Merkhilfe heads, drawing labels with dust; bake-mode head iron without dust (not seen); wordmark iron under the 40 % veil; three /mehl/ tiles; PDF bar, sheet head, "weiter"; all page titles and 404 iron in the letters under the veil (print/forced colours plain ink). G-7, G-8 ink. Iron tile 88 kB AVIF on every page with a title. tests/anpassung-ei.spec.ts; starter-schild, anpassung-ec, nacht-gusseisen adapted.
- Assumptions: 1024–1259 px plate starts one row higher (top 41px), else only 18 px to the rhythm rows; the "?" field lies under the dark veil (nearly black) because pure iron read grey in the ink frame.
- Questions for Valentin: "?" field under the veil or brighter pure iron; G-6 practically invisible on phones, keep?
- Open: e5-seitenweit:112 on / (unclassed link 20 px, likely T2's Mehl-Seite link); aesthetik tests and full suite not run; SPEC lacks G-1–G-6 and fifth row. Baselines home, starter, mehl, recipe-br-01*, 404, legal titles; manifest CSS, starter HTML, og/starter.jpg. Copy ei.

### T4 done (Opus)
- ee1b629 bake hints: 1.5× "backzeit grob 10–15 min länger", 2× "backzeit pro laib wie bei 1×. der zweite laib wartet im kühlschrank." without ", schätzung" (isBakeTimeEstimate in site.ts).
- 56018dc focaccia doneness cue in both plans (PDF "bis oben goldbraun + boden knusprig"); ciabatta same-day bulk 6 h (plan +0.75 h, "ca. 8 h" kept; overnight stays 3–4 h); starter "2–4 h"; toast overnight: dough in the evening (feed 21:00 eve, 14:00; Kochstück 16:30, autolyse 17:30, bulk 18:15, shape 21:45, fridge 22:15 drawn 10 h, proof 08:15, oven 11:15; "ca. 21 h" kept); Dinkel hand note no draft.
- 457ba9a oval basket on the tool wall at BR-01–04 like the round one. d943562 draft marks off on all document texts; microscope caption "Der Starter unter dem Mikroskop" (shown lowercase).
- Marks kept: own drafts and texts outside parts 4–6 (equipment link text, pot rule, bake-mode words, 404 button, "faustregel", screen-reader texts, 404 soll/ist, loaf drawing words, plate words, focaccia/ciabatta photos and sizes).
- Questions for Valentin: toast overnight leaves 17 h between the eve feed and the 14:00 feed, ok or feed first in the morning? Parts list "gärkorb rund ø 22 cm oder oval"? Baker sentence "Er wackelt dann…" not built (not decided).
- Open: 2× sheet line now reads "… 220 °C · pro laib wie bei 1×…" (sheet cuts "backzeit ") → check in I6; export-texts still has old bake hints and caption. Red already on HEAD: pdf.spec:490, schedule:97 (T1), schedule:378 laptop, home:117 hover photo, nacht-pdf:83/:110 ("topf 50 min", overflow). Baselines many (see report). Copies t4, t4h.

### KO done (Opus, read-only)
- Consistency pass over all texts, report $TMPDIR/ko-bericht.md (copy in the orchestrator scratchpad). 19 findings: 5 mechanical, 2 check first, 12 for Valentin.
- Mechanical for I6: export-texts hardcoded texts stale (bake hints, home flour sentence, /mehl/ texts, "ag" column) → read from site.ts/DrawingSheet; 2× sheet bake line: sheetModel.ts:107 strips "backzeit " only for estimates; ciabatta sheet autolyse line lacks "noch ohne starter + salz"; draft: true atop faq/general.md and flours.yaml (check against part 5 first); baguette draft nits.
- For Valentin: total durations vs his rule (BR-01/02 overnight 23 h vs 22 h, BR-04 24 vs 23, BR-05 21 vs 20); FAQ bulk "etwa 50 %" vs focaccia/ciabatta +70 %; toast tin names and sizes (kastenform 21,5 × 12 / höhe 11 / 21,5 cm × 11 cm); akklimatisieren vs stückgare; toast "(ab kneten)"; "bei 250 °C vorheizen" vs "auf"; Mittags/Nachmittags; cooling "2 h" vs "mind. 2 h"; flour label order T55/T65 in the finder; BR-04 soaker after 45 min although it cools ~1 h; PDF titles variant names (confirm); "1 laib" vs "1 Toastbrot" case. Check: BR-07 overnight fridge drawn 16 h vs mean 14 h.

### Fehlersuche, FAQ, Reste (Valentin, 2026-12-23, verbatim)
> Fehlersuche, allgemeine Punkte:
> - "damit dein brot genauso aufgeht": Der Text liegt über dem Laib und überschneidet sich mit ihm, so kann man ihn nicht gut lesen.
> - "der starter unter dem mikroskop": nicht umbrechen, wenn es nicht unbedingt nötig ist.
> - Mehl-Seite (Screenshot): Die gepunkteten Striche stören, gerade die ganz kurzen. Das sieht noch nicht gut aus.
> - Auf der Rezeptseite ist der Titel des Brotes in Gusseisen, auf der Startseite nicht. Auch auf der Startseite einbauen.
> - Gusseisen auch im PDF einbauen. Generell das PDF dem Stil angleichen, wo es sinnvoll ist.
> - Zeitplan (Screenshot): Die Plaketten auf dem Balken sehen noch off aus. Dem Stil anpassen.
> - Equipment: Starterglas, Klinge und Küchenmaschine sind irgendwie rechts an der Box ausgerichtet, die anderen Teile sitzen mittiger. Außerdem springt die helle Box stark, wenn man verschiedene Teile auswählt. Lieber eine große lassen. Im schlimmsten Fall so, dass sie weniger springt, also bei mehreren Teilen gleich bleibt und nur bei manchen springt.
>
> FAQ:
> - Frage 18 "Der Schnitt saß zu weit an der Seite" raus. Den Text habe ich so nie freigegeben.
> - Frage 05 "Welches Equipment benutze ich?" raus. Das Equipment steht direkt darüber.
> - Frage 16: Lass aus Bäckersicht prüfen, ob die Antwort stimmt.
>
> Fingerprobe: Sie bleibt nur in den Plänen "An einem Tag". Frage dazu: Steht sie im Moment auch beim Toast?
>
> Reste vor dem Livegang: Alles wie "entwurf" oder TODO soll von der Seite weg, sie geht jetzt live und soll hübsch sein. "foto folgt" bleibt, das ist ein Hinweis für die Besucher. Bevor du die Marken entfernst, zeig mir eine Liste aller Stellen, die noch als Entwurf markiert sind, jeweils mit dem Text und wo er steht. Ich gebe sie dann frei oder ändere sie.
>
> FAQ-Section überarbeiten (mit Fable):
> Mich stören zwei Dinge. Wenn man mehrere Fragen aufklappt, verschiebt sich die Seite extrem nach unten. Und die dünnen Spalten sind zum Lesen echt nervig.
>
> Bau mir vier kurze Entwürfe im Stil meiner Seite, damit ich mir ein Bild machen kann:
> - Layout A: Alle Fragen stehen links als Liste, nach den vier Gruppen sortiert. Die Antwort der gewählten Frage erscheint rechts in einem festen, breiten Lesefeld. Die Liste bleibt dabei stehen.
> - Layout B: Oben wählt man eine der vier Gruppen. Darunter stehen nur die Fragen dieser Gruppe in einer breiten Spalte. Die Antwort klappt unter der Frage auf, und es ist immer nur eine offen.
> - Zwei weitere Vorschläge von dir.
>
> Die Fragen 05 und 18 sind dabei schon raus.

(Screenshots: /mehl/ flour finder rows with dotted leaders; schedule bar plaques "starter über nacht", "stockgare 4–5 h", "auskühlen 2 h"; home FAQ with 05 and 18 open.)
- Fingerprobe check (orchestrator): it is only in the "tag" plans of BR-01–04 (step "Stückgare im Gärkorb"), not in the toast, not in night plans, not in the FAQ. Q16 = "Wie wird das Brot fluffiger?".

### P done (Fable)
- 15945c6 PDF sheet A: title iron in the letters under the 40 % veil, "Stückliste" head iron with dust (two JPEG crops public/assets/textures/sheet-iron-title.jpg 15 kB, sheet-iron-head.jpg 10 kB, made by scripts/make-sheet-iron.mjs; Chromium embeds JPEG as is); rules ink 1 px / 2 px at phase starts; code in stencil 15 px; sheet schedule plaques without frame (follows Z's work in progress); fridge, phases, title block stay ink. PDFs about +29 kB each (max 143 kB, all 150: 16.2 MB instead of 12.1). tests/fehlersuche-p.spec.ts.
- Open: gusseisen.md still says "PDF plain black" (superseded); SPEC §8 sentence; CONTENT-LICENSE.md should name sheet-iron-*.jpg; preview webp and baselines change; SheetSchedule must follow if Z changes. Title text searchability not checked.
- Questions for Valentin: title without the veil (texture visible, anthracite)? "objekt" field as an iron plate with light letters?
- Copies p, p-before, p-tools, p-build*.log, p-texte-before.md.

### K3 done (Fable, read-only)
- FAQ 16 "Wie wird das Brot fluffiger?": no sentence wrong. Sentence 2 holds only for light wheat flour (highest protein on /mehl/ is a wholegrain spelt, 14.2 g); proposal "… ein eiweißreicheres helles Weizenmehl gebracht." Optional, only if his experience: "…, allen voran die Gare." Review $TMPDIR/k3-frage16.md (copy in scratchpad). → Valentin decides.

### R done (Opus)
- b7226e5 FAQ 05 "Welches Equipment benutze ich?" and 18 "Der Schnitt saß zu weit an der Seite." out. The tool wall's equipment list moved word for word to "Was brauche ich am Anfang?" (link "Alle Teile mit Maßen: Equipment ↑" only there now); numbers 01–21; groups 4/5/6/6; filter 5/6/6; content.config requires an answer text; faq-accordion, tool-wall, nacht-equipment specs and two aesthetik night pages point to #frage-was-brauche-ich-am-anfang; TEXTE.md regenerated (1685 texts).
- bb1dbcf docs/entwurfsmarken-liste.md: 51 entries. Visible "entwurf": 4 (pot note on VARDAGEN and Le Creuset, FAQ equipment link line, bake-mode "bildschirm an lassen"/"zur seite"); 1 HTML comment TODO on /starter/; nothing for screen readers, nothing in PDFs; 6–47 draft in source without mark; 48–51 marks that can appear later. Shown to Valentin for approval; nothing removed yet.
- Red already on HEAD (10): regression starter first screen, PDF full page, BR-01 work plan; design.spec:305 title-block__object 16 vs 20 px (likely U's head). Home FAQ/equipment baselines change. Copies fehlersuche-r, fehlersuche-r-head, scratchpad/pdftool, pdftext, npmcache.

### FQ done (Fable)
- 61fa996 four FAQ drafts on /aesthetik/nacht/faq/ (#entwurf-a … #entwurf-d), real 21 questions: A list left + fixed reading field right (phone: sheet from below); B topic tabs + one wide column, one answer open; C "Ein Blick": topics on top, max six questions left, answer right, fits one screen (phone: tabs 2 × 2 + sheet); D today's register as table of contents, answer as a wide sheet from the right (dialog). Prev/next arrows and "07 / 21" counter in A/C/D. Recommendation C; D the smallest change.
- New words (TODO in source): "schließen ×", counter, "n fragen" on tabs; screen-reader words. Not rebuilt in drafts: #frage-… anchors and the kind filter (for the build-in). Shots .shots/fehlersuche/fq/ (72). Manifest test red but not from FQ (normal build identical with/without FQ files). Copy fq, scratchpad/fq/shoot.mjs.

### Agents paused (2026-12-23, about 02:15–02:30)
- U, Z, W and V1 stopped early with uncommitted work in the tree (U's head already in 8e47b6b). Resumed at 02:45 with SendMessage; each continues from its saved state and commits only its own files.

### Night task after the integration (Valentin, 2026-12-23 ~03:00, verbatim)
> Nachtaufgabe nach der Zusammenführung, mit Fable: Geh die ganze Seite am Handy und in kleineren Desktopbreiten durch.
> - Schau dir viele Breiten an, auch die Zwischenstufen. Es soll auf allen Geräten gut aussehen und auch, wenn man das Fenster langsam kleiner zieht.
> - Im Moment gibt es dabei plötzliche, teils extreme Sprünge, zum Beispiel beim Starter-Schild. Zieh das glatt und achte darauf, ab wann was verschwindet.
> - Auf der Startseite oben ist der Pfeil am Handy komisch.
> - Überarbeite alles, was wirklich komisch oder fehlplatziert ist. Am Handy lieber etwas weglassen, das nicht so relevant ist.
> - Ein zweiter Agent, der nichts davon gebaut hat, prüft danach alle Seiten noch einmal anhand von Screenshots.
> - Zeig mir am Ende Vorher-Nachher-Bilder der größten Änderungen und eine Liste, was am Handy weggefallen ist.
- Plan: wait for U, Z, W, V1 → I6 integration (Opus: gates, red tests, baselines, manifest, mechanical KO fixes, export-texts) → H responsive pass (Fable, sweep 320–1512 in small steps) → HP independent screenshot review (Fable, built nothing of it) → H fixes the findings → before/after board and "am Handy weggefallen" list for Valentin.

### Gärkorb (Valentin, 2026-12-23 ~03:10, verbatim)
> Gärkorb: In der Stückliste steht pro Menge nur ein Korb mit Maß, kein "oder oval". Bei 0,75× ist es der ovale (25 × 15 × 8 cm), bei 1× der runde (ø 22 cm). Die Form ist egal, es geht um die Größe. Der ovale steht auf der Werkzeugwand deshalb nur für die 0,75×-Menge. Den neuen größeren ovalen lassen wir vorerst weg.
- Answers open question 6 (no "oder oval"). Sent to W (owns ToolWall): BASKET_HINTS[0.75] "gärkorb oval 25 × 15 × 8 cm"; oval basket on the tool wall only for 0,75× (link ?menge=0.75, "0,75×" marker), T4's shared uses (457ba9a) undone; tests tool-wall, round7:248.


### Answers 1–25 and more (Valentin, 2026-12-23 ~03:20, verbatim; this version counts)
> 1: Entwurfsliste, Antwort nach den Nummern in docs/entwurfsmarken-liste.md:
> - 1 und 2: Letzter Satz neu: "Du kannst sie aber genauso in einer Backform oder auf dem Blech backen." Der Rest passt.
> - 3: Der Link "Alle Teile mit Maßen: Equipment" kommt raus.
> - 5: raus.
> - 6: "8 teile, ein maßstab" kommt ganz raus. Der Maßstab passt ja nicht mal.
> - 7: Auch im Datenblatt den Maßstab rausnehmen ("maßstab", "10 px pro cm", "5 px pro cm"). Der Rest passt.
> - 12: "faustregel" passt bei der Discard-Frage nicht. Schau nochmal über die Kategorien aller FAQ-Fragen. Die Fragen in 01 haben noch gar keine, und auch sonst passen sie glaube ich noch nicht ganz. Zeig mir eine Liste aller Fragen mit der jetzigen Kategorie und deinem Vorschlag. Ich entscheide dann.
> - 43: Die Soll-Ist-Zeichnung auf der 404-Seite kommt weg. Stattdessen einfach der Laib von der Startseite, wie er nicht aufgegangen ist. Dafür braucht es vielleicht eine neue Zeichnung.
> - 22 und 32 bis 41: kommen noch.
> - Alle anderen: ok.
> 2: Entwurf C. Das Blatt mit der Antwort klebt aber oben noch an den Boxen 01 02 03 04, das sieht noch nicht gut aus. Es soll eher wie ein Notizzettel sein, auf den ich schreibe, was ich gelernt habe. Vielleicht noch ein paar mehr coole Details. Vorstellen könnte ich mir zum Beispiel ein abgerissenes Papier. Es soll zum Stil der Seite passen. Arbeite mir dafür verschiedene Vorschläge aus, ich entscheide dann.
> 3 und 4: Die Antwort auf "Wie wird das Brot fluffiger?" lautet jetzt: "Da gibt es viele Einflussfaktoren. Den größten Effekt hat bei mir ein eiweißreicheres helles Weizenmehl gebracht. Welche Mehle ich benutze, steht auf der Mehl-Seite. Wichtig ist aber auch die Gare. Wenn der Teig zu kurz oder zu lang geht, wird das Brot nicht so locker."
> 5: Die Fütterung am Vorabend fällt weg, morgens füttern reicht. Im Kühlschrank 10–14 h statt 8–12 h. Der Teig soll abends etwa um 20 Uhr fertig sein, damit man morgens früher backen kann. Lass den Bäcker prüfen, ob Fütterung und Zeiten so aufgehen.
> 6: Nein, kein "oder oval". Pro Menge steht nur ein Korb mit Maß da: bei 0,75× der ovale (25 × 15 × 8 cm), bei 1× der runde (ø 22 cm). Die Form ist egal, es geht um die Größe. Der ovale steht auf der Werkzeugwand deshalb nur für die 0,75×-Menge. Den neuen größeren ovalen lassen wir vorerst weg.
> 7: Ja, als normaler Text.
> 8: Der Tipp bleibt wenn möglich immer drin. Von den Handnotizen bleiben wenn möglich die rezeptspezifischen und wichtigsten, das entscheidest du. Allgemeinere, zum Beispiel zum Starter, weichen zuerst.
> 9: Der Schleier bleibt.
> 10: Ja, die Eisenplatte bitte.
> 11, 12, 13: ja.
> 14: Zeig mir den genauen Satz, bevor er reinkommt.
> 15: Laut Händler 21,5 × 12 × 11 cm (L × B × H).
> 16 bis 21: ja.
> 22: Das Quellstück mache ich, bevor ich mit dem Teig anfange. Bis es in den Teig kommt, ist dann etwa eine Stunde vergangen. Die Mehl-Notiz gehört an den Schritt, zu dem sie inhaltlich passt.
> 23, 24: ja.
> 25: Mittelwert nehmen, wenn es bei den anderen Rezepten auch so gemacht ist.
>
> Außerdem:
> - PDF-Tipps: Die Texte für Toast, Focaccia und Ciabatta passen. Jeder Tipp soll beim Schritt stehen, zu dem er gehört. Das gilt für alle Rezepte, auch für "gärkorb großzügig bemehlen".
> - Starter-Schild: passt.
> - Alle Zeitpläne: Prüf, ob die Uhrzeiten realistisch sind. Vor 6 Uhr macht keiner etwas, und nach 22 Uhr will keiner mehr backen.
> - Fingerprobe, erstes Bild: "bemehlt" weglassen. Der Finger ist viel zu lang und nicht als Finger zu erkennen. Schöner umsetzen und mich danach direkt darauf hinweisen, dass ich es mir anschauen soll.
> - Unten rechts sehe ich lokal noch die Ästhetik-Auswahl. Bestätige mir, dass sie auf der echten Seite nicht vorkommt.
> (Night task repeated, same as above.)
>
> Entwurfsliste 22 und 32 bis 41: ok. Damit ist die ganze Liste beantwortet, und du kannst alle Marken entfernen.
- Numbering refers to my consolidated list (1 draft list, 2 FAQ draft, 3–4 FAQ 16, 5 toast overnight, 6 basket, 7 focaccia baker sentence, 8 PDF tip vs notes, 9 PDF title veil, 10 "objekt" iron plate, 11 "?" field dark, 12 phone titles, 13 durations by his rule, 14 FAQ bulk sentence, 15 toast tin, 16 akklimatisieren/stückgare stay, 17 "(ab kneten)" stays, 18 "auf … vorheizen", 19 Mittags ≥12/Nachmittags ≥14, 20 "mind. 2 h", 21 "T65/T55/550 S-Fit", 22 BR-04 soaker, 23 PDF titles bread names, 24 lowercase yield line, 25 ciabatta overnight fridge mean).
- Orchestrator: aesthetik picker confirmed not on the live site: AESTHETIK_ENABLED (src/lib/aesthetik.ts) is true only in `astro dev` and with PH4_AESTHETIK=1 (build:aesthetik); the Pages workflow runs `npm run build`; aesthetik-infra compares the normal build against the manifest.
- Queue: K4 toast plan → T5 content (Opus: FAQ 16 text, toast overnight per K4, focaccia baker sentence, durations 13, toast tin 15, 18–21, BR-04 soaker 22, lowercase yields 24, ciabatta mean 25, schedule clock check 06–22) → P PDF (tips at their steps, note priority, "objekt" iron plate) → FQ note-paper proposals for C → M draft marks off + list items 1/2 new sentence, 3, 5, 6, 7 (after W) → FAQ tag list shown to Valentin → I6 → H → HP.

### K4 done (Fable, read-only)
- Toast overnight works with one morning feeding: feed 11:00 (cold start, 4.25 h drawn), Kochstück 14:15, autolyse 15:15, knead 16:00, bulk warm 26–28 °C to +50 % until 19:30 (one stretch 16:30), shape 19:30, fridge 20:00 drawn 12 h (mean of 10–14 h like the others), proof 08:00–11:00, oven 11:00, cool 2 h; "ca. 22 h" by the rule (was 21). Report $TMPDIR/k4-toast-nacht.md (copy in scratchpad).
- For Valentin: draw 12 h (oven 11:00) or 11 h (oven 10:00)? Does dropping the eve feeding hold only for the toast overnight? Confirm "ca. 22 h". Bulk 3–4 h only holds warm (26–28 °C; note exists).

### V1 done (Fable)
- d44a999 home loaf note above the loaf (leader length from the loaf height, 17–20 px air); still hidden ≤ 768 and landscape phones (earlier decision). b2aa316 home recipe-list names in iron like the recipe title (veil 40 %, 640 px tile, four crops, fallbacks; hover/focus/middle row stay accent blue). 432c05e microscope caption on one line down to 280 px (runs 3 px past the drawing). tests/fehlersuche-v1.spec.ts.
- Red not from V1: design.spec:305 (4), home:117 hover photo 6.57 px, transition:542 flaky, accessibility:17 / anpassung-a1:114 timeouts under load. Side finding: /starter/ 12 px too wide at 320 (feeding table). SPEC/gusseisen.md should name the home list names. Question: show the loaf note on tablet/phone too? Copies v1, v1-dist-before, v1-*.log, v1-texte-before.md.


### Item 14 and FAQ tags (Valentin, 2026-12-23 ~03:45, verbatim)
> Punkt 14, der Satz lautet: "Focaccia und Ciabatta lasse ich länger gehen, wenn ich sie an einem Tag backe. Da darf der Teig etwa 70 % größer werden."
>
> Punkt 12, Kategorien der FAQ: Es gibt vier, und jede Frage bekommt eine. "ging schief" heißt jetzt "fail", "abkürzung" heißt jetzt "tipp", "grundlagen" kommt neu dazu, "faustregel" bleibt.
> - grundlagen: 01, 02, 04, 05, 06, 08, 09, 14, 15
> - fail: 07, 13, 16, 18, 20
> - faustregel: 11, 17, 19
> - tipp: 03, 10, 12, 21
- Sent to T5 (groups J and K).

### W done (Fable)
- 359527d /mehl/ flour rows without dotted leaders (chapter 02: 1 px ink rule between rows, mix left, bread right; chapter 01: protein column next to the flour name). bc22757 tool wall: unmeasured parts on the same frame/axis; one sheet size from 768 px (as tall as the pot), "gebraucht in" at the foot from 1200 px, title block beside the drawing 880–1023 px; phone: one size for seven parts, the pot longer. 0b2b6fe basket: 0,75× "gärkorb oval 25 × 15 × 8 cm"; oval basket on the wall only BR-01–04 with "0,75×" (link ?menge=0.75), ToolUse.amount.
- Questions for Valentin: phone one size for all eight (up to ~500 px empty paper)? Chapter 01 protein next to the name or back at the right edge?
- Open: dead .menu-card__leader rules in surfaces.css and two aesthetik files; SPEC lines; baselines /mehl/ and home equipment and below; aesthetik-2205 adapted, not run. Red not from W: home:117, e5-seitenweit:112 (Mehl-Seite link 20 px), pdf.spec:490, nacht-pdf:47 (stale dist-aesthetik). Copies w, w-shoot.mjs, w-proto.mjs, scratchpad/w.


### Toast and loaf note (Valentin, 2026-12-23 ~04:00, verbatim)
> - Toast über Nacht: Es bleibt bei 12 h im Kühlschrank und Ofen um 11:00.
> - "Ohne Fütterung am Vorabend" gilt nur für den Toast über Nacht.
> - Gesamtdauer "ca. 22 h" passt.
> - Die Notiz am Laib fehlt auf Tablet und Handy weiter.
- Matches what T5 builds (K4 timetable); V1's state stays.

### Z done (Fable)
- 14cfc9a schedule labels: horizontal bar lettering in a recess of the fill, no frame (white ground, ink ground with paper letters in the fridge), one build for all; vertical bar: two lines behind a 1 px rule like the day marks. Texts, times, positions unchanged. PDF (P, 15945c6) already matches. tests/fehlersuche-z.spec.ts 84/84; schedule.spec "ink on paper" test now checks the recess.
- Open: SPEC §6 lines 146/152/68 and type.css comment; CHIP_FRAME_PX 14 in schedule.ts still counts 2 px frame (harmless); B-088 red on HEAD: toast overnight 768/800 server positions overlap 2.2 px (letter-spacing missing in the ch maths in schedule.ts) → I6. Known red schedule:97 (T1), laptop animation :391. Copies fz, fz-head, fz-*.log, scratchpad/fz.

### U done (Fable)
- 8e47b6b recipe head: HALB-/VOLLKORNBROT, WEIZEN-/ROGGENBROT, title fit rule so the head is not taller than the photo, tag name 16 px for long names, tag space reserved for the tallest variant: no jump on variant switch (12 sizes x 7 recipes); above-the-fold and einbau-e1:21 green.
- af6b93e line-break pass: footer title field breaks between words, sheet list one line (column gap 20 px); home list 768-900 px long names on one line (smaller below 1024); phone menu names smaller under ~366 px; "S-Fit" never breaks; "12 % Eiweiß" together; "Uhr." not alone; bake mode missing space fixed. round5, design:305, objektkarte specs adapted.
- Questions for Valentin: phone long titles two lines full size (built) or one line smaller? Support 320 px? Bake mode long steps may scroll?
- Hints: BR-03 bake mode shows no "kommt jetzt rein" tables; hyphen instead of en dash "15-20 min", "25-30 min" (BR-03 step 090), "10-20 %" (/mehl/) -> I6. Red not from U: e5:112, step-carousel:567, schedule:97, anpassung-a4:27, anpassung-a3:26 (plate 818 px with fifth row). Copies u, u2, u-dist-before, u2-dist-before, u-*.log, u2-*.log, u-sync.sh, u-abuild.sh.


### Mehl-Seite and equipment (Valentin, 2026-12-23 ~04:30, verbatim)
> Mehl-Seite:
> - Kapitel 01 "Woher meine Mehle kommen": Hier waren die gepunkteten Striche völlig okay und gut. Mach das bitte wieder so wie vorher, mit dem Eiweiß am rechten Rand. Gestört haben mich die Striche nur in Kapitel 02, weil es dort so komisch umgebrochen ist.
> - Kapitel 02 "Was ich daraus backe" (Screenshot): Ohne die Striche ist es jetzt besser. Es braucht aber mehr Abstand zwischen der oberen Zeile (Mehlmischung links, Brotname rechts) und der Beschreibung darunter. Im Moment berühren sich der Text von links und der von rechts fast.
>
> Equipment am Handy: Passt so, der Topf darf länger sein.
- Sent to W (resumed).

### FQ round 2 done (Fable)
- 0d9be74 four note-sheet variants of draft C on /aesthetik/nacht/faq/#zettel-1..4: 1 torn top edge (ink line) + hand "gelernt:"; 2 taped to the wall, a second sheet peeking out; 3 squared lab notebook with four punched holes (CSS mask) and a blue margin line; 4 tear-off form with perforation and title-block fields (thema/art/blatt). Sheet 40 px below the topic boxes; reading field fixed; phone: sheet from below without the details. Recommendation 1, second 3. New words (TODO): "gelernt:", "thema", "art", "blatt". Shots .shots/fehlersuche/fq/zettel-*. Manifest unchanged. Copy fq.


### Answers to U (Valentin, 2026-12-23 ~04:50, verbatim)
> Antworten zu U:
> - Lange Brotnamen am Handy: zweizeilig in voller Größe passt.
> - 320 px brauchen wir nicht. Es reicht, wenn die Seite auf iPhones ab dem iPhone 12 und auf gängigen Android- und Google-Geräten passt, also ab 360 px Breite. Das gilt auch für die Nachtaufgabe.
> - Backmodus: Lange Schritte dürfen scrollen.

### FAQ build-in decision (Valentin, 2026-12-23 ~05:00, verbatim)
> FAQ: Bau Zettel 3 (Laborbuch) mit Entwurf C ein.
> - Statt "gelernt:" steht auf dem Zettel die Kategorie der gewählten Frage, also grundlagen, fail, faustregel oder tipp.
> - Am Handy wäre es cool, wenn man das Laborbuch auch ein bisschen erkennt. Aber nur, wenn es optisch passt.
- Sent to FQ (resumed): live build-in; touches HomeLessons/FaqItem/faqTopics only after T5 and M committed.

### W follow-up done (Fable)
- f810e81 /mehl/ chapter 01 back to the dotted leader with protein at the right edge (as before 359527d); chapter 02 without leader, description 10 px below the top line (phone 6 px), fixed 32 px gutter between mix and bread name (tested for all 12 rows at 8 widths). .menu-card__leader in surfaces.css is in use again. W saw HEAD not building (BR-05 night step 100 "1–2 cm" at 0.5×) with T5's fix uncommitted in stepDrawings.ts; T5 committed it in f118aac.

### P round 2 done (Fable)
- d2d3392 "objekt" field as an iron plate with dust and light letters (sheet-iron-plate.jpg 19 kB; no frame/rivets, field 44 px). 296a15d tip as a hand note with arrow under its step, marked "tipp:" (BR-01–04 basket step, BR-05 knead with butter, BR-06 pot with oil, BR-07 tip onto the bench; keyword in sheetTips.ts, fallback last step before the oven), separate tip line gone, tip TODOs removed; fitting priority in src/lib/sheetNotes.ts: starter, autolyse, salt, coil folds, recipe-specific notes, tip last; notes come back if space frees. Tip on all 150 sheets once. PDFs max 158 kB, all 19.0 MB.
- Question for Valentin: toast knead step shows the tip and his butter note ("in 3 häppchen") together, both about butter — keep?
- Open: npm run check 2 errors on HEAD from T5's tag rename in src/aesthetik/nacht/erster-eindruck/boards/FaqRegister.astro (sent to T5); SPEC §8; CONTENT-LICENSE sheet-iron-*.jpg; previews/baselines. Copies p, p-before, p-tools, p-build0–6.log, p-audit*.txt, p-texte-before.md.

### G round 3 done (Fable)
- 0780e4b finger test panel 1: no "bemehlt", a hand from above with forefinger (nail, two joint strokes, ~7 cm in scale), arrow moved; panels 2–4 keep the plain finger. Alt text "Ein Zeigefinger drückt …". Shots .shots/texte/g/fingerprobe-*. Shown to Valentin.
- 5975318 404: soll/ist drawing gone; the home loaf flat (not risen, closed cut, no ear) as a new render public/assets/loaf-flat.webp (785 × 530, 86 kB) via `node scripts/loaf-oven-spring.mjs --flat`; home loaf files byte-identical; no new words. Shots .shots/fehlersuche/g/404-*. e5-seitenweit and legal-pages specs adapted.
- Open: export-texts.mjs lines ~1386 still list "soll"/"ist" (file has others' changes) → I6; SPEC §9; manifest and baselines (404, finger test steps). Copies g, g2–g5.


### Night programme (Valentin, 2026-12-23 ~05:30, verbatim)
> Nachtprogramm. Ziel: Morgen früh müssen wir nur noch live schalten. Arbeite der Reihe nach:
>
> 1. Alle laufenden Aufgaben fertig machen, zusammenführen, volle Testsuite.
> 2. Der geplante Durchgang für Handy und kleinere Fenster, mit dem zweiten Agenten als Prüfer.
> 3. Alle Seiten auch in Safari (WebKit) und Firefox prüfen und Fehler beheben.
> 4. Rezepte nachrechnen: Mengen in allen Größen, Hydration, Zeiten. Seite, Zeitplan und PDF müssen übereinstimmen. Rechen- und Übertragungsfehler beheben. Wenn unklar ist, welcher Wert stimmt, mir aufschreiben.
> 5. Rechtschreibung auf allen Seiten und PDFs. Eindeutige Tippfehler direkt beheben. Formulierungen nicht ändern, nur auflisten.
> 6. Ladezeit, Bildgrößen, Kontraste und Tastaturbedienung prüfen und verbessern, ohne dass sich das Aussehen ändert.
> 7. Seitentitel, Beschreibungen und Vorschaubilder für geteilte Links prüfen. Zeig mir, wie die Vorschau aussieht.
> 8. README für das Portfolio auf Englisch neu schreiben, dazu einen Vorschlag für die Repo-Beschreibung auf GitHub. Beides gebe ich morgen frei.
> 9. Die Git-Geschichte mit Backup umschreiben und danach noch einmal auf private Daten prüfen.
> 10. Generalprobe: aus einer frischen Kopie so bauen wie der GitHub-Workflow, mit PH4_SITE=https://ph4-sauerteig.de und PH4_BASE=/. Alle Links, PDFs und die 404 prüfen. Es darf kein "entwurf", kein TODO, keine Testseite und keine Ästhetik-Auswahl drin sein.
>
> Regeln:
> - Nichts pushen und nichts veröffentlichen.
> - Nichts Neues gestalten und keine Texte von mir ändern, außer bei den Punkten oben.
> - Nach jedem Punkt committen, damit nichts verloren geht, falls etwas abbricht.
> - Wenn du eine Entscheidung brauchst, schreib sie auf und mach mit dem nächsten Punkt weiter.
>
> Morgen früh will ich einen kurzen Bericht: Was ist erledigt, was muss ich entscheiden, was soll ich mir ansehen. Dazu die genauen Schritte zum Live-Schalten.
- Plan: read-only preparation in parallel where it touches no shared files (8 README draft in a new file, 4 recipe maths audit as a report, 7 meta audit, 5 spelling audit); fixes go in order after the integration. Decisions for Valentin collect in docs/morgenbericht-2026-12-23.md.
- Valentin (~05:35): "wait. noch nicht mit dem nachtprogramm anfangen. erst wenn ich das go gebe" → RD and RM stopped right after their start (nothing committed). The night programme waits for his go; only the running tasks T5, M, FQ continue.

- Valentin (~05:40, verbatim): "Kurz zur Reihenfolge: Macht erst die laufenden Aufgaben fertig (T5, M, FAQ, G) und führ dann alles zusammen, mit der vollen Testsuite. Sag mir Bescheid, wenn ich mir alles auf localhost:4321 ansehen kann. Das Nachtprogramm ab Punkt 2 startet erst, wenn ich das Go gebe."
- Order: wait for T5, M, FQ (G done) → I6 integration with the full suite → tell Valentin to look on localhost:4321 → wait for his go for night items 2–10.

### T5 done (Opus)
- Commits 5882512 A (FAQ fluffiger text), 85297f3 B (toast overnight per K4: one morning feeding, fridge 12 h, ca. 22 h), 1aba718 C (baker sentence "Er wackelt dann und hat Blasen an der Oberfläche." — the baker proposed it for the CIABATTA day plan (baecker-pruefung-2 question 13), so it stands there, not at the focaccia), 91f8e99 D (BR-02/BR-03 overnight 22 h, BR-04 23 h; BR-01 stays 23 h at 22.6 h; preheating during the fridge time not counted twice), 5de906f F (auf 250 °C, mind. 2 h, T65/T55 in the finder, lowercase yields, phases by clock), 0fc2262 E (toastform 21,5 × 12 × 11 cm; tool wall "21,5 cm × 12 cm × 11 cm", new optional measure in the title block only), cf8c007 G (BR-04 soaker before the dough, 15 min before the autolyse), 55b2cee H + b4e9031 I (ciabatta overnight fridge 14 h, start 21:00; all plans within 06:00–22:00), 3a49e0e J (item 14 sentence), f118aac (toast step drawings renumbered), 8eb1eca K (four FAQ kinds; grundlagen marker: empty square with lower half black via inset shadow), 3124b88 TEXTE.md, e55cb86 (filter 2 × 2 under 430 px, FaqRegister fix, specs).
- For Valentin: baker sentence at the ciabatta (focaccia too?); "gärkorb großzügig bemehlen" stays at the seed step (that step puts the dough into the basket) — confirm; BR-01 overnight stays ca. 23 h; clock spans listed in the report.
- Open: SPEC §3/§4 kinds; export-texts lacks the new tool-wall measure; red already on HEAD pdf.spec:491, schedule.spec:97. Copies t5, t5tools.

### M done (Opus)
- 616a30d tool wall (1–3, 6–9: new last sentence "Du kannst sie aber genauso in einer Backform oder auf dem Blech backen.", FAQ equipment link out, "8 teile, ein maßstab" out, scale field out), 75e633f bake-mode mark off, 7c602fc starter TODO comment out, 44da14b impressum marks, fb05db7 source notes (TODO(valentin) removed, DRAFT_ constants renamed, faq/flours draft: false), 6e76ce0 export-texts + TEXTE.md (587 final / 1072 draft) + tests/fehlersuche-m.spec.ts (dist has no "entwurf", draft-tag or TODO), b45a697 stepDrawings. BR-08 preview mark stays (never live).
- Left in source only: [slug].astro TODO comments 28/29 (export-texts regex reads "draft text alternative of the crumb film"), 11-fingerprobe DRAFT_PRESS/DRAFT_STATES, 404 (43), sheetTips/pdf (42) → I6. PDF text not extracted (no pdftotext/pypdf in M's copy). Red seen (T5's toast plan): step-graphics:188, step-drawings:296, einbau-e4:39, step-carousel:567 laptop. Copies fehlersuche-m, fehlersuche-m2.


### Before the integration + night additions (Valentin, 2026-12-23 ~06:00, verbatim)
> Vor der Zusammenführung:
> - Hände angleichen: Den Finger in Bild 2 bis 4 der Fingerprobe angleichen. Das gilt aber auch für die anderen Grafiken. Dort haben wir auch Hände, und die sehen anders aus. Schau, was am besten an was angeglichen wird, damit alle Hände auf der Seite zusammenpassen.
> - 404-Zeichnung: Passt an sich schon. Die Mehlringe sind aber nur unterhalb des Schnitts. Wenn es nicht viel Aufwand ist, versuch noch einmal, dass der Laib so aussieht wie auf der Startseite, nur eben nicht aufgegangen.
> - Toast-PDF: Beide Handnotizen zur Butter bleiben.
> - Zeitplan: Die neuen Beschriftungen passen.
>
> Ergänzungen zum Nachtprogramm (Start weiter erst nach meinem Go):
> - Konsistenz prüfen: Passen die einzelnen Elemente auf der ganzen Seite zusammen, zum Beispiel Zeichnungen, Hände, Linien, Beschriftungen, Abstände, Schilder und Knöpfe? Genau so etwas wie die unterschiedlichen Hände soll dabei auffallen. Setz deine Verbesserungen gleich um, aber nur als Vorschlag mit Vorher-Nachher-Bild. Auf die Seite kommt jeder erst, wenn ich ihn freigegeben habe.
> - Testbesucher, ganz am Ende: Ein Agent, der die Seite noch nicht kennt, geht sie am Laptop und am Handy durch und versucht, ein Brot nur nach der Seite zu backen. Er schreibt auf, was unklar ist oder fehlt, und ändert nichts. Danach nichts Neues mehr anfangen.
- Before I6: HA (Fable) unifies all hands; G (resumed) 404 flour rings like the home loaf. Night programme additions noted (consistency proposals as before/after only; test visitor read-only at the very end).

### G 404 rings done (Fable)
- b665ebc flat loaf carries the banneton flour rings over the whole top (the --flat path drops the white cap behind the cut that the risen loaf has); home loaf files byte-identical (MD5 checked). Shots .shots/fehlersuche/g/404-ringe-*.


### Plan approved with answers (Valentin, 2026-12-23 ~06:30, verbatim)
> Der Plan passt, mit diesen Antworten und Ergänzungen:
>
> Deine fünf Fragen:
> 1. "Er wackelt dann und hat Blasen an der Oberfläche": bei beiden, Focaccia und Ciabatta.
> 2. "gärkorb großzügig bemehlen" beim Saatenbrot: passt so.
> 3. BR-01 über Nacht: "ca. 23 h" passt.
> 4. Texturen: Wir haben damals geprüft, dass ich sie verwenden darf. Den Namen der Seite weiß ich nicht mehr. Das Thema ist abgehakt. Erfinde in CONTENT-LICENSE.md keine Quelle.
> 5. main: ja, bereite die Schritte so vor, dass ich main auf den Stand bringe und dann pushe.
>
> Ergänzungen:
> - Der README-Entwurf und die reinen Prüfungen von 4, 5 und 7 dürfen parallel zu Punkt 2 laufen, die Korrekturen erst danach.
> - Die Konsistenzprüfung läuft auf jeden Fall heute Nacht. Setz die Verbesserungen als Vorschlag um und zeig sie mir morgen mit Vorher-Nachher-Bild. Auf die Seite kommen sie nach meiner Freigabe.
> - Der Test auf meinem echten iPhone kommt vor den Livegang, nicht danach. Schreib mir in den Morgenbericht, wie ich die Seite auf dem iPhone öffne und was ich mir dort ansehen soll. Falls Safari bei dir nicht startet, ist das besonders wichtig.
> - Prüf bei Punkt 4 auch die Uhrzeiten aller Zeitpläne: nichts vor 6 Uhr, und nach 22 Uhr backt keiner mehr.
> - Prüf im PDF bei 2×, ob die Zeile "backzeit pro laib wie bei 1×" jetzt vollständig dasteht. Sie war abgeschnitten.
>
> Mach zuerst die Zusammenführung fertig und sag mir Bescheid, wenn ich mir alles auf localhost:4321 ansehen kann. Das Go für die Nacht gebe ich danach.
- Into I6: focaccia gets the baker sentence too (normal text, at the doneness/bulk cue where it fits, both focaccia plans only where the ciabatta has it: the same-day plan); CONTENT-LICENSE: no invented source, replace the TODO with "Valentin checked at the time that he may use them; the source name is not recorded"; 2× sheet bake line complete. Night: iPhone check before go-live (morning report: how to open on the phone, what to look at).

### Go for the night + agent caps (Valentin, 2026-12-23 ~04:15 real clock, verbatim except one planning note given in sense; earlier "~05:xx/~06:xx" stamps in this file since ~04:00 were estimated too late)
> Ich gehe jetzt schlafen und gebe dir das Go für alles. Warte nicht mehr darauf, dass ich mir localhost:4321 ansehe. Mach die Hände, die FAQ und die Zusammenführung fertig und starte danach direkt mit dem Nachtprogramm, so wie im Plan besprochen.
>
> - Starte Punkt 2 erst, wenn die Testsuite nach der Zusammenführung grün ist.
> - Nichts pushen und nichts veröffentlichen.
> - Wenn du eine Entscheidung brauchst, schreib sie in den Morgenbericht und mach mit dem nächsten Punkt weiter.
> - FAQ, Hände und alle anderen neuen Sachen schaue ich mir morgen an. Schreib mir in den Morgenbericht, wo ich was finde, und den Befehl für localhost:4321.
> - Wenn ich danach noch etwas ändern lasse, wiederhol vor dem Livegang kurz die Generalprobe.
>
> (Planungshinweis, sinngemäß: bis 7:40 sparsam arbeiten, Fable für Änderungen am Vormittag aufheben.)
>
> - Bis 7:40: höchstens 2 Agenten gleichzeitig. Mach die Hände, die FAQ und die Zusammenführung fertig. Wenn danach noch Zeit ist, nur die Prüfungen mit Opus (Rezepte nachrechnen, Rechtschreibung, Linkvorschau, README-Entwurf).
> - Punkt 2 (Handy und kleinere Fenster) startet erst nach 7:40. Falls du vorher fertig bist, warte mit einem Timer bis 7:45 und mach dann von selbst weiter. Prüf die Uhrzeit mit "date".
> - Ab 7:40: höchstens 3 Agenten gleichzeitig.
> - Fable nur noch für: Hände und FAQ fertig machen, Punkt 2. Alles andere macht Opus, auch der Prüfer 2b, die Konsistenzprüfung und der Testbesucher.
> - Wenn Fable stoppt, mach die Aufgabe mit Opus weiter und warte nicht.
> - Committe nach jedem Schritt, damit nichts verloren geht.
- Schedule: HA + FQ (Fable) → I6 (Opus) → until 07:40 max 2 agents, only Opus audits (RM maths incl. clock 06–22 and 2× bake line, spelling audit, meta/preview audit, README draft) → 07:45 timer → point 2 H (Fable) once the suite is green, max 3 agents → 2b HP (Opus) → fixes of 4/5/7 (Opus) → 3 browsers (Opus) → 6 perf (Opus) → K consistency proposals (Opus) → 9 history rewrite → 10 dress rehearsal (Opus) → T test visitor (Opus) → morning report.

### HA hands unified (Fable, done 04:28)
- bf50a36 code + tests (tests/haende.spec.ts), 1a651db SPEC "Hands" rule (one hand, model = the approved E6a hand from 01/02/08; pointing hand = same hand with forefinger out; nail only on the testing/pressing finger; 24 px, 1.4x in the finger-test basket section).
- Changed: finger test panel 1 rebuilt from the shared hand (about 12 % smaller than G's, second stroke + ink dots, joint lines gone, nail stays); panels 2-4 and focaccia "Delle im Schnitt" now the forefinger with nail instead of the plain tube. 01/02/08/10 unchanged.
- Shots: .shots/haende/vorher-alle.png, nachher-alle.png, vergleich-1280.png, vergleich-390.png, seite/, vorher/, nachher/.
- For Valentin: hand in panel 1 slightly smaller than G's version; joint lines removed (one line to restore).
- For I6: red already at HEAD (not HA): step-graphics:188 br-05 night graphic 06 at step 100 vs expected 110 (T5 toast change), step-carousel:567 laptop. Manifest changes on all seven recipe index.html + CSS bundle. 11-fingerprobe.astro still has three TODO(valentin) comments from G. FQ's SPEC lines 111/124 left in the working tree.
- Copies: $TMPDIR/ha, $TMPDIR/ha-old.

### FQ live FAQ done (Fable, 04:40)
- f0878f1 home FAQ "Was ich gelernt habe" is now the lab notebook (draft C, note sheet 3): four topic tabs, question list left, punched sheet right with the category in handwriting instead of "gelernt:"; section height = longest topic (no jump); phone: answer as a sheet from below with blue margin line + two punch holes; filter by script (empty topics fade, counters), #frage-... links select topic+question (phone opens the sheet), #fragen-<topic> selects the tab; no JS / print: all answers listed. New visible words: "schließen ×", "07 / 21".
- Shots .shots/fehlersuche/fq/live-vorher-*, live-nachher-* (1512/1280/1024/768/390/360).
- Tests rewritten for the new markup (faq-accordion, bugs-k, design, durchsicht, round5, regression selectors, nacht-equipment:90, aesthetik-2309/2312); ?stil=2402c tests describe.skip (variant has nothing left to style). e5:112 green on phone.
- For I6: still red nacht-equipment :63/:103/:133 (test page data), regression baselines starter first screen / BR-01 plan / PDF BR-01, manifest. Dead leftovers .home-lessons__topic-heading in type.css:232, BaseLayout.astro:173, leverStyles.ts:80.
- Copies: $TMPDIR/fq, scratchpad/fq/.


### Agent cap raised (Valentin, 2026-12-23 ~05:40, verbatim)
> falls es möglich ist kannst du auch wieder normal mit 2-3 agents arbeiten ab jetzt
- Reading: cap 3 from now; point 2 still only after 07:40 (not changed). Read-only audits RM (maths) and OG (meta/preview) start now parallel to I6; their fixes only after point 2.

### OG link preview audit done (Opus, point 7 read-only)
- c3780b1 docs/nacht/og-linkvorschau.md; preview shots .shots/nacht/og/og-home.png, og-rezept-br-01.png, og-starter.png.
- No hard errors (domain, canonical, og/twitter tags, lang, favicons, OG images 1200x630 73-112 KB all OK).
- Technical fixes for later: T1 og:image:alt + twitter:image:alt (fallback fullTitle), T2 og:image:type, T3 unused icon-512.png, T4 /og/ and /pdf/ helper pages deployed (noindex, harmless).
- For Valentin: V1 home title only "pH4" (proposal "pH4 · Sauerteig-Rezepte"), V3 all recipe OG images same round loaf, V4 alt wording, V5 starter OG image has build date baked in, V6 square-crop safe zone, V7 Impressum noindex vs Datenschutz indexed.

### I6 integration done (Opus)
- Commits 2183386, da36e20 (2x bake line keeps "backzeit" on all 20 loaf sheets; BR-07 autolyse pdf line; focaccia baker sentence in the same-day plan after "+70 % Volumen"), 89e6a9e (B-088 chip maths), 219d064 (dead FAQ CSS), 26c629f (CONTENT-LICENSE: no invented source, iron textures + loaf-flat added), 8221d34 (export-texts + TEXTE.md), 602018a (SPEC + gusseisen.md), ef429b8 (work-plan box under the "bei etwa 22 °C" note on laptop), 44d8814 (FAQ reduced motion), 0ecb0e1 (equipment test page), d5458cf (test expectations with decisions cited), f62bd1d (6 regression baselines + manifest, every diff checked: starter plate, BR-01 plan, PDF BR-01), 978bcfd + 1604cea (PDF iron URLs via withBase; base-path WARN gone).
- Gates all clean: build 150 PDFs, base-path + domain build with check-links 0 broken, build:aesthetik, check 0/0/0, prettier, test:content, no entwurf/TODO in dist HTML or PDF text.
- Full suite 8369 tests, 18.4 min: 6594 passed, 1773 skipped, 2 failed only under load (tag-swing:143 mobile, einbau-e4:80 mobile-reduced; both 15/15 alone). Flaky with evidence: faq-accordion:131 phone (also at HEAD, FQ code), schedule:391 laptop. Counted as green for the point-2 gate.
- localhost: `cd ~/Projects/ph4 && npm run build && npx astro preview --port 4321` (not verifiable here: sandbox blocks local port binding).

### RD README draft done (Opus, point 8)
- 55aa91a docs/readme-entwurf.md: German note, English README draft, repo description (266 chars) + 14 topics. README.md unchanged.
- Finding: there are no React islands (no @astrojs/react, no client: directives); interactivity is Astro <script> modules. CLAUDE.md / PLAN 0.1 are out of date on that point (for Valentin; I do not edit CLAUDE.md).
- Placeholders for Valentin: why pH4 exists (own words), optional line about himself; four screenshots to take; GitHub About fields set by him; Lighthouse claim left out (no evidence in repo).

### SP spelling audit done (Opus, point 5 read-only)
- eabbd91 docs/nacht/sp-rechtschreibung.md. 174 HTML pages incl. the PDF source pages (no pdftotext in the sandbox; I6 extracted PDF text with pdfjs separately). Texts very clean.
- Clear fixes for after point 2: datenschutz.astro:57 missing space "Stoll.Du"; comma "je nachdem, wie weit" (br-01/02/03/04/06 two lines each); comma "vorausgesetzt, du hast" (faq/general.md:170).
- Held for Valentin, not auto: "Dinkelvollkorn Toast" vs "Dinkelvollkorn-Toast" in BR-05 sheet titles (his own note wrote it with a space); "1 bis 2 Mal", "Weizen- + Dinkelvollkorn", "darauf geben", "aufgestärkt", "Statt irgendeinem".

### RM recipe maths audit done (Opus, point 4 read-only)
- c728cf0 docs/nacht/rm-rezeptrechnung.md. 7 recipes, factors 0.5/0.75/1/1.5/2, 150 combinations page = schedule = PDF (pdfjs text): identical. No clear errors. 06:00/22:00 rule: no violations (earliest 06:30 BR-07 tag, latest oven end at 1x 20:28 BR-04 tag). 2x line complete on all 20 loaf PDFs.
- For Valentin: (1) hydration shifts 1 point at 0.75x (computed from rounded grams, deliberate; switch in bakersFields.ts:110); (2) at 2x the schedule counts one bake, second loaf ends by 21:16 at the latest, pot reheat not counted; "der zweite laib wartet im kühlschrank" also in one-day plans; (3) BR-04 "1 Handvoll" seeds fixed at every factor; (4) starter note "120 g → 200 g" does not scale; (5) BR-04 soaker note 15 min before the autolyse segment.
- Waiting for the 07:45 timer to start point 2.

### Point 2 starts (07:45 by `date`)
- Timer ended 07:45:04; suite green after I6. H (Fable) responsive pass started with h-responsive-brief.md. In parallel BR (Opus) read-only browser check (point 3 phase 1: WebKit/Firefox launch, console errors, screenshots); its fixes come after H.

### BR browser check phase 1 done (Opus, point 3 read-only)
- ba3404f docs/nacht/br-browser.md. Firefox 162 + WebKit 27.2 installed into the git-ignored .playwright-browsers, but neither launches in this sandbox (WebKit: XPC hiservices blocked, launch timeout; Firefox: "Could not find profile folder."). Chromium 24 pages x 2 sizes: no console/page errors, no failed requests, no overflow; all interactions OK.
- Fixes for after H: B1 viewport-fit=cover missing (env(safe-area-inset) is 0 in Safari; PartsSheet, BakeMode), B2 Safari may ignore ascent/descent-override of the handwriting font (measure with check-safari.mjs), B4 scrollbar-width fallback (optional). B3 range media queries (iOS < 16.4) and B5/B6 noted only.
- For Valentin (outside the sandbox): `PLAYWRIGHT_BROWSERS_PATH=.playwright-browsers node .shots/nacht/br/sweep.mjs webkit` (and firefox), `node scripts/check-safari.mjs webkit`; iPhone check list in the report.

### PF performance/contrast/keyboard audit done (Opus, point 6 read-only)
- fe7aae6 docs/nacht/pf-leistung.md. Lighthouse cannot run (port binding EPERM); Playwright slow-4G + 4x CPU instead. CLS <= 0.008, TBT 0; LCP home 390 4.85 s from the title reveal (design), recipes 3.2 s. axe 0 violations on 13 pages x 2 widths; keyboard: skip link, no traps, visible focus, Escape closes sheets.
- Invisible fixes for after H/HP: P1 re-encode sheet-flour/sheet-kraft AVIF (larger than WebP; A/B shot first), P2 gzip the dot .bin data (or check Pages gzip after go-live), C1 filtered-out FAQ tab aria-disabled + skip in arrow keys, K3 bake mode returns focus on leave, P7 SVG <symbol>/<use> dedupe (2-4 h, probably after go-live).
- For Valentin: K1 focus off-screen under the tall sticky parts list at 1280x800 (BR-03/04/05), P5 mill video 3.45 MB on /mehl/ desktop, P6 reveal LCP, B1 soft PDF preview / 404 loaf on retina, B2 BR-05 photos limited by originals, K2 tab order parts list before plan toggle.

### H responsive pass done (Fable, point 2)
- Commits 414d6fd (scripts/shoot-widths.mjs, scripts/jump-sweep.mjs), a8e5400 (starter type plate fluid 1024-768; home wordmark note with a short arrow onto "pH4" on phones/upright tablets), 04574f0 (/mehl/ sieve film at every width + diagram from 1200; five equal home flour bags; tablet wordmark capped so loaf + measure stay in the first screen), de24e80 (tests/nacht-h.spec.ts + updated tests), b3533fa (/mehl/ eye stays beside a long name at 360), 9408eea, 7bcc9f1 (manifest).
- Board .shots/nacht-h/vergleich.html (11 pairs). Nothing new dropped on phones except the long arrow (replaced); the upright sieve diagram 1024-1199 no longer shows.
- Assumptions: the short arrow also on upright tablets (same component). Questions for Valentin: (1) drop the 104 px starter plaque on phones? (2) sieve rule on /mehl/ ok? (3) feeding pictures two-up from 360 if the drawing loses 4 px ground line each side?
- Gates clean; full suite under load 58 red, followed up: aesthetik failures were a half-built dist-aesthetik (rerun green), regression:130 mobile home first screen expected (refresh after HP), faq-accordion:131 mobile fails here also before H, reveal:76 reduced flaky also before H, tag-swing/einbau-e4 rerun green.
- SPEC to record: type plate fluid 768-1024; sieve film always + diagram from 1200; phone wordmark note points at the lead.
- Next: HP (Opus) reviewer by screenshots; in parallel FX (Opus) invisible/clear fixes from SP/OG/PF in files H did not touch.

### HP review done (Opus, point 2b)
- e1b262c docs/nacht/hp-pruefung.md. No must-fix, no regression vs before, no horizontal scroll at any width. 6 should, 8 could (most already before H).
- H (Fable, resumed) fixes S2 (home FAQ phone gap under topic 01), S3 (first-screen reveal at 430x900), S4 (starter stage rows 768-899 one rule), K1 (/mehl/ nbsp "Weizen + Dinkel"), K7 (bake mode bottom padding) + SPEC rules. FX also does K6 (bake-mode scripted focus without full frame) and S5 (datenschutz space).
- For Valentin (morning report): S1 hide the starter plaque on phones (HP: yes), S6 loaf note on landscape tablet 1024x768 touch (does "Tablet" include landscape?), K2 centre the capped wordmark 900-1023, K3 recipe photo height 640-767 (scale only, never crop), K4 step drawing size jump at 856/1304, K5 feeding pictures two-up from 360 (HP: yes), K8 home landscape lead column. H's question 2 sieve rule: HP says fine.

### FX clear fixes done (Opus)
- bac2563 SP (a): datenschutz space, comma "je nachdem, wie weit" (also br-07/br-08, which the audit missed; round5 expects one FOLD sentence everywhere), "vorausgesetzt, du hast", TEXTE.md re-exported. 3026655 og:image:alt + twitter:image:alt = fullTitle, og:image:type for .jpg. 44d84d8 C1 emptied FAQ tab aria-disabled + skipped by arrows/Home/End; K3 focus back to the step bookmark after bake mode; HP K6 no blue frame on bake-mode open. 0018a4b P1 sheet-flour 113→45 KB, sheet-kraft 81→46 KB (pixel A/B: max 10/255, mean < 1; looks identical). 04e889a tests/nacht-fx.spec.ts + manifest.
- Assumptions: commas also in br-07/br-08 (same sentence); P1 re-encoded from the current AVIF (the CC0 source downloads are not in the repo).
- Not done (for Valentin / later): P2 .bin gzip, P7 SVG dedupe, viewport-fit=cover, handwriting font metrics in Safari, "Dinkelvollkorn-Toast", SP (b), OG T3/T4, V1-V7.

### K consistency proposals done (Opus, proposals only)
- 1a1a621 docs/nacht/k-konsistenz.md + docs/nacht/k-vorschlaege/01-07-*.patch (each applies alone to current HEAD). Board .shots/nacht/k/vergleich.html. Nothing in src/ changed.
- Proposals (need Valentin's approval): K1 PDF code tracking -0.01em → 0.04em; K2 /mehl/ chapter titles, "Über pH4", 404 title get the -0.01em of all other large headings; K3 "mehl" toggle label tracking like "plan"; K4 work-plan phase column 180 → 196 px (BR-01-04 jump 13 px between plans; overnight text column 16 px narrower); K5 flour-finder bread code 0.08em → --track-mono; K6 PDF schedule strokes 1.5/1 px → 2 px; K7 starter-page question kinds squares like home (visible; SPEC also allows the bar).
- Noted: BR-04 Saatenkruste hand is not in the SPEC list of frames with a hand (add it if it stays).

### H HP fixes done (Fable)
- e226589 S2 (home FAQ phone list ends with the chosen topic; desktop height fixed), S3 (fully visible on load = revealed at once), S4 (starter stages 768-879 all stacked), K1 (glueBlend "Weizen + Dinkel"), SPEC bullet "Widths in between (night task H)" with nine sub-rules. 5ce22bd specs, home-mobile baseline (diff checked), manifest.
- K7 not fixed: bottom padding only moves the cut (13 cut lines without, 31 with 12 px); "long steps may scroll" stays.
- Board now 14 pairs .shots/nacht-h/vergleich.html. .shots/nacht-h is 5.6 GB (prune after the morning).
- Open: /mehl/ 12 px overflow at 360-368 in mouse context only (hover popup).
- Next: point 9 history rewrite (no agent active), then 10 dress rehearsal incl. one full suite, then T test visitor.

### Point 9 history rewrite done (orchestrator, 2026-12-23 ~10:20)
- Runbook of A6 followed. Backup bundle .sicherung/ph4-vor-history-rewrite-20261223-1011.bundle (150 MB, verified; .sicherung/ is in .git/info/exclude, never committed). Rules = A6 rules + 13 new ones for the wording of this night (copy .sicherung/rewrite-rules-20261223.py).
- 1162 commits mapped, 711 data blocks changed; all hash references in files and messages remapped. Old → new map: .sicherung/commit-map-20261223-1011.txt (full old sha, full new sha).
- Checks on the copy: fsck clean, scan of all blobs of all refs empty, -G quick check 0, commit messages clean, build 150 PDFs without warnings, check 0 errors, test:content pass. HEAD tree differs only in 52 text files (wording + remapped hashes).
- main, origin/main, origin/build/overnight unchanged (c4c0847): no force-push needed. origin could not be listed from here (private repo, no credentials): Valentin runs `git ls-remote origin` before pushing; if any ref other than c4c0847 shows, stop.
- Rollback while the bundle exists: see the runbook (fetch the bundle refs back).

### Point 10 dress rehearsal done (Opus, GP)
- 0b6b099e docs/nacht/gp-generalprobe.md: ready to go live. Fresh clone, npm ci, workflow steps with the domain: check 0/0/0, test:content pass, build clean, 150 PDFs; check-links 0 broken; all 150 PDF combinations reachable and valid, no TODO/entwurf in PDF text or dist; 404 at root and deep paths; no CNAME (as intended), robots/sitemap with the domain; no ?stil switch, no source maps.
- 092962c5 test fixes only: tests/aesthetik-fixtures.ts skip as auto fixture (was a top-level beforeEach that only bound to the first file per worker, so aesthetik specs ran against the normal build without dist-aesthetik), bugs-k:152 measures only laid-out lines on phones.
- Full suite after the fix: 5427 passed, 1 failed (faq-accordion:131 mobile flake, 3/3 alone), 3055 skipped.
- Open: livegang.md line 37 note about the site address in the PDF is out of date (intended since einbau-e3); Node 22 / Linux Chromium only testable on the first real workflow run.
- Next: T test visitor (Opus, read-only), last step; nothing new after it.

### T test visitor done (Opus, read-only) and morning report
- a2ba357d docs/nacht/t-testbesucher.md, shots .shots/nacht/t/. Could bake BR-01 with an active starter. Blocked: no way to make an own starter from zero. Confused: which flour to buy in Germany; step 010 "füttern" without ratio and feeding flour missing in the parts list; substitutes for basket/pot scattered in the FAQ; "ca. 11 h" vs one-day plan starting the eve before at 21:00. Small: which bread first, autolyse "meistens weg", fixed 21:00 start, "foto folgt", starter label date = today. All as questions for Valentin, nothing built.
- docs/morgenbericht-2026-12-23.md complete (done, 30 decision points, where to look, localhost, iPhone test, go-live steps, cleanup). Night programme finished; nothing new after the test visitor.


### Equipment v2 done (Fable, 2026-12-23 evening)
- Valentin: box no longer jumps (keep), but too much blank paper and nothing aligned. ToolWall.astro: one top line (drawn piece via INK_TOP, title block, first text line), one axis, "gebraucht in" directly after the words; sheet as tall as the pot needs: 1280 651 → 399, 1024 769 → 539, 820 1015 → 623, 768 1015 → 645, 390 797 → 646 (pot 971 → 820).
- Pot rule out of the running text: hand note (MarginNote, no arrow) bottom left on the sheets of pot and roaster, text `TOOL_HAND_NOTES` in src/content/tools.ts (Valentin's words, lower case). TOOL_NOTES is gone; `Tool.handNote`.
- Tests: fehlersuche-w (shared lines, lower than before, no blank beyond the fullest sheet), tool-wall, fehlersuche-m items 1/2; manifest (index.html, index css); export-texts now also exports the pot sheet (its second class hid it) and the hand note; TEXTE.md 1679 rows.
- Boards .shots/equipment-v2/alle-acht-1280.png, alle-acht-390.png, vorher-*.png, vergleich.html.

Assumptions
- The roaster's sheet shows the same hand note (its only text was the old pot rule; "Topf und Bräter"), so it has no running text, only "gebraucht in".
- The hand note has no arrow (a remark on the whole sheet, like the schedule notes); an arrow would point at the measure "ø 22 cm".
- Phones keep Valentin's earlier fallback: seven parts one size, the pot longer (one size for all eight would add about 175px of blank paper to the other seven).
- 768–809px: the sheet drawing at 5px per cm (as on phones); beside the large drawing the title block would be 190px wide and its names would overflow.
- Confirmed by Valentin (2026-12-23, ~13:55): "Equipment: Passt so, wie es jetzt ist, auch der Bräter und die Höhe am Handy."

### Morning report points 1–6 built (Fable, M16, 2026-12-23)
- Valentin's decisions on docs/morgenbericht-2026-12-23.md section 2, points 1–6 (review HP: S1, S6, K2, K3, K5). Rules in docs/SPEC.md §1 "Widths in between".
- 1 Starter plate: gone on phones, upright and lying (starter.astro, `MOBILE_QUERY`); the head keeps no room for it. Tablets keep it (plaque at 768px, growing to 1024px).
- 2 Loaf note: hidden on every touch screen (HomeIntro.astro, `(hover: none) and (pointer: coarse)`), so also on a lying tablet; a laptop of the same width keeps it.
- 3 Wordmark: in the tablet layout (768–1023px, height ≥ 650px) the block of wordmark, loaf, note and lead stands in the middle where the first screen limits the wordmark (`--front-shift`, index.astro and HomeIntro.astro).
- 4 Recipe photo: in the phone layout the picture's height is capped by the first screen (`--hero-photo-cap`, rezepte/[slug].astro); the frame gets narrower by the photo's own ratio (`--hero-photo-ratio`), the photo is never cut. 640–767 × 800: 577px wide instead of 604–731px, the dimension label ends 12px above the bar.
- 5 Feeding pictures: two side by side from 360px on (container 320px, starter.astro).
- 6 Sieve rule on /mehl/: confirmed, no change; recorded as decided in SPEC.
- Tests: tests/nacht-h.spec.ts (points 2–5), starter-schild.spec.ts (point 1), step-carousel.spec.ts (360/375 two-up). Baseline starter-mobile, aesthetik manifest. Board .shots/morgen-1-6/vergleich.html.

Assumptions
- Point 3: the rule is the formula `(row − 1.44 × wordmark) / 2` in the whole tablet layout, not a switch at 900px: at 800px height it starts at about 790px, so 900–1023px is centred as decided and nothing jumps at 900px. Lower windows are centred from 768px on.
- Point 4: the rule is the height of the first screen, without a lower width limit: at 800px height it acts from about 615px on (no step at 640px); upright phones are not touched (photo lower than the cap). Head allowance 249px (two-line description, one-line name); a two-line name at these widths would put the label under the bar again.
- Point 5: under 384px the frame is narrower than the drawing (164px). Clipping, as proposed by H ("loses 4px of ground line"), does not work: at 360px it is 6px per side and the label "starter" ran over the frame. The drawing follows the frame's width there instead (360px: 152px, 93 %), against the family rule "never scaled" for these 24px of width only. Alternative for Valentin: move the labels in drawing 07 (file of the hands agent, not touched).
- Point 2: "tablet" is read as touch screen; touch laptops with a mouse as first pointer keep the note.

### Points 1–6 confirmed (Valentin, 2026-12-23)
- "Nein, die Fütterungsbilder bleiben so. Die Abweichungen bei den Punkten 1 bis 6 passen alle." Accepted as built in e166ec09: loaf note hidden on every touch-only device (also iPad Pro), wordmark centring by formula across 768–1023 px, recipe photo cap driven by window height, feeding drawings scaled to 93 % at 360–383 px (labels in 07-starter-fuettern.astro not moved).

### Morning report rest built (Opus, MB, 2026-12-23)
- Valentin's decisions on the remaining night points (docs/morgenbericht-2026-12-23.md; reports rm, sp, og, pf, br, readme draft).
- Saatenbrot: "1 Handvoll" Leinsamen at every amount, only at 2× "1 Handvoll pro Laib" (page and PDF). Ingredient field `scaledAmounts` (content.config.ts, `formatFixedAmount`/`glueFixedAmount` in scaling.ts); the cell breaks after "Handvoll", so the column keeps its width.
- Toast sheets: "Dinkelvollkorn-Toast" and "Weizenvollkorn-Toast" with hyphen (sheetModel.ts builds both from one rule). Nowhere else on the site.
- FAQ: "ein- bis zweimal die Woche"; Focaccia: "daraufgeben" (both plans).
- Not changed (Valentin): "Weizen- + Dinkelvollkorn", "aufgestärkt", "Statt irgendeinem Industriebrot", bread and variant names.
- Home share preview: og:title and twitter:title "pH4 Sauerteig-Rezepte" (`HOME_SHARE_TITLE`, site.ts); the browser tab keeps "pH4" (OG V1 is about the preview).
- Starter preview image: type plate without a date (TypePlate `undated`), the field "gefüttert" stays empty.
- Mill video: source only once a quarter of it is in view (OriginVideo.astro; was a 200px margin, which loaded it on the first screen at 1024–1512px).
- Home title on phones (MOBILE_QUERY): stands at once, no sweep (Reveal `stillOnPhone`, inline script before the first paint); larger screens keep the sweep.
- iPhone: viewport-fit=cover; `--page-margin` on phones is max(18px, safe-area insets), the FAQ sheet ends above the home bar and keeps clear of the notch lying down; parts bar, parts sheet and bake mode already padded. Checked with CDP safe-area insets (iPhone 15 upright 0/0/0/34, lying 0/59/59/21): .shots/mb-rest/safe-area-nachher/.
- README.md: the draft from docs/readme-entwurf.md without the placeholders for Valentin's sentences and the screenshots.
- Tests: tests/mb-entscheidungen.spec.ts; round5 (Handvoll at 2× and in the PDF), anpassung-a4 (toast titles).

Assumptions
- 1,5× keeps "1 Handvoll" (Valentin named only 2×).
- The tab title stays "pH4"; only the preview title changed.
- Sides lying down: the whole page margin follows the notch inset; the FAQ leaf gets concrete beside it instead of running under the notch.

### Consistency K1–K6 built (Opus, 2026-12-23; K7 rejected by Valentin)
- K1 PDF sheet code `.za__code` +0.04em like every stencil code (DrawingSheet.astro). K6 PDF schedule segments and legend swatches 2px like the bar of the page (SheetSchedule.astro).
- K2 −0.01em on the flour chapter titles, "Über pH4" and the 404 title (type.css, ≥ 768px). K3 label "mehl" with `--track-mono` like "plan"; the axes label `min-width` takes the tracking (`calc(8ch + 8 * var(--track-mono))`, RecipeToggles.astro), so BR-02 keeps Hell | Dunkel above Weizen | Weizen + Dinkel aligned (round7 43). K5 bread code on /mehl/ with `--track-mono` (BreadList.astro).
- K4 phase column 196px for every plan and recipe (WorkPlan.astro): 196 / 52 / 431 / 84 at 1280 in both plans, no jump on a plan switch.
- K4 line check (Valentin): all 447 step texts (7 recipes × 2 plans × 1280/390/360) measured; 87 ended on a single word (8 of them new by K4: BR-01–04 "Über Nacht" steps 010/020 at 1280), one split "2 | Streifen" (BR-07 at 390). Fix within the existing Z-03 rule: `.work-plan__step-text { text-wrap: pretty }` (type.css): 4 left (360 only, long last words "zurückfedert." BR-01/BR-04, "einarbeiten." BR-06), no step gets a line more, margin-notes tests pass. Board `.shots/k-einbau/vergleich.html`, crops `.shots/k-einbau/umbrueche/`.
- SPEC §1 (tracking, type and rhythm), §5 work plan, sheet A updated. Baseline recipe-br-01-work-plan-laptop, aesthetik manifest.

### Morning report rest, Valentin's answers (2026-12-23)
- 1,5×: stays "1 Handvoll" ("das ist ja nur ein größerer Laib"); only 2× reads "1 Handvoll pro Laib".
- README: the sections on `npm run fotos` and the Pages setup do not come back.
- Starter link preview: the field "gefüttert" is left out altogether (9426fdd3; plate 224px high there).

### Hands v2: variant A for every hand (Valentin, 2026-12-23)
- Valentin on last night's hands: "wie zusammengewachsen", "Fingerspitzen ausgefranst", the forefinger of the finger test "wie angesetzt". He chose variant A of the board (`.shots/haende-v2/varianten.html`) for all graphics, the finger test included, with a calm arm ("ohne Zittern").
- `shared-hand.ts` / `HandStrokes.astro`: four fingers with their own half-round tips and lengths, gap lines from the notches, a thumb with a web; no tremble, no second pull, no ink dots. Pointing hand of 11 seen on its back (forefinger out, three folded, thumb folded at the side), placed by a transform. Lifted finger (11 frames 2 to 4) and focaccia finger calm, with the same nail.
- Changed drawings: 01 (3 frames), 02 (near hand; the far hand lies behind the dough and shows its outline only), 08 (two hands, 4 frames), 10 frame 1, 11 frames 1 to 4, focaccia "Delle im Schnitt"; the "site" hand of the authenticity test page follows.
- SPEC "Hands" and the E6a line rewritten; tests/haende.spec.ts (new test for single fingers and the calm line), tests/echtheit.spec.ts, tests/step-drawings.spec.ts; aesthetik manifest. Sheets: `.shots/haende-v2/nachher-alle.png`, `nachher-alle-gross.png`.
- Assumption: the hand of 11 is 1.25 times (not 1.4 times) the hand of 01, as on the board Valentin chose from; larger pushes the wrist out of the frame.

### Home FAQ as open notebook, starter page without its question list (Fable, 2026-12-23)
- Valentin: "FAQ: Bau Entwurf B ein (aufgeschlagenes Buch), mit diesen Änderungen: Die Kästchen vor den Fragen kommen weg. Die Nummern bleiben. Die Registerreiter oben werden kleiner. Die Kategorie steht weiter auf dem Zettel." Drafts A, B, C in .shots/faq-v3/vergleich.html. Rule in docs/SPEC.md §4 item 6.
- Built (HomeLessons.astro, HomeLessons.css, src/lib/homeLessons.ts): one sheet of paper with two pages. Left the questions of the topic (number 01–21 in mono, question Display 20px, the chosen one with a 4px stroke of ink, no square, no black field). Right the answer: kind in the hand type, topic and "07 / 21", question 40px, answer, previous/next. Small register tabs on the top edge (plate about 32px, button 44px); the chosen tab is the only cast iron of the section. Key: the four labels only, no box, square or count; the counts per topic are gone.
- Nothing scrolls inside the book. From 768px the answers lie in one grid cell, so the book keeps one height (524px at 1280); only the equipment answer ("Was brauche ich am Anfang?") lets it grow (1345px). Before: 16 of 21 answers scrolled at 1280.
- Phones: no dialog any more. The book shows the question list, after a tap the answer in its place, in the page; a bar on top turns back ("←" and the topic, for screen readers "Zurück zu …"), Escape and the register tabs too; focus returns to the question.
- Links: `#frage-…` (all 21 checked on a fresh load, laptop and phone), `#fragen-<topic>` and `#gelernt` land on the right topic and answer. No link to a single question exists on the site; the recipe pages link `#gelernt`.
- Valentin: "Starterseite: Der FAQ-Teil mit den Fragen unten kommt ganz weg. Prüf, dass danach kein Link mehr dorthin zeigt." Section `#fragen-zur-seite` with its "Noch Fragen? →" box removed from starter.astro; `PageQuestions.astro`, `FaqItem.astro`, `getPageQuestions`, `getFaqNumbers` and their style rules deleted. No link to `#fragen-zur-seite` or `/#fragen-starter` is left in src, content, dist or the PDFs. The starter questions stay in the home FAQ.
- Tests: tests/fehlersuche-fq-live.spec.ts (all 21 answers: no scrolling, nothing clipped or overlapping; every anchor; phone page turn; axe), faq-accordion, bugs-k, design, durchsicht, nacht-h, anpassung-ei, aesthetik-2309/2402. Board with all 21 answers at 1280, 390 and 360: .shots/faq-v3/einbau/vergleich.html.

Assumptions
- "Die Kategorie steht weiter auf dem Zettel": read as the kind in the hand type (grundlagen, fail, faustregel, tipp), as on the sheet before. The topic stands beside the position on wide screens; on phones the back bar names it.
- The squares in the key went with the squares in the lines (the key explained them); the key keeps the labels.
- "Registerreiter kleiner": plate about 32px with Display 16px; on phones the tabs stay two by two at 36px. Under 380px the tab padding is 6px so "Backen & Aufbewahren" keeps to one line.
- The safe-area insets added for the phone dialog (uncommitted, last morning points) have nothing left to pad: the answer stands in the page and follows `--page-margin`.
- Left alone: `.faq-item` selectors in src/styles/type.css (file of the K agents) and in the aesthetics test variants 2309/2402/2405 (dead, they style markup that is gone).

### Hands v2 and FAQ draft B accepted (Valentin, 2026-12-23)
- "Die Hände passen, und die FAQ passt auch." (9eacfa70; 540b6183, a8f176dd). Next: finish the overlap sweep, then the dress rehearsal with the full suite.

### Overlap sweep (ue) done (a138fd14, 3924832c)
- Assumption (reported to Valentin): with the Saatenbrot parts-list fix (emboss padding 12px on lists under 340px), the word "Kruste" prints slightly over the light blind emboss at 1024px, as the existing rule already allows for long names.
- Dress rehearsal 2 started on 3924832c (report: docs/nacht/gp2-generalprobe.md).

### Dress rehearsal 2 passed, ready to push (2026-12-23 evening)
- GP2 (docs/nacht/gp2-generalprobe.md, 275bd627, d29a260e): all gates clean, suite 6712 passed / 4 known flakes, no site bug; three stale test-page expectations fixed.
- Privacy scan of all commits since the history rewrite (f0326bb4..HEAD, messages and added lines, rules of the rewrite): nothing found, no rewrite needed.
- docs/livegang.md: go-live order with "repo public before Pages", PDF address and build size notes fixed (16b214de and the next commit).
- main (c4c0847) is an ancestor of design/aesthetik: fast-forward possible. Final domain build of HEAD: exit 0, 150 PDFs, no warnings, check 0/0/0, test:content ok.
