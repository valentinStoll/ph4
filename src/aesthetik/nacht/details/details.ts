/**
 * The twelve small details of test page /aesthetik/nacht/details/, in the
 * order of their rank. All texts are working texts (German, marked "entwurf"
 * on the page). The builders that put a detail into a framed page live in
 * ./frameDetails.ts under the same id.
 */

export type DetailControl = 'start-date' | 'frame-width' | 'month';

export interface DetailCard {
  /** Stable id, "01" to "12"; on the page "N9-01". */
  id: string;
  title: string;
  /** Where it sits, in the mono line above the title. */
  where: string;
  /** Path of the real page shown in the frame; none for the detail outside the pages. */
  page?: string;
  /** Extra control of the frame. */
  control?: DetailControl;
  /** What changes. */
  what: string;
  /** Why it is true to sourdough or to how the site is made. */
  why: string;
  /** What it would cost to build onto the site. */
  cost: string;
}

export const DETAILS: DetailCard[] = [
  {
    id: '01',
    title: 'Das Typenschild zählt die Tage',
    where: 'starter, typenschild',
    page: '/starter/',
    control: 'start-date',
    what: 'Im Feld „angesetzt“ steht das feste Datum, an dem du den Starter angesetzt hast. Rechts daneben steht der Tag, an dem er heute ist. Die Zahl wächst jeden Tag um eins.',
    why: 'Ein Starter ist ein Lebewesen mit einem Alter. Heute steht dort das Datum von heute, das liest sich wie „heute angesetzt“. Die Zahl erfüllt deinen Wunsch trotzdem: Das Schild ändert sich jeden Tag.',
    cost: 'Etwa 1 Stunde. Das Datum kommt als ein Feld in den Inhalt der Starter-Seite. Es fehlt noch: Unten steht ein Beispiel, trag dein Datum zum Ausprobieren ein.',
  },
  {
    id: '02',
    title: 'Ein Maßstab, der stimmt',
    where: 'startseite, maßlinie unter dem laib',
    page: '/',
    control: 'frame-width',
    what: 'Hinter dem Maß steht der Maßstab der Zeichnung, zum Beispiel „m 1:1,6“. Er wird aus der Länge der Maßlinie am Bildschirm gerechnet. Am Handy steht dort eine andere Zahl als am Rechner.',
    why: 'Jede technische Zeichnung nennt ihren Maßstab. Hier ist er nicht gesetzt, sondern gemessen. Wer das Fenster schmaler zieht, sieht die Zahl mitlaufen.',
    cost: '1 bis 2 Stunden. Die Maßlinie bekommt die Länge in Zentimetern und ein kleines Skript. Die Linie ist heute etwa 8 % breiter als der gezeichnete Laib. Für einen ehrlichen Maßstab muss sie genau an seinen Rändern enden.',
  },
  {
    id: '03',
    title: 'Die Fußlinie ist eine pH-Skala',
    where: 'jede seite, linie über dem fuß',
    page: '/',
    what: 'An der Linie über dem Fuß hängen 15 kurze Striche, von 0 bis 14. Der Strich bei 4 ist länger und blau. Kein Wort dazu.',
    why: 'Ein reifer Sauerteig liegt bei etwa pH 4. Der Strich sitzt dort, wo er auf der Skala wirklich liegt, weit links im Sauren. Blau misst, wie überall auf der Seite.',
    cost: 'Eine halbe Stunde, nur im Fuß. Verträgt sich mit Z-05 (Schriftfeld am Fuß): Dann ist die Skala dessen obere Linie.',
  },
  {
    id: '04',
    title: 'Das Teiggewicht unter der Stückliste',
    where: 'rezept, stückliste, letzte zeile',
    page: '/rezepte/br-01-weizenbrot/',
    what: 'Unter der letzten Zutat steht eine Summenzeile: alle Zutaten zusammen in Gramm. Sie rechnet mit, wenn du das Mehl oder die Menge wechselst. Am Handy liegt die Liste im Blatt unten: Tipp im Rahmen auf den schwarzen Balken.',
    why: 'Jede Stückliste endet mit dem Gesamtgewicht. Beim Backen ist das die Zahl, mit der du prüfst, ob der Teig in den Gärkorb und in den Topf passt.',
    cost: '1 bis 2 Stunden. Eine Zeile in der Stückliste, die Summe rechnet der Bau, das Umrechnen läuft über das vorhandene Skript. Das Wort „teig gesamt“ ist ein Entwurf.',
  },
  {
    id: '05',
    title: 'Die Lochmarke auf dem Blatt',
    where: 'pdf-rezept, linker rand, halbe höhe',
    page: '/pdf/br-01-weizenbrot/',
    what: 'Am linken Rand des gedruckten Blatts sitzt ein 5 mm langer Strich, genau auf halber Höhe bei 148,5 mm.',
    why: 'So steht es in der Norm für Geschäftsbriefe (DIN 5008). An der Marke legst du den Locher an. Dieselbe Marke ist die Mitte, an der du das Blatt auf A5 faltest. Das Blatt weiß, dass es in einen Ordner kommt.',
    cost: '15 Minuten und einmal alle PDFs neu bauen. Nebenbei gesehen: Die Löcher selbst (12 mm vom Rand) treffen heute die Stückliste oder die Zeilen darunter. Das gehört zur PDF-Runde (N6).',
  },
  {
    id: '06',
    title: 'Ein Dreieck, wo sich ein Rezept geändert hat',
    where: 'rezept, arbeitsplan und anhänger',
    page: '/rezepte/br-01-weizenbrot/',
    what: 'Ein Schritt, den du geändert hast, bekommt ein kleines blaues Dreieck mit einem Buchstaben. Derselbe Buchstabe steht im Anhänger hinter „stand“. Unter dem Schritt steht in einer Zeile, was sich geändert hat.',
    why: 'So markieren technische Zeichnungen eine Änderung. Deine Rezepte sind erprobt und ändern sich weiter. Wer wiederkommt, sieht sofort, was neu ist. Der Schritt im Bild ist nur ein Beispiel.',
    cost: '2 bis 3 Stunden. Ein Feld „änderungen“ im Rezept (Schritt, Datum, ein Satz). Den Satz schreibst du. Ohne Eintrag ist nichts zu sehen.',
  },
  {
    id: '07',
    title: 'Markieren heißt bemehlen',
    where: 'jede seite, markierter text',
    page: '/rezepte/br-01-weizenbrot/',
    what: 'Wer Text mit der Maus markiert, sieht kein Blau vom Betriebssystem. Auf der Wand liegt der markierte Text auf Mehlweiß, auf den Blättern wird er schwarz mit heller Schrift.',
    why: 'Die Farben kommen aus der Seite selbst: Papier und Tinte. Das Blau des Betriebssystems ist die einzige Farbe, die heute nicht von dir ist.',
    cost: '10 Minuten, vier Zeilen in den Grundstilen. Kein neuer Farbton.',
  },
  {
    id: '08',
    title: 'Millimeterpapier in Millimetern',
    where: 'pdf-rezept, papier',
    page: '/pdf/br-01-weizenbrot/',
    what: 'Das Raster des Papiers ist heute 8 und 40 Pixel groß. Mit dem Detail sind es 2 mm und 1 cm. Auf dem gedruckten Blatt kannst du ein Lineal anlegen.',
    why: 'Millimeterpapier, das nicht stimmt, ist ein Muster. Eines, das stimmt, ist ein Werkzeug. Das große Kästchen wird dabei 5 % kleiner, das Bild bleibt fast gleich.',
    cost: 'Eine halbe Stunde für das PDF. Auf der Seite selbst würde ich es lassen: Am Bildschirm fallen die Linien dann zwischen die Pixel und werden weich.',
  },
  {
    id: '09',
    title: 'Hilfslinien unter der Zeichnung',
    where: 'rezept, arbeitsplan, zeichnung der schüssel',
    page: '/rezepte/br-01-weizenbrot/',
    what: 'Ruht der Zeiger auf einer Zeichnung, erscheinen ihre Hilfslinien: Mittelachse, Rand, Boden und die Schräge der Wand. Am Handy zeigt ein Tipp sie, der nächste nimmt sie weg.',
    why: 'Die Linien sind nicht erfunden. Es sind die Maße, aus denen die Schüssel gezeichnet ist (Rand bei 64, Boden bei 119, Achse bei 80). Man sieht, dass die Zeichnungen konstruiert sind.',
    cost: 'Etwa 1 Stunde je Gegenstand. Hier ist nur die Schüssel gebaut. Topf, Blech, Glas und Gärkorb wären 3 bis 4 Stunden.',
  },
  {
    id: '10',
    title: 'Die Winter-Notiz weiß, wann Winter ist',
    where: 'starter, handnotiz neben „verdoppelt“',
    page: '/starter/',
    control: 'month',
    what: 'In der Notiz „im winter eher 4–6 h“ ist das Wort „winter“ von Dezember bis Februar mit Bleistift unterstrichen. Im Rest des Jahres steht sie da wie heute.',
    why: 'Die Notiz gilt nur im Winter. Im Winter ist sie die wichtigste Zeile der Seite, also hebt die Hand sie hervor. Kein neuer Text, nur ein Strich.',
    cost: 'Etwa 1 Stunde. Die Küche kennt die Seite nicht, nur den Monat. Mehr als diesen einen Strich würde ich daraus nicht machen.',
  },
  {
    id: '11',
    title: 'Die Wasserlinie der Hydration',
    where: 'rezept, anhänger, feld „hydration“',
    page: '/rezepte/br-01-weizenbrot/',
    what: 'Die untere Linie des Felds „hydration“ ist blau, und zwar genau so weit, wie der Teig aus Wasser besteht: bei 67 % zwei Drittel der Breite.',
    why: 'Die Zahl wird zu einem Maß, das man sieht. Zwischen Weizenbrot und Ciabatta ist der Unterschied dann ohne Lesen zu erkennen.',
    cost: 'Eine halbe Stunde. Der Anhänger ist klein, am Handy ist die Linie nur etwa 60 px lang. Das schwächste der elf Details auf der Seite.',
  },
  {
    id: '12',
    title: 'Ein Schriftfeld für die, die in den Quelltext schauen',
    where: 'jede seite, konsole und quelltext',
    what: 'Wer die Konsole des Browsers öffnet oder den Quelltext ansieht, findet dort ein Schriftfeld: Blatt, Stand, Stand des Codes und wo der Quelltext liegt.',
    why: 'pH4 ist auch ein Stück für dein GitHub-Profil. Die Leute, die das beurteilen, schauen genau dort hin. Alle Angaben sind echt und kommen aus dem Bau.',
    cost: 'Eine halbe Stunde: ein kleines Skript und ein Kommentar im Grundgerüst. Auf dieser Testseite steht das Feld wirklich in der Konsole.',
  },
];

