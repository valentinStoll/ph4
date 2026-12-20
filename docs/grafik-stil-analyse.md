# Grafik-Stil-Analyse: alle Zeichnungen der Seite

> Was pH4 ist:
> - ein persönliches Notizbuch und eine Rezeptsammlung meiner eigenen, erprobten Sauerteig-Rezepte
> - optisch, stilistisch und ästhetisch verbindet es den Stil technischer Zeichnungen und eine brutalistische, minimalistische, moderne Ästhetik mit der traditionellen Handwerkskunst des Sauerteigbackens
>
> Ästhetik ist das wichtigste Wort. Nicht nur im Stil technischer Zeichnungen bleiben (das auch), sondern immer die Ästhetik der Seite im Blick haben: Brutalismus, Minimalismus, Inspiration aus Architektur, Mode und Kunst. Und im Kontrast dazu das Thema, die traditionelle Backkunst des Sauerteigs, in diese neue Ästhetik und technische Bildsprache übersetzen.

Stand: 2026-12-20, Agent "Stil J". Nur Analyse, am Code wurde nichts geändert.

Grundlage: Build von Commit `8a6dbdd` in einer eigenen Kopie, gerendert mit Playwright bei 1512 und 390 px Breite (Gerätefaktor 2). Jedes SVG wurde im Browser vermessen (Maßstab, effektive Strichstärke, Raster, Schriftgröße). Der Mehl-Finder wurde zuletzt und auf demselben Stand betrachtet: HEAD war am Ende `fe79bab`, die Dateien unter `src/components/flour-finder/` sind dort identisch mit `8a6dbdd`. Die nicht eingecheckten Änderungen von Agent Mehl K (`05-tueten-neu.astro`, `proposals/breads-drawings.ts`, `parts/`) sind **nicht** Teil dieser Analyse.

Noch nicht berücksichtigt: Runde 5 der Arbeitsschritt-Grafiken (in `progress.md` vorgemerkt). Sie nimmt die Seitenansicht aus 03b heraus und zeichnet die Topfgriffe als einfache Öse. Beides passt zu den Vorschlägen 2 und 9 unten und macht sie eher leichter.

Vergleichsbögen (alle im selben Zoom je Bogen):

- `.shots/stil-j/01-gefaesse.png`
- `.shots/stil-j/02-teig-brot.png`
- `.shots/stil-j/03-haende-pfeile.png`
- `.shots/stil-j/04-raster.png`
- `.shots/stil-j/05-strich.png`
- `.shots/stil-j/06-beschriftung.png`
- `.shots/stil-j/07-mobil-390.png`
- Rohdaten: `.shots/stil-j/measure.json`, Einzelausschnitte unter `.shots/stil-j/raw/`

## 1. Kurzfazit

Die Zeichnungen sind im Kern schon eine Familie: dieselbe Tinte, dieselben Linienklassen aus `src/styles/drawing.css`, dasselbe Punktraster für Teig, überall Martian Mono 10 px in Kleinbuchstaben, und außerhalb des Mehl-Finders ist alles in fester Größe gezeichnet, sodass 1512 und 390 px identisch aussehen. Die Brüche liegen dort, wo dieselbe Sache in zwei Bereichen verschieden gezeichnet ist. Der größte: Teig hat in den Arbeitsschritt-Grafiken eine 1-px-Kontur, im Arbeitsplan und bei den Broten im Mehl-Finder eine 2-px-Kontur. Der zweite: Gefäße gibt es in drei Macharten (2-px-Kontur in Ansicht, Tintenfläche im Schnitt, Perlenkette beim Gärkorb), ohne dass eine Regel sagt, wann welche gilt. Der dritte: das Teig-Raster hat nicht überall 6 px, sondern 7,5 px im Equipment und 5,4 px im Mehl-Finder (dort auf dem Handy bis 3,1 px), weil es mit dem Maßstab mitskaliert. Der vierte: derselbe Topf und derselbe Laib sind je nach Bereich 5, 6 oder 8 px pro Zentimeter groß. Dazu kommen vier verschiedene Pfeilspitzen und im Mehl-Finder Strichstärken außerhalb des Systems (0,6 bis 5,8 px). Nichts davon ist grob falsch, aber nebeneinander gelegt wirkt es wie drei Zeichner statt einem.

## 2. Inventar

Strichstärken in gerenderten px, gleich bei 1512 und 390, wenn nicht anders vermerkt. "Kante" = `.drawing__edge`, "dünn" = `.drawing__thin`, "Maß" = `.drawing__measure` (Blau), "verdeckt" = `.drawing__hidden` (Strichlinie 6/4).

### Familie "Zeichnung" (SVG, `drawing.css`)

