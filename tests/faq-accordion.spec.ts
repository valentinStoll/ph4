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
    await open(page, '/');
  });

  test('questions grouped by topic, full width, closed accordions', async ({ page }) => {
    const topics = page.locator('.home-lessons__topic');
    // Review round (P-06): topic "Mehl" removed with its only question.
    // FQ1 (2026-12-22): "Equipment" folded into "Erste Schritte".
    await expect(page.locator('.home-lessons__topic-heading')).toHaveText([
      'Erste Schritte',
      'Starter',
      'Teig & Gare',
      'Backen & Aufbewahren',
    ]);
    const items = page.locator('.home-lessons__item');
    expect(await items.count()).toBeGreaterThanOrEqual(20);
    for (const item of await items.all()) {
      expect(await item.evaluate((element) => element.tagName)).toBe('DETAILS');
      expect(await isOpen(item)).toBe(false);
    }
    // Full width: every topic starts at the same x and is as wide as the section.
    const section = await page.locator('.home-lessons').boundingBox();
    for (const topic of await topics.all()) {
      const box = await topic.boundingBox();
      expect(Math.abs(box!.x - section!.x)).toBeLessThan(2);
      expect(Math.abs(box!.width - section!.width)).toBeLessThan(2);
    }
    // Tags stay on tagged questions; untagged topics show none.
    // Register (Valentin 2026-12-22): the kind is plain type, no `.tag` label.
    await expect(topics.nth(0).locator('.faq-item__kind')).toHaveCount(0);
    await expect(
      topics
        .nth(1)
        .locator('.home-lessons__item', { hasText: 'Flüssigkeit' })
        .locator('.faq-item__tag .faq-item__kind'),
    ).toHaveText('ging schief');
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

  test('a question opens and closes with click, Enter and Space', async ({ page }) => {
    const item = page.locator('.home-lessons__item').first();
    const summary = item.locator('summary');
    const answer = item.locator('.faq-item__answer');
    await expect(answer).toBeHidden();
    await summary.click();
    expect(await isOpen(item)).toBe(true);
    await expect(answer).toBeVisible();
    await summary.click();
    expect(await isOpen(item)).toBe(false);

    await summary.focus();
    await page.keyboard.press('Enter');
    expect(await isOpen(item)).toBe(true);
    await expect(item.locator('.faq-item__plus')).toHaveCSS('transform', /matrix/);
    await page.keyboard.press('Space');
    expect(await isOpen(item)).toBe(false);
  });

  test('the summary exposes its expanded state to assistive tech', async ({ page }) => {
    const summary = page.locator('.home-lessons__item').first().locator('summary');
    // Native <summary> has no aria-expanded attribute; read Chromium's accessibility tree.
    const cdp = await page.context().newCDPSession(page);
    const expanded = async () => {
      const { root } = await cdp.send('DOM.getDocument');
      const { nodeId } = await cdp.send('DOM.querySelector', {
        nodeId: root.nodeId,
        selector: '.home-lessons__item summary',
      });
      const { nodes } = await cdp.send('Accessibility.getPartialAXTree', {
        nodeId,
        fetchRelatives: false,
      });
      const property = nodes[0].properties?.find((entry) => entry.name === 'expanded');
      return property?.value.value as boolean | undefined;
    };
    expect(await expanded()).toBe(false);
    await summary.click();
    expect(await expanded()).toBe(true);
  });
});

