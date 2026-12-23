import type { Page } from '@playwright/test';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { test, expect } from './fixtures';
import { aesthetikTest } from './aesthetik-fixtures';
import { PROJECT_ROOT, basePath } from '../scripts/serve-dist.mjs';

// Night round, N7 "Handy" (docs/aesthetik/nacht/handy.md;
// src/aesthetik/nacht/handy/): seven phone drafts next to the site of today.
// The page exists only in the aesthetics build (dist-aesthetik/).
const PAGE = `${basePath()}aesthetik/nacht/handy/`;
const PROPOSALS = ['n7-01', 'n7-02', 'n7-03', 'n7-04', 'n7-05', 'n7-06', 'n7-07'];
/** A fixed afternoon, so the clocks of the drafts show known times (local time). */
const AFTERNOON = new Date(2026, 11, 22, 14, 5, 0);

const isMobile = (name: string) => name.startsWith('mobile');

/** Opens the test page and waits until its fonts stand, so nothing moves under a click. */
async function openPage(page: Page) {
  await page.goto(PAGE);
  await page.evaluate(() => document.fonts.ready);
}

test.describe('normal build does not know the phone test page', () => {
  test('no route', async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== 'desktop', 'once is enough');
    expect(existsSync(join(PROJECT_ROOT, 'dist', 'aesthetik'))).toBe(false);
    const response = await page.goto(PAGE);
    expect(response?.status()).toBe(404);
  });
});

