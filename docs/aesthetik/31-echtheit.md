# Ästhetik-Runde: Warum die Seite nach Computer aussieht

Agent 31 „Echtheit“, Stand 2026-12-21. Analyse und Vorschläge. Nichts auf der Seite geändert.

## Oberste Leitlinie

Wortlaut von Valentin (2026-12-19). Gilt vor allem anderen.

> Was pH4 ist:
>
> - ein persönliches Notizbuch und eine Rezeptsammlung meiner eigenen, erprobten Sauerteig-Rezepte
> - optisch, stilistisch und ästhetisch verbindet es den Stil technischer Zeichnungen und eine brutalistische, minimalistische, moderne Ästhetik mit der traditionellen Handwerkskunst des Sauerteigbackens
>
> Ästhetik ist das wichtigste Wort. Nicht nur im Stil technischer Zeichnungen bleiben (das auch), sondern immer die Ästhetik der Seite im Blick haben: Brutalismus, Minimalismus, Inspiration aus Architektur, Mode und Kunst. Und im Kontrast dazu das Thema, die traditionelle Backkunst des Sauerteigs, in diese neue Ästhetik und technische Bildsprache übersetzen.

## Kurz gesagt

1. Die Seite wirkt nicht wegen fehlender Details künstlich, sondern weil jede Unregelmäßigkeit, die sie hat, selbst wieder regelmäßig ist: Kacheln, Zufallsrauschen, gleiche Drehung, gleiche Schrift für die Hand.
2. Alles ist perfekt am Rechner gebaut: jede Linie genau 1 oder 2 px, jeder Kreis exakt, jeder Punkt auf einem 6-px-Raster, jedes Papier beginnt mit seinem Gitter genau an seiner Kante.
3. Echte Dinge tragen Spuren von Herstellung und Gebrauch, und zwar an einem bestimmten Ort mit Grund: Druck und Schnitt verfehlen sich, die Ecke ist geknickt, wo man greift, die Tinte setzt am Strichanfang an.
4. Der größte Hebel ist deshalb nicht „mehr Textur“, sondern echte Vorlagen (Scans von Papier, Beton, Stempel, Schnur, Valentins Handschrift) und Spuren mit Grund an wenigen Stellen, während die Ordnung im Raster streng bleibt.
5. Die technische Strenge bleibt; „echt“ heißt hier: Druck auf echtem Papier und Zeichnung mit echter Feder, nicht rustikal und nicht auf alt gemacht.

## Wie ich vorgegangen bin

- Gebaut: der Stand `HEAD` (Commit `dd9af26`) in einer eigenen Kopie, `$TMPDIR/ae-31`.
- Aufnahmen: Playwright bei 1512 px Breite, Gerätefaktor 2, einige bei 4. Bewegung reduziert, damit Laib und Karussell stillstehen.
- Alle Bilder liegen in `.shots/aesthetik/31/` (nicht im Repo).
- Dazu die Quelldateien der Texturen in `public/assets/` und der Code der Bauteile.
- Maßstab für „echt“: Valentins Fotos in `src/assets/photos/`, vor allem `rund.jpg` (Kopie: `foto-rund.png`).

## Diagnose pro Element

### Etikett (ObjectTag)

Bild: `etikett-4x.png`, `etikett.png`, `etikett-starter.png`.

- **Rand:** ein 2-px-Tintenrand, der genau auf der Schnittkante sitzt (`.object-tag__outline` mit `clip-path`). Bei echtem Druck liegen Druckrahmen und Stanzkante nie genau aufeinander. Hier ist es eine Form, kein bedrucktes Papier.
- **Fasen:** beide Ecken exakt 12 px, spiegelgleich.
- **Gitter:** weiße Linien alle 8 und 40 px (`.mm-paper`). Echtes Millimeterpapier hat gedruckte, dunklere Linien. Weiße Linien auf hellem Grund gibt es in keinem Papier.
- **Gitter beginnt an der Kante:** der Hintergrund startet bei `0 0` jedes Elements. Jedes Papier auf der Seite ist so „geschnitten“, dass eine Gitterlinie genau auf dem Rand liegt. Bei echtem Papier ist das Zufall.
- **Öse:** zwei konzentrische 1-px-Kreise mit genau 5 px Abstand, mittig um das Loch. Eine echte Verstärkung ist ein eigener Papierring: andere Farbe, eigene Dicke, selten genau mittig.
- **Schnur:** zwei gerade 1-px-Linien (`<line>`). Keine Dicke, keine Drehung, kein Knoten.
- **Nagel:** ein perfekter schwarzer Kreis, 8 px.
- **Papier:** flach. Keine Faser, kein Knick, keine Ecke, die vom Greifen weich ist.
- **Kleiner Laib im Etikett:** dasselbe 6-px-Punktraster wie überall.
- **Was gut ist:** die Neigung von 3° und das Schwingen. Das ist das Einzige am Etikett, das nach Gegenstand wirkt.

