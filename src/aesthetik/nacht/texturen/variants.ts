/**
 * Data of the night round page /aesthetik/nacht/texturen/: the texture tiles,
 * where they come from and the variants the page lays over the real pages.
 * Source, author and licence per tile in full: ./QUELLEN.md.
 */

/** File name of a tile in ./assets/ (without extension), made by ./make-textures.mjs. */
export type TileName =
  | 'wall-aggregate'
  | 'wall-panels'
  | 'wall-boards'
  | 'wall-plaster'
  | 'sheet-creased'
  | 'sheet-kraft'
  | 'sheet-flour'
  | 'sheet-linen'
  | 'ink-steel'
  | 'ink-flour-dust';

/** Surface of the site a tile can lie on. */
export type TextureTarget =
  /** The page ground (html), plain repeat. */
  | 'wall'
  /** The page ground, with the panel joints set on the page grid. */
  | 'wall-on-grid'
  /** Flat sheets: home sheets, flour cards, equipment sheet, PDF sheet. */
  | 'sheets'
  /** Sheets with the millimetre grid: parts lists, object tags. */
  | 'grid-sheets'
  /** The paper of the work-step drawings. */
  | 'drawings'
  /** Photo frames and photo placeholders. */
  | 'photos'
  /** Black heads of the lists and black captions of the drawings. */
  | 'heads'
  /** The black type plate of the starter page. */
  | 'plate';

export interface TextureLayer {
  target: TextureTarget;
  tile: TileName;
  /** Edge of one tile on the page, in CSS px. Ignored for `wall-on-grid`. */
  size: number;
  /** Mixes a little of the accent into the surface colour (blueprint paper). */
  blueprint?: boolean;
}

/** Real page the stage shows. */
export type StagePage = 'start' | 'rezept' | 'starter' | 'mehl';

export const STAGE_PAGES: { key: StagePage; label: string; path: string }[] = [
  { key: 'start', label: 'start', path: '/' },
  { key: 'rezept', label: 'weizenbrot', path: '/rezepte/br-01-weizenbrot/' },
  { key: 'starter', label: 'starter', path: '/starter/' },
  { key: 'mehl', label: 'mehl', path: '/mehl/' },
];

export interface TextureSource {
  /** Name of the asset at its library. */
  asset: string;
  library: 'ambientCG' | 'Poly Haven';
  /** Page of the asset. */
  url: string;
}

export const TILE_SOURCES: Record<TileName, TextureSource> = {
  'wall-aggregate': {
    asset: 'Concrete 037',
    library: 'ambientCG',
    url: 'https://ambientcg.com/a/Concrete037',
  },
  'wall-panels': {
    asset: 'Concrete Wall 008',
    library: 'Poly Haven',
    url: 'https://polyhaven.com/a/concrete_wall_008',
  },
  'wall-boards': {
    asset: 'Concrete 048',
    library: 'ambientCG',
    url: 'https://ambientcg.com/a/Concrete048',
  },
  'wall-plaster': {
    asset: 'Plaster 005',
    library: 'ambientCG',
    url: 'https://ambientcg.com/a/Plaster005',
  },
  'sheet-creased': {
    asset: 'Paper 003',
    library: 'ambientCG',
    url: 'https://ambientcg.com/a/Paper003',
  },
  'sheet-kraft': {
    asset: 'Paper 006',
    library: 'ambientCG',
    url: 'https://ambientcg.com/a/Paper006',
  },
  'sheet-flour': { asset: 'Flour', library: 'Poly Haven', url: 'https://polyhaven.com/a/flour' },
  'sheet-linen': {
    asset: 'Rough Linen',
    library: 'Poly Haven',
    url: 'https://polyhaven.com/a/rough_linen',
  },
  'ink-steel': {
    asset: 'Metal 009',
    library: 'ambientCG',
    url: 'https://ambientcg.com/a/Metal009',
  },
  'ink-flour-dust': {
    asset: 'Macro Flour',
    library: 'Poly Haven',
    url: 'https://polyhaven.com/a/macro_flour',
  },
};

/** How strong the author of the page finds a variant, after looking at the shots. */
export type Verdict = 'stark' | 'mittel' | 'schwach';

export interface TextureVariant {
  /** T-01 … for one texture, K-1 … for a combination. */
  id: string;
  kind: 'single' | 'combo';
  /** German name, as on the page. */
  name: string;
  layers: TextureLayer[];
  /** The real page that shows this variant best. */
  page: StagePage;
  /** Working texts (entwurf): what changes, why, what it costs to build. */
  what: string;
  why: string;
  cost: string;
  verdict: Verdict;
}

const WALL_AGGREGATE: TextureLayer = { target: 'wall', tile: 'wall-aggregate', size: 820 };
const WALL_PANELS: TextureLayer = { target: 'wall-on-grid', tile: 'wall-panels', size: 2400 };
const WALL_BOARDS: TextureLayer = { target: 'wall', tile: 'wall-boards', size: 1280 };
const STEEL_PLATE: TextureLayer = { target: 'plate', tile: 'ink-steel', size: 512 };
const STEEL_HEADS: TextureLayer = { target: 'heads', tile: 'ink-steel', size: 512 };

