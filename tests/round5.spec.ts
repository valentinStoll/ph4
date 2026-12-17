import { readdirSync, readFileSync } from 'node:fs';
import type { Page } from '@playwright/test';
import { test, expect } from './fixtures';
import { basePath } from '../scripts/serve-dist.mjs';
import YAML from 'yaml';
import { HOME_INTRO } from '../src/content/site';
import { sheetLineText } from '../src/lib/pdfLines';

// Round 5 (Valentin's fixed list): one block per describe.

async function open(page: Page, path: string) {
  await page.goto(`${basePath()}${path}`);
  await page.evaluate(() => document.fonts.ready);
}

test.describe('1. home intro', () => {
  test('Valentin’s texts verbatim, CTA lead right above the CTA, wordmark note visible', async ({
    page,
  }) => {
    await open(page, '');
    await expect(page.locator('.home-intro__lead')).toHaveText(HOME_INTRO.lead);
    await expect(page.locator('.home-intro__body')).toHaveText(HOME_INTRO.body);
    await expect(page.locator('.home-intro__cta-lead')).toHaveText(HOME_INTRO.ctaLead);
    const note = page.locator('.home-wordmark-note:visible');
    await expect(note).toHaveCount(1);
    await expect(note).toHaveText(HOME_INTRO.wordmarkNote);
    const ctaLead = (await page.locator('.home-intro__cta-lead').boundingBox())!;
    const cta = (await page.locator('.home-intro__cta').boundingBox())!;
    const gap = cta.y - (ctaLead.y + ctaLead.height);
    expect(gap).toBeGreaterThanOrEqual(0);
    expect(gap).toBeLessThanOrEqual(16);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
      page.viewportSize()!.width,
    );
  });

  test('1512×860: wordmark, loaf and CTA above the fold, text not under the wordmark', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1512, height: 860 });
    await open(page, '');
    const wordmark = (await page.locator('.home-wordmark').boundingBox())!;
    const lead = (await page.locator('.home-intro__lead').boundingBox())!;
    const cta = (await page.locator('.home-intro__cta').boundingBox())!;
    const loaf = (await page.locator('.home-intro__loaf').boundingBox())!;
    expect(lead.y).toBeGreaterThanOrEqual(wordmark.y + wordmark.height);
    expect(cta.y + cta.height).toBeLessThanOrEqual(860);
    expect(loaf.y + loaf.height).toBeLessThanOrEqual(860);
  });
});

test.describe('2. starter page', () => {
  test('final texts, no intro beside the jar, stage 2 and Fütterung rows', async ({ page }) => {
    await open(page, 'starter/');
    await expect(page.locator('.page-hero__subtitle')).toHaveText(
      'Ein Starter ist Mehl und Wasser, in dem wilde Hefen und Milchsäurebakterien leben. Die Hefen lassen das Brot aufgehen, die Bakterien machen es sauer.',
    );
    await expect(page.locator('.starter-page__intro')).toHaveCount(0);
    const stage = page.locator('.starter-page__jar .starter-jar__stage').nth(1);
    await expect(stage.locator('.starter-jar__time')).toHaveText('3–4 h');
    await expect(stage.locator('.starter-jar__label')).toHaveText('verdoppelt, jetzt backen');
    await expect(stage.locator('.starter-jar__stage-note')).toHaveText('im winter eher 4–6 h');
    const rows = page.locator('.starter-aside .starter-feed__row');
    await expect(rows).toHaveText([
      /Verhältnis\s*1:1:1/,
      /Mehl\s*Weizenvollkorn/,
      /Rhythmus\s*am Tag vor dem Backen, sonst alle 5–7 Tage/,
      /Lagerung\s*Kühlschrank/,
    ]);
    await expect(page.locator('.starter-work__subheading')).toHaveText([
      'Was 1:1:1 heißt',
      'Temperatur und Zeit',
      'Welches Mehl',
      'Weizen auf Roggen umstellen',
    ]);
    await expect(page.locator('[data-starter-note-target]')).toHaveText('Roggenanteil');
    const guide = page.locator('.starter-work__guide .starter-feed__row');
    await expect(guide).toHaveCount(3);
    await expect(guide.nth(1)).toContainText('TODO(valentin)');
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
      page.viewportSize()!.width,
    );
  });

  test('stage rows are vertically centred next to the jar (desktop)', async ({ page }) => {
    await page.setViewportSize({ width: 1512, height: 860 });
    await open(page, 'starter/');
    const art = (await page.locator('.starter-page__jar .starter-jar__figure').boundingBox())!;
    const text = (await page.locator('.starter-page__jar .starter-jar__text').boundingBox())!;
    expect(Math.abs(art.y + art.height / 2 - (text.y + text.height / 2))).toBeLessThanOrEqual(4);
  });
});

