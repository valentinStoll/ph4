# Ästhetik-Runde: sechs weitere Gesamtrichtungen

Agent 32, Stand 2026-12-21. Nur Skizzen. Auf der Seite ändert sich nichts. Gebaut wird erst nach Valentins Entscheidung.

## Oberste Leitlinie

Wortlaut von Valentin (2026-12-19). Gilt vor allem anderen.

> Was pH4 ist:
>
> - ein persönliches Notizbuch und eine Rezeptsammlung meiner eigenen, erprobten Sauerteig-Rezepte
> - optisch, stilistisch und ästhetisch verbindet es den Stil technischer Zeichnungen und eine brutalistische, minimalistische, moderne Ästhetik mit der traditionellen Handwerkskunst des Sauerteigbackens
>
> Ästhetik ist das wichtigste Wort. Nicht nur im Stil technischer Zeichnungen bleiben (das auch), sondern immer die Ästhetik der Seite im Blick haben: Brutalismus, Minimalismus, Inspiration aus Architektur, Mode und Kunst. Und im Kontrast dazu das Thema, die traditionelle Backkunst des Sauerteigs, in diese neue Ästhetik und technische Bildsprache übersetzen.

## Warum dieses Dokument

Valentin, 2026-12-21: „Die Gesamtrichtungen sind viel eher, was ich will, als die Einzelfassungen.“ Er will mehr davon, in zwei Arten:

- **Art a:** etwas komplett anderes, mutig und deutlich verschieden.
- **Art b:** die bestehende Seite, deutlich in einem anderen Stil, als hätte ein anderer Designer daran gearbeitet.

Hier sind sechs Richtungen, drei von jeder Art. Sie sind bewusst anders als Bauplan, Monolith und Katalog von Agent 30.

| Richtung | Art | Die Seite ist … | Die Hand / die Quelle |
| --- | --- | --- | --- |
| a1 Fachblatt | a | ein Sonderdruck aus einer Fachzeitschrift | Wissenschafts-Satz der 1960er und 70er |
| a2 Fahrplan | a | eine Abfahrtstafel und ein Liniennetz | Verkehrs-Leitsysteme: Aicher, Vignelli, SBB |
| a3 Kopierheft | a | ein Künstlerbuch im Zweifarben-Risodruck | Dieter Roth, Ed Ruscha, Karel Martens |
| b1 Raster | b | die heutige Seite, gesetzt von einem Schweizer Typografen | Müller-Brockmann, Ruder, Crouwel |
| b2 Magazin | b | die heutige Seite, gesetzt von einem Art Director eines Modemagazins | Fantastic Man, 032c, Self Service |
| b3 Tafel | b | die heutige Seite, als Präsentationstafeln eines Architekturbüros | OFFICE KGDVS, Tschumi, Caruso St John |

## Kurz

- **a1 Fachblatt:** Serifenschrift, Abbildungen mit „Abb. 1“, Tabellen mit drei Linien, eine Schmuckfarbe Rostbraun. Leise, gelehrt, sehr lesbar.
- **a2 Fahrplan:** dunkle Abfahrtstafel, der Zeitplan als farbige Linie mit Haltestellen. Am klarsten für die Küche, am weitesten weg vom Papier.
- **a3 Kopierheft:** Doppelseiten mit Falz und Heftklammern, Blau und Orange übereinander, Fotos eingeklebt. Am meisten Kunst, am wenigsten Werkzeug.
- **b1 Raster:** die heutige Seite, nur strenger. Ein sichtbares Raster, eine Schrift in fünf Größen, Blau nur für Maße und den Backschritt. Am nächsten an heute.
- **b2 Magazin:** die heutige Seite als Modeheft. Große Serifenschrift, Logo über die ganze Breite, viel Luft, ein blauer Backschritt über die ganze Seite. Am elegantesten, am längsten.
- **b3 Tafel:** die heutige Seite als Folge von Tafeln mit Schriftfeld. Flächen in Salbei, Sand und Rosé, Maßlinien, die Stückliste als Flächen-Diagramm. Am ruhigsten.
- **Meine Empfehlung:** b1 Raster als Gerüst, mit dem Zeitplan aus a2 und den Tabellen aus a1. Begründung am Ende.

## Die Skizzen

- 36 Bilder in `.shots/aesthetik/32/` (nicht im Repo), ganze Seiten bei 1512 und 390 px:
  - `a1-fachblatt-home-1512.png`, `a1-fachblatt-rezept-1512.png`, `a1-fachblatt-mehl-1512.png`, dazu je `-390.png`;
  - `a2-fahrplan-…`, `a3-kopierheft-…`, `b1-raster-…`, `b2-magazin-…`, `b3-tafel-…`, genauso benannt.
- Es sind statische Nachbauten, keine Bildschirmfotos der Seite. Sie stehen in der Arbeitskopie `ae-32` (`s32/a1.mjs` bis `s32/b3.mjs`, gebaut mit `s32/build32.mjs`).
- Echt sind: alle Texte, Mengen, Zeiten und Temperaturen, die Fotos, die Schriften, der Punkt-Laib, die Mehltüten, die Brot-Umrisse, die Arbeitsschritt-Zeichnungen, das Zeichen-Glas, die PDF-Vorschau.
- Die Rezeptseite zeigt Weizenbrot in der Fassung Landbrot (290 g 550 S-Fit, 285 g 1050, 375 g Wasser, 120 g Starter, 11 g Salz), weil es dazu Fotos gibt.
- „Mehl“ zeigt die drei Mehl-Abschnitte aufgeklappt. Im Finder ist nur die erste Tüte gewählt.
- Kein Foto ist beschnitten, gefärbt oder gefiltert. Wo eine Richtung färbt (a1, a3), färbt sie nur Zeichnungen und den Punkt-Laib.
- Bei 390 px läuft keine Seite seitlich über (geprüft: `scrollWidth` gleich Fensterbreite, alle 18 Bilder).
- Bewegung ist nicht gebaut, nur beschrieben.
- Die Skizzen zeigen die Richtung, nicht den Feinschliff. Kleine Enge (Beschriftungen am Zeitplan, Tabellen am Handy) gibt es noch.