/** One tile on every kind of sheet. */
function onAllSheets(tile: TileName, size: number): TextureLayer[] {
  return [
    { target: 'sheets', tile, size },
    { target: 'grid-sheets', tile, size },
    { target: 'drawings', tile, size },
    { target: 'photos', tile, size },
  ];
}

export const VARIANTS: TextureVariant[] = [
  {
    id: 'T-01',
    kind: 'single',
    name: 'Beton mit Korn',
    layers: [WALL_AGGREGATE],
    page: 'start',
    what: 'Die Wand bekommt Zuschlag: Sand und kleine Steine, Beton aus der Nähe gesehen.',
    why: 'Der Beton von heute ist eine wolkige Fläche. Hier sieht man, woraus er gemacht ist. Der Farbton bleibt gleich.',
    cost: 'Klein. Eine Datei statt zwei, die zweite Schicht mit dem wandernden Licht fällt weg.',
    verdict: 'stark',
  },
  {
    id: 'T-02',
    kind: 'single',
    name: 'Sichtbeton mit Fugen',
    layers: [WALL_PANELS],
    page: 'start',
    what: 'Schaltafeln mit Fugen und Ankerlöchern. Die Fugen stehen auf dem Raster der Seite: eine in der Mitte, je eine an den Rändern des Satzspiegels. Am Handy läuft eine am linken Rand.',
    why: 'Das ist die Wand der Bauten, die die Leitlinie meint. Die Seite bekommt Maßstab und eine Ordnung im Hintergrund.',
    cost: 'Mittel. Eine Datei und etwas CSS für die Lage. Zu prüfen: Löcher und Fugen hinter Fließtext, sehr breite Bildschirme.',
    verdict: 'stark',
  },
  {
    id: 'T-03',
    kind: 'single',
    name: 'Brettschalung, fein',
    layers: [WALL_BOARDS],
    page: 'rezept',
    what: 'Feine senkrechte Spuren der Schalbretter.',
    why: 'Die Wand bekommt eine Richtung. Leiser als die Bretter aus der zweiten Echtheits-Runde (F2b).',
    cost: 'Klein. Eine Datei statt zwei.',
    verdict: 'mittel',
  },
  {
    id: 'T-04',
    kind: 'single',
    name: 'Putz, gespachtelt',
    layers: [{ target: 'wall', tile: 'wall-plaster', size: 1280 }],
    page: 'start',
    what: 'Die Züge der Kelle statt Wolken.',
    why: 'Handarbeit an der Wand. Es bleibt aber nah an heute, und Putz ist weniger Rohbau als Beton.',
    cost: 'Klein. Eine Datei statt zwei.',
    verdict: 'schwach',
  },
  {
    id: 'T-05',
    kind: 'single',
    name: 'Papier, geknittert',
    layers: onAllSheets('sheet-creased', 900),
    page: 'starter',
    what: 'Alle Blätter sind einmal zerknüllt und wieder glattgestrichen.',
    why: 'Benutztes Papier, wie Backpapier nach dem Backen. Auf großen Blättern kann es wie ein Fleck wirken.',
    cost: 'Klein. Eine sehr kleine Datei, eine Zeile CSS je Blatt.',
    verdict: 'schwach',
  },
  {
    id: 'T-06',
    kind: 'single',
    name: 'Tütenpapier',
    layers: onAllSheets('sheet-kraft', 512),
    page: 'mehl',
    what: 'Die Faser von Kraftpapier, in Grau. Die Farbe bleibt die des Blatts.',
    why: 'Das Papier der Mehltüte: ungestrichen, mit kleinen Einschlüssen. Die Blätter wirken wie Papier und nicht wie eine Farbfläche.',
    cost: 'Klein. Eine Datei, eine Zeile CSS je Blatt.',
    verdict: 'stark',
  },
  {
    id: 'T-07',
    kind: 'single',
    name: 'Mehl als Papier',
    layers: onAllSheets('sheet-flour', 640),
    page: 'starter',
    what: 'Eine glattgestrichene Mehlfläche liegt unter allen Blättern.',
    why: 'Das Material, um das es auf der Seite geht. Sehr leise und pudrig, ohne Richtung.',
    cost: 'Klein. Eine Datei, eine Zeile CSS je Blatt.',
    verdict: 'stark',
  },
  {
    id: 'T-08',
    kind: 'single',
    name: 'Leinen unter den Fotos',
    layers: [{ target: 'photos', tile: 'sheet-linen', size: 420 }],
    page: 'starter',
    what: 'Leinen nur dort, wo ein Foto liegt: am Rahmen, unter der Bildunterschrift und in den kleinen Platzhaltern.',
    why: 'Das Tuch aus dem Gärkorb. Ein Material mit Ort und Grund, nicht überall.',
    cost: 'Klein. Eine Datei, zwei Stellen im CSS.',
    verdict: 'mittel',
  },
  {
    id: 'T-09',
    kind: 'single',
    name: 'Stahl, gebürstet',
    layers: [STEEL_PLATE, STEEL_HEADS],
    page: 'starter',
    what: 'Das Typenschild und die schwarzen Köpfe der Listen sind gebürsteter Stahl.',
    why: 'Ein Typenschild ist aus Metall. Schwarz wird ein Material, wie in der zweiten Echtheits-Runde (F4), hier auf den kleinen Flächen.',
    cost: 'Klein. Eine Datei, drei Stellen im CSS. Der Kontrast der hellen Schrift bleibt bei mindestens 10 zu 1.',
    verdict: 'stark',
  },
  {
    id: 'T-10',
    kind: 'single',
    name: 'Mehlstaub auf Schwarz',
    layers: [
      { target: 'heads', tile: 'ink-flour-dust', size: 1024 },
      { target: 'plate', tile: 'ink-flour-dust', size: 1024 },
    ],
    page: 'rezept',
    what: 'Auf den schwarzen Flächen liegt feiner Mehlstaub. Er ist aus einem Foto von Mehl gewonnen, nicht gezeichnet.',
    why: 'Du wolltest Mehlstaub im Hintergrund sehen. Gleichmäßig verteilt wirkt er aber schnell wie ein Filter. Die gezeichnete Mehlspur (E7a) hat einen Ort, dieser Staub nicht.',
    cost: 'Klein. Eine kleine Datei.',
    verdict: 'schwach',
  },
  {
    id: 'K-1',
    kind: 'combo',
    name: 'Wand und Blatt',
    layers: [WALL_AGGREGATE, ...onAllSheets('sheet-flour', 640), STEEL_PLATE],
    page: 'starter',
    what: 'Beton mit Korn als Wand, Mehl als Papier, Stahl am Typenschild.',
    why: 'Drei Materialien, jedes an seinem Ort: Wand, Blatt, Schild. Die Seite bleibt, wie sie ist, nur stofflicher.',
    cost: 'Klein. Drei Dateien, zusammen etwa 180 kB. So viel wiegen heute die zwei Beton-Dateien.',
    verdict: 'stark',
  },
  {
    id: 'K-2',
    kind: 'combo',
    name: 'Rohbau',
    layers: [WALL_PANELS, ...onAllSheets('sheet-kraft', 512), STEEL_PLATE, STEEL_HEADS],
    page: 'start',
    what: 'Sichtbeton mit Fugen als Wand, Tütenpapier auf den Blättern, Stahl auf allem Schwarzen.',
    why: 'Die laute Fassung: Architektur an der Wand, Verpackung auf dem Blatt, Werkzeug im Schwarz.',
    cost: 'Mittel, wegen der Lage der Fugen.',
    verdict: 'stark',
  },
  {
    id: 'K-3',
    kind: 'combo',
    name: 'Backstube',
    layers: [
      WALL_BOARDS,
      { target: 'sheets', tile: 'sheet-flour', size: 640 },
      { target: 'grid-sheets', tile: 'sheet-flour', size: 640 },
      { target: 'drawings', tile: 'sheet-flour', size: 640 },
      { target: 'photos', tile: 'sheet-linen', size: 420 },
      { target: 'heads', tile: 'ink-flour-dust', size: 1024 },
      { target: 'plate', tile: 'ink-flour-dust', size: 1024 },
    ],
    page: 'rezept',
    what: 'Bretter an der Wand, Mehl als Papier, Leinen unter den Fotos, Mehlstaub auf Schwarz.',
    why: 'Die handwerkliche Fassung. Vier Materialien sind viel: Es zeigt, wo die Grenze liegt.',
    cost: 'Mittel. Vier Dateien, zusammen etwa 290 kB.',
    verdict: 'mittel',
  },
  {
    id: 'K-4',
    kind: 'combo',
    name: 'Zeichenfelder als Lichtpause',
    layers: [{ target: 'drawings', tile: 'sheet-kraft', size: 512, blueprint: true }],
    page: 'rezept',
    what: 'Nur das Papier der Arbeitsschritte ändert sich: Papierfaser und ein Hauch vom Blau der Seite. Die Linien bleiben schwarz.',
    why: 'Die Zeichnungen bekommen ihr eigenes Papier, das Papier der Lichtpause. Leiser als F8 aus der zweiten Echtheits-Runde.',
    cost: 'Klein. Eine Datei und eine Farbe aus den vorhandenen Tönen gemischt.',
    verdict: 'mittel',
  },
];

/** Every tile a variant uses, once, in the order of its layers. */
export function tilesOf(variant: TextureVariant): TileName[] {
  return [...new Set(variant.layers.map((layer) => layer.tile))];
}
