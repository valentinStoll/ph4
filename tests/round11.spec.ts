import type { Page } from '@playwright/test';
import { test, expect } from './fixtures';
import { basePath } from '../scripts/serve-dist.mjs';

// Round 11. Block 65: on narrow windows and phones the note "welches mehl
// was ergibt? hier lang" stands under the variant description, its arrow up
// at the Mehl boxes; on desktop it stays beside the boxes (block 63). The
// tip zone and "crosses no text" are checked in tests/margin-notes.spec.ts.

async function open(page: Page, path: string) {
  await page.goto(`${basePath()}${path}`);
  await page.evaluate(() => document.fonts.ready);
  await page.evaluate(
    () => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done))),
  );
}

const isMobile = (name: string) => name.startsWith('mobile');

/** Where the way to the overview shows, and the boxes, description and note boxes. */
function placement(page: Page) {
  return page.evaluate(() => {
    const below = document.querySelector<HTMLElement>('[data-flour-overview-note]')!;
    const side = document.querySelector<HTMLElement>('[data-overview-note]')!;
    const description = document.querySelector('.recipe-variant-info')!;
    const groups = document.querySelectorAll('.recipe-toggles__segments');
    return {
      mode: document.querySelector<HTMLElement>('[data-recipe]')!.dataset.flourNote,
      belowShown: below.getClientRects().length > 0,
      sideShown: side.getClientRects().length > 0,
      description: description.getBoundingClientRect().toJSON(),
      note: below.querySelector('.margin-note__text')!.getBoundingClientRect().toJSON(),
      boxes: groups[groups.length - 1].getBoundingClientRect().toJSON(),
    };
  });
}

test.describe('65. Mehl note under the variant description on narrow windows', () => {
  for (const slug of ['br-01-weizenbrot', 'br-02-vollkornbrot', 'br-05-sauerteig-toast']) {
    test(`${slug}: below the description on phones, one note only`, async ({ page }, testInfo) => {
      test.skip(!isMobile(testInfo.project.name), 'desktop: test below');
      await open(page, `rezepte/${slug}/`);
      const where = await placement(page);
      expect(where.mode).toBe('below');
      expect(where.belowShown).toBe(true);
      expect(where.sideShown).toBe(false);
      // Under the description, not between it and the boxes.
      expect(where.note.top).toBeGreaterThanOrEqual(where.description.bottom);
      expect(where.description.top).toBeGreaterThanOrEqual(where.boxes.bottom);
      await expect(page.locator('[data-flour-overview-note]')).toHaveAttribute(
        'href',
        /#mehl-uebersicht$/,
      );
    });
  }

  test('desktop 1512: beside the boxes as before; 820: below the description', async ({
    page,
  }, testInfo) => {
    test.skip(isMobile(testInfo.project.name), 'phones: test above');
    await page.setViewportSize({ width: 1512, height: 982 });
    await open(page, 'rezepte/br-02-vollkornbrot/');
    let where = await placement(page);
    expect(where.mode).toBe('side');
    expect(where.sideShown).toBe(true);
    expect(where.belowShown).toBe(false);
    await page.setViewportSize({ width: 820, height: 1000 });
    await expect.poll(async () => (await placement(page)).mode).toBe('below');
    where = await placement(page);
    expect(where.sideShown).toBe(false);
    expect(where.belowShown).toBe(true);
    expect(where.note.top).toBeGreaterThanOrEqual(where.description.bottom);
  });

  test('the arrow follows a variant switch (new description length)', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await open(page, 'rezepte/br-01-weizenbrot/');
    const tip = () =>
      page.evaluate(() => {
        const shaft = document.querySelector<SVGPathElement>(
          '[data-flour-overview-note] [data-arrow-shaft]',
        )!;
        const point = shaft
          .getPointAtLength(shaft.getTotalLength())
          .matrixTransform(shaft.getScreenCTM()!);
        const groups = document.querySelectorAll('.recipe-toggles__segments');
        const boxes = groups[groups.length - 1].getBoundingClientRect();
        return { dx: point.x - (boxes.left + boxes.width / 2), dy: point.y - boxes.bottom };
      });
    for (const button of await page.locator('[data-recipe-option="variant"]').all()) {
      await button.click();
      // Redrawn by a ResizeObserver, i.e. before the next paint.
      await expect
        .poll(async () => {
          const { dx, dy } = await tip();
          return Math.abs(dx) < 2 && dy >= 0 && dy <= 8;
        })
        .toBe(true);
    }
  });
});

