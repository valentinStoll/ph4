import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import type { Page } from '@playwright/test';
import { test, expect } from './fixtures';
import YAML from 'yaml';
import { basePath } from '../scripts/serve-dist.mjs';
import type { RecipePlan } from '../src/lib/recipes';
import { stepPicturesOf } from '../src/lib/stepDrawings';

// Work-step drawings built into the site (Valentin, 2026-12-20; table
// src/lib/stepDrawings.ts `stepGraphicsOf`, drawings in
// src/components/step-graphics/): which step of which recipe shows which
// drawing, that the step text says it, that nothing moves on a switch of
// plan, amount or flour, and that the PDFs stay without them. Since the
// work-plan rebuild they stand in the step carousel of their step
// (StepCarousel.astro; how it behaves: tests/step-carousel.spec.ts).
const recipeUrl = (slug: string, query = '') => `${basePath()}rezepte/${slug}/${query}`;
const isMobile = (projectName: string) => projectName.startsWith('mobile');

async function openPage(page: Page, url: string) {
  await page.goto(url);
  await page.evaluate(() => document.fonts.ready);
}

const STRETCH_FOLD = ['01'];
/** Dehnen, then Falten (Coil Folds): the fold steps of every bread but the toast. */
const FOLDS = ['01', '02'];
/** Einrollen, Spannen, then Vernähen in the basket. */
const SHAPING = ['03', '08', '04'];
const INTO_THE_POT = ['05', '06'];
/** The bake outside the pot: drawing 06 with the bread's own temperature. */
const OVEN = ['06'];
/**
 * Drawings 10 "Saatenkruste" and 11 "Fingerprobe" (Valentin's text pass,
 * 2026-12-22, orders 5 and 6; tests/texte-g.spec.ts): the seed crust before
 * "Vernähen" at the Saatenbrot's basket step, the finger test at the
 * "Stückgare im Gärkorb" of the day plans.
 */
const POKE_TEST = ['11'];

/**
 * Slug → plan → step number → drawings (file numbers, in the order shown).
 * Step numbers of Valentin's text pass (2026-12-22): every plan starts with
 * the evening feed, the rests after starter and salt are gone.
 */
const PLACES: Record<string, Record<string, Record<string, string[]>>> = {
  'br-01-weizenbrot': {
    nacht: { '060': FOLDS, '070': SHAPING, '090': INTO_THE_POT },
    tag: { '060': FOLDS, '070': SHAPING, '080': POKE_TEST, '100': INTO_THE_POT },
  },
  'br-02-halbvollkornbrot': {
    nacht: { '060': FOLDS, '070': SHAPING, '090': INTO_THE_POT },
    tag: { '060': FOLDS, '070': SHAPING, '080': POKE_TEST, '100': INTO_THE_POT },
  },
  'br-03-weizenroggenbrot': {
    nacht: { '060': FOLDS, '070': SHAPING, '090': INTO_THE_POT },
    tag: { '060': FOLDS, '070': SHAPING, '080': POKE_TEST, '100': INTO_THE_POT },
  },
  // The Saatenbrot is shaped in the words of the other loaves and stitched at
  // the next step, in the basket with its seeds.
  'br-04-saatenbrot': {
    nacht: { '070': FOLDS, '080': ['03', '08'], '090': ['10', '04'], '110': INTO_THE_POT },
    tag: {
      '070': FOLDS,
      '080': ['03', '08'],
      '090': ['10', '04'],
      '100': POKE_TEST,
      '120': INTO_THE_POT,
    },
  },
  // The toast: the kneading machine, one round of Dehnen (no Coil Folds), the tin in the oven.
  'br-05-sauerteig-toast': {
    // Valentin, 2026-12-23: the toast night plan has no feeding the evening
    // before, so its steps are one number earlier than the same-day plan's.
    nacht: { '050': ['09'], '060': STRETCH_FOLD, '100': OVEN },
    tag: { '060': ['09'], '070': STRETCH_FOLD, '100': OVEN },
  },
  'br-06-focaccia': { nacht: { '060': FOLDS, '090': OVEN }, tag: { '060': FOLDS, '080': OVEN } },
  'br-07-ciabatta': { nacht: { '060': FOLDS, '100': OVEN }, tag: { '060': FOLDS, '080': OVEN } },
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
  // Valentin, 2026-12-20: the step does not say "die Naht vernähen" (draft sentence).
  '04': ['im Wechsel von links und von rechts über die Naht ziehen'],
  '09': ['kneten'],
  '10': [
    'oben kurz anfeuchten',
    'in eine Schüssel mit Leinsamen drücken',
    'mit der Saatenseite nach unten in den Gärkorb legen',
  ],
  '11': ['Stückgare im Gärkorb', 'Fingerprobe', 'langsam zurückfedert'],
  '05': ['stürzen', 'einschneiden', 'mit Deckel'],
  // Every bake names its temperature; what else it says is checked per bread below.
  '06': ['°C'],
};

