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
  'flour-pantry',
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

// "Was kann ich mit meinem Mehl backen?": version 05 of the check page, built
// in on Valentin's word of 2026-12-20 (FlourFinder.astro, replaces the flour
// bars of FlourPantry). Its own fold under the overview, section #mehl-vorrat.
test.describe('what can I bake with my flour', () => {
  const SECTION = '#mehl-vorrat';
  const AA_TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'];
  const isPhone = (projectName: string) => projectName.startsWith('mobile');

  /** Opens the section; returns the JS errors of the page, collected from before the load. */
  const openSection = async (page: Page) => {
    const errors: string[] = [];
    page.on('pageerror', (error) => errors.push(String(error)));
    await page.goto(PAGE);
    await page.evaluate(() => document.fonts.ready);
    await page.locator(`${SECTION} summary`).click();
    await expect(page.locator(`${SECTION} [data-bread]`).first()).toBeVisible();
    return errors;
  };

  /** Per bread: code, title, state and its variants (name, link, state, hidden status). */
  const breads = (page: Page) =>
    page.locator(`${SECTION} [data-bread]`).evaluateAll((all) =>
      all.map((bread) => ({
        code: bread.querySelector('.bread__code')!.textContent!.trim(),
        title: bread.querySelector('.bread__title a')!.textContent!.trim(),
        state: (bread as HTMLElement).dataset.state,
        variants: [...bread.querySelectorAll<HTMLElement>('.bread__variant')].map((variant) => ({
          name: variant.querySelector('a')!.textContent!.replace(/\s+/g, ' ').trim(),
          state: variant.dataset.state,
          status: variant.querySelector('[data-status]')!.textContent!.trim(),
        })),
      })),
    );

  const variant = (page: Page, name: string) =>
    page
      .locator(`${SECTION} .bread__variant`)
      .filter({ has: page.getByRole('link', { name, exact: true }) });

  test('every bread as its drawing, list A, titles lead to the recipe, names to their variant', async ({
    page,
  }) => {
    const errors = await openSection(page);
    await expect(page.locator(`${SECTION} summary h2`)).toHaveText(
      'Was kann ich mit meinem Mehl backen?',
    );
    await expect(page.locator(`${SECTION} summary .draft-tag`)).toHaveText('entwurf');
    // The flour bars of FlourPantry are gone.
    await expect(page.locator('[data-flour-pantry], [data-pantry-row]')).toHaveCount(0);

    // Every bread with its drawing; the unpublished baguette has none.
    const all = page.locator(`${SECTION} [data-bread]`);
    await expect(all.locator('.bread__code')).toHaveText([
      'BR-01',
      'BR-02',
      'BR-03',
      'BR-04',
      'BR-05',
      'BR-06',
      'BR-07',
    ]);
    await expect(all.locator('.bread__stage svg.bread-drawing')).toHaveCount(7);
    await expect(all.locator('.bread__stage img, .bread__stage picture')).toHaveCount(0);

    // A title is the plain link to the recipe; a variant name always names its
    // variant, the preselected one too (Valentin, 2026-12-20).
    const links = await page
      .locator(`${SECTION} .bread__title a, ${SECTION} .bread__variant a`)
      .evaluateAll((all) =>
        all.map((link) => [
          link.textContent!.replace(/\s+/g, ' ').trim(),
          link.getAttribute('href'),
        ]),
      );
    expect(links.map(([name, href]) => [name, href!.replace(PAGE, '/')])).toEqual([
      ['Weizenbrot', '/rezepte/br-01-weizenbrot/'],
      ['Pain de Campagne', '/rezepte/br-01-weizenbrot/?variante=malzig'],
      ['Weißbrot', '/rezepte/br-01-weizenbrot/?variante=mild'],
      ['Landbrot', '/rezepte/br-01-weizenbrot/?variante=herzhaft'],
      ['Vollkornbrot', '/rezepte/br-02-vollkornbrot/'],
      ['Hell mit Weizen', '/rezepte/br-02-vollkornbrot/?variante=mild-weizen'],
      ['Hell mit Weizen + Dinkel', '/rezepte/br-02-vollkornbrot/?variante=mild-weizen-dinkel'],
      ['Dunkel mit Weizen', '/rezepte/br-02-vollkornbrot/?variante=herzhaft-weizen'],
      ['Dunkel mit Weizen + Dinkel', '/rezepte/br-02-vollkornbrot/?variante=standard'],
      ['Roggenmischbrot', '/rezepte/br-03-roggenmischbrot/'],
      ['Mischbrot', '/rezepte/br-03-roggenmischbrot/?variante=mild'],
      ['Bauernbrot', '/rezepte/br-03-roggenmischbrot/?variante=herzhaft'],
      ['Saatenbrot', '/rezepte/br-04-saatenbrot/'],
      ['Toast', '/rezepte/br-05-sauerteig-toast/'],
      ['Buttertoast', '/rezepte/br-05-sauerteig-toast/?variante=standard'],
      ['Dinkelvollkorn', '/rezepte/br-05-sauerteig-toast/?variante=dinkelvollkorn'],
      ['Weizenvollkorn', '/rezepte/br-05-sauerteig-toast/?variante=weizenvollkorn'],
      ['Focaccia', '/rezepte/br-06-focaccia/'],
      ['Ciabatta', '/rezepte/br-07-ciabatta/'],
    ]);
    // List A: a square before every variant, none at a bread with one recipe.
    await expect(page.locator(`${SECTION} .bread__variant .bread__sign`)).toHaveCount(12);
    await expect(page.locator(`${SECTION} .bread__single .bread__sign`)).toHaveCount(0);
    // The photo stands at the variant names; a bread with one recipe (Saatenbrot,
    // Focaccia, Ciabatta) has it at its title instead, and no row for it.
    await expect(page.locator(`${SECTION} .bread__popup`)).toHaveCount(15);
    await expect(page.locator(`${SECTION} [data-photo-eye]`)).toHaveCount(15);
    const photoTitles = (selector: string) =>
      page
        .locator(`${SECTION} [data-bread]`, { has: page.locator(selector) })
        .locator('.bread__code')
        .allTextContents();
    expect(await photoTitles('.bread__title .bread__popup')).toEqual(['BR-04', 'BR-06', 'BR-07']);
    expect(await photoTitles('.bread__head [data-photo-eye]')).toEqual(['BR-04', 'BR-06', 'BR-07']);
    for (const code of ['BR-04', 'BR-06', 'BR-07'])
      await expect(
        page.locator(`${SECTION} [data-bread]`, { hasText: code }).locator('.bread__variants'),
      ).toHaveCount(0);
    // Titles and names in sizes of the type scale (display 24px; text 17px, 16px on the phone).
    await expect(page.locator(`${SECTION} .bread__title`).first()).toHaveCSS('font-size', '24px');
    await expect(page.locator(`${SECTION} .bread__variant`).first()).toHaveCSS(
      'font-size',
      page.viewportSize()!.width < 768 ? '16px' : '17px',
    );

    await variant(page, 'Weißbrot').getByRole('link').click();
    await page.waitForURL((url) => url.search === '?variante=mild');
    // The parts list of that variant is the chosen one (on the phone it lies in the sheet).
    await expect(page.locator('.parts-list__table[data-variant="mild"]').first()).toHaveJSProperty(
      'hidden',
      false,
    );
    expect(errors).toEqual([]);
  });

  test('choosing bags: squares, greyed breads, hidden texts; nothing moves', async ({
    page,
  }, testInfo) => {
    const errors = await openSection(page);
    const root = page.locator(`${SECTION} [data-flour-finder]`);
    await expect(root).toHaveAttribute('data-enhanced', '');
    await expect(root.getByRole('group', { name: 'ich habe zu hause' })).toBeVisible();
    await expect(root.getByRole('checkbox')).toHaveCount(5);
    // The light flour is chosen when the page loads (Valentin, 2026-12-19), the others are not.
    const light = root.getByRole('checkbox', { name: 'T55/T65/550 S-Fit', exact: true });
    await expect(light).toBeChecked();
    for (const name of ['1050', 'Weizenvollkorn', 'Dinkelvollkorn', 'Roggenvollkorn'])
      await expect(root.getByRole('checkbox', { name, exact: true })).not.toBeChecked();

    // Layout shifts from here on (the fold is open), and every box before a choice.
    await page.evaluate(() => {
      const shifts: number[] = [];
      (window as unknown as { shifts: number[] }).shifts = shifts;
      new PerformanceObserver((list) => {
        for (const entry of list.getEntries())
          shifts.push((entry as unknown as { value: number }).value);
      }).observe({ type: 'layout-shift' });
    });
    const boxes = () =>
      root.locator('[data-bread], [data-needs], .bread__stage, .finder__shelf').evaluateAll((all) =>
        all.map((element) => {
          // Page coordinates: a click may scroll the page.
          const { left, top, width, height } = element.getBoundingClientRect();
          return [left + window.scrollX, top + window.scrollY, width, height];
        }),
      );
    const before = await boxes();

    let now = await breads(page);
    const bread = (code: string) => now.find((entry) => entry.code === code)!;
    const name = (code: string, label: string) =>
      bread(code).variants.find((entry) => entry.name === label)!;
    // A bread with variants is greyed only when none of them works.
    expect(bread('BR-01').state).toBe('works');
    expect(name('BR-01', 'Weißbrot')).toMatchObject({ state: 'works', status: '' });
    expect(name('BR-01', 'Landbrot')).toMatchObject({ state: 'missing', status: 'fehlt: 1050' });
    expect(bread('BR-02').state).toBe('missing');
    expect(name('BR-02', 'Dunkel mit Weizen + Dinkel').status).toBe(
      'fehlt: 1050, Weizenvollkorn, Dinkelvollkorn',
    );
    expect(bread('BR-04').state).toBe('missing');
    expect(bread('BR-06').state).toBe('works');
    await expect(root.locator('[data-count]')).toHaveText('kann ich backen: 5 von 15');

    // Greyed: the same drawing, muted; the square is filled or dashed (not colour alone).
    const drawing = (code: string) =>
      root.locator('[data-bread]', { hasText: code }).locator('.bread__stage svg');
    await expect(drawing('BR-02')).toHaveCSS('opacity', '0.5');
    await expect(drawing('BR-01')).toHaveCSS('opacity', '1');
    await expect(drawing('BR-06')).toHaveCSS('opacity', '1');
    const square = (label: string) => variant(page, label).locator('.bread__sign-square');
    await expect(square('Weißbrot')).toHaveCSS('stroke-dasharray', 'none');
    await expect(square('Landbrot')).toHaveCSS('stroke-dasharray', '2.5px, 2.5px');

    // Nothing chosen: every bread greyed, the focaccia (one recipe) too.
    await root.locator('label', { hasText: 'T55/T65/550 S-Fit' }).click();
    await expect(light).not.toBeChecked();
    now = await breads(page);
    expect(now.every((entry) => entry.state === 'missing')).toBe(true);
    await expect(drawing('BR-06')).toHaveCSS('opacity', '0.5');
    await expect(root.locator('[data-count]')).toHaveText('kann ich backen: 0 von 15');

    // By keyboard: the bag takes the focus, the viewfinder corners stand around it.
    const second = root.getByRole('checkbox', { name: '1050' });
    await second.focus();
    await page.keyboard.press('Tab');
    await page.keyboard.press('Shift+Tab');
    await expect(second).toBeFocused();
    expect(
      await second.evaluate(
        (input) => getComputedStyle(input.closest('label')!, '::after').content,
      ),
    ).not.toBe('none');
    await page.keyboard.press('Space');
    await expect(second).toBeChecked();
    await root.locator('label', { hasText: 'Weizenvollkorn' }).click();
    now = await breads(page);
    expect(name('BR-02', 'Dunkel mit Weizen').state).toBe('works');
    expect(bread('BR-02').state).toBe('works');
    await expect(drawing('BR-02')).toHaveCSS('opacity', '1');

    // CLS 0: no layout shift, every bread, name and bag where it was.
    expect(await boxes()).toEqual(before);
    expect(
      await page.evaluate(() =>
        (window as unknown as { shifts: number[] }).shifts.reduce((sum, value) => sum + value, 0),
      ),
    ).toBe(0);

    // The muted texts stay AA.
    const results = await new AxeBuilder({ page }).include(SECTION).withTags(AA_TAGS).analyze();
    expect(results.violations).toEqual([]);
    if (isPhone(testInfo.project.name)) {
      for (const label of await root.locator('label.bag').all())
        expect((await label.boundingBox())!.height).toBeGreaterThanOrEqual(44);
    }
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      ),
    ).toBe(0);
    expect(errors).toEqual([]);
  });

  test('desktop: the photo the recipe shows appears at the name, on hover and on focus', async ({
    page,
  }, testInfo) => {
    test.skip(isPhone(testInfo.project.name), 'hover photo: fine pointer only');
    const errors = await openSection(page);
    // A variant with its own photo: the one its recipe page shows.
    const white = variant(page, 'Weißbrot');
    await white.getByRole('link').hover();
    const popup = white.locator('.bread__popup');
    await expect(popup).toHaveCSS('opacity', '1');
    await expect(popup.locator('img')).toHaveAttribute('src', /weissbrot-4zu3/);
    // A variant without one: "foto folgt", as everywhere on the site.
    const campagne = variant(page, 'Pain de Campagne');
    await campagne.getByRole('link').hover();
    await expect(campagne.locator('.bread__popup')).toHaveCSS('opacity', '1');
    await expect(campagne.locator('.bread__popup')).toContainText('foto folgt');
    await expect(campagne.locator('.bread__popup img')).toHaveCount(0);
    // Every variant has its own photo: the toast's Dinkelvollkorn shows the Dinkel toast.
    await expect(variant(page, 'Dinkelvollkorn').locator('.bread__popup img')).toHaveAttribute(
      'src',
      /dinkeltoast-4zu3/,
    );
    await expect(page.locator(`${SECTION} .bread__eye`).first()).toBeHidden();

    // A bread with one recipe: the photo appears at its title (Valentin,
    // 2026-12-20), which stays the plain link to the recipe. None of the three
    // has a photo yet: "foto folgt".
    for (const [code, title] of [
      ['BR-04', 'Saatenbrot'],
      ['BR-06', 'Focaccia'],
      ['BR-07', 'Ciabatta'],
    ]) {
      const bread = page.locator(`${SECTION} [data-bread]`, { hasText: code });
      const titleLink = bread.locator('.bread__title a');
      const titlePopup = bread.locator('.bread__title .bread__popup');
      await expect(titleLink).toHaveText(title);
      expect((await titleLink.getAttribute('href'))!.replace(PAGE, '/')).toMatch(
        /^\/rezepte\/br-0\d-[a-z-]+\/$/,
      );
      await expect(titlePopup).toBeHidden();
      await titleLink.hover();
      await expect(titlePopup).toHaveCSS('opacity', '1');
      await expect(titlePopup).toBeVisible();
      await expect(titlePopup).toContainText('foto folgt');
      await expect(titlePopup.locator('img')).toHaveCount(0);
      // The frame hangs under the title and covers neither it nor the drawing.
      const frame = (await titlePopup.boundingBox())!;
      const link = (await titleLink.boundingBox())!;
      expect(frame.y).toBeGreaterThanOrEqual(link.y + link.height);
      expect(frame.width).toBe(232);
      await page.mouse.move(0, 0);
      await expect(titlePopup).toBeHidden();
    }
    // The title of a bread with variants shows nothing.
    await page.locator(`${SECTION} .bread__title a`, { hasText: 'Weizenbrot' }).hover();
    await expect(page.locator(`${SECTION} .bread__popup:visible`)).toHaveCount(0);
    // By keyboard the title shows its photo too.
    const focacciaLink = page.locator(`${SECTION} .bread__title a`, { hasText: 'Focaccia' });
    await page.mouse.move(0, 0);
    await focacciaLink.focus();
    await page.keyboard.press('Tab');
    await page.keyboard.press('Shift+Tab');
    await expect(focacciaLink).toBeFocused();
    await expect(
      page.locator(`${SECTION} [data-bread]`, { hasText: 'BR-06' }).locator('.bread__popup'),
    ).toHaveCSS('opacity', '1');

    // By keyboard: the name shows its photo and the focus corners.
    await page.mouse.move(0, 0);
    const landLink = variant(page, 'Landbrot').getByRole('link');
    await landLink.focus();
    await page.keyboard.press('Tab');
    await page.keyboard.press('Shift+Tab');
    await expect(landLink).toBeFocused();
    await expect(variant(page, 'Landbrot').locator('.bread__popup')).toHaveCSS('opacity', '1');
    await expect(variant(page, 'Landbrot').locator('.bread__popup img')).toHaveAttribute(
      'src',
      /weizenbrot\./,
    );
    expect(await landLink.evaluate((link) => getComputedStyle(link, '::after').content)).not.toBe(
      'none',
    );
    expect(errors).toEqual([]);
  });

  test('phone: the eye opens the photo over the page, the X closes it', async ({
    page,
  }, testInfo) => {
    test.skip(!isPhone(testInfo.project.name), 'eye: touch only');
    const errors = await openSection(page);
    const dialog = page.locator(`${SECTION} [data-photo-overlay]`);
    const eye = variant(page, 'Weißbrot').locator('.bread__eye');
    await expect(eye).toBeVisible();
    const box = (await eye.boundingBox())!;
    expect(box.width).toBeGreaterThanOrEqual(44);
    expect(box.height).toBeGreaterThanOrEqual(44);
    await eye.click();
    await expect(dialog).toBeVisible();
    await expect(dialog).toHaveAttribute('aria-label', 'Foto: Weizenbrot, Weißbrot');
    await expect(dialog.locator('[data-photo-overlay-img]')).toBeVisible();
    await expect(dialog.locator('[data-photo-overlay-img]')).toHaveAttribute(
      'src',
      /weissbrot-4zu3/,
    );
    await dialog.getByRole('button', { name: 'Schließen' }).click();
    await expect(dialog).toBeHidden();
    await expect(eye).toBeFocused();

    // Without a photo: "foto folgt".
    await variant(page, 'Pain de Campagne').locator('.bread__eye').click();
    await expect(dialog.locator('[data-photo-overlay-img]')).toBeHidden();
    await expect(dialog.locator('[data-photo-overlay-placeholder]')).toContainText('foto folgt');
    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden();

    // A bread with one recipe has its eye at the title (Valentin, 2026-12-20):
    // 44px to tap, in the column of the other eyes, clear of the title link.
    const eyeColumn = box.x;
    for (const [code, title] of [
      ['BR-04', 'Saatenbrot'],
      ['BR-06', 'Focaccia'],
      ['BR-07', 'Ciabatta'],
    ]) {
      const bread = page.locator(`${SECTION} [data-bread]`, { hasText: code });
      const titleEye = bread.locator('.bread__head .bread__eye');
      await expect(titleEye).toHaveCount(1);
      await expect(titleEye).toBeVisible();
      await expect(titleEye).toHaveAccessibleName(`Foto von ${title} ansehen`);
      const eyeBox = (await titleEye.boundingBox())!;
      expect(eyeBox.width).toBeGreaterThanOrEqual(44);
      expect(eyeBox.height).toBeGreaterThanOrEqual(44);
      expect(eyeBox.x).toBeCloseTo(eyeColumn, 0);
      const link = (await bread.locator('.bread__title a').boundingBox())!;
      expect(link.x + link.width).toBeLessThanOrEqual(eyeBox.x);
      // Centred on the title's line.
      expect(eyeBox.y + eyeBox.height / 2).toBeCloseTo(link.y + link.height / 2, 0);
      await titleEye.click();
      await expect(dialog).toBeVisible();
      await expect(dialog).toHaveAttribute('aria-label', `Foto: ${title}`);
      await expect(dialog.locator('[data-photo-overlay-img]')).toBeHidden();
      await expect(dialog.locator('[data-photo-overlay-placeholder]')).toContainText('foto folgt');
      await dialog.getByRole('button', { name: 'Schließen' }).click();
      await expect(dialog).toBeHidden();
      await expect(titleEye).toBeFocused();
    }
    // The title is still the link to the recipe.
    await page
      .locator(`${SECTION} [data-bread]`, { hasText: 'BR-06' })
      .locator('.bread__title a')
      .click();
    await page.waitForURL((url) => url.pathname.endsWith('/rezepte/br-06-focaccia/'));
    expect(errors).toEqual([]);
  });

  // Valentin, 2026-12-20: "Klickt man ein Mehl an, springt die Seite nach oben,
  // sodass man nicht alles sehen kann." The hidden checkbox sat as a 1px box at
  // the top of the bag; with that top above the window, the click focused it
  // and the browser scrolled it into view.
  for (const width of [1512, 390]) {
    test(`choosing a bag never scrolls the page (${width} wide)`, async ({ page }, testInfo) => {
      const phone = isPhone(testInfo.project.name);
      test.skip(phone !== width < 768, 'each width in its own project');
      await page.setViewportSize({ width, height: phone ? 844 : 900 });
      const errors = await openSection(page);
      const bags = page.locator(`${SECTION} label.bag`);
      await expect(bags).toHaveCount(5);
      for (let index = 0; index < 5; index += 1) {
        const bag = bags.nth(index);
        const input = bag.getByRole('checkbox');
        // The bag whole in the window, then with its top above the window (the
        // breads below in view), then only its top left at the lower edge.
        for (const place of ['whole', 'top cut off', 'bottom cut off'] as const) {
          const at = await bag.evaluate((element, where) => {
            const box = element.getBoundingClientRect();
            const top =
              where === 'whole'
                ? window.innerHeight / 2 - box.height / 2
                : where === 'top cut off'
                  ? -box.height * 0.45
                  : window.innerHeight - box.height * 0.45;
            window.scrollBy(0, box.top - top);
            const now = element.getBoundingClientRect();
            const visibleTop = Math.max(now.top, 0);
            const visibleBottom = Math.min(now.bottom, window.innerHeight);
            const x = now.left + now.width / 2;
            // A quarter into the part in view, from the edge of the window.
            const y =
              where === 'bottom cut off'
                ? visibleBottom - (visibleBottom - visibleTop) * 0.25
                : visibleTop + (visibleBottom - visibleTop) * 0.75;
            return { x, y, onBag: element.contains(document.elementFromPoint(x, y)) };
          }, place);
          // Nothing fixed (menu, bar) lies over the point: the click meets the bag.
          expect(at.onBag, `bag ${index}, ${place}`).toBe(true);
          const scrollBefore = await page.evaluate(() => window.scrollY);
          const checkedBefore = await input.isChecked();
          if (phone) await page.touchscreen.tap(at.x, at.y);
          else await page.mouse.click(at.x, at.y);
          await expect(input).toBeChecked({ checked: !checkedBefore });
          // Longer than a smooth scroll into view would need to start.
          await page.waitForTimeout(300);
          expect(await page.evaluate(() => window.scrollY), `bag ${index}, ${place}`).toBe(
            scrollBefore,
          );
          const box = await bag.evaluate((element) => {
            const { top, bottom } = element.getBoundingClientRect();
            return { top, bottom, height: window.innerHeight };
          });
          expect(box.bottom).toBeGreaterThan(0);
          expect(box.top).toBeLessThan(box.height);
        }
      }
      expect(errors).toEqual([]);
    });
  }
});

