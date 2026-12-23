import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { test, expect } from './fixtures';
import { basePath } from '../scripts/serve-dist.mjs';
import { FONT_FACES, assertFontsLoaded } from '../scripts/font-check.mjs';
import {
  sheetLineDuration,
  sheetLineText,
  splitRingedValues,
  toSheetLines,
} from '../src/lib/pdfLines';
import { factorToken, pdfSheetName } from '../src/lib/pdfAssets';
import {
  DEV_UI_SELECTOR,
  PREVIEW_WIDTH,
  matchPdfAsset,
  renderPrintAssets,
} from '../scripts/dev-pdf.mjs';
import { PDF_PREVIEW } from '../src/config';

const slugs = readdirSync('dist/rezepte', { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map((entry) => entry.name);

const unique = (values: string[]) => [...new Set(values)];

/** Flour variants, plans (default first) and amount factors that the built recipe page offers. */
function recipeOptions(slug: string) {
  const html = readFileSync(`dist/rezepte/${slug}/index.html`, 'utf8');
  const defaultPlan = html.match(/data-pdf-default-plan="([^"]+)"/)![1];
  const defaultVariant = html.match(/data-pdf-default-variant="([^"]+)"/)![1];
  // Variant order follows the parts-list tables (photo notes and info lines
  // also carry data-variant, but only for some variants).
  const variants = unique(
    [...html.matchAll(/class="parts-list__table" data-variant="([^"]+)"/g)].map(
      (match) => match[1],
    ),
  );
  const plans = unique([...html.matchAll(/\sdata-plan="([^"]+)"/g)].map((match) => match[1]));
  const factors = unique(
    [...html.matchAll(/data-recipe-option="factor"[^>]*data-value="([^"]+)"/g)].map(
      (match) => match[1],
    ),
  ).map(Number);
  return { defaultPlan, defaultVariant, variants, plans, factors };
}

function expectOneA4Page(file: string) {
  const pdf = readFileSync(file).toString('latin1');
  expect(pdf.startsWith('%PDF'), file).toBe(true);
  expect(pdf.match(/\/Type\s*\/Page(?![A-Za-z])/g), file).toHaveLength(1);
  // Night round N6-A: the drawing sheet is white paper; no texture images to check.
  // A4 in points (595 x 842).
  expect(pdf, file).toMatch(/\/MediaBox\s*\[\s*0 0 59[45]\.\d+ 841\.\d+\s*\]/);
}

