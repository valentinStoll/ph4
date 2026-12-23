import AxeBuilder from '@axe-core/playwright';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import type { Locator, Page } from '@playwright/test';
import { test, expect } from './fixtures';
import { aesthetikTest } from './aesthetik-fixtures';
import { PROJECT_ROOT, basePath } from '../scripts/serve-dist.mjs';

// FAQ drafts (src/aesthetik/nacht/faq/, Valentin 2026-12-23: "FAQ-Section
// überarbeiten"): four layouts of "Was ich gelernt habe" in which the page no
// longer slides down and the answer has a wide column. The page exists only
// in the aesthetics build (dist-aesthetik/); the site itself is untouched.
const PAGE = `${basePath()}aesthetik/nacht/faq/`;
const AA_TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'];
/** 23 questions less the two Valentin took out ("Frage 05 … raus", "Frage 18 … raus"). */
const QUESTION_COUNT = 21;

const draft = (page: Page, id: string) => page.locator(`[data-fq-layout="${id}"]`);
const scrollY = (page: Page) => page.evaluate(() => Math.round(window.scrollY));
const pageHeight = (page: Page) => page.evaluate(() => document.documentElement.scrollHeight);
const top = (locator: Locator) =>
  locator.evaluate((element) => Math.round(element.getBoundingClientRect().top));

async function open(page: Page, id: string) {
  await page.goto(PAGE);
  const root = draft(page, id);
  await expect(root).toHaveAttribute('data-fq-ready', '');
  await root.scrollIntoViewIfNeeded();
  return root;
}

test.describe('normal build does not know the FAQ drafts', () => {
  test('no route', async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== 'desktop', 'once is enough');
    expect(existsSync(join(PROJECT_ROOT, 'dist', 'aesthetik'))).toBe(false);
    const response = await page.goto(PAGE);
    expect(response?.status()).toBe(404);
  });
});

