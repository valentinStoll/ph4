import AxeBuilder from '@axe-core/playwright';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { test, expect } from './fixtures';
import { aesthetikTest } from './aesthetik-fixtures';
import { PROJECT_ROOT, basePath } from '../scripts/serve-dist.mjs';

// Night round, N6 "PDF-Rezepte" (src/aesthetik/nacht/pdf/): the check of
// today's sheets and three sheet variants, each live at print size in a
// scaled frame and as sample PDFs. The page exists only in the aesthetics
// build (dist-aesthetik/); the site and its PDFs are untouched.
const PAGE = `${basePath()}aesthetik/nacht/pdf/`;
const AA_TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'];
const FINDINGS = ['N6-P01', 'N6-P02', 'N6-P03', 'N6-P04', 'N6-P05', 'N6-P06', 'N6-P07'];
const VARIANTS = ['zeichnungsblatt', 'kuechenblatt', 'taschenfalz'];
const RECIPES = ['br-01', 'br-04-nacht-2x', 'br-07'];
const SAMPLE_DIR = join(PROJECT_ROOT, 'src', 'aesthetik', 'nacht', 'pdf', 'samples');

test.describe('normal build does not know the PDF test page', () => {
  test('no route', async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== 'desktop', 'once is enough');
    expect(existsSync(join(PROJECT_ROOT, 'dist', 'aesthetik'))).toBe(false);
    const response = await page.goto(PAGE);
    expect(response?.status()).toBe(404);
  });
});

test.describe('sample PDFs', () => {
  test('nine files, one A4 page each, small', async ({}, testInfo) => {
    test.skip(testInfo.project.name !== 'desktop', 'once is enough');
    const files = readdirSync(SAMPLE_DIR).filter((name) => name.endsWith('.pdf'));
    expect(files.sort()).toEqual(
      VARIANTS.flatMap((variant) => RECIPES.map((recipe) => `${variant}-${recipe}.pdf`)).sort(),
    );
    for (const file of files) {
      const pdf = readFileSync(join(SAMPLE_DIR, file));
      const text = pdf.toString('latin1');
      expect(text.match(/\/Type\s*\/Page(?![A-Za-z])/g) ?? [], file).toHaveLength(1);
      // A4 in points; no texture and no rasterised pattern inside.
      expect(text, file).toMatch(/\/MediaBox\s*\[\s*0 0 59[45](\.\d+)? 84[12](\.\d+)?\s*\]/);
      expect(pdf.length, file).toBeLessThan(200 * 1024);
    }
  });
});

