import AxeBuilder from '@axe-core/playwright';
import { readFileSync } from 'node:fs';
import { test, expect } from './fixtures';
import { basePath } from '../scripts/serve-dist.mjs';

// Starter page (task 3.4): /starter/, same layout family as the recipe page.
const PATH = `${basePath()}starter/`;
const source = readFileSync('src/content/starter/st-00-starter.md', 'utf8');
const field = (key: string) => source.match(new RegExp(`^${key}: "?([^"\\n]+)"?$`, 'm'))![1];

test.beforeEach(async ({ page }) => {
  await page.goto(PATH);
  await page.evaluate(() => document.fonts.ready);
  await page.evaluate(() => window.scrollTo(0, 0));
});

test('renders code, title and the three rhythm rows from content', async ({ page }) => {
  await expect(page).toHaveTitle('Starter · pH4');
  await expect(page.locator('.page-hero__code')).toHaveText(field('code'));
  await expect(page.locator('h1')).toContainText(field('title'));
  const labels = [...source.matchAll(/label: "?([^",}]+)"?,/g)].map((m) => m[1].trim());
  expect(labels).toHaveLength(3);
  const rows = page.locator('.starter-jar__stage');
  await expect(rows).toHaveCount(3);
  for (const [index, label] of labels.entries()) {
    await expect(rows.nth(index)).toContainText(label);
  }
});

test('explanation sections from content render without the draft marker', async ({ page }) => {
  const headings = [...source.matchAll(/^ {2}- heading: (.+)$/gm)].map((m) => m[1].trim());
  expect(headings.length).toBeGreaterThanOrEqual(4);
  const sections = page.locator('[data-starter-section]');
  await expect(sections).toHaveCount(headings.length);
  for (const [index, heading] of headings.entries()) {
    await expect(sections.nth(index).locator('h3')).toHaveText(heading);
  }
  // B-107: "Entwurf: " stays in the data, never on the page.
  const paragraphs = [...source.matchAll(/^ {6}- "(.+)"$/gm)].map((m) =>
    m[1].replace(/^Entwurf:\s*/, ''),
  );
  expect(await sections.locator('p').allTextContents()).toEqual(paragraphs);
});

test('home starter sentence is Valentin’s (round 6, block 32)', async ({ page }) => {
  await page.goto(basePath());
  await expect(page.locator('.home-starter__intro')).toHaveText(
    'Da sich hier alles um Sauerteig dreht, brauchen wir zuerst einen aktiven Starter.',
  );
});

// Night round N2-01b (Valentin, 2026-12-22: "N2-01b ist gut, übernehmen"):
// the jar is a stippled film that plays once in view.
test('jar plays, or shows its last frame under reduced motion', async ({ page }, testInfo) => {
  const film = page.locator('[data-starter-jar] [data-stipple-film]');
  const reduced = testInfo.project.name.includes('reduced');
  if (reduced) {
    await expect(film).toHaveCSS('background-image', /starter\.webp/);
    expect(await film.getAttribute('data-film-state')).toBeNull();
  } else {
    await film.scrollIntoViewIfNeeded();
    await expect
      .poll(() => film.getAttribute('data-film-state'), { timeout: 5000 })
      .toMatch(/^(playing|done)$/);
  }
});

test('hero and the whole jar are in the first screen (laptop, desktop)', async ({
  page,
}, testInfo) => {
  test.skip(testInfo.project.name.startsWith('mobile'), 'desktop rule');
  const viewport = page.viewportSize()!;
  const heroBox = (await page.locator('.page-hero').boundingBox())!;
  expect(heroBox.y + heroBox.height).toBeLessThanOrEqual(viewport.height);
  const jarBox = (await page.locator('.starter-jar [data-stipple-film]').boundingBox())!;
  expect(jarBox.y + jarBox.height).toBeLessThanOrEqual(viewport.height);
});

// The far right of the head: the type plate (Valentin, 2026-12-21: "Oben
// p3."; tests/starter-schild.spec.ts), no longer the rise curve.
test('the type plate stands at the far right of the head, the rise curve is gone', async ({
  page,
}) => {
  await expect(page.locator('[data-starter-rise-curve]')).toHaveCount(0);
  await expect(page.locator('.page-hero__end [data-type-plate]')).toHaveCount(1);
});

test('no horizontal overflow, no axe violations', async ({ page }) => {
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  expect(overflow).toBeLessThanOrEqual(0);
  const results = await new AxeBuilder({ page }).analyze();
  expect(results.violations.map((violation) => violation.id)).toEqual([]);
});

test('links to /starter/ resolve and back link points to the recipe list', async ({ page }) => {
  await page.goto(basePath());
  const hrefs = await page
    .locator('a[href$="/starter/"]')
    .evaluateAll((links) => links.map((link) => (link as HTMLAnchorElement).href));
  expect(hrefs.length).toBeGreaterThan(0);
  for (const href of hrefs) {
    const response = await page.goto(href);
    expect(response?.status(), href).toBe(200);
  }
  await page.goto(PATH);
  await expect(page.getByRole('link', { name: 'Zu allen Rezepten' })).toHaveAttribute(
    'href',
    /#rezepte$/,
  );
});
