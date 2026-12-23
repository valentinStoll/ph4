import type { Page } from '@playwright/test';
import { test, expect } from './fixtures';
import { MIN_TAP_TARGET, afterFrames } from './helpers';
import { basePath } from '../scripts/serve-dist.mjs';
import { pairStretches, type ScheduleAxis } from '../src/lib/scheduleTravel';

// Build-in E4 of the night round (Valentin, 2026-12-22): N5-02b the schedule
// travels to the other plan, N5-03c the bookmark in the work plan, N5-04b the
// parts sheet on the finger, and the quiet hint at the bake mode (the bake
// mode itself: tests/bake-mode-landscape.spec.ts).

const RECIPE = `${basePath()}rezepte/br-01-weizenbrot/`;
const TWO_PLAN_RECIPES = [
  'br-01-weizenbrot',
  'br-02-halbvollkornbrot',
  'br-03-weizenroggenbrot',
  'br-04-saatenbrot',
  'br-05-sauerteig-toast',
  'br-06-focaccia',
  'br-07-ciabatta',
];
const BARS = '.recipe-schedule__bars';
const isReduced = (project: string) => project.endsWith('-reduced');
const isPhone = (project: string) => project.startsWith('mobile');

/** Clicks the plan that is not shown, without scrolling to the toggle. */
async function switchPlan(page: Page) {
  return page.evaluate(() => {
    const root = document.querySelector<HTMLElement>('[data-recipe]')!;
    const button = [
      ...document.querySelectorAll<HTMLButtonElement>('[data-recipe-option="plan"]'),
    ].find((candidate) => candidate.dataset.value !== root.dataset.activePlan)!;
    button.click();
    return button.dataset.value!;
  });
}

test.describe('N5-02b: the schedule travels to the other plan', () => {
  test('every recipe with two plans pairs its stretches sensibly', async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== 'desktop', 'data check, runs once');
    for (const slug of TWO_PLAN_RECIPES) {
      await page.goto(`${basePath()}rezepte/${slug}/`);
      const axes = await page
        .locator(`${BARS} [data-hours-axis]`)
        .evaluateAll((figures) =>
          figures.map((figure) => JSON.parse((figure as HTMLElement).dataset.hoursAxis!)),
        );
      expect(axes, slug).toHaveLength(2);
      for (const [before, after] of [axes, [...axes].reverse()] as ScheduleAxis[][]) {
        const partner = pairStretches(before.segments, after.segments);
        // Pairs never cross.
        const paired = partner.filter((index) => index >= 0);
        expect(paired, slug).toEqual([...paired].sort((a, b) => a - b));
        partner.forEach((beforeIndex, afterIndex) => {
          const own = after.segments[afterIndex];
          if (beforeIndex < 0) {
            // Valentin, 2026-12-23: the toast night plan has no feeding the
            // evening before ("Ohne Fütterung am Vorabend gilt nur für den
            // Toast über Nacht"), so the same-day plan's starter night has
            // no partner there.
            if (slug === 'br-05-sauerteig-toast' && own.name === 'starter über nacht') return;
            // Only steps of the longer plan (the night) open or close.
            expect(after.hours, `${slug}: ${own.name} opens`).toBeGreaterThan(before.hours);
            return;
          }
          const old = before.segments[beforeIndex];
          // The same step, or the night and the proof that takes its place.
          const sameStep = old.label === own.label;
          const nightForProof = [old.kind, own.kind].includes('fridge');
          const proofForProof = old.kind === own.kind && old.kind === 'dough';
          expect(
            sameStep || nightForProof || proofForProof,
            `${slug}: ${old.name} → ${own.name}`,
          ).toBe(true);
        });
      }
    }
  });

  test('a switch moves the stretches in 0.7 s; reduced motion: the plan stands at once', async ({
    page,
  }, testInfo) => {
    await page.goto(`${RECIPE}#zeitplan`);
    await afterFrames(page);
    await switchPlan(page);
    const bars = page.locator(BARS);
    if (isReduced(testInfo.project.name)) {
      await afterFrames(page);
      await expect(bars).not.toHaveAttribute('data-schedule-travelling');
      expect(await page.evaluate(() => document.getAnimations().length)).toBe(0);
      return;
    }
    await expect(bars).toHaveAttribute('data-schedule-travelling', '');
    const run = await page.evaluate(() => {
      const figure = document.querySelector('.recipe-schedule__bars .schedule:not([hidden])')!;
      const segments = [...figure.querySelectorAll('.schedule__segment')].filter(
        (segment) => segment.getClientRects().length > 0,
      );
      return {
        durations: [
          ...new Set(
            segments.flatMap((segment) =>
              segment.getAnimations().map((animation) => animation.effect!.getTiming().duration),
            ),
          ),
        ],
        moving: segments.filter((segment) => segment.getAnimations().length > 0).length,
        segments: segments.length,
        ghosts: segments.filter((segment) => segment.classList.contains('schedule__ghost')).length,
        pen: document.querySelectorAll('.schedule-pen').length,
      };
    });
    expect(run.durations).toEqual([700]);
    expect(run.moving).toBe(run.segments);
    // Valentin's text pass (2026-12-22): both plans start with the evening's
    // starter now, so only the night keeps its black on its way.
    expect(run.ghosts).toBe(1);
    // Not drawn again.
    expect(run.pen).toBe(0);
    await expect(bars).not.toHaveAttribute('data-schedule-travelling');
    expect(await page.locator(`${BARS} .schedule__ghost`).count()).toBe(0);
    expect(
      await page.evaluate(
        () =>
          document.querySelector('.recipe-schedule__bars .schedule:not([hidden])')!.getAnimations({
            subtree: true,
          }).length,
      ),
    ).toBe(0);
  });

  test('a switch out of view waits and travels when the plan comes into view', async ({
    page,
  }, testInfo) => {
    test.skip(isReduced(testInfo.project.name), 'no movement under reduced motion');
    await page.goto(`${RECIPE}#zeitplan`);
    await afterFrames(page);
    await page.evaluate(() => window.scrollTo(0, 0));
    await afterFrames(page);
    await switchPlan(page);
    const bars = page.locator(BARS);
    await expect(bars).toHaveAttribute('data-schedule-travelling', '');
    expect(
      await page.evaluate(() =>
        [
          ...document.querySelectorAll(
            '.recipe-schedule__bars .schedule:not([hidden]) .schedule__segment',
          ),
        ]
          .find((segment) => segment.getClientRects().length > 0)!
          .getAnimations()
          .map((animation) => animation.playState),
      ),
    ).toEqual(['paused']);
    await page.locator(BARS).scrollIntoViewIfNeeded();
    await expect(bars).not.toHaveAttribute('data-schedule-travelling');
  });
});

