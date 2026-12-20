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

## Nachtrag (2026-12-20)

Stand 2026-12-20, Agent "Stil P". Dieser Nachtrag hält nur fest, was sich seit dem Bericht an den Grafiken geändert hat. Er ist keine neue Analyse, und an der Seite wurde nichts geändert. Der Text oben bleibt, wie er war. Wo eine Zeile des Inventars oder ein Befund nicht mehr stimmt, steht es hier.

Grundlage ist ein Build von Commit `ea0dcb3` in einer eigenen Kopie, gerendert mit Playwright bei 1512 und 390 px Breite. Die SVGs wurden wieder im Browser vermessen. Angesehen wurden `/test/grafiken`, der Mehl-Finder auf der Startseite, der Arbeitsplan von BR-01 und BR-05 und die Starter-Seite.

Die Bögen liegen unter `.shots/stil-p/`.

- `grafiken-1512.png` und `grafiken-390.png` zeigen die Prüfseite, `grafik-08-1512.png` zeigt 03b allein.
- `plan-br-01-060-1512.png`, `plan-br-01-070-1512.png`, `plan-br-01-090-1512.png` und `plan-br-05-050-1512.png` zeigen die Grafiken im Arbeitsplan, dieselben Namen mit `-390` das Handy.
- `starter-grafik-1512.png` und `starter-grafik-390.png` zeigen Grafik 07 auf der Starter-Seite.
- `mehl-1512-hell.png`, `mehl-1512-alle.png`, `mehl-390-hell.png`, `mehl-390-alle.png` und `mehl-tueten-1512.png` zeigen den Mehl-Finder.
- Die Messwerte stehen in `measure.json`.

### N.1 Kurzfazit des Nachtrags

Die Arbeitsschritt-Grafiken sind in sich ruhiger geworden. Runde 5 hat den einzigen Wechsel der Ansicht in 03b beseitigt und die Topfgriffe vereinfacht, beides so, wie der Bericht es erwartet hat. Der Mehl-Finder ist aufgeräumt, die dicksten und die dünnsten Sonderstriche und die perspektivische Darstellung sind mit den alten Vorschlägen verschwunden. Keiner der Vorschläge 1 bis 15 ist als Regel umgesetzt. Neu ist vor allem, dass die Bereiche jetzt nebeneinander stehen. Im Arbeitsplan steht die Zeichnung mit 2-px-Teigkontur direkt neben der Folge mit 1-px-Teigkontur, und der Laib mit 8 px pro Zentimeter steht neben dem Laib mit 6 px pro Zentimeter. Der Bericht hat das in Vorschlag 5 unter Option C angekündigt, es ist jetzt eingetreten. Der Mehl-Finder bringt außerdem drei Dinge in die Familie, die es dort vorher nicht gab, nämlich einen Grauton, eine Schraffur und ein eigenes Krusten-Raster.

### N.2 Grafik 03b, Auf der Arbeitsfläche spannen

Die Grafik ist jetzt in allen fünf Bildern eine Draufsicht (`2e696cc`). Die Seitenansicht in Bild 3 ist weg. Damit entfällt der Bruch aus Abschnitt 3.9, und die Inventarzeile zu 03b stimmt in der Spalte Ansicht nicht mehr. 03 und 03b teilen sich jetzt Rahmen, Rolle und Blickrichtung und lesen sich als eine Folge.

Bild 3 zeigt die untergezogene Kante als Strichlinie innerhalb der vorderen Teigkante. Sie nutzt die Klasse `.drawing__hidden` mit 6/4 und bleibt damit im System. In Bild 2 bedeutet dieselbe Strichlinie die Stelle, an der der Teig vorher lag. In einer Grafik trägt die Strichlinie also zwei Bedeutungen, verdeckt und vorher. `drawing.css` erlaubt beides, und 03 macht es genauso. Das ist kein Bruch, aber in Bild 2 und Bild 3 direkt nebeneinander muss man es wissen.

