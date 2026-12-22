# Review-Runde mit 6 Agenten: Ergebnis

Stand: 2026-12-18, Branch `review/agenten`, abgezweigt vom Tag `sicherung-2026-12-18` (9b3085a, Ende von Runde 12). `build/overnight` ist seitdem unverändert. Nichts gepusht, nichts deployt.

## Ablauf

| Phase | Agent | Modell | Ergebnis |
|---|---|---|---|
| 1 | 1 Gesamt-Review | fable | `docs/review/1-gesamt.md`: 27 Punkte (Muss 6, Sollte 10, Kann 11) |
| 1 | 2 Bäcker | opus | `docs/review/2-baecker.md`: 28 Punkte, davon 5 fachlich falsch oder riskant |
| 1 | 3 Usability (eine Testperson, Handy und Laptop) | opus | `docs/review/3-usability.md`: 26 Punkte |
| 2 | 4 Priorisierung | fable | `docs/review/4-plan.md`: 15 umsetzen, 39 dich fragen, 13 verworfen |
| 3 | 5 Umsetzung | opus | 14 Commits (P-01 bis P-14), P-15 nicht umgesetzt |
| 3 | 6 Prüfung | opus | `docs/review/6-vorher.md`, `docs/review/6-pruefung.md`: alle 14 bestanden, keine Nacharbeit |

Freier Speicher vor jeder Phase: 34, 33, 33 und 26 GB. Screenshots nur in `.shots/review/` (nicht im Repo): vorher in `.shots/review/6-check/vorher/`, nachher in `.shots/review/6-check/nachher/`, jeweils gleich benannt.

## Umgesetzt

| Nr. | Commit | Was | Vorher/nachher (Dateiname in `vorher/` und `nachher/`) |
|---|---|---|---|
| P-01 | 0efe119 | FAQ 15 gestrichen | `P-01-faq-teig-gare-{1512,1280,390}` |
| P-02 | 666db97 | FAQ 16 gestrichen | `P-02-faq-teig-gare-*` |
| P-03 | a74e66b | FAQ 18 gestrichen | `P-03-faq-teig-gare-*` |
| P-04 | b7ca927 | FAQ 25 gestrichen | `P-04-faq-backen-aufbewahren-*` |
| P-05 | 3f55316 | FAQ 26 gestrichen | `P-05-faq-backen-aufbewahren-*` |
| P-06 | 8aec633, 911d4b4 | FAQ 28 und die Kategorie „Mehl“ gestrichen; jetzt 5 Kategorien (SPEC §4.6 nachgezogen) | `P-06-faq-backen-bis-equipment-*` |
| P-07 | 3eef572 | FAQ 24 neu aus deiner Notiz zum ersten Vollkornbrot (Entwurf, siehe F-25) | `P-07-faq-backen-aufbewahren-*` |
| P-08 | fff976c | Variante, Plan und Menge stehen in der Adresse (`?variante=…&plan=…&menge=…`). Nach „Zurück“ von der Starterseite ist die Wahl noch da. Standardwerte erscheinen nicht in der Adresse. | `P-08-1-geladen-*`, `P-08-2-gewaehlt-*`, `P-08-3-starter-*`, `P-08-4-zurueck-*` |
| P-09 | 8bc59fb | Bei „Bewegung reduzieren“ blendet auch der dunkle Hintergrund hinter dem Handy-Blatt nicht mehr ein (vorher 0,45 s) | `P-09-br-02-blatt-*-390` |
| P-10 | 59e3535 | Handy: „Mehle“ und „Welches Mehl ergibt welches Brot?“ mindestens 44 px hoch (vorher 34 px) | `P-10-home-mehl-zeilen-390` |
| P-11 | 9c7c8d6 | Handy: „basis“, „vollkorn“, „plan“ 10 statt 9 px | `P-11-br-02-regler-390` |
| P-12 | 46d0b9f | Handy-Blatt: „schließen ↓“ mit Leerzeichen | `P-12-br-02-schliessen-390` |
| P-13 | af1d25b | Kopf der Stückliste am Desktop klein: „1 toastbrot“, „1 focaccia“, „2 ciabatta“ (am Handy war er schon klein) | `P-13-br-0{5,6,7}-*` |
| P-14 | c739af4 | PDF und PDF-Vorschau: „S-Fit“ bricht nicht mehr nach dem Bindestrich um | `P-14-*` |
| – | c65c848 | `docs/TEXTE.md` neu erzeugt (1420 Texte, vorher 1439) | – |

