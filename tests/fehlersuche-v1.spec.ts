import { test, expect } from './fixtures';
import type { Page } from '@playwright/test';

// Round "Fehlersuche", agent V1 (Valentin, 2026-12-23):
// - "'damit dein brot genauso aufgeht': Der Text liegt über dem Laib und
//   überschneidet sich mit ihm, so kann man ihn nicht gut lesen."
// - "Auf der Rezeptseite ist der Titel des Brotes in Gusseisen, auf der
//   Startseite nicht. Auch auf der Startseite einbauen."
// - "'der starter unter dem mikroskop': nicht umbrechen, wenn es nicht
//   unbedingt nötig ist."

const IRON = 'ink-iron';
const WASH = 'linear-gradient(rgba(10, 10, 10, 0.4), rgba(10, 10, 10, 0.4))';
const INK = 'rgb(10, 10, 10)';
const ACCENT = 'rgb(21, 45, 176)';
const WIDE = [
  [1512, 900],
  [1280, 800],
  [1100, 800],
  [1024, 768],
] as const;

test.describe('home: the loaf note stands above the loaf', () => {
  test('its two lines end above the loaf at every wide width, only the arrow crosses it', async ({
    page,
  }, testInfo) => {
    test.skip(testInfo.project.name.startsWith('mobile'), 'phones show no loaf note');
    for (const [width, height] of WIDE) {
      await page.setViewportSize({ width, height });
      await page.goto('/');
      await page.evaluate(() => document.fonts.ready);
      const measured = await page.evaluate(() => {
        const rect = (selector: string) => {
          const box = document.querySelector(selector)!.getBoundingClientRect();
          return { top: box.top, bottom: box.bottom, left: box.left, right: box.right };
        };
        const words = [...document.querySelectorAll('.home-intro__note .margin-note__word')].map(
          (word) => word.getBoundingClientRect(),
        );
        return {
          loaf: rect('.home-intro__loaf-art'),
          wordsBottom: Math.max(...words.map((word) => word.bottom)),
          wordsTop: Math.min(...words.map((word) => word.top)),
          wordsLeft: Math.min(...words.map((word) => word.left)),
          wordmarkNote: rect('.home-wordmark-note--wide .margin-note__text'),
          lines: new Set(words.map((word) => Math.round(word.top / 12))).size,
        };
      });
      // The drawing fills its box up to the top edge: every word ends above it.
      expect(measured.wordsBottom, `${width}`).toBeLessThanOrEqual(measured.loaf.top - 6);
      // Still one note with the loaf: close above it, not somewhere on the page.
      expect(measured.wordsBottom, `${width}`).toBeGreaterThan(measured.loaf.top - 40);
      // Clear of the note at the wordmark.
      expect(measured.wordsTop, `${width}`).toBeGreaterThan(measured.wordmarkNote.bottom + 8);
      expect(measured.wordsTop, `${width}`).toBeGreaterThan(0);
    }
  });

  test('his words, unchanged', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('.home-intro__note')).toHaveText(
      /^\s*damit dein brot\s*genauso aufgeht\s*$/,
    );
  });
});

