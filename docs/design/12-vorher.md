# Agent 12: Vorher-Material (Phase C, Schritt 1)

Stand: 2026-12-19, Branch `design/final`, HEAD `ddb3f9a`, gebautes `dist/`. Nichts geändert außer dieser Datei, nichts committet, nicht gebaut. Freier Speicher vor dem Start: 131 GB.

Alle Dateien liegen in `.shots/design/12-check/vorher/` (192 Dateien, 166 MB, davon 14 Videos mit 42 MB). Die Messwerte stehen roh in `measurements.json` im selben Ordner.

Aufnahme: Bildschirm für Bildschirm oder als Ausschnitt, nie `fullPage`. Breiten 1512 × 860, 1280 × 800, 390 × 844 (Handy: Touch, Pixeldichte 2). Das Skript für das Nachher-Material liegt in `/tmp/claude-501/design-12-shots.mjs` (siehe Ende).

Dateinamen: `M-XX-<ort>-<breite>.png/.webm`. Seitenfolgen haben eine laufende Nummer vor der Breite (`M-03-home-04-390.png`). `-reduced` = aufgenommen mit „Bewegung reduzieren“.

---

## M-01 Ein Takt (Dauer- und Kurven-Token)

Videos:

- `M-01-home-hover-1512.webm`: Starter-Button füllen, dann vier Rezeptzeilen überfahren (Name blau, Ecken, Foto, Meta).
- `M-01-home-folds-faq-1512.webm`: „Mehle“ auf und zu, dann eine FAQ-Frage auf und zu.
- `M-01-home-folds-faq-1512-reduced.webm`: dasselbe mit „Bewegung reduzieren“.
- `M-01-morphnav-1512.webm`: Menü öffnen, drei Links überfahren, Esc, runterscrollen (Menü fährt weg), hochscrollen.
- Stückliste am Handy: siehe M-09.

Token heute (`:root`): `--ease` .2,.8,.2,1; `--ease-sweep` .65,0,.35,1; `--dur` .7s; `--dur-fast` .2s; `--dur-sweep` 1s; `--dur-light` 14s; `--vf-duration` .3s. `--dur-half`, `--dur-panel`, `--vf-travel` gibt es noch nicht.

Gemessen (laufende Animationen direkt nach der Geste, `document.getAnimations()`):

| Geste | Dauer | Kurve |
|---|---|---|
| Starter-Button Füllen / Farbe | 350 ms / 200 ms | `--ease` / `ease` |
| Rezeptzeile: Name-Farbe, Ecken Deckkraft, Ecken Skalierung | 200 / 200 / 300 ms | `ease` / `ease` / `--ease` |
| Rezeptzeile: Foto Deckkraft / Foto Bewegung / Meta | 250 / 350 / 250 ms | `ease` / `--ease` / `ease` |
| Faltbereich: Überschrift / „+“ / Inhalt | 200 / 300 / 350 ms | `ease` / `--ease` / `ease` |
| FAQ: Frage / „+“ / Antwort | 200 / 300 / 350 ms | `ease` / `--ease` / `ease` |
| Menü öffnen (Breite, Höhe) | 500 ms | `--ease` |
| Menü-Link: Farbe / Einrücken | 200 / 250 ms | `ease` / `ease` |
| Menü wegfahren beim Scrollen | 400 ms (aus dem CSS) | ausgeschrieben `cubic-bezier(0.65, 0, 0.35, 1)` |
| Stückliste-Blatt und Abdunkeln (390) | 450 ms | `--ease` |

Feste Zahlen im CSS (statt Token): 0,25 s (3×), 0,3 s (2× „+“, `--vf-duration`), 0,35 s (5×), 0,4 s, 0,45 s (2×), 0,5 s. Schlüsselwort `ease` an FAQ-Antwort und Faltbereich, keine Kurve an Meta, Foto-Deckkraft, Menü-Einrücken und Ecken-Deckkraft. Unter „Bewegung reduzieren“ läuft beim Öffnen von Faltbereich und FAQ nichts (nur ein 0,01-ms-Übergang).

## M-02 Sucher-Ecken

Standbilder bei 100 ms (Animation dort angehalten) und am Ende, je 1512 und 1280:

- `M-02-home-recipe-name-hover-{100ms,end}-…`: Rezeptname „Weizenbrot“ beim Überfahren (634 × 112 px bei 1512).
- `M-02-home-recipe-row-focus-…`: Rezeptzeile mit Tastaturfokus.
- `M-02-pdf-button-hover-…`, `M-02-pdf-button-focus-…`: „PDF laden“ (162 × 62 px).
- `M-02-footer-link-focus-…`: Footer-Link „datenschutz“ (85 × 13 px).
- `M-02-toggle-focus-…`: Mehl-Umschalter (170 × 52 px).
- `M-02-menu-link-focus-…`: zweiter Menü-Link (384 × 43 px).
- 390: `M-02-pdf-button-focus-{100ms,end}-390.png` (nur Tastatur).
- Reduziert: `M-02-pdf-button-focus-reduced-1512.png`. Es läuft nichts, die Ecken stehen sofort.

Videos: `M-02-tab-recipe-1512.webm` (14 × Tab auf der Rezeptseite), `M-02-hover-recipe-names-1512.webm` (vier Namen).

Gemessen: Fokus `viewfinder-in` 300 ms `--ease`, Skalierung 1,25 → 1. Hover-Ecken: Skalierung 300 ms `--ease`, Deckkraft 200 ms `ease`. Weg der Ecken (12,5 % der Breite je Seite): Rezeptname etwa 81 px, Menü-Link etwa 50 px, „PDF laden“ etwa 23 px, Footer-Link etwa 13 px.

## M-03 Schriftskala

Seitenfolgen, ein Bildschirm pro Datei:

- `M-03-home-01…09-{1512,1280,390}.png`: Startseite ganz.
- `M-03-weizenbrot-01…05` (390: …06): Weizenbrot ganz.
- `M-03-starter-01…03` (390: …04): Starter ganz.
- `M-03-roggenmischbrot-01-…`: erster Bildschirm.
- `M-03-404-…`: 404.
- `M-03-mehl-open-01…04` (390: …05): Mehl-Blatt mit beiden Faltbereichen offen.
- `M-03-faq-open-…`: eine FAQ-Antwort offen.

Gemessen (`getComputedStyle` an allen sichtbaren Textelementen; Startseite mit allen Faltbereichen und FAQ offen). Big Shoulders Display, verschiedene Größen:

| Seite | 1512 | 390 |
|---|---|---|
| Start | 24, 30, 34, 40, 44, 56, 72, 120, 136 | 18, 22, 24, 28, 30, 34, 47,2, 52, 64 |
| Weizenbrot | 14, 16, 20, 24, 26, 30, 34, 56, 120,4 | 14, 17, 22, 26, 28, 30, 34, 64 |
| Starter | 16, 18, 24, 26, 30, 34, 56, 120,4 | 16, 18, 24, 28, 34, 64 |
| 404 | 18, 68,8 | 18, 40 |

Schibsted Grotesk (Text) bei 1512: Start 13, 17, 18, 19, 20; Weizenbrot 15, 17, 18, 19, 20. Bei 390: 13, 16, 17, 18 (Start). Zeilenhöhen im Text 1,35 / 1,40 / 1,45 / 1,50. Martian Mono 9 bis 13 px (am Handy auch 7,6 px auf Start und Starter). 1280 hat dieselben Werte wie 1512, nur die fließenden Titel sind kleiner.

## M-04 Umschalter

`M-04-br-01-weizenbrot-{1512,1280}.png`, `M-04-br-03-roggenmischbrot-…`, `M-04-br-05-sauerteig-toast-…`: erster Bildschirm. `M-04-br-02-vollkornbrot-01-390.png` und `…-plan-toggle-390.png`.

| | Mehl-Umschalter | Plan-Umschalter |
|---|---|---|
| 1512 / 1280 | 52 px hoch, 20 px, Innenabstand 6/14 | 34 px hoch, 16 px, Innenabstand 0/12 |
| 390 | 52 px, 17 px | 44 px, 17 px |

Beginn der Stückliste (Dokument-y): 1280 × 800: Weizenbrot 796, Roggenmischbrot 773, Toast 796. 1512: 829 / 807 / 829.

## M-05 Rahmen-Button

`M-05-starter-end-{1512,1280,390}.png`, `M-05-404-…`. „Zu allen Rezepten“ heute: 156 × 38 px (Handy 44 px), 18 px, Innenabstand 8/12. Zum Vergleich „PDF laden“: 62 px hoch, 30 px, Innenabstand 14/20.

## M-06 Abstand zwischen Abschnitten

Übergänge mittig im Bild: `M-06-home-{recipes-flour,flour-faq,faq-about,about-footer}-{1512,1280,390}.png`. Seitenenden: `M-06-{starter,datenschutz,weizenbrot}-end-…`.

Gemessen als sichtbarer Abstand von Tinte zu Tinte (letzter Text, letzte Linie oder Fläche des einen Blocks bis zum ersten des nächsten). Diese Zahlen sind ein paar Pixel größer als die CSS-Abstände, weil Zeilenhöhe mitzählt. Vorher und nachher wird gleich gemessen.