// Valentin, 2026-12-20: "Teil 1 heißt 'Meine Mehle'. […] Der Halbsatz soll
// auch zugeklappt sichtbar sein."
test.describe('"Alles zum Mehl": headings and half sentences', () => {
  const PARTS = [
    ['#mehle', 'Meine Mehle', 'die Mehle, die ich gerade benutze, mit Mühle und Eiweiß'],
    [
      '#mehl-uebersicht',
      'Welches Mehl ergibt welches Brot?',
      'jede Mehlmischung mit dem Brot, das daraus wird, und wie es schmeckt',
    ],
    [
      '#mehl-vorrat',
      'Was kann ich mit meinem Mehl backen?',
      'auswählen, welche Mehle zu Hause stehen, und sehen, welche Brote damit gehen',
    ],
  ] as const;

  for (const width of [1512, 1280, 390]) {
    test(`the half sentence shows closed and open, nothing moves (${width} wide)`, async ({
      page,
    }, testInfo) => {
      const phone = testInfo.project.name.startsWith('mobile');
      test.skip(phone !== width < 768, 'each width in its own project');
      await page.setViewportSize({ width, height: phone ? 844 : 900 });
      await page.goto(PAGE);
      await page.evaluate(() => document.fonts.ready);
      const colors = await page.evaluate(() => {
        // Inside the sheet: `--sheet` is set there. One probe per colour.
        const read = (value: string) => {
          const probe = document.createElement('span');
          probe.style.cssText = `color: ${value}; transition: none`;
          document.querySelector('.home-flour .home-fold')!.append(probe);
          const color = getComputedStyle(probe).color;
          probe.remove();
          return color;
        };
        return { ink: read('var(--ink)'), sheet: read('var(--sheet)') };
      });
      /** Page coordinates of everything in a row. */
      const rowBoxes = (part: string) =>
        page
          .locator(
            `${part} summary, ${part} summary h2, ${part} [data-fold-sub], ${part} .home-fold__plus`,
          )
          .evaluateAll((all) =>
            all.map((element) => {
              const { left, top, width, height } = element.getBoundingClientRect();
              // The "+" turns by 45° when open: its centre stays, its box grows.
              const turns = element.classList.contains('home-fold__plus');
              const box = turns
                ? [left + width / 2 + window.scrollX, top + height / 2 + window.scrollY]
                : [left + window.scrollX, top + window.scrollY, width, height];
              return box.map((value) => Math.round(value * 10) / 10);
            }),
          );

      for (const [part, title, sub] of PARTS) {
        const summary = page.locator(`${part} summary`);
        const line = summary.locator('[data-fold-sub]');
        await expect(summary.locator('h2')).toHaveText(title);
        // Closed: the half sentence stands under the heading, ink on the sheet.
        await expect(page.locator(`${part} .home-fold__body`)).toBeHidden();
        await expect(line).toBeVisible();
        await expect(line).toContainText(sub);
        // A working text: one "entwurf" mark per row, at the end of the half sentence.
        await expect(summary.locator('.draft-tag')).toHaveCount(1);
        await expect(line.locator('.draft-tag')).toHaveText('entwurf');
        await expect(line).toHaveCSS('color', colors.ink);
        await expect(line).toHaveCSS('font-size', phone ? '16px' : '20px');
        await expect(summary).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)');
        const heading = (await summary.locator('h2').boundingBox())!;
        const lineBox = (await line.boundingBox())!;
        expect(lineBox.y).toBeGreaterThanOrEqual(heading.y + heading.height);
        expect(lineBox.x).toBeCloseTo(heading.x, 0);
        const plus = (await summary.locator('.home-fold__plus').boundingBox())!;
        expect(lineBox.x + lineBox.width).toBeLessThanOrEqual(plus.x);
        const closed = await rowBoxes(part);

        // Open: the same row as a bar of ink, the half sentence in the sheet's tone.
        await summary.click();
        await expect(page.locator(`${part} .home-fold__body`)).toBeVisible();
        await expect(line).toBeVisible();
        await expect(summary).toHaveCSS('background-color', colors.ink);
        await expect(line).toHaveCSS('color', colors.sheet);
        await settleAnimations(page);
        expect(await rowBoxes(part)).toEqual(closed);

        // Closed again: as before.
        await summary.click();
        await expect(page.locator(`${part} .home-fold__body`)).toBeHidden();
        await expect(summary).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)');
        await expect(line).toHaveCSS('color', colors.ink);
        await settleAnimations(page);
        expect(await rowBoxes(part)).toEqual(closed);
      }
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
        ),
      ).toBe(0);
      // The half sentences stay AA, closed and with every part open.
      for (const [part] of PARTS) await page.locator(`${part} summary`).click();
      const results = await new AxeBuilder({ page }).include('.home-flour').analyze();
      expect(results.violations).toEqual([]);
    });
  }
});

