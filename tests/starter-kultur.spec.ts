import { test, expect } from './fixtures';
import { basePath } from '../scripts/serve-dist.mjs';

// The culture under the microscope on the starter page (Valentin,
// 2026-12-21: "p4 bitte unten noch irgendwo einbauen";
// src/components/starter/CultureField.astro, geometry and sources in
// cultureField.ts): a round field with one yeast cell and a hundred rods,
// a bar of 10 µm and two words. Sizes are checked against the scale here.
const PATH = `${basePath()}starter/`;
const FIELD = '[data-culture-field]';

test.beforeEach(async ({ page }) => {
  await page.goto(PATH);
  await page.evaluate(() => document.fonts.ready);
});

test('culture field: present under the photo, named for screen readers, with his caption', async ({
  page,
}) => {
  const figure = page.locator(FIELD);
  await expect(figure).toHaveCount(1);
  await figure.scrollIntoViewIfNeeded();
  await expect(figure).toBeVisible();
  // A real figure with a caption (Valentin, 2026-12-22: "Mikroskop-Bild: vielleicht
  // noch eine Bildunterschrift mit kurzer Erklärung, als Entwurf."); the drawing
  // is the picture with its text for screen readers.
  const picture = figure.locator('svg');
  await expect(picture).toHaveAttribute('role', 'img');
  await expect(picture).toHaveAttribute('aria-label', /Hefe.*Milchsäurebakterien.*10 µm/);
  // It does not explain the name of the site.
  expect(await picture.getAttribute('aria-label')).not.toMatch(/ph\s?4|ph-wert/i);
  const caption = figure.locator('figcaption[data-culture-caption]');
  // Valentin, 2026-12-23: "kürzen zu 'der starter unter dem mikroskop'".
  await expect(caption).toHaveText('Der Starter unter dem Mikroskop');
  expect(await caption.innerText()).toBe('der starter unter dem mikroskop');
  expect(await caption.innerText()).not.toMatch(/ph\s?4|ph-wert/i);
  await expect(figure.locator('[data-culture-label="yeast"]')).toHaveText([
    'hefe',
    'lässt das brot aufgehen',
  ]);
  await expect(figure.locator('[data-culture-label="bacteria"]')).toHaveText([
    'milchsäurebakterien',
    'machen es sauer',
  ]);
  // His words: no draft mark (Valentin, 2026-12-23).
  await expect(caption.locator('.draft-tag')).toHaveCount(0);
  const photo = (await page.locator('.starter-aside__photo').boundingBox())!;
  const box = (await figure.boundingBox())!;
  expect(box.y).toBeGreaterThanOrEqual(photo.y + photo.height + 16);
});

