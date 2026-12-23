import type { Page } from '@playwright/test';
import { test, expect } from './fixtures';
import { basePath } from '../scripts/serve-dist.mjs';
import { formatBasket } from '../src/lib/scaling';

// Round 7 (Valentin's blocks 41–43): one block per describe.

async function open(page: Page, path: string) {
  await page.goto(`${basePath()}${path}`);
  await page.evaluate(() => document.fonts.ready);
}

async function openOverview(page: Page) {
  await open(page, 'mehl/');
  const overview = page.locator('#speisekarte');
  await expect(overview.locator('[data-overview-card]').first()).toBeVisible();
  return overview;
}

/** Valentin's list, wording exact: card heading, then [flour, bread, description]. */
const MENU: [string, [string, string, string][]][] = [
  [
    'WEIZENBROT',
    [
      ['T65 + T55', 'Pain de Campagne', 'Krachende Kruste, offene Krume und eine feine Säure.'],
      ['550 S-Fit', 'Weißbrot', 'Hellere Kruste und ein milder, runder Geschmack.'],
      [
        '550 S-Fit + 1050',
        'Landbrot',
        'Kräftig gebräunte Kruste, cremefarbene Krume und deutlich mehr Aroma.',
      ],
    ],
  ],
  [
    'HALBVOLLKORNBROT',
    [
      [
        'T65/T55/550 S-Fit + Weizenvollkorn',
        'Hell mit Weizen',
        // Valentin's text pass (2026-12-22); "weizig" out (draft at Dunkel mit Weizen).
        'Helle, lockere Krume und ein milder Geschmack.',
      ],
      [
        'T65/T55/550 S-Fit + Weizen- und Dinkelvollkorn',
        'Hell mit Weizen + Dinkel',
        'Helle Krume, zartere Kruste und die nussige Note vom Dinkel.',
      ],
      [
        '1050 + Weizenvollkorn',
        'Dunkel mit Weizen',
        'Dunkle Krume und ein kräftiger, voller Geschmack.',
      ],
      [
        '1050 + Weizen- und Dinkelvollkorn',
        'Dunkel mit Weizen + Dinkel',
        'Volles Getreidearoma mit nussiger Dinkelnote.',
      ],
    ],
  ],
  [
    'WEIZENROGGENBROT',
    [
      [
        'T65/T55/550 S-Fit + Roggenvollkorn',
        'Mischbrot',
        'Feine Roggensäure, helle Kruste und hält lange frisch.',
      ],
      [
        '1050 + Roggenvollkorn',
        'Bauernbrot',
        'Dunkle Krume, kräftige Kruste und herzhaft wie vom Bäcker.',
      ],
    ],
  ],
  [
    'TOAST',
    [
      [
        'T65/T55/550 S-Fit',
        'Buttertoast',
        'Der Klassiker. Weich, fluffig und goldbraun aus der Form.',
      ],
      [
        'T65/T55/550 S-Fit + Dinkelvollkorn',
        'Dinkelvollkorn',
        'Etwas kerniger als der Klassiker, mit nussiger Dinkelnote.',
      ],
      [
        'T65/T55/550 S-Fit + Weizenvollkorn',
        'Weizenvollkorn',
        'Herzhafter und kräftiger im Geschmack, mit vollem Getreidearoma.',
      ],
    ],
  ],
];

/** Normalises the non-breaking spaces and word joiners glueUnits() inserts. */
const plain = (text: string) =>
  text
    .replace(/[\u00a0\u202f]/g, ' ')
    .replace(/\u2060/g, '')
    .trim();