// A touch device with the wide list: the eyes were stacked in the corner of
// their bread (the phone layout alone placed them at their names).
test.describe('what can I bake with my flour, on a touch tablet', () => {
  test.use({ viewport: { width: 820, height: 1180 }, hasTouch: true, isMobile: true });

  test('every eye stands at its own name, 44px to tap, none over another', async ({
    page,
  }, testInfo) => {
    test.skip(testInfo.project.name !== 'desktop', 'one project is enough');
    await page.goto(PAGE);
    await page.evaluate(() => document.fonts.ready);
    await page.locator('#mehl-vorrat summary').click();
    const eyes = page.locator('#mehl-vorrat .bread__eye');
    await expect(eyes).toHaveCount(15);
    const places = await eyes.evaluateAll((all) =>
      all.map((eye) => {
        const name = eye.closest('.bread__variant, .bread__head')!.querySelector('a')!;
        const box = eye.getBoundingClientRect();
        const link = name.getBoundingClientRect();
        return {
          box: [box.left, box.top, box.width, box.height],
          // Centre of the eye against the centre of its name (the title line of a head).
          offCentre: Math.abs(box.top + box.height / 2 - (link.top + link.height / 2)),
        };
      }),
    );
    for (const { box, offCentre } of places) {
      expect(box[2]).toBeGreaterThanOrEqual(44);
      expect(box[3]).toBeGreaterThanOrEqual(44);
      expect(offCentre).toBeLessThanOrEqual(1);
    }
    for (const [index, { box: a }] of places.entries())
      for (const { box: b } of places.slice(index + 1)) {
        const apart =
          a[0] + a[2] <= b[0] || b[0] + b[2] <= a[0] || a[1] + a[3] <= b[1] || b[1] + b[3] <= a[1];
        expect(apart).toBe(true);
      }
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      ),
    ).toBe(0);
  });
});

