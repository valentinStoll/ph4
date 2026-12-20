import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import type { Page } from '@playwright/test';
import { test, expect } from './fixtures';
import { basePath } from '../scripts/serve-dist.mjs';

// Work-step drawings built into the site (Valentin, 2026-12-20; table
// src/lib/stepDrawings.ts `stepGraphicsOf`, src/components/StepGraphics.astro,
// drawings in src/components/step-graphics/): which step of which recipe
// shows which drawing, that the step text says it, that nothing moves on a
// switch of plan, amount or flour, and that the PDFs stay without them.
const recipeUrl = (slug: string, query = '') => `${basePath()}rezepte/${slug}/${query}`;
const isMobile = (projectName: string) => projectName.startsWith('mobile');

async function openPage(page: Page, url: string) {
  await page.goto(url);
  await page.evaluate(() => document.fonts.ready);
}

const STRETCH_FOLD = ['01'];
/** Dehnen, then Falten (Coil Folds): the fold steps of every bread but the toast. */
const FOLDS = ['01', '02'];
const SHAPING = ['03', '08'];
const INTO_THE_POT = ['05', '06'];

/** Slug → plan → step number → drawings (file numbers, in the order shown). */
const PLACES: Record<string, Record<string, Record<string, string[]>>> = {
  'br-01-weizenbrot': {
    nacht: { '060': FOLDS, '070': SHAPING, '090': INTO_THE_POT },
    tag: { '050': FOLDS, '060': SHAPING, '090': INTO_THE_POT },
  },
  'br-02-vollkornbrot': {
    nacht: { '060': FOLDS, '070': SHAPING, '090': INTO_THE_POT },
    tag: { '050': FOLDS, '060': SHAPING, '090': INTO_THE_POT },
  },
  'br-03-roggenmischbrot': {
    nacht: { '060': FOLDS, '070': SHAPING, '090': INTO_THE_POT },
    tag: { '050': FOLDS, '060': SHAPING, '090': INTO_THE_POT },
  },
  // "Dann straff formen" names neither rolling up nor the pull on the bench: no shaping drawing.
  'br-04-saatenbrot': {
    nacht: { '070': FOLDS, '110': INTO_THE_POT },
    tag: { '060': FOLDS, '110': INTO_THE_POT },
  },
  // The toast: one round of Dehnen in its Stockgare, no Coil Folds; it bakes in the tin.
  'br-05-sauerteig-toast': { nacht: { '060': STRETCH_FOLD }, tag: { '050': STRETCH_FOLD } },
  'br-06-focaccia': { nacht: { '040': FOLDS }, tag: { '030': FOLDS } },
  'br-07-ciabatta': { nacht: { '060': FOLDS }, tag: { '050': FOLDS } },
};

/** What the text of a step says, word for word, where a drawing stands. */
const SAID: Record<string, string[]> = {
  '01': ['Dehnen'],
  '02': ['Coil Folds'],
  '03': ['falten, aufrollen'],
  '08': ['auf der unbemehlten Fläche zu dir ziehen, bis die Oberfläche straff ist'],
  '05': ['stürzen', 'einschneiden', 'mit Deckel'],
  '06': ['mit Deckel bei', 'ohne Deckel bei'],
};

/** The work-step drawings of the visible plan, step by step, with what the page shows of them. */
const shownGraphics = (page: Page) =>
  page.evaluate(() => {
    const plain = (text: string | null | undefined) =>
      (text ?? '').replace(/[⁠​﻿]/g, '').replace(/\s+/g, ' ').trim();
    const table = document.querySelector<HTMLElement>('.work-plan__table:not([hidden])')!;
    const tableBox = table.getBoundingClientRect();
    return [...table.querySelectorAll<HTMLElement>('.work-plan__graphics-row')].map((row) => {
      const stepRow = row.previousElementSibling as HTMLElement;
      const stepBox = stepRow.getBoundingClientRect();
      const rowBox = row.getBoundingClientRect();
      const figures = [...row.querySelectorAll<HTMLElement>('figure[data-step-graphic]')];
      return {
        step: row.dataset.step,
        stepNumber: plain(stepRow.querySelector('.work-plan__number')?.textContent),
        stepText: plain(stepRow.querySelector('.work-plan__step-text')?.textContent),
        graphics: figures.map((figure) => figure.dataset.stepGraphic),
        // Right under its step, inside the table, each figure with a size.
        gapToStep: Math.round(rowBox.top - stepBox.bottom),
        insideTable: rowBox.left >= tableBox.left - 0.5 && rowBox.right <= tableBox.right + 0.5,
        sizes: figures.map((figure) => {
          const box = figure.getBoundingClientRect();
          return [Math.round(box.width), Math.round(box.height)];
        }),
        figuresInside: figures.every((figure) =>
          [...figure.querySelectorAll('svg.drawing')].every((svg) => {
            const box = svg.getBoundingClientRect();
            return box.left >= tableBox.left - 0.5 && box.right <= tableBox.right + 0.5;
          }),
        ),
        // Frames side by side in the first line of the first figure.
        framesInFirstLine: (() => {
          const frames = [...figures[0].querySelectorAll<HTMLElement>('li, [data-lid]')];
          return frames.filter(
            (frame) => frame.getBoundingClientRect().top === frames[0].getBoundingClientRect().top,
          ).length;
        })(),
        notes: figures.map((figure) => plain(figure.textContent)),
        drafts: figures.every((figure) => plain(figure.textContent).includes('entwurf')),
        spoken: figures.every(
          (figure) =>
            plain(figure.querySelector('figcaption')?.textContent).length > 0 &&
            [...figure.querySelectorAll('svg')].every(
              (svg) => svg.getAttribute('aria-hidden') === 'true',
            ),
        ),
        animations: figures.flatMap((figure) => figure.getAnimations({ subtree: true })).length,
      };
    });
  });

