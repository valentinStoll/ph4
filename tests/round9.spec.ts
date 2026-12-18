import type { Page } from '@playwright/test';
import { test, expect } from './fixtures';
import { basePath } from '../scripts/serve-dist.mjs';

// Round 9 (Valentin's blocks 57–61): one block per describe.

async function open(page: Page, path: string) {
  await page.goto(`${basePath()}${path}`);
  await page.evaluate(() => document.fonts.ready);
}

const isMobile = (name: string) => name.startsWith('mobile');

test.describe('57. crumb photos fill their frame', () => {
  // Valentin, round 9: every crumb frame as on the Focaccia page: 4:3, the
  // full column width, the photo fills it, the caption bar as wide.
  for (const slug of [
    'br-01-weizenbrot',
    'br-02-vollkornbrot',
    'br-05-sauerteig-toast',
    'br-06-focaccia',
  ]) {
    test(`${slug}: 4:3 frame at full column width, filled`, async ({ page }, testInfo) => {
      test.skip(isMobile(testInfo.project.name), 'the crumb frame is desktop only');
      for (const viewport of [
        { width: 1280, height: 800 },
        { width: 1512, height: 982 },
      ]) {
        await page.setViewportSize(viewport);
        await open(page, `rezepte/${slug}/`);
        const frame = page.locator('.recipe-aside__crumb:visible .detail-photo');
        await frame.scrollIntoViewIfNeeded();
        const geometry = await frame.evaluate((figure) => {
          const box = (el: Element) => el.getBoundingClientRect().toJSON();
          const media = figure.querySelector('.detail-photo__img')!;
          return {
            column: box(document.querySelector('.recipe-aside__parts')!),
            frame: box(figure),
            media: box(media),
            caption: box(figure.querySelector('.detail-photo__caption')!),
            fit: getComputedStyle(media).objectFit,
          };
        });
        const label = `${slug} ${viewport.width}×${viewport.height}`;
        expect(Math.abs(geometry.frame.width - geometry.column.width), label).toBeLessThan(1);
        expect(Math.abs(geometry.media.width - (geometry.frame.width - 4)), label).toBeLessThan(1);
        expect(Math.abs(geometry.media.width / geometry.media.height - 4 / 3), label).toBeLessThan(
          0.01,
        );
        expect(Math.abs(geometry.caption.width - geometry.media.width), label).toBeLessThan(1);
        expect(geometry.fit, label).toBe('cover');
      }
    });
  }
});

