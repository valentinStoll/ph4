import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import sharp from 'sharp';
import { test, expect } from './fixtures';
import { basePath, fileForPathname } from '../scripts/serve-dist.mjs';

// Without PH4_SITE the layout omits the origin (B-014): og:image is site-relative.
const SITE = process.env.PH4_SITE ? process.env.PH4_SITE.replace(/\/+$/, '') : '';
const recipeSlugs = readdirSync('dist/rezepte', { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map((entry) => entry.name);

/** Width and height from the PNG IHDR chunk. */
function pngSize(file: string) {
  const buffer = readFileSync(file);
  expect(buffer.subarray(1, 4).toString('latin1')).toBe('PNG');
  return { width: buffer.readUInt32BE(16), height: buffer.readUInt32BE(20) };
}

test.describe('generated images', () => {
  for (const slug of ['default', 'starter', 'mehl', ...recipeSlugs]) {
    test(`og/${slug}.jpg is a 1200x630 JPEG under 200 KB`, async ({}, testInfo) => {
      test.skip(testInfo.project.name !== 'desktop', 'file-only check, runs once');
      const file = `dist/og/${slug}.jpg`;
      const { format, width, height } = await sharp(file).metadata();
      expect({ format, width, height }).toEqual({ format: 'jpeg', width: 1200, height: 630 });
      // Messengers (WhatsApp and others) drop large previews (docs/technik-check.md S1).
      expect(statSync(file).size).toBeLessThan(200 * 1024);
    });
  }

  test('apple-touch-icon is 180 px, icon-512 is 512 px', ({}, testInfo) => {
    test.skip(testInfo.project.name !== 'desktop', 'file-only check, runs once');
    expect(pngSize('dist/apple-touch-icon.png')).toEqual({ width: 180, height: 180 });
    expect(pngSize('dist/icon-512.png')).toEqual({ width: 512, height: 512 });
  });

  test('favicon.ico holds 16, 32 and 48 px entries', ({}, testInfo) => {
    test.skip(testInfo.project.name !== 'desktop', 'file-only check, runs once');
    const ico = readFileSync('dist/favicon.ico');
    expect(ico.readUInt16LE(2)).toBe(1);
    const count = ico.readUInt16LE(4);
    const sizes = Array.from({ length: count }, (_, index) => ico[6 + 16 * index]);
    expect(sizes).toEqual([16, 32, 48]);
    // Every entry is a PNG.
    for (let index = 0; index < count; index++) {
      const offset = ico.readUInt32LE(6 + 16 * index + 12);
      expect(ico.subarray(offset + 1, offset + 4).toString('latin1')).toBe('PNG');
    }
  });

  test('favicon.svg is a valid square SVG with the font embedded', ({}, testInfo) => {
    test.skip(testInfo.project.name !== 'desktop', 'file-only check, runs once');
    const svg = readFileSync('dist/favicon.svg', 'utf8');
    expect(svg).toContain('<svg');
    expect(svg).toContain('viewBox="0 0 64 64"');
    expect(svg).toContain('data:font/woff2;base64,');
  });

  // Valentin, 2026-12-21: link previews show the new baked loaf; the favicon keeps the sprite.
  test('og card shows the baked loaf, the icon the stipple sprite', async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== 'desktop', 'source page check, runs once');
    for (const [path, selector, file] of [
      ['og/default/', '.og__loaf', /\/assets\/loaf-baked\.webp/],
      ['og/br-01-weizenbrot/', '.og__loaf', /\/assets\/loaf-baked\.webp/],
      ['og/icon/', '.icon__loaf', /\/assets\/stipple-sprite\.png/],
    ] as const) {
      await page.goto(`${basePath()}${path}`);
      const loaf = page.locator(selector);
      await expect(loaf, path).toHaveCSS('background-image', file);
      // The image loaded: it has its natural size.
      const loaded = await loaf.evaluate(async (element) => {
        const url = getComputedStyle(element).backgroundImage.slice(5, -2);
        const image = new Image();
        image.src = url;
        await image.decode();
        return [image.naturalWidth, image.naturalHeight];
      });
      expect(loaded[0], path).toBeGreaterThan(0);
    }
  });

  test('og source pages are noindex and out of the sitemap', ({}, testInfo) => {
    test.skip(testInfo.project.name !== 'desktop', 'file-only check, runs once');
    expect(readFileSync('dist/og/default/index.html', 'utf8')).toContain('name="robots"');
    expect(existsSync('dist/og/icon/index.html')).toBe(true);
    const sitemap = readdirSync('dist')
      .filter((name) => /^sitemap.*\.xml$/.test(name))
      .map((name) => readFileSync(`dist/${name}`, 'utf8'))
      .join('');
    expect(sitemap).not.toContain('/og/');
  });
});

test.describe('head tags resolve', () => {
  const pages = [
    { route: '', image: 'og/default.jpg' },
    { route: 'starter/', image: 'og/starter.jpg' },
    { route: 'mehl/', image: 'og/mehl.jpg' },
    ...recipeSlugs.map((slug) => ({ route: `rezepte/${slug}/`, image: `og/${slug}.jpg` })),
  ];
  for (const { route, image } of pages) {
    test(`${route || 'home'}: icons and og:image`, async ({ page }) => {
      await page.goto(`${basePath()}${route}`);
      await expect(page.locator('link[rel="canonical"]')).toHaveCount(SITE ? 1 : 0);
      await expect(page.locator('meta[property="og:url"]')).toHaveCount(SITE ? 1 : 0);
      await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
        'content',
        `${SITE}${basePath()}${image}`,
      );
      await expect(page.locator('meta[name="twitter:image"]')).toHaveAttribute(
        'content',
        `${SITE}${basePath()}${image}`,
      );
      const hrefs = await page
        .locator('link[rel="icon"], link[rel="apple-touch-icon"]')
        .evaluateAll((links) => links.map((link) => link.getAttribute('href') ?? ''));
      expect(hrefs).toHaveLength(3);
      for (const href of [...hrefs, `${basePath()}${image}`]) {
        // Resolve like the static host would (fetch/page.request bypass the route here).
        expect(fileForPathname(href)?.file, href).toBeTruthy();
      }
    });
  }
});