### Arbeitsschritt-Zeichnungen

Bild: `schritt-1-4x.png`, `schritt-1.png`, `schritt-2.png`, `schritt-3.png`, `schritt-starter.png`.

- **Strich:** genau 1 px oder 2 px, nie dazwischen (`drawing.css`, `vector-effect: non-scaling-stroke`). Auch die Hand, die Teigoberfläche und die Grundlinie.
- **Enden:** `butt`, also gerade abgeschnitten. Eine Feder setzt an, ein Stift läuft aus.
- **Kurven:** glatte Bézier-Bögen. Die Schüssel ist links und rechts spiegelgleich.
- **Grundlinie:** eine einzige Linie, von Rand zu Rand, ohne Ansatz.
- **Teig:** das Raster „Teig“ aus `DrawingPatterns.astro`. 1,5-px-Punkte auf 6 px, Reihen versetzt. Jede Zeile ist gleich, der Teig hat weder oben noch unten.
- **Gärkorb im Schnitt** (`schritt-3.png`): eine Kette exakt gleicher Kreise. Echtes Peddigrohr ist ungleich dick und gequetscht.
- **Hand:** eine Umrisslinie, gleich dick, ohne Knöchel oder Nagel. Sie ist aus dem Kopf gezeichnet.
- **Was gut ist:** Aufbau, Maßstab, Beschriftung und die schwarze Leiste. Die Familie ist klar und streng. Das soll bleiben.

### Geräteblatt

Bild: `geraete.png`.

- **Gärkorb oval:** drei exakte, ineinanderliegende Ellipsen. Ein echter Gärkorb ist eine Spirale aus Rohr. Valentins Brot zeigt genau diese Spirale (`foto-rund.png`). Das ist der deutlichste Fall von „aus dem Kopf gezeichnet“.
- **Gärkorb rund:** drei gerade Querlinien statt Rillen.
- **Knetmaschine, Klinge, Starterglas:** sehen aus wie Symbole aus einem Symbolsatz. Keine Eigenheit, die nur Valentins Gerät hat (Markenprägung, Schraube, Kratzer, Etikett).
- **Topf:** gut, weil er nach Valentins Maß gebaut ist (11 cm).

### Der Laib (OvenSpringLoaf)

Bild: `laib-4x.png`, `laib.png`, `start-oben.png`. Vergleich: `foto-rund.png`.

- **Umriss:** fast eine exakte Ellipse. Valentins echter Laib ist schief, eine Seite höher, das Ohr steht ab.
- **Punkte:** bei 4× sieht man kleine Pixelkreuze, alle gleich groß. Das ist das Muster eines Rasterverfahrens im Bild-Sprite (900 px breit), keine gesetzten Punkte.
- **Dichte:** fast überall gleich. Kein Licht von einer Seite, kein Schatten, keine Standfläche. Agent 22 hat das schon beschrieben (22-2).
- **Mehlbild:** waagrechte Bänder. Im Foto ist es eine Spirale, mit Rissen im Mehl.
- **Schnitt:** eine dunkle Welle. Im Foto ist der Schnitt die dunkelste, schärfste, verbrannte Kante.

### Beton (Seitengrund)

Bild: `beton-4x.png`, `beton-ausschnitt.png`, `beton-kachel-2x2.png`, `quelle-beton-kachel.png`.

- **Kachel:** `concrete-a.jpg` mit 1024 px. In `beton-kachel-2x2.png` sieht man dieselbe Kratzspur („ǀ“, Mitte links) in jeder Kachel. Bei 1512 px Breite wiederholt sie sich schon innerhalb eines Bildschirms.
- **Oberfläche:** glatt wie Spachtelputz. Kein Zuschlag, keine Poren, keine Schalungsfuge. Aus der Nähe ist es eine weiche Wolke ohne Maßstab (auch 22-1).
- **Herkunft:** die Datei kam mit dem Übergabepaket (Commit `c4c0847`). Sie ist kein Foto einer Wand, die Valentin kennt.

### Papier (Stückliste, Etikett, PDF)

Bild: `stueckliste-4x.png`, `quelle-papier-kachel.png`, `papier-kachel-3x2.png`.

- Eine Papier-Kachel (512 px) unter einem weißen Schleier und einem weißen Gitter.
- Das weiße Gitter liegt über dem Text, gleich stark in jeder Zeile.
- Keine Kante: das Papier endet genau am Rahmen, ohne Faser und ohne Stärke.
- Alle Blätter haben dasselbe Papier und dasselbe Gitter in derselben Lage.

