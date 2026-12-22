import { test, expect } from './fixtures';
import { basePath } from '../scripts/serve-dist.mjs';

// Round "Anpassungen", agent A3 (Valentin, 2026-12-22): the head of the
// starter page ("Den Tag lieber näher an die Überschrift, dafür die Plakette
// ein bisschen weiter nach links, am besten über das "gefüttert, verdoppelt,
// …"") and the photo of the jar ("Starter-Bild richtig zentrieren
// (Detail-Shot).").
const PATH = `${basePath()}starter/`;

async function openStarter(page: import('@playwright/test').Page) {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto(PATH);
  await page.evaluate(() => document.fonts.ready);
  await page.evaluate(() => window.scrollTo(0, 0));
}

const box = async (page: import('@playwright/test').Page, selector: string) =>
  (await page.locator(selector).first().boundingBox())!;

// The head was composed again after Valentin's answer (2026-12-22: "Das
// Schild ist jetzt zu weit links, und oben wirkt alles sehr eng."): the plate
// stands at the right end again, the tag a little further from the heading.
// Its test is in tests/anpassung-b1.spec.ts.

test('head: the whole jar stays in the first screen', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name.startsWith('mobile'), 'desktop layout');
  await openStarter(page);
  for (const [width, height] of [
    [1280, 800],
    [1512, 860],
  ]) {
    await page.setViewportSize({ width, height });
    await page.evaluate(() => new Promise((resolve) => requestAnimationFrame(resolve)));
    const film = await box(page, '.starter-jar__film-wrap');
    expect(film.y + film.height, `${width}×${height}`).toBeLessThanOrEqual(height);
  }
});

// The photo of the jar is now shown in a cut that centres the starter
// (Valentin, 2026-12-22: "Ich meine das Foto. Du darfst es dafür auch
// zuschneiden."): tests/anpassung-b1.spec.ts.
