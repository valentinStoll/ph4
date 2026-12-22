import type { Page } from '@playwright/test';
import { test, expect } from './fixtures';
import { basePath } from '../scripts/serve-dist.mjs';

// Round "Anpassungen", agent A1 (Valentin, 2026-12-22 evening).
// Item 2, home page: "Überschrift einen Tick kleiner und den Laib größer.
// Gerade stört mich, dass man so eine kleine Ecke der 4 hinter dem Laib
// sieht, aber nicht checkt, dass das von der 4 kommt."
// Item 1, scoring film: under the bake step it "steht so random rum"; his
// option a was built: beside the heading of the Beispiel-Zeitplan.

const isMobile = (name: string) => name.startsWith('mobile');
const recipe = (slug: string) => `${basePath()}rezepte/${slug}/`;

async function open(page: Page, url: string) {
  await page.goto(url);
  await page.evaluate(() => document.fonts.ready);
}

/** The small block right of the "4", in em of the wordmark from the text column (measured on the glyphs: 1.39–1.43 × 0.46–0.59). */
const BLOCK = { left: 1.38, right: 1.44, top: 0.455, bottom: 0.6 };
const WORDMARK_BOX = { width: 1.47, height: 0.82 };
const WORDMARK_INSET = 0.03;

/** The loaf's ring of a `polygon(evenodd, frame…, ring…)` hole, in shares of the wordmark's box. */
function holeRing(clipPath: string): [number, number][] {
  const points = [...clipPath.matchAll(/(-?[\d.]+)%\s+(-?[\d.]+)%/g)].map(
    (match) => [Number(match[1]) / 100, Number(match[2]) / 100] as [number, number],
  );
  // The first five points are the frame around the wordmark.
  return points.slice(5);
}

function inside(ring: [number, number][], x: number, y: number): boolean {
  let hit = false;
  for (let index = 0, last = ring.length - 1; index < ring.length; last = index++) {
    const [ax, ay] = ring[index];
    const [bx, by] = ring[last];
    if (ay > y !== by > y && x < ((bx - ax) * (y - ay)) / (by - ay) + ax) hit = !hit;
  }
  return hit;
}

test('home, laptop and desktop: the loaf hides the whole small block of the "4", as dough and baked', async ({
  page,
}, testInfo) => {
  test.skip(isMobile(testInfo.project.name), 'phones: the block stands free beside the loaf');
  await open(page, basePath());
  for (const [width, height] of [
    [1512, 860],
    [1280, 800],
    [1024, 768],
    [1920, 1080],
  ]) {
    await page.setViewportSize({ width, height });
    const holes = await page.locator('.home-front').evaluate((front) => {
      const style = getComputedStyle(front);
      return [style.getPropertyValue('--hole-raw'), style.getPropertyValue('--hole-baked')];
    });
    for (const hole of holes) {
      const ring = holeRing(hole);
      expect(ring.length).toBeGreaterThan(40);
      for (const x of [BLOCK.left, BLOCK.right]) {
        for (const y of [BLOCK.top, BLOCK.bottom]) {
          expect(
            inside(ring, (WORDMARK_INSET + x) / WORDMARK_BOX.width, y / WORDMARK_BOX.height),
            `${width}×${height}: corner ${x}em/${y}em of the block is behind the loaf`,
          ).toBe(true);
        }
      }
    }
  }
});