### Zeitplan

Bild: `zeitplan.png`.

- **Handschrift:** die Schrift Rock Salt. Das Wort „FÜTTERN“ steht zweimal da, Buchstabe für Buchstabe gleich. Jede Notiz ist im selben Winkel gedreht.
- **Führungslinien:** dieselbe S-Kurve, mehrfach kopiert.
- **Schraffur und Raster:** exakt parallel und exakt gleich dicht.
- **Kästchen:** pixelgenau auf dem Balken.

### Randnotizen

Bild: `randnotiz.png`, `start-oben.png`.

- Auch hier Rock Salt, immer −2° (`MarginNote.astro`, zwischen −3° und −1,5°).
- Die Pfeile sind gut: von Hand nachgebaut, mit eigener Form.
- Was verrät: Valentins „Stimme“ ist eine gekaufte Schrift. Jeder, der Rock Salt kennt, sieht es.

### Starterglas

Bild: `glas.png`, `glas-start.png`. Vergleich: `foto-starterglas.png`.

- Zufällige Zeichen ohne Ordnung (`@#%&8B`). Das ist das bekannte Bild „generative ASCII-Kunst“, also eher Rechner als Glas.
- Die Glaswand ist eine Reihe senkrechter Striche, das Glas ist ein Kasten.
- Agent 21 und 22 haben dazu schon Fassungen (22-3). Hier nur: die Zeichen haben keinen Grund, deshalb wirkt es wie Rauschen.

### Wortmarke

Bild: `start-oben.png`, `wortmarke.png`, `quelle-abnutzung-kachel.png`.

- **Abnutzung:** `wear-fine.png`, 512 px, auf 256 px gezeigt, gleichmäßig über alle Buchstaben. Die Wortmarke ist bei 1512 px etwa 580 px breit: die Kachel wiederholt sich gut zweimal nebeneinander.
- **Kratzer:** gerade Striche in zufälligen Winkeln (`make-wear-texture.mjs`). Echte Kratzer haben eine Richtung, weil etwas darüber geschoben wurde.
- **Stempel-Logik fehlt:** ein echter Druck oder Stempel verliert Farbe dort, wo der Druck nachlässt, meist an einer Seite oder am Rand. Hier verliert er sie überall gleich.

### Mehl-Teil

Bild: `mehl-blatt.png`, `mehl-karte.png`, `mehltuete.png`, `mehl-brot.png`.

- **Tüte:** ein gerader Umriss mit Zickzack oben, Mehlhaufen aus dem Raster „Mehl“ (5-px-Kachel). Keine Falte, keine Naht, kein Knick, wo die Tüte schon einmal offen war.
- **Brote:** Halbton aus gleich großen Punkten in Reihen (Valentins benannte Ausnahme, SPEC §12). Exakt symmetrisch.
- **Karten:** sauber und flach, wie alle Blätter.

### PDF-Blatt

Bild: `pdf.png`.

- **Handschrift:** Caveat. Jede Zeile auf exakt derselben Grundlinie, jedes „e“ gleich.
- **Unterstreichungen:** blau, alle gleich dick, alle gleich lang wie das Wort.
- **Kreis um „+50 %“:** eine exakte Ellipse.
- **Papier:** dieselbe Kachel wie auf der Seite.
- Gerade das PDF soll nach „von Hand geschrieben“ aussehen. Hier verrät die Schrift es am stärksten.

## Valentins sechs Vermutungen

| Vermutung | Ergebnis | Beleg |
|---|---|---|
| Alles gleich perfekt, gleiche Strichstärke, glatte Kurven | **Bestätigt.** Jede Linie ist genau 1 oder 2 px, Enden gerade, Ecken spitz. Zittern oder Druck gibt es nirgends. | `schritt-1-4x.png`, `geraete.png`, `drawing.css` |
| Punktraster als Kachel statt unregelmäßiger Punktierung | **Bestätigt** für Teig, Mehl, Zeitplan und Etikett-Laib (6-px- und 5-px-Kacheln). **Zum Teil** beim großen Laib: dort ist es Rauschen, aber gleichmäßiges Rauschen mit gleich großen Punkten. | `schritt-1-4x.png`, `zeitplan.png`, `laib-4x.png` |
| Texturen gleichmäßig über allem statt Abnutzung mit Grund und Ort | **Bestätigt.** Beton 1024-px-Kachel, Papier 512 px, Abnutzung 256 px. Alle gleich stark über die ganze Fläche. | `beton-kachel-2x2.png`, `quelle-abnutzung-kachel.png` |
| Objekte aus dem Kopf gezeichnet, ohne Eigenheiten | **Bestätigt** für Gärkorb, Hand, Knetmaschine, Klinge, Tüte und den Laib. **Nicht** für den Topf: der ist nach Maß gebaut. | `geraete.png` gegen `foto-rund.png` |
| Elemente ohne Materialität | **Bestätigt.** Kein Papier hat eine Kante, keine Öse einen eigenen Ring, keine Schnur eine Dicke. Schatten sind (außer am Logo) verboten, deshalb fehlt auch jede Auflage. | `etikett-4x.png`, `stueckliste-4x.png` |
| Überall dasselbe Detailniveau | **Zum Teil.** Die Zeichnungen sind alle gleich fein, gleich dick und gleich weit weg. Der Laib ist dichter als alles andere, aber in sich gleich. Es fehlt Nähe neben Ferne: eine Stelle, an der man ganz nah hinschaut. | `rezept-oben.png`, `start-oben.png` |