test.describe('PDF files', () => {
  for (const slug of slugs) {
    test(`${slug}: one A4 page and a preview image`, ({}, testInfo) => {
      test.skip(testInfo.project.name !== 'desktop', 'file-only check, runs once');
      expect(existsSync(`dist/pdf/${slug}-preview.webp`)).toBe(true);
      expectOneA4Page(`dist/pdf/${slug}.pdf`);
    });

    // B-085, B-105: one PDF per flour variant × plan × factor of the page,
    // each one A4 page.
    test(`${slug}: a one-page PDF for every variant × plan × factor`, ({}, testInfo) => {
      test.skip(testInfo.project.name !== 'desktop', 'file-only check, runs once');
      const { defaultPlan, defaultVariant, variants, plans, factors } = recipeOptions(slug);
      expect(plans[0]).toBe(defaultPlan);
      // Round 7 answers: the default variant may be another than the first (BR-01 Landbrot).
      expect(variants).toContain(defaultVariant);
      expect(factors).toEqual([0.5, 0.75, 1, 1.5, 2]);
      const expected = variants.flatMap((variant) =>
        plans.flatMap((plan) =>
          factors.map((factor) =>
            pdfSheetName(slug, plan, factor, defaultPlan, {
              id: variant,
              defaultId: defaultVariant,
            }),
          ),
        ),
      );
      expect(unique(expected)).toHaveLength(variants.length * plans.length * factors.length);
      for (const sheet of expected) expectOneA4Page(`dist/pdf/${sheet}.pdf`);
      // Exactly these sheets for the recipe (no slug is the prefix of another).
      const built = readdirSync('dist/pdf').filter(
        (name) => (name === `${slug}.pdf` || name.startsWith(`${slug}-`)) && name.endsWith('.pdf'),
      );
      expect(built.sort()).toEqual(expected.map((sheet) => `${sheet}.pdf`).sort());
      // Only the default sheet has a preview image.
      const previews = readdirSync('dist/pdf').filter(
        (name) => name.startsWith(`${slug}-`) && name.endsWith('-preview.webp'),
      );
      expect(previews).toEqual([`${slug}-preview.webp`]);
    });

    // B-087: the sheet keeps the whole bake step: scoring and the times and
    // temperatures with and without lid, as far as the step text has them.
    test(`${slug}: every sheet keeps scoring and the lid-on/lid-off bake data`, ({}, testInfo) => {
      test.skip(testInfo.project.name !== 'desktop', 'file-only check, runs once');
      const { defaultPlan, plans, factors } = recipeOptions(slug);
      const source = readFileSync(`src/content/recipes/${slug}.md`, 'utf8');
      let checked = 0;
      for (const plan of plans) {
        const block = source.split(/\n {2}- id: /).find((part) => part.startsWith(`${plan}\n`));
        const bakeText = block?.match(/text: "([^"]*)"[^\n]*bake: true/)?.[1] ?? '';
        if (bakeText.includes('TODO(valentin)')) continue;
        const expected = [
          /einschneiden/i.test(bakeText) ? 'einschneiden' : '',
          ...[...bakeText.matchAll(/(\d+(?:–\d+)? min) (mit|ohne) Deckel bei (\d+ °C)/g)].map(
            ([, time, lid, temperature]) => `${time} ${lid} deckel ${temperature}`,
          ),
        ].filter(Boolean);
        for (const factor of factors) {
          const sheet = pdfSheetName(slug, plan, factor, defaultPlan);
          const text = readFileSync(`dist/pdf/${sheet}/index.html`, 'utf8')
            .replace(/<[^>]+>/g, '')
            .replace(/[⁠]/g, '')
            .replace(/ |&nbsp;/g, ' ');
          for (const part of expected) expect(text, sheet).toContain(part);
          if (expected.length === 3) checked += 1;
        }
      }
      // BR-01 to BR-04 have real bake data in both plans.
      if (/^br-0[1-4]-/.test(slug)) expect(checked).toBe(plans.length * factors.length);
    });
  }

  test('file names: default sheet keeps the recipe name, others name plan and factor', () => {
    expect(pdfSheetName('br-01-weizenbrot', 'nacht', 1, 'nacht')).toBe('br-01-weizenbrot');
    // B-105: the default variant keeps the names, another variant adds its id.
    const standard = { id: 'standard', defaultId: 'standard' };
    const dinkel = { id: 'dinkelvollkorn', defaultId: 'standard' };
    expect(pdfSheetName('br-05-sauerteig-toast', 'tag', 1, 'tag', standard)).toBe(
      'br-05-sauerteig-toast',
    );
    expect(pdfSheetName('br-05-sauerteig-toast', 'nacht', 2, 'tag', standard)).toBe(
      'br-05-sauerteig-toast-nacht-2x',
    );
    expect(pdfSheetName('br-05-sauerteig-toast', 'tag', 1, 'tag', dinkel)).toBe(
      'br-05-sauerteig-toast-dinkelvollkorn',
    );
    expect(pdfSheetName('br-05-sauerteig-toast', 'nacht', 0.5, 'tag', dinkel)).toBe(
      'br-05-sauerteig-toast-dinkelvollkorn-nacht-0-5x',
    );
    expect(pdfSheetName('br-01-weizenbrot', 'nacht', 2, 'nacht')).toBe('br-01-weizenbrot-nacht-2x');
    expect(pdfSheetName('br-01-weizenbrot', 'tag', 1, 'nacht')).toBe('br-01-weizenbrot-tag-1x');
    expect(factorToken(1.5)).toBe('1-5x');
    expect(factorToken(0.5)).toBe('0-5x');
  });

  // B-077: previews come from the production build, never with dev UI.
  test('built print pages and previews never contain the dev toolbar', ({}, testInfo) => {
    test.skip(testInfo.project.name !== 'desktop', 'file-only check, runs once');
    const sheets = readdirSync('dist/pdf', { withFileTypes: true }).filter((entry) =>
      entry.isDirectory(),
    );
    expect(sheets.length).toBeGreaterThan(0);
    for (const sheet of sheets) {
      const html = readFileSync(join('dist/pdf', sheet.name, 'index.html'), 'utf8');
      expect(html, sheet.name).not.toContain(DEV_UI_SELECTOR);
    }
  });
});