test.describe('N5-03c: the bookmark in the work plan', () => {
  const marks = '.work-plan__table:not([hidden]) .work-plan__mark';

  test('a tap sends the bar, passed steps get their tick, the place is kept', async ({
    page,
  }, testInfo) => {
    await page.goto(RECIPE);
    // The number cells keep their text for everything that reads them.
    await expect(
      page.locator('.work-plan__table:not([hidden]) .work-plan__number').first(),
    ).toHaveText('010');
    const buttons = page.locator(marks);
    await expect(buttons.first()).toHaveAttribute('aria-current', 'step');
    await buttons.nth(3).click();
    await expect(buttons.nth(3)).toHaveAttribute('aria-current', 'step');
    if (!isReduced(testInfo.project.name)) {
      const travel = await page
        .locator('.work-plan__bookmark:not([hidden])')
        .evaluate((bar) => bar.getAnimations().map((animation) => animation.effect!.getTiming()));
      expect(travel).toHaveLength(1);
      expect(Number(travel[0].duration)).toBeGreaterThanOrEqual(200);
      expect(Number(travel[0].duration)).toBeLessThanOrEqual(500);
      expect(travel[0].easing).toBe('linear');
    } else {
      expect(
        // (The global reduced-motion rule turns every change into a 0.01 ms transition.)
        await page
          .locator('.work-plan__bookmark:not([hidden])')
          .evaluate(
            (bar) =>
              bar.getAnimations().filter((animation) => !(animation instanceof CSSTransition))
                .length,
          ),
      ).toBe(0);
    }
    const done = page.locator('.work-plan__table:not([hidden]) .work-plan__number[data-done]');
    await expect(done).toHaveCount(3);
    await expect(buttons.nth(1)).toHaveAttribute('aria-label', /erledigt/);

    // The bar stands beside the number cell of the step at hand.
    await afterFrames(page, 40);
    const place = await page.evaluate(() => {
      const bar = document
        .querySelector('.work-plan__bookmark:not([hidden])')!
        .getBoundingClientRect();
      const cell = document
        .querySelectorAll('.work-plan__table:not([hidden]) .work-plan__number')[3]
        .getBoundingClientRect();
      return {
        bar: { left: bar.left, right: bar.right, top: bar.top, height: bar.height },
        cell: { left: cell.left, top: cell.top, height: cell.height },
      };
    });
    expect(place.bar.right).toBeLessThanOrEqual(place.cell.left);
    expect(place.bar.right).toBeGreaterThan(place.cell.left - 20);
    expect(Math.abs(place.bar.top - place.cell.top)).toBeLessThan(1);
    expect(Math.abs(place.bar.height - place.cell.height)).toBeLessThan(1);

    // The tab keeps it.
    await page.reload();
    await expect(page.locator(marks).nth(3)).toHaveAttribute('aria-current', 'step');
    await expect(done).toHaveCount(3);

    // A tap on the step at hand: one on. A tap on an earlier step: back, ticks go.
    await page.locator(marks).nth(3).click();
    await expect(page.locator(marks).nth(4)).toHaveAttribute('aria-current', 'step');
    await page.locator(marks).nth(1).click();
    await expect(page.locator(marks).nth(1)).toHaveAttribute('aria-current', 'step');
    await expect(done).toHaveCount(1);
  });

  test('the number buttons are large enough to tap', async ({ page }, testInfo) => {
    test.skip(!isPhone(testInfo.project.name), 'phone only');
    await page.goto(RECIPE);
    const sizes = await page
      .locator(marks)
      .evaluateAll((buttons) =>
        buttons.map((button) => [
          button.getBoundingClientRect().width,
          button.getBoundingClientRect().height,
        ]),
      );
    expect(sizes.length).toBeGreaterThan(5);
    for (const [width, height] of sizes) {
      expect(width).toBeGreaterThanOrEqual(MIN_TAP_TARGET);
      expect(height).toBeGreaterThanOrEqual(MIN_TAP_TARGET);
    }
  });
});

