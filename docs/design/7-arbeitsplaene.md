# Design-Runde, Agent 7: Arbeitspläne und PDF-Texte

Stand: 2026-12-19, Branch `design/final`. Nichts gepusht, nichts deployt. Freier Speicher zu Beginn: 23 GB.

Kurz: Die Arbeitspläne stimmen mit deinen Notizen überein, und Webseite und PDF zeigen bei allen 120 Kombinationen dasselbe. Geändert habe ich fünf Stellen, alle an Form oder Wortlaut von Entwürfen, keine Menge, keine Zeit, keine Temperatur und keinen deiner Texte. Dazu kommen 13 neue Fragen an dich, die meisten zu Stellen, an denen eine Variante in deinen Notizen vom gemeinsamen Arbeitsplan abweicht.

## 1. Prüfumfang

Quellen: `incoming/rezepte-sauerteig.md` und `incoming/rezept-varianten.md`. Geprüft gegen `src/content/recipes/*.md` (Schritte, Dauer, `pdf:`-Kurzzeilen, Zeitplan, Randnotizen), `src/lib/pdfLines.ts`, `src/pages/pdf/[sheet].astro`, `src/lib/scaling.ts` und die gebaute Seite.

| Rezept | Varianten | Pläne | Mengen | Kombinationen |
|---|---|---|---|---|
| BR-01 Weizenbrot | Pain de Campagne, Weißbrot, Landbrot | Über Nacht, An einem Tag | 0,5× 1× 1,5× 2× | 24 |
| BR-02 Vollkornbrot | Dunkel mit Weizen + Dinkel, Dunkel mit Weizen, Hell mit Weizen + Dinkel, Hell mit Weizen | beide | alle vier | 32 |
| BR-03 Roggenmischbrot | Mischbrot, Bauernbrot | beide | alle vier | 16 |
| BR-04 Saatenbrot | eine | beide | alle vier | 8 |
| BR-05 Sauerteig-Toast | Buttertoast, Dinkelvollkorn, Weizenvollkorn | beide | alle vier | 24 |
| BR-06 Focaccia | eine | beide | alle vier | 8 |
| BR-07 Ciabatta | eine | beide | alle vier | 8 |
| Summe | 15 | 14 Pläne | | 120 |

Was bei jeder der 120 Kombinationen automatisch verglichen wurde (Webseite mit `?variante=…&plan=…&menge=…` gegen die Druckseite `/pdf/<blatt>/`):

- Die Seite zeigt die gewählte Variante und den gewählten Plan, und „PDF laden“ führt zum Blatt genau dieser Wahl.
- Stückliste: jede Menge auf der Webseite gleich der Menge im PDF.
- Kopf: Stückzahl („großer laib“, „2 toastbrote“ …), Korb oder Form, Planname und Gesamtdauer stehen gleich im PDF.
- Arbeitsplan: gleich viele Schritte wie Zeilen, jede Grammzahl im Schritt gleich der Grammzahl in der PDF-Zeile (auch skaliert), jede Dauer der Spalte „dauer“ gleich der Dauer rechts im PDF, Backzeit-Hinweis auf beiden gleich.

Ergebnis vor und nach meinen Änderungen: 120 geprüft, 0 Abweichungen.

Von Hand geprüft:

- Jeder der 14 Pläne Schritt für Schritt gegen deine Notizen: Reihenfolge, Zeiten, Temperaturen, Mengen im Text, Zutaten aller 15 Varianten.
- Jede `pdf:`-Kurzzeile gegen ihren Schritt (alle Zahlen der Kurzzeile kommen im Schritt vor).
- Jeder Zeitplan gegen den Arbeitsplan: Länge jedes Abschnitts gegen die Dauer des Schritts, Uhrzeiten gegen die Phase („morgens“, „mittags“ …), Striche für die Faltrunden, Notizen am Balken.
- Die Gesamtdauer im Kopf gegen den Zeitplan (siehe F-07 unten).
- Übrige PDF-Texte: Kopf, Stückliste, Zeile unter der Stückliste, „So mach ich's:“, Schlusssatz, Tipp, Unterschrift, eingekreister Wert.
- Angesehen: Arbeitsplan und Zeitplan auf der Webseite bei 1512 px (alle 7 Rezepte, beide Pläne bei Toast, Focaccia, Ciabatta) und 390 px, dazu 9 PDF-Druckseiten. Freier Platz über der Unterschrift auf allen 120 Blättern gemessen.

