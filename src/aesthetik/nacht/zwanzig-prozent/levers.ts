/**
 * Data of the night round page /aesthetik/nacht/zwanzig-prozent/ (N3,
 * "20 % besser"): eight site-wide levers, in the order of effect per effort.
 * The rules behind each id: ./leverStyles and ./frameLevers. All texts are
 * working texts ("entwurf").
 */

/** Switch of one lever in a framed page. Z-04 has two versions; they exclude each other. */
export type LeverId =
  'Z-01' | 'Z-02' | 'Z-03' | 'Z-04a' | 'Z-04b' | 'Z-05' | 'Z-06' | 'Z-07' | 'Z-08';

/** Real page the stage shows. */
export type StagePage = 'start' | 'rezept' | 'starter' | 'mehl';

export const STAGE_PAGES: { key: StagePage; label: string; path: string }[] = [
  { key: 'start', label: 'start', path: '/' },
  { key: 'rezept', label: 'weizenbrot', path: '/rezepte/br-01-weizenbrot/' },
  { key: 'starter', label: 'starter', path: '/starter/' },
  { key: 'mehl', label: 'mehl', path: '/mehl/' },
];

/** How the stage shows the page: two laptop frames scaled down, two phone frames, or one frame. */
export type StageMode = 'laptop' | 'handy' | 'voll';

export interface LeverSwitch {
  id: LeverId;
  /** Short label of the chip in the stage. */
  chip: string;
}

export interface Lever {
  /** Id Valentin refers to, e.g. "Z-04". */
  id: string;
  name: string;
  /** One or two switches; two are versions a and b. */
  switches: LeverSwitch[];
  /** Where the stage goes when the card's button is pressed. */
  show: {
    lever: LeverId;
    page: StagePage;
    mode: StageMode;
    /** Selector in the framed page to scroll to, or "end" for the foot. */
    target: string;
    guide?: boolean;
  };
  /** Pages the lever changes. */
  where: string;
  before: string;
  after: string;
  why: string;
  cost: string;
  /** 1 to 3 each. */
  effect: 1 | 2 | 3;
  effort: 1 | 2 | 3;
}

