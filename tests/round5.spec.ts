import { readdirSync, readFileSync } from 'node:fs';
import type { Page } from '@playwright/test';
import { test, expect } from './fixtures';
import { basePath } from '../scripts/serve-dist.mjs';
import YAML from 'yaml';
import { HOME_INTRO } from '../src/content/site';
import { sheetLineText } from '../src/lib/pdfLines';
import { builtRecipeIds } from '../scripts/recipe-sources.mjs';
import { SCALE_FACTORS, formatYield } from '../src/lib/scaling';

// Round 5 (Valentin's fixed list): one block per describe.

async function open(page: Page, path: string) {
  await page.goto(`${basePath()}${path}`);
  await page.evaluate(() => document.fonts.ready);
}

test.describe('1. home intro', () => {
  test('Valentin’s lead verbatim, wordmark note visible', async ({ page }) => {
    await open(page, '');
    await expect(page.locator('.home-intro__lead')).toHaveText(HOME_INTRO.lead);
    const note = page.locator('.home-wordmark-note:visible');
    await expect(note).toHaveCount(1);
    await expect(note).toHaveText(HOME_INTRO.wordmarkNote);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
      page.viewportSize()!.width,
    );
  });

  test('1512×860: wordmark, lead and loaf above the fold, text not under the wordmark', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1512, height: 860 });
    await open(page, '');
    const wordmark = (await page.locator('.home-wordmark').boundingBox())!;
    const lead = (await page.locator('.home-intro__lead').boundingBox())!;
    const loaf = (await page.locator('.home-intro__loaf').boundingBox())!;
    expect(lead.y).toBeGreaterThanOrEqual(wordmark.y + wordmark.height);
    expect(lead.y + lead.height).toBeLessThanOrEqual(860);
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
    await expect(stage.locator('.starter-jar__time')).toHaveText('3–6 h');
    await expect(stage.locator('.starter-jar__label')).toHaveText('verdoppelt, jetzt backen');
    await expect(stage.locator('.starter-jar__stage-note:visible')).toHaveText(
      'im winter eher 4–6 h',
    );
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
    const guide = page.locator('.starter-work__guide .starter-feed__row');
    await expect(guide).toHaveCount(3);
    await expect(guide.nth(1)).toContainText('8–12 h');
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
      'Pain de Campagne',
      'Weißbrot',
      'Landbrot',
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
    // Round 6, block 34: Pain de Campagne is not baked yet, so the default shows the tag.
    await expect(page.locator('.recipe-variant-info [data-variant="malzig"]')).toContainText(
      'noch nicht gebacken',
    );
    await expect(page.locator('.recipe-toggles__overview')).toHaveAttribute(
      'href',
      `${basePath()}#mehl-uebersicht`,
    );
  });

  test('an untested variant shows the tag, its note and the base photo with "foto folgt"', async ({
    page,
  }) => {
    await open(page, 'rezepte/br-01-weizenbrot/');
    // Round 6, block 34: Weißbrot is baked (no tag), it has its note but no own photo.
    await variantButtons(page).filter({ hasText: 'Weißbrot' }).click();
    const info = page.locator('.recipe-variant-info [data-variant="mild"]');
    await expect(info).toBeVisible();
    await expect(info).not.toContainText('noch nicht gebacken');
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
      'Mischbrot',
      'Bauernbrot',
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
    // Round 6, block 34: the section "Mehle" folds; open it first.
    await page.locator('[data-home-section="flours"] summary').click();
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

test.describe('9. home structure', () => {
  test('section order, no button in the intro, one starter button', async ({ page }) => {
    await open(page, '');
    const order = await page
      .locator('[data-home-section]')
      .evaluateAll((nodes) => nodes.map((node) => (node as HTMLElement).dataset.homeSection));
    expect(order).toEqual([
      'wordmark',
      'intro',
      'starter',
      'recipes',
      'flour-overview',
      'flours',
      'lessons',
      'about',
    ]);
    await expect(page.locator('.home-intro a, .home-intro button')).toHaveCount(0);
    const starterLinks = page.locator('main a[href$="/starter/"]:visible');
    await expect(starterLinks).toHaveCount(1);
    await expect(starterLinks).toHaveText('So füttere ich ihn');
    const starter = page.locator('[data-home-section="starter"]');
    await expect(starter.locator('h2')).toHaveText(/Erst der\s*Starter/);
    await expect(starter).toContainText(HOME_INTRO.starterLead);
    // Round 6, block 32: "aktiven" in italics, no feeding line beside the code.
    await expect(starter.locator('.home-starter__intro em')).toHaveText('aktiven');
    await expect(starter.locator('.home-starter__intro em')).toHaveCSS('font-style', 'italic');
    await expect(starter).not.toContainText('1:1:1');
    await expect(starter).not.toContainText('alle 5–7 tage');
    await expect(starter.locator('.starter-jar__stage:visible')).toHaveCount(3);
    await expect(page.locator('[data-home-section="about"] h2')).toHaveText('Über pH4');
    await expect(page.locator('.home-about__text')).toHaveText(HOME_INTRO.about);
    expect(HOME_INTRO.about).toContain('euch');
  });

  test('mobile starter order: heading, sentence, jar, stage rows, button', async ({
    page,
  }, testInfo) => {
    test.skip(!testInfo.project.name.startsWith('mobile'), 'mobile only');
    await open(page, '');
    const starter = page.locator('[data-home-section="starter"]');
    const top = async (selector: string) =>
      (await starter.locator(selector).first().boundingBox())!.y;
    const ys = [
      await top('h2'),
      await top('.home-starter__intro'),
      await top('.starter-jar__figure'),
      await top('.starter-jar__stages'),
      await top('a[href$="/starter/"]'),
    ];
    expect([...ys].sort((a, b) => a - b)).toEqual(ys);
  });

  test('loaf note and jar scale labels (home and starter page)', async ({ page }) => {
    await open(page, '');
    await expect(page.locator('.home-intro__note')).toHaveText(/damit dein brot\s*genauso aufgeht/);
    for (const path of ['', 'starter/']) {
      await open(page, path);
      const scale = page.locator('[data-jar-scale]').first();
      await expect(scale.locator('.starter-jar__scale-mark')).toHaveText(['start', '×2']);
      await expect(page.locator('body')).not.toContainText('gummiband');
      const [start, double] = await scale
        .locator('.starter-jar__scale-mark')
        .evaluateAll((marks) => marks.map((mark) => mark.getBoundingClientRect().top));
      expect(double).toBeLessThan(start);
      // "start" sits on the line of the rubber band's "=" marks.
      const offset = await page
        .locator('[data-starter-jar]')
        .first()
        .evaluate((jar) => {
          const art = jar.querySelector('[data-starter-jar-art]')!;
          const text = art.firstChild as Text;
          const lines = text.data.split('\n');
          const row = lines.findIndex((line) => line.includes('='));
          const at = lines.slice(0, row).reduce((sum, line) => sum + line.length + 1, 0);
          const range = document.createRange();
          range.setStart(text, at + lines[row].lastIndexOf('='));
          range.setEnd(text, at + lines[row].lastIndexOf('=') + 1);
          const glyph = range.getBoundingClientRect();
          const mark = jar.querySelector('.starter-jar__scale-mark')!.getBoundingClientRect();
          return Math.abs(glyph.top + glyph.height / 2 - (mark.top + mark.height / 2));
        });
      expect(offset).toBeLessThanOrEqual(3);
    }
  });
});

test.describe('10. FAQ only on the home page', () => {
  const RECIPES = builtRecipeIds(); // round 6: only recipes in the build (no BR-08)

  test('no recipe has an FAQ of its own', ({}, testInfo) => {
    test.skip(testInfo.project.name !== 'desktop', 'file-only check, runs once');
    for (const id of RECIPES) {
      const source = readFileSync(`src/content/recipes/${id}.md`, 'utf8');
      const front = YAML.parse(source.split('---')[1]);
      expect(front.faq, id).toBeUndefined();
    }
  });

  for (const id of ['br-01-weizenbrot', 'br-04-saatenbrot']) {
    test(`${id}: one lessons link, one line, to the home FAQ`, async ({ page }, testInfo) => {
      await open(page, `rezepte/${id}/`);
      await expect(page.locator('.recipe-faq, .recipe .faq-item')).toHaveCount(0);
      const link = page.locator('.lessons-link:visible');
      await expect(link).toHaveCount(1);
      await expect(link).toHaveAttribute('href', `${basePath()}#gelernt`);
      await expect(link.locator('.lessons-link__mark')).toHaveText('?');
      await expect(link.locator('.lessons-link__label')).toHaveText(/^Was ich gelernt habe\s*→$/);
      const label = link.locator('.lessons-link__label');
      const lines = await label.evaluate((element) => {
        const range = document.createRange();
        range.selectNodeContents(element.firstChild!);
        return new Set([...range.getClientRects()].map((rect) => Math.round(rect.top))).size;
      });
      expect(lines).toBe(1);
      expect(await label.evaluate((element) => element.scrollWidth <= element.clientWidth)).toBe(
        true,
      );

      const mobile = testInfo.project.name.startsWith('mobile');
      if (mobile) {
        await expect(link).toHaveClass(/recipe-work__lessons/);
        const after = await link.evaluate((element) => {
          const closing = document.querySelector('.work-plan__closing')!.getBoundingClientRect();
          return element.getBoundingClientRect().top - closing.bottom;
        });
        expect(after).toBeGreaterThanOrEqual(0);
        expect(after).toBeLessThan(80);
      } else {
        await expect(link).toHaveClass(/recipe-aside__lessons/);
        const fit = await link.evaluate((element) => ({
          last: element === element.parentElement!.lastElementChild,
          width: element.getBoundingClientRect().width,
          parts: document.querySelector('.recipe-aside .parts-list')!.getBoundingClientRect().width,
        }));
        expect(fit.last).toBe(true);
        expect(Math.abs(fit.width - fit.parts)).toBeLessThanOrEqual(1);
      }
    });
  }

  test('home FAQ has the moved recipe questions', async ({ page }) => {
    await open(page, '');
    const questions = page.locator('.home-lessons .faq-item__question');
    await expect(questions.filter({ hasText: 'Wohin mit den Saaten?' })).toHaveCount(1);
    await expect(
      questions.filter({ hasText: 'Der Toast geht in der Form nicht bis zum Deckel auf.' }),
    ).toHaveCount(1);
  });
});

test.describe('11. recipe subtitles', () => {
  const SUBTITLES: Record<string, string> = {
    'br-01-weizenbrot':
      'Krachende Kruste, offene Krume und gerade so viel Säure, dass man es merkt.',
    'br-02-vollkornbrot':
      'Saftige Krume und volles Getreidearoma. Ein Brot, das lange satt hält und tagelang frisch bleibt.',
    'br-03-roggenmischbrot': '20 % Roggen. Etwas säuerlicher, kräftiger und bleibt länger frisch.',
    'br-04-saatenbrot':
      'Hanf und Leinsamen. Nussiges Aroma, saftige Krume und knusprige Leinsamen auf der Kruste.',
    'br-05-sauerteig-toast':
      'Duftet schon im Ofen nach Butter. Goldbraun, fluffig und so, wie Toast eigentlich schmecken sollte.',
    'br-06-focaccia':
      'Viel Wasser, gutes Olivenöl und Meersalz. Außen knusprig, innen luftig mit großen Poren.',
    'br-07-ciabatta':
      'Dünne, splittrige Kruste und eine offene, glänzende Krume. Zum Belegen oder einfach mit Olivenöl.',
  };

  for (const [id, subtitle] of Object.entries(SUBTITLES)) {
    test(`${id}: subtitle and meta description`, async ({ page }) => {
      await open(page, `rezepte/${id}/`);
      await expect(page.locator('.page-hero__subtitle')).toHaveText(subtitle);
      await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', subtitle);
      await expect(page.locator('meta[property="og:description"]')).toHaveAttribute(
        'content',
        subtitle,
      );
    });
  }
});

test.describe('12. meta descriptions', () => {
  const PAGES: [string, string][] = [
    [
      '',
      'Mein persönliches Sauerteig-Notizbuch. Wie ich backe, was ich gelernt habe und was dabei schiefgelaufen ist.',
    ],
    [
      'starter/',
      'Das Herz jedes Sauerteigs. So füttere und lagere ich meinen Starter und halte ihn ohne großen Aufwand fit.',
    ],
  ];
  for (const [path, description] of PAGES) {
    test(`/${path}: meta and og description`, async ({ page }) => {
      await open(page, path);
      await expect(page.locator('meta[name="description"]')).toHaveAttribute(
        'content',
        description,
      );
      await expect(page.locator('meta[property="og:description"]')).toHaveAttribute(
        'content',
        description,
      );
    });
  }
});

test.describe('13. starter tag in the Stückliste', () => {
  const RECIPES = builtRecipeIds(); // round 6: only recipes in the build (no BR-08)

  test('every recipe: the starter row links to /starter/', async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== 'desktop', 'runs once');
    for (const id of RECIPES) {
      await open(page, `rezepte/${id}/`);
      const tags = page.locator(
        '.recipe-aside .parts-list__table:not([hidden]) [data-starter-tag]',
      );
      await expect(tags, id).toHaveCount(1);
      await expect(tags).toHaveText(/^ST-00\s*→$/);
      await expect(tags).toHaveAttribute('href', `${basePath()}starter/`);
      const row = tags.locator('xpath=ancestor::tr');
      await expect(row.locator('.parts-list__name')).toContainText('Starter');
    }
  });

  test('narrow cell: the tag moves below the name in one piece', async ({ page }, testInfo) => {
    await open(page, 'rezepte/br-01-weizenbrot/');
    if (testInfo.project.name.startsWith('mobile')) await page.locator('.parts-bar').tap();
    const tag = page.locator('[data-starter-tag]:visible').first();
    const layout = await tag.evaluate((element) => {
      const cell = element.parentElement as HTMLElement;
      cell.style.width = '80px';
      cell.style.maxWidth = '80px';
      cell.closest('table')!.style.tableLayout = 'fixed';
      const range = document.createRange();
      range.selectNodeContents(cell.firstChild!);
      const name = range.getBoundingClientRect();
      // The tag is one inline-block box: one line means one box of one line height.
      const tagBox = element.querySelector('.parts-list__starter-tag')!.getBoundingClientRect();
      const lines = { size: tagBox.height < 26 ? 1 : 2 };
      return { below: tagBox.top >= name.bottom - 1, lines: lines.size };
    });
    expect(layout.below).toBe(true);
    expect(layout.lines).toBe(1);
  });
});

