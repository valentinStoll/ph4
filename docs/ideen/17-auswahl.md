## Oberste Leitlinie

Wortlaut von Valentin (2026-12-19). Gilt vor allem anderen und wird in jedem Design-Dokument mitgeführt.

Was pH4 ist:

- ein persönliches Notizbuch und eine Rezeptsammlung meiner eigenen, erprobten Sauerteig-Rezepte
- optisch, stilistisch und ästhetisch verbindet es den Stil technischer Zeichnungen und eine brutalistische, minimalistische, moderne Ästhetik mit der traditionellen Handwerkskunst des Sauerteigbackens

Ästhetik ist das wichtigste Wort. Nicht nur im Stil technischer Zeichnungen bleiben (das auch), sondern immer die Ästhetik der Seite im Blick haben: Brutalismus, Minimalismus, Inspiration aus Architektur, Mode und Kunst. Und im Kontrast dazu das Thema, die traditionelle Backkunst des Sauerteigs, in diese neue Ästhetik und technische Bildsprache übersetzen.

# Ideen 17: Auswahl

Agent 17 (Kurator), Stand 2026-12-19, Branch `design/ideen`. Nur gelesen, nichts gebaut, nichts committet. Geändert ist nur diese Datei. Freier Speicher beim Start: 106 GB. Eigene Bilder habe ich nicht gemacht; angesehen habe ich das Skizzenblatt von Agent 14, die Standbilder von Agent 15 und die Bilder des heutigen Stands von Agent 13.

Grundlage: `docs/ideen/13-aesthetik.md` (bindend), `14-grafik.md`, `15-bewegung.md`, `16-konzept.md` (27 Ideen), `docs/OFFENE-FRAGEN.md`, `docs/ideen/koordination.md`.

## Gesamtbild

Die Seite bekommt genau eine neue Bildart dazu: die Linienzeichnung mit echtem Maß. Sie zeigt, was heute nur im Text steht (Name, Zeit, Schnitt, Gare, Mehl). Bewegt wird nur auf drei Arten: schneiden, zeichnen, zählen. Und Liste, Plan und Zeit werden miteinander verbunden, statt nebeneinander zu stehen.

Daraus ergeben sich drei Schichten, die zusammengehören:

- **Vier große Momente, je einer pro Ort:** die pH-Skala unter dem Logo (Startseite), die Zeile, die zum Rezept aufgeht (Seitenwechsel), das Zeitband im Rezeptkopf (Rezeptseite), das Glas mit Zeitachse (Starterseite).
- **Vier Helfer für die Küche:** Stückliste liest mit, Bäckerprozente, Mehlmatrix, Schnitt und Pegel am Arbeitsplan. Dazu „ab jetzt“ am Zeitplan als zweite Fassung des Zeitbands.
- **Sechs leise Details:** Foto aus dem Raster, Zeitplan zeichnet sich, Zählwerk, Explosionszeichnung und Equipment-Blatt in der FAQ, Soll und Ist auf der 404.

Was nicht dazukommt: kein neuer Stoff, kein zweites ASCII-Objekt, kein Stempel, kein Modus, kein zweiter Bleistift-Typ. Jede Schraffur bedeutet überall dasselbe wie in der Legende des Zeitplans.

## Regeln für alle 14 Ideen

Diese Regeln gelten zusätzlich zu `0-ablauf.md` und `koordination.md`. Sie stehen hier einmal und werden unten nicht wiederholt.

- **Schalter:** `?idee=<nr><fassung>`, z. B. `?idee=2b,8a`. Nummer = I-Nummer ohne Null (I-02 → `2`). Ohne Schalter ist die Seite wie heute. Im normalen Build gibt es kein Markup, kein CSS und kein JS einer Idee.
- **Blau:** höchstens zwei Stellen pro Bildschirm, mitgezählt wird, was heute schon blau ist. Wo unten „Tinte“ steht, ist Blau nicht erlaubt. Das ist bei jeder Idee schon ausgerechnet.
- **Bleistift:** Keine Idee fügt eine neue Bleistiftnotiz hinzu. Vorhandene Notizen bleiben, wo sie sind.
- **Zahlen:** Eine Maßlinie steht nur an einer Zahl, die in `src/content/` steht und veröffentlicht ist. Fehlt sie, steht dort keine Maßlinie. Gerechnete Zahlen tragen im Prototyp sichtbar „gerechnet, platzhalter“ und die Rechenregel steht unten bei der Idee, damit Valentin sie bestätigen kann.
- **Texte:** Valentins Texte, Mengen, Zeiten und Temperaturen werden nicht geändert. Neue Wörter (Beschriftungen in Zeichnungen, „ab jetzt“, „soll“, „ist“) sind sichtbar als Platzhalter markiert und stehen im Code mit `TODO(valentin)`.
- **Daten:** Keine Idee ändert `src/content.config.ts` oder die Rezeptdateien. Zusatzdaten (welcher Schritt braucht welche Zutat, welches Ziel hat die Stockgare, welche Zeichnung gehört zu welchem Brot) liegen in eigenen Dateien unter `src/ideas/data/`. Sie verweisen nur auf Schritt-Nummern und Zutaten-Positionen und enthalten keine eigenen Mengen. Ins Schema wandert etwas erst, wenn Valentin die Idee übernimmt.
- **Technik:** zuerst statisches SVG und CSS, zur Build-Zeit gerendert. JS nur, wo unten genannt. Keine Bibliothek, kein Canvas, kein WebGL. Animiert werden nur `transform`, `opacity`, `clip-path` und `stroke-dashoffset`. `vector-effect: non-scaling-stroke` für 1 px und 2 px.
- **Takt:** nur die Stufen 0,2 / 0,35 / 0,5 / 0,7 / 1 s oder Vielfache von 0,7 s, nur die Kurven `--ease` und `--ease-sweep`. `linear` oder `steps` nur dort, wo es unten steht.
- **Reduzierte Bewegung:** sofort das Endbild. Keine Idee versteckt Inhalt, der ohne JS fehlen würde.
- **Budget pro Idee:** CSS höchstens 2 KB (gzip), JS höchstens 2 KB (gzip); I-02, I-08 b und I-12 höchstens 4 KB JS. Kein neuer Long Task über 50 ms. Keine Layout-Verschiebung nach dem Laden und beim Umschalten (CLS 0 durch die Idee): Platz wird reserviert, Höhen ändern sich nicht nachträglich. Kein Scroll-Handler, nur `IntersectionObserver`.
- **Zugänglichkeit:** Jede Zeichnung hat einen deutschen Alternativtext oder ist `aria-hidden`, wenn der Text daneben dasselbe sagt. Alles Bedienbare geht mit der Tastatur und hat den vorhandenen Fokus.
- **Offene Fragen:** Q-01 bis Q-07 und F-xx werden nicht entschieden. Wo eine Idee eine Frage berührt, steht es dabei, und Fassung a kommt ohne die Frage aus.

## Die Auswahl

