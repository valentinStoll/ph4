import type { Page } from '@playwright/test';
import { test, expect } from './fixtures';
import { basePath } from '../scripts/serve-dist.mjs';

// Drawings at the work plan (ideas round I-13 b; src/components/StepDrawings.astro,
// table src/lib/stepDrawings.ts): at the Stockgare the dough risen in the bowl
// of drawings 01 and 02 (redrawn 2026-12-20), and (Einbau 24) the shaping of
// toast, focaccia and ciabatta, which are not cut. How the cut is set is a
// frame of drawing 05 since 2026-12-20 (tests/step-graphics.spec.ts).
// The five of toast, focaccia and ciabatta follow the style of the work-step
// drawings since 2026-12-20 (Valentin: "alles einheitlich"): the 164px frame,
// a base line under a section, one line of words in the dark strip, and two
// frames where the picture shows two states (Delle im Schnitt, Teilen).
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
            // Which state of a drawing with two frames ("pressed", "sprung").
            state: drawing.dataset.frame ?? '',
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
            blue: strokes.filter((stroke) => stroke === 'rgb(21, 45, 176)').length,
            dots: svg.querySelectorAll('.drawing__dots').length,
            hiddenLines: svg.querySelectorAll('.drawing__hidden').length,
            // How far the dough has risen in the bowl, in px.
            riseLift: Number(svg.getAttribute('data-rise-lift') ?? 0),
            frame: [box.width, box.height],
            // Line widths by part: `data-…-part` names tin and dough of the focaccia from above.
            widths: Object.fromEntries(
              [...svg.querySelectorAll<SVGElement>('[data-dimples-part], [data-divide]')].map(
                (part) => [
                  part.getAttribute('data-dimples-part') ?? part.getAttribute('data-divide'),
                  getComputedStyle(part).strokeWidth,
                ],
              ),
            ),
            // The base line of a section: how far under the top of the square it lies.
            baseLine: (() => {
              const line = svg.querySelector<SVGGraphicsElement>(
                '[data-rolls="base-line"], [data-tin-rise="base-line"], [data-dimple="base-line"], path.drawing__thin[d^="M-2 127.5"]',
              );
              if (!line) return null;
              const frame = drawing.closest('.step-graphic__frame')!.getBoundingClientRect();
              const at = line.getBoundingClientRect();
              return {
                y: Math.round(((at.top + at.bottom) / 2 - frame.top) * 2) / 2,
                width: Math.round(at.width),
              };
            })(),
            // The words in the strip stand in one line (mono 10px, line height 1.5).
            wordsHeight: Math.round(
              drawing
                .closest('.step-graphic__frame')!
                .querySelector<HTMLElement>('.step-graphic__words')
                ?.getBoundingClientRect().height ?? 0,
            ),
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
  expect(bowls).toEqual({ same: true, fill: 'rgb(10, 10, 10)' });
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
  await openPage(page, recipeUrl('br-02-halbvollkornbrot'));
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
  expect(night.map((drawing) => drawing.labels)).toEqual([['+40 %'], ['teigkarte'], ['abstand']]);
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
    // Valentin's text pass (2026-12-22): new step numbers.
    ['', ['070', '080', '090']],
    // Toast overnight without the eve feeding (Valentin, 2026-12-23): one step fewer.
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
        'rolls:base-line': 1,
      },
      // Valentin, 2026-12-20: "naht unten" stays inside the drawing.
      labels: ['naht unten'],
      numbered: '3 stücke eng aufrollen',
      wordsHeight: 15,
      frame: [164, 164],
      blue: 0,
      note: 'formen',
      draftMark: 0,
      ariaHidden: 'true',
      insideCell: true,
      labelsApart: true,
    });
    expect(tinRise).toMatchObject({
      place,
      // No word "start": the dashed line is "before", as at the Stockgare.
      // Valentin's text pass (2026-12-22): the step says 1–2 cm, the drawing too.
      labels: ['1–2 cm'],
      numbered: '1–2 cm luft zum rand',
      wordsHeight: 15,
      frame: [164, 164],
      saidInStep: true,
      // The one blue: the measure below the rim. Dashed: the lid and the start.
      blue: 1,
      hiddenLines: 2,
      parts: {
        'tin-rise:goal': 1,
        'tin-rise:start': 1,
        'tin-rise:lid': 1,
        'tin-rise:tin': 1,
        'tin-rise:base-line': 1,
      },
      note: 'stückgare',
      draftMark: 0,
      insideCell: true,
      labelsApart: true,
    });
    // One base line for the plan: the tin stands in its square where the bowl of the
    // Stockgare stands, and at the same place in "Formen" and "Stückgare".
    const [rise] = toast;
    expect(rise.baseLine).toEqual({ y: 156.5, width: 164 });
    expect(rolls.baseLine).toEqual(rise.baseLine);
    expect(tinRise.baseLine).toEqual(rise.baseLine);
    // The tin, 21,5 × 11 cm at 6px per cm, at the same place in both drawings.
    const tins = await page
      .locator('.work-plan__table:not([hidden])')
      .locator('[data-rolls="tin"], [data-tin-rise="tin"]')
      .evaluateAll((paths) =>
        paths.map((path) => {
          const { x, y, width, height } = (path as SVGGraphicsElement).getBBox();
          return { x, y, width, height, stroke: getComputedStyle(path).strokeWidth };
        }),
      );
    expect(tins).toEqual(Array(2).fill({ x: 18, y: 74, width: 129, height: 66, stroke: '2px' }));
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
      // A dome counts once the line climbs 1 unit from its low; the hand's unrest
      // (E6a, 2026-12-22) adds dips far smaller than that.
      let domes = 0;
      let reference = heights[0];
      let climbing = false;
      for (const height of heights) {
        if (!climbing) {
          if (height > reference) reference = height;
          else if (reference - height >= 1) {
            climbing = true;
            reference = height;
            domes += 1;
          }
        } else if (height < reference) reference = height;
        else if (height - reference >= 1) {
          climbing = false;
          reference = height;
        }
      }
      return domes;
    });
  expect(crests).toBe(3);
  // No cut drawing anywhere on the toast.
  await expect(page.locator('[data-drawing="cut"]')).toHaveCount(0);
});