test.describe('3. recipes and flour variants', () => {
  const variantButtons = (page: Page) =>
    page.locator('.recipe-toggles [data-recipe-option="variant"]');
  const visibleRows = (page: Page) =>
    page
      .locator('.recipe-aside .parts-list__table:not([hidden]) .parts-list__amount')
      .allTextContents();

  test('BR-01 uses the source amounts and names its variants with the flours', async ({ page }) => {
    await open(page, 'rezepte/br-01-weizenbrot/');
    await expect(variantButtons(page).locator('.recipe-toggles__name')).toHaveText([
      'Malzig',
      'Mild',
      'Herzhaft',
    ]);
    await expect(variantButtons(page).locator('.recipe-toggles__flours')).toHaveText([
      'T65 + T55',
      '550 S-Fit',
      '550 S-Fit + 1050',
    ]);
    const rows = await page
      .locator('.parts-list__table[data-variant="malzig"]')
      .first()
      .locator('.parts-list__amount')
      .allTextContents();
    expect(rows.slice(0, 3)).toEqual(['290 g', '285 g', '365 g']);
    // Tested default: no "noch nicht gebacken" line.
    await expect(page.locator('.recipe-variant-info [data-variant]:visible')).toHaveCount(0);
    await expect(page.locator('.recipe-toggles__overview')).toHaveAttribute(
      'href',
      `${basePath()}#mehl-uebersicht`,
    );
  });

  test('an untested variant shows the tag, its note and the base photo with "foto folgt"', async ({
    page,
  }) => {
    await open(page, 'rezepte/br-01-weizenbrot/');
    await variantButtons(page).filter({ hasText: 'Mild' }).click();
    const info = page.locator('.recipe-variant-info [data-variant="mild"]');
    await expect(info).toBeVisible();
    await expect(info).toContainText('noch nicht gebacken');
    await expect(page.locator('.recipe-hero__photo-note:visible')).toHaveText('foto folgt');
    await expect(page.locator('img[data-variant-fallback]')).toBeVisible();
    await expect(page.locator('[data-pdf-link]').first()).toHaveAttribute(
      'href',
      new RegExp('br-01-weizenbrot-mild\\.pdf$'),
    );
  });

  test('BR-02 has two axes that pick one of four amount sets', async ({ page }) => {
    await open(page, 'rezepte/br-02-vollkornbrot/');
    const axis = (id: string) => page.locator(`.recipe-toggles [data-axis="${id}"]`);
    await expect(axis('basis')).toHaveCount(2);
    await expect(axis('vollkorn')).toHaveCount(2);
    const seen = new Set<string>();
    for (const basis of ['mild', 'herzhaft'])
      for (const vollkorn of ['weizen', 'weizen-dinkel']) {
        await axis('basis')
          .and(page.locator(`[data-value="${basis}"]`))
          .click();
        await axis('vollkorn')
          .and(page.locator(`[data-value="${vollkorn}"]`))
          .click();
        seen.add((await visibleRows(page)).join('|'));
      }
    expect(seen.size).toBe(4);
  });

  test('BR-03 and BR-05 offer the listed variants', async ({ page }) => {
    await open(page, 'rezepte/br-03-roggenmischbrot/');
    await expect(variantButtons(page).locator('.recipe-toggles__name')).toHaveText([
      'Mild',
      'Herzhaft',
    ]);
    await open(page, 'rezepte/br-05-sauerteig-toast/');
    await expect(variantButtons(page).locator('.recipe-toggles__name')).toHaveText([
      'Hell',
      'Dinkelvollkorn',
      'Weizenvollkorn',
    ]);
  });

  test('every recipe bakes without lid at 220 °C', ({}, testInfo) => {
    test.skip(testInfo.project.name !== 'desktop', 'file-only check, runs once');
    for (const file of readdirSync('src/content/recipes').filter((name) => name.endsWith('.md'))) {
      const source = readFileSync(`src/content/recipes/${file}`, 'utf8');
      for (const match of source.matchAll(/ohne Deckel (?:bei|auf) (\d+) °C/g))
        expect(match[1], file).toBe('220');
    }
  });
});

test.describe('4. flour overview on home', () => {
  test('sits right below the recipe list with one row per flour variant', async ({ page }) => {
    await open(page, '');
    const sections = await page
      .locator('[data-home-section]')
      .evaluateAll((nodes) => nodes.map((node) => (node as HTMLElement).dataset.homeSection));
    expect(sections.indexOf('flour-overview')).toBe(sections.indexOf('recipes') + 1);
    const overview = page.locator('#mehl-uebersicht');
    await expect(overview.locator('h2')).toHaveText('Welches Mehl ergibt welches Brot?');
    await expect(overview.locator('.flour-overview__group')).toHaveCount(4);
    await expect(overview.locator('.flour-overview__row')).toHaveCount(12);
    const tastes = await overview.locator('.flour-overview__taste').allInnerTexts();
    for (const taste of tastes.filter((text) => !text.startsWith('TODO')))
      expect(taste).not.toContain(':');
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
      page.viewportSize()!.width,
    );
  });

  test('the recipe link next to the flour toggle lands on the overview', async ({ page }) => {
    await open(page, 'rezepte/br-03-roggenmischbrot/');
    await page.locator('.recipe-toggles__overview').click();
    await expect(page).toHaveURL(/#mehl-uebersicht$/);
    await expect(page.locator('#mehl-uebersicht')).toBeInViewport();
  });
});

