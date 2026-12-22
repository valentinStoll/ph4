/**
 * Data of test page /aesthetik/nacht/gesamtbild/: where the proposals of the
 * night round live, where they contradict each other, and the plan in three
 * bands. All texts are working texts (German, marked "entwurf" on the page).
 */

/** Folder name of a night page under /aesthetik/nacht/. */
export type NightSlug =
  | 'texturen'
  | 'grafiken'
  | 'zwanzig-prozent'
  | 'erster-eindruck'
  | 'bewegung'
  | 'pdf'
  | 'handy'
  | 'equipment'
  | 'details';

export const NIGHT_PAGES: { slug: NightSlug; code: string; title: string }[] = [
  { slug: 'texturen', code: 'N1', title: 'Texturen' },
  { slug: 'grafiken', code: 'N2', title: 'Grafiken wie der Laib' },
  { slug: 'zwanzig-prozent', code: 'N3', title: '20 % besser' },
  { slug: 'erster-eindruck', code: 'N4', title: 'Erster Eindruck' },
  { slug: 'bewegung', code: 'N5', title: 'Bewegung' },
  { slug: 'pdf', code: 'N6', title: 'PDF-Rezepte' },
  { slug: 'handy', code: 'N7', title: 'Handy' },
  { slug: 'equipment', code: 'N8', title: 'Equipment und Vernachlässigtes' },
  { slug: 'details', code: 'N9', title: 'Kleine Überraschungen' },
];

/** Where each proposal stands: night page and anchor on it. */
const PLACES: Record<string, [NightSlug, string]> = {
  'T-01': ['texturen', 't-01'],
  'T-02': ['texturen', 't-02'],
  'T-07': ['texturen', 't-07'],
  'T-09': ['texturen', 't-09'],
  'K-4': ['texturen', 'k-4'],
  'N2-01': ['grafiken', 'starter'],
  'N2-02': ['grafiken', 'krume'],
  'N2-03': ['grafiken', 'sieb'],
  'N2-04': ['grafiken', 'schnitt'],
  'Z-01': ['zwanzig-prozent', 'z-01'],
  'Z-02': ['zwanzig-prozent', 'z-02'],
  'Z-03': ['zwanzig-prozent', 'z-03'],
  'Z-04': ['zwanzig-prozent', 'z-04'],
  'Z-05': ['zwanzig-prozent', 'z-05'],
  'Z-06': ['zwanzig-prozent', 'z-06'],
  'Z-07': ['zwanzig-prozent', 'z-07'],
  'Z-08': ['zwanzig-prozent', 'z-08'],
  'N4-01': ['erster-eindruck', 'start'],
  'N4-02': ['erster-eindruck', 'massblatt'],
  'N4-03': ['erster-eindruck', 'plakatkopf'],
  'N4-04': ['erster-eindruck', 'dunkelfeld'],
  'N4-05': ['erster-eindruck', 'schablone'],
  'N4-06': ['erster-eindruck', 'register'],
  'N4-07': ['erster-eindruck', 'werkzeugwand'],
  'N4-08': ['erster-eindruck', 'null'],
  'N4-09': ['erster-eindruck', 'soll-ist'],
  'N5-01': ['bewegung', 'n5-01'],
  'N5-02': ['bewegung', 'n5-02'],
  'N5-03': ['bewegung', 'n5-03'],
  'N5-04': ['bewegung', 'n5-04'],
  'N6-P01': ['pdf', 'p01'],
  'N6-A': ['pdf', 'zeichnungsblatt'],
  'N6-B': ['pdf', 'kuechenblatt'],
  'N6-C': ['pdf', 'taschenfalz'],
  'N7-01': ['handy', 'n7-01'],
  'N7-02': ['handy', 'n7-02'],
  'N7-03': ['handy', 'n7-03'],
  'N7-04': ['handy', 'n7-04'],
  'N7-05': ['handy', 'n7-05'],
  'N7-06': ['handy', 'n7-06'],
  'N7-07': ['handy', 'n7-07'],
  'N8-01a': ['equipment', 'bestand'],
  'N8-01b': ['equipment', 'wand'],
  'N8-01c': ['equipment', 'frage'],
  'N8-02': ['equipment', 'halbschnitt'],
  'N8-03': ['equipment', 'stueckliste'],
  'N8-04': ['equipment', 'druck'],
  'N8-05': ['equipment', 'vorschau'],
  'N8-06': ['equipment', 'menue'],
  'N8-07': ['equipment', 'ueber'],
  'N8-08': ['equipment', 'impressum'],
  'N9-01': ['details', 'n9-01'],
  'N9-02': ['details', 'n9-02'],
  'N9-03': ['details', 'n9-03'],
  'N9-04': ['details', 'n9-04'],
  'N9-05': ['details', 'n9-05'],
  'N9-06': ['details', 'n9-06'],
  'N9-07': ['details', 'n9-07'],
  'N9-08': ['details', 'n9-08'],
  'N9-09': ['details', 'n9-09'],
  'N9-10': ['details', 'n9-10'],
  'N9-11': ['details', 'n9-11'],
  'N9-12': ['details', 'n9-12'],
};