### Schriften

Neu und alle unter der SIL Open Font License 1.1, selbst hostbar über `@fontsource`:

| Schrift | In | Wofür |
| --- | --- | --- |
| Newsreader (Production Type) | a1 | Text und Titel |
| Overpass (Delve Withrington, nach Highway Gothic) | a2 | alles außer Zahlen |
| Instrument Serif (Instrument) | b2 | Titel, Zahlen, Zitate |

Sonst nur die heutigen: Big Shoulders Stencil und Display, Schibsted Grotesk, Martian Mono, Caveat.

### Entwürfe in den Skizzen

Neue Wörter, die nicht auf der Seite stehen. Alle nur Vorschlag.

| Richtung | Neue Wörter |
| --- | --- |
| a1 Fachblatt | „Abb. 1“ bis „Abb. 8“, „Tab. 1“, „Tab. 2“, „Taf. I“, „Abfrage“, „Methode“, „Sonderdruck“, „fassung“, „zeit / zustand“, „ab 11 g für Brot“ als Linie im Diagramm |
| a2 Fahrplan | „zuerst“ als Plan beim Starter, die Spaltenköpfe der Tafel (linie, ziel, dauer, plan), „fehlt“, Uhrzeiten im Arbeitsplan (abgeleitet aus dem Beispiel-Zeitplan, Start 21:00), „ab 11 g für Brot“ |
| a3 Kopierheft | Seitenzahlen, „pH4 · notizbuch“ auf dem Umschlag, der Legenden-Text am Zeitplan, Stempel „foto folgt“ |
| b1 Raster | Abschnitts-Kürzel in der linken Spalte (z. B. „ST-00“, „BR-01“, „M1“) |
| b2 Magazin | „ein notizbuch, kein blog“ als Titelzeile, die Unterzeilen „mühle und eiweiss“ und „mehl-finder“, „menü +“, die Nummern der Fassungen als „looks“ |
| b3 Tafel | „tafel“ und die Tafel-Nummern im Schriftfeld, „flächen nach gramm“, „D1“, Farbtöne der Mehl-Chips (Platzhalter, nicht gemessen) |

---

## a1 Fachblatt

Art a. Die Seite ist ein Sonderdruck aus einer Fachzeitschrift für Getreide und Backen.

### Die Idee

Wie ein Aufsatz in einem Fachblatt der 1960er und 70er: Serifenschrift, nummerierte Abbildungen und Tabellen, Randnotizen. Das Brot wird untersucht und belegt, nicht beworben. Das Handwerk steht im Text, die Technik in Tabellen und Diagrammen.

### Referenzen

- Satz wissenschaftlicher Zeitschriften: _Cereal Chemistry_, _Nature_ der 1970er, Offprints mit Kopf „Sonderdruck aus …“.
- Edward Tufte: Tabellen ohne Gitter, kleine Diagramme direkt neben dem Text.
- „booktabs“-Tabellen aus LaTeX: nur drei Linien.
- Marginalien wie in Robert Bringhurst, _The Elements of Typographic Style_.

### Raster und Layout

- Satzspiegel mit Rand von 5,2 % der Breite, darin 12 Spalten.
- Text in einer Spalte von etwa 60 Zeichen. Rechts daneben eine schmale Randspalte für Notizen und kleine Abbildungen.
- Am Handy eine Spalte. Die Randnotizen rutschen unter den Absatz.

### Schrift

| Rolle | Schrift | Größe bei 1512 | Größe bei 390 |
| --- | --- | --- | --- |
| Logo im Kopf | Big Shoulders Stencil 900 | 287 px | 172 px |
| Rezept-Titel | Newsreader 500 | 127 px | 64 px |
| „250 °C“ | Newsreader 300 kursiv, Schmuckfarbe | 106 px | 70 px |
| Zwischentitel | Newsreader 500 | 30 bis 44 px | 30 px |
| Text | Newsreader 400 | 18 px | 17 px |
| Tabellen, Angaben | Martian Mono 400 | 11 bis 15 px | 11 bis 13 px |
| Beschriftung „Abb.“, „Tab.“ | Newsreader 500 | 12 bis 13 px | 12 px |
| Notizen | Caveat 500 | 21 px | 21 px |

### Farbe

| Stoff | Wert | Wofür |
| --- | --- | --- |
| Papier | `#efebe1` | Grund |
| Tinte | `#1c1a16` | Schrift, Linien |
| Kruste (Schmuckfarbe) | `#8f3a14` | Punkt-Laib, „250 °C“, Linie bei 11 g, Abbildungs-Nummern |
| Bleistift | `#4a4946` | Notizen |

Kein Beton, kein Blau.

### Bildsprache und Bewegung

- Jedes Bild ist eine nummerierte Abbildung mit Unterschrift. Fotos im Rahmen mit dünner Linie.
- Der Punkt-Laib ist in Krustenfarbe gedruckt (als Maske, das Bild selbst bleibt unverändert).
- Bewegung: fast keine. Abbildungen blenden beim Scrollen kurz ein. Der Punkt-Laib baut sich wie heute auf.

### So sieht es aus

