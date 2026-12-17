// Content preparation for the recipe PDF (SPEC §8, PDF3-4-Lebendig-Spalte).
import { TODO_MARKER, stripDraftMarker } from './draftText';

export interface PdfLine {
  /** Daypart label ("mittags") or, for steps outside the dayparts, the plan's phase ("tag 2"). */
  part: string;
  text: string;
}

/** One line on the sheet; `partLabel` is set on the first line of a daypart. */
export interface PdfSheetLine {
  text: string;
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
  /** Valentin's own wording for the sheet (B-092); else the full step text. */
  pdf?: string;
  /** The baking step: its times are in the text, so no duration is added. */
  bake?: boolean;
}

/**
 * The sheet line of one work-plan step (B-092): the step's `pdf` wording, else
 * the full step text (only a leading "Entwurf:" marker and the closing full
 * stop dropped). Never cut automatically. The duration follows after " · "
 * unless the line already names it or the step is the bake step.
 */
export function sheetLineText(step: PlanStepInput): string {
  const text = step.pdf ?? stripDraftMarker(step.text).replace(/\.\s*$/, '');
  if (step.bake || !step.duration || text.includes(step.duration)) return text;
  return `${text} · ${step.duration}`;
}

/** Sheet lines of a plan: one line per step, grouped by the step's phase. */
export function deriveSheetLines(steps: PlanStepInput[]): PdfLine[] {
  return steps.map((step) => ({ part: step.phase.toLowerCase(), text: sheetLineText(step) }));
}

/**
 * Longest tip (with its "tipp: " prefix) that stays on one line of the
 * 260px Rock Salt tip box (about 7.7px per character at 12px; B-092).
 */
export const MAX_TIP_CHARS = 32;
/** Prefix of the tip on the sheet. */
export const TIP_PREFIX = 'tipp: ';

/**
 * The one tip on the sheet, one line long (B-092): the first work-plan note,
 * else the first given answer that is not a placeholder (round 5: recipes no
 * longer have their own FAQ, so the sheet passes none), that fits on one line
 * (MAX_TIP_CHARS); else the placeholder, so Valentin writes a short one.
 */
export function pickTip(
  steps: PlanStepInput[],
  faq: { answer: string }[],
): { text: string; isPlaceholder: boolean } {
  const candidates = [
    ...steps.flatMap((step) => (step.note ? [step.note] : [])),
    ...faq.filter((entry) => !entry.answer.includes(TODO_MARKER)).map((entry) => entry.answer),
  ];
  const fitting = candidates.find((text) => TIP_PREFIX.length + text.length <= MAX_TIP_CHARS);
  if (fitting) return { text: fitting, isPlaceholder: false };
  return { text: `${TODO_MARKER}: ein kurzer Tipp`, isPlaceholder: true };
}
