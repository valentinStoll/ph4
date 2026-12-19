import type { Page } from '@playwright/test';
import { afterFrames, settleAnimations, waitForScrollEnd } from './helpers';
import { expect, ideasTest } from './ideen-fixtures';
import { basePath } from '../scripts/serve-dist.mjs';
import { IDEAS_B } from '../src/ideas/registry-b';

// Ideas round, area B (docs/ideen/17-auswahl.md): the ideas I-08 to I-14 on
// the recipe pages and the starter page. Every test runs against the ideas
// build (dist-ideen/, `npm run build:ideen`); the normal build is covered by
// tests/ideen-a.spec.ts ("normal build is untouched").
const HOME = basePath();
const recipeUrl = (slug: string, query = '') => `${HOME}rezepte/${slug}/${query}`;
const WHEAT = 'br-01-weizenbrot';

/** True once the registry marks the version as built; tests of unbuilt versions are skipped. */
const isBuilt = (number: number, version: string) =>
  IDEAS_B.some(
    (idea) =>
      idea.number === number && idea.versions.some((entry) => entry.id === version && entry.built),
  );
const isReduced = (projectName: string) => projectName.endsWith('-reduced');
const isMobile = (projectName: string) => projectName.startsWith('mobile');

async function openPage(page: Page, url: string) {
  await page.goto(url);
  await page.evaluate(() => document.fonts.ready);
}

/** Accent blue of the site as computed colour. */
const ACCENT = 'rgb(26, 53, 196)';

ideasTest.describe('I-08 Zeit als Strecke', () => {
  ideasTest.beforeEach(() => ideasTest.skip(!isBuilt(8, 'a'), 'I-08 a is not built yet'));

  /** Hours that fill the whole band (TimeBand.astro). */
  const BAND_HOURS = 42;
  const band = (page: Page) => page.locator('[data-time-band]');
  const visibleSegments = (page: Page) =>
    band(page).evaluate((element) => {
      const width = element.getBoundingClientRect().width;
      const plan = element.querySelector<HTMLElement>('.time-band__plan:not([hidden])')!;
      return {
        plan: plan.dataset.plan,
        segments: [...plan.querySelectorAll<HTMLElement>('.time-band__segment')].map((segment) => ({
          kind: segment.dataset.kind,
          share: segment.getBoundingClientRect().width / width,
          background: getComputedStyle(segment).backgroundImage,
        })),
      };
    });

  ideasTest('off by default: no band, the toggle keeps its line', async ({ page }) => {
    await openPage(page, recipeUrl(WHEAT));
    await expect(band(page)).toBeHidden();
    const border = await page
      .locator('.recipe-toggles')
      .evaluate((element) => getComputedStyle(element).borderTopColor);
    expect(border).toBe('rgb(17, 17, 17)');
  });

  ideasTest('a: the band shows the plan to scale, without a word', async ({ page }, testInfo) => {
    await openPage(page, recipeUrl(WHEAT, '?idee=8a'));
    await expect(band(page)).toBeVisible();
    const box = (await band(page).boundingBox())!;
    const column = (await page.locator('.page-hero').boundingBox())!;
    expect(box.height).toBe(isMobile(testInfo.project.name) ? 8 : 10);
    expect(Math.abs(box.width - column.width)).toBeLessThan(1);
    expect((await band(page).innerText()).trim()).toBe('');
    // BR-01 "Über Nacht": eight segments, 38.42 h of the scale.
    const { plan, segments } = await visibleSegments(page);
    expect(plan).toBe('nacht');
    expect(segments.map((segment) => segment.kind)).toEqual([
      'starter',
      'starter',
      'dough',
      'dough',
      'dough',
      'fridge',
      'oven',
      'cool',
    ]);
    expect(segments[0].share).toBeCloseTo(12.5 / BAND_HOURS, 2);
    expect(segments[5].share).toBeCloseTo(13 / BAND_HOURS, 2);
    const total = segments.reduce((sum, segment) => sum + segment.share, 0);
    expect(total).toBeCloseTo(38.42 / BAND_HOURS, 2);
    // The fills are those of the schedule legend.
    const legend = await page
      .locator('.schedule:not([hidden]) .schedule__fill--starter.schedule__legend-swatch')
      .evaluate((element) => getComputedStyle(element).backgroundImage);
    expect(segments[0].background).toBe(legend);
    // No blue in the band.
    const colours = await band(page).evaluate((element) =>
      [element, ...element.querySelectorAll('*')].map(
        (node) => getComputedStyle(node).backgroundColor + getComputedStyle(node).borderTopColor,
      ),
    );
    expect(colours.join(' ')).not.toContain(ACCENT);
  });

  ideasTest('a: the same scale on every page, the band follows the plan', async ({ page }) => {
    await openPage(page, recipeUrl('br-07-ciabatta', '?idee=8a'));
    const night = await visibleSegments(page);
    expect(night.segments.reduce((sum, segment) => sum + segment.share, 0)).toBeCloseTo(
      39.17 / BAND_HOURS,
      2,
    );
    const bodyTop = () =>
      page
        .locator('.recipe-body')
        .evaluate((element) => element.getBoundingClientRect().top + window.scrollY);
    const top = await bodyTop();
    await page.locator('[data-recipe-option="plan"][data-value="tag"]').click();
    const day = await visibleSegments(page);
    expect(day.plan).toBe('tag');
    expect(day.segments.reduce((sum, segment) => sum + segment.share, 0)).toBeCloseTo(
      10.17 / BAND_HOURS,
      2,
    );
    // Switching the plan moves nothing.
    expect(await bodyTop()).toBe(top);
  });

  ideasTest('a: on a laptop the band takes no room of its own', async ({ page }, testInfo) => {
    ideasTest.skip(isMobile(testInfo.project.name), 'phones give the band 8px under the photo');
    await openPage(page, recipeUrl(WHEAT));
    const before = (await page.locator('.recipe-toggles').boundingBox())!;
    await openPage(page, recipeUrl(WHEAT, '?idee=8a'));
    const after = (await page.locator('.recipe-toggles').boundingBox())!;
    expect(after).toEqual(before);
    // The bare line of the band lies where the line of the toggle was.
    const box = (await band(page).boundingBox())!;
    expect(box.y + box.height).toBe(before.y + 2);
  });

  ideasTest('a: the band is a link to the schedule, with keyboard focus', async ({ page }) => {
    await openPage(page, recipeUrl(WHEAT, '?idee=8a'));
    await expect(band(page)).toHaveAttribute('href', '#zeitplan');
    await expect(band(page)).toHaveAccessibleName('Beispiel-Zeitplan');
    await band(page).focus();
    await expect(band(page)).toBeFocused();
    await page.keyboard.press('Enter');
    await waitForScrollEnd(page);
    await settleAnimations(page);
    await expect(page.locator('#zeitplan')).toBeInViewport();
  });

  ideasTest.describe('b', () => {
    ideasTest.beforeEach(() => ideasTest.skip(!isBuilt(8, 'b'), 'I-08 b is not built yet'));

    /** The device clock of the tests: a Saturday, 14:20. */
    const NOW = new Date('2026-12-19T14:20:00');
    const control = (page: Page) => page.locator('[data-clock-switch]');
    const modeButton = (page: Page, mode: 'example' | 'now') =>
      control(page).locator(`[data-clock-mode="${mode}"]`);
    /** What the visible drawing of the visible plan shows around its bar. */
    const drawingState = (page: Page) =>
      page.locator('.schedule:not([hidden])').evaluate((figure) => {
        const drawing = [
          ...figure.querySelectorAll<HTMLElement>('.schedule__horizontal, .schedule__vertical'),
        ].find((element) => element.getClientRects().length > 0)!;
        const texts = (selector: string) =>
          [...drawing.querySelectorAll<HTMLElement>(selector)].map(
            (element) =>
              element.querySelector('.counter__value')?.textContent ?? element.textContent ?? '',
          );
        const box = (element: Element) => {
          const rect = element.getBoundingClientRect();
          return [rect.width, rect.height].map((value) => Math.round(value * 100) / 100);
        };
        const mast = drawing.querySelector<HTMLElement>('.from-now-mast')!;
        return {
          clocks: texts('.schedule__clock-label'),
          days: texts('.schedule__day-label'),
          nightTicks: drawing.querySelectorAll('[data-night]').length,
          dashed: [...drawing.querySelectorAll<HTMLElement>('[data-night]')].every((tick) =>
            getComputedStyle(tick).backgroundImage.includes('repeating-linear-gradient'),
          ),
          end: texts('.from-now-end span')
            .map((text) => text.trim())
            .filter(Boolean),
          mast: getComputedStyle(mast).display === 'none' ? null : mast.textContent!.trim(),
          mastColour: getComputedStyle(mast).backgroundColor,
          bar: box(drawing.querySelector('.schedule__bar')!),
          segments: [...drawing.querySelectorAll('.schedule__segment')].map(box),
          figure: box(figure),
        };
      });

    async function openSchedule(page: Page, query: string) {
      await page.clock.setFixedTime(NOW);
      await openPage(page, recipeUrl(WHEAT, query));
      await page.locator('#zeitplan').scrollIntoViewIfNeeded();
      await settleAnimations(page);
    }

    ideasTest('b: without the idea there is no switch', async ({ page }) => {
      await openSchedule(page, '?idee=8a');
      await expect(control(page)).toBeHidden();
    });

    ideasTest('b: "ab jetzt" moves the times, not the bar', async ({ page }, testInfo) => {
      await openSchedule(page, '?idee=8b');
      await expect(control(page)).toBeVisible();
      await expect(modeButton(page, 'example')).toHaveAttribute('aria-pressed', 'true');
      await expect(control(page).locator('.drawing-note')).toContainText(
        'platzhalter: beispiel, ab jetzt, jetzt, heute, morgen, übermorgen; ca.-zeit gerechnet',
      );
      const example = await drawingState(page);
      expect(example.clocks[0]).toBe('21:00');
      expect(example.days).toEqual(['vorabend', 'tag 1', 'tag 2']);
      expect(example.mast).toBeNull();
      expect(example.end).toEqual([]);

      await modeButton(page, 'now').click();
      await settleAnimations(page);
      await expect(modeButton(page, 'now')).toHaveAttribute('aria-pressed', 'true');
      await expect(page.locator('[data-recipe]')).toHaveAttribute('data-clock', 'now');
      const now = await drawingState(page);
      // Every time moves by the same 17 h 20 min (21:00 → 14:20); the marks keep their places.
      const shifted = (clock: string) => {
        const [hours, minutes] = clock.split(':').map(Number);
        const total = (hours * 60 + minutes + 17 * 60 + 20) % 1440;
        return `${String(Math.floor(total / 60)).padStart(2, '0')}:${String(total % 60).padStart(2, '0')}`;
      };
      expect(now.clocks).toEqual(example.clocks.map(shifted));
      expect(now.clocks[0]).toBe('14:20');
      expect(now.days).toEqual(['heute', 'morgen', 'übermorgen']);
      // 14:20 + 38.42 h = 04:45 two days later, on the quarter hour and with "ca.".
      expect(now.end).toEqual(['ca. 04:45', 'übermorgen']);
      // The "jetzt" stroke is ink; three "du" marks fall into the night and are dashed.
      expect(now.mast).toBe('jetzt');
      expect(now.mastColour).toBe('rgb(17, 17, 17)');
      expect(now.nightTicks).toBe(3);
      expect(now.dashed).toBe(true);
      // The bar and the size of the schedule stay.
      expect(now.bar).toEqual(example.bar);
      expect(now.segments).toEqual(example.segments);
      expect(now.figure).toEqual(example.figure);
      await expect(control(page).locator('[data-clock-status]')).toHaveText(
        'ab jetzt: jetzt 14:20, genießen ca. übermorgen 04:45',
      );
      // The head band carries the same stroke at its start.
      const stroke = page.locator('.time-band__now');
      await expect(stroke).toBeVisible();
      const strokeBox = (await stroke.boundingBox())!;
      const bandBox = (await page.locator('[data-time-band]').boundingBox())!;
      expect(strokeBox.x).toBe(bandBox.x);
      expect(strokeBox.width).toBe(2);
      expect(strokeBox.height).toBe(isMobile(testInfo.project.name) ? 16 : 20);

      // Back: the example stands as before.
      await modeButton(page, 'example').click();
      await settleAnimations(page);
      expect(await drawingState(page)).toEqual(example);
      await expect(stroke).toBeHidden();
    });

    ideasTest('b: the switch works with the keyboard and follows the plan', async ({ page }) => {
      await openSchedule(page, '?idee=8b');
      await modeButton(page, 'now').focus();
      await page.keyboard.press('Enter');
      await settleAnimations(page);
      expect((await drawingState(page)).clocks[0]).toBe('14:20');
      // "An einem Tag": 14:20 + 13.92 h = 04:15 the next day.
      await page.locator('[data-recipe-option="plan"][data-value="tag"]').click();
      await page.locator('#zeitplan').scrollIntoViewIfNeeded();
      const day = await drawingState(page);
      expect(day.clocks[0]).toBe('14:20');
      expect(day.end).toEqual(['ca. 04:15', 'morgen']);
      await expect(control(page).locator('[data-clock-status]')).toHaveText(
        'ab jetzt: jetzt 14:20, genießen ca. morgen 04:15',
      );
    });

    ideasTest('b: with I-11 b the clock digits roll, from the left', async ({ page }, testInfo) => {
      ideasTest.skip(!isBuilt(11, 'b') || isReduced(testInfo.project.name));
      await openSchedule(page, '?idee=8b,11b');
      await modeButton(page, 'now').click();
      const first = page
        .locator(
          '.schedule:not([hidden]) :is(.schedule__horizontal, .schedule__vertical) .schedule__clock-label',
        )
        .filter({ visible: true })
        .first();
      // 21:00 → 14:20: 2→1, 1→4, 0→2 roll, the colon and the last 0 stand still.
      const pairs = await first.evaluate((label) =>
        [...label.querySelectorAll<HTMLElement>('.counter__pair')].map(
          (pair) =>
            `${pair.children[0].textContent}→${pair.children[1].textContent} ${pair.style.getPropertyValue('--counter-order')}`,
        ),
      );
      expect(pairs).toEqual(['2→1 0', '1→4 1', '0→2 2']);
      await settleAnimations(page);
      await expect(first).toHaveText('14:20');
      expect(await first.evaluate((label) => label.children.length)).toBe(0);
    });
  });
});