test.describe('14. Saatenbrot seed crust', () => {
  const SEED_STEP =
    'Den geformten Teigling oben kurz anfeuchten, in eine Schüssel mit Leinsamen drücken und mit der Saatenseite nach unten in den Gärkorb legen.';

  test('the seed step follows shaping in both plans', ({}, testInfo) => {
    test.skip(testInfo.project.name !== 'desktop', 'file-only check, runs once');
    const source = readFileSync('src/content/recipes/br-04-saatenbrot.md', 'utf8');
    const front = YAML.parse(source.split('---')[1]);
    for (const plan of front.plans) {
      const texts: string[] = plan.steps.map((step: { text: string }) => step.text);
      const seed = texts.indexOf(SEED_STEP);
      expect(seed, plan.id).toBeGreaterThan(0);
      expect(texts[seed - 1], plan.id).toMatch(/straff formen/);
    }
  });

  test('"1 Handvoll Leinsamen für die Kruste" is not scaled', async ({ page }, testInfo) => {
    await open(page, 'rezepte/br-04-saatenbrot/');
    const mobile = testInfo.project.name.startsWith('mobile');
    if (mobile) await page.locator('.parts-bar').tap();
    const scope = mobile ? '#parts-sheet' : '.recipe-aside';
    const row = page
      .locator(`${scope} .parts-list__table:not([hidden]) tr`)
      .filter({ hasText: 'Leinsamen für die Kruste' });
    await expect(row.locator('.parts-list__amount')).toHaveText('1 Handvoll');
    await page.locator(`${scope} [data-scale-toggle]`).click();
    await page.locator(`${scope} [data-recipe-option="factor"][data-value="2"]`).click();
    await expect(
      page
        .locator(`${scope} .parts-list__table:not([hidden]) tr`)
        .filter({ hasText: 'Wasser' })
        .first()
        .locator('.parts-list__amount'),
    ).toHaveText('770 g');
    await expect(row.locator('.parts-list__amount')).toHaveText('1 Handvoll');
  });

  test('PDF sheets keep "1 Handvoll" at every size', async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== 'desktop', 'runs once');
    for (const sheet of [
      'br-04-saatenbrot',
      'br-04-saatenbrot-nacht-2x',
      'br-04-saatenbrot-tag-0-5x',
    ]) {
      await open(page, `pdf/${sheet}/`);
      await expect(
        page.locator('.parts__row').filter({ hasText: 'Leinsamen für die Kruste' }),
      ).toContainText('1 Handvoll');
    }
  });
});