test.describe('PDF content helpers', () => {
  test('dev preview width equals PDF_PREVIEW.width', ({}, testInfo) => {
    test.skip(testInfo.project.name !== 'desktop', 'file-only check, runs once');
    expect(PREVIEW_WIDTH).toBe(PDF_PREVIEW.width);
  });

  test('sheet line: pdf wording, else the full text; duration unless named or bake step', () => {
    const bake = 'topf 50 min bei 250 °C vorheizen · einschneiden · 20 min mit deckel 250 °C';
    expect(
      sheetLineText({ phase: 'Tag 2', text: 'Topf …', pdf: bake, duration: '1,5 h', bake: true }),
    ).toBe(bake);
    expect(
      sheetLineText({
        phase: 'Morgens',
        text: 'Mehl und Wasser mischen (Autolyse).',
        pdf: 'mehl + wasser mischen (autolyse)',
        duration: '45 min',
      }),
    ).toBe('mehl + wasser mischen (autolyse)');
    // Round 12 ("·" list, 11): the duration goes to its own column.
    expect(
      sheetLineDuration({
        phase: 'Morgens',
        text: 'Mehl und Wasser mischen (Autolyse).',
        pdf: 'mehl + wasser mischen (autolyse)',
        duration: '45 min',
      }),
    ).toBe('45 min');
    expect(
      sheetLineDuration({
        phase: 'Tag 2',
        text: 'Topf …',
        pdf: bake,
        duration: '1,5 h',
        bake: true,
      }),
    ).toBeUndefined();
    const placeholder = 'Backen. TODO(valentin): Temperatur und Zeit.';
    expect(sheetLineText({ phase: 'Abends', text: placeholder, duration: '', bake: true })).toBe(
      'Backen. TODO(valentin): Temperatur und Zeit',
    );
  });

  test('rings only the first percentage value; groups dayparts', () => {
    const lines = toSheetLines([
      { part: 'mittags', text: 'stockgare bis +50 % (4–5 h)' },
      { part: 'mittags', text: 'noch 30 % mehr' },
      { part: 'abends', text: 'formen' },
    ]);
    expect(lines.map((line) => line.partLabel)).toEqual(['mittags', undefined, 'abends']);
    expect(lines.every((line) => Math.abs(line.tilt) <= 0.6)).toBe(true);
    const segments = splitRingedValues(lines.map((line) => line.text));
    expect(segments[0].filter((s) => s.ringed).map((s) => s.text)).toEqual(['+50 %']);
    expect(segments[1].some((s) => s.ringed)).toBe(false);
  });
});

for (const slug of slugs) {
  test(`print page ${slug}: fonts, sidebar width and A4 size`, async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== 'desktop', 'fixed A4 layout, runs once per recipe');
    await page.setViewportSize({ width: 794, height: 1123 });
    await page.goto(`${basePath()}pdf/${slug}/`);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex');
    await expect(page.locator('nav, footer, script[src]')).toHaveCount(0);
    await assertFontsLoaded(page, [
      FONT_FACES.pdfHand,
      FONT_FACES.hand,
      FONT_FACES.stencil,
      FONT_FACES.display,
      FONT_FACES.body,
      FONT_FACES.mono,
    ]);
    // Night round N6-A (Valentin, 2026-12-22: "Zeichnungsblatt A übernehmen,
    // nur diese eine Version"): the drawing sheet, white A4 with the title,
    // the work plan, the right column and the example schedule.
    const sheet = page.locator('[data-pdf-sheet]');
    expect(await sheet.boundingBox()).toMatchObject({ width: 794, height: 1123 });
    await expect(sheet.locator('.za__plan-title')).toHaveText('Arbeitsplan');
    const column = await sheet.locator('.za__side').boundingBox();
    expect(Math.round(column?.width ?? 0)).toBe(236);
    await expect(sheet.locator('.sheet-schedule')).toHaveCount(1);
    // The sheet has no address line (sheet A has none); never the example host.
    await expect(page.locator('body')).not.toContainText('example.org');
  });
}

