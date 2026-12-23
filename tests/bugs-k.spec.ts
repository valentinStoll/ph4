import type { Page } from '@playwright/test';
import { test, expect } from './fixtures';
import { basePath } from '../scripts/serve-dist.mjs';
import { MIN_TAP_TARGET } from './helpers';

// Batch K of the QA fix loop (QA round 1 at 390): B-093 … B-101.

const isMobile = (page: Page) => (page.viewportSize()?.width ?? 1280) < 768;

async function open(page: Page, path: string) {
  await page.goto(`${basePath()}${path}`);
  await page.evaluate(() => document.fonts.ready);
}

test.describe('B-093: legal pages without rules above H2 and without restating sublines', () => {
  for (const path of ['datenschutz/']) {
    test(path, async ({ page }) => {
      await open(page, path);
      await expect(page.locator('.page-hero__subtitle')).toHaveCount(0);
      const sections = page.locator('.legal-section');
      expect(await sections.count()).toBeGreaterThan(2);
      const borders = await sections.evaluateAll((elements) =>
        elements.map((element) => getComputedStyle(element).borderTopStyle),
      );
      expect(borders.every((style) => style === 'none')).toBe(true);
    });
  }
});

test.describe('B-094: buttons never wrap and are touch sized', () => {
  test('404 button', async ({ page }) => {
    await open(page, '404.html');
    const button = page.locator('a.button');
    await expect(button).toHaveCSS('white-space', 'nowrap');
    if (isMobile(page)) {
      expect((await button.boundingBox())!.height).toBeGreaterThanOrEqual(MIN_TAP_TARGET);
    }
  });

  test('home "So füttere ich ihn" is 44px tall on touch', async ({ page }) => {
    test.skip(!isMobile(page), 'touch only');
    await open(page, '');
    const button = page.locator('.home-starter__button');
    await expect(button).toHaveCSS('white-space', 'nowrap');
    expect((await button.boundingBox())!.height).toBeGreaterThanOrEqual(MIN_TAP_TARGET);
  });

  test('recipe toggles, factors and the scale toggle do not wrap', async ({ page }) => {
    await open(page, 'rezepte/br-05-sauerteig-toast/');
    const whiteSpace = await page
      .locator(
        '.button, .starter-button, .recipe-toggles__button, .parts-list__factor, .parts-list__scale-toggle',
      )
      .evaluateAll((elements) => elements.map((element) => getComputedStyle(element).whiteSpace));
    expect(whiteSpace.length).toBeGreaterThan(5);
    expect(whiteSpace.filter((value) => value !== 'nowrap')).toEqual([]);
  });

  test('/starter/ back link sits in the text column, ~16px under the last block', async ({
    page,
  }) => {
    await open(page, 'starter/');
    // Valentin, 2026-12-23: the question list of the starter page is gone,
    // so the block before the link closes the text column again (round 5:
    // the Merkhilfe table). Both boxes in one pass after the fonts settle:
    // measured one after the other, a late font swap between the two reads
    // made the gap negative.
    await page.evaluate(() => document.fonts.ready);
    await expect(page.locator('.starter-work .page-questions')).toHaveCount(0);
    const [last, back] = await page.evaluate(() => {
      const link = document.querySelector('.starter-back a.button')!;
      const before = document.querySelector('.starter-back')!.previousElementSibling!;
      return [before, link].map((element) => {
        const rect = element.getBoundingClientRect();
        return { x: rect.x, y: rect.y + window.scrollY, height: rect.height };
      });
    });
    await expect(page.locator('.starter-back a.button')).toHaveCSS('white-space', 'nowrap');
    expect(Math.abs(back.x - last.x)).toBeLessThanOrEqual(1);
    const gap = back.y - (last.y + last.height);
    expect(gap).toBeGreaterThanOrEqual(12);
    expect(gap).toBeLessThanOrEqual(24);
    if (isMobile(page)) expect(back.height).toBeGreaterThanOrEqual(MIN_TAP_TARGET);
  });
});