| Übergang | 1512 | 1280 | 390 |
|---|---|---|---|
| Start: Starter → Rezepte | 143 | 143 | 48 |
| Start: Rezepte → Mehl-Blatt | 120 | 120 | 30 |
| Start: Mehl-Blatt → FAQ | 109 | 109 | 29 |
| Start: FAQ → Über pH4 | 108 | 108 | 78 |
| Start: Über pH4 → Footer | 120 | 120 | 120 |
| Starter → Footer | 96 | 96 | 96 |
| Datenschutz → Footer | 99 | 99 | 98 |
| Weizenbrot: PDF → Footer | 106 | 107 | 36 |
| Weizenbrot: Zeitplan → PDF | 106 | 107 | 34 |

## M-08 Krumen-Vorschau und Overlay

- `M-08-crumb-preview-1512.webm` (fünf Brotnamen überstreichen), `…-1512-reduced.webm`.
- `M-08-crumb-preview-{1512,1280}.png`: Vorschau „foto folgt“ an „Pain de Campagne“.
- `M-08-crumb-overlay-390.webm` (Auge tippen, schließen, zweites Auge), `…-390-reduced.webm`, Standbild `M-08-crumb-overlay-390.png`.

Gemessen: Die Vorschau hat keinen Übergang (`transition: all` ohne Dauer). Sie steht beim ersten Bild mit Deckkraft 1. Nur die Zeile färbt sich in 200 ms (`ease`). Fotos: 3 Vorschau-Fotos im Blatt, vor dem ersten Hover ist keines geladen, danach eines (das gezeigte). Overlay 390: Dialog und `::backdrop` ohne Übergang. Abdunkeln rgba(17,17,17,0,35). Unter „Bewegung reduzieren“ hat der `::backdrop` weiter `transition: all` (die globale Regel erreicht ihn nicht).

## M-09 Stückliste am Handy

`M-09-parts-sheet-390.webm` (öffnen, schließen, öffnen und nach 200 ms Esc), `M-09-parts-sheet-390-reduced.webm`. Standbilder: `M-09-sheet-open-200ms-390.png`, `M-09-sheet-open-390.png`, `M-09-sheet-close-200ms-390.png`.

Gemessen: Öffnen und Schließen je 450 ms mit `--ease` (.2,.8,.2,1), Blatt (`transform`) und Abdunkeln (`opacity`) gleich. Esc mitten im Öffnen kehrt um (Restdauer 408 ms), danach ist der Dialog zu. Reduziert: keine laufende Animation, `::backdrop` hat `transition: none`.

## M-10 FAQ am Handy

`M-10-faq-starter-{390,1512}.png`, `M-10-faq-teig-gare-{390,1512}.png`.

Bei 390 ist die Frage 218 px breit, das Etikett 81 oder 95 px. Auch Fragen ohne Etikett bekommen nur 218 px (die Spalte bleibt reserviert). Zeilen: „Da steht Flüssigkeit auf meinem Starter. Ist der kaputt?“ 3, „Welcher Teil des Starters …“ 3, „Was ist Discard …“ 3 (ohne Etikett), „Woran erkenne ich, dass die Stockgare fertig ist?“ 3 (ohne Etikett), „Welcher Fehler ist mir am häufigsten passiert?“ 3. Alle anderen 2. Zeilenhöhe 72 oder 94 px. Bei 1512 sind alle Fragen einzeilig (1078 px breit, Zeile 76 px).

## M-11 Kopf der beiden Blätter

`M-11-about-{1512,1280,390}.png`, `M-11-mehl-sheet-head-…` (Vergleich).

| | „Über pH4“ | „Mehle“ | „Welches Mehl …“ |
|---|---|---|---|
| 1512 / 1280 | 40 px, Zeile 40 px | 72 px, Zeile 64,8 px | 72 px |
| 390 | 34 px | 34 px | 34 px |

## M-12 Mühlen-Video

`M-12-video-1512.webm`, `M-12-video-390.webm`: „Mehle“ öffnen, Video läuft, Klick bzw. Tipp, weg- und zurückscrollen. Gemessen auch bei 1280.

Heute bei allen drei Breiten: Klick oder Tipp ändert nichts (`paused` bleibt `false`, die Zeit läuft weiter). Nach dem Zurückscrollen läuft es. Kein `role`, kein `aria-pressed`, keine Steuerelemente. `tabIndex` meldet 0, aber Tab vom „Mehle“-Kopf aus erreicht das Video nicht (12 Schritte geprüft).

## M-13 Kleinste Mono-Schrift

`M-13-pill-390.png` (Menü-Pille), `M-13-schedule-legend-{1512,1280,390}.png`.

