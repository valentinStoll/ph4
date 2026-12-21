import AxeBuilder from '@axe-core/playwright';
import { test, expect } from './fixtures';
import { basePath } from '../scripts/serve-dist.mjs';

// The flour page /mehl/ (2026-12-21): "Alles zum Mehl" left the home page and
// became a page with three open, numbered chapters; the home page keeps a
// flour block between the starter and the recipes, the menu gained "Mehl".
const HOME = basePath();
const PAGE = `${HOME}mehl/`;
const CHAPTERS = [
  { id: 'herkunft', number: '01', title: 'Woher meine Mehle kommen' },
  { id: 'speisekarte', number: '02', title: 'Was ich daraus backe' },
  { id: 'finder', number: '03', title: 'Was kannst du heute backen?' },
];
const OLD_ANCHORS = ['mehle', 'mehl-uebersicht', 'mehl-vorrat'];
const AA_TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'];
const isMobile = (name: string) => name.startsWith('mobile');

test.describe('flour page', () => {
  test('three numbered chapters, all open, in order, each linked from the index', async ({
    page,
  }) => {
    await page.goto(PAGE);
    await expect(page.locator('h1')).toHaveText('Mehl');
    const chapters = page.locator('[data-flour-chapter]');
    await expect(chapters).toHaveCount(3);
    for (const [index, chapter] of CHAPTERS.entries()) {
      const section = chapters.nth(index);
      await expect(section).toHaveAttribute('id', chapter.id);
      await expect(section.locator('[data-chapter-number]')).toHaveText(chapter.number);
      await expect(section.locator('h2')).toHaveText(chapter.title);
      await expect(section.locator('.flour-chapter__sub .draft-tag')).toHaveText('entwurf');
      await expect(page.locator(`[data-chapter-link="${chapter.id}"]`)).toHaveAttribute(
        'href',
        `#${chapter.id}`,
      );
    }
    // Nothing folds any more.
    await expect(page.locator('details')).toHaveCount(0);
    await expect(page.locator('[data-flour-row]').first()).toBeVisible();
    await expect(page.locator('[data-overview-row]').first()).toBeVisible();
    await expect(page.locator('[data-flour-finder]')).toBeVisible();
  });

  test('a transition in the own hand leads into every chapter', async ({ page }) => {
    await page.goto(PAGE);
    const transitions = page.locator('[data-flour-transition]');
    // Round 2: one between the intro and 01 too.
    await expect(transitions).toHaveCount(3);
    const hand = await page.evaluate(() =>
      getComputedStyle(document.documentElement).getPropertyValue('--font-hand').trim(),
    );
    const firstFamily = hand.split(',')[0].replace(/["']/g, '').trim();
    for (let index = 0; index < 3; index += 1) {
      const transition = transitions.nth(index);
      await expect(transition.locator('.draft-tag')).toHaveText('entwurf');
      const family = await transition
        .locator('.margin-note__text')
        .evaluate((element) => getComputedStyle(element).fontFamily);
      expect(family).toContain(firstFamily);
      // 2026-12-21: in the head of chapter index + 1, beside its heading.
      const inHead = await transition.evaluate((element) => {
        const chapters = [...document.querySelectorAll('[data-flour-chapter]')];
        return chapters.findIndex((chapter) =>
          chapter.querySelector('.flour-chapter__head')!.contains(element),
        );
      });
      expect(inHead).toBe(index);
      // Round 2: the mark stands right behind the last word, on its line.
      const gap = await transition.evaluate((element) => {
        const text = element.querySelector('.margin-note__text')!;
        const tag = element.querySelector('.draft-tag')!;
        const walker = document.createTreeWalker(text, NodeFilter.SHOW_TEXT);
        let last: Text | null = null;
        while (walker.nextNode()) {
          const node = walker.currentNode as Text;
          if (node.data.trim() && !tag.contains(node)) last = node;
        }
        const range = document.createRange();
        range.selectNodeContents(last!);
        const word = [...range.getClientRects()].at(-1)!;
        const mark = tag.getBoundingClientRect();
        return { dx: mark.left - word.right, dy: Math.abs(mark.top - word.top) };
      });
      expect(gap.dx).toBeGreaterThanOrEqual(0);
      expect(gap.dx).toBeLessThanOrEqual(14);
      expect(gap.dy).toBeLessThanOrEqual(12);
    }
  });

  test('the hand notes stand beside the headings from 1280px, above them narrower', async ({
    page,
  }, testInfo) => {
    // Valentin, 2026-12-21: "Die Handnotiz ... kommt neben die
    // 01-Überschrift. Gleiches gilt für die anderen Handnotizen über den
    // Überschriften 02 und 03."
    const widths = isMobile(testInfo.project.name) ? [360, 390, 430] : [1024, 1280, 1512, 1728];
    for (const width of widths) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(PAGE);
      const heads = await page.locator('.flour-chapter__head').evaluateAll((elements) =>
        elements.map((head) => {
          const box = (element: Element) => {
            const rect = element.getBoundingClientRect();
            return { left: rect.left, right: rect.right, top: rect.top, bottom: rect.bottom };
          };
          const title = head.querySelector('.flour-chapter__title')!;
          const range = document.createRange();
          range.selectNodeContents(title);
          const lines = [...range.getClientRects()];
          return {
            note: box(head.querySelector('.margin-note')!),
            number: box(head.querySelector('[data-chapter-number]')!),
            titleInk: {
              left: Math.min(...lines.map((line) => line.left)),
              right: Math.max(...lines.map((line) => line.right)),
              top: Math.min(...lines.map((line) => line.top)),
              bottom: Math.max(...lines.map((line) => line.bottom)),
            },
            sub: box(head.querySelector('.flour-chapter__sub')!),
            headRight: head.getBoundingClientRect().right,
          };
        }),
      );
      expect(heads).toHaveLength(3);
      for (const [index, head] of heads.entries()) {
        const label = `chapter ${index + 1} at ${width}`;
        if (width >= 1280) {
          // Right of the heading's words, centred on the heading's line(s).
          expect(head.note.left, label).toBeGreaterThanOrEqual(head.titleInk.right + 16);
          // The note leans by 2°, its box grows by a pixel or two.
          expect(head.note.right, label).toBeLessThanOrEqual(head.headRight + 3);
          const noteMiddle = (head.note.top + head.note.bottom) / 2;
          expect(noteMiddle, label).toBeGreaterThan(head.titleInk.top);
          expect(noteMiddle, label).toBeLessThan(head.titleInk.bottom);
          expect(head.note.bottom, label).toBeLessThanOrEqual(head.sub.top);
        } else {
          // Above the number, near it, on nothing.
          expect(head.note.bottom, label).toBeLessThanOrEqual(head.number.top);
          expect(head.number.top - head.note.bottom, label).toBeLessThanOrEqual(56);
        }
      }
    }
  });

  test('round 2: no old headings, the protein sentence on top, no way on at the end', async ({
    page,
  }) => {
    await page.goto(PAGE);
    const body = (await page.locator('main').innerText()).toLowerCase();
    expect(body).not.toContain('anderes mehl, anderes brot');
    expect(body).not.toContain('was kann ich heute backen');
    await expect(page.locator('h2, h3', { hasText: /^Meine Mehle$/ })).toHaveCount(0);
    const intro = page.locator('.flour-page__intro');
    await expect(intro).toContainText('Eiweißgehalt');
    await expect(intro.locator('.draft-tag')).toHaveCount(1);
    // Valentin, 2026-12-21: "Die Verlinkung zu Rezepte und Starter unten kommt
    // doch raus." The page ends with the finder's sheet.
    await expect(page.locator('[data-flour-end]')).toHaveCount(0);
    const after = await page.evaluate(() => {
      const finder = document.querySelector('#finder')!;
      const main = document.querySelector('main')!;
      return [...main.querySelectorAll('a')].filter(
        (link) =>
          !finder.contains(link) &&
          finder.compareDocumentPosition(link) & Node.DOCUMENT_POSITION_FOLLOWING,
      ).length;
    });
    expect(after).toBe(0);
  });

  test('round 2: chapters 01 and 02 lie in two columns on wide screens, one on phones', async ({
    page,
  }, testInfo) => {
    await page.goto(PAGE);
    const lefts = async (selector: string) =>
      page
        .locator(selector)
        .evaluateAll((cards) => [
          ...new Set(cards.map((card) => Math.round(card.getBoundingClientRect().left))),
        ]);
    const mobile = isMobile(testInfo.project.name);
    expect((await lefts('#herkunft [data-flour-brand]')).length).toBe(mobile ? 1 : 2);
    expect((await lefts('#speisekarte [data-overview-card]')).length).toBe(mobile ? 1 : 2);
    // The cards keep their order, the mill with the video first.
    await expect(page.locator('#herkunft [data-flour-brand]').first()).toHaveClass(
      /flour-sheet__card--video/,
    );
    // Every word stays: all flours and all variants are there and visible.
    await expect(page.locator('#herkunft [data-flour-row]:visible')).toHaveCount(9);
    await expect(page.locator('#speisekarte [data-overview-row]:visible')).toHaveCount(12);
    // The protein stays on the flour's line, on phones too.
    const row = page.locator('#herkunft [data-flour-row]').first();
    const [name, protein] = await Promise.all([
      row.locator('[data-flour-name]').boundingBox(),
      row.locator('[data-flour-protein]').boundingBox(),
    ]);
    expect(Math.abs(name!.y - protein!.y)).toBeLessThan(6);
  });

  test('drawings: every flour of 01 carries the bag of the finder it belongs to', async ({
    page,
  }) => {
    await page.goto(PAGE);
    const slots = page.locator('[data-drawing-slot="flour-bag"]');
    await expect(slots).toHaveCount(9);
    const bags = await slots.evaluateAll((elements) =>
      elements.map((slot) => ({
        flour: slot.getAttribute('data-flour'),
        hidden: slot.getAttribute('aria-hidden'),
        symbols: [...slot.querySelectorAll('svg[data-bag-symbol]')].map((symbol) => ({
          bag: symbol.getAttribute('data-bag-symbol'),
          hidden: symbol.getAttribute('aria-hidden'),
          width: symbol.getBoundingClientRect().width,
          height: symbol.getBoundingClientRect().height,
        })),
      })),
    );
    // T55, T65 and 550 S-Fit are one bag in the finder.
    const BAG_OF: Record<string, string> = {
      'Molen de Windotter T55': 'hell',
      'Molen de Windotter T65': 'hell',
      'Heimatsmühle 550 S-Fit': 'hell',
      'Heimatsmühle 1050': '1050',
      'Heimatsmühle Weizenvollkorn': 'weizenvollkorn',
      'Heimatsmühle Dinkelvollkorn': 'dinkelvollkorn',
      'Luna e Terra Weizenvollkorn': 'weizenvollkorn',
      'Luna e Terra Dinkelvollkorn': 'dinkelvollkorn',
      'Luna e Terra Roggenvollkorn': 'roggenvollkorn',
    };
    expect(bags.map((bag) => bag.flour)).toEqual(Object.keys(BAG_OF));
    for (const bag of bags) {
      expect(bag.hidden, bag.flour!).toBe('true');
      expect(bag.symbols, bag.flour!).toHaveLength(1);
      expect(bag.symbols[0].bag, bag.flour!).toBe(BAG_OF[bag.flour!]);
      // Drawn at 1px per unit, never scaled: sharp lines.
      expect(bag.symbols[0].width).toBe(14);
      expect(bag.symbols[0].height).toBe(19);
    }
    // Every bag of 01 is a bag of the finder.
    const finderBags = await page
      .locator('[data-flour-finder] [data-bag]')
      .evaluateAll((inputs) => inputs.map((input) => (input as HTMLInputElement).value));
    for (const bag of bags) expect(finderBags).toContain(bag.symbols[0].bag);
  });

  test('drawings: the bag stands on the line of its flour and nothing overlaps', async ({
    page,
  }, testInfo) => {
    // 2026-12-21, Valentin: "Fehler mit 'Weizenvollkorn' über der Punktlinie
    // am Handy: ja, beheben." Phones are checked at 360, 390 and 430.
    const widths = isMobile(testInfo.project.name) ? [360, 390, 430] : [0];
    for (const width of widths) {
      if (width) await page.setViewportSize({ width, height: 844 });
      await page.goto(PAGE);
      const rows = await page.locator('[data-flour-row]').evaluateAll((elements) =>
        elements.map((row) => {
          const box = (selector: string) => {
            const rect = row.querySelector(selector)!.getBoundingClientRect();
            return { left: rect.left, right: rect.right, top: rect.top, bottom: rect.bottom };
          };
          const range = document.createRange();
          range.selectNodeContents(row.querySelector('[data-flour-name]')!);
          const text = range.getBoundingClientRect();
          const line = row.querySelector('.menu-card__line')!.getBoundingClientRect();
          return {
            name: row.querySelector('[data-flour-name]')!.textContent!.trim(),
            bag: box('[data-bag-symbol]'),
            text: { left: text.left, right: text.right, top: text.top, bottom: text.bottom },
            leader: box('.menu-card__leader'),
            protein: box('[data-flour-protein]'),
            line: { left: line.left, right: line.right, height: line.height },
            cardLeft: row.closest('.menu-card')!.getBoundingClientRect().left,
          };
        }),
      );
      expect(rows).toHaveLength(9);
      for (const row of rows) {
        const label = `${row.name} at ${width || 'desktop'}`;
        // Bag left of the name; on the phone it hangs left of the line,
        // inside the card.
        expect(row.bag.left, label).toBeGreaterThanOrEqual(row.cardLeft + 4);
        expect(row.text.left, label).toBeGreaterThanOrEqual(row.bag.right + 4);
        // Name, leader and protein never overlap: leader and protein follow
        // the name on its line, or (a long name on a narrow phone) stand
        // together on the line under it, the leader from the left edge.
        const below = row.protein.top >= row.text.bottom - 1;
        if (below) {
          expect(width, label).toBeGreaterThan(0);
          expect(row.leader.top, label).toBeGreaterThanOrEqual(row.text.bottom - 1);
          expect(row.leader.left, label).toBeLessThanOrEqual(row.text.left + 0.5);
        } else {
          expect(row.leader.left, label).toBeGreaterThanOrEqual(row.text.right + 4);
          expect(row.leader.right - row.leader.left, label).toBeGreaterThanOrEqual(16);
          expect(row.protein.left, label).toBeGreaterThanOrEqual(row.leader.right + 4);
          // The line does not grow for the bag.
          expect(row.line.height, label).toBeLessThan(19);
        }
        expect(row.protein.right, label).toBeLessThanOrEqual(row.line.right + 0.5);
        // The bag is centred on the name.
        const bagMiddle = (row.bag.top + row.bag.bottom) / 2;
        const textMiddle = (row.text.top + row.text.bottom) / 2;
        expect(Math.abs(bagMiddle - textMiddle), label).toBeLessThan(3);
      }
      // The case Valentin saw: at 360 and 390 the long Luna e Terra names
      // carry their protein on the line under the name.
      if (width === 360 || width === 390) {
        const luna = rows.filter((row) => row.name === 'Weizenvollkorn').at(-1)!;
        expect(luna.protein.top).toBeGreaterThanOrEqual(luna.text.bottom - 1);
      }
    }
  });

  test('drawings: the blends of 02 stay without a bag symbol', async ({ page }) => {
    await page.goto(PAGE);
    const slots = page.locator('[data-drawing-slot="mix-bag"]');
    await expect(slots).toHaveCount(12);
    expect(
      await slots.evaluateAll((all) => all.filter((slot) => slot.hasChildNodes()).length),
    ).toBe(0);
    await expect(slots.first()).toBeHidden();
  });

  test('drawings: the grain cross-section stands in the head on wide screens only', async ({
    page,
  }, testInfo) => {
    await page.goto(PAGE);
    const figure = page.locator('[data-drawing-slot="grain-section"] [data-grain-section]');
    await expect(figure).toHaveCount(1);
    // It carries meaning: one picture with a text for screen readers, a draft.
    await expect(figure).toHaveAttribute('role', 'img');
    await expect(figure).toHaveAttribute('aria-label', /Weizenkorn im Längsschnitt/);
    await expect(figure.locator('svg')).toHaveAttribute('aria-hidden', 'true');
    await expect(page.locator('[data-drawing-slot="grain-section"]')).not.toHaveAttribute(
      'aria-hidden',
      /.*/,
    );
    await expect(figure.locator('.draft-tag')).toHaveText('entwurf');
    // The three wheat bags of the finder, by their names there.
    await expect(figure.locator('[data-grain-flour]')).toHaveText([
      'T55/T65/550 S-Fit',
      '1050',
      'Weizenvollkorn',
    ]);
    await expect(figure.locator('[data-grain-part]')).toHaveText([
      'mehlkörper',
      'schale',
      'keimling',
    ]);
    if (isMobile(testInfo.project.name)) {
      await expect(figure).toBeHidden();
      return;
    }
    await expect(figure).toBeVisible();
    for (const width of [1024, 1280, 1512]) {
      await page.setViewportSize({ width, height: 900 });
      // The layout of the new width is there after the next frames.
      await page.waitForFunction((expected) => window.innerWidth === expected, width);
      await page.evaluate(
        () => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve))),
      );
      const layout = await page.evaluate(() => {
        const box = (selector: string) => document.querySelector(selector)!.getBoundingClientRect();
        const svg = box('[data-grain-section] svg');
        const overlaps = (other: DOMRect) =>
          other.left < svg.right &&
          other.right > svg.left &&
          other.top < svg.bottom &&
          other.bottom > svg.top;
        const textOf = (selector: string) => {
          const range = document.createRange();
          range.selectNodeContents(document.querySelector(selector)!);
          return range.getBoundingClientRect();
        };
        const lastLink = [...document.querySelectorAll('[data-chapter-link]')].at(-1)!;
        return {
          svg: svg.toJSON(),
          hero: box('.page-hero__text').toJSON(),
          onTitle: overlaps(textOf('h1')),
          onIntro: overlaps(textOf('.flour-page__intro')),
          onIndex: overlaps(lastLink.getBoundingClientRect()),
          scrollWidth: document.documentElement.scrollWidth,
        };
      });
      // A fixed size, inside the head, on none of its words.
      expect(layout.svg.width, `${width}`).toBe(284);
      expect(layout.svg.top, `${width}`).toBeGreaterThanOrEqual(layout.hero.top - 0.5);
      expect(layout.svg.bottom, `${width}`).toBeLessThanOrEqual(layout.hero.bottom + 0.5);
      expect(layout.svg.right, `${width}`).toBeLessThanOrEqual(layout.hero.right + 0.5);
      expect(layout.onTitle, `${width}`).toBe(false);
      expect(layout.onIntro, `${width}`).toBe(false);
      expect(layout.onIndex, `${width}`).toBe(false);
      expect(layout.scrollWidth, `${width}`).toBe(width);
    }
  });

  test('drawings: nothing is wider than the page', async ({ page }) => {
    await page.goto(PAGE);
    const { scrollWidth, clientWidth } = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      clientWidth: document.documentElement.clientWidth,
    }));
    expect(scrollWidth).toBe(clientWidth);
    const outside = await page.locator('[data-bag-symbol]:visible').evaluateAll(
      (symbols) =>
        symbols.filter((symbol) => {
          const box = symbol.getBoundingClientRect();
          return box.left < 0 || box.right > document.documentElement.clientWidth;
        }).length,
    );
    expect(outside).toBe(0);
  });

  test('an anchor scrolls its chapter into view below the menu pill', async ({ page }) => {
    for (const chapter of CHAPTERS) {
      await page.goto(`${PAGE}#${chapter.id}`);
      await page.waitForFunction((id) => {
        const top = document.getElementById(id)!.getBoundingClientRect().top;
        return top >= 0 && top < window.innerHeight / 2;
      }, chapter.id);
      const top = await page
        .locator(`#${chapter.id}`)
        .evaluate((el) => el.getBoundingClientRect().top);
      const pill = await page
        .locator('.morph-nav__frame')
        .evaluate((el) => el.getBoundingClientRect().bottom);
      expect(top).toBeGreaterThanOrEqual(pill - 1);
    }
  });

  test('the finder works: choosing bags marks the breads', async ({ page }) => {
    await page.goto(PAGE);
    const finder = page.locator('[data-flour-finder]');
    await expect(finder).toHaveAttribute('data-enhanced', '');
    const light = finder.locator('[data-bag][value="hell"]');
    const rye = finder.locator('[data-bag][value="roggenvollkorn"]');
    await expect(light).toBeChecked();
    await expect(rye).not.toBeChecked();
    const works = finder.locator('[data-needs][data-state="works"]');
    const before = await works.count();
    expect(before).toBeGreaterThan(0);
    await rye.scrollIntoViewIfNeeded();
    await rye.click({ force: true });
    await expect(rye).toBeChecked();
    await expect.poll(() => works.count()).toBeGreaterThan(before);
    await light.click({ force: true });
    await expect(finder.locator('[data-count]')).toContainText('kann ich backen:');
  });

  test('?mehl=<id> chooses that flour alone; an unknown id keeps the light flour', async ({
    page,
  }) => {
    await page.goto(`${PAGE}?mehl=roggenvollkorn#finder`);
    const finder = page.locator('[data-flour-finder]');
    await expect(finder).toHaveAttribute('data-enhanced', '');
    await expect(finder.locator('[data-bag]:checked')).toHaveCount(1);
    await expect(finder.locator('[data-bag][value="roggenvollkorn"]')).toBeChecked();
    await page.goto(`${PAGE}?mehl=nichts`);
    await expect(finder).toHaveAttribute('data-enhanced', '');
    await expect(finder.locator('[data-bag]:checked')).toHaveCount(1);
    await expect(finder.locator('[data-bag][value="hell"]')).toBeChecked();
  });

  test('page has title, description, og image and sits in the sitemap', async ({ page }) => {
    await page.goto(PAGE);
    await expect(page).toHaveTitle('Mehl · pH4');
    await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /Mehle/);
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
      'content',
      /\/og\/mehl\.png$/,
    );
    const response = await page.goto(`${HOME}sitemap-0.xml`);
    const sitemap = (await response?.text()) ?? '';
    expect(sitemap).toContain('/mehl/</loc>');
  });

  test('targets are 44px on phones and axe is clean', async ({ page }, testInfo) => {
    await page.goto(PAGE);
    if (isMobile(testInfo.project.name)) {
      for (const link of await page.locator('.flour-page__index a').all()) {
        expect((await link.boundingBox())!.height).toBeGreaterThanOrEqual(44);
      }
    }
    const { violations } = await new AxeBuilder({ page }).withTags(AA_TAGS).analyze();
    expect(violations.map((violation) => violation.id)).toEqual([]);
  });
});

