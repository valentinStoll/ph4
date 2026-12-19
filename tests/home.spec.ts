import AxeBuilder from '@axe-core/playwright';
import type { Locator, Page } from '@playwright/test';
import { test, expect } from './fixtures';
import { basePath } from '../scripts/serve-dist.mjs';
import { builtRecipeIds, readRecipeSources } from '../scripts/recipe-sources.mjs';
import { settleAnimations, waitForScrollEnd } from './helpers';

// Home page (task 3.1).
const PAGE = basePath();
const ROW = '[data-recipe-row]';
/** Hover photo: gap to the row's own name; rotation adds up to ~7px to its bounding box (px). */
const PHOTO_NAME_GAP_MIN_PX = 8;
const PHOTO_ROW_OVERHANG_PX = 24 + 8;
const SECTION_ORDER = [
  'wordmark',
  'intro',
  'starter',
  'recipes',
  'flours',
  'flour-overview',
  'lessons',
  'about',
];
/** Collection ids = recipe file names of the published recipes (the production build). */
const RECIPE_IDS = builtRecipeIds();
/** Rows with a photo (recipes without photos show a placeholder frame, no <picture>). */
const PHOTO_ROW_COUNT = readRecipeSources().filter(
  ({ id, source }) => RECIPE_IDS.includes(id) && /^photos:/m.test(source),
).length;

async function accentColor(page: Page): Promise<string> {
  return page.evaluate(() => {
    const probe = document.createElement('span');
    probe.style.color = 'var(--accent)';
    document.body.append(probe);
    const color = getComputedStyle(probe).color;
    probe.remove();
    return color;
  });
}

interface Box {
  x: number;
  y: number;
  width: number;
  height: number;
}

const photoOf = (row: Locator) => row.locator('.recipe-row__photo');
const nameOf = (row: Locator) => row.locator('.recipe-row__name');

test.beforeEach(async ({ page }) => {
  await page.goto(PAGE);
  await page.evaluate(() => document.fonts.ready);
});

test('sections appear in SPEC order, followed by the footer', async ({ page }) => {
  const order = await page.evaluate(() =>
    [...document.querySelectorAll<HTMLElement>('[data-home-section]')].map(
      (element) => element.dataset.homeSection,
    ),
  );
  expect(order).toEqual(SECTION_ORDER);
  await expect(page.locator('h1')).toHaveText('pH4');
  const footerBelowLessons = await page.evaluate(() => {
    const lessons = document.querySelector('[data-home-section="lessons"]')!;
    const footer = document.querySelector('.site-footer')!;
    return !!(lessons.compareDocumentPosition(footer) & Node.DOCUMENT_POSITION_FOLLOWING);
  });
  expect(footerBelowLessons).toBe(true);
  await expect(page.locator('a', { hasText: 'So füttere ich ihn' })).toHaveAttribute(
    'href',
    `${PAGE}starter/`,
  );
});

test('one row per recipe, each linking to its recipe page', async ({ page }) => {
  const rows = page.locator(ROW);
  await expect(rows).toHaveCount(RECIPE_IDS.length);
  const hrefs = await rows.evaluateAll((links) => links.map((link) => link.getAttribute('href')));
  expect(hrefs.sort()).toEqual(RECIPE_IDS.map((id) => `${PAGE}rezepte/${id}/`).sort());
  // Photos are lazy, AVIF/WebP, with explicit size.
  const image = page.locator(`${ROW} img`).first();
  await expect(image).toHaveAttribute('loading', 'lazy');
  await expect(image).toHaveAttribute('width', /\d+/);
  await expect(image).toHaveAttribute('height', /\d+/);
  await expect(page.locator(`${ROW} source[type="image/avif"]`)).toHaveCount(PHOTO_ROW_COUNT);
});

test('desktop: hover and focus show the photo and the accent name', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name.startsWith('mobile'), 'desktop and laptop only');
  const accent = await accentColor(page);
  const [first, second] = [page.locator(ROW).nth(0), page.locator(ROW).nth(1)];
  await expect(photoOf(first)).toHaveCSS('opacity', '0');

  await first.hover();
  await expect(nameOf(first)).toHaveCSS('color', accent);
  await expect(photoOf(first)).toHaveCSS('opacity', '1');

  await page.mouse.move(0, 0);
  await expect(photoOf(first)).toHaveCSS('opacity', '0');
  await second.focus();
  await expect(second).toBeFocused();
  await expect(nameOf(second)).toHaveCSS('color', accent);
  await expect(photoOf(second)).toHaveCSS('opacity', '1');
  // Corners around the name, not around the whole row.
  await expect(nameOf(second)).toHaveJSProperty('nodeName', 'SPAN');
  const cornerOpacity = await nameOf(second).evaluate(
    (element) => getComputedStyle(element, '::after').opacity,
  );
  expect(cornerOpacity).toBe('1');
  // No mobile active state on desktop.
  await expect(page.locator(`${ROW}[data-active]`)).toHaveCount(0);
});

