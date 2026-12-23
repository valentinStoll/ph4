# pH4 – project rules for Claude Code

pH4 is Valentin's personal sourdough recipe site: a reference book of his own tested recipes ("so mache ich das"), not a blog, not a tutorial. It is also a GitHub portfolio piece. The design is fully decided; your job is to build it faithfully.

## Top guideline (Valentin, verbatim, 2026-12-19; overrides everything else on design)
Keep this guideline at the top of every design document (it also opens `docs/DESIGN-BRIEF.md`).

> Was pH4 ist:
> - ein persönliches Notizbuch und eine Rezeptsammlung meiner eigenen, erprobten Sauerteig-Rezepte
> - optisch, stilistisch und ästhetisch verbindet es den Stil technischer Zeichnungen und eine brutalistische, minimalistische, moderne Ästhetik mit der traditionellen Handwerkskunst des Sauerteigbackens
>
> Ästhetik ist das wichtigste Wort. Nicht nur im Stil technischer Zeichnungen bleiben (das auch), sondern immer die Ästhetik der Seite im Blick haben: Brutalismus, Minimalismus, Inspiration aus Architektur, Mode und Kunst. Und im Kontrast dazu das Thema, die traditionelle Backkunst des Sauerteigs, in diese neue Ästhetik und technische Bildsprache übersetzen.

## Read first
1. `docs/SPEC.md`: binding design spec (tokens, pages, components, motion).
2. `docs/PLAN.md`: task list with acceptance criteria. Work top to bottom.
3. `progress.md`: what is done. Update it after every task.
4. `reference/`: the approved mockups (HTML from the design canvas) and screenshots notes. When SPEC and a mockup disagree, SPEC wins.

## Hard rules
- **Language:** site content in German. All code, comments, commit messages, log output in English.
- **Stack:** Astro (latest stable); interactive parts run as small Astro scripts, there are no React islands. Static output. Deploy target GitHub Pages (do not deploy; only prepare the workflow file).
- **No new design decisions.** If something is undefined, pick the most conservative option consistent with SPEC, note it in `progress.md` under "Assumptions", and move on.
- **Texts:** never invent personal texts for Valentin. Use the placeholders from `content/` and mark them `TODO(valentin)`. Raw notes in `content/rohmaterial-aus-chat.md` are private input; never copy them verbatim onto the site and keep the file git-ignored.
- **Anti AI look:** no gradients, glows, emoji, generic hero illustrations, Inter/system fonts, purple. Exception decided by Valentin (round 7): the light emboss (a subtle shadow) is allowed on the logo only; since 2026-12-22 also the colourless blind emboss of the mark on the sheet (F5a, second authenticity round). Cards are square (Z-04b; the round-7 rounded-card exception was struck by Valentin on 2026-12-22). Use the Hallmark skill if installed (`github.com/nutlope/hallmark`) for a final pass.
- **Accessibility:** semantic HTML, visible focus (viewfinder corners, see SPEC), `prefers-reduced-motion` respected everywhere, alt texts, contrast AA for body text.
- **Performance:** no client JS on pages that do not need it; images as AVIF/WebP with explicit sizes; fonts self-hosted via `@fontsource` or local files, `font-display: swap`.
- **Git:** one commit per task, message `feat(task-X.Y): …`. Never force-push. Work on branch `build/overnight`.
- **Safety:** do not publish, deploy, or push to `main`. Do not delete files outside the repo. Do not add paid services or trackers.

## Agents
- At most 2 to 3 agents at the same time (Valentin, 2026-12-19). For very token-intensive tasks at most 2. If single tasks take clearly longer, 3 are allowed.
- Models (Valentin, 2026-12-20): Fable for tasks that draw or design (work-step drawings, bread drawings, flour bags, unifying the drawings after the style analysis) and for especially demanding tasks and idea finding (e.g. the aesthetics round). Opus 5.5 for everything else: recipe texts, build-in, tests, analyses, checkers, reports (e.g. the addendum to the style analysis).
- Models update (Valentin, 2026-12-21; overrides the line above): Use Fable only for the most important design tasks: new drawings, animations and design drafts. Everything else, including build-in, structure and texts, with Opus. Fable queue in this order: 1. loaf with animation, 2. authenticity test page (only after Valentin's go), 3. flour page drawings (grain cross-section, bag symbols), 4. starter head graphic replacing the rise curve (proposals first). The synthesis sketches run on Opus (Valentin, 2026-12-21).
- Models update (Valentin, 2026-12-22 evening; overrides the Fable rule above): use Fable wherever it does better than Opus, do not skimp. Agent cap: up to 10 until about 21:50, then up to 6.
- Opus version (Valentin, 2026-12-22): where Opus is used, use Opus 5.6 instead of 5.5. If 5.6 cannot be selected, stay on Opus 5.5 and tell Valentin.
- Parallel only where it is safe: tasks that touch only their own new files may run at the same time; changes to the same components or pages run one after another. Coordination in `docs/koordination.md`; every agent commits only its own files.

## Photos
- At the start of every session, check `incoming/fotos/`: if it holds photos without an edited version in `src/assets/photos/` (same name, `.jpg`, not older than the source), tell Valentin to run `npm run fotos`.
- Never edit photos yourself (no crop, no resize, no colour look, no conversion); `npm run fotos` is Valentin's step.

## Naming
Use clear English names (`RecipeLayout`, `PartsList`, `ScheduleBar`, `MorphNav`, `StarterJar`). Avoid vague names like `data`, `item2`, `helper`. Flag bad names in review.

## Definition of done (whole project)
All tasks in `docs/PLAN.md` checked, `npm run build` passes with no warnings, `npm run check` (astro check) clean, Playwright visual checks pass for desktop 1280 and mobile 390, Lighthouse accessibility ≥ 95 on home and one recipe page.
