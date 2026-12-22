import { mkdirSync, writeFileSync } from 'node:fs';
import type { Page } from '@playwright/test';
import { test, expect } from './fixtures';
import { basePath } from '../scripts/serve-dist.mjs';
import { formatLoafBox, loafBox } from '../src/lib/loafBox';
import {
  KNOWN_CONFLICTS,
  STARTER_TAG_SPOT,
  TAG_AT_HEADING,
  recipeTagSpot,
} from '../src/lib/objectTagPlacements';

// Objektkarte (Schriftfeld), Valentin's orders of 2026-12-20: one grid, the
// bread of the flour finder top right, and the card as a hang tag (hole and
// string left, 3° tilt, a tick smaller) that hangs at the page heading on the
// recipe pages and the starter page. Measured here on the real pages: the tag
// covers neither the bread in the loaf photo nor title, subtitle, dimension
// line, toggles or Stückliste. /test/objektkarte/ shows the tag alone and the
// table of this measurement.
const BASE = basePath();
const TAG_PAGE = `${BASE}test/objektkarte/`;
const RECIPES: Record<string, string> = {
  'br-01-weizenbrot': 'BR-01',
  'br-02-vollkornbrot': 'BR-02',
  'br-03-roggenmischbrot': 'BR-03',
  'br-04-saatenbrot': 'BR-04',
  'br-05-sauerteig-toast': 'BR-05',
  'br-06-focaccia': 'BR-06',
  'br-07-ciabatta': 'BR-07',
};
const RECIPE_IDS = Object.keys(RECIPES);
const isMobile = (project: string) => project.startsWith('mobile');
const isReduced = (project: string) => project.endsWith('-reduced');
/** "laptop-reduced" → "laptop": the key of KNOWN_CONFLICTS. */
const viewportOf = (project: string) =>
  project.replace(/-reduced$/, '') as keyof typeof KNOWN_CONFLICTS;
/** The tag of the page that shows: at the heading, or its copy further down. */
const SHOWN_TAG = '.object-tag:visible';

/** Console errors and page errors while the page is open. */
function collectErrors(page: Page): string[] {
  const errors: string[] = [];
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text());
  });
  page.on('pageerror', (error) => errors.push(String(error)));
  // The console error of a missing file does not name it.
  page.on('response', (response) => {
    if (response.status() >= 400) errors.push(`${response.status()} ${response.url()}`);
  });
  return errors;
}

/** Lays every tag flat and still, so its cells can be measured as boxes. */
const layTagsFlat = (page: Page) =>
  page.addStyleTag({
    content:
      // The print's own turn of 0.35° against the cut (E3b) goes too: the grid is measured.
      '.object-tag__card, .object-tag__pendulum, .object-tag__outline { rotate: none !important; animation: none !important; transition: none !important; }',
  });

/** The visible cells of the shown card and its face, rounded to half pixels. */
const cardGeometry = (page: Page) =>
  page.locator(`${SHOWN_TAG} .title-block`).evaluate((block) => {
    const half = (value: number) => Math.round(value * 2) / 2;
    const frame = block.getBoundingClientRect();
    const cells = [
      ...block.querySelectorAll<HTMLElement>(
        '.title-block__grid .title-block__field, .bakers-fields__field',
      ),
    ]
      .filter((cell) => cell.getClientRects().length > 0)
      .map((cell) => {
        const box = cell.getBoundingClientRect();
        const style = getComputedStyle(cell);
        const label = getComputedStyle(cell.querySelector('dt')!);
        const value = getComputedStyle(cell.querySelector('dd:not([hidden])')!);
        return {
          left: half(box.left - frame.left),
          right: half(box.right - frame.left),
          height: half(box.height),
          rule: `${style.borderRightWidth} ${style.borderBottomWidth} ${style.borderRightColor}`,
          padding: style.padding,
          type: [label.fontFamily, label.fontSize, label.color, value.fontFamily, value.fontSize],
        };
      });
    const drawing = block.querySelector('.title-block__drawing svg')?.getBoundingClientRect();
    const head = block.querySelector<HTMLElement>('.title-block__object');
    const headBox = head && head.getClientRects().length ? head.getBoundingClientRect() : null;
    const top = block.querySelector('.title-block__top')!.getBoundingClientRect();
    return {
      width: half(frame.width),
      cells,
      drawing: drawing && {
        left: half(drawing.left - frame.left),
        right: half(drawing.right - frame.left),
        top: half(drawing.top - frame.top),
        bottom: half(drawing.bottom - frame.top),
        width: drawing.width,
      },
      headRight: headBox && half(headBox.right - frame.left),
      // Desktop: the rule under the object name (display: contents on phones).
      topBottom: half(top.bottom - frame.top),
    };
  });

