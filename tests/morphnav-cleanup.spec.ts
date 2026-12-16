import { test, expect } from './fixtures';
import { basePath } from '../scripts/serve-dist.mjs';

// MorphNav cleanup: the outside-tap click swallow (500 ms) must not outlive the
// page it belongs to. Reduced motion only: there the swap happens within a few
// frames of the tap, so the swallow window is still open when the page swaps.
const HOME = basePath();
const BR01_PATH = `${basePath()}rezepte/br-01-weizenbrot/`;
const TOGGLE = '[data-morph-nav-toggle]';
const FRAME = '.morph-nav__frame';
const NAVIGATIONS = 3;

test('an outside tap followed by a navigation leaves no click swallow behind', async ({
  page,
}, testInfo) => {
  test.skip(
    testInfo.project.name !== 'desktop-reduced',
    'swap must happen inside the swallow window',
  );
  await page.goto(HOME);
  await page.evaluate(() => document.fonts.ready);
  const ready = page.locator('.morph-nav[data-morph-nav-ready]').first();
  await ready.waitFor({ state: 'attached' });

  // View Transition navigations: each one runs the cleanup and re-binds the nav.
  for (let index = 0; index < NAVIGATIONS; index += 1) {
    if (index % 2 === 0) await page.locator(`a[href="${BR01_PATH}"]`).first().click();
    else await page.goBack();
    await expect(page).toHaveURL(index % 2 === 0 ? BR01_PATH : HOME);
    await ready.waitFor({ state: 'attached' });
    await expect(page.locator(TOGGLE)).toBeVisible();
  }

  await page.locator(TOGGLE).click();
  await expect(page.locator(FRAME)).toHaveClass(/morph-nav__frame--open/);
  // Outside press: closes the nav and arms the swallow for 500 ms. Without the
  // release no click event follows, so nothing consumes the swallow early.
  await page.mouse.move(5, page.viewportSize()!.height - 5);
  await page.mouse.down();
  await expect(page.locator(FRAME)).toHaveClass(/morph-nav__frame--closed/);

  // Navigate right away (no click involved) and probe from inside the swap,
  // after the nav's own cleanup (registered earlier) has run.
  const swallowed = await page.evaluate(
    () =>
      new Promise<boolean>((resolve) => {
        document.addEventListener(
          'astro:before-swap',
          () => {
            const probe = new MouseEvent('click', { bubbles: true, cancelable: true });
            document.body.dispatchEvent(probe);
            resolve(probe.defaultPrevented);
          },
          { once: true },
        );
        history.back();
      }),
  );
  expect(swallowed, 'cleanup removed the swallow listener').toBe(false);
});
