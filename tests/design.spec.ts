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
  /** Loops and swings with their own clock (plan M-01: loaf and light stay as they are). */
  const OWN_CLOCK = [
    'concrete-light var(--dur-light) linear infinite alternate',
    // The hang tag (2307b, ObjectTag.astro): five half swings of 1.05s and a
    // nudge of three, counted on their own clock.
    'object-tag-release-string 5.25s var(--ease-sweep) -0.14s 1 both',
    'object-tag-release-card 5.25s var(--ease-sweep) 1 both',
    'object-tag-nudge-string 3.15s var(--ease-sweep) 1 both',
    'object-tag-nudge-card 3.15s var(--ease-sweep) 1 both',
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
    expect(await resolveMotionToken(page, '--dur-fast')).toBe('0s');
    expect(await resolveMotionToken(page, '--dur-snap')).toBe('0.1s');
    expect(await resolveMotionToken(page, '--ease-snap')).toBe('steps(2)');
    expect(await resolveMotionToken(page, '--ease-rise')).toBe('steps(4)');
    expect(await resolveMotionToken(page, '--dur-half')).toBe('0.2s');
    expect(await resolveMotionToken(page, '--dur-panel')).toBe('0.35s');
    expect(await resolveMotionToken(page, '--dur')).toBe('0.7s');
    expect(await resolveMotionToken(page, '--dur-sweep')).toBe('0.7s');
    expect(await resolveMotionToken(page, '--ease')).toBe('linear');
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
    const EASE = 'linear';
    expect(await read('.morph-nav')).toBe('0.2s | cubic-bezier(0.65, 0, 0.35, 1)');
    // 2309b: the "+" changes instead of turning, colours switch in one step.
    expect(await read('.faq-item__plus')).toBe('0s | ease');
    expect(await read('.recipe-row__name')).toBe(`0s | ${EASE}`);
    expect(await read('.starter-button--frame')).toBe(`0.35s, 0s | steps(4), ${EASE}`);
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

// ---------- M-03: type scale ----------

test.describe('M-03 type scale', () => {
  const PAGES = ['', 'rezepte/br-01-weizenbrot/', 'rezepte/br-03-weizenroggenbrot/', 'starter/'];
  /** --fs-display-xs … --fs-display-3xl (tokens.css). */
  const DISPLAY_SCALE = [16, 20, 24, 30, 34, 40, 56, 72, 96];
  /** --fs-lead, --fs-body, --fs-step, --fs-table, --fs-small. */
  const TEXT_SCALE = [20, 19, 18, 17, 15];
  /** Fluid titles keep their own tokens: page titles, recipe list names, home starter heading. */
  const FLUID_FROM = 100;

  /** Font sizes and line heights of all visible text, per family, with every fold open. */
  const measureType = (page: import('@playwright/test').Page) =>
    page.evaluate(() => {
      for (const details of document.querySelectorAll('details')) details.open = true;
      const sizes: Record<string, { size: number; leading: number; sample: string }[]> = {};
      const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      while (walker.nextNode()) {
        const element = walker.currentNode.parentElement!;
        if (!walker.currentNode.textContent?.trim()) continue;
        if (element.closest('script, style, noscript, template, .visually-hidden')) continue;
        const style = getComputedStyle(element);
        const box = element.getBoundingClientRect();
        if (style.visibility === 'hidden' || box.width === 0 || box.height === 0) continue;
        const family = style.fontFamily.split(',')[0].replace(/"/g, '');
        const size = parseFloat(style.fontSize);
        const leading = Math.round((parseFloat(style.lineHeight) / size) * 100) / 100;
        const sample = `${element.tagName.toLowerCase()}.${element.classList[0] ?? ''}`;
        (sizes[family] ??= []).push({ size, leading, sample });
      }
      return sizes;
    });

  for (const path of PAGES) {
    test(`/${path}: desktop display and text sizes come from the scale`, async ({
      page,
    }, testInfo) => {
      test.skip(testInfo.project.name.startsWith('mobile'), 'mobile has its own steps');
      await page.goto(`${basePath()}${path}`);
      await page.evaluate(() => document.fonts.ready);
      const type = await measureType(page);

      const offScaleDisplay = (type['Big Shoulders Display'] ?? []).filter(
        // No exemption: the temperature of work-step drawing 06 is on the scale too.
        ({ size }) => !DISPLAY_SCALE.includes(size) && size < FLUID_FROM,
      );
      expect(offScaleDisplay).toEqual([]);

      const offScaleText = (type['Schibsted Grotesk'] ?? []).filter(
        ({ size }) => !TEXT_SCALE.includes(size),
      );
      expect(offScaleText).toEqual([]);
    });

    test(`/${path}: text leading is 1.45 (running text) or 1.35 (tables, cards)`, async ({
      page,
    }) => {
      await page.goto(`${basePath()}${path}`);
      await page.evaluate(() => document.fonts.ready);
      const type = await measureType(page);
      const offLeading = (type['Schibsted Grotesk'] ?? []).filter(
        ({ leading, sample }) =>
          ![1.45, 1.35].includes(leading) &&
          // The variant description in the recipe head is left as it is (plan M-03).
          !sample.includes('recipe-variant-info'),
      );
      expect(offLeading).toEqual([]);
    });
  }

  test('merged steps: "+" matches the question, "genießen" and the title block object', async ({
    page,
  }, testInfo) => {
    test.skip(testInfo.project.name.startsWith('mobile'), 'desktop sizes');
    const sizeOf = (selector: string) =>
      page
        .locator(selector)
        .first()
        .evaluate((element) => getComputedStyle(element).fontSize);
    await page.goto(HOME);
    // The lessons on the home page are a list under a large topic (2402b).
    expect(await sizeOf('.faq-item__plus')).toBe('24px');
    expect(await sizeOf('.faq-item__question')).toBe('24px');
    // Since 2026-12-21 the flour sheet is chapter 01 of the flour page.
    await page.goto(`${basePath()}mehl/`);
    expect(await sizeOf('.flour-sheet__fine-print')).toBe('15px');
    await page.goto(`${basePath()}rezepte/br-03-weizenroggenbrot/`);
    expect(await sizeOf('.sh__end')).toBe('16px');
    // The Schriftfeld is the smaller hang tag since 2026-12-20: its name is 20px.
    // Text revision (agent U, 2026-12-23; Valentin: the new names "sind länger
    // als die alten"): a long name takes the next step down, 16px, so it stays
    // on one line beside the bread (tests/texte-u.spec.ts).
    expect(await sizeOf('.title-block__object')).toBe('16px');
    await page.goto(`${basePath()}rezepte/br-01-weizenbrot/`);
    expect(await sizeOf('.title-block__object')).toBe('20px');
    await page.goto(`${basePath()}rezepte/br-03-weizenroggenbrot/`);
    // "Weizenroggenbrot" stays on one line in the title block.
    const lineCount = await page
      .locator('.title-block__object')
      .first()
      .evaluate((element) => {
        const range = document.createRange();
        range.selectNodeContents(element);
        return range.getClientRects().length;
      });
    expect(lineCount).toBe(1);
  });

  test('"genießen" fits its box at 16px', async ({ page }) => {
    await page.goto(`${basePath()}rezepte/br-01-weizenbrot/`);
    const fits = await page.evaluate(() =>
      [...document.querySelectorAll<HTMLElement>('.schedule__end')]
        .filter((element) => element.getBoundingClientRect().width > 0)
        .map((element) => {
          const range = document.createRange();
          range.selectNodeContents(element);
          const text = range.getBoundingClientRect();
          const box = element.getBoundingClientRect();
          return (
            text.left >= box.left &&
            text.right <= box.right &&
            text.top >= box.top &&
            text.bottom <= box.bottom
          );
        }),
    );
    expect(fits.length).toBeGreaterThan(0);
    expect(fits.every(Boolean)).toBe(true);
  });

  test('the old section heading token is gone', () => {
    for (const { file, css } of styleSources()) {
      expect(css, file).not.toContain('--section-heading-size');
    }
  });
});

// ---------- M-04: both toggles in one measure ----------

test.describe('M-04 plan toggle', () => {
  test('plan and flour toggle share the label size; the plan toggle is 40px high on desktop', async ({
    page,
  }) => {
    await page.goto(`${basePath()}rezepte/br-01-weizenbrot/`);
    const read = (selector: string) =>
      page
        .locator(selector)
        .first()
        .evaluate((element) => {
          const style = getComputedStyle(element);
          return {
            size: style.fontSize,
            height: element.getBoundingClientRect().height,
            paddingLeft: style.paddingLeft,
          };
        });
    const plan = await read('.plan-toggle__button');
    const flour = await read('.recipe-toggles__button');
    const isMobile = page.viewportSize()!.width < 768;
    expect(plan.size).toBe(flour.size);
    if (isMobile) {
      // Unchanged on the phone: 17px label, 44px tap height.
      expect(plan).toEqual({ size: '17px', height: 44, paddingLeft: '12px' });
    } else {
      expect(plan).toEqual({ size: '20px', height: 40, paddingLeft: '14px' });
    }
  });

  test('desktop: the toggle sits inside the "Arbeitsplan" heading line', async ({
    page,
  }, testInfo) => {
    test.skip(testInfo.project.name.startsWith('mobile'), 'stacked on the phone');
    await page.goto(`${basePath()}rezepte/br-01-weizenbrot/`);
    const heading = (await page.locator('.recipe-work__heading').boundingBox())!;
    const segments = (await page
      .locator('.recipe-work__head .plan-toggle__segments')
      .boundingBox())!;
    expect(segments.y).toBeGreaterThanOrEqual(heading.y);
    expect(segments.y + segments.height).toBeLessThanOrEqual(heading.y + heading.height);
    // Centred on the heading line.
    const offset = segments.y + segments.height / 2 - (heading.y + heading.height / 2);
    expect(Math.abs(offset)).toBeLessThanOrEqual(1);
  });
});

// ---------- M-05: one frame button ----------

test.describe('M-05 one frame button', () => {
  for (const path of ['starter/', '404.html']) {
    test(`/${path}: "Zu allen Rezepten" has the size of "PDF laden"`, async ({ page }) => {
      await page.goto(`${basePath()}${path}`);
      await page.evaluate(() => document.fonts.ready);
      const button = page.getByRole('link', { name: 'Zu allen Rezepten' });
      const style = await button.evaluate((element) => {
        const computed = getComputedStyle(element);
        return {
          size: computed.fontSize,
          padding: computed.padding,
          height: element.getBoundingClientRect().height,
          width: element.getBoundingClientRect().width,
        };
      });
      expect(style.size).toBe('30px');
      expect(style.padding).toBe('14px 20px');
      expect(style.height).toBeGreaterThanOrEqual(62);
      expect(style.height).toBeLessThanOrEqual(64);
      // Fits the phone's content width (390 - 2 x 18px).
      expect(style.width).toBeLessThanOrEqual(page.viewportSize()!.width - 36);
      await expect(button).toHaveClass(/viewfinder/);
    });
  }

  test('the small button size is gone from the source', () => {
    expect(readFileSync('src/components/Button.astro', 'utf8')).not.toContain('button--small');
  });
});

// ---------- M-06: one gap between sections, one before the footer ----------

test.describe('M-06 section rhythm', () => {
  /** Vertical distance from the bottom of the first element to the top of the second. */
  const gapBetween = (page: import('@playwright/test').Page, above: string, below: string) =>
    page.evaluate(
      ([first, second]) => {
        const upper = document.querySelector(first)!.getBoundingClientRect();
        const lower = document.querySelector(second)!.getBoundingClientRect();
        return Math.round(lower.top - upper.bottom);
      },
      [above, below] as const,
    );
  const isMobile = (page: import('@playwright/test').Page) => page.viewportSize()!.width < 768;

  test('home: the same gap between all sections and a page-end gap before the footer', async ({
    page,
  }) => {
    await page.goto(HOME);
    await page.evaluate(() => document.fonts.ready);
    // Z-02 (Valentin, 2026-12-22: "Übernehmen: … Z-02"): more air on phones.
    const sectionGap = isMobile(page) ? 64 : 120;
    const pageEndGap = isMobile(page) ? 80 : 120;
    // 2026-12-21: starter, the flour block, the recipes, the FAQ.
    expect(await gapBetween(page, '.home-flour-block .home-sheet', '.home-recipes__heading')).toBe(
      sectionGap,
    );
    // N8-01b (Valentin, 2026-12-22): the tool wall stands between recipes and FAQ.
    expect(await gapBetween(page, '.home-recipes .recipe-list', '.tool-wall__heading')).toBe(
      sectionGap,
    );
    expect(await gapBetween(page, '#tool-wall-sheet-EQ-03', '.home-lessons__heading')).toBe(
      sectionGap,
    );
    // FAQ -> "Über pH4", ink to ink: the last question has no rule below it,
    // so the gap counts from the question row without its bottom padding.
    const faqToAbout = await page.evaluate(() => {
      const summaries = document.querySelectorAll('.home-lessons .faq-item__summary');
      const last = summaries[summaries.length - 1];
      const inkBottom =
        last.getBoundingClientRect().bottom - parseFloat(getComputedStyle(last).paddingBottom);
      const sheetTop = document
        .querySelector('.home-about .home-sheet')!
        .getBoundingClientRect().top;
      return Math.round(sheetTop - inkBottom);
    });
    expect(faqToAbout).toBe(sectionGap);
    expect(await gapBetween(page, '.home-about .home-sheet', 'footer')).toBe(pageEndGap);
  });

  for (const [path, last] of [
    ['starter/', '.starter-body > :last-child'],
    ['datenschutz/', '.legal-page__sections > :last-child'],
  ] as const) {
    test(`/${path}: page-end gap before the footer`, async ({ page }) => {
      await page.goto(`${basePath()}${path}`);
      await page.evaluate(() => document.fonts.ready);
      expect(await gapBetween(page, last, 'footer')).toBe(isMobile(page) ? 80 : 120); // Z-02
    });
  }

  test('recipe page: page-end gap; on the phone the fixed parts bar leaves the footer free', async ({
    page,
  }) => {
    await page.goto(`${basePath()}rezepte/br-01-weizenbrot/`);
    await page.evaluate(() => document.fonts.ready);
    const end = await page.evaluate(() => {
      const pdf = document.querySelector('.recipe-pdf')!;
      return {
        padding: getComputedStyle(pdf).paddingBottom,
        gapToFooter: Math.round(
          document.querySelector('footer')!.getBoundingClientRect().top -
            pdf.getBoundingClientRect().bottom,
        ),
      };
    });
    expect(end).toEqual({ padding: isMobile(page) ? '80px' : '120px', gapToFooter: 0 }); // Z-02
    if (!isMobile(page)) return;
    await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
    const footer = (await page.locator('footer').boundingBox())!;
    const bar = (await page.locator('.parts-bar').boundingBox())!;
    expect(footer.y + footer.height).toBeLessThanOrEqual(bar.y + 1);
  });
});

// ---------- M-08: crumb preview and crumb overlay appear softly ----------

test.describe('M-08 crumb preview and overlay', () => {
  const isReduced = (name: string) => name.endsWith('-reduced');
  const isMobileProject = (name: string) => name.startsWith('mobile');

  const openOverview = async (page: import('@playwright/test').Page) => {
    await page.goto(`${HOME}mehl/`);
    await page.evaluate(() => document.fonts.ready);
    return page.locator('#speisekarte');
  };

  test('desktop: the preview fades in after a short delay and leaves at once', async ({
    page,
  }, testInfo) => {
    test.skip(isMobileProject(testInfo.project.name), 'no preview on touch');
    const overview = await openOverview(page);
    const bread = overview.locator('.overview-bread', { hasText: 'Landbrot' });
    const photo = bread.locator('[data-overview-photo]');
    const read = () =>
      photo.evaluate((element) => {
        const style = getComputedStyle(element);
        return {
          visibility: style.visibility,
          opacity: style.opacity,
          property: style.transitionProperty,
          duration: style.transitionDuration,
          delay: style.transitionDelay,
          transform: style.transform,
        };
      });

    await expect(photo).toBeHidden();
    expect((await read()).opacity).toBe('0');

    await bread.locator('a').hover();
    await expect(photo).toBeVisible();
    await expect.poll(async () => (await read()).opacity).toBe('1');
    const shown = await read();
    // Opacity only: no offset, no rotation.
    expect(shown.property).toBe('opacity');
    expect(shown.transform).toBe('none');
    if (isReduced(testInfo.project.name)) {
      expect(shown.delay).toBe('0s');
    } else {
      // Opacity switches in one step (2309b); the short wait stays.
      expect(shown.duration).toBe('0s');
      expect(shown.delay).toBe('0.07s');
    }

    await page.mouse.move(0, 0);
    // No transition on the way out: hidden with the next style pass.
    await expect.poll(async () => (await read()).visibility).toBe('hidden');
    expect((await read()).opacity).toBe('0');
  });

  test('desktop: a preview photo loads only when it is first shown', async ({ page }, testInfo) => {
    test.skip(isMobileProject(testInfo.project.name), 'no preview on touch');
    const overview = await openOverview(page);
    const loadedCount = () =>
      overview
        .locator('[data-overview-photo] img')
        .evaluateAll(
          (images) =>
            (images as HTMLImageElement[]).filter((img) => img.complete && img.naturalWidth > 0)
              .length,
        );
    await overview.scrollIntoViewIfNeeded();
    await page.waitForTimeout(400);
    expect(await loadedCount()).toBe(0);
    const bread = overview.locator('.overview-bread', { hasText: 'Landbrot' });
    await bread.locator('a').hover();
    await expect.poll(loadedCount).toBe(1);
  });

  test('phone: overlay and backdrop fade in; reduced motion shows both at once', async ({
    page,
  }, testInfo) => {
    test.skip(!isMobileProject(testInfo.project.name), 'touch devices only');
    await openOverview(page);
    await page.locator('[data-crumb-eye][data-bread="Landbrot"]').tap();
    const dialog = page.locator('[data-crumb-overlay]');
    await expect(dialog).toBeVisible();
    const motion = await dialog.evaluate((element) => {
      const own = getComputedStyle(element);
      const backdrop = getComputedStyle(element, '::backdrop');
      return {
        dialog: `${own.animationName} ${own.animationDuration}`,
        backdrop: `${backdrop.animationName} ${backdrop.animationDuration}`,
      };
    });
    if (isReduced(testInfo.project.name)) {
      expect(motion.dialog.startsWith('none')).toBe(true);
      expect(motion.backdrop.startsWith('none')).toBe(true);
    } else {
      // Opacity switches in one step (2309b).
      expect(motion.dialog).toMatch(/crumb-overlay-in\S* 0s/);
      expect(motion.backdrop).toMatch(/crumb-overlay-in\S* 0s/);
    }
    await expect
      .poll(() => dialog.evaluate((element) => getComputedStyle(element).opacity))
      .toBe('1');
    // Closing stays immediate.
    await page.locator('[data-crumb-overlay-close]').tap();
    await expect(dialog).toBeHidden();
  });
});

// ---------- M-09: the parts sheet gets out of the way faster ----------

test.describe('M-09 parts sheet timing', () => {
  const SHEET = '#parts-sheet';
  const EASE = 'linear';
  const EASE_SWEEP = 'cubic-bezier(0.65, 0, 0.35, 1)';

  const readMotion = (page: import('@playwright/test').Page) =>
    page.locator(SHEET).evaluate((dialog) => {
      const own = getComputedStyle(dialog);
      const backdrop = getComputedStyle(dialog, '::backdrop');
      return {
        sheet: `${own.transitionProperty} ${own.transitionDuration} ${own.transitionTimingFunction}`,
        backdrop: `${backdrop.transitionProperty} ${backdrop.transitionDuration} ${backdrop.transitionTimingFunction}`,
      };
    });

  test('opens in 0.35s with --ease, closes in 0.2s with --ease-sweep', async ({
    page,
  }, testInfo) => {
    test.skip(testInfo.project.name !== 'mobile', 'phone without reduced motion');
    await page.goto(`${basePath()}rezepte/br-01-weizenbrot/`);
    await page.locator('[data-parts-bar]').tap();
    await expect(page.locator(SHEET)).toHaveAttribute('data-state', 'open');
    expect(await readMotion(page)).toEqual({
      sheet: `transform 0.35s ${EASE}`,
      backdrop: `opacity 0.35s ${EASE}`,
    });

    // Freeze the state at "closing" to read the closing transition.
    await page.locator(SHEET).evaluate((dialog) => {
      (dialog as HTMLElement).dataset.state = 'closing';
    });
    expect(await readMotion(page)).toEqual({
      sheet: `transform 0.2s ${EASE_SWEEP}`,
      backdrop: `opacity 0.2s ${EASE_SWEEP}`,
    });
  });

  test('Escape in the middle of opening turns around and closes', async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== 'mobile', 'phone without reduced motion');
    await page.goto(`${basePath()}rezepte/br-01-weizenbrot/`);
    await page.locator('[data-parts-bar]').tap();
    await expect(page.locator(SHEET)).toHaveAttribute('data-state', 'open');
    await page.waitForTimeout(150);
    const offsetMidOpen = await page
      .locator(SHEET)
      .evaluate((dialog) => new DOMMatrix(getComputedStyle(dialog).transform).m42);
    expect(offsetMidOpen).toBeGreaterThan(0);
    await page.keyboard.press('Escape');
    await expect(page.locator(SHEET)).toBeHidden();
    await expect(page.locator('[data-parts-bar]')).toBeFocused();
  });

  test('reduced motion: neither sheet nor backdrop animates while closing', async ({
    page,
  }, testInfo) => {
    test.skip(testInfo.project.name !== 'mobile-reduced', 'phone with reduced motion only');
    await page.goto(`${basePath()}rezepte/br-01-weizenbrot/`);
    await page.locator('[data-parts-bar]').tap();
    await expect(page.locator(SHEET)).toHaveAttribute('data-state', 'open');
    await page.locator(SHEET).evaluate((dialog) => {
      (dialog as HTMLElement).dataset.state = 'closing';
    });
    const durations = await page.locator(SHEET).evaluate((dialog) => ({
      sheet: parseFloat(getComputedStyle(dialog).transitionDuration),
      backdrop: getComputedStyle(dialog, '::backdrop').transitionDuration,
    }));
    expect(durations.sheet).toBeLessThan(0.001);
    expect(durations.backdrop).toBe('0s');
  });
});

