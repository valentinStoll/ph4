import AxeBuilder from '@axe-core/playwright';
import type { Page } from '@playwright/test';
import { test, expect } from './fixtures';
import { basePath } from '../scripts/serve-dist.mjs';

// Home "Was ich gelernt habe" as an open lab notebook (Valentin, 2026-12-23:
// "FAQ: Bau Entwurf B ein (aufgeschlagenes Buch)": the squares before the
// questions go, the numbers stay, the register tabs get smaller, the kind
// stays on the sheet). Left page the questions of the topic, right page the
// answer; nothing scrolls inside the book. Phones turn from the questions to
// the answer, in the page (no dialog).
const HOME = basePath();
const AA_TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'];
const TOPICS = ['Erste Schritte', 'Starter', 'Teig & Gare', 'Backen & Aufbewahren'];
const QUESTION_COUNT = 21;
const EARLY = 'frage-mein-starter-ist-zu-frueh-fertig';
/** The one answer with drawings: far longer than the others, the book grows for it. */
const EQUIPMENT = 'frage-was-brauche-ich-am-anfang';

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
    // Only the names: no numbers in the tabs, no counts, no squares of the kinds.
    await expect(section.locator('.lessons-tab__number, .lessons-tab__count')).toHaveCount(0);
    await expect(section.locator('.lessons-mark, .home-lessons__kind-count')).toHaveCount(0);
    await expect(section).not.toContainText(/\d+ fragen?\b/);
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
    await expect(section.locator('[data-lessons-panel]:visible')).toHaveCount(1);
    // No dialog any more: the answer stands in the page.
    await expect(section.locator('dialog')).toHaveCount(0);

    if (isMobile) {
      // Phones: the book turns from the questions to the answer. The bar on
      // top takes the focus; Escape turns back and gives it to the question.
      await expect(section).toHaveAttribute('data-lessons-reading', '');
      await expect(section.locator('.lessons-stack')).toBeHidden();
      const back = section.locator('[data-lessons-back]');
      await expect(back).toBeFocused();
      await expect(back).toHaveText(/Zurück zu\s*Starter/);
      expect(await scrollY(page)).toBe(scrollBefore);
      await page.keyboard.press('Escape');
      await expect(section).not.toHaveAttribute('data-lessons-reading', '');
      await expect(pick).toBeFocused();
      await expect(section.locator('.lessons-note')).toBeHidden();
      // The bar turns back too, and so does a register tab.
      await pick.click();
      await back.click();
      await expect(pick).toBeFocused();
      await pick.click();
      await tabs.nth(2).click();
      await expect(section).not.toHaveAttribute('data-lessons-reading', '');
      await expect(section.locator(LINES)).toHaveCount(6);
      return;
    }
    expect(await pageHeight(page)).toBe(heightBefore);
    expect(await scrollY(page)).toBe(scrollBefore);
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

  test('no answer scrolls inside the book, none leaves it or runs into another part', async ({
    page,
    isMobile,
  }) => {
    test.slow();
    const section = await open(page);
    const ids = await section
      .locator('[data-lessons-panel]')
      .evaluateAll((panels) => panels.map((panel) => panel.id));
    const heights = new Set<number>();
    for (const id of ids) {
      await page.evaluate((anchor) => {
        history.replaceState(null, '', location.pathname);
        location.hash = `#${anchor}`;
      }, id);
      await expect(section.locator(`#${id}`), id).toBeVisible();
      const result = await section.evaluate((root, anchor) => {
        const problems: string[] = [];
        const panel = document.getElementById(anchor)!;
        const bookElement = root.querySelector<HTMLElement>('.lessons-book')!;
        for (const element of [bookElement, ...bookElement.querySelectorAll<HTMLElement>('*')]) {
          const style = getComputedStyle(element);
          if (style.visibility === 'hidden' || element.clientHeight <= 2) continue;
          if (
            /auto|scroll/.test(style.overflowY) &&
            element.scrollHeight > element.clientHeight + 1
          ) {
            problems.push(`scrolls: ${element.className}`);
          }
          if (style.overflowX !== 'visible' && element.scrollWidth > element.clientWidth + 1) {
            problems.push(`clipped: ${element.className}`);
          }
        }
        const rect = (selector: string, scope: ParentNode = panel) =>
          scope.querySelector(selector)!.getBoundingClientRect();
        const book = rect('.lessons-book', root);
        for (const part of panel.querySelectorAll('h3, h4, p, a, svg')) {
          const box = part.getBoundingClientRect();
          if (box.width === 0) continue;
          if (box.left < book.left - 1 || box.right > book.right + 1 || box.bottom > book.bottom) {
            problems.push(`outside the book: ${part.className || part.tagName}`);
          }
        }
        const kind = rect('.lessons-panel__kind');
        const place = rect('.lessons-panel__place');
        if (kind.right > place.left && kind.bottom > place.top && place.bottom > kind.top) {
          problems.push('kind runs into topic and position');
        }
        if (kind.bottom > rect('.lessons-panel__question').top + 6) {
          problems.push('kind runs into the question');
        }
        if (rect('.lesson-answer').bottom > rect('.lessons-pager', root).top + 1) {
          problems.push('answer runs into the turn buttons');
        }
        const sideways =
          document.documentElement.scrollWidth - document.documentElement.clientWidth;
        if (sideways > 0) problems.push(`page scrolls sideways by ${sideways}px`);
        return { problems, book: Math.round(book.height) };
      }, id);
      expect(result.problems, id).toEqual([]);
      if (id !== EQUIPMENT) heights.add(result.book);
    }
    // Wide screens: the book keeps one height for all answers but the long one.
    if (!isMobile) expect([...heights]).toHaveLength(1);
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

  test('the book: register tabs on its edge, two pages, holes and margin line at the fold', async ({
    page,
    isMobile,
  }) => {
    const section = await open(page);
    const paper = section.locator('.lessons-book__paper');
    // Cast iron once: the chosen tab. The chosen question is no black field.
    const iron = await section.evaluate(
      (root) =>
        [...root.querySelectorAll<HTMLElement>('*')].filter((element) =>
          getComputedStyle(element).backgroundImage.includes('iron'),
        ).length,
    );
    expect(iron).toBe(1);
    expect(
      await section
        .locator('[role="tab"][aria-selected="true"] .lessons-tab__name')
        .evaluate((element) => getComputedStyle(element).backgroundImage),
    ).toContain('iron');
    if (isMobile) {
      // Phones: the margin line and two holes on the answer page.
      await section.locator(LINES).first().click();
      await expect(section.locator('.lessons-note__hole:visible')).toHaveCount(2);
      expect(await paper.evaluate((element) => getComputedStyle(element).maskImage)).toContain(
        'radial-gradient',
      );
      const line = (await section.locator('.lessons-note__line').boundingBox())!;
      expect(line.width).toBe(1);
      // The answer keeps a readable column beside the margin.
      const text = (await section.locator('.lesson-answer:visible').boundingBox())!;
      expect(text.width).toBeGreaterThanOrEqual(page.viewportSize()!.width - 110);
      return;
    }
    const layout = await section.evaluate((root) => {
      const rect = (selector: string) => root.querySelector(selector)!.getBoundingClientRect();
      const names = [...root.querySelectorAll('.lessons-tab__name')].map((name) =>
        name.getBoundingClientRect(),
      );
      return {
        tabsBottom: Math.max(...names.map((name) => name.bottom)),
        tabHeight: Math.max(...names.map((name) => name.height)),
        paperTop: rect('.lessons-book__paper').top,
        firstLineTop: rect('.lessons-stack__group:not([data-lessons-off]) .lessons-line').top,
        stackRight: rect('.lessons-stack').right,
        noteLeft: rect('.lessons-note').left,
        noteWidth: rect('.lessons-note').width,
        stackWidth: rect('.lessons-stack').width,
      };
    });
    // The small tabs stand on the top edge of the book …
    expect(Math.abs(layout.tabsBottom - layout.paperTop - 2)).toBeLessThanOrEqual(1);
    expect(layout.tabHeight).toBeLessThanOrEqual(34);
    // … and the questions keep clear of them, inside the page.
    expect(layout.firstLineTop - layout.tabsBottom).toBeGreaterThanOrEqual(16);
    // Left the questions, right the wider answer page.
    expect(layout.stackRight).toBeLessThanOrEqual(layout.noteLeft + 1);
    expect(layout.noteWidth).toBeGreaterThan(layout.stackWidth);
    await expect(section.locator('.lessons-note__hole')).toHaveCount(4);
    // The holes are cut with a mask: nothing of the gradient is painted.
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
    // Position in the full list; the topic beside it where the page is wide.
    const answer = section.locator('[data-lessons-panel]:not([hidden])');
    await expect(answer.locator('.lessons-panel__count')).toHaveText('07 / 21');
    await expect(answer.locator('.lessons-panel__number')).toHaveCount(0);
    if (!isMobile) await expect(answer.locator('.lessons-panel__topic')).toHaveText('Starter');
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
    await expect(section.locator(`#${EARLY}`)).toBeInViewport();
    await expect(section.locator(`#${EARLY} h3`)).toHaveText('Mein Starter ist zu früh fertig.');
    if (isMobile) {
      await expect(section).toHaveAttribute('data-lessons-reading', '');
      await page.keyboard.press('Escape');
    } else {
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
    await expect(section.locator('#frage-der-teig-klebt-am-gaerkorb-fest')).toBeInViewport();
    await expect(section.getByRole('tab').nth(2)).toHaveAttribute('aria-selected', 'true');
    await expect(section.locator('.home-lessons__kind-input:checked')).toHaveCount(0);
  });

  test('every question anchor lands on its own answer', async ({ page }) => {
    test.slow();
    const section = await open(page);
    const targets = await section.locator('[data-lessons-panel]').evaluateAll((panels) =>
      panels.map((panel) => ({
        id: panel.id,
        question: panel.querySelector('h3')!.textContent!.trim(),
      })),
    );
    expect(targets).toHaveLength(QUESTION_COUNT);
    for (const { id, question } of targets) {
      // A fresh load with the anchor, as a link from another page arrives.
      await page.goto(`${HOME}#${id}`);
      await expect(section).toHaveAttribute('data-lessons-ready', '');
      const shown = section.locator('[data-lessons-panel]:visible');
      await expect(shown, id).toHaveCount(1);
      await expect(shown, id).toHaveAttribute('id', id);
      await expect(shown.locator('h3'), id).toHaveText(question);
      await expect(shown.locator('h3'), id).toBeInViewport();
    }
  });

  test('the links from the other pages land in the section', async ({ page }) => {
    // Recipe pages: "Noch Fragen? →" leads to the heading, through the page swap.
    await page.goto(`${HOME}rezepte/br-01-weizenbrot/`);
    const more = page.locator('.lessons-link:visible');
    await expect(more).toHaveAttribute('href', `${HOME}#gelernt`);
    await more.click();
    await page.waitForURL('**/#gelernt');
    const section = lessons(page);
    await expect(section).toHaveAttribute('data-lessons-ready', '');
    await expect(section.locator('#gelernt')).toBeInViewport();
    await expect(section.getByRole('tab').nth(0)).toHaveAttribute('aria-selected', 'true');
    // The anchor of a topic still opens its tab.
    await page.goto(`${HOME}#fragen-starter`);
    await expect(section.getByRole('tab').nth(1)).toHaveAttribute('aria-selected', 'true');
    await expect(section.locator(LINES)).toHaveCount(5);
    await expect(section.getByRole('tab').nth(1)).toBeInViewport();
  });

  // Browser report B1 (viewport-fit=cover): the answer stands in the page, so
  // it follows --page-margin and keeps clear of the notch; the hand-written
  // kind stays above the question and the answer.
  test('lying phone: the answer keeps clear of the notch, the kind of the text', async ({
    page,
    context,
    isMobile,
  }) => {
    test.skip(!isMobile, 'touch phones only');
    await page.setViewportSize({ width: 852, height: 393 });
    const cdp = await context.newCDPSession(page);
    await cdp.send('Emulation.setSafeAreaInsetsOverride', {
      insets: { top: 0, left: 59, right: 59, bottom: 21 },
    });
    for (const anchor of [EARLY, EQUIPMENT]) {
      await page.goto(`${HOME}#${anchor}`);
      const section = lessons(page);
      await expect(section).toHaveAttribute('data-lessons-ready', '');
      const boxes = await section.evaluate((root, id) => {
        const box = (selector: string, scope: ParentNode = root) =>
          scope.querySelector(selector)!.getBoundingClientRect();
        const answer = root.ownerDocument.getElementById(id)!;
        return {
          book: box('.lessons-book'),
          kind: box('.lessons-panel__kind', answer),
          question: box('.lessons-panel__question', answer),
          body: box('.lessons-panel__body', answer),
          width: window.innerWidth,
        };
      }, anchor);
      expect(boxes.book.left, anchor).toBeGreaterThanOrEqual(59);
      expect(boxes.book.right, anchor).toBeLessThanOrEqual(boxes.width - 59);
      expect(boxes.kind.bottom, anchor).toBeLessThanOrEqual(boxes.question.top + 6);
      expect(boxes.question.bottom, anchor).toBeLessThanOrEqual(boxes.body.top + 1);
    }
  });

  test('the starter page has no question list and no link into the questions', async ({ page }) => {
    // Valentin, 2026-12-23: "Der FAQ-Teil mit den Fragen unten kommt ganz weg."
    await page.goto(`${HOME}starter/`);
    await expect(page.locator('#fragen-zur-seite, [data-page-questions], .faq-item')).toHaveCount(
      0,
    );
    await expect(page.locator('.lessons-link')).toHaveCount(0);
    await expect(page.locator('a[href*="#frage"]')).toHaveCount(0);
    await expect(page.locator('main')).not.toContainText('Was ich gelernt habe');
    // No page points to the list that is gone.
    for (const path of ['', 'rezepte/br-01-weizenbrot/', 'mehl/']) {
      await page.goto(`${HOME}${path}`);
      await expect(page.locator('a[href*="fragen-zur-seite"]'), path).toHaveCount(0);
    }
  });

  test('the key names the four kinds as labels and filters the list', async ({
    page,
    isMobile,
  }) => {
    const section = await open(page);
    const key = section.locator('.home-lessons__key');
    await expect(key.locator('.tag')).toHaveText(['grundlagen', 'fail', 'faustregel', 'tipp']);
    // Only the label: no tick box, no square, no count.
    expect(
      await key
        .locator('.home-lessons__kind')
        .evaluateAll((kinds) => kinds.map((kind) => kind.textContent!.trim())),
    ).toEqual(['grundlagen', 'fail', 'faustregel', 'tipp']);
    await expect(key.locator('.home-lessons__kind-box, .lessons-mark')).toHaveCount(0);
    for (const kind of await key.locator('.home-lessons__kind').all()) {
      expect((await kind.boundingBox())!.height).toBeGreaterThanOrEqual(44);
    }

    await key.locator('.home-lessons__kind', { hasText: 'fail' }).click();
    const tabs = section.getByRole('tab');
    // The ticked kind is underlined, the others step back.
    const failKind = key.locator('.home-lessons__kind', { hasText: 'fail' });
    expect(await failKind.evaluate((kind) => getComputedStyle(kind, '::after').height)).toBe('2px');
    await expect(key.locator('.home-lessons__kind', { hasText: 'tipp' }).locator('.tag')).toHaveCSS(
      'opacity',
      '0.4',
    );
    await expect(tabs.nth(0)).toHaveAttribute('data-lessons-empty', '');
    await expect(tabs.nth(0)).toHaveAttribute('aria-disabled', 'true');
    await expect(section.locator('[role="tab"][data-lessons-empty]')).toHaveCount(1);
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
    await expect(section.locator('[data-lessons-empty]')).toHaveCount(0);
    await tabs.nth(0).click();
    await expect(section.locator(LINES)).toHaveCount(1);
    await key.locator('.home-lessons__kind', { hasText: 'fail' }).click();
    await key.locator('.home-lessons__kind', { hasText: 'tipp' }).click();
    await expect(section.locator(LINES)).toHaveCount(4);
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
    // The long answer stands in full: nothing in the book scrolls or takes the focus for it.
    await expect(
      section.locator('[data-lessons-scroll], .lessons-book [tabindex="0"]'),
    ).toHaveCount(0);
    if (isMobile) await page.keyboard.press('Escape');
  });

  test('controls are at least 44px tall', async ({ page }) => {
    const section = await open(page);
    const heights = await section
      .locator('.lessons-tab, .lessons-line, .lessons-turn, .lessons-back, .home-lessons__kind')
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
    await expect(section.locator('.lessons-pager')).toBeHidden();
  });

  test('no accessibility violations, also with the answer page open on a phone', async ({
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
    await expect(section).toHaveAttribute('data-lessons-reading', '');
    const reading = await new AxeBuilder({ page })
      .withTags(AA_TAGS)
      .include('[data-home-section="lessons"]')
      .analyze();
    expect(reading.violations).toEqual([]);
  });
});

test.describe('home lessons without JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('every answer is readable, with kind, topic, position and question', async ({ page }) => {
    await page.goto(HOME);
    const section = lessons(page);
    await expect(section.locator('[data-lessons-panel]:visible')).toHaveCount(QUESTION_COUNT);
    await expect(section.locator('.lessons-tabs')).toBeHidden();
    const last = section.locator('[data-lessons-panel]').last();
    await expect(last.locator('h3')).toBeVisible();
    await expect(last.locator('.lessons-panel__kind')).toBeVisible();
    await expect(last.locator('.lessons-panel__topic')).toHaveText('Backen & Aufbewahren');
    await expect(last.locator('.lessons-panel__count')).toHaveText('21 / 21');
    await expect(last.locator('.lesson-answer')).toBeVisible();
  });
});
