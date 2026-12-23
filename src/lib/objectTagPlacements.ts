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
  /**
   * Phones: width of the whole title on one line in the phone type (64px, no
   * tracking), in em. Where the title stands on one line and leaves room for
   * the small tag, the tag hangs beside it; else it hangs under the text
   * block at its right end, over the top right corner of the photo (PageHero).
   */
  phone?: number;
  /**
   * Phones, a title with a hyphen of its own ("Sauerteig-Toast"): width of
   * its last line in em. When the title wraps, the tag may hang beside that
   * line instead.
   */
  phoneLast?: number;
}

/**
 * From this viewport on the tag hangs at the heading; below it, down to the
 * phone layout, the page shows its own copy further down. Under 1260px the
 * text column next to the photo is too narrow for subtitle and tag side by
 * side. Phones (the mobile layout, up to 767px or a phone on its side) show
 * the heading copy again, much smaller, at the top (Valentin, 2026-12-21:
 * "Anhänger am Handy überarbeiten: viel, viel kleiner machen. Er soll oben
 * hängen ..."): beside a one-line title where it leaves room, else under the
 * text block at its right end, over the top right corner of the photo
 * (`phone` below). The same numbers stand in the media queries of PageHero
 * and of the pages (CSS cannot read them from here).
 */
export const TAG_AT_HEADING = { minWidth: 1260, minHeight: 501 };

/** Fallback of a recipe that is not listed: under the title, at the column's end. */
const UNDER_THE_TITLE: ObjectTagSpot = { at: 'under', ink: 99, phone: 99 };

/**
 * Per recipe code. Line widths measured at 1512 × 860 (title type 120.4px),
 * with the tracking of the names (−0.01em, aesthetics 2405a, 2026-12-21);
 * `phone` at 390 × 844 (64px, no tracking).
 */
const RECIPE_TAG_SPOTS: Record<string, ObjectTagSpot> = {
  // "Weizenbrot", one line.
  'BR-01': { at: 'under', ink: 4.56, phone: 4.67 },
  // "Halb-" / "vollkornbrot" (src/lib/titleBreaks.ts; Valentin, 2026-12-23:
  // "Wenn getrennt werden muss, dann 'HALB-/VOLLKORNBROT'."): the last line
  // is the long one.
  'BR-02': { at: 'under', ink: 5.5, phone: 7.45 },
  // "Weizen-" / "roggenbrot": the last line is the long one.
  'BR-03': { at: 'under', ink: 4.67, phone: 7.57 },
  // "Saatenbrot", one line.
  'BR-04': { at: 'under', ink: 4.51, phone: 4.61 },
  // "Sauerteig-" / "Toast": next to "Toast".
  'BR-05': { at: 'beside', ink: 4.22, last: 2.22, whole: 6.35, phone: 6.53, phoneLast: 2.28 },
  // "Focaccia" and "Ciabatta" are short: the tag moves left under them.
  'BR-06': { at: 'under', ink: 3.46, phone: 3.54 },
  'BR-07': { at: 'under', ink: 3.28, phone: 3.37 },
};

/**
 * Height in px of a recipe's tag at the heading with its 16px of room below
 * (PageHero, `tagReserve`): strip, name row, the rows of the hydration and
 * flour fields (`bakersRows`, one or two), two rows of sheet fields. The
 * card's rows are 37px (ObjectTag). tests/texte-u.spec.ts measures it.
 */
export function recipeTagHeight(bakersRows: number): number {
  return TAG_HEIGHT_WITHOUT_BAKERS_ROWS + 37 * bakersRows + 16;
}

const TAG_HEIGHT_WITHOUT_BAKERS_ROWS = 167;

export function recipeTagSpot(code: string): ObjectTagSpot {
  return RECIPE_TAG_SPOTS[code] ?? UNDER_THE_TITLE;
}

/**
 * Starter page: "Starter", the subtitle under it; the tag hangs right after
 * the heading; the page gives the line (starter.astro).
 */
export const STARTER_TAG_SPOT: ObjectTagSpot = { at: 'line', ink: 3.1, phone: 3.11 };

/**
 * What the tag covers on the real pages, as measured by
 * tests/objektkarte.spec.ts: per "<recipe> <variant>" (or "starter") the
 * covered things ("laib": the bread in the loaf photo; else text or controls
 * of the page). Empty: the tag covers nothing anywhere. Keyed by viewport:
 * `laptop` 1512 × 860, `desktop` 1280 × 800, `mobile` 390 × 844. The test
 * fails when a page and this list disagree.
 */
export const KNOWN_CONFLICTS: Record<'laptop' | 'desktop' | 'mobile', Record<string, string[]>> = {
  laptop: {},
  desktop: {},
  // The small tag on phones hangs over the top right corner of the photo
  // (Valentin, 2026-12-21: "auch leicht über der rechten oberen Ecke des
  // Fotos"); where the loaf reaches into that corner, the tag's corner lies
  // on the edge of the bread's box (a few px of the crust or the corner of
  // the box beside the round loaf).
  mobile: {
    'br-01-weizenbrot mild': ['laib'],
    'br-02-halbvollkornbrot standard': ['laib'],
    'br-03-weizenroggenbrot mild': ['laib'],
  },
};