| Grafik | Wo | Datei | Ansicht | Strich | Maßstab | Raster | Detailgrad |
|---|---|---|---|---|---|---|---|
| Equipment, blanke Figur (Glas, Topf, Löffel, Teigbesen, Korb) | Startseite, FAQ-Antworten | `src/components/EquipmentFigure.astro` | Ansicht von vorn | Kante 2, dünn 1, verdeckt 1 | 1,25 px/Einheit, 5 px/cm | Teig 7,5 px, Punkt ø 1,9 | niedrig, 2 bis 9 Formen |
| Equipment-Blatt mit Maßen (Körbe, Topf, Bräter, Kastenform, Glas, Klinge, Knetmaschine) | Startseite, "Equipment" | `EquipmentSheet.astro`, `EquipmentFigure.astro`, `src/lib/equipment.ts` | Ansicht; ovaler Korb als Draufsicht | Kante 2, dünn 1, Maß 1 (ein blaues je Blatt) | 5 px/cm | wie oben | niedrig |
| Zeichnungen im Arbeitsplan | Rezeptseiten (Volumen, Einschnitt, Kastenform, Blech, Fingerprobe) | `StepDrawings.astro`, `src/lib/stepDrawings.ts` | Schnitt, Ansicht, Blech von oben | Kante 2 **auch für Teig**, dünn 1, Maß 1, verdeckt 1, Achse 12/3/2/3 | Laib 8 px/cm, Kastenform 5 px/cm | Teig 6 px, Punkt ø 1,5 | niedrig bis mittel |
| 01 Dehnen und Falten | `/test/grafiken` | `step-graphics/01-dehnen-falten.astro`, `shared-bowl.ts`, `shared-hand.ts` | Schnitt | nur dünn 1; Schüsselwand als Tintenfläche 3,5 px | 1 px/Einheit, Schüssel 122 px breit | 6 px | mittel |
| 02 Coil Fold | `/test/grafiken` | `02-coil-fold.astro` | Schnitt | wie 01 | wie 01 | 6 px | mittel |
| 03 Einrollen | `/test/grafiken` | `03-einrollen.astro`, `03-einrollen.geometry.ts` | Draufsicht | dünn 1, verdeckt 1 | 1 px/Einheit | 6 px | mittel |
| 03b (08) Rolle spannen | `/test/grafiken` | `08-rolle-spannen.astro` | Draufsicht, Bild 3 Seitenansicht | dünn 1, verdeckt 1 | 1 px/Einheit | 6 px | mittel |
| 04 Vernähen | `/test/grafiken` | `04-vernaehen.astro` | Draufsicht | Kante 2 (Korb), dünn 1 | 1 px/Einheit, Korb 144 × 180 px | 6 px | mittel bis hoch |
| 05 Vom Gärkorb in den Topf | `/test/grafiken` | `05-gaerkorb-topf.astro`, `shared-pot.ts` | Schnitt | Gusseisen als Tintenfläche 4,5 px (Boden 5,25), Kante 2 (Griffarme, Knauf, Schnitt), dünn 1 | 1,5 px/Einheit, 6 px/cm | 6 px (eigenes Muster, zurückgerechnet) | hoch, bis 40 Formen (Korb als Kette aus Ringen) |
| 06 Backen | `/test/grafiken` | `06-backen.astro`, `shared-pot.ts` | Schnitt | wie 05 | 6 px/cm | 6 px (eigenes Muster) | mittel |
| 07 Starter füttern | `/test/grafiken` | `07-starter-fuettern.astro` | Schnitt/Ansicht | Kante 2 (Glas), dünn 1, Maß 1, Strichlinie 3/2 (Löffel im Teig) | 1 px/Einheit, etwa doppelt so groß wie das Equipment-Glas | Teig 6 px; "Mehl" 5 px, Punkt ø 0,8 | mittel bis hoch |
| Mehl-Finder 01, Tüten | `/test/mehl` | `flour-finder/01-tueten.astro` | Ansicht | dünn 1; gewählte Tüte 2 | 1 px/Einheit, bei 390: 0,70 | Mehl je Sorte 9 / 7,5 / … px, bei 390: 6,3 bis 3,1 px | niedrig |
| Mehl-Finder 01 und 05, Brote | `/test/mehl` | `01-tueten.astro`, `05-tueten-neu.astro`, `proposals/breads-drawing.astro`, `breads-drawings.ts`, `breads-patterns.astro` | Ansicht; Platzhalter als Strichlinie | Kontur 2, Detail 1 | 0,904 px/Einheit (bei 390: 0,835 bis 0,906) | Teig 5,4 px; "soft" 6,8; "airy" 8,1; "coarse" 9; "dense" 3,1 | niedrig bis hoch (Saatenbrot 41 bis 77 Formen) |
| Tüten-Vorschläge A, B, C | `/test/mehl` | `proposals/bags.astro` | Ansicht | 1 und 2, dazu skalierte Striche 0,8 bis 4,2 (bei 390: 0,56 bis 2,9), Strichlinie 3/2,5, ein Blau in B | 1 px/Einheit, bei 390: 0,70 | Körnung als freie Punkte und Striche | mittel bis hoch |
| Brot-Vorschläge Satz A, B, C | `/test/mehl` | `proposals/breads-table.astro`, `breads-drawings.ts` | A Ansicht, B Halbschnitt, C Schrägsicht | Kontur 2, Detail 1, Schnittlinie in B 2,9 bis 5,8 (skaliert) | 0,904 px/Einheit | wie Brote oben | mittel bis hoch |
| Fassungen 03 "Schnitt" und 04 "Linien" | Quelltext vorhanden, auf `/test/mehl` am Stand nicht sichtbar | `flour-finder/03-schnitt.astro`, `04-linien.astro` | – | 1; in 04 auch 1,5 und 6 | – | – | nicht gerendert, nur gelesen |