test.describe('Objektkarte on the recipe pages', () => {
  test('one tag shows: at the heading on wide screens and (small) on phones', async ({
    page,
  }, testInfo) => {
    const mobile = isMobile(testInfo.project.name);
    for (const id of RECIPE_IDS) {
      await page.goto(`${BASE}rezepte/${id}/`);
      await expect(page.locator(SHOWN_TAG), id).toHaveCount(1);
      await expect(page.locator(`${SHOWN_TAG}.object-tag--hanging`), id).toHaveCount(1);
      const spot = await page
        .locator(SHOWN_TAG)
        .evaluate((tag) => tag.closest<HTMLElement>('[data-tag-spot]')!.dataset.tagSpot);
      expect(spot, id).toBe('heading');
      // The framed Schriftfeld of the sidebar is gone: the card only lives on the tag.
      await expect(page.locator('.title-block:not(.object-tag__block)'), id).toHaveCount(0);
      // The viewport is on the side of the breakpoint the layout assumes.
      const { width, height } = page.viewportSize()!;
      expect(width >= TAG_AT_HEADING.minWidth && height >= TAG_AT_HEADING.minHeight, id).toBe(
        !mobile,
      );
    }
  });

  test('one grid: two columns, one rule, one row height, one type', async ({ page }, testInfo) => {
    test.setTimeout(120_000);
    test.skip(isMobile(testInfo.project.name), 'phones show the small tag (test below)');
    for (const id of RECIPE_IDS) {
      await page.goto(`${BASE}rezepte/${id}/`);
      await page.evaluate(() => document.fonts.ready);
      const variants = await page
        .locator(`${SHOWN_TAG} [data-bakers-fields]`)
        .evaluateAll((rows) => rows.map((row) => (row as HTMLElement).dataset.variant!));
      expect(variants.length, id).toBeGreaterThan(0);
      for (const variant of variants) {
        await page.goto(`${BASE}rezepte/${id}/?variante=${variant}`);
        await page.evaluate(() => document.fonts.ready);
        await layTagsFlat(page);
        const where = `${id} ${variant}`;
        const card = await cardGeometry(page);
        // The card has no frame of its own on the tag: the columns are the
        // halves of the sheet, which is 1px wider than the face.
        const middle = (card.width + 1) / 2;
        for (const cell of card.cells) {
          expect([0, middle], `${where}: cell starts on a column`).toContainEqual(
            expect.closeTo(cell.left, 0),
          );
          expect([middle, card.width + 1], `${where}: cell ends on a column`).toContainEqual(
            expect.closeTo(cell.right, 0),
          );
        }
        expect(new Set(card.cells.map((cell) => cell.height)).size, `${where}: row height`).toBe(1);
        expect(new Set(card.cells.map((cell) => cell.rule)).size, `${where}: rule`).toBe(1);
        expect(card.cells[0].rule, where).toMatch(/^1px 1px /);
        expect(new Set(card.cells.map((cell) => cell.padding)).size, `${where}: padding`).toBe(1);
        expect(
          new Set(card.cells.map((cell) => cell.type.join('|'))).size,
          `${where}: label and value type`,
        ).toBe(1);
        // The bread: top right, on the face.
        expect(card.drawing, `${where}: bread drawing`).toBeTruthy();
        const drawing = card.drawing!;
        expect(drawing.width, where).toBeGreaterThanOrEqual(56);
        expect(drawing.right, where).toBeLessThanOrEqual(card.width);
        expect(drawing.left, where).toBeGreaterThanOrEqual(card.width / 2);
        expect(drawing.top, where).toBeGreaterThanOrEqual(0);
        // It stands on the rule under the object name and keeps clear of the name.
        expect(Math.abs(drawing.bottom - (card.topBottom - 1)), where).toBeLessThanOrEqual(1);
        expect(card.headRight!, where).toBeLessThanOrEqual(drawing.left);
      }
    }
  });

  test('the bread is the one of the recipe in the flour finder', async ({ page }) => {
    await page.goto(`${BASE}rezepte/br-05-sauerteig-toast/`);
    const shape = (selector: string) =>
      page
        .locator(selector)
        .first()
        .evaluate((svg) => svg.querySelector('.bread-drawing__paper')!.getAttribute('d'));
    const onCard = await shape(`${SHOWN_TAG} .title-block__drawing svg`);
    await page.goto(TAG_PAGE);
    expect(await shape('[data-tag-check="BR-05"] .title-block__drawing svg')).toBe(onCard);
    expect(await shape('[data-tag-check="BR-01"] .title-block__drawing svg')).not.toBe(onCard);
  });

  // Valentin, 2026-12-21: "Anhänger am Handy überarbeiten: viel, viel kleiner
  // machen. Er soll oben hängen, entweder neben oder über dem Titel, oder
  // drunter, auch leicht über der rechten oberen Ecke des Fotos."
  test('phones: the small tag hangs at the top, beside a one-line title where there is room, else over the photo corner', async ({
    page,
  }, testInfo) => {
    test.skip(!isMobile(testInfo.project.name), 'phones');
    test.setTimeout(120_000);
    for (const width of [360, 390, 430]) {
      await page.setViewportSize({ width, height: 844 });
      for (const path of [...RECIPE_IDS.map((id) => `rezepte/${id}/`), 'starter/']) {
        await page.goto(`${BASE}${path}`);
        await page.evaluate(() => document.fonts.ready);
        await layTagsFlat(page);
        const where = `${path} at ${width}`;
        const tag = page.locator(SHOWN_TAG);
        await expect(tag, where).toHaveCount(1);
        const box = (await tag.locator('.object-tag__card').boundingBox())!;
        // Much smaller: 104px wide, not 232, at most 60px high.
        expect(box.width, where).toBeLessThanOrEqual(106);
        expect(box.height, where).toBeLessThanOrEqual(60);
        const geometry = await page.evaluate(() => {
          const title = document.querySelector('.page-hero__name')!;
          const range = document.createRange();
          range.selectNodeContents(title);
          const lines = [...range.getClientRects()];
          const text = document.querySelector('.page-hero__text')!.getBoundingClientRect();
          const photo = document.querySelector('.recipe-hero__photo')?.getBoundingClientRect();
          const nailBox = [...document.querySelectorAll('.object-tag__nail')]
            .find((element) => element.getClientRects().length > 0)!
            .getBoundingClientRect();
          return {
            // Lines of the title: its height in lines of 0.9 of its type.
            rows: Math.round(
              title.getBoundingClientRect().height /
                (0.9 * parseFloat(getComputedStyle(title).fontSize)),
            ),
            titleRight: Math.max(...lines.map((line) => line.right)),
            lastLineTop: Math.max(...lines.map((line) => line.top)),
            lastLineRight: Math.max(
              ...lines
                .filter((line) => line.top >= Math.max(...lines.map((other) => other.top)) - 2)
                .map((line) => line.right),
            ),
            titleTop: Math.min(...lines.map((line) => line.top)),
            titleBottom: Math.max(...lines.map((line) => line.bottom)),
            textBottom: text.bottom,
            textRight: text.right,
            photoTop: photo?.top ?? null,
            nail: { x: (nailBox.left + nailBox.right) / 2, y: (nailBox.top + nailBox.bottom) / 2 },
          };
        });
        if (geometry.nail.y < geometry.titleBottom) {
          // Beside the title: a one-line title, or (BR-05, whose name always
          // breaks at its own hyphen) beside the last line, right of its ink.
          if (geometry.rows === 1) {
            expect(box.x - geometry.titleRight, where).toBeGreaterThanOrEqual(8);
            expect(geometry.nail.y, where).toBeGreaterThanOrEqual(geometry.titleTop);
          } else {
            expect(path, `${where}: beside the last line only for BR-05`).toContain('br-05');
            expect(box.x - geometry.lastLineRight, where).toBeGreaterThanOrEqual(8);
            expect(geometry.nail.y, where).toBeGreaterThanOrEqual(geometry.lastLineTop);
          }
        } else {
          // Under the text block at its right end: over the photo's top right corner.
          expect(geometry.nail.y, where).toBeGreaterThanOrEqual(geometry.textBottom - 12);
          expect(geometry.nail.y, where).toBeLessThanOrEqual(geometry.textBottom + 8);
          expect(geometry.textRight - (box.x + box.width), where).toBeLessThanOrEqual(16);
          if (geometry.photoTop !== null) {
            expect(box.y, where).toBeLessThanOrEqual(geometry.photoTop + 4);
          }
        }
        expect(box.x + box.width, where).toBeLessThanOrEqual(width);
      }
    }
  });

  test('smaller card: every text of the Schriftfeld is there, in sizes of the type scale', async ({
    page,
  }, testInfo) => {
    const mobile = isMobile(testInfo.project.name);
    for (const id of RECIPE_IDS) {
      await page.goto(`${BASE}rezepte/${id}/`);
      await page.evaluate(() => document.fonts.ready);
      await layTagsFlat(page);
      const card = await page.locator(`${SHOWN_TAG} .title-block`).evaluate((block) => {
        const shown = [...block.querySelectorAll<HTMLElement>('dt, dd')].filter(
          (cell) => cell.getClientRects().length > 0,
        );
        const name = block.querySelector('.title-block__object');
        return {
          labels: shown
            .filter((cell) => cell.matches('dt'))
            .map((cell) => cell.textContent!.trim()),
          empty: shown.filter((cell) => cell.textContent!.trim() === '').length,
          sizes: [...new Set(shown.map((cell) => getComputedStyle(cell).fontSize))].sort(),
          // No value is cut off or pushed out of its cell.
          clipped: shown
            .filter((cell) => cell.scrollWidth > cell.clientWidth + 1)
            .map((cell) => cell.textContent!.trim()),
          name: name && name.getClientRects().length > 0 ? name.textContent!.trim() : null,
          nameLines: (() => {
            if (!name || name.getClientRects().length === 0) return 1;
            const range = document.createRange();
            range.selectNodeContents(name);
            return new Set([...range.getClientRects()].map((rect) => Math.round(rect.top))).size;
          })(),
          width: (block.closest('.object-tag') as HTMLElement).offsetWidth,
        };
      });
      // Phones show the small tag: the sheet number and the drawing only
      // (Valentin, 2026-12-21: "viel, viel kleiner machen").
      if (mobile) {
        expect(card.labels, id).toEqual(['blatt']);
      } else {
        const fixed = ['objekt', 'blatt', 'plan', 'dauer', 'stand'];
        for (const label of [...fixed, 'hydration']) expect(card.labels, id).toContain(label);
        expect(card.labels.length, id).toBeGreaterThanOrEqual(fixed.length + 1);
      }
      expect(card.empty, id).toBe(0);
      expect(card.clipped, id).toEqual([]);
      expect(card.nameLines, id).toBe(1);
      if (!mobile) {
        const title = await page.locator('#recipe-title').innerText();
        expect(card.name!.toLowerCase(), id).toBe(title.trim().toLowerCase());
      }
      // Label 9px, value 11px, object name 20px (hidden on phones).
      expect(card.sizes, id).toEqual(mobile ? ['11px', '9px'] : ['11px', '20px', '9px']);
      // A tick smaller than the 256px of the proposals; on phones 104px.
      expect(card.width, id).toBe(mobile ? 104 : 232);
    }
  });

  test('the values follow plan, variant and amount on both copies of the tag', async ({ page }) => {
    await page.goto(`${BASE}rezepte/br-01-weizenbrot/`);
    await expect(page.locator('.recipe-toggles[data-recipe-controls]')).toBeVisible();
    const state = () =>
      page.evaluate(() =>
        [...document.querySelectorAll<HTMLElement>('.object-tag')].map((tag) => ({
          variants: [
            ...tag.querySelectorAll<HTMLElement>('[data-bakers-fields]:not([hidden])'),
          ].map((row) => row.dataset.variant),
          plans: [...tag.querySelectorAll<HTMLElement>('dd[data-plan]:not([hidden])')].map(
            (value) => value.dataset.plan,
          ),
          values: [
            ...tag.querySelectorAll<HTMLElement>('[data-bakers-fields]:not([hidden]) dd'),
          ].map((value) => value.textContent),
        })),
      );
    const root = page.locator('[data-recipe]');
    const options = await page.evaluate(() => {
      const values = (option: string) => [
        ...new Set(
          [
            ...document.querySelectorAll<HTMLElement>(
              `[data-recipe-option="${option}"][data-value]`,
            ),
          ].map((button) => button.dataset.value!),
        ),
      ];
      return { variants: values('variant'), plans: values('plan') };
    });
    expect(options.variants.length).toBeGreaterThan(1);
    expect(options.plans.length).toBeGreaterThan(1);
    const seen = new Set<string>();
    for (const variant of options.variants) {
      for (const plan of options.plans) {
        await page.goto(`${BASE}rezepte/br-01-weizenbrot/?variante=${variant}&plan=${plan}`);
        await expect(root).toHaveAttribute('data-active-variant', variant);
        await expect(root).toHaveAttribute('data-active-plan', plan);
        const tags = await state();
        expect(tags).toHaveLength(2);
        for (const tag of tags) {
          expect(tag.variants).toEqual([variant]);
          // plan and dauer.
          expect(tag.plans).toEqual([plan, plan]);
        }
        expect(tags[0].values).toEqual(tags[1].values);
        seen.add(tags[0].values.join('|'));
      }
    }
    // The flour variants differ in hydration or shares.
    expect(seen.size).toBeGreaterThan(1);
    // The amount: every value comes from its own list per factor.
    await page.goto(`${BASE}rezepte/br-01-weizenbrot/?menge=2`);
    const written = await page.evaluate(() =>
      [...document.querySelectorAll<HTMLElement>('.object-tag [data-bakers-values]')].map(
        (value) => [JSON.parse(value.dataset.bakersValues!)['2'], value.textContent],
      ),
    );
    expect(written.length).toBeGreaterThan(0);
    // "ca." and its number are glued with a no-break space on the page.
    for (const [expected, shown] of written) {
      expect(shown!.replaceAll('\u00A0', ' ')).toBe(expected.replaceAll('\u00A0', ' '));
    }
  });
});

