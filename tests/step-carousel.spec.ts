import type { Locator, Page } from '@playwright/test';
import { test, expect } from './fixtures';
import { basePath } from '../scripts/serve-dist.mjs';
import { STEP_CAROUSEL_INTERVAL_MS, STEP_CAROUSEL_RESUME_MS } from '../src/lib/stepCarousel';

// The step carousel of the work plan (Valentin, 2026-12-20;
// src/components/StepCarousel.astro, src/lib/stepCarousel.ts): a box at the
// far right of the plan with one frame at a time: a square picture on a light
// ground and a dark strip with the words of the frame under it. Two arrows
// and the position ("2 / 8") stand under the box, outside it; no dots. The
// frames change by themselves while the step is in view and go on about 5 s
// after a click. The starter page shows drawing 07
// the same way. Which drawing stands at which step:
// tests/step-graphics.spec.ts and tests/step-drawings.spec.ts.
const recipeUrl = (slug: string, query = '') => `${basePath()}rezepte/${slug}/${query}`;
const BR01 = recipeUrl('br-01-weizenbrot');
/**
 * K-4 (Valentin, 2026-12-22: "Zeichenfelder als Lichtpause, nur das Papier der
 * Arbeitsschritte ändert sich"): the square's ground is the sheet tone with 9 %
 * of the accent (src/components/step-graphics/step-frame.css), under the fibre.
 */
const STEP_PAPER = 'color(srgb 0.849608 0.850941 0.875765)';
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

/** What a carousel shows right now: the frames at full opacity, title and words of the strip, the position. */
const stateOf = (carousel: Locator) =>
  carousel.evaluate((root) => {
    const plain = (text: string | null | undefined) => (text ?? '').replace(/\s+/g, ' ').trim();
    const shown = (element: Element) => getComputedStyle(element).opacity === '1';
    const frames = [...root.querySelectorAll('.step-graphic__frame')];
    return {
      frames: frames.length,
      shownFrames: frames.flatMap((frame, index) => (shown(frame) ? [index] : [])),
      caption: plain(frames.find(shown)?.querySelector('.step-graphic__words')?.textContent),
      // The move of the hands in the strip of the frames that show.
      labels: frames
        .filter(shown)
        .map((frame) => plain(frame.querySelector('.step-graphic__title')?.textContent)),
      // Gone (Valentin, 2026-12-20): note lines, frame numbers, the "entwurf" tag, a label above the box.
      notes: root.querySelectorAll(
        '.step-graphic__note, .step-graphic__number, .draft-tag, .step-carousel__label',
      ).length,
      strayWords: /beschriftungen|entwurf|schüssel ¼|insgesamt|von allen seiten/i.test(
        (root as HTMLElement).innerText,
      ),
      position: plain(root.querySelector('[data-carousel-position]')?.textContent),
      dots: root.querySelectorAll('.step-carousel__dot, .step-carousel__dots').length,
      index: Number((root as HTMLElement).dataset.index),
    };
  });

/** Waits until the crossfade has ended and frame `index` is the only one shown. */
async function expectFrame(carousel: Locator, index: number) {
  await expect.poll(async () => (await stateOf(carousel)).shownFrames).toEqual([index]);
}

