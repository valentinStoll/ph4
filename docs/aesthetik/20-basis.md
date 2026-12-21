# 20 – Pixel-Basis der heutigen Seite (Ästhetik-Runde, Agent 20)

Stand: 2026-12-21, Commit 87012cc (Schalter-Technik eingebaut). `dist/` ist in HTML, CSS, JS, Bildern, Vorschaubildern und Icons byte-gleich mit dem Build von d166b68 (Tag `sicherung-vor-aesthetik`); nur die 150 PDFs unterscheiden sich, weil jedes PDF sein Erstelldatum trägt.

## Was aufgenommen wurde

- Seiten am Bildschirm, je in 1512×860, 1280×800 und 390×844 (Telefon: isMobile, hasTouch, dsf 2):
  - `/`, `/starter/`, `/datenschutz/`, `/404.html`;
  - alle 7 Rezepte ohne Parameter;
  - jede `?variante=` der Rezepte mit mehr als einer Variante: BR-01 `malzig`, `mild`, `herzhaft`; BR-02 `standard`, `herzhaft-weizen`, `mild-weizen-dinkel`, `mild-weizen`; BR-03 `mild`, `herzhaft`; BR-05 `standard`, `dinkelvollkorn`, `weizenvollkorn` (12 Seiten);
  - die 7 Standard-Druckseiten `/pdf/<slug>/`.
- Zustände: Menü offen (Startseite und BR-01, alle drei Breiten), Stückliste offen auf dem Telefon (BR-01).
- Druck: alle 150 Druckseiten unter `/pdf/<name>/` (eine pro PDF, alle Varianten, Pläne und Mengen) in A4 (794×1123) im Druckmodus, so wie `scripts/build-pdfs.mjs` sie rendert.
- Aufnahme Bildschirm für Bildschirm statt Ganzseite: scrollen auf y = k · Fensterhöhe, je ein Bild. Name `<seite>-<breite>-<k>.png`, Druckseiten `print-<name>-a4-<k>.png`.
- Ergebnis: 247 Aufnahmen (30 Seiten × 3 Breiten, 6 Menü, 1 Stückliste, 150 Druckseiten), 620 Bilder in `.shots/aesthetik/20-basis/run1/shots/` (Kontrolllauf in `run2/`). Dazu `shots.json` (Scrollpositionen), `console.json` (Fehler pro Aufnahme), `dist-manifest.json` (alle Dateien mit Größe und sha256). Der Ordner ist git-ignoriert.

## Determinismus

- Reduzierte Bewegung, feste Uhrzeit (`page.clock.setFixedTime`, 2026-12-21 10:00 Berlin), Sprache `de-DE`, Zeitzone Europe/Berlin.
- Schriften und Netzwerk abgewartet, Bilder einmal durchgescrollt, geladen und dekodiert, Videos auf Bild 0 pausiert, laufende Animationen beendet.
- Ein eigener Browser pro Aufnahme (Seite × Breite), kein Zustand wandert mit. Nichts ausgeblendet, nichts maskiert.
- Das Bedienfeld des Ästhetik-Builds wird vor dem ersten Skript über `sessionStorage` (`ph4-aesthetik-panel` = `aus`) ausgeblendet, ohne URL-Parameter. Auf `dist/` tut dieser Schlüssel nichts.
- Zwei komplette Läufe hintereinander (`run1`, `run2`): alle 620 Bilder pixelgleich, Dateiliste und Konsolenfehler gleich. Masken sind nicht nötig.
- Eine Stelle ist unter Last unruhig: der um 3° gedrehte Anhänger (Objektkarte). Ein erster Lauf, der gleichzeitig mit der vollen Playwright-Suite lief (`run0-unter-last`), wich in 6 Bildern ab (Starter 1512 und 1280, BR-04 1280, BR-01 `malzig` 1280, BR-01 `herzhaft` 390, BR-03 `herzhaft` 390), jedes Mal nur an der Kante des Anhängers, 680 bis 1304 Pixel. Ohne Last waren drei Läufe gleich. Deshalb: die Basis nie neben einem anderen Browser-Lauf aufnehmen. Weicht ein Bild nur an dieser Kante ab, den Lauf ohne Last wiederholen, bevor es als Abweichung gilt.

## Konsolenfehler

0 auf allen 247 Aufnahmen (Konsole, Seitenfehler, fehlgeschlagene Anfragen, HTTP-Antworten ab 400).

## Gegenprobe: Ästhetik-Build ohne Schalter

Ein dritter Lauf gegen `dist-aesthetik/` (gleicher Stand, kein `?stil=`, kein `?thema=`): alle 620 Bilder pixelgleich mit `run1`. Das Bedienfeld war über `sessionStorage` ausgeblendet. Die Dateiliste unterscheidet sich erwartungsgemäß (706 statt 703 Dateien: Galerie und Varianten-Code).

## Wiederholen (Agent 28)

In der eigenen Arbeitskopie, nach `npm run build` und `npm run build:aesthetik`:

1. Pixel-Lauf gegen den Ästhetik-Build ohne Schalter:
   `PLAYWRIGHT_BROWSERS_PATH=.playwright-browsers node scripts/aesthetik-baseline.mjs <ausgabeordner> dist-aesthetik`
   Dauer: etwa 15 Minuten. `--only=<regex>` nimmt nur Aufnahmen, deren Name passt (z. B. `--only='^(home|starter)$'`).
2. Vergleich mit der Basis:
   `node scripts/aesthetik-compare.mjs .shots/aesthetik/20-basis/run1 <ausgabeordner> --pixels-only --diff=<ordner>`
   Zeigt pro Bild die Zahl abweichender Pixel mit dem Rechteck, in dem sie liegen, und schreibt mit `--diff` ein rot-auf-grau Bild pro Abweichung. Endet bei jeder Abweichung mit Code 1. `--pixels-only`, weil `dist-aesthetik/` absichtlich andere Dateien hat (Galerie, Varianten-Code).
3. Gegen einen neuen normalen Build (`dist`) ohne `--pixels-only` vergleicht das Skript zusätzlich Dateiliste und Konsolenfehler; dann erscheinen die 150 PDFs als „changed“ (Erstelldatum), alles andere muss gleich sein.
4. Ändert sich die Seite absichtlich (nicht durch eine Variante), ist die Basis veraltet: neu aufnehmen, zweimal, und hier eintragen.