### FAQ-Änderungen einzeln

Alle betroffenen Fragen haben laut `docs/FAQ-REVIEW.md` die Herkunft „Claude Code“. Keine Frage und keine Antwort mit Herkunft „Valentin“ wurde geändert, auch Nr. 17 und Nr. 21 nicht. Verschoben wurde nichts. Agent 6 hat das mit `git diff` geprüft.

| Nr. | Vorher | Nachher | Grund |
|---|---|---|---|
| 15 | „Die Stockgare lief 12–16 Stunden.“ / „Bei Raumtemperatur reichen 4–6 h. Läuft sie viel länger, wird das Glutengerüst schwach und der Teig hält seine Form nicht mehr.“ | gestrichen | Dein Wunsch; „4–6 h“ war eine dritte Zahl neben den Rezepten. |
| 16 | „Wohin mit den Saaten?“ / „Die Saaten kommen erst mit dem Salz dazu, nicht schon in die Autolyse. Leinsamen vorher als Quellstück quellen lassen.“ | gestrichen | Steht schon im Saatenbrot-Schritt und in der Notiz; setzt eine Autolyse voraus, die du meist weglässt. |
| 18 | „Wann wird der Toast gebacken, damit er mild bleibt?“ / „Am selben Tag. Kräftig kneten (Fenstertest), beim Formen die Luft herausdrücken und eng aufrollen.“ | gestrichen | Dein Wunsch; steht im Plan und in FAQ 11. |
| 24 | „Der Laib reißt seitlich auf statt nach oben.“ / „Wahrscheinlich lag der Schnitt zu tief an der Flanke. Er gehört auf die Oberseite, 2–3 cm seitlich der Mitte, etwa 1 cm tief, im flachen Winkel von rund 30°, ohne abzusetzen.“ | „Der Schnitt saß zu weit an der Seite.“ / „Das ist mir bei meinem ersten Vollkornbrot passiert. Der Laib ist dadurch etwas breit gelaufen. Seitdem schneide ich oben auf dem Laib ein und forme ihn straffer.“ | Dein Wunsch: aus deiner Notiz zur ersten Vollkornbrot-Variante, ohne Zahlen, die dort nicht stehen. Etikett „ging schief“ und Platz bleiben. Bitte bestätigen (F-25). |
| 25 | „Der Teig lässt sich warm schlecht einschneiden.“ / „Den Gärkorb vor dem Einschneiden 20–30 min in den Kühlschrank oder das Gefrierfach stellen.“ | gestrichen | Dein Wunsch; die Zeiten stehen in keiner deiner Notizen. |
| 26 | „Die Kruste am Ausbund wird fast schwarz.“ / „Mit Malz im T65 wird die Kruste schneller braun. Die offene Phase kürzen oder nach dem Deckel etwas kühler weiterbacken.“ | gestrichen | Passt zu keiner deiner Notizen. |
| 28 | „Der Teig riss beim Dehnen und war zu flüssig.“ / „Zu schwaches Mehl für 80 % Wasser (Tipo 00 mit etwa 9,8 % Eiweiß). Auf den Eiweißwert achten, nicht auf die Type. Mindestens 13 %.“ | gestrichen, dazu die Kategorie „Mehl“ | Widersprach dem Kleingedruckten („mind. 12 % Eiweiß“); dein Wunsch. |

Die Kategorien sind jetzt: Erste Schritte, Starter, Teig & Gare, Backen & Aufbewahren, Equipment.

## Zurückgenommen

Nichts. Alle 14 Punkte haben die Prüfung im ersten Durchgang bestanden, ein `git revert` war nicht nötig.

Nicht umgesetzt wurde **P-15** (Artikel in den Saatenbrot-PDF-Zeilen „in den kühlschrank“, „in den gärkorb“). Mit dem längeren Text passen drei Blätter nicht mehr auf A4: Nacht-Plan bei 0,5×, 1,5× und 2×, die Notizen laufen 26 px in die Unterschrift. Das gilt auch, wenn nur die Kühlschrank-Zeile geändert wird. Die Abstände im PDF durften nicht angefasst werden. Es wurde nichts committet. Frage F-40.

## Prüfungen (Agent 6, nach dem letzten Commit)

