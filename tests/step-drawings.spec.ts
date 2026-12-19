import type { Page } from '@playwright/test';
import { test, expect } from './fixtures';
import { basePath } from '../scripts/serve-dist.mjs';

// Cut and rise at the work plan (ideas round I-13 b; src/components/StepDrawings.astro,
// table src/lib/stepDrawings.ts): the cut with its one blue measure, and at the
// Stockgare the dough ball before and after (no vessel).
const recipeUrl = (slug: string, query = '') => `${basePath()}rezepte/${slug}/${query}`;
const isMobile = (projectName: string) => projectName.startsWith('mobile');

async function openPage(page: Page, url: string) {
  await page.goto(url);
  await page.evaluate(() => document.fonts.ready);
}

/** The drawings on screen in the visible plan, with what they show. */
const shownDrawings = (page: Page) =>
  page.evaluate(() => {
    // Spaces of any kind count as one space; the invisible joiners of the site's typography do not count.
    const plain = (text: string | null | undefined) =>
      (text ?? '').replace(/[⁠​﻿]/g, '').replace(/\s+/g, ' ').trim();
    const table = document.querySelector<HTMLElement>('.work-plan__table:not([hidden])')!;
    const rows = [...table.querySelectorAll<HTMLElement>('.work-plan__row')];
    return [...table.querySelectorAll<HTMLElement>('.step-drawing')]
      .filter((drawing) => drawing.getClientRects().length > 0)
      .map((drawing) => {
        const svg = drawing.querySelector('svg')!;
        const box = svg.getBoundingClientRect();
        const row = rows.find(
          (candidate) =>
            candidate.querySelector('.work-plan__number')?.textContent === drawing.dataset.step,
        )!;
        const cell = drawing.closest<HTMLElement>('th, td')!;
        const strokes = [...svg.querySelectorAll<SVGElement>('path, rect')].map(
          (shape) => getComputedStyle(shape).stroke,
        );
        const heightOf = (part: string) =>
          svg.querySelector<SVGGraphicsElement>(`[data-rise="${part}"]`)?.getBBox().height ?? null;
        return {
          kind: drawing.dataset.drawing,
          step: drawing.dataset.step,
          place: drawing.closest<HTMLElement>('[data-step-drawings]')!.dataset.stepDrawings,
          labels: [...svg.querySelectorAll('text')].map((label) => plain(label.textContent)),
          labelWeight: getComputedStyle(svg.querySelector('text')!).fontWeight,
          saidInStep: plain(row.querySelector('.work-plan__step-text')?.textContent).includes(
            plain(svg.querySelector('[data-drawing-measure]')?.textContent),
          ),
          blue: strokes.filter((stroke) => stroke === 'rgb(26, 53, 196)').length,
          dots: svg.querySelectorAll('.drawing__dots').length,
          hiddenLines: svg.querySelectorAll('.drawing__hidden').length,
          startHeight: heightOf('start'),
          goalHeight: heightOf('goal'),
          betweenLines: svg.querySelectorAll('[data-rise="between"]').length,
          note: plain(drawing.querySelector('.drawing-note')?.textContent),
          ariaHidden: svg.getAttribute('aria-hidden'),
          insideCell:
            box.right <= cell.getBoundingClientRect().right + 0.5 &&
            [...svg.querySelectorAll('text')].every(
              (label) =>
                label.getBoundingClientRect().left >= box.left - 0.5 &&
                label.getBoundingClientRect().right <= cell.getBoundingClientRect().right + 0.5,
            ),
        };
      });
  });

