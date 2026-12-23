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
      'br-02-halbvollkornbrot',
      [
        // Valentin's text pass (2026-12-22).
        [['Hell', 'Weizen'], 'Schön locker und mild.'],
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
      'br-03-weizenroggenbrot',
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
          'Hier wird hauptsächlich geknetet, das Dehnen danach ist nur ein kleiner Zusatzschritt. Die Butter erst einkneten, wenn der Teig schon glatt ist.',
        ],
        [
          ['Dinkelvollkorn'],
          'Etwas mehr Haferdrink, weil das Vollkorn mehr aufnimmt. Kürzer kneten als beim Buttertoast, der Dinkel verträgt nicht so viel.',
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
        // Round 12, block 77: inactive hints keep their space (visibility:
        // hidden), so wait for the switch instead of reading at once.
        const visible = page.locator('.recipe-variant-info [data-variant]:not([hidden])');
        await expect(visible).toHaveCount(1);
        await expect.poll(async () => plain(await visible.innerText())).toBe(hint);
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
    // Valentin, 2026-12-19: the one-day plan is the recommendation here.
    tag: ['meine empfehlung', 'mild und frisch, mit wenig säure'],
    nacht: ['für ein stärkeres sauerteig-aroma'],
  };
  const NOTES: [string, string, Record<string, string[]>][] = [
    ['br-01-weizenbrot', 'nacht', BREAD],
    ['br-02-halbvollkornbrot', 'nacht', BREAD],
    ['br-03-weizenroggenbrot', 'nacht', BREAD],
    ['br-04-saatenbrot', 'nacht', BREAD],
    [
      'br-05-sauerteig-toast',
      'tag',
      {
        tag: ['meine empfehlung', 'für einen milden, leichten toast'],
        nacht: ['für bessere verträglichkeit und eine sauerteig-note'],
      },
    ],
    ['br-06-focaccia', 'tag', FOCACCIA],
    ['br-07-ciabatta', 'tag', FOCACCIA],
  ];

  for (const [slug, recommended, notes] of NOTES) {
    test(`${slug}: note on hover or tap, never over anything`, async ({ page }, testInfo) => {
      await open(page, `rezepte/${slug}/`);
      const plans = page.locator('.plan-toggle [data-recipe-option="plan"]');
      // No "(empfohlen)" on the buttons; the recommended plan is preselected.
      await expect(plans.filter({ hasText: 'empfohlen' })).toHaveCount(0);
      await expect(plans.and(page.locator('[aria-pressed="true"]'))).toHaveAttribute(
        'data-value',
        recommended,
      );
      const visibleNote = page.locator('[data-plan-note]:visible');
      // Einbau 19 (Valentin): on phones the note of the chosen plan always
      // stands, also before the first tap; with a mouse none shows at rest.
      if (isMobile(testInfo.project.name)) {
        await expect(visibleNote).toHaveCount(1);
        await expect(visibleNote).toHaveAttribute('data-plan-note', recommended);
      } else {
        await expect(visibleNote).toHaveCount(0);
      }
      // Valentin (2026-12-19): nothing moves when a note appears, by hover, tap or toggle.
      const places = () =>
        page.evaluate(() =>
          [
            '.plan-toggle',
            '.plan-toggle__segments',
            '.recipe-work__head ~ *',
            '.recipe-work__head h2',
          ]
            .map((selector) => document.querySelector(selector)!.getBoundingClientRect())
            .map((box) => [box.left + scrollX, box.top + scrollY, box.width].map(Math.round)),
        );
      const atRest = await places();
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
        await expect(visibleNote).toHaveCSS('font-family', /Leonie Handschrift/);
        // Nothing else of the page under the note's box.
        // Two frames: under reduced motion every change still runs a 0.01ms
        // transition (base.css), so measure the settled layout.
        await page.evaluate(
          () => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done))),
        );
        const hits = await visibleNote.evaluate((note) => {
          const box = note.querySelector('.plan-toggle__note-body')!.getBoundingClientRect();
          return [
            ...document.querySelectorAll(
              // Round 9, block 58: the toggle sits in the Arbeitsplan heading row.
              '.plan-toggle button, .plan-toggle__label, .recipe-work__head h2, .recipe-work__head ~ *, .recipe-aside, .recipe-toggles',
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
        expect(await places(), `${plan} note moves the page`).toEqual(atRest);
      }
      if (!isMobile(testInfo.project.name)) {
        await page.mouse.move(0, 0);
        await expect(visibleNote).toHaveCount(0);
      } else {
        // A tap elsewhere leaves the note of the chosen plan standing.
        const chosen = await plans
          .and(page.locator('[aria-pressed="true"]'))
          .getAttribute('data-value');
        await page.locator('.recipe-work__head h2').tap();
        await expect(visibleNote).toHaveCount(1);
        await expect(visibleNote).toHaveAttribute('data-plan-note', chosen!);
        expect(await places(), 'the standing note moves the page').toEqual(atRest);
      }
    });
  }
});

