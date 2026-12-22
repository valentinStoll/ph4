# Nachtrunde N9: Kleine Überraschungen

Agent N9, Stand 2026-12-22. Testseite: `/aesthetik/nacht/details/` (nur im Dev-Modus und im Ästhetik-Build). An der echten Seite ist nichts geändert.

## Oberste Leitlinie

Wortlaut von Valentin (2026-12-19). Gilt vor allem anderen.

> Was pH4 ist:
>
> - ein persönliches Notizbuch und eine Rezeptsammlung meiner eigenen, erprobten Sauerteig-Rezepte
> - optisch, stilistisch und ästhetisch verbindet es den Stil technischer Zeichnungen und eine brutalistische, minimalistische, moderne Ästhetik mit der traditionellen Handwerkskunst des Sauerteigbackens
>
> Ästhetik ist das wichtigste Wort. Nicht nur im Stil technischer Zeichnungen bleiben (das auch), sondern immer die Ästhetik der Seite im Blick haben: Brutalismus, Minimalismus, Inspiration aus Architektur, Mode und Kunst. Und im Kontrast dazu das Thema, die traditionelle Backkunst des Sauerteigs, in diese neue Ästhetik und technische Bildsprache übersetzen.

## Auftrag

Valentin, 2026-12-22, wörtlich: „Kleine Überraschungen: Details, die man erst beim zweiten Hinsehen entdeckt.“

## Der Gedanke

Ein Detail für den zweiten Blick ist kein Versteckspiel. Es ist eine Stelle, an der die Seite etwas genauer nimmt, als sie müsste. Wer es findet, soll denken: Das stimmt ja wirklich.

Daraus folgen drei Regeln:

1. **Es sagt etwas Wahres.** Über Sauerteig (ein Alter, ein pH-Wert, ein Teiggewicht) oder über die Seite selbst (ein Maßstab, eine Änderung, ein Stand).
2. **Es kommt aus der Bildsprache, die schon da ist.** Maßlinie, Schriftfeld, Stückliste, Bleistift, Blau zum Messen. Kein neues Element, kein neuer Farbton.
3. **Es ist still.** Kein Hinweis, kein Wort dazu, keine Bewegung. Ohne das Detail fehlt der Seite nichts.

## Was es schon gibt

Die Seite hat solche Stellen bereits. Nichts davon wird doppelt gebaut.

- Das Datum auf dem Typenschild wechselt jeden Tag um Mitternacht.
- Das Feld „stand“ im Anhänger kommt aus dem letzten Commit der Rezept-Datei.
- Die Schritte zählen in Zehnern (010, 020, 030), wie ein Arbeitsplan in der Fertigung.
- Das Mikrobiom-Bild der Starter-Seite hat einen Maßstab von 10 µm.
- Der Laib auf der 404-Seite ist flach.
- Im Zeitplan ist die Strecke im Kühlschrank schwarz, weil sie über Nacht läuft.

## Die zwölf Details

In der Reihenfolge, in der ich sie bauen würde.

| Nr. | Detail | Wo | Aufwand |
| --- | --- | --- | --- |
| N9-01 | Das Typenschild zählt die Tage | Starter, Typenschild | 1 h und Valentins Datum |
| N9-02 | Ein Maßstab, der stimmt | Startseite, Maßlinie unter dem Laib | 1–2 h |
| N9-03 | Die Fußlinie ist eine pH-Skala | jede Seite, Linie über dem Fuß | 0,5 h |
| N9-04 | Das Teiggewicht unter der Stückliste | Rezept, Stückliste | 1–2 h |
| N9-05 | Die Lochmarke auf dem Blatt | PDF, linker Rand | 15 min und alle PDFs neu bauen |
| N9-06 | Ein Dreieck, wo sich ein Rezept geändert hat | Rezept, Arbeitsplan und Anhänger | 2–3 h und Valentins Satz |
| N9-07 | Markieren heißt bemehlen | jede Seite, markierter Text | 10 min |
| N9-08 | Millimeterpapier in Millimetern | PDF, Papier | 0,5 h |
| N9-09 | Hilfslinien unter der Zeichnung | Rezept, Zeichnung der Schüssel | 1 h je Gegenstand |
| N9-10 | Die Winter-Notiz weiß, wann Winter ist | Starter, Handnotiz | 1 h |
| N9-11 | Die Wasserlinie der Hydration | Rezept, Anhänger | 0,5 h |
| N9-12 | Ein Schriftfeld für die, die in den Quelltext schauen | Konsole und Quelltext | 0,5 h |

