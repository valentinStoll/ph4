import AxeBuilder from '@axe-core/playwright';
import { readFileSync } from 'node:fs';
import type { Page } from '@playwright/test';
import { test, expect } from './fixtures';
import { basePath } from '../scripts/serve-dist.mjs';
import { builtRecipeIds } from '../scripts/recipe-sources.mjs';
import YAML from 'yaml';
import { BASKET_HINTS, LOAF_YIELDS } from '../src/lib/scaling';
import { glueHyphens } from '../src/lib/typography';
import { settleAnimations } from './helpers';

// Recipe page (task 3.2): BR-01 in detail, smoke checks for every recipe.
const RECIPES_DIR = 'src/content/recipes';
const RECIPE_IDS = builtRecipeIds();
const recipePath = (id: string) => `${basePath()}rezepte/${id}/`;
const BR01 = 'br-01-weizenbrot';
/** BR-05 is the recipe with two flour variants. */
const BR05 = 'br-05-sauerteig-toast';

interface Ingredient {
  amount: number;
  unit: string;
  name: string;
}

/** The Schriftfeld is the hang tag (tests/objektkarte.spec.ts): the copy of it that shows. */
const SHOWN_CARD = '.object-tag:visible .title-block';

/** Ingredients per variant id, read from the recipe frontmatter (flow-map lines). */
function ingredientsByVariant(id: string): Map<string, Ingredient[]> {
  const source = readFileSync(`${RECIPES_DIR}/${id}.md`, 'utf8');
  const data = YAML.parse(source.split(/^---$/m)[1]);
  return new Map(
    data.variants.map((variant: { id: string; ingredients: Ingredient[] }) => [
      variant.id,
      variant.ingredients,
    ]),
  );
}

/**
 * Ingredients of the preselected variant (Valentin, 2026-12-20): the first of
 * the toggle bar, with two rows (BR-02) the one of the first option per axis.
 */
function defaultIngredients(id: string): Ingredient[] {
  const data = YAML.parse(readFileSync(`${RECIPES_DIR}/${id}.md`, 'utf8').split(/^---$/m)[1]);
  type Axis = { id: string; options: { id: string }[] };
  type Variant = { axes?: Record<string, string>; ingredients: Ingredient[] };
  const axes: Axis[] | undefined = data.variantAxes;
  const variant =
    (axes &&
      data.variants.find((candidate: Variant) =>
        axes.every((axis) => candidate.axes?.[axis.id] === axis.options[0].id),
      )) ??
    data.variants[0];
  return variant.ingredients;
}

/** Expected display: grams rounded half up, German decimal comma otherwise. */
function expectedAmount({ amount, unit }: Ingredient, factor: number): string {
  const exact = amount * factor;
  const scaled =
    unit === 'g' || unit === 'ml'
      ? exact < 20
        ? Math.round(exact * 2) / 2
        : Math.round(exact)
      : Math.round(exact * 10) / 10;
  return `${String(scaled).replace('.', ',')} ${unit}`;
}

const partsRows = (page: Page) =>
  page.locator('.recipe-aside .parts-list__table:not([hidden]) tbody tr');

/** The amounts the cells stand for (while the counter rolls: the new value). */
async function visibleAmounts(page: Page): Promise<string[]> {
  return partsRows(page)
    .locator('.parts-list__amount')
    .evaluateAll((cells) =>
      cells.map((cell) => (cell.querySelector('.counter__value') ?? cell).textContent ?? ''),
    );
}

async function openPage(page: Page, id: string) {
  await page.goto(recipePath(id));
  await page.evaluate(() => document.fonts.ready);
}

/** Marks the window; a reload or navigation drops the marker. */
async function markWindow(page: Page) {
  await page.evaluate(() => ((window as unknown as { __recipeMarker: number }).__recipeMarker = 1));
}