test('recipe page: PDF section sits between schedule and FAQ with a loading preview', async ({
  page,
}) => {
  const slug = slugs[0];
  await page.goto(`${basePath()}rezepte/${slug}/`);
  const link = page.locator('a', { hasText: 'PDF laden' });
  await expect(link).toHaveCount(1);
  await expect(link).toHaveAttribute('href', `${basePath()}pdf/${slug}.pdf`);
  await expect(link).toHaveAttribute('download', `${slug}.pdf`);
  // B-078: no "a4 · 1 seite · <size>" meta line.
  await expect(page.locator('.recipe-pdf__meta')).toHaveCount(0);
  await expect(page.locator('section.recipe-pdf')).not.toContainText('a4 · 1 seite');

  const order = await page.evaluate(() => {
    const top = (selector: string) => document.querySelector(selector)!.getBoundingClientRect().top;
    return [top('.recipe-schedule'), top('.recipe-pdf')];
  });
  expect(order[0]).toBeLessThan(order[1]);

  // B-009: the preview is part of the download, without a second tab stop.
  const previewLink = page.locator('a.recipe-pdf__preview-link');
  await expect(previewLink).toHaveAttribute('href', `${basePath()}pdf/${slug}.pdf`);
  await expect(previewLink).toHaveAttribute('download', `${slug}.pdf`);
  await expect(previewLink).toHaveAttribute('tabindex', '-1');
  await expect(previewLink).toHaveAttribute('aria-hidden', 'true');
  await expect(previewLink.locator('.recipe-pdf__img')).toHaveCount(1);

  const img = page.locator('.recipe-pdf__img');
  await expect(img).toHaveAttribute('loading', 'lazy');
  await expect(img).toHaveAttribute('alt', /^Vorschau: erste Seite des Rezept-PDFs /);
  await img.scrollIntoViewIfNeeded();
  await expect
    .poll(() => img.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth))
    .toBe(PDF_PREVIEW.width);
});

test.describe('PDF dev fallbacks', () => {
  test('dev middleware matches only PDF assets below the base', () => {
    expect(matchPdfAsset('/pdf/br-01-weizenbrot.pdf', '/')).toEqual({
      sheet: 'br-01-weizenbrot',
      kind: 'pdf',
    });
    // Same names as the build (B-085).
    expect(matchPdfAsset('/pdf/br-01-weizenbrot-tag-1-5x.pdf', '/')).toEqual({
      sheet: 'br-01-weizenbrot-tag-1-5x',
      kind: 'pdf',
    });
    expect(matchPdfAsset('/ph4/pdf/br-01-weizenbrot-preview.webp', '/ph4/')).toEqual({
      sheet: 'br-01-weizenbrot',
      kind: 'preview',
    });
    expect(matchPdfAsset('/pdf/br-01-weizenbrot/', '/')).toBeNull();
    expect(matchPdfAsset('/pdf/concrete-print.jpg', '/')).toBeNull();
    expect(matchPdfAsset('/pdf/x.pdf', '/ph4/')).toBeNull();
  });
});

test.describe('dev PDF route (B-072)', () => {
  test('renderPrintAssets of the dev integration yields a one-page PDF and the preview', async ({
    page,
    context,
  }, testInfo) => {
    test.skip(testInfo.project.name !== 'desktop', 'fixed A4 layout, runs once');
    const { default: sharp } = await import('sharp');
    const failed: string[] = [];
    page.on('response', (response) => {
      if (response.status() >= 400) failed.push(`${response.status()} ${response.url()}`);
    });
    await page.setViewportSize({ width: 794, height: 1123 });
    await page.goto(`${basePath()}pdf/br-01-weizenbrot/`, { waitUntil: 'networkidle' });
    // B-077: what the dev server injects must not reach the PDF or preview.
    await page.evaluate((selector) => {
      const toolbar = document.createElement(selector);
      toolbar.textContent = 'dev toolbar';
      document.body.append(toolbar);
    }, DEV_UI_SELECTOR);
    const { pdf, preview } = await renderPrintAssets(page, context, sharp);
    await expect(page.locator(DEV_UI_SELECTOR)).toHaveCount(0);
    expect(failed).toEqual([]);
    const text = pdf.toString('latin1');
    expect(text.startsWith('%PDF')).toBe(true);
    expect(text.match(/\/Type\s*\/Page(?![A-Za-z])/g)).toHaveLength(1);
    // Night round N6-A: the drawing sheet is white paper, no texture images.
    expect((await sharp(preview).metadata()).width).toBe(PREVIEW_WIDTH);
  });
});