export const LEVERS: Lever[] = [
  {
    id: 'Z-01',
    name: 'Plakatgröße',
    switches: [{ id: 'Z-01', chip: 'z-01 plakatgröße' }],
    show: { lever: 'Z-01', page: 'rezept', mode: 'laptop', target: '.recipe-toggles' },
    where: 'Rezepte, Starter, Startseite, am Handy alle Seiten',
    before:
      'Die Überschrift eines Abschnitts ist je nach Seite 40, 56 oder 72 px groß. „Dann das Mehl“ und „Rezepte“ stehen mit 40 px unter „Erst der Starter“ mit 120 px. Am Handy sind fast alle 34 px groß.',
    after:
      'Eine Größe für jeden Abschnitt: 72 px am Laptop, 44 px am Handy. Nur der Starter-Titel der Startseite bleibt größer.',
    why: 'Die Plakatschrift hat dir beim Monolith gefallen, auch auf der Rezeptseite. Hier kommt sie ohne die schwarzen Blöcke. Rezept und Starter bekommen dieselbe Wucht wie die Mehl-Seite.',
    cost: 'Zwei Werte in tokens.css und drei Stellen mit eigener Größe. Etwa eine Stunde, dazu neue Vergleichsbilder.',
    effect: 3,
    effort: 1,
  },
  {
    id: 'Z-02',
    name: 'Luft am Handy',
    switches: [{ id: 'Z-02', chip: 'z-02 luft am handy' }],
    show: { lever: 'Z-02', page: 'start', mode: 'handy', target: '.home-flour-block' },
    where: 'alle Seiten, nur am Handy',
    before:
      'Am Laptop liegen 120 px zwischen zwei Abschnitten, am Handy 30 px. Dort stößt ein Abschnitt fast an den nächsten. Der Text eines Arbeitsschritts ist 16 px groß.',
    after:
      '64 px zwischen den Abschnitten, 80 px vor dem Fuß. Der Text der Arbeitsschritte wächst auf 17 px.',
    why: 'Am Handy wird gebacken. Mit mehr Luft sind die Teile so klar getrennt wie am Laptop, und der Schritt ist aus Armlänge lesbar. Die Startseite wird dadurch 3 % länger, das Weizenbrot 2 %.',
    cost: 'Zwei Werte in tokens.css und eine Zeile im Arbeitsplan. Eine halbe Stunde, dazu neue Vergleichsbilder fürs Handy.',
    effect: 3,
    effort: 1,
  },
  {
    id: 'Z-03',
    name: 'Umbruch',
    switches: [{ id: 'Z-03', chip: 'z-03 umbruch' }],
    show: { lever: 'Z-03', page: 'rezept', mode: 'laptop', target: '.work-plan' },
    where: 'alle Seiten',
    before:
      'Viele Absätze enden auf ein einzelnes Wort in der letzten Zeile. Im Arbeitsplan des Weizenbrots sind das „füttern.“, „ist.“ und „dazu.“ direkt untereinander. Auf sechs Seiten habe ich am Laptop 47 solche Zeilen gezählt, am Handy 49.',
    after:
      'Der Browser gleicht die Zeilen eines Absatzes aus. Überschriften, Fragen und der Vorspann laufen in gleich langen Zeilen. Zwischen Zahl und Einheit steht ein festes Leerzeichen, „250 °C“ wird nie getrennt. Es bleiben 17 und 14 Zeilen, fast alle davon sind eine Marke „entwurf“ am Absatzende.',
    why: 'Das ist die Arbeit eines Setzers, und man sieht sie in jedem Absatz. Der Text wirkt ruhiger, ohne dass sich ein Wort ändert.',
    cost: 'Vier Zeilen CSS und ein kleiner Helfer für das Leerzeichen beim Bauen. Eine Stunde. Browser, die das nicht können, zeigen den Stand von heute.',
    effect: 2,
    effort: 1,
  },
  {
    id: 'Z-04',
    name: 'Linien aus Tinte',
    switches: [
      { id: 'Z-04a', chip: 'z-04a linien' },
      { id: 'Z-04b', chip: 'z-04b linien, eckig' },
    ],
    show: { lever: 'Z-04b', page: 'mehl', mode: 'laptop', target: '.flour-chapter__sheet' },
    where: 'Rezepte, Starter, Mehl, Fragen der Startseite',
    before:
      'Die Seite hat sechs Arten von Linie: Tinte in 2 px und in 1 px, zwei durchscheinende Grautöne, Betongrau und gepunktetes Grau. Die Fragen haben am Laptop 2 px, am Handy 1 px.',
    after:
      'a: Jede Linie ist Tinte. 2 px, wo ein Teil beginnt oder etwas gerahmt ist. 1 px zwischen Zeilen. Gestrichelt heißt weiter „kommt noch“. b: wie a, und die Karten der Mehl-Seite und das Mühlenvideo verlieren die runden Ecken.',
    why: 'Graue Linien liegen zwischen Beton und Tinte, genau dort, wo die Seite flach wirkt. Mit Tinte werden Stückliste und Arbeitsplan zu harten Tabellen, und die Mehl-Seite spricht die Sprache der anderen Seiten.',
    cost: 'Zwei Farbwerte in tokens.css und vier Regeln. Eine Stunde. Version b nimmt die runden Karten aus Runde 7 zurück, deshalb ist sie eine eigene Frage.',
    effect: 2,
    effort: 1,
  },
  {
    id: 'Z-05',
    name: 'Schriftfeld am Fuß',
    switches: [{ id: 'Z-05', chip: 'z-05 schriftfeld am fuß' }],
    show: { lever: 'Z-05', page: 'rezept', mode: 'laptop', target: 'end' },
    where: 'alle Seiten',
    before: 'Jede Seite endet mit einer Linie, dem kleinen Logo und zwei Links.',
    after:
      'Der Fuß ist das Schriftfeld des Blatts, wie unten auf jeder technischen Zeichnung: Logo, Blatt, Titel, Stand. Darunter stehen alle neun Blätter, das aktuelle ist unterstrichen.',
    why: 'Jede Seite bekommt einen Schluss, der zur Bildsprache gehört. Und man kommt vom Seitenende überallhin, ohne das Menü zu öffnen. Nichts ist erfunden: Code, Titel und Stand stehen heute schon am Anhänger.',
    cost: 'Die Komponente Footer.astro neu, etwa ein halber Tag mit Tests. Die Vergleichsbilder aller Seiten ändern sich.',
    effect: 3,
    effort: 2,
  },
  {
    id: 'Z-06',
    name: 'Nächstes Blatt',
    switches: [{ id: 'Z-06', chip: 'z-06 nächstes blatt' }],
    show: { lever: 'Z-06', page: 'rezept', mode: 'laptop', target: 'end' },
    where: 'Rezepte, Starter, Mehl',
    before:
      'Ein Rezept endet mit dem PDF. Wer weiterlesen will, muss nach oben und das Menü öffnen.',
    after:
      'Über dem Fuß stehen das Blatt davor und das nächste Blatt, in der Schrift der Rezeptliste. Die Reihenfolge ist die des Menüs: Starter, Mehl, dann die sieben Brote.',
    why: 'Die Rezeptliste ist das stärkste Bild der Seite. So kehrt sie am Ende jedes Blatts wieder, und die Seite liest sich wie ein Heft, in dem man blättert.',
    cost: 'Eine kleine Komponente auf drei Seitentypen. Zwei bis drei Stunden mit Tests.',
    effect: 2,
    effort: 2,
  },
  {
    id: 'Z-07',
    name: 'Blau misst oder wählt',
    switches: [{ id: 'Z-07', chip: 'z-07 blau' }],
    show: { lever: 'Z-07', page: 'mehl', mode: 'laptop', target: '.flour-chapter__sheet' },
    where: 'Mehl, Stückliste der Rezepte',
    before:
      'Auf der Mehl-Seite ist Blau eine Textfarbe: drei Mühlennamen, neun Eiweißwerte und sechzehn Links. Dazu kommt der Link „andere menge“ in jeder Stückliste.',
    after:
      'Blau misst (Maßlinie, Pegel am Glas) oder zeigt die Wahl (Schalter, aktive Stufe, der Name unter dem Zeiger). Namen, Werte und Links sind Tinte. Links bleiben unterstrichen.',
    why: 'Blau wirkt, weil es selten ist. Auf der Mehl-Seite steht es an 28 Stellen und zeichnet dort nichts mehr aus. Danach sieht man auf jeder Seite sofort, was gewählt ist.',
    cost: 'Fünf Farbangaben in drei Dateien. Eine halbe Stunde.',
    effect: 2,
    effort: 1,
  },
  {
    id: 'Z-08',
    name: 'Kante',
    switches: [{ id: 'Z-08', chip: 'z-08 kante' }],
    show: { lever: 'Z-08', page: 'mehl', mode: 'voll', target: 'top', guide: true },
    where: 'alle Seiten',
    before:
      'Große Überschriften beginnen bis zu 5 px rechts vom Seitenrand: Die Schrift bringt vor einem geraden Stamm 0,04 em Weißraum mit. Code darüber und Text darunter stehen genau am Rand. Beim Logo der Startseite ist das schon ausgeglichen.',
    after:
      'Jede große Überschrift rückt um den Weißraum ihres ersten Buchstabens nach links. Die Tinte steht auf der Kante. Die blaue Hilfslinie zeigt den Seitenrand, sie gehört nur zu dieser Testseite.',
    why: 'Das sieht man nicht sofort, aber man spürt es: Code, Titel und Text stehen auf einer Linie, wie am Lineal gezogen.',
    cost: 'Eine Regel in type.css und eine kleine Tabelle mit dem Weißraum je Anfangsbuchstabe. Eine Stunde. Der Anhänger am Titel muss danach nachgemessen werden.',
    effect: 1,
    effort: 1,
  },
];

