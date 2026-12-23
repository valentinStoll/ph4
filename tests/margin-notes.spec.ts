import { mkdirSync, readdirSync, readFileSync } from 'node:fs';
import YAML from 'yaml';
import type { Page } from '@playwright/test';
import { test, expect } from './fixtures';
import { basePath } from '../scripts/serve-dist.mjs';

// Margin notes (task 3.1c b): the arrow tip of every note must land on the
// thing the note describes, at 1512, 1280 and 390 (the Playwright projects).
// The tip is the end point of the `[data-arrow-shaft]` path, mapped to the
// page through the SVG's screen matrix (rotation, mirroring and stretching
// included). Set NOTE_SHOTS=<dir> to write a zoomed screenshot per note with
// tip (red) and target (blue) marked.

const TOLERANCE_PX = 4;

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
 * - all other notes (round 5, block 25): the middle of the meant text, see
 *   the zone rules below.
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
    // A note inside a closed <details> still has boxes in Chromium; the flour
    // section's video note (round 8, block 54) lives there and is checked in
    // tests/round8.spec.ts with the section open.
    const visible = (el: Element) =>
      (el as HTMLElement).getClientRects().length > 0 && !el.closest('details:not([open])');

    // The hand note of the tool wall has no arrow and so no target
    // (tests/tool-wall.spec.ts and fehlersuche-w.spec.ts place it).
    return [...document.querySelectorAll<HTMLElement>('[data-margin-note]:not(.tool-wall__note)')]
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
        } else {
          // Round 5, block 25: the tip lands on the body of the meant text,
          // never its start or end. Beside a block (`left` arrow): just right
          // of it, within the middle third of its height. Under a block (`up`
          // arrow): just below it, within the middle 30 % of its width.
          // `zone` is where the tip may sit; the target is the zone point
          // nearest to the tip.
          let block: Element;
          if (note.closest('.starter-jar__stage')) {
            label = 'stage';
            block = note.closest('.starter-jar__stage')!.querySelector('.starter-jar__label')!;
          } else if (note.closest('[data-starter-section]')) {
            label = 'section';
            block = note.closest('[data-starter-section]')!.querySelector('[data-starter-text]')!;
          } else if (note.closest('[data-flour-overview-note]')) {
            // Round 12, block 68: the way to the flour overview, under the
            // variant description, its arrow up at the description's middle.
            label = 'flour-link';
            block = note.closest('.recipe-variant-info')!.querySelector('p:not([hidden])')!;
          } else if (note.closest('.home-wordmark-row')) {
            label = 'wordmark';
            block = document.querySelector('.home-wordmark')!;
            // N4-01 (Valentin, 2026-12-22: "übernehmen"): the loaf covers the
            // lower half of the "4", so the side note points at the upper half
            // (5 to 50 % of the height: since the larger loaf of 2026-12-22
            // evening, "den Laib größer", the note stands at the top of the
            // stem, clear of the loaf note); on phones the note stands under the
            // loaf's measure and its short arrow points down at the lead's
            // first word, "pH4" (night task H, Valentin 2026-12-23: "Auf der
            // Startseite oben ist der Pfeil am Handy komisch."; it used to
            // climb past the whole loaf to the foot of the "p").
            const word = pageRect(block.getBoundingClientRect());
            if (note.dataset.direction === 'left') {
              const textRange = document.createRange();
              textRange.selectNodeContents(block);
              const textRight =
                Math.max(...[...textRange.getClientRects()].map((r) => r.right)) + window.scrollX;
              const zone = {
                x0: textRight,
                x1: textRight + 80,
                y0: word.y + word.height * 0.05,
                y1: word.y + word.height * 0.5,
              };
              target = {
                x: Math.min(Math.max(tip.x, zone.x0), zone.x1),
                y: Math.min(Math.max(tip.y, zone.y0), zone.y1),
              };
            } else {
              const lead = document.querySelector('.home-intro__lead')!;
              const first = document.createRange();
              first.setStart(lead.firstChild!, 0);
              first.setEnd(lead.firstChild!, 'pH4'.length);
              const name = pageRect(first.getBoundingClientRect());
              const zone = {
                x0: name.x,
                x1: name.x + name.width,
                y0: name.y - 12,
                y1: name.y,
              };
              target = {
                x: Math.min(Math.max(tip.x, zone.x0), zone.x1),
                y: Math.min(Math.max(tip.y, zone.y0), zone.y1),
              };
            }
            return { label: `${label}-${index}`, tip, target, box };
          } else {
            label = 'step';
            block = note
              .closest('.work-plan__noted')!
              .querySelector('[data-note-target="step-text"]')!;
          }
          const rect = pageRect(block.getBoundingClientRect());
          // Text blocks: measure the lines, not the box (a paragraph box can be
          // wider than its longest line).
          const range = document.createRange();
          range.selectNodeContents(block);
          const lines = [...range.getClientRects()].filter((r) => r.width > 0);
          const right = Math.max(...lines.map((r) => r.right)) + window.scrollX;
          const side = note.dataset.direction === 'left';
          const zone = side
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
          target = {
            x: Math.min(Math.max(tip.x, zone.x0), zone.x1),
            y: Math.min(Math.max(tip.y, zone.y0), zone.y1),
          };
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
    expect(
      distance,
      `${note.label}: tip (${note.tip.x.toFixed(0)},${note.tip.y.toFixed(0)}) vs target (${note.target.x.toFixed(0)},${note.target.y.toFixed(0)})`,
    ).toBeLessThanOrEqual(TOLERANCE_PX);
  }
}

