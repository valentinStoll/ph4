import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import type { Page } from '@playwright/test';
import { test, expect } from './fixtures';
import { PROJECT_ROOT, basePath } from '../scripts/serve-dist.mjs';
import { SHEET_TIPS, tipStepIndex } from '../src/content/sheetTips';
import { RECIPE_NOTE_RANK, TIP_RANK, sheetNoteRank } from '../src/lib/sheetNotes';

/*
 * Round "Fehlersuche", agent P (Valentin, 2026-12-23: "Gusseisen auch im PDF
 * einbauen. Generell das PDF dem Stil angleichen, wo es sinnvoll ist."): the
 * drawing sheet carries the cast iron of the recipe page (title, head of the
 * parts list), its rules are ink (Z-04), the code is stencilled, and the
 * labels on the schedule have no frame. Second part (same day): the field
 * "objekt" is an iron plate ("Ja, die Eisenplatte bitte."), the tip stands at
 * its work step ("Jeder Tipp soll beim Schritt stehen, zu dem er gehört."),
 * and the notes leave a full sheet in a fixed order ("Der Tipp bleibt wenn
 * möglich immer drin. […] Allgemeinere, zum Beispiel zum Starter, weichen
 * zuerst.").
 */

const INK = 'rgb(10, 10, 10)';
const PDF_DIR = join(PROJECT_ROOT, 'dist', 'pdf');

async function open(page: Page, path: string) {
  await page.goto(`${basePath()}${path}`);
  await page.evaluate(() => document.fonts.ready);
  await page.waitForSelector('[data-sheet-fitted]', { state: 'attached' });
}

const SHEETS = [
  'br-01-weizenbrot',
  'br-04-saatenbrot-nacht-2x',
  'br-05-sauerteig-toast-nacht-1x',
  'br-06-focaccia',
  'br-07-ciabatta',
];

for (const sheet of SHEETS) {
  test(`${sheet}: iron in the title and on the head, rules in ink`, async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== 'desktop', 'print page, runs once');
    await open(page, `pdf/${sheet}/`);
    const sheetStyle = await page.evaluate(() => {
      const style = (selector: string) => getComputedStyle(document.querySelector(selector)!);
      const title = style('.za__title');
      const head = style('.za__parts-head');
      const titleBox = document.querySelector('.za__title')!.getBoundingClientRect();
      const headBox = document.querySelector('.za__parts-head')!.getBoundingClientRect();
      const plate = style('.za__field--object');
      const plateBox = document.querySelector('.za__field--object')!.getBoundingClientRect();
      return {
        titleImage: title.backgroundImage,
        titleClip: title.backgroundClip,
        titleFill: title.color,
        titleGround: title.backgroundColor,
        titleSize: [titleBox.width, titleBox.height],
        headImage: head.backgroundImage,
        headGround: head.backgroundColor,
        headSize: [headBox.width, headBox.height],
        plateImage: plate.backgroundImage,
        plateGround: plate.backgroundColor,
        plateSize: [plateBox.width, plateBox.height],
        plateLetters: [
          style('.za__field--object .za__field-label').color,
          style('.za__object-name').color,
          style('.za__mark').color,
        ],
        codeFont: style('.za__code').fontFamily,
        rowRule: style('.za__step:not(.za__step--phase) > .za__text').borderTopColor,
        rowRuleWidth: style('.za__step:not(.za__step--phase) > .za__text').borderTopWidth,
        phaseRuleWidth: style('.za__step--phase > .za__text').borderTopWidth,
        partRule: style('.za__part').borderBottomColor,
        chipStroke: style('.sheet-schedule__chip rect').stroke,
      };
    });
    expect(sheetStyle.titleImage).toContain('sheet-iron-title.jpg');
    expect(sheetStyle.titleClip).toBe('text');
    expect(sheetStyle.titleFill).toBe('rgba(0, 0, 0, 0)');
    expect(sheetStyle.titleGround).toBe(INK);
    // The cuts cover their surfaces (640 × 84 and 240 × 36 px).
    expect(sheetStyle.titleSize[0]).toBeLessThanOrEqual(640);
    expect(sheetStyle.titleSize[1]).toBeLessThanOrEqual(84);
    expect(sheetStyle.headImage).toContain('sheet-iron-head.jpg');
    expect(sheetStyle.headGround).toBe(INK);
    expect(sheetStyle.headSize[0]).toBeLessThanOrEqual(240);
    expect(sheetStyle.headSize[1]).toBeLessThanOrEqual(36);
    expect(sheetStyle.plateImage).toContain('sheet-iron-plate.jpg');
    expect(sheetStyle.plateGround).toBe(INK);
    expect(sheetStyle.plateSize[0]).toBeLessThanOrEqual(240);
    expect(sheetStyle.plateSize[1]).toBeLessThanOrEqual(60);
    expect(sheetStyle.plateLetters).toEqual(Array(3).fill('rgb(255, 255, 255)'));
    expect(sheetStyle.codeFont).toContain('Big Shoulders Stencil');
    expect(sheetStyle.rowRule).toBe(INK);
    expect(sheetStyle.rowRuleWidth).toBe('1px');
    expect(sheetStyle.phaseRuleWidth).toBe('2px');
    expect(sheetStyle.partRule).toBe(INK);
    expect(sheetStyle.chipStroke).toBe('none');
  });
}

