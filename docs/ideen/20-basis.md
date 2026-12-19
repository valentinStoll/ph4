# 20 – Pixel-Basis der heutigen Seite (Ideenrunde, Schritt 0)

Stand: 2026-12-19, `dist/` wie beim Tag `sicherung-vor-ideen` (nicht neu gebaut).

## Was aufgenommen wurde

- Seiten: `/`, `/starter/`, `/datenschutz/`, `/404.html`, alle 7 Rezepte (Standardvariante), je eine `?variante=` pro Rezept mit Varianten (BR-01 `mild`, BR-02 `herzhaft-weizen`, BR-03 `herzhaft`, BR-05 `dinkelvollkorn`), die 7 Druckseiten `/pdf/<slug>/`.
- Breiten: 1512×860, 1280×800, 390×844 (Telefon: isMobile, hasTouch, dsf 2).
- Zusätzlich: Menü offen (Startseite und BR-01, alle drei Breiten), Stückliste offen auf dem Telefon (BR-01), die 7 Druckseiten in A4 (794×1123) im Druckmodus, so wie `build-pdfs` sie rendert.
- Aufnahme Bildschirm für Bildschirm statt Ganzseite: scrollen auf y = k · Fensterhöhe, je ein Bild. Name `<seite>-<breite>-<k>.png`.
- Ergebnis: 270 Bilder in `.shots/ideen/20-check/basis/run1/shots/` (Kontrolllauf in `run2/`). Dazu `shots.json` (Scrollpositionen), `console.json` (Fehler pro Seite), `dist-manifest.json` (alle Dateien mit Größe und sha256).

## Determinismus

- Einstellungen: reduzierte Bewegung, feste Uhrzeit (`page.clock.setFixedTime`), Schriften und Netzwerk abgewartet, Bilder vorab geladen und dekodiert, Videos pausiert, laufende Animationen beendet, ein eigener Browser pro Seite und Breite (kein Zustand wandert mit). Nichts ausgeblendet, nichts maskiert.
- Zwei komplette Läufe hintereinander: alle 270 Bilder sind byte-identisch. Keine unruhigen Stellen gefunden, also keine Masken nötig.
- Das Herkunftsvideo auf der Startseite zeigt unter reduzierter Bewegung immer das Posterbild und ist damit stabil.

## Konsolenfehler

0 auf allen Seiten und Breiten (Konsole, Seitenfehler, fehlgeschlagene Anfragen, HTTP-Antworten ab 400).

## Dateiliste von dist/

491 Dateien, 54,1 MB:

| Ordner | Dateien | Größe |
| --- | ---: | ---: |
| `pdf/` | 248 | 26,9 MB |
| `_astro/` | 175 | 10,2 MB |
| `og/` | 19 | 6,9 MB |
| `assets/` | 12 | 4,4 MB |
| `media/` | 2 | 3,4 MB |
| `photos/` | 5 | 0,9 MB |
| `rezepte/` | 7 | 0,6 MB |
| Wurzel | 9 | 0,4 MB |
| `test/` | 12 | 0,2 MB |
| `starter/`, `datenschutz/` | 2 | < 0,1 MB |

## Wiederholen

1. `/tmp/claude-501/ideen-20-baseline.mjs` und `/tmp/claude-501/ideen-20-compare.mjs` nach `scripts/` kopieren (das erste importiert `./serve-dist.mjs`).
2. `PLAYWRIGHT_BROWSERS_PATH=.playwright-browsers node scripts/<baseline>.mjs <ausgabeordner> [wurzel, Standard dist]` (Dauer etwa 6 Minuten).
3. `node scripts/<compare>.mjs .shots/ideen/20-check/basis/run1 <ausgabeordner> [--diff=<ordner>] [--pixels-only]`. Zeigt pro Bild die Zahl abweichender Pixel, dazu Unterschiede in der Dateiliste und bei den Konsolenfehlern. Endet bei jeder Abweichung mit Code 1.