| Nr. | Titel | Quelle | Bereich | Fassungen | Art |
|---|---|---|---|---|---|
| I-01 | pH-Skala als Horizont | 16-01, 15-03 a | A | a, b, c | großer Moment |
| I-02 | Die Zeile geht auf | 15-02, 16-04 | A | a, b | großer Moment |
| I-03 | Foto aus dem Raster | 15-04 | A | a, b | leises Detail |
| I-04 | Explosionszeichnung des Laibs | 14-01 | A | a, b | leises Detail |
| I-05 | Equipment-Blatt | 14-04 | A | a, b | leises Detail |
| I-06 | Mehlmatrix | 16-05 | A | a, b | Helfer |
| I-07 | Soll und Ist (404) | 16-08 | A | a, b | leises Detail |
| I-08 | Zeit als Strecke: Band im Kopf, Zeitplan „ab jetzt“ | 16-02, 15-09 | B | a, b | großer Moment und Helfer |
| I-09 | Der Zeitplan zeichnet sich | 15-01 | B | a, b | leises Detail |
| I-10 | Bäckerprozent-Maßstab | 14-03 | B | a, b | Helfer |
| I-11 | Zählwerk in der Stückliste | 15-05 | B | a, b | leises Detail |
| I-12 | Die Stückliste liest mit | 15-06 | B | a, b | Helfer |
| I-13 | Schnitt und Pegel am Arbeitsplan | 14-05, 14-06, 15-07 | B | a, b | Helfer |
| I-14 | Glas am Maßstab | 14-02, 16-03 | B | a, b, c | großer Moment |

---

### I-01 pH-Skala als Horizont

**Quelle:** 16-01, dazu 15-03 a (Reihenfolge des Auftritts). **Bereich A.**

**Was und warum:** Eine dünne Skala von 0 bis 14 liegt im ersten Bildschirm der Startseite, bei 4 sitzt ein blauer Strich. Der Name der Seite ist ein Messwert, und jetzt wird er gemessen.

**Fassungen**

- **a:** Skala nur unter dem Logo, so breit wie das Logo (1512: ca. 553 px, 390: 241 px). 1 px Tinte, 15 Teilstriche, Zahlen 0, 7, 14 in Mono 10 px, Strich bei 4 in 2 px Blau. Dazu die Reihenfolge aus 15-03 a: erst Logo, dann Skala und Maßlinie, zuletzt die zwei Notizen (nur Verzögerungen, keine neue Bewegung).
- **b:** Skala über die ganze Spalte (1512: 1280 px) als Horizont. Logo steht auf der Linie, der Laib liegt rechts auf derselben Linie. Der Stamm der „4“ im Logo steht über dem Teilstrich 4 (Skala einrücken; das Logo wird nicht skaliert). 390: Skala in voller Breite (354 px) unter dem Logo, ohne Anspruch, dass die 4 trifft.
- **c:** wie b, aber der erste Bildschirm zeigt nur Logo, Skala, Laib. Einleitung und zweite Notiz rücken unter die Linie. Die Skala zeichnet sich einmal von links nach rechts (0,7 s, `--ease-sweep`), dann wird der Strich bei 4 blau (0,2 s). Nur Prototyp: Es verschiebt Valentins Layout.

**Ort und Breiten:** Startseite, erster Bildschirm. 1512, 1280, 390.

**Daten:** keine. Keine Wörter an der Skala (kein „sauer“, kein „neutral“).

**Technik:** ein Inline-SVG, `aria-hidden`, dazu ein unsichtbarer Satz für Screenreader (platzhalter). Kein JS. Zeichnen in c mit `stroke-dashoffset`. Die Einleitung steht in a und b von Anfang an. Platz für die Skala ist reserviert.

**Grenzen:** Blau: Teilstrich 4 plus die vorhandene Maßlinie unter dem Laib = zwei, mehr nicht. Q-04 (Laib-Schleife) bleibt unberührt, der Laib selbst wird nicht verändert. Die Stege im Logo werden nicht „geschnitten“ (15-03 b ist verworfen). Die Logo-Prägung bleibt.

**Dateien:** `src/components/HomeIntro.astro`, neu `src/ideas/i01-ph-scale/`.

**Film:** Startseite laden, 3 s stehen lassen. Einmal 1512, einmal 390. Für c: laden und die Zeichnung der Skala abwarten. Dazu ein Standbild bei reduzierter Bewegung.

---

### I-02 Die Zeile geht auf

**Quelle:** 15-02 und 16-04, zu einer Idee zusammengelegt. **Bereich A.**

**Was und warum:** Beim Klick auf ein Rezept fahren die zwei Linien der Zeile auseinander, und im Spalt liegt die Rezeptseite. Das ist der Einschnitt, der im Ofen aufgeht, als Seitenwechsel, und er nutzt nur Linien, die schon da sind.

**Fassungen**

- **a:** Der blaue Wischer bleibt. Davor fahren die zwei Linien der gewählten Zeile 8 px auseinander (0,2 s, `--ease`), und der Wischer startet aus dieser Zeile (aus 15-02 a und 16-04 a).
- **b:** Kein Blau. 0 bis 0,35 s: die Linien fahren an den oberen und unteren Rand, die anderen Zeilen fahren mit hinaus, der Name bleibt stehen. 0,35 bis 0,7 s: Name und Code wandern an ihren Platz im Rezeptkopf. 0,7 bis 1 s: Foto und Unterzeile kommen mit dem vorhandenen Sweep. Zurück läuft es rückwärts, und die Liste steht auf der Zeile, aus der man kam (Ablauf aus 16-04 b).

**Ort und Breiten:** nur der Weg Rezeptliste → Rezeptseite und zurück. Alle anderen Wechsel behalten den blauen Wischer. 1512, 1280, 390.

**Daten:** keine.

**Technik:** View Transitions API (Astro `ClientRouter` ist schon da). Die Lage der Zeile wird beim Klick gemessen und als CSS-Variable gesetzt. Der gemeinsame Name bekommt seinen `view-transition-name` per CSS unter `html[data-idee-2]`, also ohne Markup-Änderung an den Rezeptseiten (die gehören Bereich B). Browser ohne die API: blauer Wischer wie heute. Größenänderung des Namens kurz und gleichmäßig, damit es kein Zoom wird.

**Grenzen:** Der blaue Wischer ist ein festgelegter Baustein; b ersetzt ihn nur auf diesem einen Weg und nur im Prototyp. **Q-03** (Foto klappt am Handy beim Scrollen auf) wird nicht entschieden: Der Wechsel startet von der Zeile, wie sie gerade steht, mit oder ohne aufgeklapptes Foto, und ändert am Aufklappen nichts. Die Fassungen c beider Quellen sind verworfen (ganze Seite teilen; Register am Rand).

**Dateien:** `src/lib/pageWipe.ts`, `src/styles/transition.css`, `src/components/RecipeList.astro`, neu `src/ideas/i02-row-opens/`.

**Film:** Startseite, zur Liste scrollen, auf „Roggenmischbrot“ klicken, 1 s warten, zurück. Einmal mit einer Zeile oben, einmal mit einer Zeile unten im Bild. 1512 und 390. Dazu ein anderer Wechsel (Menü → Starter), der weiter den blauen Wischer zeigt.

---

### I-03 Foto aus dem Raster

**Quelle:** 15-04. **Bereich A.**

**Was und warum:** Beim Zeigen auf einen Rezeptnamen erscheint das Brotfoto als wachsendes Punktraster statt durch Einblenden. Der gepunktete Laib und das echte Brot werden ein Ding in zwei Zuständen, und man sieht das einzig Warme aus dem Kalten kommen.

**Fassungen**

- **a:** 0,35 s, Raster 4 px.
- **b:** 0,7 s, Raster 7 px, `--ease-sweep`. Beim Verlassen in 0,2 s weg, ohne Raster.