// Block 67: "Über pH4" with Valentin's text, verbatim, and his photo beside
// the whole section ("foto folgt" until src/assets/photos/valentin.jpg exists).
const ABOUT_PARAGRAPHS = [
  'pH4 ist mein persönliches Notizbuch für Sauerteig-Rezepte. Hier zeige ich dir, wie ich meine Brote backe, was ich bisher in meiner Sauerteig-Journey gelernt habe, was bei mir schiefgelaufen ist und welches Equipment und Mehl ich selbst benutze.',
  'Entstanden ist die Seite, weil ich meine selbst erprobten Rezepte festhalten und mit Freunden und Familie teilen wollte. Ich bekomme oft Fragen, wie genau ich vorgehe, was bei dem Thema auch absolut verständlich ist. Sobald man sich mit Sauerteig beschäftigt, wird man von allen Seiten mit Infos, Tipps und Rezepten erschlagen. So ging es mir am Anfang auch. Hier stehen jetzt all meine Kniffe und Tricks an einem Ort.',
  'Außerdem ist die Seite nicht ganz uneigennützig entstanden, denn ich hatte es satt, ständig in meiner Galerie nach den richtigen Screenshots zu suchen. Jetzt reicht ein Blick auf die Seite und ich habe alle Rezepte direkt griffbereit.',
  'Die Motivation, mich mit Sauerteig zu beschäftigen, hatte einen ganz pragmatischen Grund. Ich war gerade in mein Auslandssemester in den Niederlanden gestartet und vom Brot aus dem Supermarkt dort enttäuscht. Außerdem habe ich eine neue Challenge gesucht, ein Hobby, in das ich einmal wieder richtig eintauchen kann. Da ich eh gerne koche (und obwohl Backen eigentlich gar nicht mein Ding ist), hat mich das traditionelle Bäckerhandwerk interessiert.',
  'Dazu kommt, dass ich mich gerne bewusst ernähre. Statt irgendeinem Industriebrot habe ich jetzt immer frisches, selbstgebackenes Brot zu Hause, das auch noch viel besser verträglich ist. Heute backe ich meistens ein- bis zweimal pro Woche, und das lässt sich super in den Alltag integrieren.',
  "Und ganz ehrlich, ich halte mich auch nicht immer ans Rezept oder an den Zeitplan, und es klappt trotzdem. Es ist wirklich nicht so deep. Probier's einfach aus.",
];

test.describe('67. Über pH4', () => {
  test('text verbatim: three paragraphs, the subheading, three paragraphs', async ({ page }) => {
    await open(page, '');
    const about = page.locator('[data-home-section="about"]');
    await expect(about.locator('h2')).toHaveText('Über pH4');
    await expect(about.locator('.home-about__text p')).toHaveText(ABOUT_PARAGRAPHS);
    const subheading = about.locator('.home-about__text h3');
    await expect(subheading).toHaveText('Wie alles angefangen hat');
    // Between paragraph 3 and 4.
    const order = await about
      .locator('.home-about__text > *')
      .evaluateAll((elements) => elements.map((element) => element.tagName));
    expect(order).toEqual(['P', 'P', 'P', 'H3', 'P', 'P', 'P']);
    // The site's in-text subheading style (starter page, FAQ answers).
    await expect(subheading).toHaveCSS('text-transform', 'uppercase');
    await expect(subheading).toHaveCSS('font-size', '24px');
  });

  test('photo frame: right of the whole section on desktop, above the text on phones', async ({
    page,
  }, testInfo) => {
    await open(page, '');
    const about = page.locator('[data-home-section="about"]');
    const photo = about.locator('.home-about__photo');
    await photo.scrollIntoViewIfNeeded();
    // No valentin.jpg yet: the "foto folgt" frame, 4:3 like every placeholder.
    await expect(photo.locator('.photo-placeholder')).toHaveText('foto folgt');
    await expect(photo.locator('figcaption')).toHaveCount(0);
    const box = (await photo.boundingBox())!;
    expect(box.width / box.height).toBeCloseTo(4 / 3, 1);
    const head = (await about.locator('h2').boundingBox())!;
    const text = (await about.locator('.home-about__text').boundingBox())!;
    if (isMobile(testInfo.project.name)) {
      expect(box.y).toBeGreaterThanOrEqual(head.y + head.height);
      expect(text.y).toBeGreaterThanOrEqual(box.y + box.height);
    } else {
      expect(box.x).toBeGreaterThanOrEqual(text.x + text.width);
      expect(Math.abs(box.y - head.y)).toBeLessThan(4);
    }
  });
});
