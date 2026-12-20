import type { Locator, Page } from '@playwright/test';
import { test, expect } from './fixtures';
import { basePath } from '../scripts/serve-dist.mjs';
import { STEP_CAROUSEL_INTERVAL_MS, STEP_CAROUSEL_RESUME_MS } from '../src/lib/stepCarousel';

// The step carousel of the work plan (Valentin, 2026-12-20;
// src/components/StepCarousel.astro, src/lib/stepCarousel.ts): a box at the
// far right of the plan with one frame at a time, two arrows and the position
// ("2 / 8") instead of dots, the frames change by themselves while the step is
// in view and go on about 5 s after a click. The starter page shows drawing 07
// the same way. Which drawing stands at which step:
// tests/step-graphics.spec.ts and tests/step-drawings.spec.ts.
const recipeUrl = (slug: string, query = '') => `${basePath()}rezepte/${slug}/${query}`;
const BR01 = recipeUrl('br-01-weizenbrot');
const isMobile = (projectName: string) => projectName.startsWith('mobile');
const isReduced = (projectName: string) => projectName.endsWith('-reduced');

async function openPage(page: Page, url: string) {
  await page.goto(url);
  await page.evaluate(() => document.fonts.ready);
  await expect(page.locator('[data-step-carousel][data-ready]').first()).toBeAttached();
}

/** The carousel of a step in the visible plan. */
const carouselOf = (page: Page, step: string) =>
  page.locator(`.work-plan__table:not([hidden]) [data-step-carousel][data-step="${step}"]`);

/** The two arrows of a carousel. */
const arrowsOf = (carousel: Locator) => ({
  previous: carousel.locator('[data-carousel-arrow="previous"]'),
  next: carousel.locator('[data-carousel-arrow="next"]'),
});

/** Clicks the "next" arrow until frame `index` shows (from a lower frame). */
async function stepTo(carousel: Locator, index: number) {
  const { next } = arrowsOf(carousel);
  for (let at = (await stateOf(carousel)).index; at < index; at += 1) await next.click();
}

/** What a carousel shows right now: the frames at full opacity, the label, the position. */
const stateOf = (carousel: Locator) =>
  carousel.evaluate((root) => {
    const plain = (text: string | null | undefined) => (text ?? '').replace(/\s+/g, ' ').trim();
    const shown = (element: Element) => getComputedStyle(element).opacity === '1';
    const frames = [...root.querySelectorAll('.step-graphic__frame')];
    return {
      frames: frames.length,
      shownFrames: frames.flatMap((frame, index) => (shown(frame) ? [index] : [])),
      caption: [
        ...(frames
          .find(shown)
          ?.querySelectorAll('.step-graphic__caption > span, .step-graphic-06__time') ?? []),
      ]
        .map((part) => plain(part.textContent))
        .join(' '),
      labels: [...root.querySelectorAll('.step-carousel__label')]
        .filter(shown)
        .map((label) => plain(label.textContent)),
      notes: [...root.querySelectorAll('.step-graphic__note')].filter(shown).length,
      position: plain(root.querySelector('[data-carousel-position]')?.textContent),
      dots: root.querySelectorAll('.step-carousel__dot, .step-carousel__dots').length,
      index: Number((root as HTMLElement).dataset.index),
    };
  });

/** Waits until the crossfade has ended and frame `index` is the only one shown. */
async function expectFrame(carousel: Locator, index: number) {
  await expect.poll(async () => (await stateOf(carousel)).shownFrames).toEqual([index]);
}