**Ort und Breiten:** Rezeptliste der Startseite, nur 1512 und 1280, bei Hover und Tastaturfokus. Am Handy ändert sich nichts (Q-03 offen).

**Daten:** keine. Das Foto wird nicht verändert, es liegt nur eine Lochmaske davor.

**Technik:** reines CSS: `mask-image` mit Punktmuster und harter Kante, Punktradius als registrierte Variable (`@property`), eine `transition`. Kein JS. Der 2-px-Rahmen sitzt auf dem Rahmen um das Bild, nicht auf der maskierten Ebene. Browser ohne `@property`: Foto sofort.

**Grenzen:** Fassung c (Foto bleibt halb gerastert) ist verworfen, sie nimmt dem Zeigen das echte Foto weg. Am Ende muss das Foto vollständig und ohne Restraster stehen.

**Dateien:** `src/components/RecipeList.astro` (nur ein Klassen-Haken), neu `src/ideas/i03-photo-raster/`.

**Film:** 1512, Maus langsam über drei Zeilen der Liste ziehen, auf jeder 1 s bleiben. Dann dasselbe mit der Tabulatortaste.

---

### I-04 Explosionszeichnung des Laibs

**Quelle:** 14-01. **Bereich A.**

**Was und warum:** In der FAQ-Gruppe „Backen & Aufbewahren“ steht der Laib als Explosionszeichnung (Ohr, Kruste, Krume, Boden) mit Positionsnummern, die auch vor den passenden Fragen stehen. Die lange FAQ bekommt ihren einen Höhepunkt, und man findet die Frage über das Bild.

**Fassungen**

- **a:** reine Linienzeichnung, 220 px breit, vier Teile, vier Nummern, rechts neben der Überschrift. Die Fragen bekommen nur die kleine Nummer in Mono.
- **b:** ca. 360 px, Kruste und Krume mit Punktraster gefüllt, Führungslinien zu den Nummern. Zeigt oder tippt man eine Nummer, bekommt die passende Frage den Fokus-Rahmen und umgekehrt. Ohne JS sind es Sprunglinks.

**Ort und Breiten:** Startseite, nur diese eine FAQ-Gruppe. 1512 und 1280: rechts neben der Überschrift im leeren Beton. 390: zwischen Überschrift und erster Frage.

**Daten:** Zuordnung Nummer → Frage in `src/ideas/data/loafParts.ts` (1 Ohr → Schnitt, 2 Kruste → Ofentrieb, 3 Krume → Krume, 4 Boden → „fertig?“). Die Wörter „ohr, kruste, krume, boden“ sind Platzhalter.

**Technik:** statisches Inline-SVG. b: ein Skript von etwa 20 Zeilen.

**Grenzen:** Streng als Schnitt gezeichnet, ohne Schatten, ohne Perspektive, sonst wird es ein Brot-Icon („So nicht: erfundene Bilder“). Wenn die Zeichnung beim Prüfen nicht wie eine technische Zeichnung wirkt, fällt die Idee weg. Kein Blau in der Zeichnung; das Höhenmaß „+20–50 %“ entfällt, weil es in der Explosionszeichnung keine echte Strecke hat. Der Fokus-Rahmen in b ist der vorhandene. Fassung c (FAQ-Gruppe neu gebaut) ist verworfen.

**Dateien:** `src/components/HomeLessons.astro`, `src/components/FaqItem.astro`, neu `src/ideas/i04-exploded-loaf/`, `src/ideas/data/loafParts.ts`.

**Film:** Startseite, zur Gruppe „Backen & Aufbewahren“ scrollen, 2 s stehen. Für b: nacheinander auf die Nummern 1 bis 4 zeigen, dann eine anklicken. 1512 und 390.

---

### I-05 Equipment-Blatt

**Quelle:** 14-04 (Valentins Impuls 1). **Bereich A.**

**Was und warum:** In der FAQ-Antwort „Equipment: Was brauche ich am Anfang?“ stehen die Teile als Linienzeichnungen in einer Reihe, mit Maß nur dort, wo Valentin eines nennt. Man sieht beim Einkauf, welche Größe gemeint ist.

**Fassungen**

- **a:** pro Zwischentitel der Antwort eine kleine Linienzeichnung (96 px hoch), direkt auf dem Beton, ohne Maß.
- **b:** ein Papierblatt über die Breite der Antwort, vier Zeichnungen auf einer Grundlinie mit gleichem Abstand: Gärkorb rund (Ansicht), Gärkorb oval (Draufsicht), Topf (Schnitt, Laib als Strichlinie darin), Klinge (Ansicht). Name in Display, Ansichtsart in Mono. 390: untereinander im selben Takt.

**Ort und Breiten:** Startseite, nur in dieser einen Antwort. 1512, 1280, 390.

**Daten:** Maße aus den Stücklisten BR-01 bis BR-04: „ø 22 cm“ und „25 × 15 cm“. Topf: kein Maß, also keine Maßlinie. **Klinge: kein Winkel.** Die „etwa 20°“ stehen nur im Baguette-Rezept BR-08, und das ist noch nicht veröffentlicht. Die Klinge steht deshalb ohne Maß, mit `TODO(valentin)` im Code. Ansichtsnamen sind Platzhalter.

**Technik:** vier handgebaute Inline-SVG, kein JS. Maßlinien in der Bauart von `DimensionLine`.

**Grenzen:** Blau nur „ø 22 cm“, alle anderen Maße dünn in Tinte. Formen dürfen nicht nach einer Marke aussehen. Die Ringe des ovalen Korbs sind der Abdruck einer Form an einem Ort, keine Flächentextur; höchstens vier Ringe, als Strichlinie. Fassung c (eigenes Blatt im echten Maßstab) ist verworfen: Die Maße von Topf, Glas und Form fehlen, und ein neuer Abschnitt berührt F-38.

**Dateien:** `src/components/FaqItem.astro`, `src/lib/answerBlocks.ts` (nur lesen, wenn möglich), neu `src/ideas/i05-equipment/`.

**Film:** Startseite, die Equipment-Frage öffnen, langsam durch die Antwort scrollen. 1512 und 390.

---

### I-06 Mehlmatrix

**Quelle:** 16-05. **Bereich A.**

**Was und warum:** Im Mehl-Blatt beantwortet eine Kreuztabelle Mehl × Brot die Überschrift „Welches Mehl ergibt welches Brot?“ mit Punkten. Mehl ist im Leitbild der Punkt, und man sieht beim Einkaufen, mit welchen Mehlen man die meisten Brote backen kann.

**Fassungen**

- **a:** Punkt ja oder nein, alle gleich groß (8 px, Tinte). Spaltenköpfe sind die Codes und führen zum Rezept. Mono, 1-px-Linien, auf dem Papier des Blatts. 390: Namensspalte 110 px, sieben Spalten zu 34 px, Köpfe „01“ bis „07“.
- **b:** Die Punktfläche zeigt den Anteil am Mehl des Rezepts (größter Wert über die Varianten). Ein hohler Ring heißt „eins von diesen“. Eine Mono-Zeile als Legende nennt die Regel (platzhalter).

**Ort und Breiten:** Startseite, Mehl-Blatt, Kopf des Abschnitts „Welches Mehl ergibt welches Brot?“. 1512, 1280, 390. Der vorhandene Text je Brot bleibt darunter stehen.

