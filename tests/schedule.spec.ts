import type { Locator, Page } from '@playwright/test';
import { test, expect } from './fixtures';
import { basePath } from '../scripts/serve-dist.mjs';
import { afterFrames, settleAnimations } from './helpers';

// Schedule bar (task 2.2) on the BR-01 recipe page, one plan at a time (chosen
// by `?plan=`): the check page /test/schedule/ is gone (Valentin, 2026-12-22:
// "Testseiten unter /test/ vor dem Livegang ausbauen").
const PAGE = `${basePath()}rezepte/br-01-weizenbrot/`;
const PLANS = ['nacht', 'tag'];
/** Sub-pixel rounding between adjacent percentage boxes. */
const TOLERANCE = 0.5;

interface Box {
  x: number;
  y: number;
  width: number;
  height: number;
}

async function visibleBoxes(locator: Locator): Promise<Box[]> {
  const boxes: Box[] = [];
  for (const element of await locator.all()) {
    if (!(await element.isVisible())) continue;
    const box = await element.boundingBox();
    if (box && box.width > 0 && box.height > 0) boxes.push(box);
  }
  return boxes;
}

function overlaps(a: Box, b: Box) {
  return (
    Math.min(a.x + a.width, b.x + b.width) - Math.max(a.x, b.x) > TOLERANCE &&
    Math.min(a.y + a.height, b.y + b.height) - Math.max(a.y, b.y) > TOLERANCE
  );
}

function expectNoOverlap(name: string, first: Box[], second: Box[] = first) {
  const same = first === second;
  first.forEach((a, i) => {
    second.forEach((b, j) => {
      if (same && j <= i) return;
      expect(overlaps(a, b), `${name}: box ${i} overlaps box ${j}`).toBe(false);
    });
  });
}

async function isMobile(page: Page) {
  return (page.viewportSize()?.width ?? 1280) < 768;
}

/** BR-01 with the plan shown and its schedule drawn to the end. */
async function openPlan(page: Page, planId = 'nacht') {
  await page.goto(`${PAGE}?plan=${planId}`);
  await page.evaluate(() => document.fonts.ready);
  await page.locator(`figure[data-schedule][data-plan="${planId}"]`).scrollIntoViewIfNeeded();
  await afterFrames(page);
  await settleAnimations(page);
}

test.beforeEach(async ({ page }) => {
  await openPlan(page);
});