## Ursachen, die nicht auf der Liste stehen

1. **Handschrift aus einer Schrift.** Rock Salt auf der Seite, Caveat im PDF. Gleiche Buchstaben, gleiche Grundlinie, gleicher Winkel. Das ist der stärkste einzelne Verräter, weil Handschrift die „Stimme“ sein soll. (`zeitplan.png`, `pdf.png`)
2. **Zufall, der selbst regelmäßig ist.** Kacheln wiederholen sich. Das Rauschen ist überall gleich dicht. Gleichmäßiger Zufall liest das Auge sofort als Maschine. Echte Spuren sind gehäuft.
3. **Gitter am Rand ausgerichtet.** Jedes Papier beginnt mit einer Gitterlinie genau an seiner Kante. Das zeigt: das Papier ist ein Kasten mit Hintergrund, nicht ein Stück von einem Bogen.
4. **Kein Passerfehler.** Tinte, Blau und Papier liegen pixelgenau übereinander. Bei jedem Druck mit zwei Farben verrutscht die zweite um einen Hauch.
5. **Weißes Gitter.** Millimeterpapier mit weißen Linien gibt es nicht. Das Auge weiß, dass Linien gedruckt sind, also dunkler als das Papier.
6. **Volle, flache Tinte.** Schwarze Flächen (Leiste, Stücklisten-Kopf, Ofen im Zeitplan) sind `#111` ohne jede Schwankung. Echter Druck hat Dichte: etwas mehr Farbe am Rand, etwas weniger in der Mitte.
7. **Symmetrie.** Schüssel, Fasen, Laib, Tüte, Glas sind spiegelgleich. Gemachte Dinge sind es fast nie.
8. **Runde Zahlen.** 3°, −2°, 12 px, 5 px, 8 px. Viele kleine Maße gehen glatt auf.

## Vorschläge, nach Wirkung pro Aufwand

Aufwand: S = Stunden, M = ein Tag, L = mehrere Tage. Jeder Vorschlag wäre ein Schalter `?stil=31…` wie in dieser Runde üblich.

| Rang | Vorschlag | Wirkung | Aufwand |
|---|---|---|---|
| 1 | Valentins echte Handschrift statt Rock Salt und Caveat | sehr hoch | M |
| 2 | Echte Scans statt der Texturen: Papier, Beton, Abnutzung | hoch | S, wenn die Fotos da sind |
| 3 | Etikett als bedrucktes Papier: Druck neben Schnitt, gedrucktes Gitter, Ring, Schnur | hoch | S bis M |
| 4 | Papier-Gitter nicht am Rand ausrichten, und gedruckt statt weiß | mittel | S |
| 5 | Teig-Raster mit Grund: Poisson-Verteilung, unten dichter, Blasen | mittel | M |
| 6 | Strich mit leichter Schwankung, nur an Hand und Teig | mittel | M |
| 7 | Spuren mit Grund an wenigen Orten: Mehl, Knick, Eselsohr | mittel | S je Ort |
| 8 | Abnutzung der Wortmarke als Stempel mit Druckgefälle | mittel | S |
| 9 | Gegenstände nach Valentins Fotos zeichnen: Gärkorb als Spirale, Laib schief, Tüte mit Falten | hoch | L (Zeichenarbeit) |
| 10 | Passerfehler bei Blau | klein | S |

### 1. Echte Handschrift

- **Was:** Valentin schreibt die Notizen und Zeitplan-Wörter mit Bleistift auf Papier. Die Wörter werden gescannt und als Bilder (SVG-Pfad oder freigestelltes PNG) gesetzt, statt der Schrift Rock Salt.
- **Für das PDF:** dieselben Wörter, oder eine Schrift aus Valentins eigener Hand (mit mindestens zwei Formen je Buchstabe, die abwechseln).
- **Technik:** Scan bei 600 dpi, schwarz-weiß getrennt, mit `potrace` zu Pfaden. Pro Notiz ein Bild. Die Texte bleiben im HTML für Screenreader (`visually-hidden`), die Bilder sind `aria-hidden`.
- **Risiko:** Texte ändern heißt neu schreiben. Deshalb nur für die festen Notizen, nicht für alles. Die Leitlinie trägt es: die Notizen sind Valentins Stimme, und eine echte Stimme ist der größte Gegensatz zur strengen Zeichnung.
- **Aufwand:** M, plus Valentins Zeit zum Schreiben.

