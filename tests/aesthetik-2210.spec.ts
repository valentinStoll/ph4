import AxeBuilder from '@axe-core/playwright';
import { aesthetikTest, expect } from './aesthetik-fixtures';
import { basePath } from '../scripts/serve-dist.mjs';
import { STYLES_A } from '../src/aesthetik/registry-a';

// Aesthetics round, proposal 2210 (docs/aesthetik/25-auswahl.md): per phase
// the first pencil note of the work plan stays open, every later one waits
// behind a small pencil mark. Runs against dist-aesthetik/.
const RECIPES = ['br-01-weizenbrot', 'br-06-focaccia'].map(
  (slug) => `${basePath()}rezepte/${slug}/`,
);
const AA_TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'];
const built = (STYLES_A.find((proposal) => proposal.number === 2210)?.versions ?? []).some(
  (version) => version.id === 'a' && version.built,
);

/** The notes of the shown plan, phase by phase: text, whether it shows, whether its step has a shown mark. */
function planNotes(page: import('@playwright/test').Page) {
  return page.evaluate(() => {
    const table = [...document.querySelectorAll<HTMLElement>('.work-plan__table')].find(
      (candidate) => !candidate.hidden,
    )!;
    return [...table.querySelectorAll('.work-plan__phase-run')].map((run) =>
      [...run.querySelectorAll<HTMLElement>('.work-plan__notes')]
        .map((notes) => {
          const mark = notes.querySelector<HTMLElement>('.ae-note-mark');
          return {
            texts: [...notes.querySelectorAll<HTMLElement>('.work-plan__note')].map((note) =>
              (note.textContent ?? '').replace(/\s+/g, ' ').trim(),
            ),
            // Notes of another amount or flour are `hidden` and count as not there.
            open: [...notes.querySelectorAll<HTMLElement>('.work-plan__note')]
              .filter((note) => note.getClientRects().length > 0)
              .map((note) => note.getBoundingClientRect().width > 40),
            marked: mark ? mark.getClientRects().length > 0 : false,
          };
        })
        .filter((step) => step.open.length > 0),
    );
  });
}

aesthetikTest.describe('2210: fewer open notes in the work plan', () => {
  aesthetikTest.skip(!built, '2210a is not built');

  aesthetikTest(
    '2210a: the first note of a phase is open, the others wait behind a mark',
    async ({ page }, testInfo) => {
      for (const recipe of RECIPES) {
        // `?stil=aus`: the choice of the previous recipe is kept in
        // sessionStorage (AesthetikRuntime) and must not carry over; since
        // Valentin's text pass (2026-12-22) the focaccia has marks too.
        await page.goto(`${recipe}?stil=aus`);
        const before = await planNotes(page);
        expect(before.flat().every((step) => !step.marked && step.open.every(Boolean))).toBe(true);
        await page.goto(`${recipe}?stil=2210a`);
        const after = await planNotes(page);
        // Every note text stands in the document, word for word.
        expect(after.map((run) => run.map((step) => step.texts))).toEqual(
          before.map((run) => run.map((step) => step.texts)),
        );
        for (const run of after) {
          run.forEach((step, index) => {
            expect(step.marked).toBe(index > 0);
            expect(step.open.every((open) => open === (index === 0))).toBe(true);
          });
        }
      }

      // BR-01 has a second note in one phase: its mark opens it at its place.
      await page.goto(`${RECIPES[0]}?stil=2210a`);
      const mark = page.locator('.work-plan__table:not([hidden]) .ae-note-mark').first();
      const summary = mark.locator('summary');
      const note = mark.locator('~ .work-plan__note, ~ * .work-plan__note').first();
      await expect(summary).toContainText('notiz');
      // The new word carries the draft tag.
      await expect(summary.locator('.draft-tag')).toHaveText('entwurf');
      const target = await summary.boundingBox();
      expect(target!.height).toBeGreaterThanOrEqual(44);
      expect(target!.width).toBeGreaterThanOrEqual(44);
      expect((await note.boundingBox())!.width).toBeLessThan(2);
      if (testInfo.project.name.startsWith('mobile')) await summary.tap();
      else {
        await summary.focus();
        await page.keyboard.press('Enter');
      }
      await expect(mark).toHaveAttribute('open', '');
      expect((await note.boundingBox())!.width).toBeGreaterThan(40);
      const { violations } = await new AxeBuilder({ page })
        .include('.work-plan')
        .withTags(AA_TAGS)
        .analyze();
      expect(violations).toEqual([]);
      // The notes of the schedule and of the home page have no mark.
      expect(await page.locator('.ae-note-mark').count()).toBe(
        await page.locator('.work-plan .ae-note-mark').count(),
      );
    },
  );
});