/** "alles zusammen": every lever, Z-04 in its version b. */
export const ALL_TOGETHER: LeverId[] = [
  'Z-01',
  'Z-02',
  'Z-03',
  'Z-04b',
  'Z-05',
  'Z-06',
  'Z-07',
  'Z-08',
];

/** Looked at with the same strict eye and left alone, with the reason. */
export const NOT_PROPOSED = [
  'Farben von Wand, Papier und Tinte: seit dem Thema Rohbau stimmen die Abstände. Das Material der Flächen zeigt die Seite Texturen (T-01 bis K-4).',
  'Zahlen im Schritttext in der Mono-Schrift der Stückliste: ausprobiert und verworfen. Der Absatz wird unruhig, und die Dauer steht schon rechts in Mono.',
  'Striche zwischen Zahlen: geprüft, die Texte haben schon den richtigen Strich (3–6 h).',
  'Kleine Mono-Schrift größer (12 auf 13 px): viele Felder sind in Zeichen gemessen, der Gewinn ist klein.',
  'Nummern vor jedem Abschnitt wie auf der Mehl-Seite: wäre eine Nummer ohne Bedeutung, und der Bauplan war dir zu geordnet.',
  'Weniger Handnotizen pro Bildschirm: das sind deine Texte, also deine Entscheidung.',
  'Bildzeilen: schwarzer Streifen unter Zeichnungen, Papierstreifen unter Fotos. Das ist schon eine Regel.',
];
