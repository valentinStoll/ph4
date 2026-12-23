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

/** The sheet that shows, and where its drawing stands in it. */
function shownSheet(page: Page) {
  return page.evaluate(() => {
    const shown = [...document.querySelectorAll<HTMLElement>('.tool-wall__sheet')].filter(
      (sheet) => getComputedStyle(sheet).visibility === 'visible',
    );
    const sheet = shown[0];
    const box = sheet.getBoundingClientRect();
    const drawing = [...sheet.querySelectorAll('.tool-wall__large svg')]
      .map((svg) => svg.getBoundingClientRect())
      .find((rect) => rect.width > 0)!;
    const frame = [...sheet.querySelectorAll<HTMLElement>('.tool-wall__large > span')]
      .map((span) => span.getBoundingClientRect())
      .find((rect) => rect.width > 0)!;
    const label = sheet.querySelector('.tool-wall__label')!.getBoundingClientRect();
    const text = sheet.querySelector('.tool-wall__text')!.getBoundingClientRect();
    const last = sheet.querySelector('.tool-wall__text')!.lastElementChild!.getBoundingClientRect();
    return {
      count: shown.length,
      kind: sheet.dataset.toolSheet!,
      top: Math.round(box.top + window.scrollY),
      height: Math.round(box.height),
      right: box.right,
      frameLeft: Math.round(frame.left - box.left),
      frameWidth: Math.round(frame.width),
      frameHeight: Math.round(frame.height),
      drawingInFrame: drawing.left >= frame.left - 0.5 && drawing.right <= frame.right + 0.5,
      labelTop: Math.round(label.top - box.top),
      textBottom: Math.round(text.bottom - box.top),
      lastBottom: Math.round(last.bottom - box.top),
      pageBottom: document.documentElement.scrollHeight,
    };
  });
}

test.describe('tool wall: one sheet size, every drawing on one axis', () => {
  test('choosing a piece moves nothing: sheet, drawing frame and page stay', async ({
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
      // nur bei manchen springt"): the pot, the one sheet with two
      // paragraphs, is longer than the common size.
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
        // One frame for every drawing: same place, same size; the pieces
        // without measures (jar, blade, mixer) stand in it like the others.
        expect(sheet.frameLeft, label).toBe(first.frameLeft);
        expect(sheet.frameWidth, label).toBe(first.frameWidth);
        expect(sheet.frameHeight, label).toBe(first.frameHeight);
        expect(sheet.drawingInFrame, label).toBe(true);
        // From 1200px "gebraucht in" keeps its place at the foot of the sheet.
        if (width >= 1200) expect(sheet.labelTop, label).toBe(first.labelTop);
        expect(sheet.lastBottom, label).toBeLessThanOrEqual(sheet.textBottom);
        expect(sheet.textBottom, label).toBeLessThanOrEqual(sheet.height);
        expect(sheet.right, label).toBeLessThanOrEqual(width + 1);
      }
    }
  });

  test('the pieces without measures stand on the axis and base line of the others', async ({
    page,
  }, testInfo) => {
    const width = isMobile(testInfo.project.name) ? 390 : 1280;
    const wall = await openWall(page, width);
    const unit = isMobile(testInfo.project.name) ? 1.25 : 2.5;
    const place: Record<string, { centre: number; bottom: number }> = {};
    for (const [index, kind] of [
      [2, 'pot'],
      [5, 'starter-jar'],
      [6, 'blade'],
      [7, 'mixer'],
    ] as const) {
      await wall.locator('.tool-wall__input').nth(index).check({ force: true });
      await expect(page.locator(`[data-tool-sheet="${kind}"]`)).toBeVisible();
      place[kind] = await page.evaluate((shownKind) => {
        const sheet = document.querySelector(`[data-tool-sheet="${shownKind}"]`)!;
        const frame = [...sheet.querySelectorAll('.tool-wall__large > span')]
          .map((span) => span.getBoundingClientRect())
          .find((rect) => rect.width > 0)!;
        const svg = [...sheet.querySelectorAll('.tool-wall__large svg')]
          .map((drawing) => drawing.getBoundingClientRect())
          .find((rect) => rect.width > 0)!;
        return {
          centre: (svg.left + svg.right) / 2 - frame.left,
          bottom: svg.bottom - frame.top,
        };
      }, kind);
    }
    // The measured frame is 160 × 124 units; the piece stands on x = 70,
    // the bare frames end at y = 100.
    for (const kind of ['starter-jar', 'blade', 'mixer']) {
      expect(place[kind].centre, kind).toBeCloseTo(70 * unit, 0);
      expect(place[kind].bottom, kind).toBeCloseTo(100 * unit, 0);
    }
    expect(place.pot.centre).toBeCloseTo(80 * unit, 0);
    expect(place.pot.bottom).toBeCloseTo(124 * unit, 0);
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