test.describe('52. yield words per factor', () => {
  const YIELDS: [string, string[]][] = [
    // Valentin, 2026-12-19: five steps (0,5× / 0,75× / 1× / 1,5× / 2×), his words;
    // all lowercase like "1 laib" (Valentin, 2026-12-23, answer 24).
    [
      'br-05-sauerteig-toast',
      ['mini toast', 'kleiner toast', '1 toastbrot', 'großer toast', '2 toastbrote'],
    ],
    [
      'br-06-focaccia',
      // Valentin's text pass (2026-12-22).
      ['mini focaccia', 'kleine focaccia', '1 focaccia', 'große focaccia', '2 focaccias'],
    ],
    [
      'br-07-ciabatta',
      ['1 ciabatta', '1 großes ciabatta', '2 ciabattas', '3 ciabattas', '4 ciabattas'],
    ],
  ];

  for (const [slug, words] of YIELDS) {
    test(`${slug}: the Stückliste header names the amount`, async ({ page }, testInfo) => {
      test.skip(isMobile(testInfo.project.name), 'the sheet shares the code (parts-sheet.spec)');
      await open(page, `rezepte/${slug}/`);
      const header = page.locator('.recipe-aside .parts-list__yield');
      await expect(header).toHaveText(words[2]);
      await page.locator('.recipe-aside [data-scale-toggle]').click();
      for (const [index, label] of ['0,5×', '0,75×', '1×', '1,5×', '2×'].entries()) {
        await page.getByRole('button', { name: label, exact: true }).first().click();
        await expect(header).toHaveText(words[index]);
      }
    });
  }

  test('PDF sheets carry the same words', async ({ page }, testInfo) => {
    test.skip(isMobile(testInfo.project.name), 'file check, desktop only');
    await open(page, 'pdf/br-06-focaccia-nacht-2x/');
    await expect(page.locator('body')).toContainText('2 focaccias');
  });
});