test.describe('15. PDF sheets: short lines, nothing cut', () => {
  // Step wording → the short form it must keep on the sheet.
  const ACTIONS: [RegExp, RegExp][] = [
    [/bemehlen/i, /bemehlen/],
    [/einschneiden/i, /einschneiden|schnitte/],
    [/stürzen/i, /stürzen/],
    [/aufs heiße Blech/i, /aufs heiße blech/],
    [/in den Kühlschrank|in einer Dose in den/i, /kühlschrank/],
    [/auskühlen/i, /auskühlen/],
    [/Dehnen und Falten/i, /falten/],
    [/Vorformen|vorformen/, /vorformen/],
  ];

  test('every sheet line keeps the actions of its step', ({}, testInfo) => {
    test.skip(testInfo.project.name !== 'desktop', 'file-only check, runs once');
    let checked = 0;
    for (const file of readdirSync('src/content/recipes').filter((name) => name.endsWith('.md'))) {
      const data = YAML.parse(
        readFileSync(`src/content/recipes/${file}`, 'utf8').split(/^---$/m)[1],
      );
      for (const plan of data.plans)
        for (const step of plan.steps) {
          const line = sheetLineText(step).toLowerCase();
          for (const [inStep, onSheet] of ACTIONS) {
            if (!inStep.test(step.text)) continue;
            expect(line, `${file} ${plan.id}: ${step.text}`).toMatch(onSheet);
            checked += 1;
          }
        }
    }
    expect(checked).toBeGreaterThan(60);
  });

  test('the sentence next to the preview is unchanged', async ({ page }) => {
    await open(page, 'rezepte/br-01-weizenbrot/');
    await expect(page.locator('.recipe-pdf')).toContainText(
      'Stückliste und Ablauf auf einer Seite, zum Ausdrucken oder Aufhängen in der Küche.',
    );
  });
});

