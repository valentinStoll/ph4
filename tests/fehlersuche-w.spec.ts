import type { Page } from '@playwright/test';
import { test, expect } from './fixtures';
import { basePath } from '../scripts/serve-dist.mjs';

// Round "Fehlersuche" (Valentin, 2026-12-23), agent W.
//
// Flour page: "Die gepunkteten Striche stören, gerade die ganz kurzen. Das
// sieht noch nicht gut aus." No dotted leader in the menu of chapter 02: a
// 1px ink rule between the rows, the bread at the right edge. Chapter 01
// keeps its leader (his second message, below).
//
// Tool wall: "Starterglas, Klinge und Küchenmaschine sind irgendwie rechts an
// der Box ausgerichtet, die anderen Teile sitzen mittiger. Außerdem springt
// die helle Box stark, wenn man verschiedene Teile auswählt. Lieber eine
// große lassen."
const HOME = basePath();
const FLOUR_PAGE = `${basePath()}mehl/`;
const INK = 'rgb(10, 10, 10)';
const isMobile = (projectName: string) => projectName.startsWith('mobile');
const WIDTHS = { desktop: [1512, 1280, 1200, 1024, 768], mobile: [430, 390, 360] };

test.describe('flour page: rows without dotted leaders', () => {
  test('no leader in the menu; its rows are ruled in ink', async ({ page }, testInfo) => {
    await page.goto(FLOUR_PAGE);
    await expect(page.locator('[data-flour-overview] .menu-card__leader')).toHaveCount(0);
    const rows = await page.locator('[data-overview-card]').evaluateAll((cards) =>
      cards.flatMap((card) =>
        [...card.querySelectorAll('[data-overview-row]')].map((row, index) => {
          const rule = getComputedStyle(row, '::after');
          const flours = row.querySelector('[data-overview-flours]')!;
          const range = document.createRange();
          range.selectNodeContents(flours);
          const text = range.getBoundingClientRect();
          const bread = row.querySelector('[data-overview-bread]')!.getBoundingClientRect();
          const line = row.querySelector('.menu-card__line')!.getBoundingClientRect();
          return {
            index,
            name: flours.textContent!.trim(),
            ruled: rule.content !== 'none',
            ruleStyle: rule.borderTopStyle,
            ruleWidth: rule.borderTopWidth,
            ruleColour: rule.borderTopColor,
            textRight: text.right,
            textBottom: text.bottom,
            breadLeft: bread.left,
            breadRight: bread.right,
            breadTop: bread.top,
            lineRight: line.right,
          };
        }),
      ),
    );
    expect(rows).toHaveLength(12);
    for (const row of rows) {
      // A rule between two rows, none above the first of a card.
      expect(row.ruled, row.name).toBe(row.index > 0);
      if (row.ruled) {
        expect(row.ruleStyle, row.name).toBe('solid');
        expect(row.ruleWidth, row.name).toBe('1px');
        expect(row.ruleColour, row.name).toBe(INK);
      }
      if (isMobile(testInfo.project.name)) {
        // Stacked: the bread under the flours.
        expect(row.breadTop, row.name).toBeGreaterThanOrEqual(row.textBottom - 14);
      } else {
        // The bread at the right edge of the row, clear of the flours, also
        // where the flours wrap to two lines.
        expect(row.breadLeft, row.name).toBeGreaterThanOrEqual(row.textRight + 16);
        expect(Math.abs(row.breadRight - row.lineRight), row.name).toBeLessThanOrEqual(1);
      }
    }
  });

  // Valentin, 2026-12-23 (second message): "Kapitel 01 … Hier waren die
  // gepunkteten Striche völlig okay und gut. Mach das bitte wieder so wie
  // vorher, mit dem Eiweiß am rechten Rand."
  test('chapter 01 keeps its dotted leader, the protein at the right edge', async ({
    page,
  }, testInfo) => {
    test.skip(isMobile(testInfo.project.name), 'phones stack name and protein, no dots');
    await page.goto(FLOUR_PAGE);
    const rows = await page.locator('[data-flour-row]').evaluateAll((all) =>
      all.map((row) => {
        const leader = row.querySelector('.menu-card__leader')!;
        const line = row.querySelector('.menu-card__line')!.getBoundingClientRect();
        const protein = row.querySelector('[data-flour-protein]')!.getBoundingClientRect();
        return {
          style: getComputedStyle(leader).borderBottomStyle,
          length: leader.getBoundingClientRect().width,
          edge: Math.abs(protein.right - line.right),
        };
      }),
    );
    expect(rows).toHaveLength(9);
    for (const row of rows) {
      expect(row.style).toBe('dotted');
      expect(row.length).toBeGreaterThan(100);
      expect(row.edge).toBeLessThanOrEqual(1);
    }
  });

  // "Es braucht aber mehr Abstand zwischen der oberen Zeile (Mehlmischung
  // links, Brotname rechts) und der Beschreibung darunter. Im Moment berühren
  // sich der Text von links und der von rechts fast."
  test('chapter 02: the description keeps clear of the line above, the bread of the mix', async ({
    page,
  }, testInfo) => {
    const widths = isMobile(testInfo.project.name) ? WIDTHS.mobile : WIDTHS.desktop;
    for (const width of widths) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(FLOUR_PAGE);
      await page.evaluate(() => document.fonts.ready);
      const rows = await page.locator('[data-overview-row]').evaluateAll((all) =>
        all.map((row) => {
          const textBox = (selector: string) => {
            const range = document.createRange();
            range.selectNodeContents(row.querySelector(selector)!);
            return range.getBoundingClientRect();
          };
          const mix = textBox('[data-overview-flours]');
          const bread = textBox('[data-overview-bread]');
          const description = textBox('.menu-card__description');
          return {
            name: row.querySelector('[data-overview-flours]')!.textContent!.trim(),
            below: description.top - Math.max(mix.bottom, bread.bottom),
            beside: bread.left - mix.right,
            stacked: bread.top >= mix.bottom - 2,
          };
        }),
      );
      expect(rows).toHaveLength(12);
      for (const row of rows) {
        const label = `${row.name} at ${width}`;
        expect(row.below, label).toBeGreaterThanOrEqual(isMobile(testInfo.project.name) ? 4 : 8);
        if (!row.stacked) expect(row.beside, label).toBeGreaterThanOrEqual(32);
      }
    }
  });
});