### Andere Bildsprachen auf der Seite

| Grafik | Wo | Datei | Machart |
|---|---|---|---|
| Laib mit Ofentrieb | Startseite oben | `OvenSpringLoaf.astro`, `public/assets/stipple-sprite.*` | gestippeltes Bitmap, 12 Bilder, unregelmäßige Punkte |
| Starterglas | Startseite, `/starter` | `StarterJar.astro`, `src/lib/starterJar.ts` | ASCII-Zeichen in Mono, Skala "start" und "×2" als Text |
| Zeitplan | Rezeptseiten | `ScheduleBar*.astro`, `ScheduleBar.css` | CSS-Balken, 1 px Rand; Starter = Schraffur 135° im 7-px-Abstand, Teig = `dither-light.png` 8 px, Kühlschrank = `dither-mid.png` 8 px, Ofen = Tinte; weiße Chips in Mono, Notizen in Handschrift 11 px |
| Maßlinie | Startseite (Laib), Rezeptkopf | `DimensionLine.astro` | CSS, Blau 2 px mit Endstrichen 14 px |
| Schriftfeld | Rezeptseiten | `TitleBlock.astro` | CSS, Rahmen 2 px, Teilung 1 px, Millimeterpapier als Grund |
| Randnotiz-Pfeile | überall | `MarginNote.astro` | SVG, Bleistift `#3a3a3a`, 2 px, runde Enden, je nach Größe 1,5 bis 2,1 px |
| Notiz-Striche am Zeitplan | Rezeptseiten | `ScheduleBarHorizontal.astro` | Bleistift 2 px, runde Enden |
| Symbole Auge und X | Mehl-Übersicht, Überlagerung | `FlourOverview.astro`, `proposals/breads-table.astro` | SVG 24er-Raster, 1,8 px (Auge: Blau auf der Startseite, Tinte auf `/test/mehl`), X 2 px |
| Logo | Navigation, Startseite | `MorphNav.astro`, `src/pages/index.astro` | Schrift (Stencil) mit Abnutzungs-Textur, keine Zeichnung |
| PDF-Blatt | `/pdf/…` | `src/pages/pdf/[sheet].astro` | keine Zeichnungen; Handschrift, ein blauer Kreis 2 px, Millimeterpapier |
| Mehl-Vorrat (live) | Startseite | `FlourPantry.astro` | keine Zeichnung, nur Text-Karten und ein Foto |
| 404 | `/404` | `src/pages/404.astro` | keine Zeichnung |

## 3. Befunde nach Thema

### 3.1 Strich

Bild: `.shots/stil-j/05-strich.png`

- Das System (2 px sichtbare Kante, 1 px dünn, 1 px Blau, Strichlinie 6/4, Strichpunkt 12/3/2/3) wird im Equipment, im Arbeitsplan und in den Arbeitsschritt-Grafiken sauber eingehalten. Linienenden überall stumpf, Ecken spitz; nur Hände und einzelne Teigkonturen haben runde Ecken.
- **Teigkontur ist nicht einheitlich.** Die Arbeitsschritt-Grafiken folgen der Regel aus ihren Kommentaren ("dough is drawn thin in all step drawings, 2px is for vessels"): Teig 1 px. `StepDrawings.astro` zeichnet denselben Laib mit 2 px, die Brote im Mehl-Finder ebenfalls. Das ist der sichtbarste Unterschied zwischen `/test/grafiken` und den Rezeptseiten.
- 01, 02, 03 und 08 kommen dadurch ganz ohne 2-px-Linie aus und wirken leichter als 04 bis 07 und als das Equipment.
- Sonderfälle außerhalb des Systems: Strichlinie 3/2 in 07 (Löffel im Teig), 3/2,5 in den Tüten-Vorschlägen; skalierte Striche 0,8 bis 4,2 px in den Tüten-Vorschlägen und 2,9 bis 5,8 px für die Schnittlinie in Brot-Satz B.
- In Mehl-Finder 01 bedeutet 2 px "gewählt". Überall sonst bedeutet 2 px "sichtbare Kante". Dieselbe Strichstärke trägt zwei Bedeutungen.
- Die blaue Maßlinie ist als `DimensionLine` 2 px stark, als `.drawing__measure` 1 px.

### 3.2 Maßstab

Bild: `.shots/stil-j/01-gefaesse.png`

| Bereich | px pro cm | Topf ø 22 cm | Laib 20 cm |
|---|---|---|---|
| Equipment | 5 | 110 px | – |
| Arbeitsschritt 05, 06 | 6 | 132 px | 120 px |
| Arbeitsplan (`StepDrawings`) | Laib 8, Kastenform 5 | – | 160 px |
| Arbeitsschritt 01 bis 04, 07, 08 | kein cm-Maßstab festgelegt | – | – |
| Mehl-Finder | kein cm-Maßstab, 0,904 px/Einheit, auf dem Handy fließend | – | – |

