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
      // The page of the open notebook ends right under its list (its own padding).
      expect(measured.stackEnd - measured.listEnd, `${width}px`).toBeLessThanOrEqual(24);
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

// Morning report 2026-12-23, points 1 to 5 (Valentin's decisions on the open
// questions of review HP: S1, S6, K2, K3, K5). Point 1, the starter plate on
// phones, is in tests/starter-schild.spec.ts; point 5, the feeding pictures,
// in tests/step-carousel.spec.ts and below.

test.describe('home: the loaf note on touch screens', () => {
  const note = '.home-intro__loaf .home-intro__note';

  test('point 2: a tablet shows no loaf note, lying or upright', async ({ page }, testInfo) => {
    // The phone project is a touch screen (hover: none, pointer: coarse).
    test.skip(testInfo.project.name !== 'mobile', 'touch screen');
    for (const [width, height] of [
      [1024, 768],
      [768, 1024],
      [1180, 820],
      [820, 1180],
      [1366, 1024],
      [1024, 1366],
    ]) {
      await page.setViewportSize({ width, height });
      await page.goto(basePath());
      await expect(page.locator(note), `${width}×${height}`).toBeHidden();
      // The wordmark note stays.
      await expect(page.locator('.home-wordmark-note:visible'), `${width}×${height}`).toHaveCount(
        1,
      );
    }
  });

  test('point 2: a laptop of the same width keeps it', async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== 'desktop', 'mouse');
    for (const [width, height] of [
      [1024, 768],
      [1280, 800],
    ]) {
      await page.setViewportSize({ width, height });
      await page.goto(basePath());
      await expect(page.locator(note), `${width}×${height}`).toBeVisible();
    }
  });
});

test.describe('home: the wordmark in a wide, low window', () => {
  async function measureFront(page: Page) {
    return page.evaluate(() => {
      const box = (selector: string) => document.querySelector(selector)!.getBoundingClientRect();
      const wordmark = document.querySelector('.home-wordmark')!;
      const size = parseFloat(getComputedStyle(wordmark).fontSize);
      // The letters start 0.03em inside the wordmark's box and are 1.44em wide.
      const left = wordmark.getBoundingClientRect().left + 0.03 * size;
      const front = box('.home-front');
      return {
        size,
        before: left - front.left,
        after: front.right - (left + 1.44 * size),
        loaf: box('.home-intro__loaf').left - left,
        lead: box('.home-intro__lead').left - left,
        scroll: document.documentElement.scrollWidth,
      };
    });
  }

  test('point 3: 900 to 1023px it stands in the middle, loaf and lead with it', async ({
    page,
  }, testInfo) => {
    test.skip(testInfo.project.name !== 'desktop', 'sets its own widths');
    await page.goto(basePath());
    await page.evaluate(() => document.fonts.ready);
    for (const width of [900, 960, 1000, 1023]) {
      await resize(page, width, 800);
      const front = await measureFront(page);
      const where = `${width}px`;
      // Limited by the first screen: narrower than the row, the same room on both sides.
      expect(front.before, where).toBeGreaterThan(20);
      expect(Math.abs(front.before - front.after), where).toBeLessThanOrEqual(1.5);
      // The loaf keeps its place on the letters (0.2em), the lead starts under the "p".
      expect(front.loaf, where).toBeCloseTo(0.2 * front.size, 0);
      expect(Math.abs(front.lead), where).toBeLessThanOrEqual(1);
      expect(front.scroll, where).toBe(width);
    }
  });

  test('point 3: no step on the way, and nothing moves where the wordmark fills the row', async ({
    page,
  }, testInfo) => {
    test.skip(testInfo.project.name !== 'desktop', 'sets its own widths');
    await page.goto(basePath());
    await page.evaluate(() => document.fonts.ready);
    let previous: number | null = null;
    for (let width = 768; width <= 1023; width += 15) {
      await resize(page, width, 800);
      const front = await measureFront(page);
      // 15px more window: at most half of it on each side.
      if (previous !== null) {
        expect(front.before - previous, `${width}px`).toBeGreaterThanOrEqual(-0.5);
        expect(front.before - previous, `${width}px`).toBeLessThanOrEqual(8);
      }
      previous = front.before;
    }
    // An upright tablet: the wordmark fills the row, at its left edge.
    await resize(page, 768, 1024);
    const upright = await measureFront(page);
    expect(Math.abs(upright.before)).toBeLessThanOrEqual(1);
    expect(Math.abs(upright.after)).toBeLessThanOrEqual(1);
  });
});

