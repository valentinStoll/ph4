# 20 – Prüfung Bereich A (Ideen I-01 bis I-07)

Stand 2026-12-19, geprüft auf `85689b1`. Prüfer: Agent 20. Nacharbeit Runde 1 ist an Agent 18 geschickt; ihr Ergebnis ist hier noch nicht nachgeprüft.

## Ergebnis je Fassung

| Fassung | Ergebnis | Grund |
|---|---|---|
| I-01 a | bestanden | Skala so breit wie das Logo, Strich bei 4 blau, Reihenfolge stimmt. |
| I-01 b | bestanden | Logo und Laib stehen auf der Linie, Strich 4 trifft den Stamm der „4“. |
| I-01 c | Nacharbeit | Am Laptop (1512, 1280) steht die Einleitung noch im ersten Bildschirm. Laut Auswahl soll dort nur Logo, Skala, Laib stehen. |
| I-02 a | bestanden | Linien fahren 8 px auseinander, Blau wächst aus der Zeile. |
| I-02 b | Nacharbeit | Laptop gut. Am Handy (390) schieben sich beim Zurück Zeilen übereinander (z. B. „Ciabatta“ über „Saatenbrot“), und die Liste steht danach nicht auf der Zeile, aus der man kam. |
| I-03 a, b | bestanden | Raster wächst beim Zeigen und mit Tab, am Ende das ganze Foto ohne Restraster. Am Handy ändert sich nichts (so gewollt, Q-03 offen); das 390-Video zeigt das. |
| I-04 a | bestanden | Linienzeichnung, vier Nummern, Nummern vor den Fragen. |
| I-04 b | Nacharbeit | Funktion gut (Nummer und Frage zeigen aufeinander, Sprung behält den Rahmen). Die sichtbaren Wörter „ohr, kruste, krume, boden“ sind nicht sichtbar als Platzhalter markiert. |
| I-05 a | bestanden | Kleine Zeichnungen unter „Topf“ und „Für den Anfang“. |
| I-05 b | Nacharbeit | Ansichtsnamen nicht sichtbar als Platzhalter markiert. Empfehlung: Die Klinge sieht eher wie ein Schild oder Hammer aus. |
| I-06 a, b | bestanden | Echte Tabelle, Punkte aus den Rezepten, Legende als Platzhalter markiert, kein Blau. |
| I-07 a, b | Nacharbeit | „soll“ und „ist“ nicht sichtbar als Platzhalter markiert. Empfehlung für b: Am Laptop schneidet der Bildschirmrand den Laib unten ab. |

Für alle Fassungen gilt: Valentins Texte, Mengen, Zeiten und Temperaturen unverändert (`src/content` unberührt, `docs/TEXTE.md` gleich bis auf das Datum), reduzierte Bewegung zeigt sofort das Endbild, keine Höhenlinien, keine Passer- oder Schnittmarken.

## Pixelprüfung des normalen Builds

- `dist/` neu gebaut: Alle HTML-, CSS- und JS-Dateien sind byte-gleich zur Basis. Es unterscheiden sich nur die 120 PDFs (Zeitstempel). Kein `/ideen`, keine Spur einer Idee.
- Lauf a/run1 gegen basis/run1: 269 von 270 Bildern gleich, ein Bild anders (`br-02-vollkornbrot-1512-1`, 1426 Pixel, eine Zeilenlinie in der Stückliste um 1 px verschoben).
- Lauf a/run2 gegen basis/run1: alle 270 gleich.
- Urteil: Rauschen bei der Aufnahme. Dieselben Dateien ergeben einmal ein abweichendes Bild und einmal keins. Weil die Dateien byte-gleich zur Basis sind, wäre es auf dem alten Stand genauso. Kein Fehler von Agent 18.
- Konsolenfehler: 0 auf allen Seiten.

## Prüfläufe

- `npm run build`: sauber, 120 PDFs, keine Warnungen.
- `npm run build:ideen`, `npm run check` (0/0/0), `npx prettier --check .`, `npm run test:content`, `npm run texte`: sauber.
- Ganze Testsuite: 3362 bestanden, 994 übersprungen, 0 fehlgeschlagen (7,8 min).
- Konsolenfehler im Ideen-Build: 0 für jede Fassung, bei 1512 und 390, mit und ohne reduzierte Bewegung. Die 404-Seite meldet nur ihren eigenen Status 404, wie ohne Idee.
- Layout-Verschiebung durch die Ideen: 0. Am Handy verschiebt sich die Startseite beim Scrollen schon heute ohne Idee (etwa 0,65, das Aufklappen der Fotos in der Rezeptliste). Das betrifft Q-03 und ist keine Folge der Ideen.
- Long Tasks: keine.

## Budgets (gzip)

| Idee | CSS | JS |
|---|---:|---:|
| I-01 | 1,25 KB | – |
| I-02 | 0,5 KB | 2,6 KB (Grenze 4 KB) |
| I-03 | 0,5 KB | – |
| I-04 | 1,0 KB | – |
| I-05 | 0,65 KB | – |
| I-06 | 0,6 KB | – |
| I-07 | 0,95 KB | 0,3 KB |

Dazu kommt `drawing.css` (0,3 KB), das sich die Zeichnungen teilen. Die CSS-Werte sind am Quelltext gemessen, ohne Kommentare und Leerraum.

## Videos

30 Videos in `.shots/ideen/20-check/videos/`, benannt wie die Galerie sie erwartet: `<nr><fassung>-<1512|390>.webm` (1a, 1b, 1c, 2a, 2b, 3a, 3b, 4a, 4b, 5a, 5b, 6a, 6b, 7a, 7b, je 1512 und 390). I-03 bei 390 zeigt, was ein Handy sieht: keine Änderung. Die Videos der Fassungen in Nacharbeit müssen nach der Nacharbeit neu aufgenommen werden; danach `npm run build:ideen`, damit die Galerie sie zeigt.