- **Startseite:** Kopf mit „PH4“ groß wie ein Zeitschriften-Titel, Heft-Angaben daneben. Der Laib als „Abb. 1“. Die Rezepte als Inhaltsverzeichnis in zwei Spalten mit Seitenzahl-Spalte (Plan, Dauer). Der Starter als Kasten mit dem Starter-Foto „Abb. 2“ und einer Tabelle der Zustände. Die Mehl-Teile als Zeilen „Tab. 1“, „Tab. 2“, „Abfrage“. Fragen in zwei Spalten.
- **Rezeptseite:** links eine Spalte mit den Feldern des Anhängers, rechts der Titel und ein kursiver Vorspann. Die Fassungen als Optionen mit Punkt. Foto „Abb. 1“, Stückliste als Tabelle mit drei Linien, Krume „Abb. 2“. Der Arbeitsplan heißt „Methode“: Absätze mit fettem Anfang, Zeichnungen als „Abb. 3“ bis „Abb. 5“ am Rand. Der Backschritt ist leicht getönt, „250 °C“ steht kursiv in Krustenfarbe. Das Motto als Epigraph. Der Zeitplan als Balkendiagramm „Abb. 6“ (am Handy als Tabelle). PDF als „Sonderdruck“.
- **Mehl:** Abschnitte mit I, II, III. „Tab. 1“ nach Mühle. Ein Punkt-Diagramm „Abb. 8“: Eiweiß je Mühle, Linie bei 11 g. „Tab. 2“ der Mischungen. „Taf. I“ mit sechs Krumen-Fotos. Der Finder mit Tüten und einer Ergebnis-Tabelle.

### Was zur heutigen Seite passt

- Die Tabellen mit drei Linien für Stückliste, Mehle und Mischungen. Sie sind ruhiger als heute.
- Das Punkt-Diagramm Eiweiß je Mühle.
- Abbildungs-Nummern als feste Beschriftung der Zeichnungen.

### Aufwand und Risiken

- Aufwand: mittel. Neue Schrift, neue Tabellen, ein Diagramm. Struktur bleibt.
- Risiko: zu akademisch, zu wenig Brutalismus. Der Beton fällt weg.
- Risiko: „Abb.“ und „Tab.“ können wie ein Kostüm wirken.

### Bilder

`.shots/aesthetik/32/a1-fachblatt-{home,rezept,mehl}-{1512,390}.png`

---

## a2 Fahrplan

Art a. Die Seite ist ein Leitsystem: Abfahrtstafel, Liniennetz, Fahrplan.

### Die Idee

Ein Brot ist eine Fahrt mit Haltestellen. Die Startseite ist die Abfahrtstafel, der Arbeitsplan ist ein Fahrplan mit Uhrzeiten, die Mehle sind ein Liniennetz. Die Sprache von Bahnhöfen ist technisch, klar und für schnelles Lesen gebaut, wie man es in der Küche braucht.

### Referenzen

- Otl Aicher, Leitsystem Flughafen München; Vignelli und Noorda, New York Subway.
- SBB-Bahnhofsuhr von Hans Hilfiker.
- Fallblatt-Anzeigen von Solari.
- Harry Beck, Plan der London Underground. Charles-Joseph Minard und Étienne-Jules Marey, grafischer Fahrplan Paris–Lyon (Ibry).

### Raster und Layout

- Rand 4,2 % der Breite. Tafeln über die ganze Breite.
- Die Abfahrtstafel hat feste Spalten: Linie, Name, Plan, Dauer.
- Der Arbeitsplan hat eine senkrechte Linie links mit Haltestellen, daneben Uhrzeit und Text.
- Am Handy bleibt die Tafel, die Spalte „Plan“ fällt unter den Namen.

### Schrift

| Rolle | Schrift | Größe bei 1512 | Größe bei 390 |
| --- | --- | --- | --- |
| Logo | Big Shoulders Stencil 900 | 64 px | 52 px |
| Rezept-Titel | Overpass 900 | 130 px | 64 px |
| „250 °C“ | Overpass 900, Rot | 97 px | 60 px |
| Namen auf der Tafel | Overpass 800 | 47 px | 24 px |
| Text | Overpass 400 | 18 bis 24 px | 18 px |
| Uhrzeiten, Angaben | Martian Mono 400 und 700 | 12 bis 24 px | 12 bis 24 px |
| Notizen | Caveat 500 | 21 bis 30 px | 21 px |

### Farbe

| Stoff | Wert | Wofür |
| --- | --- | --- |
| Tafel | `#141619` | Abfahrtstafel, Kopf der Rezeptseite |
| Fallblatt | `#1d2024` | Zellen der Tafel |
| Weiß | `#f4f3ef` | Schrift auf Tafel, Grund sonst |
| Starter | `#e3a10b` | Linie und Phase Starter |
| Teig | `#1a35c4` | Linie und Phase Teig (das heutige Blau) |
| Kühlschrank | `#0d7a68` | Phase Kühlschrank |
| Ofen | `#d8381c` | Backschritt, „250 °C“ |

Jede Mühle bekommt eine eigene Linienfarbe im Netz (Rot, Blau, Bernstein).

### Bildsprache und Bewegung

- Piktogramme und Linien statt Flächen. Fotos stehen klein und sachlich wie Infotafeln.
- Die Starter-Zustände an einem Zifferblatt wie die SBB-Uhr.
- Bewegung: die Namen auf der Tafel klappen beim Laden einmal durch wie Fallblätter. Der Punkt auf der Linie läuft beim Scrollen durch den Arbeitsplan mit. Bei „weniger Bewegung“ steht alles still.

### So sieht es aus

