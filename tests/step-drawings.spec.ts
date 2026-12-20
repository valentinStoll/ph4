import type { Page } from '@playwright/test';
import { test, expect } from './fixtures';
import { basePath } from '../scripts/serve-dist.mjs';

// Drawings at the work plan (ideas round I-13 b; src/components/StepDrawings.astro,
// table src/lib/stepDrawings.ts): at the Stockgare the dough risen in the bowl
// of drawings 01 and 02 (redrawn 2026-12-20), and (Einbau 24) the shaping of
// toast, focaccia and ciabatta, which are not cut. How the cut is set is a
// frame of drawing 05 since 2026-12-20 (tests/step-graphics.spec.ts).
// Since the work-plan rebuild (2026-12-20) each is one picture of the step
// carousel of its step (StepCarousel.astro, tests/step-carousel.spec.ts): its
// name stands above it as the label, and the phase column holds no drawing.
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
    return (
      [...table.querySelectorAll<HTMLElement>('.step-drawing')]
        // The versions of other amounts keep their place and are not shown (visibility).
        .filter(
          (drawing) =>
            drawing.getClientRects().length > 0 &&
            getComputedStyle(drawing).visibility !== 'hidden',
        )
        .map((drawing) => {
          const svg = drawing.querySelector('svg')!;
          const box = svg.getBoundingClientRect();
          const row = rows.find(
            (candidate) =>
              candidate.querySelector('.work-plan__number')?.textContent === drawing.dataset.step,
          )!;
          const cell = drawing.closest<HTMLElement>('th, td')!;
          const picture = drawing.closest<HTMLElement>('.step-carousel__picture')!;
          const bounds = (
            drawing.closest<HTMLElement>('[data-step-carousel]') ?? cell
          ).getBoundingClientRect();
          const tableRight = drawing.closest('table')!.getBoundingClientRect().right;
          const strokes = [...svg.querySelectorAll<SVGElement>('path, rect, circle')].map(
            (shape) => getComputedStyle(shape).stroke,
          );
          return {
            kind: drawing.dataset.drawing,
            step: drawing.dataset.step,
            // One place for pictures: the carousel in the text cell of its step.
            place:
              drawing.closest('[data-step-carousel]') && cell.matches('td.work-plan__text')
                ? 'carousel'
                : 'elsewhere',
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
            // Gone (Valentin, 2026-12-20): the line "beschriftungen entwurf" and every note line.
            draftMark: picture.querySelectorAll('.step-graphic__note, .draft-tag').length,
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
            // How far the dough has risen in the bowl, in px.
            riseLift: Number(svg.getAttribute('data-rise-lift') ?? 0),
            frame: [box.width, box.height],
            // The words in the dark strip under the drawing: "bis +50 % volumen".
            numbered: [
              ...drawing
                .closest('.step-graphic__frame')!
                .querySelectorAll<HTMLElement>('.step-graphic__words'),
            ]
              .map((part) => plain(part.innerText))
              .join(' '),
            // The name of the drawing in the strip.
            note: plain(
              drawing.closest('.step-graphic__frame')!.querySelector('.step-graphic__title')
                ?.textContent,
            ).toLowerCase(),
            // The words of the ciabatta that stays whole, where they show.
            caption: plain(
              drawing
                .closest('.step-graphic__frame')!
                .querySelector<HTMLElement>('[data-drawing="divide-words"]:not([hidden])')
                ?.textContent,
            ),
            ariaHidden: svg.getAttribute('aria-hidden'),
            // Inside its box (the carousel), which may reach over the duration
            // column up to the right edge of the table (tests/step-carousel.spec.ts).
            insideCell:
              box.right <= bounds.right + 0.5 &&
              bounds.right <= tableRight + 0.5 &&
              [...svg.querySelectorAll('text')].every(
                (label) =>
                  label.getBoundingClientRect().left >= box.left - 0.5 &&
                  label.getBoundingClientRect().right <= bounds.right + 0.5,
              ),
          };
        })
    );
  });