## 2. Umgesetzt

Screenshots liegen in `.shots/design/7-arbeitsplaene/vorher/` und `…/nachher/`, jeweils gleich benannt.

### 7.1 Ciabatta, PDF „Über Nacht“: „stockgare“ ergänzt (a024584)

- Wo: `src/content/recipes/br-07-ciabatta.md`, `pdf:`-Kurzzeile des Faltschritts.
- Vorher: „4× falten alle 30 min, nasse hände, nur bis +40 %“. Nachher: „stockgare, 4× falten alle 30 min, nasse hände, nur bis +40 %“.
- Warum: Ohne das Wort wusste man auf dem Blatt nicht, was nur bis +40 % gehen soll. Die Webseite sagt „Die Stockgare läuft hier nur bis etwa +40 % Volumen“, das Blatt „An einem Tag“ beginnt auch mit „stockgare“.
- Screenshots: `7.1-pdf-br-07-nacht.png`. Auf der Webseite ändert sich nur das kleine PDF-Vorschaubild.

### 7.2 Zeitplan „Über Nacht“ bei Toast, Focaccia, Ciabatta: Starter in zwei Abschnitten (aaef321)

- Wo: `schedule.segments` in `br-05-sauerteig-toast.md`, `br-06-focaccia.md`, `br-07-ciabatta.md` (und im unveröffentlichten `br-08-baguette.md`).
- Vorher: ein Abschnitt „starter, über nacht“ von 16 Stunden. Das Schild „starter über nacht“ stand hinter dem Strich „nochmal füttern“, also über dem Vormittag. Die „3–6 h“ aus dem Arbeitsplan fehlten im Zeitplan und in der Liste für Screenreader.
- Nachher: wie bei BR-01 bis BR-04 zwei Abschnitte, „starter, über nacht“ bis zum Füttern am Morgen und „starter, 3–6 h“ danach. Geteilt wird am vorhandenen Strich „nochmal füttern“.
- Keine Uhrzeit, kein Strich und keine Notiz hat sich geändert.
- Screenshots: `7.2-br-05-nacht-1512-zeit.png`, `7.2-br-06-nacht-1512-zeit.png`, `7.2-br-07-nacht-1512-zeit.png` und dieselben mit `390`.

### 7.3 Zeitplan: Schilder stoßen ohne JavaScript nicht mehr aneinander (251f444)

- Wo: `src/lib/schedule.ts`, Funktion `chipInsets`.
- Warum: Folge von 7.2. Beim Toast „Über Nacht“ stehen jetzt drei Schilder dicht hintereinander. Bei 768 und 800 px überlappten die ersten beiden, solange das Skript der Seite sie noch nicht angeordnet hatte (oder ganz ohne JavaScript). Der vorhandene Test B-088 hat das gemeldet.
- Was: Die Startposition eines Schilds rechnet jetzt mit ein, dass das nächste Schild selbst nach links geschoben sein kann. Wo das nicht vorkommt, bleibt alles wie vorher.
- Sichtbar mit JavaScript: nichts, darum keine Screenshots. Ohne JavaScript geprüft: alle 14 Zeitpläne bei 768, 800, 1024, 1280 und 1512 px, keine Überlappung.

### 7.4 PDF: „vorheizen“ steht überall gleich (349de0f)

