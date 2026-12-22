/**
 * Data of the test page /aesthetik/nacht/gusseisen/ (Valentin, 2026-12-22:
 * "Gusseisen (F4a): Und die anderen schwarzen Flächen? Auch kleinere,
 * vielleicht sogar bei den großen Überschriften, falls das geht. Ich würde
 * die Textur gerne öfter sehen. Mach dazu mal einen Plan.").
 *
 * The proposals, ranked, each with the style rules the page writes into the
 * real pages it shows in its frames, and the inventory of every black surface
 * of the site. Nothing of this is on the site. The iron and the dust are the
 * tiles the site already ships (src/styles/surfaces.css: --texture-ink-iron,
 * --texture-ink-flour-dust), so the framed pages resolve them themselves.
 */

/** Real page the stage shows. */
export type StagePage = 'start' | 'rezept' | 'starter' | 'mehl' | 'fehler';

export const STAGE_PAGES: { key: StagePage; label: string; path: string }[] = [
  { key: 'start', label: 'start', path: '/' },
  { key: 'rezept', label: 'weizenbrot', path: '/rezepte/br-01-weizenbrot/' },
  { key: 'starter', label: 'starter', path: '/starter/' },
  { key: 'mehl', label: 'mehl', path: '/mehl/' },
  { key: 'fehler', label: '404', path: '/nicht-da/' },
];

export type Verdict = 'empfohlen' | 'möglich' | 'eher nicht' | 'nein';

export interface Proposal {
  /** Stable id Valentin refers to. */
  id: string;
  name: string;
  verdict: Verdict;
  /** Page that shows it best, and the element the frame scrolls to. */
  page: StagePage;
  target: string;
  /** What changes. */
  what: string;
  /** Material or gimmick, judged at the real sizes. */
  judgement: string;
  /** Rules for the framed page; `dust` keeps the flour dust (T-10) on the iron. */
  css: (dust: boolean) => string;
}

const IRON = 'var(--texture-ink-iron)';
const DUST = 'var(--texture-ink-flour-dust)';
/**
 * Edge of the iron tile on small surfaces. The plate of the equipment shows
 * the 1280px tile 1:1; a head of 55px only cuts a blurred strip out of that.
 * At half the size the clouds are small enough to read in a narrow field and
 * the tile is sharp on double-density screens.
 */
const SMALL_TILE = 640;
/** A dark wash over the iron in the letters: the type stays black (on the wall about 7.0:1; ink has 7.5:1, the plain tile 6.3:1). */
const LETTER_WASH = 'linear-gradient(rgb(10 10 10 / 0.4), rgb(10 10 10 / 0.4))';

/** Iron as the black of a surface, with the flour dust of today on it or without. */
function ironSurface(selector: string, dust: boolean): string {
  const layers = dust
    ? `background-image: ${DUST}, ${IRON} !important;
  background-size: 1024px 1024px, ${SMALL_TILE}px ${SMALL_TILE}px !important;
  background-blend-mode: screen, normal !important;`
    : `background-image: ${IRON} !important;
  background-size: ${SMALL_TILE}px ${SMALL_TILE}px !important;
  background-blend-mode: normal !important;`;
  return `${selector} {
  ${layers}
}
@media (forced-colors: active), print {
  ${selector} { background-image: none !important; }
}`;
}

/**
 * Iron inside letters. Only on screens, only where the browser clips a
 * background to the glyphs, never in forced colours: everywhere else the
 * heading stays plain ink text, as today.
 */
function ironLetters(selector: string, tile: number): string {
  return `@media screen and (forced-colors: none) {
  @supports ((background-clip: text) or (-webkit-background-clip: text)) {
    ${selector} {
      background: ${LETTER_WASH}, ${IRON} 0 0 / ${tile}px ${tile}px var(--ink);
      -webkit-background-clip: text;
      background-clip: text;
      color: transparent;
    }
  }
}`;
}

const SECTION_HEADINGS =
  ':is(.section-heading, .home-starter__heading, .home-flour-block__heading, .home-recipes__heading, .tool-wall__heading, .home-lessons__heading, .home-about__heading, .flour-chapter__title) .reveal__sharp';