/** Volume of the dough in the bowl of drawing 01, lifted by `lift` px (as StepDrawings.astro computes it). */
function doughVolume(lift: number) {
  const cubic = (points: number[][], t: number, axis: 0 | 1) =>
    (1 - t) ** 3 * points[0][axis] +
    3 * (1 - t) ** 2 * t * points[1][axis] +
    3 * (1 - t) * t ** 2 * points[2][axis] +
    t ** 3 * points[3][axis];
  const inner = [
    [22.5, 64],
    [24.5, 96],
    [42, 115.5],
    [58, 115.5],
  ];
  const rest = [
    [10, 99],
    [40, 88],
    [120, 88],
    [150, 99],
  ];
  const floorAt = (radius: number) => {
    if (radius <= 22) return 115.5;
    for (let step = 400; step >= 0; step -= 1)
      if (80 - cubic(inner, step / 400, 0) >= radius) return cubic(inner, step / 400, 1);
    return 64;
  };
  const surfaceAt = (radius: number) => {
    for (let step = 200; step <= 400; step += 1)
      if (cubic(rest, step / 400, 0) - 80 >= radius) return cubic(rest, step / 400, 1);
    return 99;
  };
  let volume = 0;
  for (let radius = 0.125; radius < 60; radius += 0.25) {
    const depth = floorAt(radius) - (surfaceAt(radius) - lift);
    if (depth <= 0) break;
    volume += 2 * Math.PI * radius * depth * 0.25;
  }
  return volume;
}

test('BR-01: the dough risen in the bowl at the Stockgare, in the style of the work-step drawings', async ({
  page,
}) => {
  await openPage(page, recipeUrl('br-01-weizenbrot'));
  const place = 'carousel';
  const [rise, ...rest] = await shownDrawings(page);
  expect(rest).toEqual([]);
  expect(rise).toMatchObject({
    kind: 'rise',
    step: '060',
    place,
    labels: ['+50 %'],
    saidInStep: true,
    // The one blue: the measure between the level at the start and at the goal.
    blue: 1,
    dots: 1,
    // Dashed: the dough at the start (Strichlinie = before).
    hiddenLines: 1,
    numbered: 'bis +50 % volumen',
    // The name of the drawing stands in the strip; no "entwurf" tag.
    note: 'stockgare',
    ariaHidden: 'true',
    insideCell: true,
    labelWeight: '400',
    // The frame of drawings 01 and 02: nothing moves when "Falten" gives way to "Stockgare".
    frame: [164, 134],
  });
  // +50 % volume in this bowl: the lift is the one that gives 1,5 times the volume (to the pixel).
  const grown = doughVolume(rise.riseLift) / doughVolume(0);
  expect(rise.riseLift).toBeGreaterThanOrEqual(4);
  expect(Math.abs(grown - 1.5)).toBeLessThan(0.07);
  const riseDrawing = page.locator('.work-plan__table:not([hidden]) [data-drawing="rise"]:visible');
  // Dough and the dashed start are 1px lines; the bowl is cut: solid ink, the bowl of drawing 01.
  expect(
    await riseDrawing
      .locator('[data-rise="start"], [data-rise="goal"]')
      .evaluateAll((lines) => lines.map((line) => getComputedStyle(line).strokeWidth)),
  ).toEqual(['1px', '1px']);
  const bowls = await page.evaluate(() => {
    const table = document.querySelector('.work-plan__table:not([hidden])')!;
    const rise = table.querySelector<SVGPathElement>('[data-rise="bowl"]')!;
    const fold = table.querySelector<SVGPathElement>('[data-step-graphic="01"] .drawing__section')!;
    return {
      same: rise.getAttribute('d') === fold.getAttribute('d'),
      fill: getComputedStyle(rise).fill,
    };
  });
  expect(bowls).toEqual({ same: true, fill: 'rgb(17, 17, 17)' });
  // The measure stands between the two levels and is as high as the lift.
  const measure = await riseDrawing
    .locator('[data-rise="measure"]')
    .evaluate((line) => (line as SVGGraphicsElement).getBBox().height);
  expect(measure).toBe(rise.riseLift);
  // No drawing "Schnitt" of its own: the cut is a frame of drawing 05.
  await expect(page.locator('[data-drawing="cut"]')).toHaveCount(0);
});

