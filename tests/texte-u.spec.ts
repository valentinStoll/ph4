import type { Page } from '@playwright/test';
import { test, expect } from './fixtures';
import { basePath } from '../scripts/serve-dist.mjs';
import { titleFit } from '../src/lib/titleBreaks';

// Text revision, agent U (Valentin, 2026-12-22: "Neue Namen (Halbvollkornbrot,
// Weizenroggenbrot): Sie sind länger als die alten. Danach alles nochmal auf
// Umbrüche prüfen, vor allem am Handy."; 2026-12-23: "Der Umbruch
// 'HALBVOLL-/KORNBROT' liest sich unglücklich. Wenn getrennt werden muss,
// dann 'HALB-/VOLLKORNBROT'."). The recipe head with a long name: the title
// breaks only at its own place and is sized so the head is no taller than
// with a short name; the tag's room is reserved, so no variant moves it.

const RECIPES = [
  'br-01-weizenbrot',
  'br-02-halbvollkornbrot',
  'br-03-weizenroggenbrot',
  'br-04-saatenbrot',
  'br-05-sauerteig-toast',
  'br-06-focaccia',
  'br-07-ciabatta',
];
/** The long names and their lines where they break (the soft hyphen is no letter). */
const LONG_NAMES: Record<string, { name: string; lines: [string, string] }> = {
  'br-02-halbvollkornbrot': { name: 'Halbvollkornbrot', lines: ['Halb', 'vollkornbrot'] },
  'br-03-weizenroggenbrot': { name: 'Weizenroggenbrot', lines: ['Weizen', 'roggenbrot'] },
};
/** Every title that is sized to fit: the long names and the one with its own hyphen. */
const FITTED_TITLES: typeof LONG_NAMES = {
  ...LONG_NAMES,
  'br-05-sauerteig-toast': { name: 'Sauerteig-Toast', lines: ['Sauerteig-', 'Toast'] },
};

const isMobile = (name: string) => name.startsWith('mobile');

async function openRecipe(page: Page, slug: string) {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto(`${basePath()}rezepte/${slug}/`);
  await page.evaluate(() => document.fonts.ready);
  await page.evaluate(() => window.scrollTo(0, 0));
  await expect(page.locator('#recipe-title')).toBeVisible();
}

/** The title's lines as shown: the text of each line, top to bottom. */
const titleLines = (page: Page) =>
  page.locator('#recipe-title').evaluate((title) => {
    const walker = document.createTreeWalker(title, NodeFilter.SHOW_TEXT);
    const range = document.createRange();
    const lines = new Map<number, string>();
    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
      const text = node.textContent ?? '';
      for (let index = 0; index < text.length; index++) {
        if (text[index] === '\u00AD' || !text[index].trim()) continue;
        range.setStart(node, index);
        range.setEnd(node, index + 1);
        // The letter after a soft hyphen also reports the hyphen's place on
        // the line above: its own box is the last one.
        const rect = [...range.getClientRects()].filter((box) => box.width > 0).at(-1);
        if (!rect) continue;
        // Lines are a font size apart; letters of one line share a top within a few px.
        const key = [...lines.keys()].find((top) => Math.abs(top - rect.top) < 8) ?? rect.top;
        lines.set(key, (lines.get(key) ?? '') + text[index]);
      }
    }
    return [...lines.entries()].sort((a, b) => a[0] - b[0]).map((entry) => entry[1]);
  });

for (const [slug, { name, lines }] of Object.entries(FITTED_TITLES)) {
  test(`${slug}: the title stands on one line or breaks at its own place, inside its column`, async ({
    page,
  }) => {
    await openRecipe(page, slug);
    const shown = await titleLines(page);
    expect([[name], lines]).toContainEqual(shown);
    const overflow = await page.locator('#recipe-title').evaluate((title) => {
      const range = document.createRange();
      range.selectNodeContents(title);
      const column = title.parentElement!.getBoundingClientRect();
      return Math.max(...[...range.getClientRects()].map((rect) => rect.right)) - column.right;
    });
    expect(overflow, 'the title ends inside the text column').toBeLessThanOrEqual(0.5);
  });

  test(`${slug}: the line widths of the title (src/lib/titleBreaks.ts) hold in this type`, async ({
    page,
  }) => {
    await openRecipe(page, slug);
    const measured = await page.locator('#recipe-title').evaluate((title, parts) => {
      const style = getComputedStyle(title);
      const size = parseFloat(style.fontSize);
      const widthOf = (text: string) => {
        const probe = document.createElement('span');
        probe.style.cssText = `position:absolute;visibility:hidden;white-space:nowrap;font:${style.font};letter-spacing:${style.letterSpacing};text-transform:uppercase`;
        probe.textContent = text;
        document.body.append(probe);
        const width = probe.getBoundingClientRect().width;
        probe.remove();
        return width / size;
      };
      return {
        whole: widthOf(parts.join('')),
        longest: Math.max(
          widthOf(parts[0].endsWith('-') ? parts[0] : `${parts[0]}-`),
          widthOf(parts[1]),
        ),
      };
    }, lines);
    const fit = titleFit(name)!;
    // Never narrower than the ink (the title would break elsewhere), and
    // close to it (the title would be set smaller than needed).
    for (const key of ['whole', 'longest'] as const) {
      expect(fit[key], key).toBeGreaterThanOrEqual(measured[key] - 0.005);
      expect(fit[key], key).toBeLessThanOrEqual(measured[key] + 0.2);
    }
  });
}