ideasTest.describe('I-09 Der Zeitplan zeichnet sich', () => {
  ideasTest.beforeEach(() => ideasTest.skip(!isBuilt(9, 'a'), 'I-09 a is not built yet'));

  const section = (page: Page) => page.locator('.recipe-schedule');
  /** The animations that cover the visible plan, by the part they sit on. */
  const covers = (page: Page) =>
    page.locator('.schedule:not([hidden])').evaluate((figure) => {
      const drawing = [
        ...figure.querySelectorAll<HTMLElement>('.schedule__horizontal, .schedule__vertical'),
      ].find((element) => element.getClientRects().length > 0)!;
      const horizontal = drawing.classList.contains('schedule__horizontal');
      const bar = drawing.querySelector<HTMLElement>('.schedule__bar')!;
      const length = horizontal ? bar.offsetWidth : bar.offsetHeight;
      const share = (element: HTMLElement) => {
        const place = horizontal ? element.style.left : element.style.top;
        const percent = /([\d.]+)%/.exec(place);
        return percent ? Number(percent[1]) / 100 : parseFloat(place) / length || 0;
      };
      const list = (selector: string) =>
        [...drawing.querySelectorAll<HTMLElement>(selector)].flatMap((element) =>
          element.getAnimations().map((animation) => {
            const timing = animation.effect!.getTiming();
            return {
              state: animation.playState,
              duration: Number(timing.duration),
              delay: Math.round(timing.delay ?? 0),
              easing: timing.easing ?? '',
              expectedDelay: Math.round(share(element) * 2100),
            };
          }),
        );
      const pen = drawing.querySelector<HTMLElement>('.schedule-pen');
      return {
        horizontal,
        bar: list('.schedule__bar'),
        barClip: getComputedStyle(bar).clipPath,
        marks: list('.sh__mark, .sh__day, .sv__mark, .sv__day'),
        notes: list('.sh__stroke, .sh__note, .sv__note'),
        end: list('.schedule__end'),
        pen: pen && {
          colour: getComputedStyle(pen).backgroundColor,
          box: [pen.offsetWidth, pen.offsetHeight],
          animations: list('.schedule-pen'),
        },
      };
    });
  const sweepEasing = (page: Page) =>
    page.evaluate(() =>
      getComputedStyle(document.documentElement).getPropertyValue('--ease-sweep').trim(),
    );
  async function showSchedule(page: Page) {
    await page.locator('.recipe-schedule__bars').scrollIntoViewIfNeeded();
    await page.evaluate(() =>
      document.querySelector('.recipe-schedule__bars')!.scrollIntoView({ block: 'start' }),
    );
  }

  ideasTest('off by default: the plan stands, nothing covers it', async ({ page }) => {
    await openPage(page, recipeUrl(WHEAT));
    await afterFrames(page);
    await expect(section(page)).not.toHaveAttribute('data-schedule-drawing');
    const state = await covers(page);
    expect(state.bar).toEqual([]);
    expect(state.barClip).toBe('none');
    expect(state.pen).toBeNull();
  });

  ideasTest('reduced motion: nothing is covered, nothing moves', async ({ page }, testInfo) => {
    ideasTest.skip(!isReduced(testInfo.project.name), 'reduced motion only');
    await openPage(page, recipeUrl(WHEAT, `?idee=${isBuilt(9, 'b') ? '9b' : '9a'}`));
    await afterFrames(page);
    await expect(section(page)).not.toHaveAttribute('data-schedule-drawing');
    const state = await covers(page);
    expect(state.bar).toEqual([]);
    expect(state.marks).toEqual([]);
    expect(state.pen).toBeNull();
  });

  ideasTest.describe('with movement', () => {
    ideasTest.beforeEach(({}, testInfo) =>
      ideasTest.skip(isReduced(testInfo.project.name), 'no movement under reduced motion'),
    );

    ideasTest('a: the bar waits covered and is drawn once in 1 s', async ({ page }) => {
      await openPage(page, recipeUrl(WHEAT, '?idee=9a'));
      await expect(section(page)).toHaveAttribute('data-schedule-drawing', '');
      const waiting = await covers(page);
      // Only the edge travels: one animation on the bar, none on marks, notes or the end.
      expect(waiting.bar).toHaveLength(1);
      expect(waiting.bar[0]).toMatchObject({ state: 'paused', duration: 1000, delay: 0 });
      // The token is written without leading zeros (.65), the animation reports 0.65.
      const numbers = (easing: string) => (easing.match(/[\d.]+/g) ?? []).map(Number);
      expect(numbers(waiting.bar[0].easing)).toEqual(numbers(await sweepEasing(page)));
      expect(waiting.bar[0].easing).toContain('cubic-bezier');
      expect(waiting.barClip).toBe(
        waiting.horizontal ? 'inset(-6px 100% -6px 0px)' : 'inset(0px -6px 100%)',
      );
      expect(waiting.marks).toEqual([]);
      expect(waiting.notes).toEqual([]);
      expect(waiting.end).toEqual([]);
      expect(waiting.pen).toBeNull();

      const before = await section(page).evaluate((element: HTMLElement) => element.offsetHeight);
      await showSchedule(page);
      await expect(section(page)).not.toHaveAttribute('data-schedule-drawing');
      // Nothing stays on the elements, the section kept its height.
      const done = await covers(page);
      expect(done.bar).toEqual([]);
      expect(done.barClip).toBe('none');
      expect(await section(page).evaluate((element: HTMLElement) => element.offsetHeight)).toBe(
        before,
      );
    });

    ideasTest('a: a plan that is in view at page load is left alone', async ({ page }) => {
      await openPage(page, recipeUrl(WHEAT, '?idee=9a#zeitplan'));
      await afterFrames(page);
      await expect(section(page)).not.toHaveAttribute('data-schedule-drawing');
      expect((await covers(page)).bar).toEqual([]);
    });

    ideasTest('a: another plan draws itself again', async ({ page }) => {
      await openPage(page, recipeUrl(WHEAT, '?idee=9a'));
      await showSchedule(page);
      await expect(section(page)).not.toHaveAttribute('data-schedule-drawing');
      await page.evaluate(() =>
        document
          .querySelector<HTMLElement>('[data-recipe-option="plan"][data-value="tag"]')!
          .click(),
      );
      await expect(section(page)).toHaveAttribute('data-schedule-drawing', '');
      await showSchedule(page);
      await expect(section(page)).not.toHaveAttribute('data-schedule-drawing');
      expect((await covers(page)).barClip).toBe('none');
    });

    ideasTest.describe('b', () => {
      ideasTest.beforeEach(() => ideasTest.skip(!isBuilt(9, 'b'), 'I-09 b is not built yet'));

      ideasTest('b: 2.1 s at even speed, the marks appear at the pen', async ({ page }) => {
        await openPage(page, recipeUrl(WHEAT, '?idee=9b'));
        await expect(section(page)).toHaveAttribute('data-schedule-drawing', '');
        const waiting = await covers(page);
        expect(waiting.bar).toHaveLength(1);
        expect(waiting.bar[0]).toMatchObject({
          state: 'paused',
          duration: 2100,
          delay: 0,
          easing: 'linear',
        });
        // The pen: the one blue line, 2px, as long as the bar with its marks.
        expect(waiting.pen).not.toBeNull();
        expect(waiting.pen!.colour).toBe(ACCENT);
        expect(Math.min(...waiting.pen!.box)).toBe(2);
        expect(waiting.pen!.animations).toEqual([
          expect.objectContaining({ duration: 2100, delay: 0, easing: 'linear' }),
          expect.objectContaining({ duration: 200, delay: 2100 }),
        ]);
        // Clock times and day marks: when the pen passes them, 0.2 s.
        expect(waiting.marks.length).toBeGreaterThan(5);
        for (const mark of waiting.marks) {
          expect(mark.duration).toBe(200);
          expect(mark.delay).toBe(mark.expectedDelay);
        }
        // Pencil notes: 0.7 s behind the pen, 0.35 s.
        expect(waiting.notes.length).toBeGreaterThan(2);
        for (const note of waiting.notes) {
          expect(note.duration).toBe(350);
          expect(note.delay).toBe(note.expectedDelay + 700);
        }
        // "genießen" comes last.
        expect(waiting.end).toEqual([expect.objectContaining({ duration: 350, delay: 2100 })]);

        await showSchedule(page);
        await expect(section(page)).not.toHaveAttribute('data-schedule-drawing');
        const done = await covers(page);
        expect(done.pen).toBeNull();
        expect([...done.bar, ...done.marks, ...done.notes, ...done.end]).toEqual([]);
        await expect(page.locator('.schedule-pen')).toHaveCount(0);
      });

      ideasTest('b: the "ab jetzt" switch waits for the drawing', async ({ page }) => {
        ideasTest.skip(!isBuilt(8, 'b'), 'I-08 b is not built yet');
        await openPage(page, recipeUrl(WHEAT, '?idee=8b,9b'));
        const now = page.locator('[data-clock-switch] [data-clock-mode="now"]');
        await expect(now).toHaveAttribute('aria-disabled', 'true');
        await now.evaluate((button: HTMLElement) => button.click());
        await expect(now).toHaveAttribute('aria-pressed', 'false');
        await showSchedule(page);
        await expect(section(page)).not.toHaveAttribute('data-schedule-drawing');
        await expect(now).not.toHaveAttribute('aria-disabled');
        await now.click();
        await expect(now).toHaveAttribute('aria-pressed', 'true');
      });
    });
  });
});

