// Day and daypart vocabulary for schedules and the recipe PDF (SPEC §4, §6).
// The content schema (src/content.config.ts) validates against these lists.

/** Day labels for `schedule.start.day`, in chronological order. */
export const SCHEDULE_DAYS = ['vorabend', 'tag 1', 'tag 2'] as const;
export type ScheduleDay = (typeof SCHEDULE_DAYS)[number];

/**
 * Day index relative to the baking day: vorabend is the evening before
 * (day 0), "tag 1" the first full day, "tag 2" the second. Used by the
 * schedule bar (task 2.2) to place the start hour on the day axis.
 */
export const SCHEDULE_DAY_INDEX: Record<ScheduleDay, number> = {
  vorabend: 0,
  'tag 1': 1,
  'tag 2': 2,
};

/**
 * Parts of the day used as labels below the schedule bar and as the left
 * column of the PDF (SPEC §6). `vorabend` doubles as a daypart in the PDF.
 */
export const DAYPARTS = [
  'vorabend',
  'morgens',
  'mittags',
  'nachmittags',
  'abends',
  'nachts',
] as const;
export type Daypart = (typeof DAYPARTS)[number];
