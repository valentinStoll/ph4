# Nachtrunde N4: Erster Eindruck

> Was pH4 ist:
>
> - ein persönliches Notizbuch und eine Rezeptsammlung meiner eigenen, erprobten Sauerteig-Rezepte
> - optisch, stilistisch und ästhetisch verbindet es den Stil technischer Zeichnungen und eine brutalistische, minimalistische, moderne Ästhetik mit der traditionellen Handwerkskunst des Sauerteigbackens
>
> Ästhetik ist das wichtigste Wort. Nicht nur im Stil technischer Zeichnungen bleiben (das auch), sondern immer die Ästhetik der Seite im Blick haben: Brutalismus, Minimalismus, Inspiration aus Architektur, Mode und Kunst. Und im Kontrast dazu das Thema, die traditionelle Backkunst des Sauerteigs, in diese neue Ästhetik und technische Bildsprache übersetzen.

Auftrag (Valentin, 2026-12-22, sinngemäß): „Erster Eindruck: nicht nur der Kopf der Startseite, sondern überall. Stellen, bei denen man beim ersten Sehen denkt ‚wow, das ist stark‘: richtig durchdacht, richtig schön, richtig gut designed, richtig ästhetisch. Entwürfe dafür.“

Stand 2026-12-22, Modell Fable. Nur Entwürfe. An der echten Seite ist nichts geändert.

## Wo man es ansieht

- Testseite: `PH4_AESTHETIK=1 npm run dev`, dann `http://localhost:4321/aesthetik/nacht/erster-eindruck/`.
- Quelle: `src/aesthetik/nacht/erster-eindruck/`.
- Bilder der Entwürfe: `.shots/nacht/erster-eindruck/` (nicht im Repo). Die Seiten von heute liegen in `heute/`.

## Wie die Seite gebaut ist

- Pro Seite der erste Bildschirm, bei 1280 × 800 und bei 390 × 844.
- „heute“ ist die echte Seite in einem Rahmen.
- „entwurf“ ist ein gezeichnetes Blatt in fester Größe, das auf die Breite verkleinert wird.
- Was ein Entwurf ändert, ist neu gebaut. Was er lässt, ist aus der echten Seite ausgeschnitten (`assets/`, gemacht mit `make-layers.mjs`). Das ist also Pixel für Pixel die Seite von heute.
- Texte, Mengen, Zeiten, Maße und Fotos sind die echten. Kein Foto ist beschnitten.
- Nichts bewegt sich. Was sich bewegen würde, steht unten.

## Was heute beim ersten Sehen auffällt

- **Startseite:** Logo und Laib stehen nebeneinander. Beide sind stark, aber sie haben nichts miteinander zu tun. Am Handy schneidet der Rand den Laib ab.
- **Rezept ohne Foto:** Der erste Bildschirm ist ein leerer gestrichelter Rahmen. Das ist der schwächste erste Eindruck der Seite.
- **Rezept mit Foto:** ordentlich, aber wie jede Rezeptseite. Der Name ist groß, füllt die Seite aber nicht.
- **Starter:** vier Dinge etwa gleich groß (Glas, Anhänger, Typenschild, Zeilen). Kein Bild führt.
- **Mehl:** gut gegliedert. Der Titel ist das Unauffälligste auf dem Bildschirm.
- **Was ich gelernt habe:** Man sieht vier Fragen. Was es sonst gibt, zeigt erst langes Scrollen.
- **Equipment:** zugeklappt in einer Frage. Der erste Eindruck ist eine Zeile.
- **Datenschutz:** eine Textseite.
- **404:** hat schon einen Witz, der Laib ist aber blass und steht ohne Bezug daneben.

## Die Entwürfe

