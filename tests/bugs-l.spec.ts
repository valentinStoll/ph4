import type { Page } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { test, expect } from './fixtures';
import { basePath, discoverRoutes } from '../scripts/serve-dist.mjs';
import { scaleStepText } from '../src/lib/scaling';
import { pdfSheetName } from '../src/lib/pdfAssets';
import { builtRecipeIds } from '../scripts/recipe-sources.mjs';

// Batch L of the QA fix loop (QA round 1): B-102 … B-107, B-110.

const RECIPE_DIR = 'src/content/recipes';
const slugs = builtRecipeIds(); // round 6: only recipes in the build (no BR-08)
const source = (slug: string) => readFileSync(join(RECIPE_DIR, `${slug}.md`), 'utf8');

const desktopOnly = (testInfo: { project: { name: string } }) =>
  test.skip(testInfo.project.name !== 'desktop', 'sets its own viewport or reads files; runs once');

async function open(page: Page, path: string) {
  await page.goto(`${basePath()}${path}`);
  await page.evaluate(() => document.fonts.ready);
}

/** Waits until layout passes triggered by a click or resize have run. */
const nextFrames = (page: Page) =>
  page.evaluate(
    () => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve))),
  );

/** Visible text of a built print sheet (word joiner and no-break space normalised). */
function sheetText(sheet: string): string {
  return (
    readFileSync(`dist/pdf/${sheet}/index.html`, 'utf8')
      .replace(/<style[\s\S]*?<\/style>/g, '')
      // Digits in the hand stand in their own span (HandDigits, N6-P01 "24 0 °C").
      .replace(/<span class="hand-digits"[^>]*>([^<]*)<\/span>/g, '$1')
      .replace(/<[^>]+>/g, ' ')
      .replace(/⁠/g, '')
      .replace(/ |&nbsp;/g, ' ')
  );
}

test.describe('B-102: horizontal schedule chips stay in their segment and off the ticks', () => {
  for (const width of [1512, 1280, 800]) {
    test(`all recipes, both plans, ${width}px`, async ({ page }, testInfo) => {
      desktopOnly(testInfo);
      test.setTimeout(120_000);
      await page.setViewportSize({ width, height: 900 });
      const problems: string[] = [];
      let shown = 0;
      for (const slug of slugs) {
        await open(page, `rezepte/${slug}/`);
        const toggles = page.locator('.plan-toggle button[data-recipe-option="plan"]');
        const planCount = Math.max(1, await toggles.count());
        for (let plan = 0; plan < planCount; plan++) {
          if ((await toggles.count()) > 0) await toggles.nth(plan).click();
          await nextFrames(page);
          const result = await page.evaluate(() => {
            const figure = document.querySelector<HTMLElement>(
              'figure[data-schedule]:not([hidden])',
            );
            if (!figure) return { problems: [] as string[], shown: 0 };
            const found: string[] = [];
            const ticks = [...figure.querySelectorAll('.sh__tick')].map((tick) =>
              tick.getBoundingClientRect(),
            );
            const spoken = [...figure.querySelectorAll('.visually-hidden')]
              .map((element) => element.textContent)
              .join(' ');
            let visible = 0;
            for (const segment of figure.querySelectorAll<HTMLElement>('.sh__segment')) {
              const chip = segment.querySelector<HTMLElement>('.schedule__chip');
              if (!chip) continue;
              const [label, duration] = [...chip.childNodes]
                .map((node) => node.textContent?.trim())
                .filter(Boolean) as string[];
              const name = `${figure.dataset.plan} "${label} ${duration}"`;
              if (chip.getClientRects().length === 0) {
                // A dropped chip keeps its label in the screen-reader list.
                if (!spoken.includes(`${label}, ${duration}`))
                  found.push(`${name}: dropped, no text`);
                continue;
              }
              visible += 1;
              const box = chip.getBoundingClientRect();
              const own = segment.getBoundingClientRect();
              if (box.left < own.left - 0.5 || box.right > own.right + 0.5) {
                found.push(`${name} leaves its segment`);
              }
              for (const tick of ticks) {
                if (Math.min(box.right, tick.right) - Math.max(box.left, tick.left) > 0) {
                  found.push(`${name} covers the tick at ${Math.round(tick.left - own.left)}px`);
                }
              }
            }
            return { problems: found, shown: visible };
          });
          shown += result.shown;
          problems.push(...result.problems.map((problem) => `${slug}: ${problem}`));
        }
      }
      expect(problems).toEqual([]);
      // Dropping is the exception: most chips stay.
      expect(shown).toBeGreaterThan(slugs.length);
    });
  }

  test('chips are laid out again when the width changes', async ({ page }, testInfo) => {
    desktopOnly(testInfo);
    await page.setViewportSize({ width: 800, height: 900 });
    await open(page, 'rezepte/br-01-weizenbrot/');
    const visibleChips = () =>
      page.locator('figure[data-schedule]:not([hidden]) .sh__bar .schedule__chip:visible').count();
    await nextFrames(page);
    const narrow = await visibleChips();
    await page.setViewportSize({ width: 1512, height: 900 });
    await nextFrames(page);
    expect(await visibleChips()).toBeGreaterThan(narrow);
  });
});