**Daten:** Punkte zur Build-Zeit aus den Zutaten der veröffentlichten Rezepte. Die Zuordnung Zutatenname → Mehlsorte liegt als Tabelle in `src/ideas/data/flourKinds.ts`. Findet der Ideen-Build einen Mehlnamen nicht in der Tabelle, bricht er mit Fehlermeldung ab (kein Raten). **Rechenregel für b, von Valentin zu bestätigen:** Anteil = Gramm dieser Sorte geteilt durch Gramm aller Mehle der Variante; gezeigt wird der größte Wert über alle Varianten; gezählt wird nach Sorte, nicht nach Mühle.

**Technik:** eine echte `<table>` mit Zeilen- und Spaltenköpfen, Punkte als CSS, je Zelle ein unsichtbarer Text („enthalten“). Kein JS.

**Grenzen:** **Q-01** und **Q-02** bleiben offen: kein Blau, keine Karten. Keine Summenzeile, keine Stückzahlen („So nicht: Zahlenkacheln“). Fassung c („Was habe ich da?“) ist verworfen: zu groß für diese Runde, eher ein eigenes Werkzeug.

**Dateien:** `src/components/FlourOverview.astro`, neu `src/ideas/i06-flour-matrix/`, `src/ideas/data/flourKinds.ts`.

**Film:** Startseite, Mehl-Blatt öffnen, bis zur Matrix scrollen, 3 s stehen, auf einen Spaltenkopf klicken. 1512 und 390.

---

### I-07 Soll und Ist (404)

**Quelle:** 16-08. **Bereich A.**

**Was und warum:** Über dem flachen Laib der 404-Seite steht gestrichelt der Umriss des aufgegangenen Laibs. Gestrichelt heißt „später“; der Witz erklärt sich jetzt selbst.

**Fassungen**

- **a:** gestrichelter Umriss in 1 px Tinte, Breite wie der flache Laib, Höhe wie der Laib der Startseite. Zwei Mono-Wörter „soll“ und „ist“ (platzhalter), 10 px. Keine Maßlinie, keine Zahl.
- **b:** dazu unter dem Text die Fragen mit dem Etikett „ging schief“ als kurze Liste zwischen 1-px-Linien. Jede führt auf die Startseite und öffnet ihre Antwort.

**Ort und Breiten:** 404-Seite. 1512, 1280, 390 (am Handy steht der Laib unter dem Knopf, der Umriss braucht ca. 120 px mehr Höhe; der Knopf bleibt im ersten Bildschirm).

**Daten:** b: Fragen aus `src/content/faq/general.md`, gefiltert nach `tag: ging schief`, unverändert im Wortlaut.

**Technik:** ein SVG-Pfad mit `stroke-dasharray`, abgeleitet aus der Silhouette von `OvenSpringLoaf`. Kein JS.

**Grenzen:** kein Blau, keine Notiz. Der Laib der Startseite und Q-04 bleiben unberührt. Fassung c (Laib wächst beim Klick) ist verworfen: Teig, der in 0,7 s aufgeht, widerspricht „Langsames ist langsam“.

**Dateien:** `src/pages/404.astro`, neu `src/ideas/i07-target-actual/`.

**Film:** eine falsche Adresse aufrufen, 3 s stehen. Für b: auf eine Frage klicken und die geöffnete Antwort auf der Startseite zeigen. 1512 und 390.

---

### I-08 Zeit als Strecke: Band im Kopf, Zeitplan „ab jetzt“

**Quelle:** 16-02 und 15-09, zusammengelegt. Entscheidung zum Ort: Im Kopf steht **die Zeit** (16-02), nicht die Prozente; die Bäckerprozente bleiben in der Stückliste (I-10). „Ab jetzt“ gibt es an **einer** Stelle, an der Achse des Zeitplans (15-09), nicht zusätzlich als Zeile im Kopf. **Bereich B.**

**Was und warum:** Die 2-px-Linie unter dem Rezeptkopf wird zum maßstäblichen Zeitband mit den Schraffuren der Legende, und der Zeitplan lässt sich auf die eigene Uhr stellen. Sieben Rezeptseiten sehen im ersten Bildschirm verschieden aus, und „wann muss ich anfangen?“ ist beantwortet.

**Fassungen**

- **a:** nur das Band. 10 px hoch, volle Breite (1512: 1280 px = 40 h, auf allen Seiten gleich), Schraffuren Starter, Teig, Kühlschrank, Ofen, Auskühlen, der Rest bleibt nackte 2-px-Linie. Keine Zahl, kein Wort. Wechselt mit dem Plan-Umschalter. Ein Klick springt zum Zeitplan. 390: unter dem Foto, 8 px hoch, volle Breite.
- **b:** dazu am Zeitplan ein kleiner Umschalter in Mono „beispiel / ab jetzt“ (platzhalter). „Ab jetzt“ verschiebt nur die Uhrzeiten und Tagesmarken unter dem Balken; der Balken bleibt. Am Balkenanfang ein 2-px-Strich in Tinte „jetzt“, am Block „genießen“ die Endzeit als „ca.“, auf Viertelstunden gerundet. „Du“-Marken zwischen 23 und 6 Uhr werden gestrichelt. Im Kopfband erscheint derselbe „jetzt“-Strich am Anfang.

**Ort und Breiten:** Rezeptseite, Kopf (Band) und Abschnitt „Beispiel-Zeitplan“ (Umschalter). 1512 und 1280 waagerecht, 390 senkrecht.

**Daten:** `schedule.segments` und `schedule.start`, wie sie sind. Keine neuen Zeiten. Die Endzeit in b ist gerechnet: Uhrzeit des Geräts plus die Beispiel-Dauern des Plans. Das steht im Prototyp dabei („gerechnet, platzhalter“).

**Technik:** a: dasselbe CSS wie `ScheduleBar`, zur Build-Zeit, kein JS außer dem vorhandenen Plan-Umschalter. Der Platz für das Band ist fest, es gibt keine Verschiebung. b: JS im Bereich von `recipeControls.ts` bzw. der Zeitplan-Komponente; im HTML steht immer der Beispielplan. Der Wechsel der Uhrzeiten nutzt den Ziffernwechsel aus I-11, wenn I-11 an ist, sonst wechselt er sofort.

**Grenzen:** Kein Blau: Der erste Bildschirm hat schon zwei (Maßlinie am Foto, aktiver Mehl-Schalter), am Zeitplan ist „genießen“ schon blau. **F-37 (a)** (sichtbares Ende im Zeitplan) und **F-07** (welche Gesamtdauer im Kopf) werden nicht entschieden: Fassung a zeigt keine Zahl; b ist ein Umschalter und ändert den Beispielplan nicht. Die Zeile „ca. 24 h“ bleibt, wie sie ist. Valentins Satz „geh nach dem Teig, nicht nach der Uhr“ darf in b nicht untergehen; die Endzeit steht deshalb nie ohne „ca.“. Verworfen: 16-02 c und 15-09 c (rückwärts planen, Achse ziehen), zu groß; 16-02 b als zweite Live-Zeile im Kopf, doppelt.

**Dateien:** `src/pages/rezepte/[slug].astro`, `src/components/PageHero.astro`, `src/components/ScheduleBar.css`, `ScheduleBarHorizontal.astro`, `ScheduleBarVertical.astro`, `src/lib/schedule.ts` (nur lesen), neu `src/ideas/i08-time-band/`.