test.describe('16. variant names', () => {
  test('buttons, overview and PDF use the final names', async ({ page }) => {
    await open(page, '');
    const overview = page.locator('#mehl-uebersicht');
    for (const name of ['Pain de Campagne', 'Weißbrot', 'Landbrot', 'Mischbrot', 'Bauernbrot'])
      await expect(overview).toContainText(name);
    await expect(overview).not.toContainText(/Malzig|Herzhaft/);
    await open(page, 'rezepte/br-02-vollkornbrot/');
    await expect(
      page.locator('.recipe-toggles [data-axis="basis"] .recipe-toggles__name'),
    ).toHaveText(['Hell', 'Dunkel']);
  });

  test('PDF sheets name the variant', async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== 'desktop', 'runs once');
    await open(page, 'pdf/br-01-weizenbrot-mild/');
    await expect(page.locator('body')).toContainText(/weißbrot/i);
    await open(page, 'pdf/br-03-roggenmischbrot-herzhaft/');
    await expect(page.locator('body')).toContainText(/bauernbrot/i);
  });
});

test.describe('17. starter times', () => {
  const TIMES = { '1:1:1': '3–6 h', '1:3:3': '8–12 h', '1:5:5': '10–16 h' };

  test('Merkhilfe peaks and the season line', async ({ page }) => {
    await open(page, 'starter/');
    const guide = page.locator('.starter-work__guide');
    for (const [ratio, time] of Object.entries(TIMES))
      await expect(guide.locator('tr').filter({ hasText: ratio })).toContainText(time);
    await expect(guide).toContainText('im Sommer schneller, im Winter langsamer');
    await expect(guide).not.toContainText('TODO(valentin)');
    await expect(page.locator('.starter-work')).toContainText('nach etwa 3–6 h sein Maximum');
  });

  test('FAQ 1:5:5 answer and recipe starter steps', ({}, testInfo) => {
    test.skip(testInfo.project.name !== 'desktop', 'file-only check, runs once');
    const faq = readFileSync('src/content/faq/general.md', 'utf8');
    expect(faq).toContain('grob von 10–16 h ausgehen. Im Sommer schneller, im Winter langsamer.');
    expect(faq.match(/im Sommer schneller, im Winter langsamer/gi)).toHaveLength(1);
    let steps = 0;
    for (const file of readdirSync('src/content/recipes').filter((name) => name.endsWith('.md'))) {
      const data = YAML.parse(
        readFileSync(`src/content/recipes/${file}`, 'utf8').split(/^---$/m)[1],
      );
      for (const plan of data.plans) {
        for (const step of plan.steps)
          if (/warten bis er verdoppelt ist/.test(step.text)) {
            expect(step.duration, `${file} ${plan.id}`).toBe('3–6 h');
            steps += 1;
          }
        for (const segment of plan.schedule?.segments ?? [])
          if (segment.kind === 'starter' && segment.duration !== 'über nacht')
            expect(segment.duration, `${file} ${plan.id}`).toBe('3–6 h');
      }
    }
    expect(steps).toBe(16);
  });
});