- Innerhalb einer Grafikfolge stimmt der Maßstab (05 und 06 teilen sich Topf und Laib, 01 und 02 die Schüssel, 03 und 08 die Rolle).
- Zwischen den Bereichen stimmt er nicht: der Laib ist im Arbeitsplan ein Drittel größer als in 05/06, der Topf im Equipment ein Sechstel kleiner als in 05/06, das Starterglas in 07 etwa doppelt so groß wie im Equipment.
- Der ovale Gärkorb hat im Equipment das Seitenverhältnis 100 : 60 (25 × 15 cm), in 04 dagegen 180 : 144. Das ist nicht derselbe Korb.
- Nur der Mehl-Finder skaliert mit der Breite (Bild `.shots/stil-j/07-mobil-390.png`): Tüten bei 390 px auf 70 %, Brote auf 84 bis 91 %. Alles andere bleibt bei 390 px pixelgleich.

### 3.3 Raster und Füllung

Bild: `.shots/stil-j/04-raster.png`

- Das Teig-Raster aus `DrawingPatterns.astro` (6 px, Punkt ø 1,5 px, versetzte Reihen) steht in den Arbeitsschritt-Grafiken und im Arbeitsplan exakt. 05 und 06 bringen dafür ein eigenes, zurückgerechnetes Muster mit (`ph4-step-05-dots`, `ph4-step-06-dots`), weil sie mit 1,5 px/Einheit zeichnen.
- Im Equipment wird nicht zurückgerechnet: Raster 7,5 px, Punkt ø 1,9 px. Im Mehl-Finder auch nicht: 5,4 px, auf dem Handy bis 5,0 px.
- Der Mehl-Finder führt vier weitere Raster ein (dicht 3,1 px, weich 6,8 px, luftig 8,1 px, grob 9 px mit zwei Punktgrößen) plus eigene Mehl-Raster je Tüte; 07 hat ein fünftes ("Mehl", 5 px). Jedes ist in seiner Datei definiert, es gibt keine gemeinsame Liste. Die Idee (Dichte = Krume bzw. Körnung) ist gut, aber "dicht" bei 3,1 px ist bei 390 px ein Grauton und kein Raster mehr.
- Bedeutung: In den Zeichnungen ist das Punktraster sowohl Teig als auch Starter. Im Zeitplan ist Starter eine Schraffur und Teig ein Schachbrett-Dither aus einer PNG-Datei mit 8-px-Kachel. `drawing.css` sagt, das Punktraster bedeute Teig "wie in der Legende des Zeitplans"; tatsächlich sehen die beiden Teig-Füllungen verschieden aus.
- Flächen: Gusseisen und Schüsselwand sind Tinte. Hände sowie Tuch, Gummiband und Blasen in 07 sind mit `--paper` (`#e9e7e2`) gefüllt, das Tuch des Equipment-Glases ist ungefüllt. Auf einer Karte mit `--sheet` (`#eceae4`, z. B. Equipment-Blatt, Mehl-Finder) wäre eine `--paper`-Füllung einen Ton dunkler als der Grund.

### 3.4 Hände

Bild: `.shots/stil-j/03-haende-pfeile.png`

- Hände gibt es nur in 01, 02 und 08, alle aus `shared-hand.ts`: eine Form, 1 px Kontur, papierweiß gefüllt, drei Fingerlinien. Das ist in sich einheitlich und der sauberste gemeinsame Baustein der Seite.
- In 01/02 kommt die Hand als langer Arm von oben aus dem Bild, in 08 als zwei Arme von unten. Die Armbreite ist gleich, die Länge sehr verschieden; in 08 Bild 1 füllen die Arme etwa die Hälfte des Bildes.
- Andere Handgriffe sind ohne Hand gezeichnet: Lappen ziehen in 04, Klinge in 05, Löffel in 07, Fingerprobe im Arbeitsplan (BR-06, dort ein abstrakter Finger als U-Form mit 1 px).

### 3.5 Gefäße

Bild: `.shots/stil-j/01-gefaesse.png`

- Drei Macharten: (a) Ansicht mit 2-px-Kontur (Equipment), (b) Schnitt mit Tintenfläche (Schüssel 01/02 mit 3,5 px, Topf 05/06 mit 4,5 px), (c) Schnitt als Linie (Glas 07 mit 2 px, Kastenform im Arbeitsplan mit 2 px, Gärkorb 05 als Kette aus 1-px-Ringen).
- (b) und (c) sind beide "Schnitt", sehen aber verschieden aus. Das lässt sich begründen (dickes Gusseisen und Keramik als Fläche, dünnes Glas und Blech als Linie), steht aber nirgends als Regel.
- Der runde Gärkorb hat drei Gesichter: Ansicht mit waagerechten Ringen (Equipment), Perlenkette im Schnitt (05), Draufsicht mit einem Ring (04, dort der ovale).
- Die Topfgriffe sind im Equipment einfache Rechtecke, in 05/06 geschnittene Bügel mit Arm und Steg (Runde 5 vereinfacht sie zur Öse).
- Der Detailgrad des Topfs in 05/06 liegt seit Runde 4 deutlich über dem des Equipment-Topfs. Nebeneinander wirkt der Equipment-Topf jetzt wie ein Piktogramm.

