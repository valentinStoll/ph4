import { readFileSync } from 'node:fs';
import { test, expect } from './fixtures';
import { basePath } from '../scripts/serve-dist.mjs';
import { scaleStepText } from '../src/lib/scaling';
import {
  MAX_TIP_CHARS,
  TIP_PREFIX,
  pickTip,
  sheetLineDuration,
  sheetLineText,
} from '../src/lib/pdfLines';
import { pdfSheetName } from '../src/lib/pdfAssets';
import { SCALE_FACTORS } from '../src/lib/scaling';
import { builtRecipeIds } from '../scripts/recipe-sources.mjs';

const RECIPE_DIR = 'src/content/recipes';
const slugs = builtRecipeIds(); // round 6: only recipes in the build (no BR-08)

interface SourceStep {
  phase: string;
  text: string;
  pdf?: string;
  duration: string;
  bake?: boolean;
  pdfByFactor?: Record<string, string>;
}

/** Steps of every plan, read from the recipe frontmatter (default plan first). */
function recipePlans(slug: string): { id: string; steps: SourceStep[] }[] {
  const source = readFileSync(`${RECIPE_DIR}/${slug}.md`, 'utf8');
  const plansBlock = source.split('\nplans:')[1].split('\nfaq:')[0];
  return plansBlock
    .split(/\n {2}- id: /)
    .slice(1)
    .map((block) => ({
      id: block.split('\n')[0].trim(),
      steps: [
        ...block.matchAll(
          /\{ phase: ([^,]+), text: "([^"]*)"(?:, pdf: "([^"]*)")?, duration: "([^"]*)"(, bake: true)?/g,
        ),
      ].map((match) => {
        const [, phase, text, pdf, duration, bake] = match;
        // A step whose wording follows the amount (the ciabatta's pieces): its pdf lines per factor.
        const line = block.slice(match.index).split('\n')[0];
        const byFactor = line.match(/pdfByFactor: \{ ([^}]*) \}/)?.[1];
        const pdfByFactor = byFactor
          ? Object.fromEntries(
              [...byFactor.matchAll(/"([\d.]+)": "([^"]*)"/g)].map(([, factor, wording]) => [
                factor,
                wording,
              ]),
            )
          : undefined;
        return { phase, text, pdf, duration, bake: Boolean(bake), pdfByFactor };
      }),
    }));
}