for (const [slug, plans] of Object.entries(PLACES)) {
  for (const [plan, places] of Object.entries(plans)) {
    test(`${slug}, plan ${plan}: the work-step drawings stand under the steps that say them`, async ({
      page,
    }, testInfo) => {
      await openPage(page, recipeUrl(slug, `?plan=${plan}`));
      const rows = await shownGraphics(page);
      expect(Object.fromEntries(rows.map((row) => [row.step, row.graphics]))).toEqual(places);
      for (const row of rows) {
        expect(row.stepNumber, 'the row above is its step').toBe(row.step);
        for (const graphic of row.graphics)
          for (const said of SAID[graphic!])
            expect(row.stepText, `${row.step}: drawing ${graphic}`).toContain(said);
        expect(row.gapToStep, 'right under its step').toBe(0);
        expect(row.insideTable).toBe(true);
        expect(row.figuresInside, 'no frame leaves the table').toBe(true);
        for (const [width, height] of row.sizes) {
          expect(width).toBeGreaterThan(160);
          expect(height).toBeGreaterThan(100);
        }
        expect(row.drafts, 'every drawing marks its words as a draft').toBe(true);
        expect(row.spoken, 'text alternative, SVGs hidden from assistive technology').toBe(true);
        expect(row.animations, 'static').toBe(0);
        // 01 has three frames: all in one line on a laptop, two at 1280 and on a phone.
        if (row.graphics[0] === '01') {
          const expected = testInfo.project.name.startsWith('laptop') ? 3 : 2;
          expect(row.framesInFirstLine).toBe(expected);
        }
      }
      // Every step that says "Dehnen und Falten" has drawings 01 and 02 (it also
      // says "Coil Folds"); the page never shows 04 "Vernähen" (no step says it)
      // or 07 (starter page).
      const steps = await page
        .locator('.work-plan__table:not([hidden]) .work-plan__row')
        .evaluateAll((stepRows) =>
          stepRows.map((stepRow) => ({
            number: stepRow.querySelector('.work-plan__number')?.textContent ?? '',
            text: stepRow.querySelector('.work-plan__step-text')?.textContent ?? '',
          })),
        );
      for (const step of steps.filter(({ text }) => text.includes('Dehnen und Falten')))
        expect(places[step.number], step.number).toEqual(FOLDS);
      for (const absent of ['04', '07'])
        await expect(page.locator(`[data-step-graphic="${absent}"]`)).toHaveCount(0);
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
        ),
      ).toBe(0);
    });
  }
}

test('"insgesamt 4×" stands at Dehnen und Falten only where the step says "pro Runde 4 Züge"', async ({
  page,
}) => {
  for (const slug of Object.keys(PLACES)) {
    await openPage(page, recipeUrl(slug));
    for (const row of await shownGraphics(page)) {
      if (row.graphics[0] !== '01') continue;
      expect(row.notes[0].includes('insgesamt 4×'), slug).toBe(
        row.stepText.includes('pro Runde 4 Züge'),
      );
      expect(row.notes[0].includes('insgesamt viermal'), slug).toBe(
        row.stepText.includes('pro Runde 4 Züge'),
      );
      expect(row.notes[0]).toContain('schüssel ¼ drehen');
    }
  }
});

