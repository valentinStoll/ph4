import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { test, expect } from './fixtures';
import { aesthetikTest } from './aesthetik-fixtures';
import { PROJECT_ROOT, basePath } from '../scripts/serve-dist.mjs';

// Night round, N5 "Bewegung" (docs/aesthetik/nacht/bewegung.md;
// src/aesthetik/nacht/bewegung/): four movements in three variants each. The
// page exists only in the aesthetics build (dist-aesthetik/).
const PAGE = `${basePath()}aesthetik/nacht/bewegung/`;
const MOVEMENTS = ['n5-01', 'n5-02', 'n5-03', 'n5-04'];
const variant = (id: string) => `#${id}`;
/** The wheat bread at 2×, as the parts list of the site writes it. */
const DOUBLE_AMOUNTS = ['580 g', '570 g', '730 g', '240 g', '22 g'];
const SINGLE_AMOUNTS = ['290 g', '285 g', '365 g', '120 g', '11 g'];

const isReduced = (name: string) => name.endsWith('-reduced');

/** How many parts of the schedule are travelling right now (runs in the page). */
const travellingParts = (root: Element) =>
  root.getAnimations({ subtree: true }).filter((animation) => {
    const target = (animation.effect as KeyframeEffect | null)?.target;
    return animation.playState === 'running' && !!target?.closest('.schedule');
  }).length;

test.describe('normal build does not know the motion test page', () => {
  test('no route', async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== 'desktop', 'once is enough');
    expect(existsSync(join(PROJECT_ROOT, 'dist', 'aesthetik'))).toBe(false);
    const response = await page.goto(PAGE);
    expect(response?.status()).toBe(404);
  });
});