test.describe('59. overview link on the recipe page', () => {
  for (const slug of [
    'br-01-weizenbrot',
    'br-02-vollkornbrot',
    'br-03-roggenmischbrot',
    'br-05-sauerteig-toast',
  ]) {
    test(`${slug}: right under the last box, small, muted, underline on hover`, async ({
      page,
    }, testInfo) => {
      await open(page, `rezepte/${slug}/`);
      const link = page.locator('.recipe-toggles__overview');
      await expect(link).toHaveText('welches mehl ergibt welches brot? →');
      await expect(link).toHaveAttribute('href', /#mehl-uebersicht$/);
      const place = await link.evaluate((el) => {
        const boxes = [...document.querySelectorAll('.recipe-toggles__segments')];
        const last = boxes[boxes.length - 1].getBoundingClientRect();
        const box = el.getBoundingClientRect();
        const style = getComputedStyle(el);
        return {
          right: box.right - last.right,
          below: box.top - last.bottom,
          font: style.fontFamily,
          size: style.fontSize,
          color: style.color,
          decoration: style.textDecorationLine,
        };
      });
      expect(Math.abs(place.right)).toBeLessThan(1);
      expect(place.below).toBeGreaterThanOrEqual(0);
      expect(place.below).toBeLessThanOrEqual(10);
      expect(place.font).toMatch(/mono/i);
      expect(place.size).toBe('11px');
      // Muted: lighter than the ink of the labels (AA is checked in accessibility.spec).
      expect(place.color).not.toBe('rgb(17, 17, 17)');
      expect(place.decoration).toBe('none');
      if (!isMobile(testInfo.project.name)) {
        await link.hover();
        await expect(link).toHaveCSS('text-decoration-line', 'underline');
      }
    });
  }
});

test.describe('60. photo symbol after the bread names', () => {
  test('accent photo symbol after every name; hover on it shows the photo; none on touch', async ({
    page,
  }, testInfo) => {
    await open(page, '');
    const overview = page.locator('#mehl-uebersicht');
    await overview.locator('summary').click();
    const breads = overview.locator('.overview-bread');
    const icons = overview.locator('[data-overview-photo-icon]');
    await expect(icons).toHaveCount(await breads.count());
    if (isMobile(testInfo.project.name)) {
      for (const icon of await icons.all()) await expect(icon).toBeHidden();
      return;
    }
    for (const index of [0, 2]) {
      const bread = breads.nth(index);
      const icon = bread.locator('[data-overview-photo-icon]');
      await expect(icon).toBeVisible();
      // Accent colour, like the name; right after it.
      const [iconColor, nameColor, gap] = await bread.evaluate((el) => {
        const svg = el.querySelector('svg')!;
        const link = el.querySelector('a')!;
        return [
          getComputedStyle(svg).stroke,
          getComputedStyle(link).color,
          svg.getBoundingClientRect().left - link.getBoundingClientRect().right,
        ];
      });
      expect(iconColor).toBe(nameColor);
      expect(nameColor).toBe('rgb(26, 53, 196)');
      expect(gap as number).toBeLessThanOrEqual(10);
      const box = (await icon.boundingBox())!;
      expect(box.width).toBeLessThanOrEqual(14);
      await icon.hover();
      await expect(bread.locator('[data-overview-photo]')).toBeVisible();
      await page.mouse.move(0, 0);
      await expect(bread.locator('[data-overview-photo]')).toBeHidden();
    }
  });
});

test.describe('61. fonts in "Mehle" and "Welches Mehl ergibt welches Brot?"', () => {
  test('only the site families, the right one per role, no system fallback', async ({ page }) => {
    await open(page, '');
    for (const id of ['#mehl-uebersicht', '[data-home-section="flours"]']) {
      await page.locator(`${id} summary`).click();
    }
    await page.evaluate(() => document.fonts.ready);
    const roles = await page.evaluate(() => {
      const first = (selector: string) => {
        const el = document.querySelector(selector)!;
        const style = getComputedStyle(el);
        return {
          family: style.fontFamily.split(',')[0].replace(/["']/g, '').trim(),
          style: style.fontStyle,
        };
      };
      return {
        heading: first('#mehl-uebersicht summary h2'),
        cardTitle: first('#mehl-uebersicht .menu-card__title'),
        flourName: first('#mehl-uebersicht [data-overview-flours]'),
        bread: first('#mehl-uebersicht [data-overview-bread]'),
        overviewText: first('#mehl-uebersicht .menu-card__description'),
        flourRowName: first('[data-flour-name]'),
        protein: first('[data-flour-protein]'),
        flourText: first('[data-home-section="flours"] .menu-card__description'),
        finePrint: first('.flour-sheet__fine-print'),
      };
    });
    expect(roles).toEqual({
      heading: { family: 'Big Shoulders Display', style: 'normal' },
      cardTitle: { family: 'Martian Mono', style: 'normal' },
      flourName: { family: 'Martian Mono', style: 'normal' },
      bread: { family: 'Schibsted Grotesk', style: 'normal' },
      overviewText: { family: 'Schibsted Grotesk', style: 'normal' },
      flourRowName: { family: 'Martian Mono', style: 'normal' },
      protein: { family: 'Martian Mono', style: 'normal' },
      flourText: { family: 'Schibsted Grotesk', style: 'normal' },
      finePrint: { family: 'Schibsted Grotesk', style: 'normal' },
    });
    // What Chromium really draws with: only self-hosted fonts, no system font.
    const cdp = await page.context().newCDPSession(page);
    await cdp.send('DOM.enable');
    await cdp.send('CSS.enable');
    const { root } = await cdp.send('DOM.getDocument', { depth: -1 });
    const used = new Set<string>();
    for (const selector of ['#mehl-uebersicht *', '[data-home-section="flours"] *']) {
      const { nodeIds } = await cdp.send('DOM.querySelectorAll', { nodeId: root.nodeId, selector });
      for (const nodeId of nodeIds) {
        const { fonts } = await cdp.send('CSS.getPlatformFontsForNode', { nodeId });
        for (const font of fonts) {
          expect(font.isCustomFont, `${font.familyName} is a system font`).toBe(true);
          used.add(font.familyName.split(' ').slice(0, 2).join(' '));
        }
      }
    }
    expect([...used].some((name) => name.includes('Serif'))).toBe(false);
  });
});