test.describe('41/44. flour overview as menu cards', () => {
  test('flour page order: Mehle, overview, finder', async ({ page }) => {
    // Since 2026-12-21 the three flour parts are the chapters of /mehl/.
    await open(page, 'mehl/');
    const order = await page
      .locator('[data-flour-chapter]')
      .evaluateAll((nodes) => nodes.map((node) => node.id));
    expect(order).toEqual(['herkunft', 'speisekarte', 'finder']);
    for (const id of order)
      await expect(page.locator(`#${id} h2`)).toHaveCSS('text-transform', 'uppercase');
  });

  test('cards and rows carry Valentin’s exact wording', async ({ page }) => {
    const overview = await openOverview(page);
    const cards = overview.locator('[data-overview-card]');
    await expect(cards).toHaveCount(MENU.length);
    for (const [index, [title, rows]] of MENU.entries()) {
      const card = cards.nth(index);
      expect((await card.locator('.menu-card__title').innerText()).trim()).toBe(title);
      const rowLocator = card.locator('[data-overview-row]');
      await expect(rowLocator).toHaveCount(rows.length);
      for (const [rowIndex, [flour, bread, description]] of rows.entries()) {
        const row = rowLocator.nth(rowIndex);
        expect(plain(await row.locator('[data-overview-flours]').innerText())).toBe(flour);
        expect(plain(await row.locator('[data-overview-bread]').innerText())).toBe(bread);
        expect(plain(await row.locator('.menu-card__description').innerText())).toBe(description);
      }
    }
  });

  test('styles: accent heading and bread, muted description, hover background', async ({
    page,
  }, testInfo) => {
    const overview = await openOverview(page);
    // Z-07 (Valentin, 2026-12-22: "Übernehmen: … Z-07"): blue only measures
    // or selects; titles and bread names are ink.
    const ink = 'rgb(10, 10, 10)';
    await expect(overview.locator('.menu-card__title').first()).toHaveCSS('color', ink);
    await expect(overview.locator('[data-overview-bread]').first()).toHaveCSS('color', ink);
    // Round 9, block 61: flour names in Mono, descriptions upright in the
    // body font (tests/round9.spec.ts).
    const description = overview.locator('.menu-card__description').first();
    await expect(description).toHaveCSS('color', 'rgb(43, 42, 40)');
    if (!testInfo.project.name.startsWith('mobile')) {
      const row = overview.locator('[data-overview-row]').first();
      const before = await row.evaluate((el) => getComputedStyle(el).backgroundColor);
      await row.hover();
      await expect
        .poll(() => row.evaluate((el) => getComputedStyle(el).backgroundColor))
        .not.toBe(before);
    }
  });

  test('cards stacked, in two columns on wide screens (flour page round 2); hover radius concentric with the card', async ({
    page,
  }, testInfo) => {
    const overview = await openOverview(page);
    const cards = overview.locator('[data-overview-card]');
    const boxes = await cards.evaluateAll((nodes) =>
      nodes.map((node) => node.getBoundingClientRect().toJSON()),
    );
    const body = (await overview.locator('[data-flour-overview]').boundingBox())!;
    const lefts = [...new Set(boxes.map((box) => Math.round(box.x)))];
    const mobile = testInfo.project.name.startsWith('mobile');
    // Phones: one stack in full width. From 1100px: two stacks side by side.
    expect(lefts.length).toBe(mobile ? 1 : 2);
    for (const box of boxes) expect(Math.abs(box.width - boxes[0].width)).toBeLessThanOrEqual(1);
    if (mobile) expect(Math.abs(boxes[0].width - body.width)).toBeLessThanOrEqual(1);
    // In each stack the cards follow each other without overlapping.
    for (const left of lefts) {
      const stack = boxes.filter((box) => Math.abs(box.x - left) <= 1);
      for (let i = 1; i < stack.length; i++)
        expect(stack[i].y).toBeGreaterThan(stack[i - 1].bottom);
    }
    const card = await cards.first().evaluate((el) => {
      const style = getComputedStyle(el);
      return {
        radius: parseFloat(style.borderTopLeftRadius),
        padding: parseFloat(style.paddingLeft),
        border: parseFloat(style.borderLeftWidth),
      };
    });
    const row = await overview
      .locator('[data-overview-row]')
      .first()
      .evaluate((el) => parseFloat(getComputedStyle(el).borderTopLeftRadius));
    // Z-04b (Valentin, 2026-12-22: "Übernehmen: … Z-04b"): the cards of the
    // flour page are square, and so is everything nested in them.
    expect(card.radius).toBe(0);
    expect(row).toBe(Math.max(0, card.radius - card.padding - card.border));
  });

  // Valentin, 2026-12-23: "Die gepunkteten Striche stören, gerade die ganz
  // kurzen." No leader any more (tests/fehlersuche-w.spec.ts has the rows).
  test('bread right of the flours on desktop; stacked on mobile; no leader', async ({
    page,
  }, testInfo) => {
    const overview = await openOverview(page);
    const row = overview.locator('[data-overview-row]').first();
    // Only the menu of chapter 02 lost it ("Gestört haben mich die Striche nur in Kapitel 02").
    await expect(overview.locator('.menu-card__leader')).toHaveCount(0);
    const flourBox = (await row.locator('[data-overview-flours]').boundingBox())!;
    const breadBox = (await row.locator('[data-overview-bread]').boundingBox())!;
    if (testInfo.project.name.startsWith('mobile')) {
      // N7-07: on phones the bread link carries an invisible 12px of tap area
      // above and below its text (src/styles/targets.css).
      const tapPad = await row
        .locator('[data-overview-bread]')
        .evaluate((el) => parseFloat(getComputedStyle(el).paddingTop));
      expect(breadBox.y + tapPad).toBeGreaterThanOrEqual(flourBox.y + flourBox.height - 1);
    } else {
      expect(breadBox.x).toBeGreaterThan(flourBox.x + flourBox.width);
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
      page.viewportSize()!.width,
    );
  });

  test('no "noch nicht gebacken" and the toast base is "Buttertoast"', async ({
    page,
  }, testInfo) => {
    for (const path of [
      '',
      'rezepte/br-01-weizenbrot/',
      'rezepte/br-02-halbvollkornbrot/',
      'rezepte/br-05-sauerteig-toast/',
    ]) {
      await open(page, path);
      expect(await page.content()).not.toContain('noch nicht gebacken');
    }
    await expect(
      page.locator('.recipe-toggles [data-recipe-option="variant"] .recipe-toggles__name').first(),
    ).toHaveText('Buttertoast');
    if (testInfo.project.name.startsWith('mobile')) return;
    await open(page, 'pdf/br-05-sauerteig-toast/');
    await expect(page.locator('body')).toContainText(/buttertoast/i);
    await expect(page.locator('body')).not.toContainText(/\bhell\b/i);
  });
});

