import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import type { Page } from '@playwright/test';
import { test, expect } from './fixtures';
import YAML from 'yaml';
import { basePath } from '../scripts/serve-dist.mjs';
import type { RecipePlan } from '../src/lib/recipes';
import { stepGraphicsOf } from '../src/lib/stepDrawings';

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
  // Since 2026-12-20 the Saatenbrot is shaped in the words of the other loaves.
  'br-04-saatenbrot': {
    nacht: { '070': FOLDS, '080': SHAPING, '110': INTO_THE_POT },
    tag: { '060': FOLDS, '070': SHAPING, '110': INTO_THE_POT },
  },
  // The toast: one round of Dehnen in its Stockgare, no Coil Folds; it bakes in the tin.
  // Its kneading machine (09) and the loaves' Vernähen (04) are registered for the
  // work-plan rebuild and not shown yet (src/lib/stepDrawings.ts, PENDING_GRAPHIC_KINDS).
  'br-05-sauerteig-toast': { nacht: { '060': STRETCH_FOLD }, tag: { '050': STRETCH_FOLD } },
  'br-06-focaccia': { nacht: { '040': FOLDS }, tag: { '030': FOLDS } },
  'br-07-ciabatta': { nacht: { '060': FOLDS }, tag: { '050': FOLDS } },
};

/**
 * What a step says, word for word, where a drawing stands: in its text, or
 * (lowercase) in one of its margin notes. Since 2026-12-20 the Coil Folds
 * stand in a handwritten note of the fold step.
 */
const SAID: Record<string, string[]> = {
  '01': ['Dehnen'],
  '02': ['coil folds'],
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
        stepNotes: [...stepRow.querySelectorAll('.margin-note:not([hidden])')]
          .map((note) => plain(note.textContent))
          .join(' '),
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
            expect(
              `${row.stepText} ${row.stepNotes.toLowerCase()}`,
              `${row.step}: drawing ${graphic}`,
            ).toContain(said);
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
      // Every step that says "Dehnen und Falten" has drawings 01 and 02 (its
      // note says "coil folds"); the page does not show 04 "Vernähen" yet (it
      // waits for the work-plan rebuild) nor 07 (starter page).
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

test('registered for the work-plan rebuild: Vernähen, the kneading machine, "4–5× von allen Seiten"', ({}, testInfo) => {
  test.skip(testInfo.project.name !== 'desktop', 'file-only check, runs once');
  const plansOf = (slug: string): RecipePlan[] =>
    YAML.parse(readFileSync(`src/content/recipes/${slug}.md`, 'utf8').split(/^---$/m)[1]).plans;
  const kindsAt = (code: string, slug: string, withPending: boolean) =>
    Object.fromEntries(
      plansOf(slug).map((plan) => [
        plan.id,
        Object.fromEntries(
          Object.entries(stepGraphicsOf(code, plan, { withPending })).map(([number, graphics]) => [
            number,
            graphics.map((graphic) => graphic.kind),
          ]),
        ),
      ]),
    );
  // 04 after the two shaping drawings of the loaves; the Saatenbrot at its basket step.
  for (const [code, slug] of [
    ['BR-01', 'br-01-weizenbrot'],
    ['BR-02', 'br-02-vollkornbrot'],
    ['BR-03', 'br-03-roggenmischbrot'],
  ]) {
    const kinds = kindsAt(code, slug, true);
    expect(kinds.nacht['070']).toEqual(['roll-up', 'bench-tension', 'stitch']);
    expect(kinds.tag['060']).toEqual(['roll-up', 'bench-tension', 'stitch']);
  }
  const seeds = kindsAt('BR-04', 'br-04-saatenbrot', true);
  expect([seeds.nacht['080'], seeds.nacht['090']]).toEqual([
    ['roll-up', 'bench-tension'],
    ['stitch'],
  ]);
  expect([seeds.tag['070'], seeds.tag['080']]).toEqual([['roll-up', 'bench-tension'], ['stitch']]);
  // The toast: the kneading machine at its kneading step.
  const toast = kindsAt('BR-05', 'br-05-sauerteig-toast', true);
  expect(toast.tag['040']).toEqual(['kneader']);
  expect(toast.nacht['050']).toEqual(['kneader']);
  // Without `withPending` (what StepGraphics renders today) none of them, and no empty step.
  expect(kindsAt('BR-05', 'br-05-sauerteig-toast', false).tag['040']).toBeUndefined();
  expect(kindsAt('BR-01', 'br-01-weizenbrot', false).nacht['070']).toEqual([
    'roll-up',
    'bench-tension',
  ]);
  // Focaccia and Ciabatta: the line under 01 in Valentin's words.
  for (const [code, slug] of [
    ['BR-06', 'br-06-focaccia'],
    ['BR-07', 'br-07-ciabatta'],
  ]) {
    for (const plan of plansOf(slug)) {
      const stretch = Object.values(stepGraphicsOf(code, plan))
        .flat()
        .find((graphic) => graphic.kind === 'stretch-fold');
      expect(stretch, `${code} ${plan.id}`).toEqual({
        kind: 'stretch-fold',
        total: '4–5× von allen Seiten',
      });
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
    // The rasters are defined once on the page (DrawingPatterns), outside the plans.
    const filled = [
      ...table.querySelectorAll<SVGElement>('[data-step-graphic] .drawing__dots'),
    ].map((element) => idOf(getComputedStyle(element).fill));
    return {
      clipped: clipped.map((id) => ({
        id,
        inVisiblePlan: !!id && table.contains(document.getElementById(id)),
      })),
      rasters: [...new Set(filled)].map((id) => ({
        id,
        onPage: document.getElementById(id)?.tagName.toLowerCase() === 'pattern',
      })),
    };
  });
  expect(references.clipped.length).toBeGreaterThan(10);
  for (const reference of references.clipped)
    expect(reference.inVisiblePlan, reference.id).toBe(true);
  // Dough at 1px per unit and at 1.5px per unit (drawings 05 and 06): one raster each.
  expect(references.rasters.map(({ id }) => id).sort()).toEqual([
    'ph4-drawing-dots',
    'ph4-drawing-dots-150',
  ]);
  for (const raster of references.rasters) expect(raster.onPage, raster.id).toBe(true);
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
  // In the work column once; the Schriftfeld shows its jar a second time
  // (StarterCardDrawing, tests/objektkarte.spec.ts).
  await expect(page.locator('.starter-work [data-step-graphic]')).toHaveCount(1);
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
