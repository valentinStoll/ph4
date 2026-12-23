import { test, expect } from './fixtures';
import type { Page } from '@playwright/test';

// Round "Anpassungen", agent EI: cast iron on the site (plan:
// docs/aesthetik/nacht/gusseisen.md). Valentin, 2026-12-23: "GUSSEISEN - Ja:
// G-1, G-2, G-3, G-4, G-5, G-6. - Nein: G-7, G-8." and "Der Mehlstaub bleibt
// auch auf dem Eisen liegen." The fifth row of the type plate is tested in
// tests/starter-schild.spec.ts.

const RECIPE = '/rezepte/br-01-weizenbrot/';
const IRON = 'ink-iron';
const DUST = 'ink-flour-dust';

const surface = (page: Page, selector: string) =>
  page
    .locator(selector)
    .first()
    .evaluate((element) => {
      const style = getComputedStyle(element);
      return {
        image: style.backgroundImage,
        size: style.backgroundSize,
        blend: style.backgroundBlendMode,
        position: style.backgroundPosition,
        clip: style.backgroundClip,
        color: style.color,
        ground: style.backgroundColor,
      };
    });

test.describe('G-1, G-4: iron under the flour dust', () => {
  for (const [name, route, selector] of [
    ['type plate', '/starter/', '.type-plate__face'],
    ['head of the feeding list', '/starter/', '.parts-list__head'],
    ['label of a step drawing (starter)', '/starter/', '.step-graphic__caption'],
    ['head of the parts list', RECIPE, '.parts-list__head'],
    ['label of a step drawing (recipe)', RECIPE, '.step-graphic__caption'],
  ] as const) {
    test(`${name}: dust lightened onto the small iron tile`, async ({ page }) => {
      await page.goto(route);
      const style = await surface(page, selector);
      // The dust lies on top, the iron under it.
      expect(style.image.indexOf(DUST)).toBeGreaterThanOrEqual(0);
      expect(style.image.indexOf(IRON)).toBeGreaterThan(style.image.indexOf(DUST));
      expect(style.size).toBe('1024px 1024px, 640px 640px');
      expect(style.blend).toBe('screen, normal');
      // Without the tiles the surface is ink.
      expect(style.ground).toBe('rgb(10, 10, 10)');
    });
  }

  test('the labels of a row of drawings show different cuts of the iron', async ({ page }) => {
    await page.goto('/starter/');
    const positions = await page
      .locator('.step-graphic__caption')
      .evaluateAll((captions) =>
        captions.map((caption) => getComputedStyle(caption).backgroundPosition),
      );
    expect(positions.length).toBeGreaterThan(1);
    expect(new Set(positions).size).toBeGreaterThan(1);
  });
});

test.describe('G-2: the wordmark is cast', () => {
  test('wear on top, the flat dark wash, the iron 1:1, clipped to the letters', async ({
    page,
  }) => {
    await page.goto('/');
    const style = await surface(page, '.home-wordmark .reveal__sharp');
    const wear = style.image.indexOf('wear-fine');
    const wash = style.image.indexOf('linear-gradient');
    const iron = style.image.indexOf(IRON);
    expect(wear).toBeGreaterThanOrEqual(0);
    expect(wash).toBeGreaterThan(wear);
    expect(iron).toBeGreaterThan(wash);
    // One flat tone, no fade.
    expect(style.image).toContain('linear-gradient(rgba(10, 10, 10, 0.4), rgba(10, 10, 10, 0.4))');
    expect(style.size).toBe('256px 256px, auto, 1280px 1280px');
    expect(style.clip).toBe('text');
    // The light emboss of the logo stays.
    expect(
      await page.locator('.home-wordmark').evaluate((mark) => getComputedStyle(mark).filter),
    ).toContain('drop-shadow');
  });
});

test.describe('G-3: tiles of the flour page', () => {
  test('three plates of iron, each another cut, no dust', async ({ page }) => {
    await page.goto('/mehl/');
    const tiles = await page.locator('.flour-page__index a').evaluateAll((links) =>
      links.map((link) => {
        const style = getComputedStyle(link);
        return { image: style.backgroundImage, position: style.backgroundPosition };
      }),
    );
    expect(tiles).toHaveLength(3);
    for (const tile of tiles) {
      expect(tile.image).toContain(IRON);
      expect(tile.image).not.toContain(DUST);
    }
    expect(new Set(tiles.map((tile) => tile.position)).size).toBe(3);
  });
});