test('desktop: the hover photo never covers any recipe name or its own row meta', async ({
  page,
}, testInfo) => {
  test.skip(testInfo.project.name.startsWith('mobile'), 'desktop and laptop only');
  const rows = page.locator(ROW);
  const count = await rows.count();
  const intersects = (a: Box, b: Box) =>
    a.x < b.x + b.width && b.x < a.x + a.width && a.y < b.y + b.height && b.y < a.y + a.height;
  for (let index = 0; index < count; index++) {
    const row = rows.nth(index);
    await row.hover();
    await expect(photoOf(row)).toHaveCSS('opacity', '1');
    await expect(row.locator('.recipe-row__meta')).toHaveCSS('opacity', '0');
    // Settle the rise before measuring; the box of the rotated image is
    // slightly larger than the image (conservative).
    await settleAnimations(page);
    const photo = (await row.locator('.recipe-row__img').boundingBox())!;
    for (let other = 0; other < count; other++) {
      const name = (await nameOf(rows.nth(other)).boundingBox())!;
      expect(
        intersects(photo, name),
        `row ${index}: photo ${JSON.stringify(photo)} covers name of row ${other} ${JSON.stringify(name)}`,
      ).toBe(false);
    }
    const ownName = (await nameOf(row).boundingBox())!;
    // 24px gap (the rotated box is up to ~7px wider), or pulled back to the row edge.
    if (photo.x >= ownName.x + ownName.width) {
      expect(photo.x - (ownName.x + ownName.width)).toBeGreaterThanOrEqual(PHOTO_NAME_GAP_MIN_PX);
    }
    const rowBox = (await row.boundingBox())!;
    expect(photo.x + photo.width, `row ${index}: photo inside the row`).toBeLessThanOrEqual(
      rowBox.x + rowBox.width + PHOTO_ROW_OVERHANG_PX,
    );
    // Other rows keep their meta text visible.
    for (let other = 0; other < count; other++) {
      if (other !== index) {
        await expect(rows.nth(other).locator('.recipe-row__meta')).toHaveCSS('opacity', '1');
      }
    }
  }
});

// Einbau 18 (Valentin): the home loaf carries the measure of the recipe pages.
test('the dimension line under the loaf reads "ca. 25 × 20 cm"', async ({ page }) => {
  await page.goto('/');
  const line = page.locator('[data-home-section="intro"] [data-dimension-line]');
  await expect(line.locator('[data-dimension-label]')).toHaveText('ca. 25 × 20 cm');
  await expect(line.locator('.visually-hidden')).toHaveText('Laib etwa 25 cm lang und 20 cm breit');
});

test('desktop: the loaf column starts at the horizontal centre or right of it', async ({
  page,
}, testInfo) => {
  test.skip(testInfo.project.name.startsWith('mobile'), 'desktop and laptop only');
  const loaf = (await page
    .locator('[data-home-section="intro"] [data-oven-spring-loaf]')
    .boundingBox())!;
  const viewport = page.viewportSize()!;
  expect(loaf.x).toBeGreaterThanOrEqual(viewport.width / 2 - 1);
  expect(loaf.width).toBeGreaterThan(viewport.width * 0.4);
});

test('mobile: the row at the viewport centre is active and shows its photo', async ({
  page,
}, testInfo) => {
  test.skip(!testInfo.project.name.startsWith('mobile'), 'mobile only');
  const accent = await accentColor(page);
  const rows = page.locator(ROW);
  for (const index of [1, 0]) {
    const row = rows.nth(index);
    await row.evaluate((element) => {
      const rect = element.getBoundingClientRect();
      window.scrollBy(0, rect.top + rect.height / 2 - window.innerHeight / 2);
    });
    await expect(row).toHaveAttribute('data-active', '');
    await expect(page.locator(`${ROW}[data-active]`)).toHaveCount(1);
    await expect(nameOf(row)).toHaveCSS('color', accent);
    await expect(photoOf(row)).toHaveCSS('opacity', '1');
    await expect
      .poll(() => photoOf(row).evaluate((element) => element.getBoundingClientRect().height))
      .toBeGreaterThan(200);
  }
  // Scrolled away from the list: nothing active.
  await page.evaluate(() => window.scrollTo(0, 0));
  await expect(page.locator(`${ROW}[data-active]`)).toHaveCount(0);
});

