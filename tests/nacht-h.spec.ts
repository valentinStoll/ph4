import type { Page } from '@playwright/test';
import { test, expect } from './fixtures';
import { basePath } from '../scripts/serve-dist.mjs';

// Night task H (Valentin, 2026-12-23): "Geh die ganze Seite am Handy und in
// kleineren Desktopbreiten durch. … Im Moment gibt es dabei plötzliche, teils
// extreme Sprünge, zum Beispiel beim Starter-Schild. Zieh das glatt und achte
// darauf, ab wann was verschwindet. Auf der Startseite oben ist der Pfeil am
// Handy komisch."

const isPhone = (name: string) => name.startsWith('mobile') || name.startsWith('landscape');

async function resize(page: Page, width: number, height: number) {
  await page.setViewportSize({ width, height });
  await page.waitForFunction((expected) => window.innerWidth === expected, width);
  await page.evaluate(
    () => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve))),
  );
}

test.describe('starter: the type plate shrinks evenly', () => {
  test('from its drawn size at 1024px to the plaque at 768px, no step larger than the window moved', async ({
    page,
  }, testInfo) => {
    test.skip(testInfo.project.name !== 'desktop', 'sets its own widths');
    await page.goto(`${basePath()}starter/`);
    await page.evaluate(() => document.fonts.ready);
    let previous: number | null = null;
    for (let width = 1040; width >= 768; width -= 8) {
      await resize(page, width, 800);
      const plate = (await page.locator('[data-type-plate]').boundingBox())!;
      const where = `${width}px`;
      if (width >= 1024) expect(plate.width, where).toBe(316);
      if (width === 768) expect(plate.width, where).toBeCloseTo(104, 0);
      // 8px less window: the plate loses about 7px (212px over 256px), never a jump.
      if (previous !== null) {
        expect(previous - plate.width, where).toBeGreaterThanOrEqual(-0.5);
        expect(previous - plate.width, where).toBeLessThanOrEqual(10);
      }
      previous = plate.width;
      // Right of the subtitle, clear of the rows beside the jar.
      const subtitle = (await page.locator('.page-hero__subtitle').boundingBox())!;
      const rows = (await page.locator('.starter-jar__stages').boundingBox())!;
      expect(plate.x, where).toBeGreaterThanOrEqual(subtitle.x + subtitle.width + 16);
      expect(plate.y + plate.height, where).toBeLessThanOrEqual(rows.y - 16);
      expect(await page.evaluate(() => document.documentElement.scrollWidth), where).toBe(width);
    }
  });
});

test.describe('home: the wordmark note on phones', () => {
  test('stands under the loaf’s measure, its short arrow points down at the lead’s first word', async ({
    page,
  }, testInfo) => {
    test.skip(!testInfo.project.name.startsWith('mobile'), 'phone layout');
    for (const [width, height] of [
      [360, 780],
      [390, 844],
      [430, 900],
      [700, 800],
    ]) {
      await page.setViewportSize({ width, height });
      await page.goto(basePath());
      await page.evaluate(() => document.fonts.ready);
      const measured = await page.evaluate(() => {
        const note = document.querySelector('.home-wordmark-note--narrow')!;
        const box = (element: Element) => element.getBoundingClientRect();
        const shaft = note.querySelector<SVGPathElement>('[data-arrow-shaft]')!;
        const end = shaft.getPointAtLength(shaft.getTotalLength());
        const matrix = shaft.getScreenCTM()!;
        const tip = new DOMPoint(end.x, end.y).matrixTransform(matrix);
        const lead = document.querySelector('.home-intro__lead')!;
        const first = document.createRange();
        first.setStart(lead.firstChild!, 0);
        first.setEnd(lead.firstChild!, 3);
        return {
          tip: { x: tip.x, y: tip.y },
          arrow: box(note.querySelector('.margin-note__arrow')!).height,
          words: box(note.querySelector('.margin-note__text')!).toJSON(),
          word: { text: first.toString(), ...first.getBoundingClientRect().toJSON() },
          measure: box(document.querySelector('.home-intro__loaf .dimension-line')!).bottom,
          loaf: box(document.querySelector('.home-intro__loaf-art')!).toJSON(),
        };
      });
      const where = `${width}px`;
      expect(measured.word.text).toBe('pH4');
      // The tip: over the word, just above it.
      expect(measured.tip.x, where).toBeGreaterThanOrEqual(measured.word.left);
      expect(measured.tip.x, where).toBeLessThanOrEqual(measured.word.right);
      expect(measured.word.top - measured.tip.y, where).toBeGreaterThanOrEqual(0);
      expect(measured.word.top - measured.tip.y, where).toBeLessThanOrEqual(12);
      // A short arrow (it used to climb past the whole loaf to the "p").
      expect(measured.arrow, where).toBeLessThanOrEqual(50);
      // The words: under the loaf and its measure, on neither.
      expect(measured.words.top, where).toBeGreaterThan(measured.loaf.bottom);
      expect(measured.words.top, where).toBeGreaterThan(measured.measure);
      expect(await page.evaluate(() => document.documentElement.scrollWidth), where).toBe(width);
    }
  });
});