test.describe('Objektkarte on the starter page', () => {
  test('the jar of work-step drawing 07 stands top right, the grid is the same', async ({
    page,
  }, testInfo) => {
    await page.goto(`${BASE}starter/`);
    await page.evaluate(() => document.fonts.ready);
    await expect(page.locator(SHOWN_TAG)).toHaveCount(1);
    await expect(page.locator('.title-block:not(.object-tag__block)')).toHaveCount(0);
    await layTagsFlat(page);
    const card = await page.locator(`${SHOWN_TAG} .title-block`).evaluate((block) => {
      const frame = block.getBoundingClientRect();
      const holder = block.querySelector('.starter-card-drawing')!;
      const shown = [...holder.querySelectorAll<SVGElement>('svg.drawing')].filter(
        (svg) => svg.getClientRects().length > 0,
      );
      const jar = holder.getBoundingClientRect();
      const field = block.querySelector('.title-block__grid .title-block__field')!;
      const top = block.querySelector('.title-block__top')!.getBoundingClientRect();
      return {
        spot: block.closest<HTMLElement>('[data-tag-spot]')!.dataset.tagSpot,
        width: frame.width,
        height: frame.height,
        shownFrames: shown.map((svg) => svg.closest('[data-frame]')?.getAttribute('data-frame')),
        // No caption, label or draft tag of the drawing shows in the card.
        text: (holder as HTMLElement).innerText.trim(),
        hidden: holder.getAttribute('aria-hidden'),
        jar: {
          left: jar.left - frame.left,
          right: jar.right - frame.left,
          top: jar.top - frame.top,
          bottom: jar.bottom - frame.top,
          width: jar.width,
          height: jar.height,
        },
        fieldHeight: field.getBoundingClientRect().height,
        fieldRight: field.getBoundingClientRect().right - frame.left,
        drawingCell: block.querySelector('.title-block__drawing')!.getBoundingClientRect().height,
        topBottom: top.bottom - frame.top,
        ascii: block.querySelectorAll('[data-starter-jar]').length,
      };
    });
    expect(card.shownFrames).toEqual(['mark']);
    expect(card.text).toBe('');
    expect(card.hidden).toBe('true');
    expect(card.ascii).toBe(0);
    expect(card.jar.left).toBeGreaterThanOrEqual(card.width / 2);
    expect(card.jar.right).toBeLessThanOrEqual(card.width);
    expect(card.jar.top).toBeGreaterThanOrEqual(0);
    if (isMobile(testInfo.project.name)) {
      // The small tag at the heading: blatt left, the jar right, small.
      expect(card.spot).toBe('heading');
      expect(card.fieldRight).toBeLessThanOrEqual(card.jar.left);
      expect(card.jar.bottom).toBeLessThanOrEqual(card.height);
      expect(card.jar.width).toBeCloseTo(96 * 0.17, 1);
      expect(card.jar.height).toBeCloseTo(177 * 0.17, 1);
    } else {
      expect(card.spot).toBe('heading');
      // The jar stands on the rule under the object name; blatt has the tag's row height.
      expect(Math.abs(card.jar.bottom - (card.topBottom - 1))).toBeLessThanOrEqual(1);
      expect(card.fieldHeight).toBeCloseTo(37, 0);
      // The jar as before: drawing 07 at 0.6 of its size.
      expect(card.jar.width).toBeCloseTo(96 * 0.6, 1);
      expect(card.jar.height).toBeCloseTo(177 * 0.6, 1);
    }
  });
});