export const PROPOSALS: Proposal[] = [
  {
    id: 'G-1',
    name: 'Typenschild',
    verdict: 'empfohlen',
    page: 'starter',
    target: '.type-plate',
    what: 'Das schwarze Schild der Starter-Seite ist aus Gusseisen. Der Mehlstaub von heute liegt darauf.',
    judgement:
      'Material. Ein Typenschild ist ein gegossenes Schild, hier passt das Eisen am besten von allen Stellen. Am Handy ist das Schild 104 px breit, das Eisen bleibt als unruhiges Schwarz erkennbar. Schrift hell auf Eisen: mindestens 7 zu 1.',
    css: (dust) => ironSurface('.type-plate__face', dust),
  },
  {
    id: 'G-2',
    name: 'pH4 auf der Startseite',
    verdict: 'empfohlen',
    page: 'start',
    target: '.home-wordmark',
    what: 'Die große Wortmarke ist aus Eisen gegossen. Die feinen weißen Abriebspuren und die leichte Prägung bleiben.',
    judgement:
      'Material. Die Balken der Buchstaben sind am Laptop rund 95 px breit, am Handy rund 38 px. Darin sieht man die Wolken des Eisens. Das Eisen ist hier um 40 % abgedunkelt, damit das Schwarz schwarz bleibt. Ohne das wirkt die Marke grau.',
    css: () => `@media screen and (forced-colors: none) {
  @supports ((background-clip: text) or (-webkit-background-clip: text)) {
    .home .home-wordmark .reveal__sharp {
      background-image: var(--texture-wear-fine), ${LETTER_WASH}, ${IRON} !important;
      background-size: 256px 256px, auto, 1280px 1280px !important;
    }
  }
}`,
  },
  {
    id: 'G-3',
    name: 'Kacheln 01 bis 03 der Mehl-Seite',
    verdict: 'empfohlen',
    page: 'mehl',
    target: '.flour-page__index',
    what: 'Die drei schwarzen Kacheln im Kopf der Mehl-Seite sind aus Eisen. Jede zeigt einen anderen Ausschnitt.',
    judgement:
      'Material. 212 × 101 px am Laptop, 354 × 48 px am Handy. Die Kacheln sind die einzige schwarze Fläche der Mehl-Seite und wirken danach wie drei Platten. Wichtig: verschiedene Ausschnitte, sonst sieht man dreimal dieselbe Wolke.',
    css: () => `${ironSurface('.flour-page__index a', false)}
.flour-page__index li:nth-child(2) a { background-position: -230px -310px !important; }
.flour-page__index li:nth-child(3) a { background-position: -410px -150px !important; }`,
  },
  {
    id: 'G-4',
    name: 'Schwarze Köpfe und Etiketten',
    verdict: 'empfohlen',
    page: 'rezept',
    target: '.parts-list__head',
    what: 'Kopf der Stückliste, Kopf von Fütterung und Merkhilfe, die schwarzen Etiketten unter den Schrittzeichnungen und der Kopf im Backmodus: Eisen, der Mehlstaub von heute liegt darauf.',
    judgement:
      'Material, aber leise. 55 px hoch am Laptop, 44 bis 46 px am Handy. Man sieht kein Gusseisen, man sieht ein Schwarz, das nicht mehr glatt ist. Zusammen mit dem Staub ist das stimmig: Mehl auf dem Topf. Die Etiketten zeigen abwechselnd drei Ausschnitte.',
    css: (dust) => `${ironSurface(
      ':is(.parts-list__head, .step-graphic__caption, .bake-mode__uses caption)',
      dust,
    )}
:nth-child(2n) > .step-graphic .step-graphic__caption { background-position: ${dust ? '0 0, ' : ''}-190px -270px !important; }
:nth-child(3n) > .step-graphic .step-graphic__caption { background-position: ${dust ? '0 0, ' : ''}-430px -90px !important; }`,
  },
  {
    id: 'G-5',
    name: 'Schwarze Bedienflächen',
    verdict: 'möglich',
    page: 'rezept',
    target: '.lessons-link',
    what: 'Am Handy die feste Leiste „Stückliste“ am unteren Rand und der Kopf des aufgezogenen Blatts, im Backmodus der Knopf „weiter“, dazu das schwarze Feld mit dem Fragezeichen vor „Noch Fragen?“.',
    judgement:
      'Halb Material. Die Leiste am Handy (390 × 58 px) ist die größte schwarze Fläche der Rezeptseite am Handy, dort trägt das Eisen. Das Feld mit dem Fragezeichen (54 × 54 px) wirkt im schwarzen Rahmen eher grau als gegossen. Wenn, dann nur Leiste, Blattkopf und „weiter“.',
    css: () =>
      ironSurface(
        ':is(.parts-bar, .parts-sheet__close, .bake-mode__next, .lessons-link__mark)',
        false,
      ),
  },
  {
    id: 'G-6',
    name: 'Seitentitel',
    verdict: 'eher nicht',
    page: 'starter',
    target: '.page-hero__name',
    what: 'Die Titel der Seiten (Starter, Mehl, Rezeptname) und die 404 haben das abgedunkelte Eisen in den Buchstaben.',
    judgement:
      'Am Laptop (120 px Schrift, Balken rund 25 px) sieht man es auf den zweiten Blick: ein fleckiges Schwarz, eher abgenutzter Druck als Guss. Am Handy (62 px) sieht man nichts. Der Titel verliert etwas Härte und gewinnt wenig. Gleich daneben steht das Typenschild, das das Eisen viel besser trägt.',
    css: () => ironLetters(':is(.page-hero__name .reveal__sharp, .not-found__code)', SMALL_TILE),
  },
  {
    id: 'G-7',
    name: 'Überschriften der Abschnitte',
    verdict: 'nein',
    page: 'start',
    target: '.home-starter__heading',
    what: 'Alle Abschnittsüberschriften (72 bis 150 px am Laptop, 44 bis 64 px am Handy) mit Eisen in den Buchstaben.',
    judgement:
      'Spielerei. Die Balken sind 12 bis 30 px breit, darin bleibt vom Eisen nur ein Flimmern. Die Überschrift wirkt blasser und schmutzig, nicht gegossen. Überschriften sind Druck auf der Wand, kein Gegenstand.',
    css: () => ironLetters(SECTION_HEADINGS, SMALL_TILE),
  },
  {
    id: 'G-8',
    name: 'Kühlschrank im Zeitplan',
    verdict: 'nein',
    page: 'rezept',
    target: '.schedule',
    what: 'Der schwarze Abschnitt „Kühlschrank“ im Beispiel-Zeitplan samt Feld in der Legende.',
    judgement:
      'Kein Gewinn. Der Abschnitt ist schon gepunktet, das Eisen geht darunter verloren und macht das Schwarz nur trüber. Der Zeitplan ist ein Diagramm: Seine Füllungen sind Zeichen, kein Material. Und wenn Eisen, dann wäre es der Ofen, nicht der Kühlschrank.',
    css: () =>
      ironSurface(
        ':is(.schedule__fill--fridge, .sh__segment.schedule__fill--fridge .schedule__chip)',
        false,
      ),
  },
];

