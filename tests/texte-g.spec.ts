import { readdirSync, readFileSync } from 'node:fs';
import type { Page } from '@playwright/test';
import { test, expect } from './fixtures';
import YAML from 'yaml';
import { basePath } from '../scripts/serve-dist.mjs';
import type { RecipePlan } from '../src/lib/recipes';
import { stepPicturesOf } from '../src/lib/stepDrawings';

// Work-step drawings 10 "Saatenkruste" and 11 "Fingerprobe" (Valentin's text
// pass, 2026-12-22, orders 5 and 6; src/components/step-graphics/). They
// stand at every step that says their words (src/lib/stepDrawings.ts,
// `SAID_GRAPHICS`), so this spec names no step numbers: it reads the recipes.
const RECIPES = 'src/content/recipes';
const SEED_CRUST_SAID = [
  'oben kurz anfeuchten',
  'in eine Schüssel mit Leinsamen drücken',
  'mit der Saatenseite nach unten in den Gärkorb legen',
];
const POKE_TEST_SAID = ['Stückgare im Gärkorb', 'Fingerprobe', 'langsam zurückfedert'];

interface Recipe {
  slug: string;
  code: string;
  plans: RecipePlan[];
}
const recipes: Recipe[] = readdirSync(RECIPES)
  .filter((file) => file.endsWith('.md'))
  .map((file) => {
    const front = YAML.parse(readFileSync(`${RECIPES}/${file}`, 'utf8').split(/^---$/m)[1]);
    return { slug: file.replace(/\.md$/, ''), code: front.code, plans: front.plans };
  });
const says = (step: RecipePlan['steps'][number], said: string[]) =>
  said.every((words) => step.text.includes(words));
const numberOf = (index: number) => String((index + 1) * 10).padStart(3, '0');
/** Recipe, plan and step number of every step that says the words. */
const placesOf = (said: string[]) =>
  recipes.flatMap(({ slug, code, plans }) =>
    plans.flatMap((plan) =>
      plan.steps.flatMap((step, index) =>
        says(step, said) ? [{ slug, code, plan: plan.id, number: numberOf(index) }] : [],
      ),
    ),
  );

const recipeUrl = (slug: string, plan: string) => `${basePath()}rezepte/${slug}/?plan=${plan}`;
async function openPage(page: Page, url: string) {
  await page.goto(url);
  await page.evaluate(() => document.fonts.ready);
}
const carouselAt = (page: Page, number: string) =>
  page.locator(`.work-plan__table:not([hidden]) [data-step-carousel][data-step="${number}"]`);
const plain = (text: string) => text.replace(/\s+/g, ' ').trim();

test('the two drawings stand at the steps that say their words, and nowhere else', ({}, testInfo) => {
  test.skip(testInfo.project.name !== 'desktop', 'file-only check, runs once');
  const seedCrust = placesOf(SEED_CRUST_SAID);
  const pokeTest = placesOf(POKE_TEST_SAID);
  // The Saatenbrot in both plans; the finger test at a proof in the basket at
  // room temperature (the fridge plans do not name it).
  expect(seedCrust.map(({ code, plan }) => `${code} ${plan}`)).toEqual([
    'BR-04 nacht',
    'BR-04 tag',
  ]);
  expect(pokeTest.length).toBeGreaterThan(0);
  expect(pokeTest.every(({ plan }) => plan === 'tag')).toBe(true);
  expect(pokeTest.map(({ code }) => code)).toContain('BR-01');

  for (const { code, plans } of recipes) {
    for (const plan of plans) {
      const pictures = stepPicturesOf(code, plan);
      plan.steps.forEach((step, index) => {
        const labels = (pictures[numberOf(index)] ?? []).map(
          (picture) => `${picture.label} ${picture.frames}`,
        );
        const where = `${code} ${plan.id} ${numberOf(index)}`;
        expect(labels.includes('Saatenkruste 3'), where).toBe(says(step, SEED_CRUST_SAID));
        expect(labels.includes('Fingerprobe 4'), where).toBe(says(step, POKE_TEST_SAID));
        // The seeds go on before the loaf is stitched in the basket.
        if (labels.includes('Saatenkruste 3') && labels.includes('Vernähen 3')) {
          expect(labels.indexOf('Saatenkruste 3'), where).toBeLessThan(
            labels.indexOf('Vernähen 3'),
          );
        }
      });
    }
  }
});

