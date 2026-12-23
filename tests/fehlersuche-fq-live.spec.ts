import AxeBuilder from '@axe-core/playwright';
import type { Page } from '@playwright/test';
import { test, expect } from './fixtures';
import { basePath } from '../scripts/serve-dist.mjs';

// Home "Was ich gelernt habe" as a lab notebook (Valentin, 2026-12-23: "FAQ:
// Bau Zettel 3 (Laborbuch) mit Entwurf C ein. Statt 'gelernt:' steht auf dem
// Zettel die Kategorie der gewählten Frage … Am Handy wäre es cool, wenn man
// das Laborbuch auch ein bisschen erkennt."). It replaces the four-column
// register: the page no longer slides down and the answer has a wide column.
const HOME = basePath();
const AA_TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'];
const TOPICS = ['Erste Schritte', 'Starter', 'Teig & Gare', 'Backen & Aufbewahren'];
const QUESTION_COUNT = 21;
const EARLY = 'frage-mein-starter-ist-zu-frueh-fertig';

/**
 * The questions that show: those of the chosen topic that the filter lets
 * through. By state, not by `:visible`: with reduced motion the global rule
 * gives every property a transition of 0.01ms, so `visibility` of a topic
 * changes one frame after its switch.
 */
const LINES = '.lessons-stack__group:not([data-lessons-off]) li:not([hidden]) .lessons-line';
const lessons = (page: Page) => page.locator('[data-home-section="lessons"]');
const pageHeight = (page: Page) => page.evaluate(() => document.documentElement.scrollHeight);
const scrollY = (page: Page) => page.evaluate(() => Math.round(window.scrollY));

async function open(page: Page, hash = '') {
  await page.goto(`${HOME}${hash}`);
  await page.evaluate(() => document.fonts.ready);
  const section = lessons(page);
  await expect(section).toHaveAttribute('data-lessons-ready', '');
  if (!hash) await section.scrollIntoViewIfNeeded();
  return section;
}

