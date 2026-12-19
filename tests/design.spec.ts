import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { test, expect } from './fixtures';
import { basePath } from '../scripts/serve-dist.mjs';

/*
 * Design round (docs/design/10-plan.md): focused checks for the measures
 * M-01 … M-16. Each block names its measure.
 */

const HOME = basePath();

/** All style-carrying source files of the site (components and global styles). */
function styleSources(): { file: string; css: string }[] {
  const sources: { file: string; css: string }[] = [];
  for (const directory of ['src/components', 'src/styles']) {
    for (const name of readdirSync(directory)) {
      if (!/\.(css|astro)$/.test(name)) continue;
      const file = join(directory, name);
      const text = readFileSync(file, 'utf8');
      const css = name.endsWith('.css')
        ? text
        : [...text.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/g)]
            .map((match) => match[1])
            .join('\n');
      sources.push({ file, css: css.replace(/\/\*[\s\S]*?\*\//g, '') });
    }
  }
  return sources;
}

/** Resolves a duration or curve token through a probe element (normalised by the browser). */
const resolveMotionToken = (page: import('@playwright/test').Page, name: string) =>
  page.evaluate((token) => {
    const probe = document.createElement('div');
    const isCurve = token.startsWith('--ease');
    probe.style.transition = isCurve ? `opacity 1s var(${token})` : `opacity var(${token})`;
    document.body.append(probe);
    const style = getComputedStyle(probe);
    const value = isCurve ? style.transitionTimingFunction : style.transitionDuration;
    probe.remove();
    return value;
  }, name);

// ---------- M-01: one beat ----------

test.describe('M-01 motion tokens', () => {
  /** Loops with their own clock (plan M-01: loaf and light stay as they are). */
  const OWN_CLOCK = [
    'oven-spring 8s infinite',
    'concrete-light var(--dur-light) ease-in-out infinite alternate',
  ];

  test('no duration or curve is written as a literal in components and styles', () => {
    const literals: string[] = [];
    for (const { file, css } of styleSources()) {
      if (file.endsWith('tokens.css')) continue;
      const declarations = css.matchAll(/(transition|animation)(-[a-z-]+)?\s*:\s*([^;{}]+);/g);
      for (const [, property, suffix = '', rawValue] of declarations) {
        const value = rawValue.replace(/\s+/g, ' ').trim();
        if (OWN_CLOCK.includes(value)) continue;
        // The reduced-motion reset (base.css) uses 0.01ms / 0s on purpose.
        if (/^(0\.01ms|0s) !important$/.test(value)) continue;
        const withoutTokens = value.replace(/var\(--[a-z-]+\)/g, '');
        if (/\d*\.?\d+m?s\b|cubic-bezier|\bease\b/.test(withoutTokens)) {
          literals.push(`${file}: ${property}${suffix}: ${value}`);
        }
      }
    }
    expect(literals).toEqual([]);
  });

  test('the duration steps and the two curves exist as tokens', async ({ page }, testInfo) => {
    test.skip(
      testInfo.project.name.endsWith('-reduced'),
      'durations are reset under reduced motion',
    );
    await page.goto(HOME);
    expect(await resolveMotionToken(page, '--dur-fast')).toBe('0.2s');
    expect(await resolveMotionToken(page, '--dur-half')).toBe('0.35s');
    expect(await resolveMotionToken(page, '--dur-panel')).toBe('0.5s');
    expect(await resolveMotionToken(page, '--dur')).toBe('0.7s');
    expect(await resolveMotionToken(page, '--dur-sweep')).toBe('1s');
    expect(await resolveMotionToken(page, '--ease')).toBe('cubic-bezier(0.2, 0.8, 0.2, 1)');
    expect(await resolveMotionToken(page, '--ease-sweep')).toBe('cubic-bezier(0.65, 0, 0.35, 1)');
  });

  test('gesture transitions use the token steps', async ({ page }, testInfo) => {
    test.skip(
      testInfo.project.name.endsWith('-reduced'),
      'durations are reset under reduced motion',
    );
    await page.goto(HOME);
    const read = (selector: string, pseudo?: string) =>
      page.evaluate(
        ([target, pseudoElement]) => {
          const style = getComputedStyle(document.querySelector(target!)!, pseudoElement);
          return `${style.transitionDuration} | ${style.transitionTimingFunction}`;
        },
        [selector, pseudo] as const,
      );
    const EASE = 'cubic-bezier(0.2, 0.8, 0.2, 1)';
    expect(await read('.morph-nav')).toBe('0.35s | cubic-bezier(0.65, 0, 0.35, 1)');
    expect(await read('.faq-item__plus')).toBe(`0.35s | ${EASE}`);
    expect(await read('.recipe-row__name')).toBe(`0.2s | ${EASE}`);
    expect(await read('.home-fold__plus')).toBe(`0.35s | ${EASE}`);
  });
});

// ---------- M-02: viewfinder corners pull into focus ----------

test.describe('M-02 viewfinder corners', () => {
  const RECIPE = `${basePath()}rezepte/br-01-weizenbrot/`;

  /** Distance of the ::after corners outside the element, and their transform. */
  const readCorners = (page: import('@playwright/test').Page, selector: string) =>
    page.evaluate((target) => {
      const element = document.querySelector(target)!;
      const corners = getComputedStyle(element, '::after');
      return {
        outside: -parseFloat(corners.top),
        opacity: corners.opacity,
        transform: corners.transform,
        width: element.getBoundingClientRect().width,
      };
    }, selector);

  test('hidden corners wait the same 8px further out on large and small elements', async ({
    page,
  }) => {
    await page.goto(HOME);
    const name = await readCorners(page, '.recipe-row__name.viewfinder');
    await page.goto(RECIPE);
    const button = await readCorners(page, '.recipe-pdf__button');
    const isMobile = page.viewportSize()!.width < 768;

    // Name: offset 10px (mobile 8px) + travel 8px. Nothing scales any more.
    expect(name.outside).toBe(isMobile ? 16 : 18);
    expect(name.transform).toBe('none');
    expect(name.opacity).toBe('0');
    // Button: offset 10px + travel 8px; the full-width mobile button keeps its
    // corners at the final 10px so they cannot widen the page.
    expect(button.outside).toBe(isMobile ? 10 : 18);
    expect(button.transform).toBe('none');
    if (!isMobile) expect(name.width).toBeGreaterThan(button.width * 2);
  });

  test('hover brings the corners to their offset', async ({ page }, testInfo) => {
    test.skip(testInfo.project.name.startsWith('mobile'), 'no hover on touch');
    await page.goto(RECIPE);
    const button = page.locator('.recipe-pdf__button');
    await button.scrollIntoViewIfNeeded();
    await button.hover();
    await expect
      .poll(async () => (await readCorners(page, '.recipe-pdf__button')).outside)
      .toBe(10);
    expect((await readCorners(page, '.recipe-pdf__button')).opacity).toBe('1');
  });

  test('keyboard focus: corners end at their offset, inside the page', async ({ page }) => {
    await page.goto(HOME);
    const link = page.locator('footer a').last();
    await link.focus();
    await page.keyboard.press('Shift+Tab');
    await page.keyboard.press('Tab');
    await expect(link).toBeFocused();
    const read = () =>
      link.evaluate((element) => {
        const corners = getComputedStyle(element, '::after');
        return `${corners.top} ${corners.opacity}`;
      });
    await expect.poll(read).toBe('-8px 1');
    // The travelling corners never make the page scroll sideways.
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth),
    ).toBe(true);
  });

  test('reduced motion: corners stand at once', async ({ page }, testInfo) => {
    test.skip(!testInfo.project.name.endsWith('-reduced'), 'reduced-motion projects only');
    await page.goto(HOME);
    const link = page.locator('footer a').last();
    await link.focus();
    await page.keyboard.press('Shift+Tab');
    await page.keyboard.press('Tab');
    // The site-wide reset (base.css) cuts both corner animations to 0.01ms.
    const durations = await link.evaluate((element) => {
      const corners = getComputedStyle(element, '::after');
      return corners.animationDuration;
    });
    expect(durations).toBe('1e-05s');
    await expect
      .poll(() =>
        link.evaluate((element) => {
          const corners = getComputedStyle(element, '::after');
          return `${corners.top} ${corners.opacity}`;
        }),
      )
      .toBe('-8px 1');
  });

  test('menu links: the corners stay inside the clipping panel while they travel', async ({
    page,
  }) => {
    await page.goto(HOME);
    await page.locator('.morph-nav__toggle').click();
    const panel = page.locator('.morph-nav__panel');
    await expect(panel).toBeVisible();
    const room = await panel.evaluate((element) => {
      const style = getComputedStyle(element);
      const link = element.querySelector('.morph-nav__link')!;
      const linkStyle = getComputedStyle(link);
      const travel = parseFloat(linkStyle.getPropertyValue('--vf-travel'));
      const offset = parseFloat(linkStyle.getPropertyValue('--vf-offset'));
      return {
        reach: offset + travel,
        top: parseFloat(style.paddingTop),
        side: parseFloat(style.paddingLeft),
      };
    });
    expect(room.reach).toBeLessThanOrEqual(room.top);
    expect(room.reach).toBeLessThanOrEqual(room.side);
  });
});