### N9-01 Das Typenschild zählt die Tage

- **Was:** Im Feld „angesetzt“ steht das feste Datum. Rechts steht „tag 662“ (Beispiel). Die Zahl wächst jeden Tag um eins. Der Tag des Ansetzens ist Tag 1.
- **Warum:** Ein Starter hat ein Alter. Heute steht dort das Datum von heute. Die Gesamt-Durchsicht hat das schon bemerkt: Es liest sich wie „heute angesetzt“. Valentins Wunsch bleibt erfüllt: Das Schild ändert sich jeden Tag.
- **Bau:** `TypePlate.astro` und sein kleines Skript, ein Feld im Inhalt der Starter-Seite. Das Datum fehlt (`TODO(valentin)` in `Page.astro`). Auf der Testseite steht ein Beispiel in einem Datumsfeld, das Valentin überschreiben kann.
- **Am Handy:** Das Schild ist dort eine kleine Plakette. Die Zahl ist da, aber kaum lesbar. Das ist so gewollt (Valentin, 2026-12-21).

### N9-02 Ein Maßstab, der stimmt

- **Was:** Hinter „ca. 25 × 20 cm“ steht „· m 1:1,6“. Die Zahl wird im Browser gerechnet: 25 cm geteilt durch die Länge der Maßlinie in CSS-Zentimetern. Sie läuft mit, wenn das Fenster schmaler wird. Am Handy steht dort etwa 1:2,7.
- **Warum:** Jede technische Zeichnung nennt ihren Maßstab. Hier ist er gemessen.
- **Grenze:** Ein CSS-Zentimeter ist nur auf Papier genau ein Zentimeter. Am Bildschirm ist der Maßstab der, den der Browser meint. Das ist ehrlich genug, sollte aber niemand mit dem Lineal prüfen.
- **Bau:** `DimensionLine.astro` bekommt die Länge in Zentimetern und ein kleines Skript. Die Maßlinie ist heute etwa 8 % breiter als der gezeichnete Laib. Für einen ehrlichen Maßstab muss sie an seinen Rändern enden.
- **Nicht auf den Rezeptseiten:** Dort steht die Maßlinie unter einem Foto. Ein Foto hat keinen Maßstab.

### N9-03 Die Fußlinie ist eine pH-Skala

- **Was:** 15 kurze Striche hängen an der Linie über dem Fuß, von 0 bis 14. Der Strich bei 4 ist länger und blau. Keine Zahl, kein Wort.
- **Warum:** Ein reifer Sauerteig liegt bei etwa pH 4 (in der Literatur 3,5 bis 4,3). Der Name der Seite steht so in jeder Fußlinie, ohne dass ihn jemand erklärt.
- **Bau:** Nur `Footer.astro`. Verträgt sich mit Z-05 (Schriftfeld am Fuß): Dann ist die Skala dessen obere Linie.
- **Nachgeschlagen vor dem Einbau (E5, 2026-12-22):** Valentin: „Bei N9-03 den pH-Wert vor dem Einbau nachschlagen, falls dort eine Zahl steht.“ Die Skala zeigt keine Zahl, aber die Marke steht bei 4. Das stimmt:
  - Oshiro, Tanaka, Zendo, Nakayama (2020): Impact of pH on succession of sourdough lactic acid bacteria communities and their fermentation properties. Bioscience of Microbiota, Food and Health 39(3), 152–159, doi:10.12938/bmfh.2019-038. Der pH fällt, bis die Milchsäurebakterien sich eingependelt haben, „eventually reaching a pH of approximately 4.0“; im Versuch ab der 4. Auffrischung stets 4,0.
  - Sevgili, Can, Isler Ceyhan, Erkmen (2023): Molecular identification of LAB and yeasts from traditional sourdoughs … Current Research in Food Science 6, 100479, doi:10.1016/j.crfs.2023.100479. Weizen-Sauerteige: pH 4,05 bis 4,80.
  - Die Spanne „3,5 bis 4,3“ oben habe ich in keiner wissenschaftlichen Quelle gefunden. Belegt ist: ein reifer Weizensauerteig liegt um pH 4, eher etwas darüber. Die Marke bleibt bei 4; der Satz „in der Literatur 3,5 bis 4,3“ ist so nicht belegt.

### N9-04 Das Teiggewicht unter der Stückliste

