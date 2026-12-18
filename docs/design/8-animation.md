# Agent 8: Animation und Interaktion (Phase A, nur lesen)

Stand: 2026-12-19, Branch `design/final`, gebaute Seite aus `dist/`. Nichts im Repo geändert.
Speicher vor dem Start: 17 GB frei (`df -h .`).

Videos und Einzelbilder: `.shots/design/8-animation/` (16 Videos `.webm`, 24 Standbilder `.png`, zusammen etwa 62 MB).
Standbilder mit `…-250ms`, `-mid` usw. sind angehaltene Animationen (Web Animations API, `currentTime` gesetzt), also genau dieser Moment.

Gemessen mit Playwright (Chromium, Sandbox, ein Prozess): Layout-Shift (CLS) und Long Tasks per `PerformanceObserver`, Bildabstände per `requestAnimationFrame`, Ablauf des Wischers Bild für Bild.
Die Zahlen sind ein Anhalt; ein echtes Handy ist langsamer.

## 1. Inventar

Grundlage im Code: `src/styles/tokens.css` (Takt-Token), `focus.css`, `reveal.css`, `transition.css`, `base.css`, `src/lib/pageWipe.ts`, `morphNav.ts`, `partsSheet.ts`, `reveal.ts`, `crumbOverlay.ts`, `starterJar.ts` und die `<style>`-Blöcke der Komponenten.

Takt-Token heute: `--ease` = `cubic-bezier(.2,.8,.2,1)` (bremst aus), `--ease-sweep` = `cubic-bezier(.65,0,.35,1)` (weich rein und raus), `--dur` = 0,7 s, `--dur-sweep` = 1 s, `--dur-fast` = 0,2 s, `--dur-light` = 14 s.

„RM“ = Verhalten bei `prefers-reduced-motion: reduce`. Alle RM-Angaben sind geprüft (Video `rm-…` und Abfrage von `document.getAnimations()`: auf der Startseite läuft unter RM keine einzige Animation).