| Nr. | Seite | Name | Was sich ändert | Aufwand |
| --- | --- | --- | --- | --- |
| N4-01 | Startseite | Der Laib steht vor der Wand | Logo fast doppelt so groß, auf die Wand gemalt. Der Laib steht davor und verdeckt ein Stück der 4. Am Handy ist der ganze Laib im ersten Bildschirm. | etwa 1 Tag |
| N4-02 | Rezept ohne Foto | Maßblatt | Statt des leeren Rahmens ein Blatt mit dem Laib in drei Ansichten und seinen Maßen. | etwa ½ Tag |
| N4-03 | Rezept mit Foto | Plakatkopf | Schwarzer Block von oben, der Name in Papierfarbe über die ganze Breite, das Foto halb auf dem Block. | 1 bis 1½ Tage |
| N4-04 | Starter | Dunkelfeld | Eine große schwarze Scheibe: der Starter unter dem Mikroskop, 900 Stäbchen und 9 Hefezellen im echten Maßstab. | etwa ½ Tag |
| N4-05 | Mehl | Durch die Schablone | Der Titel ist mit Mehl auf eine schwarze Platte gestäubt. | etwa ½ Tag |
| N4-06 | Was ich gelernt habe | Register | Der Abschnitt beginnt mit seinem Inhaltsverzeichnis: vier Spalten, alle 21 Fragen auf einem Bildschirm. | etwa 1 Tag |
| N4-07 | Equipment | Werkzeugwand | Eine schwarze Platte mit den acht Teilen als helle Zeichnungen, sichtbar ohne Aufklappen. | etwa ½ Tag |
| N4-08 | Datenschutz | Dreimal null | Drei große Nullen vor dem Text: Cookies, Tracking, Schriften von fremden Servern. | 1 Stunde |
| N4-09 | 404 | Soll und Ist | Der flache Laib unter dem gestrichelten Umriss des Laibs, der er hätte werden sollen, mit zwei Maßen. | 1 bis 2 Stunden |

### N4-01 Der Laib steht vor der Wand

- Woher: Titelseiten von Magazinen, auf denen der Kopf den Schriftzug verdeckt. Schablonenschrift auf Sichtbeton.
- Warum es zu pH4 passt: Das Kühle (Wand, Schablone) und das Warme (der Laib) liegen zum ersten Mal übereinander statt nebeneinander. Tiefe entsteht nur durch Verdecken, ohne Schatten.
- Bauen: Der Laib braucht eine geschlossene Form, sonst scheint das Logo zwischen den Punkten durch. Im Entwurf ist das eine Maske (`assets/loaf-mask.webp`, gemacht mit `make-loaf-mask.mjs`), gefüllt mit demselben Beton an derselben Stelle. Für die Animation muss die Maske mit dem Laib wachsen: am einfachsten zeichnet die Leinwand die Form selbst mit.
- Bewegung: keine neue. Der Laib geht wie heute auf, dabei schiebt er sich vor die 4.
- Risiko: Die 4 ist teilweise verdeckt. Das Logo steht aber unverdeckt im Menü direkt darüber.

### N4-02 Maßblatt

- Woher: Dreitafelprojektion, das Maßblatt eines Bauteils.
- Warum es zu pH4 passt: Es ist die Leitlinie in einem Bild, Brot gezeichnet wie ein Bauteil. Und es ist ehrlich: kein Foto, aber auch kein Loch.
- Bauen: eine Komponente, die aus `loaf.lengthCm`, `widthCm` und `heightCm` des Rezepts zeichnet. Drei Formen: ovaler Laib, runder Laib, Kasten. Focaccia und Ciabatta haben noch keine Maße, dort bleibt der Rahmen.
- Die Linien sind die der Zeichnungs-Familie: Teig mit 1 px, Punktraster „Teig“, Strichpunkt für die Mitte, Blau für das eine Maß.
- Kommt ein Foto, verschwindet das Blatt von selbst. Es könnte auch bleiben, als zweites Bild weiter unten (Frage).

### N4-03 Plakatkopf