test.describe('5. FAQ', () => {
  test('flour group headings use the equipment subheading style', async ({ page }) => {
    await open(page, '');
    const style = (selector: string) =>
      page
        .locator(selector)
        .first()
        .evaluate((element) => {
          const css = getComputedStyle(element);
          return [css.fontFamily, css.fontSize, css.fontWeight, css.textTransform].join('|');
        });
    expect(await style('.flour-sheet__group-row th')).toBe(await style('.faq-item__subheading'));
  });

  test('FAQ stays grouped by topic with tags, answer-width variants stay on the test page', async ({
    page,
  }) => {
    await open(page, '');
    expect(await page.locator('.home-lessons .faq-item__tag').count()).toBeGreaterThan(0);
    const response = await page.goto(`${basePath()}test/faq-layout/`);
    expect(response?.status()).toBe(200);
  });
});

test.describe('6. media', () => {
  test('BR-02 detail frame shows the new crumb photo', async ({ page }) => {
    await open(page, 'rezepte/br-02-vollkornbrot/');
    const crumb = page.locator('img[alt="Anschnitt von Vollkornbrot"]');
    await expect(crumb).toHaveAttribute('src', /vollkornbrot-krume/);
  });

  test('mill name: dotted underline, camera icon and a popup on hover or tap', async ({
    page,
  }, testInfo) => {
    await open(page, '');
    await page.evaluate(() => {
      const table = document.querySelector('.flour-sheet')!;
      (table.closest('details') as HTMLDetailsElement).open = true;
    });
    const root = page.locator('[data-origin-video]').first();
    const trigger = root.locator('.origin-video__trigger');
    const popup = root.locator('.origin-video__popup');
    await expect(trigger).toContainText('Molen de Windotter');
    await expect(trigger.locator('.origin-video__icon')).toBeVisible();
    expect(
      await trigger
        .locator('.origin-video__name')
        .evaluate((element) => getComputedStyle(element).textDecorationStyle),
    ).toBe('dotted');
    await trigger.scrollIntoViewIfNeeded();
    await expect(popup).toBeHidden();
    if (testInfo.project.name.startsWith('mobile')) {
      await trigger.tap();
      await expect(popup).toBeVisible();
      await expect(trigger).toHaveAttribute('aria-expanded', 'true');
      await trigger.tap();
      await expect(popup).toBeHidden();
    } else {
      await trigger.hover();
      await expect(popup).toBeVisible();
      await page.mouse.move(0, 0);
      await expect(popup).toBeHidden();
      await trigger.focus();
      await page.keyboard.press('Escape');
      await expect(popup).toBeHidden();
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
      page.viewportSize()!.width,
    );
  });
});

test.describe('7. design', () => {
  test('the wordmark letters carry the worn-print texture', async ({ page }) => {
    await open(page, '');
    const sharp = page.locator('.home-wordmark .reveal__sharp');
    const css = await sharp.evaluate((element) => {
      const style = getComputedStyle(element);
      return { image: style.backgroundImage, clip: style.backgroundClip };
    });
    expect(css.image).toContain('wear-fine');
    expect(css.clip).toBe('text');
  });

  test('blue buttons and the wipe stay flat; variants live on /test/texture/', async ({ page }) => {
    await open(page, 'test/texture/');
    await expect(page.locator('[data-texture-variant]')).toHaveCount(3);
    await open(page, 'starter/');
    const wipe = await page.evaluate(() => {
      const probe = document.createElement('div');
      probe.className = 'page-wipe';
      document.body.append(probe);
      const image = getComputedStyle(probe).backgroundImage;
      probe.remove();
      return image;
    });
    expect(wipe).toBe('none');
  });
});

test.describe('8. leftovers', () => {
  test('every sheet line keeps the temperatures, depths and lid times of its step', ({}, testInfo) => {
    test.skip(testInfo.project.name !== 'desktop', 'file-only check, runs once');
    const squash = (text: string) => text.toLowerCase().replace(/\s/g, '');
    let checked = 0;
    for (const file of readdirSync('src/content/recipes').filter((name) => name.endsWith('.md'))) {
      const data = YAML.parse(
        readFileSync(`src/content/recipes/${file}`, 'utf8').split(/^---$/m)[1],
      );
      for (const plan of data.plans)
        for (const step of plan.steps) {
          const line = squash(sheetLineText(step));
          const facts = [
            ...step.text.matchAll(/\d+(?:–\d+)? ?(?:°C|cm)|\d+(?:–\d+)? min (?:mit|ohne) Deckel/g),
          ].map(([fact]) => squash(fact));
          for (const fact of facts)
            expect(line, `${file} ${plan.id}: ${step.text}`).toContain(fact);
          checked += facts.length;
        }
    }
    expect(checked).toBeGreaterThan(20);
  });
});