### 2. Echte Scans für Papier, Beton und Abnutzung

- **Was:** die drei Kacheln durch Fotos echter Flächen ersetzen.
- **Technik:**
  - Papier: Scan eines echten Blatts, 600 dpi, Helligkeit nur an den Ton `--sheet` angepasst.
  - Beton: ein großes Foto (mindestens 4000 px), daraus eine nahtlose Kachel von 2048 px. Zwei Kacheln in verschiedener Größe übereinander, damit die Wiederholung nicht auffällt.
  - Abnutzung: Scan eines echten Stempelabdrucks, als Maske.
- **Risiko:** zu viel Struktur senkt den Kontrast der Schrift. Agent 24 prüft Kontrast. Kein Kraftpapier (Hipster-Apotheke, 21-richtung §5).
- **Aufwand:** S je Fläche, sobald die Fotos da sind. Fotos bearbeitet nur `npm run fotos` oder ein Skript für Texturen; ich bearbeite keine Fotos.

### 3. Etikett als bedrucktes Papier

Skizze: `skizze-1-etikett.png` (Skizze, Opus).

- **Was:**
  - Der Druckrahmen sitzt 3–4 px innerhalb der Schnittkante, links und rechts verschieden.
  - Das Gitter ist gedruckt (Tinte mit wenig Deckkraft), beginnt nicht am Rand und ist um 0,35° gegen den Schnitt gedreht.
  - Die Öse ist ein eigener Papierring in einem dunkleren Papierton, leicht neben dem Loch.
  - Die Schnur ist zwei gedrehte Fäden, nicht eine Linie.
  - Ein Knick quer über das Etikett, ein kleines Eselsohr unten rechts, Mehlstaub dort, wo man das Etikett mit der Hand anfasst.
- **Technik:** Inline-SVG statt `clip-path` und Rand-Div. Die Kante mit einem kleinen `feTurbulence` und `feDisplacementMap` (Stärke unter 1 px). Fäden als zwei Pfade mit Sinus-Versatz aus festem Zufallskeim. Mehl als Poisson-Punkte, gehäuft um einen Punkt.
- **Risiko:** zu viel davon wirkt bastelig. Die Skizze ist zur Sichtbarkeit etwas stärker als nötig. Für den Bau: Kante halb so stark, Knick und Eselsohr nur bei einem Etikett pro Seite.
- **Schatten:** ein echter Zettel wirft einen kleinen Schatten auf den Beton. Das ist Valentins Regel (Schatten nur am Logo). **Frage an Valentin:** Soll das Etikett einen sehr kleinen, harten Schatten haben dürfen? Ohne Schatten bleibt es glaubhaft, solange die Schnur Dicke hat.
- **Aufwand:** S bis M.

### 4. Papier-Gitter

- **Was:** die Gitterlinien dunkler als das Papier statt weiß. Und der Ursprung des Gitters je Blatt anders verschoben (zum Beispiel aus der Blattnummer), damit nicht jede Kante auf einer Linie liegt.
- **Technik:** in `.mm-paper` die Farbe der Linien und `background-position` ändern, je Blatt über eine Variable.
- **Risiko:** gering. Dunklere Linien sind sichtbarer, also Deckkraft niedrig halten (Linien 6–8 %, Zentimeterlinien 14–16 %).
- **Aufwand:** S.

### 5. Teig-Raster mit Grund

Skizze: `skizze-3-raster.png` (Skizze, Opus), heute, a und b.

- **Was:** statt der 6-px-Kachel Punkte in Poisson-Verteilung (blaues Rauschen): gleiche Dichte, keine Reihen. Punkte leicht verschieden groß und leicht oval. In b zusätzlich: unten dichter (der Teig setzt sich), nahe der Oberfläche locker, Blasen als Lücken.
- **Technik:** ein Build-Skript erzeugt die Punkte je Zeichnung mit festem Keim (Bridson-Verfahren). Kein Client-JS. Für den Zeitplan bleibt eine Kachel, aber groß (mindestens 96 px) und aus Poisson-Punkten.
- **Risiko:** das Raster „Teig“ ist in SPEC §12 festgelegt (6 px, versetzt). Das wäre eine Änderung der Familie und braucht Valentin. Fassung a hält die Dichte und die Bedeutung, nur die Ordnung geht. b ist mehr Zeichnung, weniger Zeichen.
- **Aufwand:** M.

