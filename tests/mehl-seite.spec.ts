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
    // The protein stands on the flour's line; on phones, beside the bag, on
    // the line under the name (variant 3 "Sieb").
    const row = page.locator('#herkunft [data-flour-row]').first();
    const [name, protein] = await Promise.all([
      row.locator('[data-flour-name]').boundingBox(),
      row.locator('[data-flour-protein]').boundingBox(),
    ]);
    if (mobile) expect(protein!.y).toBeGreaterThanOrEqual(name!.y + name!.height - 1);
    else expect(Math.abs(name!.y - protein!.y)).toBeLessThan(6);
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
        bags: [...slot.querySelectorAll('svg[data-small-bag]')].map((bag) => ({
          bag: bag.getAttribute('data-small-bag'),
          hidden: bag.getAttribute('aria-hidden'),
          width: bag.getBoundingClientRect().width,
          height: bag.getBoundingClientRect().height,
        })),
        // The short shelf line under the bag.
        shelf: getComputedStyle(slot, '::after').borderBottomWidth,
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
      expect(bag.bags, bag.flour!).toHaveLength(1);
      expect(bag.bags[0].bag, bag.flour!).toBe(BAG_OF[bag.flour!]);
      // Variant 3: the bag of 03 redrawn small, 56px wide, on a shelf line.
      expect(bag.bags[0].width).toBe(56);
      expect(bag.bags[0].height).toBe(83);
      expect(bag.shelf, bag.flour!).toBe('1px');
    }
    // Without the name field: the name stands beside the bag.
    await expect(slots.first().locator('rect')).toHaveCount(0);
    // The stamp: no ink for the light flour, its lower half for 1050, all of it for wholegrain.
    const ink = async (id: string) =>
      slots.locator(`svg[data-small-bag="${id}"]`).first().locator('.drawing__section').count();
    expect(await ink('hell')).toBe(0);
    expect(await ink('1050')).toBe(1);
    expect(await ink('weizenvollkorn')).toBe(1);
    // Every bag of 01 is a bag of the finder.
    const finderBags = await page
      .locator('[data-flour-finder] [data-bag]')
      .evaluateAll((inputs) => inputs.map((input) => (input as HTMLInputElement).value));
    for (const bag of bags) expect(finderBags).toContain(bag.bags[0].bag);
  });

  test('drawings: the bag stands left of its flour and nothing overlaps', async ({
    page,
  }, testInfo) => {
    // 2026-12-21, Valentin: "Fehler mit 'Weizenvollkorn' über der Punktlinie
    // am Handy: ja, beheben." Phones are checked at 360, 390 and 430: beside
    // the bag the protein stands under the name, without the dots.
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
          const leader = row.querySelector('.menu-card__leader')!;
          return {
            name: row.querySelector('[data-flour-name]')!.textContent!.trim(),
            bag: box('[data-small-bag]'),
            text: { left: text.left, right: text.right, top: text.top, bottom: text.bottom },
            leader: { ...box('.menu-card__leader'), shown: getComputedStyle(leader).display },
            protein: box('[data-flour-protein]'),
            description: box('.menu-card__description'),
            line: box('.menu-card__line'),
            card: (({ left, right }) => ({ left, right }))(
              row.closest('.menu-card')!.getBoundingClientRect(),
            ),
          };
        }),
      );
      expect(rows).toHaveLength(9);
      for (const row of rows) {
        const label = `${row.name} at ${width || 'desktop'}`;
        // The bag in its own column, inside the card, left of all the text.
        expect(row.bag.left, label).toBeGreaterThanOrEqual(row.card.left + 4);
        expect(row.text.left, label).toBeGreaterThanOrEqual(row.bag.right + 12);
        expect(row.description.left, label).toBeGreaterThanOrEqual(row.bag.right + 12);
        // The bag's top near the name's line.
        expect(Math.abs(row.bag.top - row.text.top), label).toBeLessThan(6);
        expect(row.protein.right, label).toBeLessThanOrEqual(row.card.right);
        if (width) {
          // Name, then the protein under it; no dots.
          expect(row.leader.shown, label).toBe('none');
          expect(row.protein.top, label).toBeGreaterThanOrEqual(row.text.bottom - 1);
          expect(row.protein.left, label).toBeCloseTo(row.text.left, 0);
          expect(row.text.right, label).toBeLessThanOrEqual(row.card.right);
        } else {
          // Name, dots and protein on one line, in this order, apart.
          expect(row.leader.left, label).toBeGreaterThanOrEqual(row.text.right + 4);
          expect(row.leader.right - row.leader.left, label).toBeGreaterThanOrEqual(16);
          expect(row.protein.left, label).toBeGreaterThanOrEqual(row.leader.right + 4);
          expect(row.protein.right, label).toBeLessThanOrEqual(row.line.right + 0.5);
        }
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

  test('drawings: the sieve drawing stands in the head beside the text, never on phones', async ({
    page,
  }, testInfo) => {
    // Variant 3 "Sieb" (Valentin, 2026-12-21): the grain, milled, sifted fine,
    // coarse or not at all, into the three wheat bags of the finder.
    await page.goto(PAGE);
    const figure = page.locator('[data-drawing-slot="sieve-diagram"] [data-sieve-diagram]');
    await expect(figure).toHaveCount(1);
    // It carries meaning: one picture with a text for screen readers, a draft.
    await expect(figure).toHaveAttribute('role', 'img');
    await expect(figure).toHaveAttribute('aria-label', /^Vom Korn in die Tüte/);
    // Point 4: "Typenmehle ohne Keimling, 1050 mit mehr Schale, nur Vollkorn mit allem."
    await expect(figure).toHaveAttribute('aria-label', /Grob gesiebt fällt ein Teil der Schale/);
    await expect(figure).toHaveAttribute('aria-label', /Ungesiebt kommt das ganze Korn/);
    for (const svg of await figure.locator('svg[data-sieve-layout]').all()) {
      await expect(svg).toHaveAttribute('aria-hidden', 'true');
    }
    await expect(page.locator('[data-drawing-slot="sieve-diagram"]')).not.toHaveAttribute(
      'aria-hidden',
      /.*/,
    );
    // One draft mark for the whole drawing (the three words of the kernel).
    await expect(figure.locator('.draft-tag')).toHaveCount(1);
    await expect(figure.locator('.draft-tag')).toHaveText('entwurf');
    for (const layout of ['wide', 'medium', 'narrow']) {
      const svg = figure.locator(`svg[data-sieve-layout="${layout}"]`);
      // The three wheat bags of the finder, by their names there.
      await expect(svg.locator('[data-sieve-flour]')).toHaveText([
        'T55/T65/550 S-Fit',
        '1050',
        'Weizenvollkorn',
      ]);
      await expect(svg.locator('svg[data-small-bag]')).toHaveCount(3);
      await expect(svg.locator('[data-grain-part]')).toHaveText([
        'schale',
        'mehlkörper',
        'keimling',
      ]);
      await expect(svg.locator('[data-sieve-word]')).toHaveText([
        'gemahlen',
        /^fein\s?gesiebt$/,
        /^grob\s?gesiebt$/,
        'ungesiebt',
      ]);
      // Fine and coarse have a sieve, the last column none; the germ stays
      // on both sieves and falls only into the wholegrain bag.
      await expect(svg.locator('[data-sieve-step] path[stroke-dasharray]')).toHaveCount(2);
      await expect(svg.locator('[data-sieve-step="none"] path[stroke-dasharray]')).toHaveCount(0);
    }
    if (isMobile(testInfo.project.name)) {
      await expect(figure).toBeHidden();
      return;
    }
    await expect(figure).toBeVisible();
    // A middle size from 1200px (Valentin, 2026-12-22: "Mittlere Größe ab etwa 1200 px").
    const SIZES = { wide: 553, medium: 454, narrow: 276 };
    for (const width of [1024, 1140, 1199, 1200, 1280, 1339, 1340, 1512, 1728]) {
      await page.setViewportSize({ width, height: 900 });
      // The layout of the new width is there after the next frames.
      await page.waitForFunction((expected) => window.innerWidth === expected, width);
      await page.evaluate(
        () => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve))),
      );
      const layout = await page.evaluate(() => {
        const box = (element: Element) => element.getBoundingClientRect();
        const shown = [...document.querySelectorAll('[data-sieve-layout]')].filter(
          (svg) => box(svg).width > 0,
        );
        const svg = box(shown[0]);
        const tag = box(document.querySelector('[data-sieve-diagram] .draft-tag')!);
        const overlaps = (other: DOMRect, gap = 0) =>
          other.left < svg.right + gap &&
          other.right + gap > svg.left &&
          other.top < svg.bottom &&
          other.bottom > svg.top;
        const textOf = (selector: string) => {
          const range = document.createRange();
          range.selectNodeContents(document.querySelector(selector)!);
          return range.getBoundingClientRect();
        };
        const tagHits = [...document.querySelectorAll('[data-sieve-diagram] text')].filter(
          (text) => {
            const other = box(text);
            return (
              other.left < tag.right &&
              other.right > tag.left &&
              other.top < tag.bottom &&
              other.bottom > tag.top
            );
          },
        ).length;
        return {
          shown: shown.map((element) => element.getAttribute('data-sieve-layout')),
          svg: svg.toJSON(),
          hero: box(document.querySelector('.page-hero__text')!).toJSON(),
          onTitle: overlaps(textOf('h1')),
          onIntro: overlaps(textOf('.flour-page__intro'), 24),
          onIndex: [...document.querySelectorAll('[data-chapter-link]')].some((link) =>
            overlaps(box(link), 24),
          ),
          tagHits,
          scrollWidth: document.documentElement.scrollWidth,
        };
      });
      const expected = width >= 1340 ? 'wide' : width >= 1200 ? 'medium' : 'narrow';
      // One fixed size per range, beside the text, inside the head, on none of its words.
      expect(layout.shown, `${width}`).toEqual([expected]);
      expect(layout.svg.width, `${width}`).toBe(SIZES[expected]);
      expect(layout.svg.top, `${width}`).toBeGreaterThanOrEqual(layout.hero.top - 0.5);
      expect(layout.svg.bottom, `${width}`).toBeLessThanOrEqual(layout.hero.bottom + 0.5);
      expect(layout.svg.right, `${width}`).toBeLessThanOrEqual(layout.hero.right + 0.5);
      expect(layout.onTitle, `${width}`).toBe(false);
      expect(layout.onIntro, `${width}`).toBe(false);
      expect(layout.onIndex, `${width}`).toBe(false);
      expect(layout.tagHits, `${width}`).toBe(0);
      expect(layout.scrollWidth, `${width}`).toBe(width);
    }
  });

  test('the chapters in the head are three ink fields with light text', async ({
    page,
  }, testInfo) => {
    await page.goto(PAGE);
    const links = page.locator('.flour-page__index a');
    await expect(links).toHaveCount(3);
    const fields = await links.evaluateAll((all) =>
      all.map((link) => ({
        background: getComputedStyle(link).backgroundColor,
        color: getComputedStyle(link).color,
        top: Math.round(link.getBoundingClientRect().top),
        left: Math.round(link.getBoundingClientRect().left),
        height: link.getBoundingClientRect().height,
        number: getComputedStyle(link.querySelector('.flour-page__index-number')!).fontSize,
      })),
    );
    for (const field of fields) {
      expect(field.background).toBe('rgb(10, 10, 10)');
      expect(field.color).toBe('rgb(236, 234, 228)');
    }
    if (isMobile(testInfo.project.name)) {
      // Three bars one under the other, 44px targets at least.
      expect(new Set(fields.map((field) => field.left)).size).toBe(1);
      for (const field of fields) expect(field.height).toBeGreaterThanOrEqual(44);
      expect(fields[0].number).toBe('26px');
    } else {
      // Three fields side by side, the number in the stencil 36px.
      expect(new Set(fields.map((field) => field.top)).size).toBe(1);
      expect(fields[0].number).toBe('36px');
    }
    // Keyboard focus: the viewfinder corners inside the field, in paper
    // (the accent has 2.1:1 on ink).
    for (let step = 0; step < 30; step += 1) {
      await page.keyboard.press('Tab');
      if (await links.first().evaluate((link) => link === document.activeElement)) break;
    }
    const corners = await links.first().evaluate((link) => ({
      focused: link.matches(':focus-visible'),
      content: getComputedStyle(link, '::after').content,
      color: getComputedStyle(link).getPropertyValue('--vf-color').trim(),
      offset: getComputedStyle(link).getPropertyValue('--vf-offset').trim(),
    }));
    expect(corners.focused).toBe(true);
    expect(corners.content).not.toBe('none');
    expect(corners.color).toBe('#f0eee9');
    expect(corners.offset).toBe('-6px');
  });

  test('drawings: nothing is wider than the page', async ({ page }) => {
    await page.goto(PAGE);
    const { scrollWidth, clientWidth } = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      clientWidth: document.documentElement.clientWidth,
    }));
    expect(scrollWidth).toBe(clientWidth);
    const outside = await page.locator('[data-small-bag]:visible').evaluateAll(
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