test.describe('G-5: controls', () => {
  test('the field with the question mark is iron', async ({ page }) => {
    await page.goto(RECIPE);
    const style = await surface(page, '.lessons-link__mark');
    expect(style.image).toContain(IRON);
    expect(style.image).not.toContain(DUST);
    // In its frame of ink it lies under the dark wash, so it does not turn grey.
    expect(style.image).toContain('linear-gradient');
    expect(style.size).toBe('auto, 640px 640px');
  });

  test('phone: the bar "Stückliste" and the head of its sheet are iron', async ({
    page,
  }, testInfo) => {
    test.skip(!testInfo.project.name.startsWith('mobile'), 'phone layout');
    await page.goto(RECIPE);
    const bar = await surface(page, '[data-parts-bar]');
    expect(bar.image).toContain(IRON);
    expect(bar.ground).toBe('rgb(10, 10, 10)');
    const close = await surface(page, '.parts-sheet__close');
    expect(close.image).toContain(IRON);
    // The head of the sheet is another cut than the bar it came from.
    expect(close.position).not.toBe(bar.position);
  });

  test('bake mode: "weiter" is iron, a spent "weiter" is not', async ({ page }) => {
    await page.goto(RECIPE);
    const next = page.locator('[data-bake-next]');
    const images = await next.evaluate((button) => {
      const read = () => getComputedStyle(button).backgroundImage;
      const live = read();
      (button as HTMLButtonElement).disabled = true;
      const spent = read();
      (button as HTMLButtonElement).disabled = false;
      return { live, spent };
    });
    expect(images.live).toContain(IRON);
    expect(images.spent).toBe('none');
  });
});

test.describe('G-6: page titles and the 404', () => {
  for (const [route, selector] of [
    ['/starter/', '.page-hero__name .reveal__sharp'],
    ['/mehl/', '.page-hero__name .reveal__sharp'],
    [RECIPE, '.page-hero__name .reveal__sharp'],
    ['/nicht-da/', '.not-found__code'],
  ] as const) {
    test(`${route}: iron in the letters under the dark wash`, async ({ page }) => {
      await page.goto(route);
      const style = await surface(page, selector);
      expect(style.image).toContain(IRON);
      expect(style.image).toContain(
        'linear-gradient(rgba(10, 10, 10, 0.4), rgba(10, 10, 10, 0.4))',
      );
      expect(style.clip).toBe('text');
      expect(style.color).toBe('rgba(0, 0, 0, 0)');
      // Should the tile not load, the letters are filled with ink.
      expect(style.ground).toBe('rgb(10, 10, 10)');
    });
  }

  test('print and forced colours: the title is plain ink text, the surfaces plain ink', async ({
    page,
  }) => {
    for (const media of [{ media: 'print' }, { forcedColors: 'active' }] as const) {
      await page.emulateMedia({ media: 'screen', forcedColors: 'none', ...media });
      await page.goto('/starter/');
      const title = await surface(page, '.page-hero__name .reveal__sharp');
      expect(title.image, JSON.stringify(media)).toBe('none');
      expect(title.color, JSON.stringify(media)).not.toBe('rgba(0, 0, 0, 0)');
      for (const selector of ['.type-plate__face', '.parts-list__head']) {
        expect((await surface(page, selector)).image, selector).toBe('none');
      }
      // "Noch Fragen?" stands on the recipe pages only (the starter page lost
      // its question list, Valentin 2026-12-23).
      await page.goto(RECIPE);
      expect((await surface(page, '.lessons-link__mark')).image, 'lessons-link').toBe('none');
    }
  });
});

test.describe('what stays ink (G-7, G-8, small black)', () => {
  test('section headings, the fridge of the schedule and step numbers have no iron', async ({
    page,
  }) => {
    await page.goto('/');
    // The names in the recipe list are cast since 2026-12-23 (Valentin: "Auf der
    // Rezeptseite ist der Titel des Brotes in Gusseisen, auf der Startseite
    // nicht. Auch auf der Startseite einbauen."; tests/fehlersuche-v1.spec.ts).
    for (const selector of ['.home-starter__heading .reveal__sharp']) {
      expect((await surface(page, selector)).image, selector).not.toContain(IRON);
    }
    await page.goto(RECIPE);
    for (const selector of ['.schedule__fill--fridge', '.section-heading .reveal__sharp']) {
      if ((await page.locator(selector).count()) === 0) continue;
      expect((await surface(page, selector)).image, selector).not.toContain(IRON);
    }
  });
});

test.describe('loading', () => {
  test('one iron tile per page, in one format', async ({ page }) => {
    for (const route of ['/starter/', '/mehl/', RECIPE, '/nicht-da/']) {
      const tiles: string[] = [];
      page.on('request', (request) => {
        if (request.url().includes('ink-iron')) tiles.push(request.url());
      });
      await page.goto(route);
      await page.waitForLoadState('networkidle');
      page.removeAllListeners('request');
      expect(tiles, route).toHaveLength(1);
    }
  });
});