test.describe('/test/objektkarte/: the card as a hang tag', () => {
  test('renders the tag for three recipes without console errors; variant a and the proposals are gone', async ({
    page,
  }) => {
    const errors = collectErrors(page);
    await page.goto(TAG_PAGE);
    await page.evaluate(() => document.fonts.ready);
    await expect(page.locator('[data-tag-check]')).toHaveCount(3);
    for (const code of ['BR-01', 'BR-05', 'BR-07']) {
      const section = page.locator(`[data-tag-check="${code}"]`);
      await expect(section.locator('.object-tag')).toHaveCount(1);
      await expect(section.locator('.object-tag--hanging')).toHaveCount(1);
      await expect(section.locator('.object-tag .title-block').first()).toContainText(code);
      // One string (E3b: loop, two twisted strands, knot) and the nail.
      await expect(section.locator('.object-tag__string')).toHaveCount(1);
      await expect(section.locator('.object-tag__nail')).toHaveCount(1);
    }
    await expect(
      page.locator('[data-tag-variant], [data-placement], [data-placement-link]'),
    ).toHaveCount(0);
    expect(errors).toEqual([]);
    // No document id twice (one clip path per drawing).
    const duplicateIds = await page.evaluate(() => {
      const ids = [...document.querySelectorAll('[id]')].map((element) => element.id);
      return ids.filter((id, index) => ids.indexOf(id) !== index);
    });
    expect(duplicateIds).toEqual([]);
    // The proposal pages are gone.
    const gone = await page.goto(`${BASE}test/objektkarte/kopf/br-01-weizenbrot/`);
    expect(gone?.status()).toBe(404);
  });

  test('the table lists every recipe and variant with its bread box and the measured result', async ({
    page,
  }) => {
    await page.goto(TAG_PAGE);
    const rows = await page
      .locator('[data-loaf-row]')
      .evaluateAll((found) =>
        found.map((row) => [(row as HTMLElement).dataset.loafRow!, row.textContent!] as const),
      );
    expect(new Set(rows.map(([key]) => key.split(' ')[0]))).toEqual(new Set(RECIPE_IDS));
    for (const viewport of ['laptop', 'desktop', 'mobile'] as const) {
      for (const [key] of rows) {
        const covered = KNOWN_CONFLICTS[viewport][key];
        await expect(page.locator(`[data-result="${viewport} ${key}"]`)).toHaveText(
          covered ? covered.join(', ') : 'frei',
        );
      }
      await expect(page.locator(`[data-result="${viewport} starter"]`)).toHaveText(
        KNOWN_CONFLICTS[viewport].starter?.join(', ') ?? 'frei',
      );
    }
    // The bread box on the page is the one measured in the photo file.
    const box = await loafBox('/photos/weizenbrot.jpg');
    await expect(page.locator('[data-loaf-row="br-01-weizenbrot herzhaft"]')).toHaveAttribute(
      'data-loaf-box',
      formatLoafBox(box),
    );
    // The Landbrot leaves a fifth of the photo free above it and less than a tenth left.
    expect(box.top).toBeGreaterThan(0.2);
    expect(box.left).toBeLessThan(0.1);
    expect(box.right).toBeGreaterThan(0.85);
  });

  test('the hole is top left, outside the bread, and the tag hangs down to the right', async ({
    page,
  }) => {
    await page.goto(TAG_PAGE);
    await page.evaluate(() => document.fonts.ready);
    const tag = page.locator('[data-tag-check="BR-05"] .object-tag');
    const geometry = await tag.evaluate((element) => {
      const card = element.querySelector<HTMLElement>('.object-tag__card')!;
      // At rest.
      element.getAnimations({ subtree: true }).forEach((animation) => animation.cancel());
      // The hole (E3b: no ring round it, only the punched hole of the mask).
      const holeX = parseFloat(getComputedStyle(card).getPropertyValue('--tag-hole-x'));
      const holeY = parseFloat(getComputedStyle(card).getPropertyValue('--tag-hole-y'));
      const holeR = parseFloat(getComputedStyle(card).getPropertyValue('--tag-hole-r'));
      const bread = element.querySelector('.title-block__drawing svg')!.getBoundingClientRect();
      const cardBox = card.getBoundingClientRect();
      const rotate = getComputedStyle(card).rotate;
      card.style.rotate = 'none';
      const flat = card.getBoundingClientRect();
      const eyelet = {
        x: flat.left + holeX,
        y: flat.top + holeY,
        box: { bottom: flat.top + holeY + holeR },
      };
      card.style.rotate = '';
      return {
        rotate,
        // The hole is punched through the paper (the cut), not the card, so the
        // shadow shows through it (Valentin, 2026-12-22: "Etikett, Schatten durch
        // das Loch: ja.").
        mask: (() => {
          const paper = card.querySelector<HTMLElement>('.object-tag__cut')!;
          return (
            getComputedStyle(paper).getPropertyValue('mask-image') ||
            getComputedStyle(paper).getPropertyValue('-webkit-mask-image')
          );
        })(),
        fromLeft: eyelet.x - flat.left,
        fromTop: eyelet.y - flat.top,
        cardWidth: cardBox.width,
        layoutWidth: card.offsetWidth,
        clearOfBread: eyelet.box.bottom <= bread.top,
      };
    });
    // Clockwise about the hole: the right side drops ("Neigung 3° passt").
    expect(geometry.rotate).toBe('3deg');
    expect(geometry.mask).toContain('radial-gradient');
    expect(geometry.fromLeft).toBeLessThan(geometry.cardWidth / 4);
    expect(geometry.fromTop).toBeLessThan(40);
    expect(geometry.clearOfBread).toBe(true);
    // A tick smaller than the 256px of the proposals.
    expect(geometry.layoutWidth).toBe(232);
  });

  test('the tag is let go 4° off its rest and settles; reduced motion leaves it still', async ({
    page,
  }, testInfo) => {
    await page.goto(TAG_PAGE);
    const tag = page.locator('[data-tag-check="BR-01"] .object-tag--hanging');
    await tag.scrollIntoViewIfNeeded();
    const state = await tag.evaluate((element) => {
      // Let go again from the start, wherever the swing is now.
      element.removeAttribute('data-tag-swing');
      const pendulum = element.querySelector<HTMLElement>('.object-tag__pendulum')!;
      const card = element.querySelector<HTMLElement>('.object-tag__card')!;
      // The pivot of the card in its own box, against the centre of the hole (the mask's circle).
      const [originX, originY] = getComputedStyle(card).transformOrigin.split(' ').map(parseFloat);
      const eyeletX = parseFloat(getComputedStyle(card).getPropertyValue('--tag-hole-x'));
      const eyeletY = parseFloat(getComputedStyle(card).getPropertyValue('--tag-hole-y'));
      // The pivot of the string: the nail.
      const nail = element.querySelector<HTMLElement>('.object-tag__nail')!;
      const [swingX, swingY] = getComputedStyle(pendulum)
        .transformOrigin.split(' ')
        .map(parseFloat);
      const animations = [...pendulum.getAnimations(), ...card.getAnimations()] as CSSAnimation[];
      return {
        names: animations.map((animation) => animation.animationName),
        iterations: animations.map((animation) => animation.effect!.getComputedTiming().iterations),
        ends: animations.map((animation) => animation.effect!.getComputedTiming().endTime),
        easing: getComputedStyle(card).animationTimingFunction,
        pivotOffset: Math.hypot(originX - eyeletX, originY - eyeletY),
        nailOffset: Math.hypot(
          swingX - (nail.offsetLeft + nail.offsetWidth / 2),
          swingY - (nail.offsetTop + nail.offsetHeight / 2),
        ),
        // Left of the card's middle: the hole and the string are on the left.
        pivotLeft: originX < card.offsetWidth / 4,
        rotate: getComputedStyle(card).rotate,
      };
    });
    expect(state.pivotOffset).toBeLessThanOrEqual(1);
    expect(state.nailOffset).toBeLessThanOrEqual(1);
    expect(state.pivotLeft).toBe(true);
    if (isReduced(testInfo.project.name)) {
      expect(state.names).toEqual([]);
      expect(state.rotate).toBe('3deg');
      return;
    }
    expect(state.names).toEqual(['object-tag-release-string', 'object-tag-release-card']);
    expect(state.iterations).toEqual([1, 1]);
    // 5.25 s; the string starts 0.14 s ahead and ends with the card.
    expect(state.ends).toEqual([5110, 5250]);
    expect(state.easing).toContain('cubic-bezier');
    // Let go at -4° beside the rest, then +2.5°, -1.5°, +0.8°, -0.3°, rest.
    const angles: number[] = [];
    for (const time of [0, 1050, 2100, 3150, 4200, 5250]) {
      angles.push(
        await tag.locator('.object-tag__card').evaluate((card, ms) => {
          const [animation] = card.getAnimations();
          animation.pause();
          animation.currentTime = ms;
          return parseFloat(getComputedStyle(card).rotate);
        }, time),
      );
    }
    expect(angles.map((angle) => Math.round(angle * 10) / 10)).toEqual([-1, 5.5, 1.5, 3.8, 2.7, 3]);
  });
});