// ---------- M-10: FAQ on the phone, tag above the question ----------

test.describe('M-10 FAQ tag above the question (phone)', () => {
  test('tag above on the left, question full width, untagged questions reserve nothing', async ({
    page,
  }, testInfo) => {
    await page.goto(HOME);
    await page.evaluate(() => document.fonts.ready);
    const rows = await page.locator('.home-lessons .faq-item__summary').evaluateAll((summaries) =>
      summaries.map((summary) => {
        const box = (selector: string) => {
          const element = summary.querySelector(selector);
          const rect = element?.getBoundingClientRect();
          return rect && rect.width > 0 ? rect : null;
        };
        const own = summary.getBoundingClientRect();
        const question = box('.faq-item__question')!;
        const plus = box('.faq-item__plus')!;
        // Register (Valentin 2026-12-22): every row has the number line above
        // its question on the phone; number, kind and codes share it.
        const tag = box('.faq-item__number');
        const style = getComputedStyle(summary);
        return {
          height: own.height,
          contentWidth: own.width,
          questionWidth: question.width,
          questionLeft: question.left - own.left,
          plusWidth: plus.width,
          plusCentredOnQuestion: Math.abs(
            (plus.top + plus.bottom) / 2 - (question.top + question.bottom) / 2,
          ),
          tagAbove: tag ? question.top - tag.bottom : null,
          tagLeft: tag ? tag.left - own.left : null,
          topToQuestion: question.top - own.top - parseFloat(style.paddingTop),
        };
      }),
    );
    expect(rows.length).toBeGreaterThan(10);
    const isMobile = testInfo.project.name.startsWith('mobile');
    for (const row of rows) {
      if (!isMobile) {
        // Desktop (register N4-06, Valentin 2026-12-22): the number at the
        // left edge of its column, the square of the kind, then the question
        // (22px number, 9px square, two 10px gaps between them and after).
        expect(row.tagLeft).toBe(0);
        expect(row.questionLeft).toBe(51);
        continue;
      }
      // Full width minus the 10px gap and the 20px "+" column.
      expect(Math.abs(row.questionWidth - (row.contentWidth - 30))).toBeLessThanOrEqual(1);
      expect(row.questionLeft).toBe(0);
      expect(row.plusCentredOnQuestion).toBeLessThanOrEqual(1);
      expect(row.height).toBeGreaterThanOrEqual(44);
      if (row.tagAbove === null) {
        // No tag: the question starts right at the top padding.
        expect(row.topToQuestion).toBeLessThanOrEqual(1);
      } else {
        expect(row.tagLeft).toBe(0);
        // 6px under the tag; a one-line question sits up to 1px lower because
        // the row centres on the taller "+".
        expect(row.tagAbove).toBeGreaterThanOrEqual(6);
        expect(row.tagAbove).toBeLessThanOrEqual(7.5);
      }
    }
  });
});