test.describe('Answer 4. basket line per factor', () => {
  test('formatBasket names the basket for loaf breads, tins keep "bei 1×"', () => {
    // Valentin, 2026-12-19: the round basket at 1×, the oval one at 0,75×.
    expect(plain(formatBasket(1, 'gärkorb rund ø 22 cm'))).toBe('gärkorb rund ø 22 cm');
    expect(formatBasket(0.5, 'gärkorb rund ø 22 cm')).toBe('kleinerer gärkorb');
    // Valentin, 2026-12-23: "Bei 0,75× ist es der ovale (25 × 15 × 8 cm), bei 1× der runde (ø 22 cm)."
    expect(plain(formatBasket(0.75, 'gärkorb rund ø 22 cm'))).toBe('gärkorb oval 25 × 15 × 8 cm');
    // Valentin's text pass (2026-12-22).
    expect(formatBasket(1.5, 'gärkorb rund ø 22 cm')).toBe('größerer gärkorb, größerer topf');
    expect(formatBasket(2, 'gärkorb rund ø 22 cm')).toBe('2 gärkörbe');
    // A loaf tin names the tin per factor ("toastform …", Valentin 2026-12-23, answer 15).
    expect(formatBasket(0.5, 'toastform mit deckel')).toBe('kleinere form');
    expect(formatBasket(0.75, 'toastform mit deckel')).toBe('kleinere form');
    expect(formatBasket(1.5, 'toastform mit deckel')).toBe('größere form');
    expect(formatBasket(2, 'toastform mit deckel')).toBe('2 formen');
    expect(plain(formatBasket(2, 'backform, ca. 30 × 20 cm'))).toBe(
      'bei 1×: backform, ca. 30 × 20 cm',
    );
  });

  test('no "oval 30 cm" left on recipe pages and PDF sheets', async ({ page }, testInfo) => {
    test.skip(testInfo.project.name.startsWith('mobile'), 'runs once per desktop project');
    for (const path of ['rezepte/br-01-weizenbrot/', 'pdf/br-01-weizenbrot/']) {
      await open(page, path);
      expect(await page.content()).not.toContain('oval 30');
      await expect(page.locator('body')).toContainText('gärkorb rund ø 22 cm');
      await expect(page.locator('body')).not.toContainText('oder oval');
    }
  });
});