/** The three to build first, with the reason in one line. */
export const TOP_PICKS = [
  {
    id: '01',
    reason:
      'Behebt eine Stelle, die heute falsch gelesen wird, und ist das persönlichste Detail. Kosten: 1 Stunde und dein Datum.',
  },
  {
    id: '02',
    reason:
      'Das Detail, das am meisten nach technischer Zeichnung aussieht und wirklich rechnet. Kosten: 1 bis 2 Stunden.',
  },
  {
    id: '03',
    reason: 'Der Name der Seite steht still in jeder Fußlinie. Kosten: eine halbe Stunde.',
  },
];

/** Quiet details the site already has; nothing to build. */
export const ALREADY_THERE = [
  'Das Datum auf dem Typenschild wechselt jeden Tag um Mitternacht.',
  'Das Feld „stand“ im Anhänger kommt aus dem letzten Commit der Rezept-Datei.',
  'Die Schritte zählen in Zehnern (010, 020, 030), wie ein Arbeitsplan in der Fertigung. So passt später ein Schritt dazwischen.',
  'Das Mikrobiom-Bild der Starter-Seite hat einen Maßstab von 10 µm.',
  'Der Laib auf der 404-Seite ist flach: Dort ist nichts aufgegangen.',
  'Im Zeitplan ist die Strecke im Kühlschrank schwarz, weil sie über Nacht läuft.',
];