/** Visible text of a built print sheet's lines (no-break space and word joiner normalised). */
function sheetLines(sheet: string): string[] {
  const html = readFileSync(`dist/pdf/${sheet}/index.html`, 'utf8');
  return [...html.matchAll(/<div class="line[^"]*"[^>]*>([\s\S]*?)<\/div>/g)].map(([, inner]) =>
    inner
      // Digits in the hand stand in their own span (HandDigits, N6-P01 "24 0 °C").
      .replace(/<span class="hand-digits"[^>]*>([^<]*)<\/span>/g, '$1')
      .replace(/<span class="underline"[^>]*>[^<]*<\/span>/, '')
      // Round 12: the duration column goes, the bake step's lines read as parts.
      .replace(/<span class="line__duration"[^>]*>[^<]*<\/span>/, '')
      .replace(/<br[^>]*>/g, ' · ')
      .replace(/<[^>]+>/g, '')
      .replace(/\u2060/g, '')
      .replace(/\u00a0|&nbsp;/g, ' ')
      .replace(/&#39;/g, "'")
      .replace(/&amp;/g, '&')
      .trim(),
  );
}

test.describe('B-091: weighed amounts in step texts follow the factor', () => {
  test('scaleStepText scales g/ml like the parts list and nothing else', () => {
    const text =
      '30 g Leinsamen mit 60 g heißem Wasser, 1 h quellen, 250 °C, +50 %, 2 cm, 1,5 ml Öl';
    expect(scaleStepText(text, 2)).toBe(
      '60 g Leinsamen mit 120 g heißem Wasser, 1 h quellen, 250 °C, +50 %, 2 cm, 3 ml Öl',
    );
    // Below 20 g half-gram steps, German decimal comma (as in the parts list).
    expect(scaleStepText('11 g Salz, 30 g Leinsamen', 1.5)).toBe('16,5 g Salz, 45 g Leinsamen');
    expect(scaleStepText('20 g Hanfsamen', 0.5)).toBe('10 g Hanfsamen');
    expect(scaleStepText('Topf 50 min bei 250 °C vorheizen', 2)).toBe(
      'Topf 50 min bei 250 °C vorheizen',
    );
  });

  test('recipe page: BR-04 step texts at 1× and after "andere menge" 2× / 0,5×', async ({
    page,
  }, testInfo) => {
    test.skip(testInfo.project.name !== 'desktop', 'same script on every viewport');
    await page.goto(`${basePath()}rezepte/br-04-saatenbrot/`);
    const plan = page.locator('.work-plan__table:visible');
    await expect(plan).toContainText('30 g Leinsamen mit 60 g kochendem Wasser');
    await expect(plan).toContainText('20 g Hanfsamen');
    await page.locator('.recipe-aside [data-scale-toggle]').click();
    await page.locator('.recipe-aside [data-recipe-option="factor"][data-value="2"]').click();
    await expect(plan).toContainText('60 g Leinsamen mit 120 g kochendem Wasser');
    await expect(plan).toContainText('40 g Hanfsamen');
    // Temperatures, times and percentages stay.
    await expect(plan).toContainText('250 °C');
    await expect(plan).toContainText(/\+30–\u2060?40\u00a0%/);
    await expect(plan).toContainText('mindestens 2 h');
    await page.locator('.recipe-aside [data-recipe-option="factor"][data-value="0.5"]').click();
    await expect(plan).toContainText('15 g Leinsamen mit 30 g kochendem Wasser');
    await expect(plan).toContainText('10 g Hanfsamen');
  });

  test('PDF: BR-04 sheets carry the scaled step amounts', ({}, testInfo) => {
    test.skip(testInfo.project.name !== 'desktop', 'file checks run once');
    const expected: Record<string, string[]> = {
      '0-5x': ['15 g leinsamen mit 30 g kochendem wasser', '10 g hanfsamen'],
      '1-5x': ['45 g leinsamen mit 90 g kochendem wasser', '30 g hanfsamen'],
      '2x': ['60 g leinsamen mit 120 g kochendem wasser', '40 g hanfsamen'],
    };
    for (const plan of ['nacht', 'tag']) {
      for (const [token, parts] of Object.entries(expected)) {
        const text = sheetLines(`br-04-saatenbrot-${plan}-${token}`).join('\n');
        for (const part of parts) expect(text, `${plan} ${token}`).toContain(part);
        expect(text).toContain('250 °C');
      }
    }
  });
});

test.describe('B-092: PDF lines are never cut, the tip is one line', () => {
  test.beforeEach(({}, testInfo) => {
    test.skip(testInfo.project.name !== 'desktop', 'file checks run once');
  });

  test('every sheet line is the step pdf wording (or full text) with scaled amounts', () => {
    for (const slug of slugs) {
      const plans = recipePlans(slug);
      const defaultPlan = plans[0].id;
      for (const plan of plans) {
        expect(plan.steps.length, `${slug} ${plan.id}`).toBeGreaterThan(0);
        for (const factor of SCALE_FACTORS) {
          const sheet = pdfSheetName(slug, plan.id, factor, defaultPlan);
          const lines = sheetLines(sheet);
          expect(lines, sheet).toHaveLength(plan.steps.length);
          plan.steps.forEach((step, index) => {
            expect(step.pdf, `${slug} ${plan.id} step ${index + 1} has a pdf wording`).toBeTruthy();
            const expected = scaleStepText(sheetLineText(step, factor), factor);
            // The bake step may carry the factor's bake-time hint after its text.
            if (step.bake) expect(lines[index].startsWith(expected), sheet).toBe(true);
            else expect(lines[index], sheet).toBe(expected);
          });
        }
      }
    }
  });

  test('without a pdf wording the full step text is used, never a head', () => {
    const text = 'Vorformen, 20 min ruhen, straff formen, in den Gärkorb.';
    // Round 12: the duration is no longer part of the text (own column).
    expect(sheetLineText({ phase: 'Nachmittags', text, duration: '40 min' })).toBe(
      'Vorformen, 20 min ruhen, straff formen, in den Gärkorb',
    );
    expect(sheetLineDuration({ phase: 'Nachmittags', text, duration: '40 min' })).toBe('40 min');
    expect(
      sheetLineText({ phase: 'Tag 2', text: 'Mindestens 2 h auskühlen lassen.', duration: '2 h' }),
    ).toBe('Mindestens 2 h auskühlen lassen');
  });

  test('the four reported lines keep what was missing', () => {
    const line = (sheet: string, start: string) =>
      sheetLines(sheet).find((text) => text.startsWith(start)) ?? '';
    expect(line('br-05-sauerteig-toast', 'salz')).toMatch(/^salz rein, .*kneten.*butter/);
    const seeds = line('br-04-saatenbrot', 'salz,');
    for (const part of ['salz', '20 g hanfsamen', 'quellstück', 'einarbeiten']) {
      expect(seeds).toContain(part);
    }
    expect(line('br-01-weizenbrot', 'vorformen')).toContain(
      'straff formen, naht oben in den gärkorb',
    );
    expect(line('br-01-weizenbrot', 'starter raus')).toContain('füttern');
  });

  test('pickTip takes the first note or answer that fits one line, else the placeholder', () => {
    const long = 'x'.repeat(MAX_TIP_CHARS);
    expect(pickTip([{ phase: 'a', text: 't', duration: '', note: long }], [])).toEqual({
      text: 'TODO(valentin): ein kurzer Tipp',
      isPlaceholder: true,
    });
    const short = 'salz geht auch später';
    expect(
      pickTip([{ phase: 'a', text: 't', duration: '', note: long }], [{ answer: short }]),
    ).toEqual({ text: short, isPlaceholder: false });
    expect(TIP_PREFIX.length + short.length).toBeLessThanOrEqual(MAX_TIP_CHARS);
    // A note of some amounts only is a tip on the sheets of those amounts only.
    const divided = [{ phase: 'a', text: 't', duration: '', note: short, noteFactors: [1, 2] }];
    expect(pickTip(divided, [], 2)).toEqual({ text: short, isPlaceholder: false });
    expect(pickTip(divided, [], 0.5).isPlaceholder).toBe(true);
  });
});

test.describe('B-092 / B-090: rendered sheets', () => {
  test.beforeEach(async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== 'desktop', 'fixed A4 layout, runs once');
    await page.setViewportSize({ width: 794, height: 1123 });
  });

  for (const slug of slugs) {
    test(`${slug}: the tip is one line`, async ({ page }) => {
      await page.goto(`${basePath()}pdf/${slug}/`);
      await page.evaluate(() => document.fonts.ready);
      // A placeholder tip (TODO(valentin)) is left out of the sheet (go-live).
      if ((await page.locator('.tip').count()) === 0) return;
      const lines = await page
        .locator('.tip')
        .evaluate(
          (tip) =>
            tip.getBoundingClientRect().height / parseFloat(getComputedStyle(tip).lineHeight),
        );
      // Rotated by 2°: the box grows a little, a second line would double it.
      expect(lines).toBeLessThan(1.5);
    });
  }

  test('BR-02: the ring encloses the whole "+30–40 %"', async ({ page }) => {
    await page.goto(`${basePath()}pdf/br-02-vollkornbrot/`);
    const ring = page.locator('.ring');
    await expect(ring).toHaveCount(1);
    const text = (await ring.textContent()) ?? '';
    expect(text.replace(/\u2060/g, '').replace(/\u00a0/g, ' ')).toBe('+30–40 %');
  });
});