test('home: wordmark and loaf notes point at their targets', async ({ page }, testInfo) => {
  await page.goto(basePath());
  // Round 5: the jar has scale labels instead of a note (tests/round5.spec.ts).
  // N4-01: on phones the loaf overlaps the wordmark's lower edge and its note
  // has no room above the ear, so only the wordmark note is shown there.
  const labels = testInfo.project.name.startsWith('mobile') ? ['wordmark'] : ['wordmark', 'loaf'];
  await checkNotes(page, testInfo, labels, 'home');
});

test('starter page: stage and section notes point at their targets', async ({ page }, testInfo) => {
  await page.goto(`${basePath()}starter/`);
  // Stage note and the two section notes, beside (desktop) or under (mobile)
  // their text. No stage note on phones (Valentin, 2026-12-23).
  const labels = testInfo.project.name.startsWith('mobile')
    ? ['section', 'section']
    : ['stage', 'section', 'section'];
  await checkNotes(page, testInfo, labels, 'starter');
});

test('recipe page: work plan notes point at their step', async ({ page }, testInfo) => {
  // The Landbrot by its link: the flour note's arrow is placed for the widest
  // description (all share one cell, block 77). Since 2026-12-20 the page opens
  // on Pain de Campagne, whose one short line ends left of the arrow
  // (TODO(valentin): open point for the recipe page, REPORT.md section 26).
  await page.goto(`${basePath()}rezepte/br-01-weizenbrot/?variante=herzhaft`);
  // One note per step note of BR-01's default plan (round 5, blocks 18/19).
  const data = YAML.parse(
    readFileSync('src/content/recipes/br-01-weizenbrot.md', 'utf8').split(/^---$/m)[1],
  );
  const count = data.plans[0].steps.filter((step: { note?: string }) => step.note).length;
  // Round 12, block 68: first the Mehl note under the variant description.
  await checkNotes(page, testInfo, ['flour-link', ...Array<string>(count).fill('step')], 'recipe');
});

