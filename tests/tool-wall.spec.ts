import AxeBuilder from '@axe-core/playwright';
import type { Page } from '@playwright/test';
import { test, expect } from './fixtures';
import { basePath } from '../scripts/serve-dist.mjs';

// The tool wall on the home page (N8-01b, Valentin 2026-12-22: "N8-01b als
// Abschnitt auf der Startseite übernehmen") with the vessels as half
// sections (N8-02: "Halbschnitt passt"). It took over the sheet of Valentin's
// own equipment from the FAQ answer "Welches Equipment benutze ich?" (out
// since 2026-12-23; the list now stands at "Was brauche ich am Anfang?").
const PAGE = basePath();
const AA_TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'];
const ACCENT = 'rgb(21, 45, 176)';
const isMobile = (projectName: string) => projectName.startsWith('mobile');

const PIECES = [
  'basket-round',
  'basket-oval',
  'pot',
  'roaster',
  'loaf-tin',
  'starter-jar',
  'blade',
  'mixer',
];
/** Valentin: "Der Topf ist z. B. für alle Laibe gleich, also entweder Ikea oder Le Creuset."
 * Focaccia (2026-12-22 evening): "Ich backe sie tatsächlich im Topf." */
const POT_USES = ['BR-01', 'BR-02', 'BR-03', 'BR-04', 'BR-06'];

async function openWall(page: Page) {
  await page.goto(PAGE);
  await page.evaluate(() => document.fonts.ready);
  const wall = page.locator('#equipment');
  await wall.scrollIntoViewIfNeeded();
  return wall;
}

const sheetOf = (page: Page, kind: string) => page.locator(`[data-tool-sheet="${kind}"]`);

test('one plate with all pieces; the pot is chosen and only its sheet shows', async ({ page }) => {
  const wall = await openWall(page);
  await expect(wall.locator('h2')).toHaveText('Equipment');
  const inputs = wall.locator('input[name="tool-wall"]');
  await expect(inputs).toHaveCount(PIECES.length);
  await expect(wall.locator('.tool-wall__number')).toHaveText(
    PIECES.map((_, index) => String(index + 1).padStart(2, '0')),
  );
  // Each label holds the piece in a light drawing, one kind per piece.
  expect(
    await wall
      .locator('.tool-wall__item')
      .evaluateAll((items) =>
        items.map((item) =>
          item.querySelector('svg[data-equipment]')?.getAttribute('data-equipment'),
        ),
      ),
  ).toEqual(PIECES);
  await expect(wall.locator('#tool-wall-EQ-03')).toBeChecked();
  await expect(wall.locator('.tool-wall__sheet:visible')).toHaveCount(1);
  await expect(sheetOf(page, 'pot')).toBeVisible();
  await expect(sheetOf(page, 'pot').locator('.tool-wall__block-name dd')).toHaveText(
    'Ikea VARDAGEN Topf',
  );
});

test('choosing another piece shows its sheet, by pointer and by arrow key', async ({ page }) => {
  const wall = await openWall(page);
  await wall.locator('.tool-wall__piece').nth(6).click();
  await expect(sheetOf(page, 'blade')).toBeVisible();
  await expect(sheetOf(page, 'pot')).toBeHidden();
  await expect(wall.locator('.tool-wall__sheet:visible')).toHaveCount(1);

  await wall.locator('#tool-wall-EQ-07').focus();
  await page.keyboard.press('ArrowRight');
  await expect(sheetOf(page, 'mixer')).toBeVisible();
  await expect(sheetOf(page, 'blade')).toBeHidden();
  // The focused piece shows a frame on the plate.
  const outline = await wall
    .locator('.tool-wall__piece')
    .nth(7)
    .evaluate((label) => {
      const before = getComputedStyle(label, '::before');
      return before.content !== 'none' && before.opacity !== '0';
    });
  expect(outline).toBe(true);
});