test.describe('home lessons as a lab notebook', () => {
  test('four topics, 21 numbered questions, one answer on the sheet', async ({ page }) => {
    const section = await open(page);
    const tabs = section.getByRole('tab');
    await expect(tabs.locator('.lessons-tab__name')).toHaveText(TOPICS);
    await expect(tabs.locator('.lessons-tab__number')).toHaveText(['01', '02', '03', '04']);
    await expect(tabs.locator('.lessons-tab__count')).toHaveText([
      '4 fragen',
      '5 fragen',
      '6 fragen',
      '6 fragen',
    ]);
    await expect(tabs.nth(0)).toHaveAttribute('aria-selected', 'true');
    await expect(section.getByRole('tabpanel')).toHaveCount(1);

    const numbers = await section.locator('.lessons-line__number').allTextContents();
    expect(numbers).toEqual(
      Array.from({ length: QUESTION_COUNT }, (_, index) => String(index + 1).padStart(2, '0')),
    );
    await expect(section.locator('[data-lessons-panel]')).toHaveCount(QUESTION_COUNT);
    await expect(section.locator('[data-lessons-panel]:not([hidden])')).toHaveCount(1);
    await expect(section.locator(LINES)).toHaveCount(4);
    // The site is live: no draft mark.
    await expect(section.locator('.draft-tag')).toHaveCount(0);
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow).toBeLessThanOrEqual(0);
  });

  test('choosing questions and topics never moves the page', async ({ page, isMobile }) => {
    const section = await open(page);
    const heightBefore = await pageHeight(page);
    const scrollBefore = await scrollY(page);
    const tabs = section.getByRole('tab');

    await tabs.nth(1).click();
    await expect(section.locator(LINES)).toHaveCount(5);
    const pick = section.locator(`[data-lessons-pick="${EARLY}"]`);
    await pick.click();
    await expect(section.locator(`#${EARLY}`)).toBeVisible();
    await expect(section.locator('[data-lessons-panel]:not([hidden])')).toHaveCount(1);
    // Phones: the list ends where the chosen topic ends (night task H, HP S2),
    // so the page below may grow or shrink; what is on screen stays put.
    if (!isMobile) expect(await pageHeight(page)).toBe(heightBefore);
    expect(await scrollY(page)).toBe(scrollBefore);

    const sheet = section.locator('[data-lessons-sheet]');
    if (isMobile) {
      // Phones: the answer stands on a modal sheet; Escape gives the focus back.
      await expect(sheet).toHaveJSProperty('open', true);
      await expect(sheet).toHaveAttribute('aria-labelledby', `${EARLY}-titel`);
      await page.keyboard.press('Escape');
      await expect(sheet).toHaveJSProperty('open', false);
      await expect(pick).toBeFocused();
      expect(await scrollY(page)).toBe(scrollBefore);
      return;
    }
    await expect(sheet).toHaveJSProperty('open', false);
    await expect(pick).toHaveAttribute('aria-current', 'true');
    await expect(section.locator('.lessons-line[aria-current]')).toHaveCount(1);
    // The whole section fits one screen.
    const box = (await section.boundingBox())!;
    const padding = await section.evaluate((element) =>
      parseFloat(getComputedStyle(element).paddingBottom),
    );
    expect(box.height - padding).toBeLessThanOrEqual(page.viewportSize()!.height);
    await tabs.nth(3).click();
    await tabs.nth(0).click();
    expect(await pageHeight(page)).toBe(heightBefore);
    // Back in the second topic the question read there shows again.
    await tabs.nth(1).click();
    await expect(section.locator(`#${EARLY}`)).toBeVisible();
  });

  test('keyboard: arrows through the topics, questions are buttons, arrows turn', async ({
    page,
    isMobile,
  }) => {
    test.skip(isMobile, 'keyboard on wide screens');
    const section = await open(page);
    const tabs = section.getByRole('tab');
    await tabs.nth(0).focus();
    await page.keyboard.press('ArrowRight');
    await page.keyboard.press('ArrowRight');
    await expect(tabs.nth(2)).toBeFocused();
    await expect(tabs.nth(2)).toHaveAttribute('aria-selected', 'true');
    await expect(tabs.nth(0)).toHaveAttribute('tabindex', '-1');
    await page.keyboard.press('End');
    await expect(tabs.nth(3)).toHaveAttribute('aria-selected', 'true');
    await page.keyboard.press('Home');
    await expect(tabs.nth(0)).toHaveAttribute('aria-selected', 'true');

    const lines = section.locator(LINES);
    await lines.nth(3).press('Enter');
    await expect(section.locator('[data-lessons-panel]:not([hidden]) h3')).toHaveText(
      'Was brauche ich am Anfang?',
    );
    // Turning past the last question of a topic takes the topic along.
    const next = section.locator('[data-lessons-step="1"]');
    await next.press('Enter');
    await expect(tabs.nth(1)).toHaveAttribute('aria-selected', 'true');
    await expect(section.locator('.lessons-line[aria-current] .lessons-line__number')).toHaveText(
      '05',
    );
    // First and last question switch an arrow off.
    await tabs.nth(0).click();
    await expect(tabs.nth(0)).toHaveAttribute('aria-selected', 'true');
    await section.locator(LINES).first().click();
    await expect(section.locator('[data-lessons-step="-1"]')).toBeDisabled();
  });

  test('the sheet is a leaf of the lab notebook, free of the topic boxes', async ({
    page,
    isMobile,
  }) => {
    const section = await open(page);
    if (isMobile) {
      // Phones: the margin line and two holes on the sheet from below.
      await section.locator(LINES).first().click();
      const body = section.locator('[data-lessons-sheet-body]');
      await expect(body.locator('.lessons-sheet__hole')).toHaveCount(2);
      const paper = body.locator('.lessons-sheet__paper');
      expect(await paper.evaluate((element) => getComputedStyle(element).maskImage)).toContain(
        'radial-gradient',
      );
      const line = await body.evaluate((element) => getComputedStyle(element, '::after').width);
      expect(line).toBe('1px');
      // The answer keeps a readable column beside the margin.
      const text = (await body.locator('.lesson-answer:visible').boundingBox())!;
      expect(text.width).toBeGreaterThanOrEqual(page.viewportSize()!.width - 70);
      return;
    }
    const gap = await section.evaluate((root) => {
      const boxes = root.querySelector('[data-lessons-tabs]')!.getBoundingClientRect();
      const paper = root.querySelector('.lessons-note__paper')!.getBoundingClientRect();
      return paper.top - boxes.bottom;
    });
    expect(gap).toBeGreaterThanOrEqual(32);
    await expect(section.locator('.lessons-note__hole')).toHaveCount(4);
    // The holes are cut with a mask: nothing of the gradient is painted.
    const paper = section.locator('.lessons-note__paper');
    expect(await paper.evaluate((element) => getComputedStyle(element).maskImage)).toContain(
      'radial-gradient',
    );
    expect(
      await paper.evaluate((element) => getComputedStyle(element).backgroundImage),
    ).not.toContain('radial-gradient');
    // The answer keeps the body type and a wide column.
    const answer = section.locator('.lesson-answer:visible');
    expect(await answer.evaluate((element) => getComputedStyle(element).fontSize)).toBe('19px');
    expect((await answer.boundingBox())!.width).toBeGreaterThanOrEqual(420);
  });

  test('the hand in the margin names the kind of the chosen question', async ({
    page,
    isMobile,
  }) => {
    const section = await open(page);
    const hand = section.locator('[data-lessons-panel]:not([hidden]) .lessons-panel__kind');
    await expect(hand).toHaveText('grundlagen');
    expect(await hand.evaluate((element) => getComputedStyle(element).fontFamily)).toContain(
      'Handschrift',
    );
    await section.getByRole('tab').nth(1).click();
    await section.locator(`[data-lessons-pick="${EARLY}"]`).click();
    await expect(hand).toHaveText('fail');
    await expect(hand).toBeVisible();
    await expect(section).not.toContainText('gelernt:');
    if (isMobile) await page.keyboard.press('Escape');
  });

  test('fixed anchors: topics on their switches, questions on their answers', async ({ page }) => {
    const section = await open(page);
    expect(await section.getByRole('tab').evaluateAll((tabs) => tabs.map((tab) => tab.id))).toEqual(
      ['fragen-erste-schritte', 'fragen-starter', 'fragen-teig-gare', 'fragen-backen-aufbewahren'],
    );
    const ids = await section
      .locator('[data-lessons-panel]')
      .evaluateAll((panels) => panels.map((panel) => panel.id));
    expect(new Set(ids).size).toBe(QUESTION_COUNT);
    for (const id of ids) expect(id).toMatch(/^frage-[a-z0-9-]+$/);
    expect(ids).toContain('frage-woran-erkenne-ich-dass-die-stockgare-fertig-ist');
  });

  test('called with the anchor of a question, the page shows topic and answer', async ({
    page,
    isMobile,
  }) => {
    const section = await open(page, `#${EARLY}`);
    await expect(section.getByRole('tab').nth(1)).toHaveAttribute('aria-selected', 'true');
    await expect(section.locator(`#${EARLY}`)).toBeVisible();
    if (isMobile) {
      await expect(section.locator('[data-lessons-sheet]')).toHaveJSProperty('open', true);
      await page.keyboard.press('Escape');
    } else {
      await expect(section.locator(`#${EARLY}`)).toBeInViewport();
      await expect(section.locator(`[data-lessons-pick="${EARLY}"]`)).toHaveAttribute(
        'aria-current',
        'true',
      );
    }
    // A later hash on the same page: a ticked filter gives way.
    await section.locator('.home-lessons__kind', { hasText: 'tipp' }).click();
    await page.evaluate(() => {
      location.hash = '#frage-der-teig-klebt-am-gaerkorb-fest';
    });
    await expect(section.locator('#frage-der-teig-klebt-am-gaerkorb-fest')).toBeVisible();
    await expect(section.getByRole('tab').nth(2)).toHaveAttribute('aria-selected', 'true');
    await expect(section.locator('.home-lessons__kind-input:checked')).toHaveCount(0);
  });

  test('the starter page leads on to its topic through the page swap', async ({ page }) => {
    await page.goto(`${HOME}starter/`);
    const more = page.locator('.page-questions__more a, a.page-questions__more').first();
    await expect(more).toHaveAttribute('href', `${HOME}#fragen-starter`);
    await more.click();
    await page.waitForURL(`**/#fragen-starter`);
    const section = lessons(page);
    await expect(section.getByRole('tab').nth(1)).toHaveAttribute('aria-selected', 'true');
    await expect(section.locator(LINES)).toHaveCount(5);
    await expect(section.getByRole('tab').nth(1)).toBeInViewport();
  });

  test('the key names the four kinds with their counts and filters the list', async ({
    page,
    isMobile,
  }) => {
    const section = await open(page);
    const key = section.locator('.home-lessons__key');
    await expect(key.locator('.tag')).toHaveText(['grundlagen', 'fail', 'faustregel', 'tipp']);
    await expect(key.locator('.home-lessons__kind-count')).toHaveText(['9', '5', '3', '4']);
    await expect(key.locator('.lessons-mark')).toHaveCount(4);
    for (const kind of await key.locator('.home-lessons__kind').all()) {
      expect((await kind.boundingBox())!.height).toBeGreaterThanOrEqual(44);
    }

    await key.locator('.home-lessons__kind', { hasText: 'fail' }).click();
    const tabs = section.getByRole('tab');
    await expect(tabs.locator('.lessons-tab__count')).toHaveText([
      '0 fragen',
      '1 frage',
      '1 frage',
      '3 fragen',
    ]);
    await expect(tabs.nth(0)).toHaveAttribute('data-lessons-empty', '');
    // The first topic has no such question: the next topic that has one shows.
    await expect(tabs.nth(1)).toHaveAttribute('aria-selected', 'true');
    await expect(section.locator(LINES)).toHaveCount(1);
    await tabs.nth(3).click();
    const visible = section.locator(LINES);
    await expect(visible).toHaveCount(3);
    expect(
      await visible.evaluateAll((lines) => lines.map((line) => line.getAttribute('data-faq-kind'))),
    ).toEqual(['fail', 'fail', 'fail']);
    if (!isMobile) {
      // The answer follows the filter, and the arrows stay inside it.
      await expect(section.locator('[data-lessons-panel]:not([hidden])')).toHaveAttribute(
        'data-faq-kind',
        'fail',
      );
      await section.locator('[data-lessons-step="-1"]').click();
      await expect(section.locator('[data-lessons-panel]:not([hidden])')).toHaveAttribute(
        'data-faq-kind',
        'fail',
      );
      await expect(tabs.nth(2)).toHaveAttribute('aria-selected', 'true');
    }
    // Two kinds: both show. No tick: everything.
    await key.locator('.home-lessons__kind', { hasText: 'tipp' }).click();
    await expect(tabs.locator('.lessons-tab__count').first()).toHaveText('1 frage');
    await key.locator('.home-lessons__kind', { hasText: 'fail' }).click();
    await key.locator('.home-lessons__kind', { hasText: 'tipp' }).click();
    await expect(tabs.locator('.lessons-tab__count').first()).toHaveText('4 fragen');
    await expect(section.locator('[data-lessons-empty]')).toHaveCount(0);
  });

  test('answers keep their links, page links and the equipment drawings', async ({
    page,
    isMobile,
  }) => {
    const section = await open(page);
    // Starter question: the link to its page, by code and name.
    const early = section.locator(`#${EARLY}`);
    await expect(early.locator('.lesson-answer__page')).toHaveAttribute('href', `${HOME}starter/`);
    await expect(early.locator('.lesson-answer__page .tag--code')).toHaveText('ST-00');
    // A question that belongs to every recipe has none.
    await expect(
      section.locator('#frage-der-teig-klebt-am-gaerkorb-fest .lesson-answer__page'),
    ).toHaveCount(0);
    // The link inside the fluffier-bread answer leads to the flour page.
    const flour = section.locator('#frage-wie-wird-das-brot-fluffiger .lesson-answer__text a');
    await expect(flour).toHaveAttribute('href', `${HOME}mehl/`);

    await section.locator(LINES).nth(3).click();
    const equipment = section.locator('#frage-was-brauche-ich-am-anfang');
    await expect(equipment).toBeVisible();
    expect(await equipment.locator('[data-section-figure] svg').count()).toBeGreaterThanOrEqual(4);
    await expect(equipment.locator('a[href$="#equipment"]')).toHaveCount(0);
    if (isMobile) {
      await page.keyboard.press('Escape');
    } else {
      // The long answer scrolls inside the sheet and takes keyboard focus.
      await expect(equipment.locator('[data-lessons-scroll]')).toHaveAttribute('tabindex', '0');
    }
  });

  test('controls are at least 44px tall', async ({ page }) => {
    const section = await open(page);
    const heights = await section
      .locator('.lessons-tab, .lessons-line, .lessons-turn, .home-lessons__kind')
      .evaluateAll((targets) =>
        targets
          .filter((target) => (target as HTMLElement).offsetParent !== null)
          .map((target) => target.getBoundingClientRect().height),
      );
    expect(heights.length).toBeGreaterThanOrEqual(12);
    expect(Math.min(...heights)).toBeGreaterThanOrEqual(44);
  });

  test('print: every answer stands on the page', async ({ page }) => {
    const section = await open(page);
    await page.emulateMedia({ media: 'print' });
    await expect(section.locator('[data-lessons-panel]:visible')).toHaveCount(QUESTION_COUNT);
    await expect(section.locator('.lessons-tabs')).toBeHidden();
    await expect(section.locator('.lessons-panels__foot')).toBeHidden();
  });

  test('no accessibility violations, closed and with the phone sheet open', async ({
    page,
    isMobile,
  }) => {
    const section = await open(page);
    const closed = await new AxeBuilder({ page })
      .withTags(AA_TAGS)
      .include('[data-home-section="lessons"]')
      .analyze();
    expect(closed.violations).toEqual([]);
    if (!isMobile) return;
    await section.locator(LINES).first().click();
    await expect(section.locator('[data-lessons-sheet][open]')).toHaveCount(1);
    // The sheet has come in before the contrast is measured.
    await page.waitForTimeout(500);
    const sheet = await new AxeBuilder({ page })
      .withTags(AA_TAGS)
      .include('[data-lessons-sheet][open]')
      .analyze();
    expect(sheet.violations).toEqual([]);
  });
});

test.describe('home lessons without JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('every answer is readable, with number, topic, kind and question', async ({ page }) => {
    await page.goto(HOME);
    const section = lessons(page);
    await expect(section.locator('[data-lessons-panel]:visible')).toHaveCount(QUESTION_COUNT);
    await expect(section.locator('.lessons-tabs')).toBeHidden();
    const last = section.locator('[data-lessons-panel]').last();
    await expect(last.locator('h3')).toBeVisible();
    await expect(last.locator('.lessons-panel__kind')).toBeVisible();
    await expect(last.locator('.lesson-answer')).toBeVisible();
  });
});