// Round 5, block 25: notes and arrows never overlap anything: no text line
// outside the note and no other note. Boxes are the rotated bounding boxes of
// the arrow and of each note text line, shrunk by 1px against rounding.
const OVERLAP_PAGES = [
  '',
  'starter/',
  ...readdirSync('src/content/recipes')
    .filter((file) => file.endsWith('.md'))
    .map((file) => `rezepte/${file.replace(/\.md$/, '')}/`),
];

for (const path of OVERLAP_PAGES) {
  test(`notes overlap no text and no other note: /${path}`, async ({ page }) => {
    await page.goto(`${basePath()}${path}`);
    await page.evaluate(() => document.fonts.ready);
    const overlaps = await page.evaluate(() => {
      type Box = { left: number; top: number; right: number; bottom: number; what: string };
      const shrink = (r: DOMRect, what: string): Box => ({
        left: r.left + 1,
        top: r.top + 1,
        right: r.right - 1,
        bottom: r.bottom - 1,
        what,
      });
      const hit = (a: Box, b: Box) =>
        a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom;
      // A note inside a closed <details> still has boxes in Chromium; the flour
      // section's video note (round 8, block 54) lives there and is checked in
      // tests/round8.spec.ts with the section open.
      // The tool wall keeps the sheets that are not chosen in place with
      // `visibility: hidden`; their notes are not shown.
      const visible = (el: Element) =>
        (el as HTMLElement).getClientRects().length > 0 &&
        getComputedStyle(el).visibility !== 'hidden' &&
        !el.closest('details:not([open])');
      const notes = [...document.querySelectorAll<HTMLElement>('[data-margin-note]')].filter(
        visible,
      );
      const noteBoxes = notes.map((note, index) => {
        const boxes = [
          shrink(note.querySelector('svg')!.getBoundingClientRect(), `arrow ${index}`),
        ];
        const range = document.createRange();
        range.selectNodeContents(note.querySelector('.margin-note__text')!);
        for (const r of range.getClientRects())
          if (r.width > 0) boxes.push(shrink(r, `note ${index}`));
        return boxes;
      });
      // Text lines outside the notes.
      const lines: Box[] = [];
      const walker = document.createTreeWalker(
        document.querySelector('main')!,
        NodeFilter.SHOW_TEXT,
      );
      for (let node = walker.nextNode(); node; node = walker.nextNode()) {
        const parent = node.parentElement!;
        if (!node.textContent!.trim() || parent.closest('[data-margin-note]')) continue;
        if (!visible(parent) || getComputedStyle(parent).visibility === 'hidden') continue;
        // The giant wordmark's font box reaches far below its glyphs (line
        // height .82): use the heading box instead.
        if (parent.closest('.home-wordmark')) continue;
        // The phone's "Stückliste" bar is fixed at the viewport bottom and
        // floats over whatever scrolls under it (round 11: the Mehl note
        // under the description is the first note in the first screen).
        if (parent.closest('.parts-bar')) continue;
        const range = document.createRange();
        range.selectNodeContents(node);
        for (const r of range.getClientRects())
          if (r.width > 0) lines.push(shrink(r, `"${node.textContent!.trim().slice(0, 30)}"`));
      }
      // N4-01 (Valentin, 2026-12-22): the notes of the home front stand inside
      // the giant wordmark's box, beside or under its letters; that they
      // cover no letter is checked on the pixels in tests/home-front.spec.ts.
      const wordmark = document.querySelector('.home-wordmark:not(.home-front *)');
      if (wordmark) lines.push(shrink(wordmark.getBoundingClientRect(), 'wordmark'));
      const found: string[] = [];
      noteBoxes.forEach((boxes, index) => {
        for (const box of boxes) {
          for (const line of lines) if (hit(box, line)) found.push(`${box.what} × ${line.what}`);
          noteBoxes.forEach((other, otherIndex) => {
            if (otherIndex <= index) return;
            for (const o of other) if (hit(box, o)) found.push(`${box.what} × ${o.what}`);
          });
        }
      });
      return found;
    });
    expect(overlaps).toEqual([]);
  });
}