test.describe('B-088: schedule chips never overlap', () => {
  const WIDTHS = [768, 800, 1024, 1280, 1512];

  test('all recipes, both plans, 768–1512 px', async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== 'desktop', 'sets its own viewport widths');
    test.setTimeout(120_000);
    const problems: string[] = [];
    for (const slug of slugs) {
      await page.setViewportSize({ width: WIDTHS[0], height: 900 });
      await page.goto(`${basePath()}rezepte/${slug}/`);
      await page.evaluate(() => document.fonts.ready);
      for (const width of WIDTHS) {
        await page.setViewportSize({ width, height: 900 });
        const found = await page.evaluate(() =>
          [...document.querySelectorAll<HTMLElement>('figure[data-schedule]')].flatMap((figure) => {
            const wasHidden = figure.hidden;
            figure.hidden = false;
            const chips = [
              ...figure.querySelectorAll<HTMLElement>('.schedule__horizontal .schedule__chip'),
            ].map((chip) => ({
              text: chip.textContent?.trim(),
              box: chip.getBoundingClientRect(),
            }));
            figure.hidden = wasHidden;
            const result: string[] = [];
            chips.forEach((a, i) =>
              chips.slice(i + 1).forEach((b) => {
                const x = Math.min(a.box.right, b.box.right) - Math.max(a.box.left, b.box.left);
                const y = Math.min(a.box.bottom, b.box.bottom) - Math.max(a.box.top, b.box.top);
                if (x > 0.5 && y > 0.5) {
                  result.push(`${figure.dataset.plan}: "${a.text}" overlaps "${b.text}"`);
                }
              }),
            );
            return result;
          }),
        );
        problems.push(...found.map((problem) => `${slug} @${width}: ${problem}`));
      }
    }
    expect(problems).toEqual([]);
  });
});
