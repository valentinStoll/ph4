import AxeBuilder from '@axe-core/playwright';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { test, expect } from './fixtures';
import { aesthetikTest } from './aesthetik-fixtures';
import { PROJECT_ROOT, basePath } from '../scripts/serve-dist.mjs';

// Authenticity test page /aesthetik/echtheit/ (docs/aesthetik/31-echtheit.md,
// src/aesthetik/echtheit/): before/after pairs of every proposal and the six
// sheets. It exists only in the aesthetics build (dist-aesthetik/); the normal
// build (dist/) must not know it.
const HOME = basePath();
const PAGE = `${HOME}aesthetik/echtheit/`;
const AA_TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'];
/** Stable ids Valentin refers to: one pair per proposal (7 and 9 have several places). */
const PAIRS = [
  'E1',
  'E2',
  'E3',
  'E4',
  'E5',
  'E6',
  'E7a',
  'E7b',
  'E7c',
  'E8',
  'E9a',
  'E9b',
  'E9c',
  'E9d',
  'E10',
];
/** Pairs with two versions of "nachher". */
const TWO_VERSIONS = ['E3', 'E5', 'E6'];
const SHEETS = ['B1', 'B2', 'B3', 'B4', 'B5', 'B6'];

test.describe('normal build does not know the authenticity test page', () => {
  test('no route, no file and no trace in the gallery-less build', async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== 'desktop', 'file check, once is enough');
    const dist = join(PROJECT_ROOT, 'dist');
    expect(existsSync(join(dist, 'aesthetik'))).toBe(false);
    expect(readFileSync(join(dist, 'index.html'), 'utf8')).not.toMatch(/echtheit|echt-/);
    const response = await page.goto(PAGE);
    expect(response?.status()).toBe(404);
  });
});

