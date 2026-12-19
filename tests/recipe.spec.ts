import AxeBuilder from '@axe-core/playwright';
import { readFileSync } from 'node:fs';
import type { Page } from '@playwright/test';
import { test, expect } from './fixtures';
import { basePath } from '../scripts/serve-dist.mjs';
import { builtRecipeIds } from '../scripts/recipe-sources.mjs';
import YAML from 'yaml';
import { BASKET_HINTS, LOAF_YIELDS } from '../src/lib/scaling';
import { glueHyphens } from '../src/lib/typography';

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

/** Ingredients of the preselected variant (`defaultVariant`, else the first). */
function defaultIngredients(id: string): Ingredient[] {
  const data = YAML.parse(readFileSync(`${RECIPES_DIR}/${id}.md`, 'utf8').split(/^---$/m)[1]);
  const variant =
    data.variants.find((candidate: { id: string }) => candidate.id === data.defaultVariant) ??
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

async function visibleAmounts(page: Page): Promise<string[]> {
  return partsRows(page).locator('.parts-list__amount').allTextContents();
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
  await expect(page.locator('.page-hero__meta > span:not([hidden])')).toHaveText('ca. 12 h');
  await expect(page.getByRole('group', { name: 'plan' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Über Nacht' })).toHaveCount(1);
});

test.describe('BR-01', () => {
  test.beforeEach(async ({ page }) => openPage(page, BR01));

  test('hero, SEO and order of sections', async ({ page }) => {
    await expect(page).toHaveTitle('Weizenbrot · pH4');
    await expect(page.locator('h1')).toHaveText('Weizenbrot');
    await expect(page.locator('.page-hero__code')).toHaveText('BR-01');
    await expect(page.locator('.page-hero__meta > span:not([hidden])')).toHaveText('ca. 24 h');
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
      'content',
      new RegExp(`/og/${BR01}\\.png$`),
    );
    await expect(page.locator('meta[name="description"]')).toHaveAttribute(
      'content',
      'Krachende Kruste, offene Krume und gerade so viel Säure, dass man es merkt.',
    );
    await expect(page.locator('a', { hasText: 'PDF laden' })).toHaveAttribute(
      'href',
      `${basePath()}pdf/${BR01}.pdf`,
    );
    // Round 7 answers: Landbrot, the variant with photos, is preselected.
    await expect(page.locator('.recipe-hero__photo .photo-placeholder:visible')).toHaveCount(0);
    await expect(page.locator('img.recipe-hero__img[data-variant="herzhaft"]')).toHaveAttribute(
      'loading',
      'eager',
    );
    await expect(page.locator('.page-hero source[type="image/avif"]')).toHaveCount(1);
    // B-110: BR-01's sizes are placeholders, shown as TODO and not as numbers.
    await expect(page.locator('[data-dimension-label]')).toHaveText('TODO(valentin): maße');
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
      'gärkorb rund ø 22 cm oder oval 25 × 15 cm',
    );
    await expect(page.locator('.title-block')).toContainText(/stand\s*\d{2}\/\d{4}/);

    const workPlan = page.locator('.work-plan__table:not([hidden])');
    await expect(workPlan.locator('.work-plan__number').first()).toHaveText('010');
    // Mittags has three consecutive steps: one row header spanning all.
    await expect(workPlan.locator('.work-plan__phase', { hasText: /^Mittags$/ })).toHaveAttribute(
      'rowspan',
      '3',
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
    await expect(page.locator('.page-hero__meta > span:not([hidden])')).toHaveText('ca. 12 h');
    await expect(page.locator('.work-plan__table[data-plan="tag"]')).toBeVisible();
    await expect(page.locator('.work-plan__table[data-plan="nacht"]')).toBeHidden();
    await expect(page.locator('[data-schedule][data-plan="tag"]')).toBeVisible();
    await expect(page.locator('[data-schedule][data-plan="nacht"]')).toBeHidden();
    await expect(page.locator('.title-block')).toContainText('ca. 12 h');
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
      } else {
        await expect(hint).toContainText('schätzung');
        // B-059, B-103 (round 12: comma): "schätzung" never wraps alone.
        expect(await hint.innerText()).toMatch(/\S,\u00A0schätzung$/);
      }
      // B-006: yield and basket follow the factor.
      // Round 6, block 37: loaf breads name the size.
      const yieldText = LOAF_YIELDS[factor];
      await expect(page.locator('.recipe-aside .parts-list__yield')).toHaveText(yieldText);
      // Valentin round 7: the basket line names the basket per factor.
      const basketText =
        factor === 1 ? 'gärkorb rund ø 22 cm oder oval 25 × 15 cm' : BASKET_HINTS[factor];
      await expect(page.locator('.recipe-aside .parts-list__foot span').first()).toHaveText(
        basketText,
      );
    }
    // Spot checks of the half-up rounding (Landbrot): 375 × 0.5 = 187.5 → 188, 285 × 1.5 = 427.5 → 428.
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

// Hydration and flour shares under the rows of the Stückliste (I-10, form C;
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
    'br-02-vollkornbrot': {
      standard: ['hydration 72 %', 'vollkorn ca. 55 %', 'davon dinkel ca. 20 %'],
      'herzhaft-weizen': ['hydration 73 %', 'vollkorn ca. 55 %'],
      'mild-weizen-dinkel': ['hydration 71 %', 'vollkorn ca. 55 %', 'davon dinkel ca. 20 %'],
      'mild-weizen': ['hydration 72 %', 'vollkorn ca. 55 %'],
    },
    'br-03-roggenmischbrot': {
      mild: ['hydration 71 %', 'vollkorn ca. 28 %', 'davon roggen ca. 18 %'],
      herzhaft: ['hydration 72 %', 'vollkorn ca. 28 %', 'davon roggen ca. 18 %'],
    },
    'br-04-saatenbrot': {
      standard: ['hydration 80 %', 'vollkorn ca. 25 %', 'saaten ca. 8 %'],
    },
    'br-05-sauerteig-toast': {
      standard: ['hydration 62 %'],
      dinkelvollkorn: ['hydration 65 %', 'vollkorn ca. 42 %', 'davon dinkel ca. 30 %'],
      weizenvollkorn: ['hydration 65 %', 'vollkorn ca. 42 %'],
    },
    'br-06-focaccia': { standard: ['hydration 80 %'] },
    'br-07-ciabatta': { standard: ['hydration 82 %'] },
  };
  const ASIDE = '.recipe-aside .parts-list';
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
      // One row shows: the one of the chosen variant, between the rows and the footer.
      await expect(page.locator(`${ASIDE} [data-bakers-fields]:not([hidden])`)).toHaveCount(1);
      // The old bars are gone.
      await expect(page.locator('[data-bakers-scale], .bakers-line')).toHaveCount(0);
    });
  }

  test('the fields follow the variant and the amount', async ({ page }, testInfo) => {
    test.skip(testInfo.project.name.startsWith('mobile'), 'aside list: laptop layout');
    await openPage(page, 'br-02-vollkornbrot');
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
    expect(await shown()).toEqual(EXPECTED['br-02-vollkornbrot'].standard);
    await page.goto(`${recipePath('br-02-vollkornbrot')}?variante=herzhaft-weizen`);
    expect(await shown()).toEqual(EXPECTED['br-02-vollkornbrot']['herzhaft-weizen']);

    // Every amount: computed from the grams shown at that amount.
    await page.goto(recipePath('br-02-vollkornbrot'));
    await page.locator(`${ASIDE} [data-scale-toggle]`).click();
    const factors = await page
      .locator(`${ASIDE} [data-recipe-option="factor"]`)
      .evaluateAll((buttons) => buttons.map((button) => (button as HTMLElement).dataset.value!));
    for (const factor of factors) {
      await page.locator(`${ASIDE} [data-recipe-option="factor"][data-value="${factor}"]`).click();
      const grams = await partsRows(page).evaluateAll((rows) =>
        Object.fromEntries(
          rows.map((row) => [
            row.querySelector('.parts-list__name')!.textContent!.trim().split(/\s+/)[0],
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

  test('fields look like the Schriftfeld and fit the list', async ({ page }, testInfo) => {
    test.skip(testInfo.project.name.startsWith('mobile'), 'aside list: laptop layout');
    await openPage(page, 'br-02-vollkornbrot');
    const row = page.locator(`${ASIDE} [data-bakers-fields]:not([hidden])`);
    const titleLabel = page.locator('.title-block dt').first();
    const style = (locator: ReturnType<Page['locator']>) =>
      locator.evaluate((element) => {
        const computed = getComputedStyle(element);
        return [computed.fontFamily, computed.fontSize, computed.color];
      });
    // Label: the Schriftfeld's mono and muted colour, at the mono minimum of 10px (M-13).
    const [labelFont, , labelColour] = await style(titleLabel);
    expect(await style(row.locator('dt').first())).toEqual([labelFont, '10px', labelColour]);
    expect(await style(row.locator('dd').first())).toEqual(
      await style(page.locator('.title-block dd:not(.title-block__object)').first()),
    );
    // Nothing sticks out of the list, no value is cut.
    const overflow = await row.evaluate((element) => {
      const list = element.closest('.parts-list')!.getBoundingClientRect();
      return [...element.querySelectorAll('dt, dd')].filter((part) => {
        const box = part.getBoundingClientRect();
        return (
          box.left < list.left || box.right > list.right || part.scrollWidth > part.clientWidth
        );
      }).length;
    });
    expect(overflow).toBe(0);
  });
});