test('one frame at a time in a box, the move of the hands above it, two arrows and the position, no dots', async ({
  page,
}) => {
  await openPage(page, BR01);
  for (const [step, first] of [
    ['060', 'Dehnen'],
    // Valentin's short titles (2026-12-20): "Einrollen", "Spannen".
    ['070', 'Einrollen'],
    ['090', 'Vom Gärkorb in den Topf'],
  ] as const) {
    const carousel = carouselOf(page, step);
    const state = await stateOf(carousel);
    // The first frame of the first drawing shows; one label, one note.
    expect(state.shownFrames, step).toEqual([0]);
    expect(state.labels).toEqual([first]);
    expect(state.notes).toBe(1);
    expect(state.position).toBe(`1 / ${state.frames}`);
    expect(state.dots, 'no dots').toBe(0);
    // Two arrows in a named group, each a real button with a name.
    const controls = carousel.locator('.step-carousel__controls');
    await expect(controls).toHaveAttribute('role', 'group');
    await expect(controls).toHaveAttribute('aria-label', `Bilder zu Schritt ${step}`);
    await expect(carousel.locator('button')).toHaveCount(2);
    const { previous, next } = arrowsOf(carousel);
    await expect(previous).toHaveAttribute('aria-label', 'Vorheriges Bild');
    await expect(next).toHaveAttribute('aria-label', 'Nächstes Bild');
    // The arrow is the one of the drawings: a 1px line and a filled head of 7 by 5px.
    const head = await next.locator('.step-carousel__arrow-head').evaluate((path) => {
      const box = (path as SVGGraphicsElement).getBBox();
      return { width: box.width, height: box.height, fill: getComputedStyle(path).fill };
    });
    expect(head).toEqual({ width: 7, height: 5, fill: 'rgb(17, 17, 17)' });
    // The box: 2px ink frame on the sheet tone, like the equipment sheet.
    const box = await carousel.evaluate((root) => {
      const style = getComputedStyle(root);
      return {
        border: `${style.borderTopWidth} ${style.borderTopStyle} ${style.borderTopColor}`,
        ground: style.backgroundColor,
        radius: style.borderRadius,
      };
    });
    expect(box).toEqual({
      border: '2px solid rgb(17, 17, 17)',
      ground: 'rgb(236, 234, 228)',
      radius: '0px',
    });
  }
  // The titles of the form step, in the order of the work.
  expect(
    await carouselOf(page, '070')
      .locator('.step-carousel__label')
      .evaluateAll((labels) => labels.map((label) => label.textContent)),
  ).toEqual(['Einrollen', 'Spannen', 'Vernähen']);
  // A step with one picture has a box and no arrows (the toast's kneading machine).
  await openPage(page, recipeUrl('br-05-sauerteig-toast'));
  await expect(carouselOf(page, '040').locator('button')).toHaveCount(0);
  await expect(carouselOf(page, '040').locator('.step-carousel__label')).toHaveText('Kneten');
});

test('the arrows step through the frames: Dehnen, Falten (Coil Folds), the Stockgare, and round', async ({
  page,
}) => {
  await openPage(page, BR01);
  const carousel = carouselOf(page, '060');
  const { previous, next } = arrowsOf(carousel);
  await next.click();
  await expectFrame(carousel, 1);
  expect(await stateOf(carousel)).toMatchObject({
    labels: ['Dehnen'],
    caption: '2 hochziehen',
    position: '2 / 8',
  });
  // A screen reader hears where the series stands after a step by hand.
  await expect(carousel.locator('[data-carousel-status]')).toHaveText('Bild 2 von 8: Dehnen');
  await stepTo(carousel, 4);
  await expectFrame(carousel, 4);
  expect(await stateOf(carousel)).toMatchObject({
    labels: ['Falten (Coil Folds)'],
    caption: '2 anheben',
    position: '5 / 8',
    notes: 1,
  });
  await stepTo(carousel, 7);
  await expectFrame(carousel, 7);
  expect((await stateOf(carousel)).labels).toEqual(['Stockgare']);
  // After the last frame comes the first, before the first the last.
  await next.click();
  await expectFrame(carousel, 0);
  await previous.click();
  await expectFrame(carousel, 7);
  expect((await stateOf(carousel)).position).toBe('8 / 8');
});

test('keyboard: both arrows are tab stops, arrow keys step, Home and End, visible focus', async ({
  page,
}, testInfo) => {
  test.skip(isMobile(testInfo.project.name), 'keyboard on the laptop');
  await openPage(page, BR01);
  const carousel = carouselOf(page, '060');
  const { previous, next } = arrowsOf(carousel);
  await previous.focus();
  await page.keyboard.press('Tab');
  await expect(next).toBeFocused();
  await page.keyboard.press('ArrowRight');
  await expectFrame(carousel, 1);
  // The focus stays on the arrow.
  await expect(next).toBeFocused();
  await page.keyboard.press('ArrowLeft');
  await page.keyboard.press('ArrowLeft');
  // Before the first comes the last.
  await expectFrame(carousel, 7);
  await page.keyboard.press('Home');
  await expectFrame(carousel, 0);
  await page.keyboard.press('End');
  await expectFrame(carousel, 7);
  await page.keyboard.press('Enter');
  await expectFrame(carousel, 0);
  // Viewfinder corners (SPEC focus): the ::after of the focused arrow, inside the box.
  const corners = await next.evaluate((arrow) => {
    const style = getComputedStyle(arrow, '::after');
    return { drawn: style.content !== 'none', color: style.backgroundImage };
  });
  expect(corners.drawn).toBe(true);
  expect(corners.color).toContain('rgb(26, 53, 196)');
  // Tab leaves the box.
  await page.keyboard.press('Tab');
  expect(
    await page.evaluate(
      () =>
        document.activeElement?.closest('[data-step-carousel]')?.getAttribute('data-step') ?? '',
    ),
  ).not.toBe('060');
});

