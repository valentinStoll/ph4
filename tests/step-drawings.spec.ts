import type { Page } from '@playwright/test';
import { test, expect } from './fixtures';
import { basePath } from '../scripts/serve-dist.mjs';

// Drawings at the work plan (ideas round I-13 b; src/components/StepDrawings.astro,
// table src/lib/stepDrawings.ts): the cut with its one blue measure, at the
// Stockgare the dough ball before and after (no vessel), and (Einbau 24) the
// shaping of toast, focaccia and ciabatta, which are not cut.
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
        const strokes = [...svg.querySelectorAll<SVGElement>('path, rect, circle')].map(
          (shape) => getComputedStyle(shape).stroke,
        );
        const heightOf = (part: string) =>
          svg.querySelector<SVGGraphicsElement>(`[data-rise="${part}"]`)?.getBBox().height ?? null;
        return {
          kind: drawing.dataset.drawing,
          step: drawing.dataset.step,
          place: drawing.closest<HTMLElement>('[data-step-drawings]')!.dataset.stepDrawings,
          labels: [...svg.querySelectorAll('text')].map((label) => plain(label.textContent)),
          labelWeight: svg.querySelector('text')
            ? getComputedStyle(svg.querySelector('text')!).fontWeight
            : null,
          saidInStep: plain(row.querySelector('.work-plan__step-text')?.textContent).includes(
            plain(svg.querySelector('[data-drawing-measure]')?.textContent),
          ),
          parts: Object.fromEntries(
            ['rolls', 'tin-rise', 'dimple', 'divide'].flatMap((family) =>
              [...svg.querySelectorAll<SVGElement>(`[data-${family}]`)].map((part) => [
                `${family}:${part.getAttribute(`data-${family}`)}`,
                svg.querySelectorAll(`[data-${family}="${part.getAttribute(`data-${family}`)}"]`)
                  .length,
              ]),
            ),
          ),
          dimples: Number(svg.getAttribute('data-dimples') ?? 0),
          draftMark: drawing.querySelectorAll('.drawing-note .draft-tag').length,
          labelsApart: (() => {
            const boxes = [...svg.querySelectorAll('text')].map((label) =>
              label.getBoundingClientRect(),
            );
            return boxes.every((box, index) =>
              boxes
                .slice(index + 1)
                .every(
                  (other) =>
                    box.right <= other.left ||
                    other.right <= box.left ||
                    box.bottom <= other.top ||
                    other.bottom <= box.top,
                ),
            );
          })(),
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
    ['teigkarte', 'abstand'],
  ]);
  // The one-day plan is the one the page opens with.
  await openPage(page, recipeUrl('br-07-ciabatta'));
  const [day] = await shownDrawings(page);
  expect(day.labels).toEqual(['start', '+70 %']);
  expect(day.insideCell).toBe(true);
});

// Einbau 24 (Valentin): toast, focaccia and ciabatta are not cut; they show their shaping.
test('toast: no cut; three pieces rolled into the tin, then the rise in the tin', async ({
  page,
}, testInfo) => {
  const place = isMobile(testInfo.project.name) ? 'step' : 'phase';
  for (const [query, steps] of [
    ['', ['050', '060', '070']],
    ['?plan=nacht', ['060', '070', '090']],
  ] as const) {
    await openPage(page, recipeUrl('br-05-sauerteig-toast', query));
    const toast = await shownDrawings(page);
    expect(toast.map((drawing) => [drawing.kind, drawing.step])).toEqual([
      ['rise', steps[0]],
      ['rolls', steps[1]],
      ['tin-rise', steps[2]],
    ]);
    const [, rolls, tinRise] = toast;
    expect(rolls).toMatchObject({
      place,
      // Three pieces, one strip, one roll, three rolls in the tin.
      parts: {
        'rolls:piece': 3,
        'rolls:strip': 1,
        'rolls:roll': 1,
        'rolls:roll-in-tin': 3,
        'rolls:tin': 1,
      },
      labels: ['naht unten'],
      blue: 0,
      note: 'formenentwurf',
      draftMark: 1,
      ariaHidden: 'true',
      insideCell: true,
      labelsApart: true,
    });
    expect(tinRise).toMatchObject({
      place,
      labels: ['1,5–2 cm', 'start'],
      saidInStep: true,
      // The one blue: the measure below the rim. Dashed: the lid and the start.
      blue: 1,
      hiddenLines: 2,
      parts: { 'tin-rise:goal': 1, 'tin-rise:start': 1, 'tin-rise:lid': 1 },
      note: 'stückgareentwurf',
      draftMark: 1,
      insideCell: true,
      labelsApart: true,
    });
  }
  // The dough has three light domes: the surface rises and falls three times.
  const crests = await page
    .locator(
      '.work-plan__table:not([hidden]) [data-drawing="tin-rise"]:visible [data-tin-rise="goal"]',
    )
    .evaluate((path: SVGPathElement) => {
      const length = path.getTotalLength();
      const heights = Array.from(
        { length: 121 },
        (_, step) => path.getPointAtLength((length * step) / 120).y,
      );
      return heights.filter(
        (height, index) =>
          index > 0 &&
          index < heights.length - 1 &&
          height < heights[index - 1] &&
          height <= heights[index + 1],
      ).length;
    });
  expect(crests).toBe(3);
  // No cut drawing anywhere on the toast.
  await expect(page.locator('[data-drawing="cut"]')).toHaveCount(0);
});