/** Path of the test page that shows a proposal, with its anchor (without base). */
export function proposalPath(id: string): string {
  const place = PLACES[id];
  if (!place) throw new Error(`gesamtbild: no place for proposal ${id}`);
  return `/aesthetik/nacht/${place[0]}/#${place[1]}`;
}

/** Every proposal id the plan may name; a typo fails the build. */
export const PROPOSAL_IDS = Object.keys(PLACES);

export interface Conflict {
  /** Short name of the spot where proposals meet. */
  title: string;
  /** Proposal ids involved, as in PLACES. */
  ids: string[];
  /** What collides. */
  clash: string;
  /** What the composed version does. */
  ruling: string;
}

export const CONFLICTS: Conflict[] = [
  {
    title: 'Schwarze Flächen',
    ids: ['N4-04', 'N4-03', 'N4-05', 'N4-07', 'N8-01b'],
    clash:
      'Vier Entwürfe bringen ein großes schwarzes Feld: Dunkelfeld, Plakatkopf, Mehl-Schablone, Werkzeugwand (zweimal, bei N4 und N8). Zusammen wäre das wieder der Monolith, den du „too much“ fandest.',
    ruling:
      'Ein neues Schwarz, das Dunkelfeld auf der Starter-Seite. Es ist das einzige, das etwas zeigt, das man sonst nicht sieht. Plakatkopf, Schablone und Werkzeugwand fallen weg. Die Plakatschrift kommt mit Z-01 trotzdem auf jede Seite.',
  },
  {
    title: 'Runde Karten',
    ids: ['Z-04'],
    clash:
      'Z-04b macht die Karten der Mehl-Seite eckig. Die runden Karten hast du in Runde 7 selbst entschieden.',
    ruling:
      'Z-04a: alle Linien aus Tinte, die Karten bleiben rund. Der Gewinn von Z-04 sind die Linien, nicht die Ecken.',
  },
  {
    title: 'Drucken',
    ids: ['N6-A', 'N8-04', 'N9-05', 'N9-08'],
    clash:
      'N8-04 entwirft eine Druckansicht der Rezeptseite, N6 drei neue PDF-Blätter. Das sind zwei Wege zum selben Papier. N9-05 und N9-08 ändern dazu das PDF von heute.',
    ruling:
      'Ein Weg: das PDF. N6-A wird das Blatt, Lochmarke und echtes Millimeterpapier kommen dort mit hinein. Keine eigene Druckansicht. Sofort und unabhängig davon: der Fehler „24 0 °C“ (N6-P01).',
  },
  {
    title: 'Der Beton hat Kopien',
    ids: ['T-01', 'N8-05', 'N6-A'],
    clash:
      'PDF, Favicon und die Bilder der Link-Vorschau haben eigene Kopien der Wand. Eine neue Wand (T-01) und neue Vorschaubilder (N8-05) fassen dieselben Dateien an. Das PDF zeigt heute schon die alte, hellere Wand.',
    ruling:
      'Wand, Vorschaubilder und PDF in einem Schritt nach dem Livegang, einmal abgeleitet. Vor dem Livegang bleibt die Wand, wie sie ist.',
  },
  {
    title: 'Wand und Linien',
    ids: ['T-01', 'T-02', 'Z-04', 'Z-08'],
    clash:
      'T-02 legt Fugen und Ankerlöcher auf das Raster der Seite. Z-04 und Z-08 schärfen genau dort Linien und Kanten. Fugen neben Tintenlinien sind zwei Raster übereinander.',
    ruling:
      'T-01, der Beton mit Korn, ohne Fugen. Die Linien der Seite sind dann die einzigen Linien. Das wandernde Licht (E2) fällt mit der neuen Wand weg, das ist eine Frage an dich.',
  },
  {
    title: 'Kopf der Starter-Seite',
    ids: ['N4-04', 'N2-01', 'N9-01', 'T-09', 'N7-04'],
    clash:
      'Fünf Vorschläge wollen an dieselben 800 Pixel: Dunkelfeld, gestippeltes Glas, Tage auf dem Typenschild, Stahl am Typenschild, Starter-Uhr.',
    ruling:
      'Oben das Dunkelfeld mit Typenschild (Tage, später Stahl). Das gestippelte Glas steht einen Bildschirm tiefer bei den drei Zeilen und ersetzt das Glas aus Zeichen. Das kleine Mikroskop-Bild unten fällt weg, es wäre doppelt. Die Starter-Uhr wartet.',
  },
  {
    title: 'Leere Rahmen im Rezept',
    ids: ['N4-02', 'N2-02', 'N2-04'],
    clash:
      'Maßblatt und Krume füllen beide einen leeren Fotorahmen im ersten Bildschirm. Das Einschneiden will an den Backschritt, wo schon eine Zeichnung steht.',
    ruling:
      'Erst das Maßblatt in den großen Rahmen. Die Krume danach in den Krume-Rahmen, wenn das Maßblatt steht und beides zusammen nicht zu viel ist. Das Einschneiden wartet.',
  },
  {
    title: 'Backen am Handy',
    ids: ['N5-03', 'N7-01', 'N7-02', 'N7-03', 'N5-04'],
    clash:
      'Lesezeichen (N5-03c) und Backmodus (N7-01) lösen dieselbe Frage: Wo bin ich? Und drei Vorschläge bauen die Leiste unten um: Menü am Daumen, Blatt am Finger, Knopf „backen“.',
    ruling:
      'Ein Paket nach dem Livegang, in dieser Folge: Lesezeichen, dann Backmodus, der beim Lesezeichen öffnet, dann die Uhr im Schritt. Die Leiste unten wird einmal entschieden, mit einem echten iPhone in der Hand. Bis dahin bleibt sie.',
  },
  {
    title: 'Ort des Equipments',
    ids: ['N8-01a', 'N8-01b', 'N8-01c', 'N4-07', 'N8-03'],
    clash:
      'Drei Orte schließen sich aus: eigenes Blatt, Platte auf der Startseite, in der Frage. Das eigene Blatt braucht vier Sätze von dir, und zwei Teile nennt kein Rezept.',
    ruling:
      'Jetzt: in der Frage, aufgeräumt, mit Halbschnitt (N8-01c und N8-02). Später: das eigene Blatt EQ-00 mit Werkzeug in der Stückliste, wenn deine Sätze da sind.',
  },
  {
    title: 'Fuß, Menü, Seitenende',
    ids: ['Z-05', 'Z-06', 'N8-06', 'N8-08', 'N9-03'],
    clash:
      'Das Schriftfeld am Fuß listet alle Blätter. Die zweite Gruppe im Menü (N8-06) tut dasselbe noch einmal. Das Impressum braucht einen Link. Die pH-Skala hängt an der Fußlinie.',
    ruling:
      'Der Fuß trägt alles: Blätter, Datenschutz, Impressum, GitHub. Das Menü bekommt nur die Dauer am Rand und die Marke für „hier bist du“. Die pH-Skala ist jetzt die Fußlinie und später die obere Linie des Schriftfelds.',
  },
  {
    title: 'Die Seite merkt sich etwas',
    ids: ['N5-03', 'N7-04', 'N7-02', 'N4-08'],
    clash:
      'Lesezeichen, Starter-Uhr und die Uhr im Schritt legen einen Stand im Browser ab. Die Datenschutz-Seite sagt heute, dass nichts gespeichert wird, und „Dreimal null“ macht daraus ein Plakat.',
    ruling:
      '„Dreimal null“ stimmt weiter: keine Cookies, kein Tracking, keine fremden Schriften. Mit dem ersten Stand im Browser kommt ein Satz dazu, dass er nur auf deinem Gerät liegt.',
  },
  {
    title: 'Stückliste',
    ids: ['N5-01', 'N9-04', 'N8-03'],
    clash:
      'Waage, Summenzeile und Werkzeug-Teil ändern alle den Fuß der Stückliste, wo heute „andere menge“ und der Gärkorb stehen.',
    ruling:
      'Waage und „teig gesamt“ zusammen: Die Summe wiegt mit. Das Werkzeug kommt erst mit EQ-00, dann bekommt „andere menge“ seinen neuen Platz.',
  },
];