test('Backen shows the times and temperatures of its own step, in both plans', async ({ page }) => {
  for (const slug of Object.keys(PLACES)) {
    for (const plan of ['nacht', 'tag']) {
      if (!Object.values(PLACES[slug][plan]).includes(INTO_THE_POT)) continue;
      await openPage(page, recipeUrl(slug, `?plan=${plan}`));
      const bake = (await shownGraphics(page)).find((row) => row.graphics.includes('06'))!;
      const said =
        /(\d+(?:–\d+)?)\smin mit Deckel bei (\d+)\s°C, dann (\d+(?:–\d+)?)\smin ohne Deckel bei (\d+)\s°C/.exec(
          bake.stepText,
        )!;
      const shown = await page
        .locator('.work-plan__table:not([hidden]) [data-step-graphic="06"] [data-lid]')
        .evaluateAll((phases) =>
          phases.map((phase) => (phase.textContent ?? '').replace(/\s+/g, ' ').trim()),
        );
      expect(shown).toHaveLength(2);
      expect(shown[0], `${slug} ${plan}`).toContain(`${said[2]} °C`);
      expect(shown[0]).toContain(`${said[1]} min`);
      expect(shown[1]).toContain(`${said[4]} °C`);
      expect(shown[1]).toContain(`${said[3]} min`);
      // The times are this recipe's own: no "zeiten aus BR-01".
      expect(bake.notes.join(' ')).not.toContain('zeiten aus');
    }
  }
});

test('both plans render their drawings with ids of their own, and the visible one finds its rasters', async ({
  page,
}) => {
  await openPage(page, recipeUrl('br-01-weizenbrot', '?plan=tag'));
  const ids = await page.evaluate(() =>
    [...document.querySelectorAll('.work-plan [id]')].map((element) => element.id),
  );
  expect(ids.length).toBeGreaterThan(0);
  expect(new Set(ids).size, 'no id twice').toBe(ids.length);
  // Every reference of the visible plan points at a definition inside the visible plan.
  const references = await page.evaluate(() => {
    const table = document.querySelector<HTMLElement>('.work-plan__table:not([hidden])')!;
    const idOf = (value: string) => /#([\w-]+)/.exec(value)?.[1] ?? '';
    const clipped = [...table.querySelectorAll('[data-step-graphic] [clip-path]')].map((element) =>
      idOf(element.getAttribute('clip-path')!),
    );
    const filled = [
      ...table.querySelectorAll<SVGElement>('.step-graphic-05__dough, .step-graphic-06__dough'),
    ].map((element) => idOf(getComputedStyle(element).fill));
    return [...clipped, ...filled].map((id) => ({
      id,
      inVisiblePlan: !!id && table.contains(document.getElementById(id)),
    }));
  });
  expect(references.length).toBeGreaterThan(10);
  for (const reference of references) expect(reference.inVisiblePlan, reference.id).toBe(true);
});

/** Size of every drawing row of the visible plan and where it starts in the table. */
const graphicRowBoxes = (page: Page) =>
  page.evaluate(() => {
    const table = document.querySelector<HTMLElement>('.work-plan__table:not([hidden])')!;
    return [...table.querySelectorAll<HTMLElement>('.work-plan__graphics-row')].map((row) => {
      const box = row.getBoundingClientRect();
      return {
        step: row.dataset.step,
        width: Math.round(box.width),
        height: Math.round(box.height),
      };
    });
  });

test('the drawings keep their size at every amount and with every flour', async ({ page }) => {
  // The ciabatta's step texts follow the amount, the Weizenbrot has three flour variants.
  for (const [slug, queries] of [
    ['br-07-ciabatta', ['', '?menge=0.5', '?menge=0.75', '?menge=1.5', '?menge=2']],
    ['br-01-weizenbrot', ['', '?menge=2', '?variante=mild', '?variante=herzhaft']],
  ] as const) {
    await openPage(page, recipeUrl(slug, queries[0]));
    const atDefault = await graphicRowBoxes(page);
    expect(atDefault.length).toBeGreaterThan(0);
    for (const query of queries.slice(1)) {
      await openPage(page, recipeUrl(slug, query));
      expect(await graphicRowBoxes(page), `${slug}${query}`).toEqual(atDefault);
    }
  }
});