test('B-012: arriving at /#rezepte activates the centre row once', async ({ page }, testInfo) => {
  test.skip(!testInfo.project.name.startsWith('mobile'), 'mobile only');
  await page.goto(`${PAGE}#rezepte`);
  await page.evaluate(() => document.fonts.ready);
  await waitForScrollEnd(page);
  // Whatever row sits at the vertical centre after the jump is active (none in a gap).
  const activeMinusCentre = () =>
    page.evaluate(() => {
      const centre = window.innerHeight / 2;
      const rows = [...document.querySelectorAll<HTMLElement>('[data-recipe-row]')];
      const atCentre = rows.filter((row) => {
        const { top, bottom } = row.getBoundingClientRect();
        return top <= centre && bottom >= centre;
      });
      return rows.filter((row) => row.hasAttribute('data-active')).length - atCentre.length;
    });
  // The component re-evaluates on scrollend: poll until it has caught up.
  await expect.poll(activeMinusCentre).toBe(0);
});

test('axe: no violations', async ({ page }) => {
  const results = await new AxeBuilder({ page }).analyze();
  expect(results.violations).toEqual([]);
});

test('no horizontal overflow', async ({ page }) => {
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  expect(overflow).toBe(0);
});

// Flour matrix (ideas round I-06 b, reworked): first card of "Welches Mehl
// ergibt welches Brot?", in the language of the menu cards below it.
test.describe('flour matrix', () => {
  const SECTION = '#mehl-uebersicht';
  const MATRIX = `${SECTION} .flour-matrix`;
  const INK = 'rgb(17, 17, 17)';
  const ACCENT = 'rgb(26, 53, 196)';
  const SHEET = 'rgb(236, 234, 228)';
  const AA_TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'];
  const isPhone = (projectName: string) => projectName.startsWith('mobile');

  test.beforeEach(async ({ page }) => {
    await page.goto(PAGE);
    await page.evaluate(() => document.fonts.ready);
    await page.locator(`${SECTION} summary`).click();
    await expect(page.locator(MATRIX)).toBeVisible();
  });

  /** Filled cells per row label, by column: step of the dot, "ring-" before a ring. */
  const cells = (page: Page) =>
    page.locator(`${MATRIX} tbody tr`).evaluateAll((rows) =>
      Object.fromEntries(
        rows.map((row) => [
          row.querySelector('th')!.textContent!.trim(),
          [...row.querySelectorAll('td')].map((cell) => {
            const dot = cell.querySelector('.flour-matrix__dot');
            if (!dot) return '';
            const step = /flour-matrix__dot--(small|medium|large)/.exec(dot.className)![1];
            return dot.classList.contains('flour-matrix__dot--one-of') ? `ring-${step}` : step;
          }),
        ]),
      ),
    );

  test('a real table, dots from the ingredients, heads lead to the recipes', async ({
    page,
  }, testInfo) => {
    const matrix = page.locator(MATRIX);
    const heads = matrix.locator('thead th a');
    await expect(heads).toHaveCount(7);
    await expect(matrix.locator('thead th[scope="col"]')).toHaveCount(8);
    await expect(matrix.locator('tbody th[scope="row"]')).toHaveCount(7);
    // Phones show "01" to "07"; the code stays in the accessible name.
    await expect(heads.first().locator('.flour-matrix__prefix')).toBeVisible({
      visible: !isPhone(testInfo.project.name),
    });
    await expect(heads.first()).toHaveAttribute('href', `${PAGE}rezepte/br-01-weizenbrot/`);

    // The unpublished baguette (BR-08) has no column; the pattern follows the recipes.
    expect(await cells(page)).toEqual({
      T55: ['medium', 'ring-medium', 'ring-large', 'ring-large', 'ring-large', 'large', 'large'],
      T65: ['medium', 'ring-medium', 'ring-large', 'ring-large', 'ring-large', '', ''],
      '550 S-Fit': ['large', 'ring-medium', 'ring-large', 'ring-large', 'ring-large', '', ''],
      '1050': ['medium', 'medium', 'large', '', '', '', ''],
      Weizenvollkorn: ['', 'medium', '', 'small', 'medium', '', ''],
      Dinkelvollkorn: ['', 'small', '', '', 'medium', '', ''],
      Roggenvollkorn: ['', '', 'small', '', '', '', ''],
    });
    // Every filled cell has a hidden text.
    expect(
      await matrix
        .locator('td .flour-matrix__dot')
        .evaluateAll((all) => [...new Set(all.map((dot) => dot.textContent!.trim()))].sort()),
    ).toEqual(['eins von diesen', 'enthalten']);

    await heads.nth(1).click();
    await page.waitForURL((url) => url.pathname.endsWith('/rezepte/br-02-vollkornbrot/'));
  });

  test('calm dots: three even sizes, round, centred on the leader of their row', async ({
    page,
  }) => {
    const dots = await page.locator(`${MATRIX} td .flour-matrix__dot`).evaluateAll((all) =>
      all.map((dot) => {
        const box = dot.getBoundingClientRect();
        const td = dot.closest('td')!;
        const cell = td.getBoundingClientRect();
        const style = getComputedStyle(dot);
        // The leader is the td's ::before, a 2px dotted line.
        const leaderTop = cell.y + parseFloat(getComputedStyle(td, '::before').top);
        return {
          width: box.width,
          height: box.height,
          radius: style.borderTopLeftRadius,
          ring: dot.classList.contains('flour-matrix__dot--one-of'),
          background: style.backgroundColor,
          offCentreX: Math.abs(box.x + box.width / 2 - (cell.x + cell.width / 2)),
          offCentreY: Math.abs(box.y + box.height / 2 - (leaderTop + 1)),
        };
      }),
    );
    expect(new Set(dots.map((dot) => dot.width))).toEqual(new Set([8, 14, 20]));
    for (const dot of dots) {
      expect(dot.height).toBe(dot.width);
      expect(dot.radius).toBe('50%');
      expect(dot.background).toBe(dot.ring ? SHEET : INK);
      expect(dot.offCentreX).toBeLessThanOrEqual(0.5);
      expect(dot.offCentreY).toBeLessThanOrEqual(0.5);
    }
  });

  test('belongs to the menu cards below: same card, type, leader and spacing', async ({
    page,
  }, testInfo) => {
    const matrix = page.locator(MATRIX);
    const card = page.locator(`${SECTION} .menu-card[data-overview-card]`).first();
    // First card of the same stack.
    expect(
      await matrix.evaluate(
        (element) =>
          element.parentElement!.classList.contains('menu-cards') &&
          element === element.parentElement!.firstElementChild,
      ),
    ).toBe(true);
    for (const property of [
      'background-color',
      'border-top-color',
      'border-top-width',
      'border-top-left-radius',
      'padding-left',
    ]) {
      const expected = await card.evaluate(
        (element, name) => getComputedStyle(element).getPropertyValue(name),
        property,
      );
      await expect(matrix).toHaveCSS(property, expected);
    }
    const matrixBox = (await matrix.boundingBox())!;
    const cardBox = (await card.boundingBox())!;
    expect(matrixBox.x).toBe(cardBox.x);
    expect(matrixBox.width).toBe(cardBox.width);
    expect(Math.round(cardBox.y - (matrixBox.y + matrixBox.height))).toBe(12);

    // Flour names: the type of a menu line. Codes: the type of a card title.
    const typeOf = (selector: string) =>
      page
        .locator(selector)
        .first()
        .evaluate((element) => {
          const style = getComputedStyle(element);
          return [style.fontFamily, style.fontSize, style.fontWeight, style.color].join('|');
        });
    expect(await typeOf(`${MATRIX} tbody th .menu-card__name`)).toBe(
      await typeOf(`${SECTION} [data-overview-card] .menu-card__name`),
    );
    const code = matrix.locator('.flour-matrix__code').first();
    await expect(code).toHaveCSS('color', ACCENT);
    await expect(code).toHaveCSS('font-size', '12px');
    await expect(code).toHaveCSS('text-transform', 'uppercase');
    // The dotted leader of a menu line, running through the columns.
    const leader = await page
      .locator(`${SECTION} [data-overview-card] .menu-card__leader`)
      .first()
      .evaluate((element) => {
        const style = getComputedStyle(element);
        return [style.borderBottomStyle, style.borderBottomWidth, style.borderBottomColor].join(
          '|',
        );
      });
    if (!isPhone(testInfo.project.name)) expect(leader).toBe('dotted|2px|rgb(183, 181, 176)');
    expect(
      await matrix
        .locator('td')
        .first()
        .evaluate((cell) => {
          const style = getComputedStyle(cell, '::before');
          return [style.borderBottomStyle, style.borderBottomWidth, style.borderBottomColor].join(
            '|',
          );
        }),
    ).toBe('dotted|2px|rgb(183, 181, 176)');

    // The legend is a draft and says so; no "platzhalter:" line any more.
    await expect(matrix.locator('.flour-matrix__legend')).toContainText('anteil am mehl');
    await expect(matrix.locator('.flour-matrix__legend')).toContainText('eins von diesen');
    await expect(matrix.locator('.flour-matrix__legend')).not.toContainText('platzhalter');
    await expect(matrix.locator('.flour-matrix__legend .draft-tag')).toHaveText('entwurf');

    // The table fits the card.
    expect(await matrix.evaluate((element) => element.scrollWidth <= element.clientWidth + 1)).toBe(
      true,
    );
    const results = await new AxeBuilder({ page }).include(MATRIX).withTags(AA_TAGS).analyze();
    expect(results.violations).toEqual([]);
  });
});
