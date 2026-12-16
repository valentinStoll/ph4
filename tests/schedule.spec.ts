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
    // Rotated horizontal notes have overlapping AABBs by design; tests/schedule-notes.spec.ts checks their quads.
    if (await isMobile(page)) expectNoOverlap('notes', notes);
    expectNoOverlap('chips', chips);
    expectNoOverlap('notes vs chips', notes, chips);
    expectNoOverlap('day labels', await visibleBoxes(root.locator('.schedule__day-label')));

    const clocks = await visibleBoxes(root.locator('.schedule__clock-label'));
    expect(clocks.length).toBeGreaterThan(2);
    expectNoOverlap('clock labels', clocks);
    expectNoOverlap('clock labels vs notes', clocks, notes);
    expectNoOverlap('clock labels vs chips', clocks, chips);
    expectNoOverlap(
      'clock labels vs day labels',
      clocks,
      await visibleBoxes(root.locator('.schedule__day-label')),
    );
  });

  test(`plan ${planId}: the start time leads and no label crowds it`, async ({ page }) => {
    const root = page.locator(`figure[data-schedule][data-plan="${planId}"]`);
    if ((await root.count()) === 0) return; // placeholder plan
    const mobile = await isMobile(page);
    const labels = await visibleBoxes(root.locator('.schedule__clock-label'));
    await expect(root.locator('.schedule__clock-label:visible').first()).toHaveText(
      planId === 'nacht' ? '21:00' : '07:00',
    );
    const centre = (box: Box) => (mobile ? box.y + box.height / 2 : box.x + box.width / 2);
    for (const label of labels.slice(1)) {
      expect(centre(label) - centre(labels[0])).toBeGreaterThanOrEqual(40);
    }
  });

  test(`plan ${planId}: clock labels sit under their ticks, below the bar`, async ({ page }) => {
    const root = page.locator(`figure[data-schedule][data-plan="${planId}"]`);
    if ((await root.count()) === 0) return; // placeholder plan
    const mobile = await isMobile(page);
    const bar = (await root.locator(mobile ? '.sv__bar' : '.sh__bar').boundingBox())!;
    const marks = root.locator(mobile ? '.sv__mark' : '.sh__mark');
    const count = await marks.count();
    expect(count).toBeGreaterThan(2);
    for (let i = 0; i < count; i++) {
      const tick = (await marks
        .nth(i)
        .locator(mobile ? '.sv__mark-tick' : '.sh__mark-tick')
        .boundingBox())!;
      const label = (await marks.nth(i).locator('.schedule__clock-label').boundingBox())!;
      if (mobile) {
        expect(
          Math.abs(label.y + label.height / 2 - (tick.y + tick.height / 2)),
          `label ${i} y`,
        ).toBeLessThanOrEqual(2);
        expect(label.x + label.width, `label ${i} left of the bar`).toBeLessThanOrEqual(bar.x);
      } else {
        expect(
          Math.abs(label.x + label.width / 2 - (tick.x + tick.width / 2)),
          `label ${i} x`,
        ).toBeLessThanOrEqual(2);
        expect(label.y, `label ${i} below the bar`).toBeGreaterThanOrEqual(bar.y + bar.height);
      }
    }
  });

  test(`plan ${planId}: genießen matches the bar, a long fridge phase is the largest segment`, async ({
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
    // SPEC §6 "fridge clearly the biggest" applies to plans with a long fridge
    // phase (overnight); the same-day plan only chills the banneton briefly.
    if (planId === 'nacht') expect(fridge).toBeGreaterThan(largestOther);
    else expect(fridge).toBeLessThan(largestOther);

    if (!mobile) {
      const bar = (await root.locator('.sh__bar').boundingBox())!;
      const end = (await root.locator('.sh__end').boundingBox())!;
      expect(Math.abs(end.height - bar.height)).toBeLessThanOrEqual(1);
      expect(Math.abs(end.y - bar.y)).toBeLessThanOrEqual(1);
    }
  });
}

test('no clock toggle, example times are always shown', async ({ page }) => {
  await expect(page.locator('[data-schedule-clock-toggle]')).toHaveCount(0);
  const root = page.locator('figure[data-schedule]').first();
  await expect(root.locator('.schedule__clock-label:visible').first()).toHaveText('21:00');
});

test('screen readers get the schedule as a list', async ({ page }) => {
  const root = page.locator('figure[data-schedule][data-plan="nacht"]');
  await expect(root.locator('.schedule__horizontal')).toHaveAttribute('aria-hidden', 'true');
  const items = root.locator('.visually-hidden ol').first().locator('li');
  await expect(items.first()).toContainText('vorabend 21:00');
  await expect(items.last()).toHaveText('danach: genießen');
});

test('mobile notes are centred on their own hour (no drift below the tick)', async ({ page }) => {
  test.skip(!(await isMobile(page)), 'vertical drawing is mobile only');
  for (const planId of PLANS) {
    const root = page.locator(`figure[data-schedule][data-plan="${planId}"]`);
    if ((await root.count()) === 0) continue; // placeholder plan
    const bar = (await root.locator('.sv__bar').boundingBox())!;
    const notes = root.locator('.sv__note');
    const count = await notes.count();
    expect(count).toBeGreaterThan(0);
    for (let i = 0; i < count; i++) {
      const top = await notes.nth(i).evaluate((element) => (element as HTMLElement).style.top);
      const box = (await notes.nth(i).boundingBox())!;
      const expected = bar.y + parseFloat(top);
      expect(
        Math.abs(box.y + box.height / 2 - expected),
        `note ${i} of ${planId}`,
      ).toBeLessThanOrEqual(2);
    }
  }
});