test.describe('B-095: /starter/ rules and Schriftfeld', () => {
  test('no rule under the heading or after the last section; no mehl field', async ({ page }) => {
    await open(page, 'starter/');
    await expect(page.locator('.starter-work__sections')).toHaveCSS('border-top-style', 'none');
    const sections = page.locator('.starter-work__section');
    await expect(sections.first()).toHaveCSS('border-top-style', 'none');
    await expect(sections.last()).toHaveCSS('border-bottom-style', 'none');
    await expect(sections.nth(1)).not.toHaveCSS('border-top-style', 'none');
    await expect(page.locator('.title-block dt', { hasText: /^mehl$/ })).toHaveCount(0);
  });
});

test.describe('B-096: home FAQ hierarchy, rules, flour sheet, tag column', () => {
  test.beforeEach(async ({ page }) => {
    await open(page, '');
  });

  // Open notebook (Valentin 2026-12-23: "FAQ: Bau Entwurf B ein"): the big
  // stencil number of the note sheet is gone (the numbers overwhelmed), the
  // section heading is the largest type of the section; the register tabs
  // stand clear of it.
  test('no stencil number on the answer page, the register tabs clear of the heading', async ({
    page,
  }) => {
    await expect(page.locator('.home-lessons .lessons-panel__number')).toHaveCount(0);
    const sizes = await page
      .locator(
        '.home-lessons :is(.lessons-tab__name, .lessons-line__question, .lessons-panel__question)',
      )
      .evaluateAll((elements) =>
        elements.map((element) => parseFloat(getComputedStyle(element).fontSize)),
      );
    const section = await page
      .locator('#gelernt')
      .evaluate((element) => parseFloat(getComputedStyle(element).fontSize));
    expect(Math.max(...sizes)).toBeLessThan(section);
    const heading = (await page.locator('#gelernt').boundingBox())!;
    const tab = (await page.locator('.lessons-tab__name').first().boundingBox())!;
    expect(tab.y - (heading.y + heading.height)).toBeGreaterThanOrEqual(isMobile(page) ? 36 : 44);
  });

  test('no rule above the first line of a topic, one under every line', async ({ page }) => {
    const result = await page.locator('.home-lessons .lessons-stack__group').evaluateAll((groups) =>
      groups.map((group) => {
        const lines = [...group.querySelectorAll('.lessons-line')];
        return {
          first: getComputedStyle(lines[0]).borderTopStyle,
          firstItem: getComputedStyle(lines[0].parentElement!).borderTopStyle,
          under: lines.map((line) => getComputedStyle(line).borderBottomStyle),
        };
      }),
    );
    // Review round (P-06): "Mehl" removed; FQ1: "Equipment" folded into "Erste Schritte".
    expect(result.length).toBe(4);
    for (const topic of result) {
      expect(topic.first).toBe('none');
      expect(topic.firstItem).toBe('none');
      expect(topic.under.every((style) => style === 'solid')).toBe(true);
    }
  });

  test('flour cards: no unit label, protein named "Eiweiß"', async ({ page }) => {
    // The flour cards are chapter 01 of the flour page since 2026-12-21.
    await page.goto(`${basePath()}mehl/`);
    await expect(page.locator('.flour-sheet__unit')).toHaveCount(0);
    await expect(page.locator('.flour-sheet')).not.toContainText('werte pro 100 g');
    const values = await page.locator('[data-flour-protein]').allTextContents();
    expect(values.length).toBeGreaterThan(5);
    for (const value of values) expect(value).toMatch(/Eiweiß$/);
  });

  // Open notebook (Valentin 2026-12-23: "Die Kästchen vor den Fragen kommen
  // weg. Die Nummern bleiben."): the numbers and the questions each stand in
  // one column.
  test('one column for the numbers, one for the questions', async ({ page }) => {
    // On phones the topics that are not chosen take no room (night task H, HP
    // S2), so only the lines that are laid out are measured.
    const offsets = await page.locator('.home-lessons .lessons-line').evaluateAll((lines) =>
      lines
        .filter((line) => line.getClientRects().length > 0)
        .map((line) => {
          const own = line.getBoundingClientRect();
          const mark = line.querySelector('.lessons-line__number')!.getBoundingClientRect();
          const question = line.querySelector('.lessons-line__question')!.getBoundingClientRect();
          return {
            mark: Math.round(mark.left - own.left),
            question: Math.round(question.left - own.left),
            clear: mark.right <= question.left,
          };
        }),
    );
    expect(offsets.length).toBeGreaterThanOrEqual(isMobile(page) ? 2 : 20);
    expect(new Set(offsets.map((line) => line.mark)).size).toBe(1);
    expect(new Set(offsets.map((line) => line.question)).size).toBe(1);
    expect(offsets.every((line) => line.clear)).toBe(true);
  });
});