- **Was:** Eine Zeile mehr in der Stückliste: „Σ 1071 g Teig gesamt“, unter einer vollen Linie. Sie rechnet mit Mehl und Menge mit.
- **Warum:** Jede Stückliste endet mit dem Gesamtgewicht. Beim Backen ist es die Zahl für Gärkorb und Topf.
- **Bau:** `PartsList.astro` und `recipeControls.ts`. Das Wort „Teig gesamt“ ist ein Entwurf.
- **Am Handy:** Die Liste liegt im Blatt unten. Der Knopf „zeig mir wo“ rahmt dort den schwarzen Balken.

### N9-05 Die Lochmarke auf dem Blatt

- **Was:** Ein 5 mm langer Strich am linken Rand des PDF-Blatts, bei 148,5 mm.
- **Warum:** DIN 5008 setzt die Lochmarke auf die halbe Höhe des A4-Blatts. Dort legt man den Locher an. Dieselbe Marke ist die Mitte zum Falten auf A5.
- **Nebenbei gefunden, für N6:** Die Löcher selbst (Mitte 12 mm vom Rand, 80 mm Abstand) treffen heute die Stückliste oder die Zeilen darunter. Das Blatt hat keinen Heftrand.

### N9-06 Ein Dreieck, wo sich ein Rezept geändert hat

- **Was:** Ein kleines blaues Dreieck mit Buchstabe an der Nummer des geänderten Schritts. Derselbe Buchstabe hinter „stand“ im Anhänger. Darunter eine Zeile in Mono: Buchstabe, Datum, was sich geändert hat.
- **Warum:** So markieren technische Zeichnungen eine Änderung (Änderungsindex). Erprobte Rezepte ändern sich weiter.
- **Bau:** Ein Feld `änderungen` im Rezept (Schritt, Datum, ein Satz). Den Satz schreibt Valentin. Die Testseite zeigt einen neutralen Platzhalter an Schritt 060, das ist nur ein Beispiel.

### N9-07 Markieren heißt bemehlen

- **Was:** Markierter Text liegt auf der Wand und auf Schwarz auf Papierweiß. Auf den Blättern wird er schwarz mit heller Schrift.
- **Warum:** Das Blau des Betriebssystems ist die einzige Farbe der Seite, die nicht von Valentin ist.
- **Bau:** Vier Zeilen in `base.css`, nur vorhandene Töne (`--paper`, `--ink`).

### N9-08 Millimeterpapier in Millimetern

- **Was:** Das Raster im PDF wird von 8 und 40 px auf 2 mm und 1 cm gestellt.
- **Warum:** Auf dem gedruckten Blatt stimmt das Raster dann mit dem Lineal.
- **Grenze:** Nur im PDF. Am Bildschirm fallen 7,56 px zwischen die Pixel, die Linien würden weich.

### N9-09 Hilfslinien unter der Zeichnung

- **Was:** Ruht der Zeiger auf der Zeichnung der Schüssel, erscheinen dünne blaue Hilfslinien: Achse, Rand, Boden, die Lote der Wand. Am Handy schaltet ein Tipp sie an und aus.
- **Warum:** Es sind die Maße aus `shared-bowl.ts`, aus denen die Schüssel gezeichnet ist (Rand y 64, Boden y 119, Achse x 80).
- **Bau:** Nur die Schüssel ist gebaut (Zeichnungen 01 und 02). Topf, Blech, Glas und Gärkorb wären 3 bis 4 Stunden.
- **Schwäche:** Die Zeichnung ist 164 px breit. Die Linien sind fein und wirken erst, wenn man nah hinsieht.

### N9-10 Die Winter-Notiz weiß, wann Winter ist

- **Was:** In „im winter eher 4–6 h“ ist „winter“ von Dezember bis Februar mit Bleistift unterstrichen.
- **Warum:** Die Notiz gilt nur im Winter. Kein neuer Text, nur ein Strich.
- **Grenze:** Die Seite kennt den Monat, nicht die Küche. Mehr als dieser Strich wäre geraten.

### N9-11 Die Wasserlinie der Hydration

- **Was:** Die untere Linie des Felds „hydration“ ist blau, so weit wie die Zahl: bei 67 % zwei Drittel der Breite.
- **Schwäche:** Der Anhänger ist klein. Das schwächste Detail der Seite.

### N9-12 Ein Schriftfeld für die, die in den Quelltext schauen