async function openWall(page: Page, width: number) {
  await page.setViewportSize({ width, height: 900 });
  await page.goto(HOME);
  await page.evaluate(() => document.fonts.ready);
  const wall = page.locator('#equipment');
  await wall.scrollIntoViewIfNeeded();
  return wall;
}

/** The sheet that shows, and where its drawing, title block and text stand in it. */
function shownSheet(page: Page) {
  return page.evaluate(() => {
    const shown = [...document.querySelectorAll<HTMLElement>('.tool-wall__sheet')].filter(
      (sheet) => getComputedStyle(sheet).visibility === 'visible',
    );
    const sheet = shown[0];
    const box = sheet.getBoundingClientRect();
    const svg = [...sheet.querySelectorAll<SVGSVGElement>('.tool-wall__large svg')].find(
      (drawing) => drawing.getBoundingClientRect().width > 0,
    )!;
    const frame = svg.getBoundingClientRect();
    // What is drawn (not the frame): the union of all shapes of the drawing.
    const ink = { top: Infinity, bottom: -Infinity };
    for (const shape of svg.querySelectorAll('path, line, rect, circle, ellipse, polyline')) {
      if (shape.closest('defs, clipPath')) continue;
      const rect = shape.getBoundingClientRect();
      if (!rect.width && !rect.height) continue;
      ink.top = Math.min(ink.top, rect.top);
      ink.bottom = Math.max(ink.bottom, rect.bottom);
    }
    const viewBox = svg.viewBox.baseVal;
    const unit = frame.width / viewBox.width;
    const top = (selector: string) => {
      const found = sheet.querySelector(selector);
      return found ? Math.round(found.getBoundingClientRect().top - box.top) : null;
    };
    const left = (selector: string) =>
      Math.round(sheet.querySelector(selector)!.getBoundingClientRect().left - box.left);
    const text = sheet.querySelector('.tool-wall__text')!.getBoundingClientRect();
    const words = sheet.querySelector('.tool-wall__words');
    const label = sheet.querySelector('.tool-wall__label')!.getBoundingClientRect();
    const note = sheet.querySelector('.tool-wall__note')?.getBoundingClientRect();
    const lowest = Math.max(
      ...[...sheet.querySelectorAll('.tool-wall__block, .tool-wall__text, .tool-wall__note')].map(
        (part) => part.getBoundingClientRect().bottom,
      ),
      ink.bottom,
    );
    return {
      count: shown.length,
      kind: sheet.dataset.toolSheet!,
      top: Math.round(box.top + window.scrollY),
      height: Math.round(box.height),
      right: box.right,
      inkTop: Math.round(ink.top - box.top),
      // The axis of the drawing: x = 70 of the measured frame (160 wide), the middle of a bare one.
      axis: Math.round(
        (viewBox.width === 160 ? frame.left + 70 * unit : (frame.left + frame.right) / 2) -
          box.left,
      ),
      blockTop: top('.tool-wall__block')!,
      blockLeft: left('.tool-wall__block'),
      textTop: Math.round(text.top - box.top),
      textLeft: Math.round(text.left - box.left),
      labelTop: Math.round(label.top - box.top),
      labelLeft: Math.round(label.left - box.left),
      // "gebraucht in" directly after the words (or beside them on their line).
      labelAfterWords: words ? Math.round(label.top - words.getBoundingClientRect().bottom) : 0,
      noteTop: note ? Math.round(note.top - box.top) : null,
      blank: Math.round(box.bottom - lowest),
      textBottom: Math.round(text.bottom - box.top),
      pageBottom: document.documentElement.scrollHeight,
    };
  });
}