### 6. Strich mit Schwankung

Skizze: `skizze-2-linie.png` (Skizze, Opus).

- **Was:**
  - Ganz leichtes Zittern der Linie (unter 1 px).
  - An der Hand ein zweiter, dünner Strichzug, der nur stellenweise sichtbar ist. So wird die Linie dort dicker, wo man fester drückt.
  - Ein kleiner Tintenpunkt am Anfang einer Linie (die Feder setzt auf).
  - Die Grundlinie in zwei Zügen, die sich kurz überlappen, wie mit dem Lineal gezogen.
- **Technik:** `feTurbulence` und `feDisplacementMap` mit festem Keim, oder besser: die Pfade selbst beim Build leicht versetzen (dann skaliert es sauber und kostet keine Filter-Leistung). Der zweite Zug ist ein Pfad mit unregelmäßigem `stroke-dasharray`.
- **Risiko:** das ist die Stelle, an der es am schnellsten kippt. Eine technische Zeichnung zittert nicht. Deshalb nur an Teig und Hand, also am Lebendigen. Gefäße, Werkzeuge und Maße bleiben exakt. Das macht den Gegensatz der Leitlinie sichtbar: Maschine gegen Hand.
- **Aufwand:** M.

### 7. Spuren mit Grund an wenigen Orten

- **Was:** jede Spur hat einen Ort und einen Grund. Beispiele:
  - Mehlstaub am Rand der Stückliste, wo die Mengen stehen (dort greift man mit Mehl an den Fingern).
  - Ein Knick im PDF-Blatt, wo es gefaltet wird.
  - Eine weiche, abgestoßene Ecke am Etikett.
  - Ein einziger Ring (Glasboden) auf dem Starter-Blatt.
- **Technik:** einzelne gescannte Spuren als kleine Bilder, oder Poisson-Punkte gehäuft um einen Ort. Nie als Kachel.
- **Risiko:** mehr als eine Spur pro Bildschirm ist Kostüm (21-richtung: „keine Fuge ohne Abschnitt“).
- **Aufwand:** S je Ort.

### 8. Wortmarke als Stempel

Skizze: `skizze-4-abnutzung.png` (Skizze, Opus).

- **Was:** die Abnutzung nicht gleich über alles, sondern wie bei einem Stempel, der an einer Seite schwächer aufkam: links satt, rechts und am Fuß lichter, die Lücken als kurze Striche in Zugrichtung.
- **Technik:** am besten ein echter Stempelabdruck als Maske (siehe Fotoliste). Ohne Scan: Poisson-Lücken mit einer Wahrscheinlichkeit, die nach rechts zunimmt.
- **Risiko:** die Skizze ist zur Sichtbarkeit zu stark. Das Logo ist Valentins Entscheidung aus Runde 5 und 7 (Abnutzung, leichte Prägung). Der Vorschlag ändert nur, wo die Abnutzung sitzt, nicht ob.
- **Aufwand:** S.

### 9. Nach Vorbild zeichnen

- **Was:** die Gegenstände nach Fotos von Valentins eigenen Dingen neu zeichnen, in derselben Linienfamilie.
  - Gärkorb oval und rund: als Spirale aus Rohr, nicht als Ringe.
  - Der Laib: nach `rund.jpg`, schief, mit Ohr und Spirale im Mehl.
  - Hand: nach einem Foto von Valentins Hand im Teig.
  - Mehltüte: nach einer echten Tüte, mit Falz, Naht und einer Falte.
  - Knetmaschine und Klinge: mit der einen Eigenheit, die nur Valentins Gerät hat.
- **Technik:** Zeichenarbeit (Fable). Foto als Unterlage, Linien nach SPEC §12.
- **Risiko:** zu viel Eigenheit macht aus dem Plan eine Illustration. Regel: eine Eigenheit pro Gegenstand.
- **Aufwand:** L.

### 10. Passerfehler bei Blau

- **Was:** blaue Maßlinien und Unterstreichungen um 0,5 px gegen die Tinte versetzt, gleich für die ganze Seite (wie bei einem echten zweiten Druckgang).
- **Technik:** `translate` auf allen Elementen mit `--accent`, über eine Klasse.
- **Risiko:** sieht man kaum. Darum klein und nur als letzter Schliff.
- **Aufwand:** S.

### Was ich nicht vorschlage

- Keine Verläufe, keine Schatten außer am Logo (siehe Frage bei 3), keine Vignette.
- Keine allgemeine Körnung über der ganzen Seite. Genau das wäre noch eine gleichmäßige Textur.
- Kein Kraftpapier, keine Schreibmaschine, kein Kaffeefleck.
- Keine Unschärfe der Schrift. Lesbarkeit bleibt.