test('one frame at a time in a box: a light square, a dark strip with the move and the words, the arrows under the box, no dots', async ({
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
    // The first frame of the first drawing shows, with its move in the strip; no note line.
    expect(state.shownFrames, step).toEqual([0]);
    expect(state.labels).toEqual([first]);
    expect(state.notes).toBe(0);
    expect(state.strayWords).toBe(false);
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
    expect(head).toEqual({ width: 7, height: 5, fill: 'rgb(10, 10, 10)' });
    // The box: a 2px ink frame, a square picture of 192px on the sheet tone, under it the dark
    // strip with light words; the arrows and the position stand under the box, outside it.
    const box = await carousel.evaluate((root) => {
      const frame = root.querySelector<HTMLElement>('.step-carousel__box')!;
      const style = getComputedStyle(frame);
      const rect = frame.getBoundingClientRect();
      const underlay = getComputedStyle(frame, '::after');
      const active = root.querySelector<HTMLElement>('.step-graphic__frame.is-active')!;
      const strip = active.querySelector<HTMLElement>('.step-graphic__caption')!;
      const stripRect = strip.getBoundingClientRect();
      const title = strip.querySelector<HTMLElement>('.step-graphic__title')!;
      const words = strip.querySelector<HTMLElement>('.step-graphic__words')!;
      const drawing = active.querySelector('svg.drawing')!.getBoundingClientRect();
      const controls = root.querySelector('.step-carousel__controls')!.getBoundingClientRect();
      const arrows = [...root.querySelectorAll('[data-carousel-arrow]')].map((arrow) =>
        arrow.getBoundingClientRect(),
      );
      const position = root.querySelector('[data-carousel-position]')!.getBoundingClientRect();
      return {
        border: `${style.borderTopWidth} ${style.borderTopStyle} ${style.borderTopColor}`,
        radius: style.borderRadius,
        width: rect.width,
        square: [rect.width - 4, stripRect.top - rect.top - 2],
        squareGround: style.backgroundColor,
        stripGround: getComputedStyle(strip).backgroundColor,
        // The ink ground of the box under the strips: nothing flickers in a crossfade.
        underlay: [underlay.backgroundColor, parseFloat(underlay.height) === stripRect.height],
        // The strip starts right under the square and ends at the lower edge of the box.
        stripTop: Math.round(stripRect.top - rect.top),
        stripToEdge: Math.round(rect.bottom - stripRect.bottom),
        wordsColor: getComputedStyle(words).color,
        wordsSize: getComputedStyle(words).fontSize,
        wordsFace: getComputedStyle(words).fontFamily.includes('Mono'),
        titleSize: getComputedStyle(title).fontSize,
        titleColor: getComputedStyle(title).color,
        // The drawing lies in the square, centred from left to right.
        drawingInSquare:
          drawing.top >= rect.top + 2 - 0.5 &&
          drawing.bottom <= rect.top + 2 + 192 + 0.5 &&
          Math.abs(drawing.left - rect.left - (rect.right - drawing.right)) < 1,
        controlsUnderBox: controls.top >= rect.bottom,
        arrowsUnderBox: arrows.every((arrow) => arrow.top >= rect.bottom),
        arrowsAtTheEnds:
          Math.abs(arrows[0].left - rect.left) < 1 && Math.abs(arrows[1].right - rect.right) < 1,
        positionBetween: position.left >= arrows[0].right && position.right <= arrows[1].left,
        oneRow: Math.abs(arrows[0].top - arrows[1].top) < 1,
      };
    });
    expect(box).toEqual({
      border: '2px solid rgb(10, 10, 10)',
      radius: '0px',
      width: 196,
      square: [192, 192],
      squareGround: STEP_PAPER,
      stripGround: 'rgb(10, 10, 10)',
      underlay: ['rgb(10, 10, 10)', true],
      stripTop: 194,
      stripToEdge: 2,
      wordsColor: 'rgb(236, 234, 228)',
      wordsSize: '10px',
      wordsFace: true,
      titleSize: '16px',
      titleColor: 'rgb(236, 234, 228)',
      drawingInSquare: true,
      controlsUnderBox: true,
      arrowsUnderBox: true,
      arrowsAtTheEnds: true,
      positionBetween: true,
      oneRow: true,
    });
  }
  // The titles of the form step, in the order of the work.
  expect(
    await carouselOf(page, '070')
      .locator('.step-carousel__picture')
      .evaluateAll((pictures) => pictures.map((picture) => (picture as HTMLElement).dataset.label)),
  ).toEqual(['Einrollen', 'Spannen', 'Vernähen']);
  // A step with one picture has a box and no arrows (the toast's kneading machine); its strip
  // holds the move only.
  await openPage(page, recipeUrl('br-05-sauerteig-toast'));
  await expect(carouselOf(page, '040').locator('button')).toHaveCount(0);
  await expect(carouselOf(page, '040').locator('.step-graphic__caption')).toHaveText('Kneten');
});

