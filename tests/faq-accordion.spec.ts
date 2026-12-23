import AxeBuilder from '@axe-core/playwright';
import type { Locator, Page } from '@playwright/test';
import { test, expect } from './fixtures';
import { basePath } from '../scripts/serve-dist.mjs';

// Valentin feedback round 3: home "Was ich gelernt habe" as accordions in two
// columns (B-079), FAQ questions distinct from answers (B-080), mobile hero
// CTA small and below the loaf (B-083).

async function open(page: Page, path: string) {
  await page.goto(path);
  await page.evaluate(() => document.fonts.ready);
}

const isOpen = (item: Locator) => item.evaluate((element) => (element as HTMLDetailsElement).open);

// The home FAQ is the lab notebook since 2026-12-23 (Valentin: "FAQ: Bau
// Zettel 3 (Laborbuch) mit Entwurf C ein."): four topics as tabs, the
// questions of the chosen topic as lines, the answer on the note sheet (on
// phones a sheet from below). The four-column register (N4-06) is gone, so
// the tests below read the tabs, lines and answers instead of <details>.
const TABS = '.home-lessons .lessons-tab';
const ALL_LINES = '.home-lessons .lessons-line';
/** The lines of the chosen topic that the filter leaves. */
const LINES =
  '.home-lessons .lessons-stack__group:not([data-lessons-off]) li:not([hidden]) .lessons-line';
const PANELS = '.home-lessons .lessons-panel';

const isPhone = (page: Page) =>
  page.evaluate(
    () => matchMedia('(max-width: 767px), (pointer: coarse) and (max-height: 500px)').matches,
  );

async function openHome(page: Page, hash = '') {
  await open(page, `/${hash}`);
  await expect(page.locator('.home-lessons')).toHaveAttribute('data-lessons-ready', '');
}

/** Shows the answer of a question by its anchor, as a link to it does. */
async function showAnswer(page: Page, id: string) {
  await page.evaluate((anchor) => {
    location.hash = `#${anchor}`;
  }, id);
  const panel = page.locator(`#${id}`);
  await expect(panel).toBeVisible();
  return panel;
}

/** The answer sheet of a question, by its wording. */
const panelOf = (page: Page, question: string) =>
  page.locator(PANELS, {
    has: page.locator('.lessons-panel__question', { hasText: question }),
  });

/** Computed font family, weight and size of the first match. */
const fontOf = (locator: Locator) =>
  locator.first().evaluate((element) => {
    const style = getComputedStyle(element);
    return {
      family: style.fontFamily,
      weight: Number(style.fontWeight),
      size: parseFloat(style.fontSize),
    };
  });

