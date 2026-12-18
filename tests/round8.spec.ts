import type { Page } from '@playwright/test';
import { test, expect } from './fixtures';
import { basePath } from '../scripts/serve-dist.mjs';

// Round 8 (Valentin's blocks 50–56): one block per describe.

async function open(page: Page, path: string) {
  await page.goto(`${basePath()}${path}`);
  await page.evaluate(() => document.fonts.ready);
}

/** Text without the glue characters glueUnits inserts. */
const plain = (text: string) => text.replace(/[  ]/g, ' ').replace(/⁠/g, '').trim();

const isMobile = (name: string) => name.startsWith('mobile');

test.describe('50. variant hints', () => {
  /** Valentin's list, wording exact: recipe, then [toggle path, hint]. */
  const HINTS: [string, [string[], string][]][] = [
    [
      'br-01-weizenbrot',
      [
        [['Pain de Campagne'], 'Das T65 hat Malz und bräunt dadurch schön kräftig.'],
        [
          ['Weißbrot'],
          'Das 550 S-Fit nimmt etwas mehr Wasser auf, deshalb kommt hier ein bisschen mehr rein.',
        ],
        [
          ['Landbrot'],
          'Das 1050 bindet mehr Wasser, deshalb kommt hier etwas mehr rein. Dafür bekommt das Brot eine kräftige Kruste und deutlich mehr Aroma.',
        ],
      ],
    ],
    [
      'br-02-vollkornbrot',
      [
        [['Hell', 'Weizen'], 'Schön locker und mild, lässt sich gut formen.'],
        [
          ['Hell', 'Weizen + Dinkel'],
          'Etwas vorsichtiger kneten und falten, der Dinkel reißt schneller.',
        ],
        [
          ['Dunkel', 'Weizen'],
          'Etwas mehr Flüssigkeit, das 1050 und Weizenvollkorn ziehen beide Wasser.',
        ],
        [
          ['Dunkel', 'Weizen + Dinkel'],
          'Etwas vorsichtiger kneten und falten, der Dinkel reißt schneller.',
        ],
      ],
    ],
    [
      'br-03-roggenmischbrot',
      [
        [['Mischbrot'], 'Der Roggen bringt eine feine Säure und hält das Brot länger frisch.'],
        [['Bauernbrot'], 'Das 1050 bindet mehr Wasser, deshalb kommt hier etwas mehr rein.'],
      ],
    ],
    [
      'br-05-sauerteig-toast',
      [
        [
          ['Buttertoast'],
          'Hier wird geknetet, nicht gefaltet. Die Butter erst einkneten, wenn der Teig schon glatt ist.',
        ],
        [
          ['Dinkelvollkorn'],
          'Etwas mehr Haferdrink, weil das Vollkorn mehr aufnimmt. Kürzer kneten als beim hellen, der Dinkel verträgt nicht so viel.',
        ],
        [['Weizenvollkorn'], 'Etwas mehr Haferdrink, weil das Vollkorn mehr aufnimmt.'],
      ],
    ],
  ];

  for (const [slug, rows] of HINTS) {
    test(`${slug}: the active variant shows Valentin's hint`, async ({ page }) => {
      await open(page, `rezepte/${slug}/`);
      for (const [path, hint] of rows) {
        for (const name of path) {
          await page
            .locator(
              '.recipe-toggles [data-recipe-option="variant"], .recipe-toggles [data-recipe-option="axis"]',
            )
            .filter({
              has: page.locator('.recipe-toggles__name', {
                hasText: new RegExp(`^${name.replace(/[+]/g, '\\+')}$`),
              }),
            })
            .click();
        }
        const visible = page.locator('.recipe-variant-info [data-variant]:visible');
        await expect(visible).toHaveCount(1);
        expect(plain(await visible.innerText())).toBe(hint);
      }
    });
  }
});