| Element | Seite | Auslöser | Dauer | Easing | Eigenschaften | RM | Video |
|---|---|---|---|---|---|---|---|
| Blauer Wischer (Seitenwechsel) | alle | Klick auf internen Link, Zurück | 420 ms rein, Halten bis Seite bereit (gemessen ~50 ms, max. 800 ms), 500 ms raus; gemessen 0,98 s (1512) und 1,0 s (390) | `--ease-sweep` | `transform` (translateX) | kein Wischer, sofortiger Wechsel | `d1512-05-wipe.webm`, `m390-13-menu-wipe.webm`, `rm-d1512-15-home-wipe.webm`; Bild `f-d1512-wipe-cover-mid.png`, `f-d1512-wipe-uncover-mid.png` |
| Fade & Sweep mit Rasterkante (Überschriften) | Start 7×, Rezept 4×, Starter 2×, Datenschutz 1× | `load` (h1) oder beim Eintritt in den Viewport (−10 % unten), einmal | 1 s | `--ease-sweep` | `transform`, `opacity` (Maske statisch, Unschärfe als statische Kopie) | nichts versteckt, sofort sichtbar | `d1512-01-home-load.webm`, `d1512-02-home-scroll-reveal.webm`, `d1280-09-recipe-load-scroll.webm`; Bilder `f-d1512-wordmark-250/500/750ms.png`, `f-d1512-recipe-hero-reveal-450ms.png` |
| Sweep nach Wischer | Zielseite | wartet unter dem Wischer (`wipe-hold`), startet mit dem Aufdecken | 1 s | `--ease-sweep` | wie oben | – | `d1512-05-wipe.webm` |
| Sucher-Ecken, Fokus | alle | `:focus-visible` | 0,3 s | `--ease` | `opacity`, `transform: scale(1.25 → 1)` | sofort da | `d1512-08-focus.webm`; Bild `f-d1512-focus-100ms.png` |
| Sucher-Ecken, Hover (`.viewfinder`) | Buttons, Rezeptnamen Start | Hover (nur `hover: hover`) | 0,3 s transform, 0,2 s opacity | `--ease` / `ease` | `opacity`, `transform` | sofort | `d1512-03-home-hover.webm` |
| Rezeptzeile Desktop: Name blau, Foto, Meta weg | Start | Hover, Fokus | Farbe 0,2 s; Foto 0,25 s opacity + 0,35 s transform; Meta 0,25 s | `ease` / `--ease` | `color`, `opacity`, `transform` (rotate −2°, translateY 8px) | sofort | `d1512-03-home-hover.webm`; Bild `f-d1512-row-hover-150ms.png`, `-end.png` |
| Rezeptzeile Handy: Mittelzeile klappt Foto auf | Start 390 | Scrollen (Zeile in der Bildmitte) | 0,35 s, opacity 0,25 s | `--ease` | `grid-template-rows`, `margin-top` (Layout), `opacity` | sofort auf/zu | `m390-11-home-load-scroll.webm`, `rm-m390-16-sheet-rows.webm`; Bilder `f-m390-rows-*.png` |
| Starter-Button „So füttere ich ihn“: Füllen von unten | Start, Starter | Hover, Fokus | 0,35 s, Farbe 0,2 s | `--ease` | `background-size` (Paint) | sofort | `d1512-03-home-hover.webm`; Bild `f-d1512-starter-fill-150ms.png` |
| MorphNav öffnen/schließen | alle | Klick „rezepte +“, Esc, außen tippen | 0,5 s | `--ease` | `width`, `height` (Layout) | sofort | `d1512-06-morphnav.webm`, `m390-13-menu-wipe.webm`; Bild `f-d1512-morph-mid.png` |
| MorphNav ausblenden beim Runterscrollen | alle | Scrollrichtung | 0,4 s | Literal `cubic-bezier(.65,0,.35,1)` (= `--ease-sweep`) | `transform` | sofort | `d1512-06-morphnav.webm` |
| MorphNav-Links | alle | Hover, Fokus | Farbe 0,2 s, Einrücken 0,25 s | `ease` | `color`, `padding-left` (Layout) | sofort | `d1512-06-morphnav.webm` |
| Stückliste als Sheet | Rezept 390 | Tipp auf Leiste, „schließen ↓“, Esc, außen tippen | 0,45 s (auf und zu), Abdunkeln 0,45 s | `--ease` | `transform`, Backdrop `opacity` | sofort (Backdrop extra abgesichert, P-09) | `m390-12-parts-sheet.webm`, `rm-m390-16-sheet-rows.webm`; Bild `f-m390-sheet-mid.png` |
| FAQ-Akkordeon „+“ | Start (alle Themen) | Klick | 0,3 s | `--ease` | `transform: rotate(45deg)` | sofort | `d1512-04-home-folds-faq.webm` |
| FAQ-Antwort | Start | Öffnen (Schließen ohne Animation) | 0,35 s | Schlüsselwort `ease` | `opacity`, `translateY(−6px)` | sofort | `d1512-04-home-folds-faq.webm` |
| Faltbereiche „Mehle“, „Welches Mehl…“ | Start | Klick | „+“ 0,3 s; Inhalt 0,35 s | `--ease` / `ease` | `transform` / `opacity` | sofort | `d1512-04-home-folds-faq.webm` |
| Krumen-Popup (Maus) | Start, Mehl-Blatt | Hover/Fokus auf Brotname | keine (sofort) | – | `display` | gleich | `d1512-04-home-folds-faq.webm`; Bild `f-d1512-flour-popup-60ms.png` |
| Krumen-Overlay (Auge, Touch) | Start 390 | Tipp aufs Auge | keine (sofort), Backdrop sofort | – | – | gleich | `m390-14-crumb-overlay.webm` |
| Menükarten-Zeilen (Mehl) | Start | Hover | 0,2 s | `ease` | `background-color` | sofort | `d1512-04-home-folds-faq.webm` |
| Umschalter Variante, Plan, Menge | Rezept | Klick | Knopf 0,2 s; Inhalt wechselt sofort (`hidden`) | `ease` | `background-color`, `color` | sofort | `d1512-07-recipe-toggles.webm` |
| Laib mit Ofentrieb (Stippling) | Start | Dauerschleife | 8 s: 0–4 % einblenden, `steps(11)` bis 50 %, halten, 92–100 % ausblenden | linear / steps | `background-position` (12 Repaints pro Runde), `opacity` | letztes Bild, statisch | `d1512-01-home-load.webm`; Bilder `f-d1512-loaf-*.png` |
| ASCII-Starterglas, Zeilen im Takt | Start, Starter | Dauerschleife, nur sichtbar und Tab aktiv | 120 Ticks × 120 ms = 14,4 s | Ticks (8 Bilder/s) | Textinhalt | statisches Bild (geprüft) | `d1512-02-home-scroll-reveal.webm`, `d1280-10-starter-page.webm`, `m390-11-home-load-scroll.webm` |
| Wanderndes Licht auf Beton | alle | Dauerschleife | 14 s hin und zurück | `ease-in-out` | `opacity` einer zweiten Betonebene (`body::before`) | aus | alle Videos (sehr langsam) |
| Mühlen-Video | Start, Faltbereich „Mehle“ | sichtbar (±200 px) | Schleife | – | Video | Poster, Tipp spielt einmal | – (im Faltbereich) |
| 404-Laib | 404 | – | keine | – | statisch | – | – |
| Alternativen Seitenwechsel (`?transition=`) | nur `/test/transitions/` | – | – | eigene Kurven | – | – | nicht im Umfang |