- **Startseite:** schwarze Abfahrtstafel mit den sieben Broten, der Starter oben in Bernstein als „zuerst“. Darunter der Laib mit dem Einleitungstext. Der Starter an einem Zifferblatt. Die Mehl-Teile als Schilder wie bei Vignelli. Die Fragen mit „i“-Schildern.
- **Rezeptseite:** schwarzer Kopf mit Linien-Marke „BR-01“, Foto und Eckdaten. Darunter der Zeitplan als farbige Linie mit acht Haltestellen. Die Fassungen als Umschalter. Die Stückliste als Fahrkarte mit Lochrand. Der Arbeitsplan als senkrechter Fahrplan mit Uhrzeiten, Linie, Haltestellen und Kästen. Der Backschritt als roter Block mit „250 °C“.
- **Mehl:** ein Liniennetz: Mehle als Haltestellen nach Eiweiß, Mühlen als Linien. Eine Liste der Mühlen. Mischungen als Strecken von den Mehlen zur Fassung. Der Finder mit Tüten und einer Abfahrtstafel, auf der fehlende Brote „fehlt“ in Bernstein zeigen.

### Was zur heutigen Seite passt

- **Der Zeitplan als Linie mit Haltestellen.** Er liest sich schneller als der heutige Balken.
- Uhrzeiten im Arbeitsplan, abgeleitet aus dem Beispiel-Zeitplan.
- Farbe nach Art des Schritts (Starter, Teig, Kühlschrank, Ofen), auch in jeder anderen Richtung nutzbar.

### Aufwand und Risiken

- Aufwand: hoch. Viele neue Bauteile (Tafel, Netz, Zifferblatt, Fahrkarte).
- Risiko: der Beton und das Papier fallen weg. Das Handwerk wird sehr kühl.
- Risiko: vier neue Farben. Das widerspricht dem heutigen „ein Blau“.
- Risiko: Uhrzeiten wirken verbindlicher als „geh nach dem Teig, nicht nach der Uhr“.

### Bilder

`.shots/aesthetik/32/a2-fahrplan-{home,rezept,mehl}-{1512,390}.png`

---

## a3 Kopierheft

Art a. Die Seite ist ein kleines Künstlerbuch, im Risodruck mit zwei Farben gedruckt und geheftet.

### Die Idee

Das Notizbuch wird wörtlich: Doppelseiten mit Falz, Heftklammern und Seitenzahlen. Zwei Druckfarben liegen leicht versetzt übereinander, Fotos sind eingeklebt. Das ist die Seite als Kunstobjekt aus einer kleinen Druckerei, roh und handgemacht wie das Brot.

### Referenzen

- Dieter Roth, Künstlerbücher und Bücher aus Lebensmitteln.
- Ed Ruscha, _Twentysix Gasoline Stations_: Reihen gleicher Dinge, nüchtern fotografiert.
- Karel Martens, Druckgrafik mit übereinander gedruckten Farben.
- Hans-Peter Feldmann, kleine Hefte mit Fotoserien. Bruno Munari, Bücher als Objekt.

### Raster und Layout

- Jede Doppelseite ist ein Papierblatt auf Beton, mit Falz in der Mitte, zwei Heftklammern und Seitenzahlen unten.
- Jede Seite hat ihr eigenes Layout, wie in einem Heft. Kein durchgehendes Raster.
- Am Handy wird jede Doppelseite zu zwei Seiten untereinander, der Falz zur Linie.

### Schrift

| Rolle | Schrift | Größe bei 1512 | Größe bei 390 |
| --- | --- | --- | --- |
| Logo auf dem Umschlag | Big Shoulders Stencil 900, Blau | 318 px | 183 px |
| Rezept-Titel | Big Shoulders Stencil 900 | 100 px | 60 px |
| Gramm in der Stückliste | Big Shoulders Stencil 900, Orange | 54 px | 46 px |
| „250 °C“ | Big Shoulders Stencil 900, Blau auf Orange | 227 px | 129 px |
| Text | Schibsted Grotesk 400 | 17 px | 17 px |
| Angaben, Seitenzahlen | Martian Mono 400 | 9,5 bis 11 px | 9,5 bis 11 px |
| Notizen | Caveat 500 | 22 px | 22 px |

### Farbe

| Stoff | Wert | Wofür |
| --- | --- | --- |
| Beton | Textur, Ton `#8e8d89` | Tisch unter dem Heft |
| Papier | `#f3efe6` | Seiten |
| Riso-Blau | `#3255a4` | Schrift, Zeichnungen, Laib |
| Riso-Orange | `#ff6c2f` | Umschlag, Zahlen, Backseite |

Schwarz gibt es fast nicht. Blau und Orange werden mit `multiply` übereinander gedruckt.

### Bildsprache und Bewegung

- Zeichnungen und der Punkt-Laib sind durch einen Filter in Riso-Blau umgefärbt, der Laib mit einer versetzten orangen Lage.
- Fotos sind nicht gefärbt. Sie stecken schräg mit Klebeband auf der Seite.
- Überschriften haben einen leichten Versatz der Farben, wie beim Druck.
- Bewegung: Blättern. Beim Scrollen legt sich jede Doppelseite kurz auf die vorige. Bei „weniger Bewegung“ stehen die Seiten einfach untereinander.

### So sieht es aus

- **Startseite:** oranger Umschlag mit dem Schablonen-Logo. Eine Doppelseite Starter. Ein Verzeichnis der sieben Brote wie bei Ruscha: gleiche Umrisse in einer Reihe. Eine Doppelseite Mehl und Fragen.
- **Rezeptseite:** Titel-Doppelseite mit eingeklebtem Foto. Die Stückliste als riesige orange Zahlen, der Anhänger als Stempel. Die Krume eingeklebt. Der Arbeitsplan über mehrere Doppelseiten. Der Backschritt als ganze orange Seite mit „250 °C“. Der Zeitplan als eigene Doppelseite über die ganze Breite.
- **Mehl:** große Zahlen 1, 2, 3. Das Mühlen-Foto eingeklebt. Die Mehle mit großen orangen Eiweiß-Zahlen. Krumen-Raster, fehlende Fotos als Stempel „foto folgt“. Der Finder.

### Was zur heutigen Seite passt