Die neue Unterschrift von Bild 3 lautet "unten fassen und nach innen ziehen, so formt sich die kugel" (`fff66c6`). Sie ist ein Entwurf und läuft bei 164 px Bildbreite über vier Zeilen. Alle anderen Unterschriften der Seite haben eine oder zwei Zeilen. Der Titel heißt jetzt "Auf der Arbeitsfläche spannen".

Zu Vorschlag 9 hat sich nichts getan. Die Arme kommen weiter von unten, füllen in Bild 1 bis 4 etwa die untere Bildhälfte und enden am unteren Bildrand ohne Linie als helle Fläche mit harter Kante. Die Pfeile von 03b kommen alle aus `arrowAlong`, die Hand kommt weiter aus `shared-hand.ts`.

### N.3 Topfgriffe in 05 und 06

Die Griffe sind jetzt einfache Ösen mit 2-px-Kante (`917b347`, `shared-pot.ts`). Der geschnittene Bügel mit Arm und Steg ist weg. Das folgt dem Hinweis in Abschnitt 3.5 und passt zur vorgeschlagenen Regel aus Vorschlag 2, nach der nur geschnittenes dickes Material eine Tintenfläche ist und alles andere eine 2-px-Kontur. Der Abstand zum Equipment-Topf ist kleiner geworden. Gleich sind die beiden nicht, denn im Equipment sind die Griffe Rechtecke und hier Ösen mit runden Ecken. Vorschlag 2 Option B und die offene Frage 2 bleiben damit bestehen, sind aber leichter zu entscheiden.

### N.4 Titel von 01 und 02

Grafik 01 heißt jetzt "Dehnen", Grafik 02 "Falten (Coil Folds)" (`a2be7fd`, `54506b0`). Geändert sind die Titel auf der Prüfseite und die Textalternativen, an den Zeichnungen selbst ist nichts geändert. Im Arbeitsplan sieht man die Titel nicht, weil die Grafiken dort ohne Titelzeile stehen. Die Dateien heißen weiter `01-dehnen-falten.astro` und `02-coil-fold.astro`. Der Schritttext der Laibe sagt weiter "Dehnen und Falten".

### N.5 Die Grafiken im Arbeitsplan und auf der Starter-Seite

Die Grafiken stehen jetzt in den Rezepten unter ihrem Schritt und auf der Starter-Seite (`StepGraphics.astro`, `WorkPlan.astro`, REPORT.md §18). An jedem Falt-Schritt stehen 01 und danach 02. Beim Toast steht nur 01, dort ohne den Zusatz "insgesamt 4×". 03 und 03b stehen am Formschritt, 05 und 06 am Backschritt, 07 steht auf der Starter-Seite.

Größe und Strich sind gleich geblieben. Jedes Bild ist 164 px breit, die Striche sind 1 und 2 px, das Raster hat 6 px, und bei 390 px ist alles pixelgleich. Das entspricht dem Befund aus dem Kurzfazit des Berichts. Bei 1512 px stehen drei Bilder in einer Reihe, bei 390 px zwei. Neben dem Schritttext mit 18 px und den Unterschriften mit 10 px wirken die Bilder passend groß. Bei 1512 px beginnen sie auf der Kante des Schritttexts und stehen 15 px darunter. Steht eine Randnotiz am Schritt, wie bei 070 im Weizenbrot, sind es 69 px, und die Notiz liegt zwischen Text und Bild. Bei 390 px beginnen die Bilder am linken Rand der Zeile bei 18 px, der Schritttext bei 60 px. Dort stehen die kleine Zeichnung der Phase und die Dauer zwischen Text und Grafik. Die Fotos stehen am Laptop in der linken Spalte und berühren die Grafiken nicht.

Aus dem Einbau folgen fünf Punkte, die der Bericht so noch nicht sehen konnte.

