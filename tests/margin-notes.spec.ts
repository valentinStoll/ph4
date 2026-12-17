import { mkdirSync } from 'node:fs';
import type { Page } from '@playwright/test';
import { test, expect } from './fixtures';
import { basePath } from '../scripts/serve-dist.mjs';

// Margin notes (task 3.1c b): the arrow tip of every note must land on the
// thing the note describes, at 1512, 1280 and 390 (the Playwright projects).
// The tip is the end point of the `[data-arrow-shaft]` path, mapped to the
// page through the SVG's screen matrix (rotation, mirroring and stretching
// included). Set NOTE_SHOTS=<dir> to write a zoomed screenshot per note with
// tip (red) and target (blue) marked.

const TOLERANCE_PX = 12;

interface Point {
  x: number;
  y: number;
}

interface NoteGeometry {
  label: string;
  tip: Point;
  target: Point;
  /** The note's text box, for the screenshot clip. */
  box: { x: number; y: number; width: number; height: number };
}

/**
 * Collects the visible notes of a page with their tip and the expected target
 * point. Target rules per note kind:
 * - loaf note: the `loaf-ear` anchor of the loaf,
 * - jar note: right edge of the right `=` glyph of the jar art,
 * - work plan note: bottom-left corner of the step text it comments on.
 */
async function measureNotes(page: Page): Promise<NoteGeometry[]> {
  return page.evaluate(() => {
    const toPage = (svg: SVGSVGElement, x: number, y: number): Point => {
      const matrix = svg.getScreenCTM()!;
      return {
        x: matrix.a * x + matrix.c * y + matrix.e + window.scrollX,
        y: matrix.b * x + matrix.d * y + matrix.f + window.scrollY,
      };
    };
    const pageRect = (rect: DOMRect) => ({
      x: rect.x + window.scrollX,
      y: rect.y + window.scrollY,
      width: rect.width,
      height: rect.height,
    });
    const visible = (el: Element) => (el as HTMLElement).getClientRects().length > 0;

    return [...document.querySelectorAll<HTMLElement>('[data-margin-note]')]
      .filter(visible)
      .map((note, index) => {
        const svg = note.querySelector('svg')!;
        const shaft = note.querySelector<SVGPathElement>('[data-arrow-shaft]')!;
        const end = shaft.getPointAtLength(shaft.getTotalLength());
        const tip = toPage(svg, end.x, end.y);
        const box = pageRect(note.getBoundingClientRect());
        let target: Point;
        let label: string;
        if (note.closest('.home-intro__loaf-art')) {
          label = 'loaf';
          // The target is placed with the same --ear-x/--ear-y as the note anchor,
          // so this only guards the anchoring maths. The ear position (72 % / 22 %,
          // 80 % on mobile) was checked visually against the last sprite frame;
          // the sprite-box check below only catches a gross misplacement.
          const rect = pageRect(
            document.querySelector('[data-note-target="loaf-ear"]')!.getBoundingClientRect(),
          );
          target = { x: rect.x, y: rect.y };
          const sprite = pageRect(
            note
              .closest('.home-intro__loaf-art')!
              .querySelector('[data-oven-spring-loaf]')!
              .getBoundingClientRect(),
          );
          if (
            target.x < sprite.x + sprite.width * 0.4 ||
            target.x > sprite.x + sprite.width * 0.9 ||
            target.y < sprite.y + sprite.height * 0.1 ||
            target.y > sprite.y + sprite.height * 0.4
          ) {
            throw new Error('loaf-ear target is outside the ridge area of the loaf sprite');
          }
        } else if (note.closest('[data-starter-jar]') && !note.closest('.starter-jar__stage')) {
          label = 'jar';
          const art = note.closest('[data-starter-jar]')!.querySelector('[data-starter-jar-art]')!;
          const text = art.firstChild as Text;
          const lines = text.data.split('\n');
          const row = lines.findIndex((line) => line.includes('='));
          const offset = lines.slice(0, row).reduce((sum, line) => sum + line.length + 1, 0);
          const col = lines[row].lastIndexOf('=');
          const range = document.createRange();
          range.setStart(text, offset + col);
          range.setEnd(text, offset + col + 1);
          const glyph = pageRect(range.getBoundingClientRect());
          // Tip just right of the glyph, at the vertical middle of the drawn
          // "=" strokes (B-066): the range rect is the font's content box, the
          // ink sits lower, so locate it via the canvas text metrics.
          const style = getComputedStyle(art);
          const ctx = document.createElement('canvas').getContext('2d')!;
          ctx.font = `${style.fontSize} ${style.fontFamily}`;
          const metrics = ctx.measureText('=');
          const inkMiddleAboveBaseline =
            (metrics.actualBoundingBoxAscent - metrics.actualBoundingBoxDescent) / 2;
          target = {
            x: glyph.x + glyph.width,
            y: glyph.y + metrics.fontBoundingBoxAscent - inkMiddleAboveBaseline,
          };
        } else if (note.closest('.starter-jar__stage')) {
          // Round 5: stage note under its row, arrow up at the time column.
          label = 'stage';
          const rect = pageRect(
            note
              .closest('.starter-jar__stage')!
              .querySelector('.starter-jar__time')!
              .getBoundingClientRect(),
          );
          target = {
            x: Math.min(Math.max(tip.x, rect.x), rect.x + rect.width),
            y: Math.min(Math.max(tip.y, rect.y), rect.y + rect.height),
          };
        } else if (note.closest('[data-starter-section]')) {
          const section = note.closest('[data-starter-section]')!;
          const word = section.querySelector('[data-starter-note-target]');
          if (note.classList.contains('starter-work__note--anchored') && word) {
            // Arrow tip on the target word.
            label = 'target';
            const rect = pageRect(word.getBoundingClientRect());
            target = {
              x: Math.min(Math.max(tip.x, rect.x), rect.x + rect.width),
              y: Math.min(Math.max(tip.y, rect.y), rect.y + rect.height),
            };
          } else {
            // Static note beside (desktop) or under (mobile) the text: the tip
            // points at the paragraph block.
            label = 'section';
            const rect = pageRect(
              section.querySelector('[data-starter-text]')!.getBoundingClientRect(),
            );
            target = {
              x: Math.min(Math.max(tip.x, rect.x), rect.x + rect.width),
              y: Math.min(Math.max(tip.y, rect.y), rect.y + rect.height),
            };
          }
        } else if (note.closest('.home-wordmark-row')) {
          // Round 5: the name note points at the wordmark; target = the point
          // of the wordmark box nearest to the tip.
          label = 'wordmark';
          const rect = pageRect(document.querySelector('.home-wordmark')!.getBoundingClientRect());
          target = {
            x: Math.min(Math.max(tip.x, rect.x), rect.x + rect.width),
            y: Math.min(Math.max(tip.y, rect.y), rect.y + rect.height),
          };
        } else {
          label = 'step';
          const stepText = note.parentElement!.querySelector('[data-note-target="step-text"]')!;
          const rect = pageRect(stepText.getBoundingClientRect());
          target = { x: rect.x, y: rect.y + rect.height };
        }
        return { label: `${label}-${index}`, tip, target, box };
      });
  });
}