**Film:** a: nacheinander BR-01, BR-06 und BR-07 öffnen, je 2 s im ersten Bildschirm, dann auf BR-01 den Plan umschalten („Über Nacht“ → „An einem Tag“). b: zum Zeitplan scrollen, „ab jetzt“ tippen, 2 s, zurück auf „beispiel“. 1512 und 390. Die Uhr des Browsers im Film fest einstellen (z. B. 14:20), damit die Aufnahme wiederholbar ist.

---

### I-09 Der Zeitplan zeichnet sich

**Quelle:** 15-01. **Bereich B.**

**Was und warum:** Kommt der Beispiel-Zeitplan ins Bild, wird er einmal von links nach rechts mit gleichbleibender Geschwindigkeit freigelegt. Die Nacht im Kühlschrank dauert auch beim Zeichnen lang; man sieht in zwei Sekunden, wo man etwas tun muss und wo man wartet.

**Fassungen**

- **a:** 1 s, ohne Stiftlinie. Nur die Kante wandert, die Notizen stehen von Anfang an.
- **b:** 2,1 s (3 × 0,7), `linear`, mit 2 px blauer Stiftlinie, die am Ende verschwindet. Uhrzeiten und Tagesmarken erscheinen, wenn der Stift sie passiert (0,2 s). Die Bleistiftnotizen kommen 0,7 s hinter dem Stift. Zuletzt der Block „genießen“ (0,35 s).

**Ort und Breiten:** Rezeptseite, Abschnitt „Beispiel-Zeitplan“. 1512 und 1280 nach rechts, 390 nach unten. Einmal pro Seitenaufruf und noch einmal beim Wechsel des Plans.

**Daten:** keine.

**Technik:** ein kleines Skript mit `IntersectionObserver` und Web Animations API, `clip-path`. Achse, Legende und Überschrift stehen von Anfang an. Ohne JS und bei reduzierter Bewegung steht der Plan fertig da (der Ausgangszustand im HTML ist der fertige Plan; das Skript verdeckt erst, wenn es läuft und der Plan noch nicht im Bild ist).

**Grenzen:** `linear` ist hier die begründete Ausnahme (wie beim Laib). Die Stiftlinie ist das einzige zusätzliche Blau und nur während der Bewegung da. Mit I-08 b: erst zeichnet sich der Plan, der Umschalter ist danach bedienbar. Fassung c (Stift setzt an jeder Marke ab) ist verworfen: 3,5 s sind zu lang.

**Dateien:** `ScheduleBarHorizontal.astro`, `ScheduleBarVertical.astro`, `src/components/ScheduleBar.css`, neu `src/ideas/i09-schedule-draws/`.

**Film:** BR-01 öffnen, in ruhigem Tempo zum Zeitplan scrollen, die Zeichnung abwarten, dann den Plan umschalten. 1512 und 390. Dazu ein Standbild bei reduzierter Bewegung.

---

### I-10 Bäckerprozent-Maßstab

**Quelle:** 14-03. **Bereich B.**

**Was und warum:** In der Stückliste zeigt ein Strich pro Zutat ihren Anteil am Mehl (Mehl = 100 %). Aus der Tabelle wird ein Proportionssystem, und man sieht ohne Rechnen, dass Ciabatta viel nasser ist als Weizenbrot.

**Fassungen**

- **a:** eine einzige Maßstabsleiste unter der letzten Zeile: Strecke 0 bis 100, darauf Marken für Wasser, Starter und Salz mit Mono-Zahl. Die Zeilen bleiben unverändert.
- **b:** ein Strich pro Zeile (2 px Tinte auf gepunkteter Grundlinie), Prozentzahl rechts in Mono, Skala am Fuß, im schwarzen Kopf rechts „mehl = 100 %“. Mehrere Mehle liegen hintereinander auf derselben Strecke. Die Endmarke beim Wasser ist ein kurzer senkrechter Strich in **Tinte**. Bei Rezepten mit mehr als sieben Zeilen (Toast, Saatenbrot) fällt b auf a zurück.

**Ort und Breiten:** Rezeptseite, Stückliste (Laptop: Spalte 408 px; Handy: Blatt von unten). Nicht im PDF.

**Daten:** aus den vorhandenen Gramm gerechnet, keine neuen Mengen. **Rechenregel, von Valentin zu bestätigen:** Prozent = Gramm der Zutat geteilt durch Gramm aller Mehle der gewählten Variante; Wasser und Mehl im Starter zählen nicht mit; „Wasser (mit dem Salz)“ zählt zum Wasser; Haferdrink und Kochstück beim Toast werden einzeln gezeigt und nicht zum Wasser gezählt; eine Nachkommastelle. Welche Zeile Mehl, Wasser, Starter oder Salz ist, steht in `src/ideas/data/bakersRoles.ts`, nicht im Rezept. Die Zahlen tragen im Prototyp „gerechnet, platzhalter“.

**Technik:** reines CSS, Breite als `calc()` aus einem Wert pro Zeile, zur Build-Zeit gerechnet für jede Variante. Beim Wechsel der Menge ändert sich nichts (das Verhältnis bleibt), beim Wechsel des Mehls setzt das vorhandene Skript ein Attribut. Die Höhe der Stückliste ist mit eingeschalteter Idee fest und ändert sich beim Umschalten nicht.

**Grenzen:** Kein Blau: Im selben Bildschirm stehen am Laptop schon der Mehl-Schalter und der Plan-Schalter. Q-05 bleibt unberührt. Fassung c (Zeilenhöhe folgt dem Gewicht) ist verworfen: Sie verschiebt alles darunter und macht Salz schwer lesbar.

**Dateien:** `src/components/PartsList.astro`, `src/components/PartsSheet.astro`, `src/lib/scaling.ts` (nur lesen), neu `src/ideas/i10-bakers-percent/`, `src/ideas/data/bakersRoles.ts`.

**Film:** BR-01, Stückliste im Bild, die drei Mehle nacheinander wählen (die Wassermarke wandert), dann 2× wählen (nichts wandert). Danach BR-07 Ciabatta zum Vergleich. 1512; am Handy das Blatt aufziehen.

---

### I-11 Zählwerk in der Stückliste

**Quelle:** 15-05. **Bereich B.**

**Was und warum:** Beim Wechsel von Menge oder Mehl bewegen sich in der Gramm-Spalte nur die Ziffern, die sich ändern, wie an einer Waage. Man sieht ohne Farbe, welche Zeilen sich geändert haben.

**Fassungen**

- **a:** kein Rollen. Die Zahl springt in vier Schritten über Zwischenwerte auf den neuen Wert (0,2 s, `steps(4)`).
- **b:** Rollen je Ziffer, 0,35 s mit `--ease`, von rechts nach links um 0,05 s versetzt. Ziffern, die gleich bleiben, stehen still.

**Ort und Breiten:** Rezeptseite, Stückliste, nur die Mengen-Spalte. 1512, 1280 und im Handy-Blatt.

**Daten:** keine. Der neue Wert steht sofort im Dokument, die Bewegung liegt darüber.

**Technik:** im Bereich von `recipeControls.ts` (alter und neuer Wert sind dort bekannt). Je geänderter Ziffer ein Fenster mit zwei Ziffern, `transform`. Mono hat feste Breiten, nichts springt. Der Zellentext für Screenreader ist der neue Wert, die Rollen sind `aria-hidden`. Stellenwechsel (95 → 190) und Kommazahlen sauber behandeln.