// ---------- M-11: both sheets with the same head ----------

test.describe('M-11 sheet heads', () => {
  // Since 2026-12-21 the flour parts are the chapters of the flour page; their
  // heads keep the size and leading the folds had.
  test('"Über pH4" has its own large head (N8-07), the flour chapter heads keep theirs', async ({
    page,
  }) => {
    const read = (selector: string) =>
      page
        .locator(selector)
        .first()
        .evaluate((heading) => {
          const style = getComputedStyle(heading);
          return {
            size: style.fontSize,
            leading:
              Math.round((parseFloat(style.lineHeight) / parseFloat(style.fontSize)) * 100) / 100,
          };
        });
    await page.goto(HOME);
    await page.evaluate(() => document.fonts.ready);
    const about = await read('.home-about__head h2');
    const aboutGap = await page.evaluate(() =>
      Math.round(
        document.querySelector('.home-about__text')!.getBoundingClientRect().top -
          document.querySelector('.home-about__head h2')!.getBoundingClientRect().bottom,
      ),
    );
    await page.goto(`${HOME}mehl/`);
    const flour = await read('.flour-chapter__title');
    const isMobile = page.viewportSize()!.width < 768;
    // N8-07 (Valentin, 2026-12-22: "übernehmen"): "Über pH4" has its own large
    // head with the photo beside it (64px on phones, up to 150px), under it a
    // rule and the two columns; the flour chapter heads stay as they were.
    if (isMobile) {
      expect(about.size).toBe('64px');
      // Z-01 (Valentin, 2026-12-22): every section heading is 44px on phones.
      expect(flour.size).toBe('44px');
      return;
    }
    expect(parseFloat(about.size)).toBeGreaterThanOrEqual(72);
    expect(parseFloat(about.size)).toBeLessThanOrEqual(150);
    expect(flour.size).toBe('72px');
    expect(aboutGap).toBeGreaterThanOrEqual(28);
  });
});

