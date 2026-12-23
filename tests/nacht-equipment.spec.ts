import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { test, expect } from './fixtures';
import { aesthetikTest } from './aesthetik-fixtures';
import { PROJECT_ROOT, basePath } from '../scripts/serve-dist.mjs';

// Night round, N8 "Equipment und Vernachlässigtes" (docs/aesthetik/nacht/equipment.md;
// src/aesthetik/nacht/equipment/): the equipment in three places, the vessels
// in half section, the tools in the parts list, and five neglected spots of
// the site, each beside today. The page exists only in the aesthetics build
// (dist-aesthetik/).
const PAGE = `${basePath()}aesthetik/nacht/equipment/`;
const PROPOSALS = [
  'N8-01a',
  'N8-01b',
  'N8-01c',
  'N8-02',
  'N8-03',
  'N8-04',
  'N8-05',
  'N8-06',
  'N8-07',
  'N8-08',
];

test.describe('normal build does not know the equipment test page', () => {
  test('no route', async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== 'desktop', 'once is enough');
    expect(existsSync(join(PROJECT_ROOT, 'dist', 'aesthetik'))).toBe(false);
    const response = await page.goto(PAGE);
    expect(response?.status()).toBe(404);
  });
});

aesthetikTest.describe('equipment test page', () => {
  aesthetikTest('shows every proposal, the questions and no sideways scroll', async ({ page }) => {
    await page.goto(PAGE);
    await expect(
      page.getByRole('heading', { level: 1, name: 'Equipment und Vernachlässigtes' }),
    ).toBeVisible();
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/);
    await expect(page.locator('[data-proposal]')).toHaveCount(PROPOSALS.length);
    for (const id of PROPOSALS) {
      await expect(page.locator(`[data-proposal="${id}"]`)).toHaveCount(1);
    }
    // The three places and four of the five neglected spots: a draft at 1280 and at 390.
    for (const id of ['N8-01a', 'N8-01b', 'N8-01c', 'N8-06', 'N8-07', 'N8-08']) {
      const proposal = page.locator(`[data-proposal="${id}"]`);
      await expect(proposal.locator('.board--heute iframe')).toHaveCount(2);
      const drafts = proposal.locator('.board--entwurf [data-board]');
      await expect(drafts).toHaveCount(2);
      await expect(drafts.first()).toHaveAttribute('aria-label', /Entwurf: .+1280/);
      await expect(drafts.last()).toHaveAttribute('aria-label', /Entwurf: .+390/);
    }
    await expect(page.locator('#urteil li')).toHaveCount(3);
    await expect(page.locator('#fragen li')).toHaveCount(11);
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth,
    );
    expect(overflow).toBeLessThanOrEqual(0);
  });

  aesthetikTest('every board is scaled into its window and holds its draft', async ({ page }) => {
    await page.goto(PAGE);
    await expect(page.locator('[data-board]:not([data-fitted])')).toHaveCount(0);
    const fits = await page.locator('[data-board]').evaluateAll((windows) =>
      windows.map((board) => {
        const element = board as HTMLElement;
        const scale = Number(element.style.getPropertyValue('--board-scale'));
        const width = Number(element.style.getPropertyValue('--board-w'));
        const draft = element.querySelector<HTMLElement>('.eqb');
        return {
          scale,
          drawn: width * scale,
          room: element.clientWidth,
          // A draft must not be cut off by its board.
          cut: draft ? draft.scrollHeight - draft.clientHeight : 0,
        };
      }),
    );
    expect(fits.length).toBeGreaterThan(30);
    for (const fit of fits) {
      expect(fit.scale).toBeGreaterThan(0.2);
      expect(fit.scale).toBeLessThanOrEqual(1);
      expect(fit.drawn).toBeLessThanOrEqual(fit.room + 1);
      expect(fit.cut).toBeLessThanOrEqual(0);
    }
  });

  aesthetikTest('the frames show the equipment answer open', async ({ page }) => {
    await page.goto(PAGE);
    const frame = page.locator('[data-proposal="N8-01a"] .board--heute iframe').first();
    await frame.scrollIntoViewIfNeeded();
    const answer = frame
      .contentFrame()
      // The answer shows on the note sheet (lab notebook, Valentin 2026-12-23:
      // "FAQ: Bau Zettel 3 (Laborbuch) mit Entwurf C ein."); its link to the
      // tool wall came out (Valentin, 2026-12-23).
      .locator('#frage-was-brauche-ich-am-anfang:not([hidden]) .lesson-answer');
    await expect(answer).toBeVisible();
  });

  aesthetikTest('the inventory says only what the site already says', async ({ page }) => {
    await page.goto(PAGE);
    const rows = page.locator('[data-proposal="N8-01a"] .inv__rows > li');
    await expect(rows).toHaveCount(8);
    // Valentin's words on a piece are the sentences of "Was brauche ich am Anfang?".
    const answers = readFileSync(join(PROJECT_ROOT, 'src/content/faq/general.md'), 'utf8');
    const words = await rows.locator('.inv__words > span:not(.eqb-pending)').allTextContents();
    expect(words.length).toBe(4);
    for (const sentence of words) expect(answers).toContain(sentence.trim());
    // A piece without words shows the placeholder, never a made-up sentence.
    await expect(rows.locator('.eqb-pending')).toHaveCount(4);
    // The pot is used where the work plans say "Topf" (since Valentin's text
    // pass, 2026-12-22, the focaccia bakes in the pot too).
    const pot = rows.filter({ hasText: 'Topf' }).first();
    await expect(pot.locator('.tag--code')).toHaveText([
      'BR-01',
      'BR-02',
      'BR-03',
      'BR-04',
      'BR-06',
    ]);
  });

  aesthetikTest('four vessels are drawn in half section, at the real size', async ({ page }) => {
    await page.goto(PAGE);
    const row = page.locator('[data-half-row] svg');
    await expect(row).toHaveCount(4);
    await expect(page.locator('[data-half-row] svg[data-half]')).toHaveCount(4);
    // Same frame as the real drawing: 160 × 124 units at 1.25px.
    for (const drawing of await row.all()) {
      await expect(drawing).toHaveAttribute('width', '200');
      await expect(drawing).toHaveAttribute('height', '155');
    }
    // Light dots exist for the drawings on the black plate.
    await expect(page.locator('#n8-dots-light-125')).toHaveCount(1);
  });

  aesthetikTest(
    'the parts list names the tools of its recipe with their steps',
    async ({ page }) => {
      await page.goto(PAGE);
      const wheat = page.locator('[data-parts-after="BR-01"] [data-parts-tools] li');
      await expect(wheat).toHaveCount(3);
      await expect(wheat.first()).toContainText('Gärkorb rund');
      // The basket at shaping (070) and when the loaf is tipped out of it
      // into the pot (090, Valentin's text pass 2026-12-22).
      await expect(wheat.first().locator('.parts-tools__steps')).toHaveText('070 090');
      const toast = page.locator('[data-parts-after="BR-05"] [data-parts-tools] li');
      await expect(toast).toHaveCount(2);
      // Renamed by Valentin, 2026-12-22: "Toastform".
      await expect(toast.first()).toContainText('Toastform');
    },
  );

  aesthetikTest(
    'the print sheet fits A4 and the link previews show their own thing',
    async ({ page }) => {
      await page.goto(PAGE);
      const sheet = page.locator('[data-proposal="N8-04"] .board--entwurf [data-board]');
      await expect(sheet).toHaveAttribute('style', /--board-w: 794; --board-h: 1123/);
      await expect(sheet.locator('.ps__plan li')).toHaveCount(10);
      await expect(page.locator('[data-link-card]')).toHaveCount(3);
      await expect(
        page.locator('[data-link-card="starter"] .board--entwurf .type-plate'),
      ).toHaveCount(1);
      await expect(page.locator('[data-link-card="mehl"] .board--entwurf svg')).toHaveCount(3);
    },
  );
});