1. Die Teigkontur aus Abschnitt 3.1 und Vorschlag 1 ist jetzt auf derselben Seite sichtbar. Am Falt-Schritt steht in der Phasenspalte die Stockgare mit 2-px-Kontur, rechts daneben liegt der Teig in der Schüssel mit 1-px-Kontur. Am Backschritt steht der Einschnitt mit 2-px-Kontur neben dem Laib im Topf mit 1-px-Kontur. Das war der wichtigste Vorschlag des Berichts, und er ist jetzt dringender.
2. Der Maßstab aus Abschnitt 3.2 und Vorschlag 5 trifft ebenfalls aufeinander. Der Laib beim Einschnitt ist 160 px breit, derselbe Laib im Topf rund 120 px. Die beiden stehen bei 1512 px im selben Schritt nebeneinander. Option C aus Vorschlag 5, so lassen und nur dokumentieren, ist damit kaum noch zu halten.
3. Die Pfeile aus Abschnitt 3.6 stehen nebeneinander. Beim Toast folgt auf die gefüllten Spitzen von 01 im nächsten Schritt der offene Winkel der Formzeichnung. Die offene Frage 6 ist damit sichtbar geworden.
4. Zwei Folgen an einem Schritt zählen beide ab 1 und haben keinen Titel. Zwischen 01 und 02, zwischen 03 und 03b und zwischen 05 und 06 trennt nur die Zeile "beschriftungen entwurf". Das berührt Vorschlag 11. Bei drei Bildern je Reihe steht außerdem das vierte Bild von 02 und von 05 allein in einer zweiten Reihe.
5. Der Arbeitsplan des Weizenbrots ist bei 1512 px jetzt etwa 3550 px hoch und bei 390 px etwa 5050 px. REPORT.md §18 nennt noch 3100 px, das war vor dem Einbau von 02.

Die Papierfüllung der Hände ist nicht neu, fällt im Arbeitsplan aber mehr auf. Auf dem strukturierten Seitengrund sind die Arme deutlich heller als ihre Umgebung. Das gehört zu Vorschlag 14, der bisher nur Karten meinte.

Die Temperatur in Grafik 06 steht mit 48 px in Display-Schrift jetzt auf den Rezeptseiten. Abschnitt 3.7 nennt sie schon. Neu ist, dass sie in `tests/design.spec.ts` unter M-03 ausdrücklich ausgenommen ist, weil die Schriftskala der Seite 40 und 56 px kennt und 48 px nicht. Im Arbeitsplan ist sie damit größer als die Phasennamen. Vorschlag 11 hat 06 als mögliche bewusste Ausnahme benannt, entschieden ist das nicht.

Auf der Starter-Seite steht 07 ohne Trennlinie unter der Überschrift, in derselben Größe wie auf der Prüfseite. Auf dieser Seite sieht man das Glas jetzt in drei Bildsprachen, als ASCII-Glas, als Foto und als Linienzeichnung mit blauem Maß. Das passt zu Vorschlag 15, der die Sprachen benennen will, und es spricht dafür, das bald zu tun. Die Strichlinie 3/2 am Löffel aus Vorschlag 12 ist unverändert.

### N.6 Mehl-Finder auf der Startseite

Fassung 05 steht jetzt als "Was kann ich mit meinem Mehl backen?" auf der Startseite (`0ffbd0b`, REPORT.md §19). Die Fassungen 01, 03 und 04, die Tüten-Vorschläge A bis C, die Brot-Sätze B und C und die Seite `/test/mehl` sind entfernt, ebenso `FlourPantry.astro`. Die fünf Inventarzeilen zum Mehl-Finder und die Zeile "Mehl-Vorrat (live)" gelten nicht mehr. An ihre Stelle treten die Tüte (`flour-finder/FlourBag.astro`, `src/lib/flourBagGeometry.ts`) und die Brot-Zeichnung (`flour-finder/BreadDrawing.astro`, `src/lib/breadDrawings.ts`), beide in `FlourFinder.astro` und `BreadList.astro` eingebaut.

Mit den alten Vorschlägen sind mehrere Ausreißer des Berichts verschwunden. Die Schnittlinie von Satz B mit bis zu 5,8 px gibt es nicht mehr, die Schrägsicht von Satz C auch nicht. Alle Brote und Tüten sind jetzt Ansichten. Die vier Einzelraster dicht, weich, luftig und grob aus Abschnitt 3.3 sind ebenfalls weg.

Gemessen an den Kriterien des Berichts gehört der Mehl-Finder zur Familie, hält aber mehrere ihrer Regeln nicht ein.