test.describe('what can I bake with my flour, without JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('every bread and name stands there as a link; the bags are a plain drawing', async ({
    page,
  }) => {
    await page.goto(PAGE);
    await page.locator('#mehl-vorrat summary').click();
    const root = page.locator('#mehl-vorrat [data-flour-finder]');
    await expect(root.locator('[data-bread]')).toHaveCount(7);
    await expect(root.locator('[data-needs] a')).toHaveCount(15);
    for (const link of await root.locator('[data-needs] a').all()) await expect(link).toBeVisible();
    // Nothing to choose and no "ich habe zu hause" where nothing answers; no dead eye.
    await expect(root.locator('input:enabled')).toHaveCount(0);
    await expect(root.locator('legend')).toBeHidden();
    await expect(root.locator('.bread__eye:visible')).toHaveCount(0);
    // The labels carry soft breaks (zero-width space, soft hyphen) for the narrow field.
    const labels = await root
      .locator('.bag__name')
      .evaluateAll((all) => all.map((label) => label.textContent!.replace(/[\u200b\u00ad]/g, '')));
    expect(labels).toEqual([
      'T55/T65/550 S-Fit',
      '1050',
      'Weizenvollkorn',
      'Dinkelvollkorn',
      'Roggenvollkorn',
    ]);
    // No state without the script: no bread greyed, no bag chosen.
    await expect(root.locator('[data-state]')).toHaveCount(0);
    for (const drawing of await root.locator('.bread__stage svg').all())
      await expect(drawing).toHaveCSS('opacity', '1');
  });
});