test('every PDF embeds the three iron cuts as JPEG and stays small', ({}, testInfo) => {
  test.skip(testInfo.project.name !== 'desktop', 'once is enough');
  const files = readdirSync(PDF_DIR).filter((name) => name.endsWith('.pdf'));
  expect(files.length).toBeGreaterThan(100);
  for (const file of files) {
    const pdf = readFileSync(join(PDF_DIR, file));
    expect(pdf.toString('latin1').match(/\/Filter\s*\/DCTDecode/g) ?? [], file).toHaveLength(3);
    expect(pdf.length, file).toBeLessThan(200 * 1024);
  }
});

const TIP_SHEETS = [
  ['br-01-weizenbrot', 'BR-01', /gärkorb/],
  ['br-02-halbvollkornbrot-tag-1x', 'BR-02', /gärkorb/],
  ['br-03-weizenroggenbrot', 'BR-03', /gärkorb/],
  ['br-04-saatenbrot-nacht-2x', 'BR-04', /gärkorb/],
  ['br-05-sauerteig-toast', 'BR-05', /butter/],
  ['br-05-sauerteig-toast-nacht-1x', 'BR-05', /butter/],
  ['br-06-focaccia', 'BR-06', /topf mit backpapier/],
  ['br-06-focaccia-nacht-1x', 'BR-06', /topf mit backpapier/],
  ['br-07-ciabatta', 'BR-07', /bemehlte fläche/],
  ['br-07-ciabatta-nacht-2x', 'BR-07', /bemehlte fläche/],
] as const;

for (const [sheet, code, stepWords] of TIP_SHEETS) {
  test(`${sheet}: the tip stands at its step, once, and no line under the plan`, async ({
    page,
  }, testInfo) => {
    test.skip(testInfo.project.name !== 'desktop', 'print page, runs once');
    await open(page, `pdf/${sheet}/`);
    const tip = page.locator('[data-sheet-tip]');
    await expect(tip).toHaveCount(1);
    await expect(tip).toHaveText(`tipp: ${SHEET_TIPS[code]}`);
    const step = page.locator('.za__step', { has: tip });
    await expect(step.locator('.za__text')).toHaveText(stepWords);
    await expect(page.locator('[data-pdf-sheet]').getByText(SHEET_TIPS[code]!)).toHaveCount(1);
    // The closing line is the last thing of the work plan.
    await expect(page.locator('[data-fit-zone="arbeitsplan"] > :last-child')).toHaveClass(
      /za__closing/,
    );
  });
}

test('a full sheet keeps its tip and lets the general notes go first', async ({
  page,
}, testInfo) => {
  test.skip(testInfo.project.name !== 'desktop', 'print page, runs once');
  for (const [sheet] of TIP_SHEETS) {
    await open(page, `pdf/${sheet}/`);
    // The page as built carries every note of the plan; the fitted page what stayed.
    const { all, kept } = await page.evaluate(async () => {
      const ranks = (root: ParentNode) =>
        [...root.querySelectorAll<HTMLElement>('[data-sheet-note]')].map((note) =>
          Number(note.dataset.dropRank),
        );
      const built = new DOMParser().parseFromString(
        await (await fetch(location.href)).text(),
        'text/html',
      );
      return { all: ranks(built), kept: ranks(document) };
    });
    const left = [...all];
    for (const rank of kept) left.splice(left.indexOf(rank), 1);
    expect(kept, sheet).toContain(TIP_RANK);
    expect(left, sheet).not.toContain(TIP_RANK);
    // Whatever left first is at most as important as the least important
    // note that never left (later ones may have come back where they fit).
    if (left.length > 0 && kept.length > 0)
      expect(Math.min(...left), sheet).toBeLessThanOrEqual(Math.min(...kept, RECIPE_NOTE_RANK));
  }
});

test('drop order of the notes and the step of the tip', () => {
  expect(
    sheetNoteRank(
      'ich setze immer deutlich mehr an. wenn ich 120 g brauche, mache ich etwa 200 g.',
    ),
  ).toBe(0);
  expect(
    sheetNoteRank('autolyse lasse ich meistens weg. der starter kommt bei mir direkt mit rein.'),
  ).toBe(1);
  expect(sheetNoteRank('das salz gebe ich meistens direkt vor dem ersten falten dazu.')).toBe(2);
  expect(
    sheetNoteRank('meistens ist die erste runde nur dehnen, danach mache ich coil folds'),
  ).toBe(3);
  expect(sheetNoteRank('nasse hände, sonst klebt alles.')).toBe(RECIPE_NOTE_RANK);
  expect(TIP_RANK).toBeGreaterThan(RECIPE_NOTE_RANK);

  const step = (line: string, bake = false) => ({ line, text: line, bake });
  expect(
    tipStepIndex('BR-01', [
      step('starter raus'),
      step('naht oben in den gärkorb'),
      step('backen', true),
    ]),
  ).toBe(1);
  // No step names the thing: the last step before the oven.
  expect(tipStepIndex('BR-01', [step('a'), step('b'), step('backen', true), step('c')])).toBe(1);
  expect(tipStepIndex('BR-99', [step('a')])).toBeUndefined();
});
