import { readdirSync, readFileSync } from 'node:fs';
import { expect, test } from '@playwright/test';
import YAML from 'yaml';

// Round "Fehlersuche", T5: the clock times and totals of every published plan
// (Valentin, 2026-12-23, answers 5, 13, 25 and "Alle Zeitpläne").

const RECIPES_DIR = 'src/content/recipes';
const DAY_START: Record<string, number> = { vorabend: 0, 'tag 1': 24, 'tag 2': 48 };

interface Plan {
  id: string;
  duration: string;
  steps: { phase: string; text: string; duration: string }[];
  schedule: {
    start: { day: string; clock: string };
    segments: { from: number; to: number; kind: string; label: string; duration: string }[];
  };
}

const recipes = readdirSync(RECIPES_DIR)
  .filter((file) => file.endsWith('.md'))
  .map((file) => YAML.parse(readFileSync(`${RECIPES_DIR}/${file}`, 'utf8').split(/^---$/m)[1]))
  .filter((recipe) => recipe.published);

/** Hours since midnight of the eve for a schedule hour. */
const absolute = (plan: Plan, at: number) => {
  const [hours, minutes] = plan.schedule.start.clock.split(':').map(Number);
  return DAY_START[plan.schedule.start.day] + hours + minutes / 60 + at;
};
const clockOf = (hours: number) => ((hours % 24) + 24) % 24;

test.describe('every schedule keeps to 06:00–22:00', () => {
  for (const recipe of recipes) {
    for (const plan of recipe.plans as Plan[]) {
      test(`${recipe.code} ${plan.id}`, () => {
        for (const segment of plan.schedule.segments) {
          // The starter standing overnight starts in the evening (21:00 at most).
          const start = clockOf(absolute(plan, segment.from));
          // Valentin, 2026-12-23: "Vor 6 Uhr macht keiner etwas".
          expect(start, `${segment.label} starts`).toBeGreaterThanOrEqual(6);
          expect(start, `${segment.label} starts`).toBeLessThanOrEqual(22);
          // "… und nach 22 Uhr will keiner mehr backen."
          if (segment.kind === 'oven') {
            expect(clockOf(absolute(plan, segment.to)), 'oven ends').toBeLessThanOrEqual(22);
          }
        }
      });
    }
  }
});

test('toast overnight: one feeding in the morning, fridge 10–14 h drawn 12 h, ca. 22 h', () => {
  // Valentin, 2026-12-23 (answer 5), timetable checked by the baker (K4).
  const toast = recipes.find((recipe) => recipe.code === 'BR-05');
  const plan = (toast.plans as Plan[]).find((entry) => entry.id === 'nacht')!;
  expect(plan.steps.map((step) => step.phase)).not.toContain('Vorabend');
  expect(plan.steps[0].text).toMatch(/^Starter aus dem Kühlschrank nehmen und füttern, /);
  expect(plan.schedule.start).toEqual({ day: 'tag 1', clock: '11:00' });
  const fridge = plan.schedule.segments.find((segment) => segment.kind === 'fridge')!;
  expect(fridge.duration).toBe('10–14 h');
  expect(fridge.to - fridge.from).toBe(12);
  expect(clockOf(absolute(plan, fridge.from))).toBe(20);
  expect(plan.duration).toBe('ca. 22 h');
});

test('overnight totals follow the mean rule (answer 13)', () => {
  const totals = Object.fromEntries(
    recipes.flatMap((recipe) =>
      (recipe.plans as Plan[]).map((plan) => [`${recipe.code} ${plan.id}`, plan.duration]),
    ),
  );
  expect(totals).toMatchObject({
    'BR-01 nacht': 'ca. 23 h',
    'BR-02 nacht': 'ca. 22 h',
    'BR-03 nacht': 'ca. 22 h',
    'BR-04 nacht': 'ca. 23 h',
    'BR-05 nacht': 'ca. 22 h',
    'BR-06 nacht': 'ca. 21 h',
    'BR-07 nacht': 'ca. 21 h',
  });
});

test('ciabatta overnight draws the fridge as the mean, 14 h (answer 25)', () => {
  const ciabatta = recipes.find((recipe) => recipe.code === 'BR-07');
  const plan = (ciabatta.plans as Plan[]).find((entry) => entry.id === 'nacht')!;
  const fridge = plan.schedule.segments.find((segment) => segment.kind === 'fridge')!;
  expect(fridge.to - fridge.from).toBe(14);
});