test('focaccia: the tray with its dimples and one dimple in section, no cut', async ({
  page,
}, testInfo) => {
  const place = isMobile(testInfo.project.name) ? 'step' : 'phase';
  for (const [query, step] of [
    ['', '050'],
    ['?plan=nacht', '070'],
  ] as const) {
    await openPage(page, recipeUrl('br-06-focaccia', query));
    const [tray, section, ...rest] = await shownDrawings(page);
    expect(rest).toEqual([]);
    expect(tray).toMatchObject({
      kind: 'dimples',
      step,
      place,
      // Offset rows of 6 and 5: evenly spread, more than a row of dots.
      dimples: 28,
      blue: 0,
      note: 'dellenentwurf',
      draftMark: 1,
      ariaHidden: 'true',
      insideCell: true,
    });
    expect(section).toMatchObject({
      kind: 'dimple-section',
      step,
      place,
      labels: ['bis zum boden', 'federt zurück'],
      parts: { 'dimple:pressed': 1, 'dimple:sprung': 1, 'dimple:before': 1, 'dimple:finger': 1 },
      hiddenLines: 1,
      note: 'delle im schnittentwurf',
      draftMark: 1,
      insideCell: true,
      labelsApart: true,
    });
  }
  // The finger goes down to the bottom; afterwards the dimple is shallower.
  const depths = await page
    .locator('.work-plan__table:not([hidden]) [data-drawing="dimple-section"]:visible svg')
    .evaluate((svg: SVGSVGElement) => {
      const part = (name: string) =>
        svg.querySelector<SVGGraphicsElement>(`[data-dimple="${name}"]`)!.getBBox();
      // The two states stand one above the other: each is measured in its own slab.
      const lowest = (name: string) => {
        const slab = part(name);
        const path = svg.querySelector<SVGPathElement>(`[data-dimple="${name}"]`)!;
        const length = path.getTotalLength();
        const middle = part(name).x + part(name).width / 2;
        let low = 0;
        for (let step = 0; step <= 400; step += 1) {
          const point = path.getPointAtLength((length * step) / 400);
          if (Math.abs(point.x - middle) < 1.5 && point.y < slab.y + slab.height - 0.2)
            low = Math.max(low, point.y);
        }
        return (low - slab.y) / slab.height;
      };
      const finger = part('finger');
      const slab = part('pressed');
      return {
        pressed: lowest('pressed'),
        sprung: lowest('sprung'),
        fingerReach: (finger.y + finger.height - slab.y) / slab.height,
      };
    });
  expect(depths.pressed).toBeGreaterThan(0.9);
  expect(depths.fingerReach).toBeGreaterThan(0.85);
  expect(depths.sprung).toBeGreaterThan(0.35);
  expect(depths.sprung).toBeLessThan(0.7);
  await expect(page.locator('[data-drawing="cut"]')).toHaveCount(0);
});

test('ciabatta: cut in two with the dough card, both pieces upright on the tray with a gap', async ({
  page,
}, testInfo) => {
  const place = isMobile(testInfo.project.name) ? 'step' : 'phase';
  await openPage(page, recipeUrl('br-07-ciabatta'));
  const [rise, divide, ...rest] = await shownDrawings(page);
  expect(rest).toEqual([]);
  expect(rise).toMatchObject({ kind: 'rise', step: '050' });
  expect(divide).toMatchObject({
    kind: 'divide',
    step: '060',
    place,
    labels: ['teigkarte', 'abstand'],
    parts: { 'divide:half': 2, 'divide:card': 1, 'divide:tray': 1, 'divide:piece': 2 },
    blue: 0,
    note: 'teilenentwurf',
    draftMark: 1,
    ariaHidden: 'true',
    insideCell: true,
    labelsApart: true,
  });
  const pieces = await page
    .locator(
      '.work-plan__table:not([hidden]) [data-drawing="divide"]:visible [data-divide="piece"]',
    )
    .evaluateAll((rects) =>
      rects.map((rect) => {
        const { x, y, width, height } = (rect as SVGGraphicsElement).getBBox();
        return { x, y, width, height };
      }),
    );
  // Upright (taller than wide), side by side at one height, with a gap between.
  for (const piece of pieces) expect(piece.height).toBeGreaterThan(piece.width * 1.5);
  expect(pieces[0].y).toBe(pieces[1].y);
  expect(pieces[1].x - (pieces[0].x + pieces[0].width)).toBeGreaterThan(12);
  await expect(page.locator('[data-drawing="cut"]')).toHaveCount(0);
});

test('the Roggenmischbrot shows only the cut', async ({ page }) => {
  await openPage(page, recipeUrl('br-03-roggenmischbrot'));
  expect((await shownDrawings(page)).map((drawing) => drawing.kind)).toEqual(['cut']);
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