test.describe('Answer 6. logo emboss', () => {
  test('the home wordmark carries variant C, the nav pill does not', async ({ page }) => {
    await open(page, '');
    const filter = await page
      .locator('[data-home-section="wordmark"]')
      .evaluate((el) => getComputedStyle(el).filter);
    expect(filter).toContain('drop-shadow');
    expect(filter.match(/drop-shadow/g)).toHaveLength(2);
    const navFilter = await page
      .locator('.morph-nav')
      .first()
      .evaluate((el) => getComputedStyle(el).filter);
    expect(navFilter).toBe('none');
  });
});

test.describe('45. Weizenbrot crumb photo square', () => {
  // Valentin, round 9: crumb frames are 4:3 at full column width (tests/round9.spec.ts).
});

test.describe('46/48. mill video beside Molen de Windotter', () => {
  test('mp4 only, muted loop inline with poster; right of the rows or below on mobile', async ({
    page,
  }, testInfo) => {
    await open(page, 'mehl/');
    const flours = page.locator('#herkunft');
    const figure = flours.locator('[data-origin-video]');
    const video = figure.locator('video');
    await expect(video).toHaveJSProperty('muted', true);
    await expect(video).toHaveJSProperty('loop', true);
    await expect(video).toHaveAttribute('playsinline', '');
    await expect(video).toHaveAttribute('poster', /muehle-windotter-poster\.jpg$/);
    await figure.scrollIntoViewIfNeeded();
    await expect(video.locator('source')).toHaveCount(1);
    await expect(video.locator('source')).toHaveAttribute('type', 'video/mp4');
    expect(await page.content()).not.toContain('.webm');

    const box = (await figure.boundingBox())!;
    // Flour page round 2 (MS2): the video column is 220px wide from 1100px and
    // 120px on the phone; the figure keeps the card's frame gap (4px, 12px).
    const column = testInfo.project.name.startsWith('mobile') ? 120 : 220;
    expect(box.width).toBeGreaterThanOrEqual(column - 12);
    expect(box.width).toBeLessThanOrEqual(column);
    const card = flours.locator('[data-flour-brand]', { hasText: 'Molen de Windotter' });
    const brand = card.locator('[data-flour-row]').first();
    const brandBox = (await brand.boundingBox())!;
    const lastRow = card.locator('[data-flour-row]').last();
    const lastBox = (await lastRow.boundingBox())!;
    if (testInfo.project.name.startsWith('mobile')) {
      expect(box.y).toBeGreaterThanOrEqual(lastBox.y + lastBox.height - 1);
    } else {
      expect(box.x).toBeGreaterThanOrEqual(brandBox.x + brandBox.width);
      expect(Math.abs(box.y - brandBox.y)).toBeLessThanOrEqual(40);
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
      page.viewportSize()!.width,
    );
  });
});