test.describe('18. FAQ additions', () => {
  test('Klopftest and Klebeband are in the FAQ, not in the recipe notes', async ({ page }) => {
    await open(page, '');
    const lessons = page.locator('.home-lessons');
    await expect(
      lessons.locator('.faq-item__question', {
        hasText: 'Woran erkenne ich, dass das Brot fertig ist?',
      }),
    ).toHaveCount(1);
    await expect(lessons).toContainText(/klopfe auf den Boden/);
    await expect(lessons).toContainText(/Klebeband/);
    await expect(lessons).not.toContainText('schreib mir');
    for (const file of readdirSync('src/content/recipes').filter((name) => name.endsWith('.md'))) {
      const source = readFileSync(`src/content/recipes/${file}`, 'utf8');
      expect(source, file).not.toMatch(/note: "[^"]*(klopfen|klebeband)/i);
    }
  });
});

test.describe('19. recipe margin notes', () => {
  const AUTOLYSE = 'autolyse lasse ich meistens weg. starter kommt bei mir direkt mit rein.';
  const SALT =
    'das salz gebe ich meistens direkt vor dem ersten falten dazu. das verteilt sich dann schon.';
  const BASKET = 'gärkorb großzügig bemehlen';
  const EXPECTED: Record<string, string[]> = {
    'br-01-weizenbrot': [AUTOLYSE, SALT, BASKET],
    'br-02-vollkornbrot': [
      AUTOLYSE,
      SALT,
      'dinkel reißt schneller, beim dehnen und falten vorsichtiger sein.',
      BASKET,
    ],
    'br-03-roggenmischbrot': [
      AUTOLYSE,
      SALT,
      'mit nassen händen arbeiten, roggen macht den teig klebriger.',
      BASKET,
    ],
    'br-04-saatenbrot': [
      'leinsamen müssen vorher quellen, sonst ziehen sie dem teig das wasser.',
      AUTOLYSE,
      SALT,
      BASKET,
    ],
    'br-05-sauerteig-toast': [AUTOLYSE, SALT],
    'br-06-focaccia': [
      AUTOLYSE,
      SALT,
      'mit geölten fingern in die ecken schieben und kleine kuhlen in den teig drücken.',
    ],
    'br-07-ciabatta': [
      AUTOLYSE,
      SALT,
      'nasse hände, sonst klebt alles.',
      'nicht mehr formen, nur teilen. die luft soll im teig bleiben.',
    ],
    'br-08-baguette': [AUTOLYSE, SALT, 'naht richtig fest verschließen.'],
  };

  test('every plan carries exactly Valentin’s notes, in step order', ({}, testInfo) => {
    test.skip(testInfo.project.name !== 'desktop', 'file-only check, runs once');
    for (const [id, notes] of Object.entries(EXPECTED)) {
      const data = YAML.parse(
        readFileSync(`src/content/recipes/${id}.md`, 'utf8').split(/^---$/m)[1],
      );
      for (const plan of data.plans) {
        const found = plan.steps.flatMap(
          (step: { note?: string; extraNote?: { text: string } }) => [
            ...(step.note ? [step.note] : []),
            ...(step.extraNote ? [step.extraNote.text] : []),
          ],
        );
        expect(found, `${id} ${plan.id}`).toEqual(notes);
      }
    }
  });

  test('BR-02: the Dinkel note shows only for the Dinkel variants', async ({ page }, testInfo) => {
    test.skip(testInfo.project.name.startsWith('mobile'), 'toggles tested on desktop');
    await open(page, 'rezepte/br-02-vollkornbrot/');
    const note = page.locator('.work-plan__table:not([hidden]) .margin-note', {
      hasText: 'dinkel reißt schneller',
    });
    await expect(note).toBeVisible();
    const axis = (id: string, value: string) =>
      page.locator(`.recipe-toggles [data-axis="${id}"][data-value="${value}"]`);
    await axis('vollkorn', 'weizen').click();
    await expect(note).toBeHidden();
    await axis('vollkorn', 'weizen-dinkel').click();
    await axis('basis', 'mild').click();
    await expect(note).toBeVisible();
  });
});

