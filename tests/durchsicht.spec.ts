import { test, expect } from './fixtures';
import { basePath } from '../scripts/serve-dist.mjs';

// Full review (2026-12-22, docs/durchsicht.md): what it repaired stays
// repaired. The arrows of the hand notes, the tablet layout (768–1023px), the
// FAQ filter and the names of the parts list.

const BASE = basePath();
// The check page test/loaf/ is gone (Valentin, 2026-12-22: "Testseiten unter /test/
// vor dem Livegang ausbauen").
const NOTE_PAGES = ['', 'starter/', 'mehl/', 'rezepte/br-01-weizenbrot/'];

test.describe('hand-note arrows', () => {
  for (const path of NOTE_PAGES) {
    test(`/${path}: every head sits on the end of its shaft, both barbs clear of it`, async ({
      page,
    }) => {
      await page.goto(BASE + path);
      await page.evaluate(() => document.fonts.ready);
      const arrows = await page.evaluate(() => {
        const visible = (el: Element) =>
          (el as HTMLElement).getClientRects().length > 0 && !el.closest('details:not([open])');
        return [...document.querySelectorAll<HTMLElement>('[data-margin-note]')]
          .filter(visible)
          .map((note) => {
            // The arrow's paths only: N9-10 puts a pencil stroke under "winter".
            const paths = [
              ...note.querySelectorAll<SVGPathElement>('svg:not(.margin-note__season-stroke) path'),
            ];
            const shaft = note.querySelector<SVGPathElement>('[data-arrow-shaft]')!;
            const head = paths.find((path) => path !== shaft)!;
            const onScreen = (path: SVGPathElement, at: number) =>
              path.getPointAtLength(at).matrixTransform(path.getScreenCTM()!);
            const shaftLength = shaft.getTotalLength();
            const headLength = head.getTotalLength();
            const tip = onScreen(shaft, shaftLength);
            // A little way back along the shaft: the direction it arrives from.
            const back = onScreen(shaft, shaftLength * 0.8);
            // The head is one stroke barb, tip, barb: its ends are the barb ends,
            // and its vertex is the point of the stroke nearest to the shaft's end.
            const ends = [onScreen(head, 0), onScreen(head, headLength)];
            let apex = Infinity;
            for (let step = 0; step <= 40; step++) {
              const point = onScreen(head, (headLength * step) / 40);
              apex = Math.min(apex, Math.hypot(point.x - tip.x, point.y - tip.y));
            }
            const angleTo = (point: DOMPoint) => {
              const a = Math.atan2(back.y - tip.y, back.x - tip.x);
              const b = Math.atan2(point.y - tip.y, point.x - tip.x);
              const delta = Math.abs(((b - a) * 180) / Math.PI) % 360;
              return delta > 180 ? 360 - delta : delta;
            };
            return {
              text: note.textContent!.trim().slice(0, 30),
              pathCount: paths.length,
              apex,
              shaft: Math.hypot(tip.x - onScreen(shaft, 0).x, tip.y - onScreen(shaft, 0).y),
              barbs: ends.map((end) => ({
                length: Math.hypot(end.x - tip.x, end.y - tip.y),
                angle: angleTo(end),
              })),
            };
          });
      });
      expect(arrows.length).toBeGreaterThan(0);
      for (const arrow of arrows) {
        expect(arrow.pathCount, arrow.text).toBe(2);
        // The head's vertex is the tip of the shaft.
        expect(arrow.apex, `${arrow.text}: head vertex off the tip`).toBeLessThan(1.5);
        for (const barb of arrow.barbs) {
          // Each barb leaves the shaft clearly (never along it) and stays short.
          expect(barb.angle, `${arrow.text}: barb angle`).toBeGreaterThan(18);
          expect(barb.angle, `${arrow.text}: barb angle`).toBeLessThan(42);
          expect(barb.length, `${arrow.text}: barb length`).toBeGreaterThan(3.5);
          expect(barb.length, `${arrow.text}: barb length`).toBeLessThan(arrow.shaft * 0.45);
        }
      }
    });
  }
});

