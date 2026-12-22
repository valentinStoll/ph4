/**
 * Builds the style sheet the texture test page injects into the real pages
 * it shows in its frames. Nothing of this is on the site: the rules only live
 * in a <style> element the test page adds to the framed document.
 */
import type { TextureLayer, TextureTarget, TileName } from './variants';

/** AVIF and WebP address of one tile. */
export interface TileUrls {
  avif: string;
  webp: string;
}

const SHEET_SELECTORS: Record<
  Exclude<TextureTarget, 'wall' | 'wall-on-grid' | 'grid-sheets'>,
  string
> = {
  sheets: '.home-sheet, .menu-card, .equipment-sheet, .recipe-pdf__sheet',
  drawings: '.step-graphic__frame, .step-carousel__box',
  // Framed photos with their caption, and the placeholders that have a ground of their own.
  photos:
    '.detail-photo:not(:has(> .photo-placeholder)), .detail-photo:not(:has(> .photo-placeholder)) .detail-photo__caption, .photo-placeholder:not(.recipe-hero__photo *, .detail-photo > *)',
  heads: '.parts-list__head, .step-graphic__caption',
  plate: '.type-plate__face',
};

const GRID_SHEET_SELECTOR = '.mm-paper, .object-tag__face, .object-tag__cut';

/**
 * Where the first vertical joint of the panel tile sits, as a share of the
 * tile width (measured in the map: x = 33 of 2048 px). The tile holds four
 * panels side by side and two above each other.
 */
const PANEL_JOINT = 0.0161;

function imageSet(urls: TileUrls): string {
  return `image-set(url("${urls.avif}") type("image/avif"), url("${urls.webp}") type("image/webp"))`;
}

function wallRules(image: string, size: number): string {
  // The second, drifting concrete layer of the site is switched off: one real
  // surface, not two blended ones.
  return `html { background-image: ${image} !important; background-size: ${size}px ${size}px !important; }
body::before { display: none !important; }`;
}

/**
 * Panel joints on the page grid. One panel is half the text column wide, so
 * a joint stands in the middle of the page and one on each edge of the
 * column. On phones one panel is wider than the screen; a joint runs down
 * the left page margin.
 */
function wallOnGridRules(image: string): string {
  return `html {
  --tex-panel-tile: calc(2 * (min(var(--page-max), 100vw) - 2 * var(--page-margin)));
  background-image: ${image} !important;
  background-size: var(--tex-panel-tile) var(--tex-panel-tile) !important;
  background-position: calc(50% + var(--tex-panel-tile) * ${0.5 - PANEL_JOINT}) 0 !important;
}
@media (max-width: 767px), (pointer: coarse) and (max-height: 500px) {
  html {
    --tex-panel-tile: 1800px;
    background-position: calc(var(--page-margin) - var(--tex-panel-tile) * ${PANEL_JOINT}) 0 !important;
  }
}
body::before { display: none !important; }`;
}

/** The millimetre grid of the site (base.css, .mm-paper) over a new paper tile. */
function gridSheetRules(image: string, size: number): string {
  const line = (alpha: number, step: number, vertical: boolean) =>
    `linear-gradient(${vertical ? '90deg, ' : ''}rgba(255, 255, 255, ${alpha}) 1px, transparent 1px) 0 0 / ${step}px ${step}px`;
  return `${GRID_SHEET_SELECTOR} {
  background: ${line(0.6, 8, false)}, ${line(0.6, 8, true)}, ${line(0.95, 40, false)}, ${line(0.95, 40, true)},
    linear-gradient(rgba(255, 255, 255, 0.45), rgba(255, 255, 255, 0.45)),
    ${image} 0 0 / ${size}px ${size}px var(--sheet) !important;
  background-blend-mode: normal, normal, normal, normal, normal, multiply !important;
}`;
}

function layerRules(layer: TextureLayer, urls: TileUrls): string {
  const image = imageSet(urls);
  if (layer.target === 'wall') return wallRules(image, layer.size);
  if (layer.target === 'wall-on-grid') return wallOnGridRules(image);
  if (layer.target === 'grid-sheets') return gridSheetRules(image, layer.size);
  const onInk = layer.target === 'heads' || layer.target === 'plate';
  // The paper of a drawing is the sheet colour, here set on the field itself:
  // some fields are transparent and take it from the box around them.
  let colour = '';
  if (layer.target === 'drawings') {
    const paper = layer.blueprint
      ? 'color-mix(in srgb, var(--accent) 9%, var(--sheet))'
      : 'var(--sheet)';
    colour = ` background-color: ${paper} !important;`;
  }
  return `:is(${SHEET_SELECTORS[layer.target]}) { background-image: ${image} !important; background-size: ${layer.size}px ${layer.size}px !important; background-blend-mode: ${onInk ? 'screen' : 'multiply'} !important;${colour} }`;
}

/** Rules for every framed page, whatever the variant: the aesthetics panel is not part of the site. */
const FRAME_RULES = '.aesthetik-panel { display: none !important; }';

/** The whole style sheet for one variant; no layers gives the site as it is today. */
export function textureStyleSheet(
  layers: TextureLayer[],
  tileUrls: Record<TileName, TileUrls>,
): string {
  return [FRAME_RULES, ...layers.map((layer) => layerRules(layer, tileUrls[layer.tile]))].join(
    '\n',
  );
}