- Wo: `pdf:`-Kurzzeilen des Backschritts in BR-01 bis BR-07.
- Vorher gab es vier Schreibweisen für dasselbe: „topf 50 min auf 250 °C vorheizen (während der stückgare)“ (An einem Tag), „topf 50 min auf 250 °C“ (Über Nacht), „ofen auf 200 °C“ und „ofen auf 220 °C“ (Toast, Focaccia), „240 °C mit blech + wasserschale“ (Ciabatta, ohne Ofen und ohne Verb).
- Nachher: „topf 50 min auf 250 °C vorheizen“, „ofen auf 200 °C vorheizen“, „ofen auf 220 °C vorheizen“, „ofen mit blech + wasserschale auf 240 °C vorheizen“. Die Webseite sagt in allen Schritten schon „vorheizen“.
- Alle 120 Blätter passen weiter auf A4. Beim Saatenbrot „Über Nacht“ bleibt die Zeile einzeilig, der freie Platz ist unverändert.
- Screenshots: `7.4-pdf-br-01-nacht.png`, `7.4-pdf-br-04-nacht-1-5x.png`, `7.4-pdf-br-05-tag.png`, `7.4-pdf-br-06-nacht.png`, `7.4-pdf-br-07-nacht.png`.

### 7.5 Toast, PDF: „auskühlen“ wie auf den anderen Blättern (5b3e459)

- Wo: `br-05-sauerteig-toast.md`, `pdf:`-Kurzzeile des letzten Schritts, beide Pläne.
- Vorher: „sofort stürzen, 2 h auskühlen lassen“. Nachher: „sofort stürzen, 2 h auskühlen“.
- Warum: Alle anderen Blätter schreiben „auskühlen“ ohne „lassen“ („mind. 2 h auf dem gitter auskühlen“, „sofort aus der form, auskühlen“).
- Screenshots: `7.5-pdf-br-05-tag.png`.

### Versucht und nicht umgesetzt

- Saatenbrot, Zeitplan „Über Nacht“, erste Notiz „starter füttern, quellstück ansetzen“: Alle anderen Rezepte schreiben am Vorabend „starter raus, füttern“. Mit „starter raus, füttern, quellstück ansetzen“ überlappt die Notiz am Handy die nächste (Test `schedule-notes`). Nicht committet, siehe Frage A7-10.

## 3. Valentin fragen

Neue Fragen heißen A7-01 bis A7-13. Bekannte Fragen aus `docs/review/5-ergebnis.md` stelle ich nicht neu; wo ich etwas Neues dazu gefunden habe, steht es unter „Neue Fakten zu offenen Fragen“.

### Varianten, die in deinen Notizen vom Plan abweichen

Der Arbeitsplan ist je Rezept für alle Varianten gleich. In `rezept-varianten.md` stehen bei vier Varianten eigene Angaben, die auf der Seite fehlen. Beim Vollkornbrot gibt es schon eine Notiz, die nur bei den Dinkel-Varianten erscheint; so ließe sich das überall lösen.

- **A7-01 Landbrot (BR-01, 550 S-Fit + 1050):** Deine Notiz: Stockgare „eher 4,5–5,5 h“, und wenn sich der Teig beim ersten Falten fest anfühlt, beim Salz 10 g Wasser dazu. Seite und PDF: 5–6 h, kein Wasser-Hinweis. Optionen: (1) Notiz nur beim Landbrot, Wortlaut von dir, (2) lassen.
- **A7-02 Vollkornbrot nur mit Weizenvollkorn („Hell mit Weizen“, „Dunkel mit Weizen“):** Deine Notiz: „3–4 normale Faltrunden, ohne Dinkel reißt der Teig weniger“. Seite bei allen vier Varianten: „3 sanften Runden“, PDF „3× sanft falten“. Optionen: (1) bei den beiden Weizen-Varianten „3–4 Runden“, (2) lassen.
- **A7-03 Bauernbrot (BR-03, 1050):** Deine Notiz: Stockgare „eher 4–4,5 h“, früh die Fingerprobe machen. Seite und PDF: 4,5–5 h. Optionen wie bei A7-01.
- **A7-04 Toast mit Weizenvollkorn:** Deine Notiz nennt die kürzere Stockgare für „Vollkorn: 2,5–3,5 h“. Die Seite sagt sie nur für Dinkelvollkorn. Gilt sie auch für Weizenvollkorn?