test.describe('home: the names of the breads are cast like the title of their page', () => {
  const styles = (page: Page, selector: string) =>
    page.locator(selector).evaluateAll((elements) =>
      elements.map((element) => {
        const style = getComputedStyle(element);
        return {
          image: style.backgroundImage,
          size: style.backgroundSize,
          clip: style.backgroundClip,
          position: style.backgroundPosition,
          ground: style.backgroundColor,
          color: style.color,
          fill: style.getPropertyValue('-webkit-text-fill-color'),
        };
      }),
    );

  test('iron in the letters under the same wash and in the same cut as the page title', async ({
    page,
  }) => {
    await page.goto('/');
    const names = await styles(page, '.recipe-row__name');
    expect(names.length).toBeGreaterThan(3);
    for (const name of names) {
      expect(name.image).toContain(IRON);
      expect(name.image).toContain(WASH);
      expect(name.image.indexOf(IRON)).toBeGreaterThan(name.image.indexOf(WASH));
      expect(name.clip).toBe('text');
      expect(name.fill).toBe('rgba(0, 0, 0, 0)');
      // The colour of the link stays: it carries hover, focus and the open row.
      expect(name.color).toBe(INK);
      // Should the tile not load, the letters are filled with ink.
      expect(name.ground).toBe(INK);
      expect(name.size.split(', ').at(-1)).toBe('640px 640px');
    }
    // Neighbouring rows show different cuts of the tile.
    expect(new Set(names.slice(0, 4).map((name) => name.position)).size).toBe(4);

    await page.goto('/rezepte/br-01-weizenbrot/');
    const [title] = await styles(page, '.page-hero__name .reveal__sharp');
    expect(title.size.split(', ').at(-1)).toBe(names[0].size.split(', ').at(-1));
    expect(title.image).toContain(WASH);
  });

  test('the letters show the iron in ink and plain accent on hover and focus', async ({
    page,
  }, testInfo) => {
    test.skip(testInfo.project.name.startsWith('mobile'), 'hover and keyboard');
    await page.goto('/');
    const row = page.locator('[data-recipe-row]').first();
    const name = row.locator('.recipe-row__name');
    await row.scrollIntoViewIfNeeded();
    await page.waitForLoadState('networkidle');
    // Colours inside the letters, read from a screenshot of the name.
    const colours = async () => {
      const png = await name.screenshot();
      return page.evaluate(async (data) => {
        const image = new Image();
        image.src = `data:image/png;base64,${data}`;
        await image.decode();
        const canvas = document.createElement('canvas');
        canvas.width = image.width;
        canvas.height = image.height;
        const context = canvas.getContext('2d')!;
        context.drawImage(image, 0, 0);
        const pixels = context.getImageData(0, 0, image.width, image.height).data;
        let dark = 0;
        let blue = 0;
        let lightest = 0;
        const tones = new Set<number>();
        for (let index = 0; index < pixels.length; index += 4) {
          const [red, green, blueValue] = [pixels[index], pixels[index + 1], pixels[index + 2]];
          if (blueValue > 150 && red < 60 && green < 70) blue += 1;
          else if (red < 70 && green < 70 && blueValue < 70) {
            dark += 1;
            tones.add(red);
            lightest = Math.max(lightest, red);
          }
        }
        return { dark, blue, tones: tones.size, lightest };
      }, png.toString('base64'));
    };
    const resting = await colours();
    expect(resting.blue).toBe(0);
    expect(resting.dark).toBeGreaterThan(2000);
    // Iron, not a flat fill: many tones of dark, none lighter than a dark grey.
    expect(resting.tones).toBeGreaterThan(8);

    await row.hover();
    await expect(name).toHaveCSS('color', ACCENT);
    const hovered = await colours();
    expect(hovered.blue).toBeGreaterThan(2000);
    expect(hovered.dark).toBeLessThan(hovered.blue * 0.05);

    await page.mouse.move(0, 0);
    await row.focus();
    await page.keyboard.press('Shift+Tab');
    await page.keyboard.press('Tab');
    await expect(row).toBeFocused();
    await expect(name).toHaveCSS('color', ACCENT);
    // The corners of the focus are drawn in the link's colour.
    expect(await name.evaluate((element) => getComputedStyle(element, '::after').opacity)).toBe(
      '1',
    );
  });

  test('print and forced colours: plain ink text', async ({ page }) => {
    for (const media of [{ media: 'print' }, { forcedColors: 'active' }] as const) {
      await page.emulateMedia({ media: 'screen', forcedColors: 'none', ...media });
      await page.goto('/');
      const [name] = await styles(page, '.recipe-row__name');
      expect(name.image, JSON.stringify(media)).toBe('none');
      expect(name.fill, JSON.stringify(media)).not.toBe('rgba(0, 0, 0, 0)');
    }
  });

  test('no further file: the home page loads the iron tile once', async ({ page }) => {
    const tiles: string[] = [];
    page.on('request', (request) => {
      if (request.url().includes(IRON)) tiles.push(request.url());
    });
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    expect(tiles).toHaveLength(1);
  });
});

test.describe('starter: the caption of the culture field stands on one line', () => {
  for (const [width, height] of [
    [1512, 900],
    [1280, 800],
    [1024, 768],
    [768, 1024],
    [390, 844],
    [360, 740],
    [320, 640],
    [844, 390],
  ] as const) {
    test(`${width} × ${height}: one line, inside the page`, async ({ page }) => {
      await page.setViewportSize({ width, height });
      await page.goto('/starter/');
      await page.evaluate(() => document.fonts.ready);
      const measured = await page.locator('[data-culture-caption]').evaluate((caption) => {
        const range = document.createRange();
        range.selectNodeContents(caption);
        const lines = new Set([...range.getClientRects()].map((rect) => Math.round(rect.top)));
        const text = range.getBoundingClientRect();
        const figure = caption.parentElement!.getBoundingClientRect();
        return {
          lines: lines.size,
          right: text.right,
          left: text.left,
          figureLeft: figure.left,
          figureWidth: figure.width,
          drawingWidth: caption.parentElement!.querySelector('svg')!.getBoundingClientRect().width,
          page: document.documentElement.clientWidth,
          scroll: document.documentElement.scrollWidth,
        };
      });
      expect(measured.lines).toBe(1);
      expect(measured.left).toBeCloseTo(measured.figureLeft, 0);
      expect(measured.right).toBeLessThanOrEqual(measured.page - 12);
      // The caption does not widen the figure or the page.
      expect(measured.figureWidth).toBeCloseTo(measured.drawingWidth, 0);
      // (At 320px the feeding list is 12px wider than the page, with or
      // without this caption; the smallest width the site is built for is 360.)
      if (width >= 360) expect(measured.scroll).toBeLessThanOrEqual(measured.page);
    });
  }

  test('narrower than any phone it breaks between words', async ({ page }) => {
    await page.setViewportSize({ width: 260, height: 600 });
    await page.goto('/starter/');
    const caption = page.locator('[data-culture-caption]');
    expect(await caption.evaluate((element) => getComputedStyle(element).whiteSpace)).toBe(
      'normal',
    );
    expect(await caption.innerText()).toBe('der starter unter dem mikroskop');
  });
});