test.describe('the run', () => {
  test.beforeEach(({}, testInfo) => {
    test.skip(isReduced(testInfo.project.name), 'no run with reduced motion (own test below)');
  });

  /**
   * Opens BR-01, stops the clock (from here the test drives it) and brings
   * the fold step into view. The page's one clock ticks every 1.5 s from the
   * load on, so the first tick comes within the first 1.5 s the test runs.
   */
  async function openWithClock(page: Page) {
    await page.clock.install();
    await openPage(page, BR01);
    await page.clock.pauseAt(await page.evaluate(() => Date.now() + 10_000));
    const carousel = carouselOf(page, '060');
    await carousel.evaluate((root) => root.scrollIntoView({ block: 'center' }));
    // The observer reports the step in view within the next frames (real time).
    await page.waitForTimeout(300);
    return carousel;
  }

  test('about every 1.5 s the next frame, round and round, only while the step is in view', async ({
    page,
  }) => {
    const carousel = await openWithClock(page);
    expect((await stateOf(carousel)).index).toBe(0);
    await page.clock.runFor(STEP_CAROUSEL_INTERVAL_MS);
    expect((await stateOf(carousel)).index, 'one frame per interval').toBe(1);
    expect((await stateOf(carousel)).position).toBe('2 / 8');
    // Not before its time: just under an interval later it still shows the same frame.
    await page.clock.runFor(STEP_CAROUSEL_INTERVAL_MS - 10);
    expect((await stateOf(carousel)).index).toBe(1);
    await page.clock.runFor(10);
    expect((await stateOf(carousel)).index).toBe(2);
    await page.clock.runFor(STEP_CAROUSEL_INTERVAL_MS);
    expect((await stateOf(carousel)).index).toBe(3);
    // After the last frame the first again.
    await page.clock.runFor(STEP_CAROUSEL_INTERVAL_MS * 5);
    expect((await stateOf(carousel)).index).toBe(0);
    // A step far below the view stands still.
    expect((await stateOf(carouselOf(page, '090'))).index).toBe(0);
    // Out of view: it stops where it is.
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(300);
    const at = (await stateOf(carousel)).index;
    await page.clock.runFor(STEP_CAROUSEL_INTERVAL_MS * 3);
    expect((await stateOf(carousel)).index).toBe(at);
  });

  test('the change is a crossfade and moves nothing', async ({ page }) => {
    await openPage(page, BR01);
    const carousel = carouselOf(page, '060');
    const fade = await carousel
      .locator('.step-graphic__frame')
      .first()
      .evaluate((frame) => {
        const style = getComputedStyle(frame);
        return { property: style.transitionProperty, duration: style.transitionDuration };
      });
    expect(fade.property).toBe('opacity');
    expect(parseFloat(fade.duration)).toBeGreaterThanOrEqual(0.3);
    expect(parseFloat(fade.duration)).toBeLessThanOrEqual(0.6);
  });

  test('it pauses under the pointer and goes on after it', async ({ page }, testInfo) => {
    test.skip(isMobile(testInfo.project.name), 'no pointer that hovers on a phone');
    const carousel = await openWithClock(page);
    await carousel.hover();
    await page.clock.runFor(STEP_CAROUSEL_INTERVAL_MS * 3);
    expect((await stateOf(carousel)).index).toBe(0);
    await page.mouse.move(0, 0);
    await page.clock.runFor(STEP_CAROUSEL_INTERVAL_MS);
    expect((await stateOf(carousel)).index).toBe(1);
  });

  test('it pauses while an arrow has the keyboard focus', async ({ page }, testInfo) => {
    test.skip(isMobile(testInfo.project.name), 'keyboard on the laptop');
    const carousel = await openWithClock(page);
    const { previous, next } = arrowsOf(carousel);
    await previous.focus();
    await page.keyboard.press('Tab');
    await expect(next).toBeFocused();
    await page.clock.runFor(STEP_CAROUSEL_INTERVAL_MS * 3);
    expect((await stateOf(carousel)).index).toBe(0);
    await next.blur();
    await page.clock.runFor(STEP_CAROUSEL_INTERVAL_MS);
    expect((await stateOf(carousel)).index).toBe(1);
  });

  test('after a click it waits about 5 s and then runs again by itself, also with the pointer still on the arrow', async ({
    page,
  }) => {
    const carousel = await openWithClock(page);
    expect(STEP_CAROUSEL_RESUME_MS).toBe(5000);
    const { next } = arrowsOf(carousel);
    await next.click();
    await next.click();
    expect((await stateOf(carousel)).index).toBe(2);
    // The pointer stays where it clicked. For 5 s nothing changes.
    await page.clock.runFor(STEP_CAROUSEL_RESUME_MS - 10);
    expect((await stateOf(carousel)).index, 'held for 5 s').toBe(2);
    // Then the next beat of the page's clock takes it on: one frame within the next interval.
    await page.clock.runFor(STEP_CAROUSEL_INTERVAL_MS + 10);
    expect((await stateOf(carousel)).index, 'runs again').toBe(3);
    await page.clock.runFor(STEP_CAROUSEL_INTERVAL_MS);
    expect((await stateOf(carousel)).index).toBe(4);
  });

  test('a new click starts the wait again', async ({ page }) => {
    const carousel = await openWithClock(page);
    const { next } = arrowsOf(carousel);
    await next.click();
    await page.clock.runFor(STEP_CAROUSEL_RESUME_MS - 1000);
    await next.click();
    await page.clock.runFor(STEP_CAROUSEL_RESUME_MS - 10);
    expect((await stateOf(carousel)).index).toBe(2);
  });
});