Messwerte:
- Laden Start und Rezept (1512 und 390): CLS 0, keine Long Tasks, kein Bild länger als 17 ms.
- Umschalter Variante, Menge, Plan (1512): CLS 0, keine Long Tasks.
- Wischer: kein Bild über 34 ms, keine Long Tasks; Seite wird bei ~490 ms getauscht, Wischer ist bei ~980 ms weg.
- Handy-Startseite, 2400 px langsam gescrollt: **CLS 1,33** (alle Verschiebungen aus `recipe-list__item`).
- Fokus nach Seitenwechsel: auf `body`, erster Tab trifft „Zum Inhalt“. Zurück stellt die Scrollposition wieder her (1311 px).
- Sheet: Esc mitten im Öffnen kehrt aus der aktuellen Position um, Fokus geht zurück auf die Leiste, Scroll-Sperre wird gelöst.

## 2. Befunde

| ID | Seite | Breite | Beleg | Was | Warum (Leitlinie) | Schwere |
|---|---|---|---|---|---|---|
| A-01 | Start | 390 | `m390-11-home-load-scroll.webm`, `f-m390-rows-a.png`, `f-m390-rows-b-120ms.png` | Beim Scrollen klappt die Zeile in der Bildmitte ihr Foto auf (~276 px) und die vorige zu. Alles darunter springt. Gemessen CLS 1,33 auf 2400 px Scrollweg. Jede Zeile ist nur ~100 px Scrollweg lang aktiv, die Liste „pumpt“ dauernd. Animiert wird `grid-template-rows`, also Layout der ganzen Seite pro Bild. | Leitlinie 1 (Küche, schnell erfassbar: Inhalt wandert unter dem Daumen weg), Leitlinie 5 (ruhig, präzise). Best Practice: keine Layoutsprünge, nur `transform`/`opacity`. Frage ist seit REPORT Frage 14 (B-021) offen, SPEC §5.5 legt das Aufklappen fest. | sollte, Valentin fragen |
| A-02 | Start | 1512, 1280, 390 | `d1512-01-home-load.webm`, `f-d1512-loaf-*.png`; `d1512-04-home-folds-faq.webm` | Laib (8 s), Starterglas (14,4 s) und Mühlen-Video laufen endlos. Wer „Bewegung reduzieren“ nicht eingestellt hat, kann sie nicht anhalten. Der Laib verschwindet dazu alle 8 s ganz (Ausblenden 92–100 %, Einblenden 0–4 %) und blinkt damit neben dem Einleitungstext. | WCAG 2.2.2 (Pausieren, Stoppen, Ausblenden: automatisch startende Bewegung über 5 s braucht einen Weg zum Anhalten; RM zählt dafür nicht). Leitlinie 5 „ruhig, nie Dekoration“, Leitlinie 6 „besondere Momente“. | sollte (Video), Valentin fragen (Laib, Glas) |
| A-03 | alle | alle | Code `tokens.css`; Inventar | Kein gemeinsamer Takt im Code. `--dur` (0,7 s, der Grundtakt aus dem Brief) wird nirgends benutzt. Es gibt 9 verschiedene Dauern (0,2 / 0,25 / 0,3 / 0,35 / 0,4 / 0,42 / 0,45 / 0,5 / 1 s), 20 davon als feste Zahl im Komponenten-CSS. | Leitlinie 5 „ein gemeinsamer Takt“. Wer später etwas ändert, trifft den Takt nur zufällig. Sichtbar ist es kaum, es ist eine Wartungs- und Konsistenzfrage. | sollte |
| A-04 | alle | alle | Code | Drei Kurven statt zwei: neben `--ease` und `--ease-sweep` laufen FAQ-Antwort und Faltbereich mit dem Schlüsselwort `ease`, alle `opacity`/`color`-Übergänge ohne Angabe ebenfalls mit `ease`. Das Ausblenden der MorphNav schreibt `--ease-sweep` als Zahl aus. | Leitlinie 5 „präzise, ein Takt“. Kleine Abweichung, aber genau die Art, die sich vermehrt. | kann |
| A-05 | Start | 1512, 1280 | `d1512-04-home-folds-faq.webm`, `f-d1512-flour-popup-60ms.png` | Das Krumen-Popup im Mehl-Blatt springt hart auf (`display`), beim Überstreichen mehrerer Namen flackert es. Das Foto an der Rezeptzeile darüber blendet dagegen weich ein (0,25 s + 0,35 s). Gleiche Geste, zwei Verhalten. | Leitlinie 8 (bewusst, Prinzip konsistent), Leitlinie 5 (Rückmeldung ruhig). | kann |
| A-06 | Start | 390 | `m390-14-crumb-overlay.webm`, `m390-12-parts-sheet.webm` | Krumen-Overlay und sein Abdunkeln erscheinen hart. Das Stückliste-Sheet auf derselben Breite gleitet 0,45 s und blendet den Hintergrund weich ab. | Leitlinie 8 (gleiche Geste „etwas legt sich über die Seite“, verschiedenes Verhalten). | kann |
| A-07 | Start, Rezept | 1512, 1280 | `d1512-08-focus.webm`, `f-d1512-row-hover-150ms.png` | Die Sucher-Ecken skalieren von 1,25 auf 1. Der Weg hängt an der Größe des Elements: an einem kleinen Link ~5 px, am Rezeptnamen (~790 px breit) ~100 px. Beim großen Namen fliegen die Ecken also von weit her, bei kleinen Links ist es ein Zucken. | Leitlinie 5 „präzise“: ein Sucher stellt scharf, er fliegt nicht. | kann |
| A-08 | Rezept | 1512, 1280, 390 | `d1512-07-recipe-toggles.webm` | Variante, Plan und Menge tauschen Stückliste, Arbeitsplan und Zeitplan sofort. Nur der Knopf wechselt die Farbe. Bei „2 laibe“ ändern sich alle Zahlen ohne Hinweis, welche Zeilen neu sind. | Leitlinie 5 „Animation gibt Rückmeldung“. Sofort ist für die Küche richtig; eine sehr kurze Rückmeldung an den geänderten Zahlen fehlt. | kann, Valentin fragen |
| A-09 | Start, Starter | alle | Code `StarterButton.astro` | Das Füllen von unten animiert `background-size` (Neuzeichnen pro Bild statt Compositor). Gemessen ohne Ruckeln; auf schwachen Handys nicht ideal. | Best Practice: nur `transform`/`opacity`. | kann |
| A-10 | alle | alle | Code `MorphNav.css` | MorphNav animiert `width`/`height` (SPEC so festgelegt) und die Links rücken per `padding-left` ein. Beides ist Layout pro Bild. Gemessen ohne Ruckeln, die Pille ist `fixed`, der Schaden bleibt klein. | Best Practice; SPEC §3 nennt width/height ausdrücklich. | kann |
| A-11 | Rezept | 390 | `m390-12-parts-sheet.webm` | Sheet schließt mit derselben Kurve und Dauer wie es öffnet (bremst am Ende, 0,45 s). Das Schließen wirkt dadurch zäh: der Nutzer will zurück zum Teig. | Leitlinie 1 (schnell), übliche Praxis: Abgang etwas kürzer und beschleunigend. | kann |
| A-12 | alle | alle | Code `base.css` | Das wandernde Licht liegt als `body::before` über die volle Seitenhöhe und wird per `opacity` animiert. Auf der Startseite ist diese Ebene sehr hoch (Handy mit Pixeldichte 2). Chrome rastert nur sichtbare Kacheln, gemessen ohne Ruckeln; auf einem echten älteren iPhone nicht geprüft. | Best Practice Performance. Nur Hinweis, keine Änderung ohne Messung am Gerät. | kann |

