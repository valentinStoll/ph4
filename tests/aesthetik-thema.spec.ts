import AxeBuilder from '@axe-core/playwright';
import type { Page } from '@playwright/test';
import { aesthetikTest, expect } from './aesthetik-fixtures';
import { basePath } from '../scripts/serve-dist.mjs';
import { THEMES } from '../src/aesthetik/themes';

// Aesthetics round, builder 27: the three colour themes (`?thema=1..3`,
// src/aesthetik/themes/) and their bridge (ThemeBridge.astro).
const HOME = basePath();
const RECIPE = `${HOME}rezepte/br-01-weizenbrot/`;
const AA_TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'];

/**
 * The concrete texture is not flat: its darkest and lightest per cent of
 * pixels as a share of white (agent 24 measured #a7a6a3 and #bcbbb9 on
 * concrete-a/-b). The theme multiplies its tint onto the texture.
 */
const TEXTURE_DARKEST = [0xa7, 0xa6, 0xa3].map((value) => value / 255);
const TEXTURE_LIGHTEST = [0xbc, 0xbb, 0xb9].map((value) => value / 255);

interface ThemeFacts {
  /** `--concrete`, also the browser bar. */
  wall: string;
  paper: string;
  /** Lowest allowed contrast of sheet against wall (flat tones). */
  sheetToWall: number;
  /** True if the wall is dark: light type on it, worst case on the lightest spots. */
  darkWall: boolean;
}

const FACTS: Record<number, ThemeFacts> = {
  1: { wall: '#9f9e9a', paper: '#f0eee9', sheetToWall: 2.25, darkWall: false },
  2: { wall: '#aaa59a', paper: '#ede8de', sheetToWall: 1.95, darkWall: false },
  3: { wall: '#242526', paper: '#e6e3dc', sheetToWall: 11, darkWall: true },
};

type Rgb = [number, number, number];

function parseColour(text: string): Rgb {
  const value = text.trim();
  if (value.startsWith('#')) {
    // The build shortens hex values (#111111 becomes #111).
    const hex = value.length === 4 ? value.replace(/[0-9a-f]/gi, '$&$&') : value;
    return [0, 2, 4].map((at) => parseInt(hex.slice(1 + at, 3 + at), 16)) as Rgb;
  }
  const parts = /rgba?\(([^)]+)\)/.exec(value)?.[1].split(/[ ,/]+/) ?? [];
  return parts.slice(0, 3).map(Number) as Rgb;
}