// FAQ revision FQ1 (2026-12-22, docs/faq-ueberarbeitung.md): new order, one
// tag scheme, two questions dropped and one merged.
test.describe('FAQ revision FQ1', () => {
  const ORDER = {
    'Erste Schritte': [
      'Ich will anfangen. Was sollte ich wissen?',
      'Wie oft backe ich, und passt das in den Alltag?',
      // Back in (Valentin 2026-12-22: "Die habe ich beide selbst formuliert").
      'Was ist dein Lieblingsbrot?',
      'Was brauche ich am Anfang?',
      'Welches Equipment benutze ich?',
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
      'Der Schnitt saß zu weit an der Seite.',
      'Wie viel soll das Brot im Ofen noch aufgehen?',
      'Mein Brot geht im Ofen kaum auf.',
      'Woran erkenne ich, dass das Brot fertig ist?',
      'Die Krume ist feucht und klebrig, obwohl die Kruste perfekt aussieht.',
      'Wie halte ich mein Brot länger frisch?',
    ],
  };
  const TAGS = ['ging schief', 'abkürzung', 'faustregel'];

  const topicsOnPage = (page: Page) =>
    page.locator('.home-lessons__topic').evaluateAll((topics) =>
      topics.map((topic) => ({
        heading: topic.querySelector('h3')!.textContent!.trim(),
        items: [...topic.querySelectorAll('.home-lessons__item')].map((item) => ({
          question: item.querySelector('.faq-item__question')!.firstChild!.textContent!.trim(),
          tag: item.querySelector('.faq-item__tag .faq-item__kind')?.textContent?.trim() ?? null,
        })),
      })),
    );

  test('groups and order follow the bake', async ({ page }) => {
    await open(page, '/');
    const topics = await topicsOnPage(page);
    expect(
      Object.fromEntries(
        topics.map(({ heading, items }) => [heading, items.map((i) => i.question)]),
      ),
    ).toEqual(ORDER);
  });

  test('one kind tag per question outside "Erste Schritte", none inside', async ({ page }) => {
    await open(page, '/');
    for (const { heading, items } of await topicsOnPage(page)) {
      for (const { question, tag } of items) {
        if (heading === 'Erste Schritte') expect(tag, question).toBeNull();
        else expect(TAGS, question).toContain(tag);
      }
    }
    // Register (Valentin 2026-12-22): only "ging schief" carries the blue,
    // as a bar before the word.
    const bar = (kind: Locator) =>
      kind.evaluate((element) => getComputedStyle(element).borderLeftColor);
    const rule = page.locator('.home-lessons .faq-item__kind', { hasText: 'faustregel' }).first();
    const failed = page.locator('.home-lessons .faq-item__kind--failed').first();
    await expect(failed).toHaveText('ging schief');
    expect(await bar(rule)).not.toBe(await bar(failed));
  });

  test("Lieblingsbrot and Discard keep Valentin's wording, the merged question stays merged", async ({
    page,
  }) => {
    await open(page, '/');
    const lessons = page.locator('.home-lessons');
    const answerOf = (question: string) =>
      lessons
        .locator('.faq-item', {
          has: page.locator('.faq-item__question', { hasText: question }),
        })
        .locator('.faq-item__answer');
    await expect(answerOf('Was ist dein Lieblingsbrot?')).toHaveText(
      'Momentan ist mein Lieblingsbrot das Saatenbrot. Aber ein klassisches, reines Weizenbrot ist auch immer richtig gut.',
    );
    await expect(answerOf('Was ist Discard, und muss ich den wegwerfen?')).toContainText(
      'Schau einfach mal auf TikTok oder in Instagram-Reels.',
    );
    await expect(
      lessons.locator('.faq-item__question', {
        hasText: 'Welcher Fehler ist mir am häufigsten passiert?',
      }),
    ).toHaveCount(0);
    const oven = lessons.locator('.faq-item', {
      has: page.locator('.faq-item__question', { hasText: 'Mein Brot geht im Ofen kaum auf.' }),
    });
    await expect(oven.locator('.faq-item__answer')).toContainText(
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
    'Der Schnitt saß zu weit an der Seite.': 'BR-02',
  };
  const TOAST = '#frage-geht-es-beim-toast-auch-ohne-kochstueck';

  test.describe('desktop', () => {
    test.use({ viewport: { width: 1512, height: 900 } });

    // Register (Fassung 3, Valentin 2026-12-22): the number column on the
    // left, the question after it (60px column + 16px gap).
    test('numbers on the left edge, labels stand in two columns before the "+"', async ({
      page,
    }) => {
      await open(page, '/');
      const section = (await page.locator('.home-lessons').boundingBox())!;
      const rows = await page.locator('.home-lessons .faq-item__summary').evaluateAll((summaries) =>
        summaries.map((summary) => {
          const left = (selector: string) =>
            summary.querySelector(selector)?.getBoundingClientRect().left ?? null;
          const right = (selector: string) =>
            summary.querySelector(selector)?.getBoundingClientRect().right ?? null;
          return {
            number: left('.faq-item__number'),
            question: left('.faq-item__question'),
            tag: left('.faq-item__tag .faq-item__kind'),
            code: left('.faq-item__codes .faq-item__code'),
            codeRight: right('.faq-item__codes .faq-item__code'),
            questionRight: right('.faq-item__question'),
            plus: left('.faq-item__plus'),
          };
        }),
      );
      expect(rows.length).toBeGreaterThanOrEqual(20);
      for (const row of rows) {
        expect(Math.abs(row.number! - section.x)).toBeLessThan(1);
        expect(Math.abs(row.question! - section.x - 76)).toBeLessThan(1);
      }
      const tagLefts = new Set(rows.filter((row) => row.tag !== null).map((row) => row.tag));
      const codeLefts = new Set(rows.filter((row) => row.code !== null).map((row) => row.code));
      expect(tagLefts.size).toBe(1);
      expect(codeLefts.size).toBe(1);
      for (const row of rows) {
        if (row.tag !== null) expect(row.tag).toBeGreaterThanOrEqual(row.questionRight!);
        if (row.tag !== null && row.code !== null) expect(row.code).toBeGreaterThan(row.tag);
        if (row.codeRight !== null) expect(row.codeRight).toBeLessThanOrEqual(row.plus!);
      }
    });
  });

  test('page codes: upper case, on the questions that belong to a page only', async ({ page }) => {
    await open(page, '/');
    const codes = await page
      .locator('.home-lessons__item')
      .evaluateAll((items) =>
        Object.fromEntries(
          items
            .map((item) => [
              item.querySelector('.faq-item__question')!.firstChild!.textContent!.trim(),
              [...item.querySelectorAll('.faq-item__codes .faq-item__code')]
                .map((code) => code.textContent!.trim())
                .join(' '),
            ])
            .filter(([, code]) => code !== ''),
        ),
      );
    expect(codes).toEqual(REFS);
    await expect(page.locator('.home-lessons .faq-item__codes .faq-item__code').first()).toHaveCSS(
      'text-transform',
      'none',
    );
  });

  test('an open answer ends with the link to its page, by code and name', async ({ page }) => {
    await open(page, '/');
    const item = page.locator(TOAST);
    await item.locator('summary').click();
    const link = item.locator('.faq-item__page');
    await expect(link).toHaveCount(1);
    await expect(link).toHaveAttribute('href', `${basePath()}rezepte/br-05-sauerteig-toast/`);
    await expect(link).toContainText('BR-05');
    await expect(link).toContainText('Sauerteig-Toast');
    // No link inside a summary: the code there is a label, not a control.
    await expect(page.locator('.home-lessons summary a')).toHaveCount(0);
    // A question without a page has no link line.
    const plain = page.locator('#frage-der-teig-klebt-am-gaerkorb-fest');
    await plain.locator('summary').click();
    await expect(plain.locator('.faq-item__pages')).toHaveCount(0);
  });

  test('fixed anchors for every topic and question', async ({ page }) => {
    await open(page, '/');
    expect(
      await page.locator('.home-lessons__topic').evaluateAll((topics) => topics.map((t) => t.id)),
    ).toEqual([
      'fragen-erste-schritte',
      'fragen-starter',
      'fragen-teig-gare',
      'fragen-backen-aufbewahren',
    ]);
    const ids = await page
      .locator('.home-lessons__item')
      .evaluateAll((items) => items.map((item) => item.id));
    expect(new Set(ids).size).toBe(ids.length);
    for (const id of ids) expect(id).toMatch(/^frage-[a-z0-9-]+$/);
    expect(ids).toContain('frage-woran-erkenne-ich-dass-die-stockgare-fertig-ist');
  });

  test('called with the anchor of a question, the page opens it', async ({ page }) => {
    await open(page, `/${TOAST}`);
    const item = page.locator(TOAST);
    await expect.poll(() => isOpen(item)).toBe(true);
    await expect(item).toBeInViewport();
    // A later jump on the same page opens its question too.
    await page.evaluate(() => {
      location.hash = '#frage-mein-starter-ist-zu-frueh-fertig';
    });
    await expect
      .poll(() => isOpen(page.locator('#frage-mein-starter-ist-zu-frueh-fertig')))
      .toBe(true);
  });

  test('the key names the three kinds with their counts and filters the list', async ({ page }) => {
    await open(page, '/');
    const key = page.locator('.home-lessons__key');
    await expect(key.locator('.tag')).toHaveText(['ging schief', 'abkürzung', 'faustregel']);
    await expect(key.locator('.home-lessons__kind-count')).toHaveText(['6', '6', '6']);
    const visible = () =>
      page
        .locator('.home-lessons__item')
        .evaluateAll((items) =>
          items
            .filter((item) => (item as HTMLElement).offsetParent !== null)
            .map((item) => (item as HTMLElement).dataset.faqKind ?? null),
        );
    const headings = () =>
      page
        .locator('.home-lessons__topic-heading')
        .evaluateAll((all) =>
          all
            .filter((heading) => (heading as HTMLElement).offsetParent !== null)
            .map((heading) => heading.textContent!.trim()),
        );
    expect((await visible()).length).toBe(23);

    // Keyboard: the boxes are real checkboxes, Space ticks them.
    const rule = key.getByRole('checkbox', { name: /faustregel/ });
    await rule.focus();
    await page.keyboard.press('Space');
    await expect(rule).toBeChecked();
    expect(await visible()).toEqual(Array(6).fill('faustregel'));
    // "Erste Schritte" has no kind at all (Discard is the starter's rule of thumb).
    expect(await headings()).toEqual(['Starter', 'Teig & Gare', 'Backen & Aufbewahren']);

    // A second tick adds its questions.
    await key.getByRole('checkbox', { name: /ging schief/ }).check({ force: true });
    expect((await visible()).length).toBe(12);
    expect(await headings()).toEqual(['Starter', 'Teig & Gare', 'Backen & Aufbewahren']);

    // No tick: everything again.
    await rule.uncheck({ force: true });
    await key.getByRole('checkbox', { name: /ging schief/ }).uncheck({ force: true });
    expect((await visible()).length).toBe(23);

    // A question called by its anchor shows even when the filter would hide it.
    await rule.check({ force: true });
    await page.evaluate(() => {
      location.hash = '#frage-der-teig-klebt-am-gaerkorb-fest';
    });
    await expect(page.locator('#frage-der-teig-klebt-am-gaerkorb-fest')).toBeVisible();
    await expect(rule).not.toBeChecked();
  });

  test('the key: 44px targets and a visible keyboard focus', async ({ page }) => {
    await open(page, '/');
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

    test('number and labels in one line above the question, no sideways scroll', async ({
      page,
    }) => {
      await open(page, '/');
      const item = page.locator(TOAST);
      const number = (await item.locator('.faq-item__number').boundingBox())!;
      const tag = (await item.locator('.faq-item__tag .faq-item__kind').boundingBox())!;
      const code = (await item.locator('.faq-item__codes .faq-item__code').boundingBox())!;
      const question = (await item.locator('.faq-item__question').boundingBox())!;
      expect(Math.abs(tag.y - code.y)).toBeLessThan(2);
      expect(Math.abs(number.y - tag.y)).toBeLessThan(2);
      expect(tag.x).toBeGreaterThan(number.x + number.width);
      expect(code.x).toBeGreaterThan(tag.x + tag.width);
      expect(tag.y + tag.height).toBeLessThanOrEqual(question.y);
      expect(Math.abs(number.x - question.x)).toBeLessThan(1);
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
    await expect(block.locator('.faq-item__number')).toHaveText(['06', '07', '08', '09', '10']);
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
    for (const path of ['/rezepte/br-05-sauerteig-toast/', '/rezepte/br-02-vollkornbrot/']) {
      await open(page, path);
      await expect(page.locator('[data-page-questions]'), path).toHaveCount(0);
      await expect(page.locator('.faq-item'), path).toHaveCount(0);
      await expect(page.locator('.lessons-link').first(), path).toHaveAttribute(
        'href',
        `${basePath()}#gelernt`,
      );
    }
  });

  test('register: running numbers 01 to 23 down the list', async ({ page }) => {
    await open(page, '/');
    const numbers = await page.locator('.home-lessons .faq-item__number').allTextContents();
    expect(numbers).toEqual(
      Array.from({ length: 23 }, (_, index) => String(index + 1).padStart(2, '0')),
    );
    // The labels are plain type: no frame, no ground.
    const kind = page.locator('.home-lessons .faq-item__kind').first();
    await expect(kind).toHaveCSS('border-top-width', '0px');
    await expect(kind).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)');
  });

  test('feeding answer: fed when taken out, fed again in the morning (draft)', async ({ page }) => {
    await open(page, '/');
    const item = page.locator('#frage-wie-oft-backe-ich-und-passt-das-in-den-alltag');
    await item.locator('summary').click();
    const paragraph = item.locator('.faq-item__answer p').nth(1);
    await expect(paragraph).toContainText(
      'Abends den Starter rausstellen und direkt füttern, morgens nochmal füttern und am Nachmittag einmal kurz den Teig machen.',
    );
    await expect(paragraph.locator('.draft-tag')).toHaveCount(1);
  });

  test('the page blocks pass axe', async ({ page }) => {
    for (const [path, selector] of [
      ['/', '.home-lessons'],
      ['/starter/', '[data-page-questions]'],
    ] as const) {
      await open(page, path);
      await page.locator(`${selector} summary`).first().click();
      const results = await new AxeBuilder({ page }).include(selector).analyze();
      expect(results.violations, path).toEqual([]);
    }
  });
});

test('FAQ questions differ from answers in face and size', async ({ page }) => {
  await open(page, '/');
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
// drawing beside each section of "Was brauche ich am Anfang?", and the sheet
// of Valentin's own equipment in "Welches Equipment benutze ich?".
test.describe('equipment drawings', () => {
  const ACCENT = 'rgb(21, 45, 176)';
  const INK = 'rgb(10, 10, 10)';
  const AA_TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'];
  const isMobile = (projectName: string) => projectName.startsWith('mobile');
  const itemOf = (page: Page, question: string) =>
    page.locator('.home-lessons .faq-item', {
      has: page.locator('.faq-item__question', { hasText: question }),
    });

  async function openAnswer(page: Page, question: string) {
    await open(page, '/');
    const item = itemOf(page, question);
    await item.locator('summary').click();
    await expect(item.locator('.faq-item__answer')).toBeVisible();
    return item;
  }

  test('one drawing to the right of each section, the text in the left half', async ({
    page,
  }, testInfo) => {
    const item = await openAnswer(page, 'Was brauche ich am Anfang?');
    await expect(item.locator('.faq-item__answer h4')).toHaveText([
      'Gläser',
      'Topf',
      'Rühren und Kneten',
      'Gärkorb',
      'Für den Anfang',
    ]);
    // Section → drawings; "Für den Anfang" stays the summary without one.
    const figures = await item.locator('.faq-item__section').evaluateAll((sections) =>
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
    const drawings = item.locator('.faq-item__figure svg');
    await expect(drawings.locator('text')).toHaveCount(0);
    expect(
      await drawings
        .locator(':is(path, ellipse, rect, circle):not([stroke="none"])')
        .evaluateAll((all) => [...new Set(all.map((shape) => getComputedStyle(shape).stroke))]),
    ).toEqual([INK]);
    for (const drawing of await drawings.all()) {
      await expect(drawing).toHaveAttribute('aria-hidden', 'true');
      // Fixed size (1.25 px per unit), cropped to the piece: never taller than the frame.
      const box = (await drawing.boundingBox())!;
      expect(box.height).toBeGreaterThan(40);
      expect(box.height).toBeLessThanOrEqual(125);
    }

    const answer = (await item.locator('.faq-item__answer').boundingBox())!;
    for (const section of await item.locator('.faq-item__section:has(.faq-item__figure)').all()) {
      const text = (await section.locator('.faq-item__section-text').boundingBox())!;
      const figure = (await section.locator('.faq-item__figure').boundingBox())!;
      expect(text.x).toBeCloseTo(answer.x, 0);
      if (isMobile(testInfo.project.name)) {
        // Phones: the drawing below the text, on the left.
        expect(figure.y).toBeGreaterThanOrEqual(text.y + text.height);
        expect(figure.x).toBeCloseTo(text.x, 0);
      } else {
        // Text up to half the width, the drawing right of it.
        expect(text.x + text.width).toBeLessThanOrEqual(answer.x + answer.width / 2 + 1);
        expect(figure.x).toBeGreaterThanOrEqual(answer.x + answer.width / 2);
        expect(figure.y + figure.height).toBeLessThanOrEqual(text.y + text.height + 130);
      }
      expect(figure.x + figure.width).toBeLessThanOrEqual(page.viewportSize()!.width);
    }
    // The new section is a draft and says so.
    const basket = item.locator('.faq-item__section', {
      has: page.locator('h4:text-is("Gärkorb")'),
    });
    await expect(basket.locator('.draft-tag')).toHaveText('entwurf');
    await expect(item.locator('.draft-tag')).toHaveCount(1);
    await expect(basket.locator('p')).not.toContainText('Entwurf:');

    const results = await new AxeBuilder({ page })
      .include('.home-lessons')
      .withTags(AA_TAGS)
      .analyze();
    expect(results.violations).toEqual([]);
  });

  test("the sheet of Valentin's own equipment: drawings with his measures", async ({
    page,
  }, testInfo) => {
    const item = await openAnswer(page, 'Welches Equipment benutze ich?');
    // The question follows "Was brauche ich am Anfang?" and is marked as a draft.
    // FQ1: both close "Erste Schritte".
    const questions = await page
      .locator('.home-lessons__topic', { has: page.locator('h3:text-is("Erste Schritte")') })
      .locator('.faq-item__question')
      .evaluateAll((all) => all.map((question) => question.firstChild?.textContent?.trim()));
    expect(questions.slice(-2)).toEqual([
      'Was brauche ich am Anfang?',
      'Welches Equipment benutze ich?',
    ]);
    await expect(item.locator('.faq-item__question .draft-tag')).toHaveText('entwurf');

    const sheet = item.locator('[data-equipment-sheet]');
    await expect(sheet).toBeVisible();
    await expect(sheet).toHaveCSS('background-color', 'rgb(236, 234, 228)');
    await expect(sheet).toHaveCSS('box-shadow', 'none');
    await expect(sheet.locator('.equipment-sheet__name')).toHaveText([
      'Gärkorb rund',
      'Gärkorb oval',
      'Ikea VARDAGEN Topf',
      'Le Creuset ovaler Bräter',
      'Städter Brotbackform mit Deckel',
      'Starterglas',
      'Klinge',
      'Knetmaschine',
    ]);
    expect(
      await sheet
        .locator('svg')
        .evaluateAll((all) => all.map((svg) => svg.getAttribute('data-equipment'))),
    ).toEqual([
      'basket-round',
      'basket-oval',
      'pot',
      'roaster',
      'loaf-tin',
      'starter-jar',
      'blade',
      'mixer',
    ]);
    // Only Valentin's numbers stand at the dimension lines.
    expect(
      await sheet
        .locator('li')
        .evaluateAll((all) =>
          all.map((piece) => [...piece.querySelectorAll('svg text')].map((t) => t.textContent)),
        ),
    ).toEqual([
      ['ø 22 cm', '9,5 cm'],
      ['25 cm', '15 cm'],
      ['ø 22 cm', '11 cm'],
      ['29 cm'],
      ['21,5 cm', '11 cm'],
      [],
      [],
      [],
    ]);
    await expect(sheet.locator('.equipment-sheet__detail')).toHaveText([
      '',
      '8 cm hoch',
      'gusseisen, 3 l',
      'gusseisen, 4,7 l',
      'edelstahl, 12 cm breit, 2,36 l',
      '',
      '',
      '',
    ]);
    // Mono 10px on screen: 8 units at 1.25 px per unit.
    for (const label of await sheet.locator('svg text').all()) {
      await expect(label).toHaveCSS('font-size', '8px');
    }
    // Every drawing has a spoken name with its measures.
    await expect(sheet.locator('svg').first()).toHaveAttribute(
      'aria-label',
      'Gärkorb rund, ø 22 cm, 9,5 cm',
    );
    // Blue is the one measure of the round basket, nothing else.
    await expect(sheet.locator('.drawing__measure')).toHaveCount(2);
    await expect(sheet.locator('li').first().locator('.drawing__measure')).toHaveCount(2);
    expect(
      (
        await sheet
          .locator('svg :is(path, ellipse, rect, circle):not([stroke="none"])')
          .evaluateAll((all) => [...new Set(all.map((shape) => getComputedStyle(shape).stroke))])
      ).sort(),
    ).toEqual([INK, ACCENT].sort());
    // The blade stands upright: taller than wide.
    const blade = await sheet
      .locator('svg[data-equipment="blade"] path.drawing__edge')
      .evaluateAll((paths) => {
        const boxes = paths.map((path) => (path as SVGGraphicsElement).getBBox());
        const left = Math.min(...boxes.map((box) => box.x));
        const right = Math.max(...boxes.map((box) => box.x + box.width));
        const top = Math.min(...boxes.map((box) => box.y));
        const bottom = Math.max(...boxes.map((box) => box.y + box.height));
        return { width: right - left, height: bottom - top };
      });
    expect(blade.height).toBeGreaterThan(blade.width * 3);

    const sheetBox = (await sheet.boundingBox())!;
    expect(sheetBox.x + sheetBox.width).toBeLessThanOrEqual(page.viewportSize()!.width);
    // Base lines: y = 96 of every frame.
    const baseLines = await sheet.locator('svg').evaluateAll((all) =>
      all.map((svg) => {
        const box = svg.getBoundingClientRect();
        return {
          x: Math.round(box.x),
          base: Math.round(box.bottom - (svg.hasAttribute('data-bare') ? 4 : 28) * 1.25),
        };
      }),
    );
    if (isMobile(testInfo.project.name)) {
      // One below the other, on one left edge.
      expect(new Set(baseLines.map((line) => line.x)).size).toBe(1);
    } else {
      // Rows of pieces standing on one base line each.
      const rows = new Set(baseLines.map((line) => line.base));
      expect(rows.size).toBe(Math.ceil(8 / (page.viewportSize()!.width >= 1100 ? 4 : 3)));
    }

    const results = await new AxeBuilder({ page })
      .include('.home-lessons')
      .withTags(AA_TAGS)
      .analyze();
    expect(results.violations).toEqual([]);
  });
});