/** The proposals I would build in. */
export const RECOMMENDED = PROPOSALS.filter((proposal) => proposal.verdict === 'empfohlen').map(
  (proposal) => proposal.id,
);

/** Style sheet for a framed page: the chosen proposals, in their order. */
export function ironStyleSheet(ids: string[], dust: boolean): string {
  return PROPOSALS.filter((proposal) => ids.includes(proposal.id))
    .map((proposal) => `/* ${proposal.id} */\n${proposal.css(dust)}`)
    .join('\n');
}

export interface InventoryRow {
  surface: string;
  where: string;
  /** Size at 1512 px and at 390 px. */
  desktop: string;
  phone: string;
  /** What sits on it. */
  carries: string;
  today: string;
  /** Proposal id, or the reason it stays. */
  plan: string;
}

/** Every black surface of the site, measured in the build at 1512 × 860 and 390 × 844. */
export const INVENTORY: InventoryRow[] = [
  {
    surface: 'Platte hinter dem Equipment',
    where: 'Start',
    desktop: '1280 × 255',
    phone: '390 × 397',
    carries: 'Namen der Werkzeuge, Auswahl',
    today: 'Gusseisen (F4a)',
    plan: 'bleibt',
  },
  {
    surface: 'Wortmarke pH4',
    where: 'Start',
    desktop: '910 × 510, Schrift 621',
    phone: '360 × 202, Schrift 246',
    carries: 'Abrieb, leichte Prägung, der Laib davor',
    today: 'Tinte mit weißen Abriebspuren',
    plan: 'G-2',
  },
  {
    surface: 'Typenschild',
    where: 'Starter',
    desktop: '316 × 224',
    phone: '104 × 74',
    carries: 'helle Schrift, Rahmen, Nieten',
    today: 'Mehlstaub (T-10)',
    plan: 'G-1',
  },
  {
    surface: 'Kacheln 01 bis 03',
    where: 'Mehl',
    desktop: '3 × 212 × 101',
    phone: '3 × 354 × 48',
    carries: 'Schablonenziffer, Kapitelname',
    today: 'Tinte',
    plan: 'G-3',
  },
  {
    surface: 'Kopf der Stückliste, Fütterung, Merkhilfe',
    where: 'Rezepte, Starter',
    desktop: '404 × 55, Starter 812 × 54',
    phone: '350 × 44',
    carries: 'Titel, Menge, Mehlspur',
    today: 'Mehlstaub (T-10)',
    plan: 'G-4',
  },
  {
    surface: 'Etikett unter jeder Schrittzeichnung',
    where: 'Rezepte, Starter',
    desktop: '192 × 66',
    phone: '167 × 46',
    carries: 'Handgriff, ein Satz',
    today: 'Mehlstaub (T-10)',
    plan: 'G-4',
  },
  {
    surface: 'Kopf „wird gebraucht“',
    where: 'Backmodus',
    desktop: 'nur im Backmodus',
    phone: 'nur im Backmodus',
    carries: 'ein Wort',
    today: 'Tinte',
    plan: 'G-4',
  },
  {
    surface: 'Leiste „Stückliste“ und Kopf des Blatts',
    where: 'Rezepte, nur Handy',
    desktop: 'gibt es nicht',
    phone: '390 × 58',
    carries: 'Titel, Zahl der Zutaten',
    today: 'Tinte',
    plan: 'G-5',
  },
  {
    surface: 'Knopf „weiter“',
    where: 'Backmodus',
    desktop: 'nur im Backmodus',
    phone: 'nur im Backmodus',
    carries: 'ein Wort',
    today: 'Tinte',
    plan: 'G-5',
  },
  {
    surface: 'Feld mit dem Fragezeichen',
    where: 'Rezepte, Starter',
    desktop: '54 × 54',
    phone: '48 × 50',
    carries: 'ein Zeichen',
    today: 'Tinte',
    plan: 'G-5',
  },
  {
    surface: 'Seitentitel, 404',
    where: 'Starter, Mehl, Rezepte, 404',
    desktop: 'Schrift 120, 404: 172',
    phone: 'Schrift 62, 404: 96',
    carries: 'sind selbst die Schrift',
    today: 'Tinte',
    plan: 'G-6',
  },
  {
    surface: 'Überschriften der Abschnitte',
    where: 'alle Seiten',
    desktop: 'Schrift 72 bis 150',
    phone: 'Schrift 44 bis 64',
    carries: 'sind selbst die Schrift',
    today: 'Tinte',
    plan: 'G-7',
  },
  {
    surface: 'Abschnitt „Kühlschrank“ im Zeitplan',
    where: 'Rezepte',
    desktop: '401 × 46',
    phone: '40 × 257',
    carries: 'Punkte, Schild 94 × 33',
    today: 'Tinte, gepunktet',
    plan: 'G-8',
  },
  {
    surface: 'Rezeptnamen in der Liste',
    where: 'Start',
    desktop: 'Schrift 136',
    phone: 'Schrift 47 bis 52',
    carries: 'werden unter dem Zeiger blau',
    today: 'Tinte',
    plan: 'bleibt: Eisen in der Schrift nähme ihnen den Farbwechsel',
  },
  {
    surface:
      'Kleines: Schrittnummer, Marken der Fragen, Nagel und Rahmen des Anhängers, Striche der Skalen',
    where: 'alle Seiten',
    desktop: '33 × 19 und kleiner',
    phone: '33 × 19 und kleiner',
    carries: 'eine Zahl oder nichts',
    today: 'Tinte',
    plan: 'bleibt: unter 40 px sieht man keine Textur, das ist Druck',
  },
  {
    surface: 'Zustände: Etikett und Pfeil unter dem Zeiger, markierter Text',
    where: 'alle Seiten',
    desktop: 'klein',
    phone: 'klein',
    carries: 'Schrift',
    today: 'Tinte',
    plan: 'bleibt: ein Zustand ist kein Gegenstand',
  },
  {
    surface: 'PDF-Blätter',
    where: 'Rezept zum Mitnehmen',
    desktop: 'A4',
    phone: 'A4',
    carries: 'Köpfe, Etiketten',
    today: 'Tinte',
    plan: 'bleibt: Eisen kostet im Druck nur Toner',
  },
];

/** Without a black surface: nothing to do there. */
export const NO_BLACK =
  'Fuß, Menü, Impressum, Datenschutz und die 404-Seite haben keine schwarze Fläche. Sie sind Papier.';
