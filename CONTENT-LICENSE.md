# Content licence and third-party notices

**Kurz:** Der Code von pH4 steht unter der MIT-Lizenz (`LICENSE`). Texte, Fotos, Video, Zeichnungen und die Handschrift sind davon ausgenommen: alle Rechte vorbehalten.

**In short:** the code of pH4 is MIT licensed (`LICENSE`). Texts, photos, video, drawings and the handwriting are excluded: all rights reserved.

## Not covered by the MIT licence (all rights reserved)

© 2026 Valentin Stoll. These parts may not be copied, republished or reused without permission, wherever they are stored in this repository, including where they are written as code:

- **Texts**: all German texts of the site and the PDFs: recipes, notes, FAQ, flour and starter pages, captions, labels in drawings (for example `src/content/`, `src/lib/` and the page and component files that hold site text).
- **Photos and video**: `src/assets/photos/`, `public/photos/`, `public/media/` and any image made from them (for example the link preview images).
- **Drawings**: the bread, loaf, work-step, flour bag, grain, sieve, starter and other drawings and illustrations, including those written as SVG markup or drawing code in components (for example `src/components/StepDrawings.astro`, `src/components/OvenSpringLoaf.astro`, `src/components/StarterCardDrawing.astro`, `src/components/flour-page/`, `src/components/flour-finder/`) and their data files and renders (for example `public/assets/loaf-*`, including the flat loaf of the 404 page `public/assets/loaf-flat.webp`).
- **Handwriting**: the handwriting font `src/assets/fonts/leonie-handschrift-400.woff2` (made with Calligraphr from handwriting; Calligraphr leaves all rights with the creator) and every image of handwriting.

The code that renders, animates or lays out these parts is MIT licensed; the parts themselves are not.

## Textures from the design handoff

- **Textures on the site** (`public/assets/concrete-a.*`, `concrete-b.*`, `paper-fine.jpg`, `wear-fine.png`, `wear-coarse.png`, `dither-*.png`, `stipple-sprite.*`, `grade-sprite.jpg`, `public/pdf/concrete-print.jpg`): they came with the design handoff. Valentin, 2026-12-22: "Die heutigen Texturen stammen von einer Seite, deren Texturen man verwenden darf." So they may be used on this site. They are not covered by the MIT licence; the licence of that source applies. Valentin checked at the time that these textures may be used here; the name of the source site is not recorded.

## Textures on the site under CC0

Creative Commons CC0 1.0 Universal (https://creativecommons.org/publicdomain/zero/1.0/), no attribution required. Converted to grey tiles (`src/aesthetik/nacht/texturen/make-textures.mjs`); details per file in `src/aesthetik/nacht/texturen/QUELLEN.md`. The iron tile was made the same way by `src/aesthetik/echtheit-2/make-textures.mjs` (see `docs/aesthetik/echtheit-2.md`).

| File | Used for | Source | Author |
| --- | --- | --- | --- |
| `public/assets/textures/sheet-flour.*` | T-07, flour as paper under every sheet | Poly Haven "Flour", https://polyhaven.com/a/flour | Jenelle van Heerden |
| `public/assets/textures/ink-flour-dust.*` | T-10, flour dust on the black heads and the type plate | Poly Haven "Macro Flour", https://polyhaven.com/a/macro_flour | Jenelle van Heerden (photo), Dario Barresi (processing) |
| `public/assets/textures/sheet-kraft.*` | K-4, blueprint paper of the work-step drawings | ambientCG "Paper 006", https://ambientcg.com/a/Paper006 | ambientCG |
| `public/assets/textures/ink-iron.*` | F4a, cast iron as the surface of the black equipment plate | ambientCG "Metal 046 B", https://ambientcg.com/a/Metal046B | ambientCG |
| `public/assets/textures/sheet-iron-title.jpg`, `sheet-iron-head.jpg`, `sheet-iron-plate.jpg` | cast iron on the PDF sheet (title, head of the parts list, field "objekt"), cut from `ink-iron.*` with the flour dust of `ink-flour-dust.*` by `scripts/make-sheet-iron.mjs` | as `ink-iron.*` and `ink-flour-dust.*` | ambientCG; Jenelle van Heerden, Dario Barresi |

Licence pages, checked 2026-12-22: https://polyhaven.com/license and https://docs.ambientcg.com/license/.

## Third-party material (own licences)

### Fonts on the site

Served from this site, installed via `@fontsource` (npm). Licence texts in `licenses/`.

| Font | Licence | Text |
| --- | --- | --- |
| Big Shoulders Display | SIL Open Font License 1.1 | `licenses/font-big-shoulders-display-OFL-1.1.txt` |
| Big Shoulders Stencil Display | SIL Open Font License 1.1 | `licenses/font-big-shoulders-stencil-display-OFL-1.1.txt` |
| Martian Mono | SIL Open Font License 1.1 | `licenses/font-martian-mono-OFL-1.1.txt` |
| Schibsted Grotesk | SIL Open Font License 1.1 | `licenses/font-schibsted-grotesk-OFL-1.1.txt` |

### Fonts on the design test pages only (`src/aesthetik/`, not on the live site)

Some are copied into `src/aesthetik/` as `.woff2` files.

| Font | Licence | Text |
| --- | --- | --- |
| Big Shoulders Display, Martian Mono | SIL Open Font License 1.1 | see above |
| Caveat | SIL Open Font License 1.1 | `licenses/font-caveat-OFL-1.1.txt` |
| Covered By Your Grace | SIL Open Font License 1.1 | `licenses/font-covered-by-your-grace-OFL-1.1.txt` |
| Reenie Beanie | SIL Open Font License 1.1 | `licenses/font-reenie-beanie-OFL-1.1.txt` |
| Rock Salt | Apache License 2.0 | `licenses/font-rock-salt-Apache-2.0.txt` |

### Textures on the design test pages only (`src/aesthetik/`, not on the live site)

Creative Commons CC0 1.0 Universal (https://creativecommons.org/publicdomain/zero/1.0/), no attribution required. Converted to grey tiles; sources per file:

- `src/aesthetik/nacht/texturen/assets/`: ambientCG (https://ambientcg.com) and Poly Haven (https://polyhaven.com), see `src/aesthetik/nacht/texturen/QUELLEN.md`.
- `src/aesthetik/echtheit-2/assets/`: ambientCG, see `docs/aesthetik/echtheit-2.md`, section „Texturen: Quellen und Lizenzen“.

### npm packages

Build tools and libraries in `package.json` keep their own licences (see `node_modules/<package>/LICENSE` after `npm ci`).
