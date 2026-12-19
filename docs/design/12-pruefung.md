# Agent 12: Prüfung (Phase C, Schritt 2)

Stand: 2026-12-19, Branch `design/final`, HEAD `8158f13`. Geprüft sind die Commits `238bb4d..HEAD` (M-01 bis M-16 ohne M-07 und M-12, dazu die Test-Korrekturen `055fcf4`, `8158f13` und die Doku `0974e94`, `eae92c7`). Ich habe nichts an Quellcode, Tests oder Inhalten geändert, nichts committet und nichts zurückgesetzt. Neu sind nur diese Datei und die Bilder in `.shots/design/12-check/nachher/`. Freier Speicher vor dem Start: 112 GB.

Nachher-Material: `.shots/design/12-check/nachher/`, 190 Dateien mit denselben Namen wie in `vorher/`. Es fehlen nur die Dateien zu M-12, weil die Maßnahme entfällt. Die Messwerte stehen in `measurements.json`. Das Skript hat die drei Bilder `M-05-starter-end-*` nicht erzeugt, weil es die Klasse `.button--small` gesucht hat. Diese Klasse hat M-05 mit Absicht entfernt. Ich habe die drei Bilder mit einem eigenen kleinen Skript nachgeholt. Danach habe ich beide Hilfsskripte wieder gelöscht.

Vorgehen: Für jedes Paar habe ich zuerst einen Pixelvergleich gerechnet. Die Paare mit Änderungen oder mit Risiko habe ich mir dann angesehen, bei 1512, 1280 und 390. Die Bewegung habe ich über `document.getAnimations()` gemessen (Dauer, Kurve, Verzögerung, normal und mit „Bewegung reduzieren“). Die Videos liegen im Ordner `nachher/`.

---

## Ergebnis je Maßnahme