test.describe('home lessons', () => {
  test.beforeEach(async ({ page }) => {
    await openHome(page);
  });

  test('four topics as tabs, the questions as lines, one answer on the sheet', async ({ page }) => {
    // Review round (P-06): topic "Mehl" removed with its only question.
    // FQ1 (2026-12-22): "Equipment" folded into "Erste Schritte".
    await expect(page.locator(`${TABS} .lessons-tab__name`)).toHaveText([
      'Erste Schritte',
      'Starter',
      'Teig & Gare',
      'Backen & Aufbewahren',
    ]);
    // Every tab: its number, its count, its name.
    await expect(page.locator(`${TABS} .lessons-tab__number`)).toHaveText(['01', '02', '03', '04']);
    await expect(page.locator(`${TABS} .lessons-tab__count`).first()).toHaveText(/^\d+ fragen$/);
    await expect(page.locator(TABS).first()).toHaveAttribute('aria-selected', 'true');
    const lines = page.locator(ALL_LINES);
    expect(await lines.count()).toBeGreaterThanOrEqual(20);
    for (const line of await lines.all()) {
      expect(await line.evaluate((element) => element.tagName)).toBe('BUTTON');
    }
    // One answer at a time.
    await expect(page.locator(`${PANELS}:not([hidden])`)).toHaveCount(1);
    // Outside phones the lines stand left of the note sheet; phones keep the
    // lines in full width and open the answer as a sheet.
    const section = (await page.locator('.home-lessons').boundingBox())!;
    const stack = (await page.locator('.lessons-stack').boundingBox())!;
    if (await isPhone(page)) {
      expect(Math.abs(stack.x - section.x)).toBeLessThan(2);
      expect(Math.abs(stack.width - section.width)).toBeLessThan(2);
      await expect(page.locator('.lessons-note')).toBeHidden();
    } else {
      const note = (await page.locator('.lessons-note').boundingBox())!;
      expect(stack.x + stack.width).toBeLessThanOrEqual(note.x);
      expect(note.width).toBeGreaterThan(stack.width);
    }
    // Every question has its kind (Valentin, 2026-12-23: "jede Frage bekommt
    // eine"), "Erste Schritte" too: the square in the line, the word for
    // screen readers.
    await expect(page.locator(`${LINES}[data-faq-kind]`)).toHaveCount(4);
    const liquid = page.locator(ALL_LINES, { hasText: 'Flüssigkeit' });
    await expect(liquid).toHaveAttribute('data-faq-kind', 'grundlagen');
    await expect(liquid.locator('.visually-hidden')).toHaveText(', grundlagen');
  });

  test('flour section shows one menu card per brand (round 7, block 49)', async ({ page }) => {
    // Since 2026-12-21 chapter 01 of the flour page, open.
    await open(page, '/mehl/');
    const item = page.locator('#herkunft');
    await expect(item.locator('[data-flour-cards]')).toBeVisible();
    await expect(item.locator('h2')).toHaveText('Woher meine Mehle kommen');
    await expect(item.locator('.flour-sheet__intro')).toContainText('pro 100 g');
    // Round 8, block 54: one line of small print instead of three rules.
    await expect(item.locator('.flour-sheet__fine-print')).toHaveCount(1);
    await expect(item).not.toContainText(/(^|[^\d,])13\sg/); // rye fibre value, hidden
    await expect(item).not.toContainText('keine Angabe');
    await expect(item.locator('[data-flour-row]')).toHaveCount(9);
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow).toBeLessThanOrEqual(0);
  });

  test('a question is chosen with click, Enter and Space', async ({ page }) => {
    const lines = page.locator(LINES);
    const phone = await isPhone(page);
    const sheet = page.locator('.lessons-sheet');
    const shown = async (index: number) => {
      const line = lines.nth(index);
      await expect(line).toHaveAttribute('aria-current', 'true');
      const id = (await line.getAttribute('data-lessons-pick'))!;
      await expect(page.locator(`#${id}`)).toBeVisible();
      await expect(page.locator(`${PANELS}:not([hidden])`)).toHaveCount(1);
      if (phone) {
        // Phones: the answer is a sheet from below; Escape closes it.
        await expect(sheet).toHaveAttribute('open', '');
        await page.keyboard.press('Escape');
        await expect(sheet).not.toHaveAttribute('open', '');
        await expect(line).toBeFocused();
      }
    };
    await lines.nth(1).click();
    await shown(1);
    await lines.nth(2).focus();
    await page.keyboard.press('Enter');
    await shown(2);
    await lines.nth(0).focus();
    await page.keyboard.press('Space');
    await shown(0);
  });

  test('tabs and lines expose their state to assistive tech', async ({ page }) => {
    const tabs = page.locator(TABS);
    await expect(page.locator('.home-lessons [role="tablist"]')).toHaveCount(1);
    await expect(page.locator('.home-lessons [role="tab"][aria-selected="true"]')).toHaveCount(1);
    await tabs.nth(1).click();
    await expect(tabs.nth(1)).toHaveAttribute('aria-selected', 'true');
    await expect(tabs.nth(0)).toHaveAttribute('aria-selected', 'false');
    // Every tab names its list, every line its answer.
    for (const tab of await tabs.all()) {
      const list = page.locator(`#${await tab.getAttribute('aria-controls')}`);
      await expect(list).toHaveAttribute('role', 'tabpanel');
      await expect(list).toHaveAttribute('aria-labelledby', (await tab.getAttribute('id'))!);
    }
    for (const line of await page.locator(ALL_LINES).all()) {
      await expect(page.locator(`#${await line.getAttribute('aria-controls')}`)).toHaveCount(1);
    }
    await expect(page.locator(`${ALL_LINES}[aria-current="true"]`)).toHaveCount(1);
  });
});