**Grenzen:** **Q-05** fragt für denselben Moment nach einer kurzen blauen Färbung. Das Zählwerk entscheidet die Frage nicht: Es nutzt kein Blau und bleibt ein abschaltbarer Prototyp. Sagt Valentin bei Q-05 ja, gilt entweder Färbung oder Zählwerk, nie beides. Nicht langsamer als b; Fassung c (Zeile für Zeile, 1 s) ist verworfen, für eine Bedienung zu langsam.

**Dateien:** `src/lib/recipeControls.ts`, `src/components/PartsList.astro`, neu `src/ideas/i11-counter/`.

**Film:** BR-01, Stückliste im Bild: 1× → 2× → 0,5× → 1×, dann das Mehl wechseln (Starter und Salz bleiben ruhig). 1512, Aufnahme mit 60 Bildern pro Sekunde, weil die Bewegung kurz ist.

---

### I-12 Die Stückliste liest mit

**Quelle:** 15-06. **Bereich B.**

**Was und warum:** Die Stückliste antwortet auf den Arbeitsgang, bei dem man gerade ist: Am Handy zeigt die schwarze Leiste unten die Zutat dieses Schritts („04  120 g starter“). Mit Teig an den Händen muss man das Blatt nicht aufziehen.

**Fassungen**

- **a:** nur am Handy, nur der Text der Leiste. Wechsel in 0,35 s: alte Zeile nach oben weggeschnitten, neue von unten.
- **b:** dazu am Laptop: Zeigt oder tippt man auf einen Arbeitsgang, wird die passende Zeile der Stückliste markiert, und umgekehrt. Marke: 2 px **Tinte** links an der Zeile und die Positionsnummer schwarz hinterlegt, 0,2 s.

**Ort und Breiten:** Rezeptseite. 390: die feste Leiste „Stückliste“. 1512 und 1280: Stückliste neben dem Arbeitsplan. Nur bei Arbeitsgängen, in denen eine Zutat dazukommt.

**Daten:** Zuordnung Schritt → Zutaten-Position je Rezept, Variante und Plan in `src/ideas/data/stepUses.ts` (z. B. Schritt 040 → Position 04). Die Leistenzeile besteht nur aus Positionsnummer, Menge und Zutatenname aus der Stückliste, mit der gewählten Menge. Bei mehreren Positionen steht „01–03“ mit der Zahl der Zutaten. Schritte ohne Eintrag: Die Leiste zeigt den heutigen Text. Die Zuordnung ist Arbeit des Bauers und von Valentin zu bestätigen. Für die Videos reichen BR-01 und BR-07; Rezepte ohne Eintrag verhalten sich wie heute.

**Technik:** `IntersectionObserver` bestimmt den Schritt in der Bildmitte, kein Scroll-Handler. Kein `aria-live` an der Leiste. Die Leiste behält ihre Höhe.

**Grenzen:** Kein Blau (das eine Blau dieses Bildschirms gehört dem Maß in I-13). Die Leiste folgt dem Plan, nicht Valentins Randnotizen (Autolyse, Salz). Fassung c (blaue Hinweislinie quer über die Seite) ist verworfen.

**Dateien:** `src/components/WorkPlan.astro`, `src/components/PartsList.astro`, `src/components/PartsSheet.astro`, `src/lib/partsSheet.ts`, neu `src/ideas/i12-parts-follow/`, `src/ideas/data/stepUses.ts`.

**Film:** 390, BR-01: langsam durch den Arbeitsplan scrollen, bei 040 und 050 je 1 s halten, die Leiste ist im Bild. Dann 2× wählen und noch einmal zu 040 (die Menge in der Leiste stimmt). 1512 für b: Maus über drei Arbeitsgänge, dann über zwei Zeilen der Stückliste.

---

### I-13 Schnitt und Pegel am Arbeitsplan

**Quelle:** 14-05, dazu die Pegel 14-06 und 15-07, zusammengelegt. Entscheidung: **eine** Form für den Pegel (Linienzeichnung im Schnitt wie 14-06, statisch wie 15-07 a), **ein** Ort (der Arbeitsgang Stockgare im Rezept, mit der Zahl dieses Brotes). Kein ASCII, keine Blasen, kein Steigen. **Bereich B.**

**Was und warum:** Jedes Brot bekommt im Arbeitsplan seine eigene Schnittzeichnung genau dort, wo Valentin ein Zentimeter-Maß nennt, und an der Stockgare einen Pegel mit zwei Marken. Der Arbeitsplan bekommt unter dem ersten Bildschirm ein Bild, und die zwei unsichersten Handgriffe (wie tief schneiden, wie weit gehen lassen) werden ablesbar.

**Fassungen**

- **a:** nur die Schnittzeichnung, 120 px breit, Umriss, Schnittlinie und das eine Maß in Blau. Keine Füllung.
- **b:** Schnittzeichnung ca. 200 px, Teig im Schnitt mit dem Punktraster „Teig“ aus der Legende, Mittelachse, Maß in Blau, Unterzeile in Mono (platzhalter). Dazu am Arbeitsgang Stockgare der Pegel: Gefäß im Schnitt, ca. 72 × 110 px, Marke „start“ und Marke mit dem Ziel aus dem Rezepttext, beide in dünner Tinte, Teig als Punktraster bis zur Zielmarke.

**Ort und Breiten:** Rezeptseite, Arbeitsplan. 1512 und 1280: in der linken Phasen-Spalte unter dem Phasen-Namen (bei 1280 prüfen, ob 200 px passen, sonst 160 px). 390: unter dem Text des Arbeitsgangs, vor der Dauer. Die Zeilenhöhe des Arbeitsgangs wächst am Laptop nicht.

**Daten:** in `src/ideas/data/stepDrawings.ts`, je Rezept: welcher Schritt, welche Vorlage, welches Maß. Die Zahlen werden beim Bauen gegen den Schritt-Text geprüft (das Maß muss wörtlich im Text des Schritts stehen, sonst bricht der Ideen-Build ab).

| Brot | Schnittzeichnung | Maß | Pegel-Ziel |
|---|---|---|---|
| BR-01 bis BR-04 | Laib im Querschnitt, schräge Schnittlinie | 1 cm | aus dem Schritt-Text (BR-01: +50 %) |
| BR-05 Toast | Kastenform im Schnitt, Deckel als Strichlinie | 1,5–2 cm bis zum Rand | aus dem Schritt-Text, sonst kein Pegel |
| BR-06 Focaccia | Form in der Draufsicht | 30 × 20 cm | aus dem Schritt-Text, sonst kein Pegel |
| BR-07 Ciabatta | keine (kein Maß im Text) | – | +40 % |

Nennt ein Rezept kein Ziel (Roggenmischbrot, siehe A7-05), gibt es keinen Pegel. Die Lücke ist richtig.

**Technik:** drei SVG-Vorlagen (Laib, Form, Blech) und ein Pegel-Baustein mit zwei Parametern, alles statisch zur Build-Zeit. Kein JS.

**Grenzen:** Blau nur das eine Maß der Schnittzeichnung; der Pegel ist ganz in Tinte. Der Winkel des Schnitts ist nicht genannt („schräg“): keine Gradzahl. Der Anfangsstand im Pegel ist frei gewählt und wird nicht bemaßt; die Marke ist eine Linie, kein gemaltes Klebeband (das kleine Rechteck aus der Skizze fällt weg). „1,5–2 cm“ ist ein Bereich und wird als Bereich gezeichnet. F-08 und A7-05 bleiben offen. Verworfen: 14-05 c (vorher und nachher in einer Zeichnung), 14-06 b als zweiter Ort in der FAQ, 14-06 c (Pegel an vier Stellen), 15-07 b und c (steigender Mono-Pegel, Echtzeit).