### 3.6 Pfeile

Bild: `.shots/stil-j/03-haende-pfeile.png`

| Pfeil | Datei | Spitze |
|---|---|---|
| `arrowHead` | `shared-hand.ts` (01, 02, 08) | gefülltes Dreieck 7 × 5 px |
| `arrowAlong` | `03-einrollen.geometry.ts` (03, 04, 08) | gefülltes Dreieck 6 × 4 px |
| `arrowDown` und Bogen | `05-gaerkorb-topf.astro` | gefülltes Dreieck 7 × 5 px, eigene Rechnung |
| von Hand gesetzt | `07-starter-fuettern.astro` | gefülltes Dreieck, rund 5,6 px |
| `arrowRight` | `StepDrawings.astro` | offener Winkel 4 × 6 px, 1 px |
| Randnotiz | `MarginNote.astro` | Bleistift, handgezeichnet (bewusst eine andere Familie) |

Die Linie ist überall 1 px. Vier Rechnungen für dieselbe Spitze, zwei Größen, und im Arbeitsplan eine offene statt einer gefüllten Spitze. 08 nutzt zwei der vier gleichzeitig.

### 3.7 Beschriftung, Rahmen, Nummerierung

Bild: `.shots/stil-j/06-beschriftung.png`

- Schrift in den Zeichnungen: überall Martian Mono 10 px, Kleinbuchstaben, Tinte. Das ist durchgehend richtig, auch in 05 (dort auf 6,667 px zurückgerechnet) und im Equipment.
- Abweichung: Tüten-Etiketten 11 px (9 px auf dem Handy) in gemischter Schreibung ("Weizen-vollkorn", "T55/T65/550 S-Fit").
- Bildunterschriften: 01, 02, 03, 04, 05, 07, 08 haben "Nummer | Wort" unter jedem Bild, je Datei mit eigenem, fast gleichem CSS. 06 hat stattdessen die Temperatur in Display-Schrift 48 px darüber und die Zeit in Mono darunter, ohne Nummer. `StepDrawings` hat keine Unterschriften und keine Nummern, die Wörter stehen im Bild.
- Wörter im Bild sind uneinheitlich angebunden: mit Hinweislinie ("naht", "naht oben", "haftet", "1 cm"), mit Klammer (07 "wasser / mehl / starter"), frei daneben ("start", "+50 %", "bis zum boden", "heiß").
- Maße: Equipment mit Maßlinie, Endstrichen und Wert darunter bzw. gedreht; `StepDrawings` und 07 mit kurzer blauer Klammer; Startseite mit `DimensionLine` in 2 px.
- "entwurf": überall dieselbe `DraftTag` (Mono 10 px, gestrichelter Rahmen). Einheitlich.
- Kein Bild hat einen eigenen Rahmen; Grundlinien unter Gefäßen gibt es in 01, 02, 05, 06, 07, im Equipment nicht.

### 3.8 Detailgrad

Bild: `.shots/stil-j/02-teig-brot.png`

- Equipment: 2 bis 9 Formen je Figur. Arbeitsplan: 3 bis etwa 30. Arbeitsschritt-Grafiken: 2 bis 40. Mehl-Finder: 1 bis 77 (Saatenbrot).
- Innerhalb des Mehl-Finders ist das Gefälle am größten: Focaccia und Ciabatta in Fassung 01 sind eine Kontur mit Raster, das Saatenbrot in Satz A hat Dutzende Körner. Valentin hat das für Toast, Focaccia und Ciabatta schon angemerkt; Mehl K arbeitet daran.
- Zwischen den Bereichen: der Laib im Arbeitsplan (Kuppel mit Raster) ist viel schlichter als der Laib in Satz A (Ohr, Bodenlinien, Mehlstreifen). Beide zeigen dasselbe Weizenbrot.

### 3.9 Ansichten

- Schnitt: 01, 02, 05, 06, 07, Kastenform und Fingerprobe im Arbeitsplan.
- Draufsicht: 03, 04, 08, Blech im Arbeitsplan, ovaler Korb im Equipment.
- Ansicht: Equipment (außer ovalem Korb), Brote Satz A, Tüten.
- Halbschnitt: Brote Satz B. Schrägsicht: Brote Satz C (einzige perspektivische Darstellung der Seite).
- Brüche: 08 wechselt in Bild 3 in die Seitenansicht (fällt in Runde 5 weg). Im Equipment-Blatt steht der ovale Korb als Draufsicht in einer Reihe von Ansichten, und sein senkrechtes Maß "15 cm" ist dort eine Breite, bei den Nachbarn eine Höhe.

### 3.10 Farbe

- Tinte `#111111` überall, Bleistift `#3a3a3a` nur für Randnotizen. Keine Grautöne, keine Verläufe. Sauber.
- Blau: je ein Maß im Equipment-Blatt, im Arbeitsplan und in 07 Bild 4; Maßstrich in Tüten-Vorschlag B; `DimensionLine`; Auge-Symbol auf der Startseite. 01 bis 06 und 08 sind bewusst ohne Blau. Die Regel "ein blaues Maß je Zeichnung" hält, bis auf die Strichstärke der `DimensionLine`.