test('one square for every picture of the site: no drawing is scaled, cut or hangs out of it', async ({
  page,
}) => {
  for (const slug of [
    'br-01-weizenbrot',
    'br-02-vollkornbrot',
    'br-03-roggenmischbrot',
    'br-04-saatenbrot',
    'br-05-sauerteig-toast',
    'br-06-focaccia',
    'br-07-ciabatta',
  ]) {
    await openPage(page, recipeUrl(slug));
    const problems = await page.evaluate(() => {
      const found: string[] = [];
      // Both plans: the hidden one is laid out for the check.
      for (const table of document.querySelectorAll<HTMLElement>('.work-plan__table'))
        table.hidden = false;
      for (const root of document.querySelectorAll<HTMLElement>('[data-step-carousel]')) {
        const at = `${root.closest<HTMLElement>('table')?.dataset.plan} ${root.dataset.step}`;
        const box = root.querySelector('.step-carousel__box')!.getBoundingClientRect();
        if (box.width !== 196) found.push(`${at}: the box is ${box.width}px wide`);
        for (const frame of root.querySelectorAll<HTMLElement>('.step-graphic__frame')) {
          const square = frame.getBoundingClientRect();
          const inSquare = (rect: DOMRect) =>
            rect.left >= square.left - 0.5 &&
            rect.right <= square.left + 192.5 &&
            rect.top >= square.top - 0.5 &&
            rect.bottom <= square.top + 192.5;
          for (const svg of frame.querySelectorAll<SVGSVGElement>('svg.drawing')) {
            if (svg.closest('[hidden]')) continue;
            const rect = svg.getBoundingClientRect();
            if (!inSquare(rect)) found.push(`${at}: a drawing leaves the square`);
            // Drawn at its own size: one unit of the drawing is the px its scale says.
            const view = svg.viewBox.baseVal;
            const scale = svg.classList.contains('drawing--scale-150')
              ? 1.5
              : svg.classList.contains('drawing--scale-125')
                ? 1.25
                : 1;
            if (Math.abs(rect.width - view.width * scale) > 0.6)
              found.push(`${at}: a drawing is scaled (${rect.width} for ${view.width})`);
            for (const text of svg.querySelectorAll('text')) {
              const words = text.getBoundingClientRect();
              if (
                words.width > 0 &&
                (words.right > rect.right + 0.5 || words.left < rect.left - 0.5)
              )
                found.push(`${at}: "${text.textContent?.trim()}" is cut by its drawing`);
            }
          }
          const strip = frame.querySelector('.step-graphic__caption');
          if (!strip) found.push(`${at}: a frame without its strip`);
          else if (strip.getBoundingClientRect().right > box.right)
            found.push(`${at}: the words leave the strip`);
          for (const part of strip?.querySelectorAll<HTMLElement>('span') ?? [])
            if (part.scrollWidth > part.clientWidth + 1 && part.clientWidth > 0)
              found.push(`${at}: "${part.textContent}" is wider than the strip`);
        }
      }
      return found;
    });
    expect(problems, slug).toEqual([]);
  }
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
    caption: 'hochziehen',
    position: '2 / 8',
  });
  // A screen reader hears where the series stands after a step by hand.
  await expect(carousel.locator('[data-carousel-status]')).toHaveText('Bild 2 von 8: Dehnen');
  await stepTo(carousel, 4);
  await expectFrame(carousel, 4);
  expect(await stateOf(carousel)).toMatchObject({
    labels: ['Falten (Coil Folds)'],
    caption: 'anheben',
    position: '5 / 8',
    notes: 0,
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
  expect(corners.color).toContain('rgb(21, 45, 176)');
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
    // The half beat of the straight beat (2312b): 0.2s.
    expect(parseFloat(fade.duration)).toBeGreaterThanOrEqual(0.2);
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
      // The square of 192px + 2 × 2px; one width for the whole site.
      expect(step.width).toBe(196);
      // The text is not squeezed: about 351px in the 816px table.
      expect(step.words).toBeGreaterThanOrEqual(345);
    } else {
      expect(step.under).toBe(true);
      // The text keeps its whole column.
      expect(step.words).toBeGreaterThanOrEqual(step.cell - 17);
      if (isMobile(testInfo.project.name)) {
        expect(step.beforeDuration).toBe(true);
        expect(step.width, 'the same box as on the laptop').toBe(196);
      }
    }
  }
});

test('one box width for every plan: the toast boxes are as wide as all others', async ({
  page,
}) => {
  await openPage(page, recipeUrl('br-05-sauerteig-toast'));
  const widths = await page
    .locator('.work-plan__table:not([hidden]) [data-step-carousel]')
    .evaluateAll((roots) => roots.map((root) => Math.round(root.getBoundingClientRect().width)));
  expect(widths.length).toBe(5);
  // The tin with its measure fits the square since the measure hangs on a shelf above it.
  expect(new Set(widths)).toEqual(new Set([196]));
});