- `npm run build` mit allen 120 PDFs: ohne Fehler und Warnungen, kein „does not fit“.
- `npm run check`: 0 Fehler, 0 Warnungen, 0 Hinweise.
- prettier: sauber.
- `npm run test:content`: 4 von 4.
- Volle Playwright-Suite: 2937 bestanden, 0 fehlgeschlagen, 891 übersprungen.
- Neue Tests in `tests/review.spec.ts`: Adresse und Zurück (Desktop und Handy), unbekannte Werte, Bewegung reduzieren, 44 px, 10 px, „schließen ↓“, kleine Köpfe, „S-Fit“.
- Ein Vergleichsbild wurde erneuert, nach Ansicht des Unterschieds: `recipe-br-01-mobile`. Durch die 10-px-Beschriftung rutscht der Inhalt darunter um 1 px.
- Nebenwirkungen laut Agent 6: Die Rezeptseite am Handy wird ein paar Pixel länger (P-11), der Mehl-Abschnitt auf der Startseite etwa 10 px höher (P-10).

## Berichtigung zu Runde 12

Im REPORT steht bei „Runde 12, Antworten“: „Eine Bildunterschrift steht nur noch unter einem eigenen Foto der Variante.“ Das stimmt so nicht. Die Leiste „DETAIL | krume vom …“ steht weiter auch unter jedem „foto folgt“-Rahmen. Sie beschriftet dort kein fremdes Foto, das wäre durch deine Regel ausgeschlossen, aber der Satz im REPORT ist falsch. Ob die Leiste ohne Foto bleiben soll: F-35. Den REPORT auf `build/overnight` habe ich nicht angefasst, weil der Branch eingefroren ist.

## Valentin fragen

Die Fragen kommen aus `docs/review/4-plan.md`; F-40 und F-41 sind neu. Die fünf Punkte, die der Bäcker als fachlich falsch oder riskant einstuft, sind mit „(a)“ markiert. Details und Fundstellen stehen in den Reviews 1 bis 3 unter den genannten Nummern.


Alle Punkte hier bleiben unverändert, bis du antwortest. „(a)“ markiert die fachlich riskanten Punkte aus dem Bäcker-Review.

### Rezepte und Zahlen