ideasTest.describe('I-10 Bäckerprozent-Maßstab', () => {
  ideasTest.beforeEach(() => ideasTest.skip(!isBuilt(10, 'a'), 'I-10 a is not built yet'));

  /** The parts list in use: the aside on a laptop, the sheet copy on a phone (opened first). */
  async function openPartsList(page: Page, url: string, mobile: boolean) {
    await openPage(page, url);
    if (!mobile) return page.locator('.recipe-aside .parts-list');
    await page.locator('[data-parts-bar]').click();
    await settleAnimations(page);
    return page.locator('.parts-sheet .parts-list');
  }

  /** Marks of the visible scale: text, role and place on the scale in percent. */
  const marks = (list: ReturnType<Page['locator']>) =>
    list.locator('[data-bakers-scale]:not([hidden])').evaluate((scale) => {
      const axis = scale.querySelector('.bakers-scale__axis')!.getBoundingClientRect();
      return [...scale.querySelectorAll<HTMLElement>('.bakers-scale__mark')].map((mark) => ({
        role: mark.dataset.role,
        text: mark.textContent!.replace(/\s+/g, ' ').trim(),
        at: ((mark.getBoundingClientRect().left - axis.left) / axis.width) * 100,
        shown: getComputedStyle(mark.parentElement!).display !== 'none',
      }));
    });

  /** Percent of the flour from the grams shown in the visible table, as the page should print it. */
  const expectedPercent = (
    list: ReturnType<Page['locator']>,
    rows: number[],
    flourRows: number[],
  ) =>
    list.locator('.parts-list__table:not([hidden])').evaluate(
      (table, [rowNumbers, flourNumbers]) => {
        const grams = [...table.querySelectorAll<HTMLElement>('tbody [data-amount]')].map((cell) =>
          Number(cell.dataset.amount),
        );
        const sum = (numbers: number[]) =>
          numbers.reduce((total, number) => total + grams[number - 1], 0);
        const share = (sum(rowNumbers) / sum(flourNumbers)) * 100;
        return `${(Math.round(share * 10) / 10).toString().replace('.', ',')} %`;
      },
      [rows, flourRows],
    );

  ideasTest('off by default: no scale in the parts list', async ({ page }, testInfo) => {
    const list = await openPartsList(page, recipeUrl(WHEAT), isMobile(testInfo.project.name));
    await expect(list).toBeVisible();
    await expect(list.locator('[data-bakers-scale]').first()).toBeHidden();
  });

  ideasTest(
    'a: one scale with water, starter and salt, computed from the grams',
    async ({ page }, testInfo) => {
      const list = await openPartsList(
        page,
        recipeUrl(WHEAT, '?idee=10a'),
        isMobile(testInfo.project.name),
      );
      const scale = list.locator('[data-bakers-scale]:not([hidden])');
      await expect(scale).toBeVisible();
      // Landbrot: 290 + 285 g flour, 375 g water, 120 g starter, 11 g salt.
      const found = await marks(list);
      expect(found.map((mark) => `${mark.role} ${mark.text}`)).toEqual([
        'salt 05 1,9 %',
        'starter 04 20,9 %',
        'water 03 65,2 %',
      ]);
      expect(found[2].text).toBe(`03 ${await expectedPercent(list, [3], [1, 2])}`);
      expect(found[1].text).toBe(`04 ${await expectedPercent(list, [4], [1, 2])}`);
      expect(found[0].text).toBe(`05 ${await expectedPercent(list, [5], [1, 2])}`);
      // Each mark stands at its percent of the scale (flour = the full length).
      expect(found[0].at).toBeCloseTo((11 / 575) * 100, 0);
      expect(found[1].at).toBeCloseTo((120 / 575) * 100, 0);
      expect(found[2].at).toBeCloseTo((375 / 575) * 100, 0);
      // New words and computed numbers are marked as placeholders.
      await expect(scale.locator('.drawing-note')).toHaveText(
        'platzhalter: gerechnet, mehl = 100 %',
      );
      // No blue, and nothing runs out of the paper.
      const colours = await scale.evaluate((element) =>
        [element, ...element.querySelectorAll('*')].map(
          (node) => getComputedStyle(node).color + getComputedStyle(node).borderLeftColor,
        ),
      );
      expect(colours.join(' ')).not.toContain(ACCENT);
      const overflow = await list.evaluate((element) => element.scrollWidth - element.clientWidth);
      expect(overflow).toBeLessThanOrEqual(0);
    },
  );

  ideasTest(
    'a: the water mark moves with the flour, not with the amount',
    async ({ page }, testInfo) => {
      const mobile = isMobile(testInfo.project.name);
      const list = await openPartsList(page, recipeUrl(WHEAT, '?idee=10a&menge=2'), mobile);
      const before = await marks(list);
      const height = (await list.boundingBox())!.height;
      // 2× → 1,5×: the ratio stays, so no mark and no height changes.
      await list.locator('[data-recipe-option="factor"][data-value="1.5"]').click();
      expect(await marks(list)).toEqual(before);
      expect((await list.boundingBox())!.height).toBe(height);
      // Weißbrot (one flour, 575 g; 370 g water): the water mark moves to 64,3 %.
      if (mobile) await page.locator('[data-parts-close]').click();
      await settleAnimations(page);
      await page.locator('[data-recipe-option="variant"][data-value="mild"]').click();
      const mild = mobile ? await openPartsList(page, page.url(), true) : list;
      const after = await marks(mild);
      expect(after.map((mark) => mark.text)).toEqual(['04 1,9 %', '03 20,9 %', '02 64,3 %']);
      expect(after[2].at).toBeLessThan(before[2].at);
    },
  );

  ideasTest('a: two water rows add up to one mark (Ciabatta, 80 %)', async ({ page }, testInfo) => {
    const list = await openPartsList(
      page,
      recipeUrl('br-07-ciabatta', '?idee=10a'),
      isMobile(testInfo.project.name),
    );
    const found = await marks(list);
    expect(found.map((mark) => mark.text)).toEqual(['05 2 %', '04 24 %', '02–03 80 %']);
    expect(found[2].text).toBe(`02–03 ${await expectedPercent(list, [2, 3], [1])}`);
  });

  ideasTest.describe('b', () => {
    ideasTest.beforeEach(() => ideasTest.skip(!isBuilt(10, 'b'), 'I-10 b is not built yet'));

    /** Lines of the visible table: percent text and the bar on its track, in percent of the track. */
    const lines = (list: ReturnType<Page['locator']>) =>
      list.locator('.parts-list__table:not([hidden])').evaluate((table) =>
        [...table.querySelectorAll<HTMLElement>('[data-bakers-line]')].map((line) => {
          const track = line.querySelector('.bakers-line__track')!.getBoundingClientRect();
          const bar = line.querySelector<HTMLElement>('.bakers-line__bar');
          const box = bar?.getBoundingClientRect();
          const row = line.closest('tr')!.getBoundingClientRect();
          return {
            role: line.dataset.role,
            percent: line.querySelector('.bakers-line__percent')?.textContent?.replace(/\s+/g, ' '),
            from: box ? ((box.left - track.left) / track.width) * 100 : null,
            to: box ? ((box.right - track.left) / track.width) * 100 : null,
            waterEnd: bar?.classList.contains('bakers-line__bar--water-end') ?? false,
            colour: bar ? getComputedStyle(bar).backgroundColor : '',
            insideRow: track.top > row.top && track.bottom < row.bottom,
          };
        }),
      );

    ideasTest(
      'b: a line per row, flours one after another, water mark in ink',
      async ({ page }, testInfo) => {
        const mobile = isMobile(testInfo.project.name);
        const list = await openPartsList(page, recipeUrl(WHEAT, '?idee=10b'), mobile);
        const found = await lines(list);
        expect(found.map((line) => `${line.role} ${line.percent}`)).toEqual([
          'flour 50,4 %',
          'flour 49,6 %',
          'water 65,2 %',
          'starter 20,9 %',
          'salt 1,9 %',
        ]);
        // The two flours fill the stretch together: 0 → 50.4 → 100.
        expect(found[0].from).toBeCloseTo(0, 0);
        expect(found[0].to).toBeCloseTo((290 / 575) * 100, 0);
        expect(found[1].from).toBeCloseTo((290 / 575) * 100, 0);
        expect(found[1].to).toBeCloseTo(100, 0);
        expect(found[2].to).toBeCloseTo((375 / 575) * 100, 0);
        expect(found[3].to).toBeCloseTo((120 / 575) * 100, 0);
        expect(found.map((line) => line.waterEnd)).toEqual([false, false, true, false, false]);
        // Ink only, and every line lies inside its own row.
        expect(new Set(found.map((line) => line.colour))).toEqual(new Set(['rgb(17, 17, 17)']));
        expect(found.every((line) => line.insideRow)).toBe(true);
        // The foot scale carries no marks and ends where the lines end.
        const scale = list.locator('[data-bakers-scale]:not([hidden])');
        await expect(scale.locator('.bakers-scale__marks')).toBeHidden();
        const axis = (await scale.locator('.bakers-scale__axis').boundingBox())!;
        const track = (await list
          .locator('.parts-list__table:not([hidden]) .bakers-line__track')
          .first()
          .boundingBox())!;
        expect(Math.abs(axis.x - track.x)).toBeLessThan(1);
        expect(Math.abs(axis.width - track.width)).toBeLessThan(1);
        await expect(scale.locator('.drawing-note')).toHaveText(
          'platzhalter: gerechnet, mehl = 100 %',
        );
        // Laptop: "mehl = 100 %" in the black head, the yield stays.
        if (!mobile) {
          await expect(list.locator('.bakers-head')).toHaveText('mehl = 100 %');
          await expect(list.locator('.parts-list__yield')).toHaveText('1 laib');
        }
        const overflow = await list.evaluate(
          (element) => element.scrollWidth - element.clientWidth,
        );
        expect(overflow).toBeLessThanOrEqual(0);
      },
    );

    ideasTest('b: the amount changes no line and no height', async ({ page }, testInfo) => {
      const list = await openPartsList(
        page,
        recipeUrl(WHEAT, '?idee=10b&menge=2'),
        isMobile(testInfo.project.name),
      );
      const before = await lines(list);
      const height = (await list.boundingBox())!.height;
      await list.locator('[data-recipe-option="factor"][data-value="0.5"]').click();
      expect(await lines(list)).toEqual(before);
      expect((await list.boundingBox())!.height).toBe(height);
    });

    ideasTest('b: two waters lie one after another (Ciabatta)', async ({ page }, testInfo) => {
      const list = await openPartsList(
        page,
        recipeUrl('br-07-ciabatta', '?idee=10b'),
        isMobile(testInfo.project.name),
      );
      const found = await lines(list);
      expect(found.map((line) => line.percent)).toEqual(['100 %', '74 %', '6 %', '24 %', '2 %']);
      expect(found[2].from).toBeCloseTo(74, 0);
      expect(found[2].to).toBeCloseTo(80, 0);
      expect(found.map((line) => line.waterEnd)).toEqual([false, false, true, false, false]);
    });

    ideasTest(
      'b: more than seven rows fall back to the one scale (toast)',
      async ({ page }, testInfo) => {
        const list = await openPartsList(
          page,
          recipeUrl('br-05-sauerteig-toast', '?idee=10b'),
          isMobile(testInfo.project.name),
        );
        await expect(list.locator('[data-bakers-line]')).toHaveCount(0);
        await expect(list.locator('.bakers-head')).toHaveCount(0);
        const found = await marks(list);
        expect(found.every((mark) => mark.shown)).toBe(true);
        // 25 + 415 g flour; no water row, so no water mark.
        expect(found.map((mark) => mark.text)).toEqual(['07 2 %', '05 27,3 %']);
      },
    );
  });
});