test.describe('PDF sheet content is derived from the recipe (B-072)', () => {
  test('BR-01 print page lists steps per daypart, without TODO lines', async ({
    page,
  }, testInfo) => {
    test.skip(testInfo.project.name !== 'desktop', 'fixed A4 layout, runs once');
    await page.goto(`${basePath()}pdf/br-01-weizenbrot/`);
    // Night round N6-A: the work plan is a table; a phase names its first step.
    const plan = page.locator('[data-fit-zone="arbeitsplan"]');
    await expect(plan).not.toContainText('TODO');
    // The overnight Stockgare starts 13:45 and is "mittags" (Valentin,
    // 2026-12-23, answer 19: Mittags from 12:00, Nachmittags from 14:00).
    await expect(page.locator('.za__step--phase .za__phase')).toHaveText([
      'vorabend',
      'morgens',
      'mittags',
      'abends',
      'tag 2',
    ]);
    await expect(page.locator('.za__ring')).toHaveCount(1);
    // Valentin, 2026-12-22: the bread's name, not the umbrella title, and no
    // "mehl:" line for a named variant.
    await expect(page.locator('.za__title')).toHaveText('Pain de Campagne');
    await expect(page.locator('.za__field-label', { hasText: /^mehl$/ })).toHaveCount(0);
  });
});

// B-075: the PDF section is a section of its own after the Beispiel-Zeitplan.
test('recipe page: PDF section layout, preview ratio, one-line button, real file size', async ({
  page,
}, testInfo) => {
  const slug = slugs[0];
  const mobile = testInfo.project.name.startsWith('mobile');
  await page.goto(`${basePath()}rezepte/${slug}/`);
  const section = page.locator('section.recipe-pdf');
  await expect(
    section.getByRole('heading', { name: 'Rezept zum Mitnehmen', level: 2 }),
  ).toHaveCount(1);
  // Exactly one PDF entry point (button); the preview link is aria-hidden.
  await expect(page.locator('a', { hasText: 'Rezept als PDF' })).toHaveCount(0);
  const after = await page.evaluate(
    () =>
      !!(
        document
          .querySelector('#zeitplan')!
          .closest('section')!
          .compareDocumentPosition(document.querySelector('section.recipe-pdf')!) &
        Node.DOCUMENT_POSITION_FOLLOWING
      ),
  );
  expect(after).toBe(true);

  const img = page.locator('.recipe-pdf__img');
  await img.scrollIntoViewIfNeeded();
  await expect
    .poll(() => img.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth))
    .toBe(PDF_PREVIEW.width);
  const natural = await img.evaluate((el: HTMLImageElement) => el.naturalHeight / el.naturalWidth);
  expect(Math.abs(natural / (297 / 210) - 1)).toBeLessThan(0.02);
  const box = await page.locator('.recipe-pdf__sheet').evaluate((el) => {
    const rect = el.getBoundingClientRect();
    const sectionRect = el.closest('section')!.getBoundingClientRect();
    return { width: rect.width, section: sectionRect.width };
  });
  if (!mobile) expect(box.width / box.section).toBeGreaterThan(0.38);
  const angle = await page.locator('.recipe-pdf__sheet').evaluate((el) => {
    const m = new DOMMatrix(getComputedStyle(el).transform);
    return (Math.atan2(m.b, m.a) * 180) / Math.PI;
  });
  if (mobile) {
    expect(angle).toBeLessThan(0);
    expect(angle).toBeGreaterThanOrEqual(-2.01);
  } else {
    expect(angle).toBeCloseTo(-3, 1);
  }

  const button = section.locator('a.button');
  await expect(button).toHaveText('PDF laden');
  const metrics = await button.evaluate((el) => {
    const style = getComputedStyle(el);
    return {
      whiteSpace: style.whiteSpace,
      height: el.getBoundingClientRect().height,
      fontSize: parseFloat(style.fontSize),
      width: el.getBoundingClientRect().width,
      parent: el.parentElement!.getBoundingClientRect().width,
    };
  });
  expect(metrics.whiteSpace).toBe('nowrap');
  expect(metrics.height).toBeGreaterThanOrEqual(44);
  expect(metrics.height).toBeLessThan(metrics.fontSize * 3);
  // Full width minus the 2 x 10px room for the viewfinder corners.
  if (mobile) expect(metrics.width).toBeGreaterThanOrEqual(metrics.parent - 21);

  // B-078: the button sits directly under the text; no rule around the heading.
  const gap = await page.evaluate(() => {
    const text = document.querySelector('.recipe-pdf__text')!.getBoundingClientRect();
    const link = document.querySelector('.recipe-pdf__action a.button')!.getBoundingClientRect();
    return link.top - text.bottom;
  });
  expect(gap).toBeGreaterThanOrEqual(0);
  expect(gap).toBeLessThanOrEqual(24);
  const rules = await section.evaluate(
    (el) =>
      [el, ...el.querySelectorAll('*')].filter((node) => {
        if (node.matches('.recipe-pdf__sheet, .recipe-pdf__sheet *, a.button')) return false;
        const style = getComputedStyle(node);
        return (
          node.tagName === 'HR' ||
          parseFloat(style.borderTopWidth) > 0 ||
          parseFloat(style.borderBottomWidth) > 0
        );
      }).length,
  );
  expect(rules).toBe(0);
});