test.describe('B-097: keyboard focus on a home recipe row (mobile)', () => {
  test('the focused row is the only active row and stays in view', async ({ page }) => {
    test.skip(!isMobile(page), 'the centre-row behaviour is mobile only');
    await open(page, '');
    const rowCount = await page.locator('[data-recipe-row]').count();
    expect(rowCount).toBeGreaterThan(3);
    // Tab from the top until the first row has focus.
    for (let i = 0; i < 60; i++) {
      await page.keyboard.press('Tab');
      if (await page.evaluate(() => document.activeElement?.matches('[data-recipe-row]'))) break;
    }
    for (let row = 0; row < rowCount; row++) {
      if (row > 0) await page.keyboard.press('Tab');
      await page.waitForTimeout(600); // photo transitions settle
      const state = await page.evaluate(() => {
        const focused = document.activeElement as HTMLElement;
        const rect = focused.getBoundingClientRect();
        return {
          isRow: focused.matches('[data-recipe-row]'),
          active: [...document.querySelectorAll('[data-recipe-row][data-active]')].map(
            (element) => element === focused,
          ),
          top: rect.top,
          bottom: rect.bottom,
          viewport: window.innerHeight,
        };
      });
      expect(state.isRow, `row ${row} has focus`).toBe(true);
      expect(state.active, `row ${row} is the only active row`).toEqual([true]);
      expect(state.top, `row ${row} top in view`).toBeGreaterThanOrEqual(0);
      expect(state.bottom, `row ${row} bottom in view`).toBeLessThanOrEqual(state.viewport);
    }
  });
});

test('B-098: no tap highlight', async ({ page }) => {
  await open(page, '');
  const colour = await page.evaluate(() =>
    // The home page has no <summary> any more (lab notebook, Valentin
    // 2026-12-23): the lines of the questions are what one taps.
    getComputedStyle(document.querySelector('.lessons-line')!).getPropertyValue(
      '-webkit-tap-highlight-color',
    ),
  );
  expect(colour).toBe('rgba(0, 0, 0, 0)');
});

test.describe('B-099: one "foto folgt" placeholder style', () => {
  test('label centred, no doubled frame', async ({ page }) => {
    // Night round (Valentin 2026-12-22, N4-02 and N2-02): loaves without a
    // photo show the dimension sheet and the crumb film instead of the frame;
    // tin and tray bakes keep it, so the frame is checked on the focaccia.
    await open(page, 'rezepte/br-06-focaccia/');
    const placeholders = page.locator('.photo-placeholder');
    expect(await placeholders.count()).toBeGreaterThan(0);
    for (const placeholder of await placeholders.all()) {
      if (!(await placeholder.isVisible())) continue;
      const box = (await placeholder.boundingBox())!;
      const label = (await placeholder.locator('.photo-placeholder__label').boundingBox())!;
      expect(Math.abs(label.x + label.width / 2 - (box.x + box.width / 2))).toBeLessThanOrEqual(1);
      expect(Math.abs(label.y + label.height / 2 - (box.y + box.height / 2))).toBeLessThanOrEqual(
        1,
      );
    }
    // Round 12, block 75: one crumb frame per variant, so several may exist.
    // Aesthetics 2207a (taken over 2026-12-21): the dashed frame of the
    // placeholder is the only edge; the figure's own frame steps back.
    for (const detail of await page.locator('.detail-photo .photo-placeholder').all()) {
      await expect(detail).toHaveCSS('border-top-style', 'dashed');
      await expect(detail.locator('xpath=..')).toHaveCSS('border-top-color', 'rgba(0, 0, 0, 0)');
    }
  });

  test('aesthetics 2207a: the large places are a dashed 2px frame without a light area', async ({
    page,
  }) => {
    // BR-01 shows the dimension sheet since N4-02 (Valentin 2026-12-22); the
    // focaccia keeps the large frame.
    await open(page, 'rezepte/br-06-focaccia/');
    const hero = page.locator('.recipe-hero__photo .photo-placeholder:visible').first();
    await expect(hero).toHaveCSS('border-top-style', 'dashed');
    await expect(hero).toHaveCSS('border-top-width', '2px');
    await expect(hero).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)');
    await expect(hero.locator('.photo-placeholder__label')).toHaveText('foto folgt');
    // The small previews keep their calm area.
    await open(page, '');
    const preview = page.locator('.recipe-row__photo .photo-placeholder').first();
    await expect(preview).not.toHaveCSS('background-color', 'rgba(0, 0, 0, 0)');
  });

  test('home row placeholder: centred label, no extra outline', async ({ page }) => {
    await open(page, '');
    const placeholder = page.locator('.recipe-row__photo .photo-placeholder').first();
    await expect(placeholder).toHaveCSS('outline-style', 'none');
    const label = placeholder.locator('.photo-placeholder__label');
    await expect(label).toHaveCSS('justify-content', 'center');
    await expect(label).toHaveCSS('align-items', 'center');
  });
});