ideasTest.describe('I-11 Zählwerk in der Stückliste', () => {
  ideasTest.beforeEach(() => ideasTest.skip(!isBuilt(11, 'a'), 'I-11 a is not built yet'));

  const ASIDE = '.recipe-aside .parts-list';
  const SHEET = '.parts-sheet .parts-list';
  const AMOUNTS = '.parts-list__table:not([hidden]) .parts-list__amount';

  /** Opens BR-01 with the amount panel open (`menge=1.5`); phones open the sheet. */
  async function openList(page: Page, query: string, mobile: boolean) {
    await openPage(page, recipeUrl(WHEAT, query));
    if (mobile) {
      await page.locator('[data-parts-bar]').click();
      await settleAnimations(page);
    }
    return page.locator(mobile ? SHEET : ASIDE);
  }
  const amountTexts = (list: ReturnType<Page['locator']>) =>
    list.locator(AMOUNTS).evaluateAll((cells) => cells.map((cell) => cell.innerHTML));
  const chooseFactor = (list: ReturnType<Page['locator']>, factor: string) =>
    list.locator(`[data-recipe-option="factor"][data-value="${factor}"]`).click();
  /** Per amount cell: the value it stands for and the characters that move. */
  const movement = (list: ReturnType<Page['locator']>) =>
    list.locator(AMOUNTS).evaluateAll((cells) =>
      cells.map((cell) => ({
        value: cell.querySelector('.counter__value')?.textContent ?? cell.textContent,
        hidden: cell.querySelector('.counter__reel')?.getAttribute('aria-hidden') ?? null,
        pairs: [...cell.querySelectorAll<HTMLElement>('.counter__pair')].map((pair) => ({
          change: `${pair.children[0].textContent}→${pair.children[1].textContent}`,
          timing: pair.getAnimations().map((animation) => {
            const timing = animation.effect!.getComputedTiming();
            return `${timing.delay}+${timing.duration} ${getComputedStyle(pair).animationTimingFunction}`;
          })[0],
        })),
      })),
    );

  ideasTest('off by default: amounts change at once, as plain text', async ({ page }, testInfo) => {
    const list = await openList(page, '?menge=1.5', isMobile(testInfo.project.name));
    await chooseFactor(list, '2');
    expect(await amountTexts(list)).toEqual(['580 g', '570 g', '750 g', '240 g', '22 g']);
  });

  ideasTest('a: the number jumps over three values to the new one', async ({ page }, testInfo) => {
    ideasTest.skip(isReduced(testInfo.project.name), 'no movement under reduced motion');
    const list = await openList(page, '?idee=11a&menge=1.5', isMobile(testInfo.project.name));
    // Records what the first amount cell shows and what it stands for, change by change.
    await list
      .locator(AMOUNTS)
      .first()
      .evaluate((cell) => {
        const seen: string[] = [];
        (window as unknown as { __seen: string[] }).__seen = seen;
        new MutationObserver(() => {
          const shown = cell.querySelector('.counter__reel')?.textContent ?? cell.textContent;
          const value = cell.querySelector('.counter__value')?.textContent ?? cell.textContent;
          const entry = `${shown} (${value})`;
          if (seen.at(-1) !== entry) seen.push(entry);
        }).observe(cell, { subtree: true, childList: true, characterData: true });
      });
    await chooseFactor(list, '2');
    await expect(list.locator(AMOUNTS).first().locator('.counter')).toHaveCount(0);
    // 1,5× → 2×: 435 → 580 g in four steps of 36,25 g, then the plain new value.
    // The cell stands for the new value from the first step on.
    const seen = await page.evaluate(() => (window as unknown as { __seen: string[] }).__seen);
    expect(seen).toEqual([
      '435 g (580 g)',
      '471 g (580 g)',
      '508 g (580 g)',
      '544 g (580 g)',
      '580 g (580 g)',
    ]);
    expect(await amountTexts(list)).toEqual(['580 g', '570 g', '750 g', '240 g', '22 g']);
  });

  ideasTest('reduced motion: the amounts change at once', async ({ page }, testInfo) => {
    ideasTest.skip(!isReduced(testInfo.project.name), 'reduced motion only');
    for (const version of ['a', 'b'].filter((id) => isBuilt(11, id))) {
      const list = await openList(
        page,
        `?idee=11${version}&menge=1.5`,
        isMobile(testInfo.project.name),
      );
      await chooseFactor(list, '2');
      expect(await amountTexts(list)).toEqual(['580 g', '570 g', '750 g', '240 g', '22 g']);
    }
  });

  ideasTest.describe('b', () => {
    ideasTest.beforeEach(({}, testInfo) => {
      ideasTest.skip(!isBuilt(11, 'b'), 'I-11 b is not built yet');
      ideasTest.skip(isReduced(testInfo.project.name), 'no movement under reduced motion');
    });

    ideasTest('b: only the digits that change roll, from the right', async ({ page }, testInfo) => {
      const list = await openList(page, '?idee=11b', isMobile(testInfo.project.name));
      await list.locator('[data-scale-toggle]').click();
      const size = () =>
        list
          .locator(AMOUNTS)
          .first()
          .evaluate((cell) => {
            const box = cell.getBoundingClientRect();
            return [box.left, box.width, box.height];
          });
      const box = await size();
      await chooseFactor(list, '2');
      const moving = await movement(list);
      // The cell stands for the new value at once; the rolls are hidden from screen readers.
      expect(moving.map((cell) => cell.value)).toEqual([
        '580 g',
        '570 g',
        '750 g',
        '240 g',
        '22 g',
      ]);
      expect(moving.every((cell) => cell.hidden === 'true')).toBe(true);
      // 290 → 580: the 0 stands still; 9→8 first, then 2→5, 0.05 s later.
      expect(moving[0].pairs).toEqual([
        { change: '2→5', timing: '50+350 cubic-bezier(0.2, 0.8, 0.2, 1)' },
        { change: '9→8', timing: '0+350 cubic-bezier(0.2, 0.8, 0.2, 1)' },
      ]);
      // 11 → 22: both digits.
      expect(moving[4].pairs.map((pair) => pair.change)).toEqual(['1→2', '1→2']);
      // Mono: the cell keeps its box while the digits move.
      expect(await size()).toEqual(box);
      await settleAnimations(page);
      expect(await amountTexts(list)).toEqual(['580 g', '570 g', '750 g', '240 g', '22 g']);
      expect(await size()).toEqual(box);
    });

    ideasTest('b: a new place and a comma roll in cleanly', async ({ page }, testInfo) => {
      const list = await openList(page, '?idee=11b&menge=2', isMobile(testInfo.project.name));
      await chooseFactor(list, '0.5');
      const moving = await movement(list);
      // 240 → 60 g: the hundreds leave to a blank; 22 → 5,5 g: one place more.
      expect(moving[3].pairs.map((pair) => pair.change)).toEqual(['2→ ', '4→6']);
      expect(moving[4].pairs.map((pair) => pair.change)).toEqual([' →5', '2→,', '2→5']);
      await settleAnimations(page);
      expect(await amountTexts(list)).toEqual(['145 g', '143 g', '188 g', '60 g', '5,5 g']);
    });

    ideasTest('b: a flour change leaves starter and salt still', async ({ page }, testInfo) => {
      const mobile = isMobile(testInfo.project.name);
      ideasTest.skip(mobile, 'the Mehl toggle is not reachable while the sheet is open');
      const list = await openList(page, '?idee=11b', mobile);
      // Landbrot → Weißbrot: 290 → 575 g flour, 375 → 370 g water, starter and salt as before.
      await page.locator('[data-recipe-option="variant"][data-value="mild"]').click();
      const moving = await movement(list);
      expect(moving.map((cell) => cell.value)).toEqual(['575 g', '370 g', '120 g', '11 g']);
      expect(moving.map((cell) => cell.pairs.map((pair) => pair.change))).toEqual([
        ['2→5', '9→7', '0→5'],
        ['5→0'],
        [],
        [],
      ]);
      await settleAnimations(page);
      expect(await amountTexts(list)).toEqual(['575 g', '370 g', '120 g', '11 g']);
    });
  });
});

