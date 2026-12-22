// Review findings for docs/texte-durchsicht.md, linked to the texts they are
// about. Read by scripts/texte-durchsicht.mjs. Hand-kept: add findings from new
// reviews here (e.g. docs/durchsicht.md "Für Valentin") with the same shape.
//
// match: every rule picks texts; a text gets the finding when one rule fits.
//   pages: id prefixes ('BR-01', 'START', 'MH-00', 'ST-00', 'ALL', 'PDF', ...);
//          'BR-*' means every recipe page.
//   text:  substring of the current text (case-insensitive, spaces folded);
//   exact: the whole text must equal `text`;
//   ort:   optional substring of the place (e.g. a plan name).

const BP = 'Bäcker-Prüfung (docs/baecker-pruefung.md)';

/** @type {{ source: string, no: string, severity: string, summary: string, match: { pages: string[], text: string, exact?: boolean, ort?: string }[] }[]} */
export const FINDINGS = [
  {
    source: BP,
    no: 'Fund 1',
    severity: 'missverständlich',
    summary:
      'Bei keiner Zeit steht, bei welcher Küchentemperatur sie gilt. Vorschlag: ein Satz für alle Rezepte, „Meine Zeiten gelten bei etwa ‹x› °C in der Küche“.',
    match: [
      { pages: ['ALL', 'PDF'], text: 'nach dem teig, nicht nach der uhr' },
      { pages: ['BR-*'], text: 'Ab dem Starter gerechnet' },
    ],
  },
  {
    source: BP,
    no: 'Fund 2',
    severity: 'missverständlich',
    summary:
      'Im Plan „An einem Tag“ fehlt die Fütterung am Vorabend; ein Starter direkt aus dem Kühlschrank verdoppelt in 3–6 h oft nicht.',
    match: [{ pages: ['BR-*'], text: 'Starter füttern, etwas mehr ansetzen', ort: 'An einem Tag' }],
  },
  {
    source: BP,
    no: 'Fund 3',
    severity: 'missverständlich',
    summary:
      'Die Fütterung am Vorabend hat kein Verhältnis, und die Frage „Wie oft backe ich …“ sagt „abends rausstellen, morgens füttern“.',
    match: [
      { pages: ['BR-*'], text: 'Starter aus dem Kühlschrank nehmen und füttern' },
      { pages: ['START'], text: 'Abends den Starter rausstellen' },
    ],
  },
  {
    source: BP,
    no: 'Fund 4',
    severity: 'missverständlich',
    summary:
      '„bessere Verträglichkeit“ ist eine Gesundheitsaussage; für die Nacht im Kühlschrank nicht belegt. Vorschlag: nur „für mehr aroma“, in „Über pH4“ als eigene Erfahrung.',
    match: [
      { pages: ['BR-*'], text: 'verträglichkeit' },
      { pages: ['START'], text: 'besser verträglich' },
    ],
  },
  {
    source: BP,
    no: 'Fund 5',
    severity: 'missverständlich',
    summary:
      'Die Autolyse-Notiz steht an Schritten, in denen der Starter schon drin ist. Vorschlag: bei BR-05 und BR-06 streichen.',
    match: [{ pages: ['BR-05', 'BR-06'], text: 'autolyse lasse ich meistens weg' }],
  },
  {
    source: BP,
    no: 'Fund 6',
    severity: 'missverständlich',
    summary:
      '„ca. 24 h“ zählt ab der Fütterung am Morgen, der Zeitplan läuft ab dem Vorabend (gut 36 h). So lassen oder „ab dem Morgen“ ergänzen.',
    match: [{ pages: ['BR-*', 'PDF'], text: 'ca. 24 h' }],
  },
  {
    source: BP,
    no: 'Fund 7',
    severity: 'Geschmackssache',
    summary:
      'Der Kühlschrank hat keine Temperatur. Höchstens eine Randnotiz „mein kühlschrank hat ‹x› °C“.',
    match: [{ pages: ['BR-*'], text: 'Abgedeckt in den Kühlschrank.', exact: true }],
  },
  {
    source: BP,
    no: 'Fund 8',
    severity: 'Geschmackssache',
    summary:
      'Einschneiden im heißen Topf; bei 1,5× ist der 3-l-Topf zu klein (Vorschlag: zusätzlich „größerer topf“); 50 min Vorheizen sind reichlich.',
    match: [
      { pages: ['BR-01', 'BR-02', 'BR-03', 'BR-04'], text: 'Topf 50 min bei 250 °C vorheizen' },
      { pages: ['ALL'], text: 'größerer gärkorb', exact: true },
    ],
  },
  {
    source: BP,
    no: 'Fund 9',
    severity: 'missverständlich',
    summary:
      'Nach den Leitsätzen heißt ein Brot erst ab 90 % Vollkorn „Vollkornbrot“, hier 55 %. So lassen oder z. B. „Vollkorn-Mischbrot“.',
    match: [{ pages: ['BR-02', 'START'], text: 'Vollkornbrot' }],
  },
  {
    source: BP,
    no: 'Fund 10',
    severity: 'falsch',
    summary:
      '„Roggenmischbrot“ heißt nach den Leitsätzen mehr als 50 % Roggen; dieses hat 20 %, ist also ein Weizenmischbrot. Vorschlag: „Weizenmischbrot“ oder „Mischbrot mit Roggen“.',
    match: [{ pages: ['BR-03', 'START', 'MH-00'], text: 'Roggenmischbrot' }],
  },
  {
    source: BP,
    no: 'Fund 11',
    severity: 'missverständlich',
    summary:
      '„20 % Roggen“ im Untertitel und „ca. 18 %“ im Schriftfeld sehen nebeneinander wie ein Fehler aus. Vorschlag: „knapp 20 % Roggen“ oder nur „Mit Roggen.“',
    match: [
      { pages: ['BR-03'], text: '20 % Roggen' },
      { pages: ['BR-03'], text: 'ca. 18 %' },
    ],
  },
  {
    source: BP,
    no: 'Fund 12',
    severity: 'missverständlich',
    summary:
      'Die Stockgare hat kein Volumenziel (die anderen Laibe nennen eins). Üblich wären etwa +40 %.',
    match: [{ pages: ['BR-03'], text: 'dauert sie etwa 4,5–5 h' }],
  },
  {
    source: BP,
    no: 'Fund 13',
    severity: 'missverständlich',
    summary:
      'Unklar, ob die letzten 10 min in den 25–30 min stecken. Vorschlag: „Davon die letzten 10 min ohne Topf direkt auf dem Rost.“',
    match: [{ pages: ['BR-03', 'PDF'], text: 'letzten 10 min' }],
  },
  {
    source: BP,
    no: 'Fund 14',
    severity: 'missverständlich',
    summary:
      'Das Quellstück steht im Über-Nacht-Plan rund 17 h bei Raumtemperatur. Vorschlag: erst morgens ansetzen oder abgekühlt in den Kühlschrank.',
    match: [
      { pages: ['BR-04'], text: 'quellen lassen (Quellstück)', ort: 'Über Nacht' },
      { pages: ['BR-04'], text: 'quellstück ansetzen', ort: 'Über Nacht' },
    ],
  },
  {
    source: BP,
    no: 'Fund 15',
    severity: 'Geschmackssache',
    summary:
      '„leicht bemehlen“ passt nicht auf die Saatenkruste; bei den Hanfsamen fehlt, ob sie geschält sind.',
    match: [
      { pages: ['BR-04'], text: 'leicht bemehlen' },
      { pages: ['BR-04'], text: 'Hanfsamen' },
    ],
  },
  {
    source: BP,
    no: 'Fund 16',
    severity: 'missverständlich',
    summary:
      'Über Nacht: 1–2 h am Morgen sind für den kalten Toast wahrscheinlich zu kurz. Vorschlag: die Höhe als Ziel, „das kann 1–4 h dauern“.',
    match: [{ pages: ['BR-05'], text: 'Morgens 1–2 h bei Raumtemperatur' }],
  },
  {
    source: BP,
    no: 'Fund 17',
    severity: 'missverständlich',
    summary:
      'Das Kochstück vom Vorabend gehört in den Kühlschrank. Vorschlag: „Das geht auch schon am Vorabend, dann abgedeckt in den Kühlschrank.“',
    match: [{ pages: ['BR-05'], text: 'Das geht auch schon am Vorabend' }],
  },
  {
    source: BP,
    no: 'Fund 18',
    severity: 'missverständlich',
    summary:
      '„warm“ ist keine Angabe (gemeint wohl 26–28 °C); beim Kneten zählt das Ergebnis („bis der Teig glatt ist“), nicht die Minuten.',
    match: [
      { pages: ['BR-05'], text: 'Stockgare warm' },
      { pages: ['BR-05'], text: '10 min kneten' },
    ],
  },
  {
    source: BP,
    no: 'Fund 19',
    severity: 'Geschmackssache',
    summary:
      '45 min in der Form sind kurz (üblich 1,5–3 h, bis der Teig blasig ist); 1 kg Teig auf 30 × 20 cm wird sehr hoch. Form bitte prüfen.',
    match: [
      { pages: ['BR-06'], text: '45 min ruhen lassen' },
      { pages: ['BR-06'], text: 'backform, ca. 30 × 20 cm' },
    ],
  },
  {
    source: BP,
    no: 'Fund 20',
    severity: 'missverständlich',
    summary:
      'Die Stückliste sagt „T55, mind. 12 % Eiweiß“, der Finder wirft alle hellen Mehle in eine Tüte. So lassen oder im Finder bei Focaccia und Ciabatta „mind. 12 % eiweiß“.',
    match: [
      { pages: ['BR-06', 'BR-07', 'PDF'], text: 'mind. 12 % Eiweiß' },
      { pages: ['MH-00'], text: 'T55/T65/550 S-Fit /' },
    ],
  },
  {
    source: BP,
    no: 'Fund 21',
    severity: 'missverständlich',
    summary:
      '+70 % in etwa 4 h passt nicht zu den anderen Rezepten. Vorschlag: „Stockgare warm“ wie beim Baguette oder 5–6 h ab dem Starter.',
    match: [
      { pages: ['BR-07'], text: '+70 % Volumen' },
      { pages: ['BR-07'], text: 'stockgare / ca. 4 h' },
    ],
  },
  {
    source: BP,
    no: 'Fund 22',
    severity: 'Geschmackssache',
    summary:
      'Backpapier ist meist nur bis etwa 220 °C freigegeben. So lassen, höchstens knapp zuschneiden.',
    match: [{ pages: ['BR-07'], text: 'mit dem Backpapier aufs heiße Blech' }],
  },
  {
    source: BP,
    no: 'Fund 24',
    severity: 'missverständlich',
    summary:
      'Die Ofenlampe macht je nach Ofen 35–40 °C, und man vergisst das Glas beim Vorheizen. Vorschlag: „einmal mit dem Thermometer prüfen, und einen Zettel an den Ofen.“',
    match: [{ pages: ['ST-00'], text: 'Starter in den Ofen und Licht an' }],
  },
  {
    source: BP,
    no: 'Fund 25',
    severity: 'missverständlich',
    summary:
      'Es fehlt, wann ein Starter weg muss. Vorschlag: „Nur bei Schimmel oder rosa und orangen Stellen kommt er weg.“',
    match: [{ pages: ['START'], text: 'Ich schütte die Flüssigkeit weg' }],
  },
  {
    source: BP,
    no: 'Fund 26',
    severity: 'missverständlich',
    summary:
      'Das Eiweiß zeigt die Backstärke nur bei hellem Weizenmehl. Vorschlag: „Wie stark ein helles Weizenmehl ist, …“, dazu „Bei Vollkorn, Dinkel und Roggen sagt die Zahl weniger.“',
    match: [
      { pages: ['MH-00'], text: 'vor allem auf den Eiweißgehalt' },
      { pages: ['MH-00'], text: 'Wie stark ein Mehl ist' },
    ],
  },
  {
    source: BP,
    no: 'Fund 27',
    severity: 'Geschmackssache',
    summary:
      'Die Sieb-Grafik vereinfacht (auch 550 hat feine Schalenteile). Vorschlag nur für den vorgelesenen Text: „fast nur der Mehlkörper“.',
    match: [{ pages: ['MH-00'], text: 'nur der Mehlkörper' }],
  },
  {
    source: BP,
    no: 'Fund 28',
    severity: 'Geschmackssache',
    summary:
      'Ein Pain de Campagne hat klassisch etwas Roggen oder Vollkorn. So lassen, der Name ist ein Arbeitstitel.',
    match: [{ pages: ['BR-01'], text: 'Pain de Campagne', exact: true }],
  },
  {
    source: BP,
    no: 'Fund 29',
    severity: 'missverständlich',
    summary:
      'Das Thermometer hat keine Zahl. Vorschlag: „… mit einem Thermometer: im Kern etwa 96–98 °C.“',
    match: [{ pages: ['START'], text: 'Sicher geht es mit einem Thermometer' }],
  },
  {
    source: BP,
    no: 'Fund 30',
    severity: 'Geschmackssache',
    summary:
      'Klebrige Krume kommt öfter von zu kurzer Gare oder nicht durchgebackenem Brot. Höchstens: „oder das Brot war noch nicht ganz durch“.',
    match: [{ pages: ['START'], text: 'zu früh anschneide' }],
  },
  {
    source: BP,
    no: 'Fund 31',
    severity: 'Geschmackssache',
    summary:
      'Reismehl, Roggenmehl oder Stärke kleben weniger als Weizenmehl; den Topf zu bemehlen ist unüblich. So lassen.',
    match: [
      { pages: ['START'], text: 'großzügig zu bemehlen' },
      { pages: ['BR-*'], text: 'gärkorb großzügig bemehlen' },
    ],
  },
  {
    source: BP,
    no: 'Lücke 4',
    severity: 'fehlt',
    summary:
      'Unklar, wie viel Starter man ansetzt (das Rezept braucht 120 g). Vorschlag: ein Halbsatz wie „je 50 g“ bei „etwas mehr ansetzen“.',
    match: [{ pages: ['BR-*'], text: 'etwas mehr ansetzen als das Rezept braucht' }],
  },
];