export type BandKey = 'a' | 'b' | 'c';

export interface PlanItem {
  /** Proposal ids, as in PLACES; the first one names the item. */
  ids: string[];
  name: string;
  /** Why here, in one or two sentences. */
  why: string;
  /** Build cost in plain words. */
  cost: string;
  /** What Valentin has to deliver first, if anything. */
  needs?: string;
}

export interface Band {
  key: BandKey;
  title: string;
  lead: string;
  /** The whole band in working time. */
  sum: string;
  items: PlanItem[];
}

export const BANDS: Band[] = [
  {
    key: 'a',
    title: 'Vor dem Livegang',
    lead: 'Klein, sicher, große Wirkung. Die Liste ist von oben nach unten sortiert: Wird die Zeit knapp, streichst du von unten. Die ersten zwei sind Fehler und kein Geschmack.',
    sum: 'Zusammen etwa ein Arbeitstag für einen Agenten, mit neuen Bildvergleichen und einem vollen Testlauf.',
    items: [
      {
        ids: ['N6-P01'],
        name: '„24 0 °C“ im Ciabatta-PDF',
        why: 'Ein sichtbarer Fehler auf zehn Blättern. Die Handschrift setzt die 4 nach der 2 mit breitem Abstand.',
        cost: '½ Stunde, eine Zeile und alle PDFs neu.',
      },
      {
        ids: ['N8-08'],
        name: 'Impressum',
        why: 'Die Seite fehlt. Die Livegang-Prüfung empfiehlt sie vor dem ersten Tag.',
        cost: '1 Stunde.',
        needs: 'Name, Anschrift, Mailadresse.',
      },
      {
        ids: ['Z-03'],
        name: 'Umbruch',
        why: 'Kein Wort ändert sich, keine Höhe ändert sich. Zwei Regeln, und zwei Drittel der einzelnen Wörter am Absatzende sind weg.',
        cost: '¼ Stunde.',
      },
      {
        ids: ['Z-01'],
        name: 'Plakatgröße',
        why: 'Der größte Sprung der Nacht für die kleinste Änderung. Rezept, Starter und Startseite sprechen danach so laut wie die Mehl-Seite.',
        cost: '1 Stunde, dazu neue Bildvergleiche.',
      },
      {
        ids: ['Z-02'],
        name: 'Luft am Handy',
        why: 'Am Handy stoßen die Abschnitte aneinander. Die meisten Leute sehen die Seite zuerst dort.',
        cost: '½ Stunde.',
      },
      {
        ids: ['N7-07'],
        name: 'Griffgrößen',
        why: '44 Pixel sind die Regel der Seite. Heute verfehlen sie das Menü, acht Links der Startseite und 35 Ziele der Mehl-Seite.',
        cost: '1 bis 2 Stunden mit einem Test, der es künftig misst.',
      },
      {
        ids: ['N9-01'],
        name: 'Das Typenschild zählt die Tage',
        why: 'Heute steht dort das Datum von heute. Das liest sich wie „heute angesetzt“. Die Durchsicht hat es als Befund notiert.',
        cost: '1 Stunde.',
        needs: 'Der Tag, an dem du den Starter angesetzt hast.',
      },
      {
        ids: ['N8-05'],
        name: 'Link-Vorschau der Mehl-Seite, nur die Wörter',
        why: 'Am ersten Tag verschickst du Links. Die Karte der Mehl-Seite nennt noch „mühlen und marken, mehl-finder“ von der alten Seite. Die eigenen Bilder je Seite kommen später.',
        cost: '½ Stunde.',
      },
      {
        ids: ['N9-07'],
        name: 'Markieren heißt bemehlen',
        why: 'Vier Zeilen. Die letzte Farbe, die nicht von dir ist, verschwindet.',
        cost: '10 Minuten.',
      },
      {
        ids: ['N9-03'],
        name: 'Die Fußlinie ist eine pH-Skala',
        why: 'Der Name der Seite, still in jeder Fußlinie. Passt später ohne Umbau unter das Schriftfeld.',
        cost: '½ Stunde.',
      },
    ],
  },
  {
    key: 'b',
    title: 'Bald danach',
    lead: 'Die erste Woche nach dem Livegang. Jede Zeile ist ein eigener, abgeschlossener Schritt. Die Reihenfolge ist Wirkung pro Aufwand.',
    sum: 'Zusammen etwa zehn Arbeitstage. Die ersten vier Zeilen sind drei Tage und der größte Teil der Wirkung.',
    items: [
      {
        ids: ['N4-02'],
        name: 'Maßblatt statt leerem Rahmen',
        why: 'Der schwächste erste Eindruck der Seite, auf mehreren Rezepten. Das Blatt ist die Leitlinie in einem Bild: Brot, gezeichnet wie ein Bauteil. Zieh es vor den Livegang, wenn bis dahin keine Fotos kommen.',
        cost: '½ Tag.',
      },
      {
        ids: ['Z-05', 'Z-06'],
        name: 'Schriftfeld am Fuß und nächstes Blatt',
        why: 'Die Seite bekommt einen Schluss, der zur Bildsprache gehört, und jedes Rezept führt zum nächsten. Ersetzt die zwei Knöpfe am Ende von Starter und Rezept.',
        cost: '1 Tag.',
      },
      {
        ids: ['Z-04', 'Z-07', 'Z-08'],
        name: 'Linien aus Tinte, Blau misst oder wählt, Kante',
        why: 'Drei Regeln, die man nicht bemerkt und die zusammen die Seite härter und ruhiger machen. Z-04 in der Fassung a.',
        cost: '2 bis 3 Stunden. Der Anhänger am Titel muss nach Z-08 nachgemessen werden.',
      },
      {
        ids: ['N6-A', 'N9-05', 'N9-08'],
        name: 'Zeichnungsblatt als PDF',
        why: 'Das PDF von heute ist für den Bildschirm gebaut und hängt dem Stand hinterher. N6-A behebt sechs Befunde auf einmal. Lochmarke und echtes Millimeterpapier gehören dazu.',
        cost: '1 Tag, dazu die Prüfung über alle 150 Blätter.',
      },
      {
        ids: ['T-01', 'T-09', 'N8-05'],
        name: 'Neue Wand, Stahl am Typenschild, eigene Link-Vorschau je Seite',
        why: 'Die Wand wird Beton statt Wolke. Alle Kopien der Wand (PDF, Favicon, Vorschaubilder) werden in demselben Schritt neu abgeleitet.',
        cost: '½ bis 1 Tag.',
      },
      {
        ids: ['N4-04', 'N2-01'],
        name: 'Starter: Dunkelfeld oben, gestippeltes Glas darunter',
        why: 'Das stärkste neue Bild der Nacht und der Ersatz für das älteste Bild der Seite. Der Starter-Block der Startseite bekommt das Glas mit.',
        cost: '1½ Tage. Davon ½ Tag, um die Technik der Punkt-Filme auf die Seite zu holen.',
      },
      {
        ids: ['N4-01', 'N9-02'],
        name: 'Der Laib steht vor der Wand, mit echtem Maßstab',
        why: 'Die Seite, die jeder sieht. Beide fassen Laib und Maßlinie an, darum zusammen.',
        cost: '1 Tag, das meiste für die Maske in der Animation.',
      },
      {
        ids: ['N5-01', 'N9-04'],
        name: 'Waage und „teig gesamt“ in der Stückliste',
        why: 'N5-01b: Die Zahlen pendeln sich ein wie auf einer Waage. Die Summenzeile wiegt mit.',
        cost: '3 bis 4 Stunden.',
      },
      {
        ids: ['N5-02'],
        name: 'Der Zeitplan rechnet um',
        why: 'N5-02c. Die einzige Bewegung, die etwas erklärt, das sonst nirgends steht, und dreimal so schnell wie heute.',
        cost: '1 Tag. Jedes Rezept mit zwei Plänen muss einmal angesehen werden.',
      },
      {
        ids: ['N8-02', 'N8-01c'],
        name: 'Equipment: Halbschnitt, in der Frage aufgeräumt',
        why: 'Die Equipment-Zeichnungen kommen auf den Stand der anderen. Am Handy wird das Blatt ein Drittel kürzer.',
        cost: '½ Tag.',
      },
      {
        ids: ['N4-08', 'N4-09'],
        name: 'Datenschutz „Dreimal null“ und 404 „Soll und Ist“',
        why: 'Zwei Seiten, die sonst niemand gestaltet. Billig.',
        cost: '2 bis 3 Stunden.',
      },
      {
        ids: ['N8-06', 'N8-07'],
        name: 'Menü mit Dauer und Marke, Über pH4',
        why: 'Das Menü zeigt, wo man ist. „Über pH4“ ist seit Runde 11 unverändert.',
        cost: '½ Tag.',
      },
      {
        ids: ['N9-10', 'N9-12', 'N9-06'],
        name: 'Drei Details: Winter-Strich, Schriftfeld in der Konsole, Änderungsdreieck',
        why: 'Klein und eigen. Das Dreieck braucht je Änderung einen Satz von dir, ohne Eintrag ist nichts zu sehen.',
        cost: '4 bis 5 Stunden.',
      },
      {
        ids: ['N2-02'],
        name: 'Krume im Krume-Rahmen',
        why: 'Erst ansehen, wenn das Maßblatt steht.',
        cost: '2 bis 3 Stunden, wenn die Technik der Punkt-Filme schon da ist.',
      },
    ],
  },
  {
    key: 'c',
    title: 'Später, nur wenn Lust',
    lead: 'Neue Funktionen und große Bauteile. Gut, aber keine davon fehlt der Seite am ersten Tag.',
    sum: 'Jede Zeile ein bis drei Tage.',
    items: [
      {
        ids: ['N5-03', 'N7-01', 'N7-05', 'N7-02'],
        name: 'Backen am Handy: Lesezeichen, Backmodus, quer, Uhr im Schritt',
        why: 'Der Moment, für den die Seite am Handy da ist. Ein Paket, in dieser Folge. N5-03c, N7-02a.',
        cost: '3 bis 4 Tage, mit Prüfung an allen sieben Rezepten und am echten iPhone.',
        needs: 'Die Arbeitswörter des Backmodus bestätigen.',
      },
      {
        ids: ['N7-06'],
        name: 'Wann anfangen?',
        why: 'Die Seite hat alle Zahlen, heute rechnet der Leser.',
        cost: '1 Tag.',
      },
      {
        ids: ['N7-04'],
        name: 'Starter-Uhr',
        why: 'Ein Grund, jede Woche wiederzukommen.',
        cost: '1 Tag, dazu ein Satz auf der Datenschutz-Seite.',
      },
      {
        ids: ['N7-03', 'N5-04'],
        name: 'Die Leiste unten am Handy',
        why: 'Menü am Daumen und Blatt am Finger. Zusammen entscheiden, mit dem iPhone in der Hand.',
        cost: '1 bis 2 Tage.',
      },
      {
        ids: ['N8-01a', 'N8-03'],
        name: 'Equipment als eigenes Blatt EQ-00, Werkzeug in der Stückliste',
        why: 'Alles zum Equipment an einem Ort, und jedes Rezept führt dorthin.',
        cost: '1½ Tage.',
        needs:
          'Vier Sätze (Gärkorb oval, Bräter, Brotbackform, Klinge) und die Rezepte für Gärkorb oval und Bräter.',
      },
      {
        ids: ['N4-06'],
        name: 'Register für „Was ich gelernt habe“',
        why: 'Alle 21 Fragen auf einem Bildschirm. Ein Umbau des größten Abschnitts der Startseite.',
        cost: '1 Tag.',
      },
      {
        ids: ['N6-B', 'N6-C'],
        name: 'Küchenblatt und Taschenfalz',
        why: 'Ein zweites Blatt für die Arbeitsplatte. Der Falz braucht eine Probe auf Papier.',
        cost: '1 bis 1½ Tage je Blatt.',
      },
      {
        ids: ['N2-03', 'N2-04'],
        name: 'Sieb und Einschneiden',
        why: 'Zwei weitere Punkt-Filme. Erst, wenn Starter und Krume auf der Seite stehen und du mehr davon willst.',
        cost: 'Je 2 bis 3 Stunden.',
      },
      {
        ids: ['T-07', 'N9-09', 'N9-11'],
        name: 'Mehl als Papier, Hilfslinien, Wasserlinie',
        why: 'Feinheiten. Jede für sich gut, keine dringend.',
        cost: 'Je 1 bis 4 Stunden.',
      },
    ],
  },
];

/** Proposals the composed version leaves out for good, each with its reason. */
export const LEFT_OUT: { ids: string[]; reason: string }[] = [
  {
    ids: ['N4-03', 'N4-05', 'N4-07', 'N8-01b'],
    reason: 'Schwarz gibt es einmal neu, im Dunkelfeld.',
  },
  { ids: ['Z-04'], reason: 'Fassung b: Die runden Karten sind deine Entscheidung aus Runde 7.' },
  { ids: ['T-02'], reason: 'Fugen sind ein zweites Raster unter den Linien der Seite.' },
  { ids: ['K-4'], reason: 'Blaues Papier nimmt dem Blau seine Aufgabe: messen oder wählen.' },
  { ids: ['N8-04'], reason: 'Zum Drucken gibt es das PDF.' },
  {
    ids: ['N5-01'],
    reason:
      'Fassung c, die Linie als Gewicht: ein neues Element in der dichtesten Liste der Seite.',
  },
  { ids: ['N7-03'], reason: 'Fassung b, kein Menü am Handy: Dann fehlt der Weg zurück.' },
];
