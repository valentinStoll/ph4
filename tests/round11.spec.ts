import type { Page } from '@playwright/test';
import { test, expect } from './fixtures';
import { basePath } from '../scripts/serve-dist.mjs';

// Round 11.

async function open(page: Page, path: string) {
  await page.goto(`${basePath()}${path}`);
  await page.evaluate(() => document.fonts.ready);
  await page.evaluate(
    () => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done))),
  );
}

const isMobile = (name: string) => name.startsWith('mobile');

// 65. The Mehl note with the long arrow to the boxes: replaced by round 12,
// block 68 (tests/round12.spec.ts).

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
    // N8-07 (Valentin 2026-12-22: "N8-07 und N8-08 passen, übernehmen"): the
    // same words in the same order, in two columns; the last two sentences
    // stand on their own line in his hand.
    const BY_HAND = "Es ist wirklich nicht so deep. Probier's einfach aus.";
    const last = ABOUT_PARAGRAPHS.at(-1)!;
    expect(last.endsWith(BY_HAND)).toBe(true);
    await expect(about.locator('.home-about__text p')).toHaveText([
      ...ABOUT_PARAGRAPHS.slice(0, -1),
      last.slice(0, -BY_HAND.length).trim(),
      BY_HAND,
    ]);
    await expect(about.locator('.home-about__hand')).toHaveText(BY_HAND);
    const subheading = about.locator('.home-about__text h3');
    await expect(subheading).toHaveText('Wie alles angefangen hat');
    // Between paragraph 3 and 4: the intro is the first column, the story the second.
    const order = await about
      .locator('.home-about__column')
      .evaluateAll((columns) =>
        columns.map((column) => [...column.children].map((element) => element.tagName)),
      );
    expect(order).toEqual([
      ['P', 'P', 'P'],
      ['H3', 'P', 'P', 'P', 'P'],
    ]);
    // The site's in-text subheading style (starter page, FAQ answers).
    await expect(subheading).toHaveCSS('text-transform', 'uppercase');
    await expect(subheading).toHaveCSS('font-size', '24px');
  });

  // N8-07 (Valentin 2026-12-22: "übernehmen"): the photo stands in the head,
  // right of the large heading, above the rule; the text follows below.
  test('photo frame: right of the heading in the head, the text below it', async ({
    page,
  }, testInfo) => {
    await open(page, '');
    const about = page.locator('[data-home-section="about"]');
    const photo = about.locator('.home-about__photo');
    await photo.scrollIntoViewIfNeeded();
    // Round 12: Valentin's photo (valentin.jpg, square) as delivered, whole.
    await expect(photo.locator('img')).toBeVisible();
    await expect(photo.locator('figcaption')).toHaveCount(0);
    const box = (await photo.boundingBox())!;
    expect(box.width / box.height).toBeCloseTo(1, 1);
    const head = (await about.locator('h2').boundingBox())!;
    const text = (await about.locator('.home-about__text').boundingBox())!;
    expect(box.x).toBeGreaterThanOrEqual(head.x + head.width);
    expect(text.y).toBeGreaterThanOrEqual(box.y + box.height);
    expect(box.width).toBe(isMobile(testInfo.project.name) ? 120 : 230);
  });
});
