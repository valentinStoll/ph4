import type { Locator, Page } from '@playwright/test';
import { test, expect } from './fixtures';
import { basePath } from '../scripts/serve-dist.mjs';
import { VIEWPORTS } from '../scripts/viewports.mjs';

// The hang tag is let go and can be nudged (aesthetics 2307b, Valentin
// 2026-12-21: "Anhänger losgelassen: ja, das mit dem Antippen ist cool").
// src/components/ObjectTag.astro, src/lib/tagSwing.ts.
const PAGES = [
  'rezepte/br-01-weizenbrot/',
  'rezepte/br-02-halbvollkornbrot/',
  'starter/',
  'rezepte/br-03-weizenroggenbrot/',
  'rezepte/br-04-saatenbrot/',
  'rezepte/br-05-sauerteig-toast/',
  'rezepte/br-06-focaccia/',
  'rezepte/br-07-ciabatta/',
].map((path) => `${basePath()}${path}`);
const isReduced = (name: string) => name.endsWith('-reduced');
const SHOWN_TAG = '.object-tag--hanging:visible';

/** Names of the running animations of the card. */
const cardMotion = (tag: Locator) =>
  tag
    .locator('.object-tag__card')
    .evaluate((card) =>
      (card.getAnimations() as CSSAnimation[])
        .filter((animation) => animation.playState === 'running')
        .map((animation) => animation.animationName),
    );

/** Runs whatever swing there is to its end. */
const finishSwing = (tag: Locator) =>
  tag.evaluate((element) =>
    element
      .querySelectorAll('.object-tag__card, .object-tag__pendulum')
      .forEach((part) => part.getAnimations().forEach((animation) => animation.finish())),
  );

/**
 * Whether the card covers a line of the page heading at the given times of
 * the release, and at rest. A line counts by its ink height (the line
 * height), not by its taller inline box.
 */
const headingCover = (page: Page, times: number[]) =>
  page.evaluate(async (moments) => {
    const tag = [...document.querySelectorAll<HTMLElement>('.object-tag--hanging')].find(
      (candidate) => candidate.getClientRects().length > 0,
    )!;
    tag.removeAttribute('data-tag-swing');
    const card = tag.querySelector<HTMLElement>('.object-tag__card')!;
    const pendulum = tag.querySelector<HTMLElement>('.object-tag__pendulum')!;
    const animations = [...card.getAnimations(), ...pendulum.getAnimations()];
    const heading = document.querySelector('h1')!;
    const lineHeight = parseFloat(getComputedStyle(heading).lineHeight);
    const lines: DOMRect[] = [];
    const walker = document.createTreeWalker(heading, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      if (walker.currentNode.parentElement?.closest('[aria-hidden="true"]')) continue;
      const range = document.createRange();
      range.selectNodeContents(walker.currentNode);
      lines.push(...range.getClientRects());
    }
    const covered = () => {
      const box = card.getBoundingClientRect();
      return lines.some((line) => {
        const inset = Math.max(0, (line.height - lineHeight) / 2);
        return (
          box.left < line.right &&
          box.right > line.left &&
          box.top < line.bottom - inset &&
          box.bottom > line.top + inset
        );
      });
    };
    const frame = () => new Promise((resolve) => requestAnimationFrame(resolve));
    const at: boolean[] = [];
    for (const moment of moments) {
      animations.forEach((animation) => {
        animation.pause();
        animation.currentTime = moment;
      });
      await frame();
      at.push(covered());
    }
    animations.forEach((animation) => animation.finish());
    await frame();
    return { at, rest: covered(), animations: animations.length };
  }, times);