| Nr. | Ergebnis | Vorher / Nachher | Was ich gesehen und gemessen habe |
|---|---|---|---|
| M-01 Takt-Token | **bestanden** | `M-01-*.webm` | Die neuen Token sind da: `--dur-half` .35s, `--dur-panel` .5s, dazu `--delay-intent` .07s. Jede Bewegung meldet jetzt eine der Kurven `--ease` oder `--ease-sweep`. Das Schlüsselwort `ease` kommt nicht mehr vor, nur noch in den Keyframes von Laib und Licht, wie geplant. `grep` findet in `src/components`, `src/styles` und `src/pages` keine feste Dauer mehr (Ausnahme: Laib 8s). Gemessen: Starter-Button 350/200 ms; Rezeptzeile Farbe 200, Ecken 350, Foto 200/350, Meta 200. Faltbereich und FAQ: „+“ und Inhalt 350 ms. Menü öffnen 500 ms, Menü-Link einrücken 350 ms, Menü wegfahren 350 ms mit `--ease-sweep`. Mit „Bewegung reduzieren“ läuft beim Öffnen von Faltbereich und FAQ nichts. |
| M-02 Sucher-Ecken | **bestanden** | `M-02-*-{100ms,end}-{1512,1280}.png`, `M-02-tab-recipe-1512.webm` | Kein `scale` mehr. Die Ecken laufen über `inset` in 350 ms mit `--ease` und blenden in 200 ms ein. Das gilt für Hover und Fokus gleich. Bei 100 ms stehen die Ecken jetzt an jedem Element nahe am Ziel, beim Rezeptnamen nicht mehr etwa 80 px daneben. Die Endbilder sind pixelgleich zu vorher. Im Menü kommen die Ecken nur 2 px weit herein, damit sie nicht abgeschnitten werden. Das zeigt `M-02-menu-link-focus-100ms-1512.png`, nichts wird abgeschnitten. Mit „Bewegung reduzieren“ ist das Bild pixelgleich zu vorher, die Ecken stehen sofort. |
| M-03 Schriftskala | **bestanden** | `M-03-*` (alle Seiten, drei Breiten) | **Desktop**: Display-Größen vorher z. B. 14, 16, 20, 24, 26, 30, 34, 56 (Weizenbrot) und 24 … 44 (Start). Nachher nur noch Werte der Skala: 16, 20, 24, 30, 34, 40, 56, 72, dazu die fließenden Titel. 404: 68,8 wird 72. **Text**: 13 wird 15, die Zeilenhöhe 1,50 bzw. 1,40 wird 1,45. Ausnahme ist die Variantenbeschreibung mit 15/1,50, so im Plan vorgesehen. Angesehen: Startseite, Weizenbrot, Starter, Mehl-Blatt offen und FAQ offen. Nichts überlappt, nichts bricht neu um. „Roggenmischbrot“ im Schriftfeld steht in einer Zeile. Die FAQ-Zeilen sind am Desktop 4 px niedriger („+“ 44 → 40). |
| M-04 Umschalter | **bestanden** | `M-04-br-0{1,3,5}-*-{1512,1280}.png` | Plan-Umschalter jetzt 40 px hoch, 20 px Schrift, Innenabstand 0/14 px. Das ist dasselbe Maß wie beim Mehl-Umschalter (20 px, 14 px). Die Stückliste beginnt genau wie vorher (829 / 807 / 829 bei 1512, 796 / 773 / 796 bei 1280). Am Handy unverändert: 44 px und 17 px. |
| M-05 Rahmen-Button | **bestanden** | `M-05-starter-end-*`, `M-05-404-*` | „Zu allen Rezepten“ ist auf Starter und 404 bei allen drei Breiten 257 × 62 px groß, mit 30 px Schrift und Innenabstand 14/20 px, also gleich wie „PDF laden“. Bei 390 passt er in 354 px. Auf der 404-Seite liegt er im ersten Bildschirm. `.button--small` ist weg. |
| M-06 Abschnittsabstand | **bestanden nach Nacharbeit 1** (`ca5e23f`); Runde 0: Nacharbeit nötig | `M-06-home-*`, `M-06-*-end-*` (nachher = Stand `ca5e23f`) | **Runde 1:** FAQ → „Über pH4“ ist jetzt gleich. Eigene Messung von der Unterkante der letzten Frage bis zur Kante des Blatts: Textkasten 121 / 121 / 31 px (1512 / 1280 / 390). An der Tinte, also vom Fuß der Buchstaben bis zur Blattlinie, 125 / 125 / 34 px. Zum Vergleich Rezepte → Mehl-Blatt: 120 px, im Bild etwa 121 bzw. 32 px. Die 4 bis 5 px über 120 liegen in der Unterlänge der Schriftzeile und sind innerhalb der Streuung der anderen Übergänge (Mehl-Blatt → FAQ im Bild etwa 123 px). Das Skript aus `12-vorher.md` misst jetzt 116 / 116 / 28. Es nimmt das „+“ als unterste Tinte, dessen Kasten (Zeilenhöhe 1) tiefer reicht als der Text. Alle anderen Abstände auf Start, Starter, Datenschutz und Weizenbrot sind pixelgleich zu Runde 0. Am Handy fällt `padding-top` an `.home-about` weg, der Abstand gehört jetzt zur FAQ wie am Desktop. Im Bild sauber. **Runde 0:** Im CSS stimmt alles: `--section-gap` 120/30, `--page-end-gap` 120/48. Seitenenden gemessen von Tinte zu Tinte: Starter 96 → 120 (Handy 96 → 48), Datenschutz 99 → 123 (98 → 50), Weizenbrot am Handy 36 → 48. Sichtbar ist aber ein Übergang nicht gleich: **FAQ → Über pH4** misst 132 px (1512 und 1280) und 42 px (390). Die anderen Übergänge messen 120 und 30 px. Vorher waren es 108 und 78 px. Im Bild sind es von der letzten Frage „Was brauche ich am Anfang?“ bis zur Kante des Blatts etwa 138 px (Handy etwa 47 px). Rezepte → Mehl-Blatt sind es 121 px. Der Grund: Die letzte FAQ-Zeile hat unten noch ihren Innenabstand (16 px am Desktop, 14 px am Handy). Darunter liegt keine Linie, die den Abstand abschließt. Der Abstand ist also zu groß, nur in die andere Richtung als vorher. Das Ziel „stimmt dann auf den Pixel“ ist damit nicht erreicht. |
| M-08 Krumen-Vorschau und Overlay | **bestanden** | `M-08-crumb-preview-{1512,1280}.png/.webm`, `M-08-crumb-overlay-390.*` (+ `-reduced`) | Die Vorschau blendet über `opacity` ein: 200 ms mit `--ease` und 70 ms Verzögerung. Beim Verlassen ist sie sofort weg. Die Fotos laden weiter erst beim Zeigen: vor dem ersten Hover 0 von 3 geladen, danach 1. Das Overlay am Handy und der `::backdrop` blenden in 200 ms ein. Mit „Bewegung reduzieren“ läuft am Overlay und am `::backdrop` nichts. |
| M-09 Stückliste am Handy | **bestanden** | `M-09-parts-sheet-390*.webm`, `M-09-sheet-*-390.png` | Öffnen dauert 500 ms mit `--ease`, Schließen 350 ms mit `--ease-sweep`. Das gilt für Blatt und Abdunkeln gleich. Esc mitten im Öffnen kehrt aus der aktuellen Lage um (Rest 309 ms), danach ist der Dialog zu. Mit „Bewegung reduzieren“ läuft nichts, der `::backdrop` hat `transition: none`. |
| M-10 FAQ am Handy | **bestanden** | `M-10-faq-{starter,teig-gare}-{390,1512}.png` | Das Etikett steht über der Frage, links. Die Frage ist jetzt 324 px breit statt 218 px. Sie bricht eine Zeile weniger um (3 → 2, 2 → 1). Fragen ohne Etikett reservieren keinen Platz (Zeile 72 px). Nebenwirkung: Zeilen mit Etikett sind höher (82 bis 102 px statt 72 bis 94 px), die Liste „Teig & Gare“ wird insgesamt etwa 76 px länger. Das ist die Folge der geplanten Lösung und kein Fehler. Am Desktop bleibt das Raster gleich. |
| M-11 Kopf „Über pH4“ | **bestanden** | `M-11-about-*`, `M-11-mehl-sheet-head-*` | „Über pH4“ 72 px, Zeilenhöhe 64,8 px, genau wie „Mehle“. Text und Foto rutschen etwa 40 px tiefer. Am Handy unverändert: 34 px. |
| M-13 Mono 10 px | **bestanden** | `M-13-pill-390.png`, `M-13-schedule-legend-*` | Menü-Knopf am Handy 9 → 10 px, die Pille ist 84 → 90 px breit. Die Zeitplan-Legende hat bei allen Breiten 10 px. Am Desktop bleibt sie einzeilig. Bei 390 hat sie zwei Zeilen wie vorher (36 → 38 px hoch). |
| M-14 PDF-Tipp | **bestanden** | `M-14-*` | `font-weight` 500 → 400 ist gesetzt, die Breite bleibt 261 px. Alle 120 PDFs passen auf A4, kein „does not fit“. **Hinweis**: Die Bilder vorher und nachher sind pixelgleich. Chromium fettet eine Schrift erst ab 600 künstlich, bei 500 also gar nicht. Die Annahme im Plan („die Buchstaben laufen zu“) stimmte deshalb nicht. Die Änderung ist richtig, aber man sieht sie nicht. |
| M-15 „S-Fit“ | **bestanden** | `M-15-*` | Kein Umbruch mehr bei „S-Fit“: 1280 vorher 1× bzw. 2× umgebrochen, jetzt 0×. 390 ebenso. 1512 wie vorher. Zwischen „S-“ und „Fit“ steht ein Wort-Verbinder (U+2060), sichtbar ändert sich am Text nichts. |
| M-16 Merkhilfe | **bestanden** | `M-16-merkhilfe-*` | „fütterung“ steht jetzt rechtsbündig über „1:1:1“. Bei 1512 waren Kopf und Wert vorher etwa 333 px auseinander, jetzt enden beide an derselben Kante. „peak nach ca.“ hat bei allen Breiten eine Zeile. Bei 390 passen die drei Spalten in 350 px. „nachmittags backen“ und „nächster Morgen“ brechen am Handy um, das war vorher schon so. |
| M-07 | entfällt | – | Siehe Wächter. |
| M-12 | entfällt | – | Siehe Wächter. |

