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
  await open(page, '');
  const overview = page.locator('#mehl-uebersicht');
  await overview.locator('summary').click();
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
    'VOLLKORNBROT',
    [
      [
        'T65/T55/550 S-Fit + Weizenvollkorn',
        'Hell · Weizen',
        'Helle, lockere Krume. Mild und weizig.',
      ],
      [
        'T65/T55/550 S-Fit + Weizen- und Dinkelvollkorn',
        'Hell · Weizen + Dinkel',
        'Helle Krume, zartere Kruste und die nussige Note vom Dinkel.',
      ],
      [
        '1050 + Weizenvollkorn',
        'Dunkel · Weizen',
        'Dunkle Krume und ein kräftiger, weiziger Geschmack.',
      ],
      [
        '1050 + Weizen- und Dinkelvollkorn',
        'Dunkel · Weizen + Dinkel',
        'Volles Getreidearoma mit nussiger Dinkelnote.',
      ],
    ],
  ],
  [
    'ROGGENMISCHBROT',
    [
      [
        'T65/T55/550 S-Fit + Roggenvollkorn',
        'Mischbrot',
        'Feine Roggensäure, helle Kruste und lange frisch.',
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
  test('home order: Mehle, overview, FAQ', async ({ page }) => {
    await open(page, '');
    const order = await page
      .locator('[data-home-section]')
      .evaluateAll((nodes) => nodes.map((node) => (node as HTMLElement).dataset.homeSection));
    const flours = order.indexOf('flours');
    expect(order.slice(flours, flours + 3)).toEqual(['flours', 'flour-overview', 'lessons']);
    for (const section of ['flours', 'flour-overview'])
      await expect(page.locator(`[data-home-section="${section}"] summary h2`)).toHaveCSS(
        'text-transform',
        'uppercase',
      );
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

  test('styles: accent heading and bread, italic serif description, hover background', async ({
    page,
  }, testInfo) => {
    const overview = await openOverview(page);
    const accent = 'rgb(26, 53, 196)';
    await expect(overview.locator('.menu-card__title').first()).toHaveCSS('color', accent);
    await expect(overview.locator('[data-overview-bread]').first()).toHaveCSS('color', accent);
    await expect(overview.locator('[data-overview-flours]').first()).toHaveCSS(
      'font-weight',
      '500',
    );
    const description = overview.locator('.menu-card__description').first();
    await expect(description).toHaveCSS('font-style', 'italic');
    expect(await description.evaluate((el) => getComputedStyle(el).fontFamily)).toContain(
      'Source Serif 4',
    );
    await expect(description).toHaveCSS('color', 'rgb(74, 72, 69)');
    if (!testInfo.project.name.startsWith('mobile')) {
      const row = overview.locator('[data-overview-row]').first();
      const before = await row.evaluate((el) => getComputedStyle(el).backgroundColor);
      await row.hover();
      await expect
        .poll(() => row.evaluate((el) => getComputedStyle(el).backgroundColor))
        .not.toBe(before);
    }
  });

  test('cards stacked in full width (no grid); hover radius concentric with the card', async ({
    page,
  }) => {
    const overview = await openOverview(page);
    const cards = overview.locator('[data-overview-card]');
    const boxes = await cards.evaluateAll((nodes) =>
      nodes.map((node) => node.getBoundingClientRect().toJSON()),
    );
    for (const box of boxes) {
      expect(Math.abs(box.x - boxes[0].x)).toBeLessThanOrEqual(1);
      expect(Math.abs(box.width - boxes[0].width)).toBeLessThanOrEqual(1);
    }
    for (let i = 1; i < boxes.length; i++) expect(boxes[i].y).toBeGreaterThan(boxes[i - 1].bottom);
    const body = await overview.locator('.home-fold__body').boundingBox();
    expect(Math.abs(boxes[0].width - body!.width)).toBeLessThanOrEqual(1);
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
    expect(row).toBeCloseTo(card.radius - card.padding - card.border, 1);
  });

  test('leader on desktop; stacked without leader on mobile', async ({ page }, testInfo) => {
    const overview = await openOverview(page);
    const row = overview.locator('[data-overview-row]').first();
    const leader = row.locator('.menu-card__leader');
    const flourBox = (await row.locator('[data-overview-flours]').boundingBox())!;
    const breadBox = (await row.locator('[data-overview-bread]').boundingBox())!;
    if (testInfo.project.name.startsWith('mobile')) {
      await expect(leader).toBeHidden();
      expect(breadBox.y).toBeGreaterThanOrEqual(flourBox.y + flourBox.height - 1);
    } else {
      await expect(leader).toBeVisible();
      await expect(leader).toHaveCSS('border-bottom-style', 'dotted');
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
      'rezepte/br-02-vollkornbrot/',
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
    expect(plain(formatBasket(1, 'gärkorb rund ø 22 cm oder oval 25 × 15 cm'))).toBe(
      'gärkorb rund ø 22 cm oder oval 25 × 15 cm',
    );
    expect(formatBasket(0.5, 'gärkorb rund ø 22 cm oder oval 25 × 15 cm')).toBe(
      'kleinerer gärkorb',
    );
    expect(formatBasket(1.5, 'gärkorb rund ø 22 cm oder oval 25 × 15 cm')).toBe('größerer gärkorb');
    expect(formatBasket(2, 'gärkorb rund ø 22 cm oder oval 25 × 15 cm')).toBe('2 gärkörbe');
    expect(plain(formatBasket(2, 'backform, ca. 30 × 20 cm'))).toBe(
      'bei 1×: backform, ca. 30 × 20 cm',
    );
  });

  test('no "oval 30 cm" left on recipe pages and PDF sheets', async ({ page }, testInfo) => {
    test.skip(testInfo.project.name.startsWith('mobile'), 'runs once per desktop project');
    for (const path of ['rezepte/br-01-weizenbrot/', 'pdf/br-01-weizenbrot/']) {
      await open(page, path);
      expect(await page.content()).not.toContain('oval 30');
      await expect(page.locator('body')).toContainText('gärkorb rund ø 22 cm oder oval 25 × 15 cm');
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
  test('fills a square frame without paper margins', async ({ page }, testInfo) => {
    test.skip(testInfo.project.name.startsWith('mobile'), 'the crumb photo is desktop only');
    // Tall enough for the full-width photo (round 7 answers: on laptops it shrinks).
    await page.setViewportSize({ width: 1512, height: 1400 });
    await open(page, 'rezepte/br-01-weizenbrot/');
    // Round 7, block 47 and answers: the photo belongs to Landbrot, preselected.
    await expect(
      page
        .locator('.recipe-toggles [data-recipe-option="variant"]')
        .filter({ hasText: 'Landbrot' }),
    ).toHaveAttribute('aria-pressed', 'true');
    const frame = page.locator('.recipe-aside__crumb:visible');
    const img = frame.locator('img');
    await img.scrollIntoViewIfNeeded();
    const [frameBox, imgBox] = [(await frame.boundingBox())!, (await img.boundingBox())!];
    expect(Math.abs(imgBox.width - imgBox.height)).toBeLessThanOrEqual(1);
    expect(Math.abs(imgBox.width - (frameBox.width - 4))).toBeLessThanOrEqual(1);
    await expect(img).toHaveCSS('object-fit', 'cover');
  });
});

test.describe('46/48. mill video large beside Molen de Windotter', () => {
  test('mp4 only, muted loop inline with poster; right of the rows or below on mobile', async ({
    page,
  }, testInfo) => {
    await open(page, '');
    const flours = page.locator('[data-home-section="flours"]');
    await flours.locator('summary').click();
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
    expect(box.width).toBeGreaterThanOrEqual(240);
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
  const crumb = (page: Page) => page.locator('.recipe-aside__crumb:visible');

  test('BR-01: Landbrot has the photos, the others "foto folgt"', async ({ page }, testInfo) => {
    const desktop = !testInfo.project.name.startsWith('mobile');
    await open(page, 'rezepte/br-01-weizenbrot/');
    // Round 7 answers: Landbrot (the variant with photos) is preselected.
    const buttons = page.locator('.recipe-toggles [data-recipe-option="variant"]');
    await expect(buttons.filter({ hasText: 'Landbrot' })).toHaveAttribute('aria-pressed', 'true');
    await expect(heroImage(page)).toHaveCount(1);
    await expect(heroImage(page)).toHaveAttribute('alt', 'Weizenbrot, Landbrot');
    await expect(heroPlaceholder(page)).toHaveCount(0);
    if (desktop) {
      await expect(crumb(page).locator('img')).toHaveCount(1);
      await expect(crumb(page).locator('.photo-pending-tag')).toHaveCount(0);
    }
    await buttons.filter({ hasText: 'Weißbrot' }).click();
    await expect(heroPlaceholder(page)).toHaveText('foto folgt');
    await expect(heroImage(page)).toHaveCount(0);
    if (desktop) await expect(crumb(page).locator('.photo-placeholder')).toHaveCount(1);
    await buttons.filter({ hasText: 'Pain de Campagne' }).click();
    await expect(heroPlaceholder(page)).toHaveText('foto folgt');
  });

  test('BR-02: only Dunkel · Weizen + Dinkel has the photos', async ({ page }) => {
    await open(page, 'rezepte/br-02-vollkornbrot/');
    await expect(heroImage(page)).toHaveAttribute('alt', 'Vollkornbrot, Dunkel · Weizen + Dinkel');
    await page.locator('.recipe-toggles [data-axis="basis"][data-value="mild"]').click();
    await expect(heroPlaceholder(page)).toHaveText('foto folgt');
  });

  test('toast keeps its photos with a visible "foto folgt" tag', async ({ page }, testInfo) => {
    await open(page, 'rezepte/br-05-sauerteig-toast/');
    await expect(heroImage(page)).toHaveCount(1);
    await expect(page.locator('.recipe-hero__pending')).toBeVisible();
    await expect(page.locator('.recipe-hero__pending')).toHaveText('foto folgt');
    if (!testInfo.project.name.startsWith('mobile'))
      await expect(crumb(page).locator('.photo-pending-tag')).toBeVisible();
  });

  test('placeholder: calm area in 4:3 with handwriting', async ({ page }) => {
    await open(page, 'rezepte/br-03-roggenmischbrot/');
    const placeholder = heroPlaceholder(page);
    const box = (await placeholder.boundingBox())!;
    expect(Math.abs(box.width / box.height - 4 / 3)).toBeLessThan(0.02);
    expect(
      await placeholder
        .locator('.photo-placeholder__label')
        .evaluate((el) => getComputedStyle(el).fontFamily),
    ).toContain('Rock Salt');
  });

  test('overview: camera only at Landbrot and Dunkel · Weizen + Dinkel', async ({ page }) => {
    const overview = await openOverview(page);
    const triggers = overview.locator('[data-crumb-photo] .crumb-photo__trigger');
    await expect(triggers).toHaveCount(2);
    await expect(triggers.nth(0)).toHaveAttribute('aria-label', 'Krumenfoto: Landbrot');
    await expect(triggers.nth(1)).toHaveAttribute(
      'aria-label',
      'Krumenfoto: Dunkel · Weizen + Dinkel',
    );
  });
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
          'Mit Malz, bräunt gut und schmeckt kräftig. Gut für Baguette, Landbrot und Standardbrot.',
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
        // Round 8, block 54: "Type unbekannt." removed.
        ['Weizenmehl', '10,6 g', 'Für helle Brote, gemischt mit stärkerem Mehl.'],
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
    await open(page, '');
    const section = page.locator('[data-home-section="flours"]');
    await section.locator('summary').click();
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
        await expect(row.locator('.menu-card__leader')).toHaveCount(1);
      }
    }
    // No fibre values and no "keine Angabe" on the cards (the rule text below
    // the cards may name Ballaststoffe).
    await expect(section.locator('[data-flour-cards]')).not.toContainText(
      /keine Angabe|Ballaststoff/,
    );
    await expect(section.locator('.menu-card__description').first()).toHaveCSS(
      'font-style',
      'italic',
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

  test('cards and their nested boxes use the system', async ({ page }, testInfo) => {
    await open(page, '');
    await page.evaluate(() => document.querySelectorAll('details').forEach((d) => (d.open = true)));
    const radius = (selector: string) =>
      page
        .locator(selector)
        .first()
        .evaluate((el) => getComputedStyle(el).borderTopLeftRadius);
    expect(await radius('.menu-card')).toBe('20px');
    expect(await radius('[data-overview-row]')).toBe('11px');
    expect(await radius('[data-flour-row]')).toBe('11px');
    const mobile = testInfo.project.name.startsWith('mobile');
    expect(await radius('.menu-card .origin-video')).toBe(mobile ? '0px' : '7px');
    expect(await radius('.menu-card .origin-video__media')).toBe(mobile ? '0px' : '1px');
  });
});

test.describe('43. Vollkorn variant boxes', () => {
  test('one row when wide, otherwise Hell | Dunkel above Weizen | Weizen + Dinkel, aligned', async ({
    page,
  }, testInfo) => {
    await open(page, 'rezepte/br-02-vollkornbrot/');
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
    const basis = await firstBox('basis');
    const vollkorn = await firstBox('vollkorn');
    expect(vollkorn.y).toBeGreaterThan(basis.y);
    expect(vollkorn.x).toBe(basis.x);
  });
});

test.describe('Answers round 7', () => {
  test('the variant with photos is preselected (BR-01 Landbrot, BR-02 Dunkel · Weizen + Dinkel)', async ({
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
    await expect(variants.filter({ hasText: 'Landbrot' })).toHaveAttribute('aria-pressed', 'true');
    await expect(page.locator('a', { hasText: 'PDF laden' })).toHaveAttribute(
      'href',
      /pdf\/br-01-weizenbrot\.pdf$/,
    );
    await open(page, 'rezepte/br-02-vollkornbrot/');
    await expect(
      page.locator('[data-axis="basis"][aria-pressed="true"] .recipe-toggles__name'),
    ).toHaveText('Dunkel');
    await expect(page.locator('[data-axis="vollkorn"][aria-pressed="true"]')).toContainText(
      'Weizen + Dinkel',
    );
  });

  test('BR-01 aside fits laptop screens, the crumb photo stays square', async ({
    page,
  }, testInfo) => {
    test.skip(testInfo.project.name.startsWith('mobile'), 'the sticky aside is desktop only');
    for (const viewport of [
      { width: 1280, height: 800 },
      { width: 1512, height: 982 },
    ]) {
      await page.setViewportSize(viewport);
      await open(page, 'rezepte/br-01-weizenbrot/');
      for (const variant of ['Landbrot', 'Pain de Campagne', 'Weißbrot']) {
        await page
          .locator('.recipe-toggles [data-recipe-option="variant"]')
          .filter({ hasText: variant })
          .click();
        const aside = page.locator('.recipe-aside');
        const asideHeight = await aside.evaluate((el) => el.getBoundingClientRect().height);
        expect(asideHeight + 24, `${variant} at ${viewport.width}`).toBeLessThanOrEqual(
          viewport.height,
        );
        // Every box is whole: none ends below the aside.
        const overflow = await aside.evaluate((el) => {
          const bottom = el.getBoundingClientRect().bottom;
          return Math.max(
            ...[...el.children]
              .filter((child) => (child as HTMLElement).offsetParent)
              .map((child) => child.getBoundingClientRect().bottom - bottom),
          );
        });
        expect(overflow).toBeLessThanOrEqual(0.5);
        const photo = page.locator('.recipe-aside__crumb:visible .detail-photo__img');
        const box = (await photo.boundingBox())!;
        expect(Math.abs(box.width - box.height)).toBeLessThanOrEqual(1);
        expect(box.width).toBeGreaterThan(40);
      }
    }
  });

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
    expect(plain(await basket.innerText())).toBe('gärkorb rund ø 22 cm oder oval 25 × 15 cm');
    expect(await basket.innerText()).toContain('25 × 15 cm');
    expect(await basket.innerText()).toContain('ø 22 cm');
  });
});
