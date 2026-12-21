/**
 * Types of the aesthetics round (docs/aesthetik/koordination.md). A proposal
 * is a variant that is off by default and switched on with
 * `?stil=<number><version>`; a colour theme is switched on with `?thema=<n>`.
 */
export type StyleVersionId = 'a' | 'b' | 'c' | 'd';

/**
 * After the round (Valentin took versions over onto the real site,
 * 2026-12-21): "übernommen" is the site now; "nach Übernahme nicht mehr
 * schaltbar" was not taken over and no longer works on top of the new site.
 * Either way the entry cannot be switched; the gallery keeps it with its
 * videos and shows the status.
 */
export type EntryStatus = 'übernommen' | 'nach Übernahme nicht mehr schaltbar';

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
  /** Set when the round closed (see EntryStatus): the version cannot be switched any more. */
  status?: EntryStatus;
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
  /** Set when the round closed (see EntryStatus): the theme cannot be switched any more. */
  status?: EntryStatus;
}

/** True for a version or theme that the switch accepts: built and not closed. */
export const isSwitchable = (entry: { built: boolean; status?: EntryStatus }): boolean =>
  entry.built && !entry.status;

/** Version ids the runtime accepts, in order. */
export const STYLE_VERSION_IDS: readonly StyleVersionId[] = ['a', 'b', 'c', 'd'];