ideasTest.describe('I-12 Die Stückliste liest mit', () => {
  ideasTest.beforeEach(() => ideasTest.skip(!isBuilt(12, 'a'), 'I-12 a is not built yet'));

  const bar = (page: Page) => page.locator('[data-parts-bar]');
  /** What the eye reads at the right of the bar (without the arrow). */
  const barLine = (page: Page) =>
    bar(page).evaluate((element) => {
      const visible = (selector: string) =>
        [...element.querySelectorAll<HTMLElement>(selector)]
          .filter((part) => part.getBoundingClientRect().width > 1)
          .map((part) => part.textContent ?? '');
      const line = visible('.parts-follow__text:not(.parts-follow__text--leaving)');
      const today = visible('[data-parts-factor], [data-parts-count]');
      // Mono labels are shown in lower case (text-transform of the bar).
      return [...today, ...line].join('  ').replace(/\s+/g, ' ').trim().toLowerCase();
    });
  /** Brings a step of the visible plan to the middle of the window. */
  async function readStep(page: Page, number: string) {
    await page.evaluate((wanted) => {
      const row = [
        ...document.querySelectorAll<HTMLElement>(
          '.work-plan__table:not([hidden]) .work-plan__row',
        ),
      ].find((candidate) => candidate.querySelector('.work-plan__number')?.textContent === wanted)!;
      const box = row.getBoundingClientRect();
      window.scrollTo(0, window.scrollY + box.top + box.height / 2 - window.innerHeight / 2);
    }, number);
    await afterFrames(page, 4);
    await settleAnimations(page);
  }

  ideasTest('off by default: the bar keeps its text', async ({ page }, testInfo) => {
    ideasTest.skip(!isMobile(testInfo.project.name), 'the bar is a phone element');
    await openPage(page, recipeUrl(WHEAT));
    await readStep(page, '040');
    await expect(bar(page)).not.toHaveAttribute('data-follow');
    expect(await barLine(page)).toBe('5 zutaten');
    await expect(page.locator('.parts-follow')).toBeHidden();
  });

  ideasTest(
    'a: the bar names the ingredient of the step being read',
    async ({ page }, testInfo) => {
      ideasTest.skip(!isMobile(testInfo.project.name), 'the bar is a phone element');
      await openPage(page, recipeUrl(WHEAT, '?idee=12a'));
      const height = (await bar(page).boundingBox())!.height;
      // At the top of the page no step is read: today's text.
      expect(await barLine(page)).toBe('5 zutaten');
      await readStep(page, '040');
      expect(await barLine(page)).toBe('04 120 g starter');
      await readStep(page, '030');
      expect(await barLine(page)).toBe('01–03 3 zutaten');
      await readStep(page, '050');
      expect(await barLine(page)).toBe('05 11 g salz');
      // A step that adds nothing: today's text again.
      await readStep(page, '060');
      expect(await barLine(page)).toBe('5 zutaten');
      // The bar keeps its height, the line is no blue, and the button keeps its name.
      await readStep(page, '040');
      expect((await bar(page).boundingBox())!.height).toBe(height);
      expect(
        await bar(page)
          .locator('.parts-follow__text')
          .evaluate((element) => getComputedStyle(element).color),
      ).not.toBe(ACCENT);
      await expect(bar(page)).toHaveAccessibleName(/Stückliste\s+5 zutaten/);
      await expect(bar(page).locator('[aria-live]')).toHaveCount(0);
      // The sheet still opens from the bar.
      await bar(page).click();
      await expect(page.locator('[data-parts-sheet-dialog]')).toBeVisible();
    },
  );

  ideasTest('a: the line carries the chosen amount and flour', async ({ page }, testInfo) => {
    ideasTest.skip(!isMobile(testInfo.project.name), 'the bar is a phone element');
    await openPage(page, recipeUrl(WHEAT, '?idee=12a&menge=2'));
    expect(await barLine(page)).toBe('2× 5 zutaten');
    await readStep(page, '040');
    expect(await barLine(page)).toBe('04 240 g starter');
    // Weißbrot has one flour: the rows move up by one.
    await openPage(page, recipeUrl(WHEAT, '?idee=12a&variante=mild'));
    await readStep(page, '030');
    expect(await barLine(page)).toBe('01–02 2 zutaten');
    await readStep(page, '040');
    expect(await barLine(page)).toBe('03 120 g starter');
    // "An einem Tag" numbers its steps differently.
    await openPage(page, recipeUrl(WHEAT, '?idee=12a&plan=tag'));
    await readStep(page, '030');
    expect(await barLine(page)).toBe('04 120 g starter');
  });

  ideasTest(
    'a: rows that do not follow each other are listed (Ciabatta)',
    async ({ page }, testInfo) => {
      ideasTest.skip(!isMobile(testInfo.project.name), 'the bar is a phone element');
      await openPage(page, recipeUrl('br-07-ciabatta', '?idee=12a'));
      await readStep(page, '050');
      expect(await barLine(page)).toBe('03, 05 2 zutaten');
      await readStep(page, '030');
      expect(await barLine(page)).toBe('01–02 2 zutaten');
    },
  );

  ideasTest('a: a recipe without an entry behaves as today', async ({ page }, testInfo) => {
    ideasTest.skip(!isMobile(testInfo.project.name), 'the bar is a phone element');
    await openPage(page, recipeUrl('br-02-vollkornbrot', '?idee=12a'));
    await expect(page.locator('[data-parts-follow]')).toHaveCount(0);
    await readStep(page, '040');
    await expect(bar(page)).not.toHaveAttribute('data-follow');
    await expect(bar(page).locator('[data-parts-count]')).toBeVisible();
  });

  ideasTest(
    'a: the line changes in 0.35 s, at once under reduced motion',
    async ({ page }, testInfo) => {
      ideasTest.skip(!isMobile(testInfo.project.name), 'the bar is a phone element');
      await openPage(page, recipeUrl(WHEAT, '?idee=12a'));
      // Records every state of the line from now on.
      await page.evaluate(() => {
        const line = document.querySelector('[data-parts-follow-line]')!;
        const seen: { texts: number; durations: number[] }[] = [];
        (window as unknown as { followSeen: typeof seen }).followSeen = seen;
        new MutationObserver(() =>
          seen.push({
            texts: line.querySelectorAll('.parts-follow__text').length,
            durations: line
              .getAnimations({ subtree: true })
              .map((animation) => Number(animation.effect?.getTiming().duration)),
          }),
        ).observe(line, { childList: true });
      });
      await readStep(page, '040');
      const seen = await page.evaluate(
        () =>
          (window as unknown as { followSeen: { texts: number; durations: number[] }[] })
            .followSeen,
      );
      if (isReduced(testInfo.project.name)) {
        expect(seen.every((state) => state.texts === 1 && state.durations.length === 0)).toBe(true);
      } else {
        // Old and new line together, both moving for 350 ms; then only the new one.
        expect(seen.some((state) => state.texts === 2)).toBe(true);
        expect(seen.flatMap((state) => state.durations).every((ms) => ms === 350)).toBe(true);
        expect(seen.flatMap((state) => state.durations).length).toBeGreaterThan(0);
      }
      await expect(bar(page).locator('.parts-follow__text')).toHaveCount(1);
      expect(await barLine(page)).toBe('04 120 g starter');
    },
  );

  ideasTest.describe('b', () => {
    ideasTest.beforeEach(() => ideasTest.skip(!isBuilt(12, 'b'), 'I-12 b is not built yet'));

    const marks = (page: Page) =>
      page.evaluate(() =>
        [...document.querySelectorAll<HTMLElement>('[data-follow-mark]')]
          .filter((row) => row.getClientRects().length > 0)
          .map((row) =>
            (row.querySelector('.work-plan__number, .parts-list__pos')?.textContent ?? '').trim(),
          ),
      );
    const rowSizes = (page: Page) =>
      page.evaluate(() =>
        [...document.querySelectorAll('.work-plan__row, .parts-list__table tr')].map((row) => {
          const box = row.getBoundingClientRect();
          return [Math.round(box.width * 100) / 100, Math.round(box.height * 100) / 100];
        }),
      );
    const stepText = (page: Page, index: number) =>
      page.locator('.work-plan__table:not([hidden]) .work-plan__row .work-plan__text').nth(index);
    const partRow = (page: Page, index: number) =>
      page
        .locator(
          '.parts-list:not(.parts-sheet .parts-list) .parts-list__table:not([hidden]) tbody tr',
        )
        .nth(index);

    ideasTest(
      'b: a step and its rows mark each other on the laptop',
      async ({ page }, testInfo) => {
        ideasTest.skip(isMobile(testInfo.project.name), 'laptop only');
        await openPage(page, recipeUrl(WHEAT));
        const plain = await rowSizes(page);
        await openPage(page, recipeUrl(WHEAT, '?idee=12b'));
        expect(await rowSizes(page)).toEqual(plain);
        expect(await marks(page)).toEqual([]);

        // Step 030 (flour and water): rows 01 to 03.
        await stepText(page, 2).hover();
        expect(await marks(page)).toEqual(['01', '02', '03', '030']);
        await settleAnimations(page);
        expect(await rowSizes(page)).toEqual(plain);
        const look = await page.evaluate(() => {
          const number = document.querySelector<HTMLElement>(
            '.work-plan__table:not([hidden]) [data-follow-mark] .work-plan__number',
          )!;
          const pos = document.querySelector<HTMLElement>(
            '.parts-list__table:not([hidden]) [data-follow-mark] .parts-list__pos',
          )!;
          const line = getComputedStyle(number, '::after');
          return {
            numberColour: getComputedStyle(number).color,
            numberGround: getComputedStyle(number, '::before').backgroundColor,
            line: [line.width, line.backgroundColor],
            posColour: getComputedStyle(pos).color,
            posGround: getComputedStyle(pos, '::before').backgroundColor,
            posLine: getComputedStyle(pos).boxShadow,
          };
        });
        // 2px ink at the row, the number in paper on ink. No blue.
        expect(look.numberGround).toBe('rgb(17, 17, 17)');
        expect(look.line).toEqual(['2px', 'rgb(17, 17, 17)']);
        expect(look.posGround).toBe('rgb(17, 17, 17)');
        expect(look.posLine).toBe('rgb(17, 17, 17) 2px 0px 0px 0px inset');
        expect(look.numberColour).toBe(look.posColour);
        expect(look.numberColour).not.toBe('rgb(17, 17, 17)');

        // A step that adds nothing marks nothing.
        await stepText(page, 0).hover();
        expect(await marks(page)).toEqual([]);
        // The other way round: the starter row marks step 040.
        await partRow(page, 3).hover();
        expect(await marks(page)).toEqual(['04', '040']);
        // Leaving the recipe takes the marks away.
        await page.mouse.move(2, 2);
        expect(await marks(page)).toEqual([]);
      },
    );

    ideasTest('b: version a alone marks nothing on the laptop', async ({ page }, testInfo) => {
      ideasTest.skip(isMobile(testInfo.project.name), 'laptop only');
      await openPage(page, recipeUrl(WHEAT, '?idee=12a'));
      await stepText(page, 2).hover();
      expect(await marks(page)).toEqual([]);
      await expect(page.locator('[data-recipe]')).not.toHaveAttribute('data-follow-marks');
    });

    ideasTest('b: the phone keeps the bar line and gets no marks', async ({ page }, testInfo) => {
      ideasTest.skip(!isMobile(testInfo.project.name), 'phone only');
      await openPage(page, recipeUrl(WHEAT, '?idee=12b'));
      await readStep(page, '040');
      expect(await barLine(page)).toBe('04 120 g starter');
      await expect(page.locator('[data-recipe]')).not.toHaveAttribute('data-follow-marks');
    });
  });
});