for (const planId of PLANS) {
  test(`plan ${planId}: notes, chips and labels do not overlap`, async ({ page }) => {
    await openPlan(page, planId);
    const root = page.locator(`[data-schedule][data-plan="${planId}"]`);
    await expect(root).toHaveCount(1);
    if ((await root.evaluate((element) => element.tagName)) !== 'FIGURE') {
      // Placeholder plan without schedule data: nothing drawn.
      await expect(root.locator('.schedule__segment')).toHaveCount(0);
      return;
    }
    const notes = await visibleBoxes(root.locator('.schedule__note'));
    const chips = await visibleBoxes(root.locator('.schedule__chip'));
    expect(notes.length).toBeGreaterThan(0);
    expect(chips.length).toBeGreaterThan(0);
    // Rotated horizontal notes have overlapping AABBs by design; tests/schedule-notes.spec.ts checks their quads.
    if (await isMobile(page)) expectNoOverlap('notes', notes);
    expectNoOverlap('chips', chips);
    expectNoOverlap('notes vs chips', notes, chips);
    expectNoOverlap('day labels', await visibleBoxes(root.locator('.schedule__day-label')));

    const clocks = await visibleBoxes(root.locator('.schedule__clock-label'));
    expect(clocks.length).toBeGreaterThan(2);
    expectNoOverlap('clock labels', clocks);
    expectNoOverlap('clock labels vs notes', clocks, notes);
    expectNoOverlap('clock labels vs chips', clocks, chips);
    expectNoOverlap(
      'clock labels vs day labels',
      clocks,
      await visibleBoxes(root.locator('.schedule__day-label')),
    );
  });

  test(`plan ${planId}: the start time leads and no label crowds it`, async ({ page }) => {
    await openPlan(page, planId);
    const root = page.locator(`figure[data-schedule][data-plan="${planId}"]`);
    if ((await root.count()) === 0) return; // placeholder plan
    const mobile = await isMobile(page);
    const labels = await visibleBoxes(root.locator('.schedule__clock-label'));
    // Valentin's text pass (2026-12-22, part 4): both BR-01 plans start the
    // evening before (starter feeding at 21:00).
    await expect(root.locator('.schedule__clock-label:visible').first()).toHaveText('21:00');
    const centre = (box: Box) => (mobile ? box.y + box.height / 2 : box.x + box.width / 2);
    for (const label of labels.slice(1)) {
      expect(centre(label) - centre(labels[0])).toBeGreaterThanOrEqual(40);
    }
  });

  test(`plan ${planId}: clock labels sit under their ticks, below the bar`, async ({ page }) => {
    await openPlan(page, planId);
    const root = page.locator(`figure[data-schedule][data-plan="${planId}"]`);
    if ((await root.count()) === 0) return; // placeholder plan
    const mobile = await isMobile(page);
    const bar = (await root.locator(mobile ? '.sv__bar' : '.sh__bar').boundingBox())!;
    const marks = root.locator(mobile ? '.sv__mark' : '.sh__mark');
    const count = await marks.count();
    expect(count).toBeGreaterThan(2);
    for (let i = 0; i < count; i++) {
      const tick = (await marks
        .nth(i)
        .locator(mobile ? '.sv__mark-tick' : '.sh__mark-tick')
        .boundingBox())!;
      const label = (await marks.nth(i).locator('.schedule__clock-label').boundingBox())!;
      if (mobile) {
        expect(
          Math.abs(label.y + label.height / 2 - (tick.y + tick.height / 2)),
          `label ${i} y`,
        ).toBeLessThanOrEqual(2);
        expect(label.x + label.width, `label ${i} left of the bar`).toBeLessThanOrEqual(bar.x);
      } else {
        expect(
          Math.abs(label.x + label.width / 2 - (tick.x + tick.width / 2)),
          `label ${i} x`,
        ).toBeLessThanOrEqual(2);
        expect(label.y, `label ${i} below the bar`).toBeGreaterThanOrEqual(bar.y + bar.height);
      }
    }
  });

  test(`plan ${planId}: genießen matches the bar, a long fridge phase is the largest segment`, async ({
    page,
  }) => {
    await openPlan(page, planId);
    const root = page.locator(`figure[data-schedule][data-plan="${planId}"]`);
    if ((await root.count()) === 0) return; // placeholder plan
    const mobile = await isMobile(page);
    const segments = root.locator('.schedule__segment');
    let fridge = 0;
    let largestOther = 0;
    for (const segment of await segments.all()) {
      if (!(await segment.isVisible())) continue;
      const box = (await segment.boundingBox())!;
      const size = mobile ? box.height : box.width;
      if ((await segment.getAttribute('data-kind')) === 'fridge') fridge = Math.max(fridge, size);
      else largestOther = Math.max(largestOther, size);
    }
    // SPEC §6 "fridge clearly the biggest" applies to plans with a long fridge
    // phase (overnight); the same-day plan only chills the banneton briefly.
    if (planId === 'nacht') expect(fridge).toBeGreaterThan(largestOther);
    else expect(fridge).toBeLessThan(largestOther);

    if (!mobile) {
      const bar = (await root.locator('.sh__bar').boundingBox())!;
      const end = (await root.locator('.sh__end').boundingBox())!;
      expect(Math.abs(end.height - bar.height)).toBeLessThanOrEqual(1);
      expect(Math.abs(end.y - bar.y)).toBeLessThanOrEqual(1);
    }
  });
}

test('no clock toggle, example times are always shown', async ({ page }) => {
  await expect(page.locator('[data-schedule-clock-toggle]')).toHaveCount(0);
  const root = page.locator('figure[data-schedule]').first();
  await expect(root.locator('.schedule__clock-label:visible').first()).toHaveText('21:00');
});

test('screen readers get the schedule as a list', async ({ page }) => {
  const root = page.locator('figure[data-schedule][data-plan="nacht"]');
  await expect(root.locator('.schedule__horizontal')).toHaveAttribute('aria-hidden', 'true');
  const items = root.locator('.visually-hidden ol').first().locator('li');
  await expect(items.first()).toContainText('vorabend 21:00');
  await expect(items.last()).toHaveText('danach: genießen');
});