## 4. Vorschläge

Priorität nach sichtbarer Wirkung. Aufwand grob: klein = unter einer Stunde Agentenarbeit, mittel = eine Runde, groß = mehrere Runden. Nichts davon ist umgesetzt.

### 1. Eine Regel für die Teigkontur (hoch)

- Was: Teig überall gleich stark konturieren.
- Warum: sichtbarster Bruch zwischen Arbeitsschritt-Grafiken (1 px) und Arbeitsplan/Mehl-Finder (2 px).
- Option A: Teig überall 1 px, 2 px bleibt Gefäßen vorbehalten (heutige Regel der Arbeitsschritt-Grafiken). Ändert `StepDrawings.astro` und die Brot-Zeichnungen. Wirkung: leichter, technischer; freistehende Brote verlieren etwas Gewicht.
- Option B: 2 px, wo Teig oder Brot das Hauptobjekt ohne Gefäß ist (Arbeitsplan, Brote), 1 px, wo es in einem Gefäß oder unter Händen liegt. Ändert 03, 08 (Teig frei auf der Fläche) auf 2 px. Wirkung: kräftiger, aber 03/08 werden schwerer und die verdeckten Kanten müssen dazu passen.
- Dateien: `src/components/StepDrawings.astro`, `src/components/flour-finder/proposals/breads-drawings.ts` (A) oder `step-graphics/03-einrollen.astro`, `08-rolle-spannen.astro` (B); Regel in `src/styles/drawing.css` festhalten.
- Aufwand: klein (A) bis mittel (B). Risiko: gering; Sichtprüfung aller Rezeptseiten nötig.

### 2. Eine Regel für Gefäße: Schnitt und Ansicht (hoch)

- Was: festschreiben, wie ein Gefäß gezeichnet wird, und die Ausreißer angleichen.
- Warum: drei Macharten ohne Regel; Equipment-Topf und Topf in 05/06 wirken nicht wie dasselbe Stück.
- Vorschlag für die Regel: Ansicht = 2-px-Kontur. Schnitt durch dickes Material (Gusseisen, Keramikschüssel) = Tintenfläche in Materialstärke. Schnitt durch dünnes Material (Glas, Blech) = 2-px-Linie. Geflecht (Gärkorb) = eine feste Darstellung.
- Option A: nur die Regel dokumentieren und den Gärkorb vereinheitlichen (Equipment-Ansicht und 05-Schnitt aus derselben Geometrie ableiten). Aufwand klein bis mittel.
- Option B: zusätzlich den Equipment-Topf an den Topf aus `shared-pot.ts` angleichen (gleiche Proportion, Rand, Griffe nach Runde 5), als Ansicht. Aufwand mittel.
- Dateien: `EquipmentFigure.astro`, `step-graphics/shared-pot.ts`, `05-gaerkorb-topf.astro`, `drawing.css` (Kommentar), `docs/SPEC.md`.
- Risiko: mittel; das Equipment-Blatt ist freigegeben, Änderungen dort brauchen Valentins Blick.

### 3. Das Teig-Raster überall auf 6 px halten (hoch)

- Was: Raster nicht mit dem Maßstab mitskalieren lassen.
- Warum: 7,5 px im Equipment, 5,4 px im Mehl-Finder, 3,1 bis 6,3 px auf dem Handy; nebeneinander sieht das wie drei verschiedene Raster aus.
- Wie (Vorschlag): `DrawingPatterns.astro` bekommt die Muster für die vorkommenden Maßstäbe (1, 1,25, 1,5) oder eine Angabe `scale`; `EquipmentFigure` und die Brote nutzen das passende. Die eigenen Kopien in 05 und 06 entfallen.
- Dateien: `DrawingPatterns.astro`, `EquipmentFigure.astro`, `05-gaerkorb-topf.astro`, `06-backen.astro`, `proposals/breads-patterns.astro`, `01-tueten.astro`, `05-tueten-neu.astro`.
- Aufwand: mittel. Risiko: gering; Muster-IDs müssen je Seite eindeutig bleiben.

### 4. Eine benannte Raster-Familie statt Einzelmuster (mittel)

- Was: die Varianten (Teig, dicht, weich, luftig, grob, Mehl fein bis grob) als eine kleine, feste Reihe an einer Stelle definieren.
- Warum: heute fünf Dateien mit eigenen Mustern; "dicht" ist zu fein, die Mehl-Raster der Tüten und das "Mehl" aus 07 sind verschiedene Antworten auf dieselbe Frage.
- Option A: drei Stufen (fein, mittel, grob) für Mehl und Krume gemeinsam. Option B: getrennte Reihen für Mehl (Körnung) und Krume (Porung).
- Untergrenze vorschlagen: kein Raster enger als 4 px, sonst wird es zum Grauton.
- Dateien: wie Vorschlag 3, dazu `07-starter-fuettern.astro`, `proposals/bags.astro`.
- Aufwand: mittel. Risiko: berührt die laufende Arbeit von Mehl K; erst nach deren Abschluss.

