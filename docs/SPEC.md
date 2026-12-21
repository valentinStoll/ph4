# pH4 – design spec (binding)

Look: Swiss modernism with a touch of brutalism and the motif of a **technical plan**: strict grid, huge type, concrete background, parts list and title block on millimetre paper, pencil notes in the margin. One accent colour. Calm, but alive through small purposeful motion.

Live design canvas (all mockups, for humans): https://claude.ai/artifact/5i2X5rMsCcQb1Vig8cMDQK — pages "Finale Mockups", "Kleine Teile", "Animationen", "Zeitplan", "Rezept-PDF". Copies of the relevant mockup files are in `reference/mockups/`.

## 1. Tokens

### Colours
| Token | Value | Use |
|---|---|---|
| `--ink` | `#111111` | text, rules, frames |
| `--paper` | `#E9E7E2` | paper surfaces, text on ink/blue |
| `--muted` | `#4A4845` | secondary text |
| `--accent` | `#1A35C4` (Klein blue) | only for large elements/areas: active toggle, starter CTA, "ging schief" tag, schedule "genießen", focus corners, hover name colour |
| `--pencil` | `#3A3A3A` | handwritten notes |
| `--concrete` | `#B7B5B0` | fallback under the concrete texture |

### Type
| Role | Font | Notes |
|---|---|---|
| Wordmark "pH4", giant headline, codes (BR-02, ST-00) | Big Shoulders Stencil Display 900 | uppercase via `text-transform`; written as `pH4` in source |
| Recipe names, section headings, buttons, toggles | Big Shoulders Display 900 | uppercase, tight leading (.82–.9) |
| Body text, step text | Schibsted Grotesk 400/500 | 17–21px desktop, 16px mobile, line-height 1.45 |
| Numbers, durations, labels, meta lines | Martian Mono 400 | 9–13px, lowercase labels |
| Margin notes | Leonie Handschrift (own hand, Calligraphr; since 2026-12-21) | 12–17px in the old Rock Salt scale, × `--hand-scale` (1.6) in CSS, colour pencil or accent, rotated −1.5° to −3°, with hand-drawn arrow SVG. **Every note has a target** and its arrow tip lands within 12px of it at every breakpoint (asserted in `tests/margin-notes.spec.ts`); notes without a sensible target do not exist. Targets: loaf note → the ear of the loaf, jar note → the right `=` of the rubber band, work plan notes (if any) → the step text they comment on. |
| PDF body | Leonie Handschrift 400 | see §8 |

### Surfaces and textures (files in `public/assets/`)
- **Page background:** `concrete-a.jpg` tiled at 1024px over `--concrete`; a second layer `concrete-b.jpg` crossfades in and out over 14s (`alternate`, ease-in-out) to suggest moving light. Disable the crossfade under reduced motion.
- **Millimetre paper** (parts list, title block, PDF): `paper-fine.jpg` at 512px with a white wash and a white grid:
  ```css
  background:
    linear-gradient(rgba(255,255,255,.55) 1px, transparent 1px) 0 0/8px 8px,
    linear-gradient(90deg, rgba(255,255,255,.55) 1px, transparent 1px) 0 0/8px 8px,
    linear-gradient(rgba(255,255,255,.9) 1px, transparent 1px) 0 0/40px 40px,
    linear-gradient(90deg, rgba(255,255,255,.9) 1px, transparent 1px) 0 0/40px 40px,
    linear-gradient(rgba(255,255,255,.4), rgba(255,255,255,.4)),
    url(/assets/paper-fine.jpg) 0 0/512px 512px #ECEAE4;
  ```
- **Schedule bar fills:** dough is the dot raster "Teig" of the drawings (1.5px ink dots on a 6px grid, offset rows), the fridge the same dots on a 4px grid, both on white (Valentin, 2026-12-20; §12). The old `dither-light.png` / `dither-mid.png` are no longer used on the site.
- **Stippled loaf with oven spring:** `stipple-sprite.png`, 12 frames stacked vertically (each 900×581). CSS: `aspect-ratio: 900/581; background-size: 100% 1200%; mix-blend-mode: multiply;` keyframes over 8s: hidden → frame 0 at 4% → `steps(11, end)` to frame 11 at 50% → hold → fade at 100%. Reduced motion: show last frame.