/** The work-step drawings of the visible plan, step by step, with what the page shows of them. */
const shownGraphics = (page: Page) =>
  page.evaluate(() => {
    const plain = (text: string | null | undefined) =>
      (text ?? '').replace(/[⁠​﻿]/g, '').replace(/\s+/g, ' ').trim();
    const table = document.querySelector<HTMLElement>('.work-plan__table:not([hidden])')!;
    const tableBox = table.getBoundingClientRect();
    return [...table.querySelectorAll<HTMLElement>('[data-step-carousel]')]
      .map((carousel) => {
        const stepRow = carousel.closest<HTMLElement>('.work-plan__row')!;
        const cell = carousel.closest<HTMLElement>('td')!;
        const box = carousel.getBoundingClientRect();
        const figures = [...carousel.querySelectorAll<HTMLElement>('figure[data-step-graphic]')];
        return {
          step: carousel.dataset.step,
          stepNumber: plain(stepRow.querySelector('.work-plan__number')?.textContent),
          stepText: plain(stepRow.querySelector('.work-plan__step-text')?.textContent),
          stepNotes: [...stepRow.querySelectorAll('.margin-note:not([hidden])')]
            .map((note) => plain(note.textContent))
            .join(' '),
          graphics: figures.map((figure) => figure.dataset.stepGraphic),
          // In the text cell of its step, inside the table.
          inTextCell: cell.matches('.work-plan__text'),
          insideTable: box.left >= tableBox.left - 0.5 && box.right <= tableBox.right + 0.5,
          framesInside: figures.every((figure) =>
            [...figure.querySelectorAll('svg.drawing')].every((svg) => {
              const frame = svg.getBoundingClientRect();
              return frame.left >= box.left - 0.5 && frame.right <= box.right + 0.5;
            }),
          ),
          // The move of the hands in the dark strip of every frame of the drawing.
          labels: figures.map((figure) =>
            [
              ...new Set(
                [...figure.querySelectorAll('.step-graphic__frame')].map((frame) =>
                  plain(frame.querySelector('.step-graphic__title')?.textContent),
                ),
              ),
            ].join(' | '),
          ),
          notes: figures.map((figure) => plain(figure.textContent)),
          // The words seen at the figure: its dark strips and the words inside its drawings
          // (not the text alternative).
          seen: figures.map((figure) =>
            [...figure.querySelectorAll('.step-graphic__caption, svg text, p')]
              .map((part) => plain(part.textContent))
              .join(' '),
          ),
          // Gone (Valentin, 2026-12-20): note lines, frame numbers and the "entwurf" tag.
          strays: figures.reduce(
            (count, figure) =>
              count +
              figure.querySelectorAll('.step-graphic__note, .step-graphic__number, .draft-tag')
                .length,
            0,
          ),
          spoken: figures.every(
            (figure) =>
              plain(figure.querySelector('figcaption')?.textContent).length > 0 &&
              [...figure.querySelectorAll('svg')].every(
                (svg) => svg.getAttribute('aria-hidden') === 'true',
              ),
          ),
        };
      })
      .filter((row) => row.graphics.length > 0);
  });