**Dateien:** `src/components/WorkPlan.astro`, neu `src/ideas/i13-cut-and-gauge/`, `src/ideas/data/stepDrawings.ts`.

**Film:** BR-01: zum Arbeitsgang Stockgare scrollen (Pegel), 2 s, weiter zum Backschritt (Schnitt), 2 s. Dann dieselben zwei Stellen bei BR-05 Toast und BR-07 Ciabatta (dort nur der Pegel). 1512 und 390.

---

### I-14 Glas am Maßstab

**Quelle:** 14-02 und 16-03, zusammengelegt: Das Glas ist die senkrechte Achse, die Zeit die waagerechte. **Bereich B.**

**Was und warum:** Die Marken „start“ und „×2“ des Starterglases laufen als Linien in ein Blatt Millimeterpapier weiter, auf dem das Zeitfenster „3–6 h“ als Bereich steht; die Merkhilfe bekommt dieselbe Achse. Aus der Schleife wird ein Messgerät, und man sieht auf einen Blick, wann man backen kann.

**Fassungen**

- **a:** oben bleiben die drei Zeilen, wie sie sind. Die Marken „start“ und „×2“ werden als 1-px-Linien bis an die Zeilen verlängert, die Zeile „3–6 h“ bekommt einen kleinen Toleranzbalken (14-02 a). In der Merkhilfe bekommt die Tabelle rechts eine Spalte mit drei Bereichs-Balken auf einer gemeinsamen Achse 0 bis 16 h, Schraffur „starter“ (16-03 a).
- **b:** oben ersetzt ein Papierblatt (ca. 420 × 330 px) die drei Zeilen (14-02 b). Vom Punkt „gefüttert“ gehen zwei gerade Linien zum frühesten (3 h) und spätesten (6 h) Erreichen von „×2“, die Fläche dazwischen ist die Toleranz, danach eine Strichlinie. Die drei Texte stehen als Mono-Beschriftung an ihren Stellen. „3–6 h“ ist das blaue Maß. Die Merkhilfe wie in a.
- **c:** wie b, dazu läuft ein 2-px-Strich in Tinte im Takt der Glas-Schleife über die Zeitachse (16-03 b). Bei reduzierter Bewegung steht er am Fenster „3–6 h“.

**Ort und Breiten:** Starterseite, erster Bildschirm rechts vom Glas und die Merkhilfe am Seitenende. 390: das Papier steht unter dem Glas, die Marken werden dort als eigene Skala wiederholt.

**Daten:** nur Zahlen, die auf der Starterseite stehen: 0 h, 3–6 h, ×2, und die drei Fenster der Merkhilfe (3–6 h, 8–12 h, 10–16 h). Kein erfundener Kurvenverlauf: nur gerade Linien zwischen genannten Werten, im Blatt das Mono-Wort „schema“ (platzhalter).

**Technik:** statisches SVG. Die Ausrichtung Glas-Marke zu Papierlinie wird pro Breite aus der Zeichenhöhe des ASCII-Glases gerechnet und muss auf den Pixel stimmen (das ist der Moment der Idee). c nutzt den vorhandenen Takt der Glas-Animation, kein eigenes Intervall.

**Grenzen:** Blau: „fällt wieder zusammen“ ist heute blau, dazu das Maß „3–6 h“ = zwei, mehr nicht; in b wird die Beschriftung „danach“ deshalb nicht zusätzlich blau. Valentins Notiz „im winter eher 4–6 h“ bleibt, wo sie ist. **Q-04** (Glas läuft endlos, anhalten?) wird nicht entschieden: a und b fassen die Schleife nicht an; c hängt an der Schleife, wie sie ist, und fällt weg, wenn Valentin sie abstellt. Die Zeilen heißen im Inhalt noch `TODO(valentin)`, daran ändert sich nichts. Verworfen: 14-02 c (zweites Fenster aus der Randnotiz) und 16-03 c (Schieber und Schalter), zu groß und nah an Q-04.

**Dateien:** `src/pages/starter.astro`, `src/components/StarterJar.astro`, `src/lib/starterJar.ts` (nur lesen), neu `src/ideas/i14-jar-scale/`.

**Film:** Starterseite laden, eine volle Runde der Schleife (ca. 14 s) im ersten Bildschirm, dann zur Merkhilfe scrollen. 1512 und 390. Dazu je ein Standbild mit Lupe auf die Stelle, an der die Glas-Marke die Papierlinie trifft.

---

## Verworfen

| Idee | Grund |
|---|---|
| 14-07 Faltprotokoll | Zweites Bleistift-Element neben den Notizen (Prinzip 8), braucht Runden-Daten je Rezept, hängt an A7-09 und F-08. Klein. |
| 14-08 Prüfvermerk „gebacken“ | Impuls 6. Die blaue, schief gesetzte Form ist ein Stempel und steht unter „So nicht“. Die stempelfreie Form (Feld im Schriftfeld) braucht ein Datum, das es nicht gibt, und ändert das Schriftfeld, das heute trägt. Fassung c speichert im Gerät und braucht einen neuen Satz im Datenschutz. Deshalb ganz gestrichen; zurückstellen, bis Valentin Datum und Wortlaut liefert. |
| 14-09 Zustandsschiene | Schraffur an jeder Zeile ist nah an „ein Stil stumpf überall“. Die Zuordnung Schritt → Zustand ist nicht eindeutig (A7-07, A7-08), c greift in F-37 ein. Die Schraffuren kommen mit I-08 schon an einen zweiten Ort. |
| 14-06 als eigener Ort in der FAQ | In I-13 aufgegangen. Ein zweiter Pegel in der FAQ wäre doppelt. |
| 15-03 b, c Auftritt der Startseite | a ist in I-01 aufgegangen. b (Stege werden geschnitten) und c (Laib wird gesiebt, Canvas) sind Schau ohne Aussage und nah an „Buchstaben, die einzeln hereinwackeln“. |
| 15-07 Garpegel aus Mono-Zeichen | In I-13 aufgegangen, aber ohne ASCII und ohne Steigen: Ein zweites ASCII-Objekt entwertet das Starterglas (Prinzip 12), und ein Pegel nach der Uhr widerspricht „geh nach dem Teig“. |
| 15-08 Lupe auf der Krume | Nah an „eigener Mauszeiger“ und „Bilder, die beim Zeigen zoomen“. Das Vermessen braucht echte Maße, die fehlen. Die meisten Krumenfotos sind noch „foto folgt“. |
| 15-10 Backmodus | Größter Nutzen, aber ein eigener Umbau mit Navigation, Fokus und gespeichertem Zustand. Kein Prototyp für diese Runde, sondern ein eigenes Projekt. I-12 liefert den kleinsten Teil davon. |
| 16-06 Schriftfeld der ganzen Seite | Füllt Leere ohne zwingenden Grund (Prinzip 1), wiederholt die Rezeptliste in klein, das Feld „blätter“ ist nah an Zahlenkacheln, der Prüfvermerk ist wieder Impuls 6. Leise und schwach. |
| 16-07 Blatt zum Mitschreiben (PDF) | Nützlich, aber auf der Website kaum sichtbar und nicht filmbar. 120 Blätter müssen neu gebaut werden und wieder auf eine Seite passen; das Risiko ist für den Gewinn zu groß. Vormerken für die Runde nach F-36. |
| 14-03 im Rezeptkopf | Kein eigener Vorschlag, aber als Konflikt genannt: Im Kopf steht die Zeit (I-08). Zwei Bänder übereinander gibt es nicht. |

