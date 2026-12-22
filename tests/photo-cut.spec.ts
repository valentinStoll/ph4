import { test, expect } from './fixtures';
import { basePath } from '../scripts/serve-dist.mjs';

// Large photos open once at a cut line (aesthetics 2311b, Valentin
// 2026-12-21: "Fotos am Schnitt, mit Stempel: ja"). src/lib/photoCut.ts.
// The "entwurf" marks are stamped too; the production build has none, the
// drafts build checks them.
const RECIPE = `${basePath()}rezepte/br-02-halbvollkornbrot/`;
const STARTER = `${basePath()}starter/`;
const isReduced = (name: string) => name.endsWith('-reduced');

test('without the script nothing is hidden', async ({ browser }) => {
  const { serveDist } = await import('../scripts/serve-dist.mjs');
  const context = await browser.newContext({ javaScriptEnabled: false });
  await serveDist(context);
  const page = await context.newPage();
  try {
    await page.goto(RECIPE);
    const photo = page.locator('.recipe-hero__photo .recipe-hero__img').first();
    await expect(photo).toHaveCSS('clip-path', 'none');
    await expect(page.locator('[data-photo-cut], [data-stamp]')).toHaveCount(0);
  } finally {
    await context.close();
  }
});

test('with reduced motion photos simply stand', async ({ page }, testInfo) => {
  test.skip(!isReduced(testInfo.project.name), 'reduced motion only');
  await page.goto(RECIPE);
  await page.waitForTimeout(300);
  await expect(page.locator('[data-photo-cut], [data-stamp], .photo-cut-line')).toHaveCount(0);
});

test('the head photo opens once at a line in 0.7 s, then stands whole and unchanged', async ({
  page,
}, testInfo) => {
  test.skip(isReduced(testInfo.project.name), 'no cut with reduced motion');
  // Every animation the page starts by script, from the first moment.
  await page.addInitScript(() => {
    const original = Element.prototype.animate;
    const started: { target: string; duration: number; easing: string }[] = [];
    (window as unknown as { started: typeof started }).started = started;
    Element.prototype.animate = function (...args) {
      const animation = original.apply(this, args);
      const timing = animation.effect!.getTiming();
      started.push({
        target: this.classList.contains('photo-cut-line')
          ? 'line'
          : String(this.getAttribute('class')),
        duration: Number(timing.duration),
        easing: String(timing.easing),
      });
      return animation;
    };
  });
  await page.goto(RECIPE);
  const photo = page.locator('.recipe-hero__photo .recipe-hero__img:visible').first();
  await expect(photo).toHaveAttribute('data-photo-cut', 'done', { timeout: 4000 });
  const end = await photo.evaluate((element) => {
    const style = getComputedStyle(element);
    return {
      clip: style.clipPath,
      filter: style.filter,
      objectFit: style.objectFit,
      animations: element.getAnimations().length,
      lines: document.querySelectorAll('.photo-cut-line').length,
    };
  });
  // Nothing of the cut stays on the photo; the photo is never cropped or filtered.
  expect(end).toEqual({ clip: 'none', filter: 'none', objectFit: 'fill', animations: 0, lines: 0 });
  // The line (0.2 s, linear), then the opening (0.5 s): 0.7 s.
  const started = await page.evaluate(
    () =>
      (window as unknown as { started: { target: string; duration: number; easing: string }[] })
        .started,
  );
  const cut = started.filter(
    (entry) => entry.target === 'line' || entry.target.includes('recipe-hero__img'),
  );
  expect(cut.slice(0, 2)).toEqual([
    { target: 'line', duration: 200, easing: 'linear' },
    expect.objectContaining({ duration: 500, easing: 'cubic-bezier(0.65, 0, 0.35, 1)' }),
  ]);
});

test('never two cuts at the same time', async ({ page }, testInfo) => {
  test.skip(isReduced(testInfo.project.name), 'no cut with reduced motion');
  await page.goto(RECIPE, { waitUntil: 'commit' });
  const most = await page.evaluate(async () => {
    await new Promise((resolve) => {
      if (document.readyState === 'complete') resolve(null);
      else window.addEventListener('load', () => resolve(null), { once: true });
    });
    // Bring the detail photo into view while the head photo is still at work.
    document.querySelector('.detail-photo')?.scrollIntoView({ block: 'end' });
    let highest = 0;
    let opened = 0;
    const start = performance.now();
    while (performance.now() - start < 3500) {
      const lines = document.querySelectorAll('.photo-cut-line').length;
      const opening = document.querySelectorAll('[data-photo-cut="open"]').length;
      highest = Math.max(highest, lines, opening);
      opened = document.querySelectorAll('[data-photo-cut="done"]').length;
      await new Promise((resolve) => requestAnimationFrame(resolve));
    }
    return { highest, opened };
  });
  expect(most.highest).toBe(1);
  expect(most.opened).toBeGreaterThanOrEqual(1);
});

test('the starter photo opens at the cut when it comes into view', async ({ page }, testInfo) => {
  test.skip(isReduced(testInfo.project.name), 'no cut with reduced motion');
  await page.goto(STARTER);
  const photo = page.locator('.detail-photo .detail-photo__img:visible').first();
  await photo.scrollIntoViewIfNeeded();
  await expect(photo).toHaveAttribute('data-photo-cut', 'done', { timeout: 5000 });
  await expect(photo).toHaveCSS('clip-path', 'none');
});