test.describe('N5-04b: the parts sheet on the finger', () => {
  test.beforeEach(({}, testInfo) => test.skip(!isPhone(testInfo.project.name), 'phone only'));

  test('pulled up it follows the finger, let go it opens; pulled down it closes; taps still work', async ({
    page,
    context,
  }) => {
    await page.goto(RECIPE);
    await page.locator('[data-recipe][data-active-factor]').waitFor({ state: 'attached' });
    const cdp = await context.newCDPSession(page);
    const touch = (type: 'touchStart' | 'touchMove' | 'touchEnd', y: number) =>
      cdp.send('Input.dispatchTouchEvent', {
        type,
        touchPoints: type === 'touchEnd' ? [] : [{ x: 200, y, id: 1 }],
      });
    const sheet = page.locator('[data-parts-sheet-dialog]');
    const height = page.viewportSize()!.height;
    const scroll = await page.evaluate(() => window.scrollY);

    // Slowly up by 100 px: the sheet's bar lies 100 px above the page's bar.
    const barTop = await page
      .locator('[data-parts-bar]')
      .evaluate((bar) => bar.getBoundingClientRect().top);
    await touch('touchStart', height - 28);
    for (let step = 1; step <= 10; step += 1) {
      await touch('touchMove', height - 28 - step * 10);
      await page.waitForTimeout(20);
    }
    await expect(sheet).toHaveAttribute('data-state', 'dragging');
    const held = await sheet.evaluate((dialog) => dialog.getBoundingClientRect().top);
    expect(Math.abs(held - (barTop - 100))).toBeLessThan(2);
    // Held still, then let go above the middle: it opens.
    for (let step = 11; step <= 30; step += 1) {
      await touch('touchMove', height - 28 - step * 10);
      await page.waitForTimeout(20);
    }
    await page.waitForTimeout(150);
    await touch('touchMove', height - 328);
    await touch('touchEnd', height - 328);
    await expect(sheet).toHaveAttribute('data-state', 'open');
    await expect(page.locator('[data-parts-bar]')).toHaveAttribute('aria-expanded', 'true');
    await expect(page.locator('[data-parts-close]')).toBeFocused();
    expect(await page.evaluate(() => window.scrollY)).toBe(scroll);

    // A quick pull down at its bar: it closes, the focus is back on the bar.
    const closeTop = await page
      .locator('[data-parts-close]')
      .evaluate((button) => button.getBoundingClientRect().top + 20);
    await touch('touchStart', closeTop);
    for (let step = 1; step <= 4; step += 1) {
      await touch('touchMove', closeTop + step * 25);
      await page.waitForTimeout(16);
    }
    await touch('touchEnd', closeTop + 100);
    await expect(sheet).toHaveJSProperty('open', false);
    await expect(page.locator('[data-parts-bar]')).toBeFocused();
    expect(
      await page.evaluate(() => document.documentElement.classList.contains('parts-sheet-open')),
    ).toBe(false);

    // A tap is still a tap.
    await page.locator('[data-parts-bar]').tap();
    await expect(sheet).toHaveAttribute('data-state', 'open');
    await page.locator('[data-parts-close]').tap();
    await expect(sheet).toHaveJSProperty('open', false);
  });
});

test.describe('the quiet hint at the bake mode', () => {
  test('stands above the work plan on phones only', async ({ page }, testInfo) => {
    await page.goto(RECIPE);
    const hint = page.locator('[data-bake-hint]');
    if (isPhone(testInfo.project.name)) {
      await expect(hint).toBeVisible();
      await expect(hint).toHaveText('quer halten: backmodus');
    } else {
      await expect(hint).toBeHidden();
    }
    // Upright, the bake mode stays closed.
    expect(
      await page
        .locator('[data-bake-mode]')
        .evaluate((dialog) => (dialog as HTMLDialogElement).open),
    ).toBe(false);
  });
});
