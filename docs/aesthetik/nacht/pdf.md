# Nachtrunde N6: PDF-Rezepte

Agent N6, Stand 2026-12-22. Testseite: `/aesthetik/nacht/pdf/` (nur im Dev-Modus und im Ästhetik-Build). An der echten Seite und an den echten PDF-Vorlagen ist nichts geändert.

## Oberste Leitlinie

Wortlaut von Valentin (2026-12-19). Gilt vor allem anderen.

> Was pH4 ist:
>
> - ein persönliches Notizbuch und eine Rezeptsammlung meiner eigenen, erprobten Sauerteig-Rezepte
> - optisch, stilistisch und ästhetisch verbindet es den Stil technischer Zeichnungen und eine brutalistische, minimalistische, moderne Ästhetik mit der traditionellen Handwerkskunst des Sauerteigbackens
>
> Ästhetik ist das wichtigste Wort. Nicht nur im Stil technischer Zeichnungen bleiben (das auch), sondern immer die Ästhetik der Seite im Blick haben: Brutalismus, Minimalismus, Inspiration aus Architektur, Mode und Kunst. Und im Kontrast dazu das Thema, die traditionelle Backkunst des Sauerteigs, in diese neue Ästhetik und technische Bildsprache übersetzen.

## Auftrag

Valentin, 2026-12-22, wörtlich: „PDF-Rezepte: prüfen, ob sie zum neuen Stand passen, und Gestaltungsvarianten zeigen."

## Wie die PDFs entstehen

- Eine Vorlage: `src/pages/pdf/[sheet].astro`. Sie baut eine Druckseite pro Rezept, Mehl, Plan und Menge. Das sind 150 Blätter.
- `scripts/build-pdfs.mjs` öffnet jede Druckseite in Chromium und druckt sie als PDF nach `dist/pdf/`. Passt ein Blatt nicht auf A4, bricht der Build ab.
- Die Zeilen des Blatts kommen aus `src/lib/pdfLines.ts`, Mengen und Zeiten aus denselben Rechnern wie die Rezeptseite.

## Wie ich geprüft habe

- Frischer Build in einer Kopie (`$TMPDIR/n-pdf`): 150 PDFs, 29,1 MB, kein Fehler.
- Die fertigen PDFs als Bild gerendert und neben die Rezeptseite bei 1280 gelegt. Die Ausschnitte stehen auf der Testseite.
- Alle 150 Druckseiten nach Text durchsucht.
- Farben gemessen, Tinte gezählt (Anteil dunkler Fläche auf dem Blatt).

### Was passt

- Tinte, Papier und Blau kommen aus denselben Werten wie die Seite.
- Schriften wie auf der Seite.
- Kein „TODO" und kein „entwurf" auf einem der 150 Blätter.
- Der Platzhalter-Tipp ist weg: 100 Blätter mit echtem Tipp, 50 ohne.
- Der Hinweis zur Backzeit steht auf 80 Blättern und endet auf „schätzung".
- Jedes Blatt hat genau eine Seite.

### Was nicht passt

| Nr.    | Befund                                                                                                           | Abhilfe                                           |
| ------ | ---------------------------------------------------------------------------------------------------------------- | ------------------------------------------------- |
| N6-P01 | „240 °C" steht als „24 0 °C" da. Alle 10 Ciabatta-Blätter. Die Handschrift setzt für die 4 nach einer 2 eine Variante mit breitem Abstand. | Ziffern ohne Varianten setzen (`"calt" 0`). Eine Zeile, eine halbe Stunde mit Tests. |
| N6-P02 | Die Betonspalte ist noch die alte, hellere Wand (179 statt 158 von 255).                                         | Bild neu ableiten, eine Stunde. Oder weglassen.   |
| N6-P03 | Die Stückliste hat die alte Form, nicht die der Seite.                                                           | Mit einem neuen Blatt erledigt.                   |
| N6-P04 | Keine Zeichnung auf dem Blatt. Stand und Hydration fehlen auch.                                                  | Mit einem neuen Blatt erledigt.                   |
| N6-P05 | Der Zeitplan fehlt. Auf der Seite ist er das größte Bauteil.                                                     | Mit einem neuen Blatt erledigt.                   |
| N6-P06 | Die Handschrift ist die Regel, nicht die Ausnahme. Auf der Seite ist sie die Randnotiz. Die Ziffern tanzen.      | Arbeitsplan setzen, Hand nur für Notizen.         |
| N6-P07 | Das Blatt ist für den Bildschirm gebaut: Fläche bis zum Rand, 14,5 % Tinte, das untere Drittel fast leer.        | Mit einem neuen Blatt erledigt.                   |

## Drei Entwürfe