// B-085: the button follows the plan toggle and the amount control.
test('recipe page: PDF links follow plan and amount', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name.startsWith('mobile'), 'same script; mobile runs the sheet copy');
  const slug = 'br-01-weizenbrot';
  const { defaultPlan, plans } = recipeOptions(slug);
  const otherPlan = plans.find((plan) => plan !== defaultPlan)!;
  await page.goto(`${basePath()}rezepte/${slug}/`);
  const links = page.locator('section.recipe-pdf [data-pdf-link]');
  await expect(links).toHaveCount(2);
  const expectFile = async (file: string) => {
    for (const link of await links.all()) {
      await expect(link).toHaveAttribute('href', `${basePath()}pdf/${file}`);
      await expect(link).toHaveAttribute('download', file);
    }
    expect(existsSync(join('dist', 'pdf', file)), file).toBe(true);
  };
  await expectFile(`${slug}.pdf`);

  await page.locator(`.plan-toggle [data-recipe-option="plan"][data-value="${otherPlan}"]`).click();
  await expectFile(`${pdfSheetName(slug, otherPlan, 1, defaultPlan)}.pdf`);

  await page.locator('.recipe-aside [data-scale-toggle]').click();
  await page.locator('.recipe-aside [data-recipe-option="factor"][data-value="2"]').click();
  await expectFile(`${pdfSheetName(slug, otherPlan, 2, defaultPlan)}.pdf`);

  await page
    .locator(`.plan-toggle [data-recipe-option="plan"][data-value="${defaultPlan}"]`)
    .click();
  await expectFile(`${slug}-${defaultPlan}-2x.pdf`);

  await page.locator('.recipe-aside [data-recipe-option="factor"][data-value="1"]').click();
  await expectFile(`${slug}.pdf`);
});

// B-085: the sheet of a plan × factor shows that plan's steps and the scaled amounts.
test('print page of a plan × factor: scaled amounts, plan steps, plan and amount in the meta', async ({
  page,
}, testInfo) => {
  test.skip(testInfo.project.name !== 'desktop', 'fixed A4 layout, runs once');
  const slug = 'br-01-weizenbrot';
  await page.goto(`${basePath()}pdf/${slug}/`);
  const baseAmounts = await page.locator('.za__part-amount').allTextContents();
  await page.goto(`${basePath()}pdf/${slug}-tag-2x/`);
  const amounts = await page.locator('.za__part-amount').allTextContents();
  expect(amounts).toHaveLength(baseAmounts.length);
  amounts.forEach((amount, index) => {
    const base = Number(baseAmounts[index].split(' ')[0].replace(',', '.'));
    const value = Number(amount.split(' ')[0].replace(',', '.'));
    expect(Math.abs(value - base * 2)).toBeLessThanOrEqual(0.5);
  });
  // Night round N6-A: plan and amount stand in the title block.
  const fields = page.locator('.za__fields');
  await expect(fields).toContainText('2 laibe');
  await expect(fields).toContainText('an einem tag');
  // Valentin's text pass (2026-12-22, part 4): the same-day plan starts the
  // evening before with the starter feeding, so "vorabend" is in it too; what
  // tells it from the night plan is that it has no "tag 2".
  const phases = await page.locator('.za__step--phase .za__phase').allTextContents();
  expect(phases.map((phase) => phase.trim().toLowerCase())).not.toContain('tag 2');
});