### Lücken und kleine Unstimmigkeiten im Plan

- **A7-05 Roggenmischbrot, Stockgare ohne Ziel:** Alle anderen Laibe nennen im Schritt ein Volumen („bis etwa +50 %“, „+30–40 %“). Beim Roggenmischbrot steht nur die Zeit. In deiner Notiz steht „bis ca. +40–50 %“. Darum hat das PDF dort auch keinen eingekreisten Wert. Aufnehmen, ja oder nein?
- **A7-06 Toast, Knetschritt ohne Dauer:** „Salz zugeben und 10 min kneten … Butter stückweise einkneten“ hat in der Spalte „dauer“ nichts, im Zeitplan kommt das Kneten nicht vor (die Stockgare beginnt direkt nach dem Mischen). Soll dort eine Dauer stehen, und welche?
- **A7-07 Toast, Stockgare im Zeitplan:** „An einem Tag“ läuft sie von 10:30 bis 14:00 (3,5 h), „Über Nacht“ von 10:30 bis 14:30 (4 h). In deiner Notiz endet sie bei beiden um 14:00. Beides liegt in „3–4 h“. Angleichen auf 14:00, ja oder nein?
- **A7-08 Backschritt „Über Nacht“, Dauer „1,5 h“:** Beim Weizenbrot stimmt die Summe (50 min vorheizen + 40–45 min backen). Beim Vollkornbrot und Saatenbrot sind es 50 + 45–50 min, also 95–100 min, beim Roggenmischbrot 90–100 min. Optionen: (1) lassen, (2) „ca. 1,5 h“, (3) nur die Backzeit nennen wie im Plan „An einem Tag“.
- **A7-09 Focaccia, erster Faltstrich:** Im Zeitplan steht nach dem Mischen (13:00) alle 30 min ein Strich, der erste um 13:30. Die Notiz „dehnen & falten“ hängt am zweiten (14:00). Bei den anderen Rezepten hängt sie an der ersten Faltrunde. Faltest du das erste Mal nach 30 min oder nach einer Stunde?
- **A7-10 Saatenbrot, Notiz am Vorabend im Zeitplan:** „starter füttern, quellstück ansetzen“ statt „starter raus, füttern“ wie überall sonst. Die längere Fassung passt am Handy nicht. Optionen: (1) lassen, (2) ein kürzerer Wortlaut von dir.

### In deinen Notizen, aber nicht auf der Seite

- **A7-11 „An einem Tag“: Gärkorb vor dem Backen kühlen.** In `rezepte-sauerteig.md` steht zweimal: den Gärkorb die letzten 20–30 min in den Kühlschrank, dann schneidet es sich leichter. Im Plan „An einem Tag“ fehlt das. Die FAQ 25 dazu wurde in der Review-Runde gestrichen (P-05), mit dem Grund, die Zeiten stünden in keiner deiner Notizen. Das stimmt nicht: Die 20–30 min und der Kühlschrank stehen dort, nur das Gefrierfach nicht. Optionen: (1) als Schritt oder Randnotiz in den Plan, (2) FAQ 25 zurück, (3) weglassen.
- **A7-12 „Über Nacht“: warmer Teig.** Deine Notiz: Warmer Teig gärt im Kühlschrank noch weiter, darum schon bei etwa +30–40 % formen. Auf der Seite steht das nicht. Als Randnotiz aufnehmen, ja oder nein?
- **A7-13 Saatenbrot groß und Focaccia-Wasser.** (a) Für das große Saatenbrot (1,5×) hast du eigene Mengen notiert: 715 g T65, 580 g Wasser, 16 g Salz. Die Seite rechnet 713 g, 578 g, 16,5 g. Stört dich das? (b) Bei der Focaccia steht in deiner Notiz „390 g warmes Wasser“, auf der Seite „Wasser“. „Warm“ ergänzen?