Jeder Entwurf ist eine eigene Vorlage in `src/aesthetik/nacht/pdf/sheets/`. Jeder ist dreimal als echtes PDF gebaut: BR-01, BR-04 über Nacht mit doppelter Menge (das vollste Blatt) und BR-07. Die PDFs liegen in `src/aesthetik/nacht/pdf/samples/` und sind auf der Testseite verlinkt. Mengen, Zeiten und Temperaturen sind unverändert.

- **N6-A Zeichnungsblatt.** Das Blatt als technische Zeichnung: Heftrand mit Lochmarken, Arbeitsplan als gesetzte Tabelle, rechts Brotzeichnung mit Maß, Stückliste, ein Feld „notizen" und das Schriftfeld. Unten der Zeitplan. Die Hand bleibt für Randnotizen und die Unterschrift. Aufwand: etwa ein Tag.
- **N6-B Küchenblatt.** Für die Arbeitsplatte: große Schrift, Kästchen zum Abhaken, Ofentemperaturen in Plakatschrift, eine Tabelle „zeiten" mit freier Linie „bei mir". Keine Zeichnung. Aufwand: etwa ein Tag.
- **N6-C Taschenfalz.** A4, zweimal gefaltet zu A6: Titel mit Zeichnung, innen der Arbeitsplan über zwei Seiten, hinten die Stückliste. Aufwand: etwa anderthalb Tage, dazu eine Faltprobe auf Papier.

## Druck in Schwarzweiß

Tinte auf dem Blatt (BR-01): heute 14,5 %, A 8,2 %, B 9,6 %, C 6,6 %. Kein Entwurf druckt Fläche bis zum Rand. Das Blau trägt nirgends allein eine Bedeutung. Die Muster des Zeitplans sind Linien und Punkte, keine Grautöne, und bleiben im Laserdrucker lesbar. Die PDFs sind 45 bis 106 kB groß (heute rund 190 kB).

## Mein Urteil

1. A passt am besten zum neuen Stand. Es ist dieselbe Sprache wie die Rezeptseite und behebt P02 bis P07 auf einmal.
2. P01 sofort beheben, auch wenn das Blatt von heute bleibt.
3. B als zweites Blatt, wenn es zwei Knöpfe geben soll. C später.

## Neue Wörter (Entwurf)

„notizen", „zeiten", „bei mir", „falz 1", „falz 2". Alles andere sind Wörter der Seite oder des heutigen Blatts.

## Offen

- Gebaut sind 3 von 150 Blättern je Entwurf. Beim Einbau braucht es die Prüfung über alle 150.
- A: Wie viele Handnotizen passen, entscheidet heute ein fester Wert je Muster. Beim Einbau braucht es eine Regel, die misst.
- B: Die drei Schriftgrößen hängen an der Zeilenzahl. Die Schwellen sind an drei Blättern eingestellt.
- C: Die Faltfolge ist nur am Bildschirm geprüft, nicht auf Papier.
- Chromium macht aus SVG-Mustern im PDF ein Bild (5,7 MB). Die Entwürfe zeichnen die Muster deshalb als Linien.

## Neu bauen

In einer Kopie, nach `npm run build` und `npm run build:aesthetik`:

```
PLAYWRIGHT_BROWSERS_PATH=.playwright-browsers node src/aesthetik/nacht/pdf/make-samples.mjs
```

Das schreibt die Muster-PDFs nach `samples/` und die Bilder nach `assets/`. Es bricht ab, wenn ein Blatt überläuft oder mehr als eine Seite hat. Test: `tests/nacht-pdf.spec.ts`.

## Fragen an Valentin

1. Welches Blatt wird das PDF der Rezepte? (heute / A / B / C)
2. Soll es ein zweites Blatt als zweiten Knopf geben? (nein / A / B / C)
3. N6-P01: Das „24 0 °C" auf den Ciabatta-Blättern sofort beheben, auch wenn das Blatt von heute bleibt? (ja / nein)
4. A: Welche Handnotizen kommen aufs Blatt? (alle, die passen / nur eine wie heute / keine)
5. A: Das Feld „notizen" aus Millimeterpapier zum Selbstschreiben? (ja / nein)
6. A: Die Lochmarken am Heftrand? (ja / nein)
7. B: Kästchen zum Abhaken und die Linie „bei mir" für eigene Zeiten? (beides / nur kästchen / nein)
8. Alle Entwürfe nehmen die kurzen Blatt-Zeilen wie heute, gesetzt statt geschrieben. Oder lieber den vollen Text der Rezeptseite? (kurz / voll)
9. Neue Wörter auf den Blättern: „notizen", „zeiten", „bei mir", „falz 1", „falz 2". In Ordnung? (ja / ändern)
10. Der Starter hat kein Blatt. Ein eigenes ST-00 mit dem Fütterplan für die Kühlschranktür? (ja / nein)