test('focaccia: the pot from above with its dimples and one dimple in section in two frames, no cut', async ({
  page,
}) => {
  const place = 'carousel';
  for (const [query, step] of [
    // Valentin's text pass (2026-12-22): new step numbers, and the Stockgare names
    // its goal, so its rise drawing stands first.
    ['', '080'],
    ['?plan=nacht', '090'],
  ] as const) {
    await openPage(page, recipeUrl('br-06-focaccia', query));
    const [rise, tin, pressed, sprung, ...rest] = await shownDrawings(page);
    expect(rest).toEqual([]);
    expect(rise).toMatchObject({ kind: 'rise', step: '060' });
    expect(tin).toMatchObject({
      kind: 'dimples',
      step,
      place,
      // Offset rows of 2, 3, 4, 3 and 2 in the round pot: evenly spread, more than a row of dots.
      dimples: 14,
      labels: [],
      numbered: 'mit geölten fingern',
      wordsHeight: 15,
      // Valentin's text pass (2026-12-22): the focaccia is baked in the pot, so the
      // view from above is the round pot (ø 22 cm at 6px per cm) in the 164px
      // frame; no base line under a view from above.
      frame: [164, 140],
      baseLine: null,
      // The pot seen from above 2px, dough 1px.
      widths: { pot: '2px', dough: '1px' },
      blue: 0,
      note: 'dellen',
      draftMark: 0,
      ariaHidden: 'true',
      insideCell: true,
    });
    const common = {
      kind: 'dimple-section',
      step,
      place,
      // The words stand in the strip, not inside the drawing.
      labels: [],
      wordsHeight: 15,
      frame: [164, 98],
      // Both frames on one base line, as wide as the frame.
      baseLine: { y: 142.5, width: 164 },
      blue: 0,
      note: 'delle im schnitt',
      draftMark: 0,
      ariaHidden: 'true',
      insideCell: true,
    };
    expect(pressed).toMatchObject({
      ...common,
      state: 'pressed',
      numbered: 'bis zum boden',
      parts: { 'dimple:pressed': 1, 'dimple:finger': 1, 'dimple:tin': 1, 'dimple:base-line': 1 },
      hiddenLines: 0,
    });
    expect(sprung).toMatchObject({
      ...common,
      state: 'sprung',
      numbered: 'federt zurück',
      // Dashed: the pressed dimple, where the finger was.
      parts: { 'dimple:sprung': 1, 'dimple:before': 1, 'dimple:tin': 1, 'dimple:base-line': 1 },
      hiddenLines: 1,
    });
    expect(Object.keys(sprung.parts)).not.toContain('dimple:finger');
  }
  // The pot from above is as wide as its section in the bake (drawing 06, the next
  // picture): handle to handle 106 units at 1.5px, round between its handles.
  const plan = page.locator('.work-plan__table:not([hidden])');
  const fromAbove = await plan.locator('[data-drawing="dimples"] svg').evaluate((svg) => {
    const pot = svg.querySelector<SVGGraphicsElement>('[data-dimples-part="pot"]')!.getBBox();
    // The box of an arc is measured, not exact: to a tenth of a unit.
    const tenth = (value: number) => Math.round(value * 10) / 10;
    return { x: tenth(pot.x), width: tenth(pot.width), height: tenth(pot.height) };
  });
  expect(fromAbove).toEqual({ x: 2.5, width: 159, height: 136.5 });
  // The finger goes down to the bottom; afterwards the dimple is shallower.
  const depths = await plan
    .locator('[data-drawing="dimple-section"] svg')
    .evaluateAll((drawings) => {
      const [pressed, sprung] = drawings as SVGSVGElement[];
      const box = (svg: SVGSVGElement, name: string) =>
        svg.querySelector<SVGGraphicsElement>(`[data-dimple="${name}"]`)!.getBBox();
      // How deep the surface dips, as a share of the dough (surface to the floor of the tin).
      const depth = (svg: SVGSVGElement, name: string) => {
        const surface = box(svg, name);
        // The floor of the tin is a 2px line: the dough ends 1px above its middle.
        const floor = box(svg, 'tin').y - 1;
        return { share: surface.height / (floor - surface.y), top: surface.y, floor };
      };
      const finger = box(pressed, 'finger');
      const press = depth(pressed, 'pressed');
      const dough = box(pressed, 'pressed');
      return {
        pressed: press.share,
        sprung: depth(sprung, 'sprung').share,
        fingerReach: (finger.y + finger.height - press.top) / (press.floor - press.top),
        // 2,5 cm of dough at 12px per cm (a detail at twice the scale).
        thickness: press.floor - press.top,
        fingerWidth: finger.width,
        doughWidth: dough.width,
        // The dough stands still between the two frames; the hand's unrest (E6a,
        // 2026-12-22) moves its surface by less than a unit.
        sameDough:
          JSON.stringify(box(pressed, 'tin')) === JSON.stringify(box(sprung, 'tin')) &&
          Math.abs(box(pressed, 'pressed').y - box(sprung, 'sprung').y) < 1,
        tinStroke: getComputedStyle(pressed.querySelector('[data-dimple="tin"]')!).strokeWidth,
        doughStroke: getComputedStyle(pressed.querySelector('[data-dimple="pressed"]')!)
          .strokeWidth,
      };
    });
  expect(depths.pressed).toBeGreaterThan(0.9);
  expect(depths.fingerReach).toBeGreaterThan(0.85);
  expect(depths.sprung).toBeGreaterThan(0.35);
  expect(depths.sprung).toBeLessThan(0.7);
  expect(depths.thickness).toBeCloseTo(30, 0);
  // The finger is the forefinger of the finger test, drawn by a hand (hands
  // round, Valentin 2026-12-23): its sides tremble by less than half a unit.
  expect(Math.abs(depths.fingerWidth - 19)).toBeLessThan(1);
  expect(depths).toMatchObject({
    doughWidth: 132,
    sameDough: true,
    tinStroke: '2px',
    doughStroke: '1px',
  });
  await expect(page.locator('[data-drawing="cut"]')).toHaveCount(0);
});

