# Anti-slop pass (task 5.1)

Hallmark skill was not installed, so the pass was done by hand against CLAUDE.md and SPEC.

## A. Slop scan (src/)
- No `border-radius` except the hand-drawn circle annotation (`border-radius: 50%`) on the PDF sheet; no `box-shadow`, `text-shadow`, `drop-shadow`.
- Gradients: only the mm-paper grid, the focus corners (flat colour layers), the ScheduleBar starter hatch, the StarterButton flat fill and mask gradients of the reveal sweep (SPEC §motion). `blur(8px)` is the SPEC reveal "sharpens from 8px blur".
- Fonts: Big Shoulders, Schibsted Grotesk, mono and hand faces self-hosted; `sans-serif` only as last fallback. No Inter/system-ui, no purple, no emoji.
- No generic marketing copy found ("Welcome", "Entdecke", "Tauche ein", exclamation marks only in the test asset page sample). Nothing rewritten; personal TODO(valentin) texts untouched.
- New test (`tests/smoke.spec.ts`): built CSS has no shadows and only `border-radius: 0|50%`.

## B. Mockup comparison
Screenshots `.shots/5.1/{desktop,laptop,mobile}` reviewed for home and BR-01 (laptop and mobile); other pages (BR-02, BR-05, starter, 404, legal, PDF, OG) were not re-inspected pixel by pixel beyond the existing verifier checks. No clear deviations found beyond the items in C.

## C. Polish
- ScheduleBar mobile notes: absolutely positioned, centred on their own hour (line-height 1.2); measured offsets now match the ticks (before: +15-17px after 2-line notes). Test added. Unused `fractionOfSpan` and slot fields removed.
- PDF block margin-top on recipe pages `--space-2xl` -> `--space-xl` (96px).
- Print sheet Stückliste rows `align-items: baseline`.
- `glueUnits` (src/lib/typography.ts): non-breaking space between a digit and `% °C h g kg ml l min cm` in work plan steps, FAQ and PDF sheet text. Test on BR-02.
- Clock toggle note in progress.md removed (toggle no longer exists).

## Judgment calls for Valentin
- Starter page hero right half is empty on desktop; mobile home starter box is ~523px tall with a black gap above the jar. SPEC/mockups do not prescribe otherwise, so left unchanged.
- PDF margin of 96px instead of 120px is my reading of "section rhythm".
- Mobile notes may overlap by a pixel or two only if two long notes sit closer than ~13px; not the case with current data.

## Completion (2026-12-16)
- The page-by-page mockup comparison that part 1 skipped was done by critic round d of the quality loop (BUGS.md B-037…B-048, all fixed except B-042, which needs Valentin).
- glueUnits checked for false positives in the built pages: only real units match ("3 große" is excluded by the lookahead).
- The vertical schedule height is now a single source: `VERTICAL_BAR_PX` in src/lib/schedule.ts sets `--sv-height` inline.