- Die Brote als Reihe gleicher Umrisse.
- Die Stückliste mit sehr großen Zahlen.
- Fotos mit Klebeband als Zeichen für „Notizbuch“, sparsam eingesetzt.

### Aufwand und Risiken

- Aufwand: hoch. Jede Seite ist gestaltet, nichts wiederholt sich.
- Risiko: Lesbarkeit in der Küche. Blaue Schrift auf Papier ist schwächer als Schwarz, schräge Fotos wirken unruhig.
- Risiko: nah an Zine-Ästhetik, die man oft sieht. Gegen die Leitlinie „technische Zeichnung“ eher schwach.
- Risiko: Orange ist eine neue Hauptfarbe.

### Bilder

`.shots/aesthetik/32/a3-kopierheft-{home,rezept,mehl}-{1512,390}.png`

---

## b1 Raster

Art b. Die heutige Seite, gesetzt von einem Schweizer Typografen.

### Die Hand

Ein Typograf aus der Schule von Basel und Zürich übernimmt die Seite. Er behält Inhalt, Reihenfolge, Beton, Papier, Zeichnungen, Logo, Anhänger, Zeitplan, Stückliste und Kasten. Er ändert das Raster, die Schriftgrößen und den Einsatz der Farbe.

Referenzen: Josef Müller-Brockmann, _Rastersysteme für die visuelle Gestaltung_; Emil Ruder, _Typographie_; Karl Gerstner, _Programme entwerfen_; Wim Crouwel; Studio Norm, Zürich.

### Die Idee

Ein sichtbares Raster ordnet alles. Eine Schrift in fünf Größen, die sich jeweils verdoppeln. Blau bekommt genau drei Aufgaben: Maße, der aktive Zustand und der Backschritt als ganze blaue Fläche.

### Raster und Layout

- 12 Spalten, Rand 4,2 %, Abstand 24 px. Feine Rasterstriche oben am Rand zeigen die Spalten.
- Links eine feste Spalte (3 von 12) mit Abschnitts-Kürzeln wie „ST-00“ und „BR-01“. Inhalt in Spalte 4 bis 12.
- Der Arbeitsplan hat 9 Spalten: Phase, Alter, Text, Dauer. Der Kasten sitzt unter dem Text.
- Am Handy eine Spalte, die Kürzel stehen über dem Abschnitt.

### Schrift

| Rolle | Schrift | Größe bei 1512 | Größe bei 390 |
| --- | --- | --- | --- |
| Logo auf der Startseite | Big Shoulders Stencil 900 | 333 px | 183 px |
| Rezept-Titel | Schibsted Grotesk 700, eng | 192 px | 68 px |
| „250 °C“ | Schibsted Grotesk 700, eng | 192 px | 109 px |
| Abschnitts-Titel | Schibsted Grotesk 700 | 48 bis 96 px | 32 bis 47 px |
| Phase | Schibsted Grotesk 700 | 20 px | 20 px |
| Text | Schibsted Grotesk 400 | 17 px, Einleitung 32 px | 16 px, Einleitung 21 px |
| Angaben, Kürzel | Martian Mono 400 | 8 bis 15 px | 8 bis 15 px |
| Notizen | Caveat 500 | 18 bis 30 px | 18 bis 21 px |

Die Stufen 16, 24, 48, 96, 192 px tragen fast alle Größen.

### Farbe

| Stoff | Wert | Wofür |
| --- | --- | --- |
| Beton | Textur wie heute | Grund |
| Papier | `#ecebe6` | Stückliste, Anhänger, Kasten |
| Tinte | `#111111` | Schrift, Köpfe von Tabellen |
| Blau | `#1a35c4` | Maße, aktiver Zustand, Backschritt als Fläche |

### Bildsprache und Bewegung

- Bilder sitzen genau auf Spaltengrenzen. Fotos ungeschnitten in ihrem Format.
- Der Zeitplan-Balken mit Schraffuren (Starter, Teig, Kühlschrank, Ofen) statt Farben.
- Bewegung: wie heute, nur kürzer und linearer. Der Laib baut sich auf, sonst nichts.

### So sieht es aus

- **Startseite:** Rasterstriche oben, Logo sehr groß links, Laib rechts. Einleitung in 32 px. Der Starter mit dem Glas und den Zuständen in Zeilen. Die Rezepte als Liste über die ganze Breite, Namen groß, Plan und Dauer rechts. Mehl und Fragen in Zeilen mit schwarzen Köpfen.
- **Rezeptseite:** Titel 192 px über die Spalten 4 bis 12. Der Anhänger als gerades Schild mit Loch. Fassungen als Umschalter. Stückliste auf Papier mit schwarzem Kopf. Arbeitsplan im 9-Spalten-Raster. Der Backschritt als blaue Fläche über die ganze Breite mit „250 °C“ in 192 px. Zeitplan als Balken mit Schraffur. PDF.
- **Mehl:** schwarze Köpfe für die drei Teile. Eine Papier-Tabelle nach Mühle, eine Tabelle der Mischungen mit kleinen Fotos, die Tüten und darunter ein Raster der Brote.

### Was zur heutigen Seite passt

Fast alles. Das ist der Sinn dieser Richtung.

- Das Raster mit der Kürzel-Spalte links.
- Die Größenstufen 16, 24, 48, 96, 192.
- Der Backschritt als blaue Fläche.
- Der Zeitplan mit Schraffur statt Farbe.

### Aufwand und Risiken

- Aufwand: niedrig bis mittel. Vor allem CSS. Die Kürzel-Spalte braucht etwas Markup.
- Risiko: zu nah an heute. Der Unterschied liegt in der Strenge, nicht im Bild.
- Risiko: die Rezeptseite wird länger (5400 px bei 1512, heute 4300 px).

### Bilder

