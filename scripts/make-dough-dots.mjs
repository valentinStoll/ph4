/**
 * Writes public/assets/dough-dots.svg, the dot field "Teig" of
 * src/lib/doughDots.ts as a standalone SVG (the mask of the dough and the
 * fridge in the schedule bar). Node runs the TypeScript file directly (type
 * stripping). Run after changing the field:
 *   node scripts/make-dough-dots.mjs
 * tests/echtheit.spec.ts checks that the file matches the field.
 */
import { writeFile } from 'node:fs/promises';
import { doughDotsSvg } from '../src/lib/doughDots.ts';

const svg = doughDotsSvg();
await writeFile(new URL('../public/assets/dough-dots.svg', import.meta.url), svg);
console.log(`dough-dots.svg: ${svg.length} bytes`);