## Vorlagen, die Valentin liefern könnte

Fotos und Scans kommen nach `incoming/`. Bearbeitet werden Fotos nur mit `npm run fotos` durch Valentin. Texturen brauchen eventuell ein eigenes Skript; das wäre neu und braucht seine Zustimmung.

Allgemein: Tageslicht, nicht direkte Sonne, kein Blitz. Telefon im Raw- oder höchster Qualität, kein Filter, kein Porträtmodus.

| Rang | Vorlage | Wie aufnehmen | Ersetzt auf der Seite |
|---|---|---|---|
| 1 | **Eigene Handschrift**, mit Bleistift (HB oder B), die Notizen und Zeitplan-Wörter | Weißes Druckerpapier, gescannt mit 600 dpi. Ohne Scanner: Foto von oben, gleichmäßiges Licht von zwei Seiten, Blatt flach. Jedes Wort zwei- bis dreimal schreiben. | Rock Salt in Randnotizen und Zeitplan, Caveat im PDF |
| 2 | **Papier**: ein leeres Blatt Millimeterpapier, ein Bogen Backpapier, ein Blatt aus seinem Notizbuch | Scanner, 600 dpi, Deckel zu. Ohne Scanner: Streiflicht von einer Seite (Fenster), Telefon parallel zum Blatt, 30 cm Abstand, ganzes Blatt im Bild. | Papier-Kachel und weißes Gitter (Stückliste, Etikett, PDF) |
| 3 | **Ein echter Anhänger** (Paketanhänger mit Verstärkungsring und Schnur), am besten einer, der schon benutzt wurde | Von vorn auf grauem Grund, 20–30 cm, Licht von der Seite. Dazu ein Makro der Öse und des Knotens. | Etikett: Ring, Schnur, Kante, Ecke |
| 4 | **Eine Betonwand** oder Betonboden, den er kennt | Senkrecht zur Wand, 1–1,5 m Abstand, bewölkter Tag, mindestens 12 MP. Dazu ein zweites Foto aus 20 cm (Poren, Zuschlag). Eine Stelle mit Schalungsfuge, wenn es eine gibt. | Beton-Kachel des Seitengrunds |
| 5 | **Gärkörbe** rund und oval, leer und bemehlt | Gerade von oben und genau von der Seite, auf hellem Grund, 50 cm, Licht von einer Seite. | Gärkorb im Geräteblatt und in Zeichnung 03/04/05 |
| 6 | **Der Laib von der Seite** und von oben, frisch gebacken | Auf dem Brett, Kamera auf Höhe des Laibs für die Seite, dann senkrecht von oben. Licht von links, dunkler Grund hinter. | Laib der Startseite, Etikett-Laib, Brote im Mehl-Teil |
| 7 | **Ein Stempelabdruck**: ein beliebiger Gummistempel (Datum, Buchstabe, eine große Fläche) auf Papier | Drei Abdrucke mit verschieden viel Farbe und Druck. Scan 600 dpi. | Abnutzung der Wortmarke, Marken „entwurf“ und „foto folgt“ |
| 8 | **Mehltüten** seiner Mühle, eine volle und eine angebrochene | Von vorn und schräg, 40 cm, gleiches Licht wie die Gärkörbe. | Mehltüten im Mehl-Teil |
| 9 | **Seine Hand im Teig** (Dehnen, Falten) | Von der Seite in Höhe der Schüssel, Serie, ruhiges Licht. Nur als Zeichenvorlage, nicht für die Seite. | Hand in Zeichnung 01, 02, 03b |
| 10 | **Mehlspuren**: Mehl auf dunkler Arbeitsplatte, ein Fingerabdruck mit Mehl auf Papier | Von oben, Streiflicht, 20 cm. | Spuren mit Grund (Vorschlag 7) |
| 11 | **Gusseisentopf** und Starterglas | Von der Seite, Augenhöhe, 60 cm. | Geräteblatt, Zeichnung 06 und 07 |

Die ersten drei bringen am meisten: Handschrift, Papier und das Etikett sind die Stellen, an denen das Auge „Mensch“ erwartet.

## Auftrag für den Zeichen-Agenten (Fable)

Fünf Vorher-Nachher-Blätter, jedes bei 1512 px und eines bei 390 px, jeweils „heute“ links und „nachher“ rechts in gleicher Größe. Nur zeigen, nichts einbauen. Die Skizzen dieses Dokuments sind Anstoß, nicht Vorlage; sie sind bewusst etwas zu stark.

