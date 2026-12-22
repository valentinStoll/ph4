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

aesthetikTest(
  'without ?stil= the size jump of 2402b stands (the site)',
  async ({ page }, testInfo) => {
    await page.goto(HOME);
    const today = await lessons(page);
    const phone = testInfo.project.name.startsWith('mobile') ? 1 : 0;
    // Register entry view (N4-06, Valentin 2026-12-22: "N4-06 … umsetzen";
    // SPEC §4.6): the topic's name is Display 30px (phones 28px) beside its
    // stencil number, which now carries the jump (112px, phones 56px).
    expect(today.topic).toBe([30, 28][phone]);
    const number = await page
      .locator('.home-lessons__topic-number')
      .first()
      .evaluate((element) => parseFloat(getComputedStyle(element).fontSize));
    expect(number).toBe([112, 56][phone]);
    expect(number).toBeGreaterThan(today.heading);
    expect(today.question).toBe(SIZES.b.question[phone]);
    expect(today.questionFamily).toContain('Big Shoulders');
  },
);

for (const version of builtVersions(2402)) {
  aesthetikTest.describe(`?stil=2402${version}`, () => {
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