test.describe('47. photos per variant', () => {
  const heroPlaceholder = (page: Page) =>
    page.locator('.recipe-hero__photo .photo-placeholder:visible');
  const heroImage = (page: Page) => page.locator('.recipe-hero__photo img:visible');
  /** N4-02 (Valentin, 2026-12-22): a loaf without its photo shows its dimension sheet. */
  const heroSheet = (page: Page) => page.locator('.recipe-hero__photo .loaf-sheet:visible');
  const crumb = (page: Page) => page.locator('.recipe-aside__crumb:visible');

  test('BR-01: Landbrot and Weißbrot have the photos, Pain de Campagne "foto folgt"', async ({
    page,
  }, testInfo) => {
    const desktop = !testInfo.project.name.startsWith('mobile');
    // Valentin, 2026-12-20: a normal visit opens the first variant (Pain de
    // Campagne); the variant link opens the Landbrot.
    await open(page, 'rezepte/br-01-weizenbrot/?variante=herzhaft');
    const buttons = page.locator('.recipe-toggles [data-recipe-option="variant"]');
    await expect(buttons.filter({ hasText: 'Landbrot' })).toHaveAttribute('aria-pressed', 'true');
    await expect(heroImage(page)).toHaveCount(1);
    await expect(heroImage(page)).toHaveAttribute('alt', 'Weizenbrot, Landbrot');
    await expect(heroPlaceholder(page)).toHaveCount(0);
    if (desktop) {
      await expect(crumb(page).locator('img')).toHaveCount(1);
      await expect(crumb(page).locator('.photo-pending-tag')).toHaveCount(0);
    }
    // Valentin, 2026-12-20: Weißbrot has its own photos.
    await buttons.filter({ hasText: 'Weißbrot' }).click();
    await expect(heroImage(page)).toHaveAttribute('alt', 'Weizenbrot, Weißbrot');
    await expect(heroPlaceholder(page)).toHaveCount(0);
    if (desktop) await expect(crumb(page).locator('img')).toHaveCount(1);
    await buttons.filter({ hasText: 'Pain de Campagne' }).click();
    // N4-02 and N2-02 (Valentin, 2026-12-22): the dimension sheet in the head,
    // the crumb film in the crumb frame, both with the "foto folgt" tag.
    await expect(heroSheet(page).locator('.photo-pending-tag')).toHaveText('foto folgt');
    await expect(heroImage(page)).toHaveCount(0);
    if (desktop) {
      await expect(crumb(page).locator('.stipple-film')).toHaveCount(1);
      await expect(crumb(page).locator('.photo-pending-tag')).toHaveText('foto folgt');
    }
  });

  test('BR-02: only Dunkel mit Weizen + Dinkel has the photos', async ({ page }) => {
    await open(page, 'rezepte/br-02-halbvollkornbrot/?variante=standard');
    await expect(heroImage(page)).toHaveAttribute(
      'alt',
      'Halbvollkornbrot, Dunkel mit Weizen + Dinkel',
    );
    await page.locator('.recipe-toggles [data-axis="basis"][data-value="mild"]').click();
    // N4-02 (Valentin, 2026-12-22): "bei Rezept ohne Foto (BR-02) übernehmen".
    await expect(heroSheet(page).locator('.photo-pending-tag')).toHaveText('foto folgt');
  });

  // Round 12 (Valentin's answer): the toast photos show Buttertoast only; the
  // other variants show "foto folgt" (as BR-01/BR-02), and no caption ever
  // labels another variant's photo.
  test('toast: Buttertoast and Dinkelvollkorn have the photos, Weizenvollkorn "foto folgt"', async ({
    page,
  }, testInfo) => {
    const desktop = !testInfo.project.name.startsWith('mobile');
    await open(page, 'rezepte/br-05-sauerteig-toast/');
    const buttons = page.locator('.recipe-toggles [data-recipe-option="variant"]');
    await expect(buttons.filter({ hasText: 'Buttertoast' })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
    await expect(heroImage(page)).toHaveCount(1);
    await expect(heroImage(page)).toHaveAttribute('alt', 'Sauerteig-Toast, Buttertoast');
    await expect(page.locator('.recipe-hero__pending')).toHaveCount(0);
    if (desktop) {
      await expect(crumb(page).locator('img')).toHaveCount(1);
      await expect(crumb(page).locator('.photo-pending-tag')).toHaveCount(0);
      await expect(crumb(page).locator('.detail-photo__caption')).toHaveText(
        /krume vom buttertoast$/,
      );
    }
    // Valentin, 2026-12-20: Dinkelvollkorn has its own photos.
    await buttons.filter({ hasText: 'Dinkelvollkorn' }).click();
    await expect(heroImage(page)).toHaveAttribute('alt', 'Sauerteig-Toast, Dinkelvollkorn');
    if (desktop) {
      await expect(crumb(page).locator('img')).toHaveCount(1);
      await expect(crumb(page).locator('.detail-photo__caption')).toHaveText(
        /krume vom dinkelvollkorn-toast$/,
      );
    }
    for (const name of ['Weizenvollkorn']) {
      await buttons.filter({ hasText: name }).click();
      await expect(heroPlaceholder(page)).toHaveText('foto folgt');
      await expect(heroImage(page)).toHaveCount(0);
      if (desktop) {
        await expect(crumb(page).locator('img')).toHaveCount(0);
        await expect(crumb(page).locator('.photo-placeholder')).toHaveCount(1);
        await expect(crumb(page).locator('.detail-photo__caption')).toHaveText(
          // Valentin's text pass (2026-12-22): "krume vom weizenvollkorn-toast".
          new RegExp(`krume vom ${name.toLowerCase()}-toast$`),
        );
      }
    }
  });

  test('placeholder: calm area in 4:3 with handwriting', async ({ page }, testInfo) => {
    // N4-02 and N2-02 (Valentin, 2026-12-22): a loaf without its photos shows the
    // dimension sheet and the crumb film; the handwritten placeholder stays on
    // tray bakes without photos and measures (Focaccia).
    await open(page, 'rezepte/br-06-focaccia/');
    const placeholder = heroPlaceholder(page);
    const box = (await placeholder.boundingBox())!;
    expect(Math.abs(box.width / box.height - 4 / 3)).toBeLessThan(0.02);
    expect(
      await placeholder
        .locator('.photo-placeholder__label')
        .evaluate((el) => getComputedStyle(el).fontFamily),
    ).toContain('Leonie Handschrift');
    // 2026-12-20: Mischbrot has its photos; Bauernbrot shows the sheet in 4:3.
    await open(page, 'rezepte/br-03-weizenroggenbrot/?variante=herzhaft');
    const sheetBox = (await heroSheet(page).boundingBox())!;
    expect(Math.abs(sheetBox.width / sheetBox.height - 4 / 3)).toBeLessThan(0.02);
    // The crumb film takes the ratio of the recipe's crumb photos (square
    // here), so nothing jumps on a variant switch (Valentin, 2026-12-20).
    if (!testInfo.project.name.startsWith('mobile')) {
      const crumbBox = (await crumb(page).locator('.detail-photo__film').boundingBox())!;
      expect(Math.abs(crumbBox.width / crumbBox.height - 1)).toBeLessThan(0.02);
    }
  });
  // Round 8, block 55: the camera icons are gone (tests/round8.spec.ts).
});

test.describe('49. Mehle as menu cards', () => {
  /** Valentin's list: brand, then [name, protein, line]. */
  const BRANDS: [string, [string, string, string][]][] = [
    [
      'MOLEN DE WINDOTTER',
      [
        [
          'T55',
          '14,1 g',
          'Mit Weizengluten aufgestärkt, mein stärkstes Mehl. Gut für Ciabatta, Focaccia und Toast.',
        ],
        [
          'T65',
          '11,1 g',
          // Valentin's text pass (2026-12-22).
          'Mit Malz, bräunt gut und schmeckt kräftig. Gut für Pain de Campagne oder auch Baguette.',
        ],
      ],
    ],
    [
      'HEIMATSMÜHLE',
      [
        [
          '550 S-Fit',
          '12 g',
          'Für ein deutsches 550 sehr backstark. Gut für Weißbrot, gern 50/50 mit 1050.',
        ],
        [
          '1050',
          '12 g',
          'Kein Vollkorn, aber kräftiger und dunkler. Gut für Landbrot und Mischungen.',
        ],
        ['Weizenvollkorn', '11 g', 'Bindet mehr Wasser und gärt schneller.'],
        ['Dinkelvollkorn', '12 g', 'Empfindliches Gluten, sanft falten. Bis ca. 30 % im Brot.'],
      ],
    ],
    [
      'LUNA E TERRA',
      [
        // 2026-12-21: the "Weizenmehl" is gone (Valentin: "soll komplett raus").
        ['Weizenvollkorn', '10,6 g', 'Für den Vollkornanteil im Brot.'],
        ['Dinkelvollkorn', '14,2 g', 'Bis ca. 30 % im Brot.'],
        [
          'Roggenvollkorn',
          '9,5 g',
          'Viel Aroma, hält das Brot lange saftig. Zum Füttern vom Starter und für 10–20 % im Brot.',
        ],
      ],
    ],
  ];

  test('one card per brand with Valentin’s lines, every flour with protein and leader', async ({
    page,
  }) => {
    await open(page, 'mehl/');
    const section = page.locator('#herkunft');
    const cards = section.locator('[data-flour-brand]');
    await expect(cards).toHaveCount(BRANDS.length);
    for (const [index, [brand, rows]] of BRANDS.entries()) {
      const card = cards.nth(index);
      expect((await card.locator('.menu-card__title').innerText()).trim()).toBe(brand);
      const rowLocator = card.locator('[data-flour-row]');
      await expect(rowLocator).toHaveCount(rows.length);
      for (const [rowIndex, [name, protein, line]] of rows.entries()) {
        const row = rowLocator.nth(rowIndex);
        expect(plain(await row.locator('[data-flour-name]').innerText())).toBe(name);
        expect(plain(await row.locator('.menu-card__description').innerText())).toBe(line);
        expect(plain(await row.locator('[data-flour-protein]').innerText())).toBe(
          `${protein} Eiweiß`,
        );
        // Valentin, 2026-12-23: "Kapitel 01 … Hier waren die gepunkteten Striche völlig okay und gut."
        await expect(row.locator('.menu-card__leader')).toHaveCount(1);
      }
    }
    // No fibre values and no "keine Angabe" on the cards (the rule text below
    // the cards may name Ballaststoffe).
    await expect(section.locator('[data-flour-cards]')).not.toContainText(
      /keine Angabe|Ballaststoff/,
    );
  });
});

test.describe('42. concentric radii', () => {
  test('rules 1–3 from CSS variables: concentric, floor at half the own radius, per axis', async ({
    page,
  }) => {
    await open(page, '');
    const radius = (vars: Record<string, string>) =>
      page.evaluate((style) => {
        const box = document.createElement('div');
        box.className = 'concentric';
        for (const [name, value] of Object.entries(style)) box.style.setProperty(name, value);
        document.body.append(box);
        const css = getComputedStyle(box);
        const result = [css.borderTopLeftRadius];
        box.remove();
        return result[0];
      }, vars);
    const base = { '--outer-rx': '20px', '--outer-ry': '20px', '--outer-border': '1px' };
    // Rule 1: 20 − 8 − 1 = 11.
    expect(
      await radius({ ...base, '--gap-x': '8px', '--gap-y': '8px', '--own-radius': '12px' }),
    ).toBe('11px');
    // Rule 2: 20 − 14 − 1 = 5 < 12 / 2, back to the own radius 12.
    expect(
      await radius({ ...base, '--gap-x': '14px', '--gap-y': '14px', '--own-radius': '12px' }),
    ).toBe('12px');
    // Rule 3: x 20 − 4 − 1 = 15, y 20 − 10 − 1 = 9 (≥ 6).
    expect(
      await radius({ ...base, '--gap-x': '4px', '--gap-y': '10px', '--own-radius': '12px' }),
    ).toBe('15px 9px');
  });

  test('cards and their nested boxes use the system', async ({ page }) => {
    await open(page, 'mehl/');
    await page.evaluate(() => document.querySelectorAll('details').forEach((d) => (d.open = true)));
    const radius = (selector: string) =>
      page
        .locator(selector)
        .first()
        .evaluate((el) => getComputedStyle(el).borderTopLeftRadius);
    // Z-04b (Valentin, 2026-12-22: "Übernehmen: … Z-04b"): on the flour page
    // the card radius is 0, so the system gives 0 to every nested box.
    expect(await radius('.menu-card')).toBe('0px');
    expect(await radius('[data-overview-row]')).toBe('0px');
    expect(await radius('[data-flour-row]')).toBe('0px');
    expect(await radius('.menu-card .origin-video')).toBe('0px');
    expect(await radius('.menu-card .origin-video__media')).toBe('0px');
  });
});

test.describe('43. Vollkorn variant boxes', () => {
  test('one row when wide, otherwise Hell | Dunkel above Weizen | Weizen + Dinkel, aligned', async ({
    page,
  }, testInfo) => {
    await open(page, 'rezepte/br-02-halbvollkornbrot/');
    const firstBox = (axis: string) =>
      page
        .locator(`.recipe-toggles__button[data-axis="${axis}"]`)
        .first()
        .evaluate((el) => {
          const box = el.getBoundingClientRect();
          return { x: Math.round(box.left), y: Math.round(box.top) };
        });
    const mobile = testInfo.project.name.startsWith('mobile');
    if (!mobile) {
      const wide = [await firstBox('basis'), await firstBox('vollkorn')];
      expect(wide[1].y).toBe(wide[0].y);
      // Narrow desktop: the groups wrap, but the boxes start at the same x.
      await page.setViewportSize({ width: 784, height: 1000 });
    }
    // Both boxes in one reading: from 768 to 1023px the page goes to one
    // column (full review), and a reading on each side of that layout pass
    // compares two different layouts.
    const [basis, vollkorn] = await page.evaluate(() =>
      ['basis', 'vollkorn'].map((axis) => {
        const box = document
          .querySelector(`.recipe-toggles__button[data-axis="${axis}"]`)!
          .getBoundingClientRect();
        return { x: Math.round(box.left), y: Math.round(box.top) };
      }),
    );
    expect(vollkorn.y).toBeGreaterThan(basis.y);
    expect(vollkorn.x).toBe(basis.x);
  });
});

test.describe('Answers round 7', () => {
  // Valentin, 2026-12-20 (replaces the round 7 answer "the variant with
  // photos"): a normal visit opens the first variant of the toggle bar.
  test('the first variant of the toggle bar is preselected (BR-01 Pain de Campagne, BR-02 Hell mit Weizen)', async ({
    page,
  }) => {
    await open(page, 'rezepte/br-01-weizenbrot/');
    const variants = page.locator('.recipe-toggles [data-recipe-option="variant"]');
    // Toggle order stays as listed; only the preselection changes.
    expect(
      await variants
        .locator('.recipe-toggles__name')
        .evaluateAll((names) => names.map((name) => name.textContent?.trim())),
    ).toEqual(['Pain de Campagne', 'Weißbrot', 'Landbrot']);
    await expect(variants.filter({ hasText: 'Pain de Campagne' })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
    await expect(page.locator('a', { hasText: 'PDF laden' })).toHaveAttribute(
      'href',
      /pdf\/br-01-weizenbrot\.pdf$/,
    );
    await open(page, 'rezepte/br-02-halbvollkornbrot/');
    await expect(
      page.locator('[data-axis="basis"][aria-pressed="true"] .recipe-toggles__name'),
    ).toHaveText('Hell');
    await expect(
      page.locator('[data-axis="vollkorn"][aria-pressed="true"] .recipe-toggles__name'),
    ).toHaveText('Weizen');
  });

  // Valentin, round 9: the crumb keeps its full size; the aside no longer
  // shrinks it to fit laptop screens (tests/round9.spec.ts).

  test('basket line at 1× names both baskets and keeps the sizes whole', async ({
    page,
  }, testInfo) => {
    test.skip(
      testInfo.project.name.startsWith('mobile'),
      'the parts list is in the sheet on mobile',
    );
    await page.setViewportSize({ width: 1280, height: 800 });
    await open(page, 'rezepte/br-01-weizenbrot/');
    const basket = page.locator('.recipe-aside [data-basket]');
    expect(plain(await basket.innerText())).toBe('gärkorb rund ø 22 cm');
    expect(await basket.innerText()).toContain('ø 22 cm');
  });
});