**Strich.** Kontur und Linien halten das System. Die Brote haben eine 2-px-Kontur und 1-px-Details, die Tüte hat 1 px und gewählt 2 px, und diese Striche skalieren nicht mit. Die Doppelbedeutung von 2 px aus Abschnitt 3.1 bleibt also. Das gefüllte Etikett kommt wie in Vorschlag 7 gewünscht dazu, ersetzt die 2 px aber nicht. Die 2-px-Kontur der Brote bleibt bei Vorschlag 1 auf der Seite von Option B. Das Viereck für eine fehlende Variante ist eine Strichlinie mit 2,5/2,5. Das ist ein dritter Sonderfall neben 3/2 und 6/4 und gehört zu Vorschlag 12.

**Maßstab.** Die Zeichnungen sind weiter fließend. Die Tüte steht bei 1512 px im Maßstab 1 und bei 390 px bei 0,70. Das Brot steht bei 1512 px bei 1,25 und ist 200 px breit, bei 390 px bei 0,65 und 104 px breit. Der Unterschied zwischen Laptop und Handy ist damit größer als zum Stand des Berichts. Weil die Kontur fest 2 px bleibt, wirken die kleinen Brote auf dem Handy deutlich schwerer als am Laptop. Vorschlag 7 ist in diesem Punkt nicht umgesetzt.

**Raster.** Die Kruste der Brote ist kein Muster mehr, sondern ein Halbton aus einzelnen Punkten, oben größer und zum Boden hin feiner. Die Punkte skalieren mit der Zeichnung. Bei 1512 px sind sie 0,75 bis 3,75 px groß und stehen im Abstand von 4,4 bis 7,5 px, bei 390 px sind sie 0,4 bis 1,95 px groß und stehen im Abstand von 2,3 bis 3,9 px. Die Untergrenze von 4 px aus Vorschlag 4 wird auf dem Handy bei jedem Brot unterschritten, das Roggenmischbrot wirkt dort eher als Grauton denn als Raster. Das 6-px-Raster "Teig" kommt im Mehl-Finder nicht mehr vor. Das lässt sich begründen, weil hier gebackenes Brot und kein Teig gezeichnet ist, es steht aber nirgends als Regel. Vorschlag 3 ist für den Mehl-Finder damit gegenstandslos geworden, Vorschlag 4 gilt weiter und hat mit dem Halbton ein neues Mitglied. Der Mehlhaufen vor der Tüte ist eine freie Streuung mit Punkten von 0,8 bis 2,2 px, auf dem Handy 0,56 bis 1,5 px. Das "Mehl" in Grafik 07 ist weiter ein regelmäßiges 5-px-Raster. Dieselbe Sache hat also weiter zwei Darstellungen.

**Schraffur.** Der Stempel auf der Tüte zeigt das Korn und schraffiert es unter 45° je nach Ausmahlung gar nicht, zur Hälfte oder ganz. Eine Linienschraffur gab es in der Familie "Zeichnung" bisher nicht. Im Zeitplan bedeutet eine Schraffur Starter. Die Bedeutung hier ist eine andere, und sie ist nirgends erklärt. Das ist ein neuer Punkt für Vorschlag 8 und Vorschlag 15.

**Farbe.** Brote, die mit dem gewählten Mehl nicht gehen, sind in `--muted` mit halber Deckkraft gezeichnet. Abschnitt 3.10 hält fest, dass es in den Zeichnungen keine Grautöne gibt. Das stimmt jetzt nicht mehr. Valentin hat den Grauton so freigegeben, er ist also eine gewollte Ausnahme, sollte aber als solche benannt werden. Blau ist im Mehl-Finder das gefüllte Viereck einer Variante, die geht. Das ist kein Maß. Die Regel "ein blaues Maß je Zeichnung" gilt in den Zeichnungen weiter, das Blau der Liste hat eine zweite Bedeutung daneben.

