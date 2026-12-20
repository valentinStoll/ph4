import type { Page } from '@playwright/test';
import { test, expect } from './fixtures';
import { basePath } from '../scripts/serve-dist.mjs';

// Round 12.

async function open(page: Page, path: string) {
  await page.goto(`${basePath()}${path}`);
  await page.evaluate(() => document.fonts.ready);
  await page.evaluate(
    () => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done))),
  );
}

const isMobile = (name: string) => name.startsWith('mobile');

/**
 * Every shown photo from src/assets/photos: its frame (untransformed size)
 * has the file's ratio and no object-fit: cover, so nothing is cut.
 */
async function photoFrames(page: Page) {
  return page.evaluate(async () => {
    const images = [...document.querySelectorAll<HTMLImageElement>('img')].filter(
      (img) => img.currentSrc.includes('/_astro/') && img.getClientRects().length > 0,
    );
    await Promise.all(images.map((img) => img.decode().catch(() => undefined)));
    return images.map((img) => ({
      file: decodeURIComponent(img.currentSrc.split('/').pop()!).split('.')[0],
      fileRatio: img.naturalWidth / img.naturalHeight,
      frameRatio: img.offsetWidth / img.offsetHeight,
      fit: getComputedStyle(img).objectFit,
    }));
  });
}

function expectWhole(frames: Awaited<ReturnType<typeof photoFrames>>, where: string) {
  expect(frames.length, `${where}: photos found`).toBeGreaterThan(0);
  for (const frame of frames) {
    expect(frame.fit, `${where} ${frame.file}`).not.toBe('cover');
    expect(
      Math.abs(frame.frameRatio - frame.fileRatio) / frame.fileRatio,
      `${where} ${frame.file}: frame ${frame.frameRatio.toFixed(3)} vs file ${frame.fileRatio.toFixed(3)}`,
    ).toBeLessThan(0.01);
  }
}

test.describe('70. photos are never cut', () => {
  for (const path of [
    'rezepte/br-01-weizenbrot/?variante=herzhaft',
    'rezepte/br-02-vollkornbrot/?variante=standard',
    'rezepte/br-05-sauerteig-toast/',
    'starter/',
  ]) {
    test(`/${path}: every photo in its file's ratio`, async ({ page }) => {
      await open(page, path);
      await page.evaluate(async () => {
        for (let y = 0; y < document.body.scrollHeight; y += 400) {
          scrollTo(0, y);
          await new Promise((done) => setTimeout(done, 20));
        }
      });
      expectWhole(await photoFrames(page), path);
    });
  }

  test('home: recipe row previews, overview previews and the about photo', async ({
    page,
  }, testInfo) => {
    await open(page, '');
    const rows = page.locator('.recipe-row').filter({ has: page.locator('img.recipe-row__img') });
    for (const row of await rows.all()) {
      await row.scrollIntoViewIfNeeded();
      if (isMobile(testInfo.project.name))
        await row.evaluate((r) => r.setAttribute('data-active', ''));
      else await row.hover();
      await page.waitForTimeout(450);
      const img = row.locator('img.recipe-row__img');
      const frame = await img.evaluate(async (el: HTMLImageElement) => {
        await el.decode().catch(() => undefined);
        return {
          file: el.currentSrc,
          fileRatio: el.naturalWidth / el.naturalHeight,
          frameRatio: el.offsetWidth / el.offsetHeight,
          fit: getComputedStyle(el).objectFit,
        };
      });
      expectWhole([frame], 'recipe row');
      if (isMobile(testInfo.project.name))
        await row.evaluate((r) => r.removeAttribute('data-active'));
    }
    if (!isMobile(testInfo.project.name)) {
      await page.locator('#mehl-uebersicht summary').click();
      for (const bread of await page
        .locator('.overview-bread')
        .filter({ has: page.locator('[data-overview-photo] img') })
        .all()) {
        await bread.scrollIntoViewIfNeeded();
        await bread.locator('a').first().hover();
        await expect(bread.locator('[data-overview-photo] img')).toBeVisible();
      }
    }
    // Leave the last bread name first: otherwise its preview can close while
    // photoFrames awaits the decode, and the frame measures 0 x 0 (NaN ratio).
    await page.mouse.move(0, 0);
    await expect(page.locator('[data-overview-photo] img').filter({ visible: true })).toHaveCount(
      0,
    );
    await page.locator('.home-about').scrollIntoViewIfNeeded();
    expectWhole(await photoFrames(page), 'home');
  });
});