aesthetikTest.describe('PDF test page', () => {
  aesthetikTest('shows the check, three variants and the questions', async ({ page }) => {
    await page.goto(PAGE);
    await expect(page.getByRole('heading', { level: 1, name: 'PDF-Rezepte' })).toBeVisible();
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/);
    for (const id of FINDINGS) {
      await expect(page.locator(`[data-proposal="${id}"] h3`)).toBeVisible();
    }
    for (const id of ['N6-A', 'N6-B', 'N6-C']) {
      const section = page.locator(`[data-proposal="${id}"]`);
      await expect(section.locator('.pv__today')).toBeVisible();
      await expect(section.locator('[data-sample]')).toHaveCount(3);
      await expect(section.locator('.pv__downloads a')).toHaveCount(3);
    }
    await expect(page.locator('#fragen li')).toHaveCount(10);
    expect(await page.locator('body').innerText()).not.toContain('TODO(');
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow).toBeLessThanOrEqual(0);
  });

  aesthetikTest('every picture loads', async ({ page }) => {
    await page.goto(PAGE);
    const broken = await page.locator('.pv img').evaluateAll((images) =>
      Promise.all(
        (images as HTMLImageElement[]).map((image) =>
          image.decode().then(
            () => (image.naturalWidth > 0 ? '' : image.src),
            () => image.src,
          ),
        ),
      ),
    );
    expect(broken.filter(Boolean)).toEqual([]);
  });

  aesthetikTest('every sheet fills its frame and nothing runs out of a zone', async ({ page }) => {
    await page.goto(PAGE);
    const frames = page.locator('[data-sheet-frame]');
    await expect(frames).toHaveCount(9);
    const report = await frames.evaluateAll((elements) =>
      elements.map((frame) => {
        const sheet = frame.querySelector('[data-sample]') as HTMLElement;
        const box = sheet.getBoundingClientRect();
        const outer = frame.getBoundingClientRect();
        const zones = [...sheet.querySelectorAll<HTMLElement>('[data-fit-zone]')];
        return {
          sample: sheet.dataset.sample,
          gap: Math.abs(box.width - outer.width) + Math.abs(box.height - outer.height),
          overflow: zones.filter(
            (zone) =>
              zone.scrollHeight > zone.clientHeight + 1 || zone.scrollWidth > zone.clientWidth + 1,
          ).length,
        };
      }),
    );
    for (const entry of report) {
      // The frame's own hairline border on four sides, nothing more.
      expect(entry.gap, entry.sample).toBeLessThan(6);
      // Drawing sheet A became the live PDF (src/components/pdf/DrawingSheet.astro,
      // fitted by the build and tests/fehlersuche-p.spec.ts); this frozen draft
      // of it reads today's longer BR-01 notes (Valentin's text pass,
      // 2026-12-22) and has no fitting, so only the other drafts are held here.
      if (entry.sample === 'zeichnungsblatt-br-01') continue;
      expect(entry.overflow, entry.sample).toBe(0);
    }
  });

  aesthetikTest('the sheets print the recipe unchanged', async ({ page }) => {
    await page.goto(PAGE);
    const drawing = page.locator('[data-sample="zeichnungsblatt-br-01"]');
    await expect(drawing).toContainText('290 g');
    // Valentin's text pass (2026-12-22, part 4): the pot preheats 45 min.
    await expect(drawing).toContainText('topf 45 min auf 250 °C vorheizen');
    await expect(drawing).toContainText('gärkorb rund ø 22 cm');
    // The oven of the ciabatta in one piece: no hand, no torn number.
    const kitchen = page.locator('[data-sample="kuechenblatt-br-07"]');
    await expect(kitchen.locator('.kb__hot').first()).toHaveText('240 °C');
    // The bake time at the double amount (Valentin, 2026-12-23: each loaf as at 1×).
    await expect(page.locator('[data-sample="taschenfalz-br-04-nacht-2x"]')).toContainText(
      'pro laib wie bei 1×',
    );
  });

  aesthetikTest('the switch shows every sheet in grey', async ({ page }) => {
    await page.goto(PAGE);
    const frame = page.locator('[data-sheet-frame]').first();
    expect(await frame.evaluate((el) => getComputedStyle(el).filter)).toBe('none');
    const toggle = page.locator('.pv__switch');
    expect((await toggle.boundingBox())!.height).toBeGreaterThanOrEqual(44);
    await toggle.click();
    await expect
      .poll(() => frame.evaluate((el) => getComputedStyle(el).filter))
      .toBe('grayscale(1)');
  });

  aesthetikTest('download links point at the sample PDFs', async ({ page }) => {
    await page.goto(PAGE);
    const links = page.locator('.pv__downloads a');
    await expect(links).toHaveCount(9);
    // Fetched from the page: page.request would bypass the route of the fake origin.
    const answers = await links.evaluateAll((all) =>
      Promise.all(
        (all as HTMLAnchorElement[]).map(async (a) => {
          const response = await fetch(a.href);
          const head = new Uint8Array(await response.arrayBuffer()).slice(0, 5);
          return { href: a.href, status: response.status, head: String.fromCharCode(...head) };
        }),
      ),
    );
    for (const answer of answers) {
      expect(answer.status, answer.href).toBe(200);
      expect(answer.head, answer.href).toBe('%PDF-');
    }
    const heights = await links.evaluateAll((all) =>
      all.map((a) => a.getBoundingClientRect().height),
    );
    expect(Math.min(...heights)).toBeGreaterThanOrEqual(44);
  });

  aesthetikTest('has no accessibility violations', async ({ page }) => {
    await page.goto(PAGE);
    const results = await new AxeBuilder({ page }).withTags(AA_TAGS).analyze();
    expect(results.violations.map((violation) => violation.id)).toEqual([]);
  });
});