### Nacharbeit M-06 (konkret, Runde 0, erledigt mit `ca5e23f`)

- **Datei:** `src/components/HomeLessons.astro` (`.home-lessons`, Desktop) und `src/pages/index.astro` (`.home-about`, Handy-Regel `padding-top: var(--section-gap)`).
- **Erwartet:** Von der letzten FAQ-Frage bis zur Kante des „Über pH4“-Blatts ist sichtbar derselbe Abstand wie zwischen Rezeptliste und Mehl-Blatt: 120 px am Desktop, 30 px am Handy. Mit dem Messverfahren aus `12-vorher.md` heißt das 120 bzw. 30, nicht 132 bzw. 42.
- **Tatsächlich:** 132 / 42 (im Bild etwa 138 / 47). Der Grund ist der untere Innenabstand der letzten `.faq-item__summary` (16 px, Handy 14 px).
- **Vorschlag:** Den Innenabstand der letzten Zeile vom Abschnittsabstand abziehen, z. B. `padding-bottom: calc(var(--section-gap) - 16px)` am Desktop und `padding-top: calc(var(--section-gap) - 14px)` für `.home-about` am Handy. Oder den Wert als eigenes Token führen. Die Tippfläche der Zeile bleibt dabei unverändert. Danach `round12` und `design.spec.ts` laufen lassen.