Offen und bewusst kein Befund: TODO(valentin)-Texte (z. B. „maße“ unter der Bemaßungslinie) sind bekannt.

## 3. Vorschläge

Ziel: ein Takt mit zwei Kurven. `--ease` für Antworten auf eine Geste (Hover, Fokus, Öffnen), `--ease-sweep` für alles, was über die Fläche wandert (Wischer, Sweep, Pille aus dem Bild). Dauern aus dem Grundtakt 0,7 s abgeleitet.

| Nr. | Zu | Was genau | Dateien | Erwartete Wirkung | Risiko |
|---|---|---|---|---|---|
| V-01 | A-03, A-04 | Dauer-Stufen als Token: `--dur-fast: .2s` (Farbe, Deckkraft, bleibt), neu `--dur-half: .35s` (halber Takt: Hover-Fotos, Füllen, FAQ, „+“, Sucher-Ecken), neu `--dur-panel: .5s` (Flächen: MorphNav, Sheet, Wischer-Aufdecken), `--dur: .7s` (Grundtakt), `--dur-sweep: 1s`. Zuordnung: 0,25 → `--dur-fast` bzw. `--dur-half`, 0,3 → `--dur-half`, 0,4 und 0,45 → `--dur-panel`. Im Kommentar in `tokens.css` die Rollen der zwei Kurven festhalten. | `src/styles/tokens.css`, `focus.css` (`--vf-duration`), `MorphNav.css`, `PartsSheet.astro`, `RecipeList.astro`, `StarterButton.astro`, `FaqItem.astro`, `HomeFoldSection.astro`, `menu-card.css` | Sichtbar fast gleich (Unterschiede ≤ 0,1 s), aber ein Takt im Code. Neue Teile treffen ihn automatisch. | gering |
| V-02 | A-04 | `ease` → `var(--ease)` bei FAQ-Antwort und Faltbereich; MorphNav-Ausblenden `cubic-bezier(.65,0,.35,1)` → `var(--ease-sweep)`; Deckkraft-Übergänge ohne Kurve bekommen `var(--ease)`. | `FaqItem.astro`, `HomeFoldSection.astro`, `MorphNav.css`, `focus.css`, `RecipeList.astro` | Gleiche Kurve überall, Antwort steht minimal früher ruhig. | gering |
| V-03 | A-02 (Video) | Mühlen-Video: Tippen/Klick hält auch ohne RM an und startet wieder (heute nur unter RM). Kein neues Bedienelement, kein neuer Text. | `src/components/OriginVideo.astro` | WCAG 2.2.2 für das Video erfüllt, ohne sichtbare Änderung. | gering |
| V-04 | A-02 (Laib, Glas) | **Valentin fragen:** Laib nach 3 Runden auf dem letzten Bild stehen lassen (`animation-iteration-count: 3`, Schlussbild ohne Ausblenden), statt endlos zu blinken. Ein erneutes Abspielen bei Hover wäre möglich. Glas: läuft nur, wenn sichtbar; reicht das, oder nach 2 Runden anhalten? | `OvenSpringLoaf.astro`, `StarterJar.astro` | Ruhigere Startseite, Laib bleibt Signatur-Moment statt Dauerschleife. | mittel (ändert eine SPEC-Festlegung) |
| V-05 | A-01 | **Valentin fragen** (offen seit REPORT Frage 14). Drei Wege: (a) so lassen; (b) Foto überlagert statt schiebt: absolut über der nächsten Zeile, nur `opacity`/`transform`, gleiche 0,35 s → CLS 0; (c) Foto nur bei Tipp auf die Zeile statt beim Scrollen. Empfehlung: (b), nah am heutigen Bild, ohne Sprünge. | `src/components/RecipeList.astro` | CLS beim Scrollen von 1,33 auf ~0, kein Layout pro Bild. | mittel (SPEC §5.5) |
| V-06 | A-05 | Krumen-Popup: statt `display` umschalten `opacity` 0 → 1 mit `--dur-fast` und `visibility`, dazu 60–80 ms Verzögerung beim Erscheinen gegen Flackern beim Überstreichen. Kein Drehen, kein Versatz (anders als das Rezeptfoto ist es ein Detail, kein Akzent). | `src/components/FlourOverview.astro` | Ruhiges Erscheinen, kein Flackern; RM über die globale Regel sofort. Beim Umsetzen prüfen, dass das Foto weiter erst beim Zeigen lädt (`visibility: hidden` kann `loading="lazy"` früher auslösen als `display: none`). | gering |
| V-07 | A-06 | Krumen-Overlay: Dialog und `::backdrop` mit `opacity` über `--dur-fast` einblenden (wie das Sheet-Abdunkeln). `::backdrop` braucht eine eigene RM-Regel, die globale Regel erreicht es nicht (siehe P-09). | `src/components/FlourOverview.astro`, `src/lib/crumbOverlay.ts` (nur falls Schließen mit Ausblenden gewünscht) | Gleiches Verhalten wie das Sheet. | gering |
| V-08 | A-07 | Sucher-Ecken: Startgröße über eine Variable `--vf-from` (Standard `scale(1.25)`), für große Ziele kleiner, z. B. `.recipe-row__name { --vf-from: scale(1.06); }`. Besser noch: statt Skalierung die Ecken mit festem Abstand einfahren lassen (`inset` von `-16px` auf `-8px`; Layout nur am Pseudo-Element, absolut positioniert, also billig). | `src/styles/focus.css`, `RecipeList.astro` | Ecken kommen überall aus gleichem Abstand: ruhiges „Scharfstellen“. | gering |
| V-09 | A-11 | Sheet schließen: `--dur-half` (0,35 s) mit beschleunigender Kurve (`cubic-bezier(.4,0,1,1)` als neues Token `--ease-exit` oder einfach `--ease-sweep`). Öffnen bleibt 0,45–0,5 s mit `--ease`. Der Fallback-Timer in `partsSheet.ts` bleibt gültig. | `src/components/PartsSheet.astro` | Sheet geht schneller aus dem Weg. | gering |
| V-10 | A-09 | Füllen von unten über `::before` mit `transform: scaleY(0 → 1)`, `transform-origin: bottom` (`::after` bleibt für die Ecken). Gleiches Bild, Compositor statt Paint. Den Drittel-Stand auf Schwarz (`--on-ink`) als `scaleY(.35)`. | `src/components/StarterButton.astro` | Gleicher Look, flüssiger auf schwachen Geräten. | gering |
| V-11 | A-10 | MorphNav-Links: Einrücken per `transform: translateX(8px)` statt `padding-left` (bei `display: block` mit `width` unverändert; Fokus-Ecken wandern mit, das ist gewollt). `width`/`height` der Pille bleibt (SPEC). | `src/components/MorphNav.css` | Kein Layout beim Überfahren der Liste. | gering |
| V-12 | A-08 | **Valentin fragen:** nach einem Wechsel von Menge/Variante die geänderten Mengen in der Stückliste einmal kurz bestätigen, z. B. 0,35 s von Blau zurück auf Tinte (nur `color`), keine Bewegung. Unter RM sofort Tinte. | `src/lib/recipeControls.ts`, `PartsList.astro` | Man sieht, dass und wo sich Zahlen geändert haben. | gering, aber neue Gestaltungsidee |