// FAQ revision FQ1 (2026-12-22, docs/faq-ueberarbeitung.md): new order, one
// tag scheme, two questions dropped and one merged.
test.describe('FAQ revision FQ1', () => {
  const ORDER = {
    'Erste Schritte': [
      'Ich will anfangen. Was sollte ich wissen?',
      // Valentin's text pass (2026-12-22): the shorter question.
      'Wie oft backe ich?',
      // Back in (Valentin 2026-12-22: "Die habe ich beide selbst formuliert").
      'Was ist dein Lieblingsbrot?',
      'Was brauche ich am Anfang?',
      // "Welches Equipment benutze ich?" is out (Valentin, 2026-12-23: "Das
      // Equipment steht direkt darüber.").
    ],
    Starter: [
      'Woher bekomme ich einen Starter?',
      'Da steht Flüssigkeit auf meinem Starter. Ist der kaputt?',
      'Mein Starter ist zu früh fertig.',
      'Was ist Discard, und muss ich den wegwerfen?',
      'Welcher Teil des Starters kommt zurück in den Kühlschrank?',
    ],
    'Teig & Gare': [
      'Geht es beim Toast auch ohne Kochstück?',
      'Woran erkenne ich, dass die Stockgare fertig ist?',
      'Mein Gärkorb ist eigentlich zu klein.',
      'Der Teig klebt am Gärkorb fest.',
      'Mild oder sauer, woran liegt das?',
      'Wie wird das Brot fluffiger?',
    ],
    'Backen & Aufbewahren': [
      'Der Toast geht in der Form nicht bis zum Deckel auf.',
      // "Der Schnitt saß zu weit an der Seite." is out (Valentin, 2026-12-23:
      // "Den Text habe ich so nie freigegeben.").
      'Wie viel soll das Brot im Ofen noch aufgehen?',
      'Mein Brot geht im Ofen kaum auf.',
      'Woran erkenne ich, dass das Brot fertig ist?',
      'Die Krume ist feucht und klebrig, obwohl die Kruste perfekt aussieht.',
      'Wie halte ich mein Brot länger frisch?',
    ],
  };
  // Valentin, 2026-12-23: four kinds, "ging schief" is "fail", "abkürzung" is
  // "tipp", "grundlagen" is new.
  const TAGS = ['grundlagen', 'fail', 'faustregel', 'tipp'];

  const topicsOnPage = (page: Page) =>
    page.locator('.home-lessons .lessons-stack__group').evaluateAll((groups) =>
      groups.map((group) => ({
        heading: document
          .getElementById(group.getAttribute('aria-labelledby')!)!
          .querySelector('.lessons-tab__name')!
          .textContent!.trim(),
        items: [...group.querySelectorAll<HTMLElement>('.lessons-line')].map((line) => ({
          question: line.querySelector('.lessons-line__question')!.textContent!.trim(),
          tag: line.dataset.faqKind ?? null,
        })),
      })),
    );

  test('groups and order follow the bake', async ({ page }) => {
    await openHome(page);
    const topics = await topicsOnPage(page);
    expect(
      Object.fromEntries(
        topics.map(({ heading, items }) => [heading, items.map((i) => i.question)]),
      ),
    ).toEqual(ORDER);
  });

  test('one kind tag per question', async ({ page }) => {
    await openHome(page);
    // Valentin, 2026-12-23, his list by the home numbers 01–21.
    const KIND_BY_NUMBER: Record<string, string> = {
      grundlagen: '01 02 04 05 06 08 09 14 15',
      fail: '07 13 16 18 20',
      faustregel: '11 17 19',
      tipp: '03 10 12 21',
    };
    const expected = Object.entries(KIND_BY_NUMBER).flatMap(([kind, numbers]) =>
      numbers.split(' ').map((number) => [number, kind] as const),
    );
    const tags = (await topicsOnPage(page)).flatMap(({ items }) => items.map((i) => i.tag));
    expect(tags).toEqual(expected.sort(([a], [b]) => a.localeCompare(b)).map(([, kind]) => kind));
    for (const tag of tags) expect(TAGS).toContain(tag);
    // Only "fail" (was "ging schief") carries the blue: as its square in the
    // line, and its word stands in the hand on the note sheet.
    const ground = (mark: Locator) =>
      mark.first().evaluate((element) => getComputedStyle(element).backgroundColor);
    const rule = page.locator(`${ALL_LINES} .lessons-mark--rule`);
    const failed = page.locator(`${ALL_LINES} .lessons-mark--failed`);
    await expect(failed).toHaveCount(5);
    expect(await ground(rule)).not.toBe(await ground(failed));
    await expect(
      page.locator(`${PANELS}[data-faq-kind="fail"] .lessons-panel__kind`).first(),
    ).toHaveText('fail');
  });

  test("Lieblingsbrot and Discard keep Valentin's wording, the merged question stays merged", async ({
    page,
  }) => {
    await openHome(page);
    const lessons = page.locator('.home-lessons');
    const answerOf = (question: string) => panelOf(page, question).locator('.lesson-answer');
    await expect(answerOf('Was ist dein Lieblingsbrot?')).toHaveText(
      'Momentan ist mein Lieblingsbrot das Saatenbrot. Aber ein klassisches, reines Weizenbrot ist auch immer richtig gut.',
    );
    await expect(answerOf('Was ist Discard, und muss ich den wegwerfen?')).toContainText(
      'Schau einfach mal auf TikTok oder in Instagram-Reels.',
    );
    await expect(
      lessons.locator('.lessons-line__question', {
        hasText: 'Welcher Fehler ist mir am häufigsten passiert?',
      }),
    ).toHaveCount(0);
    await expect(answerOf('Mein Brot geht im Ofen kaum auf.')).toContainText(
      'Deshalb forme ich ihn erst vor, lasse ihn kurz ruhen und forme ihn dann richtig straff.',
    );
  });
});