test.describe('21. home intro', () => {
  test('Valentin’s intro, word for word', async ({ page }) => {
    await open(page, '');
    await expect(page.locator('.home-intro__lead')).toHaveText(
      'pH4 ist mein persönliches Notizbuch für Sauerteig-Rezepte. Hier zeige ich dir, wie ich meine Brote backe und was ich bisher in meiner Sauerteig-Journey gelernt habe, was bei mir schiefgelaufen ist und welches Equipment und Mehl ich selbst benutze.',
    );
  });
});

test.describe('22. flours as own section', () => {
  test('flour section sits directly above the FAQ, grouped by brand, video once per brand', async ({
    page,
  }) => {
    await open(page, '');
    const sections = await page
      .locator('[data-home-section]')
      .evaluateAll((nodes) => nodes.map((node) => (node as HTMLElement).dataset.homeSection));
    expect(sections.indexOf('flours')).toBe(sections.indexOf('lessons') - 1);
    const flours = page.locator('[data-home-section="flours"]');
    await expect(flours.locator('h2')).toHaveText('Mehle');
    await expect(page.locator('.home-lessons .flour-sheet')).toHaveCount(0);
    await expect(
      page.locator('.home-lessons__item', { hasText: 'Welche Mehle verwende ich?' }),
    ).toHaveCount(0);
    // One video trigger, in the Windotter brand row; flour rows carry no origin.
    await expect(page.locator('[data-origin-video]')).toHaveCount(1);
    await expect(
      flours
        .locator('.flour-sheet__group-row', { hasText: 'Molen de Windotter' })
        .locator('[data-origin-video]'),
    ).toHaveCount(1);
    await expect(flours.locator('.flour-sheet__row [data-origin-video]')).toHaveCount(0);
  });
});

test.describe('26. Merkhilfe times', () => {
  test('times only in the right column', async ({ page }) => {
    await open(page, 'starter/');
    const rows = page.locator('.starter-work__guide .starter-feed__row');
    await expect(rows).toHaveCount(3);
    for (let i = 0; i < 3; i++) {
      const cells = rows.nth(i).locator('th, td');
      const texts = await cells.allInnerTexts();
      // Last cell = peak time; none of the other cells carries an hour value.
      expect(texts.at(-1)).toMatch(/\d+–\d+\s*h/);
      for (const text of texts.slice(0, -1)) expect(text).not.toMatch(/\d\s*h\b/);
    }
  });
});