### Neue Fakten zu offenen Fragen

- **F-01 Ciabatta-Streifen:** Deine Notiz teilt den Teig aus 500 g Mehl in 4 Streifen (für Sandwich-Brötchen in 8 Quadrate, 15–18 min). Das spricht für Option 1 (Kopf bei 1× „4 Ciabatta“).
- **F-02 Backzeit-Hinweis:** Fürs große Saatenbrot steht in deiner Notiz eine Zahl: 30–35 min ohne Deckel statt 25–30 min, also 5 min länger. Der Hinweis bei 1,5× sagt „grob 10 min länger“.
- **F-06 Toast bei 2×:** Deine Notiz beschreibt zwei Toasts mit einer Form: zweiten Teig ungeformt in den Kühlschrank, nach dem ersten Backen die Form abkühlen lassen, neu fetten, den zweiten formen und über Nacht in der Form kühlen. Auf der Seite steht davon nichts.
- **F-07 Gesamtdauer:** Nachgerechnet für alle 14 Pläne: Die Zahl im Kopf ist überall die Zeit vom Füttern am Morgen bis das Brot aus dem Ofen kommt, ohne Vorabend und ohne Auskühlen. Sie ist also in sich stimmig, nur anders gezählt als der Zeitplan.
- **F-08 Stockgare, zwei Zahlen:** Im PDF stehen beide in derselben Zeile, „(5–6 h ab starter)“ im Text und „4–5 h“ rechts. Bei der Ciabatta fehlt der Halbsatz in beiden Plänen, bei der Focaccia „Über Nacht“ auch (dort sind beide Zahlen gleich, 3–4 h).
- **F-11 und F-32 Temperaturen:** In deinen Notizen stehen die Werte schon: Zeiten für 22–24 °C Raum und 24–26 °C Teig, Toast warm bei 24–26 °C, Ciabatta-Stockgare bei 24 °C, Kerntemperatur mindestens 96 °C.
- **F-40 Saatenbrot-PDF:** Unverändert knapp. Auf den drei Nacht-Blättern (0,5×, 1,5×, 2×) bleiben 4 px über der Unterschrift, auf den drei Tag-Blättern 20 px. Jede Zeile, die dort umbricht, sprengt das Blatt.

## 4. Geprüft und in Ordnung

- **Mengen:** Die Zutaten aller 15 Varianten stimmen mit deinen Notizen überein. Die Mengen in den Schritten (Kochstück 25 g + 125 g, Quellstück 30 g + 60 g, 20 g Hanfsamen, 370 g + 30 g Wasser, 15 ml Öl) stimmen mit der Stückliste überein und wachsen bei jeder Menge gleich mit.
- **Reihenfolge:** Alle Pläne folgen deinem Grundablauf. Quellstück und Kochstück stehen vor dem Schritt, der sie braucht, mit genug Zeit zum Abkühlen.
- **Zeiten und Temperaturen:** Faltrunden, Stockgare, Stückgare, Kühlschrank, Backzeiten und Temperaturen stimmen mit den Notizen überein. Bekannte Ausnahme: Topf 50 statt 45 min vorheizen (deine Regel aus Runde 4).
- **Summen:** Stockgare im Schritt plus die Ruhezeiten nach Starter und Salz ergibt die Zahl „ab Starter“ (z. B. 4–5 h + 2 × 30 min = 5–6 h). Formen beim Saatenbrot 35 + 5 min = 40 min im Zeitplan. Jeder Abschnitt im Zeitplan liegt in der Spanne seines Schritts. Bei BR-01 bis BR-04 beginnt „ofen vorheizen“ im Zeitplan 50 min vor dem Einschießen.
- **Phasen:** Die Uhrzeiten im Zeitplan passen zu „vorabend“, „morgens“, „mittags“, „nachmittags“, „abends“, „tag 2“.
- **Webseite gegen PDF:** 120 von 120 gleich (siehe oben). Die PDF-Kurzzeilen enthalten keine Zahl, die nicht im Schritt steht.
- **Dauer im PDF:** Sie steht rechts, außer die Zeile nennt sie schon oder es ist der Backschritt. Das ist überall gleich umgesetzt.
- **Übrige PDF-Texte:** Kopf, Stückliste, Variante, Stückzahl, Korb, Plan und Dauer stimmen. Der Schlusssatz ist klein geschrieben. Eingekreist ist der erste Prozentwert des Blatts. Tipp: bei BR-01 bis BR-04 „gärkorb großzügig bemehlen“, bei Toast, Focaccia und Ciabatta der bekannte Platzhalter (F-39 b).
- **Handnotizen:** Wortlaut unverändert. Die bekannten Punkte dazu sind F-18 und F-19.
- **Lesbarkeit:** Arbeitsplan und Zeitplan bei 1512 und 390 px gut lesbar, keine abgeschnittenen Zeilen. Dass sich Notizen und Schilder nicht überlappen, prüfen die Tests `schedule-notes` und B-088.
- **Offen wie bekannt, nicht neu gefragt:** `TODO(valentin)` im Backzeit-Hinweis und im PDF-Tipp (F-02, F-39 b), „4 Streifen“ (F-01), „3 gleich schwere Stücke“ bei 2× (F-06), krumme Bereiche wie „15–23 g“ (F-17), Artikel im Saatenbrot-PDF (F-40).