### 5. Ein Maßstab für Dinge, die zusammen vorkommen (hoch, aber mit Wahl)

- Was: Topf, Korb, Laib, Kastenform in einem px-pro-cm-Wert.
- Warum: 5, 6 und 8 px/cm; der Laib im Arbeitsplan ist ein Drittel größer als im Topf von 05/06.
- Option A: alles auf 6 px/cm (Equipment von 5 auf 6: Figuren 20 % größer, Blatt-Layout prüfen; Laib im Arbeitsplan von 8 auf 6: 160 statt 120 px wird kleiner).
- Option B: zwei erklärte Stufen: "Typologie" 5 px/cm (Equipment) und "Arbeit" 6 px/cm (Arbeitsschritte und Arbeitsplan). Nur der Laib im Arbeitsplan ändert sich.
- Option C: so lassen und nur dokumentieren, da die Bereiche nie nebeneinander stehen. Sobald Arbeitsschritt-Grafiken in die Rezeptseiten eingebaut werden, stehen sie aber neben `StepDrawings`.
- Dateien: `EquipmentFigure.astro` (`EQUIPMENT_SCALE`), `StepDrawings.astro`, `src/lib/stepDrawings.ts`.
- Aufwand: mittel. Risiko: mittel (Layout der Rezeptseite und des Equipment-Blatts).

### 6. Ein gemeinsamer Pfeil (mittel)

- Was: eine Funktion für Pfeilspitze und Pfeil entlang eines Pfads, z. B. `step-graphics/shared-arrow.ts`, Spitze gefüllt 7 × 5 px, Linie 1 px.
- Warum: vier Rechnungen, zwei Größen, im Arbeitsplan offen statt gefüllt.
- Dateien: `shared-hand.ts` (`arrowHead` auslagern), `03-einrollen.geometry.ts` (`arrowAlong`), `05-gaerkorb-topf.astro`, `07-starter-fuettern.astro`, `StepDrawings.astro` (`arrowRight`).
- Offene Wahl: Arbeitsplan-Pfeile ebenfalls gefüllt (einheitlich) oder dort bewusst offen lassen (kleiner, ruhiger).
- Aufwand: klein. Risiko: gering.

### 7. Mehl-Finder: feste Größe und Striche aus dem System (mittel)

- Was: Tüten und Brote wie alle anderen Zeichnungen in fester Größe rendern (auf dem Handy umbrechen oder eine zweite feste Größe), und die skalierten Sonderstriche auf 1 und 2 px bringen.
- Warum: einziger Bereich, der bei 390 px anders aussieht; Striche fallen dort auf 0,56 px und Raster auf 3,1 px. Die Schnittlinie in Satz B (bis 5,8 px) ist die dickste Linie der ganzen Seite.
- "Gewählt" nicht über 2 px zeigen, sondern über etwas, das keine Zeichnungsbedeutung hat (z. B. gefülltes Etikett, wie es heute schon dazu kommt).
- Dateien: `01-tueten.astro`, `05-tueten-neu.astro`, `proposals/bags.astro`, `proposals/breads-drawing.astro`, `breads-drawings.ts`.
- Aufwand: mittel. Risiko: Layout auf dem Handy; an Mehl K übergeben, nicht parallel anfassen.

### 8. Teig im Zeitplan und Teig in der Zeichnung (mittel, ändert SPEC)

- Was: klären, ob Zeitplan-Füllungen und Zeichnungs-Raster dieselbe Sprache sein sollen.
- Option A: Zeitplan bleibt eine eigene Familie (Dither aus dem Mockup, SPEC §6); der Kommentar in `drawing.css` wird berichtigt. Kein sichtbarer Unterschied.
- Option B: Teig im Zeitplan bekommt das 6-px-Punktraster der Zeichnungen, Kühlschrank ein dichteres aus derselben Reihe. Dann bedeutet ein Punktraster auf der ganzen Seite dasselbe. Der Starter bleibt Schraffur; in den Zeichnungen wäre zu entscheiden, ob Starter dort ebenfalls schraffiert wird.
- Dateien: `ScheduleBar.css`, `public/assets/dither-*.png`, `docs/SPEC.md`.
- Aufwand: klein (A), mittel (B). Risiko: B ändert eine freigegebene SPEC-Festlegung.

### 9. Hände: wo ja, wo nein (mittel)

- Was: eine Regel, wann eine Hand gezeichnet wird, und eine feste Armlänge.
- Option A: Hände nur dort, wo der Griff die Aussage ist (01, 02, 08); Werkzeuge ohne Hand (heutiger Stand, nur dokumentieren). Arme in 08 kürzen, damit sie nicht das halbe Bild füllen.
- Option B: auch 04 (Lappen ziehen) und 05 (Klinge) bekommen eine Hand aus `shared-hand.ts`.
- Dateien: `shared-hand.ts`, `08-rolle-spannen.astro`, ggf. `04-vernaehen.astro`, `05-gaerkorb-topf.astro`.
- Aufwand: klein (A), mittel (B). Risiko: B macht 04 voller; Runde 5 fasst 08 ohnehin an.