- Woher: Valentins Rückmeldung zu Monolith: „Den oberen Bereich (Kopf) und die Plakatschrift finde ich sehr cool, auch auf der Rezeptseite.“
- Was vermieden ist: die vielen schwarzen Blöcke weiter unten. Schwarz gibt es einmal, oben.
- Bauen: Die Schrift muss sich an die Namenslänge anpassen. „Focaccia“ wird sehr groß, „Roggenmischbrot“ kleiner. Das geht ohne Skript mit festen Größen je Rezept oder mit Container-Einheiten. Menü, Anhänger und Fokus-Ecken müssen auf Schwarz geprüft werden.
- Fassung b (nicht gezeichnet): dieselbe Schrift über die ganze Breite, aber Tinte auf Beton, ohne Block.

### N4-04 Dunkelfeld

- Woher: Dunkelfeld-Mikroskopie, Makro. Das kleine Kultur-Feld der Starter-Seite, das Valentin „cool“ fand.
- Warum es zu pH4 passt: Der Satz daneben sagt, dass im Starter Hefen und Bakterien leben. Das Bild zeigt genau das, im echten Maßstab (4 px pro µm) und im echten Verhältnis (100 zu 1). Es ist das einzige große Schwarz, und es bedeutet etwas.
- Bauen: reine SVG, beim Bauen gerechnet, kein Skript im Browser. Das Glas mit den drei Zeilen rückt einen Bildschirm tiefer.
- Bewegung, wenn gewünscht: keine. Ein Wimmeln wäre Dekoration.

### N4-05 Durch die Schablone

- Woher: Mehl, das durch eine Schablone auf den Laib gestäubt wird. Valentins Satz zum Mehlstaub im Hintergrund.
- Bauen: am besten als fertiges Bild je Breite. Der echte Titel bleibt als Text im Code. Kontrast Papier auf Schwarz ist hoch.
- Auf der Testseite zeichnet ein kleines Skript die Körnchen (`flourTitle.ts`), immer gleich.

### N4-06 Register

- Woher: das Inhaltsverzeichnis einer Monografie, die Kapitelfelder der Mehl-Seite.
- Bauen: Die Antworten brauchen einen Ort. Vorschlag: Ein Klick öffnet die Frage in ihrer Spalte, wie heute das Plus.
- Die drei Arten (ging schief, Abkürzung, Faustregel) sind kleine Zeichen vor der Frage statt Etiketten rechts.

### N4-07 Werkzeugwand

- Woher: die Werkzeugwand einer Werkstatt, Typologie-Reihen.
- Die Zeichnungen sind die von heute, unverändert. Nur Tinte und Papier sind getauscht.
- Wo die Platte steht und wie der Abschnitt innen aussieht, gehört zur Equipment-Seite der Nachtrunde (N8).

### N4-08 Dreimal null

- Woher: Schweizer Plakat, eine Zahl als Bild.
- Die drei Wörter unter den Nullen sind neu („cookies“, „tracking“, „schriften von fremden servern“), gebildet aus Valentins Satz. Der Text der Seite bleibt gleich.
- **Geprüft vor dem Einbau (E5, 2026-12-22)**, Valentin: „sofern das stimmt. Prüf, wofür die drei Nullen stehen und ob jede davon wahr ist.“ Alle drei stimmen:
  - Cookies 0: Kein Skript der Seite setzt `document.cookie`, keine Seite und keine Datei setzt ein Cookie. GitHub Pages liefert nur statische Dateien.
  - Tracking 0: keine Statistik, kein Pixel, kein fremdes Skript.
  - Schriften von fremden Servern 0: Alle Schriften liegen auf der Seite selbst (`@fontsource`). Die einzigen fremden Adressen im Bau sind gewöhnliche Links (GitHub), die erst beim Klick laden.
  - Was die Seite im Browser speichert, ist weder Cookie noch Tracking: `sessionStorage` für den Weg zurück zur Rezeptzeile und für das Lesezeichen im Arbeitsplan (N5-03c, E4; beides steht im Text der Seite, der Satz zum Lesezeichen ist ein Entwurf). Die Testseite `/test/transitions/` schreibt `localStorage` „ph4-transition“, aber nur, wenn man dort eine Variante wählt. Die Server-Logs von GitHub stehen im Abschnitt Hosting; sie gehören zu keiner der drei Nullen.