test('ciabatta: cut in two with the dough card, then both pieces upright on the baking paper with a gap', async ({
  page,
}) => {
  const place = 'carousel';
  await openPage(page, recipeUrl('br-07-ciabatta'));
  const [rise, divide, apart, ...rest] = await shownDrawings(page);
  expect(rest).toEqual([]);
  // Valentin's text pass (2026-12-22): new step numbers.
  expect(rise).toMatchObject({ kind: 'rise', step: '060' });
  const common = {
    step: '070',
    place,
    wordsHeight: 15,
    // Views from above: no base line.
    baseLine: null,
    blue: 0,
    note: 'teilen',
    draftMark: 0,
    ariaHidden: 'true',
    insideCell: true,
    labelsApart: true,
  };
  expect(divide).toMatchObject({
    ...common,
    kind: 'divide',
    labels: ['teigkarte'],
    numbered: 'in 2 streifen',
    frame: [164, 112],
    parts: { 'divide:strip': 2, 'divide:card': 1 },
    // Dough 1px, the dough card is a tool: 2px.
    widths: { strip: '1px', card: '2px' },
  });
  expect(apart).toMatchObject({
    ...common,
    kind: 'divide-apart',
    labels: ['abstand'],
    numbered: 'auf backpapier heben',
    frame: [164, 132],
    parts: { 'divide:sheet': 1, 'divide:piece': 2, 'divide:gap': 1 },
    // Baking paper is a thin sheet: 1px.
    widths: { sheet: '1px', piece: '1px', gap: '1px' },
  });
  const boxes = (selector: string) =>
    page.locator(`.work-plan__table:not([hidden]) ${selector}`).evaluateAll((shapes) =>
      shapes.map((shape) => {
        const { x, y, width, height } = (shape as SVGGraphicsElement).getBBox();
        return { x, y, width, height };
      }),
    );
  // An overview at 3px per cm: a strip of 10 × 22 cm, the card 12 cm, a piece of 9 × 25 cm.
  const cut = '[data-drawing="divide"]:not([hidden])';
  for (const strip of await boxes(`${cut} [data-divide="strip"]`))
    expect(strip).toMatchObject({ width: 30, height: 66 });
  expect((await boxes(`${cut} [data-divide="card"]`))[0].height).toBe(36);
  const pieces = await boxes('[data-drawing="divide-apart"]:not([hidden]) [data-divide="piece"]');
  // Upright (taller than wide), side by side at one height, with a gap between.
  for (const piece of pieces) expect(piece).toMatchObject({ width: 27, height: 75 });
  expect(pieces[0].y).toBe(pieces[1].y);
  expect(pieces[1].x - (pieces[0].x + pieces[0].width)).toBeGreaterThan(12);
  await expect(page.locator('[data-drawing="cut"]')).toHaveCount(0);
});