// Aesthetics 2211b as taken over (Valentin 2026-12-21): the night in the
// fridge is black, the oven is light again with heat lines; 2px frame and dividers, a legend in
// fixed steps.
test('fridge is the one black, the oven stays light, the frame is 2px', async ({ page }) => {
  const root = page.locator('figure[data-schedule][data-plan="nacht"]');
  const look = await root.evaluate((figure) => {
    const shown = (element: Element) => (element as HTMLElement).offsetParent !== null;
    const segments = [...figure.querySelectorAll('.schedule__segment')].filter(shown);
    const fill = (kind: string) => {
      const style = getComputedStyle(
        segments.find((entry) => entry.matches(`[data-kind="${kind}"]`))!,
      );
      const layer = getComputedStyle(
        segments.find((entry) => entry.matches(`[data-kind="${kind}"]`))!,
        '::before',
      );
      return {
        colour: style.backgroundColor,
        image: style.backgroundImage,
        layer: layer.backgroundColor,
        mask: layer.maskImage,
      };
    };
    const style = segments.map((segment) => getComputedStyle(segment));
    const horizontal = segments[0].classList.contains('sh__segment');
    const ink = getComputedStyle(figure).color;
    const legend = [...figure.querySelectorAll('.schedule__legend > li')];
    return {
      ink,
      fridge: fill('fridge'),
      oven: fill('oven'),
      cool: fill('cool'),
      outer: style[0].borderTopWidth,
      divider: horizontal
        ? parseFloat(style[0].borderRightWidth) + parseFloat(style[1].borderLeftWidth)
        : parseFloat(style[0].borderBottomWidth) + parseFloat(style[1].borderTopWidth),
      legendLefts: legend.map((entry) => Math.round(entry.getBoundingClientRect().left)),
      horizontal,
    };
  });
  expect(look.fridge.colour).toBe(look.ink);
  // The dots of the night: the set dot field of the dough (E5a) as a mask over paper.
  expect(look.fridge.mask).toContain('dough-dots.svg');
  expect(look.fridge.layer).not.toBe(look.ink);
  // Light: white ground, heat lines along the bar in ink (N1, Valentin
  // 2026-12-21: "Vertikale Linien passen hier nicht").
  expect(look.oven.colour).toBe('rgb(255, 255, 255)');
  expect(look.oven.image).not.toContain('90deg');
  expect(look.oven.layer).toBe(look.ink);
  expect(look.oven.mask).toContain('svg');
  expect(look.cool.mask).toBe('none');
  expect(look.outer).toBe('2px');
  expect(look.divider).toBe(2);
  const steps = look.legendLefts;
  if (look.horizontal) {
    expect(steps.slice(1).map((left, index) => left - steps[index])).toEqual(
      steps.slice(1).map(() => 124),
    );
  } else {
    expect(steps.slice(3)).toEqual(steps.slice(0, steps.length - 3));
  }
});

// Valentin, 2026-12-23: "Die Plaketten auf dem Balken sehen noch off aus. Dem
// Stil anpassen." The labels are lettering in a recess of the fill now: no
// frame, the segment's own ground (white, or ink in the night).
test('the labels stand in a recess of the fill: ink on white, paper on black in the fridge', async ({
  page,
}) => {
  test.skip(
    await isMobile(page),
    'on the lying bar only; the standing bar has its labels beside it',
  );
  const root = page.locator('figure[data-schedule][data-plan="nacht"]');
  const chips = await root.evaluate((figure) =>
    [...figure.querySelectorAll('.sh__segment')]
      .filter((segment) => segment.querySelector('.schedule__chip'))
      .map((segment) => {
        const chip = getComputedStyle(segment.querySelector('.schedule__chip')!);
        return {
          kind: segment.getAttribute('data-kind'),
          colour: chip.color,
          ground: chip.backgroundColor,
          segmentGround: getComputedStyle(segment).backgroundColor,
          frame: chip.borderTopWidth,
        };
      }),
  );
  const fridge = chips.find((chip) => chip.kind === 'fridge')!;
  const others = chips.filter((chip) => chip.kind !== 'fridge');
  expect(others.length).toBeGreaterThan(0);
  for (const chip of chips) expect(chip.frame).toBe('0px');
  for (const chip of others) {
    expect(chip.ground).toBe('rgb(255, 255, 255)');
    expect(chip.colour).toBe(fridge.ground);
  }
  expect(fridge.ground).toBe(fridge.segmentGround);
  expect(fridge.colour).not.toBe(fridge.ground);
});