test.describe('reduced motion', () => {
  test.use({ reducedMotion: 'reduce' });

  test('no run and no fade; the arrows work', async ({ page }) => {
    await page.clock.install();
    await openPage(page, BR01);
    await page.clock.pauseAt(await page.evaluate(() => Date.now() + 10_000));
    const carousel = carouselOf(page, '060');
    await carousel.evaluate((root) => root.scrollIntoView({ block: 'center' }));
    await page.waitForTimeout(300);
    await page.clock.runFor(STEP_CAROUSEL_INTERVAL_MS * 4);
    expect((await stateOf(carousel)).index).toBe(0);
    // The site's reduced-motion rule leaves no visible duration (base.css).
    expect(
      await carousel
        .locator('.step-graphic__frame')
        .first()
        .evaluate((frame) => parseFloat(getComputedStyle(frame).transitionDuration)),
    ).toBeLessThan(0.001);
    await stepTo(carousel, 3);
    await expectFrame(carousel, 3);
    expect(await stateOf(carousel)).toMatchObject({
      labels: ['Falten (Coil Folds)'],
      position: '4 / 8',
    });
    // No run after the wait either.
    await page.mouse.move(0, 0);
    await page.clock.runFor(STEP_CAROUSEL_RESUME_MS + STEP_CAROUSEL_INTERVAL_MS * 2);
    expect((await stateOf(carousel)).index).toBe(3);
    await arrowsOf(carousel).previous.click();
    await expectFrame(carousel, 2);
  });
});

