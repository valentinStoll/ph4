/**
 * Brings one real page, shown in a frame of test page
 * /aesthetik/nacht/gesamtbild/ (same origin), to one of three versions:
 * today, "vor dem livegang" (band a of the plan) or "nächste fassung".
 *
 * Nothing is drawn here. The version is put together from what the other
 * night pages already inject into framed pages: the levers of
 * ../zwanzig-prozent/, the textures of ../texturen/ and the details of
 * ../details/. The site itself is untouched.
 */
import {
  DETAIL_BUILDERS,
  FRAME_CSS,
  type BuiltDetail,
  type DetailOptions,
} from '../details/frameDetails';
import { textureStyleSheet, type TileUrls } from '../texturen/textureCss';
import type { TextureLayer, TileName } from '../texturen/variants';
import { applyLevers, type FrameConfig } from '../zwanzig-prozent/frameLevers';
import type { LeverId } from '../zwanzig-prozent/levers';

export type VersionKey = 'heute' | 'a' | 'next';

/** What one version lays over the page of today. */
export interface VersionParts {
  levers: LeverId[];
  /** Ids of ../details/ ("01" to "12"). */
  details: string[];
  textures: TextureLayer[];
}

export interface ComposeConfig {
  frame: FrameConfig;
  tiles: Record<TileName, TileUrls>;
  detailOptions: DetailOptions;
  versions: Record<VersionKey, VersionParts>;
}

const TEXTURE_STYLE_ID = 'nacht-gesamtbild-textures';
const DETAIL_STYLE_ID = 'nacht-gesamtbild-details';
/** Attribute of the framed <html> that lists the details in use, e.g. "03 07". */
const DETAIL_FLAGS = 'data-gb-n9';

/**
 * The style sheet of ../details/ switches each rule on one id in `data-n9`,
 * because its page shows one detail per frame. Here several stand together,
 * so the same rules listen to a list of ids instead.
 */
const DETAIL_CSS = FRAME_CSS.replace(/html\[data-n9='(\d\d)'\]/g, `html[${DETAIL_FLAGS}~='$1']`);

/**
 * Where two proposals meet: with the title block at the foot (Z-05) the pH
 * scale (N9-03) stands on its upper edge, as both write-ups propose.
 */
const GLUE_CSS = `
.zp-foot { position: relative; }
.zp-foot > .n9-ph { inset: auto 0 100% 0; }
.zp-foot > .n9-ph .n9-ph__tick { top: auto; bottom: 0; }
html { scrollbar-width: none; }
html::-webkit-scrollbar { display: none; }
`;

/** Details built into each framed document, to be taken away before the next version. */
const builtDetails = new WeakMap<Document, BuiltDetail[]>();

function styleElement(framed: Document, id: string): HTMLStyleElement {
  let style = framed.getElementById(id) as HTMLStyleElement | null;
  if (!style) {
    style = framed.createElement('style');
    style.id = id;
    framed.head.append(style);
  }
  return style;
}

function clearDetails(framed: Document) {
  for (const built of builtDetails.get(framed) ?? []) {
    // A page change inside the frame may have dropped what a detail had built.
    try {
      built.cleanup();
    } catch {
      /* nothing left to take away */
    }
  }
  builtDetails.delete(framed);
  framed.documentElement.removeAttribute(DETAIL_FLAGS);
}

function buildDetails(framed: Document, ids: string[], options: DetailOptions) {
  const built: BuiltDetail[] = [];
  const shown: string[] = [];
  for (const id of ids) {
    const detail = DETAIL_BUILDERS[id]?.(framed, options);
    if (!detail) continue;
    built.push(detail);
    // A detail without a place on this page (no type plate, no parts list) builds nothing.
    if (detail.target) shown.push(id);
  }
  builtDetails.set(framed, built);
  // Each builder notes its own id in `data-n9` and the last one wins; the list is ours.
  delete framed.documentElement.dataset.n9;
  // N9-07 selects a line to show its colours; here the reader selects.
  framed.getSelection()?.removeAllRanges();
  if (shown.length > 0) framed.documentElement.setAttribute(DETAIL_FLAGS, shown.join(' '));
}

/**
 * Brings a framed page to a version. Safe to call again and again; with
 * `heute` the page is as the site serves it (only the switch panel of the
 * aesthetics build is hidden, it is no part of the site).
 */
export function composeVersion(framed: Document, version: VersionKey, config: ComposeConfig) {
  if (!framed.head || !framed.body) return;
  const parts = config.versions[version];

  clearDetails(framed);
  styleElement(framed, TEXTURE_STYLE_ID).textContent = textureStyleSheet(
    parts.textures,
    config.tiles,
  );
  styleElement(framed, DETAIL_STYLE_ID).textContent = DETAIL_CSS + GLUE_CSS;
  applyLevers(framed, new Set(parts.levers), config.frame);
  buildDetails(framed, parts.details, config.detailOptions);

  const titleBlock = framed.querySelector('.zp-foot');
  const scale = framed.querySelector('.n9-ph');
  if (titleBlock && scale) titleBlock.append(scale);
}
