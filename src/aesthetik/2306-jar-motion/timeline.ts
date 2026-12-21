/**
 * Aesthetics round, proposal 2306 (docs/aesthetik/25-auswahl.md): the beat of
 * the starter jar. One beat is 0.35 s, one loop 48 beats (16.8 s):
 * 9.8 s rising one row at a time, 4.2 s hold at the peak, 2.1 s falling in
 * three hard steps, 0.7 s rest at the start.
 */
export const BEAT_MS = 350;
export const BEATS_PER_LOOP = 48;
const RISE_BEATS = 28;
const HOLD_BEATS = 12;
const FALL_STEPS = 3;
const BEATS_PER_FALL_STEP = 2;

export interface JarMoment {
  /** Filled rows from the bottom. */
  filledRows: number;
  /** 0 = gefüttert, 1 = verdoppelt, 2 = fällt wieder zusammen. */
  stage: number;
}

/**
 * Level and stage at a beat. `fedRows`, `doubleRows` and `peakRows` are the
 * filled rows right after feeding, at the "×2" mark and at the peak.
 */
export function jarMoment(
  beat: number,
  fedRows: number,
  doubleRows: number,
  peakRows: number,
): JarMoment {
  const position = ((beat % BEATS_PER_LOOP) + BEATS_PER_LOOP) % BEATS_PER_LOOP;
  if (position < RISE_BEATS) {
    // A quarter sine as today, snapped to whole rows.
    const share = Math.sin((position / (RISE_BEATS - 1)) * (Math.PI / 2));
    const filledRows = fedRows + Math.round(share * (peakRows - fedRows));
    return { filledRows, stage: filledRows >= doubleRows ? 1 : 0 };
  }
  if (position < RISE_BEATS + HOLD_BEATS) return { filledRows: peakRows, stage: 1 };
  const fallBeat = position - RISE_BEATS - HOLD_BEATS;
  const step = Math.floor(fallBeat / BEATS_PER_FALL_STEP) + 1;
  if (step <= FALL_STEPS) {
    const filledRows = peakRows - Math.round((step / FALL_STEPS) * (peakRows - fedRows));
    return { filledRows, stage: 2 };
  }
  return { filledRows: fedRows, stage: 0 };
}