### Abweichungen des Umsetzers (progress.md), meine Einschätzung

| Abweichung | Einschätzung |
|---|---|
| M-02: im Menü nur 2 px Weg statt 8 px, volle Breite am Handy wie bisher | annehmbar. Sonst würden die Ecken abgeschnitten (Risiko aus dem Plan), im Bild sauber. |
| M-03: Handy-Menü-Links sind 30 px, nicht 18 px; die 18 px sind der Schablonen-Schriftzug, unverändert | annehmbar. Der Plan hatte sich hier geirrt. |
| M-03: Größen fürs Handy, die der Plan nicht nennt, bleiben (17, 22, 26, 28) | annehmbar, das ist die vorsichtigste Wahl. Offen bleibt, dass das Handy damit noch keine reine Skala hat. Valentin kann das später entscheiden. |
| M-03: Zeilenhöhe der Einleitung 1,4 → 1,45, Vergleichsbild `home-mobile` erneuert | annehmbar. Bei 390 rutscht dadurch der blaue Maßstrich „Länge × Breite“ unter dem Laib ein paar Pixel tiefer an den unteren Bildschirmrand. Schon vorher war nur der Strich zu sehen, nicht die Beschriftung. Kein Fehler. |
| M-03: 404-Titel `clamp(40px, 6vw, 72px)` ohne `8vh` | annehmbar. Bei 1280 × 800 jetzt 72 statt 64 px, Button und Footer bleiben im ersten Bildschirm. |
| M-05: Handy quer, 12 px statt 20 px unter dem 404-Text | annehmbar (B-064, Button bleibt im ersten Bildschirm). |
| M-06: Rezeptseite nur das Seitenende | annehmbar, so im Plan vorgesehen. |
| M-08: Vorschau ohne Ausblenden | annehmbar. Der Plan verlangt nur beim Erscheinen eine Verzögerung, so gibt es kein Überlappen. |
| M-16: Regel in `PartsList.astro` statt `starter.astro` | annehmbar. Die Tabelle wird dort gebaut, die Regel gilt nur für Spalten ab der dritten. |

---

## Leistung

Gemessen wie beim Ausgangswert (`PerformanceObserver`, Laden 3 s, Scrollen in 200-px-Schritten). Die Bytes sind ohne Kompression gezählt, aus `dist/`.