async function expectSameDocument(page: Page, url: string) {
  // Review round (P-08): a choice writes ?variante/plan/menge into the address
  // via history.replaceState, so compare the path only; the marker proves no reload.
  const pathOf = (href: string) => href.split(/[?#]/)[0];
  expect(pathOf(page.url())).toBe(pathOf(url));
  expect(
    await page.evaluate(() => (window as unknown as { __recipeMarker?: number }).__recipeMarker),
  ).toBe(1);
}

test('BR-05 offers both plans (same day first) and shows the duration in the hero meta', async ({
  page,
}) => {
  await openPage(page, BR05);
  // Valentin's text pass (2026-12-22): BR-05 an einem Tag ca. 11 h.
  await expect(page.locator('.page-hero__meta > span:not([hidden])')).toHaveText('ca. 11 h');
  await expect(page.getByRole('group', { name: 'plan' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Über Nacht' })).toHaveCount(1);
});

test.describe('BR-01', () => {
  test.beforeEach(async ({ page }) => openPage(page, BR01));

  test('hero, SEO and order of sections', async ({ page }) => {
    await expect(page).toHaveTitle('Weizenbrot · pH4');
    await expect(page.locator('h1')).toHaveText('Weizenbrot');
    await expect(page.locator('.page-hero__code')).toHaveText('BR-01');
    // Valentin's text pass (2026-12-22): BR-01 über nacht ca. 23 h, an einem Tag ca. 11 h.
    await expect(page.locator('.page-hero__meta > span:not([hidden])')).toHaveText('ca. 23 h');
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
      'content',
      new RegExp(`/og/${BR01}\\.jpg$`),
    );
    await expect(page.locator('meta[name="description"]')).toHaveAttribute(
      'content',
      'Krachende Kruste, offene Krume und gerade so viel Säure, dass man es merkt.',
    );
    await expect(page.locator('a', { hasText: 'PDF laden' })).toHaveAttribute(
      'href',
      `${basePath()}pdf/${BR01}.pdf`,
    );
    // Valentin, 2026-12-20: the first variant of the toggle bar is preselected,
    // Pain de Campagne, which has no photo yet ("foto folgt"). N4-02 (Valentin,
    // 2026-12-22): its place shows the dimension sheet, with the "foto folgt" tag.
    await expect(page.locator('.recipe-hero__photo .loaf-sheet:visible')).toHaveCount(1);
    await expect(page.locator('.recipe-hero__photo .loaf-sheet:visible')).toContainText(
      'foto folgt',
    );
    await expect(page.locator('img.recipe-hero__img[data-variant="herzhaft"]')).toHaveAttribute(
      'loading',
      'lazy',
    );
    // Landbrot and (2026-12-20) Weißbrot have a hero photo, one AVIF source each.
    await expect(page.locator('.page-hero source[type="image/avif"]')).toHaveCount(2);
    // Valentin, 2026-12-19: the loaf measures stand on every loaf bread's page.
    await expect(page.locator('[data-dimension-label]')).toHaveText(
      'ca. 25 × 20 cm, höhe ca. 10 cm',
    );
    await expect(
      page.locator('.recipe-aside__crumb[data-variant="herzhaft"] img.detail-photo__img'),
    ).toHaveAttribute('loading', 'lazy');

    const headings = await page.locator('main h2:not(dialog h2)').allTextContents();
    expect(headings.map((text) => text.trim())).toEqual([
      'Stückliste',
      'Arbeitsplan',
      'Beispiel-Zeitplan',
      'Rezept zum Mitnehmen',
    ]);
  });

  test('parts list, title block and work plan show the content data', async ({ page }) => {
    const ingredients = defaultIngredients(BR01);
    await expect(partsRows(page)).toHaveCount(ingredients.length);
    expect(await visibleAmounts(page)).toEqual(ingredients.map((i) => expectedAmount(i, 1)));
    await expect(page.locator('.recipe-aside .parts-list__foot')).toContainText(
      'gärkorb rund ø 22 cm',
    );
    await expect(page.locator(SHOWN_CARD)).toContainText(/stand\s*\d{2}\/\d{4}/);

    const workPlan = page.locator('.work-plan__table:not([hidden])');
    await expect(workPlan.locator('.work-plan__number').first()).toHaveText('010');
    // Mittags has four consecutive steps: one row header spanning all. The
    // Stockgare starts 13:45, so it is Mittags too (Valentin, 2026-12-23,
    // answer 19: Mittags from 12:00, Nachmittags from 14:00).
    await expect(workPlan.locator('.work-plan__phase', { hasText: /^Mittags$/ })).toHaveAttribute(
      'rowspan',
      '4',
    );
    // Margin notes (round 5, blocks 18/19): one per step note of the default plan.
    const data = YAML.parse(readFileSync(`${RECIPES_DIR}/${BR01}.md`, 'utf8').split(/^---$/m)[1]);
    const noteCount = data.plans[0].steps.filter((step: { note?: string }) => step.note).length;
    expect(noteCount).toBeGreaterThan(0);
    await expect(workPlan.locator('.work-plan__note')).toHaveCount(noteCount);
    await expect(page.locator('.work-plan__closing')).toHaveText(
      'Geh nach dem Teig, nicht nach der Uhr.',
    );
  });

  test('plan toggle swaps meta, steps, title block and schedule without reload', async ({
    page,
  }) => {
    const url = page.url();
    await markWindow(page);
    const overnight = page.getByRole('button', { name: 'Über Nacht' });
    const oneDay = page.getByRole('button', { name: 'An einem Tag' });
    await expect(overnight).toHaveAttribute('aria-pressed', 'true');
    await expect(page.locator('[data-schedule][data-plan="nacht"]')).toBeVisible();

    await oneDay.click();
    await expect(oneDay).toHaveAttribute('aria-pressed', 'true');
    await expect(overnight).toHaveAttribute('aria-pressed', 'false');
    await expect(page.locator('.page-hero__meta > span:not([hidden])')).toHaveText('ca. 11 h');
    await expect(page.locator('.work-plan__table[data-plan="tag"]')).toBeVisible();
    await expect(page.locator('.work-plan__table[data-plan="nacht"]')).toBeHidden();
    await expect(page.locator('[data-schedule][data-plan="tag"]')).toBeVisible();
    await expect(page.locator('[data-schedule][data-plan="nacht"]')).toBeHidden();
    await expect(page.locator(SHOWN_CARD)).toContainText('ca. 11 h');
    // Amounts do not depend on the plan.
    const ingredients = defaultIngredients(BR01);
    expect(await visibleAmounts(page)).toEqual(ingredients.map((i) => expectedAmount(i, 1)));

    await overnight.click();
    await expect(page.locator('.work-plan__table[data-plan="nacht"]')).toBeVisible();
    await expectSameDocument(page, url);
  });

  test('andere menge scales all amounts (0.5×, 1.5×, 2×) with a bake-time estimate', async ({
    page,
  }, testInfo) => {
    // On mobile the list lives in the bottom sheet (tests/parts-sheet.spec.ts).
    test.skip(testInfo.project.name.startsWith('mobile'), 'desktop and laptop only');
    const url = page.url();
    await markWindow(page);
    const ingredients = defaultIngredients(BR01);
    const toggle = page.getByRole('button', { name: 'andere menge' });
    await expect(page.locator('.recipe-aside [data-scale-panel]')).toBeHidden();
    await toggle.click();
    await expect(toggle).toHaveAttribute('aria-expanded', 'true');
    await expect(page.locator('.recipe-aside [data-scale-panel]')).toBeVisible();

    for (const [label, factor] of [
      ['0,5×', 0.5],
      ['0,75×', 0.75],
      ['1,5×', 1.5],
      ['2×', 2],
      ['1×', 1],
    ] as const) {
      await page.getByRole('button', { name: label, exact: true }).click();
      await expect(page.getByRole('button', { name: label, exact: true })).toHaveAttribute(
        'aria-pressed',
        'true',
      );
      expect(await visibleAmounts(page)).toEqual(ingredients.map((i) => expectedAmount(i, factor)));
      // C11: the bake-time hint sits right after the bake step text, not in the Stückliste.
      await expect(page.locator('.recipe-aside .parts-list__hint')).toHaveCount(0);
      const hint = page.locator('.work-plan__table:not([hidden]) [data-factor-hint]');
      await expect(hint).toHaveCount(1);
      if (factor === 1) {
        await expect(hint).toBeHidden();
      } else if (factor === 2) {
        // Valentin, 2026-12-23 (baker check 2, question 3): two loaves, each as at 1×.
        await expect(hint).toHaveText(
          'backzeit pro laib wie bei 1×. der zweite laib wartet im kühlschrank.',
        );
      } else {
        await expect(hint).toContainText('schätzung');
        // Go-live: the hint is an unconfirmed estimate, shown without its TODO marker.
        await expect(hint).not.toContainText('TODO');
        // B-059, B-103 (round 12: comma): "schätzung" never wraps alone.
        expect(await hint.innerText()).toMatch(/\S,\u00A0schätzung$/);
      }
      // B-006: yield and basket follow the factor.
      // Round 6, block 37: loaf breads name the size.
      const yieldText = LOAF_YIELDS[factor];
      await expect(page.locator('.recipe-aside .parts-list__yield')).toHaveText(yieldText);
      // Valentin round 7: the basket line names the basket per factor.
      const basketText = factor === 1 ? 'gärkorb rund ø 22 cm' : BASKET_HINTS[factor];
      await expect(page.locator('.recipe-aside .parts-list__foot span').first()).toHaveText(
        basketText,
      );
    }
    // Spot checks of the half-up rounding (Landbrot): 375 × 0.5 = 187.5 → 188, 285 × 1.5 = 427.5 → 428.
    await page.locator('[data-recipe-option="variant"]', { hasText: 'Landbrot' }).click();
    await page.getByRole('button', { name: '0,5×', exact: true }).click();
    expect(await visibleAmounts(page)).toContain('188 g');
    // Small amounts keep half grams: salt 11 g × 0.5 = 5.5 g.
    expect(await visibleAmounts(page)).toContain('5,5 g');
    await page.getByRole('button', { name: '1,5×', exact: true }).click();
    expect(await visibleAmounts(page)).toContain('428 g');
    await expect(page.locator('.work-plan__table:not([hidden]) [data-factor-hint]')).toContainText(
      'länger',
    );
    await expectSameDocument(page, url);
  });

  test('no FAQ of its own, the lessons link leads to the home FAQ', async ({ page }) => {
    await expect(page.locator('.recipe-faq, .faq-item')).toHaveCount(0);
    const link = page.locator('.lessons-link:visible');
    await expect(link).toHaveCount(1);
    await expect(link).toHaveAttribute('href', `${basePath()}#gelernt`);
  });

  test('desktop: the aside stays in view while the work plan scrolls', async ({
    page,
  }, testInfo) => {
    test.skip(testInfo.project.name.startsWith('mobile'), 'desktop and laptop only');
    const aside = page.locator('.recipe-aside');
    await expect(aside).toHaveCSS('position', 'sticky');
    // Placeholder steps are shorter than the aside: lengthen the work plan
    // column so there is room to stick.
    await page.locator('.recipe-work').evaluate((work) => (work.style.minHeight = '3600px'));
    const start = (await aside.boundingBox())!;
    for (const offset of [400, 1200, 2000]) {
      await page.evaluate((y) => window.scrollTo(0, y), start.y + offset);
      await expect.poll(async () => Math.round((await aside.boundingBox())!.y)).toBe(24);
    }
  });
});

test('BR-05: flour toggle swaps the parts list and keeps the scale factor', async ({
  page,
}, testInfo) => {
  // On mobile the list lives in the bottom sheet (tests/parts-sheet.spec.ts).
  test.skip(testInfo.project.name.startsWith('mobile'), 'desktop and laptop only');
  await openPage(page, BR05);
  const url = page.url();
  await markWindow(page);
  const variants = ingredientsByVariant(BR05);
  const [standard, wholegrain] = [...variants.values()];
  expect(variants.size).toBe(3);

  await page.getByRole('button', { name: 'andere menge' }).click();
  await page.getByRole('button', { name: '1,5×', exact: true }).click();
  expect(await visibleAmounts(page)).toEqual(standard.map((i) => expectedAmount(i, 1.5)));

  await page.getByRole('button', { name: 'Dinkelvollkorn' }).click();
  await expect(page.getByRole('button', { name: 'Dinkelvollkorn' })).toHaveAttribute(
    'aria-pressed',
    'true',
  );
  expect(await visibleAmounts(page)).toEqual(wholegrain.map((i) => expectedAmount(i, 1.5)));
  // Round 5, block 13: the starter row also carries the "ST-00 →" tag.
  await expect(partsRows(page).locator('.parts-list__name')).toHaveText(
    // Design round M-15: names carry a word joiner after a hyphen ("S-Fit" stays whole).
    wholegrain.map((i) => (i.name === 'Starter' ? /^Starter\s*ST-00\s*→$/ : glueHyphens(i.name))),
  );

  await page.getByRole('button', { name: /^Buttertoast/ }).click();
  expect(await visibleAmounts(page)).toEqual(standard.map((i) => expectedAmount(i, 1.5)));
  await expectSameDocument(page, url);
});

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('default variant and plan show, toggles stay hidden', async ({ page }) => {
    await page.goto(recipePath(BR05));
    await expect(page.locator('.recipe-toggles')).toBeHidden();
    await expect(page.locator('.recipe-aside [data-scale-toggle]')).toBeHidden();
    await expect(
      page.locator('.recipe-aside .parts-list__table[data-variant="standard"]'),
    ).toBeVisible();
    await expect(
      page.locator('.recipe-aside .parts-list__table[data-variant="dinkelvollkorn"]'),
    ).toBeHidden();
  });
});

for (const id of RECIPE_IDS) {
  test(`smoke ${id}: renders, no overflow, no axe violations`, async ({ page }, testInfo) => {
    await openPage(page, id);
    await expect(page.locator('h1')).toBeVisible();
    // Mobile shows the list in the bottom sheet instead of the aside.
    if (testInfo.project.name.startsWith('mobile')) {
      await expect(page.locator('[data-parts-bar]')).toBeVisible();
    } else {
      await expect(partsRows(page).first()).toBeVisible();
    }
    await expect(page.locator('.work-plan__table:not([hidden])')).toHaveCount(1);
    // Single-option groups are not rendered.
    const source = readFileSync(`${RECIPES_DIR}/${id}.md`, 'utf8');
    const planCount = (source.split('plans:')[1].match(/^\s+- id: /gm) ?? []).length;
    await expect(page.getByRole('group', { name: 'plan' })).toHaveCount(planCount > 1 ? 1 : 0);

    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow).toBeLessThanOrEqual(0);

    const results = await new AxeBuilder({ page }).analyze();
    expect(results.violations.map((violation) => violation.id)).toEqual([]);
  });
}

// Hydration and flour shares in the Schriftfeld (I-10, form C; Einbau 21;
// rule in src/lib/bakersFields.ts). Expected numbers worked out by hand from
// the grams: starter 1:1:1, its flour is whole wheat.
test.describe('hydration and flour shares', () => {
  /** Recipe → variant → field texts at 1×. */
  const EXPECTED: Record<string, Record<string, string[]>> = {
    'br-01-weizenbrot': {
      malzig: ['hydration 67 %'],
      mild: ['hydration 68 %'],
      herzhaft: ['hydration 69 %'],
    },
    'br-02-halbvollkornbrot': {
      standard: ['hydration 72 %', 'vollkorn ca. 55 %', 'davon dinkel ca. 20 %'],
      'herzhaft-weizen': ['hydration 73 %', 'vollkorn ca. 55 %'],
      'mild-weizen-dinkel': ['hydration 71 %', 'vollkorn ca. 55 %', 'davon dinkel ca. 20 %'],
      'mild-weizen': ['hydration 72 %', 'vollkorn ca. 55 %'],
    },
    'br-03-weizenroggenbrot': {
      mild: ['hydration 71 %', 'vollkorn ca. 28 %', 'davon roggen ca. 18 %'],
      herzhaft: ['hydration 72 %', 'vollkorn ca. 28 %', 'davon roggen ca. 18 %'],
    },
    'br-04-saatenbrot': {
      standard: ['hydration 70 %', 'vollkorn ca. 25 %', 'saaten ca. 8 %'],
    },
    'br-05-sauerteig-toast': {
      // Einbau 21: the toast also shows its butter share (50 g on 500 g flour).
      standard: ['hydration 62 %', 'butter ca. 10 %'],
      dinkelvollkorn: [
        'hydration 65 %',
        'vollkorn ca. 42 %',
        'davon dinkel ca. 30 %',
        'butter ca. 10 %',
      ],
      weizenvollkorn: ['hydration 65 %', 'vollkorn ca. 42 %', 'butter ca. 10 %'],
    },
    'br-06-focaccia': { standard: ['hydration 80 %'] },
    'br-07-ciabatta': { standard: ['hydration 82 %'] },
  };
  // Einbau 21 (Valentin): the fields are the second row of the Schriftfeld,
  // which is the hang tag since 2026-12-20: the copy of the tag that shows.
  const ASIDE = SHOWN_CARD;
  const LIST = '.recipe-aside .parts-list';
  const fieldsByVariant = (page: Page) =>
    page
      .locator(`${ASIDE} [data-bakers-fields]`)
      .evaluateAll((rows) =>
        Object.fromEntries(
          rows.map((row) => [
            (row as HTMLElement).dataset.variant,
            [...row.querySelectorAll('.bakers-fields__field')].map((field) =>
              [...field.children]
                .map((part) => part.textContent!.replace(/\s+/g, ' ').trim())
                .join(' '),
            ),
          ]),
        ),
      );

  for (const [id, variants] of Object.entries(EXPECTED)) {
    test(`${id}: fields of every variant, no empty field and no 0 %`, async ({ page }) => {
      await openPage(page, id);
      const fields = await fieldsByVariant(page);
      expect(fields).toEqual(variants);
      for (const texts of Object.values(fields) as string[][]) {
        for (const text of texts) expect(text).not.toMatch(/(^| )0 %|^\S+$/);
      }
      // One row shows: the one of the chosen variant, in the Schriftfeld only.
      await expect(page.locator(`${ASIDE} [data-bakers-fields]:not([hidden])`)).toHaveCount(1);
      await expect(page.locator('.parts-list [data-bakers-fields]')).toHaveCount(0);
      // The page holds the tag twice (at the heading, and its copy for narrow screens).
      await expect(page.locator('[data-bakers-fields]')).toHaveCount(
        2 * Object.keys(variants).length,
      );
      // The old bars are gone.
      await expect(page.locator('[data-bakers-scale], .bakers-line')).toHaveCount(0);
    });
  }

  test('the fields follow the variant and the amount', async ({ page }, testInfo) => {
    test.skip(testInfo.project.name.startsWith('mobile'), 'aside list: laptop layout');
    await openPage(page, 'br-02-halbvollkornbrot');
    const shown = () =>
      page
        .locator(`${ASIDE} [data-bakers-fields]:not([hidden]) .bakers-fields__field`)
        .evaluateAll((fields) =>
          fields.map((field) =>
            [...field.children]
              .map((part) => part.textContent!.replace(/\s+/g, ' ').trim())
              .join(' '),
          ),
        );
    // Valentin, 2026-12-20: BR-02 opens on the first button of each row, Hell + Weizen.
    expect(await shown()).toEqual(EXPECTED['br-02-halbvollkornbrot']['mild-weizen']);
    await page.goto(`${recipePath('br-02-halbvollkornbrot')}?variante=herzhaft-weizen`);
    expect(await shown()).toEqual(EXPECTED['br-02-halbvollkornbrot']['herzhaft-weizen']);

    // Every amount: computed from the grams shown at that amount (the variant with Dinkel).
    await page.goto(`${recipePath('br-02-halbvollkornbrot')}?variante=standard`);
    await page.locator(`${LIST} [data-scale-toggle]`).click();
    const factors = await page
      .locator(`${LIST} [data-recipe-option="factor"]`)
      .evaluateAll((buttons) => buttons.map((button) => (button as HTMLElement).dataset.value!));
    for (const factor of factors) {
      await page.locator(`${LIST} [data-recipe-option="factor"][data-value="${factor}"]`).click();
      const grams = await partsRows(page).evaluateAll((rows) =>
        Object.fromEntries(
          rows.map((row) => [
            // The soft hyphen before "vollkorn" (breakFlourCompounds) is typography only.
            row
              .querySelector('.parts-list__name')!
              .textContent!.replace(/\u00AD/g, '')
              .trim()
              .split(/\s+/)[0],
            parseFloat(row.querySelector('.parts-list__amount')!.textContent!.replace(',', '.')),
          ]),
        ),
      );
      const flour =
        grams.Weizenmehl + grams.Weizenvollkornmehl + grams.Dinkelvollkornmehl + grams.Starter / 2;
      const round = (share: number) => Math.round(share * 100);
      expect(await shown(), `at ${factor}×`).toEqual([
        `hydration ${round((grams.Wasser + grams.Starter / 2) / flour)} %`,
        `vollkorn ca. ${round((grams.Weizenvollkornmehl + grams.Dinkelvollkornmehl + grams.Starter / 2) / flour)} %`,
        `davon dinkel ca. ${round(grams.Dinkelvollkornmehl / flour)} %`,
      ]);
    }
  });

  test('second row of the Schriftfeld: under the object name, same type, nothing cut', async ({
    page,
  }, testInfo) => {
    const mobile = testInfo.project.name.startsWith('mobile');
    if (mobile) {
      // Phones show the small tag at the heading (N1, Valentin 2026-12-21:
      // "viel, viel kleiner"): the sheet number and the drawing, no second row.
      for (const id of ['br-02-halbvollkornbrot', 'br-05-sauerteig-toast']) {
        await page.goto(recipePath(id));
        await expect(page.locator(`${ASIDE} [data-bakers-fields]:visible`), id).toHaveCount(0);
        await expect(page.locator(`${ASIDE} .title-block__field:visible dt`), id).toHaveText([
          'blatt',
        ]);
      }
      return;
    }
    for (const id of ['br-02-halbvollkornbrot', 'br-05-sauerteig-toast']) {
      // Variants with three fields (BR-02 opens on Hell mit Weizen, two fields, since 2026-12-20).
      await page.goto(
        `${recipePath(id)}${id.startsWith('br-05') ? '?variante=dinkelvollkorn' : '?variante=standard'}`,
      );
      await page.evaluate(() => document.fonts.ready);
      // The tag hangs 3° askew and sways: laid flat, its cells are plain boxes.
      await page.addStyleTag({
        content:
          '.object-tag__card, .object-tag__pendulum, .object-tag__outline { rotate: none !important; animation: none !important; transition: none !important; }',
      });
      const row = page.locator(`${ASIDE} [data-bakers-fields]:not([hidden])`);
      const style = (locator: ReturnType<Page['locator']>) =>
        locator.evaluate((element) => {
          const computed = getComputedStyle(element);
          return [computed.fontFamily, computed.fontSize, computed.color];
        });
      // Label and value as the other fields of the Schriftfeld.
      const gridField = page
        .locator(`${ASIDE} .title-block__grid .title-block__field:visible`)
        .first();
      expect(await style(row.locator('dt').first())).toEqual(await style(gridField.locator('dt')));
      expect(await style(row.locator('dd').first())).toEqual(
        await style(gridField.locator('dd:visible')),
      );
      const geometry = await row.evaluate((element) => {
        const block = element.closest('.title-block')!;
        const box = (selector: string) => {
          const found = block.querySelector<HTMLElement>(selector);
          return found && found.getClientRects().length ? found.getBoundingClientRect() : null;
        };
        const blockBox = block.getBoundingClientRect();
        return {
          row: element.getBoundingClientRect(),
          head: box('.title-block__head'),
          grid: box('.title-block__grid')!,
          block: blockBox,
          cut: [...element.querySelectorAll<HTMLElement>('dt, dd')].filter((part) => {
            const partBox = part.getBoundingClientRect();
            return (
              partBox.left < blockBox.left ||
              partBox.right > blockBox.right ||
              part.scrollWidth > part.clientWidth
            );
          }).length,
          lines: new Set(
            [...element.querySelectorAll('.bakers-fields__field')].map((field) =>
              Math.round(field.getBoundingClientRect().top),
            ),
          ).size,
        };
      });
      expect(geometry.cut, id).toBe(0);
      // Two columns as the rest of the Schriftfeld (Valentin, 2026-12-20; the
      // grid itself: tests/objektkarte.spec.ts): three or four fields take two lines.
      expect(geometry.lines, id).toBe(2);
      // On the tag the card has no frame of its own; its sheet is 1px wider than the face.
      expect(Math.abs(geometry.row.width - (geometry.block.width + 1)), id).toBeLessThanOrEqual(1);
      // Second row: under the object name, above blatt and plan.
      expect(geometry.row.top, id).toBeGreaterThanOrEqual(geometry.head!.bottom - 0.5);
      expect(geometry.row.bottom, id).toBeLessThanOrEqual(geometry.grid.top + 1.5);
    }
  });
});

// Counter in the Stückliste (I-11 b): only the characters that change roll,
// and every digit keeps its place (src/lib/amountCell.ts, amountCounter.ts).
test.describe('amounts keep their place', () => {
  const ASIDE = '.recipe-aside .parts-list';
  const SHEET = '.parts-sheet .parts-list';
  const AMOUNTS = '.parts-list__table:not([hidden]) .parts-list__amount';
  const isMobile = (project: string) => project.startsWith('mobile');
  const isReduced = (project: string) => project.endsWith('-reduced');
  type List = ReturnType<Page['locator']>;

  /**
   * Opens a recipe on the Landbrot (the amounts below are its own; since
   * 2026-12-20 BR-01 opens on Pain de Campagne); phones open the sheet.
   * Returns the parts list in use.
   */
  async function openList(page: Page, id: string, query: string, mobile: boolean) {
    const params = ['variante=herzhaft', query.replace(/^\?/, '')].filter(Boolean).join('&');
    await page.goto(`${recipePath(id)}?${params}`);
    await page.evaluate(() => document.fonts.ready);
    if (mobile) {
      await page.locator('[data-parts-bar]').click();
      await settleAnimations(page);
    }
    return page.locator(mobile ? SHEET : ASIDE);
  }
  const amountTexts = (list: List) => list.locator(AMOUNTS).allTextContents();
  const chooseFactor = (list: List, factor: string) =>
    list.locator(`[data-recipe-option="factor"][data-value="${factor}"]`).click();
  /** Where everything stands: columns, and per row the right edge of the whole number. */
  const places = (list: List) =>
    list.locator('.parts-list__table:not([hidden]) tbody tr').evaluateAll((rows) =>
      rows.map((row) => {
        const round = (value: number) => Math.round(value * 100) / 100;
        const amount = row.querySelector('.parts-list__amount')!;
        const whole = amount.querySelector('.parts-list__amount-whole');
        const rest = amount.querySelector('.parts-list__amount-rest');
        return {
          pos: round(row.querySelector('.parts-list__pos')!.getBoundingClientRect().left),
          amountLeft: round(amount.getBoundingClientRect().left),
          amountWidth: round(amount.getBoundingClientRect().width),
          name: round(row.querySelector('.parts-list__name')!.getBoundingClientRect().left),
          // The comma or the unit starts here: the digits before it never move.
          wholeEnd: whole ? round(whole.getBoundingClientRect().right) : null,
          restWidth: rest ? round(rest.getBoundingClientRect().width) : null,
          height: round(row.getBoundingClientRect().height),
        };
      }),
    );
  /** Per amount cell: the value it stands for and the characters that move. */
  const movement = (list: List) =>
    list.locator(AMOUNTS).evaluateAll((cells) =>
      cells.map((cell) => ({
        value: cell.querySelector('.counter__value')?.textContent ?? cell.textContent,
        hidden: cell.querySelector('.counter__reel')?.getAttribute('aria-hidden') ?? null,
        pairs: [...cell.querySelectorAll<HTMLElement>('.counter__pair')].map((pair) => ({
          change: `${pair.children[0].textContent}→${pair.children[1].textContent}`,
          timing: pair.getAnimations().map((animation) => {
            const timing = animation.effect!.getComputedTiming();
            return `${timing.delay}+${timing.duration} ${getComputedStyle(pair).animationTimingFunction}`;
          })[0],
        })),
      })),
    );

  test('11 g → 16,5 g shifts nothing: the same places at every amount and flour', async ({
    page,
  }, testInfo) => {
    const mobile = isMobile(testInfo.project.name);
    const list = await openList(page, BR01, '?menge=2', mobile);
    const factors = await list
      .locator('[data-recipe-option="factor"]')
      .evaluateAll((buttons) => buttons.map((button) => (button as HTMLElement).dataset.value!));
    expect(factors).toContain('1.5');
    const seen: Record<string, Awaited<ReturnType<typeof places>>> = {};
    for (const factor of [...factors, '1']) {
      await chooseFactor(list, factor);
      await settleAnimations(page);
      seen[factor] = await places(list);
    }
    // Salt: 11 g at 1×, 16,5 g at 1,5×.
    await chooseFactor(list, '1.5');
    await settleAnimations(page);
    expect((await amountTexts(list)).at(-1)).toBe('16,5 g');
    for (const factor of factors) expect(seen[factor], `at ${factor}×`).toEqual(seen['1']);
    // All rows share one axis: the whole numbers end at the same place.
    expect(new Set(seen['1'].map((row) => row.wholeEnd)).size).toBe(1);
    expect(new Set(seen['1'].map((row) => row.restWidth)).size).toBe(1);

    // Another flour (other amounts, other number of rows): the columns stay.
    if (!mobile) {
      const before = await places(list);
      await page.locator('[data-recipe-option="variant"][data-value="mild"]').click();
      await settleAnimations(page);
      const after = await places(list);
      for (const key of ['pos', 'amountLeft', 'amountWidth', 'name', 'wholeEnd'] as const) {
        expect(new Set([...before, ...after].map((row) => row[key])).size, key).toBe(1);
      }
    }
  });

  test('tabular: every character of an amount is one mono cell wide', async ({
    page,
  }, testInfo) => {
    const list = await openList(page, BR01, '?menge=1.5', isMobile(testInfo.project.name));
    const widths = await list.locator(AMOUNTS).evaluateAll((cells) =>
      cells.map((cell) => {
        const range = document.createRange();
        const text = [...cell.querySelectorAll('span')].map((part) => part.firstChild!);
        return text.flatMap((node) =>
          [...node.textContent!].map((_, index) => {
            range.setStart(node, index);
            range.setEnd(node, index + 1);
            return Math.round(range.getBoundingClientRect().width * 100) / 100;
          }),
        );
      }),
    );
    // One width, up to the rounding of the layout (1/64 px steps).
    const all = widths.flat();
    expect(Math.max(...all) - Math.min(...all)).toBeLessThan(0.05);
  });

  test('reduced motion: the amounts change at once', async ({ page }, testInfo) => {
    test.skip(!isReduced(testInfo.project.name), 'reduced motion only');
    const list = await openList(page, BR01, '?menge=1.5', isMobile(testInfo.project.name));
    await chooseFactor(list, '2');
    await expect(list.locator('.counter')).toHaveCount(0);
    expect(await amountTexts(list)).toEqual(['580 g', '570 g', '750 g', '240 g', '22 g']);
  });

  test.describe('with movement', () => {
    test.beforeEach(({}, testInfo) =>
      test.skip(isReduced(testInfo.project.name), 'no movement under reduced motion'),
    );

    test('only the digits that change roll, from the right, and the cell keeps its box', async ({
      page,
    }, testInfo) => {
      const list = await openList(page, BR01, '', isMobile(testInfo.project.name));
      await list.locator('[data-scale-toggle]').click();
      const before = await places(list);
      await chooseFactor(list, '2');
      const moving = await movement(list);
      // The cell stands for the new value at once; the rolls are hidden from screen readers.
      expect(moving.map((cell) => cell.value)).toEqual([
        '580 g',
        '570 g',
        '750 g',
        '240 g',
        '22 g',
      ]);
      expect(moving.every((cell) => cell.hidden === 'true')).toBe(true);
      // 290 → 580: the 0 stands still; 9→8 first, then 2→5, 0.05 s later.
      expect(moving[0].pairs).toEqual([
        { change: '2→5', timing: '50+200 linear' },
        { change: '9→8', timing: '0+200 linear' },
      ]);
      // 11 → 22: both digits, in their places.
      expect(moving[4].pairs.map((pair) => pair.change)).toEqual(['1→2', '1→2']);
      // Nothing moved but the digits: every box as before, while rolling and after.
      const during = await list.locator(AMOUNTS).evaluateAll((cells) =>
        cells.map((cell) => {
          const box = cell.getBoundingClientRect();
          const reel = cell.querySelector('.counter__reel')!.getBoundingClientRect();
          const value = cell.querySelector('.counter__value')!.getBoundingClientRect();
          return [
            Math.round(box.left * 100) / 100,
            Math.round(box.width * 100) / 100,
            Math.abs(reel.left - value.left) < 0.1 && Math.abs(reel.width - value.width) < 0.1,
          ];
        }),
      );
      expect(during).toEqual(before.map((row) => [row.amountLeft, row.amountWidth, true]));
      await settleAnimations(page);
      await expect(list.locator('.counter')).toHaveCount(0);
      expect(await amountTexts(list)).toEqual(['580 g', '570 g', '750 g', '240 g', '22 g']);
      expect(await places(list)).toEqual(before);
    });

    test('a comma comes in beside the digits, which stay where they are', async ({
      page,
    }, testInfo) => {
      const list = await openList(page, BR01, '', isMobile(testInfo.project.name));
      await list.locator('[data-scale-toggle]').click();
      await chooseFactor(list, '1.5');
      const moving = await movement(list);
      // 11 → 16,5 g: the first 1 stands, 1→6, then ",5 g" takes the place of " g".
      expect(moving[4].value).toBe('16,5 g');
      expect(moving[4].pairs.map((pair) => pair.change)).toEqual(['1→6', ' →,', 'g→5', ' →g']);
      await settleAnimations(page);
      expect(await amountTexts(list)).toEqual(['435 g', '428 g', '563 g', '180 g', '16,5 g']);
    });

    test('a flour change leaves starter and salt still', async ({ page }, testInfo) => {
      const mobile = isMobile(testInfo.project.name);
      test.skip(mobile, 'the Mehl toggle is not reachable while the sheet is open');
      const list = await openList(page, BR01, '', mobile);
      // Landbrot → Weißbrot: 290 → 575 g flour, 375 → 370 g water, starter and salt as before.
      await page.locator('[data-recipe-option="variant"][data-value="mild"]').click();
      const moving = await movement(list);
      expect(moving.map((cell) => cell.value)).toEqual(['575 g', '370 g', '120 g', '11 g']);
      expect(moving.map((cell) => cell.pairs.map((pair) => pair.change))).toEqual([
        ['2→5', '9→7', '0→5'],
        ['5→0'],
        [],
        [],
      ]);
      await settleAnimations(page);
      expect(await amountTexts(list)).toEqual(['575 g', '370 g', '120 g', '11 g']);
    });
  });
});

// Valentin, 2026-12-19: "WEIZENVOLLKORN" was cut off in the toast's flour toggle on the phone.
test.describe('flour toggle: every name stands whole inside its button', () => {
  for (const id of RECIPE_IDS) {
    for (const width of [390, 375, 360]) {
      test(`${id} at ${width}px`, async ({ page }, testInfo) => {
        test.skip(testInfo.project.name !== 'mobile', 'phone widths, checked once');
        await page.setViewportSize({ width, height: 844 });
        await page.goto(recipePath(id));
        await page.evaluate(() => document.fonts.ready);
        const names = await page.locator('.recipe-toggles__name').evaluateAll((all) =>
          all
            .filter((name) => name.getClientRects().length > 0)
            .map((name) => {
              const box = name.getBoundingClientRect();
              const button = name.closest('button')!.getBoundingClientRect();
              const frame = name.closest('.recipe-toggles__segments')!.getBoundingClientRect();
              return {
                name: name.textContent,
                inButton: box.left >= button.left && box.right <= button.right,
                inFrame: box.right <= frame.right - 2,
                oneLine: box.height < 1.5 * parseFloat(getComputedStyle(name).fontSize),
              };
            }),
        );
        for (const name of names) {
          expect(name).toMatchObject({ inButton: true, inFrame: true, oneLine: true });
        }
        // Valentin, 2026-12-20: the Weizenbrot's toggle was 1px too wide at 360px. The
        // buttons end inside the frame, and only a group that would not fit is set tighter.
        const groups = await page.locator('.recipe-toggles__segments').evaluateAll((all) =>
          all
            .filter((segments) => segments.getClientRects().length > 0)
            .map((segments) => ({
              overflow: segments.scrollWidth - segments.clientWidth,
              padding: getComputedStyle(segments.querySelector('button')!).paddingLeft,
              flours: segments.querySelector('.recipe-toggles__flours') !== null,
            })),
        );
        for (const group of groups) expect(group.overflow).toBe(0);
        const usual = (group: { flours: boolean }) => (group.flours ? '10px' : '12px');
        const tight = id === BR05 || (id === BR01 && width < 375);
        for (const group of groups) expect(group.padding).toBe(tight ? '6px' : usual(group));
        if (id === BR01) {
          expect(names.map((name) => name.name)).toEqual([
            'Pain de Campagne',
            'Weißbrot',
            'Landbrot',
          ]);
          // The names keep the phone's size at every width.
          await expect(page.locator('.recipe-toggles__name').first()).toHaveCSS(
            'font-size',
            '17px',
          );
        }
        if (id === BR05) {
          expect(names.map((name) => name.name)).toEqual([
            'Buttertoast',
            'Dinkelvollkorn',
            'Weizenvollkorn',
          ]);
          // 390px keeps the phone's size; only narrower phones set the names smaller.
          if (width === 390)
            await expect(page.locator('.recipe-toggles__name').first()).toHaveCSS(
              'font-size',
              '17px',
            );
        }
      });
    }
  }
});