test('Saatenkruste: three frames in the carousel of its step, in the lines of the family', async ({
  page,
}) => {
  for (const { slug, plan, number } of placesOf(SEED_CRUST_SAID)) {
    await openPage(page, recipeUrl(slug, plan));
    const carousel = carouselAt(page, number);
    const figure = carousel.locator('figure[data-step-graphic="10"]');
    await expect(figure).toHaveCount(1);
    const shown = await figure.evaluate((root) => {
      const text = (node: Element | null) => (node?.textContent ?? '').replace(/\s+/g, ' ').trim();
      const accent = getComputedStyle(root).getPropertyValue('--accent').trim();
      return {
        frames: [...root.querySelectorAll('.step-graphic__frame')].map((frame) => {
          const svg = frame.querySelector('svg.drawing')!;
          const box = svg.getBoundingClientRect();
          const square = frame.getBoundingClientRect();
          return {
            title: text(frame.querySelector('.step-graphic__title')),
            words: text(frame.querySelector('.step-graphic__words')),
            size: `${Math.round(box.width)}x${Math.round(box.height)}`,
            inside: box.left >= square.left && box.right <= square.right,
            hidden: svg.getAttribute('aria-hidden'),
          };
        }),
        seedsInBowl: (root.querySelector('[data-seed-crust="bed"]')?.getAttribute('d') ?? '').split(
          'Z',
        ).length,
        seedsOnLoaf: (
          root.querySelector('[data-seed-crust="crust"]')?.getAttribute('d') ?? ''
        ).split('Z').length,
        hands: root.querySelectorAll('[data-seed-crust="hand"]').length,
        // All ink: no line or fill in the accent.
        accentParts: [...root.querySelectorAll('svg *')].filter((part) => {
          const style = getComputedStyle(part);
          return accent !== '' && (style.stroke === accent || style.fill === accent);
        }).length,
        measures: root.querySelectorAll('.drawing__measure').length,
        spoken: text(root.querySelector('figcaption')),
        strays: root.querySelectorAll('.draft-tag, .step-graphic__number').length,
      };
    });
    expect(shown.frames.map((frame) => frame.words)).toEqual([
      'oben anfeuchten',
      'in die leinsamen drücken',
      'saatenseite nach unten',
    ]);
    for (const frame of shown.frames) {
      expect(frame.title).toBe('Saatenkruste');
      // Fixed size, one base line: never fluid.
      expect(frame.size).toBe('164x134');
      expect(frame.inside).toBe(true);
      expect(frame.hidden).toBe('true');
    }
    expect(shown.seedsInBowl).toBeGreaterThan(40);
    expect(shown.seedsOnLoaf).toBeGreaterThan(20);
    expect(shown.hands).toBe(1);
    expect(shown.accentParts + shown.measures).toBe(0);
    expect(shown.spoken).toContain('Saatenseite nach unten');
    expect(shown.strays).toBe(0);
    // Before "Vernähen" in the same box: 3 + 3 frames.
    expect(
      await carousel
        .locator('[data-picture]')
        .evaluateAll((pictures) =>
          pictures.map((picture) => (picture as HTMLElement).dataset.picture),
        ),
    ).toEqual(['seed-crust', 'stitch']);
    await expect(carousel.locator('[data-carousel-position]')).toHaveText('1 / 6');
  }
});

test('Fingerprobe: the press and the three readings, only where the step names the test', async ({
  page,
}) => {
  const places = placesOf(POKE_TEST_SAID);
  for (const { slug, plan, number } of places) {
    await openPage(page, recipeUrl(slug, plan));
    const carousel = carouselAt(page, number);
    const figure = carousel.locator('figure[data-step-graphic="11"]');
    await expect(figure).toHaveCount(1);
    const shown = await figure.evaluate((root) => {
      const text = (node: Element | null) => (node?.textContent ?? '').replace(/\s+/g, ' ').trim();
      return {
        frames: [...root.querySelectorAll<HTMLElement>('.step-graphic__frame')].map((frame) => {
          const box = frame.querySelector('svg.drawing')!.getBoundingClientRect();
          return {
            frame: frame.dataset.frame,
            title: text(frame.querySelector('.step-graphic__title')),
            words: text(frame.querySelector('.step-graphic__words')),
            verdict: text(frame.querySelector('[data-poke-test="verdict"]')),
            // The dent as it was pressed, dashed (Strichlinie = before).
            pressed: [...frame.querySelectorAll('[data-poke-test="pressed"]')].map(
              (line) => getComputedStyle(line).strokeDasharray,
            ),
            size: `${Math.round(box.width)}x${Math.round(box.height)}`,
          };
        }),
        fingers: root.querySelectorAll('[data-poke-test="finger"]').length,
        // Frame 1 (Valentin, 2026-12-23: "'bemehlt' weglassen. Der Finger ist viel zu lang
        // und nicht als Finger zu erkennen."): a hand with a nail, no word in the drawing.
        nails: root.querySelectorAll(
          '[data-frame="1"] [data-poke-test="hand"] [data-poke-test="nail"]',
        ).length,
        wordsInFirst: text(root.querySelector('[data-frame="1"] svg.drawing')),
        measures: root.querySelectorAll('.drawing__measure').length,
        spoken: text(root.querySelector('figcaption')),
      };
    });
    expect(shown.frames.map(({ frame, words, verdict }) => [frame, words, verdict])).toEqual([
      ['1', 'finger sanft eindrücken', ''],
      ['early', 'federt sofort zurück', 'zu früh'],
      ['ready', 'federt langsam zurück', 'genau richtig'],
      ['late', 'die delle bleibt', 'zu spät'],
    ]);
    expect(shown.frames.map((frame) => frame.pressed.length)).toEqual([0, 1, 1, 0]);
    for (const frame of shown.frames) {
      expect(frame.title).toBe('Fingerprobe');
      expect(frame.size).toBe('164x134');
      expect(frame.pressed.every((dashes) => plain(dashes) !== 'none')).toBe(true);
    }
    expect(shown.fingers).toBe(1);
    expect(shown.nails).toBe(1);
    expect(shown.wordsInFirst).toBe('');
    expect(shown.spoken).not.toContain('bemehlt');
    // The step names no depth, so the drawing writes none.
    expect(shown.measures).toBe(0);
    expect(shown.spoken).toContain('federt langsam zurück');
    await expect(carousel.locator('[data-carousel-position]')).toHaveText('1 / 4');
  }
  // A plan that proofs in the fridge shows no finger test.
  const { slug } = places[0];
  await openPage(page, recipeUrl(slug, 'nacht'));
  await expect(
    page.locator('.work-plan__table:not([hidden]) [data-step-graphic="11"]'),
  ).toHaveCount(0);
});