| Seite | Breite | CLS Laden | CLS Scrollen (Anzahl) | Long Tasks | CSS | JS | HTML |
|---|---|---|---|---|---|---|---|
| `/` | 1512 | 0,0019 → 0,0019 | 0 → 0 | 0 → 0 | 47,6 → 50,0 kB (**+2,4 kB, +5,0 %**) | 34,2 → 34,2 kB (±0) | 97,0 → 97,0 kB (+73 B) |
| `/` | 390 | 0 → 0 | 0,85 (42) → 0,68 (35) | 0 → 0 | wie oben | ±0 | wie oben |
| Weizenbrot | 1512 | 0,0276 → 0,0276 | 0 → 0 | 0 → 0 | 50,2 → 51,4 kB (**+1,2 kB, +2,4 %**) | 36,6 → 36,6 kB (±0) | 96,4 → 96,3 kB (−53 B) |
| Weizenbrot | 390 | 0 → 0 | 0 → 0 | 0 → 0 | wie oben | ±0 | wie oben |

Bewertung: **nicht merklich langsamer.** Es gibt keine neuen Long Tasks und kein CLS ist schlechter geworden. JavaScript ist unverändert, CSS wächst um 1,2 bis 2,4 kB (Token und die neuen Regeln). Die 0,68 am Handy beim Scrollen kommen weiter von der Rezeptliste (Q-03). Die Zahl schwankt je nach Scrollweg und ist keine Folge dieser Runde.

---

## Prüfschritte (Gates) und Suite

| Prüfung | Ergebnis |
|---|---|
| `npm run build` | grün, „Complete!“, keine Zeile mit „does not fit“, „failed“, „error“ oder „warn“; 120 PDFs in `dist/pdf/` |
| `npm run check` | 148 Dateien, 0 Fehler, 0 Warnungen, 0 Hinweise |
| `npx prettier --check .` | alle Dateien sauber |
| `npm run test:content` | grün (Exit 0). Die Fehler im Log stammen von den absichtlich kaputten Test-Inhalten und sind dort als „PASS“ markiert. |
| Volle Playwright-Suite | **3151 bestanden, 0 fehlgeschlagen, 0 flaky, 941 übersprungen** (7,3 min). Nichts musste einzeln wiederholt werden. |
| Runde 1 (nach `ca5e23f`): Build, check, prettier, test:content | alle grün (Build „Complete!“, 120 PDFs, kein „does not fit“, check 0/0/0) |
| Runde 1: volle Playwright-Suite | **3151 bestanden, 0 fehlgeschlagen, 0 flaky, 941 übersprungen** (7,2 min) |

## Wächter

- `git diff 238bb4d..HEAD -- src/content/ content/` ist **leer**. Kein Text, keine Menge, keine Zeit und keine Temperatur von Valentin wurde geändert.
- Mühlen-Video (M-12 entfällt): `src/components/OriginVideo.astro` ist **unverändert**, kein Commit seit `238bb4d`.
- Handgeschriebenes „foto folgt“ (M-07 entfällt): `PhotoPlaceholder.astro`, `base.css` (`.photo-pending-tag`), `HomeSheet.astro`, `crumbOverlay.ts` und `photos.ts` sind **unverändert**. In `FlourOverview.astro` hat sich nur die Einblendung geändert (M-08), nicht die Beschriftung. In `DetailPhoto.astro` hat nur die Schildgröße „detail“ ein Token bekommen (16 px wie vorher). In den Bildern steht „foto folgt“ weiter in Handschrift (`M-04-br-03-roggenmischbrot-1280.png`, `M-08-crumb-overlay-390.png`).

## Zusammenfassung

Alle 14 umgesetzten Maßnahmen sind bestanden. M-06 hat eine Nacharbeit gebraucht (`ca5e23f`). In Runde 0 war der Abstand FAQ → „Über pH4“ zu groß (Desktop 132 statt 120, Handy 42 statt 30). Jetzt liegt die Frage 121 bzw. 31 px über dem Blatt. Bei M-14 ist der Code richtig, aber man sieht keinen Unterschied, weil Chromium bei 500 nicht künstlich fettet. Die Leistung ist gleich geblieben, CSS ist um 1,2 bis 2,4 kB gewachsen, JS gar nicht. Alle Prüfungen und die volle Suite sind grün.