test('phone: the arrows stand under the box, touch targets of 44px and more', async ({
  page,
}, testInfo) => {
  test.skip(!isMobile(testInfo.project.name), 'phone only');
  await openPage(page, BR01);
  for (const step of ['060', '070', '090']) {
    const layout = await carouselOf(page, step).evaluate((root) => {
      const rect = (selector: string) => root.querySelector(selector)!.getBoundingClientRect();
      const previous = rect('[data-carousel-arrow="previous"]');
      const next = rect('[data-carousel-arrow="next"]');
      const box = rect('.step-carousel__box');
      const position = rect('[data-carousel-position]');
      return {
        sizes: [previous, next].map((arrow) => [arrow.width, arrow.height]),
        under: previous.top >= box.bottom && next.top >= box.bottom,
        // Directly under the box: no gap that makes the phone longer.
        close: previous.top - box.bottom < 1,
        oneRow: Math.abs(previous.top - next.top) < 1,
        ends: Math.abs(previous.left - box.left) < 1 && Math.abs(next.right - box.right) < 1,
        positionBetween: position.left >= previous.right && position.right <= next.left,
        apart: next.left - previous.right,
      };
    });
    for (const [width, height] of layout.sizes) {
      expect(width, step).toBeGreaterThanOrEqual(44);
      expect(height, step).toBeGreaterThanOrEqual(44);
    }
    expect(layout).toMatchObject({
      under: true,
      close: true,
      oneRow: true,
      ends: true,
      positionBetween: true,
    });
    expect(layout.apart).toBeGreaterThanOrEqual(8);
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

// Aesthetics 2212a as taken over (Valentin 2026-12-21): the box carries the
// number of its step in a small black field top left; the starter page has none.
test('the box carries its step number in a black field top left; the starter page has no box', async ({
  page,
}) => {
  await openPage(page, BR01);
  const carousel = carouselOf(page, '060');
  const field = carousel.locator('.step-carousel__number');
  await expect(field).toHaveText('060');
  await expect(field).toHaveAttribute('aria-hidden', 'true');
  const look = await carousel.evaluate((root) => {
    const number = root.querySelector('.step-carousel__number')!;
    const style = getComputedStyle(number);
    const at = number.getBoundingClientRect();
    const box = root.querySelector('.step-carousel__box')!.getBoundingClientRect();
    return {
      ground: style.backgroundColor,
      ink: getComputedStyle(root.querySelector('.step-carousel__box')!).borderTopColor,
      top: at.top - box.top,
      left: at.left - box.left,
    };
  });
  expect(look.ground).toBe(look.ink);
  expect(look.top).toBe(0);
  expect(look.left).toBe(0);
  // The counter under the box stays.
  await expect(carousel.locator('[data-carousel-position]')).toHaveText('1 / 8');

  // The starter page has no carousel, so no box gets ready there.
  await page.goto(`${basePath()}starter/`);
  await expect(page.locator('[data-starter-feeding] [data-step-carousel]')).toHaveCount(0);
});

// Valentin, 2026-12-22: "gar nicht als Bildreihe im Kasten …, sondern die 4
// Schritte ausgebreitet nebeneinander. Dann füllt es auch wieder die Seite aus."
test('starter page: the four frames of drawing 07 lie spread out, no carousel; the jar of the card stays', async ({
  page,
}, testInfo) => {
  await page.goto(`${basePath()}starter/`);
  await page.evaluate(() => document.fonts.ready);
  const feeding = page.locator('[data-starter-feeding]');
  await expect(feeding.locator('[data-step-carousel], [data-carousel-arrow]')).toHaveCount(0);
  // One list of four frames, all shown, each with its words in the strip.
  const frames = feeding.locator('ol.step-graphic__frames > li.step-graphic__frame');
  await expect(frames).toHaveCount(4);
  for (const frame of await frames.all()) await expect(frame).toBeVisible();
  await expect(feeding.locator('.step-graphic__words')).toHaveText([
    'rest im glas',
    /^gleiche teile,\s+1\s*:\s*1\s*:\s*1$/,
    'umrühren',
    'gummiband an den stand, warten bis ×2',
  ]);
  // The heading names the move: no title repeated in the strips.
  await expect(feeding.locator('.step-graphic__title')).toHaveCount(0);
  const widths = testInfo.project.name.startsWith('mobile')
    ? [
        [360, 1],
        [390, 2],
      ]
    : [
        [1024, 2],
        [1280, 4],
        [1512, 4],
        [1728, 4],
      ];
  for (const [width, columns] of widths) {
    await page.setViewportSize({ width, height: 900 });
    await page.evaluate(() => new Promise((resolve) => requestAnimationFrame(resolve)));
    const layout = await feeding.evaluate((root) => {
      const column = root.getBoundingClientRect();
      const boxes = [...root.querySelectorAll<HTMLElement>('.step-graphic__frame')].map((frame) => {
        const box = frame.getBoundingClientRect();
        const square = frame.querySelector('svg.drawing')!.getBoundingClientRect();
        return {
          top: Math.round(box.top),
          left: box.left,
          right: box.right,
          width: box.width,
          drawing: [square.width, square.height],
          drawingInside: square.left >= box.left && square.right <= box.right,
        };
      });
      return {
        column: { left: column.left, right: column.right },
        boxes,
        animations: root.getAnimations({ subtree: true }).length,
        // The frames stay inside the window (the jar above has its own test).
        overflow: Math.max(
          0,
          ...[...root.querySelectorAll('.step-graphic__frame')].map(
            (frame) => frame.getBoundingClientRect().right - document.documentElement.clientWidth,
          ),
        ),
      };
    });
    const where = `${width}`;
    const rows = [...new Set(layout.boxes.map((box) => box.top))];
    expect(rows.length, where).toBe(4 / columns);
    // Reading order: left to right, then the next row.
    const order = [...layout.boxes].sort((a, b) => a.top - b.top || a.left - b.left);
    expect(order, where).toEqual(layout.boxes);
    // The frames fill the column, from its left edge to its right edge.
    expect(Math.min(...layout.boxes.map((box) => box.left)), where).toBeCloseTo(
      layout.column.left,
      0,
    );
    expect(Math.max(...layout.boxes.map((box) => box.right)), where).toBeCloseTo(
      layout.column.right,
      0,
    );
    for (const box of layout.boxes) {
      // The drawing keeps its drawn size, inside its frame.
      expect(box.drawing, where).toEqual([164, 184]);
      expect(box.drawingInside, where).toBe(true);
    }
    expect(layout.animations, where).toBe(0);
    expect(layout.overflow, where).toBe(0);
  }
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
  // Phones: the small tag at the heading (N1, Valentin 2026-12-21).
  const scale = isMobile(testInfo.project.name) ? 0.17 : 0.6;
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
  // Seven steps of the recipes and drawing 07 of the starter page.
  await expect(carousels).toHaveCount(8);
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
  // The small drawings of toast, focaccia and ciabatta, in the style of the others
  // (2026-12-20): each frame a square with its words in the strip.
  for (const [id, frames] of [
    ['formen', 1],
    ['stueckgare', 1],
    ['dellen', 1],
    ['delle-im-schnitt', 2],
    ['teilen', 2],
  ] as const) {
    await expect(page.locator(`#${id} .step-graphic__frame`)).toHaveCount(frames);
    await expect(page.locator(`#${id} .step-graphic__words:visible`)).toHaveCount(frames);
  }
  // Drawing 05 shows how the cut is set as its fourth frame.
  await expect(page.locator('#grafik-05 .step-graphic__frame')).toHaveCount(5);
  await expect(page.locator('#grafik-05 [data-frame="cut"]')).toBeVisible();
});

test.describe('without the script', () => {
  test.use({ javaScriptEnabled: false });

  test('all frames stand in rows, each a box with its dark strip, without arrows', async ({
    page,
  }) => {
    await page.goto(BR01);
    const layout = await page.evaluate((paper) => {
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
        // Every frame is a box of its own: 2px frame, light square, dark strip with the move.
        boxes: frames.every((frame) => {
          const style = getComputedStyle(frame);
          const strip = frame.querySelector<HTMLElement>('.step-graphic__caption');
          return (
            style.borderTopWidth === '2px' &&
            style.backgroundColor === paper &&
            frame.getBoundingClientRect().width === 196 &&
            !!strip &&
            getComputedStyle(strip).backgroundColor === 'rgb(10, 10, 10)' &&
            getComputedStyle(strip).color === 'rgb(236, 234, 228)'
          );
        }),
        labels: frames.map(
          (frame) => frame.querySelector('.step-graphic__title')?.textContent ?? '',
        ),
        notes: root.querySelectorAll('.step-graphic__note, .draft-tag').length,
        controls: getComputedStyle(root.querySelector('.step-carousel__controls')!).display,
        inBox: boxes.every(
          (box) =>
            box.left >= root.getBoundingClientRect().left &&
            box.right <= root.getBoundingClientRect().right,
        ),
        overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
      };
    }, STEP_PAPER);
    expect(layout.frames).toBe(8);
    expect(layout.allShown).toBe(true);
    expect(layout.apart).toBe(true);
    expect(layout.boxes).toBe(true);
    expect(layout.labels).toEqual([
      ...Array(3).fill('Dehnen'),
      ...Array(4).fill('Falten (Coil Folds)'),
      'Stockgare',
    ]);
    expect(layout.notes).toBe(0);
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
  // Every frame keeps its dark strip on paper: light words on ink, printed as on screen.
  const strips = await carousel.locator('.step-graphic__caption').evaluateAll((captions) =>
    captions.map((caption) => {
      const style = getComputedStyle(caption);
      return [style.backgroundColor, style.color, style.getPropertyValue('print-color-adjust')];
    }),
  );
  expect(strips.length).toBe(8);
  for (const strip of strips)
    expect(strip).toEqual(['rgb(10, 10, 10)', 'rgb(236, 234, 228)', 'exact']);
});