- **F-01 (a) Ciabatta: wie viele Stücke?** (G-01, B-03) Kopf „2 Ciabatta“, Schritt „In 4 Streifen teilen“, bei jeder Menge. Die Menge ist ohnehin offen, bis du gebacken hast. Optionen: (1) Kopf bei 1× „4 Ciabatta“, (2) Schritt „In 2 Streifen“, (3) der Schritt nennt die Zahl aus dem Kopf und wächst mit der Menge.
- **F-02 (a) Backzeit-Hinweis bei 2×** (B-01): „TODO(valentin): backzeit grob 15–20 min länger“ steht unter „2 laibe“. Zwei normale Laibe brauchen die Zeit von 1×. Optionen: (1) bei 2× „backzeit wie bei 1×, pro laib“, (2) bei 2× kein Hinweis, (3) lassen. Dazu: stimmen „10–15 min kürzer“ (0,5×) und „10 min länger“ (1,5×)?
- **F-03 (a) Zwei Laibe, ein Topf, Plan „An einem Tag“** (B-02): Der zweite Laib wartet nach der Stückgare etwa eine Stunde warm und wird übergar. Wie machst du das? Optionen: (1) Satz bei 2× „zweiten laib in den kühlschrank, bis der erste fertig ist“, (2) „mit zwei töpfen backen“, (3) nichts.
- **F-04 (a) Gärkorb fürs Saatenbrot** (B-04, B-13): 1,2 kg Teig in „oval 25 × 15 cm“ ist mehr als zwei Drittel voll (deine eigene FAQ 12 warnt davor). Bei BR-01 bis BR-03 (rund 1,1 kg) ist der ovale Korb knapp. Nimmst du fürs Saatenbrot denselben Korb? Optionen: (1) eigene Zeile fürs Saatenbrot mit deinem echten Korb, (2) überall das Teiggewicht dazuschreiben, für das der Korb reicht, (3) lassen.
- **F-05 (a) Kochstück „auch schon am Vorabend“** (B-05): Es steht nicht da, wo es über Nacht steht. Mit Haferdrink sollte es in den Kühlschrank. Optionen: (1) Zusatz „dann abgedeckt in den Kühlschrank“ in deinen Worten, (2) den Vorabend-Satz streichen, (3) lassen.
- **F-06 Toast bei 2×** (G-02, B-23): Kopf „2 Toastbrote“, Schritt „in 3 gleich schwere Stücke“. Vorschlag: „je Form in 3 gleich schwere Stücke“, im PDF „je form 3 gleiche stücke“. Ja, oder machst du es bei zwei Broten anders?
- **F-07 Gesamtdauer** (G-20, U-12): „ca. 24 h“ (BR-01) bzw. „ca. 23 h“ (BR-02) zählt ab dem Füttern am Morgen. Der Zeitplan beginnt am Vorabend 21:00 und endet an Tag 2 gegen 11 Uhr. Optionen: (1) Dauer ab Vorabend angeben, (2) lassen, (3) die Dauer bei „Über Nacht“ weglassen.
- **F-08 Stockgare: zwei Zahlen** (U-08, G-24): Schritt „3–4 h“, im Text „ab dem Starter gerechnet etwa 4–5 h“, Zeitplan „4–5 h“. Bei der Ciabatta fehlt der erklärende Halbsatz ganz (Schritt „ca. 2 h“, Zeitplan „ca. 3 h“). Optionen: (1) überall nur die Zahl ab Starter, (2) lassen und bei der Ciabatta den Halbsatz ergänzen, (3) lassen.
- **F-09 Wie viel Starter ansetzen?** (U-16) Rezept: 120 g, bei 1,5× 180 g, „etwas mehr ansetzen“. Starterseite: 50 + 50 + 50 g. Eine Zahl oder Faustregel von dir fehlt. Bekannt offen (B-031).
- **F-10 „Weizenmehl Type 1050“ oder „Weizenmehl 1050“** (G-09): BR-01 Landbrot und BR-03 Bauernbrot schreiben „Type“, BR-02 nicht, daneben steht „550 S-Fit“ ohne „Type“. Vorschlag: überall „Weizenmehl 1050“. Ja oder nein?
- **F-11 Fehlende Bezugswerte** (B-06, B-07, B-08, B-09): Sollen als Randnotiz oder Tipp dazukommen: (a) Teigtemperatur für die Gärzeiten und was „warm“ beim Toast heißt, (b) Kühlschrank 4–5 °C, (c) Verhältnis beim Füttern am Vorabend (1:5:5) und am Morgen (1:1:1), (d) bei „T65/T55/550 S-Fit“ ein Hinweis auf mehr Wasser mit dem T55? SPEC erlaubt Temperaturen nur als Tipp, nicht im Schritt. Je Punkt ja oder nein, der Wortlaut käme von dir.
- **F-12 Saatenbrot nach dem Stürzen** (B-12): Die Saatenseite liegt oben, der Schritt sagt trotzdem „leicht bemehlen“ und einschneiden. Bemehlst du dort wirklich? Und: Hanfsamen geschält oder ungeschält?
- **F-13 Toast über Nacht: „1–2 h“ nach dem Kühlschrank** (B-17): Der Bäcker hält das für knapp (kalter Butterteig). Stimmt die Zeit bei dir, oder eher „1–2 h, oft länger“?
- **F-14 Focaccia: Backzeit und Form** (B-18): 1035 g Teig in „ca. 30 × 20 cm“ wird 4–5 cm hoch, 22–25 min bei 220 °C sind dafür knapp. Stimmen Form und Zeit?
- **F-15 Dampf und Quellstück** (B-19, B-21): (a) Wasserschale schon beim Vorheizen im Ofen: so lassen, oder erst beim Einschießen füllen? (b) Leinsamen-Quellstück über Nacht: im Sommer in den Kühlschrank, als Tipp ja oder nein?
- **F-16 Brotnamen** (B-11, B-26): „Vollkornbrot“ hat 50 % Vollkorn, „Roggenmischbrot“ 20 % Roggen, „Pain de Campagne“ keinen Roggen. Für eine private Seite kein Problem. Namen lassen (Vorschlag), oder bei BR-02 „50 % Vollkorn“ in den Untertitel?
- **F-17 Krumme Zahlen beim Skalieren** (U-09): „10–15 g Wasser“ wird bei 1,5× zu „15–23 g“. Bereiche im Text auf 5 g runden, ja oder nein? Die Stückliste bliebe genau.

### Valentins Texte