/**
 * What the shown hang tag of a page covers. The tag is its card, both strands
 * of the string and the nail, taken at both ends of the swing (the union of
 * the four extreme positions) or at rest under reduced motion.
 *   - `loaf`: the bread in the loaf photo (`loafBox`: its edges as fractions
 *     of the photo; the whole "foto folgt" area where a variant has no photo)
 *     when the tag's box overlaps it;
 *   - `content`: text and controls of the page under the tag's box;
 *   - `photoReach`: how far the tag reaches into the photo, in px;
 *   - `nail`: where the nail sits against the lines of the title.
 */
const measureTag = (page: Page, loafBoxOfPhoto: string | null) =>
  page.evaluate((loafBoxText) => {
    type Box = { left: number; top: number; right: number; bottom: number };
    const boxOf = (element: Element): Box => {
      const { left, top, right, bottom } = element.getBoundingClientRect();
      return { left, top, right, bottom };
    };
    const shown = (element: Element) => {
      const box = element.getBoundingClientRect();
      return box.width > 0 && box.height > 0 && getComputedStyle(element).visibility !== 'hidden';
    };
    const union = (boxes: Box[]): Box => ({
      left: Math.min(...boxes.map((box) => box.left)),
      top: Math.min(...boxes.map((box) => box.top)),
      right: Math.max(...boxes.map((box) => box.right)),
      bottom: Math.max(...boxes.map((box) => box.bottom)),
    });
    /** Overlap of two boxes: width and height of the shared area, null when apart. */
    const overlap = (a: Box, b: Box) => {
      const width = Math.min(a.right, b.right) - Math.max(a.left, b.left);
      const height = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top);
      return width > 0 && height > 0 ? { width, height } : null;
    };
    const tags = [...document.querySelectorAll<HTMLElement>('.object-tag')].filter(shown);
    const tag = tags[0];
    const pendulum = tag.querySelector<HTMLElement>('.object-tag__pendulum')!;
    const card = tag.querySelector<HTMLElement>('.object-tag__card')!;
    const nailElement = tag.querySelector<HTMLElement>('.object-tag__nail')!;
    const moving = !matchMedia('(prefers-reduced-motion: reduce)').matches;
    const swing = (tag.getAttribute('data-tag-swing') ?? 'release') as string;
    // With the nail (against the bread) and without (against the page: the
    // nail sits in what the tag hangs from, the concrete right under the
    // title or the frame of the Stückliste).
    const parts = (selector: string) => union([card, ...tag.querySelectorAll(selector)].map(boxOf));
    const tagBoxes: Box[] = [];
    const hangingBoxes: Box[] = [];
    const record = () => {
      tagBoxes.push(parts('.object-tag__string, .object-tag__nail'));
      hangingBoxes.push(parts('.object-tag__string'));
    };
    // At rest (3°). The tag moves only for a moment: let go once at load
    // (-4° to +2.5° about the rest) and nudged when pointed at or tapped
    // (+1.5° to -0.8°), aesthetics 2307b. Its rule is that the swing covers no
    // heading text that was free; that is measured in tests/tag-swing.spec.ts.
    pendulum.style.setProperty('rotate', '0deg', 'important');
    card.style.setProperty('rotate', '3deg', 'important');
    record();
    pendulum.style.removeProperty('rotate');
    card.style.removeProperty('rotate');
    const tagBox = union(tagBoxes);
    const hangingBox = union(hangingBoxes);

    // The bread in the shown loaf photo (or the "foto folgt" area).
    const loaf: string[] = [];
    const photoReach: string[] = [];
    const media = [...document.querySelectorAll('.recipe-hero__photo .recipe-hero__img')].filter(
      shown,
    );
    // N4-02 (Valentin, 2026-12-22): the dimension sheet in the photo's place;
    // its bread is the three drawn views of the loaf.
    if (media[0]?.matches('.loaf-sheet')) {
      const views = [...media[0].querySelectorAll('.drawing__dots')].filter(shown).map(boxOf);
      for (const view of views) {
        const over = overlap(tagBox, view);
        if (over) loaf.push(`laib ${Math.round(over.width)}×${Math.round(over.height)}`);
      }
    }
    // A pending photo ("foto folgt" frame) has no bread to cover.
    else if (loafBoxText !== null && !media[0].matches('.photo-placeholder')) {
      const photo = boxOf(media[0]);
      const [left, top, right, bottom] = loafBoxText.split(' ').map(Number);
      const width = photo.right - photo.left;
      const height = photo.bottom - photo.top;
      const bread: Box = {
        left: photo.left + left * width,
        top: photo.top + top * height,
        right: photo.left + right * width,
        bottom: photo.top + bottom * height,
      };
      const into = overlap(tagBox, photo);
      if (into) photoReach.push(`laib ${Math.round(into.width)}×${Math.round(into.height)}`);
      const over = overlap(tagBox, bread);
      if (over) loaf.push(`laib ${Math.round(over.width)}×${Math.round(over.height)}`);
    }

    // Text and controls of the page (text by its lines, so a short last line counts as short).
    const lines = (element: Element): Box[] => {
      const boxes: Box[] = [];
      const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
      while (walker.nextNode()) {
        const parent = walker.currentNode.parentElement!;
        // The ghost copy of the title's reveal is not text on the page.
        if (!shown(parent) || parent.closest('[aria-hidden="true"]')) continue;
        const range = document.createRange();
        range.selectNodeContents(walker.currentNode);
        for (const { left, top, right, bottom } of range.getClientRects()) {
          boxes.push({ left, top, right, bottom });
        }
      }
      return boxes;
    };
    const obstacles: [string, string, 'lines' | 'box'][] = [
      ['navigation', '.morph-nav__frame--closed', 'box'],
      ['titel', '.page-hero__code', 'lines'],
      ['untertitel', '.page-hero__subtitle, .page-hero__meta', 'lines'],
      // The word only: the frame of a pending photo is the photo, whose top
      // right corner the small tag on phones may cover (Valentin,
      // 2026-12-21); the bread in it is measured above.
      ['foto-folgt', '.recipe-hero__photo .photo-pending-tag', 'box'],
      ['maßlinie', '.recipe-hero__photo .dimension-line', 'box'],
      ['mehl-schalter', '.recipe-toggles__segments', 'box'],
      ['variantentext', '.recipe-variant-info p, .recipe-variant-info a', 'lines'],
      // What stands inside its 2px frame.
      ['stückliste', '.recipe-aside__parts > *, .parts-bar, .starter-aside .parts-list', 'box'],
      ['anschnitt', '.recipe-aside__crumb, .starter-aside__photo', 'box'],
      ['arbeitsplan', '.recipe-work__heading, .plan-toggle__segments, .work-plan', 'box'],
      ['fragen-link', '.lessons-link', 'box'],
      ['starter-glas', '.starter-page__jar', 'box'],
      ['starter-text', '.starter-work', 'box'],
    ];
    const content: string[] = [];
    for (const [name, selector, mode] of obstacles) {
      const hit = [...document.querySelectorAll(selector)]
        .filter(shown)
        .flatMap((element) => (mode === 'lines' ? lines(element) : [boxOf(element)]))
        .some((box) => overlap(hangingBox, box));
      if (hit) content.push(name);
    }

    // The title by its lines: the ink left to right, and top to bottom the
    // line itself, 0.9 of the type size high (the inline box of a line is
    // 1.2 high and reaches into the lines above and below).
    const title = document.querySelector<HTMLElement>('.page-hero__name')!;
    const titleBox = boxOf(title);
    const size = parseFloat(getComputedStyle(title).fontSize);
    const titleLines: { left: number; right: number; bottom: number }[] = [];
    for (const box of lines(title)) {
      const middle = (box.top + box.bottom) / 2;
      const row = Math.round((middle - titleBox.top - 0.45 * size) / (0.9 * size));
      const line = (titleLines[row] ??= {
        left: box.left,
        right: box.right,
        bottom: titleBox.top + (row + 1) * 0.9 * size,
      });
      line.left = Math.min(line.left, box.left);
      line.right = Math.max(line.right, box.right);
    }
    if (
      titleLines.some((line) => overlap(hangingBox, { ...line, top: line.bottom - 0.9 * size }))
    ) {
      content.push('titel');
    }
    // The nail's centre at rest.
    pendulum.style.setProperty('rotate', '0deg', 'important');
    const nailBox = boxOf(nailElement);
    pendulum.style.removeProperty('rotate');
    return {
      loaf,
      content,
      photoReach,
      shownTags: tags.length,
      shownPhotos: media.length,
      tag: [tagBox.left, tagBox.top, tagBox.right, tagBox.bottom].map(Math.round),
      // The tag stays on the page (no horizontal scroll, nothing cut off left).
      onPage: tagBox.left >= 0 && tagBox.right <= document.documentElement.clientWidth,
      pageOverflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
      // How the tag moves now: `release` (let go at load, or held until seen),
      // `rest` after it, `nudge`; `still` with reduced motion.
      motion: moving ? swing : 'still',
      nail: { x: (nailBox.left + nailBox.right) / 2, y: (nailBox.top + nailBox.bottom) / 2 },
      titleLines,
      titleSize: size,
    };
  }, loafBoxOfPhoto);

