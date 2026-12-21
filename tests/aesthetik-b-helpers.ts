import AxeBuilder from '@axe-core/playwright';
import type { Page } from '@playwright/test';
import { expect } from './aesthetik-fixtures';
import { basePath } from '../scripts/serve-dist.mjs';
import { STYLES_B } from '../src/aesthetik/registry-b';
import { isSwitchable } from '../src/aesthetik/types';

// Aesthetics round, builder 27: what the tests of area B share.
export const HOME = basePath();
export const RECIPE = `${basePath()}rezepte/br-01-weizenbrot/`;
export const STARTER = `${basePath()}starter/`;
const AA_TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'];

/**
 * The versions of a proposal of area B that can be switched on, e.g.
 * `builtVersions(2401)` → ['b']: built, and neither taken over onto the site
 * nor retired since (`status`).
 */
export const builtVersions = (proposalNumber: number): string[] =>
  (STYLES_B.find((proposal) => proposal.number === proposalNumber)?.versions ?? [])
    .filter(isSwitchable)
    .map((version) => version.id);

export async function expectAxeClean(page: Page): Promise<void> {
  const { violations } = await new AxeBuilder({ page }).withTags(AA_TAGS).analyze();
  expect(violations).toEqual([]);
}

/** How far the page can scroll sideways (0 = not at all). */
export const sidewaysOverflow = (page: Page) =>
  page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);

/**
 * The number of lines of every shown element that matches `selector` and holds text of its
 * own, in document order. Two readings of the same page compare line breaks.
 */
export const lineCounts = (page: Page, selector: string) =>
  page.evaluate((query) => {
    const counts: number[] = [];
    for (const element of document.querySelectorAll<HTMLElement>(query)) {
      if (element.offsetParent === null) continue;
      const ownText = [...element.childNodes].some(
        (node) => node.nodeType === Node.TEXT_NODE && node.textContent?.trim(),
      );
      if (!ownText) continue;
      const range = document.createRange();
      range.selectNodeContents(element);
      const tops = new Set([...range.getClientRects()].map((rect) => Math.round(rect.top)));
      counts.push(tops.size);
    }
    return counts;
  }, selector);

/** The computed value of a colour token or colour, as the browser spells it. */
export const colourOf = (page: Page, value: string) =>
  page.evaluate((colour) => {
    const probe = document.createElement('i');
    probe.style.color = colour;
    document.body.append(probe);
    const computed = getComputedStyle(probe).color;
    probe.remove();
    return computed;
  }, value);

/** Waits until the fonts stand, also those a page asks for late (the handwriting loads on demand). */
export async function settleFonts(page: Page): Promise<void> {
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(300);
  await page.evaluate(() => document.fonts.ready);
}