test('BR-01: the dough ball before and after at the Stockgare, the cut at the bake step', async ({
  page,
}, testInfo) => {
  await openPage(page, recipeUrl('br-01-weizenbrot'));
  const place = isMobile(testInfo.project.name) ? 'step' : 'phase';
  const [rise, cut, ...rest] = await shownDrawings(page);
  expect(rest).toEqual([]);
  expect(rise).toMatchObject({
    kind: 'rise',
    step: '060',
    place,
    labels: ['start', '+50 %'],
    saidInStep: true,
    // All ink; two balls of dough, one dashed line carries the start height over.
    blue: 0,
    dots: 2,
    hiddenLines: 1,
    betweenLines: 0,
    // The mono line is a draft and says so.
    note: 'stockgareentwurf',
    ariaHidden: 'true',
    insideCell: true,
    labelWeight: '400',
  });
  // +50 % volume: every length grows by the cube root of 1,5.
  expect(rise.goalHeight! / rise.startHeight!).toBeCloseTo(Math.cbrt(1.5), 2);
  // No vessel: nothing but the two balls has an outline.
  await expect(
    page.locator('.work-plan__table:not([hidden]) [data-drawing="rise"]:visible .drawing__edge'),
  ).toHaveCount(2);
  expect(cut).toMatchObject({
    kind: 'cut',
    step: '090',
    place,
    labels: ['1 cm'],
    saidInStep: true,
    // The one blue: the measure.
    blue: 1,
    dots: 1,
    note: 'schnittentwurf',
    ariaHidden: 'true',
    insideCell: true,
  });
});

test('a goal with a range shows both ends (BR-02), another plan its own goal (BR-07)', async ({
  page,
}) => {
  await openPage(page, recipeUrl('br-02-vollkornbrot'));
  const [range] = await shownDrawings(page);
  expect(range).toMatchObject({ kind: 'rise', labels: ['start', '+30–40 %'], betweenLines: 1 });
  expect(range.goalHeight! / range.startHeight!).toBeCloseTo(Math.cbrt(1.4), 2);
  expect(range.insideCell).toBe(true);

  await openPage(page, recipeUrl('br-07-ciabatta', '?plan=nacht'));
  expect((await shownDrawings(page)).map((drawing) => drawing.labels)).toEqual([
    ['start', '+40 %'],
  ]);
  // The one-day plan is the one the page opens with.
  await openPage(page, recipeUrl('br-07-ciabatta'));
  const [day] = await shownDrawings(page);
  expect(day.labels).toEqual(['start', '+70 %']);
  expect(day.insideCell).toBe(true);
});

test('the toast shows its tin, the Roggenmischbrot only the cut, the focaccia nothing', async ({
  page,
}) => {
  await openPage(page, recipeUrl('br-05-sauerteig-toast'));
  const toast = await shownDrawings(page);
  expect(toast.map((drawing) => drawing.kind)).toEqual(['rise', 'cut']);
  expect(toast[1]).toMatchObject({
    labels: ['1,5–2 cm'],
    saidInStep: true,
    blue: 1,
    // The lid is a dashed line.
    hiddenLines: 1,
    insideCell: true,
  });
  await openPage(page, recipeUrl('br-03-roggenmischbrot'));
  expect((await shownDrawings(page)).map((drawing) => drawing.kind)).toEqual(['cut']);
  await openPage(page, recipeUrl('br-06-focaccia'));
  expect(await shownDrawings(page)).toEqual([]);
});

test('laptop: a drawing makes no step taller than its text needs', async ({ page }, testInfo) => {
  test.skip(isMobile(testInfo.project.name), 'laptop only: the drawing stands in the phase column');
  await openPage(page, recipeUrl('br-01-weizenbrot'));
  // The phase cell with its drawing is not taller than the steps of its phase.
  const overhang = await page.evaluate(() =>
    [
      ...document.querySelectorAll<HTMLElement>(
        '.work-plan__table:not([hidden]) .step-drawings--phase',
      ),
    ].map((drawings) => {
      const run = drawings.closest('tbody')!;
      const steps = [...run.querySelectorAll('.work-plan__text')];
      const textBottom = Math.max(...steps.map((step) => step.getBoundingClientRect().bottom));
      return Math.round(drawings.getBoundingClientRect().bottom - textBottom);
    }),
  );
  for (const over of overhang) expect(over).toBeLessThanOrEqual(0);
});