test('nothing moves: the place is as high as the tallest frame, on load and at every frame', async ({
  page,
}) => {
  // Layout shifts from the first paint on (the carousel layout is plain CSS, not set by the script).
  await page.addInitScript(() => {
    const shifts: string[] = [];
    (window as unknown as { __shifts: string[] }).__shifts = shifts;
    new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) {
        const shift = entry as PerformanceEntry & { value: number; sources?: { node?: Node }[] };
        for (const source of shift.sources ?? []) {
          const element = source.node instanceof Element ? source.node : source.node?.parentElement;
          if (element?.closest('[data-step-carousel]'))
            shifts.push(`${element.tagName.toLowerCase()}.${element.className} ${shift.value}`);
        }
      }
    }).observe({ type: 'layout-shift', buffered: true });
  });
  await openPage(page, BR01);
  const boxes = () =>
    page.evaluate(() => {
      const table = document.querySelector<HTMLElement>('.work-plan__table:not([hidden])')!;
      return {
        table: Math.round(table.getBoundingClientRect().height),
        carousels: [...table.querySelectorAll<HTMLElement>('[data-step-carousel]')].map((root) => {
          const box = root.getBoundingClientRect();
          return [Math.round(box.width), Math.round(box.height)];
        }),
        arrows: [...table.querySelectorAll<HTMLElement>('[data-carousel-arrow]')].map((arrow) => {
          const box = arrow.getBoundingClientRect();
          return [
            Math.round(box.left - table.getBoundingClientRect().left),
            Math.round(box.top - table.getBoundingClientRect().top),
            Math.round(box.width),
            Math.round(box.height),
          ];
        }),
      };
    });
  const before = await boxes();
  for (const step of ['060', '070', '090']) {
    const carousel = carouselOf(page, step);
    const { frames } = await stateOf(carousel);
    for (let index = 1; index <= frames; index += 1) {
      await arrowsOf(carousel).next.click();
      expect(await boxes(), `${step}, frame ${(index % frames) + 1}`).toEqual(before);
    }
  }
  // Every frame fits the place: none is cut, none hangs out.
  const fits = await page.evaluate(() =>
    [
      ...document.querySelectorAll<HTMLElement>(
        '.work-plan__table:not([hidden]) [data-step-carousel]',
      ),
    ].every((root) => {
      const box = root.getBoundingClientRect();
      return [...root.querySelectorAll('.step-graphic__frame')].every((frame) => {
        const inner = frame.getBoundingClientRect();
        return (
          inner.top >= box.top - 0.5 &&
          inner.bottom <= box.bottom + 0.5 &&
          inner.left >= box.left - 0.5 &&
          inner.right <= box.right + 0.5
        );
      });
    }),
  );
  expect(fits).toBe(true);
  expect(
    await page.evaluate(() => (window as unknown as { __shifts: string[] }).__shifts),
    'no layout shift in a carousel',
  ).toEqual([]);
});

test('the box stands at the far right under the duration at 1512, under the text at 1280 and on the phone', async ({
  page,
}, testInfo) => {
  await openPage(page, BR01);
  const layout = await page.evaluate(() => {
    const table = document.querySelector<HTMLElement>('.work-plan__table:not([hidden])')!;
    const rows = [...table.querySelectorAll<HTMLElement>('.work-plan__row')];
    const edge = table.getBoundingClientRect().right;
    const plain = rows.find((row) => !row.querySelector('[data-step-carousel]'))!;
    return {
      plainText: plain.querySelector('.work-plan__text')!.getBoundingClientRect().width,
      steps: rows
        .filter((row) => row.querySelector('[data-step-carousel]'))
        .map((row) => {
          const words = row.querySelector('.work-plan__words')!.getBoundingClientRect();
          const duration = row.querySelector('.work-plan__duration')!.getBoundingClientRect();
          const cell = row.querySelector('.work-plan__text')!.getBoundingClientRect();
          const box = row.querySelector('[data-step-carousel]')!.getBoundingClientRect();
          const range = document.createRange();
          range.selectNodeContents(row.querySelector('.work-plan__duration')!);
          const time = range.getBoundingClientRect();
          return {
            right: box.left >= words.right + 16 && Math.abs(box.right - edge) < 1,
            underDuration: box.top >= time.bottom + 8 && Math.abs(time.right - edge) < 1,
            under: box.top >= words.bottom && Math.abs(box.left - words.left) < 1,
            beforeDuration: box.bottom <= duration.top,
            insideRow: box.bottom <= row.getBoundingClientRect().bottom,
            words: Math.round(words.width),
            cell: Math.round(cell.width),
            width: Math.round(box.width),
          };
        }),
    };
  });
  expect(layout.steps.length).toBe(3);
  for (const step of layout.steps) {
    expect(step.insideRow).toBe(true);
    if (testInfo.project.name.startsWith('laptop')) {
      // Far right, flush with the table, under the duration, which stays in its column.
      expect(step.right).toBe(true);
      expect(step.underDuration).toBe(true);
      // 164px frame + 2 × 10px + 2 × 2px; one width for the plan.
      expect(step.width).toBe(188);
      // The text is not squeezed: about 359px in the 816px table (before the box: 255px).
      expect(step.words).toBeGreaterThanOrEqual(350);
    } else {
      expect(step.under).toBe(true);
      // The text keeps its whole column.
      expect(step.words).toBeGreaterThanOrEqual(step.cell - 17);
      if (isMobile(testInfo.project.name)) {
        expect(step.beforeDuration).toBe(true);
        expect(step.width, 'as wide as the text column').toBe(step.cell);
      }
    }
  }
});