test.describe('53. recipe button', () => {
  test('"Noch Fragen? →" in the same place, to the home FAQ', async ({ page }, testInfo) => {
    await open(page, 'rezepte/br-03-weizenroggenbrot/');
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

test.describe('54. Mehle section', () => {
  async function openFlours(page: Page) {
    await open(page, 'mehl/');
    const section = page.locator('#herkunft');
    await expect(section.locator('[data-flour-cards]')).toBeVisible();
    await page.evaluate(() => document.fonts.ready);
    await section.locator('.flour-sheet__video').scrollIntoViewIfNeeded();
    return section;
  }

  test('handwritten note points at the mill video, beside it', async ({ page }) => {
    const section = await openFlours(page);
    const note = section.locator('.flour-sheet__video-note:visible');
    await expect(note).toHaveCount(1);
    await expect(note).toHaveText('hier wird das mehl noch ganz traditionell gemahlen');
    await expect(note.locator('.margin-note__text')).toHaveCSS('font-family', /Leonie Handschrift/);
    const { tip, video, text, rows } = await note.evaluate((element) => {
      const svg = element.querySelector('svg')!;
      const shaft = element.querySelector<SVGPathElement>('[data-arrow-shaft]')!;
      const end = shaft.getPointAtLength(shaft.getTotalLength());
      const matrix = svg.getScreenCTM()!;
      const box = (el: Element) => {
        const rect = el.getBoundingClientRect();
        return { left: rect.left, right: rect.right, top: rect.top, bottom: rect.bottom };
      };
      return {
        tip: {
          x: matrix.a * end.x + matrix.c * end.y + matrix.e,
          y: matrix.b * end.x + matrix.d * end.y + matrix.f,
        },
        video: box(document.querySelector('.flour-sheet__video')!),
        text: box(element.querySelector('.margin-note__text')!),
        rows: [...document.querySelectorAll('.flour-sheet__card--video [data-flour-row]')].map(box),
      };
    });
    // Beside the video at every width (flour page round 2: on the phone too):
    // the tip just left of it, on its body (10–90 % height).
    expect(tip.x).toBeGreaterThanOrEqual(video.left - 8);
    expect(tip.x).toBeLessThanOrEqual(video.left + 1);
    const height = video.bottom - video.top;
    expect(tip.y).toBeGreaterThanOrEqual(video.top + height * 0.1);
    expect(tip.y).toBeLessThanOrEqual(video.top + height * 0.9);
    expect(text.right).toBeLessThan(video.left);
    for (const row of rows) {
      const overlaps = !(
        row.right <= text.left ||
        row.left >= text.right ||
        row.bottom <= text.top ||
        row.top >= text.bottom
      );
      expect(overlaps).toBe(false);
    }
  });

  test('no Luna e Terra Weizenmehl any more, and the small print', async ({ page }) => {
    const section = await openFlours(page);
    // 2026-12-21, Valentin: the Luna e Terra "Weizenmehl" "soll komplett raus".
    const lunaNames = await section
      .locator('[data-flour-brand]')
      .nth(2)
      .locator('[data-flour-name]')
      .allInnerTexts();
    expect(lunaNames.map((name) => name.trim())).toEqual([
      'Weizenvollkorn',
      'Dinkelvollkorn',
      'Roggenvollkorn',
    ]);
    await expect(section).not.toContainText('Für helle Brote, gemischt mit stärkerem Mehl.');
    const finePrint = section.locator('.flour-sheet__fine-print');
    // Valentin's text pass (2026-12-22): "helles Weizenmehl", "helle Mehle".
    expect(plain(await finePrint.innerText())).toBe(
      'Wie stark ein helles Weizenmehl ist, zeigt das Eiweiß und nicht die Type. Für Brot nehme ich helle Mehle ab 11 g, für eine höhere Hydration 12 bis 14 g. Vollkorn zieht mehr Wasser und gärt schneller, deshalb gebe ich dort ein paar Gramm Wasser mehr dazu.',
    );
    // Small print: smaller than the intro, muted, no box; right under the cards.
    const intro = parseFloat(
      await section.locator('.flour-sheet__intro').evaluate((el) => getComputedStyle(el).fontSize),
    );
    const style = await finePrint.evaluate((el) => {
      const css = getComputedStyle(el);
      return {
        size: parseFloat(css.fontSize),
        color: css.color,
        border: css.borderTopWidth,
        background: css.backgroundColor,
      };
    });
    expect(style.size).toBeLessThan(intro);
    expect(style.color).toBe('rgb(43, 42, 40)');
    expect(style.border).toBe('0px');
    expect(style.background).toBe('rgba(0, 0, 0, 0)');
    // The sieve film left the foot again (Valentin, 2026-12-22: "Am besten
    // passt sie oben, dort wo das mit den gesiebten Mehlen ist."); the small
    // print stands right under the cards, as before N2-03.
    const gap = await finePrint.evaluate(
      (el) =>
        el.getBoundingClientRect().top -
        document.querySelector('[data-flour-cards]')!.getBoundingClientRect().bottom,
    );
    expect(gap).toBeLessThanOrEqual(16);
    await expect(section.locator('.flour-sheet__rules')).toHaveCount(0);
  });
});

test.describe('55. bread names link to their variant', () => {
  async function openOverview(page: Page) {
    await open(page, 'mehl/');
    const overview = page.locator('#speisekarte');
    await expect(overview.locator('[data-overview-card]').first()).toBeVisible();
    return overview;
  }

  test('no camera icons; every bread name is a variant link', async ({ page }) => {
    const overview = await openOverview(page);
    // Round 10, block 64: no icons (dotted names instead). Round 12, block 72:
    // only the touch eye and its overlay carry buttons and svgs. The hand
    // note's arrow in the chapter head (2026-12-21) is no icon.
    await expect(
      overview.locator(
        'button:not([data-crumb-eye], [data-crumb-overlay-close]), svg:not([data-crumb-eye] svg, [data-crumb-overlay] svg, [data-margin-note] svg)',
      ),
    ).toHaveCount(0);
    const rows = overview.locator('[data-overview-row]');
    const links = overview.locator('a[data-overview-bread]');
    await expect(links).toHaveCount(await rows.count());
    for (const link of await links.all()) {
      expect(await link.getAttribute('href')).toMatch(
        /\/rezepte\/br-\d\d-[a-z-]+\/\?variante=[a-z-]+$/,
      );
    }
  });

  test('each link opens its recipe with exactly that variant selected', async ({ page }) => {
    const overview = await openOverview(page);
    const targets = await overview
      .locator('a[data-overview-bread]')
      .evaluateAll((links) =>
        links.map((link) => ({ href: link.getAttribute('href')!, name: link.textContent!.trim() })),
      );
    for (const target of targets) {
      await page.goto(target.href);
      const variant = new URL(target.href, 'http://x').searchParams.get('variante')!;
      await expect(page.locator('[data-recipe]')).toHaveAttribute('data-active-variant', variant);
      // The parts list of that variant is the one shown.
      await expect(
        page.locator(`.parts-list__table[data-variant="${variant}"]`).first(),
      ).not.toHaveAttribute('hidden', '');
      // The pressed toggle buttons name the bread (BR-02: the axis buttons).
      const pressed = await page
        .locator('.recipe-toggles [aria-pressed="true"]')
        .evaluateAll((buttons) => buttons.map((button) => button.textContent ?? ''));
      expect(pressed.length, target.name).toBeGreaterThan(0);
    }
  });

  test('an unknown variant in the URL keeps the default one', async ({ page }) => {
    await open(page, 'rezepte/br-01-weizenbrot/?variante=gibt-es-nicht');
    // Valentin, 2026-12-20: the default is the first variant (Pain de Campagne).
    await expect(page.locator('[data-recipe]')).toHaveAttribute('data-active-variant', 'malzig');
  });

  test('hover shows the crumb photo or "foto folgt"; touch only the link', async ({
    page,
  }, testInfo) => {
    const overview = await openOverview(page);
    const photos = overview.locator('[data-overview-photo]');
    if (isMobile(testInfo.project.name)) {
      for (const photo of await photos.all()) {
        expect(await photo.evaluate((el) => getComputedStyle(el).display)).toBe('none');
      }
      return;
    }
    const breads = overview.locator('.overview-bread');
    const count = await breads.count();
    const sizes = new Set<string>();
    let withPhoto = 0;
    for (let index = 0; index < count; index++) {
      const bread = breads.nth(index);
      const photo = bread.locator('[data-overview-photo]');
      await expect(photo).toBeHidden();
      await bread.locator('a').hover();
      await expect(photo).toBeVisible();
      const img = photo.locator('img');
      if ((await img.count()) > 0) {
        withPhoto++;
        await expect
          .poll(() => img.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth > 0))
          .toBe(true);
      } else {
        await expect(photo.locator('.photo-placeholder__label')).toHaveText('foto folgt');
      }
      const box = (await photo.boundingBox())!;
      // Round 10, block 62: one width; the height follows the photo's ratio.
      sizes.add(`${Math.round(box.width)}`);
      expect(box.x).toBeGreaterThanOrEqual(0);
      expect(box.x + box.width).toBeLessThanOrEqual(page.viewportSize()!.width);
      await page.mouse.move(0, 0);
      await expect(photo).toBeHidden();
    }
    // Landbrot, Dunkel mit Weizen + Dinkel, (round 12) Buttertoast and
    // (2026-12-20) Weißbrot, Mischbrot, Dinkeltoast have crumb photos; one
    // popup width for all.
    expect(withPhoto).toBe(6);
    expect(sizes.size).toBe(1);
  });
});

test.describe('56. Weizenbrot crumb photo', () => {
  test('square crop over the full short side of IMG_1226, shown in the 4:3 frame', async ({
    page,
  }, testInfo) => {
    const { default: sharp } = await import('sharp');
    const meta = await sharp('src/assets/photos/weizenbrot-krume-quadrat.jpg').metadata();
    expect([meta.width, meta.height]).toEqual([1600, 1600]);
    test.skip(isMobile(testInfo.project.name), 'the crumb frame is desktop only');
    // The Landbrot's crumb, by its link (the page opens on Pain de Campagne since 2026-12-20).
    await open(page, 'rezepte/br-01-weizenbrot/?variante=herzhaft');
    const img = page.locator('.recipe-aside__crumb:not([hidden]) img');
    await img.scrollIntoViewIfNeeded();
    await expect
      .poll(() => img.evaluate((el: HTMLImageElement) => el.naturalWidth))
      .toBeGreaterThan(0);
    // Round 10, block 62: shown whole in the photo's ratio. Einbau 20: the
    // page shows the centred crop of that square (tests/round10.spec.ts).
    const ratio = await img.evaluate(
      (el: HTMLImageElement) =>
        el.getBoundingClientRect().width / el.getBoundingClientRect().height,
    );
    expect(Math.abs(ratio - 1)).toBeLessThan(0.01);
  });
});