test('a goal with a range is drawn at its middle (BR-02), another plan has its own goal (BR-07)', async ({
  page,
}) => {
  await openPage(page, recipeUrl('br-02-vollkornbrot'));
  const [range] = await shownDrawings(page);
  expect(range).toMatchObject({
    kind: 'rise',
    labels: ['+30–40 %'],
    numbered: 'bis +30–40 % volumen',
    blue: 1,
  });
  expect(Math.abs(doughVolume(range.riseLift) / doughVolume(0) - 1.35)).toBeLessThan(0.07);
  expect(range.insideCell).toBe(true);

  await openPage(page, recipeUrl('br-07-ciabatta', '?plan=nacht'));
  const night = await shownDrawings(page);
  expect(night.map((drawing) => drawing.labels)).toEqual([['+40 %'], ['teigkarte', 'abstand']]);
  // The one-day plan is the one the page opens with.
  await openPage(page, recipeUrl('br-07-ciabatta'));
  const [day] = await shownDrawings(page);
  expect(day.labels).toEqual(['+70 %']);
  expect(day.insideCell).toBe(true);
  // A higher goal rises higher.
  expect(day.riseLift).toBeGreaterThan(night[0].riseLift);
});

// Einbau 24 (Valentin): toast, focaccia and ciabatta are not cut; they show their shaping.
test('toast: no cut; three pieces rolled into the tin, then the rise in the tin', async ({
  page,
}) => {
  const place = 'carousel';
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
      note: 'formen',
      draftMark: 0,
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
      note: 'stückgare',
      draftMark: 0,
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

test('focaccia: the tray with its dimples and one dimple in section, no cut', async ({ page }) => {
  const place = 'carousel';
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
      note: 'dellen',
      draftMark: 0,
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
      note: 'delle im schnitt',
      draftMark: 0,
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
}) => {
  const place = 'carousel';
  await openPage(page, recipeUrl('br-07-ciabatta'));
  const [rise, divide, ...rest] = await shownDrawings(page);
  expect(rest).toEqual([]);
  expect(rise).toMatchObject({ kind: 'rise', step: '050' });
  expect(divide).toMatchObject({
    kind: 'divide',
    step: '060',
    place,
    labels: ['teigkarte', 'abstand'],
    parts: {
      'divide:strip': 2,
      'divide:card': 1,
      'divide:tray': 1,
      'divide:piece': 2,
      'divide:gap': 1,
    },
    blue: 0,
    note: 'teilen',
    draftMark: 0,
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

// Valentin, 2026-12-19: the pieces follow the amount. 0,5× and 0,75× one piece (not
// divided), 1× two, 1,5× three, 2× four: step text, head of the parts list and drawing.
for (const [factor, pieces, says, head] of [
  ['0.5', 1, 'Nicht teilen, auf Backpapier heben', '1 Ciabatta'],
  ['0.75', 1, 'Nicht teilen, auf Backpapier heben', '1 großes Ciabatta'],
  ['1', 2, 'In 2 Streifen teilen, auf Backpapier heben', '2 Ciabatta'],
  ['1.5', 3, 'In 3 Streifen teilen, auf Backpapier heben', '3 Ciabatta'],
  ['2', 4, 'In 4 Streifen teilen, auf Backpapier heben', '4 Ciabatta'],
] as const) {
  test(`ciabatta at ${factor}×: ${pieces} piece(s) in the text, the head and the drawing`, async ({
    page,
  }) => {
    for (const plan of ['', 'nacht']) {
      const query = [plan && `plan=${plan}`, factor !== '1' && `menge=${factor}`]
        .filter(Boolean)
        .join('&');
      await openPage(page, recipeUrl('br-07-ciabatta', query ? `?${query}` : ''));
      const step = page
        .locator('.work-plan__table:not([hidden]) .work-plan__row')
        .filter({ hasText: 'bemehlte Fläche' });
      const text = (await step.locator('.work-plan__step-text').textContent())!
        .replace(/[\u2060\u200B\uFEFF]/g, '')
        .replace(/\s+/g, ' ')
        .trim();
      expect(text).toBe(
        `Den Teig auf eine stark bemehlte Fläche kippen und nicht entgasen. ${says} und leicht in die Länge ziehen. 30–40 min ruhen lassen.`,
      );
      // Valentin, 2026-12-20: the note "nur teilen" and the schedule note "teilen"
      // show only where the dough is divided; the other notes stay.
      const stepNote = step.locator('.work-plan__note');
      const scheduleNotes = page.locator('[data-schedule]:not([hidden]) .schedule__note:visible');
      const spokenNotes = page.locator('[data-schedule]:not([hidden]) ol li:not([hidden])');
      if (pieces === 1) {
        await expect(stepNote).toBeHidden();
        await expect(scheduleNotes.filter({ hasText: 'teilen' })).toHaveCount(0);
        await expect(spokenNotes.filter({ hasText: ': teilen' })).toHaveCount(0);
      } else {
        await expect(stepNote).toBeVisible();
        await expect(stepNote).toHaveText(
          'nicht mehr formen, nur teilen. die luft soll im teig bleiben.',
        );
        await expect(scheduleNotes.filter({ hasText: /^(← )?teilen$/ })).toHaveCount(1);
        await expect(spokenNotes.filter({ hasText: ': teilen' })).toHaveCount(1);
      }
      await expect(scheduleNotes.filter({ hasText: 'ab in den ofen' })).toHaveCount(1);
      await expect(scheduleNotes).toHaveCount(
        plan === 'nacht' ? 8 - Number(pieces === 1) : 6 - Number(pieces === 1),
      );
      await expect(page.locator('[data-yield]').first()).toHaveText(head);

      // The amount buttons have put in the drawing of this amount.
      await expect(
        page.locator('.work-plan__table:not([hidden]) [data-drawing="divide"]:visible'),
      ).toHaveAttribute('data-pieces', String(pieces));
      const divide = (await shownDrawings(page)).filter((drawing) => drawing.kind === 'divide');
      expect(divide).toHaveLength(1);
      expect(divide[0]).toMatchObject({
        place: 'carousel',
        // One piece: no cut, no dough card, no gap.
        labels: pieces === 1 ? [] : ['teigkarte', 'abstand'],
        parts: {
          'divide:strip': pieces,
          'divide:tray': 1,
          'divide:piece': pieces,
          ...(pieces > 1 ? { 'divide:card': 1, 'divide:gap': 1 } : {}),
        },
        // The label stays "Teilen"; the undivided dough says so under its drawing.
        note: 'teilen',
        caption: pieces === 1 ? 'nicht teilen' : '',
        draftMark: 0,
        insideCell: true,
        labelsApart: true,
      });
      if (pieces === 1) expect(Object.keys(divide[0].parts)).not.toContain('divide:card');
      const shown = page.locator('.work-plan__table:not([hidden]) [data-drawing="divide"]:visible');
      await expect(shown).toHaveAttribute('data-pieces', String(pieces));
      // The pieces stand inside the tray, upright, apart from each other.
      const boxes = await shown.evaluate((drawing) => {
        const box = (selector: string) =>
          [...drawing.querySelectorAll<SVGGraphicsElement>(selector)].map((shape) => {
            const { x, y, width, height } = shape.getBBox();
            return { x, y, width, height };
          });
        return { tray: box('[data-divide="tray"]')[0], pieces: box('[data-divide="piece"]') };
      });
      boxes.pieces.forEach((piece, index) => {
        expect(piece.height).toBeGreaterThan(piece.width * 1.5);
        expect(piece.x).toBeGreaterThan(boxes.tray.x + 6);
        expect(piece.x + piece.width).toBeLessThan(boxes.tray.x + boxes.tray.width - 6);
        if (index > 0) {
          const before = boxes.pieces[index - 1];
          expect(piece.x - (before.x + before.width)).toBeGreaterThan(12);
        }
      });
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
        ),
      ).toBe(0);
    }
  });
}

test('ciabatta: the amount buttons change text and drawing in place', async ({ page }) => {
  await openPage(page, recipeUrl('br-07-ciabatta', '?menge=2'));
  const step = page
    .locator('.work-plan__table:not([hidden]) .work-plan__row')
    .filter({ hasText: 'bemehlte Fläche' });
  await expect(step).toContainText('In 4 Streifen teilen');
  await page.goto(recipeUrl('br-07-ciabatta', '?menge=0.5'));
  await expect(step).toContainText('Nicht teilen');
  await expect(step).not.toContainText('Streifen');
});

test('ciabatta: the "teilen" notes go and come back with the amount buttons', async ({
  page,
}, testInfo) => {
  test.skip(
    isMobile(testInfo.project.name),
    'same script; the phone is covered by the address above',
  );
  await openPage(page, recipeUrl('br-07-ciabatta'));
  const stepNote = page
    .locator('.work-plan__table:not([hidden]) .work-plan__row')
    .filter({ hasText: 'bemehlte Fläche' })
    .locator('.work-plan__note');
  const scheduleNote = page
    .locator('[data-schedule]:not([hidden]) .schedule__note:visible')
    .filter({ hasText: /^(← )?teilen$/ });
  await expect(stepNote).toBeVisible();
  await expect(scheduleNote).toHaveCount(1);
  await page.locator('.recipe-aside [data-scale-toggle]').click();
  await page.locator('.recipe-aside [data-recipe-option="factor"][data-value="0.75"]').click();
  await expect(stepNote).toBeHidden();
  await expect(scheduleNote).toHaveCount(0);
  await page.locator('.recipe-aside [data-recipe-option="factor"][data-value="1.5"]').click();
  await expect(stepNote).toBeVisible();
  await expect(scheduleNote).toHaveCount(1);
});

test.describe('ciabatta without the script', () => {
  test.use({ javaScriptEnabled: false });

  test('the 1× state stands, with both "teilen" notes', async ({ page }) => {
    await page.goto(recipeUrl('br-07-ciabatta'));
    const step = page
      .locator('.work-plan__table:not([hidden]) .work-plan__row')
      .filter({ hasText: 'bemehlte Fläche' });
    await expect(step).toContainText('In 2 Streifen teilen');
    await expect(step.locator('.work-plan__note')).toBeVisible();
    await expect(
      page
        .locator('[data-schedule]:not([hidden]) .schedule__note:visible')
        .filter({ hasText: /^(← )?teilen$/ }),
    ).toHaveCount(1);
    // Per plan: the step note, the spoken list, the stroke and the two drawn notes.
    await expect(page.locator('[data-note-factors="1 1.5 2"]')).toHaveCount(10);
    await expect(page.locator('[data-note-factors][hidden]')).toHaveCount(0);
  });
});

test('the Roggenmischbrot names no goal of the Stockgare: no small drawing, the cut stands in drawing 05', async ({
  page,
}) => {
  await openPage(page, recipeUrl('br-03-roggenmischbrot'));
  expect((await shownDrawings(page)).map((drawing) => drawing.kind)).toEqual([]);
  await expect(
    page.locator('.work-plan__table:not([hidden]) [data-step-graphic="05"] [data-frame="cut"]'),
  ).toHaveCount(1);
});

test('the phase column holds the phase name only: no drawing under the time of day', async ({
  page,
}) => {
  for (const slug of ['br-01-weizenbrot', 'br-05-sauerteig-toast', 'br-06-focaccia']) {
    await openPage(page, recipeUrl(slug));
    await expect(page.locator('.work-plan__phase svg, .work-plan__phase figure')).toHaveCount(0);
    // Every drawing of the plan stands in a step carousel.
    expect(
      await page
        .locator('.work-plan svg.drawing')
        .evaluateAll((drawings) => drawings.filter((svg) => !svg.closest('[data-step-carousel]')))
        .then((outside) => outside.length),
    ).toBe(0);
  }
});
