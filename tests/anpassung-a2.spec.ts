import type { Page } from '@playwright/test';
import { test, expect } from './fixtures';
import { basePath } from '../scripts/serve-dist.mjs';

// Adjustment A2 (Valentin, 2026-12-22: "Die Sieb-Grafik unten bei 01 auf der
// Mehl-Seite steht da auch irgendwie so kontaktlos. Am besten passt sie oben,
// dort wo das mit den gesiebten Mehlen ist."): the sieve film stands in the
// head of the flour page. From 1200px over the diagram's column "fein
// gesiebt", below 1200px beside the title as the head's own drawing.
// Night task H (Valentin, 2026-12-23: "achte darauf, ab wann was
// verschwindet"): the film is there at every width; it used to leave from
// 1024 to 1199px, where the upright diagram stood, and come back below.

const FILM = '[data-drawing-slot="sieve-film"]';
const WIDTHS = [1512, 1340, 1280, 1200, 1199, 1100, 1024, 768, 390, 360];

async function openAt(page: Page, width: number) {
  await page.setViewportSize({ width, height: width < 768 ? 800 : 900 });
  await page.goto(`${basePath()}mehl/`);
  await page.evaluate(() => document.fonts.ready);
}

test.describe('A2: the sieve film stands in the head of the flour page', () => {
  test.beforeEach(({}, testInfo) => {
    test.skip(!testInfo.project.name.startsWith('desktop'), 'sets its own widths');
  });

  test('one film, in the head, none at the foot of chapter 01', async ({ page }) => {
    await openAt(page, 1512);
    await expect(page.locator(FILM)).toHaveCount(1);
    await expect(page.locator(`.page-hero ${FILM}`)).toHaveCount(1);
    await expect(page.locator(`#herkunft ${FILM}`)).toHaveCount(0);
    await expect(page.locator(`${FILM} [role="img"]`)).toHaveAttribute('aria-label', /Sieb/);
  });

  for (const width of WIDTHS) {
    test(`${width}px: placed at the sieving, on nothing else`, async ({ page }) => {
      await openAt(page, width);
      const figure = page.locator(FILM);
      await expect(figure).toBeVisible();
      const boxes = await page.evaluate((selector) => {
        // The words of a block, not its full-width box.
        const words = (el: Element) => {
          const range = document.createRange();
          range.selectNodeContents(el);
          return range;
        };
        const rect = (el: Element | Range) => {
          const { left, right, top, bottom, width } = el.getBoundingClientRect();
          return { left, right, top, bottom, width };
        };
        const svg = [...document.querySelectorAll('[data-sieve-layout]')].find(
          (candidate) => candidate.getBoundingClientRect().width > 0,
        );
        return {
          film: rect(document.querySelector(selector)!),
          title: rect(words(document.querySelector('#mehl-titel')!)),
          intro: rect(document.querySelector('.flour-page__intro')!),
          index: rect(document.querySelector('.flour-page__index')!),
          head: rect(document.querySelector('.page-hero__text')!),
          fineWords: svg
            ? rect(svg.querySelector('[data-sieve-step="fine"] [data-sieve-word]')!)
            : null,
          kernel: svg ? rect(svg.querySelector('[data-sieve-wall]')!) : null,
        };
      }, FILM);
      const { film } = boxes;
      // Inside the page.
      expect(film.right).toBeLessThanOrEqual(width);
      expect(film.left).toBeGreaterThanOrEqual(0);
      const apart = (other: { left: number; right: number; top: number; bottom: number }) =>
        film.right <= other.left ||
        film.left >= other.right ||
        film.bottom <= other.top ||
        film.top >= other.bottom;
      expect(apart(boxes.title), 'clear of the title').toBe(true);
      expect(apart(boxes.index), 'clear of the chapters').toBe(true);
      if (boxes.fineWords && boxes.kernel) {
        // Over the column: centred on its words, the hill just over them.
        const centre = (box: { left: number; right: number }) => (box.left + box.right) / 2;
        expect(Math.abs(centre(film) - centre(boxes.fineWords))).toBeLessThanOrEqual(2);
        const gap = boxes.fineWords.top - film.bottom;
        expect(gap).toBeGreaterThanOrEqual(6);
        expect(gap).toBeLessThanOrEqual(20);
        expect(apart(boxes.kernel), 'clear of the kernel').toBe(true);
        expect(apart(boxes.intro), 'clear of the intro').toBe(true);
      } else {
        // The head's own drawing: at the right edge, right of the title; the
        // intro ends left of it or starts under the flour hill.
        expect(film.left).toBeGreaterThan(boxes.title.right);
        // (The chapters are at most 640px wide; from 1024px on the head is wider.)
        expect(Math.abs(film.right - boxes.head.right)).toBeLessThanOrEqual(60);
        const inkBottom = film.top + (film.bottom - film.top) * 0.975;
        expect(
          boxes.intro.right <= film.left - 16 || boxes.intro.top >= inkBottom,
          'clear of the intro',
        ).toBe(true);
      }
    });
  }
});

test('A2: reduced motion shows the last frame as a still', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'mobile-reduced', 'reduced motion, phone');
  await page.goto(`${basePath()}mehl/`);
  const film = page.locator(`${FILM} [data-stipple-film]`);
  await expect(film).toBeVisible();
  await expect(film).toHaveCSS('background-image', /sieb\.webp/);
  await expect(film.locator('canvas')).toBeHidden();
});