test('one plan, one box width: the toast boxes are as wide as its widest drawing', async ({
  page,
}, testInfo) => {
  test.skip(isMobile(testInfo.project.name), 'on a phone every box is as wide as the text');
  await openPage(page, recipeUrl('br-05-sauerteig-toast'));
  const widths = await page
    .locator('.work-plan__table:not([hidden]) [data-step-carousel]')
    .evaluateAll((roots) => roots.map((root) => Math.round(root.getBoundingClientRect().width)));
  expect(widths.length).toBe(5);
  // The tin with its measure is 191px wide.
  expect(new Set(widths)).toEqual(new Set([215]));
});

test('phone: the arrows stand left and right of the frame, touch targets of 44px and more', async ({
  page,
}, testInfo) => {
  test.skip(!isMobile(testInfo.project.name), 'phone only');
  await openPage(page, BR01);
  for (const step of ['060', '070', '090']) {
    const layout = await carouselOf(page, step).evaluate((root) => {
      const rect = (selector: string) => root.querySelector(selector)!.getBoundingClientRect();
      const previous = rect('[data-carousel-arrow="previous"]');
      const next = rect('[data-carousel-arrow="next"]');
      const frame = rect('.step-graphic__frame.is-active');
      const position = rect('[data-carousel-position]');
      const label = rect('.step-carousel__picture.is-active > .step-carousel__label');
      const box = root.getBoundingClientRect();
      return {
        sizes: [previous, next].map((arrow) => [arrow.width, arrow.height]),
        sides: previous.right <= frame.left && next.left >= frame.right,
        level: previous.top <= frame.top + 1 && next.top <= frame.top + 1,
        inside: previous.left >= box.left && next.right <= box.right,
        positionTopRight: position.bottom <= frame.top && position.right > frame.right,
        positionBesideLabel: Math.abs(position.top - label.top) < 4,
      };
    });
    for (const [width, height] of layout.sizes) {
      expect(width, step).toBeGreaterThanOrEqual(44);
      expect(height, step).toBeGreaterThanOrEqual(44);
    }
    expect(layout).toMatchObject({
      sides: true,
      level: true,
      inside: true,
      positionTopRight: true,
      positionBesideLabel: true,
    });
  }
});

test.describe('a phone on its side (844 × 390)', () => {
  test.use({ viewport: { width: 844, height: 390 }, hasTouch: true, isMobile: true });

  test('the box stands beside the text inside its cell, nothing hangs out of the page', async ({
    page,
  }, testInfo) => {
    test.skip(testInfo.project.name !== 'mobile', 'one phone is enough');
    await openPage(page, BR01);
    const layout = await page.evaluate(() => {
      const root = document.querySelector<HTMLElement>(
        '.work-plan__table:not([hidden]) [data-step-carousel][data-step="060"]',
      )!;
      const row = root.closest('tr')!;
      const cell = row.querySelector('.work-plan__text')!.getBoundingClientRect();
      const words = row.querySelector('.work-plan__words')!.getBoundingClientRect();
      const duration = row.querySelector('.work-plan__duration')!.getBoundingClientRect();
      const box = root.getBoundingClientRect();
      return {
        overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
        inCell: box.right <= cell.right + 0.5 && box.left >= cell.left,
        beside: box.left >= words.right && Math.abs(box.top - words.top) < 8,
        beforeDuration: box.bottom <= duration.top,
        arrows: [...root.querySelectorAll('[data-carousel-arrow]')].map((arrow) => {
          const size = arrow.getBoundingClientRect();
          return Math.min(size.width, size.height);
        }),
      };
    });
    expect(layout).toMatchObject({ overflow: 0, inCell: true, beside: true, beforeDuration: true });
    for (const size of layout.arrows) expect(size).toBeGreaterThanOrEqual(44);
  });
});

