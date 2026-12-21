// Content preparation for the recipe PDF (SPEC §8, PDF3-4-Lebendig-Spalte).
import { TODO_MARKER, stripDraftMarker } from './draftText';
import { noteShowsAt, stepPdfAt, stepTextAt } from './stepVersions';

export interface PdfLine {
  /** Daypart label ("mittags") or, for steps outside the dayparts, the plan's phase ("tag 2"). */
  part: string;
  text: string;
  /** Step duration for the right column (round 12: no " · " in the text). */
  duration?: string;
}

/** One line on the sheet; `partLabel` is set on the first line of a daypart. */
export interface PdfSheetLine {
  text: string;
  duration?: string;
  partLabel?: string;
  /** Slight tilt in degrees, cycling through a fixed pattern (±0.6°). */
  tilt: number;
}

/** Fixed tilt pattern from the mockup; deterministic so builds are reproducible. */
const TILTS = [0.4, -0.3, 0.6, -0.5, -0.6];

/**
 * Marks the first percentage value ("+50 %", "+30–40 %") of the whole sheet as
 * ringed. The texts come through glueUnits, so a range may carry a word joiner
 * after its dash and the unit a no-break space (B-090).
 */
const RINGED_VALUE = /[+−-]?\d+(?:[–-]\u2060?\d+)?\s?%/;

export function toSheetLines(lines: PdfLine[]): PdfSheetLine[] {
  return lines.map((line, index) => ({
    text: line.text,
    duration: line.duration,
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

interface PlanStepInput {
  phase: string;
  text: string;
  duration: string;
  note?: string;
  /** The amounts at which `note` shows (src/lib/stepVersions.ts). */
  noteFactors?: number[];
  /** Valentin's own wording for the sheet (B-092); else the full step text. */
  pdf?: string;
  /** The baking step: its times are in the text, so no duration is added. */
  bake?: boolean;
  /** Wording at other amounts (src/lib/stepVersions.ts). */
  textByFactor?: Record<string, string>;
  pdfByFactor?: Record<string, string>;
}

/**
 * The sheet line of one work-plan step (B-092): the step's `pdf` wording, else
 * the full step text (only a leading "Entwurf:" marker and the closing full
 * stop dropped). Never cut automatically. A step whose wording follows the
 * amount gives the line of that factor.
 */
export function sheetLineText(step: PlanStepInput, factor = 1): string {
  return (
    stepPdfAt(step, factor) ?? stripDraftMarker(stepTextAt(step, factor)).replace(/\.\s*$/, '')
  );
}

/**
 * The step's duration for the sheet's right column, as on the recipe page
 * (round 12, "·" list, 11): none for the bake step (its times are in the
 * text) or when the line already names it.
 */
export function sheetLineDuration(step: PlanStepInput, factor = 1): string | undefined {
  if (step.bake || !step.duration || sheetLineText(step, factor).includes(step.duration))
    return undefined;
  return step.duration;
}

/** Parts of a sheet line written with " · " (the bake step): one line each
 * (round 12, "·" list, 12). */
export const SHEET_PART_SEPARATOR = ' · ';

/** Sheet lines of a plan: one line per step, grouped by the step's phase. */
export function deriveSheetLines(steps: PlanStepInput[], factor = 1): PdfLine[] {
  return steps.map((step) => ({
    part: step.phase.toLowerCase(),
    text: sheetLineText(step, factor),
    duration: sheetLineDuration(step, factor),
  }));
}

/**
 * Longest tip (with its "tipp: " prefix) that stays on one line (B-092).
 * Rock Salt 12px had about 7.7px per character in a 260px box; the own hand
 * at 19.2px has about 9px (measured in the built PDFs), so 32 characters take
 * about 300px, still well inside the notes column (about 500px).
 */
export const MAX_TIP_CHARS = 32;
/** Prefix of the tip on the sheet. */
export const TIP_PREFIX = 'tipp: ';

/**
 * The one tip on the sheet, one line long (B-092): the first work-plan note,
 * else the first given answer that is not a placeholder (round 5: recipes no
 * longer have their own FAQ, so the sheet passes none), that fits on one line
 * (MAX_TIP_CHARS); else the placeholder, so Valentin writes a short one.
 * A note of some amounts only (`noteFactors`) counts on the sheets of those.
 */
export function pickTip(
  steps: PlanStepInput[],
  faq: { answer: string }[],
  factor = 1,
): { text: string; isPlaceholder: boolean } {
  const candidates = [
    ...steps.flatMap((step) =>
      step.note && noteShowsAt(step.noteFactors, factor) ? [step.note] : [],
    ),
    ...faq.filter((entry) => !entry.answer.includes(TODO_MARKER)).map((entry) => entry.answer),
  ];
  const fitting = candidates.find((text) => TIP_PREFIX.length + text.length <= MAX_TIP_CHARS);
  if (fitting) return { text: fitting, isPlaceholder: false };
  return { text: `${TODO_MARKER}: ein kurzer Tipp`, isPlaceholder: true };
}