test.describe('51. plan notes', () => {
  /** Recipe → [plan id, note lines]; the first plan is the recommended one. */
  const BREAD = {
    nacht: ['meine empfehlung', 'für mehr aroma und bessere verträglichkeit'],
    tag: ["wenn's mal schnell gehen muss"],
  };
  const FOCACCIA = {
    nacht: ['meine empfehlung', 'für ein stärkeres sauerteig-aroma'],
    tag: ['mild und frisch, mit wenig säure'],
  };
  const NOTES: [string, string, Record<string, string[]>][] = [
    ['br-01-weizenbrot', 'nacht', BREAD],
    ['br-02-vollkornbrot', 'nacht', BREAD],
    ['br-03-roggenmischbrot', 'nacht', BREAD],
    ['br-04-saatenbrot', 'nacht', BREAD],
    [
      'br-05-sauerteig-toast',
      'tag',
      {
        tag: ['meine empfehlung', 'für einen milden, leichten toast'],
        nacht: ['für bessere verträglichkeit und eine sauerteig-note'],
      },
    ],
    ['br-06-focaccia', 'nacht', FOCACCIA],
    ['br-07-ciabatta', 'nacht', FOCACCIA],
  ];

  for (const [slug, recommended, notes] of NOTES) {
    test(`${slug}: note on hover or tap, never over anything`, async ({ page }, testInfo) => {
      await open(page, `rezepte/${slug}/`);
      const plans = page.locator('.recipe-toggles [data-recipe-option="plan"]');
      // No "(empfohlen)" on the buttons; the recommended plan is preselected.
      await expect(plans.filter({ hasText: 'empfohlen' })).toHaveCount(0);
      await expect(plans.and(page.locator('[aria-pressed="true"]'))).toHaveAttribute(
        'data-value',
        recommended,
      );
      const visibleNote = page.locator('[data-plan-note]:visible');
      await expect(visibleNote).toHaveCount(0);
      for (const [plan, lines] of Object.entries(notes)) {
        const button = plans.and(page.locator(`[data-value="${plan}"]`));
        if (isMobile(testInfo.project.name)) await button.tap();
        else await button.hover();
        await expect(visibleNote).toHaveCount(1);
        expect(
          (await visibleNote.innerText())
            .split('\n')
            .map((line) => line.trim().toLowerCase())
            .filter(Boolean),
        ).toEqual(lines);
        await expect(visibleNote).toHaveCSS('font-family', /Rock Salt/);
        // Nothing else of the page under the note's box.
        // Two frames: under reduced motion every change still runs a 0.01ms
        // transition (base.css), so measure the settled layout.
        await page.evaluate(
          () => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done))),
        );
        const hits = await visibleNote.evaluate((note) => {
          const box = note
            .querySelector('.recipe-toggles__plan-note-body')!
            .getBoundingClientRect();
          return [
            ...document.querySelectorAll(
              '.recipe-toggles button, .recipe-toggles__label, .recipe-toggles__overview, .recipe-variant-info p:not([hidden]), .page-hero, .recipe-body',
            ),
          ]
            .filter((element) => {
              const other = element.getBoundingClientRect();
              return (
                other.width > 0 &&
                !(
                  other.right <= box.left ||
                  other.left >= box.right ||
                  other.bottom <= box.top ||
                  other.top >= box.bottom
                )
              );
            })
            .map((element) => element.className);
        });
        expect(hits, `${plan} note overlaps`).toEqual([]);
      }
      if (!isMobile(testInfo.project.name)) {
        await page.mouse.move(0, 0);
        await expect(visibleNote).toHaveCount(0);
      }
    });
  }
});

test.describe('52. yield words per factor', () => {
  const YIELDS: [string, string[]][] = [
    ['br-05-sauerteig-toast', ['kleinere Form', '1 Toastbrot', 'größere Form', '2 Toastbrote']],
    ['br-06-focaccia', ['kleines Focaccia', '1 Focaccia', 'großes Focaccia', '2 Focaccias']],
    // TODO(valentin): noch nicht final bestätigt.
    ['br-07-ciabatta', ['1 Ciabatta', '2 Ciabatta', '3 Ciabatta', '4 Ciabatta']],
  ];

  for (const [slug, words] of YIELDS) {
    test(`${slug}: the Stückliste header names the amount`, async ({ page }, testInfo) => {
      test.skip(isMobile(testInfo.project.name), 'the sheet shares the code (parts-sheet.spec)');
      await open(page, `rezepte/${slug}/`);
      const header = page.locator('.recipe-aside .parts-list__yield');
      await expect(header).toHaveText(words[1]);
      await page.locator('.recipe-aside [data-scale-toggle]').click();
      for (const [index, label] of ['0,5×', '1×', '1,5×', '2×'].entries()) {
        await page.getByRole('button', { name: label, exact: true }).first().click();
        await expect(header).toHaveText(words[index]);
      }
    });
  }

  test('PDF sheets carry the same words', async ({ page }, testInfo) => {
    test.skip(isMobile(testInfo.project.name), 'file check, desktop only');
    await open(page, 'pdf/br-06-focaccia-nacht-2x/');
    await expect(page.locator('body')).toContainText('2 Focaccias');
  });
});

test.describe('53. recipe button', () => {
  test('"Noch Fragen? →" in the same place, to the home FAQ', async ({ page }, testInfo) => {
    await open(page, 'rezepte/br-03-roggenmischbrot/');
    const link = page.locator('.lessons-link:visible');
    await expect(link).toHaveCount(1);
    const label = (await link.locator('.lessons-link__label').textContent()) ?? '';
    expect(plain(label).replace(/\s+/g, ' ')).toBe('Noch Fragen? →');
    await expect(link).toHaveAttribute('href', `${basePath()}#gelernt`);
    // Desktop: last box of the sidebar; mobile: after the Arbeitsplan.
    await expect(link).toHaveClass(
      isMobile(testInfo.project.name) ? /recipe-work__lessons/ : /recipe-aside__lessons/,
    );
  });
});