// Round 12 ("·" list, 4): ", schätzung" instead of "· schätzung".
test.describe('B-103: bake-time hint below the note, ", schätzung" kept together', () => {
  test('BR-01: the doneness note stays at the step text at every factor', async ({
    page,
  }, testInfo) => {
    test.skip(testInfo.project.name.startsWith('mobile'), 'scale control in the aside');
    await open(page, 'rezepte/br-01-weizenbrot/');
    const hint = page.locator('.work-plan__table:not([hidden]) [data-factor-hint]');
    const measure = () =>
      hint.evaluate((element: HTMLElement) => {
        const cell = element.closest('.work-plan__text')!;
        const target = cell.querySelector('.work-plan__step-text')!;
        // Since round 5 (block 19) the bake step may carry no note: then the hint
        // follows the step text itself.
        const note = cell.querySelector('.margin-note') ?? target;
        // Top of the line that holds the character at `index` of the hint.
        const lineTop = (index: number) => {
          const range = document.createRange();
          range.setStart(element.firstChild!, index);
          range.setEnd(element.firstChild!, index + 1);
          return range.getClientRects()[0].top;
        };
        const content = element.textContent ?? '';
        const separator = content.lastIndexOf(',\u00a0');
        return {
          insideTarget: target.contains(element),
          afterNote: !!(note.compareDocumentPosition(element) & Node.DOCUMENT_POSITION_FOLLOWING),
          noteOffset: note.getBoundingClientRect().top - target.getBoundingClientRect().bottom,
          hintBelowNote: element.hidden
            ? true
            : element.getBoundingClientRect().top >= note.getBoundingClientRect().bottom - 1,
          // The word before ", schätzung" and "schätzung" share a line.
          sameLine: element.hidden ? true : lineTop(separator - 1) === lineTop(content.length - 1),
        };
      });
    const atOne = await measure();
    expect(atOne.insideTarget).toBe(false);
    expect(atOne.afterNote).toBe(true);
    await page.locator('.recipe-aside [data-scale-toggle]').click();
    // 2× has no estimate any more (Valentin, 2026-12-23: "backzeit pro laib wie bei 1×").
    for (const factor of ['0.5', '1.5']) {
      await page
        .locator(`.recipe-aside [data-recipe-option="factor"][data-value="${factor}"]`)
        .click();
      await expect(hint).toBeVisible();
      const scaled = await measure();
      // The arrow keeps its 1× position at the step text (SPEC: tip within 12px).
      expect(Math.abs(scaled.noteOffset - atOne.noteOffset), factor).toBeLessThan(0.5);
      expect(scaled.hintBelowNote, factor).toBe(true);
      expect(scaled.sameLine, factor).toBe(true);
      expect(await hint.textContent()).toMatch(/,\u00a0schätzung$/);
    }
  });

  test('no hint on tin and tray bakes (BR-05 … BR-08), page and PDF', async ({
    page,
  }, testInfo) => {
    desktopOnly(testInfo);
    for (const slug of slugs) {
      const withHint = !/^bakeTimeHint: false/m.test(source(slug));
      expect(withHint, slug).toBe(/^br-0[1-4]-/.test(slug));
      await open(page, `rezepte/${slug}/`);
      await expect(page.locator('[data-factor-hint]'), slug).toHaveCount(withHint ? 2 : 0);
      const defaultPlan = (await page.locator('[data-recipe]').getAttribute('data-active-plan'))!;
      const plans = await page
        .locator('.plan-toggle button[data-recipe-option="plan"]')
        .evaluateAll((buttons) => buttons.map((button) => (button as HTMLElement).dataset.value!));
      for (const plan of plans) {
        // At 2× the hint says "pro laib wie bei 1×" (Valentin, 2026-12-23), no estimate.
        const sheet = pdfSheetName(slug, plan, 2, defaultPlan);
        expect(sheetText(sheet).includes('pro laib wie bei 1×'), sheet).toBe(withHint);
      }
    }
  });
});