`.shots/aesthetik/32/b1-raster-{home,rezept,mehl}-{1512,390}.png`

---

## b2 Magazin

Art b. Die heutige Seite, gesetzt vom Art Director eines Modemagazins.

### Die Hand

Ein Art Director aus der Modepresse übernimmt die Seite. Er behält Inhalt, Reihenfolge, Beton, Papier, Zeichnungen, Logo, Anhänger, Zeitplan, Stückliste und Kasten. Er macht daraus ein Heft mit Titelseite, Editorial und Bildstrecken.

Referenzen: Jop van Bennekom, _Fantastic Man_ und _The Gentlewoman_; _032c_; _Self Service_; _Purple_. Dazu die Titelseiten von _Interview_ mit dem Logo hinter dem Bild.

### Die Idee

Jede Seite beginnt mit einem Titel wie ein Heft: Logo über die ganze Breite, das Brot davor, Titelzeilen daneben. Große, schmale Serifenschrift gegen kleine Groteskschrift und Angaben in Großbuchstaben. Viel Luft, Bilder groß und überlappend, Rhythmus statt Raster.

### Raster und Layout

- Rand 3,4 %. 12 Spalten, aber oft gebrochen: Bilder ragen über Kanten, Titel überlappen Bilder.
- Jeder Teil beginnt mit einer großen Öffnung (Titelseite, Titel des Rezepts, „Meine Mehle“).
- Am Handy bleiben die Überlappungen, kleiner.

### Schrift

| Rolle | Schrift | Größe bei 1512 | Größe bei 390 |
| --- | --- | --- | --- |
| Logo auf der Titelseite | Big Shoulders Stencil 900 | 62 % der Breite, 937 px | 234 px |
| Rezept-Titel | Instrument Serif 400 | 18 % der Breite, 272 px | 70 px |
| „250 °C“ | Instrument Serif 400 kursiv | 378 px | 98 px |
| Zitat (Motto) | Instrument Serif 400 | 50 px | 30 px |
| Gramm in der Stückliste | Instrument Serif 400 | 40 px | 34 px |
| Text | Schibsted Grotesk 400 | 15 px | 15 px |
| Angaben, Bildzeilen | Martian Mono 400, Großbuchstaben | 8,5 bis 10,5 px | 8,5 bis 10,5 px |
| Notizen | Caveat 500 | 22 px | 22 px |

### Farbe

| Stoff | Wert | Wofür |
| --- | --- | --- |
| Beton | Textur wie heute | Titelseiten, PDF |
| Papier | `#f4f2ec` | Grund der Innenseiten |
| Tinte | `#121212` | Schrift |
| Blau | `#1a35c4` | nur der Backschritt, als ganze Doppelseite |

### Bildsprache und Bewegung

- Fotos sehr groß, in ihrem Format, oft über den Titel gelegt.
- Der Anhänger hängt an einer Schnur vom Rand ins Foto.
- Fehlende Fotos als leerer Umriss mit Bildzeile, nicht als „foto folgt“-Fläche.
- Bewegung: langsam. Titel und Bild schieben sich beim Scrollen leicht gegeneinander (Parallaxe, wenige Pixel). Bei „weniger Bewegung“ steht alles.

### So sieht es aus

- **Startseite:** Titelseite auf Beton, „PH4“ über die ganze Breite, der Punkt-Laib davor, Titelzeilen links und rechts, das Motto als Titel-Zitat. Dann ein Editorial mit dem Einleitungstext. „Rezepte“ als Inhaltsverzeichnis mit Nummern und Foto-Collage. Der Starter als Doppelseite. Mehl als I, II, III. Fragen.
- **Rezeptseite:** Öffnung auf Beton mit „Weizen / brot“ in zwei Zeilen, das Foto darunter, überlappend. Der Anhänger an der Schnur. Eine Zeile mit den Zutaten wie Bild-Credits. Die Fassungen als nummerierte „Looks“. Stückliste mit Serifen-Zahlen. Der Arbeitsplan in drei Spalten. Der Backschritt als blaue Doppelseite mit riesigem „250 °C“. Das Motto als Zitat. Der Zeitplan als dünne Linie. PDF auf Beton.
- **Mehl:** die Mühle als Reportage. Die Mehle als Besetzungsliste. „Anderes Mehl, anderes Brot“ als Lookbook. Die Tüten aufgereiht auf Beton. Ein Register der Brote.

### Was zur heutigen Seite passt

- Die Titelseite mit dem Logo über die ganze Breite und dem Laib davor.
- Der Backschritt als eigene blaue Fläche, groß.
- Umrisse statt „foto folgt“.
- Eine Serifenschrift für große Zahlen und Zitate als zweite Stimme.

### Aufwand und Risiken

- Aufwand: mittel bis hoch. Neue Schrift, viele Einzel-Layouts, Überlappungen am Handy brauchen Pflege.
- Risiko: die längste Richtung (Rezeptseite 6500 px bei 1512, 7700 px bei 390).
- Risiko: elegant, aber weich. Die technische Zeichnung tritt zurück.
- Risiko: ein Modeheft zeigt Menschen. pH4 zeigt Brot, das ist die Spannung, aber auch die Lücke.

### Bilder

`.shots/aesthetik/32/b2-magazin-{home,rezept,mehl}-{1512,390}.png`

---

## b3 Tafel

Art b. Die heutige Seite, als Präsentationstafeln eines Architekturbüros.

### Die Hand

Ein Architekt, der Wettbewerbs-Tafeln zeichnet, übernimmt die Seite. Er behält Inhalt, Reihenfolge, Beton, Papier, Zeichnungen, Logo, Anhänger, Zeitplan, Stückliste und Kasten. Er setzt alles auf Tafeln mit Schriftfeld, Maßstab und flachen Farbflächen.

