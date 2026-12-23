import type { Page } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { test, expect } from './fixtures';
import { basePath, discoverRoutes } from '../scripts/serve-dist.mjs';

// Round "Fehlersuche", agent M (2026-12-23): every draft mark is gone before
// go-live. Valentin answered docs/entwurfsmarken-liste.md ("Entwurfsliste 22
// und 32 bis 41: ok. Damit ist die ganze Liste beantwortet, und du kannst alle
// Marken entfernen.").

const desktopOnly = (testInfo: { project: { name: string } }) =>
  test.skip(testInfo.project.name !== 'desktop', 'reads files; runs once');

async function open(page: Page, path: string) {
  await page.goto(`${basePath()}${path}`);
  await page.evaluate(() => document.fonts.ready);
}

/** The built HTML of a route without scripts and styles (markup and comments kept). */
const builtHtml = (route: string) =>
  readFileSync(join('dist', route.slice(basePath().length), 'index.html'), 'utf8').replace(
    /<(script|style)[\s\S]*?<\/\1>/g,
    '',
  );

test('no built page carries the "entwurf" mark or a TODO', ({}, testInfo) => {
  desktopOnly(testInfo);
  const routes = discoverRoutes();
  expect(routes.length).toBeGreaterThan(100);
  const marked = routes.filter((route) => {
    const html = builtHtml(route);
    const text = html.replace(/<[^>]+>/g, ' ');
    return /draft-tag/.test(html) || /\bentwurf\b/i.test(text) || /TODO/.test(html);
  });
  expect(marked).toEqual([]);
});

// Superseded on the evening of 2026-12-23: the pot rule left the running text
// and is Valentin's hand note on both sheets, with his new words.
test('items 1 and 2: the pot rule is the hand note of pot and roaster', async ({ page }) => {
  await open(page, '');
  for (const kind of ['pot', 'roaster']) {
    const sheet = page.locator(`[data-tool-sheet="${kind}"]`);
    await expect(sheet.locator('.tool-wall__text p', { hasText: 'Für alle Laibe' })).toHaveCount(0);
    const note = sheet.locator('.tool-wall__note .margin-note__text');
    expect((await note.textContent())!.replace(/\s+/g, ' ').trim()).toBe(
      'für alle laibe nehme ich einen der beiden töpfe. auch die focaccia backe ich darin. die focaccia kannst du aber genauso in einer backform oder auf dem blech backen.',
    );
  }
});

test('items 6 and 7: no kicker and no scale at the tool wall', async ({ page }) => {
  await open(page, '');
  const wall = page.locator('#equipment');
  await expect(wall.locator('.tool-wall__head')).toHaveText('Equipment');
  const html = await wall.innerHTML();
  expect(html).not.toMatch(/ein maßstab|maßstab|px pro cm/i);
  // The rest of the title block stays.
  const labels = await wall
    .locator('[data-tool-sheet="pot"] .tool-wall__block dt')
    .allTextContents();
  expect(labels.map((label) => label.trim().split(/\s+/)[0])).toEqual([
    'teil',
    'maße',
    'stoff,',
    'ansicht',
  ]);
});

test('item 3: no link from the answers to the tool wall', async ({ page }) => {
  await open(page, '');
  await expect(page.locator('.home-lessons a[href$="#equipment"]')).toHaveCount(0);
  await expect(page.locator('.home-lessons')).not.toContainText('Alle Teile mit Maßen');
});

test('item 4: the bake mode strip has no mark', async ({ page }) => {
  await open(page, 'rezepte/br-01-weizenbrot/');
  await expect(page.locator('.bake-mode .draft-tag')).toHaveCount(0);
  await expect(page.locator('.bake-mode__leave')).toHaveText('zur seite');
});

test('item 5: the starter page source has no TODO comment', ({}, testInfo) => {
  desktopOnly(testInfo);
  const html = readFileSync('dist/starter/index.html', 'utf8');
  expect(html).not.toContain('TODO');
});