test.describe('home: the flour shelf', () => {
  test('five bags of one size at every width', async ({ page }, testInfo) => {
    test.skip(isPhone(testInfo.project.name), 'the phone shelf has its own tests');
    await page.goto(basePath());
    await page.evaluate(() => document.fonts.ready);
    for (const width of [1512, 1280, 1180, 1104, 1099, 1024, 900, 768]) {
      await resize(page, width, 800);
      const widths = await page
        .locator('.home-flour-block__bags .bag')
        .evaluateAll((bags) => bags.map((bag) => Math.round(bag.getBoundingClientRect().width)));
      expect(widths, `${width}px`).toHaveLength(5);
      expect(new Set(widths).size, `${width}px: ${widths.join(', ')}`).toBe(1);
    }
  });
});

test.describe('home: tablets and low windows', () => {
  test('the wordmark never outgrows the first screen: loaf and measure stay on it', async ({
    page,
  }, testInfo) => {
    test.skip(testInfo.project.name !== 'desktop', 'sets its own sizes');
    for (const [width, height] of [
      [800, 800],
      [900, 800],
      [1000, 800],
      [1020, 700],
      [768, 1024],
    ]) {
      await page.setViewportSize({ width, height });
      await page.goto(basePath());
      await page.evaluate(() => document.fonts.ready);
      const where = `${width}×${height}`;
      const label = (await page.locator('.home-intro__loaf .dimension-line').boundingBox())!;
      expect(label.y + label.height, where).toBeLessThanOrEqual(height);
      const wordmark = (await page.locator('.home-wordmark').boundingBox())!;
      expect(wordmark.x + wordmark.width, where).toBeLessThanOrEqual(width);
    }
    // An upright tablet is tall enough: the wordmark fills the row as before.
    const wordmark = (await page.locator('.home-wordmark').boundingBox())!;
    expect(wordmark.width).toBeGreaterThan(768 - 80 - 4);
  });
});

// Review HP (docs/nacht/hp-pruefung.md, 2026-12-23), findings S2, S3, S4, K1.

test.describe('home FAQ on phones', () => {
  test('S2: the list ends where the open topic ends, no hole above "Über pH4"', async ({
    page,
  }, testInfo) => {
    test.skip(!testInfo.project.name.startsWith('mobile'), 'phone layout');
    for (const width of [360, 390, 430, 700]) {
      await page.setViewportSize({ width, height: 800 });
      await page.goto(basePath());
      await page.evaluate(() => document.fonts.ready);
      const measured = await page.evaluate(() => {
        const open = document.querySelector('.lessons-stack__group:not([data-lessons-off])')!;
        const off = [...document.querySelectorAll('.lessons-stack__group[data-lessons-off]')];
        return {
          listEnd: open.getBoundingClientRect().bottom,
          stackEnd: document.querySelector('.lessons-stack')!.getBoundingClientRect().bottom,
          hidden: off.map((group) => getComputedStyle(group).display),
        };
      });
      expect(measured.hidden.length, `${width}px`).toBeGreaterThan(0);
      expect(new Set(measured.hidden), `${width}px`).toEqual(new Set(['none']));
      expect(measured.stackEnd - measured.listEnd, `${width}px`).toBeLessThanOrEqual(1);
    }
  });

  test('S2: from 768px on the topics still lie on one another, a change of topic moves nothing', async ({
    page,
  }, testInfo) => {
    test.skip(testInfo.project.name !== 'desktop', 'sets its own widths');
    for (const width of [768, 1280]) {
      await page.setViewportSize({ width, height: 800 });
      await page.goto(basePath());
      const displays = await page
        .locator('.lessons-stack__group[data-lessons-off]')
        .evaluateAll((groups) => groups.map((group) => getComputedStyle(group).display));
      expect(displays.length, `${width}px`).toBeGreaterThan(0);
      expect(displays, `${width}px`).not.toContain('none');
    }
  });
});

