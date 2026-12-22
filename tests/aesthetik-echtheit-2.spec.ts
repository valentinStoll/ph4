import AxeBuilder from '@axe-core/playwright';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { test, expect } from './fixtures';
import { aesthetikTest } from './aesthetik-fixtures';
import { PROJECT_ROOT, basePath } from '../scripts/serve-dist.mjs';

// Second authenticity round /aesthetik/echtheit-2/ (docs/aesthetik/echtheit-2.md,
// src/aesthetik/echtheit-2/): before/after pairs on material, print, drawing
// style and light. It exists only in the aesthetics build (dist-aesthetik/);
// the normal build (dist/) must not know it.
const HOME = basePath();
const PAGE = `${HOME}aesthetik/echtheit-2/`;
const AA_TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'];
/** Stable ids Valentin refers to. */
const PAIRS = [
  'F1',
  'F2',
  'F3',
  'F4',
  'F5',
  'F6',
  'F7',
  'F8',
  'F9',
  'F10',
  'F11',
  'F12',
  'F-E4',
  'F-Staub',
];
/** Pairs with two versions of "nachher". */
const TWO_VERSIONS = ['F2', 'F4', 'F5', 'F6', 'F7', 'F8', 'F12', 'F-E4', 'F-Staub'];
/** The texture tiles, made from CC0 maps (src/aesthetik/echtheit-2/make-textures.mjs). */
const TEXTURES = ['paper-rough', 'concrete-fair', 'concrete-boards', 'linen', 'iron'];

test.describe('normal build does not know the second authenticity round', () => {
  test('no route, no file, no texture and no trace', async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== 'desktop', 'file check, once is enough');
    const dist = join(PROJECT_ROOT, 'dist');
    expect(existsSync(join(dist, 'aesthetik'))).toBe(false);
    expect(readFileSync(join(dist, 'index.html'), 'utf8')).not.toMatch(/echtheit-2|echt2-/);
    const response = await page.goto(PAGE);
    expect(response?.status()).toBe(404);
  });
});