ideasTest.describe('I-13 Schnitt und Pegel am Arbeitsplan', () => {
  ideasTest.beforeEach(() => ideasTest.skip(!isBuilt(13, 'a'), 'I-13 a is not built yet'));

  /** The drawings on screen in the visible plan, with what they show. */
  const shownDrawings = (page: Page) =>
    page.evaluate(() => {
      // Spaces of any kind count as one space; the invisible joiners of the site's typography do not count.
      const plain = (text: string | null | undefined) =>
        (text ?? '')
          .replace(/[\u2060\u200b\ufeff]/g, '')
          .replace(/\s+/g, ' ')
          .trim();
      const table = document.querySelector<HTMLElement>('.work-plan__table:not([hidden])')!;
      const rows = [...table.querySelectorAll<HTMLElement>('.work-plan__row')];
      return [...table.querySelectorAll<HTMLElement>('.step-drawing')]
        .filter((drawing) => drawing.getClientRects().length > 0)
        .map((drawing) => {
          const svg = drawing.querySelector('svg')!;
          const box = svg.getBoundingClientRect();
          const row = rows.find(
            (candidate) =>
              candidate.querySelector('.work-plan__number')?.textContent === drawing.dataset.step,
          )!;
          const cell = drawing.closest<HTMLElement>('th, td')!;
          const strokes = [...svg.querySelectorAll<SVGElement>('path, rect')].map(
            (shape) => getComputedStyle(shape).stroke,
          );
          const dough = svg.querySelector<SVGElement>('.drawing__dots');
          return {
            kind: drawing.dataset.drawing,
            step: drawing.dataset.step,
            place: drawing.closest<HTMLElement>('[data-step-drawings]')!.dataset.stepDrawings,
            width: Math.round(box.width),
            height: Math.round(box.height),
            labels: [...svg.querySelectorAll('text')].map((label) => plain(label.textContent)),
            labelWeight: getComputedStyle(svg.querySelector('text')!).fontWeight,
            measure: plain(svg.querySelector('[data-drawing-measure]')?.textContent),
            saidInStep: plain(row.querySelector('.work-plan__step-text')?.textContent).includes(
              plain(svg.querySelector('[data-drawing-measure]')?.textContent),
            ),
            blue: strokes.filter((stroke) => stroke === 'rgb(26, 53, 196)').length,
            dots: dough ? getComputedStyle(dough).fill : null,
            doughHeight: dough?.getAttribute('height') ?? null,
            axis: svg.querySelectorAll('.drawing__axis').length,
            hiddenLines: svg.querySelectorAll('.drawing__hidden').length,
            goalLines: (svg.querySelector('.drawing__thin')?.getAttribute('d')?.match(/M/g) ?? [])
              .length,
            note: plain(drawing.querySelector('.drawing-note')?.textContent),
            ariaHidden: svg.getAttribute('aria-hidden'),
            insideCell: box.right <= cell.getBoundingClientRect().right + 0.5,
            beforeDuration:
              box.bottom <=
              row.querySelector('.work-plan__duration')!.getBoundingClientRect().top + 0.5,
          };
        });
    });
  const rowHeights = (page: Page) =>
    page.evaluate(() =>
      [...document.querySelectorAll('.work-plan__table:not([hidden]) .work-plan__row')].map(
        (row) => Math.round(row.getBoundingClientRect().height * 100) / 100,
      ),
    );

  ideasTest('off by default: no drawing in the work plan', async ({ page }) => {
    await openPage(page, recipeUrl(WHEAT));
    expect(await shownDrawings(page)).toEqual([]);
  });

  ideasTest(
    'a: the cut drawing stands at the step with the measure',
    async ({ page }, testInfo) => {
      const mobile = isMobile(testInfo.project.name);
      await openPage(page, recipeUrl(WHEAT));
      const plain = await rowHeights(page);
      await openPage(page, recipeUrl(WHEAT, '?idee=13a'));
      const drawings = await shownDrawings(page);
      // One drawing only: the gauge belongs to b.
      expect(drawings).toHaveLength(1);
      const [cut] = drawings;
      expect(cut).toMatchObject({
        kind: 'cut',
        step: '090',
        place: mobile ? 'step' : 'phase',
        width: 120,
        labels: ['1 cm'],
        measure: '1 cm',
        saidInStep: true,
        // The one blue: the measure. No fill, no centre line, no note.
        blue: 1,
        dots: null,
        axis: 0,
        note: '',
        ariaHidden: 'true',
        insideCell: true,
        labelWeight: '400',
      });
      if (mobile) expect(cut.beforeDuration).toBe(true);
      // Laptop: no step grows.
      else expect(await rowHeights(page)).toEqual(plain);
    },
  );

  ideasTest('a: the toast shows its tin, the ciabatta nothing', async ({ page }) => {
    await openPage(page, recipeUrl('br-05-sauerteig-toast', '?idee=13a'));
    const [tin, ...rest] = await shownDrawings(page);
    expect(rest).toEqual([]);
    expect(tin).toMatchObject({
      kind: 'cut',
      labels: ['1,5–2 cm'],
      saidInStep: true,
      blue: 1,
      // The lid is a dashed line.
      hiddenLines: 1,
      insideCell: true,
    });
    expect(tin.width).toBeLessThanOrEqual(120);
    await openPage(page, recipeUrl('br-07-ciabatta', '?idee=13a'));
    expect(await shownDrawings(page)).toEqual([]);
  });

  ideasTest.describe('b', () => {
    ideasTest.beforeEach(() => ideasTest.skip(!isBuilt(13, 'b'), 'I-13 b is not built yet'));

    ideasTest('b: cut with dough and centre line, gauge at the Stockgare', async ({ page }) => {
      await openPage(page, recipeUrl(WHEAT, '?idee=13b'));
      const [gauge, cut, ...rest] = await shownDrawings(page);
      expect(rest).toEqual([]);
      expect(cut).toMatchObject({
        kind: 'cut',
        step: '090',
        width: 160,
        labels: ['1 cm'],
        saidInStep: true,
        blue: 1,
        axis: 1,
        note: 'platzhalter: schnitt',
        insideCell: true,
      });
      expect(cut.dots).toContain('ph4-drawing-dots');
      // The gauge: about 72 × 110 without its labels, all ink, start and goal.
      expect(gauge).toMatchObject({
        kind: 'gauge',
        step: '060',
        height: 110,
        labels: ['start', '+50 %'],
        measure: '+50 %',
        saidInStep: true,
        blue: 0,
        // Start is half the vessel (52px), the dough stands at start × 1.5.
        doughHeight: '78',
        goalLines: 2,
        note: 'platzhalter: start',
        ariaHidden: 'true',
        insideCell: true,
      });
      await expect(page.locator('#ph4-drawing-dots')).toHaveCount(1);
    });

    ideasTest('b: every bread shows its own goal, or no gauge', async ({ page }) => {
      const gaugeOf = async (slug: string, query: string) => {
        await openPage(page, recipeUrl(slug, `?idee=13b${query}`));
        return (await shownDrawings(page)).find((drawing) => drawing.kind === 'gauge');
      };
      // A range has two marks; the dough stands at the lower one.
      expect(await gaugeOf('br-02-vollkornbrot', '')).toMatchObject({
        labels: ['start', '+30–40 %'],
        saidInStep: true,
        doughHeight: '67.6',
        goalLines: 3,
        insideCell: true,
      });
      expect(await gaugeOf('br-07-ciabatta', '&plan=tag')).toMatchObject({
        labels: ['start', '+70 %'],
        saidInStep: true,
        doughHeight: '88.4',
        insideCell: true,
      });
      expect(await gaugeOf('br-07-ciabatta', '&plan=nacht')).toMatchObject({
        labels: ['start', '+40 %'],
        saidInStep: true,
      });
      // The Roggenmischbrot names no goal: the gap is right.
      expect(await gaugeOf('br-03-roggenmischbrot', '')).toBeUndefined();
    });
  });
});

