import { splitRingedValues, type TextSegment } from '../../../../lib/pdfLines';
import type { SheetStep } from './sheetModel';

/**
 * The parts of every step as text segments, the first percentage of the whole
 * sheet marked `ringed` (the one pen ring of today's sheet, src/lib/pdfLines.ts).
 */
export function ringedParts(steps: SheetStep[]): TextSegment[][][] {
  const flat = splitRingedValues(steps.flatMap((step) => step.parts));
  let index = 0;
  return steps.map((step) => step.parts.map(() => flat[index++]));
}