// Valentin, 2026-12-19: the pieces follow the amount. 0,5× and 0,75× one piece (not
// divided), 1× two, 1,5× three, 2× four: step text, head of the parts list and drawing.
for (const [factor, pieces, says, head] of [
  // Valentin's text pass (2026-12-22): one piece is only lifted; "Ciabattas"
  // (lowercase since Valentin's answer 24, 2026-12-23).
  ['0.5', 1, 'Auf Backpapier heben', '1 ciabatta'],
  ['0.75', 1, 'Auf Backpapier heben', '1 großes ciabatta'],
  ['1', 2, 'In 2 Streifen teilen, auf Backpapier heben', '2 ciabattas'],
  ['1.5', 3, 'In 3 Streifen teilen, auf Backpapier heben', '3 ciabattas'],
  ['2', 4, 'In 4 Streifen teilen, auf Backpapier heben', '4 ciabattas'],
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
        `Den Teig auf eine stark bemehlte Fläche kippen und nicht entgasen. ${says} und leicht in die Länge ziehen. Ruhen lassen.`,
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
        // Valentin's text pass (2026-12-22): the day plan starts with the evening feed too.
        plan === 'nacht' ? 8 - Number(pieces === 1) : 7 - Number(pieces === 1),
      );
      await expect(page.locator('[data-yield]').first()).toHaveText(head);

      // The amount buttons have put in the drawing of this amount.
      await expect(
        page.locator('.work-plan__table:not([hidden]) [data-drawing="divide"]:not([hidden])'),
      ).toHaveAttribute('data-pieces', String(pieces));
      const drawings = await shownDrawings(page);
      const divide = drawings.filter((drawing) => drawing.kind === 'divide');
      const apart = drawings.filter((drawing) => drawing.kind === 'divide-apart');
      expect(divide).toHaveLength(1);
      expect(apart).toHaveLength(1);
      // The words of the first frame, in the words of the step.
      const words = pieces === 1 ? 'nicht teilen' : `in ${pieces} streifen`;
      expect(divide[0]).toMatchObject({
        place: 'carousel',
        // One piece: no cut, no dough card.
        labels: pieces === 1 ? [] : ['teigkarte'],
        parts: { 'divide:strip': pieces, ...(pieces > 1 ? { 'divide:card': 1 } : {}) },
        // The label stays "Teilen"; the undivided dough says so under its drawing.
        note: 'teilen',
        numbered: words,
        caption: words,
        wordsHeight: 15,
        frame: [164, 112],
        draftMark: 0,
        insideCell: true,
        labelsApart: true,
      });
      if (pieces === 1) expect(Object.keys(divide[0].parts)).not.toContain('divide:card');
      expect(apart[0]).toMatchObject({
        place: 'carousel',
        // One piece: no gap.
        labels: pieces === 1 ? [] : ['abstand'],
        parts: {
          'divide:sheet': 1,
          'divide:piece': pieces,
          ...(pieces > 1 ? { 'divide:gap': 1 } : {}),
        },
        note: 'teilen',
        numbered: 'auf backpapier heben',
        wordsHeight: 15,
        frame: [164, 132],
        draftMark: 0,
        insideCell: true,
        labelsApart: true,
      });
      if (pieces === 1) expect(Object.keys(apart[0].parts)).not.toContain('divide:gap');
      const shown = page.locator(
        '.work-plan__table:not([hidden]) [data-drawing="divide-apart"]:not([hidden])',
      );
      await expect(shown).toHaveAttribute('data-pieces', String(pieces));
      // The pieces stand on the baking paper, upright, apart from each other.
      const boxes = await shown.evaluate((drawing) => {
        const box = (selector: string) =>
          [...drawing.querySelectorAll<SVGGraphicsElement>(selector)].map((shape) => {
            const { x, y, width, height } = shape.getBBox();
            return { x, y, width, height };
          });
        return { sheet: box('[data-divide="sheet"]')[0], pieces: box('[data-divide="piece"]') };
      });
      // The paper, 46 × 37 cm at 3px per cm.
      expect(boxes.sheet).toMatchObject({ width: 139, height: 112 });
      boxes.pieces.forEach((piece, index) => {
        // A piece is half the dough of the 1× amount (9 × 25 cm); the one piece of
        // the 0,75× amount is one and a half times that.
        expect(piece).toMatchObject(
          factor === '0.75' ? { width: 33, height: 92 } : { width: 27, height: 75 },
        );
        expect(piece.x).toBeGreaterThan(boxes.sheet.x + 3);
        expect(piece.x + piece.width).toBeLessThan(boxes.sheet.x + boxes.sheet.width - 3);
        if (index > 0) {
          const before = boxes.pieces[index - 1];
          // Four pieces stand closer on the one sheet.
          expect(piece.x - (before.x + before.width)).toBe(pieces === 4 ? 7 : 16);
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
  await expect(step).toContainText('Auf Backpapier heben');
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

// Valentin's text pass (2026-12-22): the Weizenroggenbrot names its goal (+40 %).
test('the Weizenroggenbrot: the rise drawing at the Stockgare, the cut stands in drawing 05', async ({
  page,
}) => {
  await openPage(page, recipeUrl('br-03-weizenroggenbrot'));
  expect((await shownDrawings(page)).map((drawing) => [drawing.kind, drawing.step])).toEqual([
    ['rise', '060'],
  ]);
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