// ---------- M-13: smallest mono type 10px ----------

test.describe('M-13 mono minimum', () => {
  test('menu toggle and schedule legend are 10px', async ({ page }) => {
    await page.goto(`${basePath()}rezepte/br-01-weizenbrot/`);
    await page.evaluate(() => document.fonts.ready);
    const sizeOf = (selector: string) =>
      page
        .locator(selector)
        .first()
        .evaluate((element) => getComputedStyle(element).fontSize);
    expect(await sizeOf('.morph-nav__toggle')).toBe('10px');
    expect(await sizeOf('.schedule__legend')).toBe('10px');
  });

  test('no visible mono text below 10px except the title block labels (F-37)', async ({ page }) => {
    await page.goto(`${basePath()}rezepte/br-01-weizenbrot/`);
    await page.evaluate(() => document.fonts.ready);
    const small = await page.evaluate(() => {
      const found = new Set<string>();
      const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      while (walker.nextNode()) {
        const element = walker.currentNode.parentElement!;
        if (!walker.currentNode.textContent?.trim()) continue;
        const style = getComputedStyle(element);
        const box = element.getBoundingClientRect();
        if (box.width === 0 || style.visibility === 'hidden') continue;
        if (!style.fontFamily.includes('Martian Mono')) continue;
        // A label inside a scaled drawing counts with the size it has on screen
        // (work-step drawing 05: 6.667 units at 1.5px per unit). The length of
        // the matrix's x column, so a label turned by 90° (the height on the
        // dimension sheet, N4-02) counts with its size and not as 0.
        const matrix = element instanceof SVGGraphicsElement ? element.getScreenCTM() : null;
        const scale = matrix ? Math.hypot(matrix.a, matrix.b) : 1;
        if (Math.round(parseFloat(style.fontSize) * scale * 100) / 100 >= 10) continue;
        if (element.closest('.title-block')) continue;
        found.add(`${element.tagName.toLowerCase()}.${element.classList[0] ?? ''}`);
      }
      return [...found];
    });
    expect(small).toEqual([]);
  });

  test('phone: the pill stays one line and inside the screen; the legend does not grow', async ({
    page,
  }, testInfo) => {
    test.skip(!testInfo.project.name.startsWith('mobile'), 'phone only');
    await page.goto(`${basePath()}rezepte/br-01-weizenbrot/`);
    await page.evaluate(() => document.fonts.ready);
    const pill = (await page.locator('.morph-nav__frame').boundingBox())!;
    expect(pill.height).toBeLessThanOrEqual(40);
    expect(pill.x).toBeGreaterThanOrEqual(0);
    expect(pill.x + pill.width).toBeLessThanOrEqual(page.viewportSize()!.width);
    // The legend had two lines at 9px (36px high) and keeps two.
    const legend = page.locator('.schedule__legend').filter({ visible: true }).first();
    expect((await legend.boundingBox())!.height).toBeLessThanOrEqual(40);
  });
});