Nicht vorgeschlagen: Wischer, Sweep, Laib-Sprite, Glas-Logik, wanderndes Licht und MorphNav-Grundform bleiben, wie sie sind. Sie sind festgelegt und messen gut.

## 4. Was gut ist

- **Blauer Wischer:** nur `transform`, eine GPU-Ebene, gemessen 0,98 s ohne ein langsames Bild. Er wartet unter der Decke, bis Schrift und sichtbare Bilder da sind (höchstens 800 ms), hat einen Notausgang (6 s), spiegelt die Richtung beim Zurück und setzt bei einem zweiten Klick mitten im Wischen aus der aktuellen Position fort. Die Rasterkante ist dasselbe Punktmuster wie im Sweep: ein Motiv, zwei Orte.
- **Sweep nach dem Wischer:** Die Überschrift der neuen Seite startet erst mit dem Aufdecken (`wipe-hold`); beide laufen in dieselbe Richtung. Das ist genau „Fade and Sweep mit Rasterkante“ aus dem Brief.
- **Sweep technisch sauber:** Statt Maske, Unschärfe und Laufweite pro Bild (wie im Mockup) werden nur `transform` und `opacity` animiert. Einmal pro Element, danach fallen alle Animationsstile weg. Ein Notausgang im `<head>` hebt das Verstecken nach 4 s auf, falls das Skript nicht läuft.
- **Reduzierte Bewegung vollständig:** Unter RM läuft auf der Startseite keine einzige Animation, Überschriften sind nie versteckt, Laib zeigt das letzte Bild, Glas steht, Licht steht, Video zeigt das Poster, Wischer fehlt, Sheet und Nav sind sofort da. Der Sonderfall `::backdrop` ist abgesichert (P-09).
- **Keine Layoutsprünge beim Laden:** CLS 0 auf Start und Rezept, auf 1512 und 390. Umschalter erzeugen keinen Sprung (CLS 0).
- **Rücksicht im Hintergrund:** Glas und Video laufen nur, wenn sie sichtbar sind und der Tab aktiv ist. Scroll-Handler der Nav ist passiv und auf ein Bild pro Frame gedrosselt.
- **Hover nur, wo es Hover gibt:** alle Hover-Regeln hinter `@media (hover: hover)`, kein klebender Zustand nach dem Tippen.
- **Fokus:** Sucher-Ecken für jedes fokussierbare Element, nach dem Seitenwechsel startet Tab bei „Zum Inhalt“, Sheet und Nav geben den Fokus zurück, Zurück stellt die Scrollposition her.
- **Unterbrechbar:** Sheet lässt sich mitten im Öffnen schließen, die Nav mitten im Morph umkehren (`cancelMorph`), der Wischer übernimmt eine neue Navigation.
- **Glas im ASCII-Takt:** 8 Bilder pro Sekunde passen zum ASCII-Look; die Zeilen „gefüttert / verdoppelt / fällt“ leuchten im Takt mit. Das ist Bewegung, die erklärt (Leitlinie 5), nicht Dekoration.