test.describe('68. Mehl note under the description, short arrow at it', () => {
  for (const slug of ['br-01-weizenbrot', 'br-02-vollkornbrot', 'br-05-sauerteig-toast']) {
    test(`${slug}: under the description on every width, nothing crossed`, async ({
      page,
    }, testInfo) => {
      const widths = isMobile(testInfo.project.name) ? [0] : [1512, 1280, 820];
      for (const width of widths) {
        if (width) await page.setViewportSize({ width, height: 900 });
        await open(page, `rezepte/${slug}/`);
        // No note at the boxes any more (blocks 63/65).
        await expect(page.locator('.recipe-toggles [data-margin-note]')).toHaveCount(0);
        const note = page.locator('[data-flour-overview-note]');
        await expect(note).toBeVisible();
        await expect(note).toHaveAttribute('href', /#mehl-uebersicht$/);
        await expect(note.locator('.margin-note__text')).toHaveText(
          'welches mehl was ergibt? hier lang',
        );
        const geometry = await note.evaluate((link) => {
          const shaft = link.querySelector<SVGPathElement>('[data-arrow-shaft]')!;
          const tip = shaft
            .getPointAtLength(shaft.getTotalLength())
            .matrixTransform(shaft.getScreenCTM()!);
          // Block 77: the reserved area of all the recipe's descriptions.
          const lines = [
            ...link
              .closest('.recipe-variant-info')!
              .querySelectorAll('.recipe-variant-info__texts > p'),
          ].flatMap((paragraph) => {
            const range = document.createRange();
            range.selectNodeContents(paragraph);
            return [...range.getClientRects()];
          });
          const arrow = link.querySelector('svg')!.getBoundingClientRect();
          return {
            tip: { x: tip.x, y: tip.y },
            left: Math.min(...lines.map((line) => line.left)),
            right: Math.max(...lines.map((line) => line.right)),
            bottom: Math.max(...lines.map((line) => line.bottom)),
            arrowHeight: arrow.height,
            toggles: document.querySelector('.recipe-toggles')!.getBoundingClientRect().bottom,
          };
        });
        const where = `${slug} @${width || 'phone'}`;
        // Block 25: tip just under the description, in the middle 30 % of its lines.
        const span = geometry.right - geometry.left;
        expect(geometry.tip.x, where).toBeGreaterThanOrEqual(geometry.left + span * 0.35);
        expect(geometry.tip.x, where).toBeLessThanOrEqual(geometry.left + span * 0.65);
        expect(geometry.tip.y, where).toBeGreaterThanOrEqual(geometry.bottom);
        expect(geometry.tip.y, where).toBeLessThanOrEqual(geometry.bottom + 16);
        // Short and direct; it starts below the toggles' rule, so crosses no line.
        expect(geometry.arrowHeight, where).toBeLessThan(40);
        expect(geometry.tip.y, where).toBeGreaterThan(geometry.toggles);
      }
    });
  }
});

test.describe('77. the Mehl note does not move on a variant switch', () => {
  for (const slug of [
    'br-01-weizenbrot',
    'br-02-vollkornbrot',
    'br-03-roggenmischbrot',
    'br-05-sauerteig-toast',
  ]) {
    test(`${slug}: the description keeps the height of the longest, note and body stay put`, async ({
      page,
    }, testInfo) => {
      const widths = isMobile(testInfo.project.name) ? [0] : [1512, 1280, 820];
      for (const width of widths) {
        if (width) await page.setViewportSize({ width, height: 900 });
        await open(page, `rezepte/${slug}/`);
        const measure = () =>
          page.evaluate(() => {
            const top = (selector: string) =>
              Math.round(document.querySelector(selector)!.getBoundingClientRect().top + scrollY);
            const left = Math.round(
              document.querySelector('[data-flour-overview-note]')!.getBoundingClientRect().left,
            );
            return { note: top('[data-flour-overview-note]'), body: top('.recipe-body'), left };
          });
        const start = await measure();
        const ids = await page
          .locator('.recipe-variant-info__texts > p')
          .evaluateAll((paragraphs) => paragraphs.map((p) => (p as HTMLElement).dataset.variant!));
        for (const id of ids) {
          await page.goto(`${basePath()}rezepte/${slug}/?variante=${id}`);
          await page.evaluate(() => document.fonts.ready);
          await expect(page.locator('[data-recipe]')).toHaveAttribute('data-active-variant', id);
          expect(await measure(), `${slug} ${id} @${width || 'phone'}`).toEqual(start);
          // Only the active description can be seen or read.
          const shown = page.locator('.recipe-variant-info__texts > p:visible');
          await expect(shown).toHaveCount(1);
          await expect(shown).toHaveAttribute('data-variant', id);
        }
        // Switching by the toggle moves nothing either.
        const option = page.locator('.recipe-toggles [data-recipe-option]').first();
        await option.click();
        expect(await measure()).toEqual(start);
      }
    });
  }
});

/** The sheet look of blocks 69 and 76: 2px ink frame on lighter paper. */
async function expectSheet(page: Page, selector: string) {
  const sheet = page.locator(selector);
  await expect(sheet).toHaveCSS('border-top-width', '2px');
  await expect(sheet).toHaveCSS('border-top-style', 'solid');
  await expect(sheet).toHaveCSS('border-top-color', 'rgb(17, 17, 17)');
  await expect(sheet).toHaveCSS('background-color', 'rgb(236, 234, 228)');
  await expect(sheet).toHaveCSS('border-top-left-radius', '0px');
}

test.describe('69. Über pH4 on its own sheet (variant B)', () => {
  test('heading, text and photo inside one framed sheet; no DETAIL bar', async ({ page }) => {
    await open(page, '');
    await expectSheet(page, '.home-about .home-sheet');
    const sheet = page.locator('.home-about .home-sheet');
    await expect(sheet.locator('h2')).toHaveText('Über pH4');
    await expect(sheet.locator('.home-about__text p')).toHaveCount(6);
    await expect(sheet.locator('.home-about__photo img')).toBeVisible();
    await expect(sheet.locator('.home-about__photo figcaption')).toHaveCount(0);
  });
});

test.describe('76. Mehle and the overview on one sheet', () => {
  test('kicker, both folds split by a rule, section gaps as elsewhere', async ({
    page,
  }, testInfo) => {
    await open(page, '');
    await expectSheet(page, '.home-flour .home-sheet');
    const sheet = page.locator('.home-flour .home-sheet');
    const kicker = sheet.locator('.home-sheet__kicker');
    await expect(kicker).toHaveText('Alles zum Mehl');
    await expect(kicker).toHaveCSS('text-transform', 'uppercase');
    await expect(kicker).toHaveCSS(
      'color',
      await page.evaluate(() => {
        const probe = document.createElement('span');
        probe.style.color = 'var(--accent)';
        document.body.append(probe);
        const color = getComputedStyle(probe).color;
        probe.remove();
        return color;
      }),
    );
    const font = await kicker.evaluate((el) => getComputedStyle(el).fontFamily);
    expect(font.toLowerCase()).toContain('mono');
    await expect(sheet.locator('section.home-fold')).toHaveCount(3);
    await expect(sheet.locator('#mehl-vorrat')).toBeVisible();
    await expect(sheet.locator('#mehle')).toBeVisible();
    await expect(sheet.locator('#mehl-uebersicht')).toBeVisible();
    const overview = sheet.locator('#mehl-uebersicht');
    await expect(overview).toHaveCSS('border-top-width', '2px');
    await expect(overview).toHaveCSS('border-top-style', 'solid');

    const gaps = await page.evaluate(() => {
      const box = (s: string) => document.querySelector(s)!.getBoundingClientRect();
      const recipesEnd = box('.home-recipes').bottom;
      const recipesPadding = parseFloat(
        getComputedStyle(document.querySelector('.home-recipes')!).paddingBottom,
      );
      const lessons = document.querySelector('.home-lessons')!;
      return {
        above: box('.home-flour__sheet').top - (recipesEnd - recipesPadding),
        below:
          box('.home-lessons').top +
          parseFloat(getComputedStyle(lessons).paddingTop) -
          box('.home-flour__sheet').bottom,
      };
    });
    // Design round M-06: one --section-gap on the phone too (was 30 above, 34 below).
    const expected = isMobile(testInfo.project.name) ? [30, 30] : [120, 120];
    expect(Math.round(gaps.above)).toBe(expected[0]);
    expect(Math.round(gaps.below)).toBe(expected[1]);
  });
});

test.describe('75. variant names "mit" and crumb captions per variant', () => {
  const captions: Array<[string, string, string]> = [
    ['br-01-weizenbrot', 'herzhaft', 'krume vom landbrot'],
    ['br-01-weizenbrot', 'malzig', 'krume vom pain de campagne'],
    ['br-02-vollkornbrot', 'standard', 'krume vom vollkornbrot, dunkel mit weizen + dinkel'],
    ['br-02-vollkornbrot', 'mild-weizen', 'krume vom vollkornbrot, hell mit weizen'],
    ['br-03-roggenmischbrot', 'mild', 'krume vom mischbrot'],
    ['br-05-sauerteig-toast', 'dinkelvollkorn', 'krume vom dinkelvollkorn'],
    ['br-04-saatenbrot', '', 'krume vom saatenbrot'],
    ['br-06-focaccia', '', 'krume von der focaccia'],
  ];
  for (const [slug, variant, caption] of captions) {
    test(`${slug} ${variant || 'only variant'}: "${caption}"`, async ({ page }, testInfo) => {
      test.skip(isMobile(testInfo.project.name), 'the crumb frame is desktop only');
      await open(page, `rezepte/${slug}/${variant ? `?variante=${variant}` : ''}`);
      const frame = page.locator('.recipe-aside__crumb:visible');
      await expect(frame).toHaveCount(1);
      await expect(frame.locator('.detail-photo__caption')).toHaveText(
        new RegExp(`${caption.replace(/[+]/g, '\\+')}$`),
      );
    });
  }

  test('BR-02 shows "… mit …" on the page and in the overview links; old ids still work', async ({
    page,
  }) => {
    await open(page, 'rezepte/br-02-vollkornbrot/?variante=herzhaft-weizen');
    const caption = page.locator(
      '.recipe-aside__crumb[data-variant="herzhaft-weizen"] .detail-photo__caption',
    );
    await expect(caption).toHaveText(/krume vom vollkornbrot, dunkel mit weizen$/);
    await expect(
      page.locator('.recipe-aside__crumb[data-variant="herzhaft-weizen"]'),
    ).not.toHaveAttribute('hidden');
    const html = await page.content();
    expect(html).not.toContain('Dunkel · Weizen');
    expect(html).not.toContain('Hell · Weizen');
    await open(page, '');
    const links = await page
      .locator('#mehl-uebersicht a[href*="br-02-vollkornbrot"]')
      .evaluateAll((anchors) => anchors.map((a) => (a.textContent ?? '').trim()));
    expect(links).toEqual(
      expect.arrayContaining([
        'Hell mit Weizen',
        'Hell mit Weizen + Dinkel',
        'Dunkel mit Weizen',
        'Dunkel mit Weizen + Dinkel',
      ]),
    );
  });
});

test.describe('72. touch: eye next to each bread name opens the crumb photo', () => {
  test('desktop keeps the hover popup and shows no eye', async ({ page }, testInfo) => {
    test.skip(isMobile(testInfo.project.name), 'desktop only');
    await open(page, '');
    await page.locator('#mehl-uebersicht summary').click();
    await expect(page.locator('[data-crumb-eye]').first()).toBeHidden();
  });

  test('overlay with photo or "foto folgt", X, outside tap, Escape, scroll lock, focus back', async ({
    page,
  }, testInfo) => {
    test.skip(!isMobile(testInfo.project.name), 'touch devices only');
    await open(page, '');
    await page.locator('#mehl-uebersicht summary').click();
    const eyes = page.locator('#mehl-uebersicht [data-crumb-eye]');
    const rows = page.locator('#mehl-uebersicht [data-overview-row]');
    await expect(eyes).toHaveCount(await rows.count());
    await expect(eyes.first()).toBeVisible();

    const dialog = page.locator('[data-crumb-overlay]');
    const landbrot = page.locator('[data-crumb-eye][data-bread="Landbrot"]');
    // The name stays the recipe link.
    await expect(
      landbrot.locator('xpath=preceding-sibling::a[@data-overview-bread]'),
    ).toHaveAttribute('href', /br-01-weizenbrot\/\?variante=herzhaft$/);

    await landbrot.tap();
    await expect(dialog).toBeVisible();
    const img = dialog.locator('[data-crumb-overlay-img]');
    await expect(img).toBeVisible();
    await expect
      .poll(() => img.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth))
      .toBeGreaterThan(0);
    const shape = await img.evaluate((el: HTMLImageElement) => {
      const box = el.getBoundingClientRect();
      return {
        frame: box.width / box.height,
        file: el.naturalWidth / el.naturalHeight,
        fit: getComputedStyle(el).objectFit,
      };
    });
    expect(Math.abs(shape.frame / shape.file - 1)).toBeLessThan(0.01);
    expect(shape.fit).not.toBe('cover');
    await expect(page.locator('[data-crumb-overlay-close]')).toBeFocused();
    expect(await page.evaluate(() => getComputedStyle(document.documentElement).overflow)).toBe(
      'hidden',
    );
    await page.locator('[data-crumb-overlay-close]').tap();
    await expect(dialog).toBeHidden();
    await expect(landbrot).toBeFocused();
    // The `close` event (lock release) is queued after close().
    await expect
      .poll(() => page.evaluate(() => getComputedStyle(document.documentElement).overflow))
      .not.toBe('hidden');

    // No photo: "foto folgt"; closes on Escape.
    // Pain de Campagne has no photo yet (Weißbrot has one since 2026-12-20).
    const painDeCampagne = page.locator('[data-crumb-eye][data-bread="Pain de Campagne"]');
    await painDeCampagne.tap();
    await expect(dialog.locator('[data-crumb-overlay-placeholder]')).toBeVisible();
    await expect(dialog).toContainText('foto folgt');
    await expect(img).toBeHidden();
    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden();
    await expect(painDeCampagne).toBeFocused();

    // A tap outside the photo closes it.
    await landbrot.tap();
    await expect(dialog).toBeVisible();
    await page.touchscreen.tap(8, 8);
    await expect(dialog).toBeHidden();
    await expect(landbrot).toBeFocused();
  });
});