function luminance(colour: Rgb): number {
  const [r, g, b] = colour.map((value) => {
    const unit = value / 255;
    return unit <= 0.03928 ? unit / 12.92 : ((unit + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(first: Rgb, second: Rgb): number {
  const [light, dark] = [luminance(first), luminance(second)].sort((a, b) => b - a);
  return (light + 0.05) / (dark + 0.05);
}

const tokens = (page: Page, names: string[]) =>
  page.evaluate((list) => {
    const style = getComputedStyle(document.documentElement);
    return Object.fromEntries(list.map((name) => [name, style.getPropertyValue(name).trim()]));
  }, names);

const themeColour = (page: Page) =>
  page.locator('meta[name="theme-color"]').getAttribute('content');

aesthetikTest(
  'without ?thema= the tokens, the wall and the browser bar are as before',
  async ({ page }) => {
    await page.goto(HOME);
    const values = await tokens(page, ['--paper', '--ink', '--concrete', '--concrete-tint']);
    expect(parseColour(values['--paper'])).toEqual(parseColour('#e9e7e2'));
    expect(parseColour(values['--ink'])).toEqual(parseColour('#111111'));
    expect(parseColour(values['--concrete'])).toEqual(parseColour('#b7b5b0'));
    expect(values['--concrete-tint']).toBe('');
    const blend = await page.evaluate(
      () => getComputedStyle(document.documentElement).backgroundBlendMode,
    );
    expect(blend).toBe('normal');
    expect(await themeColour(page)).toBe('#b7b5b0');
  },
);

for (const theme of THEMES.filter((entry) => entry.built)) {
  const facts = FACTS[theme.id];

  aesthetikTest.describe(`?thema=${theme.id} (${theme.title})`, () => {
    aesthetikTest('sets the palette, tints the wall and the browser bar', async ({ page }) => {
      await page.goto(`${HOME}?thema=${theme.id}`);
      const values = await tokens(page, ['--concrete', '--paper', '--theme-color']);
      expect(parseColour(values['--concrete'])).toEqual(parseColour(facts.wall));
      expect(parseColour(values['--paper'])).toEqual(parseColour(facts.paper));
      const wall = await page.evaluate(() => {
        const style = getComputedStyle(document.documentElement);
        return { blend: style.backgroundBlendMode, image: style.backgroundImage };
      });
      expect(wall.blend).toBe('multiply');
      // The texture stays: the theme tints it and does not swap it.
      expect(wall.image).toContain('concrete-a');
      await expect.poll(() => themeColour(page)).toBe(values['--theme-color']);
      expect(parseColour(values['--theme-color'])).toEqual(parseColour(facts.wall));
      // Switched off again, the bar has the page's own colour.
      await page.evaluate(() =>
        (
          window as unknown as { ph4Aesthetik: { setTheme(id: number | null): void } }
        ).ph4Aesthetik.setTheme(null),
      );
      await expect.poll(() => themeColour(page)).toBe('#b7b5b0');
    });

    aesthetikTest(
      'keeps the contrast limits on the textured wall and on black',
      async ({ page }) => {
        await page.goto(`${HOME}?thema=${theme.id}`);
        const values = await tokens(page, [
          '--concrete',
          '--concrete-tint',
          '--paper',
          '--ink',
          '--muted',
          '--pencil',
          '--accent',
          '--eisen',
          '--on-eisen',
          '--focus',
          '--focus-on-eisen',
          '--blatt-ink',
          '--blatt-muted',
          '--blatt-accent',
        ]);
        const colour = (name: string) => parseColour(values[name]);
        const tint = colour('--concrete-tint');
        const texture = facts.darkWall ? TEXTURE_LIGHTEST : TEXTURE_DARKEST;
        const worstWall = tint.map((value, index) => value * texture[index]) as Rgb;
        // Sheet lies visibly on the wall.
        expect(contrast(colour('--paper'), colour('--concrete'))).toBeGreaterThan(
          facts.sheetToWall,
        );
        // Small type on the wall: 4.5:1 even on the worst spots of the texture.
        for (const name of ['--ink', '--muted', '--pencil']) {
          expect(contrast(colour(name), worstWall), `${name} on the wall`).toBeGreaterThanOrEqual(
            4.5,
          );
        }
        // The accent on the wall is line, corner or very large type: 3:1.
        expect(contrast(colour('--accent'), worstWall)).toBeGreaterThanOrEqual(3);
        expect(contrast(colour('--focus'), worstWall)).toBeGreaterThanOrEqual(3);
        // On a sheet.
        for (const name of ['--blatt-ink', '--blatt-muted', '--blatt-accent']) {
          expect(
            contrast(colour(name), colour('--paper')),
            `${name} on paper`,
          ).toBeGreaterThanOrEqual(4.5);
        }
        // On black: type 4.5:1, focus corners 3:1 (the accent had 2.1:1).
        expect(contrast(colour('--on-eisen'), colour('--eisen'))).toBeGreaterThanOrEqual(4.5);
        expect(contrast(colour('--focus-on-eisen'), colour('--eisen'))).toBeGreaterThanOrEqual(3);
      },
    );

    aesthetikTest('lays the tokens onto the fixed colours of the components', async ({ page }) => {
      await page.goto(`${RECIPE}?thema=${theme.id}`);
      const values = await tokens(page, ['--fill', '--accent', '--on-accent']);
      const probe = await page.evaluate(() => {
        const style = (selector: string) => {
          const element = document.querySelector(selector);
          return element ? getComputedStyle(element) : null;
        };
        return {
          cool: style('.schedule__fill--cool')?.backgroundColor,
          pressed: style('.plan-toggle__button[aria-pressed="true"]')?.color,
          paperImage: style('.mm-paper')?.backgroundImage,
        };
      });
      expect(parseColour(probe.cool ?? '')).toEqual(parseColour(values['--fill']));
      expect(parseColour(probe.pressed ?? '')).toEqual(parseColour(values['--on-accent']));
      expect(probe.paperImage).toContain('paper-fine');
    });

    for (const [name, path] of [
      ['home', HOME],
      ['recipe', RECIPE],
      ['starter', `${HOME}starter/`],
    ]) {
      aesthetikTest(`axe finds nothing on ${name}`, async ({ page }) => {
        await page.goto(`${path}?thema=${theme.id}&aesthetik-panel=aus`);
        await page.evaluate(() => document.fonts.ready);
        const { violations } = await new AxeBuilder({ page }).withTags(AA_TAGS).analyze();
        expect(violations).toEqual([]);
      });
    }
  });
}

// ---------- Theme 3: wall and sheet are two grounds with two sets of ink ----------

/**
 * Runs in the page. Every visible text against its nearest solid ground (the
 * wall counts with `--concrete`): returns the texts below 3:1, which is dark
 * type on the dark wall or light type on paper. The limit is far below AA on
 * purpose: this looks for the wrong ink on a ground, axe checks AA.
 */
function wrongInk(): string[] {
  const parse = (text: string) => {
    const parts = (/rgba?\(([^)]+)\)/.exec(text)?.[1] ?? '0,0,0,0').split(/[ ,/]+/).map(Number);
    return { r: parts[0], g: parts[1], b: parts[2], a: parts.length > 3 ? parts[3] : 1 };
  };
  type Colour = ReturnType<typeof parse>;
  const luminance = ({ r, g, b }: Colour) => {
    const [red, green, blue] = [r, g, b].map((value) => {
      const unit = value / 255;
      return unit <= 0.03928 ? unit / 12.92 : ((unit + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
  };
  const probe = document.createElement('i');
  probe.style.color = 'var(--concrete)';
  document.body.append(probe);
  const wall = parse(getComputedStyle(probe).color);
  probe.remove();
  const ground = (element: Element): Colour => {
    for (
      let node: Element | null = element;
      node && node !== document.documentElement;
      node = node.parentElement
    ) {
      const colour = parse(getComputedStyle(node).backgroundColor);
      if (colour.a > 0.9) return colour;
    }
    return wall;
  };
  const found = new Set<string>();
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const element = walker.currentNode.parentElement;
    const text = walker.currentNode.textContent?.trim();
    if (!element || !text) continue;
    // The flour bag draws its label field in the SVG behind the name.
    if (element.closest('[data-aesthetik-panel], script, style, noscript, [hidden], .bag')) {
      continue;
    }
    const style = getComputedStyle(element);
    const box = element.getBoundingClientRect();
    if (style.visibility === 'hidden' || box.width < 2 || box.height < 2) continue;
    const colour = parse(style.color);
    if (colour.a < 0.9) continue;
    const [light, dark] = [luminance(colour), luminance(ground(element))].sort((a, b) => b - a);
    if ((light + 0.05) / (dark + 0.05) < 3) {
      found.add(`${element.tagName.toLowerCase()}.${element.className}: ${text.slice(0, 30)}`);
    }
  }
  return [...found];
}

if (THEMES.find((theme) => theme.id === 3)?.built) {
  aesthetikTest.describe('?thema=3: wall and sheet', () => {
    for (const [name, path] of [
      ['home', HOME],
      ['starter', `${HOME}starter/`],
      ['recipe', RECIPE],
    ]) {
      aesthetikTest(
        `no dark type on the wall and no light type on paper: ${name}`,
        async ({ page }) => {
          await page.goto(`${path}?thema=3`);
          expect(await page.evaluate(wrongInk)).toEqual([]);
        },
      );
    }

    aesthetikTest('the open menu is a sheet with dark type', async ({ page }) => {
      await page.goto(`${HOME}?thema=3`);
      await page.locator('.morph-nav__toggle').click();
      await expect(page.locator('.morph-nav__frame--open')).toBeVisible();
      expect(await page.evaluate(wrongInk)).toEqual([]);
      const link = page.locator('.morph-nav__frame a[href*="rezepte"]').first();
      const colour = await link.evaluate((element) => getComputedStyle(element).color);
      expect(parseColour(colour)).toEqual(parseColour('#111111'));
    });

    aesthetikTest(
      'the parts sheet on the phone reads on both grounds',
      async ({ page }, testInfo) => {
        aesthetikTest.skip(!testInfo.project.name.startsWith('mobile'), 'phone only');
        await page.goto(`${RECIPE}?thema=3`);
        await page.locator('.parts-bar').click();
        await expect(page.locator('.parts-sheet[open]')).toBeVisible();
        expect(await page.evaluate(wrongInk)).toEqual([]);
      },
    );

    aesthetikTest(
      'the accent is crust on the wall and malt on the sheet, never blue',
      async ({ page }) => {
        await page.goto(`${RECIPE}?thema=3`);
        const colours = await page.evaluate(() => {
          const of = (selector: string, property: 'color' | 'backgroundColor') => {
            const element = document.querySelector(selector);
            return element ? getComputedStyle(element)[property] : '';
          };
          const blue: string[] = [];
          for (const element of document.querySelectorAll('body *')) {
            if (element.closest('[data-aesthetik-panel]')) continue;
            const style = getComputedStyle(element);
            const used = [style.color, style.backgroundColor, style.borderTopColor];
            if (used.some((value) => /rgba?\((26, 53, 196|21, 45, 176)/.test(value))) {
              blue.push(String(element.className));
            }
          }
          return {
            line: of('.dimension-line', 'color'),
            link: of('.parts-list__scale-toggle', 'color'),
            pressed: of('.plan-toggle__button[aria-pressed="true"]', 'backgroundColor'),
            blue,
          };
        });
        expect(colours.blue).toEqual([]);
        expect(parseColour(colours.link)).toEqual(parseColour('#8a4a10'));
        expect(parseColour(colours.pressed)).toEqual(parseColour('#cc8a42'));
      },
    );

    aesthetikTest('photos are untouched, the stippled loaf is turned over', async ({ page }) => {
      await page.goto(`${HOME}?thema=3`);
      const loaf = await page
        .locator('.oven-spring-loaf')
        .first()
        .evaluate((element) => {
          const style = getComputedStyle(element);
          return { filter: style.filter, blend: style.mixBlendMode };
        });
      expect(loaf).toEqual({ filter: 'invert(1)', blend: 'screen' });
      await page.goto(`${HOME}rezepte/br-04-saatenbrot/?thema=3`);
      const filtered = await page.evaluate(() =>
        [...document.querySelectorAll('main img')]
          .filter((image) => getComputedStyle(image).filter !== 'none')
          .map((image) => image.getAttribute('src')),
      );
      expect(filtered).toEqual([]);
    });

    aesthetikTest('a recipe name stays light under the pointer', async ({ page }, testInfo) => {
      aesthetikTest.skip(testInfo.project.name.startsWith('mobile'), 'needs a pointer');
      await page.goto(`${HOME}?thema=3`);
      const row = page.locator('.recipe-row').first();
      await row.scrollIntoViewIfNeeded();
      await row.hover();
      await page.waitForTimeout(400);
      const colour = await row
        .locator('.recipe-row__name')
        .evaluate((element) => getComputedStyle(element).color);
      expect(parseColour(colour)).toEqual(parseColour('#e6e3dc'));
    });
  });
}