aesthetikTest.describe('motion test page', () => {
  aesthetikTest('shows four movements with three variants each', async ({ page }) => {
    await page.goto(PAGE);
    await expect(page.getByRole('heading', { level: 1, name: 'Bewegung' })).toBeVisible();
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/);
    for (const id of MOVEMENTS) {
      await expect(page.locator(`#${id} [data-n5-variant]`)).toHaveCount(3);
      await expect(page.locator(`#${id} [data-n5-replay]`)).toHaveCount(3);
    }
    // One pick per movement.
    await expect(page.locator('.n5-variant__pick')).toHaveCount(MOVEMENTS.length);
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow).toBeLessThanOrEqual(0);
  });

  aesthetikTest('replay buttons are at least 44px tall', async ({ page }) => {
    await page.goto(PAGE);
    const heights = await page
      .locator('[data-n5-replay], [data-n5-still-switch], [data-n5-plan-option]')
      .evaluateAll((buttons) => buttons.map((button) => button.getBoundingClientRect().height));
    expect(Math.min(...heights)).toBeGreaterThanOrEqual(44);
  });

  aesthetikTest(
    'the scale runs through real readings and ends on the amount',
    async ({ page }, testInfo) => {
      await page.goto(PAGE);
      const list = page.locator(`${variant('n5-01b')} [data-n5-weigh]`);
      await list.scrollIntoViewIfNeeded();
      // The demo runs once by itself: 1× to 2×.
      const amounts = list.locator('[data-amount]');
      await expect(amounts).toHaveText(DOUBLE_AMOUNTS, { timeout: 5000 });
      // Back to 1×, with every reading of the first row recorded.
      await list.evaluate((root) => {
        const cell = root.querySelector('[data-amount]')!;
        const readings: string[] = [];
        new MutationObserver(() => readings.push(cell.textContent ?? '')).observe(cell, {
          childList: true,
          subtree: true,
          characterData: true,
        });
        (window as unknown as { n5Readings: string[] }).n5Readings = readings;
      });
      await list.getByRole('button', { name: '1×', exact: true }).click();
      await expect(amounts).toHaveText(SINGLE_AMOUNTS);
      const readings = await page.evaluate(() =>
        (window as unknown as { n5Readings: string[] }).n5Readings.map((text) => parseFloat(text)),
      );
      if (isReduced(testInfo.project.name)) {
        expect(readings).toEqual([290]);
      } else {
        expect(readings.length).toBeGreaterThan(3);
        // Downwards only, whole grams, never past the amount.
        expect([...readings].sort((a, b) => b - a)).toEqual(readings);
        expect(readings.every((value) => Number.isInteger(value) && value >= 290)).toBe(true);
        expect(readings.at(-1)).toBe(290);
      }
      await expect(list.locator('[data-yield]')).toHaveText('1 laib');
    },
  );

  aesthetikTest('the rule under a row is as long as the weight', async ({ page }) => {
    await page.goto(PAGE);
    const list = page.locator(`${variant('n5-01c')} [data-n5-weigh]`);
    await list.scrollIntoViewIfNeeded();
    await expect(list.locator('[data-amount]')).toHaveText(DOUBLE_AMOUNTS, { timeout: 5000 });
    await page.waitForTimeout(600);
    const widths = await list
      .locator('.n5-weigh__measure')
      .evaluateAll((lines) => lines.map((line) => line.getBoundingClientRect().width));
    expect(widths).toHaveLength(5);
    // Water (365 g) is the longest and fills the sheet at 2×; the others keep their share.
    const sheet = await list
      .locator('.parts-list')
      .evaluate((element) => (element as HTMLElement).clientWidth);
    expect(widths[2]).toBeCloseTo(sheet, 0);
    expect(widths[0] / widths[2]).toBeCloseTo(290 / 365, 2);
    expect(widths[4] / widths[2]).toBeCloseTo(11 / 365, 1);
  });

  for (const id of ['n5-02b', 'n5-02c']) {
    aesthetikTest(
      `${id}: the bar travels to the other plan and leaves nothing behind`,
      async ({ page }, testInfo) => {
        await page.goto(PAGE);
        const root = page.locator(`${variant(id)} [data-n5-plan]`);
        await root.scrollIntoViewIfNeeded();
        const day = root.getByRole('button', { name: 'An einem Tag' });
        const night = root.getByRole('button', { name: 'Über Nacht' });
        // The demo switches once by itself, to the day plan.
        await expect(day).toHaveAttribute('aria-pressed', 'true', { timeout: 5000 });
        await expect(root.locator('.schedule[data-plan="tag"]')).toBeVisible();
        await expect(root.locator('.schedule[data-plan="nacht"]')).toBeHidden();
        await expect(root.locator('.n5-plan__ghost')).toHaveCount(0, { timeout: 3000 });

        await night.click();
        const travelling = await root.evaluate(travellingParts);
        if (isReduced(testInfo.project.name)) expect(travelling).toBe(0);
        else expect(travelling).toBeGreaterThan(8);
        await expect(root.locator('.schedule[data-plan="nacht"]')).toBeVisible();
        await expect(root.locator('.n5-plan__ghost')).toHaveCount(0, { timeout: 3000 });
        // The bar stands as the site draws it: the first stretch starts at 0, the last ends at 100 %.
        const stretches = root.locator(
          '.schedule[data-plan="nacht"] :is(.schedule__horizontal, .schedule__vertical) .schedule__segment',
        );
        const ends = await stretches.evaluateAll((segments) => {
          const shown = segments.filter((segment) => segment.getClientRects().length > 0);
          const bar = shown[0].parentElement!.getBoundingClientRect();
          const first = shown[0].getBoundingClientRect();
          const last = shown[shown.length - 1].getBoundingClientRect();
          const horizontal = bar.width > bar.height;
          return horizontal
            ? [first.left - bar.left, bar.right - last.right]
            : [first.top - bar.top, bar.bottom - last.bottom];
        });
        expect(Math.abs(ends[0])).toBeLessThan(1);
        expect(Math.abs(ends[1])).toBeLessThan(1);
      },
    );
  }

  aesthetikTest('the place mark ticks every step it passes', async ({ page }) => {
    await page.goto(PAGE);
    const list = page.locator(`${variant('n5-03c')} [data-n5-steps]`);
    await list.scrollIntoViewIfNeeded();
    const numbers = list.locator('.n5-step__number');
    // The demo sends the mark to the fourth step.
    await expect(numbers.nth(3)).toHaveAttribute('aria-current', 'step', { timeout: 5000 });
    await expect(numbers.nth(2)).toHaveAttribute('aria-pressed', 'true', { timeout: 3000 });
    await expect(numbers.nth(3)).toHaveAttribute('aria-pressed', 'false');
    // A tap on the step at hand: one step on.
    await numbers.nth(3).click();
    await expect(numbers.nth(4)).toHaveAttribute('aria-current', 'step');
    await expect(numbers.nth(3)).toHaveAttribute('aria-pressed', 'true', { timeout: 3000 });
    // Back to the second step: it and everything after it is open again.
    await numbers.nth(1).click();
    await expect(numbers.nth(1)).toHaveAttribute('aria-current', 'step');
    await expect(numbers.nth(1)).toHaveAttribute('aria-pressed', 'false', { timeout: 3000 });
    await expect(numbers.nth(0)).toHaveAttribute('aria-pressed', 'true');
    // The mark stands beside the text of its step.
    await page.waitForTimeout(700);
    const [mark, body] = await Promise.all([
      list.locator('[data-n5-mark]').boundingBox(),
      list.locator('.n5-step__body').nth(1).boundingBox(),
    ]);
    expect(Math.abs(mark!.y - body!.y)).toBeLessThan(1.5);
    expect(Math.abs(mark!.height - body!.height)).toBeLessThan(1.5);
  });

  aesthetikTest('a done step folds to one line and opens again', async ({ page }) => {
    await page.goto(PAGE);
    const list = page.locator(`${variant('n5-03b')} [data-n5-steps]`);
    await list.scrollIntoViewIfNeeded();
    const first = list.locator('[data-n5-step]').first();
    await expect(first).toHaveAttribute('data-folded', '', { timeout: 6000 });
    const folded = (await first.locator('.n5-step__body').boundingBox())!.height;
    await first.locator('button').click();
    await expect(first).not.toHaveAttribute('data-folded');
    await page.waitForTimeout(600);
    const open = (await first.locator('.n5-step__body').boundingBox())!.height;
    expect(open).toBeGreaterThan(folded + 20);
  });

  aesthetikTest('the sheet follows a pull on the bar', async ({ page }) => {
    await page.goto(PAGE);
    for (const id of ['n5-04b', 'n5-04c']) {
      const phone = page.locator(`${variant(id)} [data-n5-drawer]`);
      await phone.scrollIntoViewIfNeeded();
      const bar = phone.locator('[data-n5-bar]');
      // The demo opens the sheet once.
      await expect(bar).toHaveAttribute('aria-expanded', 'true', { timeout: 5000 });
      await page.waitForTimeout(500);
      // Pull the bar down by its own height times three and let go: closed.
      const box = (await bar.boundingBox())!;
      const x = box.x + box.width / 2;
      const y = box.y + box.height / 2;
      await page.mouse.move(x, y);
      await page.mouse.down();
      await page.mouse.move(x, y + 60, { steps: 4 });
      const half = await phone.evaluate((element) =>
        Number(getComputedStyle(element).getPropertyValue('--n5-open')),
      );
      expect(half).toBeGreaterThan(0.5);
      expect(half).toBeLessThan(1);
      await page.mouse.move(x, y + 240, { steps: 6 });
      await page.mouse.up();
      await expect(bar).toHaveAttribute('aria-expanded', 'false');
      await expect(phone.locator('[data-n5-list]')).toHaveAttribute('inert', '');
      // A tap still opens it.
      await page.waitForTimeout(400);
      await bar.click();
      await expect(bar).toHaveAttribute('aria-expanded', 'true');
    }
  });

  aesthetikTest('the switch of the page stops every movement', async ({ page }, testInfo) => {
    aesthetikTest.skip(isReduced(testInfo.project.name), 'already still');
    await page.goto(PAGE);
    await page.locator('[data-n5-still-switch]').click();
    await expect(page.locator('html')).toHaveAttribute('data-n5-still', 'on');
    const root = page.locator(`${variant('n5-02c')} [data-n5-plan]`);
    await root.scrollIntoViewIfNeeded();
    await root.getByRole('button', { name: 'An einem Tag' }).click();
    const travelling = await root.evaluate(travellingParts);
    expect(travelling).toBe(0);
    await expect(root.locator('.schedule[data-plan="tag"]')).toBeVisible();
    await expect(root.locator('.n5-plan__ghost')).toHaveCount(0);
  });
});