test('starter page: drawing 07 is a series in a box with arrows; the jar of the card stays', async ({
  page,
}, testInfo) => {
  await openPage(page, `${basePath()}starter/`);
  const carousel = page.locator('[data-starter-feeding] [data-step-carousel]');
  await expect(carousel).toHaveCount(1);
  const state = await stateOf(carousel);
  expect(state).toMatchObject({
    frames: 4,
    shownFrames: [0],
    labels: ['Starter füttern'],
    position: '1 / 4',
    dots: 0,
  });
  await expect(carousel.locator('.step-carousel__controls')).toHaveAttribute(
    'aria-label',
    'Bilder zu „Starter füttern“',
  );
  await expect(carousel.locator('.step-graphic__frame.is-active')).toContainText('rest im glas');
  await stepTo(carousel, 3);
  await expectFrame(carousel, 3);
  expect((await stateOf(carousel)).position).toBe('4 / 4');
  await expect(carousel.locator('.step-graphic__frame.is-active')).toContainText('warten bis ×2');
  // The box holds every frame.
  const fits = await carousel.evaluate((root) => {
    const box = root.getBoundingClientRect();
    return [...root.querySelectorAll('.step-graphic__frame')].every((frame) => {
      const inner = frame.getBoundingClientRect();
      return inner.left >= box.left && inner.right <= box.right && inner.bottom <= box.bottom;
    });
  });
  expect(fits).toBe(true);
  // The card's drawing (StarterCardDrawing) is its own copy: frame 4, cut to the jar, unchanged.
  const cards = await page.locator('.starter-card-drawing').evaluateAll((elements) =>
    (elements as HTMLElement[])
      .filter((drawing) => drawing.getClientRects().length > 0 && drawing.offsetWidth > 0)
      .map((drawing) => {
        const shown = [...drawing.querySelectorAll<HTMLElement>('li[data-frame]')].filter(
          (frame) => getComputedStyle(frame).display !== 'none',
        );
        // The size as laid out (the card hangs at an angle, so not the bounding box).
        const drawn = shown[0]?.querySelector('svg.drawing');
        const svg = drawn
          ? {
              width: parseFloat(getComputedStyle(drawn).width),
              height: parseFloat(getComputedStyle(drawn).height),
            }
          : null;
        return {
          frames: shown.map((frame) => frame.dataset.frame),
          opacity: shown[0] ? getComputedStyle(shown[0]).opacity : '',
          box: [drawing.offsetWidth, drawing.offsetHeight],
          svg: svg ? [Math.round(svg.width * 100) / 100, Math.round(svg.height * 100) / 100] : [],
          inBox: !!drawing.closest('[data-step-carousel]'),
        };
      }),
  );
  expect(cards.length).toBeGreaterThanOrEqual(1);
  const scale = isMobile(testInfo.project.name) ? 0.52 : 0.6;
  for (const card of cards) {
    expect(card.frames).toEqual(['mark']);
    expect(card.opacity).toBe('1');
    expect(card.inBox).toBe(false);
    expect(card.svg[0]).toBeCloseTo(164 * scale, 0);
    expect(card.svg[1]).toBeCloseTo(184 * scale, 0);
  }
});

test('the same drawing several times on a page: no id twice, every reference finds its own', async ({
  page,
}) => {
  for (const url of [
    BR01,
    recipeUrl('br-04-saatenbrot'),
    recipeUrl('br-05-sauerteig-toast'),
    recipeUrl('br-07-ciabatta'),
    `${basePath()}starter/`,
    `${basePath()}test/grafiken/`,
  ]) {
    await page.goto(url);
    const ids = await page.evaluate(() => {
      const all = [...document.querySelectorAll('[id]')].map((element) => element.id);
      const idOf = (value: string | null) => /#([\w-]+)/.exec(value ?? '')?.[1] ?? '';
      return {
        twice: [...new Set(all.filter((id, index) => all.indexOf(id) !== index))],
        // A clip path that is not on the page would hide its drawing.
        lost: [...document.querySelectorAll('svg [clip-path]')]
          .map((element) => idOf(element.getAttribute('clip-path')))
          .filter((id) => !document.getElementById(id)),
      };
    });
    expect(ids.twice, url).toEqual([]);
    expect(ids.lost, url).toEqual([]);
  }
});