### N4-09 Soll und Ist

- Woher: die Sprache der eigenen Zeichnungen. Gestrichelt heißt „erwartet“, Blau ist das eine Maß.
- Ohne Zahlen: Der Laib ist schräg gezeichnet, eine Höhe in Zentimetern wäre erfunden.

## Meine drei

1. **N4-02 Maßblatt.** Behebt den schwächsten ersten Eindruck, der auf mehreren Rezepten steht. Etwa ein halber Tag.
2. **N4-01 Der Laib vor der Wand.** Die Seite, die jeder sieht. Alles dafür ist schon da. Etwa ein Tag, das meiste für die Animation mit Maske.
3. **N4-04 Dunkelfeld.** Das stärkste neue Bild der Runde. Etwa ein halber Tag.

Am billigsten: N4-08 und N4-09, zusammen ein halber Vormittag.

Vorsicht bei der Summe: N4-03, N4-05 und N4-07 bringen jeweils eine schwarze Fläche. Alle drei zusammen wären wieder „too much“. Mit N4-04 als dem einen Schwarz würde ich von diesen dreien höchstens eine nehmen.

## Neue Wörter (alle Entwurf)

| Wo | Wörter |
| --- | --- |
| N4-02 | „von vorn, von oben, von der seite“ |
| N4-04 | „1 hefe auf 100 milchsäurebakterien“ |
| N4-06 | „4 fragen“, „6 fragen“, „7 fragen“ |
| N4-07 | „8 teile, ein maßstab“ |
| N4-08 | „cookies“, „tracking“, „schriften von fremden servern“ |
| N4-09 | „soll“, „ist“ |

## Fragen an Valentin

1. N4-01 Startseite: Laib vor das Logo stellen? (ja / nein)
2. N4-01: Darf der Laib ein Stück der 4 verdecken, oder soll er nur bis an die Buchstaben heran? (verdecken / heran)
3. N4-02 Maßblatt statt leerem Rahmen auf allen Rezepten ohne Foto? (ja / nein)
4. N4-02: Soll das Maßblatt auch bei Rezepten mit Foto vorkommen, weiter unten als zweites Bild? (ja / nein)
5. N4-03 Plakatkopf auf den Rezeptseiten: (a) so, schwarz, (b) nur die große Schrift, ohne Schwarz, (c) nein?
6. N4-04 Dunkelfeld oben auf der Starter-Seite? (ja / nein) Wenn ja: Bleibt das kleine Mikroskop-Bild unten? (bleibt / weg)
7. N4-05 Titel der Mehl-Seite aus Mehl? (ja / nein)
8. N4-06 Register als Anfang von „Was ich gelernt habe“? (ja / nein)
9. N4-07 Equipment als eigene Platte: (a) eigener Abschnitt auf der Startseite, (b) oben in der Frage, (c) nein?
10. N4-08 Dreimal null auf der Datenschutz-Seite? (ja / nein)
11. N4-09 Soll und Ist auf der 404-Seite? (ja / nein)

## Hinweise

- Im Auftrag an mich stand „Rot als die eine Signalfarbe“. Die Seite hat Blau (`--accent`). Ich habe Blau genommen.
- Die Ebenen in `assets/` sind Bilder des Stands von heute. Ändert sich die echte Seite, zeigen die Entwürfe den alten Stand, bis `make-layers.mjs` neu läuft (in einer Baukopie mit `dist/`).
- Die „heute“-Rahmen laden die echten Seiten. Der Rahmen für 404 ruft absichtlich eine Adresse auf, die es nicht gibt.