## 5. Prüfungen

Vor jedem Commit: `npm run build` (120 PDFs, kein „does not fit“, keine Fehler, keine Warnungen), `npm run check` (0 Fehler, 0 Warnungen, 0 Hinweise), `npx prettier --check .` (sauber), `npm run test:content` (4 von 4) und die betroffenen Playwright-Tests.

| Commit | Was | Playwright-Tests vor dem Commit |
|---|---|---|
| a024584 | 7.1 | 358 bestanden, 0 fehlgeschlagen (pdf, bugs-j, recipe, round12, review) |
| aaef321 | 7.2 | 738 bestanden, 0 fehlgeschlagen (schedule, schedule-notes, recipe, round5, round8, published, accessibility) |
| 251f444 | 7.3 | 354 bestanden, 0 fehlgeschlagen (bugs-j mit B-088, schedule, schedule-notes, recipe, regression, landscape, bugs-k, bugs-l) |
| 349de0f | 7.4 | 969 bestanden, 0 fehlgeschlagen (pdf, bugs-j, recipe, round12, review, regression, round5, bugs-k, bugs-l, round8) |
| 5b3e459 | 7.5 | 382 bestanden, 0 fehlgeschlagen (pdf, bugs-j, recipe, round12, review, regression) |
| 56aefc7 | `docs/TEXTE.md` neu erzeugt | 1423 Texte, vorher 1420 (drei Zeitplan-Abschnitte mehr aus 7.2) |

Ein Fehler von mir dabei: Vor dem Commit 7.2 lief `bugs-j` nicht mit. Der Test B-088 darin schlug danach fehl (Toast „Über Nacht“ bei 768 und 800 px). 7.3 behebt das, seitdem ist er grün.

Volle Suite nach dem letzten Commit: 2937 bestanden, 0 fehlgeschlagen, 891 übersprungen (6,8 min). Das sind dieselben Zahlen wie nach der Review-Runde.

Tests und Vergleichsbilder: Kein Test wurde angepasst. Kein Vergleichsbild wurde erneuert: `pdf-br-01` weicht durch das Wort „vorheizen“ um weniger als 1 % ab und besteht weiter, das gespeicherte Bild zeigt also noch die alte Zeile.

PDF-Abstände: nicht angefasst.

Hinweis zu den Commits: Als Co-Autor steht „Claude Fable 5.2“ in den Commits, nicht „Claude Opus 5.5“ wie in den Runden davor. Das ist das Modell, das diese Commits geschrieben hat.