Referenzen: OFFICE Kersten Geers David Van Severen (Collagen mit flachen Pastellflächen); Bernard Tschumi, _The Manhattan Transcripts_ (Bildfolgen); Peter Märkli (Zeichnungen mit wenig Linie); Caruso St John (Tafeln und Material).

### Die Idee

Jeder Teil der Seite ist eine Tafel auf Beton mit einem Schriftfeld unten: Logo, Inhalt, Tafel-Nummer, Stand. Bilder liegen auf flachen Farbflächen wie in einer Collage. Maßlinien mit schrägen Strichen und ein Maßstab geben der Seite den Plan-Charakter.

### Raster und Layout

- Jede Tafel ist ein Papierblatt mit 1 px Rand auf Beton. Innen 12 Spalten.
- Unten an jeder Tafel ein Schriftfeld mit vier Feldern.
- Der Arbeitsplan ist eine Bildfolge mit 5 mal 2 Feldern wie bei Tschumi.
- Am Handy eine Spalte, das Schriftfeld in zwei mal zwei Feldern.

### Schrift

| Rolle | Schrift | Größe bei 1512 | Größe bei 390 |
| --- | --- | --- | --- |
| Logo auf der Startseite | Big Shoulders Stencil 900 | 212 px | 120 px |
| Rezept-Titel | Schibsted Grotesk 400, eng | 112 px | 70 px |
| Abschnitts-Titel | Schibsted Grotesk 400 | 54 bis 70 px | 44 px |
| Große Zahlen | Schibsted Grotesk 400 | 54 px | 40 px |
| Text | Schibsted Grotesk 400 | 15 bis 22 px | 15 bis 20 px |
| Schriftfeld, Maße | Martian Mono 300, Großbuchstaben | 9 bis 9,5 px | 9 px |
| Notizen | Caveat 500 | 17 bis 20 px | 17 px |

Nur leichte Schnitte. Kein Fett außer im Logo.

### Farbe

| Stoff | Wert | Wofür |
| --- | --- | --- |
| Beton | Textur wie heute | Grund zwischen den Tafeln |
| Papier | `#f6f4ef` | Tafeln |
| Tinte | `#161616` | Linien, Schrift |
| Salbei | `#c3cab4` | Fläche hinter dem Laib, Starter-Fassung |
| Sand | `#e3d8c2` | Fläche hinter Glas und Tüten |
| Rosé | `#dcbfae` | Fläche hinter Fotos |
| Mehl-Töne | `#f3ecdb` bis `#a88d6c` | Farbchips der Mehle (Platzhalter) |

Kein Blau außer dem aktiven Zustand.

### Bildsprache und Bewegung

- Fotos liegen versetzt auf einer Farbfläche, wie ausgeschnitten und aufgelegt. Das Foto selbst bleibt unverändert.
- Maßlinien mit 45°-Strichen, ein Maßstab 0 bis 10 cm.
- Die Stückliste als Flächen-Diagramm: Quadrate, deren Fläche den Gramm entspricht.
- Bewegung: fast keine. Die Tafeln legen sich beim Scrollen auf den Beton. Bei „weniger Bewegung“ nichts.

### So sieht es aus

- **Startseite:** Tafel 01 mit Logo, Laib auf Salbei, Maßstab und Einleitung. Tafel 02 Starter: Glas auf Sand, die Zustände als Höhen-Marken ▼. Tafel 03 Rezepte: Fotos auf Farbflächen, darunter die Umrisse der sieben Brote als Typologie. Tafel 04 Mehl und Fragen.
- **Rezeptseite:** das Schriftfeld des Anhängers wird zur Legende der Tafel. Das Foto mit Maßlinien. Die Stückliste als Flächen-Diagramm. Die Krume als Detail „D1“. Der Arbeitsplan als 5 mal 2 Felder, der Backschritt als schwarzes Feld. Der Zeitplan als Balkendiagramm „Beispiel-Zeitplan“ mit farbigen Balken. PDF.
- **Mehl:** eine Material-Tafel mit Farbchips der Mehle und Eiweiß-Balken. Die Mischungen als Kreise, die sich überschneiden. Die Tüten auf Sand. Die Ergebnisse in einer Reihe.

### Was zur heutigen Seite passt

- Das Schriftfeld unten an jedem Teil, als Erweiterung des Anhängers.
- Die Brot-Umrisse als Typologie in einer Reihe.
- Maßlinien und Maßstab am Foto.
- Flache Farbflächen hinter Fotos, wenn Valentin Farbe will, die nicht Blau ist.

### Aufwand und Risiken

- Aufwand: mittel. Struktur bleibt, Tafeln und Schriftfeld sind ein Bauteil.
- Risiko: die Pastellflächen sind eine neue Farbwelt. Sie können ins Wohnliche kippen.
- Risiko: das Flächen-Diagramm ist schön, aber in der Küche langsamer zu lesen als Gramm in Zeilen. Die Gramm stehen deshalb daneben.
- Risiko: die Mehl-Farben sind geraten. Sie müssten von echten Mehlen abgenommen werden.

### Bilder

`.shots/aesthetik/32/b3-tafel-{home,rezept,mehl}-{1512,390}.png`

---

## Vergleich aller neun Richtungen

Agent 30: Bauplan, Monolith, Katalog. Agent 32: a1 bis b3. Längen gemessen an den Skizzen, die heutige Rezeptseite ist 4300 px lang bei 1512.

