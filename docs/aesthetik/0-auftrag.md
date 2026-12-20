# Ästhetik-Runde, Auftrag von Valentin (2026-12-19, wörtlich)

Status: gestartet am 2026-12-21 nach Valentins Go, Branch design/aesthetik vom Tag sicherung-vor-aesthetik.

```text
ÄSTHETIK-RUNDE (Valentin, 2026-12-19, verbatim; start only after the build-in of the idea decisions is finished and reported)

ZIEL
Die Ideen-Runde hat vor allem neue Grafiken gebracht, die die Seite erklärbarer machen. Diese Runde geht um die Wirkung: Die Seite soll optisch noch ansprechender werden. Konkret:
- unseren Stil und unsere Bildsprache ausbauen, ergänzen oder auch ändern
- bestehende Grafiken, Animationen und Übergänge überarbeiten und optisch ansprechender machen
- neue Design-Elemente finden: Texturen, kleine Details, alles, was das Letzte aus der Seite herausholt
- Farbpaletten vergleichen
Alles darf sich ändern, auch die bisher festen Bausteine (Farben, Schriften, Beton-Hintergrund, Notizschrift, Laib, Starterglas, Seitenwechsel, Erscheinen, Buttons, Menü, Stückliste, Zeitplan, PDF). Immer mit der obersten Leitlinie und dem Ästhetik-Leitbild (docs/ideen/13-aesthetik.md) im Kopf.

SICHERHEIT
- Tag sicherung-vor-aesthetik, neuer Branch design/aesthetik davon. Nicht pushen.
- Jeder Vorschlag ist eine abschaltbare Variante wie in der Ideen-Runde: ?stil=<nr><fassung> für einzelne Vorschläge, ?thema=1 bis 3 für die Farbpaletten als ganze Seiten-Themen. Ohne Schalter ist die Seite pixelgleich wie heute, im normalen Build ist nichts davon enthalten.
- Meine Texte, Mengen, Zeiten und Temperaturen bleiben unangetastet.

AGENTEN (alle Modell fable, außer Agent 28: Modell opus)
Agent 21, Ästhetik-Direktor: schaut sich die ganze Seite an (Desktop und Handy) und schreibt docs/aesthetik/21-richtung.md: Wo wirkt die Seite heute schon stark, wo flach, wo beliebig? Welche Richtung kann die Bildsprache nehmen (Referenzen aus Architektur, Mode, Kunst, Grafik, technischer Zeichnung), und was folgt daraus für Oberflächen, Details, Bewegung, Farbe, Typografie?
Agenten 22, 23, 24, parallel, jeder mit eigener Brille, je 8 bis 12 Vorschläge, jeder in Fassungen von dezent bis radikal:
- Agent 22, Bildsprache und Details: Texturen, Oberflächen, Materialität, Linien, Kanten, kleine Details, neue Design-Elemente, Überarbeitung bestehender Grafiken (Laib, Starterglas, Zeichnungen, Zeitplan, Notizen).
- Agent 23, Bewegung: Überarbeitung aller bestehenden Animationen und Übergänge (Seitenwechsel, Erscheinen, Hover, Umschalter, Laib, Starterglas, Menü, Stückliste) plus neue, wo sie die Ästhetik heben.
- Agent 24, Farbe und Typografie: genau 3 Farbpaletten als ganze Seiten-Themen (?thema=1 bis 3), jeweils mit Begründung aus der Leitlinie, dazu Vorschläge zu Schriften und typografischen Details.
Agent 25, Kurator: liest 21 bis 24, wählt die stärksten Vorschläge aus, die zusammen ein stimmiges Gesamtbild ergeben, und teilt die Arbeit in zwei Bereiche ohne Überschneidung auf. Ergebnis: docs/aesthetik/25-auswahl.md.
Agenten 26 und 27, Umsetzer: bauen die Auswahl als abschaltbare Varianten, je ein Bereich, ein Commit pro Vorschlag und Fassung.
Agent 28, Prüfer: prüft jede Variante (mit ausgeschalteten Varianten pixelgleich, Tests grün, Build mit PDFs), nimmt Videos bei 1512 und 390 auf, höchstens 2 Nachbesserungen, sonst als "nicht gelungen" markieren und trotzdem zeigen.

GALERIE
Seite /aesthetik (nur im Dev-Modus), aufgebaut wie /ideen: oben die Richtung in drei Sätzen, dann die 3 Farbthemen, dann jeder Vorschlag mit Titel, einem Satz, Videos und Links zum Ausprobieren. Dazu docs/aesthetik/ergebnis.md mit Commit-Hashes.
Dann stoppen. Ich wähle aus.

ERGÄNZUNG (Valentin, 2026-12-19): Agent 28 (Prüfer) läuft mit Modell opus, alle anderen mit fable. Start after build-in part 2 (commits 17–26, REPORT.md section 16) is finished.
```
