/**
 * Types of the ideas round (docs/ideen/17-auswahl.md). An idea is a prototype
 * that is off by default and switched on with `?idee=<number><version>`.
 */
export type IdeaVersionId = 'a' | 'b' | 'c';

export interface IdeaVersion {
  id: IdeaVersionId;
  /** German, one line: what this version does. */
  label: string;
  /** False until the version is implemented; unbuilt versions cannot be switched on. */
  built: boolean;
}

export interface IdeaEntry {
  /** I-number without the zero: I-03 is 3. Used in `?idee=3b` and `html[data-idee-3]`. */
  number: number;
  /** German title from the selection. */
  title: string;
  /** German, one sentence: what it is and why. */
  summary: string;
  area: 'A' | 'B';
  /** Site path (without base) of the page where the idea shows. */
  tryPath: string;
  versions: IdeaVersion[];
}

/** "I-03" for 3. */
export const ideaCode = (number: number) => `I-${String(number).padStart(2, '0')}`;
