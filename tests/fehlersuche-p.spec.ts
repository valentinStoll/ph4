import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import type { Page } from '@playwright/test';
import { test, expect } from './fixtures';
import { PROJECT_ROOT, basePath } from '../scripts/serve-dist.mjs';

/*
 * Round "Fehlersuche", agent P (Valentin, 2026-12-23: "Gusseisen auch im PDF
 * einbauen. Generell das PDF dem Stil angleichen, wo es sinnvoll ist."): the
 * drawing sheet carries the cast iron of the recipe page (title, head of the
 * parts list), its rules are ink (Z-04), the code is stencilled, and the
 * labels on the schedule have no frame.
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
      return {
        titleImage: title.backgroundImage,
        titleClip: title.backgroundClip,
        titleFill: title.color,
        titleGround: title.backgroundColor,
        titleSize: [titleBox.width, titleBox.height],
        headImage: head.backgroundImage,
        headGround: head.backgroundColor,
        headSize: [headBox.width, headBox.height],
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
    expect(sheetStyle.codeFont).toContain('Big Shoulders Stencil');
    expect(sheetStyle.rowRule).toBe(INK);
    expect(sheetStyle.rowRuleWidth).toBe('1px');
    expect(sheetStyle.phaseRuleWidth).toBe('2px');
    expect(sheetStyle.partRule).toBe(INK);
    expect(sheetStyle.chipStroke).toBe('none');
  });
}

test('every PDF embeds the two iron cuts as JPEG and stays small', ({}, testInfo) => {
  test.skip(testInfo.project.name !== 'desktop', 'once is enough');
  const files = readdirSync(PDF_DIR).filter((name) => name.endsWith('.pdf'));
  expect(files.length).toBeGreaterThan(100);
  for (const file of files) {
    const pdf = readFileSync(join(PDF_DIR, file));
    expect(pdf.toString('latin1').match(/\/Filter\s*\/DCTDecode/g) ?? [], file).toHaveLength(2);
    expect(pdf.length, file).toBeLessThan(160 * 1024);
  }
});