test.describe('recipe: the photo in the wide phone layout', () => {
  const recipes = ['br-03-weizenroggenbrot', 'br-05-sauerteig-toast'];

  async function measurePhoto(page: Page) {
    return page.evaluate(() => {
      const figure = document.querySelector('.recipe-hero__photo')!;
      const image = [...figure.querySelectorAll<HTMLImageElement>('img.recipe-hero__img')].find(
        (candidate) => candidate.getClientRects().length > 0,
      )!;
      const shown = image.getBoundingClientRect();
      const label = figure.querySelector('[data-dimension-label]')!.getBoundingClientRect();
      const style = getComputedStyle(image);
      return {
        width: shown.width,
        column: figure.parentElement!.getBoundingClientRect().width,
        shownRatio: shown.width / shown.height,
        fileRatio: image.naturalWidth / image.naturalHeight,
        fit: style.objectFit,
        labelEnd: label.bottom,
        bar: document.querySelector('.parts-bar')!.getBoundingClientRect().top,
      };
    });
  }

  test('point 4: 640 to 767px the bar of the Stückliste leaves the dimension line free; the photo is smaller, never cut', async ({
    page,
  }, testInfo) => {
    test.skip(testInfo.project.name !== 'desktop', 'sets its own widths');
    for (const recipe of recipes) {
      for (const width of [640, 700, 767]) {
        await page.setViewportSize({ width, height: 800 });
        await page.goto(`${basePath()}rezepte/${recipe}/`);
        await page.evaluate(() => document.fonts.ready);
        await page.locator('img.recipe-hero__img:visible').evaluate(async (image) => {
          await (image as HTMLImageElement).decode();
        });
        const photo = await measurePhoto(page);
        const where = `${recipe} ${width}px`;
        expect(page.viewportSize()!.height - photo.bar, where).toBeGreaterThan(40);
        expect(photo.labelEnd, where).toBeLessThanOrEqual(photo.bar - 8);
        // Smaller than the column, in the file's own ratio.
        expect(photo.width, where).toBeLessThan(photo.column - 10);
        expect(photo.width, where).toBeGreaterThan(400);
        expect(Math.abs(photo.shownRatio / photo.fileRatio - 1), where).toBeLessThan(0.01);
        expect(['fill', 'contain'], where).toContain(photo.fit);
      }
    }
  });

  test('point 4: on an upright phone the photo is as wide as the column, as before', async ({
    page,
  }, testInfo) => {
    test.skip(testInfo.project.name !== 'mobile', 'phone layout');
    for (const [width, height] of [
      [360, 640],
      [390, 844],
      [430, 932],
    ]) {
      await page.setViewportSize({ width, height });
      await page.goto(`${basePath()}rezepte/${recipes[0]}/`);
      const photo = await measurePhoto(page);
      expect(photo.width, `${width}×${height}`).toBeCloseTo(width - 36, 0);
    }
  });
});

test.describe('starter: the feeding pictures on narrow phones', () => {
  test('point 5: two side by side from 360px on, every label inside its frame', async ({
    page,
  }, testInfo) => {
    test.skip(testInfo.project.name !== 'mobile', 'phone layout');
    for (const width of [360, 375, 384, 393, 412]) {
      await page.setViewportSize({ width, height: 800 });
      await page.goto(`${basePath()}starter/`);
      await page.evaluate(() => document.fonts.ready);
      const frames = await page
        .locator('[data-starter-feeding] .step-graphic__frame')
        .evaluateAll((elements) =>
          elements.map((frame) => {
            const box = frame.getBoundingClientRect();
            const inner = {
              left: box.left + frame.clientLeft,
              right: box.left + frame.clientLeft + frame.clientWidth,
            };
            const drawing = frame.querySelector('svg.drawing')!.getBoundingClientRect();
            const labels = [...frame.querySelectorAll('svg.drawing text')].map((label) =>
              label.getBoundingClientRect(),
            );
            return {
              top: Math.round(box.top),
              drawingInside: drawing.left >= inner.left - 0.5 && drawing.right <= inner.right + 0.5,
              labelRoom: Math.min(99, ...labels.map((label) => inner.right - label.right)),
            };
          }),
        );
      const where = `${width}px`;
      expect(frames, where).toHaveLength(4);
      expect(new Set(frames.map((frame) => frame.top)).size, where).toBe(2);
      for (const frame of frames) {
        expect(frame.drawingInside, where).toBe(true);
        expect(frame.labelRoom, where).toBeGreaterThanOrEqual(2);
      }
      expect(await page.evaluate(() => document.documentElement.scrollWidth), where).toBe(width);
    }
  });
});
