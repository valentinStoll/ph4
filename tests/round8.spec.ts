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