Einzelne Fassungen, die gestrichen sind, stehen bei der jeweiligen Idee unter „Grenzen“.

**Zu Impuls 6 (Stempel):** In dieser Runde gibt es keinen Stempel und keinen Prüfvermerk. Wenn Valentin ihn will, braucht es zuerst seine Entscheidung gegen das „So nicht“ des Leitbilds und ein echtes Datum je Rezept.

## Bereiche und Dateien

Agent 18 (A) und Agent 19 (B) laufen nacheinander. Trotzdem gilt: Niemand ändert eine Datei des anderen Bereichs. Gemeinsame Dateien haben genau einen Besitzer; der andere fragt über einen Eintrag in `koordination.md`.

### Gemeinsame Dateien und ihr Besitzer

| Datei | Besitzer | Regel für den anderen |
|---|---|---|
| `src/lib/ideas.ts` (`IDEAS_ENABLED`, liest beide Verzeichnisse) | A | B ändert sie nicht. |
| `src/ideas/registry-a.ts` (I-01 bis I-07) | A | – |
| `src/ideas/registry-b.ts` (I-08 bis I-14) | B | A legt sie im ersten Commit mit allen sieben Einträgen aus dieser Datei an (Status „offen“); danach gehört sie B. |
| `src/layouts/BaseLayout.astro` (Laufzeit-Skript, Bedienfeld) | A | B braucht dort nichts; Ideen hängen an `html[data-idee-N]`. |
| `src/styles/tokens.css` | A | Keine neuen Tokens geplant. Wenn doch: Eintrag in `koordination.md`, A trägt ein. |
| `src/styles/global.css`, `base.css`, `focus.css`, `radii.css` | A | B schreibt CSS nur in den eigenen Ideen-Ordner. |
| `src/ideas/drawing.css` (Linienarten der Familie „Zeichnung“: 2 px Kante, 1 px Maß, Strichlinie, Strichpunktlinie, Punktraster als SVG-Muster) | A, im Infrastruktur-Commit | B liest und nutzt sie (I-13, I-14). Änderungswunsch per Eintrag. |
| `src/lib/pageInit.ts`, `src/lib/pageWipe.ts`, `src/styles/transition.css` | A | B meldet eigene Skripte mit dem vorhandenen `onEachPageLoad` an, ohne die Datei zu ändern. |
| `src/components/ScheduleBar.css` (Schraffuren) | B | A nutzt eigene SVG-Muster aus `drawing.css`, nicht diese Datei. |
| `src/components/DimensionLine.astro`, `MarginNote.astro`, `TitleBlock.astro`, `OvenSpringLoaf.astro` | niemand ändert sie | Nur lesen oder einbinden. |
| `src/content.config.ts`, `src/content/**` | niemand ändert sie | Zusatzdaten nur unter `src/ideas/data/`. |
| `src/pages/ideen.astro` (Galerie) | A baut das Gerüst | B liefert nur Einträge über `registry-b.ts` und Videos in `.shots/ideen/`. |
| `package.json` (`build:ideen`), `astro.config.*`, `.gitignore` (`dist-ideen/`) | A | – |
| `tests/` | A: `tests/ideen-a.spec.ts`; B: `tests/ideen-b.spec.ts` | Vorhandene Tests ändert keiner. Der Test „normaler Build ist pixelgleich und enthält kein `data-idee`“ gehört A. |
| `docs/ideen/koordination.md` | beide | Jeder trägt nur eigene Zeilen ein. |

Rezeptseiten (`src/pages/rezepte/[slug].astro`, `PageHero.astro`, `WorkPlan.astro`, `PartsList.astro`, `PartsSheet.astro`, `ScheduleBar*.astro`, `recipeControls.ts`, `partsSheet.ts`), Starterseite (`starter.astro`, `StarterJar.astro`) und PDF gehören B. I-02 braucht den Rezeptnamen als gemeinsames Element; A löst das per CSS unter `html[data-idee-2]` und fasst keine dieser Dateien an.

Einbindung in vorhandene Komponenten immer in derselben Form: eine Zeile `{IDEAS_ENABLED && <… />}` an der Stelle der Idee, sonst nichts. So bleibt das HTML des normalen Builds gleich.

### Bereich A, Reihenfolge (Agent 18)

1. **Infrastruktur** (ein Commit, vor allem anderen): `src/lib/ideas.ts`, beide Verzeichnisse, Laufzeit-Skript für `?idee=` mit Weitergabe beim Seitenwechsel, Bedienfeld, `npm run build:ideen` nach `dist-ideen/`, `src/ideas/drawing.css`, Gerüst der Galerie `/ideen` (oben das Leitbild in drei Sätzen, darunter je Idee Titel, ein Satz, Platz für Videos, Links), Test „normaler Build unverändert“.
2. **I-03 Foto aus dem Raster** (klein, reines CSS, prüft die Schalter-Technik an einem echten Fall).
3. **I-01 pH-Skala als Horizont.**
4. **I-02 Die Zeile geht auf** (der teuerste Teil; früh, solange Zeit ist).
5. **I-06 Mehlmatrix.**
6. **I-04 Explosionszeichnung.**
7. **I-07 Soll und Ist.**
8. **I-05 Equipment-Blatt** (zuletzt: reine Zeichenarbeit, am ehesten verzichtbar).

### Bereich B, Reihenfolge (Agent 19)

1. **I-08 Zeit als Strecke** (a zuerst; setzt die Schraffuren an den zweiten Ort).
2. **I-10 Bäckerprozent-Maßstab.**
3. **I-11 Zählwerk** (vor I-08 b, das den Ziffernwechsel mitnutzt).
4. **I-08 b „ab jetzt“.**
5. **I-09 Der Zeitplan zeichnet sich.**
6. **I-12 Die Stückliste liest mit.**
7. **I-13 Schnitt und Pegel.**
8. **I-14 Glas am Maßstab.**

Das PDF bleibt in dieser Runde unverändert (16-07 ist verworfen); B baut die 120 Blätter nicht neu.

### Was zusammen eingeschaltet wird

Für das Gesamtbild-Video am Ende, je eine Fassung pro Idee:

- Startseite: `?idee=1b,2b,3b,4a,5b,6a`
- Rezeptseite: `?idee=8a,9b,10b,11b,12a,13b`
- Starterseite: `?idee=14b`
- 404: `?idee=7a`

Der Prüfer zählt dabei pro Bildschirm die blauen Stellen (höchstens zwei) und die Notizen (höchstens eine neue: keine).

## Für Valentin zu bestätigen

- Rechenregel der Bäckerprozente (I-10) und der Anteile in der Mehlmatrix (I-06 b).
- Zuordnung Arbeitsgang → Zutat (I-12) und Frage → Brotteil (I-04).
- Alle neuen Wörter: „ohr, kruste, krume, boden“, Ansichtsnamen im Equipment-Blatt, „soll“, „ist“, „beispiel / ab jetzt“, „jetzt“, „schema“, „mehl = 100 %“.
- Fehlende Maße, die Zeichnungen heute leer lassen: Topf, Kastenform, Starterglas, Winkel der Klinge (steht nur im unveröffentlichten Baguette), Laibmaße.
- Impuls 6 (Stempel): in dieser Runde nicht gebaut, siehe „Verworfen“.
