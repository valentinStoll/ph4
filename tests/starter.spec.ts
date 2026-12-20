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

test('jar animates, or stays static under reduced motion', async ({ page }, testInfo) => {
  const jar = page.locator('[data-starter-jar]');
  const reduced = testInfo.project.name.includes('reduced');
  await expect(jar).toHaveAttribute('data-running', String(!reduced));
  if (!reduced) {
    const first = await jar.locator('[data-starter-jar-art]').textContent();
    await expect
      .poll(async () => jar.locator('[data-starter-jar-art]').textContent(), { timeout: 3000 })
      .not.toBe(first);
  }
});

test('hero and the whole jar art are in the first screen (laptop, desktop)', async ({
  page,
}, testInfo) => {
  test.skip(testInfo.project.name.startsWith('mobile'), 'desktop rule');
  const viewport = page.viewportSize()!;
  const heroBox = (await page.locator('.page-hero').boundingBox())!;
  expect(heroBox.y + heroBox.height).toBeLessThanOrEqual(viewport.height);
  const jarBox = (await page.locator('[data-starter-jar-art]').boundingBox())!;
  expect(jarBox.y + jarBox.height).toBeLessThanOrEqual(viewport.height);
});

// The rise curve at the far right of the head (Valentin, 2026-12-21: a
// proposal for "was ganz rechts hinkommt"): its times are the ones of the
// three rhythm rows, it stands clear of title and subtitle and does not make
// the head taller. Phones do not show it.
test('rise curve in the head: times from content, clear of the text', async ({
  page,
}, testInfo) => {
  const curve = page.locator('[data-starter-rise-curve]');
  await expect(curve).toHaveCount(1);
  if (testInfo.project.name.startsWith('mobile')) {
    await expect(curve).toBeHidden();
    return;
  }
  const times = [...source.matchAll(/time: "?([^",}\n]+)"?/g)].map((m) => m[1].trim());
  expect(times).toHaveLength(3);
  expect(await curve.locator('text').allTextContents()).toEqual(
    expect.arrayContaining(['start', '×2', ...times]),
  );
  await expect(curve).toHaveAttribute('aria-label', new RegExp(times.join('.*')));
  for (const [width, height] of [
    [1024, 768],
    [1259, 800],
    [1260, 800],
    [1280, 800],
    [1512, 860],
    [2560, 1300],
  ]) {
    await page.setViewportSize({ width, height });
    await page.evaluate(() => new Promise((resolve) => requestAnimationFrame(resolve)));
    const where = `${width}×${height}`;
    const box = (await curve.boundingBox())!;
    const text = (await page.locator('.page-hero__text').boundingBox())!;
    const subtitle = (await page.locator('.page-hero__subtitle').boundingBox())!;
    const titleRight = await page.locator('.page-hero__name').evaluate((title) => {
      const range = document.createRange();
      range.selectNodeContents(title);
      return Math.max(...[...range.getClientRects()].map((rect) => rect.right));
    });
    expect(box.x, where).toBeGreaterThanOrEqual(subtitle.x + subtitle.width + 16);
    expect(box.x, where).toBeGreaterThanOrEqual(titleRight + 16);
    expect(box.y, where).toBeGreaterThanOrEqual(text.y);
    expect(box.y + box.height, where).toBeLessThanOrEqual(text.y + text.height + 0.5);
    expect(box.x + box.width, where).toBeCloseTo(text.x + text.width, 0);
  }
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
