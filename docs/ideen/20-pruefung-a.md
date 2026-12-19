# 20 – Prüfung Bereich A (Ideen I-01 bis I-07)

Stand 2026-12-19. Erste Prüfung auf `85689b1`, Nachprüfung nach Nacharbeit Runde 1 auf `36197ad`. Prüfer: Agent 20.

## Ergebnis je Fassung

Alle 15 Fassungen sind bestanden, sechs davon nach einer Runde Nacharbeit. Keine Fassung ist „nicht gelungen“.

| Fassung | Ergebnis | Was war, was ist |
|---|---|---|
| I-01 a | bestanden | Skala so breit wie das Logo, Strich bei 4 blau, Reihenfolge stimmt. |
| I-01 b | bestanden | Logo und Laib stehen auf der Linie, Strich 4 trifft den Stamm der „4“. |
| I-01 c | nach Nacharbeit bestanden | Vorher stand am Laptop die Einleitung im ersten Bildschirm. Jetzt zeigt er nur Logo, Skala und Laib (1512 und 1280). `38d146b` |
| I-02 a | bestanden | Linien fahren 8 px auseinander, Blau wächst aus der Zeile. |
| I-02 b | nach Nacharbeit bestanden | Vorher schoben sich am Handy beim Zurück Zeilen übereinander. Jetzt läuft es sauber rückwärts, und die Liste steht wie beim Verlassen (gleiche Zeile mit Foto). `9f40d17` |
| I-03 a, b | bestanden | Raster wächst beim Zeigen und mit Tab, am Ende das ganze Foto ohne Restraster. Am Handy ändert sich nichts (so gewollt, Q-03 offen); das 390-Video zeigt das. |
| I-04 a | bestanden | Linienzeichnung, vier Nummern, Nummern vor den Fragen. |
| I-04 b | nach Nacharbeit bestanden | Nummer und Frage zeigen aufeinander, der Sprung behält den Rahmen. Die vier Wörter sind jetzt sichtbar als Platzhalter markiert. `25c19dc` |
| I-05 a | bestanden | Kleine Zeichnungen unter „Topf“ und „Für den Anfang“. |
| I-05 b | nach Nacharbeit bestanden | Ansichtsnamen sind jetzt als Platzhalter markiert. Die Klinge ist jetzt als Rasierklinge am Griff gezeichnet; vorher sah sie aus wie ein Schild. `a287d24` |
| I-06 a, b | bestanden | Echte Tabelle, Punkte aus den Rezepten, Legende als Platzhalter markiert, kein Blau. |
| I-07 a | nach Nacharbeit bestanden | „soll“ und „ist“ sind jetzt als Platzhalter markiert. `e1bc10e` |
| I-07 b | nach Nacharbeit bestanden | Am Laptop stehen Laib, Umriss, „soll“ und „ist“ jetzt ganz im ersten Bildschirm, neben dem Text. `36197ad` |

Für alle Fassungen gilt: Valentins Texte, Mengen, Zeiten und Temperaturen unverändert (`src/content` unberührt, `docs/TEXTE.md` gleich bis auf das Datum), reduzierte Bewegung zeigt sofort das Endbild, keine Höhenlinien, keine Passer- oder Schnittmarken.

## Pixelprüfung des normalen Builds

- `dist/` zweimal neu gebaut (vor und nach der Nacharbeit): Alle HTML-, CSS- und JS-Dateien sind byte-gleich zur Basis. Es unterscheiden sich nur die 120 PDFs (Zeitstempel). Kein `/ideen`, keine Spur einer Idee.
- Vor der Nacharbeit, Lauf a/run1 gegen basis/run1: 269 von 270 Bildern gleich. Ein Bild war anders (`br-02-vollkornbrot-1512-1`, 1426 Pixel): eine Zeilenlinie in der Stückliste um 1 px verschoben. Lauf a/run2 mit denselben Dateien: alle 270 gleich.
- Nach der Nacharbeit, Lauf a/run3: alle 270 gleich.
- Urteil: Rauschen bei der Aufnahme. Dieselben Dateien ergeben einmal ein abweichendes Bild und einmal keins. Weil die Dateien byte-gleich zur Basis sind, wäre es auf dem alten Stand genauso. Kein Fehler von Agent 18.
- Konsolenfehler: 0 auf allen Seiten.

## Prüfläufe

- `npm run build`: sauber, 120 PDFs, keine Warnungen.
- `npm run build:ideen`, `npm run check` (0/0/0), `npx prettier --check .`, `npm run test:content`, `npm run texte`: sauber.
- Ganze Testsuite vor der Nacharbeit: 3362 bestanden, 994 übersprungen, 0 fehlgeschlagen.
- Ganze Testsuite nach der Nacharbeit: 3363 bestanden, 999 übersprungen, 0 fehlgeschlagen (8,3 min).
- Konsolenfehler im Ideen-Build: 0 für jede Fassung (nachgeprüfte Fassungen auch bei 1280), mit und ohne reduzierte Bewegung. Die 404-Seite meldet nur ihren eigenen Status 404, wie ohne Idee.
- Layout-Verschiebung durch die Ideen: 0. Am Handy verschiebt sich die Startseite beim Scrollen schon heute ohne Idee (etwa 0,65, das Aufklappen der Fotos in der Rezeptliste). Das betrifft Q-03 und ist keine Folge der Ideen.
- Long Tasks: keine.

## Budgets (gzip)

| Idee | CSS | JS |
|---|---:|---:|
| I-01 | 1,25 KB | – |
| I-02 | 0,5 KB | 2,7 KB (Grenze 4 KB) |
| I-03 | 0,5 KB | – |
| I-04 | 1,0 KB | – |
| I-05 | 0,65 KB | – |
| I-06 | 0,6 KB | – |
| I-07 | 0,95 KB | 0,3 KB |

Dazu kommt `drawing.css` (0,3 KB), das sich die Zeichnungen teilen. Die CSS-Werte sind am Quelltext gemessen, ohne Kommentare und Leerraum.

## Videos

30 Videos in `.shots/ideen/20-check/videos/`, benannt wie die Galerie sie erwartet: `<nr><fassung>-<1512|390>.webm` (1a, 1b, 1c, 2a, 2b, 3a, 3b, 4a, 4b, 5a, 5b, 6a, 6b, 7a, 7b, je 1512 und 390). Nach der Nacharbeit neu aufgenommen: 1c, 2b, 4b, 5b, 7a, 7b. I-03 bei 390 zeigt, was ein Handy sieht: keine Änderung.

Galerie: Der Ideen-Build kopiert alle 30 Videos nach `dist-ideen/ideen-videos/`, aber die Seite `/ideen/` zeigt sie noch nicht (überall „video folgt“). Ursache liegt in der Galerie-Technik (`listVideos()` sucht den Ordner vom gebündelten Code aus), nicht an den Ideen. Der Fix ist bei Agent 18 angefragt und war beim Abschluss dieses Berichts noch nicht nachgeprüft.
