import type { Locator, Page } from '@playwright/test';
import { test, expect } from './fixtures';
import { basePath } from '../scripts/serve-dist.mjs';
import { STEP_CAROUSEL_INTERVAL_MS } from '../src/lib/stepCarousel';

// The step carousel of the work plan (Valentin, 2026-12-20, order point 4;
// src/components/StepCarousel.astro, src/lib/stepCarousel.ts): one frame at a
// time beside the step text, one dot per frame, the frames change by
// themselves while the step is in view. Which drawing stands at which step:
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

/** What a carousel shows right now: the frames at full opacity, the label, the current dot. */
const stateOf = (carousel: Locator) =>
  carousel.evaluate((root) => {
    const plain = (text: string | null | undefined) => (text ?? '').replace(/\s+/g, ' ').trim();
    const shown = (element: Element) => getComputedStyle(element).opacity === '1';
    const frames = [...root.querySelectorAll('.step-graphic__frame')];
    const dots = [...root.querySelectorAll('.step-carousel__dot')];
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
      currentDots: dots.flatMap((dot, index) =>
        dot.getAttribute('aria-current') === 'true' ? [index] : [],
      ),
      tabbableDots: dots.filter((dot) => (dot as HTMLElement).tabIndex === 0).length,
      index: Number((root as HTMLElement).dataset.index),
    };
  });

/** Waits until the crossfade has ended and frame `index` is the only one shown. */
async function expectFrame(carousel: Locator, index: number) {
  await expect.poll(async () => (await stateOf(carousel)).shownFrames).toEqual([index]);
}

test('one frame at a time, with the move of the hands above it and one dot per frame', async ({
  page,
}) => {
  await openPage(page, BR01);
  for (const [step, first, labels] of [
    ['060', 'Dehnen', ['Dehnen', 'Falten (Coil Folds)', 'Stockgare']],
    [
      '070',
      'Einrollen beim Formen',
      ['Einrollen beim Formen', 'Auf der Arbeitsfläche spannen', 'Vernähen'],
    ],
    ['090', 'Vom Gärkorb in den Topf', ['Vom Gärkorb in den Topf', 'Schnitt', 'Backen']],
  ] as const) {
    const carousel = carouselOf(page, step);
    const state = await stateOf(carousel);
    // The first frame of the first drawing shows; one label, one note, one current dot.
    expect(state.shownFrames, step).toEqual([0]);
    expect(state.labels).toEqual([first]);
    expect(state.notes).toBe(1);
    expect(state.currentDots).toEqual([0]);
    expect(state.tabbableDots, 'one tab stop per step').toBe(1);
    // One dot per frame, grouped by drawing, each named after its move.
    const dots = carousel.locator('.step-carousel__dot');
    await expect(dots).toHaveCount(state.frames);
    await expect(carousel.locator('.step-carousel__dots')).toHaveAttribute('role', 'group');
    await expect(carousel.locator('.step-carousel__dots')).toHaveAttribute(
      'aria-label',
      `Bilder zu Schritt ${step}`,
    );
    const groups = await carousel
      .locator('.step-carousel__dot-group')
      .evaluateAll((spans) =>
        spans.map((span) =>
          [...span.querySelectorAll('button')].map((dot) => dot.getAttribute('aria-label')),
        ),
      );
    expect(groups.map((group) => group[0]!.split(', Bild')[0])).toEqual(labels);
    for (const group of groups)
      if (group.length > 1)
        expect(group.at(-1)).toMatch(new RegExp(`, Bild ${group.length} von ${group.length}$`));
  }
  // A step with one picture has no dots (the toast's kneading machine).
  await openPage(page, recipeUrl('br-05-sauerteig-toast'));
  await expect(carouselOf(page, '040').locator('.step-carousel__dot')).toHaveCount(0);
  await expect(carouselOf(page, '040').locator('.step-carousel__label')).toHaveText('Kneten');
});

test('a click on a dot shows its frame: first Dehnen, then Falten (Coil Folds), then the Stockgare', async ({
  page,
}) => {
  await openPage(page, BR01);
  const carousel = carouselOf(page, '060');
  const dots = carousel.locator('.step-carousel__dot');
  await dots.nth(1).click();
  await expectFrame(carousel, 1);
  expect(await stateOf(carousel)).toMatchObject({
    labels: ['Dehnen'],
    caption: '2 hochziehen',
    currentDots: [1],
    tabbableDots: 1,
  });
  await dots.nth(4).click();
  await expectFrame(carousel, 4);
  expect(await stateOf(carousel)).toMatchObject({
    labels: ['Falten (Coil Folds)'],
    caption: '2 anheben',
    currentDots: [4],
    notes: 1,
  });
  await dots.nth(7).click();
  await expectFrame(carousel, 7);
  expect((await stateOf(carousel)).labels).toEqual(['Stockgare']);
});