aesthetikTest.describe('FAQ drafts', () => {
  aesthetikTest('four drafts, each with all questions but the two removed', async ({ page }) => {
    await page.goto(PAGE);
    await expect(page.getByRole('heading', { level: 1, name: 'Fragen' })).toBeVisible();
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/);
    await expect(page.locator('[data-fq-draft]')).toHaveCount(4);
    for (const id of ['a', 'c']) {
      await expect(draft(page, id).locator('[data-fq-pick]')).toHaveCount(QUESTION_COUNT);
      await expect(draft(page, id).locator('[data-fq-panel]')).toHaveCount(QUESTION_COUNT);
    }
    for (const id of ['b', 'd']) {
      await expect(draft(page, id).locator('[data-fq-row]')).toHaveCount(QUESTION_COUNT);
    }
    await expect(page.getByText('Welches Equipment benutze ich?')).toHaveCount(0);
    await expect(page.getByText('Der Schnitt saß zu weit an der Seite.')).toHaveCount(0);
    // Working texts stay on the test page; no draft mark inside the drafts.
    await expect(page.locator('[data-fq-layout] .draft-tag')).toHaveCount(0);
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow).toBeLessThanOrEqual(0);
  });

  aesthetikTest(
    'A: the answer changes in the field, the page stays',
    async ({ page, isMobile }) => {
      const root = await open(page, 'a');
      const heightBefore = await pageHeight(page);
      const scrollBefore = await scrollY(page);
      const pick = root.locator('[data-fq-pick="07"]');
      await pick.click();
      const panel = root.locator('[data-fq-panel="07"]');
      await expect(panel).toBeVisible();
      await expect(root.locator('[data-fq-panel]:not([hidden])')).toHaveCount(1);
      expect(await pageHeight(page)).toBe(heightBefore);
      expect(await scrollY(page)).toBe(scrollBefore);

      if (isMobile) {
        // Phones: the answer stands on a modal sheet; Escape gives the focus back.
        const sheet = root.locator('[data-fq-sheet]');
        await expect(sheet).toHaveJSProperty('open', true);
        await expect(sheet).toHaveAttribute('aria-labelledby', 'fqa-question-07');
        await sheet.locator('[data-fq-step="1"]').click();
        await expect(root.locator('[data-fq-panel="08"]')).toBeVisible();
        await page.keyboard.press('Escape');
        await expect(sheet).toHaveJSProperty('open', false);
        await expect(pick).toBeFocused();
        expect(await scrollY(page)).toBe(scrollBefore);
      } else {
        await expect(pick).toHaveAttribute('aria-current', 'true');
        await expect(root.locator('[data-fq-pick][aria-current]')).toHaveCount(1);
        // Keyboard: the line is a button, the arrows of the field turn on.
        await root.locator('[data-fq-pick="03"]').focus();
        await page.keyboard.press('Enter');
        await expect(root.locator('[data-fq-panel="03"]')).toBeVisible();
        await root.locator('[data-fq-step="1"]').click();
        await expect(root.locator('[data-fq-panel="04"]')).toBeVisible();
        // The long answer scrolls inside the field and takes keyboard focus.
        await expect(root.locator('[data-fq-panel="04"] [data-fq-scroll]')).toHaveAttribute(
          'tabindex',
          '0',
        );
        expect(await pageHeight(page)).toBe(heightBefore);
        // The field stays in view while the list scrolls past.
        await root.locator('[data-fq-pick="13"]').scrollIntoViewIfNeeded();
        await expect(root.locator('[data-fq-field]')).toBeInViewport({ ratio: 0.9 });
      }
    },
  );

  aesthetikTest('A: first and last question switch the arrows off', async ({ page, isMobile }) => {
    aesthetikTest.skip(isMobile, 'the field of wide screens');
    const root = await open(page, 'a');
    await expect(root.locator('[data-fq-step="-1"]')).toBeDisabled();
    await root.locator('[data-fq-pick="20"]').click();
    const next = root.locator('[data-fq-step="1"]');
    await next.focus();
    await page.keyboard.press('Enter');
    await expect(root.locator('[data-fq-panel="21"]')).toBeVisible();
    await expect(next).toBeDisabled();
    await expect(root.locator('[data-fq-step="-1"]')).toBeFocused();
  });

  aesthetikTest(
    'B: one topic, one answer open, the tapped question stays put',
    async ({ page }) => {
      const root = await open(page, 'b');
      const tabs = root.getByRole('tab');
      await expect(tabs).toHaveCount(4);
      await expect(root.locator('[data-fq-row]:visible')).toHaveCount(4);

      // Keyboard: arrows move through the topics.
      await tabs.nth(0).focus();
      await page.keyboard.press('ArrowRight');
      await page.keyboard.press('ArrowRight');
      await expect(tabs.nth(2)).toBeFocused();
      await expect(tabs.nth(2)).toHaveAttribute('aria-selected', 'true');
      await expect(root.locator('[data-fq-row]:visible')).toHaveCount(6);
      await expect(root.getByRole('tabpanel')).toHaveCount(1);

      const closedHeight = await pageHeight(page);
      await root.locator('[data-fq-row="10"] > summary').click();
      await expect(root.locator('[data-fq-row="10"]')).toHaveAttribute('open', '');
      const lower = root.locator('[data-fq-row="14"] > summary');
      await lower.scrollIntoViewIfNeeded();
      const before = await top(lower);
      await lower.click();
      await expect(root.locator('[data-fq-row][open]')).toHaveCount(1);
      await expect(root.locator('[data-fq-row="14"]')).toHaveAttribute('open', '');
      expect(Math.abs((await top(lower)) - before)).toBeLessThanOrEqual(1);

      // A change of topic closes the answer; the section is as high as before.
      await tabs.nth(0).click();
      await expect(root.locator('[data-fq-row][open]')).toHaveCount(0);
      expect(await pageHeight(page)).toBe(closedHeight);
    },
  );

  aesthetikTest(
    'C: topic, question and answer on one screen, nothing moves',
    async ({ page, isMobile }) => {
      const root = await open(page, 'c');
      const heightBefore = await pageHeight(page);
      const tabs = root.getByRole('tab');
      await tabs.nth(2).click();
      await expect(root.locator('[data-fq-pick]:visible')).toHaveCount(6);
      expect(await pageHeight(page)).toBe(heightBefore);

      await root.locator('[data-fq-pick="15"]').click();
      await expect(root.locator('[data-fq-panel="15"]')).toBeVisible();
      // Turning past the last question of a topic takes the topic along.
      await root.locator('[data-fq-step="1"]').click();
      await expect(root.locator('[data-fq-panel="16"]')).toBeVisible();
      await expect(tabs.nth(3)).toHaveAttribute('aria-selected', 'true');
      expect(await pageHeight(page)).toBe(heightBefore);

      if (isMobile) {
        await expect(root.locator('[data-fq-sheet]')).toHaveJSProperty('open', true);
        await root.locator('[data-fq-close]').click();
        await expect(root.locator('[data-fq-sheet]')).toHaveJSProperty('open', false);
      } else {
        // The whole section fits the screen.
        const box = await root.boundingBox();
        expect(box?.height).toBeLessThanOrEqual(page.viewportSize()!.height);
        await expect(root.locator('[data-fq-pick="16"]')).toHaveAttribute('aria-current', 'true');
        // Back in the third topic the question read there shows again.
        await tabs.nth(2).click();
        await expect(root.locator('[data-fq-panel="15"]')).toBeVisible();
      }
    },
  );

  aesthetikTest(
    'D: the register stays, the answer comes on a sheet',
    async ({ page, isMobile }) => {
      const root = await open(page, 'd');
      const heightBefore = await pageHeight(page);
      const summary = root.locator('[data-fq-row="07"] > summary');
      const sheet = root.locator('[data-fq-sheet]');

      if (isMobile) {
        // Phones: today's list, one answer open, the tapped question stays put.
        await summary.click();
        await expect(root.locator('[data-fq-row="07"]')).toHaveAttribute('open', '');
        await expect(sheet).toHaveJSProperty('open', false);
        const lower = root.locator('[data-fq-row="09"] > summary');
        await lower.scrollIntoViewIfNeeded();
        const before = await top(lower);
        await lower.click();
        await expect(root.locator('[data-fq-row][open]')).toHaveCount(1);
        expect(Math.abs((await top(lower)) - before)).toBeLessThanOrEqual(1);
        return;
      }

      await expect(summary).toHaveAttribute('aria-haspopup', 'dialog');
      await summary.focus();
      await page.keyboard.press('Enter');
      await expect(sheet).toHaveJSProperty('open', true);
      await expect(sheet).toHaveAttribute('aria-labelledby', 'fqd-question-07');
      await expect(sheet.locator('[data-fq-panel="07"]')).toBeVisible();
      // No row opened in its thin column; the page is as high as before.
      await expect(root.locator('[data-fq-row][open]')).toHaveCount(0);
      expect(await pageHeight(page)).toBe(heightBefore);
      // The answer has a wide column.
      const width = await sheet
        .locator('[data-fq-panel="07"] .fq-answer__text')
        .first()
        .evaluate((element) => element.getBoundingClientRect().width);
      expect(width).toBeGreaterThanOrEqual(480);

      await sheet.locator('[data-fq-step="1"]').click();
      await expect(sheet.locator('[data-fq-panel="08"]')).toBeVisible();
      await expect(sheet).toHaveAttribute('aria-labelledby', 'fqd-question-08');
      await page.keyboard.press('Escape');
      await expect(sheet).toHaveJSProperty('open', false);
      await expect(summary).toBeFocused();
    },
  );

  // Round two (Valentin, 2026-12-23: "Entwurf C. Das Blatt mit der Antwort
  // klebt aber oben noch an den Boxen 01 02 03 04 … eher wie ein Notizzettel").
  for (const variant of ['z1', 'z2', 'z3', 'z4']) {
    aesthetikTest(
      `note sheet ${variant}: free of the topic boxes, works like draft C`,
      async ({ page, isMobile }) => {
        const root = await open(page, variant);
        const heightBefore = await pageHeight(page);
        const tabs = root.getByRole('tab');
        await tabs.nth(1).click();
        await root.locator('[data-fq-pick="07"]').click();
        await expect(root.locator('[data-fq-panel="07"]')).toBeVisible();
        await expect(root.locator('[data-fq-panel]:not([hidden])')).toHaveCount(1);
        expect(await pageHeight(page)).toBe(heightBefore);

        if (isMobile) {
          const sheet = root.locator('[data-fq-sheet]');
          await expect(sheet).toHaveJSProperty('open', true);
          await page.keyboard.press('Escape');
          await expect(sheet).toHaveJSProperty('open', false);
          return;
        }
        // The sheet keeps a clear distance from the four boxes.
        const gap = await root.evaluate((section) => {
          const boxes = section.querySelector('[data-fq-tabs]')!.getBoundingClientRect();
          const paper = section.querySelector('.fqn__paper')!.getBoundingClientRect();
          return paper.top - boxes.bottom;
        });
        expect(gap).toBeGreaterThanOrEqual(32);
        // The answer keeps the body type of the site.
        const answer = root.locator('[data-fq-panel="07"] .fq-answer');
        const size = await answer.evaluate((element) => getComputedStyle(element).fontSize);
        expect(size).toBe('19px');
        // The whole section still fits the screen.
        const box = await root.boundingBox();
        expect(box?.height).toBeLessThanOrEqual(page.viewportSize()!.height);
        await root.locator('[data-fq-step="1"]').click();
        await expect(root.locator('[data-fq-panel="08"]')).toBeVisible();
        await expect(root.locator('[data-fq-pick="08"]')).toHaveAttribute('aria-current', 'true');
      },
    );
  }

  aesthetikTest('controls are at least 44px tall', async ({ page }) => {
    await page.goto(PAGE);
    await expect(draft(page, 'd')).toHaveAttribute('data-fq-ready', '');
    const heights = await page
      .locator('.fq-line, .fq-turn, .fq-group, .fq-row__summary, .fq-page__index a')
      .evaluateAll((targets) =>
        targets
          .filter((target) => (target as HTMLElement).offsetParent !== null)
          .map((target) => target.getBoundingClientRect().height),
      );
    expect(heights.length).toBeGreaterThan(40);
    expect(Math.min(...heights)).toBeGreaterThanOrEqual(44);
  });

  aesthetikTest(
    'no accessibility violations, closed and with an open sheet',
    async ({ page, isMobile }) => {
      await page.goto(PAGE);
      await expect(draft(page, 'd')).toHaveAttribute('data-fq-ready', '');
      const closed = await new AxeBuilder({ page }).withTags(AA_TAGS).analyze();
      expect(closed.violations).toEqual([]);

      const opener = isMobile
        ? draft(page, 'a').locator('[data-fq-pick="04"]')
        : draft(page, 'd').locator('[data-fq-row="04"] > summary');
      await opener.click();
      await expect(page.locator('[data-fq-sheet][open]')).toHaveCount(1);
      // The sheet has come in before the contrast is measured.
      await page.waitForTimeout(500);
      const sheet = await new AxeBuilder({ page })
        .withTags(AA_TAGS)
        .include('[data-fq-sheet][open]')
        .analyze();
      expect(sheet.violations).toEqual([]);
    },
  );
});
