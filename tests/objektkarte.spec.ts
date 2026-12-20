import { mkdirSync, writeFileSync } from 'node:fs';
import type { Page } from '@playwright/test';
import { test, expect } from './fixtures';
import { basePath } from '../scripts/serve-dist.mjs';
import { formatLoafBox, loafBox } from '../src/lib/loafBox';
import { OBJECT_TAG_PLACEMENTS, knownConflicts } from '../src/lib/objectTagPlacements';

// Objektkarte (Schriftfeld), Valentin's order of 2026-12-20, point 6: one grid
// on the recipe pages, the bread of the flour finder top right, and the hang
// tag on the check pages under /test/objektkarte/: the tag itself (hole and
// string left, smaller card) and the proposals where it could hang on a recipe
// page, each measured against the bread in every photo.
const BASE = basePath();
const TAG_PAGE = `${BASE}test/objektkarte/`;
const RECIPES = [
  'br-01-weizenbrot',
  'br-02-vollkornbrot',
  'br-03-roggenmischbrot',
  'br-04-saatenbrot',
  'br-05-sauerteig-toast',
  'br-06-focaccia',
  'br-07-ciabatta',
];
const isMobile = (project: string) => project.startsWith('mobile');
const isReduced = (project: string) => project.endsWith('-reduced');

/** Console errors and page errors while the page is open. */
function collectErrors(page: Page): string[] {
  const errors: string[] = [];
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text());
  });
  page.on('pageerror', (error) => errors.push(String(error)));
  return errors;
}