test.describe('home and menu lead to the flour page', () => {
  test('the home flour block stands between starter and recipes and links to /mehl/', async ({
    page,
  }) => {
    await page.goto(HOME);
    const order = await page
      .locator('[data-home-section]')
      .evaluateAll((elements) => elements.map((el) => el.getAttribute('data-home-section')));
    expect(order.indexOf('flour')).toBe(order.indexOf('starter') + 1);
    expect(order.indexOf('recipes')).toBe(order.indexOf('flour') + 1);
    const block = page.locator('[data-home-section="flour"]');
    await expect(block.locator('h2')).toHaveText('Dann das Mehl');
    await expect(block.locator('.draft-tag')).toHaveCount(1);
    await expect(block.locator('[data-flour-page-link]')).toHaveAttribute('href', `${HOME}mehl/`);
    const bags = block.locator('[data-bag-link]');
    await expect(bags).toHaveCount(5);
    for (const bag of await bags.all()) {
      const id = await bag.getAttribute('data-bag-link');
      await expect(bag).toHaveAttribute('href', `${HOME}mehl/?mehl=${id}#finder`);
    }
    // No checkbox on the home page: the bags are links.
    await expect(block.locator('input')).toHaveCount(0);
  });

  test('a home bag opens the finder with that flour', async ({ page }) => {
    await page.goto(HOME);
    const bag = page.locator('[data-bag-link="dinkelvollkorn"]');
    await bag.scrollIntoViewIfNeeded();
    await bag.click();
    await expect(page).toHaveURL(/\/mehl\/\?mehl=dinkelvollkorn#finder$/);
    await expect(page.locator('[data-flour-finder]')).toHaveAttribute('data-enhanced', '');
    await expect(page.locator('[data-bag][value="dinkelvollkorn"]')).toBeChecked();
    await expect(page.locator('[data-bag]:checked')).toHaveCount(1);
  });

  test('the old flour parts and anchors are gone from the home page', async ({ page }) => {
    await page.goto(HOME);
    for (const id of OLD_ANCHORS) await expect(page.locator(`#${id}`)).toHaveCount(0);
    await expect(
      page.locator('[data-flour-finder], [data-overview-row], [data-flour-row]'),
    ).toHaveCount(0);
    await expect(page.getByText('Alles zum Mehl', { exact: true })).toHaveCount(1);
    // Nothing on the site links to an old anchor (home, flour page, a recipe).
    for (const path of [HOME, PAGE, `${HOME}rezepte/br-01-weizenbrot/`]) {
      await page.goto(path);
      const hrefs = await page
        .locator('a[href]')
        .evaluateAll((links) => links.map((link) => link.getAttribute('href') ?? ''));
      expect(hrefs.filter((href) => /#(mehle|mehl-uebersicht|mehl-vorrat)$/.test(href))).toEqual(
        [],
      );
    }
  });

  test('the recipe page flour note leads to chapter 02', async ({ page }) => {
    await page.goto(`${HOME}rezepte/br-01-weizenbrot/`);
    const note = page.locator('[data-flour-overview-note]').first();
    await expect(note).toHaveAttribute('href', `${HOME}mehl/#speisekarte`);
    // Round 2: Valentin's own wording, no draft mark.
    await expect(note).toHaveText('welches mehl für welches brot');
    await expect(note.locator('.draft-tag')).toHaveCount(0);
  });

  test('the menu lists Starter, Mehl, then the recipes', async ({ page }) => {
    await page.goto(HOME);
    await page.locator('[data-morph-nav-toggle]').click();
    const links = page.locator('#morph-nav-panel .morph-nav__link');
    // The sheet code before each name is aria-hidden: the names are the links' names.
    await expect(links.nth(0)).toHaveAccessibleName('Starter');
    await expect(links.nth(1)).toHaveAccessibleName('Mehl');
    await expect(links.nth(1)).toHaveAttribute('href', `${HOME}mehl/`);
    await expect(links.nth(2)).toHaveAttribute('href', /\/rezepte\//);
  });
});