// FAQ design FQ2 (2026-12-22, docs/faq-ueberarbeitung.md "Gestaltung"): the
// labels in two columns on the right, the key with its filter, fixed anchors,
// page links, and the questions of a page on that page.
test.describe('FAQ design FQ2', () => {
  const REFS: Record<string, string> = {
    'Woher bekomme ich einen Starter?': 'ST-00',
    'Da steht Flüssigkeit auf meinem Starter. Ist der kaputt?': 'ST-00',
    'Mein Starter ist zu früh fertig.': 'ST-00',
    'Was ist Discard, und muss ich den wegwerfen?': 'ST-00',
    'Welcher Teil des Starters kommt zurück in den Kühlschrank?': 'ST-00',
    'Geht es beim Toast auch ohne Kochstück?': 'BR-05',
    'Wie wird das Brot fluffiger?': 'MH-00',
    'Der Toast geht in der Form nicht bis zum Deckel auf.': 'BR-05',
  };
  const TOAST_ID = 'frage-geht-es-beim-toast-auch-ohne-kochstueck';
  const TOAST = `#${TOAST_ID}`;

  test.describe('desktop', () => {
    test.use({ viewport: { width: 1512, height: 900 } });

    // Lab notebook (Valentin 2026-12-23): in every line the number, the
    // square of the kind, the question. The word of the kind stays for
    // screen readers; the square says the kind.
    test('in each line: number, square of the kind, question', async ({ page }) => {
      await openHome(page);
      const rows = await page.locator(ALL_LINES).evaluateAll((lines) =>
        lines.map((line) => {
          const mark = line.querySelector('.lessons-mark')!;
          const left = (selector: string) =>
            line.querySelector(selector)!.getBoundingClientRect().left;
          return {
            kind: line.getAttribute('data-faq-kind'),
            mark: mark.className,
            square: mark.getBoundingClientRect().width,
            order: [
              left('.lessons-line__number'),
              left('.lessons-mark'),
              left('.lessons-line__question'),
            ],
            hiddenText: line.querySelector('.visually-hidden')!.textContent!.trim(),
          };
        }),
      );
      expect(rows.length).toBeGreaterThanOrEqual(20);
      // Valentin, 2026-12-23: four kinds; "grundlagen" is the half-ink square.
      const MARK = {
        grundlagen: 'basics',
        fail: 'failed',
        faustregel: 'rule',
        tipp: 'shortcut',
      } as const;
      for (const row of rows) {
        expect(row.square).toBe(9);
        expect(row.order[0]).toBeLessThan(row.order[1]);
        expect(row.order[1]).toBeLessThan(row.order[2]);
        expect(row.mark).toContain(`lessons-mark--${MARK[row.kind as keyof typeof MARK]}`);
        expect(row.hiddenText).toContain(row.kind);
      }
      // The key shows the same squares before its words.
      for (const [kind, mark] of Object.entries(MARK)) {
        await expect(
          page.locator('.home-lessons__kind', { hasText: kind }).locator(`.lessons-mark--${mark}`),
        ).toBeVisible();
      }
    });
  });

  // Lab notebook (Valentin 2026-12-23): the code of a page stands only in the
  // link that ends the answer, no longer in the line of the question.
  test('page codes: on the answers that belong to a page only', async ({ page }) => {
    await openHome(page);
    const codes = await page
      .locator(PANELS)
      .evaluateAll((panels) =>
        Object.fromEntries(
          panels
            .map((panel) => [
              panel.querySelector('.lessons-panel__question')!.textContent!.trim(),
              [...panel.querySelectorAll('.lesson-answer__page .tag--code')]
                .map((code) => code.textContent!.trim())
                .join(' '),
            ])
            .filter(([, code]) => code !== ''),
        ),
      );
    expect(codes).toEqual(REFS);
  });

  test('an answer ends with the link to its page, by code and name', async ({ page }) => {
    await openHome(page);
    const item = await showAnswer(page, TOAST_ID);
    const link = item.locator('.lesson-answer__page');
    await expect(link).toHaveCount(1);
    await expect(link).toBeVisible();
    await expect(link).toHaveAttribute('href', `${basePath()}rezepte/br-05-sauerteig-toast/`);
    await expect(link).toContainText('BR-05');
    await expect(link).toContainText('Sauerteig-Toast');
    // No link inside a line: the line is a button.
    await expect(page.locator(`${ALL_LINES} a`)).toHaveCount(0);
    // A question without a page has no link line.
    await expect(
      page.locator('#frage-der-teig-klebt-am-gaerkorb-fest .lesson-answer__pages'),
    ).toHaveCount(0);
  });

  test('fixed anchors for every topic and question', async ({ page }) => {
    await openHome(page);
    // The anchor of a topic is its tab, the anchor of a question its answer.
    expect(await page.locator(TABS).evaluateAll((tabs) => tabs.map((t) => t.id))).toEqual([
      'fragen-erste-schritte',
      'fragen-starter',
      'fragen-teig-gare',
      'fragen-backen-aufbewahren',
    ]);
    const ids = await page.locator(PANELS).evaluateAll((panels) => panels.map((panel) => panel.id));
    expect(new Set(ids).size).toBe(ids.length);
    for (const id of ids) expect(id).toMatch(/^frage-[a-z0-9-]+$/);
    expect(ids).toContain('frage-woran-erkenne-ich-dass-die-stockgare-fertig-ist');
  });

  test('called with the anchor of a question, the page shows it', async ({ page }) => {
    await openHome(page, TOAST);
    const item = page.locator(TOAST);
    await expect(item).toBeVisible();
    await expect(item).toBeInViewport();
    await expect(page.locator('#fragen-teig-gare')).toHaveAttribute('aria-selected', 'true');
    await expect(page.locator(`[data-lessons-pick="${TOAST_ID}"]`)).toHaveAttribute(
      'aria-current',
      'true',
    );
    // A later jump on the same page shows its question too.
    await showAnswer(page, 'frage-mein-starter-ist-zu-frueh-fertig');
    await expect(page.locator('#fragen-starter')).toHaveAttribute('aria-selected', 'true');
    await expect(item).toBeHidden();
  });

  test('the key names the four kinds with their counts and filters the list', async ({ page }) => {
    await openHome(page);
    const key = page.locator('.home-lessons__key');
    // Valentin, 2026-12-23: four kinds in this order, every question has one.
    await expect(key.locator('.tag')).toHaveText(['grundlagen', 'fail', 'faustregel', 'tipp']);
    await expect(key.locator('.home-lessons__kind-count')).toHaveText(['9', '5', '3', '4']);
    // The lines the filter leaves, over all four topics.
    const visible = () =>
      page
        .locator('.home-lessons .lessons-stack li:not([hidden]) .lessons-line')
        .evaluateAll((lines) => lines.map((line) => (line as HTMLElement).dataset.faqKind ?? null));
    // The topics that keep a question (the others step back).
    const headings = () =>
      page
        .locator(`${TABS}:not([data-lessons-empty]) .lessons-tab__name`)
        .evaluateAll((all) => all.map((heading) => heading.textContent!.trim()));
    expect((await visible()).length).toBe(21);

    // Keyboard: the boxes are real checkboxes, Space ticks them.
    const rule = key.getByRole('checkbox', { name: /faustregel/ });
    await rule.focus();
    await page.keyboard.press('Space');
    await expect(rule).toBeChecked();
    expect(await visible()).toEqual(Array(3).fill('faustregel'));
    expect(await headings()).toEqual(['Teig & Gare', 'Backen & Aufbewahren']);

    // A second tick adds its questions.
    await key.getByRole('checkbox', { name: /fail/ }).check({ force: true });
    expect((await visible()).length).toBe(8);
    expect(await headings()).toEqual(['Starter', 'Teig & Gare', 'Backen & Aufbewahren']);

    // No tick: everything again.
    await rule.uncheck({ force: true });
    await key.getByRole('checkbox', { name: /fail/ }).uncheck({ force: true });
    expect((await visible()).length).toBe(21);

    // A question called by its anchor shows even when the filter would hide it.
    await rule.check({ force: true });
    await showAnswer(page, 'frage-der-teig-klebt-am-gaerkorb-fest');
    await expect(rule).not.toBeChecked();
  });

  test('the key: 44px targets and a visible keyboard focus', async ({ page }) => {
    await openHome(page);
    for (const kind of await page.locator('.home-lessons__kind').all()) {
      expect((await kind.boundingBox())!.height).toBeGreaterThanOrEqual(44);
    }
    await page.locator('.home-lessons__kind-input').first().focus();
    await page.keyboard.press('Tab');
    await page.keyboard.press('Shift+Tab');
    const outline = await page
      .locator('.home-lessons__kind')
      .first()
      .evaluate((label) => getComputedStyle(label).outlineStyle);
    expect(outline).toBe('solid');
  });

  test.describe('phone', () => {
    test.use({ viewport: { width: 390, height: 844 } });

    // Lab notebook (Valentin 2026-12-23): on phones the lines keep the full
    // width and the answer rises as a sheet with a hint of the notebook.
    test('lines in full width, the answer as a sheet from below, no sideways scroll', async ({
      page,
    }) => {
      await openHome(page);
      await page.locator('#fragen-teig-gare').click();
      const line = page.locator(`[data-lessons-pick="${TOAST_ID}"]`);
      const section = (await page.locator('.home-lessons').boundingBox())!;
      const box = (await line.boundingBox())!;
      expect(Math.abs(box.width - section.width)).toBeLessThan(2);
      expect(box.height).toBeGreaterThanOrEqual(44);
      await line.click();
      const sheet = page.locator('.lessons-sheet');
      await expect(sheet).toHaveAttribute('open', '');
      await expect(sheet.locator(TOAST)).toBeVisible();
      await expect(sheet.locator('.lessons-sheet__hole')).toHaveCount(2);
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      expect(overflow).toBeLessThanOrEqual(0);
    });
  });

  test('the starter page shows its questions and leads on to the topic', async ({ page }) => {
    await open(page, '/starter/');
    const block = page.locator('[data-page-questions="ST-00"]');
    await expect(block.getByRole('heading', { level: 2 })).toHaveText('Was ich gelernt habe');
    await expect(block.locator('.faq-item__question')).toHaveText(
      Object.keys(REFS).filter((question) => REFS[question] === 'ST-00'),
    );
    // Its own code is not repeated, the kind stays.
    await expect(block.locator('.faq-item__code')).toHaveCount(0);
    await expect(block.locator('.faq-item__tag .faq-item__kind')).toHaveCount(5);
    // The same numbers as in the full list on the home page.
    // Valentin 2026-12-23: question 05 out, the starter questions move up by one.
    await expect(block.locator('.faq-item__number')).toHaveText(['05', '06', '07', '08', '09']);
    const first = block.locator('.faq-item').first();
    expect(await isOpen(first)).toBe(false);
    await first.locator('summary').focus();
    await page.keyboard.press('Enter');
    expect(await isOpen(first)).toBe(true);
    await expect(first.locator('.faq-item__answer')).toContainText('KEEK');
    await expect(block.locator('.lessons-link')).toHaveAttribute(
      'href',
      `${basePath()}#fragen-starter`,
    );
  });

  // Valentin 2026-12-22: "Beim Starter finde ich es okay, bei den Broten
  // nicht. [...] Bei den Broten also bitte nicht." Back to the state before
  // FQ2: the recipe pages only lead to the full list.
  test('recipe pages show no questions, only "Noch Fragen?"', async ({ page }) => {
    for (const path of ['/rezepte/br-05-sauerteig-toast/', '/rezepte/br-02-halbvollkornbrot/']) {
      await open(page, path);
      await expect(page.locator('[data-page-questions]'), path).toHaveCount(0);
      await expect(page.locator('.faq-item'), path).toHaveCount(0);
      await expect(page.locator('.lessons-link').first(), path).toHaveAttribute(
        'href',
        `${basePath()}#gelernt`,
      );
    }
  });

  // Valentin 2026-12-23: questions 05 and 18 out, the numbers close up.
  test('running numbers 01 to 21 down the lines and on the answers', async ({ page }) => {
    await openHome(page);
    const expected = Array.from({ length: 21 }, (_, index) => String(index + 1).padStart(2, '0'));
    expect(await page.locator(`${ALL_LINES} .lessons-line__number`).allTextContents()).toEqual(
      expected,
    );
    expect(
      (await page.locator(`${PANELS} .lessons-panel__number`).allTextContents()).map((number) =>
        number.trim(),
      ),
    ).toEqual(expected);
  });

  // Valentin's text pass (2026-12-22, part 2, item 4): "Mehl-Seite" is a link.
  test('the fluffier-bread answer links to the flour page', async ({ page }) => {
    await openHome(page);
    const item = await showAnswer(page, 'frage-wie-wird-das-brot-fluffiger');
    const link = item.locator('.lesson-answer a', { hasText: 'Mehl-Seite' });
    await expect(link).toHaveAttribute('href', /\/mehl\/$/);
    await expect(item.locator('.lesson-answer')).not.toContainText('](');
  });

  // Valentin's text pass (2026-12-22): his own wording, so no draft mark any more.
  test('feeding answer: fed when taken out, fed again in the morning', async ({ page }) => {
    await openHome(page);
    const item = await showAnswer(page, 'frage-wie-oft-backe-ich');
    const paragraph = item.locator('.lesson-answer p').nth(1);
    await expect(paragraph).toContainText(
      'Abends den Starter rausstellen und füttern, morgens nochmal füttern und am Nachmittag einmal kurz den Teig machen.',
    );
    await expect(paragraph.locator('.draft-tag')).toHaveCount(0);
  });

  test('the page blocks pass axe', async ({ page }) => {
    for (const [path, selector] of [
      ['/', '.home-lessons'],
      ['/starter/', '[data-page-questions]'],
    ] as const) {
      await open(page, path);
      // Home: the notebook shows its first answer; starter: open one accordion.
      if (path !== '/') await page.locator(`${selector} summary`).first().click();
      const results = await new AxeBuilder({ page }).include(selector).analyze();
      expect(results.violations, path).toEqual([]);
    }
  });
});