aesthetikTest.describe('authenticity test page', () => {
  aesthetikTest('the gallery links to it and it is not indexed', async ({ page }) => {
    await page.goto(`${HOME}aesthetik/`);
    await page.locator('[data-echtheit-link]').click();
    await expect(page).toHaveURL(new RegExp(`${PAGE}$`));
    await expect(page.getByRole('heading', { level: 1, name: 'Echtheit' })).toBeVisible();
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/);
  });

  aesthetikTest('every pair and every sheet is there, each with both sides', async ({ page }) => {
    await page.goto(PAGE);
    const found = await page.evaluate(() => {
      const describe = (section: HTMLElement) => {
        const sides = [...section.querySelectorAll<HTMLElement>('[data-echt-side]')];
        const filled = (side: HTMLElement) => {
          const stage = side.querySelector<HTMLElement>('.echt-pair__stage');
          const box = stage?.getBoundingClientRect();
          return Boolean(box && box.width > 40 && box.height > 40 && stage?.children.length);
        };
        return {
          id: section.dataset.echtPair ?? section.dataset.echtSheet,
          anchor: section.id,
          heading: section.querySelector('h3')?.textContent?.trim() ?? '',
          labelled: section.getAttribute('aria-labelledby') === section.querySelector('h3')?.id,
          before: sides.filter((side) => side.dataset.echtSide === 'vorher').every(filled),
          beforeCount: sides.filter((side) => side.dataset.echtSide === 'vorher').length,
          after: sides
            .filter((side) => side.dataset.echtSide === 'nachher')
            .map((side) => ({ version: side.dataset.echtVersion, filled: filled(side) })),
          caption: (section.querySelector('.echt-pair__caption')?.textContent ?? '').trim().length,
          draft: section.querySelectorAll('.echt-pair__caption .draft-tag').length,
        };
      };
      return {
        pairs: [...document.querySelectorAll<HTMLElement>('[data-echt-pair]')].map(describe),
        sheets: [...document.querySelectorAll<HTMLElement>('[data-echt-sheet]')].map(describe),
      };
    });
    expect(found.pairs.map((pair) => pair.id)).toEqual(PAIRS);
    expect(found.sheets.map((sheet) => sheet.id)).toEqual(SHEETS);
    for (const entry of [...found.pairs, ...found.sheets]) {
      expect(entry.anchor, entry.id).toBe(entry.id?.toLowerCase());
      expect(entry.heading.length, entry.id).toBeGreaterThan(3);
      expect(entry.labelled, entry.id).toBe(true);
      expect(entry.beforeCount, entry.id).toBe(1);
      expect(entry.before, entry.id).toBe(true);
      expect(entry.after.length, entry.id).toBeGreaterThan(0);
      expect(
        entry.after.every((side) => side.filled),
        entry.id,
      ).toBe(true);
      // The caption says what changed and why, and is marked as a draft.
      expect(entry.caption, entry.id).toBeGreaterThan(60);
      expect(entry.draft, entry.id).toBe(1);
    }
    for (const pair of found.pairs) {
      const versions = pair.after.map((side) => side.version);
      expect(versions, pair.id).toEqual(
        TWO_VERSIONS.includes(pair.id ?? '') ? [`${pair.id}a`, `${pair.id}b`] : [pair.id],
      );
    }
    // The index on top reaches every pair and sheet.
    const targets = await page
      .locator('.echtheit__index a')
      .evaluateAll((links) => links.map((link) => link.getAttribute('href')));
    expect(targets).toEqual([...PAIRS, ...SHEETS].map((id) => `#${id.toLowerCase()}`));
  });

  aesthetikTest(
    '"heute" is the real component, "nachher" keeps what must stay',
    async ({ page }) => {
      await page.goto(PAGE);
      const facts = await page.evaluate(() => {
        const side = (id: string, which: string, version?: string) =>
          document.querySelector<HTMLElement>(
            `#${id} [data-echt-side="${which}"]${version ? `[data-echt-version="${version}"]` : ''}`,
          )!;
        const paths = (root: Element, selector: string) =>
          [...root.querySelectorAll(selector)].map((path) => path.getAttribute('d'));
        const text = (root: Element, selector: string) =>
          [...root.querySelectorAll(selector)].map((node) => node.textContent?.trim());
        return {
          // E3: the site's tag before; after, the same Schriftfeld in a tag of paper.
          tagBefore: side('e3', 'vorher').querySelectorAll('.object-tag--hanging').length,
          tagValuesBefore: text(side('e3', 'vorher'), 'dd'),
          tagValuesAfter: text(side('e3', 'nachher', 'E3a'), 'dd'),
          shadows: ['E3a', 'E3b'].map(
            (version) =>
              side('e3', 'nachher', version).querySelectorAll('.echt-tag__shadow').length,
          ),
          // E9c: only the hand is new; bowl, dough, arrows and words are the site's.
          bowlBefore: paths(side('e9c', 'vorher'), '.drawing__section'),
          bowlAfter: paths(side('e9c', 'nachher'), '.drawing__section'),
          doughBefore: paths(side('e9c', 'vorher'), '.drawing__dots'),
          doughAfter: paths(side('e9c', 'nachher'), '.drawing__dots'),
          wordsBefore: text(side('e9c', 'vorher'), '.step-graphic__words'),
          wordsAfter: text(side('e9c', 'nachher'), '.step-graphic__words'),
          // E5: the 6px tile is gone, the dots are set.
          tileAfter: side('e5', 'nachher', 'E5a').querySelectorAll('.drawing__dots').length,
          dotsAfter: ['E5a', 'E5b'].map(
            (version) =>
              side('e5', 'nachher', version).querySelectorAll('.echt-stretch__dots ellipse').length,
          ),
          // E9a: the measures of the baskets are unchanged.
          measuresBefore: text(side('e9a', 'vorher'), '.drawing__label'),
          measuresAfter: text(side('e9a', 'nachher'), '.drawing__label'),
          // No element of the page casts a soft shadow or glows.
          softShadows: [...document.querySelectorAll<HTMLElement>('[data-echtheit] *')].filter(
            (element) => {
              const style = getComputedStyle(element);
              return style.boxShadow !== 'none' || style.textShadow !== 'none';
            },
          ).length,
          duplicateIds: [...document.querySelectorAll('[id]')]
            .map((element) => element.id)
            .filter((id, index, all) => all.indexOf(id) !== index),
          overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
        };
      });
      expect(facts.tagBefore).toBe(1);
      expect(facts.tagValuesAfter).toEqual(facts.tagValuesBefore);
      expect(facts.shadows).toEqual([0, 1]);
      expect(facts.bowlBefore.length).toBe(3);
      expect(facts.bowlAfter).toEqual(facts.bowlBefore);
      // Since the takeover of E6a (2026-12-22) the site's dough is drawn by hand;
      // the E9c sketch keeps the dough of the day it was drawn, so only the count holds.
      expect(facts.doughAfter.length).toBe(facts.doughBefore.length);
      expect(facts.wordsAfter).toEqual(facts.wordsBefore);
      expect(facts.tileAfter).toBe(0);
      for (const count of facts.dotsAfter) expect(count).toBeGreaterThan(200);
      expect(facts.measuresAfter).toEqual(facts.measuresBefore);
      expect(facts.softShadows).toBe(0);
      expect(facts.duplicateIds).toEqual([]);
      expect(facts.overflow).toBeLessThanOrEqual(0);
    },
  );

  aesthetikTest('the trembling line stands still with reduced motion', async ({ page }) => {
    const states = () =>
      page.evaluate(() => {
        const frame = document.querySelector<HTMLElement>(
          '#e6 [data-echt-version="E6b"] .step-graphic__frame',
        )!;
        const groups = [...frame.querySelectorAll<SVGGElement>('.echt-stretch__state')];
        return {
          count: groups.length,
          running: groups.filter((group) => getComputedStyle(group).animationName !== 'none')
            .length,
          shown: groups
            .filter((group) => getComputedStyle(group).visibility === 'visible')
            .map((group) => group.dataset.echtState),
          // The still version (E6a) never moves.
          stillRunning: [
            ...document.querySelectorAll('#e6 [data-echt-version="E6a"] .echt-stretch__state'),
          ].filter((group) => getComputedStyle(group).animationName !== 'none').length,
        };
      });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto(PAGE);
    const reduced = await states();
    // Three drawings of dough and of hand per frame; only the first shows.
    expect(reduced.count).toBe(6);
    expect(reduced.running).toBe(0);
    expect(reduced.shown).toEqual(['0', '0']);
    expect(reduced.stillRunning).toBe(0);

    await page.emulateMedia({ reducedMotion: 'no-preference' });
    await page.goto(PAGE);
    const moving = await states();
    expect(moving.running).toBe(6);
    expect(moving.stillRunning).toBe(0);
    // At every moment exactly one drawing of each line shows.
    expect(moving.shown.length).toBe(2);
    expect(new Set(moving.shown).size).toBe(1);
  });

  aesthetikTest('axe finds nothing', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto(PAGE);
    const results = await new AxeBuilder({ page }).withTags(AA_TAGS).analyze();
    expect(
      results.violations.map((violation) => `${violation.id}: ${violation.nodes[0]?.html}`),
    ).toEqual([]);
  });
});