1. **Etikett.** Heute: `etikett-4x.png`. Nachher muss zeigen:
   - Druckrahmen und Schnittkante getrennt, mit 3–4 px Abstand, ungleich;
   - gedrucktes Gitter (dunkel, schwach), nicht am Rand beginnend, leicht gedreht;
   - Öse als eigener Papierring, leicht außermittig, Loch mit Faser am Rand;
   - Schnur mit Dicke und Drehung, ein Knoten oder eine Schlaufe;
   - genau eine Spur mit Grund (abgestoßene Ecke oder Mehl am Griffrand);
   - Werte, Schrift und Neigung wie heute;
   - einmal mit und einmal ohne kleinen harten Schatten, für Valentins Frage.
2. **Arbeitsschritt 01 „Dehnen“.** Heute: `schritt-1-4x.png`. Nachher muss zeigen:
   - Schüssel und Grundlinie exakt wie heute;
   - Hand nach Fotovorlage, mit Knöchel und Nagel angedeutet, Strich mit Druck (dicker beim Ansatz, dünner beim Auslaufen);
   - Teig aus Poisson-Punkten, unten dichter, zwei, drei Blasen;
   - Teigoberfläche mit leichtem Zittern;
   - alles in der Box mit Leiste wie heute, 192 px Bild.
3. **Laib.** Heute: `laib.png`. Vorbild: `foto-rund.png`. Nachher muss zeigen:
   - Umriss schief wie im Foto, eine Seite höher;
   - Mehlspirale vom Gärkorb, mit Rissen;
   - Schnitt als dunkelste Kante, Ohr hell;
   - Licht von links oben, Standlinie unten;
   - Punkte in mindestens zwei Größen, gesetzt, nicht gerastert.
   Agent 22 (22-2) hat Fassungen dazu. Dieses Blatt prüft nur: Wirkt es nach dem Foto echter als aus dem Kopf?
4. **Gärkorb oval im Geräteblatt.** Heute: `geraete.png` (Ausschnitt). Nachher muss zeigen:
   - Spirale aus Rohr statt drei Ellipsen, Rohr ungleich dick;
   - Maßlinien und Beschriftung exakt wie heute;
   - daneben der runde Gärkorb mit Rillen statt drei Linien.
5. **Textur.** Heute: `beton-kachel-2x2.png` und `stueckliste-4x.png`. Nachher muss zeigen:
   - Beton aus zwei Kachelgrößen, ohne erkennbare Wiederholung auf 1512 px;
   - Stückliste auf gedrucktem Millimeterpapier, Gitter nicht am Rand;
   - eine Mehlspur am rechten Rand neben den Mengen.
   Wenn Valentins Fotos (Liste oben, Rang 2 und 4) schon da sind, mit diesen. Sonst klar als Platzhalter markieren.
6. **(Wahl) Randnotiz.** Nur wenn Valentin eine Schriftprobe geliefert hat: dieselbe Notiz in Rock Salt und in seiner Hand, nebeneinander.

## Bilder

Alle in `.shots/aesthetik/31/`:

- Aufnahmen der Seite: `etikett.png`, `etikett-4x.png`, `etikett-starter.png`, `schritt-1.png`, `schritt-1-4x.png`, `schritt-2.png`, `schritt-3.png`, `schritt-starter.png`, `laib.png`, `laib-4x.png`, `start-oben.png`, `rezept-oben.png`, `beton-ausschnitt.png`, `beton-4x.png`, `stueckliste.png`, `stueckliste-4x.png`, `zeitplan.png`, `glas.png`, `glas-start.png`, `randnotiz.png`, `wortmarke.png`, `masslinie.png`, `mehl.png`, `mehl-blatt.png`, `mehl-karte.png`, `mehltuete.png`, `mehl-brot.png`, `geraete.png`, `pdf.png`.
- Quellen der Texturen: `quelle-beton-kachel.png`, `quelle-papier-kachel.png`, `quelle-abnutzung-kachel.png`, `beton-kachel-2x2.png`, `papier-kachel-3x2.png`.
- Vergleich echt: `foto-rund.png`, `foto-starterglas.png` (Kopien von Valentins Fotos, unverändert bis auf die Größe des Glasfotos für die Ansicht).
- Skizzen (Skizze, Opus): `skizze-1-etikett.png`, `skizze-2-linie.png`, `skizze-3-raster.png`, `skizze-4-abnutzung.png`. Quelle: `skizzen-quelle.mjs`.

## Offene Fragen an Valentin

1. Darf das Etikett als Gegenstand einen kleinen harten Schatten haben (Ausnahme wie beim Logo)?
2. Magst du die Notizen selbst schreiben? Dann ersetzt deine Hand Rock Salt und Caveat.
3. Darf das Raster „Teig“ (SPEC §12, 6 px versetzt) für einen Versuch aufgegeben werden, bei gleicher Dichte?
4. Darf die Linie an Hand und Teig zittern, während Gefäße und Maße exakt bleiben?