/** The visible cells of the card and its frame, rounded to half pixels. */
const cardGeometry = (page: Page) =>
  page.locator('.recipe-aside .title-block').evaluate((block) => {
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
  test('one grid: two columns, one rule, one row height, one type', async ({ page }, testInfo) => {
    const mobile = isMobile(testInfo.project.name);
    for (const id of RECIPES) {
      await page.goto(`${BASE}rezepte/${id}/`);
      await page.evaluate(() => document.fonts.ready);
      const variants = await page
        .locator('.recipe-aside [data-bakers-fields]')
        .evaluateAll((rows) => rows.map((row) => (row as HTMLElement).dataset.variant!));
      for (const variant of variants) {
        await page.goto(`${BASE}rezepte/${id}/?variante=${variant}`);
        await page.evaluate(() => document.fonts.ready);
        const where = `${id} ${variant}`;
        const card = await cardGeometry(page);
        // Inside the 2px frame: the columns are the halves, the sheet 1px wider.
        const inner = card.width - 4;
        const middle = (inner + 1) / 2 + 2;
        for (const cell of card.cells) {
          expect([2, middle], `${where}: cell starts on a column`).toContainEqual(
            expect.closeTo(cell.left, 0),
          );
          expect([middle, card.width - 1], `${where}: cell ends on a column`).toContainEqual(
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
        // The bread: top right, inside the frame.
        expect(card.drawing, `${where}: bread drawing`).toBeTruthy();
        const drawing = card.drawing!;
        expect(drawing.width, where).toBeGreaterThanOrEqual(100);
        expect(drawing.right, where).toBeLessThanOrEqual(card.width - 2);
        expect(drawing.left, where).toBeGreaterThanOrEqual(card.width / 2);
        expect(drawing.top, where).toBeGreaterThanOrEqual(2);
        if (!mobile) {
          // It stands on the rule under the object name and keeps clear of the name.
          expect(Math.abs(drawing.bottom - (card.topBottom - 1)), where).toBeLessThanOrEqual(1);
          expect(card.headRight!, where).toBeLessThanOrEqual(drawing.left);
        }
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
    const onCard = await shape('.recipe-aside .title-block__drawing svg');
    await page.goto(TAG_PAGE);
    expect(await shape('[data-tag-check="BR-05"] .title-block__drawing svg')).toBe(onCard);
    expect(await shape('[data-tag-check="BR-01"] .title-block__drawing svg')).not.toBe(onCard);
  });
});

test.describe('Objektkarte on the starter page', () => {
  test('the jar of work-step drawing 07 stands top right, the grid is the same', async ({
    page,
  }, testInfo) => {
    await page.goto(`${BASE}starter/`);
    await page.evaluate(() => document.fonts.ready);
    const card = await page.locator('.starter-aside .title-block').evaluate((block) => {
      const frame = block.getBoundingClientRect();
      const holder = block.querySelector('.starter-card-drawing')!;
      const shown = [...holder.querySelectorAll<SVGElement>('svg.drawing')].filter(
        (svg) => svg.getClientRects().length > 0,
      );
      const jar = holder.getBoundingClientRect();
      const field = block.querySelector('.title-block__grid .title-block__field')!;
      const top = block.querySelector('.title-block__top')!.getBoundingClientRect();
      return {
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
        },
        fieldHeight: field.getBoundingClientRect().height,
        fieldRight: field.getBoundingClientRect().right - frame.left,
        topBottom: top.bottom - frame.top,
        ascii: block.querySelectorAll('[data-starter-jar]').length,
      };
    });
    expect(card.shownFrames).toEqual(['mark']);
    expect(card.text).toBe('');
    expect(card.hidden).toBe('true');
    expect(card.ascii).toBe(0);
    expect(card.jar.left).toBeGreaterThanOrEqual(card.width / 2);
    expect(card.jar.right).toBeLessThanOrEqual(card.width - 2);
    expect(card.jar.top).toBeGreaterThanOrEqual(2);
    if (isMobile(testInfo.project.name)) {
      // blatt left, the jar right, both two rows high, as on the recipe pages.
      expect(card.fieldHeight).toBe(100);
      expect(Math.abs(card.fieldRight - card.width / 2)).toBeLessThanOrEqual(1.5);
      expect(card.jar.bottom).toBeLessThanOrEqual(card.height - 2);
    } else {
      // The jar stands on the rule under the object name; blatt has the common row height.
      expect(Math.abs(card.jar.bottom - (card.topBottom - 1))).toBeLessThanOrEqual(1);
      expect(card.fieldHeight).toBe(57);
    }
  });
});

test.describe('/test/objektkarte/: the card as a hang tag', () => {
  test('renders a and b for three recipes without console errors', async ({ page }) => {
    const errors = collectErrors(page);
    await page.goto(TAG_PAGE);
    await page.evaluate(() => document.fonts.ready);
    await expect(page.locator('[data-tag-check]')).toHaveCount(3);
    for (const code of ['BR-01', 'BR-05', 'BR-07']) {
      const section = page.locator(`[data-tag-check="${code}"]`);
      await expect(section.locator('.object-tag')).toHaveCount(2);
      await expect(section.locator('.object-tag--hanging')).toHaveCount(1);
      await expect(section.locator('.object-tag .title-block').first()).toContainText(code);
      await expect(section.locator('.object-tag__string')).toHaveCount(2);
      await expect(section.locator('.object-tag__nail')).toHaveCount(1);
    }
    expect(errors).toEqual([]);
    // No document id twice (one clip path per drawing).
    const duplicateIds = await page.evaluate(() => {
      const ids = [...document.querySelectorAll('[id]')].map((element) => element.id);
      return ids.filter((id, index) => ids.indexOf(id) !== index);
    });
    expect(duplicateIds).toEqual([]);
    // Every proposal and recipe is linked from the overview.
    await expect(page.locator('[data-placement-link]')).toHaveCount(
      OBJECT_TAG_PLACEMENTS.length * RECIPES.length,
    );
  });

  test('the hole is top left, outside the bread, and the tag hangs down to the right', async ({
    page,
  }) => {
    await page.goto(TAG_PAGE);
    await page.evaluate(() => document.fonts.ready);
    const tag = page.locator('[data-tag-check="BR-05"] [data-tag-variant="a"] .object-tag');
    const geometry = await tag.evaluate((element) => {
      const card = element.querySelector<HTMLElement>('.object-tag__card')!;
      const centre = (found: Element) => {
        const box = found.getBoundingClientRect();
        return { x: box.left + box.width / 2, y: box.top + box.height / 2, box };
      };
      const eyelet = centre(element.querySelector('.object-tag__eyelet')!);
      const bread = element.querySelector('.title-block__drawing svg')!.getBoundingClientRect();
      const cardBox = card.getBoundingClientRect();
      return {
        rotate: getComputedStyle(card).rotate,
        mask:
          getComputedStyle(card).getPropertyValue('mask-image') ||
          getComputedStyle(card).getPropertyValue('-webkit-mask-image'),
        fromLeft: eyelet.x - cardBox.left,
        fromTop: eyelet.y - cardBox.top,
        cardWidth: cardBox.width,
        layoutWidth: card.offsetWidth,
        clearOfBread: eyelet.box.bottom <= bread.top,
        animations: card.getAnimations().length,
      };
    });
    // Clockwise about the hole: the right side drops.
    expect(geometry.rotate).toBe('3deg');
    expect(geometry.mask).toContain('radial-gradient');
    expect(geometry.fromLeft).toBeLessThan(geometry.cardWidth / 4);
    expect(geometry.fromTop).toBeLessThan(40);
    expect(geometry.clearOfBread).toBe(true);
    // Smaller than the Schriftfeld of the recipe page (381 to 408px wide on desktop).
    expect(geometry.layoutWidth).toBeLessThanOrEqual(256);
    // a) hangs still.
    expect(geometry.animations).toBe(0);
  });

  test('smaller card: every text of the Schriftfeld is there, in sizes of the type scale', async ({
    page,
  }, testInfo) => {
    const mobile = isMobile(testInfo.project.name);
    const cardTexts = (selector: string) =>
      page.locator(selector).evaluate((block) => {
        const shown = [...block.querySelectorAll<HTMLElement>('dt, dd')].filter(
          (cell) => cell.getClientRects().length > 0,
        );
        return {
          texts: shown.map((cell) => cell.textContent!.trim()),
          sizes: [...new Set(shown.map((cell) => getComputedStyle(cell).fontSize))].sort(),
          // No value is cut off or pushed out of its cell.
          clipped: shown
            .filter((cell) => cell.scrollWidth > cell.clientWidth + 1)
            .map((cell) => cell.textContent!.trim()),
          nameLines: (() => {
            const name = block.querySelector('.title-block__object');
            if (!name || name.getClientRects().length === 0) return 1;
            const range = document.createRange();
            range.selectNodeContents(name);
            return new Set([...range.getClientRects()].map((rect) => Math.round(rect.top))).size;
          })(),
        };
      });
    for (const id of RECIPES) {
      await page.goto(`${BASE}rezepte/${id}/`);
      await page.evaluate(() => document.fonts.ready);
      const onPage = await cardTexts('.recipe-aside .title-block');
      await page.goto(`${BASE}test/objektkarte/stueckliste/${id}/`);
      await page.evaluate(() => document.fonts.ready);
      const onTag = await cardTexts('.tag-spot--aside .title-block');
      expect(onTag.texts, id).toEqual(onPage.texts);
      expect(onTag.clipped, id).toEqual([]);
      expect(onTag.nameLines, id).toBe(1);
      // Label 9px, value 11px, object name 20px (hidden on phones, as on the page).
      expect(onTag.sizes, id).toEqual(mobile ? ['11px', '9px'] : ['11px', '20px', '9px']);
    }
  });

  test('b sways about the hole; reduced motion stops it', async ({ page }, testInfo) => {
    await page.goto(TAG_PAGE);
    const tag = page.locator('[data-tag-check="BR-01"] .object-tag--hanging');
    const state = await tag.evaluate((element) => {
      const pendulum = element.querySelector<HTMLElement>('.object-tag__pendulum')!;
      const card = element.querySelector<HTMLElement>('.object-tag__card')!;
      const eyelet = element.querySelector('.object-tag__eyelet')!;
      // The pivot of the card in its own box, against the eyelet's centre (untransformed layout).
      const [originX, originY] = getComputedStyle(card).transformOrigin.split(' ').map(parseFloat);
      const strip = eyelet.parentElement as HTMLElement;
      const ring = eyelet as HTMLElement;
      const eyeletX = strip.offsetLeft + ring.offsetLeft + ring.offsetWidth / 2;
      const eyeletY = strip.offsetTop + ring.offsetTop + ring.offsetHeight / 2;
      // The pivot of the string: the nail.
      const nail = element.querySelector<HTMLElement>('.object-tag__nail')!;
      const [swingX, swingY] = getComputedStyle(pendulum)
        .transformOrigin.split(' ')
        .map(parseFloat);
      const running = (target: HTMLElement) =>
        target.getAnimations().filter((animation) => animation.playState === 'running').length;
      return {
        running: running(pendulum) + running(card),
        names: [getComputedStyle(pendulum).animationName, getComputedStyle(card).animationName],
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
      expect(state.running).toBe(0);
      expect(state.names).toEqual(['none', 'none']);
      // At rest: the angle of variant a.
      expect(state.rotate).toBe('3deg');
    } else {
      expect(state.running).toBe(2);
      expect(state.names).toEqual(['object-tag-swing', 'object-tag-turn']);
      expect(state.easing).toContain('cubic-bezier');
      // Subtle: never more than 1° either side of rest. The turn starts 950 ms
      // in (negative delay), so the ends of the swing are at 1650 and 4250 ms.
      const angles: number[] = [];
      for (const time of [1650, 2950, 4250]) {
        angles.push(
          await tag.locator('.object-tag__card').evaluate((card, ms) => {
            const [animation] = card.getAnimations();
            animation.pause();
            animation.currentTime = ms;
            return parseFloat(getComputedStyle(card).rotate);
          }, time),
        );
      }
      expect(angles[1]).toBeCloseTo(3, 1);
      expect(Math.min(...angles)).toBeCloseTo(2, 1);
      expect(Math.max(...angles)).toBeCloseTo(4, 1);
    }
  });
});

/**
 * What the hang tag of a proposal page covers. The tag is its card, both
 * strands of the string and the nail, taken at both ends of the swing (the
 * union of the four extreme positions) or at rest under reduced motion.
 *   - `loaf`: the box of the bread (data-loaf-box) of every shown photo that
 *     the tag's box overlaps, loaf photo of the head and crumb photo;
 *   - `content`: text and controls of the page under the tag's box;
 *   - `photoReach`: how far the tag reaches into a photo, in px.
 */
const measureTag = (page: Page) =>
  page.evaluate(() => {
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
    /** Overlap of two boxes: width and height of the shared area, 0 when apart. */
    const overlap = (a: Box, b: Box) => {
      const width = Math.min(a.right, b.right) - Math.max(a.left, b.left);
      const height = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top);
      return width > 0 && height > 0 ? { width, height } : null;
    };
    const tag = [...document.querySelectorAll<HTMLElement>('.tag-spot .object-tag')].find(shown)!;
    const pendulum = tag.querySelector<HTMLElement>('.object-tag__pendulum')!;
    const card = tag.querySelector<HTMLElement>('.object-tag__card')!;
    const parts = (selector: string) => union([card, ...tag.querySelectorAll(selector)].map(boxOf));
    const swing = pendulum.getAnimations()[0];
    const turn = card.getAnimations()[0];
    // With the nail (against the bread) and without (against the page: the
    // nail sits in what the tag hangs from, the frame of the Stückliste).
    const tagBoxes: Box[] = [];
    const hangingBoxes: Box[] = [];
    const record = () => {
      tagBoxes.push(parts('.object-tag__string, .object-tag__nail'));
      hangingBoxes.push(parts('.object-tag__string'));
    };
    if (swing && turn) {
      const half = Number(swing.effect!.getComputedTiming().duration);
      for (const swingAt of [0, half]) {
        for (const turnAt of [0, half]) {
          swing.pause();
          turn.pause();
          swing.currentTime = swingAt;
          turn.currentTime = turnAt;
          record();
        }
      }
      swing.play();
      turn.play();
    } else {
      record();
    }
    const tagBox = union(tagBoxes);
    const hangingBox = union(hangingBoxes);

    // The bread in every shown photo.
    const loaf: string[] = [];
    const photoReach: string[] = [];
    for (const holder of document.querySelectorAll<HTMLElement>('[data-loaf-box]')) {
      const img = holder.matches('img') ? holder : holder.querySelector('img')!;
      if (!shown(img)) continue;
      const photo = boxOf(img);
      const [left, top, right, bottom] = holder.dataset.loafBox!.split(' ').map(Number);
      const width = photo.right - photo.left;
      const height = photo.bottom - photo.top;
      const bread: Box = {
        left: photo.left + left * width,
        top: photo.top + top * height,
        right: photo.left + right * width,
        bottom: photo.top + bottom * height,
      };
      const kind = holder.matches('img') ? 'laib' : 'anschnitt';
      const into = overlap(tagBox, photo);
      if (into) photoReach.push(`${kind} ${Math.round(into.width)}×${Math.round(into.height)}`);
      const over = overlap(tagBox, bread);
      if (over) loaf.push(`${kind} ${Math.round(over.width)}×${Math.round(over.height)}`);
    }

    // Text and controls of the page (text by its lines, so a short last line counts as short).
    const lines = (element: Element): Box[] => {
      const range = document.createRange();
      range.selectNodeContents(element);
      return [...range.getClientRects()].map(({ left, top, right, bottom }) => ({
        left,
        top,
        right,
        bottom,
      }));
    };
    const obstacles: [string, string, 'lines' | 'box'][] = [
      ['navigation', '.morph-nav__frame--closed', 'box'],
      ['titel', '.page-hero__code, .page-hero__name', 'lines'],
      ['untertitel', '.page-hero__subtitle, .page-hero__meta', 'lines'],
      ['maßlinie', '.recipe-hero__photo .dimension-line', 'box'],
      ['mehl-schalter', '.recipe-toggles__segments', 'box'],
      ['variantentext', '.recipe-variant-info p, .recipe-variant-info a', 'lines'],
      // What stands inside its 2px frame.
      ['stückliste', '.recipe-aside__parts > *', 'box'],
      ['arbeitsplan', '.recipe-work__heading, .plan-toggle__segments, .work-plan', 'box'],
      ['fragen-link', '.lessons-link', 'box'],
    ];
    const content: string[] = [];
    for (const [name, selector, mode] of obstacles) {
      const hit = [...document.querySelectorAll(selector)]
        .filter(shown)
        .flatMap((element) => (mode === 'lines' ? lines(element) : [boxOf(element)]))
        .some((box) => overlap(hangingBox, box));
      if (hit) content.push(name);
    }
    return {
      loaf,
      content,
      photoReach,
      tag: [tagBox.left, tagBox.top, tagBox.right, tagBox.bottom].map(Math.round),
      // The tag stays on the page (no horizontal scroll, nothing cut off left).
      onPage: tagBox.left >= 0 && tagBox.right <= document.documentElement.clientWidth,
      running: [...pendulum.getAnimations(), ...card.getAnimations()].filter(
        (animation) => animation.playState === 'running',
      ).length,
    };
  });

test.describe('/test/objektkarte/<vorschlag>/<rezept>/: where the tag hangs', () => {
  test('the bread box on the page is the one measured in the photo file', async ({ page }) => {
    await page.goto(`${BASE}test/objektkarte/stueckliste/br-01-weizenbrot/?variante=herzhaft`);
    const onPage = await page
      .locator('.recipe-hero__img[data-loaf-box]:visible')
      .getAttribute('data-loaf-box');
    const box = await loafBox('/photos/weizenbrot.jpg');
    expect(onPage).toBe(formatLoafBox(box));
    // The Landbrot leaves a fifth of the photo free above it and less than a tenth left.
    expect(box.top).toBeGreaterThan(0.2);
    expect(box.left).toBeLessThan(0.1);
    expect(box.right).toBeGreaterThan(0.85);
  });

  for (const placement of OBJECT_TAG_PLACEMENTS) {
    test(`${placement.id}: renders for every recipe, variant and plan; the tag against bread and page`, async ({
      page,
    }, testInfo) => {
      test.setTimeout(180_000);
      const project = testInfo.project.name;
      const errors = collectErrors(page);
      const found: Record<string, { loaf: string[]; content: string[]; photoReach: string[] }> = {};
      for (const id of RECIPES) {
        const path = `${BASE}test/objektkarte/${placement.id}/${id}/`;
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
            ...document.querySelectorAll<HTMLElement>('.plan-toggle__button[data-value]'),
          ].map((button) => button.dataset.value!),
        }));
        expect(options.variants.length, id).toBeGreaterThan(0);
        expect(options.plans.length, id).toBeGreaterThan(0);
        for (const variant of options.variants) {
          for (const plan of options.plans) {
            const where = `${id} ${variant} ${plan}`;
            await page.goto(`${path}?variante=${variant}&plan=${plan}`);
            await page.evaluate(() => document.fonts.ready);
            // The page follows the URL: this variant's fields and photo show.
            await expect(
              page.locator(`.tag-spot [data-bakers-fields][data-variant="${variant}"]:visible`),
              where,
            ).toHaveCount(1);
            // One tag shows, with string and nail.
            await expect(page.locator('.tag-spot .object-tag--hanging:visible'), where).toHaveCount(
              1,
            );
            await page.locator('.tag-spot .object-tag:visible').scrollIntoViewIfNeeded();
            const measured = await measureTag(page);
            expect(measured.onPage, where).toBe(true);
            expect(measured.running, where).toBe(isReduced(project) ? 0 : 2);
            if (measured.loaf.length || measured.content.length || measured.photoReach.length) {
              found[where] = {
                loaf: measured.loaf,
                content: measured.content,
                photoReach: measured.photoReach,
              };
            }
          }
        }
      }
      expect(errors).toEqual([]);
      // For the report: what was measured, per recipe, variant and plan.
      mkdirSync('test-results/objektkarte', { recursive: true });
      writeFileSync(
        `test-results/objektkarte/${placement.id}-${project}.json`,
        JSON.stringify(found, null, 2),
      );
      // Covered bread and covered page content, by recipe and variant (any plan).
      const conflicts: Record<string, string[]> = {};
      for (const [where, result] of Object.entries(found)) {
        const [id, variant] = where.split(' ');
        const covered = [...result.loaf.map((entry) => entry.split(' ')[0]), ...result.content];
        if (covered.length === 0) continue;
        const key = `${id} ${variant}`;
        conflicts[key] = [...new Set([...(conflicts[key] ?? []), ...covered])].sort();
      }
      expect(conflicts).toEqual(knownConflicts(placement.id, project));
    });
  }
});
