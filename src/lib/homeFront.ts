/**
 * The first screen of the home page as one composition (N4-01 "Der Laib
 * steht vor der Wand", docs/aesthetik/nacht/erster-eindruck.md; Valentin
 * 2026-12-22: "N4-01 übernehmen."): the wordmark, almost twice as large as
 * before, is painted on the wall, and the loaf stands in front of it and
 * covers part of the "4". On phones the whole loaf is on the first screen.
 *
 * Every measure of the composition is a multiple of the wordmark's font size
 * (`--wm`), so the loaf keeps its place on the letters at every width. Two
 * arrangements:
 * - `beside` (laptop, desktop, tablets lying, phones lying): the loaf on the
 *   right, over the lower half of the "4", the lead under "pH" on the left;
 * - `under` (phones and tablets upright): the wordmark fills the width, the
 *   loaf overlaps its lower edge, the lead follows below.
 *
 * Build time only: homeFrontCss() writes the CSS of the composition,
 * including the hole the loaf cuts into the wordmark (src/lib/loafHole.ts).
 * The wordmark is a stencil on the wall and the loaf a stipple, so without
 * the hole the "4" would show between the loaf's dots. While the loaf bakes
 * the hole grows with it (one key frame per tenth of the bake, the same 7 s,
 * started by the loaf's own `data-loaf-state`).
 */
import { MOBILE_QUERY, SHORT_TOUCH_LANDSCAPE_QUERY } from './pageInit';
import { loafBakeMs, loafOutline, type Outline } from './loafHole';

/** Tablets upright: the wordmark fills the row as on phones (full review). */
export const TABLET_UPRIGHT_QUERY =
  '(min-width: 768px) and (max-width: 1023px) and (min-height: 650px)';

/** Height of the loaf's frame per width (OvenSpringLoaf, 900 × 581). */
export const LOAF_RATIO = 581 / 900;

/** The wordmark's box, in em of its font size: wide enough for "pH4" (advance 1.465em). */
export const WORDMARK_BOX = { width: 1.47, height: 0.82 } as const;
/** The wordmark starts this far (em) left of the text column: the stencil's side bearing. */
export const WORDMARK_INSET = 0.03;

interface Arrangement {
  /** Left edge of the loaf's frame from the text column, in em of the wordmark. */
  loafX: number;
  /** Top of the loaf's frame from the wordmark's top, in em. */
  loafY: number;
  /** Width of the loaf's frame, in em. */
  loafWidth: number;
}

/*
 * `beside` (Valentin, 2026-12-22 evening: "Überschrift einen Tick kleiner und
 * den Laib größer"): the loaf is a third wider in em and stands higher, so
 * the wordmark comes out a little smaller and the loaf clearly larger. From
 * the dough on (it is smaller than the baked loaf) it covers the whole small
 * block right of the "4" (1.40 to 1.45em, 0.46 to 0.59em), of which a corner
 * used to peek out behind the loaf; the stem and the wing of the "4" stay in
 * view above it.
 */
export const ARRANGEMENTS = {
  beside: { loafX: 0.94, loafY: 0.36, loafWidth: 1.12 },
  under: { loafX: 0.2, loafY: 0.45, loafWidth: 1.22 },
} as const satisfies Record<string, Arrangement>;

/** The hole is set once per tenth of the bake. */
const HOLE_STEPS = 10;

const percent = (value: number) => `${(Math.round(value * 1000) / 10).toString()}%`;

/** The outline of the loaf as a point list in % of the wordmark's box. */
function outlineInWordmark(outline: Outline, { loafX, loafY, loafWidth }: Arrangement): string {
  return outline
    .map(
      ([x, y]) =>
        `${percent((WORDMARK_INSET + loafX + loafWidth * x) / WORDMARK_BOX.width)} ${percent(
          (loafY + loafWidth * LOAF_RATIO * y) / WORDMARK_BOX.height,
        )}`,
    )
    .join(',');
}

/**
 * The wordmark with a hole: a frame well outside the wordmark (it keeps its
 * light emboss), then the loaf's outline; `evenodd` makes the inner ring a
 * hole. The way in and out of the ring is the same line, so it has no area.
 */
function holePolygon(outline: Outline, arrangement: Arrangement): string {
  const frame = '-50% -50%,150% -50%,150% 150%,-50% 150%,-50% -50%';
  const ring = outlineInWordmark(outline, arrangement);
  const start = ring.slice(0, ring.indexOf(','));
  return `polygon(evenodd,${frame},${ring},${start})`;
}

function holeFilm(name: string, arrangement: Arrangement): string {
  const frames = Array.from({ length: HOLE_STEPS + 1 }, (_, step) => {
    const progress = step / HOLE_STEPS;
    return `${percent(progress)}{clip-path:${holePolygon(loafOutline(progress), arrangement)}}`;
  });
  return `@keyframes ${name}{${frames.join('')}}`;
}

function arrangementVars(name: keyof typeof ARRANGEMENTS): string {
  const arrangement = ARRANGEMENTS[name];
  return (
    `--loaf-x:${arrangement.loafX};--loaf-y:${arrangement.loafY};--loaf-w:${arrangement.loafWidth};` +
    `--hole-raw:${holePolygon(loafOutline(0), arrangement)};` +
    `--hole-baked:${holePolygon(loafOutline(1), arrangement)};` +
    `--hole-film:loaf-hole-${name}`
  );
}

/** The CSS of the composition (global, the home page only). */
export function homeFrontCss(): string {
  const beside = arrangementVars('beside');
  const under = arrangementVars('under');
  return [
    `.home-front{${beside}}`,
    `@media ${MOBILE_QUERY}{.home-front{${under}}}`,
    `@media ${SHORT_TOUCH_LANDSCAPE_QUERY}{.home-front{${beside}}}`,
    `@media ${TABLET_UPRIGHT_QUERY}{.home-front{${under}}}`,
    holeFilm('loaf-hole-beside', ARRANGEMENTS.beside),
    holeFilm('loaf-hole-under', ARRANGEMENTS.under),
    // Baked loaf: still image (no script, reduced motion, 404 style) and after the bake.
    `.home-front .home-wordmark{clip-path:var(--hole-baked)}`,
    `@media (scripting: enabled) and (prefers-reduced-motion: no-preference){` +
      // Nothing drawn yet: no hole.
      `.home-front:has([data-oven-spring-loaf][data-loaf-src]:not([data-loaf-state])) .home-wordmark{clip-path:none}` +
      `.home-front:has([data-loaf-state='raw']) .home-wordmark{clip-path:var(--hole-raw)}` +
      `.home-front:has([data-loaf-state='baking']) .home-wordmark{animation:var(--hole-film) ${loafBakeMs()}ms linear both}` +
      `}`,
  ].join('\n');
}