aesthetikTest.describe('phone test page', () => {
  aesthetikTest('shows seven proposals and does not overflow', async ({ page }) => {
    await openPage(page);
    await expect(page.getByRole('heading', { level: 1, name: 'Handy' })).toBeVisible();
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/);
    for (const id of PROPOSALS) await expect(page.locator(`#${id}`)).toHaveCount(1);
    // Six proposals compare a draft with the site of today.
    await expect(page.locator('[data-n7-phone="heute"]')).toHaveCount(6);
    await expect(page.locator('[data-n7-phone="entwurf"]')).toHaveCount(6);
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow).toBeLessThanOrEqual(0);
  });

  aesthetikTest('on a phone one frame shows at a time', async ({ page }, testInfo) => {
    aesthetikTest.skip(!isMobile(testInfo.project.name), 'narrow screens only');
    await openPage(page);
    const stage = page.locator('#n7-01');
    await expect(stage.locator('[data-n7-phone="entwurf"]')).toBeVisible();
    await expect(stage.locator('[data-n7-phone="heute"]')).toBeHidden();
    await stage.getByRole('button', { name: 'heute' }).click();
    await expect(stage.locator('[data-n7-phone="heute"]')).toBeVisible();
    await expect(stage.locator('[data-n7-phone="entwurf"]')).toBeHidden();
  });

  aesthetikTest('bake mode: one step at a time, the recipe unchanged', async ({ page }) => {
    await openPage(page);
    const bake = page.locator('#n7-01 [data-n7-bake]');
    await bake.scrollIntoViewIfNeeded();
    const open = bake.locator('[data-n7-slide]:not([inert])');
    await expect(open).toHaveCount(1);
    // It opens at step 030 of the night plan, with the amounts that go in.
    await expect(open.locator('.bake__text')).toHaveText(
      'Mehl und Wasser mischen und ruhen lassen (Autolyse). Starter und Salz kommen noch nicht dazu.',
    );
    await expect(open.locator('.bake__amount')).toHaveText(['290 g', '285 g', '365 g']);
    await expect(bake.locator('[data-n7-progress][data-state="done"]')).toHaveCount(2);
    await expect(bake.locator('[data-n7-progress][data-state="now"]')).toHaveCount(1);

    await bake.locator('[data-n7-next]').click();
    // Valentin's text pass (2026-12-22, part 4): "Starter einarbeiten."
    await expect(open.locator('.bake__text')).toHaveText('Starter einarbeiten.');
    await expect(open.locator('.bake__amount')).toHaveText(['120 g']);
    await expect(bake.locator('[data-n7-progress][data-state="done"]')).toHaveCount(3);

    // The step lies exactly in the frame: nothing of its neighbours shows.
    await expect
      .poll(() =>
        bake.locator('[data-n7-track]').evaluate((track) => track.scrollLeft % track.clientWidth),
      )
      .toBe(0);

    // Back to the first step: there is no step before it.
    for (let step = 0; step < 3; step += 1) await bake.locator('[data-n7-prev]').click();
    await expect(bake.locator('[data-n7-prev]')).toBeDisabled();
    await expect(bake.locator('[data-n7-progress][data-state="done"]')).toHaveCount(0);
  });

  aesthetikTest('"ab jetzt" stands clear of the bar below at every step', async ({ page }) => {
    await openPage(page);
    const bake = page.locator('#n7-01 [data-n7-bake]');
    await bake.scrollIntoViewIfNeeded();
    for (let step = 0; step < 2; step += 1) await bake.locator('[data-n7-prev]').click();
    await expect(bake.locator('[data-n7-prev]')).toBeDisabled();
    const steps = await bake.locator('[data-n7-slide]').count();
    for (let step = 0; step < steps; step += 1) {
      await expect(bake.locator('[data-n7-progress][data-state="done"]')).toHaveCount(step);
      // How far the button reaches under the bar or over the top of its step (0 = clear).
      const covered = await bake.evaluate((root) => {
        const slide = root.querySelector<HTMLElement>('[data-n7-slide]:not([inert])')!;
        const start = slide.querySelector<HTMLElement>('[data-n7-clock-start]');
        if (!start) return 0;
        const box = start.getBoundingClientRect();
        const bar = root.querySelector<HTMLElement>('.bake__nav')!.getBoundingClientRect();
        return Math.max(0, box.bottom - bar.top, slide.getBoundingClientRect().top - box.top);
      });
      expect(covered, `step ${step + 1}`).toBe(0);
      if (step < steps - 1) await bake.locator('[data-n7-next]').click();
    }
  });

  aesthetikTest('the wake switch holds a screen wake lock and gives it back', async ({ page }) => {
    // The test origin is not a secure context, so the API is stood in for here.
    await page.addInitScript(() => {
      const held = { count: 0 };
      (window as unknown as { n7WakeLocks: typeof held }).n7WakeLocks = held;
      Object.defineProperty(navigator, 'wakeLock', {
        value: {
          request: async () => {
            held.count += 1;
            return {
              release: async () => {
                held.count -= 1;
              },
              addEventListener: () => {},
            };
          },
        },
      });
    });
    await openPage(page);
    const awake = page.locator('#n7-01 [data-n7-awake]');
    const heldLocks = () =>
      page.evaluate(
        () => (window as unknown as { n7WakeLocks: { count: number } }).n7WakeLocks.count,
      );
    await expect(awake).toBeEnabled();
    await expect(awake).toHaveText('bildschirm an lassen');
    await awake.click();
    await expect(awake).toHaveAttribute('aria-pressed', 'true');
    await expect(awake).toHaveText('bildschirm bleibt an');
    await expect.poll(heldLocks).toBe(1);
    await awake.click();
    await expect(awake).toHaveAttribute('aria-pressed', 'false');
    await expect.poll(heldLocks).toBe(0);
  });

  aesthetikTest('the clock of a step: a window and the fold rounds', async ({ page }) => {
    await page.clock.setFixedTime(AFTERNOON);
    await openPage(page);
    const stage = page.locator('#n7-02');
    await stage.scrollIntoViewIfNeeded();
    const open = stage.locator('[data-n7-slide]:not([inert])');
    const start = open.locator('[data-n7-clock-start]');
    await start.evaluate((button) =>
      button.scrollIntoView({ block: 'nearest', inline: 'nearest' }),
    );
    await start.click();
    // "5–6 h" from 14:05 (Valentin's text pass, 2026-12-22: the bulk of the
    // BR-01 night plan is 5–6 h).
    await expect(open.locator('[data-n7-clock-window] dt')).toHaveText([
      'angefangen',
      'frühestens',
      'spätestens',
    ]);
    await expect(open.locator('[data-n7-clock-window] dd')).toHaveText(['14:05', '19:05', '20:05']);
    // "3–4 Runden … im Abstand von 30 min": four rounds, the fourth a maybe.
    await expect(open.locator('[data-n7-round-time]')).toHaveText([
      'jetzt',
      '14:35',
      '15:05',
      '15:35',
    ]);
    await expect(open.locator('.bake__round--maybe')).toHaveCount(1);
    await expect(open.locator('[data-n7-clock-state]')).toHaveText('noch 5 h bis frühestens');

    await stage.locator('[data-n7-wind="30"]').click();
    await expect(open.locator('[data-n7-clock-state]')).toHaveText(
      'noch 4 h 30 min bis frühestens',
    );
    // The bar only shows in variant b.
    await expect(open.locator('[data-n7-clock-bar]')).toBeHidden();
    await stage.locator('label', { hasText: 'b: mit balken' }).click();
    await expect(open.locator('[data-n7-clock-bar]')).toBeVisible();

    // Scrolled inside its own step first: Playwright would centre it and push the track sideways.
    const reset = open.locator('[data-n7-clock-reset]');
    await reset.evaluate((button) =>
      button.scrollIntoView({ block: 'nearest', inline: 'nearest' }),
    );
    await reset.click();
    await expect(open.locator('[data-n7-clock-out]')).toBeHidden();
    await expect(open.locator('[data-n7-clock-start]')).toBeVisible();
  });

  aesthetikTest('starter clock: fed now, ready in a window, kept on reload', async ({ page }) => {
    await page.clock.setFixedTime(AFTERNOON);
    await openPage(page);
    const tool = page.locator('#n7-04 [data-n7-starter]');
    await tool.getByRole('button', { name: 'jetzt gefüttert' }).click();
    // 1:1:1, peak after 3–6 h.
    await expect(tool.locator('[data-n7-starter-window] dd')).toHaveText([
      '14:05',
      '17:05',
      '20:05',
    ]);
    await expect(tool.locator('[data-n7-starter-stage][data-now]')).toHaveText(/gefüttert/i);

    await page.reload();
    await expect(tool.locator('[data-n7-starter-window] dd')).toHaveText([
      '14:05',
      '17:05',
      '20:05',
    ]);
    // Four hours later the starter is in its window.
    await page.locator('#n7-04 [data-n7-wind="120"]').click();
    await page.locator('#n7-04 [data-n7-wind="120"]').click();
    await expect(tool.locator('[data-n7-starter-stage][data-now]')).toHaveText(/verdoppelt/i);

    await tool.getByRole('button', { name: 'neu füttern' }).click();
    await expect(tool.getByRole('button', { name: 'jetzt gefüttert' })).toBeVisible();
  });

  aesthetikTest('planner: the example schedule, then the own time', async ({ page }) => {
    await openPage(page);
    const planner = page.locator('#n7-06 [data-n7-planner]');
    await planner.scrollIntoViewIfNeeded();
    const times = planner.locator('[data-n7-moves] time');
    // The night plan of the wheat bread as the recipe gives it: 21:00 to 11:25.
    await expect(planner.locator('[data-n7-dial]')).toHaveText('21:00');
    await expect(times.first()).toHaveText('21:00');
    await expect(times.last()).toHaveText('11:25');
    await expect(planner.locator('[data-n7-moves] .is-end')).toHaveText(/genießen/);
    await expect(planner.locator('[data-n7-night]')).toHaveText(/^kein handgriff/);

    // Half an hour earlier: every move follows.
    await planner.locator('[data-n7-shift="-30"]').click();
    await expect(times.first()).toHaveText('20:30');
    await expect(times.last()).toHaveText('10:55');

    // Backwards from the end; then four hours earlier puts a move into the night.
    await planner.locator('label', { hasText: 'genießen um' }).click();
    await expect(planner.locator('[data-n7-dial]')).toHaveText('11:25');
    await expect(times.first()).toHaveText('21:00');
    for (let step = 0; step < 8; step += 1) await planner.locator('[data-n7-shift="-30"]').click();
    await expect(planner.locator('[data-n7-moves] .is-night').first()).toBeVisible();
    await expect(planner.locator('[data-n7-night]')).toHaveText(/zwischen 23 und 6 uhr$/);

    await planner.locator('label', { hasText: 'An einem Tag' }).click();
    await planner.locator('label', { hasText: 'ich fange an um' }).click();
    // Valentin's text pass (2026-12-22, part 4): the same-day plan starts
    // the evening before with the starter feeding at 21:00 too.
    await expect(times.first()).toHaveText('21:00');
  });

  aesthetikTest(
    'thumb bar: the real menu sits at the bottom of the framed page',
    async ({ page }) => {
      await openPage(page);
      const stage = page.locator('#n7-03');
      await stage.scrollIntoViewIfNeeded();
      const framed = stage.frameLocator('[data-n7-thumb-bar] iframe');
      const nav = framed.locator('.morph-nav');
      await expect(nav).toHaveCount(1);
      const gapBelow = () =>
        nav.evaluate((element) => window.innerHeight - element.getBoundingClientRect().bottom);
      await expect.poll(gapBelow).toBe(0);
      // Variant b: the menu belongs to the top of the page again and scrolls with it.
      await stage.locator('label', { hasText: 'b: kein mitlaufendes menü' }).click();
      await expect
        .poll(() => nav.evaluate((element) => getComputedStyle(element).position))
        .toBe('absolute');
    },
  );

  aesthetikTest('the lying frame keeps 844 px and fits its room', async ({ page }) => {
    await openPage(page);
    const phone = page.locator('#n7-05 [data-n7-phone="entwurf"]');
    await phone.scrollIntoViewIfNeeded();
    const sizes = await phone.evaluate((element) => {
      const screen = element.querySelector<HTMLElement>('[data-n7-screen]')!;
      const room = element.querySelector<HTMLElement>('.phone__room')!;
      return {
        layout: screen.offsetWidth,
        shown: screen.getBoundingClientRect().width,
        room: room.getBoundingClientRect().width,
      };
    });
    expect(sizes.layout).toBe(844);
    expect(sizes.shown).toBeLessThanOrEqual(sizes.room + 1);
  });

  aesthetikTest('everything to tap in a draft is at least 44px', async ({ page }) => {
    await openPage(page);
    // Upright drafts only: the lying one is shown scaled down on a narrow screen.
    const sizes = await page
      .locator('[data-n7-phone="entwurf"][data-orientation="portrait"]')
      .locator(
        '[data-n7-prev], [data-n7-next], [data-n7-awake], [data-n7-clock-start], [data-n7-shift], .starter-clock__choice, .starter-clock__fed, .planner__switch label',
      )
      .evaluateAll((targets) =>
        targets
          .map((target) => target.getBoundingClientRect())
          .filter((box) => box.width > 0)
          .map((box) => Math.min(box.width, box.height)),
      );
    expect(sizes.length).toBeGreaterThan(10);
    expect(Math.min(...sizes)).toBeGreaterThanOrEqual(44);
  });
});