test("each sheet: Valentin's name, measures and details, a blue measure", async ({ page }) => {
  await openWall(page);
  const expected: Record<string, { name: string; texts: string[]; block: string[] }> = {
    'basket-round': {
      name: 'Gärkorb rund',
      texts: ['ø 22 cm', '9,5 cm'],
      block: ['ø 22 cm × 9,5 cm'],
    },
    'basket-oval': {
      name: 'Gärkorb oval',
      texts: ['25 cm', '15 cm'],
      block: ['25 cm × 15 cm', '8 cm hoch'],
    },
    pot: {
      name: 'Ikea VARDAGEN Topf',
      texts: ['ø 22 cm', '11 cm'],
      block: ['ø 22 cm × 11 cm', 'gusseisen, 3 l'],
    },
    roaster: {
      name: 'Le Creuset ovaler Bräter',
      texts: ['29 cm'],
      block: ['29 cm', 'gusseisen, 4,7 l'],
    },
    'loaf-tin': {
      // Valentin, 2026-12-22: "Die Brotbackform ist eher meine Toastform ... Bitte so nennen."
      name: 'Städter Toastform mit Deckel',
      texts: ['21,5 cm', '11 cm'],
      // L × B × H as the shop states (Valentin, 2026-12-23, answer 15).
      block: ['21,5 cm × 12 cm × 11 cm', 'edelstahl, 2,36 l'],
    },
    'starter-jar': { name: 'Starterglas', texts: [], block: [] },
    blade: { name: 'Klinge', texts: [], block: [] },
    // Valentin's text pass (2026-12-22): Küchenmaschine everywhere.
    mixer: { name: 'Küchenmaschine', texts: [], block: [] },
  };
  for (const [index, kind] of PIECES.entries()) {
    await page.locator('.tool-wall__piece').nth(index).click();
    const sheet = sheetOf(page, kind);
    await expect(sheet).toBeVisible();
    const { name, texts, block } = expected[kind];
    await expect(sheet.locator('.tool-wall__block-name dd')).toHaveText(name);
    const drawing = sheet.locator('svg[data-equipment]:visible');
    await expect(drawing).toHaveCount(1);
    expect(await drawing.locator('text').allTextContents()).toEqual(texts);
    const values = await sheet.locator('.tool-wall__block dd').allTextContents();
    for (const value of block)
      expect(values.map((text) => text.replace(/\s+/g, ' ').trim())).toContain(value);
    if (texts.length > 0) {
      const strokes = await drawing
        .locator('.drawing__measure')
        .evaluateAll((all) => [...new Set(all.map((shape) => getComputedStyle(shape).stroke))]);
      expect(strokes).toEqual([ACCENT]);
    }
  }
});

test('the vessels are half sections: view left, section right', async ({ page }) => {
  const wall = await openWall(page);
  for (const kind of ['pot', 'roaster', 'loaf-tin', 'basket-round']) {
    const sheet = sheetOf(page, kind);
    await expect(sheet.locator('svg[data-half]')).not.toHaveCount(0);
    await expect(sheet.locator('.tool-wall__block')).toContainText('links ansicht, rechts schnitt');
  }
  for (const kind of ['basket-oval', 'starter-jar', 'blade', 'mixer']) {
    await expect(sheetOf(page, kind).locator('svg[data-half]')).toHaveCount(0);
  }
  // On the plate too, where it is wide enough for them.
  const width = page.viewportSize()!.width;
  const halves = wall.locator('.tool-wall__drawing svg[data-half]:visible');
  await expect(halves).toHaveCount(width >= 1200 ? 4 : 0);
});

test('the pot and the roaster serve the same loaves and the focaccia', async ({ page }) => {
  await openWall(page);
  for (const [index, kind] of [
    [2, 'pot'],
    [3, 'roaster'],
  ] as const) {
    await page.locator('.tool-wall__piece').nth(index).click();
    const sheet = sheetOf(page, kind);
    expect(await sheet.locator('.tool-wall__use .tag--code').allTextContents()).toEqual(POT_USES);
    // Valentin bakes the focaccia in the pot (2026-12-22 evening): no "wahlweise" any more.
    await expect(sheet.locator('.tool-wall__use', { hasText: 'BR-06' })).not.toContainText(
      'wahlweise',
    );
    // Valentin's rule is his hand note at the foot of both sheets (2026-12-23
    // evening: "Der zweite Absatz kommt aus dem Fließtext raus und steht
    // stattdessen als Handnotiz unten links"), no longer running text.
    const note = sheet.locator('.tool-wall__note .margin-note__text');
    await expect(note).toHaveCount(1);
    expect((await note.textContent())!.replace(/\s+/g, ' ').trim()).toBe(
      'für alle laibe nehme ich einen der beiden töpfe. auch die focaccia backe ich darin. die focaccia kannst du aber genauso in einer backform oder auf dem blech backen.',
    );
    await expect(sheet.locator('.tool-wall__text p', { hasText: /für alle laibe/i })).toHaveCount(
      0,
    );
    await expect(sheet.locator('.draft-tag')).toHaveCount(0);
  }
});

