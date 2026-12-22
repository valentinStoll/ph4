import type { Page } from '@playwright/test';
import { test, expect } from './fixtures';
import { basePath } from '../scripts/serve-dist.mjs';

// Starter jar on the home page (the check page /test/starter-jar/ is gone,
// Valentin, 2026-12-22: "Testseiten unter /test/ vor dem Livegang ausbauen").
// Since the night round the jar is
// the stippled film N2-01b (Valentin, 2026-12-22: "N2-01b ist gut,
// übernehmen"): it plays once in view, rises to double and falls back; the
// rhythm rows follow it; a tap replays it; reduced motion shows the last frame.
const PAGE = basePath();
const FILM_MS = 8500;

/** data-stage-index of the rows drawn in the accent colour. */
async function highlightedRows(page: Page): Promise<number[]> {
  return page.evaluate(() => {
    const root = document.querySelector<HTMLElement>('[data-starter-jar]')!;
    const probe = document.createElement('span');
    probe.style.color = getComputedStyle(document.documentElement).getPropertyValue('--accent');
    document.body.append(probe);
    const accent = getComputedStyle(probe).color;
    probe.remove();
    return [...root.querySelectorAll<HTMLElement>('[data-stage-index]')]
      .filter((row) => getComputedStyle(row).color === accent)
      .map((row) => Number(row.dataset.stageIndex));
  });
}

const filmState = (page: Page) =>
  page.locator('[data-starter-jar] [data-stipple-film]').getAttribute('data-film-state');

test('the film plays once in view and the rows follow it', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name.endsWith('-reduced'), 'motion only');
  test.setTimeout(30_000);
  await page.goto(PAGE);
  await page.locator('[data-starter-jar]').scrollIntoViewIfNeeded();
  await expect.poll(() => filmState(page), { timeout: 5000 }).toBe('playing');
  await expect.poll(() => highlightedRows(page), { timeout: 2000 }).toEqual([0]);
  await expect.poll(() => highlightedRows(page), { timeout: FILM_MS }).toEqual([1]);
  await expect.poll(() => highlightedRows(page), { timeout: FILM_MS }).toEqual([2]);
  await expect.poll(() => filmState(page), { timeout: FILM_MS }).toBe('done');
  // No loop: the last frame stays.
  await page.waitForTimeout(1500);
  expect(await filmState(page)).toBe('done');
  expect(await highlightedRows(page)).toEqual([2]);

  // A tap on the finished film plays it again from "gefüttert".
  await page.locator('[data-starter-jar] [data-stipple-film]').click();
  await expect.poll(() => filmState(page), { timeout: 2000 }).toBe('playing');
  expect(await highlightedRows(page)).toEqual([0]);
});

test('reduced motion: the last frame as an image, the last row', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto(PAGE);
  const film = page.locator('[data-starter-jar] [data-stipple-film]');
  await expect(film).toHaveCSS('background-image', /starter\.webp/);
  await expect(film.locator('canvas')).toBeHidden();
  await page.waitForTimeout(1000);
  expect(await film.getAttribute('data-film-state')).toBeNull();
  expect(await highlightedRows(page)).toEqual([2]);
});

test('jar fits its column and has a text alternative', async ({ page }) => {
  await page.goto(PAGE);
  await expect(page.getByRole('img', { name: /Glas mit Starter/ })).toHaveCount(1);
  const fits = await page.locator('[data-starter-jar]').evaluate((jar) => {
    const figure = jar.querySelector('figure')!.getBoundingClientRect();
    const film = jar.querySelector('[data-stipple-film]')!.getBoundingClientRect();
    return film.left >= figure.left - 1 && film.right <= figure.right + 1 && film.height > 100;
  });
  expect(fits).toBe(true);
  // Row labels come from the starter content.
  await expect(page.locator('[data-stage-index]')).toHaveText([
    /gefüttert/,
    /verdoppelt, jetzt backen/,
    /fällt wieder zusammen/,
  ]);
});

test('scale: "start" and "×2" with the one blue line, no stage word in the glass', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto(PAGE);
  const jar = page.locator('[data-starter-jar]');
  await expect(jar.locator('.starter-jar__scale-mark')).toHaveText(['start', '×2']);
  const marks = await jar.locator('.starter-jar__scale-mark').evaluateAll((elements) => {
    const probe = document.createElement('span');
    probe.style.color = getComputedStyle(document.documentElement).getPropertyValue('--accent');
    document.body.append(probe);
    const accent = getComputedStyle(probe).color;
    probe.remove();
    return elements.map((mark) => ({
      top: mark.getBoundingClientRect().top,
      blue: getComputedStyle(mark, '::before').borderTopColor === accent,
    }));
  });
  // "×2" stands above "start", and only "×2" is blue.
  expect(marks[1].top).toBeLessThan(marks[0].top);
  expect(marks.map((mark) => mark.blue)).toEqual([false, true]);
  // The stage is named by the rows beside the jar only (Valentin, 2026-12-21).
  const figureText = ((await jar.locator('figure').textContent()) ?? '').toLowerCase();
  for (const label of await jar.locator('.starter-jar__label').allTextContents()) {
    expect(figureText).not.toContain(label.trim().toLowerCase());
  }
});