test('home, laptop and desktop: the wordmark a touch smaller, the loaf larger, all on the first screen', async ({
  page,
}, testInfo) => {
  test.skip(isMobile(testInfo.project.name), 'phones keep their composition');
  await open(page, basePath());
  // Before (1.05 / 0.45 / 0.85): wordmark 673 px and loaf 572 px at 1512 × 860, 631 and 536 px at 1280 × 800.
  for (const [width, height, wordmarkBefore, loafBefore] of [
    [1512, 860, 673, 572],
    [1280, 800, 631, 536],
  ]) {
    await page.setViewportSize({ width, height });
    const wordmarkSize = () =>
      page
        .locator('.home-wordmark')
        .evaluate((element) => parseFloat(getComputedStyle(element).fontSize));
    // The composition follows the new window a frame or two later (seen in the
    // full suite: the size of the window before was read once).
    await expect.poll(wordmarkSize).toBeLessThan(wordmarkBefore * 0.97);
    const fontSize = await wordmarkSize();
    const loaf = (await page
      .locator('[data-home-section="intro"] [data-oven-spring-loaf]')
      .boundingBox())!;
    const label = (await page
      .locator('[data-home-section="intro"] [data-dimension-label]')
      .boundingBox())!;
    expect(fontSize).toBeLessThan(wordmarkBefore * 0.97);
    expect(fontSize).toBeGreaterThan(wordmarkBefore * 0.88);
    expect(loaf.width).toBeGreaterThan(loafBefore * 1.15);
    expect(loaf.x + loaf.width).toBeLessThanOrEqual(width);
    expect(label.y + label.height).toBeLessThanOrEqual(height);
    // The two handwritten notes keep clear of each other.
    const wordmarkNote = (await page
      .locator('.home-wordmark-note--wide .margin-note__text')
      .boundingBox())!;
    const loafNote = (await page.locator('.home-intro__note .margin-note__text').boundingBox())!;
    expect(loafNote.y).toBeGreaterThan(wordmarkNote.y + wordmarkNote.height);
  }
});

test('scoring film: at the heading of the Beispiel-Zeitplan of a scored loaf, no longer in the work plan', async ({
  page,
}, testInfo) => {
  for (const slug of [
    'br-01-weizenbrot',
    'br-02-halbvollkornbrot',
    'br-03-weizenroggenbrot',
    'br-04-saatenbrot',
  ]) {
    await open(page, recipe(slug));
    await expect(page.locator('.recipe-schedule__head [data-stipple-film]')).toHaveCount(1);
    await expect(page.locator('.work-plan [data-stipple-film]')).toHaveCount(0);
  }
  for (const slug of ['br-05-sauerteig-toast', 'br-06-focaccia', 'br-07-ciabatta']) {
    await open(page, recipe(slug));
    await expect(page.locator('.recipe-schedule [data-stipple-film]')).toHaveCount(0);
  }

  await open(page, recipe('br-01-weizenbrot'));
  const film = page.locator('.recipe-schedule__scoring');
  await film.scrollIntoViewIfNeeded();
  const filmBox = (await film.boundingBox())!;
  const head = (await page.locator('.recipe-schedule__head').boundingBox())!;
  const heading = (await page.locator('#zeitplan').boundingBox())!;
  // Right of the heading, at the right end of the row, inside the page.
  expect(filmBox.x).toBeGreaterThanOrEqual(heading.x + heading.width - 1);
  expect(Math.abs(filmBox.x + filmBox.width - (head.x + head.width))).toBeLessThan(2);
  expect(filmBox.width).toBeLessThanOrEqual(220);
  if (!isMobile(testInfo.project.name)) {
    // Above the end of the bar, where the note says "einschneiden, ab in den ofen".
    const note = (await page
      .locator('.schedule:not([hidden]) .schedule__note:visible', { hasText: 'einschneiden' })
      .first()
      .boundingBox())!;
    expect(note.y).toBeGreaterThan(filmBox.y + filmBox.height - 1);
    expect(note.x + note.width).toBeGreaterThan(filmBox.x);
  }
});

test('scoring film: plays once in view, a tap replays; reduced motion shows the still', async ({
  page,
}, testInfo) => {
  await open(page, recipe('br-01-weizenbrot'));
  const film = page.locator('.recipe-schedule__scoring');
  if (testInfo.project.name.endsWith('-reduced')) {
    await expect(film.locator('canvas')).toBeHidden();
    expect(await film.evaluate((el) => getComputedStyle(el).backgroundImage)).toContain(
      'schnitt.webp',
    );
    return;
  }
  await film.scrollIntoViewIfNeeded();
  await expect(film).toHaveAttribute('data-film-state', 'done', { timeout: 15_000 });
  await film.click();
  await expect(film).toHaveAttribute('data-film-state', 'playing');
});