test('switching the plan and back: the drawings stand where they stood, nothing is left over', async ({
  page,
}, testInfo) => {
  test.skip(isMobile(testInfo.project.name), 'same script; the phone is covered by the addresses');
  await openPage(page, recipeUrl('br-01-weizenbrot'));
  const positions = () =>
    page.evaluate(() => {
      const table = document.querySelector<HTMLElement>('.work-plan__table:not([hidden])')!;
      const top = table.getBoundingClientRect().top;
      return [...table.querySelectorAll<HTMLElement>('figure[data-step-graphic]')].map((figure) => {
        const box = figure.getBoundingClientRect();
        return [figure.dataset.stepGraphic, Math.round(box.top - top), Math.round(box.height)];
      });
    });
  const before = await positions();
  expect(before.map(([graphic]) => graphic)).toEqual(['01', '02', '03', '08', '05', '06']);
  const other = page.locator('[data-recipe-option="plan"][data-value="tag"]').first();
  await other.click();
  await expect(page.locator('.work-plan__table[data-plan="tag"]')).toBeVisible();
  const inOtherPlan = await positions();
  expect(inOtherPlan.map(([graphic]) => graphic)).toEqual(['01', '02', '03', '08', '05', '06']);
  // Same drawings, same heights in both plans.
  expect(inOtherPlan.map(([, , height]) => height)).toEqual(before.map(([, , height]) => height));
  await page.locator('[data-recipe-option="plan"][data-value="nacht"]').first().click();
  await expect(page.locator('.work-plan__table[data-plan="nacht"]')).toBeVisible();
  expect(await positions()).toEqual(before);
});

test('the phase header spans its steps and their drawing rows', async ({ page }, testInfo) => {
  test.skip(isMobile(testInfo.project.name), 'the phone shows the phase as a heading line');
  await openPage(page, recipeUrl('br-01-weizenbrot'));
  const runs = await page
    .locator('.work-plan__table:not([hidden]) .work-plan__phase-run')
    .evaluateAll((bodies) =>
      bodies.map((body) => ({
        rows: body.querySelectorAll(':scope > tr').length,
        span: Number(body.querySelector('th')?.getAttribute('rowspan')),
        headerBottom: Math.round(body.querySelector('th')!.getBoundingClientRect().bottom),
        bottom: Math.round(body.getBoundingClientRect().bottom),
      })),
    );
  for (const run of runs) {
    expect(run.span).toBe(run.rows);
    expect(run.headerBottom).toBe(run.bottom);
  }
});

test('starter page: "Starter füttern" stands first under "So füttere ich ihn"', async ({
  page,
}) => {
  await openPage(page, `${basePath()}starter/`);
  const figure = page.locator('.starter-work [data-step-graphic="07"]');
  await expect(figure).toHaveCount(1);
  await expect(figure).toBeVisible();
  await expect(page.locator('[data-step-graphic]')).toHaveCount(1);
  const layout = await page.evaluate(() => {
    const drawing = document.querySelector<HTMLElement>('[data-starter-feeding]')!;
    const heading = document.querySelector<HTMLElement>('#fuettern')!;
    const sections = document.querySelector<HTMLElement>('.starter-work__sections')!;
    const work = document.querySelector<HTMLElement>('.starter-work')!;
    const frames = [...drawing.querySelectorAll<HTMLElement>('li')];
    return {
      afterHeading: drawing.getBoundingClientRect().top >= heading.getBoundingClientRect().bottom,
      beforeSections:
        drawing.getBoundingClientRect().bottom <= sections.getBoundingClientRect().top,
      inside:
        frames.every(
          (frame) =>
            frame.getBoundingClientRect().right <= work.getBoundingClientRect().right + 0.5,
        ) && frames.length === 4,
      rule: getComputedStyle(sections).borderTopStyle,
      ratio: document.querySelector('.parts-list')?.textContent?.includes('1:1:1'),
      text: (drawing.textContent ?? '').replace(/\s+/g, ' '),
      raster: !!document.getElementById('ph4-drawing-dots'),
      animations: drawing.getAnimations({ subtree: true }).length,
      overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
    };
  });
  expect(layout.afterHeading).toBe(true);
  expect(layout.beforeSections).toBe(true);
  expect(layout.inside).toBe(true);
  // No rule under the heading or before the first section (B-095).
  expect(layout.rule).toBe('none');
  // The ratio in the drawing is the one of the content (Fütterung: 1:1:1).
  expect(layout.ratio).toBe(true);
  expect(layout.text.replace(/\s/g, '')).toContain('1:1:1');
  expect(layout.text).toContain('entwurf');
  expect(layout.raster, 'the dot raster "Teig" is on the page').toBe(true);
  expect(layout.animations).toBe(0);
  expect(layout.overflow).toBe(0);
});

test('the PDFs stay without the work-step drawings', ({}, testInfo) => {
  test.skip(testInfo.project.name !== 'desktop', 'file-only check, runs once');
  const sheets = readdirSync('dist/pdf', { withFileTypes: true }).filter((entry) =>
    entry.isDirectory(),
  );
  expect(sheets.length).toBeGreaterThan(0);
  for (const sheet of sheets) {
    const html = readFileSync(join('dist/pdf', sheet.name, 'index.html'), 'utf8');
    expect(html, sheet.name).not.toContain('data-step-graphic');
  }
});
