/**
 * Types of the aesthetics round (docs/aesthetik/koordination.md). A proposal
 * is a variant that is off by default and switched on with
 * `?stil=<number><version>`; a colour theme is switched on with `?thema=<n>`.
 */
export type StyleVersionId = 'a' | 'b' | 'c' | 'd';

export interface StyleVersion {
  id: StyleVersionId;
  /** German, one line: what this version does (from subtle to radical). */
  label: string;
  /** False until the version is implemented; unbuilt versions cannot be switched on. */
  built: boolean;
  /**
   * Set by the checker (agent 28) when the version still misses its
   * acceptance line after two fixes: German, one line, why. The gallery
   * marks it "nicht gelungen" and still shows it.
   */
  failed?: string;
}

export interface StyleProposal {
  /** Proposal number from docs/aesthetik/25-auswahl.md, e.g. 22. Used in `?stil=22a` and `html[data-stil-22]`. */
  number: number;
  /** German title from the selection. */
  title: string;
  /** German, one sentence: what it is and why. */
  summary: string;
  /** Area of the builder that owns the entry (registry file). */
  area: 'A' | 'B' | 'probe';
  /** Site path (without base, hash allowed) of the page where the proposal shows best. */
  tryPath: string;
  versions: StyleVersion[];
}

export type ThemeId = 1 | 2 | 3;

export interface ColourTheme {
  /** 1 to 3: `?thema=1`, `html[data-thema='1']`. */
  id: ThemeId;
  /** German name of the palette. */
  title: string;
  /** German, one sentence: the palette and its reason from the guideline. */
  summary: string;
  /** False until src/aesthetik/themes/thema-<id>.css holds the palette. */
  built: boolean;
}

/** Version ids the runtime accepts, in order. */
export const STYLE_VERSION_IDS: readonly StyleVersionId[] = ['a', 'b', 'c', 'd'];
