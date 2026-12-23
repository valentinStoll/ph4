import type { Page } from '@playwright/test';
import { test, expect } from './fixtures';
import { basePath } from '../scripts/serve-dist.mjs';

// One hand for the whole site (Valentin, 2026-12-23: "damit alle Hände auf der
// Seite zusammenpassen"; docs/SPEC.md, "Hands"): every hand and every finger
// of a work-step drawing is drawn by HandStrokes.astro from shared-hand.ts.
// A nail only on the finger that tests or presses.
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
  expect(widths.lifted / widths.pressing).toBeGreaterThan(2.4);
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
