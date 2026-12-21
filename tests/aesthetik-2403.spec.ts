import { readdirSync } from 'node:fs';
import type { Page } from '@playwright/test';
import { aesthetikTest, expect } from './aesthetik-fixtures';
import { HOME, RECIPE, STARTER, builtVersions, expectAxeClean } from './aesthetik-b-helpers';
import { basePath } from '../scripts/serve-dist.mjs';

// Aesthetics round, builder 27: type proposal 3, one hand
// (`?stil=2403a|b|c`, src/aesthetik/2403-one-hand/). tests/margin-notes.spec.ts
// keeps checking the notes of today; this file checks them with the switch:
// the arrows still point at the meant text and no note covers anything.
const TOLERANCE_PX = 4;
const HANDS: Record<string, { family: string; size: number }> = {
  a: { family: 'Caveat Notiz', size: 23 },
  b: { family: 'Reenie Beanie Notiz', size: 28 },
  c: { family: 'Covered By Your Grace Notiz', size: 23 },
};
const NOTE_PAGES = [
  '',
  'starter/',
  ...readdirSync('src/content/recipes')
    .filter((file) => file.endsWith('.md'))
    .map((file) => `rezepte/${file.replace(/\.md$/, '')}/`),
];

/**
 * Distance of every arrow tip from the zone it may land in (the rules of
 * tests/margin-notes.spec.ts: beside a block within the middle third of its
 * height, under a block within the middle 30 % of its width).
 */
const tipDistances = (page: Page) =>
  page.evaluate(() => {
    const visible = (element: Element) =>
      (element as HTMLElement).getClientRects().length > 0 &&
      !element.closest('details:not([open])');
    const found: { label: string; distance: number }[] = [];
    for (const note of document.querySelectorAll<HTMLElement>('[data-margin-note]')) {
      if (!visible(note)) continue;
      const svg = note.querySelector('svg')!;
      const shaft = note.querySelector<SVGPathElement>('[data-arrow-shaft]')!;
      const end = shaft.getPointAtLength(shaft.getTotalLength());
      const matrix = svg.getScreenCTM()!;
      const tip = {
        x: matrix.a * end.x + matrix.c * end.y + matrix.e,
        y: matrix.b * end.x + matrix.d * end.y + matrix.f,
      };
      let label: string;
      let block: Element | null;
      if (note.closest('.home-intro__loaf-art')) {
        label = 'loaf';
        const ear = document
          .querySelector('[data-note-target="loaf-ear"]')!
          .getBoundingClientRect();
        found.push({ label, distance: Math.hypot(tip.x - ear.x, tip.y - ear.y) });
        continue;
      } else if (note.closest('.starter-jar__stage')) {
        label = 'stage';
        block = note.closest('.starter-jar__stage')!.querySelector('.starter-jar__label');
      } else if (note.closest('[data-starter-section]')) {
        label = 'section';
        block = note.closest('[data-starter-section]')!.querySelector('[data-starter-text]');
      } else if (note.closest('[data-flour-overview-note]')) {
        label = 'flour-link';
        block = note.closest('.recipe-variant-info')!.querySelector('p:not([hidden])');
      } else if (note.closest('.home-wordmark-row')) {
        label = 'wordmark';
        block = document.querySelector('.home-wordmark');
      } else if (note.closest('.work-plan__noted')) {
        label = 'step';
        block = note.closest('.work-plan__noted')!.querySelector('[data-note-target="step-text"]');
      } else {
        continue;
      }
      const rect = block!.getBoundingClientRect();
      const range = document.createRange();
      range.selectNodeContents(block!);
      const lines = [...range.getClientRects()].filter((line) => line.width > 0);
      const right = Math.max(...lines.map((line) => line.right));
      const zone =
        note.dataset.direction === 'left'
          ? {
              x0: right,
              x1: right + 40,
              y0: rect.y + rect.height / 3,
              y1: rect.y + (rect.height * 2) / 3,
            }
          : {
              x0: rect.x + (right - rect.x) * 0.35,
              x1: rect.x + (right - rect.x) * 0.65,
              y0: rect.y + rect.height,
              y1: rect.y + rect.height + 16,
            };
      const target = {
        x: Math.min(Math.max(tip.x, zone.x0), zone.x1),
        y: Math.min(Math.max(tip.y, zone.y0), zone.y1),
      };
      found.push({ label, distance: Math.hypot(tip.x - target.x, tip.y - target.y) });
    }
    return found;
  });