test('check page: 09 Kneten and the carousel stand on /test/grafiken', async ({ page }) => {
  await page.goto(`${basePath()}test/grafiken/`);
  await expect(page.locator('#grafik-09 [data-step-graphic="09"]')).toBeVisible();
  await expect(page.locator('#grafik-09 [data-equipment="mixer"]')).toBeVisible();
  const carousels = page.locator('#karussell [data-step-carousel]');
  // Six steps of the recipes and drawing 07 of the starter page.
  await expect(carousels).toHaveCount(7);
  await stepTo(carousels.nth(0), 3);
  await expectFrame(carousels.nth(0), 3);
  // The check page keeps the long names of the drawings 03 and 03b.
  await expect(page.locator('#grafik-03 h2')).toContainText('Einrollen beim Formen');
  await expect(page.locator('#grafik-08 h2')).toContainText('Auf der Arbeitsfläche spannen');
  // The drawings added on 2026-12-20: the Stockgare in the bowl, the tin and the tray.
  await expect(page.locator('#stockgare [data-drawing="rise"]')).toHaveCount(3);
  await expect(page.locator('#backen-form [data-vessel="focaccia-tin"] svg.drawing')).toHaveCount(
    1,
  );
  await expect(page.locator('#backen-blech [data-vessel="tray"] svg.drawing')).toHaveCount(2);
  // Drawing 05 shows how the cut is set as its fourth frame.
  await expect(page.locator('#grafik-05 .step-graphic__frame')).toHaveCount(5);
  await expect(page.locator('#grafik-05 [data-frame="cut"]')).toBeVisible();
});

test.describe('without the script', () => {
  test.use({ javaScriptEnabled: false });

  test('all frames stand in rows in the box, with their labels and without arrows', async ({
    page,
  }) => {
    await page.goto(BR01);
    const layout = await page.evaluate(() => {
      const root = document.querySelector<HTMLElement>(
        '.work-plan__table:not([hidden]) [data-step-carousel][data-step="060"]',
      )!;
      const frames = [...root.querySelectorAll<HTMLElement>('.step-graphic__frame')];
      const boxes = frames.map((frame) => frame.getBoundingClientRect());
      return {
        frames: frames.length,
        allShown: frames.every((frame) => getComputedStyle(frame).opacity === '1'),
        // No frame lies on another.
        apart: boxes.every((box, index) =>
          boxes
            .slice(index + 1)
            .every(
              (other) =>
                box.right <= other.left ||
                other.right <= box.left ||
                box.bottom <= other.top ||
                other.bottom <= box.top,
            ),
        ),
        labels: [...root.querySelectorAll<HTMLElement>('.step-carousel__label')].map((label) => ({
          text: label.textContent,
          shown: getComputedStyle(label).opacity === '1' && label.getClientRects().length > 0,
        })),
        controls: getComputedStyle(root.querySelector('.step-carousel__controls')!).display,
        inBox: boxes.every(
          (box) =>
            box.left >= root.getBoundingClientRect().left &&
            box.right <= root.getBoundingClientRect().right,
        ),
        overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
      };
    });
    expect(layout.frames).toBe(8);
    expect(layout.allShown).toBe(true);
    expect(layout.apart).toBe(true);
    expect(layout.labels).toEqual([
      { text: 'Dehnen', shown: true },
      { text: 'Falten (Coil Folds)', shown: true },
      { text: 'Stockgare', shown: true },
    ]);
    expect(layout.controls).toBe('none');
    expect(layout.inBox).toBe(true);
    expect(layout.overflow).toBe(0);
  });
});

test('print: all frames, no arrows', async ({ page }) => {
  await openPage(page, BR01);
  await page.emulateMedia({ media: 'print' });
  const carousel = carouselOf(page, '060');
  await expect
    .poll(() =>
      carousel
        .locator('.step-graphic__frame')
        .evaluateAll((frames) => frames.every((frame) => getComputedStyle(frame).opacity === '1')),
    )
    .toBe(true);
  expect(
    await carousel
      .locator('.step-carousel__controls')
      .evaluate((controls) => getComputedStyle(controls).display),
  ).toBe('none');
});