type Measured = Awaited<ReturnType<typeof measureTag>>;

/**
 * At the heading: the nail sits right under the ink of a title line (`under`:
 * the last line; `beside`: the line before it). The starter page's spot
 * (`line`, apart from the title) is measured in its own test.
 */
function expectNailAtHeading(measured: Measured, at: 'under' | 'beside' | 'line', where: string) {
  const { nail, titleLines } = measured;
  expect(at, `${where}: a recipe's tag hangs at its title`).not.toBe('line');
  const line = at === 'beside' ? titleLines.at(-2) : titleLines.at(-1);
  expect(line, `${where}: the title has the lines of its spot`).toBeTruthy();
  // Under the ink, at least 8px inside its end, and close under the line.
  expect(nail.x, `${where}: nail under the title's ink`).toBeGreaterThanOrEqual(line!.left);
  expect(nail.x, `${where}: nail under the title's ink`).toBeLessThanOrEqual(line!.right - 8);
  expect(nail.y - line!.bottom, `${where}: nail right under the line`).toBeGreaterThanOrEqual(0);
  expect(nail.y - line!.bottom, `${where}: nail right under the line`).toBeLessThanOrEqual(12);
}

/** Bread boxes per "<recipe> <variant>", read from the table of the check page. */
async function readLoafBoxes(page: Page): Promise<Record<string, string>> {
  await page.goto(TAG_PAGE);
  const rows = await page.locator('[data-loaf-row]').evaluateAll((found) =>
    found.map((row) => {
      const { loafRow, loafBox: box } = (row as HTMLElement).dataset;
      return [loafRow!, box!] as const;
    }),
  );
  expect(rows.length).toBeGreaterThan(RECIPE_IDS.length);
  return Object.fromEntries(rows);
}