// ---------- M-14: PDF tip without synthetic bold ----------

test.describe('M-14 PDF hand weight', () => {
  // Night round N6-A (Valentin, 2026-12-22: "Zeichnungsblatt A übernehmen"):
  // the sheet has no tip line any more; the hand writes the closing line.
  for (const sheet of ['br-01-weizenbrot', 'br-04-saatenbrot-nacht-1-5x']) {
    test(`/pdf/${sheet}/: the handwritten closing line is set in its real weight`, async ({
      page,
    }) => {
      await page.goto(`${basePath()}pdf/${sheet}/`);
      await page.evaluate(() => document.fonts.ready);
      const closing = await page.locator('.za__closing').evaluate((element) => {
        const style = getComputedStyle(element);
        return {
          family: style.fontFamily.split(',')[0].replace(/"/g, ''),
          weight: style.fontWeight,
        };
      });
      expect(closing).toEqual({ family: 'Leonie Handschrift', weight: '400' });
    });
  }
});

// ---------- M-15: "S-Fit" never breaks on the web page ----------

test.describe('M-15 hyphenated flour names stay whole', () => {
  for (const slug of ['br-03-weizenroggenbrot', 'br-05-sauerteig-toast']) {
    test(`${slug}: "S-Fit" is on one line in the parts list`, async ({ page }) => {
      await page.goto(`${basePath()}rezepte/${slug}/`);
      await page.evaluate(() => document.fonts.ready);
      const isMobile = page.viewportSize()!.width < 768;
      if (isMobile) {
        await page.locator('[data-parts-bar]').tap();
        await expect(page.locator('#parts-sheet')).toHaveAttribute('data-state', 'open');
      }
      const names = await page.locator('.parts-list__name').evaluateAll((cells) =>
        cells
          .filter((cell) => cell.getBoundingClientRect().width > 0)
          .flatMap((cell) => {
            const node = [...cell.childNodes].find(
              (child) => child.nodeType === Node.TEXT_NODE && child.textContent!.includes('S-'),
            );
            if (!node) return [];
            const text = node.textContent!;
            const start = text.indexOf('S-');
            const end = text.indexOf('Fit', start) + 3;
            const range = document.createRange();
            range.setStart(node, start);
            range.setEnd(node, end);
            const tops = new Set(
              [...range.getClientRects()].filter((r) => r.width > 0).map((r) => Math.round(r.top)),
            );
            return [{ text: text.trim(), lines: tops.size }];
          }),
      );
      expect(names.length).toBeGreaterThan(0);
      for (const name of names) {
        expect(name.lines, name.text).toBe(1);
        // Typographic only: without the word joiner the wording is unchanged.
        expect(name.text.replace(/⁠/g, '')).toContain('S-Fit');
      }
    });
  }
});

// ---------- M-16: Merkhilfe, column heads above their values ----------

test.describe('M-16 Merkhilfe column heads', () => {
  test('"fütterung" and "peak nach ca." end where their values end, on one line', async ({
    page,
  }) => {
    await page.goto(`${basePath()}starter/`);
    await page.evaluate(() => document.fonts.ready);
    const guide = page.locator('.starter-work__guide');
    const columns = await guide.evaluate((table) => {
      /** Right edge and line count of the text inside a cell. */
      const textBox = (cell: Element) => {
        const range = document.createRange();
        range.selectNodeContents(cell);
        const rects = [...range.getClientRects()].filter((rect) => rect.width > 0);
        return {
          right: Math.max(...rects.map((rect) => rect.right)),
          lines: new Set(rects.map((rect) => Math.round(rect.top))).size,
        };
      };
      const heads = [...table.querySelectorAll('.parts-list__columns th')];
      // The label of a row is its row head (th), the other cells are td.
      const firstRow = [...table.querySelectorAll('tbody tr:first-child > *')];
      return [2, 3].map((index) => ({
        head: (heads[index].textContent ?? '').trim(),
        headBox: textBox(heads[index]),
        valueRight: textBox(firstRow[index]).right,
      }));
    });
    expect(columns.map((column) => column.head)).toEqual(['fütterung', 'peak nach ca.']);
    for (const column of columns) {
      expect(column.headBox.lines, column.head).toBe(1);
      expect(Math.abs(column.headBox.right - column.valueRight), column.head).toBeLessThanOrEqual(
        1,
      );
    }
    // The table still fits its column (phone: 354px content width).
    const fits = await guide.evaluate((element) => {
      const table = element.querySelector('table')!;
      return table.getBoundingClientRect().width <= element.getBoundingClientRect().width + 0.5;
    });
    expect(fits).toBe(true);
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth),
    ).toBe(true);
  });
});
