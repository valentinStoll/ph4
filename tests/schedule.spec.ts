import type { Locator, Page } from '@playwright/test';
import { test, expect } from './fixtures';
import { basePath } from '../scripts/serve-dist.mjs';

// Schedule bar (task 2.2) on the internal check page with every BR-01 plan.
const PAGE = `${basePath()}test/schedule/`;
const PLANS = ['nacht', 'tag'];
/** Sub-pixel rounding between adjacent percentage boxes. */
const TOLERANCE = 0.5;

interface Box {
  x: number;
  y: number;
  width: number;
  height: number;
}

async function visibleBoxes(locator: Locator): Promise<Box[]> {
  const boxes: Box[] = [];
  for (const element of await locator.all()) {
    if (!(await element.isVisible())) continue;
    const box = await element.boundingBox();
    if (box && box.width > 0 && box.height > 0) boxes.push(box);
  }
  return boxes;
}

function overlaps(a: Box, b: Box) {
  return (
    Math.min(a.x + a.width, b.x + b.width) - Math.max(a.x, b.x) > TOLERANCE &&
    Math.min(a.y + a.height, b.y + b.height) - Math.max(a.y, b.y) > TOLERANCE
  );
}

function expectNoOverlap(name: string, first: Box[], second: Box[] = first) {
  const same = first === second;
  first.forEach((a, i) => {
    second.forEach((b, j) => {
      if (same && j <= i) return;
      expect(overlaps(a, b), `${name}: box ${i} overlaps box ${j}`).toBe(false);
    });
  });
}

async function isMobile(page: Page) {
  return (page.viewportSize()?.width ?? 1280) < 768;
}

test.beforeEach(async ({ page }) => {
  await page.goto(PAGE);
  await page.evaluate(() => document.fonts.ready);
});

for (const planId of PLANS) {
  test(`plan ${planId}: notes, chips and labels do not overlap`, async ({ page }) => {
    const root = page.locator(`[data-schedule][data-plan="${planId}"]`);
    await expect(root).toHaveCount(1);
    if ((await root.evaluate((element) => element.tagName)) !== 'FIGURE') {
      // Placeholder plan without schedule data: nothing drawn.
      await expect(root.locator('.schedule__segment')).toHaveCount(0);
      return;
    }
    const notes = await visibleBoxes(root.locator('.schedule__note'));
    const chips = await visibleBoxes(root.locator('.schedule__chip'));
    expect(notes.length).toBeGreaterThan(0);
    expect(chips.length).toBeGreaterThan(0);
    expectNoOverlap('notes', notes);
    expectNoOverlap('chips', chips);
    expectNoOverlap('notes vs chips', notes, chips);
    expectNoOverlap('day labels', await visibleBoxes(root.locator('.schedule__day-label')));
    expectNoOverlap('dayparts', await visibleBoxes(root.locator('.schedule__part-label')));

    await root.evaluate((element) => ((element as HTMLElement).dataset.clock = 'example'));
    expectNoOverlap('clock labels', await visibleBoxes(root.locator('.schedule__clock-label')));
  });

  test(`plan ${planId}: fridge is the largest segment, genießen matches the bar`, async ({
    page,
  }) => {
    const root = page.locator(`figure[data-schedule][data-plan="${planId}"]`);
    if ((await root.count()) === 0) return; // placeholder plan
    const mobile = await isMobile(page);
    const segments = root.locator('.schedule__segment');
    let fridge = 0;
    let largestOther = 0;
    for (const segment of await segments.all()) {
      if (!(await segment.isVisible())) continue;
      const box = (await segment.boundingBox())!;
      const size = mobile ? box.height : box.width;
      if ((await segment.getAttribute('data-kind')) === 'fridge') fridge = Math.max(fridge, size);
      else largestOther = Math.max(largestOther, size);
    }
    expect(fridge).toBeGreaterThan(largestOther);

    if (!mobile) {
      const bar = (await root.locator('.sh__bar').boundingBox())!;
      const end = (await root.locator('.sh__end').boundingBox())!;
      expect(Math.abs(end.height - bar.height)).toBeLessThanOrEqual(1);
      expect(Math.abs(end.y - bar.y)).toBeLessThanOrEqual(1);
    }
  });
}

test('clock toggle switches dayparts and example times', async ({ page }) => {
  const toggle = page.locator('[data-schedule-clock-toggle]');
  await expect(toggle).toBeVisible();
  const root = page.locator('figure[data-schedule]').first();
  const off = toggle.locator('[data-clock-value="off"]');
  const example = toggle.locator('[data-clock-value="example"]');
  await expect(off).toHaveAttribute('aria-pressed', 'true');
  await expect(root.locator('.schedule__part-label:visible').first()).toBeVisible();
  await expect(root.locator('.schedule__clock-label:visible')).toHaveCount(0);

  await example.click();
  await expect(example).toHaveAttribute('aria-pressed', 'true');
  await expect(off).toHaveAttribute('aria-pressed', 'false');
  await expect(root).toHaveAttribute('data-clock', 'example');
  await expect(root.locator('.schedule__clock-label:visible').first()).toHaveText('21:00');
  await expect(root.locator('.schedule__part-label:visible')).toHaveCount(0);

  await off.click();
  await expect(root).toHaveAttribute('data-clock', 'off');
  await expect(root.locator('.schedule__clock-label:visible')).toHaveCount(0);
});

test('screen readers get the schedule as a list', async ({ page }) => {
  const root = page.locator('figure[data-schedule][data-plan="nacht"]');
  await expect(root.locator('.schedule__horizontal')).toHaveAttribute('aria-hidden', 'true');
  const items = root.locator('.visually-hidden ol').first().locator('li');
  await expect(items.first()).toContainText('vorabend 21:00');
  await expect(items.last()).toHaveText('danach: genießen');
});