aesthetikTest.describe('second authenticity round', () => {
  aesthetikTest('the gallery links to it and to the loaf variants', async ({ page }) => {
    await page.goto(`${HOME}aesthetik/`);
    await expect(page.locator('[data-laib-link]')).toHaveAttribute(
      'href',
      `${HOME}aesthetik/laib/`,
    );
    await page.locator('[data-echtheit-2-link]').click();
    await expect(page).toHaveURL(new RegExp(`${PAGE}$`));
    await expect(page.getByRole('heading', { level: 1, name: 'Echtheit 2' })).toBeVisible();
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/);
  });

  aesthetikTest(
    'every pair is there, with both sides, a reference and a caption',
    async ({ page }) => {
      await page.goto(PAGE);
      const pairs = await page.evaluate(() =>
        [...document.querySelectorAll<HTMLElement>('[data-echt2-pair]')].map((section) => {
          const sides = [...section.querySelectorAll<HTMLElement>('[data-echt2-side]')];
          const filled = (side: HTMLElement) => {
            const stage = side.querySelector<HTMLElement>('.echt2-pair__stage');
            const box = stage?.getBoundingClientRect();
            return Boolean(box && box.width > 40 && box.height > 40 && stage?.children.length);
          };
          return {
            id: section.dataset.echt2Pair ?? '',
            anchor: section.id,
            heading: section.querySelector('h3')?.textContent?.trim() ?? '',
            labelled: section.getAttribute('aria-labelledby') === section.querySelector('h3')?.id,
            reference: section.querySelector('.echt2-pair__reference')?.textContent?.trim() ?? '',
            before: sides.filter((side) => side.dataset.echt2Side === 'vorher').map(filled),
            after: sides
              .filter((side) => side.dataset.echt2Side === 'nachher')
              .map((side) => ({ version: side.dataset.echt2Version, filled: filled(side) })),
            caption: (section.querySelector('.echt2-pair__caption')?.textContent ?? '').trim()
              .length,
            draft: section.querySelectorAll('.echt2-pair__caption .draft-tag').length,
          };
        }),
      );
      expect(pairs.map((pair) => pair.id)).toEqual(PAIRS);
      for (const pair of pairs) {
        expect(pair.anchor, pair.id).toBe(pair.id.toLowerCase());
        expect(pair.heading.length, pair.id).toBeGreaterThan(3);
        expect(pair.labelled, pair.id).toBe(true);
        // What the idea refers to in the inspiration list.
        expect(pair.reference, pair.id).toMatch(/^bezug: \S/);
        expect(pair.before, pair.id).toEqual([true]);
        expect(
          pair.after.map((side) => side.version),
          pair.id,
        ).toEqual(TWO_VERSIONS.includes(pair.id) ? [`${pair.id}a`, `${pair.id}b`] : [pair.id]);
        expect(
          pair.after.every((side) => side.filled),
          pair.id,
        ).toBe(true);
        // The caption says what and why, and is marked as a draft.
        expect(pair.caption, pair.id).toBeGreaterThan(120);
        expect(pair.draft, pair.id).toBe(1);
      }
      const targets = await page
        .locator('.echtheit-2__index a')
        .evaluateAll((links) => links.map((link) => link.getAttribute('href')));
      expect(targets).toEqual(PAIRS.map((id) => `#${id.toLowerCase()}`));
    },
  );

  aesthetikTest(
    '"heute" is the real component, "nachher" keeps what must stay',
    async ({ page }) => {
      await page.goto(PAGE);
      const facts = await page.evaluate(() => {
        const side = (id: string, which: string, version?: string) =>
          document.querySelector<HTMLElement>(
            `#${id} [data-echt2-side="${which}"]${version ? `[data-echt2-version="${version}"]` : ''}`,
          )!;
        const paths = (root: Element, selector: string) =>
          [...root.querySelectorAll(selector)].map((path) => path.getAttribute('d'));
        const text = (root: Element, selector: string) =>
          [...root.querySelectorAll(selector)].map((node) => node.textContent?.trim());
        const paper = (root: Element) =>
          getComputedStyle(root.querySelector('.mm-paper')!).backgroundImage;
        /** Blur radius of every shadow of the page: the last length of each shadow. */
        const blurs = [...document.querySelectorAll<HTMLElement>('[data-echtheit-2] *')].flatMap(
          (element) => {
            const style = getComputedStyle(element);
            return [style.textShadow, style.boxShadow]
              .filter((shadow) => shadow !== 'none')
              .flatMap((shadow) => shadow.split(/,(?![^(]*\))/))
              .map((shadow) => shadow.replace(/rgba?\([^)]*\)/, '').match(/-?[\d.]+px/g) ?? [])
              .map((lengths) => Number.parseFloat(lengths[2] ?? '0'));
          },
        );
        return {
          // F1, F5, F11, F-E4: the same list with the same rows on every side.
          rowsBefore: text(side('f1', 'vorher'), '.parts-list__table tbody tr'),
          rowsAfter: ['f1', 'f5', 'f11', 'f-e4'].map((id) =>
            text(side(id, 'nachher'), '.parts-list__table tbody tr'),
          ),
          // F1: a photographed paper lies under the grid.
          roughPaper: /paper-rough/.test(paper(side('f1', 'nachher'))),
          // F-E4: no tile of this round, only the grid of the site moved (a) and printed faintly (b).
          gridToday: paper(side('f-e4', 'vorher')),
          gridShifted: paper(side('f-e4', 'nachher', 'F-E4a')),
          gridFaint: paper(side('f-e4', 'nachher', 'F-E4b')),
          gridPositions: ['F-E4a', 'F-E4b'].map(
            (version) =>
              getComputedStyle(side('f-e4', 'nachher', version).querySelector('.mm-paper')!)
                .backgroundPosition,
          ),
          // F6, F8: nothing is redrawn, bowl, dough and words are the site's.
          bowlBefore: paths(side('f6', 'vorher'), '.drawing__section'),
          bowls: ['f6', 'f8'].flatMap((id) =>
            ['a', 'b'].map((letter) =>
              paths(
                side(id, 'nachher', `${id.toUpperCase()}${letter}`).querySelector('.step-graphic')!,
                '.drawing__section',
              ),
            ),
          ),
          wordsBefore: text(side('f8', 'vorher'), '.step-graphic__words'),
          wordsAfter: text(side('f8', 'nachher', 'F8a'), '.step-graphic__words'),
          blueDough: getComputedStyle(side('f6', 'nachher', 'F6a').querySelector('.drawing__dots')!)
            .fill,
          tintInert: side('f6', 'nachher', 'F6b')
            .querySelector('.echt2-overprint__tint')!
            .hasAttribute('inert'),
          // F9, F10: the new drawings carry their numbers and letters, and a text alternative.
          loafNumbers: text(side('f9', 'nachher'), '.exploded-loaf__number'),
          loafList: text(side('f9', 'nachher'), '.exploded-loaf__list li'),
          loafPores: side('f9', 'nachher').querySelectorAll('path.drawing__paper').length,
          potLetters: text(side('f10', 'nachher'), '.pot-cutaway__letter'),
          potMeasureBefore: text(side('f10', 'vorher'), '.drawing__label'),
          potMeasureAfter: text(side('f10', 'nachher'), '.pot-cutaway__measure'),
          drawingsNamed: [...document.querySelectorAll('#f9 svg[role="img"], #f10 svg[role="img"]')]
            .map((svg) => svg.getAttribute('aria-label')?.length ?? 0)
            .every((length) => length > 20),
          brokenPaths: [...document.querySelectorAll('[data-echtheit-2] path')].filter((path) =>
            /NaN|undefined/.test(path.getAttribute('d') ?? ''),
          ).length,
          // F7, F12: every treatment is CSS on the same served copy; the photo has an alt text.
          photoSources: new Set(
            [...document.querySelectorAll<HTMLImageElement>('#f7 img, #f12 img')].map(
              (image) => image.currentSrc || image.src,
            ),
          ).size,
          photoAlts: [...document.querySelectorAll<HTMLImageElement>('#f7 img, #f12 img')].every(
            (image) => image.alt.length > 20,
          ),
          // No glow: a shadow of this page has no blur (F5 is two hard edges).
          blurred: blurs.filter((blur) => blur > 0).length,
          hardShadows: blurs.length,
          duplicateIds: [...document.querySelectorAll('[id]')]
            .map((element) => element.id)
            .filter((id, index, all) => all.indexOf(id) !== index),
          overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
        };
      });
      expect(facts.rowsBefore.length).toBeGreaterThan(3);
      for (const rows of facts.rowsAfter) expect(rows).toEqual(facts.rowsBefore);
      expect(facts.roughPaper).toBe(true);
      // T-07 (Valentin 2026-12-22: "Übernehmen: T-07"): today's mm paper lies
      // on the flour paper now; the drafts keep the paper they were drawn on.
      expect(facts.gridToday).toContain('sheet-flour');
      // Valentin, 2026-12-22: "F-E4b übernehmen." Today's paper now has the
      // four line layers of F-E4b; only the paper under them differs (T-07).
      // F-E4a keeps the white lines the site had before.
      const lineLayers = (value: string) => value.split('), linear-gradient(').slice(0, 4);
      expect(lineLayers(facts.gridFaint)).toEqual(lineLayers(facts.gridToday));
      expect(facts.gridShifted).toContain('rgba(255, 255, 255, 0.95)');
      expect(facts.gridFaint).toContain('paper-fine');
      // Far weaker than E4 of round 1 (0.06 and 0.12): at most 0.05 of ink.
      const inks = [...facts.gridFaint.matchAll(/rgba\(10, 10, 10, ([\d.]+)\)/g)].map((match) =>
        Number(match[1]),
      );
      expect(inks.length).toBeGreaterThan(0);
      expect(Math.max(...inks)).toBeLessThanOrEqual(0.05);
      for (const position of facts.gridPositions) expect(position).toMatch(/^3px 5px/);
      expect(facts.bowlBefore.length).toBe(3);
      for (const bowl of facts.bowls) expect(bowl).toEqual(facts.bowlBefore);
      expect(facts.wordsAfter).toEqual(facts.wordsBefore);
      expect(facts.blueDough).toContain('echt2-dots-blue');
      expect(facts.tintInert).toBe(true);
      expect(facts.loafNumbers).toEqual(['1', '2', '3', '4']);
      expect(facts.loafList.length).toBe(4);
      expect(facts.loafPores).toBeGreaterThan(20);
      expect(facts.potLetters).toEqual(['a', 'b', 'c', 'd']);
      expect(facts.potMeasureBefore).toEqual(expect.arrayContaining(facts.potMeasureAfter));
      expect(facts.potMeasureAfter.length).toBe(1);
      expect(facts.drawingsNamed).toBe(true);
      expect(facts.brokenPaths).toBe(0);
      expect(facts.photoSources).toBe(1);
      expect(facts.photoAlts).toBe(true);
      expect(facts.blurred).toBe(0);
      expect(facts.hardShadows).toBeGreaterThan(0);
      expect(facts.duplicateIds).toEqual([]);
      expect(facts.overflow).toBeLessThanOrEqual(0);
    },
  );

  aesthetikTest('the textures are small AVIF tiles and load', async ({ page }) => {
    const loaded: { url: string; size: number; type: string }[] = [];
    page.on('response', async (response) => {
      const url = response.url();
      if (!TEXTURES.some((name) => url.includes(`${name}.`))) return;
      loaded.push({
        url,
        size: (await response.body()).length,
        type: response.headers()['content-type'] ?? '',
      });
    });
    await page.goto(PAGE, { waitUntil: 'networkidle' });
    for (const name of TEXTURES) {
      const tile = loaded.find((entry) => entry.url.includes(`${name}.`));
      expect(tile, name).toBeTruthy();
      expect(tile?.type, name).toBe('image/avif');
      expect(tile?.size, name).toBeLessThan(200 * 1024);
    }
  });

  aesthetikTest('the drifting dust stands still with reduced motion', async ({ page }) => {
    const drift = () =>
      page.evaluate(() => {
        const moving = [...document.querySelectorAll('[data-echtheit-2] *')].filter(
          (element) => getComputedStyle(element).animationName !== 'none',
        );
        return {
          running: moving.length,
          onlyDrift: moving.every((element) => element.matches('.echt2-dust__drift')),
          inB: moving.every((element) =>
            Boolean(element.closest('[data-echt2-version="F-Staubb"]')),
          ),
        };
      });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto(PAGE);
    expect((await drift()).running).toBe(0);

    await page.emulateMedia({ reducedMotion: 'no-preference' });
    await page.goto(PAGE);
    const moving = await drift();
    // One thing moves on the whole page: the dust of F-Staub b.
    expect(moving.running).toBe(1);
    expect(moving.onlyDrift).toBe(true);
    expect(moving.inB).toBe(true);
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