async function checkNotes(
  page: Page,
  testInfo: { project: { name: string } },
  expectedLabels: string[],
  shotName: string,
) {
  await page.evaluate(() => document.fonts.ready);
  const notes = await measureNotes(page);
  expect(notes.map((note) => note.label.replace(/-\d+$/, ''))).toEqual(expectedLabels);
  const shotDir = process.env.NOTE_SHOTS;
  for (const note of notes) {
    const distance = Math.hypot(note.tip.x - note.target.x, note.tip.y - note.target.y);
    if (shotDir) {
      mkdirSync(shotDir, { recursive: true });
      const left = Math.min(note.box.x, note.target.x) - 30;
      const top = Math.min(note.box.y, note.target.y) - 30;
      const right = Math.max(note.box.x + note.box.width, note.target.x) + 30;
      const bottom = Math.max(note.box.y + note.box.height, note.target.y) + 30;
      await page.evaluate(
        ({ tip, target }) => {
          for (const [point, color] of [
            [tip, 'red'],
            [target, 'blue'],
          ] as const) {
            const dot = document.createElement('div');
            dot.dataset.noteDot = '';
            dot.style.cssText = `position:absolute;z-index:99;width:7px;height:7px;margin:-3px 0 0 -3px;border-radius:50%;background:${color};left:${point.x}px;top:${point.y}px;pointer-events:none`;
            document.body.append(dot);
          }
        },
        { tip: note.tip, target: note.target },
      );
      await page.screenshot({
        path: `${shotDir}/${testInfo.project.name}-${shotName}-${note.label}.png`,
        fullPage: true,
        clip: {
          x: Math.max(0, left),
          y: Math.max(0, top),
          width: right - Math.max(0, left),
          height: bottom - Math.max(0, top),
        },
      });
      await page.evaluate(() =>
        document.querySelectorAll('[data-note-dot]').forEach((d) => d.remove()),
      );
    }
    if (note.label.startsWith('jar')) {
      // B-066: the arrowhead must sit on the "=" line, not above it.
      expect(
        Math.abs(note.tip.y - note.target.y),
        `${note.label}: vertical offset to the "=" glyph centre`,
      ).toBeLessThanOrEqual(3);
    }
    expect(
      distance,
      `${note.label}: tip (${note.tip.x.toFixed(0)},${note.tip.y.toFixed(0)}) vs target (${note.target.x.toFixed(0)},${note.target.y.toFixed(0)})`,
    ).toBeLessThanOrEqual(TOLERANCE_PX);
  }
}

test('home: loaf and jar notes point at their targets', async ({ page }, testInfo) => {
  await page.goto(basePath());
  // Mobile hides the full jar block (and its note); desktop hides the compact one.
  const expected = testInfo.project.name.startsWith('mobile')
    ? ['wordmark', 'loaf']
    : ['wordmark', 'loaf', 'jar'];
  await checkNotes(page, testInfo, expected, 'home');
});

test('starter page: jar note points at the rubber band', async ({ page }, testInfo) => {
  await page.goto(`${basePath()}starter/`);
  // Round 5: stage note, the temperature note beside the text and the flour
  // note with its arrow on "Roggenanteil" (desktop) or under the text (mobile).
  const mobile = testInfo.project.name.startsWith('mobile');
  await checkNotes(
    page,
    testInfo,
    mobile ? ['jar', 'stage', 'section', 'section'] : ['jar', 'stage', 'section', 'target'],
    'starter',
  );
});

test('recipe page: work plan notes point at their step', async ({ page }, testInfo) => {
  await page.goto(`${basePath()}rezepte/br-01-weizenbrot/`);
  // BR-01 has three work plan notes (salt, tape tip on the Stockgare step, doneness on the bake step).
  await checkNotes(page, testInfo, ['step', 'step', 'step'], 'recipe');
});