test.describe('33. times: no times on the home rows, rough totals, recommended plan', () => {
  const RECOMMENDED: Record<string, string | undefined> = {
    'br-01-weizenbrot': 'Über Nacht',
    'br-02-vollkornbrot': 'Über Nacht',
    'br-03-roggenmischbrot': 'Über Nacht',
    'br-04-saatenbrot': 'Über Nacht',
    'br-05-sauerteig-toast': 'An einem Tag',
    'br-06-focaccia': undefined,
    'br-07-ciabatta': undefined,
  };

  test('home recipe rows show no plan and no time', async ({ page }) => {
    await open(page, '');
    const rows = page.locator('[data-recipe-row]');
    await expect(rows).toHaveCount(7);
    for (const text of await rows.allTextContents()) {
      expect(text).not.toMatch(/über nacht|an einem tag|\d\s*h\b|ca\./i);
    }
  });

  for (const [id, recommended] of Object.entries(RECOMMENDED)) {
    test(`${id}: rough total, recommended plan pressed and marked`, async ({ page }) => {
      await open(page, `rezepte/${id}/`);
      for (const total of await page.locator('.recipe-hero__plan').allTextContents()) {
        expect(total.trim()).toMatch(/^ca\. \d+ h$/);
      }
      const plans = page.locator('.recipe-toggles button[data-recipe-option="plan"]');
      const marked = plans.filter({ hasText: 'empfohlen' });
      if (recommended) {
        await expect(marked).toHaveCount(1);
        await expect(marked.locator('.recipe-toggles__name')).toHaveText(recommended);
        await expect(marked).toHaveAttribute('aria-pressed', 'true');
      } else {
        await expect(marked).toHaveCount(0);
      }
    });
  }
});