- **F-18 Randnotizen bei Toast und Focaccia** (G-04, B-16): „autolyse lasse ich meistens weg …“ und „das salz gebe ich meistens direkt vor dem ersten falten dazu …“ stehen auf deinen Wunsch an allen Rezepten. Der Toast hat keine Autolyse und wird nicht gefaltet, die Focaccia macht schon, was die Notizen sagen. Optionen: (1) bei Toast und Focaccia weglassen, (2) dort eigene Notizen von dir, (3) lassen.
- **F-19 Focaccia-Notiz „mit geölten fingern in die ecken schieben und kleine kuhlen …“** (G-11): Die erste Hälfte steht wörtlich im Schritt, die Kuhlen kommen erst im nächsten Schritt, dort heißen sie „Dellen“. Optionen: (1) Notiz an den nächsten Schritt hängen, (2) weglassen, (3) lassen. „Kuhlen“ oder „Dellen“?
- **F-20 Mehlkarte T65: „Gut für Baguette, Landbrot und Standardbrot“** (G-07): Das Landbrot der Seite hat kein T65, ein „Standardbrot“ gibt es nicht. Neuer Satz von dir, z. B. mit Pain de Campagne und Saatenbrot?
- **F-21 „Dinkelvollkorn: Bis ca. 30 % im Brot“** (G-23): Der Dinkeltoast hat 34 %. Stört dich das?
- **F-22 T55 und T65 für Leser in Deutschland** (B-24): Eine Zeile im Kleingedruckten mit den groben Entsprechungen (T55 etwa 550, T65 zwischen 550 und 812), ja oder nein?
- **F-23 Handschrift mit Großbuchstaben** (G-10): „pH4 steht für den pH-Wert von Sauerteig“, „Geh nach dem Teig, nicht nach der Uhr.“ (im PDF schon klein) und zwei Notizen auf der Starterseite. Alle anderen Handnotizen sind klein. Klein setzen („pH4“ und „pH“ bleiben), ja oder nein?
- **F-24 Mono-Zeilen auf der Starterseite** (G-21): „nächster Morgen“, „im Sommer schneller, im Winter langsamer“ und im Vorschaubild „am Tag vor dem Backen …“ haben Großbuchstaben, alle anderen Mono-Zeilen sind klein. Angleichen?
- **F-25 Neue FAQ-Antwort bestätigen** (zu P-07): „Der Schnitt saß zu weit an der Seite.“ mit der Antwort aus deiner Notiz. Passt der Wortlaut, oder schreibst du ihn selbst?
- **F-26 „die“ oder „das“ Focaccia, „die“ oder „das“ Ciabatta** (G-16): Kopf „kleines Focaccia“, „großes Focaccia“ und FAQ 29 „so wie beim Ciabatta“ gegen „Die Ciabatta … setzen“ und „krume von der focaccia“. Welcher Artikel gilt?
- **F-27 Apostroph** (G-18): „Probier's“, „wenn's“, „So mach ich's:“ mit geradem Strich. Auf den typografischen wechseln („Probier’s“), ja oder nein?
- **F-28 Einleitung steht zweimal** (G-19): oben („… backe und was ich bisher …“) und als erster Absatz von „Über pH4“ („… backe, was ich bisher …“). Gleiche Kommas, oder nur an einer Stelle?
- **F-29 Starterseite** (B-20, U-18): (a) „Starter in den Ofen und Licht an“: Zusatz, dass man ihn vor dem Vorheizen herausnimmt, ja oder nein? (b) „im winter eher 4–6 h“ neben „3–6 h“ liest sich wie ein Widerspruch. Lassen?

### FAQ (Herkunft Valentin, nichts geändert)

- **F-30 FAQ 3 gegen den Arbeitsplan** (G-22): FAQ „Abends den Starter rausstellen, morgens füttern“. Arbeitsplan: Vorabend „aus dem Kühlschrank nehmen und füttern“, morgens noch einmal. Was stimmt?
- **F-31 FAQ 22 und FAQ 13** (B-22, Teil zu Nr. 22 und 13): Bei feuchter Krume hält der Bäcker längeres Backen für wirksamer als den Deckel früher abzunehmen. Mehl im 250 °C heißen Topf kann qualmen, Alternative Grieß oder Backpapier. Deine Texte, nur als Hinweis. Etwas ergänzen?
- **F-32 FAQ 21, Thermometer ohne Zahl** (B-15): „Sicher geht es mit einem Thermometer“ nennt keinen Wert. Vorschlag des Bäckers: 96–98 °C im Kern, Toast 92–95 °C. SPEC: die Zahl nur mit deiner Bestätigung. Aufnehmen?
- **F-33 Frage „Mein Teig geht nicht auf“ fehlt** (U-23): das häufigste Anfängerproblem. Neue Fragen schreibst nur du. Willst du eine?
- **F-34 Etiketten „abkürzung“** (U-24): steht auch an Fragen, die keine Abkürzung sind (z. B. „Woran erkenne ich, dass das Brot fertig ist?“, „Wie halte ich mein Brot länger frisch?“). Zuordnung durchgehen?