/** The title of every drawing: the label above its frames. */
const LABELS: Record<string, string> = {
  '01': 'Dehnen',
  '02': 'Falten (Coil Folds)',
  '03': 'Einrollen',
  '08': 'Spannen',
  '04': 'Vernähen',
  '05': 'Vom Gärkorb in den Topf',
  '06': 'Backen',
  '09': 'Kneten',
  '10': 'Saatenkruste',
  '11': 'Fingerprobe',
};

for (const [slug, plans] of Object.entries(PLACES)) {
  for (const [plan, places] of Object.entries(plans)) {
    test(`${slug}, plan ${plan}: the work-step drawings stand at the steps that say them`, async ({
      page,
    }) => {
      await openPage(page, recipeUrl(slug, `?plan=${plan}`));
      const rows = await shownGraphics(page);
      expect(Object.fromEntries(rows.map((row) => [row.step, row.graphics]))).toEqual(places);
      for (const row of rows) {
        expect(row.stepNumber, 'the carousel stands in the row of its step').toBe(row.step);
        for (const graphic of row.graphics)
          for (const said of SAID[graphic!])
            expect(
              `${row.stepText} ${row.stepNotes.toLowerCase()}`,
              `${row.step}: drawing ${graphic}`,
            ).toContain(said);
        expect(row.inTextCell, 'beside or under the step text, in its cell').toBe(true);
        expect(row.insideTable).toBe(true);
        expect(row.framesInside, 'no frame leaves the carousel').toBe(true);
        expect(row.labels, 'every drawing names its move').toEqual(
          row.graphics.map((graphic) => LABELS[graphic!]),
        );
        expect(row.strays, 'no note line, no frame number, no "entwurf" tag').toBe(0);
        expect(row.seen.join(' ')).not.toMatch(/entwurf|beschriftungen/);
        expect(row.spoken, 'text alternative, SVGs hidden from assistive technology').toBe(true);
      }
      // Every step that says "Dehnen und Falten" has drawings 01 and 02 (its
      // note says "coil folds"); 07 stands on the starter page only.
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
      await expect(page.locator('.work-plan [data-step-graphic="07"]')).toHaveCount(0);
      // No row of drawings any more: one row per step.
      await expect(page.locator('.work-plan__graphics-row')).toHaveCount(0);
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
        ),
      ).toBe(0);
    });
  }
}

test('Dehnen shows no note line: no "schüssel ¼ drehen", no "insgesamt 4×", no "4–5× von allen Seiten"', async ({
  page,
}) => {
  // Valentin, 2026-12-20 (addendum on the box): "Was wegkommt: Zeilen wie 'schüssel ¼ drehen,
  // insgesamt 4×' und 'beschriftungen entwurf'." The strip explains only the frame.
  for (const slug of Object.keys(PLACES)) {
    await openPage(page, recipeUrl(slug));
    for (const row of await shownGraphics(page)) {
      if (row.graphics[0] !== '01') continue;
      expect(row.seen[0], slug).not.toMatch(/schüssel|insgesamt|4–5×|von allen seiten/i);
      // The words of the three frames, each under its move.
      for (const words of ['rand greifen', 'hochziehen', 'über den teig legen'])
        expect(row.seen[0].toLowerCase(), slug).toContain(words);
      // The text alternative still says the quarter turn, without a number of pulls.
      expect(row.notes[0]).toContain('Schüssel um ein Viertel drehen.');
      expect(row.notes[0]).not.toContain('viermal');
    }
  }
});

