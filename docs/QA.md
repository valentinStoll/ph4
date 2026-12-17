# pH4 QA checklist

Built from all of Valentin's feedback so far (BUGS.md rows marked "(Valentin)", progress.md, feedback rounds 1–3). Critics check every route × viewport (1512×860, 1280×800, 390×844) item by item and record pass/fail in the QA matrix in BUGS.md. An item that does not apply to a route is "n/a". SPEC wins over mockups; Valentin's explicit requests win over SPEC (and are written back into SPEC).

## 1. Scope

- **Q1 Only agreed elements.** Nothing on the page that is neither in docs/SPEC.md nor explicitly requested by Valentin (example: the amount toggle on BR-04 Saatenbrot was never agreed). Such things are removed or listed under Questions in progress.md.
- **Q2 No empty meta.** No kicker, subline or meta line without real value for the reader (example: "a4 · 1 seite"). Check every page.
- **Q3 No invented texts.** No personal text Valentin did not give; gaps are `TODO(valentin)`. Drafted content carries `draft: true`.
- **Q4 No verbatim copy** from content/rohmaterial-aus-chat.md (tests/paraphrase.spec.ts must pass).
- **Q25 Valentin's texts: keep his voice.** No colons or dashes as sentence structure, no list-like AI phrasing; plain sentences with periods. Only fix spelling and sentence structure.
- **Q26 No wall of text.** Long answers are split into paragraphs; no wall of text. Subheadings only where an answer clearly covers several things (Display, uppercase, like the starter page subheadings; clearly set off from the answer text).

## 2. Layout and typography

- **Q5 Rules sparingly.** Horizontal rules only where they really separate content; no rule directly above/below a heading that already separates.
- **Q6 Buttons.** Never wrap (white-space: nowrap), sit close to the text they belong to, ≥ 44 px tall on touch.
- **Q7 Headings vs body.** Headings (Display) are clearly distinct from body text on every viewport, including FAQ questions on mobile.
- **Q8 Same element, same style.** A repeated element looks the same on every page (e.g. starter "Fütterung" = recipe Stückliste: black bar, mm paper, numbered rows, mono values).
- **Q9 Above the fold / hierarchy.** Recipe hero text block vertically centred against the photo; mobile home: loaf first, small blue starter CTA below it.
- **Q10 No overflow.** No horizontal scroll, no clipped or overlapping text at any viewport.

## 3. Handwriting and notes

- **Q11 Notes point at their target.** Handwritten notes and arrows end exactly at their target (jar note arrowhead on the "=" line; work-plan margin notes at their step).
- **Q12 Schedule notes like handwriting.** Beispiel-Zeitplan notes written diagonally upward, not on one baseline, ticks/leaders slanted too; in a cluster fanned out (first steeper, last flatter); never colliding (1512, 1280, 768–1279, 390).
- **Q13 Notes have content.** No margin note that only repeats another text on the page.

## 4. Interaction

- **Q14 Interactive looks = interactive works.** Everything that looks clickable works (FAQ accordions, toggles, nav, PDF button) with mouse, touch and keyboard; visible viewfinder focus corners.
- **Q15 Matching downloads.** The PDF button downloads the PDF for the current plan × amount factor.
- **Q16 Motion.** Animations smooth, same easing family; page wipe without flash of unstyled content; `prefers-reduced-motion` respected.

## 5. Content rules (Valentin's answers)

- **Q17 FAQ placement.** General questions live once on the home page ("Was ich gelernt habe", two columns, accordions); recipe pages show only recipe-specific questions, otherwise a link to the general ones.
- **Q18 Baking facts.** Loaves: with lid 250 °C, without lid 220 °C. Doneness: colour only as a rough guide, main sign hollow knock on the bottom, thermometer as the safe method. Water/room temperatures only as tips (margin notes or FAQ), never in step texts. No pot size.
- **Q19 Starter amount.** Where the starter is prepared: make a bit more than the recipe needs.
- **Q20 Amounts wording.** "2× menge" stays open-ended; bake-time hint for other amounts sits directly next to the bake time in its step.

## 6. Build and regression

- **Q21 No dev UI in previews.** Screenshots/previews (PDF preview, og images) never show the Astro dev toolbar or other dev UI; they are generated from the production build.
- **Q22 Nothing silently disappears.** `tests/regression.spec.ts` passes; baselines change only intentionally and are looked at.
- **Q23 Images.** Correct photo per recipe (rund.jpg = BR-01 Weizenbrot, oval.jpg = BR-02 Vollkornbrot); placeholders "foto folgt" for recipes without photos.
- **Q24 Accessibility.** Semantic headings in order, alt texts, AA contrast for body text, keyboard reachable.
