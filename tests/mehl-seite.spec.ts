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
      await expect(section.locator('.draft-tag')).toHaveText('entwurf');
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

  test('a transition in the own hand stands between two chapters', async ({ page }) => {
    await page.goto(PAGE);
    const transitions = page.locator('[data-flour-transition]');
    await expect(transitions).toHaveCount(2);
    const hand = await page.evaluate(() =>
      getComputedStyle(document.documentElement).getPropertyValue('--font-hand').trim(),
    );
    const firstFamily = hand.split(',')[0].replace(/["']/g, '').trim();
    for (let index = 0; index < 2; index += 1) {
      const transition = transitions.nth(index);
      await expect(transition.locator('.draft-tag')).toHaveText('entwurf');
      const family = await transition
        .locator('.margin-note__text')
        .evaluate((element) => getComputedStyle(element).fontFamily);
      expect(family).toContain(firstFamily);
      // Between chapter n and n + 1 in the document.
      const between = await transition.evaluate((element) => {
        const chapters = [...document.querySelectorAll('[data-flour-chapter]')];
        const follows = (a: Element, b: Element) =>
          Boolean(a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING);
        return chapters.findIndex((chapter) => follows(element, chapter));
      });
      expect(between).toBe(index + 1);
    }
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
    await expect(page.locator('[data-flour-overview-note]').first()).toHaveAttribute(
      'href',
      `${HOME}mehl/#speisekarte`,
    );
  });

  test('the menu lists Starter, Mehl, then the recipes', async ({ page }) => {
    await page.goto(HOME);
    await page.locator('[data-morph-nav-toggle]').click();
    const links = page.locator('#morph-nav-panel .morph-nav__link');
    await expect(links.nth(0)).toHaveText('Starter');
    await expect(links.nth(1)).toHaveText('Mehl');
    await expect(links.nth(1)).toHaveAttribute('href', `${HOME}mehl/`);
    await expect(links.nth(2)).toHaveAttribute('href', /\/rezepte\//);
  });
});
