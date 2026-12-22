import AxeBuilder from '@axe-core/playwright';
import type { Page } from '@playwright/test';
import { test, expect } from './fixtures';
import { settleAnimations } from './helpers';
import { discoverRoutes } from '../scripts/serve-dist.mjs';

// Final accessibility pass (task 5.2): the checks Lighthouse weights that
// axe's default run leaves out or reports as "needs review".
const ROUTES = discoverRoutes().filter((route) => !/\/(pdf|og)\//.test(route));
const AA_TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'];

async function openRoute(page: Page, route: string) {
  await page.goto(route);
  await page.evaluate(() => document.fonts.ready);
}

test('every route is valid for all WCAG 2.2 AA and best-practice axe rules', async ({ page }) => {
  // One full axe run per route, all 12 routes in one test (the recipe pages
  // are large): ~28 s alone, more in the full suite, past the 30 s default.
  // Triple the time instead of dropping routes.
  test.slow();
  for (const route of ROUTES) {
    await openRoute(page, route);
    const { violations } = await new AxeBuilder({ page }).withTags(AA_TAGS).analyze();
    expect(violations, route).toEqual([]);
  }
});

test('document: lang=de, unique non-empty titles, one h1, no skipped heading level, alt on images', async ({
  page,
}) => {
  const titles = new Map<string, string>();
  for (const route of ROUTES) {
    await openRoute(page, route);
    const doc = await page.evaluate(() => {
      const levels = [...document.querySelectorAll('h1, h2, h3, h4, h5, h6')]
        .filter(
          (heading) => heading.getClientRects().length > 0 || heading.closest('[hidden]') === null,
        )
        .map((heading) => Number(heading.tagName[1]));
      return {
        lang: document.documentElement.lang,
        title: document.title.trim(),
        levels,
        imagesWithoutAlt: [...document.images].filter((img) => !img.hasAttribute('alt')).length,
      };
    });
    expect(doc.lang, route).toBe('de');
    expect(doc.title, route).not.toBe('');
    expect(
      titles.get(doc.title),
      `${route} reuses the title of ${titles.get(doc.title)}`,
    ).toBeUndefined();
    titles.set(doc.title, route);
    expect(
      doc.levels.filter((level) => level === 1),
      `${route} h1 count`,
    ).toHaveLength(1);
    expect(doc.levels[0], `${route} first heading`).toBe(1);
    doc.levels.forEach((level, index) => {
      if (index > 0)
        expect(
          level - doc.levels[index - 1],
          `${route} heading order ${doc.levels}`,
        ).toBeLessThanOrEqual(1);
    });
    expect(doc.imagesWithoutAlt, `${route} images without alt`).toBe(0);
  }
});

/**
 * Body-text contrast, which axe cannot compute here because the page sits on
 * a concrete texture image: every visible text node is checked against its
 * nearest opaque background colour, or against the darkest concrete pixel
 * (#9b9a98, the worst case for dark text) when none is set. Textured paper
 * surfaces are checked 8 % darker than their base colour.
 */
test('text contrast is at least AA on concrete and paper', async ({ page }) => {
  // Every route waits for its finite animations; the hang tag alone settles
  // in 5.25s on each recipe and the starter page (2307b).
  test.setTimeout(120_000);
  for (const route of ROUTES) {
    await openRoute(page, route);
    // Let reveal sweeps (started, not yet done) and CSS transitions settle.
    await page.waitForFunction(
      () => !document.querySelector('[data-revealed]:not([data-reveal-done])'),
    );
    await settleAnimations(page);
    const failures = await page.evaluate(() => {
      const WORST_CONCRETE: [number, number, number] = [155, 154, 152];
      const parse = (value: string): [number, number, number, number] | null => {
        const match = value.match(/rgba?\(([^)]+)\)/);
        if (!match) return null;
        const [r, g, b, a = 1] = match[1]
          .split(/[ ,/]+/)
          .filter(Boolean)
          .map(Number);
        return [r, g, b, a];
      };
      const luminance = ([r, g, b]: number[]) => {
        const channel = (v: number) => {
          const s = v / 255;
          return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
        };
        return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
      };
      const ratio = (a: number[], b: number[]) => {
        const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
        return (hi + 0.05) / (lo + 0.05);
      };
      const backdrop = (element: Element): number[] => {
        for (let node: Element | null = element; node; node = node.parentElement) {
          const style = getComputedStyle(node);
          const color = parse(style.backgroundColor);
          if (color && color[3] >= 0.95) {
            const textured = style.backgroundImage !== 'none';
            return textured ? color.slice(0, 3).map((v) => v * 0.92) : color.slice(0, 3);
          }
        }
        return WORST_CONCRETE;
      };
      const effectiveOpacity = (element: Element) => {
        let opacity = 1;
        for (let node: Element | null = element; node; node = node.parentElement) {
          opacity *= Number(getComputedStyle(node).opacity);
        }
        return opacity;
      };
      const out: string[] = [];
      const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      for (let node = walker.nextNode(); node; node = walker.nextNode()) {
        const text = node.textContent?.trim();
        const element = node.parentElement;
        if (!text || !element) continue;
        if (element.closest('script, style, noscript, template, [hidden], [inert]')) continue;
        const style = getComputedStyle(element);
        if (style.visibility === 'hidden' || style.display === 'none') continue;
        if (effectiveOpacity(element) < 0.99) continue;
        const rects = element.getClientRects();
        if (rects.length === 0 || (rects[0].width <= 1 && rects[0].height <= 1)) continue;
        if (element.closest('[data-reveal-ghost]') && element.classList.contains('reveal__ghost'))
          continue;
        // Text filled by its own background (background-clip: text, the
        // worn-print wordmark): the fill is the text colour, the backdrop
        // starts at the parent.
        const clippedFill = style.backgroundClip === 'text';
        const color = parse(clippedFill ? style.backgroundColor : style.color);
        if (!color) continue;
        const size = parseFloat(style.fontSize);
        const bold = Number(style.fontWeight) >= 700;
        const large = size >= 24 || (bold && size >= 18.66);
        // The flour bag's name stands on the label field drawn in its SVG
        // (FlourBag.astro): the field's fill is the backdrop.
        const field = element.classList.contains('bag__name')
          ? element.closest('.bag')?.querySelector('.bag__field')
          : null;
        const fieldFill = field ? parse(getComputedStyle(field).fill) : null;
        const value = ratio(
          color.slice(0, 3),
          fieldFill
            ? fieldFill.slice(0, 3)
            : backdrop(clippedFill ? element.parentElement! : element),
        );
        if (value < (large ? 3 : 4.5)) {
          out.push(
            `${value.toFixed(2)} ${style.color} ${size}px "${text.slice(0, 30)}" in ${element.className || element.tagName}`,
          );
        }
      }
      return out;
    });
    expect(failures, route).toEqual([]);
  }
});