test.describe('where the tag hangs, measured on the real pages', () => {
  test('recipes: every variant (as visited and by ?variante=) and plan; the tag against bread and page', async ({
    page,
  }, testInfo) => {
    test.setTimeout(240_000);
    const project = testInfo.project.name;
    const errors = collectErrors(page);
    const loafBoxes = await readLoafBoxes(page);
    const found: Record<string, { loaf: string[]; content: string[]; photoReach: string[] }> = {};
    const conflicts: Record<string, string[]> = {};
    for (const id of RECIPE_IDS) {
      const path = `${BASE}rezepte/${id}/`;
      await page.goto(path);
      const options = await page.evaluate(() => ({
        variants: [
          ...new Set(
            [...document.querySelectorAll<HTMLElement>('[data-bakers-fields]')].map(
              (row) => row.dataset.variant!,
            ),
          ),
        ],
        plans: [
          ...new Set(
            [...document.querySelectorAll<HTMLElement>('.plan-toggle__button[data-value]')].map(
              (button) => button.dataset.value!,
            ),
          ),
        ],
      }));
      expect(options.variants.length, id).toBeGreaterThan(0);
      expect(options.plans.length, id).toBeGreaterThan(0);
      // `null`: the page as a normal visit shows it (no query).
      const visits: [string | null, string | null][] = [[null, null]];
      for (const variant of options.variants) {
        for (const plan of options.plans) visits.push([variant, plan]);
      }
      for (const [variant, plan] of visits) {
        await page.goto(variant ? `${path}?variante=${variant}&plan=${plan}` : path);
        await page.evaluate(() => document.fonts.ready);
        const shownVariant = await page
          .locator('[data-recipe]')
          .getAttribute('data-active-variant');
        if (variant) expect(shownVariant, id).toBe(variant);
        const where = `${id} ${shownVariant} ${plan ?? '(besuch)'}`;
        // The tag shows this variant's fields (phones: the small tag, the
        // sheet number only).
        await expect(
          page.locator(`${SHOWN_TAG} [data-bakers-fields][data-variant="${shownVariant}"]:visible`),
          where,
        ).toHaveCount(isMobile(project) ? 0 : 1);
        await page.locator(SHOWN_TAG).scrollIntoViewIfNeeded();
        const key = `${id} ${shownVariant}`;
        expect(loafBoxes[key], `${where}: bread box on the check page`).toBeTruthy();
        const measured = await measureTag(page, loafBoxes[key]);
        expect(measured.shownTags, where).toBe(1);
        expect(measured.shownPhotos, where).toBe(1);
        expect(measured.onPage, where).toBe(true);
        expect(measured.pageOverflow, where).toBeLessThanOrEqual(0);
        if (isReduced(project)) expect(measured.motion, where).toBe('still');
        else expect(['release', 'rest'], where).toContain(measured.motion);
        if (!isMobile(project)) {
          expectNailAtHeading(measured, recipeTagSpot(RECIPES[id]).at, where);
        }
        if (measured.loaf.length || measured.content.length || measured.photoReach.length) {
          found[where] = {
            loaf: measured.loaf,
            content: measured.content,
            photoReach: measured.photoReach,
          };
        }
        const covered = [...measured.loaf.map((entry) => entry.split(' ')[0]), ...measured.content];
        if (covered.length > 0) {
          conflicts[key] = [...new Set([...(conflicts[key] ?? []), ...covered])].sort();
        }
      }
    }
    expect(errors).toEqual([]);
    // For the report: what was measured, per recipe, variant and plan.
    mkdirSync('test-results/objektkarte', { recursive: true });
    writeFileSync(
      `test-results/objektkarte/rezepte-${project}.json`,
      JSON.stringify(found, null, 2),
    );
    const known = Object.fromEntries(
      Object.entries(KNOWN_CONFLICTS[viewportOf(project)]).filter(([key]) => key !== 'starter'),
    );
    expect(conflicts).toEqual(known);
  });

  test('starter: the tag hangs apart from the heading, on the line of the rows, and covers nothing', async ({
    page,
  }, testInfo) => {
    const project = testInfo.project.name;
    const errors = collectErrors(page);
    await page.goto(`${BASE}starter/`);
    await page.evaluate(() => document.fonts.ready);
    await page.locator(SHOWN_TAG).scrollIntoViewIfNeeded();
    const measured = await measureTag(page, null);
    expect(measured.shownTags).toBe(1);
    expect(measured.onPage).toBe(true);
    expect(measured.pageOverflow).toBeLessThanOrEqual(0);
    if (isReduced(project)) expect(measured.motion).toBe('still');
    else expect(['release', 'rest']).toContain(measured.motion);
    if (!isMobile(project)) {
      // Apart from the title (Valentin, 2026-12-21: "Der Text (Untertitel)
      // kommt wieder unter die Überschrift, dafür hängt der Anhänger weiter
      // rechts."): the card's upper left corner on the line where the rhythm
      // rows under the head begin, the nail 20px right of it, at the height
      // of the title.
      expect(STARTER_TAG_SPOT.at).toBe('line');
      const line = measured.titleLines.at(-1)!;
      const rows = (await page.locator('.starter-jar__stages').boundingBox())!;
      expect(measured.nail.x - rows.x, 'starter: nail on the line of the rows').toBeGreaterThan(14);
      expect(measured.nail.x - rows.x, 'starter: nail on the line of the rows').toBeLessThan(26);
      expect(measured.nail.y, 'starter: nail at the height of the title').toBeLessThan(line.bottom);
      expect(measured.nail.y, 'starter: nail at the height of the title').toBeGreaterThan(
        line.bottom - 0.9 * measured.titleSize,
      );
      // The subtitle stands under the title again, left of the tag.
      const subtitle = (await page.locator('.page-hero__subtitle').boundingBox())!;
      expect(subtitle.y, 'starter: subtitle under the title').toBeGreaterThanOrEqual(line.bottom);
      // Z-08 (Valentin, 2026-12-22: "Übernehmen: … Z-08"): the title box moves
      // left by the white before its first letter, so its ink, not its box,
      // stands on the edge of the subtitle.
      const edge = await page
        .locator('.page-hero__name')
        .first()
        .evaluate((el) => -parseFloat(getComputedStyle(el).marginLeft));
      expect(subtitle.x, 'starter: subtitle under the title').toBeCloseTo(line.left + edge, 0);
      expect(
        measured.tag[0] - (subtitle.x + subtitle.width),
        'starter: subtitle left of the tag',
      ).toBeGreaterThanOrEqual(16);
    }
    expect(measured.content).toEqual(KNOWN_CONFLICTS[viewportOf(project)].starter ?? []);
    expect(errors).toEqual([]);
    // No document id twice: the jar of drawing 07 is on the page three times.
    const duplicateIds = await page.evaluate(() => {
      const ids = [...document.querySelectorAll('[id]')].map((element) => element.id);
      return ids.filter((id, index) => ids.indexOf(id) !== index);
    });
    expect(duplicateIds).toEqual([]);
  });

  // The layout is CSS only and has to hold at any window, not just the three
  // of the projects: short, tall and wide ones, and both sides of the
  // breakpoint. One project is enough (the window is set here).
  const WINDOWS = [
    [1024, 768],
    [1259, 800],
    [1260, 800],
    [1280, 1000],
    [1366, 768],
    [1440, 900],
    [1512, 700],
    [1512, 1100],
    [1728, 1000],
    [1920, 1080],
    [2560, 1300],
  ];
  test('other windows: the tag covers nothing at any of them', async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== 'desktop', 'sets its own windows');
    test.setTimeout(240_000);
    const loafBoxes = await readLoafBoxes(page);
    for (const [width, height] of WINDOWS) {
      await page.setViewportSize({ width, height });
      const atHeading = width >= TAG_AT_HEADING.minWidth && height >= TAG_AT_HEADING.minHeight;
      for (const id of RECIPE_IDS) {
        await page.goto(`${BASE}rezepte/${id}/`);
        await page.evaluate(() => document.fonts.ready);
        const where = `${id} at ${width}×${height}`;
        const variant = await page.locator('[data-recipe]').getAttribute('data-active-variant');
        const spot = await page
          .locator(SHOWN_TAG)
          .evaluate((tag) => tag.closest<HTMLElement>('[data-tag-spot]')!.dataset.tagSpot);
        expect(spot, where).toBe(atHeading ? 'heading' : 'flow');
        await page.locator(SHOWN_TAG).scrollIntoViewIfNeeded();
        const measured = await measureTag(page, loafBoxes[`${id} ${variant}`]);
        expect(measured.shownTags, where).toBe(1);
        expect(measured.onPage, where).toBe(true);
        expect(measured.pageOverflow, where).toBeLessThanOrEqual(0);
        expect(measured.loaf, where).toEqual([]);
        expect(measured.content, where).toEqual([]);
      }
      await page.goto(`${BASE}starter/`);
      await page.evaluate(() => document.fonts.ready);
      await page.locator(SHOWN_TAG).scrollIntoViewIfNeeded();
      const starter = await measureTag(page, null);
      expect(starter.shownTags, `starter at ${width}×${height}`).toBe(1);
      expect(starter.content, `starter at ${width}×${height}`).toEqual([]);
    }
  });
});