test('FAQ questions differ from answers in face and size', async ({ page }) => {
  // Home: the question and the answer on the note sheet.
  await openHome(page);
  const panel = page.locator(`${PANELS}:not([hidden])`);
  const heading = await fontOf(panel.locator('.lessons-panel__question'));
  const text = await fontOf(panel.locator('.lesson-answer p'));
  expect(heading.family).not.toBe(text.family);
  expect(heading.weight).toBeGreaterThanOrEqual(700);
  expect(heading.size).toBeGreaterThanOrEqual(text.size * 1.25);
  // Starter page: the accordion.
  await open(page, '/starter/');
  const item = page.locator('.faq-item').first();
  if (!(await isOpen(item))) await item.locator('summary').click();
  const question = await fontOf(item.locator('.faq-item__question'));
  const answer = await fontOf(item.locator('.faq-item__answer'));
  expect(question.family).not.toBe(answer.family);
  expect(question.weight).toBeGreaterThanOrEqual(700);
  expect(question.size).toBeGreaterThanOrEqual(answer.size * 1.25);
});

test('home starter button: one line, at least 44px tall (round 5: the only one)', async ({
  page,
}) => {
  await open(page, '/');
  const button = page
    .locator('[data-home-section="starter"]')
    .getByRole('link', { name: 'So füttere ich ihn' });
  await expect(button).toHaveCount(1);
  const box = (await button.boundingBox())!;
  expect(box.height).toBeGreaterThanOrEqual(44);
  const lineCount = await button.locator('.starter-button__label').evaluate((element) => {
    const range = document.createRange();
    range.selectNodeContents(element);
    return range.getClientRects().length;
  });
  expect(lineCount).toBe(1);
  expect(box.x + box.width).toBeLessThanOrEqual(page.viewportSize()!.width);
});