test.describe('home: headings in the first screen', () => {
  test('S3: "Erst der Starter" shows without scrolling when it lies in the lowest tenth', async ({
    page,
  }, testInfo) => {
    test.skip(!testInfo.project.name.startsWith('mobile'), 'phone layout');
    await page.setViewportSize({ width: 430, height: 900 });
    await page.goto(basePath());
    await page.evaluate(() => document.fonts.ready);
    const heading = page.locator('.home-starter__heading');
    const box = (await heading.boundingBox())!;
    // The case of the finding: wholly on the first screen, under the observer's line.
    expect(box.y + box.height).toBeLessThanOrEqual(900);
    expect(box.y + box.height).toBeGreaterThan(900 * 0.9);
    await expect(heading).toHaveAttribute('data-revealed', '');
    await expect(heading).toHaveAttribute('data-reveal-done', '', { timeout: 4000 });
    expect(await page.evaluate(() => window.scrollY)).toBe(0);
  });
});

test.describe('home: the starter stages on narrow tablets', () => {
  test('S4: 768 to 879px every time stands over its name; from 880px every stage is one line', async ({
    page,
  }, testInfo) => {
    test.skip(testInfo.project.name !== 'desktop', 'sets its own widths');
    await page.goto(basePath());
    await page.evaluate(() => document.fonts.ready);
    for (const width of [768, 800, 850, 879, 880, 900, 1023]) {
      await resize(page, width, 800);
      const rows = await page.locator('.home-starter .starter-jar__stage').evaluateAll((stages) =>
        stages.map((stage) => {
          const time = stage.querySelector('.starter-jar__time')!.getBoundingClientRect();
          const label = stage.querySelector('.starter-jar__label')!.getBoundingClientRect();
          return {
            stacked: label.top >= time.bottom - 1,
            sameLeft: Math.abs(label.left - time.left) < 1,
          };
        }),
      );
      expect(rows, `${width}px`).toHaveLength(3);
      for (const row of rows) {
        expect(row.stacked, `${width}px`).toBe(width < 880);
        if (width < 880) expect(row.sameLeft, `${width}px`).toBe(true);
      }
    }
  });
});

test.describe('flour page: blend names', () => {
  test('K1: "Weizen + Dinkel" stays together, the wording is unchanged', async ({
    page,
  }, testInfo) => {
    test.skip(!testInfo.project.name.startsWith('mobile'), 'phone layout');
    await page.setViewportSize({ width: 360, height: 780 });
    await page.goto(`${basePath()}mehl/`);
    await page.evaluate(() => document.fonts.ready);
    const link = page.locator('[data-overview-bread]', { hasText: 'Dunkel mit Weizen + Dinkel' });
    await expect(link).toHaveCount(1);
    expect(await link.evaluate((element) => element.textContent)).toContain(
      'Weizen\u00a0+\u00a0Dinkel',
    );
    // Two lines: "Dunkel mit" and "Weizen + Dinkel", never "+ Dinkel" alone.
    const lines = await link.evaluate((element) => {
      const range = document.createRange();
      range.selectNodeContents(element);
      return new Set([...range.getClientRects()].map((rect) => Math.round(rect.top))).size;
    });
    expect(lines).toBeLessThanOrEqual(2);
  });
});
