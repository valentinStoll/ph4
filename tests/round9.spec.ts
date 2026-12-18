import type { Page } from '@playwright/test';
import { test, expect } from './fixtures';
import { basePath } from '../scripts/serve-dist.mjs';

// Round 9 (Valentin's blocks 57–61): one block per describe.

async function open(page: Page, path: string) {
  await page.goto(`${basePath()}${path}`);
  await page.evaluate(() => document.fonts.ready);
}

const isMobile = (name: string) => name.startsWith('mobile');

// 57: replaced by round 10, block 62 (tests/round10.spec.ts).

// 59: replaced by round 10, block 63 (tests/round10.spec.ts).

// 60: replaced by round 10, block 64 (tests/round10.spec.ts).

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