test('the pictures of a step: drawings and work-step drawings in one row, in the order of the work', ({}, testInfo) => {
  test.skip(testInfo.project.name !== 'desktop', 'file-only check, runs once');
  const plansOf = (slug: string): RecipePlan[] =>
    YAML.parse(readFileSync(`src/content/recipes/${slug}.md`, 'utf8').split(/^---$/m)[1]).plans;
  const picturesAt = (code: string, slug: string) =>
    Object.fromEntries(
      plansOf(slug).map((plan) => [
        plan.id,
        Object.fromEntries(
          Object.entries(stepPicturesOf(code, plan)).map(([number, pictures]) => [
            number,
            pictures.map((picture) => `${picture.label} ${picture.frames}`),
          ]),
        ),
      ]),
    );
  expect(picturesAt('BR-01', 'br-01-weizenbrot').nacht).toEqual({
    '060': ['Dehnen 3', 'Falten (Coil Folds) 4', 'Stockgare 1'],
    '070': ['Einrollen 5', 'Spannen 5', 'Vernähen 3'],
    '090': ['Vom Gärkorb in den Topf 5', 'Backen 2'],
  });
  // Valentin's text pass (2026-12-22): the Weizenroggenbrot names its goal (+40 %).
  expect(picturesAt('BR-03', 'br-03-weizenroggenbrot').tag['060']).toEqual([
    'Dehnen 3',
    'Falten (Coil Folds) 4',
    'Stockgare 1',
  ]);
  expect(picturesAt('BR-04', 'br-04-saatenbrot').nacht).toEqual({
    '070': ['Dehnen 3', 'Falten (Coil Folds) 4', 'Stockgare 1'],
    '080': ['Einrollen 5', 'Spannen 5'],
    '090': ['Saatenkruste 3', 'Vernähen 3'],
    '110': ['Vom Gärkorb in den Topf 5', 'Backen 2'],
  });
  expect(picturesAt('BR-05', 'br-05-sauerteig-toast').tag).toEqual({
    '060': ['Kneten 1'],
    '070': ['Dehnen 3', 'Stockgare 1'],
    '080': ['Formen 1'],
    '090': ['Stückgare 1'],
    '100': ['Backen 1'],
  });
  expect(picturesAt('BR-06', 'br-06-focaccia').tag).toEqual({
    '060': ['Dehnen 3', 'Falten (Coil Folds) 4', 'Stockgare 1'],
    // The dimple in section has two frames: pressed, then sprung back.
    '080': ['Dellen 1', 'Delle im Schnitt 2', 'Backen 1'],
  });
  expect(picturesAt('BR-07', 'br-07-ciabatta').tag).toEqual({
    '060': ['Dehnen 3', 'Falten (Coil Folds) 4', 'Stockgare 1'],
    // Two frames: the cut with the dough card, then the pieces on the baking paper.
    '070': ['Teilen 2'],
    '080': ['Backen 2'],
  });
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

// Valentin, 2026-12-20: temperature and times belong to the work plan and may
// differ per bread; the drawing is the same. Toast, Focaccia and Ciabatta bake
// outside the pot: the toast shows the loaf tin of the equipment sheet and
// the ciabatta its tray in section (shared-tray.ts; Valentin, 2026-12-20:
// "Blech-Zeichnung ja"). The focaccia is baked in the pot since Valentin's
// text pass (2026-12-22): the pot of the drawing without its lid, the
// focaccia in it.
test("Backen outside the pot: the bread's own temperature and time, as its step says them", async ({
  page,
}) => {
  for (const [slug, vessel, phases] of [
    ['br-05-sauerteig-toast', 'loaf-tin', [['200 °C', '35–40 min, mit deckel']]],
    ['br-06-focaccia', 'focaccia-pot', [['220 °C', '25–30 min, unterste schiene']]],
    [
      'br-07-ciabatta',
      'tray',
      [
        ['240 °C', '10 min, mit dampf'],
        ['240 °C', '10–15 min, fertig backen'],
      ],
    ],
  ] as const) {
    for (const plan of ['nacht', 'tag']) {
      await openPage(page, recipeUrl(slug, `?plan=${plan}`));
      const figure = page.locator('.work-plan__table:not([hidden]) [data-step-graphic="06"]');
      await expect(figure).toHaveCount(1);
      await expect(figure).toHaveAttribute('data-vessel', vessel);
      const shown = await figure.locator('.step-graphic__frame').evaluateAll((frames) =>
        // The temperature in the picture, the time in the dark strip under it.
        frames.map((frame) =>
          [
            frame.querySelector('.step-graphic-06__picture .step-graphic-06__temperature'),
            frame.querySelector('.step-graphic__caption .step-graphic-06__time'),
          ].map((line) => (line?.textContent ?? '').replace(/\s+/g, ' ').trim()),
        ),
      );
      expect(shown, `${slug} ${plan}`).toEqual(phases);
      // Every number shown stands in the bake step of this plan.
      const stepText = (await figure
        .locator('xpath=ancestor::tr')
        .locator('.work-plan__step-text')
        .textContent())!
        .replace(/[\u2060\u200B\uFEFF]/g, '')
        .replace(/\s+/g, ' ');
      // Valentin's text pass (2026-12-22): a bake time that is the whole step
      // stands in the dauer column only.
      const duration = (await figure
        .locator('xpath=ancestor::tr')
        .locator('.work-plan__duration')
        .textContent())!.replace(/\s+/g, ' ');
      for (const [degrees, time] of phases) {
        expect(stepText).toContain(degrees);
        expect(`${stepText} ${duration}`).toContain(time.split(' min')[0]);
      }
      // The pot is not drawn at a bread that is not baked in it.
      await expect(figure.locator('[data-lid]')).toHaveCount(0);
      await expect(figure.locator('[data-equipment="loaf-tin"]')).toHaveCount(
        vessel === 'loaf-tin' ? 1 : 0,
      );
      // One drawing per phase, 164px wide, lower than wide (it fits the square with its temperature).
      const sizes = await figure
        .locator('svg.drawing')
        .evaluateAll((drawings) =>
          drawings.map((svg) => [
            svg.clientWidth || svg.getBoundingClientRect().width,
            svg.getBoundingClientRect().height,
          ]),
        );
      expect(sizes).toHaveLength(phases.length);
      if (vessel !== 'loaf-tin') {
        for (const [width, height] of sizes) {
          expect(width).toBe(164);
          expect(height).toBeLessThanOrEqual(164);
        }
      }
    }
  }
});

// Valentin, 2026-12-20: "Focaccia: Beim Backen fehlt die Grafik komplett.
// Ciabatta: Beim Backen fehlen zwei Grafiken, einmal mit Dampf, einmal ohne."
test('the focaccia in the pot and the tray: cast iron is solid ink, the tray 2px, dough 1px with the raster, steam as three arrows', async ({
  page,
}) => {
  const partsOf = (_slug: string) =>
    page
      .locator('.work-plan__table:not([hidden]) [data-step-graphic="06"] svg.drawing')
      .evaluateAll((drawings) =>
        drawings.map((svg) => {
          const widths = (name: string) =>
            [...svg.querySelectorAll(`[data-bake="${name}"]`)].map(
              (part) => getComputedStyle(part).strokeWidth,
            );
          const box = (name: string) =>
            svg.querySelector<SVGGraphicsElement>(`[data-bake="${name}"]`)?.getBBox();
          return {
            steam: svg.getAttribute('data-steam'),
            pot: [...svg.querySelectorAll('[data-bake="pot"]')].map((part) => {
              const style = getComputedStyle(part);
              return `${style.fill} ${style.stroke}`;
            }),
            tray: widths('tray'),
            dish: widths('dish'),
            dough: widths('dough'),
            before: svg.querySelectorAll('[data-bake="before"].drawing__hidden').length,
            arrows: svg.querySelectorAll('[data-bake="steam"]').length,
            heads: svg.querySelectorAll('.drawing__arrowhead').length,
            dots: svg.querySelectorAll('.drawing__dots').length,
            potWidth: box('pot')?.width,
            doughHeight: box('dough')?.height,
            blue: [...svg.querySelectorAll('path')].filter(
              (path) => getComputedStyle(path).stroke === 'rgb(21, 45, 176)',
            ).length,
            texts: svg.querySelectorAll('text').length,
          };
        }),
      );
  await openPage(page, recipeUrl('br-06-focaccia'));
  const [focaccia, ...noMore] = await partsOf('br-06-focaccia');
  expect(noMore).toEqual([]);
  expect(focaccia).toMatchObject({
    // Cast iron in section: solid ink, no line (Valentin's text pass,
    // 2026-12-22: the focaccia is baked in the pot, no longer in a tin).
    pot: ['rgb(10, 10, 10) none'],
    dough: ['1px'],
    dots: 1,
    arrows: 0,
    blue: 0,
    texts: 0,
  });
  // The pot of drawings 05 and 06: ø 22 cm at 4 units per cm, with the bead of its rim.
  expect(focaccia.potWidth).toBe(91);

  await openPage(page, recipeUrl('br-07-ciabatta'));
  const [withSteam, without] = await partsOf('br-07-ciabatta');
  expect(withSteam).toMatchObject({
    steam: 'on',
    tray: ['2px'],
    dish: ['2px'],
    dough: ['1px'],
    arrows: 3,
    heads: 3,
    before: 0,
    dots: 1,
    blue: 0,
    texts: 0,
  });
  // Without the dish: no steam; the piece is higher, the dashed line is the piece as it went in.
  expect(without).toMatchObject({
    steam: 'off',
    tray: ['2px'],
    dish: [],
    dough: ['1px'],
    arrows: 0,
    heads: 0,
    before: 1,
    dots: 1,
  });
  expect(without.doughHeight!).toBeGreaterThan(withSteam.doughHeight! + 6);
});

// Valentin, 2026-12-20: the cut frame stood after "deckel drauf". The step
// says "stürzen, leicht bemehlen und … einschneiden", then the lid: the frame
// is the fourth of drawing 05, between "einschneiden" and "deckel drauf".
test('how the cut is set: a frame of drawing 05, before the lid goes on', async ({ page }) => {
  for (const slug of [
    'br-01-weizenbrot',
    'br-02-halbvollkornbrot',
    'br-03-weizenroggenbrot',
    'br-04-saatenbrot',
  ]) {
    for (const plan of ['nacht', 'tag']) {
      await openPage(page, recipeUrl(slug, `?plan=${plan}`));
      const figure = page.locator('.work-plan__table:not([hidden]) [data-step-graphic="05"]');
      const captions = await figure
        .locator('.step-graphic__caption')
        .evaluateAll((lines) =>
          lines.map((line) =>
            (line.querySelector('.step-graphic__words')?.textContent ?? '')
              .replace(/\s+/g, ' ')
              .trim(),
          ),
        );
      expect(captions, `${slug} ${plan}`).toEqual([
        'laib im gärkorb',
        'über dem topf umdrehen',
        'einschneiden',
        '1 cm tief, schräg',
        'deckel drauf',
      ]);
      const cut = figure.locator('[data-frame="cut"] svg');
      const parts = await cut.evaluate((svg) => {
        const stroke = (selector: string) =>
          getComputedStyle(svg.querySelector(selector)!).strokeWidth;
        const loaf = svg.querySelector<SVGGraphicsElement>('[data-cut="loaf"]')!.getBBox();
        const measure = svg.querySelector<SVGGraphicsElement>('[data-cut="measure"]')!.getBBox();
        return {
          loaf: stroke('[data-cut="loaf"]'),
          cut: stroke('[data-cut="cut"]'),
          loafWidth: loaf.width,
          measureHeight: measure.height,
          blue: [...svg.querySelectorAll('path')].filter(
            (path) => getComputedStyle(path).stroke === 'rgb(21, 45, 176)',
          ).length,
          label: (svg.querySelector('[data-drawing-measure]')?.textContent ?? '')
            .replace(/\s+/g, ' ')
            .trim(),
          width: svg.getBoundingClientRect().width,
        };
      });
      expect(parts).toMatchObject({ loaf: '1px', cut: '2px', blue: 1, label: '1 cm', width: 164 });
      // A detail at twice the scale "Arbeit": the loaf 20 cm at 12px per cm, the cut 12px deep.
      expect(Math.abs(parts.loafWidth - 240)).toBeLessThan(2);
      expect(parts.measureHeight).toBeCloseTo(12, 1);
      // The measure is the one the step says.
      const stepText = (await figure
        .locator('xpath=ancestor::tr')
        .locator('.work-plan__step-text')
        .textContent())!.replace(/\s+/g, ' ');
      expect(stepText).toMatch(/1\scm tief schräg einschneiden/);
    }
  }
  // No cut frame at a bread that is not cut, and no drawing "Schnitt" of its own anywhere.
  await openPage(page, recipeUrl('br-05-sauerteig-toast'));
  await expect(page.locator('[data-frame="cut"], [data-drawing="cut"]')).toHaveCount(0);
});

// Q17 (Valentin, 2026-12-20): the pot body is 11 cm high, as on the equipment sheet.
test('the pot of 05 and 06 is 11 cm high, and the baked loaf stays below its rim', async ({
  page,
}) => {
  await openPage(page, recipeUrl('br-01-weizenbrot'));
  const pot = await page
    .locator('.work-plan__table:not([hidden]) [data-step-graphic="06"] [data-lid="off"] svg')
    .evaluate((svg) => {
      const scale =
        svg.getBoundingClientRect().height / (svg as SVGSVGElement).viewBox.baseVal.height;
      const [body] = [...svg.querySelectorAll<SVGGraphicsElement>('.drawing__section')];
      const loaf = svg.querySelector<SVGGraphicsElement>('.drawing__dots')!.getBBox();
      const box = body.getBBox();
      return { height: box.height * scale, clearance: (loaf.y - box.y) * scale };
    });
  // 11 cm at 6px per cm.
  expect(pot.height).toBeCloseTo(66, 1);
  // The top of the baked loaf lies at least 1 cm below the rim.
  expect(pot.clearance).toBeGreaterThanOrEqual(6);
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

/** Size of every step carousel of the visible plan. */
const graphicRowBoxes = (page: Page) =>
  page.evaluate(() => {
    const table = document.querySelector<HTMLElement>('.work-plan__table:not([hidden])')!;
    return [...table.querySelectorAll<HTMLElement>('[data-step-carousel]')].map((carousel) => {
      const box = carousel.getBoundingClientRect();
      return {
        step: carousel.dataset.step,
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
        const box = figure.closest('[data-step-carousel]')!.getBoundingClientRect();
        return [figure.dataset.stepGraphic, Math.round(box.top - top), Math.round(box.height)];
      });
    });
  const before = await positions();
  expect(before.map(([graphic]) => graphic)).toEqual(['01', '02', '03', '08', '04', '05', '06']);
  const other = page.locator('[data-recipe-option="plan"][data-value="tag"]').first();
  await other.click();
  await expect(page.locator('.work-plan__table[data-plan="tag"]')).toBeVisible();
  const inOtherPlan = await positions();
  expect(inOtherPlan.map(([graphic]) => graphic)).toEqual([
    '01',
    '02',
    '03',
    '08',
    '04',
    // The day plan proofs in the basket at room temperature: the finger test (drawing 11).
    '11',
    '05',
    '06',
  ]);
  // The drawings both plans share have the same heights in both.
  expect(inOtherPlan.filter(([graphic]) => graphic !== '11').map(([, , height]) => height)).toEqual(
    before.map(([, , height]) => height),
  );
  await page.locator('[data-recipe-option="plan"][data-value="nacht"]').first().click();
  await expect(page.locator('.work-plan__table[data-plan="nacht"]')).toBeVisible();
  expect(await positions()).toEqual(before);
});

test('the phase header spans its steps', async ({ page }, testInfo) => {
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
  // No "entwurf" tag at the drawing any more (Valentin, 2026-12-20).
  expect(layout.text).not.toMatch(/entwurf|beschriftungen/);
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
    expect(html, sheet.name).not.toContain('data-step-carousel');
  }
});