// Equipment drawings (ideas round I-05 b, Valentin 2026-12-19): one line
// drawing beside each section of "Was brauche ich am Anfang?" (vessels as half
// sections since N8-02); Valentin's own equipment is the tool wall (N8-01b).
test.describe('equipment drawings', () => {
  const INK = 'rgb(10, 10, 10)';
  const AA_TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'];
  const EQUIPMENT_ID = 'frage-was-brauche-ich-am-anfang';

  async function openAnswer(page: Page) {
    await openHome(page);
    const item = await showAnswer(page, EQUIPMENT_ID);
    await expect(item.locator('.lesson-answer')).toBeVisible();
    return item;
  }

  test('one drawing with the text of each section', async ({ page }) => {
    const item = await openAnswer(page);
    await expect(item.locator('.lessons-panel__question')).toHaveText('Was brauche ich am Anfang?');
    await expect(item.locator('.lesson-answer h4')).toHaveText([
      'Gläser',
      'Topf',
      'Rühren und Kneten',
      'Gärkorb',
      'Für den Anfang',
    ]);
    // Section → drawings; "Für den Anfang" stays the summary without one.
    const figures = await item.locator('.lesson-answer__section').evaluateAll((sections) =>
      sections.map((section) => ({
        heading: section.querySelector('h4')?.textContent?.trim() ?? null,
        kinds: [...section.querySelectorAll('svg[data-equipment]')].map((svg) =>
          svg.getAttribute('data-equipment'),
        ),
      })),
    );
    expect(figures).toEqual([
      { heading: null, kinds: [] },
      { heading: 'Gläser', kinds: ['starter-jar'] },
      { heading: 'Topf', kinds: ['pot'] },
      { heading: 'Rühren und Kneten', kinds: ['spoon', 'dough-whisk'] },
      { heading: 'Gärkorb', kinds: ['basket-round'] },
      { heading: 'Für den Anfang', kinds: [] },
    ]);
    // Bare drawings: ink only, no measure, decorative.
    const drawings = item.locator('.lesson-answer__figure svg');
    await expect(drawings.locator('text')).toHaveCount(0);
    expect(
      await drawings
        // Half sections (N8-02, Valentin 2026-12-22): cut walls are filled ink, the
        // clip paths draw nothing.
        .locator(
          ':is(path, ellipse, rect, circle):not([stroke="none"]):not(.drawing__section):not(clipPath *)',
        )
        .evaluateAll((all) => [...new Set(all.map((shape) => getComputedStyle(shape).stroke))]),
    ).toEqual([INK]);
    for (const drawing of await drawings.all()) {
      await expect(drawing).toHaveAttribute('aria-hidden', 'true');
      // Fixed size (1.25 px per unit), cropped to the piece: never taller than the frame.
      const box = (await drawing.boundingBox())!;
      expect(box.height).toBeGreaterThan(40);
      expect(box.height).toBeLessThanOrEqual(125);
    }

    const answer = (await item.locator('.lesson-answer').boundingBox())!;
    const sections = item.locator('.lesson-answer__section:has(.lesson-answer__figure)');
    for (const section of await sections.all()) {
      await section.scrollIntoViewIfNeeded();
      const text = (await section.locator('.lesson-answer__text').boundingBox())!;
      const figure = (await section.locator('.lesson-answer__figure').boundingBox())!;
      expect(text.x).toBeCloseTo(answer.x, 0);
      // Lab notebook (Valentin 2026-12-23): the drawing stands beside its
      // text on a wide sheet and below it on a narrow one, never over it.
      const below = figure.y >= text.y + text.height - 1;
      const beside = figure.x >= text.x + text.width - 1;
      expect(below || beside).toBe(true);
      expect(figure.x + figure.width).toBeLessThanOrEqual(page.viewportSize()!.width);
    }
    // Valentin's text pass (2026-12-22): the section is in his words now, no draft.
    const basket = item.locator('.lesson-answer__section', {
      has: page.locator('h4:text-is("Gärkorb")'),
    });
    await expect(basket.locator('.draft-tag')).toHaveCount(0);
    // The link to the tool wall came out (Valentin, 2026-12-23: "Der Link
    // 'Alle Teile mit Maßen: Equipment' kommt raus."): no mark left.
    await expect(item.locator('.draft-tag')).toHaveCount(0);
    await expect(basket.locator('p')).not.toContainText('Entwurf:');

    const results = await new AxeBuilder({ page })
      .include('.home-lessons')
      .withTags(AA_TAGS)
      .analyze();
    expect(results.violations).toEqual([]);
  });

  // N8-01b (Valentin, 2026-12-22: "N8-01b als Abschnitt auf der Startseite
  // übernehmen"): the sheet of Valentin's own equipment moved to the tool wall
  // (tests/tool-wall.spec.ts). Since 2026-12-23 "Welches Equipment benutze
  // ich?" is out (Valentin: "Das Equipment steht direkt darüber."): only
  // "Was brauche ich am Anfang?" closes "Erste Schritte". Its link to the wall
  // came out (Valentin, 2026-12-23, docs/entwurfsmarken-liste.md item 3).
  test('the equipment answer has no link to the tool wall', async ({ page }) => {
    const item = await openAnswer(page);
    const questions = await page
      .locator('#fragen-erste-schritte-liste .lessons-line__question')
      .evaluateAll((all) => all.map((question) => question.textContent?.trim()));
    expect(questions.at(-1)).toBe('Was brauche ich am Anfang?');
    await expect(
      page.locator('.home-lessons .lessons-line__question', { hasText: 'Welches Equipment' }),
    ).toHaveCount(0);
    await expect(item.locator('[data-equipment-sheet]')).toHaveCount(0);

    await expect(item.locator('a[href$="/#equipment"]')).toHaveCount(0);
    await expect(item).not.toContainText('Alle Teile mit Maßen');

    const results = await new AxeBuilder({ page })
      .include('.home-lessons')
      .withTags(AA_TAGS)
      .analyze();
    expect(results.violations).toEqual([]);
  });
});