| | Bauplan | Monolith | Katalog | a1 Fachblatt | a2 Fahrplan | a3 Kopierheft | b1 Raster | b2 Magazin | b3 Tafel |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Art | a | a | a | a | a | a | b | b | b |
| Wort der Leitlinie | technische Zeichnung | brutalistisch | minimalistisch, Mode, Kunst | technische Zeichnung, Handwerk | technisch, modern | Kunst | minimalistisch, modern | Mode | Architektur |
| Erster Eindruck | genau, dicht | laut, schwer | still, hell | gelehrt, ruhig | klar, kühl | roh, bunt | streng, sauber | elegant, groß | ruhig, weich |
| Grund | Papier auf Beton | Schwarz, Beton | Papier | Papier | Schwarz und Weiß | Heft auf Beton | Beton und Papier | Beton und Papier | Tafeln auf Beton |
| Neue Schrift | keine | keine | keine | Newsreader | Overpass | keine | keine | Instrument Serif | keine |
| Farbe | Blau nur Maß | keine | Blau nur Maß | Rostbraun | vier Phasen-Farben | Blau und Orange | Blau für Maß und Backen | Blau nur Backen | Pastellflächen |
| Größte Schrift (1512) | 318 px | 718 px | 257 px | 287 px | 130 px | 318 px | 333 px | 937 px | 212 px |
| Rezeptseite (1512) | 3500 px | 8900 px | 4900 px | 4200 px | 4400 px | 4500 px | 5400 px | 6500 px | 4300 px |
| Abstand zu heute | mittel | groß | sehr groß | groß | sehr groß | sehr groß | klein | mittel | mittel |
| Küche | gut | gut, viel Rollen | mittel | gut | sehr gut | schwach | gut | mittel | gut |
| Mehl-Teil | Matrix | Zahlen-Plakat | Krumen-Raster | Tabellen und Diagramm | Liniennetz | große Zahlen | Tabellen | Lookbook | Material-Tafel |
| Braucht neue Fotos | nein | kaum | ja | nein | nein | nein | nein | ja, für das Lookbook | nein |
| Aufwand | mittel bis hoch | hoch | mittel | mittel | hoch | hoch | niedrig bis mittel | mittel bis hoch | mittel |
| Größtes Risiko | Kostüm | Lautstärke, Länge | Beliebigkeit | zu akademisch | zu kühl, viele Farben | schwer lesbar | zu nah an heute | Länge, weich | Pastell wird wohnlich |

## Was sich gut verbindet

- **b1 Raster mit Bauplan:** Bauplan gibt die Felder und Maße, b1 gibt die Größenstufen und die Kürzel-Spalte. Beide halten Blau knapp. Das ist die sicherste Verbindung.
- **Der Zeitplan aus a2 passt überall.** Die Linie mit Haltestellen und Farbe nach Art des Schritts löst den Zeitplan besser als jeder Balken, auch in Bauplan, b1 oder b3.
- **Die Tabellen aus a1** (drei Linien, Punkt-Diagramm Eiweiß je Mühle) passen in Bauplan und b1 ohne die Serifenschrift.
- **Der Backschritt als ganze Fläche** taucht in Monolith, b1, b2 und a3 auf. Er ist in allen Richtungen ein starkes Bild und sollte bleiben, egal welche Richtung gewinnt.
- **Die Titelseite aus b2** (Logo über die ganze Breite, Laib davor) verbindet sich mit Monolith. Beide sind laut, b2 ist feiner.
- **Das Schriftfeld aus b3** passt zu Bauplan: beide denken in Zeichnungsblättern.
- **Umrisse statt „foto folgt“** (Katalog, b2, a3) passt in jede Richtung.
- **Schlecht zusammen:** a3 Kopierheft mit Bauplan oder b1, weil schräge Fotos und versetzte Farben gegen ein strenges Raster arbeiten. a2 Fahrplan mit b3, weil zwei verschiedene Farbwelten aufeinander treffen.

## Empfehlung

**b1 Raster als Gerüst, mit dem Zeitplan aus a2 und den Tabellen aus a1.**

Gründe:

1. Valentin will Inspiration, wohin seine Seite kann. b1 zeigt, dass die heutige Seite mit wenig Aufwand deutlich strenger und eigener wird, ohne etwas zu verlieren.
2. Der Zeitplan ist heute die schwächste Stelle. Die Linie aus a2 ist die klarste Lösung aus allen neun Richtungen.
3. Die Tabellen aus a1 machen Stückliste und Mehl-Teil ruhiger als heute.
4. Nichts davon braucht neue Fotos oder neue Texte von Valentin.

Wenn Valentin mehr Bruch will, ist b2 Magazin der mutigste Schritt, der die Seite noch erkennbar lässt. Für den größten Bruch bleibt Monolith von Agent 30.

a3 Kopierheft empfehle ich nicht als Ganzes. Es ist die künstlerischste Richtung, aber in der Küche die schwächste.

## Offene Fragen an Valentin

1. Welche Richtungen sprechen dich an, und welche Teile davon? Soll eine als schaltbare Fassung gebaut werden?
2. a2: Dürfen im Arbeitsplan Uhrzeiten stehen, abgeleitet aus dem Beispiel-Zeitplan? Oder widerspricht das „geh nach dem Teig, nicht nach der Uhr“?
3. a2 und b3: Sind mehr Farben als das eine Blau denkbar, für die Art des Schritts oder als Flächen?
4. a1 und b2: Ist eine Serifenschrift als zweite Stimme denkbar (Newsreader oder Instrument Serif)?
5. a1: Dürfen Zeichnungen und Fotos „Abb.“-Nummern tragen?
6. b1: Sollen die Abschnitts-Kürzel („ST-00“, „BR-01“, „M1“) sichtbar sein?
7. b2: Ist eine sehr lange Rezeptseite in Ordnung, wenn sie dafür ruhiger ist?
8. b3: Willst du die Farben der Mehle von echten Mehlen abnehmen lassen (Foto auf Graukarte), damit die Chips stimmen?
9. Welche der neuen Wörter aus der Tabelle „Entwürfe in den Skizzen“ dürfen bleiben?