test.describe('B-104: amount ranges in step texts scale', () => {
  test('scaleStepText: en dash, hyphen, word joiner', () => {
    expect(scaleStepText('noch 10–15 g Wasser dazu', 0.5)).toBe('noch 5–7,5 g Wasser dazu');
    expect(scaleStepText('noch 10–15 g Wasser dazu', 2)).toBe('noch 20–30 g Wasser dazu');
    expect(scaleStepText('noch 10–⁠15 g Wasser', 2)).toBe('noch 20–30 g Wasser');
    expect(scaleStepText('noch 10-15 g Wasser', 1.5)).toBe('noch 15-23 g Wasser');
    // Ranges of other units stay.
    expect(scaleStepText('20–25 min bei 220 °C, 1,5–2 cm', 2)).toBe(
      '20–25 min bei 220 °C, 1,5–2 cm',
    );
  });

  // Valentin's text pass (2026-12-22) drops the BR-02 sentence with "10–15 g Wasser";
  // no step names a weighed range any more (the scaling of ranges stays tested above).
  test.skip('BR-02 "10–15 g Wasser" on the page at 0,5× and 2×', async ({ page }, testInfo) => {
    test.skip(testInfo.project.name.startsWith('mobile'), 'scale control in the aside');
    await open(page, 'rezepte/br-02-halbvollkornbrot/');
    const plan = page.locator('.work-plan__table:not([hidden])');
    const normalised = async () =>
      ((await plan.textContent()) ?? '').replace(/⁠/g, '').replace(/ /g, ' ');
    expect(await normalised()).toContain('10–15 g Wasser');
    await page.locator('.recipe-aside [data-scale-toggle]').click();
    await page.locator('.recipe-aside [data-recipe-option="factor"][data-value="0.5"]').click();
    expect(await normalised()).toContain('5–7,5 g Wasser');
    await page.locator('.recipe-aside [data-recipe-option="factor"][data-value="2"]').click();
    expect(await normalised()).toContain('20–30 g Wasser');
  });

  test.skip('BR-02 "10–15 g wasser" on the PDF sheets at 0,5× and 2×', ({}, testInfo) => {
    desktopOnly(testInfo);
    for (const plan of ['nacht', 'tag']) {
      expect(sheetText(`br-02-halbvollkornbrot-${plan}-0-5x`)).toContain('5–7,5 g wasser');
      expect(sheetText(`br-02-halbvollkornbrot-${plan}-2x`)).toContain('20–30 g wasser');
    }
    expect(sheetText('br-02-halbvollkornbrot')).toContain('10–15 g wasser');
  });
});

