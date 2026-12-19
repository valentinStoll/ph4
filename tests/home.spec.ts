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

// "Was kann ich mit meinem Mehl backen?" (Einbau part 2, point E): its own
// fold under the overview; replaces the flour matrix of ideas round I-06.
test.describe('what can I bake with my flour', () => {
  const SECTION = '#mehl-vorrat';
  const AA_TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'];
  const isPhone = (projectName: string) => projectName.startsWith('mobile');

  const openSection = async (page: Page) => {
    await page.goto(PAGE);
    await page.evaluate(() => document.fonts.ready);
    await page.locator(`${SECTION} summary`).click();
    await expect(page.locator(`${SECTION} [data-pantry-row]`).first()).toBeVisible();
  };

  /** Name → state, status text and what the bar says, per variant row. */
  const rows = (page: Page) =>
    page.locator(`${SECTION} [data-pantry-row]`).evaluateAll((all) =>
      all.map((row) => ({
        name: row.querySelector('[data-pantry-link]')!.textContent!.trim(),
        href: row.querySelector('[data-pantry-link]')!.getAttribute('href'),
        state: (row as HTMLElement).dataset.state,
        status: row.querySelector('[data-pantry-status]')!.textContent!.trim(),
        spoken: row.querySelector('.visually-hidden')!.textContent!.trim(),
        marks: [...row.querySelectorAll('[data-mark]')].map((mark) =>
          mark.textContent!.replace(/\s+/g, ' ').trim(),
        ),
      })),
    );

  test('every variant with its mix from the recipes, grouped by bread, names lead to the variant', async ({
    page,
  }) => {
    await openSection(page);
    await expect(page.locator(`${SECTION} summary h2`)).toHaveText(
      'Was kann ich mit meinem Mehl backen?',
    );
    await expect(page.locator(`${SECTION} summary .draft-tag`)).toHaveText('entwurf');
    // The matrix is gone.
    await expect(page.locator('.flour-matrix, [data-flour-matrix]')).toHaveCount(0);

    await expect(page.locator(`${SECTION} [data-pantry-card] .menu-card__title`)).toHaveText([
      'Weizenbrot',
      'Vollkornbrot',
      'Roggenmischbrot',
      'Toast',
      'Saatenbrot, Focaccia, Ciabatta',
    ]);
    const all = await rows(page);
    // The unpublished baguette has no row.
    expect(all.map((row) => [row.name, row.href!.replace(PAGE, '/'), row.spoken])).toEqual([
      [
        'Pain de Campagne',
        '/rezepte/br-01-weizenbrot/?variante=malzig',
        'Mehlmischung: 100 % T55/T65/550 S-Fit',
      ],
      [
        'Weißbrot',
        '/rezepte/br-01-weizenbrot/?variante=mild',
        'Mehlmischung: 100 % T55/T65/550 S-Fit',
      ],
      // The default variant: no `?variante=` (P-08).
      ['Landbrot', '/rezepte/br-01-weizenbrot/', 'Mehlmischung: 50 % T55/T65/550 S-Fit, 50 % 1050'],
      [
        'Hell mit Weizen',
        '/rezepte/br-02-vollkornbrot/?variante=mild-weizen',
        'Mehlmischung: 50 % T55/T65/550 S-Fit, 50 % Weizenvollkorn',
      ],
      [
        'Hell mit Weizen + Dinkel',
        '/rezepte/br-02-vollkornbrot/?variante=mild-weizen-dinkel',
        'Mehlmischung: 49 % T55/T65/550 S-Fit, 28 % Weizenvollkorn, 23 % Dinkelvollkorn',
      ],
      [
        'Dunkel mit Weizen',
        '/rezepte/br-02-vollkornbrot/?variante=herzhaft-weizen',
        'Mehlmischung: 50 % 1050, 50 % Weizenvollkorn',
      ],
      [
        'Dunkel mit Weizen + Dinkel',
        '/rezepte/br-02-vollkornbrot/',
        'Mehlmischung: 49 % 1050, 28 % Weizenvollkorn, 23 % Dinkelvollkorn',
      ],
      [
        'Mischbrot',
        '/rezepte/br-03-roggenmischbrot/',
        'Mehlmischung: 80 % T55/T65/550 S-Fit, 20 % Roggenvollkorn',
      ],
      [
        'Bauernbrot',
        '/rezepte/br-03-roggenmischbrot/?variante=herzhaft',
        'Mehlmischung: 80 % 1050, 20 % Roggenvollkorn',
      ],
      ['Buttertoast', '/rezepte/br-05-sauerteig-toast/', 'Mehlmischung: 100 % T55/T65/550 S-Fit'],
      [
        'Dinkelvollkorn',
        '/rezepte/br-05-sauerteig-toast/?variante=dinkelvollkorn',
        'Mehlmischung: 66 % T55/T65/550 S-Fit, 34 % Dinkelvollkorn',
      ],
      [
        'Weizenvollkorn',
        '/rezepte/br-05-sauerteig-toast/?variante=weizenvollkorn',
        'Mehlmischung: 66 % T55/T65/550 S-Fit, 34 % Weizenvollkorn',
      ],
      [
        'Saatenbrot',
        '/rezepte/br-04-saatenbrot/',
        'Mehlmischung: 83 % T55/T65/550 S-Fit, 17 % Weizenvollkorn',
      ],
      ['Focaccia', '/rezepte/br-06-focaccia/', 'Mehlmischung: 100 % T55/T65/550 S-Fit'],
      ['Ciabatta', '/rezepte/br-07-ciabatta/', 'Mehlmischung: 100 % T55/T65/550 S-Fit'],
    ]);
    // The starter is no flour of the mix (Valentin, 2026-12-19): no part, no word.
    await expect(page.locator(`${SECTION} [data-part="starter"]`)).toHaveCount(0);
    expect(all.some((row) => /starter/i.test(row.spoken))).toBe(false);
    for (const row of all) {
      // Whole percent that add up to 100; the bar shows what the text says.
      const shares = [...row.spoken.matchAll(/(\d+) %/g)].map((match) => Number(match[1]));
      expect(shares.reduce((sum, share) => sum + share, 0)).toBe(100);
      expect(row.marks).toEqual(shares.map((share) => `${share} %`));
    }

    // The parts of a bar are as wide as their shares; every number fits its bar.
    const bars = await page.locator(`${SECTION} [data-pantry-row]`).evaluateAll((all) =>
      all.map((row) => {
        const bar = row.querySelector('[data-pantry-bar]')!.getBoundingClientRect();
        const parts = [...row.querySelectorAll('[data-part]')].map(
          (part) => part.getBoundingClientRect().width / bar.width,
        );
        const numbers = [...row.querySelectorAll('.flour-pantry__percent')].map((number) =>
          number.getBoundingClientRect(),
        );
        return {
          parts,
          inside: numbers.every(
            (number) => number.left >= bar.left - 0.5 && number.right <= bar.right + 0.5,
          ),
          apart: numbers.every(
            (number, index) => index === 0 || number.left >= numbers[index - 1].right + 2,
          ),
        };
      }),
    );
    bars.forEach((bar, index) => {
      const shares = [...all[index].spoken.matchAll(/(\d+) %/g)].map((match) => Number(match[1]));
      bar.parts.forEach((part, at) =>
        expect(Math.abs(part - shares[at] / 100)).toBeLessThan(0.012),
      );
      expect(bar.inside).toBe(true);
      expect(bar.apart).toBe(true);
    });

    await page.locator(`${SECTION} [data-pantry-link]`).nth(1).click();
    await page.waitForURL((url) => url.search === '?variante=mild');
    // The parts list of that variant is the chosen one (on the phone it lies in the sheet).
    await expect(page.locator('.parts-list__table[data-variant="mild"]').first()).toHaveJSProperty(
      'hidden',
      false,
    );
  });

  test('choosing flours: what works says so, the rest steps back and names what is missing', async ({
    page,
  }, testInfo) => {
    await openSection(page);
    const root = page.locator(`${SECTION} [data-flour-pantry]`);
    await expect(root).toHaveAttribute('data-enhanced', '');
    const flours = root.getByRole('checkbox');
    await expect(flours).toHaveCount(5);
    await expect(root.getByRole('group', { name: 'ich habe zu hause' })).toBeVisible();
    // The light flour is ticked when the page loads (Valentin, 2026-12-19), the others are not.
    const light = root.getByRole('checkbox', { name: 'T55/T65/550 S-Fit', exact: true });
    await expect(light).toBeChecked();
    for (const name of ['1050', 'Weizenvollkorn', 'Dinkelvollkorn', 'Roggenvollkorn'])
      await expect(root.getByRole('checkbox', { name, exact: true })).not.toBeChecked();
    const chosen = await root.locator('[data-pantry-card]').first().boundingBox();
    // A tap on the name unticks the box (a real label). Nothing chosen: no status, nothing stepped back.
    await root.locator('label', { hasText: 'T55/T65/550 S-Fit' }).click();
    await expect(light).not.toBeChecked();
    expect((await rows(page)).every((row) => row.state === 'open' && row.status === '')).toBe(true);
    await expect(root.locator('[data-pantry-summary]')).toHaveText('');

    const before = await root.locator('[data-pantry-card]').first().boundingBox();
    expect(before).toEqual(chosen);
    await root.locator('label', { hasText: 'T55/T65/550 S-Fit' }).click();
    await expect(light).toBeChecked();
    let now = await rows(page);
    const statusOf = (name: string) => now.find((row) => row.name === name)!;
    expect(statusOf('Weißbrot')).toMatchObject({ state: 'works', status: 'kann ich backen' });
    expect(statusOf('Landbrot')).toMatchObject({ state: 'missing', status: 'fehlt: 1050' });
    expect(statusOf('Dunkel mit Weizen + Dinkel').status).toBe(
      'fehlt: 1050, Weizenvollkorn, Dinkelvollkorn',
    );
    expect(statusOf('Focaccia').state).toBe('works');
    const works = now.filter((row) => row.state === 'works').length;
    await expect(root.locator('[role="status"]')).toHaveText(`kann ich backen: ${works} von 15`);
    // Nothing moved: the lines had their place from the start.
    expect(await root.locator('[data-pantry-card]').first().boundingBox()).toEqual(before);

    // By keyboard: the box takes the focus, the frame goes around the flour.
    const second = root.getByRole('checkbox', { name: '1050' });
    await second.focus();
    await page.keyboard.press('Tab');
    await page.keyboard.press('Shift+Tab');
    await page.keyboard.press('Space');
    await expect(second).toBeChecked();
    if (!isPhone(testInfo.project.name)) {
      const outline = await second.evaluate(
        (input) => getComputedStyle(input.closest('label')!).outlineStyle,
      );
      expect(outline).toBe('solid');
    }
    now = await rows(page);
    expect(statusOf('Landbrot')).toMatchObject({ state: 'works', status: 'kann ich backen' });

    // Not colour alone: text says it, and the texts of a row that stepped back stay AA.
    const results = await new AxeBuilder({ page }).include(SECTION).withTags(AA_TAGS).analyze();
    expect(results.violations).toEqual([]);
    const muted = root.locator('[data-state="missing"]').first();
    await expect(muted.locator('[data-pantry-bar]')).toHaveCSS('opacity', '0.3');
    await expect(muted.locator('[data-pantry-link]')).toHaveCSS('opacity', '1');
    await expect(muted.locator('[data-pantry-link]')).toHaveCSS('color', 'rgb(74, 72, 69)');

    // Unticking everything brings the calm list back.
    await root.locator('label', { hasText: 'T55/T65/550 S-Fit' }).click();
    await second.uncheck();
    expect((await rows(page)).every((row) => row.state === 'open' && row.status === '')).toBe(true);

    // Tap targets on the phone.
    if (isPhone(testInfo.project.name)) {
      for (const label of await root.locator('label').all())
        expect((await label.boundingBox())!.height).toBeGreaterThanOrEqual(44);
    }
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      ),
    ).toBe(0);
  });

  test('the flours are the key of the bars: each fill differs, in the language of the schedule', async ({
    page,
  }) => {
    await openSection(page);
    const fills = await page.locator(`${SECTION} .flour-pantry__swatch`).evaluateAll((all) =>
      all.map((swatch) => {
        const style = getComputedStyle(swatch);
        return `${style.backgroundImage} ${style.backgroundColor}`;
      }),
    );
    // Five flours, no starter (Valentin, 2026-12-19).
    expect(fills).toHaveLength(5);
    expect(new Set(fills).size).toBe(5);
    expect(fills[1]).toContain('dither-light.png');
    expect(fills[2]).toContain('dither-mid.png');
    // A part of a bar carries the fill of its flour in the key.
    const sameFill = await page
      .locator(`${SECTION} [data-pantry-row]`)
      .first()
      .evaluate((row) => {
        const fillOf = (element: Element) => getComputedStyle(element).backgroundImage;
        const key = document.querySelector('#mehl-vorrat .flour-pantry__swatch.flour-fill--hell')!;
        return fillOf(row.querySelector('[data-part="hell"]')!) === fillOf(key);
      });
    expect(sameFill).toBe(true);
    await expect(page.locator(`${SECTION} .flour-pantry__flours`)).not.toContainText(/starter/i);
  });
});

