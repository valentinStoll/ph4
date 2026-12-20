/**
 * Where the hang tag (Objektkarte, variant b) could hang on a recipe page:
 * the proposals of the check page /test/objektkarte (Valentin, 2026-12-20:
 * "Die Schnur wird nicht am Foto festgemacht, sondern irgendwo anders. Mach
 * mir dazu Vorschläge, wo sie hängen könnte."). Test pages only; nothing here
 * is built into the recipe pages until he decides.
 */
export interface ObjectTagPlacement {
  id: 'stueckliste' | 'anschnitt' | 'kopf';
  /** Short name on the check page. */
  label: string;
  /** Where the tag sits on desktop: in the sidebar or in the page head. */
  spot: 'aside' | 'hero';
  /** Internal note on the check page. TODO(valentin): draft wording, internal page only. */
  note: string;
}

export const OBJECT_TAG_PLACEMENTS: ObjectTagPlacement[] = [
  {
    id: 'stueckliste',
    label: '1 · an der stückliste',
    spot: 'aside',
    note: 'Der Nagel steckt im unteren Rahmen der Stückliste. Der Anhänger hängt darunter, wo heute das Schriftfeld steht, und berührt kein Foto.',
  },
  {
    id: 'anschnitt',
    label: '2 · an der stückliste, über dem anschnitt',
    spot: 'aside',
    note: 'Derselbe Nagel, weiter rechts. Die untere Ecke des Anhängers ragt 14 px in das Foto vom Anschnitt.',
  },
  {
    id: 'kopf',
    label: '3 · im beton neben dem titel',
    spot: 'hero',
    note: 'Der Nagel steckt im Beton rechts neben dem Untertitel. Der Anhänger hängt im Seitenkopf und ragt 15 px über den linken Rand des Laib-Fotos. Der Kopf hat dafür zu wenig Platz, siehe Tabelle.',
  },
];

/**
 * What a proposal covers, as measured by tests/objektkarte.spec.ts: per
 * "<recipe> <variant>" the covered things ("laib" and "anschnitt": the bread
 * in the loaf or crumb photo; else text or controls of the page). Empty: the
 * tag covers nothing. Keyed by viewport: `desktop` 1280 × 800, `laptop`
 * 1512 × 860, `mobile` 390 × 844. The test fails when the page and this list
 * disagree, so the overview table (built from it) stays true.
 */
type Conflicts = Record<string, string[]>;

/** The same covered things for several variants of a recipe. */
const forVariants = (recipe: string, variants: string[], covered: string[]): Conflicts =>
  Object.fromEntries(variants.map((variant) => [`${recipe} ${variant}`, covered]));

/** 2: the Buttertoast slice fills its photo up to the top edge. */
const ANSCHNITT_WIDE: Conflicts = forVariants('br-05-sauerteig-toast', ['standard'], ['anschnitt']);

/**
 * 3: the head has no room. From BR-01 to BR-05 the tag reaches up into the last
 * line of the title; everywhere its foot crosses the start of the dimension
 * line. The bread itself stays free (the tag only reaches 15px into the photo).
 */
const KOPF_WIDE: Conflicts = {
  ...forVariants('br-01-weizenbrot', ['malzig', 'mild', 'herzhaft'], ['maßlinie', 'titel']),
  ...forVariants(
    'br-02-vollkornbrot',
    ['standard', 'herzhaft-weizen', 'mild-weizen-dinkel', 'mild-weizen'],
    ['maßlinie', 'titel'],
  ),
  ...forVariants('br-03-roggenmischbrot', ['mild', 'herzhaft'], ['maßlinie', 'titel']),
  ...forVariants('br-04-saatenbrot', ['standard'], ['maßlinie', 'titel']),
  ...forVariants(
    'br-05-sauerteig-toast',
    ['standard', 'dinkelvollkorn', 'weizenvollkorn'],
    ['maßlinie', 'titel'],
  ),
  ...forVariants('br-06-focaccia', ['standard'], ['maßlinie']),
  ...forVariants('br-07-ciabatta', ['standard'], ['maßlinie']),
};

/**
 * 3 at 1280: the head is narrower, two BR-02 variants also touch the subtitle
 * at the left end of the swing (not at rest, so not under reduced motion).
 */
const KOPF_DESKTOP: Conflicts = {
  ...KOPF_WIDE,
  ...forVariants(
    'br-02-vollkornbrot',
    ['standard', 'mild-weizen-dinkel'],
    ['maßlinie', 'titel', 'untertitel'],
  ),
};

/** Phones: every proposal hangs in the flow and covers nothing. */
export const KNOWN_CONFLICTS: Record<ObjectTagPlacement['id'], Record<string, Conflicts>> = {
  stueckliste: { desktop: {}, laptop: {}, mobile: {} },
  anschnitt: { desktop: ANSCHNITT_WIDE, laptop: ANSCHNITT_WIDE, mobile: {} },
  kopf: { desktop: KOPF_DESKTOP, laptop: KOPF_WIDE, mobile: {} },
};

/** What the proposal covers in a Playwright project ("laptop", "desktop-reduced", …). */
export function knownConflicts(placement: ObjectTagPlacement['id'], project: string): Conflicts {
  if (placement === 'kopf' && project === 'desktop-reduced') return KOPF_WIDE;
  return KNOWN_CONFLICTS[placement][project.replace(/-reduced$/, '')];
}