Menü-Knopf „rezepte +“: 390 9 px (Pille 84 × 36 px), Desktop 10 px. Zeitplan-Legende: 9 px bei allen Breiten. Bei 390 zwei Zeilen (36 px hoch), am Desktop eine (14 px).

## M-14 PDF-Tipp

`M-14-pdf-br-01-weizenbrot-a4.png`, `M-14-pdf-br-04-saatenbrot-nacht-1-5x-a4.png` (A4 794 × 1123, Pixeldichte 3), Ausschnitte `…-tip-zoom.png`. Vorschau auf der Rezeptseite: `M-14-recipe-pdf-preview-{1512,1280,390}.png`.

Gemessen: `.tip` in Rock Salt, `font-weight: 500`, 12 px, `font-synthesis: weight style small-caps` (der Browser fettet also künstlich). Breite 261 px, „tipp: gärkorb großzügig bemehlen“.

## M-15 „S-Fit“

`M-15-br-03-roggenmischbrot-parts-{1512,1280}.png`, `M-15-br-05-sauerteig-toast-parts-…`, am Handy das offene Blatt `…-parts-sheet-390.png`.

Gemessen (Lage von „S“ und „F“): 1280 umgebrochen bei Roggenmischbrot (1×) und Toast (2×). 390 ebenfalls umgebrochen (1× / 2×). 1512 nicht umgebrochen.

## M-16 Merkhilfe

`M-16-merkhilfe-{1512,1280,390}.png`.

Kopf „fütterung“ linksbündig, Werte rechtsbündig. Abstand Kopf-Anfang zu Wert-Anfang: 333 px bei 1512, 298 px bei 1280, 66 px bei 390. „peak nach ca.“ bricht bei 1512 in zwei Zeilen. Die Tabelle ist 812 / 759 / 350 px breit.

---

## Leistung (Ausgangswert)

Gemessen mit `PerformanceObserver` (`layout-shift`, `longtask`). „Laden“ = 3 s nach dem Aufruf. „Scrollen“ = in 200-px-Schritten alle 100 ms bis ganz unten. CLS ist die Summe aller Verschiebungen ohne vorherige Eingabe. Der Long-Task-Zähler funktioniert in diesem Aufbau, ein erzwungener 120-ms-Task wurde gezählt. Bytes = Antwortgrößen ohne Kompression (aus `dist/`). „Inline“ = `<style>`/`<script>` im HTML.

| Seite | Breite | CLS Laden | CLS Scrollen (Anzahl) | Long Tasks | CSS (+ inline) | JS (+ inline) | HTML |
|---|---|---|---|---|---|---|---|
| `/` | 1512 | 0,0019 | 0 (0) | 0 | 47,6 kB in 4 Dateien (+ 10,8 kB) | 34,2 kB in 12 Dateien (+ 0,4 kB) | 97,0 kB |
| `/` | 390 | 0 | **0,85** (42) | 0 | 47,6 kB (+ 10,8 kB) | 34,2 kB (+ 0,4 kB) | 97,0 kB |
| Weizenbrot | 1512 | 0,0276 | 0 (0) | 0 | 50,2 kB in 5 Dateien (+ 7,8 kB) | 36,6 kB in 10 Dateien (+ 0,4 kB) | 96,4 kB |
| Weizenbrot | 390 | 0 | 0 (0) | 0 | 50,2 kB (+ 7,8 kB) | 36,6 kB (+ 0,4 kB) | 96,4 kB |

Außerdem: Schriften 147 kB (Weizenbrot 390: 122 kB), Bilder Start 655 kB (1512) / 741 kB (390), Weizenbrot 364 / 336 kB. Die 0,85 am Handy kommt von der Rezeptliste, die beim Scrollen Fotos auf- und zuklappt (Q-03). Agent 8 hat auf einem anderen Scrollweg 1,33 gemessen.

---

## Skript für das Nachher-Material

`/tmp/claude-501/design-12-shots.mjs`. Es importiert `./serve-dist.mjs` und muss deshalb vor dem Lauf nach `scripts/` kopiert werden (z. B. `scripts/.tmp-design-12-shots.mjs`, danach wieder löschen):

```
PLAYWRIGHT_BROWSERS_PATH=.playwright-browsers node scripts/.tmp-design-12-shots.mjs .shots/design/12-check/nachher [M-01,M-02,…,perf]
```

Ohne zweites Argument läuft alles (etwa 15 Minuten). Mit Liste nur die genannten Maßnahmen. Es erzeugt dieselben Dateinamen und `measurements.json`, damit vorher und nachher Datei für Datei verglichen werden können.
