// Content preparation for the recipe PDF (SPEC §8, PDF3-4-Lebendig-Spalte).
export interface PdfLine {
  /** Daypart label ("mittags") or, for steps outside the dayparts, the plan's phase ("tag 2"). */
  part: string;
  text: string;
}

/** Marker of text that Valentin still has to write. */
const TODO_MARKER = 'TODO(valentin)';

/** One line on the sheet; `partLabel` is set on the first line of a daypart. */
export interface PdfSheetLine {
  text: string;
  partLabel?: string;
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

/** Longest head of a condensed step before it is cut at its last " und ". */
const MAX_HEAD_CHARS = 34;
/** Key value of a step: percentage or temperature ("+50 %", "250 °C", "20–25 min"). */
const KEY_VALUE = /[+−-]?\d+(?:[–-]\d+)?\s?(?:%|°C)/i;

/**
 * Kitchen shorthand for condensed heads, so the sheet keeps room for the full
 * bake step (B-087): "+" as in the schedule notes ("mehl + wasser mischen"),
 * and the fridge step without "abgedeckt" (the work plan on the page keeps it).
 */
const SHEET_SHORTHANDS: [RegExp, string][] = [
  [/ und /g, ' + '],
  [/^abgedeckt (in den kühlschrank)/, '$1'],
];

/** A time span in a text ("50 min", "3–4 h"). */
const TIME_VALUE = /\d\s?(?:min|h)\b/;

interface PlanStepInput {
  phase: string;
  text: string;
  duration: string;
  note?: string;
  /** The baking step (oven data the sheet must keep in full, B-087). */
  bake?: boolean;
}

/**
 * The bake step keeps every clause (preheating, scoring, the times and
 * temperatures with and without lid), each shortened to lower case:
 * "einschneiden · 20 min mit deckel 250 °C · 20–25 min ohne deckel 220 °C".
 */
function condenseBakeStep(sentence: string): string {
  return (
    sentence
      .replace(/[.\s]+$/, '')
      // Clauses end at a semicolon or a comma (not a decimal comma like "1,5 h").
      .split(/;\s*|,(?!\d)\s*/)
      .map((clause) =>
        clause
          .trim()
          .toLowerCase()
          .replace(/°c\b/g, '°C')
          // "mit deckel bei 250 °C" → "mit deckel 250 °C" (only at the clause end).
          .replace(/ bei ([^ ]+ °C)$/, ' $1'),
      )
      .filter(Boolean)
      .join(' · ')
  );
}

/**
 * Condenses one work-plan step to a short sheet line: the head of its text
 * (up to the first comma, full stop, semicolon or bracket), a key value
 * (percentage or temperature from the rest of the text) and its duration.
 * Placeholder text stays untouched so the TODO stays visible. The bake step
 * keeps all its clauses (condenseBakeStep).
 */
export function condenseStep(step: PlanStepInput): string {
  if (step.text.includes(TODO_MARKER)) return step.text;
  const sentence = step.text.replace(/^Entwurf:\s*/, '');
  if (step.bake) return condenseBakeStep(sentence);
  const [head = sentence] = sentence.split(/[,.;(]/);
  let title = head.trim().toLowerCase().replace(/°c\b/g, '°C');
  if (title.length > MAX_HEAD_CHARS && title.includes(' und ')) {
    title = title.slice(0, title.lastIndexOf(' und '));
  }
  for (const [pattern, shorthand] of SHEET_SHORTHANDS) title = title.replace(pattern, shorthand);
  const rest = sentence.slice(head.length);
  // Do not repeat a value the head already names ("topf 50 min bei 250 °C vorheizen").
  const keyValue = KEY_VALUE.test(title) ? undefined : KEY_VALUE.exec(rest)?.[0];
  const duration = TIME_VALUE.test(title) ? undefined : step.duration;
  return [title, keyValue, duration].filter(Boolean).join(' · ');
}

/** Sheet lines of a plan: one condensed line per step, grouped by the step's phase. */
export function deriveSheetLines(steps: PlanStepInput[]): PdfLine[] {
  return steps.map((step) => ({ part: step.phase.toLowerCase(), text: condenseStep(step) }));
}

/**
 * The one tip on the sheet: the first work-plan note, else the first FAQ
 * answer that is not a placeholder, else the placeholder itself.
 */
export function pickTip(
  steps: PlanStepInput[],
  faq: { answer: string }[],
): { text: string; isPlaceholder: boolean } {
  const note = steps.find((step) => step.note)?.note;
  if (note) return { text: note, isPlaceholder: false };
  const answer = faq.find((entry) => !entry.answer.includes(TODO_MARKER))?.answer;
  if (answer) return { text: answer, isPlaceholder: false };
  return { text: `${TODO_MARKER}: ein Tipp`, isPlaceholder: true };
}