test.describe('what can I bake with my flour, without JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('every variant and its mix stand there; the flours are a plain key', async ({ page }) => {
    await page.goto(PAGE);
    await page.locator('#mehl-vorrat summary').click();
    const root = page.locator('#mehl-vorrat [data-flour-pantry]');
    await expect(root.locator('[data-pantry-row]')).toHaveCount(15);
    for (const row of await root.locator('[data-pantry-row]').all()) {
      await expect(row.locator('[data-pantry-link]')).toBeVisible();
      await expect(row.locator('[data-pantry-bar]')).toBeVisible();
    }
    // No box to tick and no "ich habe zu hause" where nothing answers.
    await expect(root.locator('input:visible')).toHaveCount(0);
    await expect(root.locator('legend')).toBeHidden();
    await expect(root.locator('.flour-pantry__flour-name')).toHaveText([
      'T55/T65/550 S-Fit',
      '1050',
      'Weizenvollkorn',
      'Dinkelvollkorn',
      'Roggenvollkorn',
    ]);
    // The preselection needs the script: without it no flour looks chosen and no row steps back.
    await expect(root.locator('.flour-pantry__flour').first()).toHaveCSS(
      'background-color',
      'rgba(0, 0, 0, 0)',
    );
    await expect(root.locator('[data-pantry-bar]').nth(2)).toHaveCSS('opacity', '1');
  });
});
