import AxeBuilder from '@axe-core/playwright';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import type { FrameLocator, Locator, Page } from '@playwright/test';
import { test, expect } from './fixtures';
import { aesthetikTest } from './aesthetik-fixtures';
import { PROJECT_ROOT, basePath } from '../scripts/serve-dist.mjs';

// Night round, N9 "Kleine Überraschungen" (src/aesthetik/nacht/details/):
// twelve small details, each built into the real page inside a frame. The page
// exists only in the aesthetics build (dist-aesthetik/); the site is untouched.
const PAGE = `${basePath()}aesthetik/nacht/details/`;
const AA_TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'];
/** Stable ids Valentin refers to, "N9-01" to "N9-12". */
const IDS = Array.from({ length: 12 }, (_, index) => String(index + 1).padStart(2, '0'));
/** Details shown in a frame; N9-12 lives in the console and has none. */
const FRAMED = IDS.slice(0, 11);

const card = (page: Page, id: string) => page.locator(`#n9-${id}`);
/** The chip of a choice: the radio itself is visually hidden. */
const chip = (scope: Locator, attribute: string, value: string) =>
  scope.locator(`label:has(input[${attribute}][value="${value}"])`);

/** Scrolls to a card (its frame loads lazily) and waits until the framed page is wired. */
async function openCard(page: Page, id: string): Promise<FrameLocator> {
  const section = card(page, id);
  await section.scrollIntoViewIfNeeded();
  const frame = section.frameLocator('[data-detail-frame]');
  await expect(frame.locator('#nacht-details')).toBeAttached();
  return frame;
}

test.describe('normal build does not know the details test page', () => {
  test('no route', async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== 'desktop', 'once is enough');
    expect(existsSync(join(PROJECT_ROOT, 'dist', 'aesthetik'))).toBe(false);
    const response = await page.goto(PAGE);
    expect(response?.status()).toBe(404);
  });
});