ideasTest.describe('I-14 Glas am Maßstab', () => {
  ideasTest.beforeEach(() => ideasTest.skip(!isBuilt(14, 'a'), 'I-14 a is not built yet'));

  const STARTER = `${HOME}starter/`;
  const jar = (page: Page) => page.locator('.starter-page__jar');
  /**
   * Where the ink of the jar's two marks lies (page y), from the font itself:
   * the row of the mark, the baseline of the line and the ink of "=".
   */
  const markCentres = (page: Page) =>
    jar(page).evaluate((root) => {
      const art = root.querySelector<HTMLElement>('[data-starter-jar-art]')!;
      const style = getComputedStyle(art);
      const size = parseFloat(style.fontSize);
      const context = document.createElement('canvas').getContext('2d')!;
      context.font = `100px ${style.fontFamily}`;
      const sign = context.measureText('=');
      const lineHeight = 1.1;
      const ascent = sign.fontBoundingBoxAscent / 100;
      const descent = sign.fontBoundingBoxDescent / 100;
      const baseline = (lineHeight - (ascent + descent)) / 2 + ascent;
      const ink = baseline - (sign.actualBoundingBoxAscent - sign.actualBoundingBoxDescent) / 200;
      return [...root.querySelectorAll<HTMLElement>('.starter-jar__scale-mark')].map(
        (mark) => mark.getBoundingClientRect().top + window.scrollY + ink * size,
      );
    });
  const centreY = (page: Page, selector: string) =>
    page.locator(selector).evaluate((element) => {
      const box = element.getBoundingClientRect();
      return box.top + window.scrollY + box.height / 2;
    });
  /** The stage rows as they lie on the page. */
  const stageBoxes = (page: Page) =>
    jar(page)
      .locator('.starter-jar__stage, .starter-jar__stage-note--side, .starter-jar__art')
      .evaluateAll((elements) =>
        elements.map((element) => {
          const box = element.getBoundingClientRect();
          return [box.left, box.top + window.scrollY, box.width, box.height].map(
            (value) => Math.round(value * 100) / 100,
          );
        }),
      );
  /** The range bars of the Merkhilfe that are on screen, as shares of their axis. */
  const rangeBars = (page: Page) =>
    page.locator('.starter-work__guide').evaluate((guide) => {
      const shown = <T extends Element>(elements: T[]) =>
        elements.filter((element) => element.getClientRects().length > 0);
      const axis = shown([...guide.querySelectorAll('.feed-range__axis')])[0];
      const axisBox = axis.getBoundingClientRect();
      return {
        bars: shown([...guide.querySelectorAll<HTMLElement>('[data-feed-range]')]).map((bar) => {
          const box = bar.getBoundingClientRect();
          return {
            from: Math.round(((box.left - axisBox.left) / axisBox.width) * 160) / 10,
            to: Math.round(((box.right - axisBox.left) / axisBox.width) * 160) / 10,
            border: getComputedStyle(bar).borderTopColor,
            hatch: getComputedStyle(bar).backgroundImage.includes('repeating-linear-gradient'),
          };
        }),
        ticks: shown([...axis.querySelectorAll('.feed-range__tick')]).map((tick) =>
          (tick.textContent ?? '').replace(/\s+/g, ' ').trim(),
        ),
        peaks: [...guide.querySelectorAll('.parts-list__extra')].map((cell) =>
          (cell.textContent ?? '').replace(/\s+/g, ' ').trim(),
        ),
        note: shown([...guide.querySelectorAll('.drawing-note')]).map((note) => note.textContent),
        overflow: guide.scrollWidth - guide.clientWidth,
      };
    });

  ideasTest('off by default: jar, rows and Merkhilfe as today', async ({ page }) => {
    await openPage(page, STARTER);
    await expect(page.locator('.jar-scale').first()).toBeHidden();
    expect(
      await jar(page)
        .locator('.starter-jar__stage')
        .nth(1)
        .evaluate((row) => getComputedStyle(row, '::after').content),
    ).toBe('none');
    await expect(page.locator('.feed-range, .feed-range-block').first()).toBeHidden();
    await expect(jar(page).locator('.starter-jar__label').first()).toBeVisible();
  });

  ideasTest(
    'a: the marks run on as lines, the row gets its tolerance bar',
    async ({ page }, testInfo) => {
      const mobile = isMobile(testInfo.project.name);
      await openPage(page, STARTER);
      const plain = await stageBoxes(page);
      await openPage(page, `${STARTER}?idee=14a`);
      // Nothing of the page moves.
      expect(await stageBoxes(page)).toEqual(plain);
      // The lines lie on the ink of the marks "start" and "×2", to the pixel.
      const [start, double] = await markCentres(page);
      expect(
        Math.abs((await centreY(page, '.starter-page__jar .jar-scale__line--start')) - start),
      ).toBeLessThanOrEqual(0.5);
      expect(
        Math.abs((await centreY(page, '.starter-page__jar .jar-scale__line--double')) - double),
      ).toBeLessThanOrEqual(0.5);
      const line = jar(page).locator('.jar-scale__line--double');
      expect((await line.boundingBox())!.height).toBe(1);
      expect(await line.evaluate((element) => getComputedStyle(element).backgroundColor)).toBe(
        'rgb(17, 17, 17)',
      );
      if (!mobile) {
        // They end just before the rows.
        const rows = (await jar(page).locator('.starter-jar__stages').boundingBox())!;
        const lineBox = (await line.boundingBox())!;
        expect(rows.x - (lineBox.x + lineBox.width)).toBeCloseTo(16, 1);
      }
      await expect(jar(page).locator('[data-jar-sheet]')).toBeHidden();
      // The tolerance bar of "3–6 h": from 3 to 6 on a length of 10px per hour, ink, inside its row.
      const bar = await jar(page)
        .locator('.starter-jar__stage')
        .nth(1)
        .evaluate((row) => {
          const style = getComputedStyle(row, '::after');
          return [style.left, style.width, style.bottom, style.borderLeftColor];
        });
      expect(bar).toEqual(['30px', '30px', '4px', 'rgb(17, 17, 17)']);
      // The jar keeps running as it does (Q-04 is not touched).
      if (!isReduced(testInfo.project.name))
        await expect(jar(page)).toHaveAttribute('data-running', 'true');
    },
  );

  ideasTest('a: the Merkhilfe shows its three windows on one axis', async ({ page }, testInfo) => {
    await openPage(page, `${STARTER}?idee=14a`);
    const guide = await rangeBars(page);
    // Valentin's numbers stay beside the bars.
    expect(guide.peaks).toEqual(['3–6 h', '8–12 h', '10–16 h']);
    expect(guide.bars.map((bar) => [bar.from, bar.to])).toEqual([
      [3, 6],
      [8, 12],
      [10, 16],
    ]);
    expect(guide.bars.every((bar) => bar.hatch && bar.border === 'rgb(17, 17, 17)')).toBe(true);
    expect(guide.ticks).toEqual(['0', '4', '8', '12', '16 h']);
    expect(guide.note).toEqual(['platzhalter: achse 0–16 h']);
    expect(guide.overflow).toBeLessThanOrEqual(0);
    // Laptop: a column of the table; phone: a block under it, each bar with its feeding.
    const column = page.locator('.starter-work__guide td.feed-range').first();
    const labels = page.locator('.starter-work__guide .feed-range-block__label');
    if (isMobile(testInfo.project.name)) {
      await expect(column).toBeHidden();
      await expect(labels).toHaveText(['1:1:1', '1:3:3', '1:5:5']);
    } else {
      await expect(column).toBeVisible();
      await expect(labels.first()).toBeHidden();
    }
    // The feeding list above has no windows and stays as it is.
    await expect(page.locator('.starter-aside .feed-range')).toHaveCount(0);
  });

  ideasTest('a: the home page keeps its jar', async ({ page }) => {
    await openPage(page, `${HOME}?idee=14a`);
    await expect(page.locator('.jar-scale')).toHaveCount(0);
  });

  ideasTest.describe('b', () => {
    ideasTest.beforeEach(() => ideasTest.skip(!isBuilt(14, 'b'), 'I-14 b is not built yet'));

    const sheet = (page: Page) => jar(page).locator('[data-jar-sheet]');

    ideasTest(
      'b: the sheet takes the place of the rows, the lines meet',
      async ({ page }, testInfo) => {
        const mobile = isMobile(testInfo.project.name);
        await openPage(page, STARTER);
        const plainNote = await jar(page).locator('.starter-jar__stage-note--side').boundingBox();
        await openPage(page, `${STARTER}?idee=14b`);
        await expect(sheet(page)).toBeVisible();
        const box = (await sheet(page).boundingBox())!;
        const art = (await jar(page).locator('.starter-jar__art').boundingBox())!;
        const startLevel = await centreY(page, '.starter-page__jar .jar-sheet__level--start');
        const doubleLevel = await centreY(page, '.starter-page__jar .jar-sheet__level--double');
        if (mobile) {
          // Under the jar, as wide as the column, with its own two marks.
          expect(box.y).toBeGreaterThanOrEqual(art.y + art.height);
          expect(box.x + box.width).toBeLessThanOrEqual(390);
          await expect(sheet(page).locator('.jar-sheet__mark')).toHaveText(['×2', 'start']);
          await expect(sheet(page).locator('.jar-sheet__mark').first()).toBeVisible();
          expect(startLevel - doubleLevel).toBe(120);
        } else {
          // About 420 × 330, right of the jar; it ends with the jar.
          expect(box.width).toBe(420);
          expect(box.height).toBeGreaterThan(300);
          expect(box.height).toBeLessThan(335);
          expect(Math.abs(box.y + box.height - (art.y + art.height))).toBeLessThanOrEqual(1);
          // The moment of the idea: mark, line and paper line lie on one pixel row.
          const [start, double] = await markCentres(page);
          expect(Math.abs(startLevel - start)).toBeLessThanOrEqual(0.5);
          expect(Math.abs(doubleLevel - double)).toBeLessThanOrEqual(0.5);
          const lineY = await centreY(page, '.starter-page__jar .jar-scale__line--start');
          // One layout unit (1/64 px) of rounding at most.
          expect(Math.abs(lineY - startLevel)).toBeLessThanOrEqual(0.1);
          const line = (await jar(page).locator('.jar-scale__line--start').boundingBox())!;
          expect(Math.abs(line.x + line.width - box.x)).toBeLessThanOrEqual(0.5);
          // The pencil note stays where it is.
          expect(await jar(page).locator('.starter-jar__stage-note--side').boundingBox()).toEqual(
            plainNote,
          );
        }
        // The three texts and times stand in the sheet, word for word.
        await expect(sheet(page).locator('.jar-sheet__text')).toHaveText([
          /verdoppelt, jetzt backen\s*3–6\sh/,
          /0\sh/,
          'danach',
          'gefüttert',
          'fällt wieder zusammen',
        ]);
        await expect(sheet(page).locator('.drawing-note')).toHaveText('platzhalter: schema');
        // One blue: the measure of the window, from 3 h to 6 h of an 8 h axis.
        const look = await sheet(page).evaluate((element) => {
          const plot = element.querySelector('.jar-sheet__plot')!.getBoundingClientRect();
          const measure = element.querySelector<HTMLElement>('[data-jar-measure]')!;
          const measureBox = measure.getBoundingClientRect();
          const blue = [...element.querySelectorAll<HTMLElement>('*')].filter((part) => {
            const style = getComputedStyle(part);
            return [
              style.color,
              style.backgroundColor,
              style.borderLeftColor,
              style.stroke,
            ].includes('rgb(26, 53, 196)');
          });
          return {
            blue: blue.map((part) => part.className),
            from: Math.round(((measureBox.left - plot.left) / plot.width) * 80) / 10,
            to: Math.round(((measureBox.right - plot.left) / plot.width) * 80) / 10,
            dashed: getComputedStyle(element.querySelector('.drawing__hidden')!).strokeDasharray,
            strokeShown: getComputedStyle(element.querySelector('[data-jar-stroke]')!).display,
          };
        });
        expect(look.blue).toEqual(['jar-sheet__measure']);
        expect([look.from, look.to]).toEqual([3, 6]);
        expect(look.dashed).not.toBe('none');
        expect(look.strokeShown).toBe('none');
        // The rows are not shown but still read out.
        const label = jar(page).locator('.starter-jar__label').nth(1);
        await expect(label).toHaveText('verdoppelt, jetzt backen');
        expect(
          await label.evaluate((element) => {
            const style = getComputedStyle(element);
            return style.opacity === '0' || style.clipPath !== 'none';
          }),
        ).toBe(true);
        expect(await label.evaluate((element) => getComputedStyle(element).visibility)).toBe(
          'visible',
        );
        const overflow = await page.evaluate(
          () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
        );
        expect(overflow).toBeLessThanOrEqual(0);
      },
    );

    ideasTest.describe('c', () => {
      ideasTest.beforeEach(() => ideasTest.skip(!isBuilt(14, 'c'), 'I-14 c is not built yet'));

      /** Hour of the axis at which the stroke stands. */
      const strokeHour = (page: Page) =>
        sheet(page).evaluate((element) => {
          const plot = element.querySelector('.jar-sheet__plot')!.getBoundingClientRect();
          const stroke = element.querySelector<HTMLElement>('[data-jar-stroke]')!;
          const box = stroke.getBoundingClientRect();
          return {
            hour: ((box.left + box.width / 2 - plot.left) / plot.width) * 8,
            width: box.width,
            colour: getComputedStyle(stroke).backgroundColor,
            tick: stroke.dataset.tick ?? null,
          };
        });

      ideasTest('c: the stroke follows the loop of the jar', async ({ page }, testInfo) => {
        await openPage(page, `${STARTER}?idee=14c`);
        const first = await strokeHour(page);
        expect(first.width).toBe(2);
        expect(first.colour).toBe('rgb(17, 17, 17)');
        if (isReduced(testInfo.project.name)) {
          // No movement: jar and stroke stand, the stroke inside the window "3–6 h".
          await afterFrames(page, 6);
          const still = await strokeHour(page);
          expect(still.tick).toBeNull();
          expect(still.hour).toBeGreaterThan(3);
          expect(still.hour).toBeLessThan(6);
          expect(still.hour).toBeCloseTo((88 / 120) * 8, 1);
          await expect(jar(page)).toHaveAttribute('data-running', 'false');
          return;
        }
        // It moves on with the ticks of the jar and stands where the jar is in its loop.
        await expect.poll(async () => (await strokeHour(page)).tick).not.toBeNull();
        const before = await strokeHour(page);
        await expect.poll(async () => (await strokeHour(page)).tick).not.toBe(before.tick);
        const state = await page.evaluate(() => {
          const root = document.querySelector<HTMLElement>('.starter-page__jar')!;
          const stroke = root.querySelector<HTMLElement>('[data-jar-stroke]')!;
          return {
            tick: Number(stroke.dataset.tick),
            left: stroke.style.left,
            stage: root.dataset.stage,
          };
        });
        expect(parseFloat(state.left)).toBeCloseTo((state.tick / 120) * 100, 3);
        // Stage 2 ("fällt wieder zusammen") starts at three quarters of the loop: after the window.
        expect(state.stage).toBe(state.tick >= 90 ? '2' : state.tick >= 18 ? '1' : '0');
      });
    });
  });
});
