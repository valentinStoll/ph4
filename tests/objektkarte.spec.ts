import type { Page } from '@playwright/test';
import { test, expect } from './fixtures';
import { basePath } from '../scripts/serve-dist.mjs';

// Objektkarte (Schriftfeld), Valentin's order of 2026-12-20, point 6: one grid
// on the recipe pages, the bread of the flour finder top right, and the two
// hang-tag variants on the check page /test/objektkarte/.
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
    }
    expect(errors).toEqual([]);
    // No document id twice (one clip path per drawing).
    const duplicateIds = await page.evaluate(() => {
      const ids = [...document.querySelectorAll('[id]')].map((element) => element.id);
      return ids.filter((id, index) => ids.indexOf(id) !== index);
    });
    expect(duplicateIds).toEqual([]);
  });

  test('the hole is top right, outside the bread, and the tag is slightly turned', async ({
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
        mask: getComputedStyle(card).maskImage || getComputedStyle(card).webkitMaskImage,
        fromRight: cardBox.right - eyelet.x,
        fromTop: eyelet.y - cardBox.top,
        cardWidth: cardBox.width,
        clearOfBread: eyelet.box.bottom <= bread.top,
        animations: card.getAnimations().length,
      };
    });
    expect(geometry.rotate).toBe('-2.5deg');
    expect(geometry.mask).toContain('radial-gradient');
    expect(geometry.fromRight).toBeLessThan(geometry.cardWidth / 4);
    expect(geometry.fromTop).toBeLessThan(40);
    expect(geometry.clearOfBread).toBe(true);
    // a) hangs still.
    expect(geometry.animations).toBe(0);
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
      const running = (target: HTMLElement) =>
        target.getAnimations().filter((animation) => animation.playState === 'running').length;
      return {
        running: running(pendulum) + running(card),
        names: [getComputedStyle(pendulum).animationName, getComputedStyle(card).animationName],
        easing: getComputedStyle(card).animationTimingFunction,
        pivotOffset: Math.hypot(originX - eyeletX, originY - eyeletY),
        rotate: getComputedStyle(card).rotate,
      };
    });
    expect(state.pivotOffset).toBeLessThanOrEqual(1);
    if (isReduced(testInfo.project.name)) {
      expect(state.running).toBe(0);
      expect(state.names).toEqual(['none', 'none']);
      // At rest: the angle of variant a.
      expect(state.rotate).toBe('-2.5deg');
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
      expect(angles[1]).toBeCloseTo(-2.5, 1);
      expect(Math.min(...angles)).toBeCloseTo(-3.5, 1);
      expect(Math.max(...angles)).toBeCloseTo(-1.5, 1);
    }
  });
});