/** Notes that cover a text line outside the notes or another note (as in tests/margin-notes.spec.ts). */
const noteOverlaps = (page: Page) =>
  page.evaluate(() => {
    type Box = { left: number; top: number; right: number; bottom: number; what: string };
    const shrink = (rect: DOMRect, what: string): Box => ({
      left: rect.left + 1,
      top: rect.top + 1,
      right: rect.right - 1,
      bottom: rect.bottom - 1,
      what,
    });
    const hit = (a: Box, b: Box) =>
      a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom;
    const visible = (element: Element) =>
      (element as HTMLElement).getClientRects().length > 0 &&
      !element.closest('details:not([open])');
    const notes = [...document.querySelectorAll<HTMLElement>('[data-margin-note]')].filter(visible);
    const noteBoxes = notes.map((note, index) => {
      const boxes = [shrink(note.querySelector('svg')!.getBoundingClientRect(), `arrow ${index}`)];
      const range = document.createRange();
      range.selectNodeContents(note.querySelector('.margin-note__text')!);
      for (const rect of range.getClientRects())
        if (rect.width > 0) boxes.push(shrink(rect, `note ${index}`));
      return boxes;
    });
    const lines: Box[] = [];
    const walker = document.createTreeWalker(document.querySelector('main')!, NodeFilter.SHOW_TEXT);
    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
      const parent = node.parentElement!;
      if (!node.textContent!.trim() || parent.closest('[data-margin-note]')) continue;
      if (!visible(parent) || getComputedStyle(parent).visibility === 'hidden') continue;
      if (parent.closest('.home-wordmark') || parent.closest('.parts-bar')) continue;
      const range = document.createRange();
      range.selectNodeContents(node);
      for (const rect of range.getClientRects())
        if (rect.width > 0) lines.push(shrink(rect, `"${node.textContent!.trim().slice(0, 30)}"`));
    }
    const wordmark = document.querySelector('.home-wordmark');
    if (wordmark) lines.push(shrink(wordmark.getBoundingClientRect(), 'wordmark'));
    const found: string[] = [];
    noteBoxes.forEach((boxes, index) => {
      for (const box of boxes) {
        for (const line of lines) if (hit(box, line)) found.push(`${box.what} × ${line.what}`);
        noteBoxes.forEach((other, otherIndex) => {
          if (otherIndex <= index) return;
          for (const otherBox of other)
            if (hit(box, otherBox)) found.push(`${box.what} × ${otherBox.what}`);
        });
      }
    });
    return found;
  });

async function settle(page: Page): Promise<void> {
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(200);
  await page.evaluate(() => document.fonts.ready);
}

aesthetikTest('without ?stil= the notes are written in the own hand', async ({ page }) => {
  await page.goto(RECIPE);
  const family = await page.evaluate(
    () => getComputedStyle(document.querySelector('.margin-note__text')!).fontFamily,
  );
  expect(family).toContain('Leonie Handschrift');
});

for (const version of builtVersions(2403)) {
  const hand = HANDS[version];
  aesthetikTest.describe(`?stil=2403${version}`, () => {
    aesthetikTest('every note is written in the one hand, at its size', async ({ page }) => {
      await page.goto(`${HOME}?stil=2403${version}`);
      await settle(page);
      const type = await page.evaluate(async (family) => {
        const probe = document.createElement('span');
        probe.className = 't-hand';
        probe.textContent = 'für später';
        document.body.append(probe);
        const style = getComputedStyle(probe);
        const font = `${style.fontWeight} ${style.fontSize} '${family}'`;
        await document.fonts.load(font, 'für später');
        const result = {
          family: style.fontFamily,
          size: parseFloat(style.fontSize),
          loaded: document.fonts.check(font, 'für später'),
          lineBox: parseFloat(style.lineHeight),
        };
        probe.remove();
        return result;
      }, hand.family);
      expect(type.family).toContain(hand.family);
      expect(type.size).toBeCloseTo(hand.size, 0);
      // The ü comes from the hand itself, not from a fallback.
      expect(type.loaded).toBe(true);
      // The line box is as high as today (15px × 1.5).
      expect(type.lineBox).toBeCloseTo(22.5, 0);
    });

    for (const [name, path, labels] of [
      ['home', HOME, ['wordmark', 'loaf']],
      ['starter', STARTER, ['stage', 'section', 'section']],
      ['recipe', `${RECIPE}?variante=herzhaft`, null],
    ] as const) {
      aesthetikTest(`the arrows point at their targets, ${name}`, async ({ page }) => {
        const join = path.includes('?') ? '&' : '?';
        await page.goto(`${path}${join}stil=2403${version}`);
        await settle(page);
        const notes = await tipDistances(page);
        if (labels) expect(notes.map((note) => note.label)).toEqual([...labels]);
        else expect(notes.length).toBeGreaterThan(2);
        for (const note of notes) {
          expect(note.distance, note.label).toBeLessThanOrEqual(TOLERANCE_PX);
        }
      });
    }

    for (const path of NOTE_PAGES) {
      aesthetikTest(`notes overlap no text and no other note: /${path}`, async ({ page }) => {
        await page.goto(`${basePath()}${path}?stil=2403${version}`);
        await settle(page);
        expect(await noteOverlaps(page)).toEqual([]);
      });
    }

    aesthetikTest('axe finds nothing', async ({ page }) => {
      await page.goto(`${RECIPE}?stil=2403${version}&aesthetik-panel=aus`);
      await expectAxeClean(page);
    });
  });
}

if (builtVersions(2403).includes('b')) {
  aesthetikTest('?stil=2403b writes the pencil notes in full ink', async ({ page }) => {
    await page.goto(`${RECIPE}?stil=2403b`);
    const colours = await page.evaluate(() => {
      const probe = document.createElement('i');
      probe.style.color = 'var(--ink)';
      document.body.append(probe);
      const ink = getComputedStyle(probe).color;
      probe.remove();
      return {
        ink,
        note: getComputedStyle(document.querySelector('.margin-note--pencil')!).color,
      };
    });
    expect(colours.note).toBe(colours.ink);
  });
}