test('culture field: sizes and count follow the scale', async ({ page }) => {
  const measured = await page.locator(FIELD).evaluate((figure) => {
    const number = (name: string) => Number(figure.getAttribute(name));
    const rods = figure.querySelector<SVGPathElement>('[data-culture-rods]')!;
    const segments = [
      ...rods.getAttribute('d')!.matchAll(/M([\d.-]+) ([\d.-]+)L([\d.-]+) ([\d.-]+)/g),
    ];
    const rodWidth = Number(rods.getAttribute('stroke-width'));
    const lines = segments.map((match) => match.slice(1).map(Number));
    const yeasts = [...figure.querySelectorAll('[data-culture-yeast]')].map((cell) => {
      const body = cell.querySelector<SVGEllipseElement>('ellipse:last-of-type')!;
      return [2 * body.rx.baseVal.value, 2 * body.ry.baseVal.value];
    });
    const bar = figure.querySelector<SVGPathElement>('[data-culture-scale]')!.getBBox();
    const edge = figure.querySelector<SVGCircleElement>('[data-culture-edge]')!;
    return {
      pxPerMicrometre: number('data-px-per-micrometre'),
      rodsPerYeast: number('data-rods-per-yeast'),
      rodCount: number('data-rod-count'),
      yeastCount: number('data-yeast-count'),
      rodWidth,
      // Over the round ends.
      rodLengths: lines.map(([x1, y1, x2, y2]) => Math.hypot(x2 - x1, y2 - y1) + rodWidth),
      angles: lines.map(([x1, y1, x2, y2]) =>
        Math.round((Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI),
      ),
      starts: lines.map(([x1, y1]) => `${x1} ${y1}`),
      yeasts,
      barWidth: bar.width,
      barColour: getComputedStyle(figure.querySelector('[data-culture-scale]')!).stroke,
      edgeWidth: getComputedStyle(edge).strokeWidth,
      scaleText: figure.querySelector('[data-culture-scale] + text')!.textContent!.trim(),
      accent: getComputedStyle(document.documentElement).getPropertyValue('--accent').trim(),
    };
  });
  const micrometres = (px: number) => px / measured.pxPerMicrometre;

  // The bar is as long as it says.
  expect(measured.scaleText).toBe('10 µm');
  expect(micrometres(measured.barWidth)).toBeCloseTo(10, 1);
  expect(measured.edgeWidth).toBe('2px');

  // About 100 bacteria per yeast cell (cultureField.ts names the sources).
  expect(measured.rodsPerYeast).toBe(100);
  expect(measured.yeasts).toHaveLength(measured.yeastCount);
  expect(measured.rodLengths).toHaveLength(measured.rodCount);
  expect(measured.rodCount).toBe(measured.yeastCount * 100);

  // Yeast cells 5–10 µm, rods about 0.5–1 µm by 2–4 µm.
  for (const [short, long] of measured.yeasts) {
    expect(micrometres(short)).toBeGreaterThanOrEqual(5);
    expect(micrometres(long)).toBeLessThanOrEqual(10);
  }
  expect(micrometres(measured.rodWidth)).toBeGreaterThanOrEqual(0.5);
  expect(micrometres(measured.rodWidth)).toBeLessThanOrEqual(1);
  for (const length of measured.rodLengths) {
    expect(micrometres(length)).toBeGreaterThanOrEqual(2 - 0.05);
    expect(micrometres(length)).toBeLessThanOrEqual(4 + 0.05);
  }

  // Every cell placed on its own: no two at one place, many directions, and
  // no grid (a grid would repeat the same x or y again and again).
  expect(new Set(measured.starts).size).toBe(measured.rodCount);
  expect(new Set(measured.angles).size).toBeGreaterThan(40);
  const columns = new Map<string, number>();
  for (const start of measured.starts) {
    const x = start.split(' ')[0];
    columns.set(x, (columns.get(x) ?? 0) + 1);
  }
  expect(Math.max(...columns.values())).toBeLessThanOrEqual(3);
});

test('culture field: fits the page at every width, no overflow', async ({ page }, testInfo) => {
  const sizes = testInfo.project.name.startsWith('mobile')
    ? [
        [360, 740],
        [390, 844],
      ]
    : [
        [1024, 768],
        [1280, 800],
        [1512, 860],
      ];
  for (const [width, height] of sizes) {
    await page.setViewportSize({ width, height });
    await page.evaluate(() => new Promise((resolve) => requestAnimationFrame(resolve)));
    const where = `${width}×${height}`;
    const figure = page.locator(FIELD);
    await figure.scrollIntoViewIfNeeded();
    const box = (await figure.boundingBox())!;
    const aside = (await page.locator('.starter-aside').boundingBox())!;
    expect(box.x, where).toBeGreaterThanOrEqual(aside.x);
    expect(box.x + box.width, where).toBeLessThanOrEqual(aside.x + aside.width + 0.5);
    // Centred under the photo, in its column (Valentin, 2026-12-22).
    const photo = (await page.locator('.starter-aside__photo').boundingBox())!;
    const offCentre = box.x + box.width / 2 - (photo.x + photo.width / 2);
    expect(Math.abs(offCentre), where).toBeLessThanOrEqual(1);
    // The words end inside the drawing.
    const wordsEnd = await figure.evaluate((element) =>
      Math.max(
        ...[...element.querySelectorAll('text')].map((text) => text.getBoundingClientRect().right),
      ),
    );
    expect(wordsEnd, where).toBeLessThanOrEqual(box.x + box.width + 0.5);
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth),
      where,
    ).toBeLessThanOrEqual(0);
  }
});