### 10. Blaue Maßlinie: eine Stärke (niedrig)

- Was: `DimensionLine` und `.drawing__measure` angleichen.
- Option A: `DimensionLine` auf 1 px. Option B: so lassen, weil sie zu Foto und Stipple-Laib gehört und nicht zu einer Linienzeichnung.
- Dateien: `DimensionLine.astro`. Aufwand: klein. Risiko: gering, aber die Maßlinie auf der Startseite ist freigegeben.

### 11. Bildunterschriften und Wörter im Bild (niedrig)

- Was: das fast identische CSS der sieben Dateien für "Nummer | Wort" in eine gemeinsame Datei ziehen (z. B. `step-graphics/step-frame.css` oder eine kleine Komponente); eine Regel für Wörter im Bild (immer mit Hinweislinie, wenn das Wort einen Punkt meint; Klammer nur für Strecken).
- 06 entweder mit Nummern versehen oder als bewusste Ausnahme benennen (zwei Zustände statt einer Folge).
- Dateien: alle unter `step-graphics/`, `drawing.css`.
- Aufwand: klein bis mittel. Risiko: gering.

### 12. Strichlinien-Sonderfälle (niedrig)

- Was: 3/2 (07) und 3/2,5 (Tüten) entweder auf 6/4 bringen oder als zweite, benannte Klasse in `drawing.css` aufnehmen (z. B. `drawing__hidden--fine` für sehr kurze Strecken).
- Dateien: `07-starter-fuettern.astro`, `proposals/bags.astro`, `drawing.css`. Aufwand: klein.

### 13. Equipment-Blatt: ovaler Korb (niedrig)

- Was: Ansicht statt Draufsicht (wie die Nachbarn) oder klar als Draufsicht kennzeichnen; Seitenverhältnis mit 04 abgleichen (100 : 60 gegen 180 : 144).
- Dateien: `EquipmentFigure.astro`, `04-vernaehen.astro`. Aufwand: klein. Risiko: braucht Valentins echtes Maß.

### 14. Papier-Füllung auf Karten (niedrig)

- Was: `.drawing__paper` füllt mit `--paper`; auf Karten mit `--sheet` wäre das ein sichtbarer Tonsprung. Vorschlag: Füllung über eine Variable, die die Karte setzt.
- Dateien: `drawing.css`, `menu-card.css`. Aufwand: klein. Wird erst wichtig, wenn Zeichnungen mit Händen auf einer Karte stehen.

### 15. Die Bildsprachen benennen (niedrig, nur Dokument)

- Was: in `docs/SPEC.md` kurz festhalten, dass es fünf Sprachen gibt und wofür jede steht: Linienzeichnung (Werkzeug, Handgriff, Maß), Stipple-Laib (das Brot als Bild), ASCII-Glas (der lebende Starter), Zeitplan-Füllungen (Zeit), Bleistift (Valentins Stimme). Dann ist klar, dass diese Unterschiede gewollt sind und nur innerhalb einer Sprache vereinheitlicht wird.
- Aufwand: klein. Risiko: keines.

### Empfohlene Reihenfolge

Erst entscheiden: 1, 2, 5, 8 (jeweils A oder B). Dann in einem Zug umsetzen: 1, 3, 6 (kleine, sichere Schritte mit großer Wirkung). Danach 2 und 5 (brauchen Sichtprüfung der freigegebenen Seiten). 4 und 7 nach Abschluss von Mehl K. Der Rest nach Gelegenheit.

## 5. Offene Fragen an Valentin

1. Teigkontur: überall 1 px (Vorschlag 1 A) oder 2 px für freistehendes Brot (1 B)?
2. Soll der Equipment-Topf an den detaillierteren Topf der Arbeitsschritt-Grafiken angeglichen werden, oder darf das Equipment bewusst schlichter bleiben (Typologie gegen Arbeitszeichnung)?
3. Maßstab: ein Wert für alles, zwei erklärte Stufen, oder so lassen (Vorschlag 5 A, B, C)?
4. Zeitplan: eigene Füllungen behalten oder das Punktraster der Zeichnungen übernehmen (Vorschlag 8)? Und ist Starter in den Zeichnungen ein Teig (Punktraster) oder etwas Eigenes (Schraffur wie im Zeitplan)?
5. Hände auch bei Klinge und Lappen, oder nur dort, wo der Griff selbst die Aussage ist?
6. Pfeile im Arbeitsplan: gefüllt wie in den Arbeitsschritt-Grafiken oder offen lassen?
7. Der ovale Gärkorb: welches Maß stimmt, 25 × 15 cm (Equipment) oder das gedrungenere Oval aus 04?
8. Brote im Mehl-Finder und Laib im Arbeitsplan zeigen dasselbe Weizenbrot in sehr verschiedenem Detailgrad. Soll der Arbeitsplan-Laib die Merkmale aus Satz A übernehmen (Ohr, Bodenlinie), oder bleibt er die schlichte Kuppel, weil er dort ein Maß erklärt und kein Brot zeigt?
9. Stipple-Laib und ASCII-Glas bleiben als eigene Bildsprachen unangetastet. Stimmt das so?
