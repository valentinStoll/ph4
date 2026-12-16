// Content preparation for the recipe PDF (SPEC §8, PDF3-4-Lebendig-Spalte).
import type { Daypart } from './schedule';

export interface PdfLine {
  part: Daypart;
  text: string;
}

/** One line on the sheet; `partLabel` is set on the first line of a daypart. */
export interface PdfSheetLine {
  text: string;
  partLabel?: Daypart;
  /** Slight tilt in degrees, cycling through a fixed pattern (±0.6°). */
  tilt: number;
}

/** Fixed tilt pattern from the mockup; deterministic so builds are reproducible. */
const TILTS = [0.4, -0.3, 0.6, -0.5, -0.6];

/** Marks the first percentage value ("+50 %", "30–40 %") of the whole sheet as ringed. */
const RINGED_VALUE = /[+−-]?\d+(?:[–-]\d+)?\s?%/;

export function toSheetLines(lines: PdfLine[]): PdfSheetLine[] {
  return lines.map((line, index) => ({
    text: line.text,
    partLabel: index === 0 || lines[index - 1].part !== line.part ? line.part : undefined,
    tilt: TILTS[index % TILTS.length],
  }));
}

export interface TextSegment {
  text: string;
  ringed: boolean;
}

/**
 * Splits line texts so that the first ringed value of the sheet (and only
 * that one) is its own segment. `ringedUsed` carries over between lines.
 */
export function splitRingedValues(texts: string[]): TextSegment[][] {
  let ringedUsed = false;
  return texts.map((text) => {
    const match = ringedUsed ? null : RINGED_VALUE.exec(text);
    if (!match) return [{ text, ringed: false }];
    ringedUsed = true;
    const segments: TextSegment[] = [];
    if (match.index > 0) segments.push({ text: text.slice(0, match.index), ringed: false });
    segments.push({ text: match[0], ringed: true });
    const rest = text.slice(match.index + match[0].length);
    if (rest) segments.push({ text: rest, ringed: false });
    return segments;
  });
}