test.describe('tablets, 768–1023px', () => {
  test.beforeEach(async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== 'desktop', 'own viewport, runs once');
    await page.setViewportSize({ width: 768, height: 1024 });
  });

  for (const path of [
    '',
    'starter/',
    'mehl/',
    'rezepte/br-01-weizenbrot/',
    'rezepte/br-07-ciabatta/',
  ])
    test(`/${path}: nothing is wider than the page`, async ({ page }) => {
      await page.goto(BASE + path);
      await page.evaluate(() => document.fonts.ready);
      const widths = await page.evaluate(() => ({
        scroll: document.documentElement.scrollWidth,
        client: document.documentElement.clientWidth,
      }));
      expect(widths.scroll).toBeLessThanOrEqual(widths.client);
    });

  test('recipe: one column, the parts list keeps its rows inside its frame', async ({ page }) => {
    await page.goto(`${BASE}rezepte/br-01-weizenbrot/`);
    await page.evaluate(() => document.fonts.ready);
    const layout = await page.evaluate(() => {
      const box = (selector: string) => document.querySelector(selector)!.getBoundingClientRect();
      const list = box('.recipe-aside .parts-list');
      const names = [...document.querySelectorAll('.recipe-aside .parts-list__name')]
        .filter((cell) => cell.getClientRects().length > 0)
        .map((cell) => cell.getBoundingClientRect().right);
      return {
        asideBottom: box('.recipe-aside').bottom,
        workTop: box('.recipe-work').top,
        listRight: list.right,
        namesRight: Math.max(...names),
        sticky: getComputedStyle(document.querySelector('.recipe-aside')!).position,
      };
    });
    expect(layout.workTop).toBeGreaterThanOrEqual(layout.asideBottom);
    expect(layout.namesRight).toBeLessThanOrEqual(layout.listRight);
    expect(layout.sticky).toBe('static');
  });

  test('starter: one column, the note beside a text leaves it room', async ({ page }) => {
    await page.goto(`${BASE}starter/`);
    await page.evaluate(() => document.fonts.ready);
    const layout = await page.evaluate(() => {
      const box = (selector: string) => document.querySelector(selector)!.getBoundingClientRect();
      return {
        asideBottom: box('.starter-aside').bottom,
        workTop: box('.starter-work').top,
        textWidth: Math.min(
          ...[...document.querySelectorAll('[data-starter-text]')].map(
            (text) => text.getBoundingClientRect().width,
          ),
        ),
      };
    });
    expect(layout.workTop).toBeGreaterThanOrEqual(layout.asideBottom);
    expect(layout.textWidth).toBeGreaterThan(320);
  });

  test('home: the loaf note stays clear of the wordmark', async ({ page }) => {
    await page.goto(BASE);
    await page.evaluate(() => document.fonts.ready);
    // N4-01 (Valentin 2026-12-22: "N4-01 übernehmen"): on an upright tablet
    // the loaf overlaps the wordmark's lower edge and the loaf note is left
    // out, as in the approved draft (HomeIntro.astro); the wordmark note stays.
    await expect(page.locator('.home-intro__note')).toBeHidden();
    await expect(page.locator('.home-wordmark')).toBeVisible();
  });
});

// Lab notebook (Valentin 2026-12-23: "FAQ: Bau Zettel 3 (Laborbuch) mit Entwurf
// C ein."): the topics are tabs; under them the first line the filter leaves
// has no rule above it.
test('FAQ filter: no rule above the first line that is left', async ({ page }) => {
  await page.goto(BASE);
  const section = page.locator('.home-lessons');
  await expect(section).toHaveAttribute('data-lessons-ready', '');
  for (const index of [0, 1, 2]) {
    const input = section.locator('.home-lessons__kind-input').nth(index);
    await input.check({ force: true });
    const topRules = await section.evaluate((root) =>
      [...root.querySelectorAll('.lessons-stack__group')]
        .map((group) => group.querySelector('li:not([hidden]) .lessons-line'))
        .filter((line) => line !== null)
        .map((line) => {
          const style = getComputedStyle(line!);
          return style.borderTopStyle === 'none' ? 0 : parseFloat(style.borderTopWidth);
        }),
    );
    expect(topRules.length).toBeGreaterThan(0);
    expect(topRules.every((width) => width === 0)).toBe(true);
    await input.uncheck({ force: true });
  }
});

// Valentin, 2026-12-23: four kinds. Since the open notebook the key holds
// only the four labels (no box, no square, no count), so they stand on one
// line at every width from 360px on.
test('FAQ key: the four kinds stand on one line', async ({ page }) => {
  await page.goto(BASE);
  const boxes = await page.locator('.home-lessons__kind').evaluateAll((kinds) =>
    kinds.map((kind) => {
      const box = kind.getBoundingClientRect();
      return { top: Math.round(box.top), right: box.right };
    }),
  );
  expect(boxes.length).toBe(4);
  expect(new Set(boxes.map((box) => box.top)).size).toBe(1);
  expect(boxes[3].right).toBeLessThanOrEqual(page.viewportSize()!.width);
});

test('parts list: names are running text, no tabular punctuation', async ({ page }) => {
  await page.goto(`${BASE}rezepte/br-07-ciabatta/`);
  const name = page.locator('.parts-list__name').first();
  await expect(name).toHaveCSS('font-variant-numeric', 'normal');
});
