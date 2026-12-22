/**
 * The stippled starter jar (night round N2-01b; Valentin, 2026-12-22:
 * "N2-01b ist gut, übernehmen"): the film's files, size and timing as
 * src/aesthetik/nacht/grafiken/make/scene-starter.mjs writes them (version
 * "b": rises to double, then falls back), and where the rhythm rows of
 * StarterJar.astro change while it plays.
 */
export const STARTER_FILM = {
  dots: '/assets/films/starter.bin',
  still: '/assets/films/starter.webp',
  width: 400,
  height: 540,
  durationMs: 8500,
  /**
   * Where the rubber band (start) and the doubled level meet the jar's right
   * wall, in % of the frame (scene-starter.mjs).
   */
  marks: { wall: 83.5, start: 67.6, double: 48 },
  /**
   * Share of the film from which each row is the current one: "gefüttert"
   * from the start, "verdoppelt" once the level is close to double (the
   * high level is at 0.64), "fällt wieder zusammen" once it sinks (from 0.7).
   */
  stageStarts: [0, 0.5, 0.72],
  /** The row of the last frame: the starter has fallen back. */
  stillStage: 2,
} as const;

/** The row that is current at `progress` (0 … 1) of the film. */
export function starterStageAt(progress: number): number {
  let stage = 0;
  STARTER_FILM.stageStarts.forEach((start, index) => {
    if (progress >= start) stage = index;
  });
  return stage;
}
