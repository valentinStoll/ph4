import type { Page } from '@playwright/test';
import { aesthetikTest, expect } from './aesthetik-fixtures';
import { HOME, builtVersions, expectAxeClean, sidewaysOverflow } from './aesthetik-b-helpers';

// Aesthetics round, builder 27: type proposal 2, size jump
// (`?stil=2402c`, src/aesthetik/2402-size-jump/), at "Was ich gelernt habe".
// Version b is the site since the takeover (2026-12-21).
const SIZES: Record<string, { topic: [number, number]; question: [number, number] }> = {
  // [desktop, phone]
  b: { topic: [96, 48], question: [24, 20] },
  c: { topic: [136, 64], question: [20, 20] },
};

const lessons = (page: Page) =>
  page.evaluate(() => {
    const section = document.querySelector('.home-lessons')!;
    const topics = [...section.querySelectorAll<HTMLElement>('.home-lessons__topic-heading')];
    const question = section.querySelector<HTMLElement>('.faq-item__question')!;
    const summaries = [...section.querySelectorAll<HTMLElement>('.faq-item__summary')];
    const style = getComputedStyle(question);
    return {
      topic: parseFloat(getComputedStyle(topics[0]).fontSize),
      heading: parseFloat(getComputedStyle(section.querySelector('h2')!).fontSize),
      question: parseFloat(style.fontSize),
      questionFamily: style.fontFamily,
      questionWeight: style.fontWeight,
      questionCase: style.textTransform,
      lowestRow: Math.min(...summaries.map((summary) => summary.getBoundingClientRect().height)),
      // A topic never reaches past the column.
      topicsFit: topics.every((topic) => topic.scrollWidth <= topic.clientWidth),
    };
  });

// Lab notebook (Valentin 2026-12-23: "FAQ: Bau Zettel 3 (Laborbuch) mit Entwurf
// C ein."): the register with its topic headings is gone. On the site the jump
// is the stencil number of the question on the note sheet (112px) over the
// section heading; the topics are tabs (Display 30px, phones 20px) and the
// questions lines (24px, phones 22px).
aesthetikTest(
  'without ?stil= the size jump stands on the note sheet (the site)',
  async ({ page }, testInfo) => {
    await page.goto(HOME);
    const phone = testInfo.project.name.startsWith('mobile') ? 1 : 0;
    const today = await page.evaluate(() => {
      const section = document.querySelector('.home-lessons')!;
      const style = (selector: string) => getComputedStyle(section.querySelector(selector)!);
      return {
        topic: parseFloat(style('.lessons-tab__name').fontSize),
        number: parseFloat(style('.lessons-panel__number').fontSize),
        heading: parseFloat(style('h2').fontSize),
        question: parseFloat(style('.lessons-line__question').fontSize),
        questionFamily: style('.lessons-line__question').fontFamily,
      };
    });
    expect(today.topic).toBe([30, 20][phone]);
    expect(today.number).toBe(112);
    expect(today.number).toBeGreaterThan(today.heading);
    expect(today.question).toBe([24, 22][phone]);
    expect(today.questionFamily).toContain('Big Shoulders');
  },
);

// The versions of 2402 restyle the topic headings and the folds of the old
// register (src/aesthetik/2402-size-jump/). With the lab notebook they have
// nothing left to style, so their checks are skipped until the test variant
// is taken out with the aesthetics round.
for (const version of builtVersions(2402)) {
  aesthetikTest.describe.skip(`?stil=2402${version}`, () => {
    aesthetikTest('topics are large, questions small', async ({ page }, testInfo) => {
      await page.goto(`${HOME}?stil=2402${version}`);
      const phone = testInfo.project.name.startsWith('mobile') ? 1 : 0;
      const now = await lessons(page);
      expect(now.topic).toBe(SIZES[version].topic[phone]);
      expect(now.question).toBe(SIZES[version].question[phone]);
      // The topic is larger than the heading of the section.
      expect(now.topic).toBeGreaterThan(now.heading);
      expect(now.topicsFit).toBe(true);
      expect(await sidewaysOverflow(page)).toBe(0);
      if (version === 'c') {
        expect(now.questionFamily).toContain('Schibsted');
        expect(now.questionWeight).toBe('500');
        expect(now.questionCase).toBe('none');
      } else {
        expect(now.questionFamily).toContain('Big Shoulders');
      }
    });

    aesthetikTest('questions stay folds that open, with a full touch target', async ({ page }) => {
      await page.goto(`${HOME}?stil=2402${version}&aesthetik-panel=aus`);
      const now = await lessons(page);
      expect(now.lowestRow).toBeGreaterThanOrEqual(44);
      const first = page.locator('.home-lessons .faq-item').first();
      await first.locator('summary').click();
      await expect(first).toHaveAttribute('open', '');
      await first.locator('summary').focus();
      await page.keyboard.press('Enter');
      await expect(first).not.toHaveAttribute('open', '');
    });

    aesthetikTest('axe finds nothing', async ({ page }) => {
      await page.goto(`${HOME}?stil=2402${version}&aesthetik-panel=aus`);
      await expectAxeClean(page);
    });
  });
}