test('let go once 4° off the rest, then still at 3°; it covers no heading text that was free', async ({
  page,
}, testInfo) => {
  const reduced = isReduced(testInfo.project.name);
  for (const path of PAGES) {
    await page.goto(path);
    await page.evaluate(() => document.fonts.ready);
    const tag = page.locator(SHOWN_TAG).first();
    await tag.scrollIntoViewIfNeeded();
    // Every half swing's turning point: -4°, +2.5°, -1.5°, +0.8°, -0.3°.
    const cover = await headingCover(page, [0, 1050, 2100, 3150, 4200]);
    if (reduced) {
      expect(cover.animations, path).toBe(0);
    } else if (!cover.rest) {
      expect(cover.at, path).toEqual([false, false, false, false, false]);
    }
    await finishSwing(tag);
    await expect(tag.locator('.object-tag__card')).toHaveCSS('rotate', '3deg');
  }
});

test('pointing at the resting tag nudges it once more; not while it swings', async ({
  page,
}, testInfo) => {
  test.skip(testInfo.project.name.startsWith('mobile'), 'hover needs a fine pointer');
  const reduced = isReduced(testInfo.project.name);
  await page.goto(PAGES[0]);
  const tag = page.locator(SHOWN_TAG).first();
  const card = tag.locator('.object-tag__card');
  await page.mouse.move(2, 2);
  if (reduced) {
    await card.hover({ force: true });
    expect(await cardMotion(tag)).toEqual([]);
    await expect(tag).not.toHaveAttribute('data-tag-swing');
    await expect(card).toHaveCSS('rotate', '3deg');
    return;
  }
  // While the release runs no nudge acts.
  await expect.poll(() => cardMotion(tag)).toEqual(['object-tag-release-card']);
  await card.hover({ force: true });
  await expect(tag).not.toHaveAttribute('data-tag-swing', 'nudge');
  await page.mouse.move(2, 2);
  await finishSwing(tag);
  await expect(tag).toHaveAttribute('data-tag-swing', 'rest');
  await card.hover({ force: true });
  await expect(tag).toHaveAttribute('data-tag-swing', 'nudge');
  expect(await cardMotion(tag)).toEqual(['object-tag-nudge-card']);
  await finishSwing(tag);
  await expect(tag).toHaveAttribute('data-tag-swing', 'rest');
  await expect(card).toHaveCSS('rotate', '3deg');
});

test('tapping the tag on a phone nudges it (touch context)', async ({ browser }, testInfo) => {
  test.skip(testInfo.project.name !== 'mobile', 'one touch run is enough');
  // The phone's own context: touch, no hover.
  const { serveDist } = await import('../scripts/serve-dist.mjs');
  const context = await browser.newContext({ ...VIEWPORTS.mobile });
  await serveDist(context);
  const page = await context.newPage();
  try {
    for (const path of [PAGES[0], PAGES[2]]) {
      await page.goto(path);
      const tag = page.locator(SHOWN_TAG).first();
      await tag.scrollIntoViewIfNeeded();
      await finishSwing(tag);
      await expect(tag).toHaveAttribute('data-tag-swing', 'rest');
      await tag.locator('.object-tag__card').tap({ position: { x: 60, y: 8 } });
      await expect(tag).toHaveAttribute('data-tag-swing', 'nudge');
      expect(await cardMotion(tag)).toEqual(['object-tag-nudge-card']);
      await finishSwing(tag);
      await expect(tag).toHaveAttribute('data-tag-swing', 'rest');
    }
  } finally {
    await context.close();
  }
});

test('a tag out of view at load holds its release until it is seen', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'desktop', 'sets its own window');
  // The starter page in a window under the width of the tag at the heading
  // (phones show it small at the top): its copy hangs far below the first
  // screen, in the aside.
  await page.setViewportSize({ width: 1024, height: 768 });
  await page.goto(PAGES[2]);
  const tag = page.locator(SHOWN_TAG).first();
  const state = () =>
    tag.locator('.object-tag__card').evaluate((card) => {
      const [animation] = card.getAnimations();
      return animation ? { play: animation.playState, at: Number(animation.currentTime) } : null;
    });
  await page.waitForTimeout(600);
  const held = await state();
  expect(held?.play).toBe('paused');
  expect(held?.at).toBeLessThan(100);
  await tag.scrollIntoViewIfNeeded();
  await expect.poll(async () => (await state())?.play).toBe('running');
});