for (const slug of RECIPES) {
  test(`${slug}: the head is as high as its photo column and no flour variant moves it`, async ({
    page,
  }, testInfo) => {
    await openRecipe(page, slug);
    const mobile = isMobile(testInfo.project.name);
    const measure = () =>
      page.evaluate(() => {
        const top = (selector: string) => {
          const element = [...document.querySelectorAll<HTMLElement>(selector)].find(
            (candidate) => candidate.getClientRects().length > 0,
          );
          return element ? Math.round(element.getBoundingClientRect().top + window.scrollY) : null;
        };
        const text = document.querySelector<HTMLElement>('.page-hero__text')!;
        const figure = document.querySelector<HTMLElement>('.recipe-hero__photo')!;
        const tag = document.querySelector<HTMLElement>('.page-hero__tag .object-tag');
        const spot = document.querySelector<HTMLElement>('.page-hero__tag')!;
        return {
          title: top('#recipe-title'),
          figure: top('.recipe-hero__photo'),
          toggles: top('.recipe-toggles'),
          body: top('.recipe-body'),
          textHeight: text.offsetHeight,
          figureHeight: figure.offsetHeight,
          tagHeight: tag && tag.getClientRects().length > 0 ? tag.offsetHeight : 0,
          spotHeight: spot.offsetHeight,
        };
      });
    const first = await measure();
    if (!mobile) {
      // Code, title and tag are no taller than the photo with its dimension line.
      expect(first.textHeight, 'text column against the photo column').toBeLessThanOrEqual(
        first.figureHeight,
      );
    }
    const buttons = page.locator(
      '.recipe-toggles [data-recipe-option="variant"], .recipe-toggles [data-recipe-option="axis"]',
    );
    const tagHeights = [first.tagHeight];
    for (let index = 0; index < (await buttons.count()); index++) {
      const button = buttons.nth(index);
      if (!(await button.isVisible()) || !(await button.isEnabled())) continue;
      await button.click();
      const now = await measure();
      const where = `after "${(await button.innerText()).split('\n')[0]}"`;
      expect(now.title, `title ${where}`).toBe(first.title);
      expect(now.figure, `photo ${where}`).toBe(first.figure);
      expect(now.toggles, `toggles ${where}`).toBe(first.toggles);
      tagHeights.push(now.tagHeight);
    }
    if (!mobile) {
      // The reserved room (recipeTagHeight) is the tallest tag and its 16px below.
      expect(first.spotHeight, 'room of the tallest tag').toBe(Math.max(...tagHeights) + 16);
    }
  });
}

test('the long names stand on one line of the tag, a step smaller', async ({ page }, testInfo) => {
  test.skip(isMobile(testInfo.project.name), 'the small tag of the phones shows no name');
  for (const [slug, { name }] of Object.entries(LONG_NAMES)) {
    await openRecipe(page, slug);
    const shown = await page.locator('.page-hero__tag .title-block__object').evaluate((element) => {
      const range = document.createRange();
      range.selectNodeContents(element);
      const rects = [...range.getClientRects()];
      const drawing = element
        .closest('.title-block__top')!
        .querySelector('.title-block__drawing svg')!
        .getBoundingClientRect();
      return {
        text: element.textContent!.trim(),
        lines: new Set(rects.map((rect) => Math.round(rect.top))).size,
        size: getComputedStyle(element).fontSize,
        gapToBread: drawing.left - Math.max(...rects.map((rect) => rect.right)),
      };
    });
    expect(shown.text, slug).toBe(name);
    expect(shown.lines, slug).toBe(1);
    expect(shown.size, slug).toBe('16px');
    expect(shown.gapToBread, `${slug}: name and bread do not touch`).toBeGreaterThanOrEqual(4);
  }
});

// Line-break pass (same message: "alles nochmal auf Umbrüche prüfen, vor allem
// am Handy"). No word of Valentin's changes; only where a line may break.

