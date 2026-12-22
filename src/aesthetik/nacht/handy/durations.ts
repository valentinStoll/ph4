/**
 * Build-time helpers of the phone drafts (night round N7): they read times
 * out of the recipe texts as they stand. Nothing is added to a recipe; a
 * wording these patterns do not know simply gets no clock.
 */

/** A duration in minutes; `min === max` for a single value. */
export interface MinuteRange {
  min: number;
  max: number;
}

const toNumber = (value: string) => Number(value.replace(',', '.'));

/** "45 min" → 45–45, "3–6 h" → 180–360, "1–1,5 h" → 60–90, "ca. 1 h" → 60–60; anything else ("über nacht"): null. */
export function parseDuration(duration: string | undefined): MinuteRange | null {
  const match = duration?.trim().match(/^(?:ca\. )?(\d+(?:,\d+)?)(?:–(\d+(?:,\d+)?))?\s*(min|h)$/);
  if (!match) return null;
  const unit = match[3] === 'h' ? 60 : 1;
  const min = Math.round(toNumber(match[1]) * unit);
  const max = match[2] ? Math.round(toNumber(match[2]) * unit) : min;
  return { min, max };
}

/** Fold rounds of a step: "3–4 Runden … im Abstand von 30 min" → at least 3, at most 4, every 30 min. */
export interface FoldRounds {
  atLeast: number;
  atMost: number;
  everyMinutes: number;
}

export function parseFoldRounds(text: string): FoldRounds | null {
  const match = text.match(/(\d+)–(\d+) Runden [^.]*? im Abstand von (\d+) min/);
  if (!match) return null;
  return { atLeast: Number(match[1]), atMost: Number(match[2]), everyMinutes: Number(match[3]) };
}