**Beschriftung.** Die Zeile "ich habe zu hause" ist Mono 10 px in Kleinbuchstaben und passt. Die Etiketten der Tüten sind weiter 11 px in gemischter Schreibung, unter 1100 px Breite 10 px und auf dem Handy 9 px. Die Abweichung aus Abschnitt 3.7 besteht also fort. Die Blattnummern der Brote sind Mono 11 px. Die Variantennamen stehen in der Textschrift mit Zeilenabstand 1,3. Ihre Größe ist fließend zwischen 16 und 18 px, gemessen 18 px bei 1512 px und 17 px bei 390 px, 16 px sind es nur um 1280 px Breite. In M-03 sind sie über das Merkmal `data-flour-finder` ausgenommen. Die Ausnahme greift für jeden Text im Mehl-Finder, nicht nur für die Variantennamen.

**Detailgrad.** Satz A ist verfeinert. Die zwei Linien am Boden der Laibe sind jetzt zwei Reihen feinerer Punkte, das Ohr des Weizenbrots ist eine dünne Tintenkante, der Toast hat senkrechte Seiten und einen eckigen Boden. Toast, Focaccia und Ciabatta haben aufgeholt. Das Gefälle aus Abschnitt 3.8 ist kleiner, das Saatenbrot bleibt mit 38 Formen gegenüber 6 bis 10 bei den anderen das dichteste. Die offene Frage 8 besteht weiter und ist größer geworden, denn der Laib im Arbeitsplan ist eine Kuppel mit Teig-Raster, und derselbe Laib im Mehl-Finder hat Ohr, Halbton und Mehlringe.

**Grundlinie und Füllung.** Die Tüten stehen auf einer 2-px-Linie, die Brote haben keine Grundlinie. Tüte und Brot sind mit `--sheet` gefüllt und nicht mit `--paper`. Das ist auf diesem Blatt richtig und zeigt den Weg, den Vorschlag 14 für die Hände vorschlägt.

### N.7 Was das für die Vorschläge heißt

Die empfohlene Reihenfolge aus Abschnitt 4 bleibt richtig. Die Vorschläge 1 und 5 sind durch den Einbau dringender geworden, weil die Unterschiede jetzt auf einer Seite stehen. Vorschlag 2 ist durch die Ösen leichter geworden. Vorschlag 3 betrifft nur noch das Equipment und die eigenen Muster in 05 und 06. Die Vorschläge 4 und 7 waren bis zum Abschluss von Mehl K zurückgestellt und können jetzt angegangen werden. Sie sollten dabei den Halbton, die Schraffur des Stempels und den Grauton mit aufnehmen. Die Dateilisten der Vorschläge 1, 3, 4, 7 und 12 nennen Dateien unter `flour-finder/proposals/` und die Fassungen 01 und 05, die es nicht mehr gibt. Gemeint sind jetzt `FlourBag.astro`, `BreadDrawing.astro`, `BreadList.astro`, `src/lib/breadDrawings.ts` und `src/lib/flourBagGeometry.ts`.

### N.8 Neue offene Fragen an Valentin

1. Sollen im Arbeitsplan die kleinen Zeichnungen der Phasenspalte und die Arbeitsschritt-Grafiken dieselbe Teigkontur und denselben Maßstab bekommen, jetzt wo sie nebeneinander stehen?
2. Sollen zwei Folgen an einem Schritt eine kleine Titelzeile bekommen, zum Beispiel "Dehnen" und "Falten (Coil Folds)", oder durchgehend nummeriert werden?
3. Darf der Mehl-Finder auf dem Handy kleiner und dichter aussehen als am Laptop, oder soll er wie die anderen Zeichnungen eine feste Größe bekommen?
4. Ist der Halbton der Kruste eine eigene, benannte Füllung neben dem Teig-Raster, und ist die Schraffur im Stempel als Zeichen für die Ausmahlung so gewollt?
5. Bleibt der Grauton für nicht backbare Brote die einzige Ausnahme von der Regel ohne Grautöne?
6. Sollen die Temperatur in 06 mit 48 px und die Variantennamen im Mehl-Finder Ausnahmen bleiben oder an die Schriftskala angepasst werden?
7. Bleibt die Unterschrift von Bild 3 in 03b so lang, oder soll sie auf zwei Zeilen gekürzt werden?
