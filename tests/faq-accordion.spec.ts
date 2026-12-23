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
    // Register (N4-06, Valentin 2026-12-22): outside phones one column per
    // topic, four from 1200px, two below, side by side from the same top;
    // phones keep the list, every topic full width.
    const section = (await page.locator('.home-lessons').boundingBox())!;
    const boxes = await Promise.all(
      (await topics.all()).map(async (topic) => (await topic.boundingBox())!),
    );
    const width = page.viewportSize()!.width;
    const phone = await page.evaluate(
      () => matchMedia('(max-width: 767px), (pointer: coarse) and (max-height: 500px)').matches,
    );
    const perRow = phone ? 1 : width >= 1200 ? 4 : 2;
    for (const [index, box] of boxes.entries()) {
      if (perRow === 1) {
        expect(Math.abs(box.x - section.x)).toBeLessThan(2);
        expect(Math.abs(box.width - section.width)).toBeLessThan(2);
        continue;
      }
      expect(Math.abs(box.width - boxes[0].width)).toBeLessThan(2);
      expect(Math.abs(box.y - boxes[index - (index % perRow)].y)).toBeLessThan(2);
      if (index % perRow === 0) expect(Math.abs(box.x - section.x)).toBeLessThan(2);
    }
    // Every column head: its number, its count, its name.
    await expect(page.locator('.home-lessons__topic-number')).toHaveText(['01', '02', '03', '04']);
    await expect(page.locator('.home-lessons__topic-count').first()).toHaveText(/^\d+ fragen$/);
    // Every question has its kind (Valentin, 2026-12-23: "jede Frage bekommt
    // eine"), "Erste Schritte" too.
    // Register (Valentin 2026-12-22): the kind is plain type, no `.tag` label.
    await expect(topics.nth(0).locator('.faq-item__kind')).toHaveCount(4);
    await expect(
      topics
        .nth(1)
        .locator('.home-lessons__item', { hasText: 'Flüssigkeit' })
        .locator('.faq-item__tag .faq-item__kind'),
    ).toHaveText('grundlagen');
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

  test('one kind tag per question', async ({ page }) => {
    await open(page, '/');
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
    // Register (Valentin 2026-12-22): only "fail" (was "ging schief") carries the blue,
    // as a bar before the word.
    const bar = (kind: Locator) =>
      kind.evaluate((element) => getComputedStyle(element).borderLeftColor);
    const rule = page.locator('.home-lessons .faq-item__kind', { hasText: 'faustregel' }).first();
    const failed = page.locator('.home-lessons .faq-item__kind--failed').first();
    await expect(failed).toHaveText('fail');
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
  };
  const TOAST = '#frage-geht-es-beim-toast-auch-ohne-kochstueck';

  test.describe('desktop', () => {
    test.use({ viewport: { width: 1512, height: 900 } });

    // Register N4-06 (Valentin 2026-12-22, on Fassung 3): in every topic
    // column the number at the left edge, the square of the kind, the
    // question, the "+" at the right edge. Kind and codes stay for screen
    // readers, not on screen; the square says the kind.
    test('in each column: number, square of the kind, question, "+"', async ({ page }) => {
      await open(page, '/');
      const rows = await page.locator('.home-lessons__item').evaluateAll((items) =>
        items.map((item) => {
          const column = item.closest('.home-lessons__topic')!.getBoundingClientRect();
          const box = (selector: string) => item.querySelector(selector)?.getBoundingClientRect();
          const mark = item.querySelector('.faq-item__mark')!;
          return {
            kind: item.getAttribute('data-faq-kind'),
            mark: mark.className,
            number: box('.faq-item__number')!.left - column.left,
            square: box('.faq-item__mark')!.width,
            question: box('.faq-item__question')!.left - column.left,
            plus: column.right - box('.faq-item__plus')!.right,
            labels: box('.faq-item__labels')!.width,
            labelText: item.querySelector('.faq-item__labels')!.textContent!.trim(),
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
        expect(Math.abs(row.number)).toBeLessThan(1);
        expect(Math.abs(row.question - 51)).toBeLessThan(1);
        expect(Math.abs(row.plus)).toBeLessThan(1);
        expect(row.square).toBe(9);
        expect(row.labels).toBeLessThanOrEqual(1);
        if (row.kind) {
          expect(row.mark).toContain(`faq-item__mark--${MARK[row.kind as keyof typeof MARK]}`);
          expect(row.labelText).toContain(row.kind);
        } else {
          expect(row.mark).not.toContain('faq-item__mark--');
        }
      }
      // The key shows the same squares before its words.
      for (const [kind, mark] of Object.entries(MARK)) {
        await expect(
          page
            .locator('.home-lessons__kind', { hasText: kind })
            .locator(`.home-lessons__kind-mark--${mark}`),
        ).toBeVisible();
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

  test('the key names the four kinds with their counts and filters the list', async ({ page }) => {
    await open(page, '/');
    const key = page.locator('.home-lessons__key');
    // Valentin, 2026-12-23: four kinds in this order, every question has one.
    await expect(key.locator('.tag')).toHaveText(['grundlagen', 'fail', 'faustregel', 'tipp']);
    await expect(key.locator('.home-lessons__kind-count')).toHaveText(['9', '5', '3', '4']);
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
  test('register: running numbers 01 to 21 down the list', async ({ page }) => {
    await open(page, '/');
    const numbers = await page.locator('.home-lessons .faq-item__number').allTextContents();
    expect(numbers).toEqual(
      Array.from({ length: 21 }, (_, index) => String(index + 1).padStart(2, '0')),
    );
    // The labels are plain type: no frame, no ground.
    const kind = page.locator('.home-lessons .faq-item__kind').first();
    await expect(kind).toHaveCSS('border-top-width', '0px');
    await expect(kind).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)');
  });

  // Valentin's text pass (2026-12-22, part 2, item 4): "Mehl-Seite" is a link.
  test('the fluffier-bread answer links to the flour page', async ({ page }) => {
    await open(page, '/');
    const item = page.locator('#frage-wie-wird-das-brot-fluffiger');
    await item.locator('summary').click();
    const link = item.locator('.faq-item__answer a', { hasText: 'Mehl-Seite' });
    await expect(link).toHaveAttribute('href', /\/mehl\/$/);
    await expect(item.locator('.faq-item__answer')).not.toContainText('](');
  });

  // Valentin's text pass (2026-12-22): his own wording, so no draft mark any more.
  test('feeding answer: fed when taken out, fed again in the morning', async ({ page }) => {
    await open(page, '/');
    const item = page.locator('#frage-wie-oft-backe-ich');
    await item.locator('summary').click();
    const paragraph = item.locator('.faq-item__answer p').nth(1);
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
// drawing beside each section of "Was brauche ich am Anfang?" (vessels as half
// sections since N8-02); Valentin's own equipment is the tool wall (N8-01b).
test.describe('equipment drawings', () => {
  const INK = 'rgb(10, 10, 10)';
  const AA_TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'];
  const itemOf = (page: Page, question: string) =>
    page.locator('.home-lessons .faq-item', {
      has: page.locator('.faq-item__question', { hasText: question }),
    });

  async function openAnswer(page: Page, question: string) {
    await open(page, '/');
    const item = itemOf(page, question);
    await item.locator('summary').click();
    // Valentin's text pass (2026-12-22): the equipment answer has no text, only
    // the link to the tool wall, so the open body is what shows.
    await expect(item.locator('.faq-item__body')).toBeVisible();
    return item;
  }

  test('one drawing under the text of each section', async ({ page }) => {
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

    const answer = (await item.locator('.faq-item__answer').boundingBox())!;
    for (const section of await item.locator('.faq-item__section:has(.faq-item__figure)').all()) {
      const text = (await section.locator('.faq-item__section-text').boundingBox())!;
      const figure = (await section.locator('.faq-item__figure').boundingBox())!;
      expect(text.x).toBeCloseTo(answer.x, 0);
      // The drawing below the text, on the left: on phones, and since the
      // register (N4-06, Valentin 2026-12-22) in the answer's column too.
      expect(figure.y).toBeGreaterThanOrEqual(text.y + text.height);
      expect(figure.x).toBeCloseTo(text.x, 0);
      expect(figure.x + figure.width).toBeLessThanOrEqual(page.viewportSize()!.width);
    }
    // Valentin's text pass (2026-12-22): the section is in his words now, no draft.
    const basket = item.locator('.faq-item__section', {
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
    const item = await openAnswer(page, 'Was brauche ich am Anfang?');
    const questions = await page
      .locator('.home-lessons__topic', { has: page.locator('h3:text-is("Erste Schritte")') })
      .locator('.faq-item__question')
      .evaluateAll((all) => all.map((question) => question.firstChild?.textContent?.trim()));
    expect(questions.at(-1)).toBe('Was brauche ich am Anfang?');
    await expect(
      page.locator('.home-lessons .faq-item__question', { hasText: 'Welches Equipment' }),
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