test('home list: a long name is whole on one line of its row on narrow screens', async ({
  page,
}, testInfo) => {
  test.skip(isMobile(testInfo.project.name), 'the phones have their own name size');
  for (const width of [768, 820, 900, 1024]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto(basePath());
    await page.evaluate(() => document.fonts.ready);
    const rows = await page.locator('.recipe-row').evaluateAll((list) =>
      list.map((row) => {
        const name = row.querySelector('.recipe-row__name')!;
        const box = name.getBoundingClientRect();
        return {
          name: name.textContent!.trim(),
          lines: Math.round(box.height / (parseFloat(getComputedStyle(name).fontSize) * 0.82)),
          over: box.right - row.getBoundingClientRect().right,
          size: parseFloat(getComputedStyle(name).fontSize),
        };
      }),
    );
    expect(rows).toHaveLength(7);
    for (const row of rows) {
      expect(row.lines, `${width}px ${row.name}`).toBe(1);
      expect(row.over, `${width}px ${row.name} ends inside its row`).toBeLessThanOrEqual(0);
    }
    // From 1024px on every name has the full size again.
    if (width === 1024) expect(new Set(rows.map((row) => row.size)).size).toBe(1);
  }
});

test('footer: the recipe names break only between their words', async ({ page }, testInfo) => {
  await page.goto(`${basePath()}rezepte/br-03-weizenroggenbrot/`);
  await page.evaluate(() => document.fonts.ready);
  const widths = isMobile(testInfo.project.name) ? [390, 360] : [1512, 1280, 1024, 768];
  for (const width of widths) {
    await page.setViewportSize({ width, height: 900 });
    const names = await page.locator('.site-footer__name').evaluateAll((list) =>
      list.map((name) => {
        const range = document.createRange();
        range.selectNodeContents(name);
        return {
          text: name.textContent!.trim(),
          hyphens: getComputedStyle(name).hyphens,
          lines: new Set([...range.getClientRects()].map((rect) => Math.round(rect.top))).size,
          cut: name.scrollWidth - name.clientWidth,
        };
      }),
    );
    for (const name of names) {
      expect(name.hyphens, name.text).toBe('manual');
      // Wide layout and 390px: one line. At 360px a long name may take two.
      if (width !== 360) expect(name.lines, `${width}px ${name.text}`).toBe(1);
    }
    expect(names.map((name) => name.text)).toContain('Weizen\u00ADroggenbrot');
    expect(names.map((name) => name.text)).toContain('Halb\u00ADvollkornbrot');
    const title = page.locator('.site-footer__field dd').nth(1);
    expect(await title.textContent()).toBe('Weizen\u00ADroggenbrot');
  }
});

test('"S-Fit" and "12 %" never break apart', async ({ page }) => {
  await page.goto(`${basePath()}rezepte/br-05-sauerteig-toast/`);
  const flours = await page.locator('.recipe-toggles__flours').allTextContents();
  expect(flours.join(' ')).toContain('S-\u2060Fit');
  expect(flours.join(' ')).not.toMatch(/S-Fit/);
  await page.goto(`${basePath()}rezepte/br-06-focaccia/`);
  const parts = (await page.locator('.parts-list').first().textContent()) ?? '';
  expect(parts).toMatch(/12\u00A0%/);
});

test('nav menu: every recipe name is whole on its line on narrow phones', async ({
  page,
}, testInfo) => {
  test.skip(!isMobile(testInfo.project.name), 'the phone menu');
  for (const width of [360, 320]) {
    await page.setViewportSize({ width, height: 700 });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto(basePath());
    await page.evaluate(() => document.fonts.ready);
    await page.locator('[data-morph-nav-toggle]').click();
    await expect(page.locator('.morph-nav__link').first()).toBeVisible();
    const links = await page.locator('.morph-nav__link').evaluateAll((list) =>
      list.map((link) => {
        // The name is the link's own text (the code before it is an element).
        const nameNode = [...link.childNodes].find(
          (node) => node.nodeType === Node.TEXT_NODE && node.textContent!.trim() !== '',
        )!;
        const range = document.createRange();
        range.selectNodeContents(nameNode);
        const rects = [...range.getClientRects()].filter((rect) => rect.width > 0);
        const panel = link.closest('.morph-nav')!.getBoundingClientRect();
        return {
          text: link.textContent!.replace(/\s+/g, ' ').trim(),
          lines: new Set(rects.map((rect) => Math.round(rect.top))).size,
          // 8px: the name moves in by that much when touched.
          room: panel.right - Math.max(...rects.map((rect) => rect.right)) - 8,
        };
      }),
    );
    expect(links.length).toBeGreaterThanOrEqual(7);
    for (const link of links) {
      expect(link.lines, `${width}px ${link.text}`).toBe(1);
      expect(link.room, `${width}px ${link.text}`).toBeGreaterThanOrEqual(0);
    }
  }
});