/** Sheet heights before the evening of 2026-12-23 (the pot's two paragraphs set them). */
const HEIGHT_BEFORE: Record<number, number> = { 1280: 651, 1024: 769, 390: 797, 360: 797 };

test.describe('tool wall: one sheet size, shared lines', () => {
  test('choosing a piece moves nothing: sheet, top line, axis and columns stay', async ({
    page,
  }, testInfo) => {
    // Up to five widths with eight pieces each.
    test.setTimeout(120_000);
    const widths = isMobile(testInfo.project.name) ? WIDTHS.mobile : WIDTHS.desktop;
    for (const width of widths) {
      const wall = await openWall(page, width);
      const inputs = wall.locator('.tool-wall__input');
      const count = await inputs.count();
      expect(count).toBe(8);
      const sheets = [];
      for (let index = 0; index < count; index++) {
        await inputs.nth(index).check({ force: true });
        await expect(wall.locator('.tool-wall__sheet').nth(index)).toBeVisible();
        await expect(wall.locator('.tool-wall__sheet:visible')).toHaveCount(1);
        sheets.push(await shownSheet(page));
      }
      const first = sheets[0];
      // Phones (Valentin's fallback: "bei mehreren Teilen gleich bleibt und
      // nur bei manchen springt"): the pot, the one sheet with words and a
      // hand note, is longer than the common size, at its foot only.
      const phone = isMobile(testInfo.project.name);
      for (const sheet of sheets) {
        const label = `${sheet.kind} at ${width}`;
        expect(sheet.count, label).toBe(1);
        expect(sheet.top, label).toBe(first.top);
        if (phone && sheet.kind === 'pot') {
          expect(sheet.height, label).toBeGreaterThan(first.height);
        } else {
          expect(sheet.height, label).toBe(first.height);
          expect(sheet.pageBottom, label).toBe(first.pageBottom);
        }
        // Valentin, 2026-12-23 evening: "Im Moment hängen die Zeichnungen auf
        // unterschiedlichen Höhen, die Klinge ganz oben und der Topf in der
        // Mitte … Zeichnung, Tabelle und Text sollen zusammengehören und an
        // gemeinsamen Linien stehen." One top line for every drawn piece and
        // one axis; the title block at one place.
        expect(Math.abs(sheet.inkTop - first.inkTop), label).toBeLessThanOrEqual(1);
        expect(sheet.axis, label).toBe(first.axis);
        expect(sheet.blockTop, label).toBe(first.blockTop);
        expect(sheet.blockLeft, label).toBe(first.blockLeft);
        expect(sheet.textLeft, label).toBe(first.textLeft);
        expect(sheet.labelLeft, label).toBe(first.labelLeft);
        if (!phone) {
          // Drawing, title block and text begin on one line (the text's
          // line box starts a little above its letters).
          expect(Math.abs(sheet.inkTop - sheet.blockTop), label).toBeLessThanOrEqual(1);
          expect(sheet.textTop, label).toBe(first.textTop);
          if (width >= 1200) {
            expect(sheet.blockTop - sheet.textTop, label).toBeGreaterThanOrEqual(0);
            expect(sheet.blockTop - sheet.textTop, label).toBeLessThanOrEqual(8);
          } else {
            // "gebraucht in" beside the words: at one place on every sheet.
            expect(sheet.labelTop, label).toBe(first.labelTop);
          }
        }
        // "gebraucht in" klebt nicht mehr unten: it follows the words.
        expect(sheet.labelAfterWords, label).toBeLessThanOrEqual(24);
        expect(sheet.textBottom, label).toBeLessThanOrEqual(sheet.height);
        expect(sheet.right, label).toBeLessThanOrEqual(width + 1);
      }
      // The hand note of pot and roaster: at one place on wide screens.
      const [pot, roaster] = [sheets[2], sheets[3]];
      expect(pot.noteTop, `note at ${width}`).not.toBeNull();
      if (!phone) expect(roaster.noteTop, `note at ${width}`).toBe(pot.noteTop);
      // The sheet is as tall as its fullest piece needs and no taller: one
      // sheet fills it down to the bottom padding, and it is lower than before.
      const fullest = phone ? sheets.filter((sheet) => sheet.kind !== 'pot') : sheets;
      expect(Math.min(...fullest.map((sheet) => sheet.blank)), `blank at ${width}`).toBeLessThan(
        48,
      );
      if (HEIGHT_BEFORE[width]) {
        expect(first.height, `height at ${width}`).toBeLessThan(HEIGHT_BEFORE[width] - 100);
      }
    }
  });

  test('the hidden sheets are out of the tab order and the accessibility tree', async ({
    page,
  }, testInfo) => {
    test.skip(isMobile(testInfo.project.name), 'keyboard');
    const wall = await openWall(page, 1280);
    await wall.locator('#tool-wall-EQ-03').focus();
    await page.keyboard.press('ArrowRight');
    await expect(page.locator('[data-tool-sheet="roaster"]')).toBeVisible();
    await expect(page.locator('[data-tool-sheet="pot"]')).toBeHidden();
    // Tab goes from the plate into the links of the shown sheet only.
    await expect(page.locator('[data-tool-sheet="roaster"] .tool-wall__use').first()).toBeVisible();
    await page.keyboard.press('Tab');
    const focused = await page.evaluate(
      () => document.activeElement?.closest<HTMLElement>('[data-tool-sheet]')?.dataset.toolSheet,
    );
    expect(focused).toBe('roaster');
    await expect(page.getByRole('region', { name: /^Datenblatt/ })).toHaveCount(1);
  });
});