### Design

- **F-35 Bildunterschrift unter „foto folgt“** (G-08): REPORT, Runde 12: „Eine Bildunterschrift steht nur noch unter einem eigenen Foto der Variante.“ Auf der Seite steht die Leiste „DETAIL | krume vom …“ weiter unter jedem leeren Rahmen, und die Tests erwarten sie dort (z. B. Saatenbrot, Vollkornbrot). Optionen: (1) Leiste ohne Foto weglassen, (2) Leiste bleibt und der Satz im REPORT wird berichtigt.
- **F-36 Menge leichter finden** (U-05, U-07, U-19): (a) Die Faktoren 0,5× bis 2× immer offen zeigen statt hinter „andere menge“? SPEC nennt es eine „kleine Option“. (b) Den Variantennamen im Kopf des Handy-Blatts sichtbar machen? (c) Unter „PDF laden“ eine Mono-Zeile, die sagt, was im PDF steht (z. B. „hell mit weizen, über nacht, 1,5×“)? Die Vorschau zeigt laut SPEC immer das Standardblatt. Alle drei wären neue sichtbare Elemente.
- **F-37 Zeitplan und Schriftgrößen** (U-13, U-11): (a) Eine sichtbare Zeile unter dem Zeitplan mit dem Ende, z. B. „aus dem ofen: tag 2, ca. 08:55“ (heute nur für Screenreader)? (b) Am Handy die Dauer je Schritt von 10 auf 12 px? Die 9-px-Beschriftungen der Umschalter erledigt P-11, das Schriftfeld bleibt bei 9 px.
- **F-38 Menü und Mehlkarte** (U-22, G-25): (a) Eintrag „Was ich gelernt habe“ im Menü nach den Broten? (b) Karte Molen de Windotter bei 1512 px: links unter T65 bleiben rund 300 px leer, weil das Video die Höhe vorgibt. Stört dich das?

### Technik und Launch

- **F-39 Vor dem Veröffentlichen** (G-06, G-05, U-10, U-20):
  - (a) **Domain:** Mit `PH4_SITE` setzt der Build `canonical`, `og:url`, ein absolutes `og:image`, die Sitemap und die Sitemap-Zeile in `robots.txt` von selbst. Der Code ist fertig, es fehlt nur die Adresse.
  - (b) **Sichtbare `TODO(valentin)`:** Maße unter dem Foto (6 Rezepte), Backzeit-Hinweis bei anderer Menge (BR-01 bis BR-04, Seite und 60 PDF-Blätter), PDF-Tipp (40 Blätter), Größe der Kastenform (Toast), E-Mail im Datenschutz. Nicht sichtbar, aber offen: Satz „Rezept zum Mitnehmen“, Schlusssatz, 404-Text, `pdf`-Zeilen „prüfen“.
  - (c) **PDF am Handy:** Der Link lädt die Datei herunter, statt sie zu öffnen. `download` auf Touch-Geräten weglassen, ja oder nein?



### Aus dieser Runde neu

- **F-40 Saatenbrot-PDF: Artikel** (P-15, G-17): Die von mir entworfenen PDF-Kurzzeilen „abgedeckt in kühlschrank“ und „… saatenseite unten in gärkorb“ haben keinen Artikel, anders als alle anderen Rezepte. Mit Artikel passen drei Nacht-Blätter (0,5×, 1,5×, 2×) nicht mehr auf eine Seite. Optionen: (1) so lassen, (2) eine andere Zeile auf diesen Blättern kürzen (welche, entscheidest du), (3) die Abstände im PDF noch einmal etwas verkleinern.
- **F-41 Starter-Vorschaubild** (aus Runde 12, „·“-Liste Nr. 8): Die Zeile „1:1:1, am Tag vor dem Backen, sonst alle 5–7 Tage“ steht noch auf der Starterseite im Kasten „Fütterung“. Darum ist sie auch im Vorschaubild geblieben. Soll sie an beiden Stellen weg, oder bleibt sie an beiden?