test('mobile notes are centred on their own hour (no drift below the tick)', async ({ page }) => {
  test.skip(!(await isMobile(page)), 'vertical drawing is mobile only');
  for (const planId of PLANS) {
    await openPlan(page, planId);
    const root = page.locator(`figure[data-schedule][data-plan="${planId}"]`);
    if ((await root.count()) === 0) continue; // placeholder plan
    const bar = (await root.locator('.sv__bar').boundingBox())!;
    const notes = root.locator('.sv__note');
    const count = await notes.count();
    expect(count).toBeGreaterThan(0);
    for (let i = 0; i < count; i++) {
      const top = await notes.nth(i).evaluate((element) => (element as HTMLElement).style.top);
      const box = (await notes.nth(i).boundingBox())!;
      const expected = bar.y + parseFloat(top);
      expect(
        Math.abs(box.y + box.height / 2 - expected),
        `note ${i} of ${planId}`,
      ).toBeLessThanOrEqual(2);
    }
  }
});

// The Beispiel-Zeitplan draws itself on the recipe page (src/lib/scheduleDraws.ts).
test.describe('the plan draws itself', () => {
  const RECIPE = `${basePath()}rezepte/br-01-weizenbrot/`;
  const BARS = '.recipe-schedule__bars';
  const isReduced = (project: string) => project.endsWith('-reduced');

  /** Every animation on the visible drawing, by the part it sits on. */
  const covers = (page: Page) =>
    page.locator(`${BARS} .schedule:not([hidden])`).evaluate((figure) => {
      const drawing = [
        ...figure.querySelectorAll<HTMLElement>('.schedule__horizontal, .schedule__vertical'),
      ].find((element) => element.getClientRects().length > 0)!;
      const list = (selector: string) =>
        [...drawing.querySelectorAll<HTMLElement>(selector)].flatMap((element) =>
          element.getAnimations().map((animation) => {
            const effect = animation.effect as KeyframeEffect;
            const timing = effect.getTiming();
            const frames = effect.getKeyframes();
            return {
              state: animation.playState,
              delay: Math.round(Number(timing.delay ?? 0)),
              duration: Number(timing.duration),
              end: Number(timing.delay ?? 0) + Number(timing.duration),
              frames: frames.length,
              steps: frames.filter((frame) => frame.easing === 'steps(1)').length,
              properties: [
                ...new Set(
                  frames.flatMap((frame) =>
                    Object.keys(frame).filter(
                      (key) => !['offset', 'computedOffset', 'easing', 'composite'].includes(key),
                    ),
                  ),
                ),
              ],
              letters: (element.textContent ?? '').replace(/\s/g, '').length,
              signs: (element.textContent ?? '').trim().replace(/\s+/g, ' ').length,
            };
          }),
        );
      const pen = drawing.querySelector<HTMLElement>('.schedule-pen');
      return {
        bar: list('.schedule__bar'),
        marks: list('.sh__mark, .sh__day, .sv__mark, .sv__day'),
        notes: list('.sh__note, .sv__note'),
        chips: list('.schedule__chip'),
        strokes: list('.sh__stroke'),
        end: list('.schedule__end'),
        pen: pen && {
          colour: getComputedStyle(pen).backgroundColor,
          animations: list('.schedule-pen'),
        },
        everything: list('*'),
      };
    });

  async function showSchedule(page: Page) {
    await page.evaluate(
      (selector) => document.querySelector(selector)!.scrollIntoView({ block: 'start' }),
      BARS,
    );
  }

  test('reduced motion: the plan stands finished, nothing covers it', async ({
    page,
  }, testInfo) => {
    test.skip(!isReduced(testInfo.project.name), 'reduced motion only');
    await page.goto(RECIPE);
    await afterFrames(page);
    await expect(page.locator(BARS)).not.toHaveAttribute('data-schedule-drawing');
    const state = await covers(page);
    expect(state.everything).toEqual([]);
    expect(state.pen).toBeNull();
  });

  test.describe('with movement', () => {
    test.beforeEach(({}, testInfo) =>
      test.skip(isReduced(testInfo.project.name), 'no movement under reduced motion'),
    );

    // Valentin (2026-12-19, Einbau 23): first the time axis, fairly fast (1 to
    // 2 s), then the texts and notes one after the other (2 to 3 s).
    test('waits covered; first the axis in 1.4 s, then the texts in turn, notes letter by letter', async ({
      page,
    }) => {
      await page.goto(RECIPE);
      await expect(page.locator(BARS)).toHaveAttribute('data-schedule-drawing', '');
      const waiting = await covers(page);

      // Everything waits; only transform, opacity and clip-path are animated.
      expect(waiting.everything.length).toBeGreaterThan(10);
      for (const animation of waiting.everything) {
        expect(animation.state).toBe('paused');
        expect(['clipPath', 'opacity', 'transform']).toEqual(
          expect.arrayContaining(animation.properties),
        );
      }
      // Part 1, the axis: the pen (accent blue) uncovers the bar in 1.4 s, then it leaves.
      const AXIS = 1400;
      expect(waiting.bar).toHaveLength(1);
      expect(waiting.bar[0]).toMatchObject({ delay: 0, duration: AXIS });
      expect(waiting.pen!.colour).toBe('rgb(21, 45, 176)');
      expect(waiting.pen!.animations.map((animation) => animation.end)).toEqual([AXIS, AXIS + 200]);

      // Part 2, the texts: none before the axis stands, and never two at once.
      expect(waiting.marks.length).toBeGreaterThan(3);
      expect(waiting.chips.length).toBeGreaterThan(2);
      expect(waiting.notes.length).toBeGreaterThan(3);
      expect(waiting.end).toHaveLength(1);
      // First the printed texts in quick succession (never two in the same
      // instant), all of them within 0.6 s ...
      const printed = [...waiting.marks, ...waiting.chips]
        .map((text) => text.delay)
        .sort((a, b) => a - b);
      expect(printed[0]).toBe(AXIS);
      for (let index = 1; index < printed.length; index += 1) {
        expect(printed[index] - printed[index - 1]).toBeGreaterThanOrEqual(15);
        expect(printed[index] - printed[index - 1]).toBeLessThanOrEqual(41);
      }
      expect(printed.at(-1)! - AXIS).toBeLessThanOrEqual(600);
      // ... then the notes, each only when the one before is written, then "genießen".
      const turns = [
        ...waiting.notes.map((note) => ({ start: note.delay, takes: note.duration })),
        ...waiting.end.map((end) => ({ start: end.delay, takes: end.duration })),
      ].sort((a, b) => a.start - b.start);
      expect(turns[0].start).toBeGreaterThan(printed.at(-1)!);
      for (let index = 1; index < turns.length; index += 1) {
        // (Delays are rounded to whole ms in this list.)
        expect(turns[index].start, `text ${index} waits for the one before`).toBeGreaterThanOrEqual(
          turns[index - 1].start + turns[index - 1].takes - 1,
        );
      }
      // The strokes to the notes come with their note.
      expect(waiting.strokes.map((stroke) => stroke.delay).sort()).toEqual(
        waiting.strokes.length ? waiting.notes.map((note) => note.delay).sort() : [],
      );

      // A note is written letter by letter: one step per letter, fast.
      for (const note of waiting.notes) {
        expect(note.properties).toEqual(['clipPath']);
        // A space at a line break has no box, every other sign is one step.
        expect(note.steps).toBeGreaterThanOrEqual(note.letters + 1);
        expect(note.steps).toBeLessThanOrEqual(note.signs + 1);
        expect(note.duration / (note.steps - 1)).toBeLessThanOrEqual(26.01);
        expect(note.duration / (note.steps - 1)).toBeGreaterThan(10);
      }
      // "genießen" last; the texts take 2 to 3 s, the whole run 3.4 to 4.4 s.
      const last = turns.at(-1)!;
      expect(last.start).toBe(waiting.end[0].delay);
      const total = Math.max(...waiting.everything.map((animation) => animation.end));
      expect(total).toBeCloseTo(last.start + last.takes, 0);
      expect(total - AXIS).toBeGreaterThanOrEqual(2000 - 1);
      expect(total - AXIS).toBeLessThanOrEqual(3000 + 1);

      // The run: no long task, no layout shift, the frames keep coming.
      await page.evaluate(() => {
        const record = { longTasks: 0, shift: 0, gaps: [] as number[], running: true };
        Object.assign(window, { scheduleRecord: record });
        new PerformanceObserver((list) => {
          record.longTasks += list.getEntries().length;
        }).observe({ type: 'longtask', buffered: false });
        new PerformanceObserver((list) => {
          for (const entry of list.getEntries()) {
            const shift = entry as PerformanceEntry & { value: number; hadRecentInput: boolean };
            if (!shift.hadRecentInput) record.shift += shift.value;
          }
        }).observe({ type: 'layout-shift', buffered: false });
        let last = performance.now();
        const frame = (now: number) => {
          record.gaps.push(now - last);
          last = now;
          if (record.running) requestAnimationFrame(frame);
        };
        requestAnimationFrame(frame);
      });
      const before = await page
        .locator('.recipe-schedule')
        .evaluate((element: HTMLElement) => element.offsetHeight);
      await showSchedule(page);
      await afterFrames(page);
      const startedAt = Date.now();
      await expect(page.locator(BARS)).not.toHaveAttribute('data-schedule-drawing');
      expect(Date.now() - startedAt).toBeLessThan(5000);
      const record = await page.evaluate(() => {
        const result = (
          window as unknown as {
            scheduleRecord: { longTasks: number; shift: number; gaps: number[]; running: boolean };
          }
        ).scheduleRecord;
        result.running = false;
        return result;
      });
      expect(record.longTasks).toBe(0);
      expect(record.shift).toBe(0);
      // The first frames belong to the scroll jump; after that no frame is dropped for long.
      expect(Math.max(...record.gaps.slice(5))).toBeLessThan(50);

      // Nothing stays on the elements, the section kept its height.
      const done = await covers(page);
      expect(done.everything).toEqual([]);
      expect(done.pen).toBeNull();
      expect(
        await page
          .locator('.recipe-schedule')
          .evaluate((element: HTMLElement) => element.offsetHeight),
      ).toBe(before);
    });

    test('a plan that is in view at page load is left alone', async ({ page }) => {
      await page.goto(`${RECIPE}#zeitplan`);
      await afterFrames(page);
      await expect(page.locator(BARS)).not.toHaveAttribute('data-schedule-drawing');
      expect((await covers(page)).everything).toEqual([]);
    });

    // N5-02b (Valentin, 2026-12-22: "N5-02b nehmen"): another plan no longer
    // draws itself again; its stretches travel to their new places in 0.7 s.
    // Full coverage in tests/einbau-e4.spec.ts.
    test('another plan travels instead of drawing itself again', async ({ page }) => {
      await page.goto(`${RECIPE}#zeitplan`);
      await afterFrames(page);
      await page.evaluate(() => {
        const [shown, other] = [
          ...document.querySelectorAll<HTMLElement>('.recipe-schedule__bars [data-schedule]'),
        ].sort((a, b) => Number(a.hidden) - Number(b.hidden));
        shown.hidden = true;
        other.hidden = false;
      });
      await expect(page.locator(BARS)).toHaveAttribute('data-schedule-travelling', '');
      await expect(page.locator(BARS)).not.toHaveAttribute('data-schedule-drawing');
      await expect(page.locator(BARS)).not.toHaveAttribute('data-schedule-travelling');
    });

    test('the drawing is hidden from screen readers, the plan is there as text', async ({
      page,
    }) => {
      await page.goto(RECIPE);
      await expect(page.locator(BARS)).toHaveAttribute('data-schedule-drawing', '');
      const figure = page.locator(`${BARS} .schedule:not([hidden])`);
      await expect(figure.locator('.schedule__horizontal')).toHaveAttribute('aria-hidden', 'true');
      await expect(figure.locator('.schedule__vertical')).toHaveAttribute('aria-hidden', 'true');
      expect(
        await figure
          .locator('.visually-hidden li')
          .evaluateAll((items) =>
            items.every((item) => item.getAnimations().length === 0 && item.textContent!.trim()),
          ),
      ).toBe(true);
    });
  });
});
