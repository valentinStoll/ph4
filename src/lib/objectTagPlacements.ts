/**
 * Where the hang tag (Objektkarte) hangs at the page heading (Valentin,
 * 2026-12-20: "Der Anhänger soll an der Überschrift hängen, so nah wie
 * möglich. Die genaue Position bestimmst du je nach Überschrift selbst.").
 * PageHero lays the tag out from these numbers in CSS alone; the rules are
 * described there. tests/objektkarte.spec.ts measures every title against
 * them, so a renamed recipe fails there until its line widths are entered.
 */
export interface ObjectTagSpot {
  /**
   * `under`: the nail under the last line of the title. `beside`: under the
   * line before the last, the tag next to a short last line. `line`: apart
   * from the title, on a line the page gives (`--hero-tag-line`), the
   * subtitle under the title (a hero without a photo).
   */
  at: 'under' | 'beside' | 'line';
  /**
   * Width of the title line the nail hangs under, in em of the title's type
   * (Big Shoulders Display 900, uppercase): the nail stays under its ink.
   * `beside`: the line before the last. `line`: the title's one line.
   */
  ink: number;
  /** `beside` only: width of the last line, in em. */
  last?: number;
  /** `beside` only: width of the whole title on one line, in em. */
  whole?: number;
}

/**
 * From this viewport on the tag hangs at the heading; below it the page shows
 * its own copy further down (phones: where the Schriftfeld stood). Under
 * 1260px the text column next to the photo is too narrow for subtitle and tag
 * side by side. The same numbers stand in the media queries of PageHero and
 * of the pages (CSS cannot read them from here).
 */
export const TAG_AT_HEADING = { minWidth: 1260, minHeight: 501 };

/** Fallback of a recipe that is not listed: under the title, at the column's end. */
const UNDER_THE_TITLE: ObjectTagSpot = { at: 'under', ink: 99 };

/**
 * Per recipe code. Line widths measured at 1512 × 860 (title type 120.4px),
 * with the tracking of the names (−0.01em, aesthetics 2405a, 2026-12-21).
 */
const RECIPE_TAG_SPOTS: Record<string, ObjectTagSpot> = {
  // "Weizenbrot", one line.
  'BR-01': { at: 'under', ink: 4.56 },
  // "Vollkorn-" / "brot": next to "brot".
  'BR-02': { at: 'beside', ink: 4.14, last: 1.82, whole: 5.87 },
  // "Roggen-" / "mischbrot": the last line is the long one.
  'BR-03': { at: 'under', ink: 4.19 },
  // "Saatenbrot", one line.
  'BR-04': { at: 'under', ink: 4.51 },
  // "Sauerteig-" / "Toast": next to "Toast".
  'BR-05': { at: 'beside', ink: 4.22, last: 2.22, whole: 6.35 },
  // "Focaccia" and "Ciabatta" are short: the tag moves left under them.
  'BR-06': { at: 'under', ink: 3.46 },
  'BR-07': { at: 'under', ink: 3.28 },
};

export function recipeTagSpot(code: string): ObjectTagSpot {
  return RECIPE_TAG_SPOTS[code] ?? UNDER_THE_TITLE;
}

/**
 * Starter page: "Starter", the subtitle under it; the tag hangs further right,
 * on the line where the rhythm rows under the head begin (starter.astro).
 */
export const STARTER_TAG_SPOT: ObjectTagSpot = { at: 'line', ink: 3.1 };

/**
 * What the tag covers on the real pages, as measured by
 * tests/objektkarte.spec.ts: per "<recipe> <variant>" (or "starter") the
 * covered things ("laib": the bread in the loaf photo; else text or controls
 * of the page). Empty: the tag covers nothing anywhere. Keyed by viewport:
 * `laptop` 1512 × 860, `desktop` 1280 × 800, `mobile` 390 × 844. The test
 * fails when a page and this list disagree, so the table on
 * /test/objektkarte (built from it) stays true.
 */
export const KNOWN_CONFLICTS: Record<'laptop' | 'desktop' | 'mobile', Record<string, string[]>> = {
  laptop: {},
  desktop: {},
  mobile: {},
};
