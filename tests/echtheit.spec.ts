import { readFileSync } from 'node:fs';
import { test, expect } from './fixtures';
import { basePath } from '../scripts/serve-dist.mjs';
import { doughDotsSvg } from '../src/lib/doughDots';

const BASE = basePath();

// The authenticity proposals Valentin took over (2026-12-22, progress.md
// "Valentin's answers and the second authenticity round"): E1, E2, E3b, E5a,
// E6a, E7a, E9a, E9d, E10. One look at each, on the real pages.

test('E5a: the mask of the schedule bar is the dot field of the drawings', () => {
  const file = readFileSync(new URL('../public/assets/dough-dots.svg', import.meta.url), 'utf8');
  expect(file, 'run node scripts/make-dough-dots.mjs').toBe(doughDotsSvg());
});

test('E5a, E6a, E7a, E10 on a recipe page', async ({ page }) => {
  await page.goto(`${BASE}rezepte/br-01-weizenbrot/`);
  const look = await page.evaluate(() => {
    const dough = document.querySelector('#ph4-drawing-dots')!;
    const scaled = document.querySelector('#ph4-drawing-dots-125')!;
    const measure = document.querySelector('.drawing__measure');
    return {
      // Set dots, no tile of two circles.
      doughPaths: dough.querySelectorAll('path').length,
      doughCircles: dough.querySelectorAll('circle').length,
      doughSize: dough.getAttribute('width'),
      scaledHref: scaled.getAttribute('href'),
      // The hand is a calm line since 2026-12-23 (hands round v2): no second pull, no ink dots.
      press: document.querySelectorAll('.hand-strokes__press, .hand-strokes__ink').length,
      hands: document.querySelectorAll('.hand-strokes__outline').length,
      // One flour trace on the head of the list, hidden from screen readers.
      flour: [...document.querySelectorAll('.parts-list__flour')].map((svg) =>
        svg.getAttribute('aria-hidden'),
      ),
      measure: measure ? getComputedStyle(measure).translate : null,
    };
  });
  expect(look.doughPaths).toBeGreaterThan(0);
  expect(look.doughCircles).toBe(0);
  expect(look.doughSize).toBe('120');
  expect(look.scaledHref).toBe('#ph4-drawing-dots');
  expect(look.press).toBe(0);
  expect(look.hands).toBeGreaterThan(0);
  expect(look.flour).toEqual(['true']);
  expect(look.measure).toBe('0.5px 0.5px');
});

test('E1: every margin note leans by its own amount; the words stay one text', async ({ page }) => {
  await page.goto(`${BASE}starter/`);
  const notes = await page.locator('[data-margin-note]').evaluateAll((found) =>
    found.map((note) => ({
      lean: (note as HTMLElement).style.getPropertyValue('--note-lean'),
      words: note.querySelectorAll('.margin-note__word').length,
      text: note.querySelector('.margin-note__text')!.textContent!.trim(),
    })),
  );
  // A note that stands twice (phone and desktop copy) leans the same way twice.
  const texts = new Set(notes.map((note) => note.text));
  expect(texts.size).toBeGreaterThan(1);
  expect(new Set(notes.map((note) => `${note.text} ${note.lean}`)).size).toBe(texts.size);
  expect(new Set(notes.map((note) => note.lean)).size).toBe(texts.size);
  for (const note of notes) {
    expect(note.words).toBe(note.text.split(/\s+/).length);
  }
});

test('E3b: the tag is printed paper with a small hard shadow and no ring round the hole', async ({
  page,
}) => {
  await page.goto(`${BASE}rezepte/br-01-weizenbrot/`);
  const tag = page.locator('.object-tag').filter({ visible: true }).first();
  const look = await tag.evaluate((element) => {
    const shadow = getComputedStyle(element.querySelector('.object-tag__shadow')!);
    return {
      shadowImage: shadow.backgroundImage,
      shadowFilter: shadow.filter,
      shadowTranslate: shadow.translate,
      shadowMask: shadow.maskImage || shadow.getPropertyValue('-webkit-mask-image'),
      cardMask:
        getComputedStyle(element.querySelector('.object-tag__card')!).maskImage ||
        getComputedStyle(element.querySelector('.object-tag__card')!).getPropertyValue(
          '-webkit-mask-image',
        ),
      printTurn: getComputedStyle(element.querySelector('.object-tag__outline')!).rotate,
      ring: element.querySelectorAll('.object-tag__eyelet, [class*="__ring"]').length,
      strands: element.querySelectorAll('.object-tag__string path').length,
    };
  });
  // Flat and hard: no gradient, no blur.
  expect(look.shadowImage).toBe('none');
  expect(look.shadowFilter).toBe('none');
  // Half as far on the small tag of the phone head.
  expect(['2px 3px', '1px 2px']).toContain(look.shadowTranslate);
  // Valentin, 2026-12-22: "Etikett, Schatten durch das Loch: ja." The hole goes
  // through the paper only; the shadow carries its own hole, moved with it,
  // where the light through the hole falls on the wall.
  expect(look.cardMask).toBe('none');
  expect(look.shadowMask).toContain('radial-gradient');
  expect(look.printTurn).toBe('0.35deg');
  expect(look.ring).toBe(0);
  expect(look.strands).toBeGreaterThan(4);
});

test('E9a, E9d: baskets as one coiled cane, bags with their folds', async ({ page }) => {
  await page.goto(`${BASE}`);
  const look = await page.evaluate(() => ({
    bagPaths: document.querySelector('.bag__drawing')!.querySelectorAll('path').length,
    baskets: document.querySelectorAll('[data-equipment^="basket"]').length,
    rings: document.querySelectorAll('[data-equipment^="basket"] ellipse').length,
  }));
  expect(look.bagPaths).toBeGreaterThan(5);
  expect(look.baskets).toBeGreaterThan(0);
  expect(look.rings).toBe(0);
});