test.describe('34. flour overview and flours as folding sections', () => {
  test('both sections fold like the FAQ, overview without "basis"', async ({ page }) => {
    await open(page, '');
    for (const [section, title] of [
      ['flour-overview', 'Welches Mehl ergibt welches Brot?'],
      ['flours', 'Mehle'],
    ]) {
      const root = page.locator(`[data-home-section="${section}"]`);
      await expect(root.locator('summary h2')).toHaveText(title);
      await expect(root.locator('table')).toBeHidden();
      await root.locator('summary').click();
      await expect(root.locator('table')).toBeVisible();
      await expect(root.locator('details')).toHaveAttribute('open', '');
    }
    const overview = page.locator('[data-home-section="flour-overview"]');
    await expect(overview).not.toContainText(/basis/i);
    // Valentin's list: only these carry "noch nicht gebacken".
    const tagged = await overview
      .locator('.flour-overview__row')
      .filter({ hasText: 'noch nicht gebacken' })
      .locator('.flour-overview__variant')
      .allTextContents();
    expect(tagged.map((text) => text.replace('noch nicht gebacken', '').trim())).toEqual([
      'Pain de Campagne',
      'Hell · Weizen + Dinkel',
      'Hell · Weizen',
      'Hell',
      'Dinkelvollkorn',
      'Weizenvollkorn',
    ]);
    // No crumb photos yet: no picture icon.
    await expect(overview.locator('[data-crumb-photo]')).toHaveCount(0);
  });

  test('the recipe link opens the folded overview', async ({ page }) => {
    await open(page, 'rezepte/br-02-vollkornbrot/');
    await page.locator('.recipe-toggles__overview').click();
    await expect(page).toHaveURL(/#mehl-uebersicht$/);
    await expect(page.locator('#mehl-uebersicht details')).toHaveAttribute('open', '');
    await expect(page.locator('#mehl-uebersicht table')).toBeVisible();
  });

  test('picture icon shows the crumb photo on hover or tap', async ({ page }, testInfo) => {
    await open(page, 'test/crumb-photo/');
    const trigger = page.locator('.crumb-photo__trigger');
    const popup = page.locator('.crumb-photo__popup');
    await expect(trigger).toHaveAttribute('aria-label', 'Krumenfoto: Pain de Campagne');
    await expect(popup).toBeHidden();
    if (testInfo.project.name.startsWith('mobile')) {
      await trigger.tap();
      await expect(popup).toBeVisible();
      await trigger.tap();
      await expect(popup).toBeHidden();
    } else {
      await trigger.hover();
      await expect(popup).toBeVisible();
      await expect(popup.locator('img')).toHaveJSProperty('complete', true);
      await page.mouse.move(0, 0);
      await expect(popup).toBeHidden();
    }
  });
});

test.describe('35. light flours as one entry', () => {
  const lightRow = (page: Page) =>
    page.locator('.recipe-aside .parts-list__table:not([hidden]) .parts-list__name').first();

  test('BR-02 Hell, BR-03 Mischbrot and BR-05 list one light flour with a TODO', async ({
    page,
  }, testInfo) => {
    test.skip(testInfo.project.name.startsWith('mobile'), 'the aside list is desktop only');
    await open(page, 'rezepte/br-02-vollkornbrot/');
    await expect(
      page.locator('.recipe-toggles [data-axis="basis"][data-value="mild"]'),
    ).toContainText('T65, T55 oder 550 S-Fit');
    await page.locator('.recipe-toggles [data-axis="basis"][data-value="mild"]').click();
    await expect(lightRow(page)).toHaveText(
      /^Weizenmehl T65, T55 oder 550 S-Fit\s*TODO\(valentin\): menge$/,
    );
    await page.locator('.recipe-toggles [data-axis="basis"][data-value="herzhaft"]').click();
    await expect(lightRow(page)).toHaveText('Weizenmehl 1050');

    await open(page, 'rezepte/br-03-roggenmischbrot/');
    await expect(lightRow(page)).toContainText('Weizenmehl T65, T55 oder 550 S-Fit');

    await open(page, 'rezepte/br-05-sauerteig-toast/');
    const names = await page
      .locator('.recipe-aside .parts-list__table:not([hidden]) .parts-list__name')
      .allTextContents();
    expect(names.filter((name) => name.includes('550 S-Fit, T55 oder T65'))).toHaveLength(2);
    expect(names.join(' ')).not.toMatch(/Weizenmehl T55\b/);
  });
});

test.describe('36. every flour variant has a hint', () => {
  for (const id of [
    'br-01-weizenbrot',
    'br-02-vollkornbrot',
    'br-03-roggenmischbrot',
    'br-05-sauerteig-toast',
  ]) {
    test(`${id}: one hint per variant, a TODO where there is no note`, async ({ page }) => {
      await open(page, `rezepte/${id}/`);
      const data = YAML.parse(
        readFileSync(`src/content/recipes/${id}.md`, 'utf8').split(/^---$/m)[1],
      );
      const hints = page.locator('.recipe-variant-info [data-variant] .recipe-variant-info__note');
      await expect(hints).toHaveText(
        data.variants.map(
          (variant: { note?: string }) =>
            variant.note ?? 'TODO(valentin): hinweis zu dieser variante',
        ),
        { useInnerText: false },
      );
      // The hint of the active (first) variant is visible.
      await expect(page.locator('.recipe-variant-info [data-variant]:visible')).toHaveCount(1);
    });
  }
});

test.describe('37. amount labels', () => {
  test('loaf breads name the size, tin and tray bakes keep the factor', () => {
    expect(SCALE_FACTORS.map((factor) => formatYield(factor))).toEqual([
      'kleiner laib',
      '1 laib',
      'großer laib',
      '2 laibe',
    ]);
    expect(SCALE_FACTORS.map((factor) => formatYield(factor, '1 toastbrot'))).toEqual([
      '0,5× menge',
      '1 toastbrot',
      '1,5× menge',
      '2× menge',
    ]);
    expect(formatYield(2, '1 blech')).toBe('2× menge');
    expect(formatYield(0.5, '4 ciabatta')).toBe('0,5× menge');
  });
});

test.describe('38. flour overview link in the same place', () => {
  test('on every recipe with variants: own line, left, under the toggles', async ({ page }) => {
    const places: { x: number; belowToggles: boolean }[] = [];
    for (const id of [
      'br-01-weizenbrot',
      'br-02-vollkornbrot',
      'br-03-roggenmischbrot',
      'br-05-sauerteig-toast',
    ]) {
      await open(page, `rezepte/${id}/`);
      const link = page.locator('.recipe-toggles__overview');
      await expect(link).toHaveText('welches mehl ergibt welches brot?');
      const linkBox = (await link.boundingBox())!;
      const groups = await page
        .locator('.recipe-toggles__group')
        .evaluateAll((els) => els.map((el) => el.getBoundingClientRect().bottom));
      const container = (await page.locator('.recipe-toggles').boundingBox())!;
      places.push({
        x: Math.round(linkBox.x - container.x),
        belowToggles: linkBox.y >= Math.max(...groups) - 1,
      });
    }
    for (const place of places) expect(place).toEqual({ x: 0, belowToggles: true });
  });
});

test.describe('39. starter page', () => {
  test('Merkhilfe without "(abends)", jar caption, whole Schriftfeld', async ({
    page,
  }, testInfo) => {
    await open(page, 'starter/');
    await expect(page.locator('main')).not.toContainText('(abends)');
    await expect(page.locator('.starter-aside__photo figcaption')).toContainText(
      'So sieht mein aktiver Starter vor dem Backen aus (hier als Weizenvollkorn-Starter).',
      { ignoreCase: true },
    );
    if (testInfo.project.name.startsWith('mobile')) return;
    // The lone "blatt" field spans the block: no column rule into an empty cell.
    const block = (await page.locator('.title-block').boundingBox())!;
    const field = page.locator('.title-block__field').last();
    const box = (await field.boundingBox())!;
    expect(Math.abs(box.width - (block.width - 4))).toBeLessThanOrEqual(1);
    await expect(field).toHaveCSS('border-right-width', '0px');
  });
});