test.describe('B-100: mobile Schriftfeld and PDF button', () => {
  test('plan and dauer hidden on mobile, PDF button spans the text column', async ({ page }) => {
    await open(page, 'rezepte/br-01-weizenbrot/');
    const visibleLabels = await page
      .locator('.title-block__field')
      .evaluateAll((fields) =>
        fields
          .filter((field) => field.getClientRects().length > 0)
          .map((field) => field.querySelector('dt')!.textContent!.trim()),
      );
    if (isMobile(page)) {
      // The small tag at the heading (N1, Valentin 2026-12-21): blatt only.
      expect(visibleLabels).toEqual(['blatt']);
      const button = (await page.locator('.recipe-pdf__button').boundingBox())!;
      const text = (await page.locator('.recipe-pdf__action').boundingBox())!;
      expect(Math.abs(button.x - text.x)).toBeLessThanOrEqual(1);
      expect(Math.abs(button.x + button.width - (text.x + text.width))).toBeLessThanOrEqual(1);
    } else {
      expect(visibleLabels).toEqual(['objekt', 'blatt', 'plan', 'dauer', 'stand']);
    }
  });
});

test.describe('B-101: day labels on the vertical mobile schedule', () => {
  for (const slug of ['br-01-weizenbrot', 'br-02-halbvollkornbrot', 'br-05-sauerteig-toast']) {
    test(slug, async ({ page }) => {
      test.skip(!isMobile(page), 'vertical schedule is mobile only');
      await open(page, `rezepte/${slug}/`);
      const toggles = page.locator('button[data-recipe-option="plan"]');
      const planCount = Math.max(1, await toggles.count());
      for (let plan = 0; plan < planCount; plan++) {
        if ((await toggles.count()) > 0) await toggles.nth(plan).click();
        const figure = page.locator('figure[data-schedule]:visible').first();
        if ((await figure.count()) === 0) continue;
        const result = await figure.evaluate((root) => {
          const visible = (element: Element) => element.getClientRects().length > 0;
          const boxes = (selector: string) =>
            [...root.querySelectorAll(selector)].filter(visible).map((element) => ({
              text: element.textContent!.trim(),
              rect: element.getBoundingClientRect(),
            }));
          const days = boxes('.sv__day .schedule__day-label');
          const others = [
            ...boxes('.schedule__chip'),
            ...boxes('.schedule__clock-label'),
            ...boxes('.schedule__note'),
          ];
          const hit = (a: DOMRect, b: DOMRect) =>
            Math.min(a.right, b.right) - Math.max(a.left, b.left) > 0.5 &&
            Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > 0.5;
          const axis = root.querySelector('.sv__axis')!.getBoundingClientRect();
          const collisions: string[] = [];
          days.forEach((day) => {
            others.forEach((other) => {
              if (hit(day.rect, other.rect)) collisions.push(`${day.text} × ${other.text}`);
            });
            if (day.rect.left < axis.left - 0.5 || day.rect.right > axis.right + 0.5) {
              collisions.push(`${day.text} leaves the axis column`);
            }
          });
          // Desktop data: the hidden horizontal drawing carries the same labels.
          const desktop = [...root.querySelectorAll('.sh__day .schedule__day-label')].map(
            (element) => element.textContent!.trim(),
          );
          return { days: days.map((day) => day.text), desktop, collisions };
        });
        expect(result.days.length).toBeGreaterThan(0);
        expect(result.days).toEqual(result.desktop);
        expect(result.collisions).toEqual([]);
      }
    });
  }
});