test('keyboard: one tab stop, arrows move and show, Home and End, visible focus', async ({
  page,
}, testInfo) => {
  test.skip(isMobile(testInfo.project.name), 'keyboard on the laptop');
  await openPage(page, BR01);
  const carousel = carouselOf(page, '060');
  const dots = carousel.locator('.step-carousel__dot');
  await dots.first().focus();
  await page.keyboard.press('ArrowRight');
  await expect(dots.nth(1)).toBeFocused();
  await expectFrame(carousel, 1);
  await page.keyboard.press('ArrowLeft');
  await page.keyboard.press('ArrowLeft');
  // Before the first comes the last.
  await expect(dots.nth(7)).toBeFocused();
  await expectFrame(carousel, 7);
  await page.keyboard.press('Home');
  await expect(dots.first()).toBeFocused();
  await expectFrame(carousel, 0);
  await page.keyboard.press('End');
  await expect(dots.nth(7)).toBeFocused();
  // Viewfinder corners (SPEC focus): the ::after of the focused dot.
  const corners = await dots
    .nth(7)
    .evaluate((dot) => getComputedStyle(dot, '::after').content !== 'none');
  expect(corners).toBe(true);
  // Tab leaves the group: the next stop is not another dot of this step.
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
    expect((await stateOf(carousel)).currentDots).toEqual([1]);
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

  test('it pauses while a dot has the focus', async ({ page }, testInfo) => {
    test.skip(isMobile(testInfo.project.name), 'keyboard on the laptop');
    const carousel = await openWithClock(page);
    await carousel.locator('.step-carousel__dot').first().focus();
    await page.clock.runFor(STEP_CAROUSEL_INTERVAL_MS * 3);
    expect((await stateOf(carousel)).index).toBe(0);
    await carousel.locator('.step-carousel__dot').first().blur();
    await page.clock.runFor(STEP_CAROUSEL_INTERVAL_MS);
    expect((await stateOf(carousel)).index).toBe(1);
  });

  test('a click on a dot stops it; it runs again when the step comes back into view', async ({
    page,
  }) => {
    const carousel = await openWithClock(page);
    await carousel.locator('.step-carousel__dot').nth(5).click();
    // Away with pointer and focus: it is the click that stops the run.
    await page.mouse.move(0, 0);
    await page.evaluate(() => (document.activeElement as HTMLElement | null)?.blur());
    await page.clock.runFor(STEP_CAROUSEL_INTERVAL_MS * 4);
    expect((await stateOf(carousel)).index).toBe(5);
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(300);
    await carousel.evaluate((root) => root.scrollIntoView({ block: 'center' }));
    await page.waitForTimeout(300);
    await page.clock.runFor(STEP_CAROUSEL_INTERVAL_MS);
    expect((await stateOf(carousel)).index).toBe(6);
  });
});

test.describe('reduced motion', () => {
  test.use({ reducedMotion: 'reduce' });

  test('no run and no fade; the dots work', async ({ page }) => {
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
    await carousel.locator('.step-carousel__dot').nth(3).click();
    await expectFrame(carousel, 3);
    expect((await stateOf(carousel)).labels).toEqual(['Falten (Coil Folds)']);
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
        dots: [...table.querySelectorAll<HTMLElement>('.step-carousel__dots')].map((dots) =>
          Math.round(dots.getBoundingClientRect().top - table.getBoundingClientRect().top),
        ),
      };
    });
  const before = await boxes();
  for (const step of ['060', '070', '090']) {
    const dots = carouselOf(page, step).locator('.step-carousel__dot');
    for (let index = 0; index < (await dots.count()); index += 1) {
      await dots.nth(index).click();
      expect(await boxes(), `${step}, frame ${index + 1}`).toEqual(before);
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

test('beside the step text at 1512, under it at 1280 and on the phone', async ({
  page,
}, testInfo) => {
  await openPage(page, BR01);
  const layout = await page.evaluate(() => {
    const root = document.querySelector<HTMLElement>(
      '.work-plan__table:not([hidden]) [data-step-carousel][data-step="060"]',
    )!;
    const row = root.closest('tr')!;
    const words = row.querySelector('.work-plan__words')!.getBoundingClientRect();
    const duration = row.querySelector('.work-plan__duration')!.getBoundingClientRect();
    const box = root.getBoundingClientRect();
    return {
      beside: box.left >= words.right && Math.abs(box.top - words.top) < 8,
      under: box.top >= words.bottom && Math.abs(box.left - words.left) < 1,
      beforeDuration: box.right <= duration.left || box.bottom <= duration.top,
      width: Math.round(box.width),
    };
  });
  if (testInfo.project.name.startsWith('laptop')) {
    expect(layout.beside).toBe(true);
    // One width for every step: the pictures share their left edge.
    expect(layout.width).toBe(192);
  } else {
    expect(layout.under).toBe(true);
  }
  expect(layout.beforeDuration).toBe(true);
});

test('phone: the dots are one row of touch targets 44px high', async ({ page }, testInfo) => {
  test.skip(!isMobile(testInfo.project.name), 'phone only');
  await openPage(page, BR01);
  for (const step of ['060', '070', '090']) {
    const boxes = await carouselOf(page, step)
      .locator('.step-carousel__dot')
      .evaluateAll((dots) =>
        dots.map((dot) => {
          const box = dot.getBoundingClientRect();
          return { top: Math.round(box.top), width: box.width, height: box.height };
        }),
      );
    expect(new Set(boxes.map((box) => box.top)).size, `${step}: one row`).toBe(1);
    for (const box of boxes) {
      expect(box.height).toBe(44);
      // Up to 44px wide; 13 frames share the row at 22px each at least.
      expect(box.width).toBeGreaterThanOrEqual(22);
      expect(box.width).toBeLessThanOrEqual(44);
    }
    if (boxes.length <= 7) for (const box of boxes) expect(box.width).toBeGreaterThanOrEqual(36);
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
  await expect(carousels).toHaveCount(5);
  await carousels.nth(0).locator('.step-carousel__dot').nth(3).click();
  await expectFrame(carousels.nth(0), 3);
});

test.describe('without the script', () => {
  test.use({ javaScriptEnabled: false });

  test('all frames stand in rows, with their labels and without dots', async ({ page }) => {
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
        dots: getComputedStyle(root.querySelector('.step-carousel__dots')!).display,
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
    expect(layout.dots).toBe('none');
    expect(layout.overflow).toBe(0);
  });
});

test('print: all frames, no dots', async ({ page }) => {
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
      .locator('.step-carousel__dots')
      .evaluate((dots) => getComputedStyle(dots).display),
  ).toBe('none');
});