## 2. Photos
- Keep the real background and light. **Do not cut out.**
- Colour look "Film & Teal" at 60 % strength over the natural image: slight warmth, matte blacks, fine grain, a hint of teal in the shadows. Apply at build or once with `tools/photo_look.py` (documented there). `public/photos/` already contains five graded examples.
- Photos 4:3 (recipe hero, crumb, list preview). Lazy-load below the fold.

## 3. Global components
- **MorphNav:** a small pill fixed top centre with two separate interactive elements: the wordmark "pH4" (stencil 22px) as a link to the home page "/" and the mono toggle button "rezepte +". The toggle opens the pill into a panel (width/height transition ~.5s `cubic-bezier(.2,.8,.2,1)`) that lists links only (Display 30px, one column, about 420px wide): "Start" first, then Starter and the recipes; "schließen ×" closes. There is no photo preview (Valentin dropped it). Hides on scroll down, returns on scroll up. Keyboard: Esc closes, focus trapped while open. Every page has an obvious way home: the pill wordmark and the footer "pH4", both links to "/".
- **Buttons:** 2px ink frame or filled; hover = **viewfinder corners** (four 12–16px corner brackets in accent scale in). Exception: the starter CTA/button uses **fill from bottom** in accent.
- **Focus (keyboard):** viewfinder corners in accent (same as hover), never remove focus visibility.
- **Footer:** stencil "pH4" (link to "/") left; mono links impressum · datenschutz · github right (GitHub link: https://github.com/valentinStoll until the repository exists, Valentin round 3); 2px top rule.
- **Tags:** "ging schief" = accent fill, paper text; "abkürzung" = 1px ink outline. Mono 10px.

## 4. Home page (`/`)
Order (see `reference/mockups/Final-Start.dc.html`):
1. MorphNav pill.
2. Giant "pH4" in stencil, line-height .82, `font-size: clamp(240px, 45vh, 50vw)` (bounded by the viewport height so the first screen holds the intro; mobile ≤767px: 43vw). Reveal: Fade & Sweep (§7).
3. Two-column intro: left short text (TODO(valentin)) + starter CTA "Zuerst: Starter füttern" with code ST-00 (accent filled); right the stippled loaf with oven spring, an accent dimension line "Länge × Breite" (no height) and a handwritten note "das ohr! entsteht im ofen…" with arrow. Intro padding-top `clamp(16px, 2.8vh, 48px)`; the loaf column is half the row (starts at the horizontal centre of the viewport, pinned to the right edge), the text column takes the rest. The larger loaf (height = half the row × 581/900) rises into the empty space to the right of the wordmark: the intro is pulled up by the height beyond the former 34vh so loaf, dimension line and CTA keep their place above the fold (from about 1680px wide the wordmark and the loaf overlap horizontally but stay separated vertically, so they never collide).
4. Starter section (mobile: full-bleed ink box, text left and a compact animated ASCII jar (12×7 characters, 11px mono, 120px column, bottom-aligned) right, as in Final-Mobil-Start (Valentin, 2026-12-16), reduced motion static; button "Zum Starter" 40px high, 14px padding, 18px label, accent fill a third up): code ST-00 row, ASCII jar animation (starter rises and falls in a ~14s loop, `=` marks the rubber band) with note; heading "Erst der Starter", short text, rhythm rows "gefüttert / verdoppelt, jetzt backen / fällt wieder zusammen" highlighted in sync with the jar; button "So füttere ich ihn" (fill from bottom). Source logic for the jar: see `JAR_JS` in `reference/mockups/Final-Start.dc.html`.
5. Recipe list: rows with code BR-0X (stencil), huge name (Display, clamp(84px, 9.5vw, 136px)), plan + duration right (mono). Hover/focus: name turns accent, viewfinder corners, graded photo (4:3, row height, rotated −2°, 2px ink outline) appears. The photo starts 24px after the end of the name (measured per row, CSS only) and is as tall as its own row (name line box + 12px, 4:3; about 169×129px at 1512, 153×117px at 1280) so it never reaches another row's name; it never covers a name. If it does not fit to the right of the name, it is pulled back to the row's right edge (may overshoot it by 24px into the page margin). The hovered/focused row's plan and duration fade out (.25s) so no text sits under the photo. Mobile: the row in the vertical centre of the viewport becomes active and expands its photo below.
6. "Was ich gelernt habe" (Valentin round 4, variant A): the general questions grouped by topic, in this order: Erste Schritte, Starter, Teig & Gare, Backen & Aufbewahren, Equipment (review round, P-06: the topic "Mehl" was removed with its only question). Each topic is a Display heading (56px, mobile 28px; between the 72px section heading and the 40px questions) with its accordion questions below (same FaqItem as on the recipe page), full width, no rule between topics. A question keeps its small tag (ging schief / abkürzung) if it has one; in a topic where any question is tagged, the tag column is reserved for all. The question "Welche Mehle verwende ich?" answers with the flour table (§9).
7. Footer.

**Above the fold (binding, task 3.1b).** At laptop 1512×860 (14" MacBook default scaling minus browser chrome; Playwright project `laptop`) and at desktop 1280×800, without scrolling: the "pH4" wordmark, the complete oven-spring loaf incl. dimension line and its label, the margin note and the CTA "Zuerst: Starter füttern" are fully visible. Mobile 390×844: at least wordmark + loaf (incl. dimension line). Sizes scale with `clamp()`/`min()` on vh and vw so taller screens still get larger type; never fix this by removing or reordering elements. Asserted in `tests/above-the-fold.spec.ts`; later changes must keep it green.

## 5. Recipe page (`/rezepte/[slug]`)
Order (see `reference/mockups/Final-Rezept.dc.html`):
1. MorphNav pill.
2. Hero: left code (stencil), name (Display, `clamp(72px, min(10vw, 14vh), 150px)`, line-height .9, hyphenation as fallback; mobile 64px), subtitle, meta line (mono: with 2+ plans only the duration of the active plan, e.g. "ca. 24 h", because the plan toggle sits right below; a recipe with exactly one plan has no toggle, so the meta line reads "<plan label> · <duration>", e.g. "an einem tag · ca. 12 h"; the yield "1 laib" is in the Stückliste header); right the graded loaf photo (4:3) with accent dimension line "L × B cm". Photo column `min(7/12 of the row, 52vh × 4/3)` (photo at most 52vh tall), text column takes the rest. Hero padding `clamp(10px, 1.6vh, 28px)` top (heading sits higher) / `clamp(28px, 4.4vh, 60px)` bottom (space between subtitle and the first divider). The subtitle reserves two lines (`min-height: 2 × 1.45em`, gap above `clamp(18px, 2.8vh, 30px)`); the above-the-fold rule also holds with a two-line subtitle. gap hero/toggles → body `clamp(24px, 3.3vh, 56px)`.
3. Toggles as square segments (2px ink frame, active = accent fill, paper text): **Mehl** (only variants Valentin tested, e.g. Standard / Dinkelvollkorn / Weizenvollkorn) and **Plan** (Über Nacht / An einem Tag). Toggling swaps quantities and steps without reload.
4. Two columns: left sticky aside (4/12): **Stückliste** (black header bar, millimetre paper body, numbered rows: pos · amount (mono, right-aligned) · ingredient; footer "gärkorb rund ø 22 cm" (Valentin round 7: round basket ø 22 × 9,5 cm for loaves up to 1000 g, oval rattan basket 25 × 15 × 8 cm) + accent link "andere menge"), **Schriftfeld** (title block: objekt / blatt / plan / dauer / stand), crumb photo framed like the Stückliste (2px ink border, paper ground) with a caption bar at the bottom: black label cell "detail" (Display, paper text) and mono caption "krume · <recipe name>", separated by 2px ink rules. Right (8/12): **Arbeitsplan** table: phase (Display 34px, rowspan) · AG number (mono 010, 020…) · step text · duration (mono, right). Pencil margin notes with arrows where relevant. Closing line "Geh nach dem Teig, nicht nach der Uhr." in handwriting (the own hand, pencil, rotated like the margin notes, no arrow), not as a body sentence. Margin notes carry real content (a tip for their step), never a repeat of another text on the page.
5. **Beispiel-Zeitplan** (below the work plan, as extra info): see §6.
6. "Was ich gelernt habe" as accordion (`<details>`): tag + question (Display 40px) + "+" rotating 45° when open; answers 19px. Only recipe-specific questions; general ones live once on the home page, a link below the list leads there (§9).
7. Footer.
- "andere menge": small option to scale the dough; scales all amounts. Standard size is Valentin's basket. The label stays open-ended ("2× menge"): no claim whether 2× means two loaves or one big one. The rough bake-time estimate for other amounts shows only directly after the bake time in the work-plan step marked `bake: true` (not in the Stückliste), hidden at 1×.
- **Only agreed elements.** A recipe page holds exactly the elements listed in this section; no extra amount/size toggles (BR-04 has no "groß" variant), no kicker or meta lines without value. Every recipe has one Stückliste variant per flour variant Valentin tested.
- **Baking facts (Valentin, round 3).** Loaves bake with lid at 250 °C and without lid at 220 °C. Doneness: colour is only a rough guide (not too dark); main sign is the hollow sound when knocking on the bottom of the turned-over loaf; the thermometer is the safe method, especially for big loaves (core temperature 96–98 °C only where the FAQ already has it, marked TODO(valentin): confirm). Water and room temperatures appear only as tips (margin notes, FAQ), never in step texts. No pot size anywhere. Where the starter is prepared the step says to make a bit more than the recipe needs, so enough is left for a fresh starter.
- **Above the fold (binding, task 3.1b).** At laptop 1512×860 and desktop 1280×800, without scrolling: name, hero photo incl. dimension line, toggles, the Stückliste header bar and the Arbeitsplan heading are fully visible (asserted in `tests/above-the-fold.spec.ts`, same rules as §4).
- **Mobile** (`reference/mockups/Final-Mobil-Rezept-Ganz.dc.html`): single column; hero, toggles (full-width segments), work plan in the foreground, schedule vertical, FAQ. The parts list lives in a **black bar fixed to the bottom** ("Stückliste · 6 zutaten ↑") that opens as a sheet over the page. The closed bar and the hidden stacked list are plain CSS (present on the very first paint, also after View-Transition navigation; no script needed); without JS a `<noscript>` style shows the stacked list instead and hides the bar. Fallback if this proves impractical: stacked (parts list before work plan). The label stays "Stückliste" (Valentin, round 3); the sheet has no toggles, its close control stays at the top, pill and tap sizes stay as built.

**Kicker lines (mono lines next to or above headings).** Only information that is not repeated within the same screen: sheet codes (ST-00, BR-01), counts ("3 brote"), duration/plan meta in recipe rows, the starter rhythm in the home starter row, the plan duration (plus the plan name for single-plan recipes) in the recipe hero. No instructions ("antippen zum aufklappen"), no captions that repeat the heading ("zeiten nur als beispiel" under "Beispiel-Zeitplan"), no restating of the toggle or Stückliste values. One style: Martian Mono `--fs-mono` 12px (mobile 10px), lowercase, `·` only between two real values.

## 6. Schedule bar ("Beispiel-Zeitplan")
Reference: `reference/mockups/Zeit-Runde5.dc.html` (desktop), `Zeit-Mobil2.dc.html` (mobile).
- One horizontal bar, 46px high, roughly true proportions (in the overnight plan the fridge is clearly the biggest part; the same-day plan only chills the banneton briefly), starting at the plan's own start time (overnight plan: the **evening before**, starter out of the fridge + feed, then morning feed, mix, etc.; same-day plan: morning feed)
- Segment fills: starter = light diagonal hatch, dough at room temp = dot raster "Teig" (6px grid), fridge = the same dots on a 4px grid, oven = ink. 1px ink borders. Labels in white chips (mono 10px, two lines: name / duration), right-aligned inside the segment.
- Hand steps = 3px ink ticks crossing the bar; above them **handwritten notes** (own hand, 11px × `--hand-scale`, pencil, rotated −1.5°) on up to three levels so nothing overlaps; the last note right-aligned.
- Below the bar, always: example clock times, the start time first (left end under the bar), then every full third hour of the day (mono 10px), each centred under its own small tick (vertical: right-aligned against a tick, left of the bar); a third-hour label closer than ~7% of the span to the start time is dropped; then the day labels (vorabend / tag 1 / tag 2; days shorter than ~2.5h stay unlabeled). No clock toggle and no daypart labels. The start time comes from the recipe data (e.g. 21:00 the evening before; the same-day plan 07:00).
- Ends with a small accent box "genießen", same height as the bar.
- Follows the Plan toggle (Über Nacht / An einem Tag).
- Mobile: the same bar vertical, notes in a column to the right, chips in their own column.
- Data comes from the recipe file (§9), not hard-coded.

## 7. Motion (tempo "mittel": ~0.7s base, `cubic-bezier(.2,.8,.2,1)`)
Reference: `reference/mockups/Motion*.dc.html`.
- **Fade & Sweep with dotted edge** for headings on enter (once per element, IntersectionObserver): a band with halftone-dot edges (`radial-gradient` dots masked by a linear gradient) travels across; behind it the text unmasks via a moving `mask-image` and sharpens from 8px blur. Used for the giant "pH4" on load and section headings. Needs polish: smooth, no jank, ~1s.
- **Buttons:** viewfinder corners (hover/focus); starter: fill from bottom.
- **Page transition:** blue wipe (accent panel covers ~420ms, content swaps, uncovers by ~920ms). Use Astro View Transitions. Alternative kept in mind: millimetre sheet sliding over (do not build).
- **MorphNav** as in §3.
- **Oven spring** sprite and **ASCII jar** loops as in §1 and §4.
- Everything off or instant under `prefers-reduced-motion`.

## 8. Recipe PDF (one per recipe)
Reference: `reference/mockups/PDF3-4-Lebendig-Spalte.dc.html`. A4, design over printer-friendliness.
- Left sidebar (260px) on concrete: stencil "pH4", code, recipe name (Display 44px), parts list on millimetre paper, meta lines, URL at the bottom. Exactly like the mockup.
- Right on millimetre paper: "So mach ich's:" and only the essentials in the **own hand** (23px; Caveat had ~29px), daypart as a left column with blue underline, short lines slightly tilted (±0.6°), one ringed value (e.g. +50 %), section rules between dayparts. One tip in the own hand (accent). Signature "– Valentin, MM/JJ".
- Build: one print page `/pdf/[sheet]` per recipe × plan × amount factor with `@page { size: A4; margin: 0 }`, each rendered to its own PDF at build time with Playwright (`scripts/build-pdfs.mjs`; default plan at 1× keeps `<slug>.pdf`, others `<slug>-<plan>-<factor>x.pdf`). The recipe page section "Rezept zum Mitnehmen" (preview of the default sheet, one line of text, button "PDF laden") links to the file matching the current plan and amount (Valentin, round 3). Since 2026-12-21 Valentin's own handwriting font (Calligraphr, "Leonie Handschrift", `src/assets/fonts/`) replaces Caveat and Rock Salt everywhere.

## 9. Content model
Recipes as Markdown/MDX content collection `src/content/recipes/*.md` with frontmatter validated by zod:
```yaml
code: BR-02
title: Vollkornbrot
subtitle: TODO(valentin)
order: 2
loaf: { lengthCm: 30, widthCm: 20, basket: "gärkorb rund ø 22 cm" }  # Valentin round 7: round basket ø 22 × 9,5 cm (loaves up to 1000 g), oval rattan basket 25 × 15 × 8 cm
photos: { loaf: /photos/oval.jpg, crumb: /photos/krume.jpg }
variants:            # flour toggle; first = default
  - id: standard
    label: Standard
    ingredients: [{ amount: 285, unit: g, name: Weizenmehl 1050 }, …]
plans:               # plan toggle; first = default
  - id: nacht
    label: Über Nacht
    duration: ca. 21 h
    steps:
      - { phase: Mittags, text: "…", pdf?: "…", duration: "45 min", note?: "…" }
    schedule:        # for the schedule bar, hours from start
      start: { day: vorabend, clock: "21:00" }
      segments: [{ from: 0, to: 12, kind: starter, label: starter, duration: über nacht }, …]
      ticks: [0, 12, 16, …]
      notes: [{ at: 0, text: "starter aus dem kühlschrank, füttern", row: 0, align: left }, …]
faq:
  - { tag: ging schief, question: "…", answer: "…" }
```
**FAQ placement (Valentin, round 3).** General questions (not tied to one recipe, e.g. "Wann ist die Stockgare fertig?", starter sluggish, oven spring in general) live once in `src/content/faq/general.md` (`entries: { topic, tag?, question, answer | flours: true }`, `draft: true`; `topic` is one of `GENERAL_FAQ_TOPICS` in src/lib/faqTopics.ts, so new questions are added with their topic). The flour list lives in `src/content/flours/flours.yaml` (intro, groups of flours, rules); the site shows Mehl · Herkunft · Eiweiß · Besonderheit · Wofür, the `fiber` values stay in the data but are never shown (Valentin: not reliable); "keine Angabe" shows as "–". Desktop: table in the Stückliste language; mobile: one stacked block per flour and are shown only on the home page ("Was ich gelernt habe", anchor `#gelernt`). A recipe's `faq` holds only recipe-specific entries (may be empty); the recipe FAQ section always ends with a link to the general questions. Questions that appeared in several recipes were moved there once. No new questions are written; drafts stay marked as drafts.
Work-plan steps may carry `bake: true` (the step where the bake time appears; the bake-time hint for other amounts renders there) and `note` (margin note).
PDF sheet lines (Valentin, B-092): one line per step of the sheet's plan, grouped by daypart. A step may carry an optional short `pdf` wording for its sheet line (`{ phase, text, pdf?, duration, … }`); without it the sheet shows the full step text. Lines are never cut automatically; the step duration follows after " · " unless the line already names it (the bake step keeps its own times). Weighed amounts (g/ml) in step texts and `pdf` lines scale with the amount factor like the parts list. The tip is one line: the first step note, else the first FAQ answer, that fits one line; else a TODO placeholder.

Recipe frontmatter also carries `published` (boolean, required) and an optional `draft` (boolean, no effect on the site). Unpublished recipes are left out everywhere: routes, home list, MorphNav, sitemap, PDFs, og images (round 6: BR-01 to BR-07 published, BR-08 not). The env switch `PH4_SHOW_UNPUBLISHED=1` (build or dev) shows them for a preview, with a small mono "entwurf" tag (home row, MorphNav, recipe hero). Without photos a recipe shows a "foto folgt" frame.
Starter page `/starter` (ST-00) uses the same layout family with its own fields (rhythm, feeding ratio).

## 10. Small parts
- **Favicon:** stencil "pH4" in ink on the concrete texture with the stippled loaf faded behind (reference `Klein-Favicon3.dc.html`, variant i). Generate 16/32/48 ICO + 180 apple-touch + 512 PNG + SVG fallback with `scripts/build-icons.mjs`.
- **Link preview (OG image, 1200×630):** graphic: concrete, stencil "pH4", recipe name in Display, mono meta line, stippled loaf bottom right (variant a). Generate per page at build. Known issue: the round loaf does not fit Toast; acceptable for now, note it.
- **404:** "404" stencil, "Diese Seite ist nicht aufgegangen.", short text, button "Zu allen Rezepten", a flattened faded loaf.
- **Impressum / Datenschutz:** simple pages in the same layout; texts TODO(valentin) (German § 5 DDG; no trackers, self-hosted fonts → minimal privacy text).

## 11. Open points (do not block on these)
- Top 5 recipes and all personal texts (Valentin).
- Real loaf dimensions per recipe.
- Mobile: dimension line on mobile not yet correct. (Answered round 3: bar label stays "Stückliste"; hover photo size, pill/tap sizes, top close control stay; no toggles in the sheet; domain/site config unchanged until launch; paper focus corners on dark surfaces ok; dimension label ink with blue line ok.)
- Toast OG image.
- Domain (e.g. ph4-sauerteig.de) decided at the end; build with a configurable `site` URL.

## 12. Drawings and the five visual languages (style round, Valentin 2026-12-20)
Source: `docs/grafik-stil-analyse.md` with Valentin's choices. Code: `src/styles/drawing.css`, `src/components/DrawingPatterns.astro`, `src/components/step-graphics/shared-*.ts`.

The site speaks five visual languages. The differences between them are wanted; only inside one language is everything unified.
- **Line drawing ("Zeichnung"):** tools, hand moves, measures. Equipment sheet, work-step drawings, the small drawings at the work plan, flour bags and breads of the flour finder.
- **Stippled loaf:** the bread as a picture (home, OG image, 404). Untouched by the rules below.
- **ASCII jar:** the living starter. Untouched by the rules below.
- **Schedule fills:** time. Hatch = starter, dot raster = dough (the same raster as in the drawings), ink = oven, white = cooling.
- **Pencil:** Valentin's voice (margin notes with their hand-drawn arrows, schedule notes).

Rules of the line drawing:
- **Lines:** 2px visible edge of a vessel or tool, 1px for everything else, dashed 6/4 for hidden / before / later (3/2 only for runs too short for 6/4), dash-dot for a centre line. Butt ends, mitred corners.
- **Dough is always 1px**, loose or in a vessel, also in the small drawings of the work plan.
- **Vessels:** a view is a 2px outline. A cut through thick material (cast iron, ceramic bowl) is solid ink in the thickness of the material. A cut through thin material (glass, sheet metal) is the 2px line. The cane basket in section is a chain of 1px rings.
- **One pot:** the equipment pot is the pot of drawings 05/06 (`shared-pot.ts`), as a view, with the same loop handles and knob. Its body is 11 cm high without the lid (Valentin's measure, decided 2026-12-20); the baked loaf of drawing 06 is 9 cm high and stays 1 cm below the rim.
- **Scale, two levels:** "Typologie" 5px per cm (equipment sheet) and "Arbeit" 6px per cm (work-step drawings and work plan; the loaf is 120px wide in the pot). Details at a larger scale: drawing 07 (starter jar, free scale), the cut frame of drawing 05 and the dimple in section of the focaccia (twice the scale "Arbeit", 12px per cm, so the 1 cm cut carries its measure). An overview at half the scale, 3px per cm: the ciabatta from above ("Teilen"), because the dough of the double amount is wider than the square at 6px per cm. Fixed size, never fluid.
- **Rasters, one family, defined once:** "Teig" = 1.5px dots on a 6px grid, offset rows (dough and starter); "Mehl" = finer loose dots on a 5px tile. The grid is 6px on screen at every drawing scale. No raster finer than 4px.
- **One arrow:** 1px line, solid head 7 × 5px (`shared-arrow.ts`), also in the work plan.
- **Hands** only where the grip is what the frame says (01, 02, 03b); tools are drawn without a hand.
- **The oval banneton** is 25 × 15 cm; drawing 04 draws it in that proportion and writes no measure.
- **Words in a drawing:** mono 10px lowercase. A word that means a point hangs on a leader line; a bracket with ticks is for a stretch; a word for a whole state may stand free. Captions "number | word" under each frame; drawing 06 is the exception (two states, temperature in Display at 34px, time in mono).
- **Type:** every text at a drawing comes from the type scale.
- **Colour:** ink only; the one blue is a measure. No grey tones.
- **Named exceptions (Valentin):** the crust halftone of the breads and the hatch in the stamp of the flour bag stay as they are; the grey of breads that cannot be baked with the chosen flour is the only exception from "no grey tones".

### Pictures at a work-plan step (work-plan rebuild, Valentin 2026-12-20)
Code: `src/components/StepCarousel.astro`, `src/lib/stepCarousel.ts`, table `src/lib/stepDrawings.ts` (`stepPicturesOf`).
- **One place per step:** all drawings of a step stand in its step carousel, a box, in the text cell. The phase column holds the phase name only; no step has a row of drawings.
- **One frame at a time**, centred in the square picture of the box at the size it was drawn (no scaling: lines and scale stay as above). The square is the same everywhere, so nothing moves when the frame changes.
- **Strip (Valentin 2026-12-20, addendum):** under the square a dark strip (ground `--ink`, words in `--sheet`, 8px/10px padding, at least 51px high). It holds the move of the hands ("Dehnen", "Falten (Coil Folds)") in Display 16px and under it the words of this frame in mono 10px lowercase ("rand greifen", "bis +50 % volumen", at the bake "35–40 min, mit deckel"). The words explain only the frame: no frame numbers, no note lines ("schüssel ¼ drehen, insgesamt 4×"), no "beschriftungen entwurf" line; drafts stay marked in the source (`TODO(valentin)`). The move stands in the strip, not above the box: the box is one closed object, and a picture without words of its own ("Kneten") still has its strip. The titles of 03 and 03b are "Einrollen" and "Spannen"; the check page keeps the long names of the drawings. Markup and styles: `step-graphics/StepCaption.astro`, `step-graphics/step-frame.css`.
- **Box (Valentin 2026-12-20, addendum):** a 2px ink frame, square corners, 196px wide at every step of the site. Its picture is a square of 192px on `--sheet` (the size of the biggest drawings: drawing 05 is 186px high, drawing 07 and the focaccia tin from above 184px), then the dark strip. The temperature of a bake stands large (34px) inside the square above the vessel.
- **Place:** at the far right of the plan while the table is at least 780px wide (1512): under the duration of the step, flush with the right edge of the table, reaching over the duration column, so the durations stay in one column and the step text only gives way by the rest of the box. Under the text, flush left, in a narrower table (1280) and on the phone (before the duration; the same 196px box). A phone on its side is wide enough: the box stands beside the text inside the text cell, level with the first line.
- **Run:** the next frame about every 1.5s with a crossfade of half a beat (`--dur-half`, `--ease-sweep`), all carousels on one clock, only while the step is in view. It pauses under the pointer and while an arrow has the keyboard focus. After a click on an arrow (or an arrow key) the frame stands 5s, then the run goes on by itself, also with the pointer still on the arrow. `prefers-reduced-motion`: no run, no fade; the arrows work.
- **Arrows, no dots (Valentin 2026-12-20):** two buttons "Vorheriges Bild" and "Nächstes Bild" in a named group, with the arrow of the drawings (1px line, filled head 7 × 5px), and the position "2 / 8" in mono 10px. They stand under the box, outside it, in one row as wide as the box: arrow at the left end, position in the middle, arrow at the right end. Both arrows are tab stops; arrow keys, Home and End step; viewfinder focus inside the button. Laptop: buttons 44 × 28px, 6px under the box. Phone: 44 × 44px, directly under the box. A box with one frame has no arrows.
- **Starter page:** drawing 07 is the same box with arrows under "So füttere ich ihn"; the jar in the object card (StarterCardDrawing) is its own copy of frame 4 and stays as it is.
- **Without the script and in print:** all frames in rows, each a box of its own (2px frame, light square, dark strip; `print-color-adjust: exact` keeps the strip dark on paper), no arrows (the carousel layout sits in `@media screen and (scripting: enabled)`).
- **Drawings are the same for every bread;** temperature and times belong to the work plan. Drawing 06 takes them per bread; a bread not baked in the pot shows the loaf tin of the equipment sheet (toast), the tin of the focaccia or the tray of the ciabatta in side section (`shared-tray.ts`; the ciabatta in two states: with the dish of water and three thin steam arrows, then without the dish), or temperature and time alone (baguette, not published).
- **Small drawings (2026-12-20):** the Stockgare is the bowl of drawings 01/02 in section, in their frame: the dough risen to the goal of the bread, the dough at the start dashed, the goal on the one blue measure outside the bowl, words in the strip "bis +50 % volumen". How the cut is set is no drawing of its own: it is frame 4 of drawing 05, after "einschneiden" and before "deckel drauf", as the step text orders it.
- **Small drawings of toast, focaccia and ciabatta (Valentin 2026-12-20: "alles einheitlich"):** in the 164px frame of the family, a section on one base line (a view from above has none, as drawings 03 and 04), one line of words in the strip, a word inside the picture only for a point or a tool on a leader line. Toast "Formen" and "Stückgare": the tin in its long section (6px per cm) at the same place in both, its base line where the base line of the bowl lies in the square; "naht unten" stays inside the drawing; the row of pieces above the tin is a schema without a scale. Focaccia "Dellen": the tin from above, upright (20 × 30 cm, 6px per cm), as wide as the section of the bake after it. "Delle im Schnitt": two frames, a detail at 12px per cm ("bis zum boden", "federt zurück"). Ciabatta "Teilen": two frames from above at 3px per cm, the cut with the dough card ("in 2 streifen", by amount) and the pieces apart on the baking paper ("auf backpapier heben"); baking paper is a thin sheet, 1px.
- **Square picture (Valentin 2026-12-20):** every drawing fits the 192 × 192px square at its own scale and carries at most one line of words in the strip. A measure that would not fit beside its line hangs on a shelf above it (Stockgare "+50 %", toast Stückgare "1,5–2 cm").
