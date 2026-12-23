import type { Page } from '@playwright/test';
import { test, expect } from './fixtures';
import { basePath } from '../scripts/serve-dist.mjs';

// One hand for the whole site (Valentin, 2026-12-23: "Hände, die man sofort
// als echte Hände erkennt, mit einzelnen Fingern und Daumen, und die in allen
// Grafiken zusammenpassen"; variant A; docs/SPEC.md, "Hands"): every hand and
// every finger of a work-step drawing is drawn by HandStrokes.astro from
// shared-hand.ts. A calm line: no tremble, no second pull, no ink dots. A
// nail only on the finger that tests or presses.
async function strokesOf(page: Page, path: string, figure: string) {
  await page.goto(`${basePath()}${path}`);
  return page.evaluate((selector) => {
    const root = document.querySelector(`.work-plan__table:not([hidden]) ${selector}`);
    if (!root) return null;
    const scope = root.matches('figure') ? root : root.closest('figure')!;
    return [...scope.querySelectorAll<HTMLElement>('.step-graphic__frame')].map((frame) => {
      const outlines = [...frame.querySelectorAll<SVGGraphicsElement>('.hand-strokes__outline')];
      return {
        outlines: outlines.length,
        nails: frame.querySelectorAll('.hand-strokes__nail').length,
        strokes: outlines.map((outline) => getComputedStyle(outline).strokeWidth),
        // On paper: the hand covers what lies behind it.
        filled: outlines.every((outline) => getComputedStyle(outline).fill !== 'none'),
      };
    });
  }, figure);
}

test('the flat hand of the grips carries no nail', async ({ page }) => {
  const stretch = await strokesOf(
    page,
    'rezepte/br-01-weizenbrot/?plan=tag',
    'figure[data-step-graphic="01"]',
  );
  expect(stretch!.map(({ outlines, nails }) => [outlines, nails])).toEqual([
    [1, 0],
    [1, 0],
    [1, 0],
  ]);
  const seeds = await strokesOf(
    page,
    'rezepte/br-04-saatenbrot/?plan=tag',
    'figure[data-step-graphic="10"]',
  );
  expect(seeds!.map(({ outlines, nails }) => [outlines, nails])).toEqual([
    [1, 0],
    [0, 0],
    [0, 0],
  ]);
});

test('finger test: the same forefinger with its nail in all four frames', async ({ page }) => {
  const frames = await strokesOf(
    page,
    'rezepte/br-01-weizenbrot/?plan=tag',
    'figure[data-step-graphic="11"]',
  );
  expect(frames).toHaveLength(4);
  for (const frame of frames!) {
    expect(frame).toEqual({ outlines: 1, nails: 1, strokes: ['1px'], filled: true });
  }
  // The lifted finger of frames 2 to 4 is the forefinger of frame 1, about three times as wide.
  const widths = await page.evaluate(() => {
    const figure = document.querySelector(
      '.work-plan__table:not([hidden]) figure[data-step-graphic="11"]',
    )!;
    const nail = (frame: string) =>
      figure
        .querySelector<SVGGraphicsElement>(`[data-frame="${frame}"] .hand-strokes__nail`)!
        .getBoundingClientRect();
    const lifted = figure
      .querySelector<SVGGraphicsElement>('[data-frame="ready"] .hand-strokes__outline')!
      .getBBox();
    return { pressing: nail('1').width, lifted: nail('ready').width, finger: lifted.width };
  });
  expect(widths.finger).toBeGreaterThan(28);
  expect(widths.finger).toBeLessThan(30);
  expect(widths.lifted / widths.pressing).toBeGreaterThan(2);
  expect(widths.lifted / widths.pressing).toBeLessThan(4);
});

test('focaccia: the finger in the dimple is that forefinger too', async ({ page }) => {
  const frames = await strokesOf(
    page,
    'rezepte/br-06-focaccia/',
    '[data-drawing="dimple-section"]',
  );
  expect(frames!.map(({ outlines, nails }) => [outlines, nails])).toEqual([
    [1, 1],
    [0, 0],
  ]);
});

test('every flat hand shows four fingers with their own tips and a thumb, in a calm line', async ({
  page,
}) => {
  await page.goto(`${basePath()}rezepte/br-01-weizenbrot/?plan=tag`);
  const hands = await page.evaluate(() => {
    const table = '.work-plan__table:not([hidden])';
    return ['01', '02', '08'].map((graphic) => {
      const figure = document.querySelector(`${table} figure[data-step-graphic="${graphic}"]`)!;
      const outlines = [...figure.querySelectorAll<SVGPathElement>('.hand-strokes__outline')];
      return {
        graphic,
        hands: outlines.length,
        // Four fingertips and the tip of the thumb: five arcs in every outline.
        tips: outlines.map((outline) => (outline.getAttribute('d')!.match(/A/g) ?? []).length),
        // Only straight lines, arcs and curves written by hand: no tremble (its small "q" steps).
        calm: outlines.every((outline) => !/q/.test(outline.getAttribute('d')!)),
        gaps: figure.querySelectorAll('.hand-strokes__gaps').length,
        extras: figure.querySelectorAll('.hand-strokes__press, .hand-strokes__ink').length,
      };
    });
  });
  expect(hands).toEqual([
    { graphic: '01', hands: 3, tips: [5, 5, 5], calm: true, gaps: 3, extras: 0 },
    // Two hands in three frames; the far hand lies behind the dough and shows no finger lines.
    { graphic: '02', hands: 6, tips: [5, 5, 5, 5, 5, 5], calm: true, gaps: 3, extras: 0 },
    { graphic: '08', hands: 8, tips: [5, 5, 5, 5, 5, 5, 5, 5], calm: true, gaps: 8, extras: 0 },
  ]);
  // The fingertips of one hand end at four different heights.
  const lows = await page.evaluate(() => {
    const d = document
      .querySelector('.work-plan__table:not([hidden]) figure[data-step-graphic="01"]')!
      .querySelector('.hand-strokes__outline')!
      .getAttribute('d')!;
    return [...d.matchAll(/A3 3 0 0 0 (-?[\d.]+) (-?[\d.]+)/g)].map((match) => Number(match[2]));
  });
  expect(new Set(lows).size).toBe(4);
});