aesthetikTest.describe('details test page', () => {
  aesthetikTest('lists twelve details, ranked, without widening the page', async ({ page }) => {
    await page.goto(PAGE);
    await expect(
      page.getByRole('heading', { level: 1, name: 'Kleine Überraschungen' }),
    ).toBeVisible();
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/);
    for (const [index, id] of IDS.entries()) {
      await expect(card(page, id).locator('.n9-card__id')).toContainText(
        `N9-${id} · rang ${index + 1}`,
      );
      await expect(page.locator(`.n9__index a[href="#n9-${id}"]`)).toHaveCount(1);
      await expect(card(page, id).locator('.n9-card__text dt')).toHaveText([
        'was',
        'warum',
        'aufwand',
      ]);
    }
    await expect(page.locator('#fragen li')).toHaveCount(13);
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow).toBeLessThanOrEqual(0);
  });

  aesthetikTest('chips, fields and buttons are at least 44px tall', async ({ page }) => {
    await page.goto(PAGE);
    const heights = await page
      .locator('.n9-chip span, .n9-field input, [data-detail-show]')
      .evaluateAll((targets) => targets.map((target) => target.getBoundingClientRect().height));
    expect(heights.length).toBeGreaterThan(30);
    expect(Math.min(...heights)).toBeGreaterThanOrEqual(44);
  });

  aesthetikTest('N9-01: the plate shows the fixed date and counts the days', async ({ page }) => {
    await page.goto(PAGE);
    const frame = await openCard(page, '01');
    const field = frame.locator('.type-plate__field').first();
    await expect(field.locator('dt')).toHaveText('angesetzt 01.03.2025');
    await expect(field.locator('dd')).toHaveText(/^tag \d[\d ]*$/);

    // Day 1 is the day it was set up: today's date gives "tag 1".
    const today = await page.evaluate(() => {
      const now = new Date();
      const two = (value: number) => String(value).padStart(2, '0');
      return `${now.getFullYear()}-${two(now.getMonth() + 1)}-${two(now.getDate())}`;
    });
    await card(page, '01').locator('[data-detail-start]').fill(today);
    await expect(field.locator('dd')).toHaveText('tag 1');

    // "heute" shows the plate as the site has it: since 2026-12-23 the field
    // reads "gefüttert" (Valentin: the starter is years old, today's date
    // only fits the feeding).
    await chip(card(page, '01'), 'data-detail-state', 'heute').click();
    await expect(field.locator('dt')).toHaveText('gefüttert');
    await expect(field.locator('[data-type-plate-date]')).toHaveText(/^\d\d\.\d\d\.\d{4}$/);
  });

  aesthetikTest('N9-02: the scale follows the width of the frame', async ({ page }, testInfo) => {
    await page.goto(PAGE);
    const frame = await openCard(page, '02');
    const scale = frame.locator('.n9-scale');
    await expect(scale).toHaveText(/^ · m 1:\d,\d$/);
    const ratio = async () => Number((await scale.innerText()).split(':')[1].replace(',', '.'));
    /** 25 cm of loaf over the measured line, in CSS centimetres. */
    const measured = await frame
      .locator('.home-intro [data-dimension-line]')
      .evaluate((line) => (25 * 96) / 2.54 / line.getBoundingClientRect().width);
    expect(await ratio()).toBeCloseTo(measured, 1);

    if (testInfo.project.name === 'desktop') {
      const wide = await ratio();
      await chip(card(page, '02'), 'data-detail-width', 'handy').click();
      await expect.poll(ratio).toBeGreaterThan(wide);
    }
  });

  aesthetikTest(
    'N9-03 to N9-05: scale of the footer, dough weight, punch mark',
    async ({ page }) => {
      await page.goto(PAGE);
      const footer = await openCard(page, '03');
      await expect(footer.locator('.n9-ph__tick')).toHaveCount(15);
      const marks = footer.locator('.n9-ph__tick--mark');
      await expect(marks).toHaveCount(1);
      // The mark stands at 4 of 14 along the rule.
      const at = await marks.evaluate((mark) => {
        const rule = mark.parentElement!.getBoundingClientRect();
        const tick = mark.getBoundingClientRect();
        return (tick.left - rule.left) / (rule.width - tick.width);
      });
      expect(at).toBeCloseTo(4 / 14, 2);

      const recipe = await openCard(page, '04');
      const total = recipe.locator('.parts-list__table:not([hidden]) .n9-total').first();
      await expect(total.locator('.parts-list__name')).toHaveText('Teig gesamt');
      // BR-01, first variant: 290 + 285 + 365 + 120 + 11.
      await expect(total.locator('.parts-list__amount-whole')).toHaveText('1071');

      const sheet = await openCard(page, '05');
      // Built into the real sheet (E3, Valentin 2026-12-22: "N9-05 ja").
      const top = await sheet.locator('[data-punch-mark]').evaluate((mark) => {
        const page = mark.closest('[data-pdf-sheet]')!.getBoundingClientRect();
        return mark.getBoundingClientRect().top - page.top;
      });
      // 148.5 mm, half of an A4 sheet.
      expect(top).toBeCloseTo((148.5 * 96) / 25.4, 0);
    },
  );

  aesthetikTest('N9-06 to N9-08: revision mark, selection, true millimetres', async ({ page }) => {
    await page.goto(PAGE);
    const recipe = await openCard(page, '06');
    await expect(recipe.locator('.work-plan__number .n9-rev')).toHaveCount(1);
    await expect(recipe.locator('.n9-rev-note')).toContainText(/^a · \d\d\/\d{4} · /);
    expect(await recipe.locator('.n9-rev-index').count()).toBeGreaterThanOrEqual(1);

    const selection = await openCard(page, '07');
    const subtitle = selection.locator('.page-hero__subtitle');
    expect(await selection.locator('html').evaluate(() => getSelection()?.toString())).toBe(
      await subtitle.innerText(),
    );
    const colours = await subtitle.evaluate((element) => {
      const selected = getComputedStyle(element, '::selection');
      const root = getComputedStyle(document.documentElement);
      return {
        background: selected.backgroundColor,
        paper: root.getPropertyValue('--paper').trim(),
      };
    });
    expect(colours.paper).toBe('#f0eee9');
    expect(colours.background).toBe('rgb(240, 238, 233)');

    // Built into the real sheet's notes field (E3, Valentin 2026-12-22: "N9-08 ja").
    const sheet = await openCard(page, '08');
    const size = await sheet
      .locator('[data-pdf-sheet] .za__own')
      .evaluate((notes) => getComputedStyle(notes).backgroundSize);
    // Computed in pixels: 10 mm = 37.795 px, 2 mm = 7.559 px.
    expect(size).toMatch(/^37\.79\d*px 37\.79\d*px, 37\.79\d*px 37\.79\d*px, 7\.559\d*px /);
  });

  aesthetikTest('N9-09 to N9-11: construction lines, winter note, water line', async ({ page }) => {
    await page.goto(PAGE);
    const recipe = await openCard(page, '09');
    const lines = recipe.locator('.n9-construction');
    expect(await lines.count()).toBeGreaterThanOrEqual(1);
    const visibility = () =>
      lines.evaluateAll((paths) => paths.map((path) => getComputedStyle(path).visibility));
    expect(new Set(await visibility())).toEqual(new Set(['hidden']));
    await card(page, '09').locator('[data-detail-show]').click();
    // Polled: the drawings of the site fade their parts in steps, the lines follow that beat.
    await expect.poll(async () => new Set(await visibility())).toEqual(new Set(['visible']));
    await card(page, '09').locator('[data-detail-show]').click();
    // The pointer may rest on the drawing after the scroll: a hover shows the lines too.
    await page.mouse.move(1, 1);
    await expect.poll(async () => new Set(await visibility())).toEqual(new Set(['hidden']));

    const starter = await openCard(page, '10');
    for (const input of await card(page, '10').locator('[data-detail-month]').all()) {
      const month = Number(await input.getAttribute('value'));
      await chip(card(page, '10'), 'data-detail-month', String(month)).click();
      await expect(starter.locator('.n9-winter__stroke')).toHaveCount(
        [12, 1, 2].includes(month) ? 1 : 0,
      );
    }

    const tag = await openCard(page, '11');
    const water = await tag
      .locator('[data-bakers-field="hydration"]')
      .first()
      .evaluate((field) => field.style.getPropertyValue('--n9-water'));
    expect(water).toBe('67%');
  });

  aesthetikTest('"zeig mir wo" frames the detail, "heute" takes it away', async ({ page }) => {
    await page.goto(PAGE);
    for (const id of FRAMED) {
      const frame = await openCard(page, id);
      const show = card(page, id).locator('[data-detail-show]');
      await show.click();
      await expect(show).toHaveAttribute('aria-pressed', 'true');
      await expect(frame.locator('.n9-marker .n9-marker__id')).toHaveText(`N9-${id}`);
      const box = await frame.locator('.n9-marker').boundingBox();
      expect(box?.width).toBeGreaterThan(4);
      await show.click();
      await expect(frame.locator('.n9-marker')).toHaveCount(0);

      await chip(card(page, id), 'data-detail-state', 'heute').click();
      await expect(frame.locator('html')).not.toHaveAttribute('data-n9');
      await expect(
        frame.locator(
          '.n9-scale, .n9-ph, .n9-total, .n9-punch, .n9-rev, .n9-centimetre, .n9-construction, .n9-winter__stroke',
        ),
      ).toHaveCount(0);
    }
  });

  aesthetikTest('N9-12: the title block stands in the console of the page', async ({ page }) => {
    const messages: string[] = [];
    page.on('console', (message) => messages.push(message.text()));
    await page.goto(PAGE);
    const block = card(page, '12').locator('.n9-console__text').first();
    await expect(block).toContainText('| blatt');
    await expect(block).toContainText('ohne tracker');
    await expect.poll(() => messages.some((text) => text.includes('| pH4'))).toBe(true);
  });

  aesthetikTest('no accessibility violations on the page itself', async ({ page }) => {
    await page.goto(PAGE);
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    // The framed pages are the real pages; their own checks cover them.
    const results = await new AxeBuilder({ page }).withTags(AA_TAGS).exclude('iframe').analyze();
    expect(results.violations).toEqual([]);
  });
});
