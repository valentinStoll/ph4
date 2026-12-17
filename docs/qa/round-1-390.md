# QA round 1, viewport 390×844 (mobile, after round 4)

Fresh critic per route group. Only fails listed; everything else pass or n/a.

## Startseite + Starter

Fixed since the desktop runs: intro order and CTA, jar animation and reduced motion, grouped FAQ (tap, Enter), flour table stacks without scroll, answer subheadings 18 px, starter photo frame, no horizontal overflow, no copied 6-word runs.

Confirmed: Q6 /starter/ "Zu allen Rezepten" ~96 px below the last section, no nowrap (medium); Q3 jar rhythm "4–6 h" vs 3–4 h in the texts (medium, B-010); Q5 /starter/ rule under "So füttere ich ihn" and a bottom rule on the last section (medium); Q6 home "Zum Starter" 122×40, no nowrap (low; SPEC says 40 px); Q3 + Q8 visible "Entwurf: " prefixes on home starter box and /starter/ (low); Q2 /starter/ Schriftfeld repeats mehl/ST-00, now also the photo caption (low); Q8 home "foto folgt" placeholder label top-left vs centred in the hero (low).

New:

- Q14 + Q24, / (medium): tabbing through the recipe rows lets the centre-row photos expand/collapse, page height jumps 3921/4197/4472 px; the focused row ends above the viewport (focus corners hidden) while another row shows as active. Fix: freeze the centre-row photo while a row has focus, or scroll the focused row into view after the resize (ties into B-021).
- Q7, / (medium): FAQ heading levels barely differ on mobile: h2 "Was ich gelernt habe" 34 px, topic h3 28 px only 18 px below; the flour table title "Mehle" 30 px is larger than its topic "Mehl" 28 px. Fix: clearer step between h2 and topic headings, table title at or below the topic size.
- Q2 / SPEC §9, / (medium): stacked flour rows show Eiweiß without its label ("14,1 g" top right), the other values are labelled. Fix: show the eiweiß label.
- Q5, / (low): 1 px rule ~8 px under every topic heading (first item's top border); last FAQ rule ~37 px above the footer rule. Fix: no top border on the first item after a topic heading, no bottom border on the last item.
- Q2, / (low): "Alle Werte sind pro 100 g." directly followed by the bar label "werte pro 100 g". Fix: drop the bar label.
- Q8, / (low): tag column not reserved on mobile (untagged rows 0 px, tagged 81/95 px). Fix: one fixed tag column width per tagged topic.
- Q25, /starter/ (low): colon structures in the drafted starter texts ("…soll: Etwa die Hälfte…", "Beispiel: 50 g…"). Fix: plain sentences.
- Q16, / and /starter/ (low): Chrome's default tap highlight on the nav toggle, FAQ summaries and rows. Fix: `-webkit-tap-highlight-color: transparent` globally.

## Published recipes BR-01, BR-02, BR-05

Gone at 390: Q11 arrow offset, Q10/Q12 chip overlaps (vertical schedule), Q20 "schätzung" wrap, BR-05 Dinkel "0 g TODO", BR-05 bake hint without time, BR-05 invented oven time.

Confirmed: Q3 + Q8 BR-01 "An einem Tag" "Entwurf: " prefix on all 9 steps (medium); Q2 BR-05 TODO FAQ open by default (low); Q6 toggles/factors/scale toggle without nowrap (low); Q18 "Raumtemperatur"/"warm" in step texts (low, needs Valentin).

New:

- Q14, BR-02 (medium): the range "10–15 g Wasser" in step 050 does not scale (page and PDF), probably the word joiner in "10–⁠15 g". Fix: amount scaler handles ranges.
- Q15, BR-05 (medium): the PDF link ignores the Mehl toggle; Dinkelvollkorn gets the Standard sheet. Fix: PDFs per variant × plan × factor, href includes the variant.
- Q2, all three (low): mobile Schriftfeld right under the toggle restates "plan" and "dauer". Fix: hide those fields on mobile like objekt.
- Q25, all three (low): colon structures in drafted margin notes and FAQ answers ("klebeband ans gefäß: …", "Er gehört auf die Oberseite: …", "Am selben Tag: …"; the doneness note is Valentin's round-3 wording). Fix: plain sentences where the text is not Valentin's.
- Q3, all three (low): hero dimension line shows TODO placeholder sizes as fact (BR-05 25 × 11 cm while the sheet says "TODO größe"). Fix: hide while placeholder.
- Q3, BR-02 (low): Stockgare duration column "3–4 h" vs text and chip "4–5 h". Fix: same span.
- Q3, BR-05 (low): step 040 has an empty duration although the text says 10 min. Fix: fill it.
- SPEC §6, all three (low): vertical mobile schedule has no day labels; overnight plans show 21:00 and 06:00 twice. Fix: mono day label at each midnight.

## PDF section, 404, legal

PDF hrefs follow plan × factor (default, tag-1x, tag-2x, nacht-2x), files 200, one A4 page; preview shows the default sheet (SPEC §8, B-057). No overflow, focus corners everywhere, reduced motion static.

Confirmed: Q6 /404 button 156×38, no nowrap, no touch target (medium); Q5 rule above every legal H2 (medium); Q2 legal sublines repeat the H1 (low).

New:

- Q6/Q8, BR-01 + BR-07 (low): mobile PDF button inset 10 px from the text column (28–362 vs 18–372). Fix: span the text column, or note as intentional.

## Draft recipes BR-03, BR-04, BR-06, BR-07, BR-08

Pass on all five: hero placeholder and tag, plan toggle, parts sheet scaling (g and ml in step texts), PDF href per plan × factor, arrows at all factors, closing line, FAQ, MorphNav, focus, no overflow, no chip collisions in the vertical schedule, reduced motion, duration meta matches the bars.

Confirmed: Q11 bake hint inside the step-text span, doneness arrow points at the hint at 0,5/1,5/2× (BR-03, BR-04; medium); Q17 + Q3 BR-04 general question "Die Stockgare lief 12–16 Stunden", answer "4–6 h" contradicts the step (medium); Q2 TODO FAQ open by default (BR-07, BR-08; low); Q18 "kochendem Wasser", "bei Raumtemperatur" (low, needs Valentin); Q6 toggles without nowrap (low); SPEC §6 no day labels in the vertical schedule (low); Q25 "aufs rost" (BR-03, low).

New:

- Q15, BR-03 (medium): PDF ignores the "Roggen 10 %" variant (same as BR-05 Dinkelvollkorn).
- Q4, BR-03 (medium): FAQ answer has a 7-word verbatim run from the raw notes ("…fast schwarz. T65 mit Malz bräunt schneller."); tests/paraphrase.spec.ts misses it because it scans the raw .md where `answer:` splits the run. Fix: reword, and test the rendered question + answer text.
- Q3, BR-07 + BR-08 (medium): schedule chips contradict step durations (chip "stockgare ca. 3 h" vs step "ca. 2 h"; BR-07 tag chip 4 h vs step 3 h); those steps lack "ab dem Starter gerechnet". Fix: same span in step and chip.
- Q3, BR-06 (medium): FAQ "mindestens 13 %" vs Stückliste "mind. 12 % Eiweiß" (Valentin question already open).
- Q20, BR-06/07/08 (low): loaf bake hint ("15–20 min länger" at 2×) misleading for tray/tin bakes. Fix: no hint there (question open).
- Q11, BR-06 (low): note "ich nehme für focaccia warmes wasser." hangs on the Stockgare step instead of mixing. Fix: move it.
- Q25, BR-03/04/06 (low): colon structures (doneness note is Valentin's round-3 wording; BR-06 FAQ "…nicht auf die Type: mindestens 13 %").
- Q3, BR-06/07/08 (low): hidden dimension text says "Laib etwa 30 cm lang" for focaccia/ciabatta/baguette; TODO dimensions shown as fact; BR-06 header "1 blech" vs footer "backform".