- **Was:** In der Konsole und als Kommentar am Anfang des Quelltexts steht ein Schriftfeld aus Textzeichen: Blatt, Stand, Baudatum, Commit, Werkzeug, Ort des Quelltexts.
- **Warum:** pH4 ist auch ein Stück für das GitHub-Profil. Wer das beurteilt, öffnet die Konsole.
- **Bau:** `BaseLayout.astro`. Auf der Testseite steht das Feld wirklich in der Konsole. In einer Kopie ohne Git steht statt des Commits „ohne git gebaut“.

## Meine drei

1. **N9-01 Typenschild zählt die Tage.** Behebt eine Stelle, die heute falsch gelesen wird, und ist das persönlichste Detail. 1 Stunde und das Datum.
2. **N9-02 Maßstab.** Sieht am meisten nach technischer Zeichnung aus und rechnet wirklich. 1 bis 2 Stunden.
3. **N9-03 pH-Skala.** Der Name der Seite, still in jeder Fußlinie. Eine halbe Stunde.

Zusammen etwa drei Stunden. Danach N9-04 und N9-05, weil beide beim Backen und Abheften helfen. N9-07 kostet zehn Minuten und kann immer mit.

## Angesehen, nicht vorgeschlagen

- Blattnummer, die die Seiten zählt: steckt schon in Z-05 (Schriftfeld am Fuß mit allen neun Blättern).
- Krumen-Muster in den Fokus-Ecken: Schmuck.
- Aufnahmedatum unter den Fotos: Die bearbeiteten Fotos tragen kein Datum mehr. Das müsste `npm run fotos` mitgeben, und das ist Valentins Schritt.
- Notizen, die auf die Küchentemperatur reagieren: Die Seite kennt die Küche nicht.
- Druckansicht der Rezeptseite mit Schnittmarken: Zum Drucken gibt es das PDF. Schnittmarken an einem Blatt, das niemand schneidet, wären Kostüm.
- Ein Tab-Titel, der sich ändert, wenn man wegschaut: ein Spiel.

## Wie die Testseite gebaut ist

- Ordner `src/aesthetik/nacht/details/`:
  - `Page.astro`: die Testseite. Je Detail eine Karte mit Rahmen, Schalter „heute / mit detail“, Knopf „zeig mir wo“ und drei kurzen Texten.
  - `details.ts`: Titel, Ort und Texte der zwölf Details, die Auswahl und die Fragen.
  - `frameDetails.ts`: Je Detail eine Funktion, die es in die gerahmte echte Seite baut und wieder wegnimmt. Dazu die Stilregeln für den Rahmen.
  - `frameController.ts`: verdrahtet eine Karte (Rahmen laden, schalten, einrahmen).
- In jedem Rahmen läuft die echte Seite (gleiche Herkunft). Der Rahmen ist so breit wie das Fenster, damit die Seite ihr echtes Layout zeigt. Er ist 560 px hoch, weil die Seite unter 500 px Höhe ihre kompakten Fassungen zeigt.
- Zusatzschalter: Datum bei N9-01, Rahmenbreite bei N9-02, Monat bei N9-10.
- N9-07 markiert den Untertitel selbst, auch in „heute“. So sieht man beide Farben ohne Maus.
- Keine Bewegung, keine Bibliothek.
- Test: `tests/nacht-details.spec.ts`, 11 Fälle in 6 Projekten.

## Fragen an Valentin

1. N9-01 Typenschild zählt die Tage: ja oder nein? Wenn ja: An welchem Tag hast du den Starter angesetzt?
2. N9-01: „tag 1 000“ oder „1 000 tage“?
3. N9-02 Maßstab unter dem Laib: ja oder nein?
4. N9-03 pH-Skala am Fuß: ja oder nein?
5. N9-04 Teiggewicht unter der Stückliste: ja oder nein? Wort: „teig gesamt“ oder ein anderes?
6. N9-05 Lochmarke auf dem PDF: ja oder nein?
7. N9-06 Dreieck für Änderungen: ja oder nein?
8. N9-07 Auswahlfarbe: ja oder nein?
9. N9-08 echtes Millimeterpapier im PDF: ja oder nein?
10. N9-09 Hilfslinien: ja, nur Schüssel, oder nein?
11. N9-10 Strich unter „winter“: ja oder nein?
12. N9-11 Wasserlinie: ja oder nein?
13. N9-12 Schriftfeld in Konsole und Quelltext: ja oder nein?