/** Looked at and left out, each with the reason. */
export const LEFT_OUT = [
  'Blattnummer, die die Seiten zählt: steckt schon in Z-05 (Schriftfeld am Fuß mit allen neun Blättern).',
  'Krumen-Muster in den Fokus-Ecken: wäre Schmuck. Die Ecken sind ein Sucher und sagen genug.',
  'Aufnahmedatum unter den Fotos: wäre echtes Protokoll. Die bearbeiteten Fotos tragen aber kein Datum mehr, das müsste dein Schritt „npm run fotos“ mitgeben.',
  'Notizen, die auf die Küchentemperatur reagieren: Die Seite kennt deine Küche nicht. Übrig bleibt der eine Strich aus N9-10.',
  'Druckansicht der Rezeptseite mit Schnittmarken: Zum Drucken gibt es das PDF. Schnittmarken an einem Blatt, das niemand schneidet, wären Kostüm.',
  'Ein Tab-Titel, der sich ändert, wenn man wegschaut: ein Spiel, kein Detail.',
];

export const QUESTIONS = [
  'N9-01 Typenschild zählt die Tage: ja oder nein? Wenn ja: An welchem Tag hast du den Starter angesetzt?',
  'N9-01: „tag 1 000“ oder „1 000 tage“?',
  'N9-02 Maßstab unter dem Laib: ja oder nein?',
  'N9-03 pH-Skala am Fuß: ja oder nein?',
  'N9-04 Teiggewicht unter der Stückliste: ja oder nein? Wort: „teig gesamt“ oder ein anderes?',
  'N9-05 Lochmarke auf dem PDF: ja oder nein?',
  'N9-06 Dreieck für Änderungen: ja oder nein?',
  'N9-07 Auswahlfarbe: ja oder nein?',
  'N9-08 echtes Millimeterpapier im PDF: ja oder nein?',
  'N9-09 Hilfslinien: ja, nur Schüssel, oder nein?',
  'N9-10 Strich unter „winter“: ja oder nein?',
  'N9-11 Wasserlinie: ja oder nein?',
  'N9-12 Schriftfeld in Konsole und Quelltext: ja oder nein?',
];