test.describe('B-105: PDFs follow the flour variant', () => {
  test('BR-05 button and preview link follow variant, plan and amount', async ({
    page,
  }, testInfo) => {
    test.skip(testInfo.project.name.startsWith('mobile'), 'same script; desktop controls');
    const slug = 'br-05-sauerteig-toast';
    await open(page, `rezepte/${slug}/`);
    const links = page.locator('section.recipe-pdf [data-pdf-link]');
    await expect(links).toHaveCount(2);
    const expectFile = async (file: string) => {
      for (const link of await links.all()) {
        await expect(link).toHaveAttribute('href', `${basePath()}pdf/${file}`);
        await expect(link).toHaveAttribute('download', file);
      }
    };
    await expectFile(`${slug}.pdf`);
    await page
      .locator('.recipe-toggles [data-recipe-option="variant"][data-value="dinkelvollkorn"]')
      .click();
    await expectFile(`${slug}-dinkelvollkorn.pdf`);
    await page.locator('.plan-toggle [data-recipe-option="plan"][data-value="nacht"]').click();
    await page.locator('.recipe-aside [data-scale-toggle]').click();
    await page.locator('.recipe-aside [data-recipe-option="factor"][data-value="2"]').click();
    await expectFile(`${slug}-dinkelvollkorn-nacht-2x.pdf`);
    await page
      .locator('.recipe-toggles [data-recipe-option="variant"][data-value="standard"]')
      .click();
    await expectFile(`${slug}-nacht-2x.pdf`);
  });

  test("variant sheets list that variant's ingredients", ({}, testInfo) => {
    desktopOnly(testInfo);
    expect(sheetText('br-05-sauerteig-toast-dinkelvollkorn')).toContain('Dinkelvollkornmehl');
    expect(sheetText('br-05-sauerteig-toast')).not.toContain('Dinkelvollkornmehl');
    expect(sheetText('br-03-weizenroggenbrot-herzhaft-nacht-1-5x')).toContain('großer laib');
  });
});

test.describe('B-107: the draft marker is never rendered', () => {
  test('no "Entwurf:" in any built page or print sheet', ({}, testInfo) => {
    desktopOnly(testInfo);
    const routes = discoverRoutes();
    expect(routes.length).toBeGreaterThan(10);
    const found = routes.filter((route) => {
      const file = join('dist', route.slice(basePath().length), 'index.html');
      const text = readFileSync(file, 'utf8')
        .replace(/<!--[\s\S]*?-->/g, '')
        .replace(/<(script|style)[\s\S]*?<\/\1>/g, '')
        .replace(/<[^>]+>/g, ' ');
      return /Entwurf:/i.test(text);
    });
    expect(found).toEqual([]);
  });

  test('home, starter and BR-01 show no "Entwurf:"', async ({ page }) => {
    for (const path of ['', 'starter/', 'rezepte/br-01-weizenbrot/']) {
      await open(page, path);
      expect(await page.locator('body').innerText(), path).not.toMatch(/Entwurf:/i);
    }
  });
});

test.describe('B-110: placeholder sizes are not shown, measures with the right noun', () => {
  test('hero dimension line and its spoken text', async ({ page }, testInfo) => {
    desktopOnly(testInfo);
    for (const slug of slugs) {
      const text = source(slug);
      const placeholder = /^loaf: \{[^\n]*sizePlaceholder: true/m.test(text);
      const loaf = !/^loaf: \{[^\n]*yieldLabel:/m.test(text);
      await open(page, `rezepte/${slug}/`);
      const line = page.locator('.recipe-hero__photo [data-dimension-line]');
      if (placeholder) {
        // Go-live (docs/livegang.md): no TODO text visible, so no dimension line
        // until Valentin's measures are in; the TODO stays in the recipe file.
        await expect(line, slug).toHaveCount(0);
        continue;
      }
      // N4-02 (Valentin, 2026-12-22): a loaf without any loaf photo shows its
      // dimension sheet instead; the sheet carries the measures (and says them).
      if ((await line.count()) === 0) {
        const sheet = page.locator('.recipe-hero__photo .loaf-sheet:visible');
        await expect(sheet, slug).toHaveAttribute('aria-label', /cm lang, .* cm breit/);
        continue;
      }
      const label = await line.locator('[data-dimension-label]').textContent();
      const spoken = (await line.locator('.visually-hidden').textContent()) ?? '';
      // Valentin's measures (2026-12-19): "ca. 25 × 20 cm, höhe ca. 10 cm",
      // the toast names its tin: "form 21,5 × 12 cm, höhe 11 cm".
      expect(label?.trim().replace(/\u00A0/g, ' '), slug).toMatch(
        /^(form )?(ca\. )?[\d,]+ × [\d,]+ cm(, höhe (ca\. )?[\d,]+ cm)?$/,
      );
      expect(spoken.includes('Laib'), slug).toBe(loaf);
    }
  });
});