// Valentin, 2026-12-23 (replaces "Er soll bei den Rezepten auftauchen wie der
// runde"): "In der Stückliste steht pro Menge nur ein Korb mit Maß, kein 'oder
// oval'. Bei 0,75× ist es der ovale (25 × 15 × 8 cm), bei 1× der runde
// (ø 22 cm). Die Form ist egal, es geht um die Größe. Der ovale steht auf der
// Werkzeugwand deshalb nur für die 0,75×-Menge."
test('the oval basket stands for the 0,75× amount of the round basket’s recipes', async ({
  page,
}) => {
  await openWall(page);
  const usesOf = async (index: number, kind: string) => {
    await page.locator('.tool-wall__piece').nth(index).click();
    return sheetOf(page, kind)
      .locator('.tool-wall__use')
      .evaluateAll((all) =>
        all.map((use) => ({
          code: use.querySelector('.tag--code')!.textContent!.trim(),
          steps: use.querySelector('.tool-wall__steps')?.textContent!.replace(/\s+/g, ' ').trim(),
          amount: use.querySelector('.tool-wall__amount [aria-hidden]')?.textContent!.trim(),
          spoken: use
            .querySelector('.tool-wall__amount .visually-hidden')
            ?.textContent!.replace(/\s+/g, ' ')
            .trim(),
          search: new URL((use as HTMLAnchorElement).href).search,
        })),
      );
  };
  const round = await usesOf(0, 'basket-round');
  expect(round.map((use) => use.code)).toEqual(['BR-01', 'BR-02', 'BR-03', 'BR-04']);
  for (const use of round) {
    expect(use.amount, use.code).toBeUndefined();
    expect(use.search, use.code).toBe('');
  }
  const oval = await usesOf(1, 'basket-oval');
  expect(oval.map((use) => use.code)).toEqual(round.map((use) => use.code));
  for (const use of oval) {
    // The amount stands in place of the step numbers (they stand at the round basket).
    expect(use.steps, use.code).toBeUndefined();
    expect(use.amount, use.code).toBe('0,75×');
    expect(use.spoken, use.code).toBe('bei 0,75-facher Menge');
    expect(use.search, use.code).toBe('?menge=0.75');
  }
  // The link opens the recipe at 0,75×, where the parts list names the oval basket.
  await sheetOf(page, 'basket-oval').locator('.tool-wall__use').first().click();
  await expect(page).toHaveURL(/\/rezepte\/[^/]+\/\?menge=0\.75$/);
  await expect(page.locator('.recipe-aside .parts-list__foot span').first()).toHaveText(
    /gärkorb\soval\s25.×.15.×.8.cm/,
  );
});

test('every recipe link leads to the recipe it names', async ({ page }) => {
  await openWall(page);
  const links = await page
    .locator('.tool-wall__use')
    .evaluateAll((all) => [
      ...new Map(
        all.map((link) => [
          link.getAttribute('href')!,
          link.querySelector('.tag--code')!.textContent!.trim(),
        ]),
      ),
    ]);
  expect(links.length).toBeGreaterThan(3);
  for (const [href, code] of links) {
    const response = await page.goto(href);
    expect(response?.status(), href).toBe(200);
    await expect(page.locator('main')).toContainText(code);
  }
});

test('on phones every link is a 44px target and the plate fits the screen', async ({
  page,
}, testInfo) => {
  test.skip(!isMobile(testInfo.project.name), 'phones only');
  const wall = await openWall(page);
  const width = page.viewportSize()!.width;
  for (const drawing of await wall.locator('.tool-wall__drawing svg:visible').all()) {
    const box = (await drawing.boundingBox())!;
    expect(box.x).toBeGreaterThanOrEqual(0);
    expect(box.x + box.width).toBeLessThanOrEqual(width);
  }
  for (const link of await sheetOf(page, 'pot').locator('.tool-wall__use').all()) {
    expect((await link.boundingBox())!.height).toBeGreaterThanOrEqual(44);
  }
});

test('the sheet stays inside the page at every width', async ({ page }) => {
  const wall = await openWall(page);
  const width = page.viewportSize()!.width;
  const sheet = (await sheetOf(page, 'pot').boundingBox())!;
  expect(sheet.x + sheet.width).toBeLessThanOrEqual(width + 1);
  for (const drawing of await wall.locator('.tool-wall__drawing svg:visible').all()) {
    const box = (await drawing.boundingBox())!;
    expect(box.x + box.width).toBeLessThanOrEqual(width);
  }
  // The title block never lies on the large drawing.
  const block = (await sheetOf(page, 'pot').locator('.tool-wall__block').boundingBox())!;
  const large = (await sheetOf(page, 'pot').locator('svg[data-equipment]:visible').boundingBox())!;
  const apart = block.x >= large.x + large.width - 1 || block.y >= large.y + large.height - 1;
  expect(apart).toBe(true);
});

test('no accessibility violations on the tool wall', async ({ page }) => {
  await openWall(page);
  const results = await new AxeBuilder({ page }).include('#equipment').withTags(AA_TAGS).analyze();
  expect(results.violations).toEqual([]);
});

// Valentin, 2026-12-22: his own sentences for blade, toast tin and oval basket,
// shown without a draft mark.
test("the blade, the toast tin and the oval basket carry Valentin's own words", async ({
  page,
}) => {
  await openWall(page);
  const words: Record<string, string> = {
    blade: 'Das ist ein klassisches Bäckermesser',
    'loaf-tin': 'Das ist meine Toastform.',
    'basket-oval': 'Den ovalen Gärkorb nehme ich vor allem für den länglichen Bräter',
  };
  for (const [kind, start] of Object.entries(words)) {
    const index = PIECES.indexOf(kind);
    await page.locator('.tool-wall__piece').nth(index).click();
    const sheet = sheetOf(page, kind);
    await expect(sheet).toBeVisible();
    await expect(sheet).toContainText(start);
  }
});
