# Agent 10: Design-Plan (Phase B, Design-Lead)

Stand: 2026-12-19, Branch `design/final`, gebauter Stand in `dist/`. Nichts geändert außer dieser Datei, nichts committet, nicht gebaut. Freier Speicher vor dem Start: 130 GB.

Grundlage: `docs/DESIGN-BRIEF.md`, `0-ablauf.md`, `7-arbeitsplaene.md`, `8-animation.md`, `9-design.md`, dazu CLAUDE.md, SPEC, progress, REPORT (Runde 12) und `docs/review/5-ergebnis.md`.

Selbst angesehen (eigene Screenshots in `.shots/design/10-plan/`, ein Bildschirm pro Datei, 93 Dateien):

- 1512 × 860: Startseite ganz (9 Bildschirme), Starter ganz, Weizenbrot ganz, alle anderen Rezepte und Datenschutz die ersten zwei Bildschirme. Dateien `d1512_<seite>_<nr>.png`.
- 1280 × 800: Start, Starter, Weizenbrot, Roggenmischbrot, Toast, Datenschutz, je die ersten drei Bildschirme. Dateien `d1280_…`.
- 390 × 844: Startseite ganz, Starter ganz, Weizenbrot ganz, Toast, Focaccia, Datenschutz. Dateien `m390_….jpg`.
- Zustände: Mehl-Blatt aufgeklappt (1512 und 390), Menü offen, Vollkornbrot mit `?menge=2`, Stückliste als Blatt am Handy. Dateien `…_state_…`.
- Druckseiten: Saatenbrot Über Nacht 1,5×, Toast, Ciabatta (`a4_….png`). Link-Vorschauen Starter und Toast (`og_….png`).
- Bewegung habe ich nicht neu gefilmt. Dafür gelten die Videos und Messwerte von Agent 8 (`.shots/design/8-animation/`).

Nicht geklappt: Das Bild einer geöffneten FAQ-Antwort (mein Skript fand die Frage nicht). Dafür habe ich `d1512-faq-open.png` von Agent 9 benutzt.

---

## 1. Konzept

pH4 ist ein Bauplan, an dem jemand gearbeitet hat. Der Plan ist kühl und genau: Raster, große Schrift, Mono-Zahlen, 2 px Tinte. Die Person ist warm und selten: Bleistift am Rand, nur dort, wo eine Erfahrung weiterhilft. Die Seite ist am stärksten, wo beide Ebenen sauber getrennt sind. Das ist die Rezeptseite, und sie bleibt, wie sie ist.

Die Seite braucht deshalb keine neuen Ideen. Sie braucht mehr Strenge im Plan, damit die Handschrift mehr Gewicht bekommt. Drei Dinge verwässern den Plan heute:

1. **Der Plan ist nicht überall gleich genau.** 15 Schriftgrößen statt einer Skala, zwei Umschalter in zwei Maßen, drei Button-Größen, Abstände 30/34/36. Ein Bauplan hat Normgrößen.
2. **Die Handschrift spricht an einer Stelle, wo niemand spricht.** „foto folgt“ ist ein technischer Hinweis, keine Erfahrung von Valentin.
3. **Die Bewegung hat keinen gemeinsamen Takt.** Neun Dauern, drei Kurven. Die Sucher-Ecken fliegen bei großen Elementen von weit her, statt scharfzustellen. Manche Überlagerungen kommen weich, andere springen.

Die Maßnahmen unten ziehen diese drei Punkte gerade. Alles, was den Aufbau einer Seite ändert oder eine Entscheidung von Valentin berührt, steht unter „Valentin fragen“.

Leitplanken für alle Maßnahmen:

- Im Kopf der Rezeptseite (Titel, Foto, Mehl-Umschalter, Variantenbeschreibung, Notiz) ändert sich keine Höhe. Beim Roggenmischbrot beginnt die Stückliste bei 1280 × 800 bei 773 px, beim Weizenbrot bei 798 px. Es gibt dort keinen Spielraum (`tests/above-the-fold.spec.ts`).
- Im PDF ändert sich keine Größe und kein Abstand. Auf drei Saatenbrot-Blättern sind nur 4 px frei (F-40).
- Keine neue Schrift, keine neue Farbe, kein neuer Text. Jede Bewegung ist unter `prefers-reduced-motion` aus.
- Wo ein Test einen festen Wert prüft, der sich hier bewusst ändert, wird der Test mit Kommentar angepasst (Nummer der Maßnahme nennen). Vergleichsbilder nur nach Ansicht des Unterschieds erneuern.

---

## 2. Maßnahmen

Reihenfolge = Priorität. M-01 kommt vor M-02, M-08 und M-09 (sie nutzen die Takt-Token). M-03 kommt vor M-04, M-05 und M-11 (sie nutzen die Schrift-Token). Jede Maßnahme ist ein Commit.

Kürzel für Quellen: „8/“ = `8-animation.md`, „9/“ = `9-design.md`. Leitlinien = Nummern aus dem Design-Brief.

### M-01 Ein Takt: Dauer-Stufen und zwei Kurven als Token

- **Ziel:** Jede Bewegung nimmt ihre Dauer und ihre Kurve aus `tokens.css`. Heute stehen 20 Dauern als feste Zahl im CSS, `--dur` (0,7 s) wird nirgends benutzt.
- **Stellen:** `src/styles/tokens.css`, `focus.css`, `menu-card.css`, `MorphNav.css`, `PartsSheet.astro`, `RecipeList.astro`, `StarterButton.astro`, `FaqItem.astro`, `HomeFoldSection.astro`, `RecipeToggles.astro`, `PlanToggle.astro`.
- **Zielzustand:**
  - Dauern: `--dur-fast: 0.2s` (Farbe, Deckkraft), neu `--dur-half: 0.35s` (halber Grundtakt: Hover-Foto, Füllen, „+“, FAQ-Antwort, Sucher-Ecken, Pille aus dem Bild), neu `--dur-panel: 0.5s` (Flächen: Menü, Blatt öffnen), `--dur: 0.7s` (Grundtakt, bleibt als Bezug), `--dur-sweep: 1s`.
  - Zuordnung: 0,25 s Deckkraft → `--dur-fast`. 0,25 s Einrücken, 0,3 s und 0,4 s → `--dur-half`. 0,45 s → `--dur-panel`. 0,35 s und 0,5 s bleiben, nur als Token.
  - Kurven: genau zwei. `--ease` (`cubic-bezier(.2,.8,.2,1)`) für jede Antwort auf eine Geste. `--ease-sweep` (`cubic-bezier(.65,0,.35,1)`) für alles, was über die Fläche wandert oder sie verlässt. Das Schlüsselwort `ease` (FAQ-Antwort, Faltbereich) wird `var(--ease)`. Übergänge ohne Kurve bekommen `var(--ease)`. Die ausgeschriebene Zahl in `MorphNav.css` Zeile 33 wird `var(--ease-sweep)`.
  - Kommentar in `tokens.css`: Rolle jeder Stufe und jeder Kurve in je einer Zeile.
  - Wischer (420 ms + 500 ms), Sweep (1 s), Laib (8 s), Glas (120 ms pro Schritt) und Licht (14 s) bleiben unverändert.
- **Wirkung:** Sichtbar fast nichts (Unterschiede höchstens 0,1 s). Aber jede spätere Änderung trifft den Takt von selbst.
- **Begründung:** Leitlinie 5 („ein gemeinsamer Takt“), Leitlinie 8 (Prinzip statt Einzelwerte). Material Motion: wenige feste Dauer-Stufen, getrennte Kurven für Antwort und Weg.
- **Quellen:** 8/A-03, 8/A-04, 8/V-01, 8/V-02.
- **Risiko:** gering. Der Fallback-Timer in `partsSheet.ts` und der Wert in `RecipeList.astro` Zeile 95 („0.35s plus a margin“) müssen zu den neuen Dauern passen.
- **Prüfen:** `grep` findet in `src/components` und `src/styles` keine Dauer und keine Kurve mehr als feste Zahl (außer in den Keyframes von Laib und Licht). Videos wie bei Agent 8: `d1512-03-home-hover`, `d1512-04-home-folds-faq`, `d1512-06-morphnav`, `m390-12-parts-sheet`, einmal mit „Bewegung reduzieren“. Tests `morphnav`, `parts-sheet`, `faq-accordion`, `focus`, `reveal`.
- **Sichtbar:** 1512, 1280, 390 (jeweils kaum).

### M-02 Sucher-Ecken stellen scharf statt zu fliegen

- **Ziel:** Die Ecken kommen an jedem Element aus demselben kurzen Abstand. Heute skalieren sie von 1,25 auf 1. Am Rezeptnamen (790 px breit) sind das etwa 100 px Weg, an einem kleinen Link 5 px.
- **Stellen:** `src/styles/focus.css` (Keyframe `viewfinder-in`, `.viewfinder::after`), `tokens.css` falls `--vf-duration` dort steht.
- **Zielzustand:**
  - Neue Variable `--vf-travel: 8px`.
  - Start: `inset: calc(-1 * (var(--vf-offset) + var(--vf-travel)))`, `opacity: 0`. Ende: `inset: calc(-1 * var(--vf-offset))`, `opacity: 1`. Kein `scale` mehr.
  - Dauer `--dur-half` (0,35 s) mit `--ease`, Deckkraft `--dur-fast`.
  - Gilt gleich für Fokus (Keyframe) und Hover (Übergang). Größe, Strichstärke und Farbe der Ecken bleiben.
- **Wirkung:** Ein ruhiges, überall gleiches „Scharfstellen“. Das Signatur-Detail der Seite wird genauer.
- **Begründung:** Leitlinie 5 („präzise“), Leitlinie 8. Der Baustein „Sucher-Ecken“ bleibt, nur der Weg ändert sich.
- **Quellen:** 8/A-07, 8/V-08.
- **Risiko:** gering. `inset` ist Layout, aber nur an einem absolut gesetzten Pseudo-Element. Die Ecken dürfen am Anfang nicht aus einem Behälter mit `overflow: hidden` herausragen (Menü, Stückliste prüfen).
- **Prüfen:** Standbilder bei 100 ms und am Ende: Rezeptname auf der Startseite, „PDF laden“, ein Footer-Link, ein Umschalter, ein Menü-Link. Video Tab-Durchlauf bei 1512. Test `focus.spec.ts`. Unter „Bewegung reduzieren“ stehen die Ecken sofort.
- **Sichtbar:** 1512 und 1280 (Hover und Fokus), 390 nur mit Tastatur.

### M-03 Schriftskala: acht Display-Stufen, fünf Textgrößen

- **Ziel:** Dieselbe Rolle hat überall dieselbe Größe. Heute gibt es 15 Display-Größen, darunter 14/16/18/20, 24/26, 40/44 und 68,8/72.
- **Stellen:** `src/styles/tokens.css`, danach alle Komponenten mit fester Display- oder Textgröße (rund 45 Stellen, Liste in 9/1.1).
- **Zielzustand:**
  - Display-Token: `--fs-display-xs: 16px`, `-s: 20px`, `-sub: 24px` (Zwischenüberschrift im Text), `-m: 30px`, `-phase: 34px` (Phasen im Arbeitsplan, SPEC), `-l: 40px`, `-xl: 56px` (ersetzt `--section-heading-size`), `-2xl: 72px`. Die Titel 120 und 136 bleiben eigene, fließende Token.
  - Zusammenlegen: „detail“ und „genießen“ 14 → 16. Handy-Menü-Links 18 → 20. Schriftfeld-Objekt 26 → 24. FAQ-„+“ und Faltbereich-„+“ 44 → 40. 404-Titel 68,8 → 72. `HomeLessons` und `HomeFoldSection` nehmen `-2xl` statt der festen 72.
  - Text-Token: `--fs-lead: 20px`, `--fs-body: 19px` (Handy 16), `--fs-step: 18px` (Arbeitsschritt, unverändert), `--fs-table: 17px`, `--fs-small: 15px`. Kleingedrucktes im Mehl-Blatt 13 → 15.
  - Zeilenhöhe: Fließtext überall 1,45 (FAQ-Antwort 1,5 → 1,45), Tabellen und Karten 1,35. Arbeitsschritte bleiben, wie sie sind (die Randnotizen hängen an ihren Zeilen).
  - Nicht angefasst: alles im Kopf der Rezeptseite, die Variantenbeschreibung (15 px), Mono- und Rock-Salt-Größen, das PDF.
- **Wirkung:** Ein ruhigeres Schriftbild. Die sichtbaren Sprünge sind klein (höchstens 4 px), die Summe macht den Unterschied.
- **Begründung:** Leitlinie 2 („große Typografie, klares Raster“), Leitlinie 8. Swiss Design und Refactoring UI: eine feste, begrenzte Skala statt Einzelgrößen.
- **Quellen:** 9/D-04, 9/D-14 (nur das Kleingedruckte), 9/V-01.
- **Risiko:** mittel, weil viele Stellen. „genießen“ muss mit 16 px in sein Kästchen passen, auch am Handy; wenn nicht, bleibt es bei 14 px und steht als Ausnahme im Kommentar. „Roggenmischbrot“ im Schriftfeld darf nicht umbrechen.
- **Prüfen:** Vorher/nachher bei 1512, 1280 und 390: Startseite ganz, Weizenbrot ganz, Roggenmischbrot erster Bildschirm, Starter, 404, Mehl-Blatt offen, FAQ offen. Messung wie bei Agent 9 (`getComputedStyle`): danach nur noch die Größen der Skala. Tests `above-the-fold`, `margin-notes`, `schedule-notes`, `regression`, `recipe`.
- **Sichtbar:** 1512, 1280, 390.

### M-04 Beide Umschalter in einem Maß

- **Ziel:** Mehl-Umschalter und Plan-Umschalter lesen sich als ein Bauteil. Heute: 52 px hoch mit 20 px Schrift gegen 34 px hoch mit 16 px Schrift, in Sichtweite voneinander.
- **Stellen:** `src/components/PlanToggle.astro`.
- **Zielzustand:** Plan-Umschalter am Desktop: Beschriftung `--fs-display-s` (20 px), Höhe 40 px, Innenabstand `0 14px`. Der Mehl-Umschalter bleibt (er trägt zwei Zeilen). Am Handy bleibt alles (44 px und 56 px, Schrift 17 px bei beiden).
- **Wirkung:** Die zwei Schalter sehen gleich aus und wiegen gleich. „Arbeitsplan“ (56 px) und der Schalter stehen besser zueinander.
- **Begründung:** Leitlinie 8, Leitlinie 1 (größeres Ziel). SPEC §5.3 beschreibt beide gleich. HIG: gleiche Funktion, gleiche Form.
- **Quellen:** 9/D-05, 9/V-02.
- **Risiko:** gering. Der Schalter steht in der Zeile der 56-px-Überschrift, die Zeile wird nicht höher. Trotzdem `above-the-fold` laufen lassen.
- **Prüfen:** Screenshots erster Bildschirm Weizenbrot, Roggenmischbrot, Toast bei 1512 und 1280; Vollkornbrot bei 390 unverändert. Tests `above-the-fold`, `recipe`, `review`.
- **Sichtbar:** 1512, 1280. 390 unverändert.

### M-05 Ein Rahmen-Button

- **Ziel:** Es gibt genau zwei Buttons: den Rahmen-Button und den Starter-Button mit Füllung. Die kleine Größe (18 px Schrift, 38 px hoch) entfällt.
- **Stellen:** `src/pages/starter.astro` (Zeile 139), `src/pages/404.astro` (Zeile 23), `src/components/Button.astro` (`.button--small` entfernen, sobald nur noch `/test/` sie nutzt; die Testseiten umstellen).
- **Zielzustand:** „Zu allen Rezepten“ auf Starter und 404 in der Größe von „PDF laden“: `--fs-display-m` (30 px), Innenabstand 14 px / 20 px, 62 px hoch.
- **Wirkung:** Der Abschluss der Starterseite hat dasselbe Gewicht wie „So füttere ich ihn“ und „PDF laden“. Neben 120-px-Titeln wirkt der Button nicht mehr verloren.
- **Begründung:** Leitlinie 2 (wenige Mittel), Leitlinie 8. SPEC §3 kennt nur „Rahmen oder gefüllt“.
- **Quellen:** 9/D-06, 9/V-03.
- **Risiko:** gering. Am Handy muss der Button in 354 px Breite passen (er ist etwa 250 px breit).
- **Prüfen:** Screenshots Starter-Ende und 404 bei 1512, 1280, 390. Tests `legal-pages`, `accessibility`, `regression`.
- **Sichtbar:** 1512, 1280, 390.

### M-06 Ein Abstand zwischen Abschnitten

- **Ziel:** Der Takt der Seite ist überall gleich. Heute Desktop überall 120 px, nur FAQ → Über pH4 und das Seitenende auf Starter und Datenschutz 96 px. Handy 30, 34 und 36 px; Seitenende 120, 96 und 36 px.
- **Stellen:** `tokens.css`, `HomeLessons.astro` (Zeile 41 und 83), `HomeFoldSection.astro`, `index.astro` (`.home-about`), `starter.astro`, `datenschutz.astro`, Rezeptseite `[slug].astro` (nur das Seitenende).
- **Zielzustand:** Neu `--section-gap: 120px` (Handy `30px`) und `--page-end-gap: 120px` (Handy `48px`). Zwischen Abschnitten überall `--section-gap`, vor dem Footer überall `--page-end-gap`. Abstände innerhalb eines Abschnitts bleiben.
- **Wirkung:** Gleichmäßiger Rhythmus beim Scrollen. Deine Vorgabe aus Block 71 und 76 („wie zwischen den anderen Sections“) stimmt dann auf den Pixel.
- **Begründung:** Leitlinie 2 („klares Raster und viel Raum“). Swiss Design: ein vertikaler Grundabstand.
- **Quellen:** 9/D-07, 9/V-07.
- **Risiko:** gering. Der Kopf der Rezeptseite ist nicht betroffen. Am Handy darf die feste Stückliste-Leiste den Footer nicht verdecken.
- **Prüfen:** Messung der Abstände wie in 9/1.3, danach je Breite nur noch zwei Werte. Screenshots der Übergänge Rezepte → Mehl-Blatt → FAQ → Über pH4 → Footer bei 1512 und 390. Test `round12` (prüft Abstände der Blätter).
- **Sichtbar:** 1512, 1280 (24 px an drei Stellen), 390 (4 bis 6 px, Seitenende deutlicher).

### M-07 entfällt (zu Q-07 verschoben)

Vom Orchestrator verschoben: Valentin hat in den Antworten zu Runde 12 „foto folgt (wie Block 47)“ verlangt, und Block 47 ist das handgeschriebene „foto folgt“. Die Maßnahme würde eine seiner Entscheidungen ändern. Sie steht jetzt unter Q-07 und wird nicht umgesetzt.

### M-08 Krumen-Vorschau und Krumen-Overlay erscheinen weich

- **Ziel:** Was sich über die Seite legt, kommt überall gleich ruhig. Heute springt die Krumen-Vorschau im Mehl-Blatt hart auf und flackert beim Überstreichen mehrerer Namen. Das Overlay am Handy und sein Abdunkeln erscheinen ebenfalls hart. Das Foto an der Rezeptzeile und das Stückliste-Blatt blenden dagegen weich ein.
- **Stellen:** `src/components/FlourOverview.astro`.
- **Zielzustand:**
  - Vorschau (Maus): statt `display` umschalten `opacity` 0 → 1 über `--dur-fast` mit `--ease`, dazu `visibility`. 70 ms Verzögerung beim Erscheinen, keine beim Verschwinden. Kein Versatz, keine Drehung.
  - Overlay (Touch): Dialog und `::backdrop` blenden mit `opacity` über `--dur-fast` ein. Schließen bleibt sofort (kein Eingriff in `crumbOverlay.ts`).
  - Eigene Regel für `prefers-reduced-motion` am `::backdrop` (die globale Regel erreicht ihn nicht, siehe P-09).
- **Wirkung:** Kein Flackern, kein harter Schlag. Dieselbe Geste verhält sich überall gleich.
- **Begründung:** Leitlinie 5 (Rückmeldung, ruhig), Leitlinie 8.
- **Quellen:** 8/A-05, 8/A-06, 8/V-06, 8/V-07.
- **Risiko:** gering bis mittel. Das Foto darf weiter erst beim Zeigen laden: `visibility: hidden` kann `loading="lazy"` früher auslösen als `display: none`. Im Netzwerk-Protokoll prüfen; wenn es früher lädt, die Quelle erst beim ersten Zeigen setzen.
- **Prüfen:** Videos wie `d1512-04-home-folds-faq` (über fünf Namen streichen) und `m390-14-crumb-overlay`, je einmal mit „Bewegung reduzieren“. Zählen, welche Bilder vor dem ersten Hover geladen sind. Test `round12` (Auge und Overlay).
- **Sichtbar:** 1512, 1280 (Vorschau), 390 (Overlay).

### M-09 Die Stückliste am Handy geht schneller aus dem Weg

- **Ziel:** Öffnen darf ankommen, Schließen soll Platz machen. Heute dauert beides 0,45 s mit derselben, am Ende bremsenden Kurve. Das Schließen wirkt zäh.
- **Stellen:** `src/components/PartsSheet.astro` (Zeile 155 und 165), Fallback-Timer in `src/lib/partsSheet.ts` nur prüfen.
- **Zielzustand:** Öffnen: `--dur-panel` (0,5 s) mit `--ease`. Schließen: `--dur-half` (0,35 s) mit `--ease-sweep`, für Blatt und Abdunkeln. Keine neue Kurve.
- **Wirkung:** Wer nachgesehen hat, ist schneller wieder beim Arbeitsplan.
- **Begründung:** Leitlinie 1 (Küche, schnell), Leitlinie 5. Material Motion: Abgänge kürzer als Auftritte.
- **Quellen:** 8/A-11, 8/V-09.
- **Risiko:** gering. Esc mitten im Öffnen muss weiter aus der aktuellen Position umkehren.
- **Prüfen:** Video wie `m390-12-parts-sheet` (öffnen, schließen, Esc mitten im Öffnen), einmal mit „Bewegung reduzieren“. Tests `parts-sheet`, `review` (P-09).
- **Sichtbar:** nur 390.

### M-10 FAQ am Handy: Etikett über der Frage

- **Ziel:** Die Frage bekommt am Handy die volle Breite. Heute steht „ging schief“ oder „abkürzung“ zwischen Frage und „+“ und nimmt der Frage ein Drittel. „Da steht Flüssigkeit auf meinem Starter. Ist der kaputt?“ bricht in drei Zeilen.
- **Stellen:** `src/components/FaqItem.astro` (Raster der Zeile unter 768 px).
- **Zielzustand:** Unter 768 px zwei Zeilen im Raster: oben das Etikett, links, 6 px Abstand zur Frage; darunter die Frage über die volle Breite und rechts das „+“. Fragen ohne Etikett bleiben einzeilig und reservieren am Handy keinen Platz. Größe und Farbe des Etiketts bleiben. Desktop bleibt (eigene Spalte links).
- **Wirkung:** Die Fragen brechen eine Zeile weniger um und sind schneller gelesen. Das Etikett steht wie am Desktop vor der Frage.
- **Begründung:** Leitlinie 1 (schnell erfassbar). HIG: Inhalt vor Beiwerk.
- **Quellen:** 9/D-13, 9/V-13.
- **Risiko:** gering. Die Tippfläche der ganzen Zeile bleibt mindestens 44 px hoch.
- **Prüfen:** Screenshots „Starter“ und „Teig & Gare“ in der FAQ bei 390, vorher und nachher; 1512 unverändert. Tests `faq-accordion`, `home`, `accessibility`.
- **Sichtbar:** nur 390.

### M-11 Beide Blätter mit gleich großem Kopf

- **Ziel:** Mehl-Blatt und „Über pH4“ sind dasselbe Bauteil (Block 76: „in derselben Optik wie Über pH4“). Am Desktop steht „Mehle“ in 72 px und „Über pH4“ in 40 px.
- **Stellen:** `src/pages/index.astro` (`.home-about__head`).
- **Zielzustand:** „Über pH4“ am Desktop in `--fs-display-2xl` (72 px), gleiche Zeilenhöhe und gleicher Abstand zum Inhalt wie „Mehle“. Handy bleibt (beide 34 px). Die blaue Kopfzeile bleibt nur beim Mehl-Blatt (siehe Frage Q-01).
- **Wirkung:** Zwei gleich gebaute Blätter sehen gleich aus. Die Startseite hat dann eine Regel: Abschnitte 72 px, nur „Rezepte“ bleibt klein, weil dort die Namen selbst die Überschrift sind.
- **Begründung:** Leitlinie 8 (kein Unterschied ohne Grund), Leitlinie 2.
- **Quellen:** 9/D-03, 9/V-06.
- **Risiko:** gering. Text und Foto im Blatt rutschen etwa 30 px tiefer.
- **Prüfen:** Screenshot „Über pH4“ bei 1512, 1280, 390. Test `round12`.
- **Sichtbar:** 1512, 1280. 390 unverändert.

### M-12 Das Mühlen-Video lässt sich anhalten

- **Ziel:** Bewegung, die von selbst startet und länger als 5 Sekunden läuft, kann man anhalten. Heute geht das beim Video nur unter „Bewegung reduzieren“.
- **Stellen:** `src/components/OriginVideo.astro`.
- **Zielzustand:** Klick oder Tipp auf das Video hält es an und startet es wieder, auch ohne „Bewegung reduzieren“. Per Tastatur erreichbar (Leertaste und Enter), mit `aria-pressed` und einem Namen für Screenreader. Kein neues sichtbares Element, kein neuer sichtbarer Text.
- **Wirkung:** Sichtbar nichts. WCAG 2.2.2 ist für das Video erfüllt.
- **Begründung:** Leitlinie 5 (Bewegung mit Zweck), CLAUDE.md „Accessibility“.
- **Quellen:** 8/A-02 (Teil Video), 8/V-03.
- **Risiko:** gering. Ein angehaltenes Video darf nicht wieder anlaufen, wenn es erneut in den Bildschirm scrollt.
- **Prüfen:** Video: aufklappen, klicken, weg- und zurückscrollen. Tastatur-Durchlauf. Test `accessibility`.
- **Sichtbar:** 1512, 1280, 390 (nur als Verhalten).

### M-13 Kleinste Mono-Schrift 10 px

- **Ziel:** Kein Bedienelement und keine Legende unter 10 px. P-11 hat die Umschalter-Labels schon gehoben. Übrig sind der Menü-Knopf am Handy und die Legende im Zeitplan.
- **Stellen:** `src/components/MorphNav.css` (Zeile 148), `src/components/ScheduleBar.css` (Zeile 85).
- **Zielzustand:** Beide 9 → 10 px. Das Schriftfeld bleibt bei 9 px (so entschieden, F-37).
- **Wirkung:** „rezepte +“ und „du / starter / teig / kühlschrank / ofen / auskühlen“ sind besser lesbar.
- **Begründung:** Leitlinie 1. SPEC: Mono am Handy 10 px.
- **Quellen:** 9/D-09, 9/V-09.
- **Risiko:** gering. Die Pille wird am Handy wenige Pixel breiter; die Legende darf bei 390 nicht umbrechen, wo sie es heute nicht tut.
- **Prüfen:** Screenshots Pille bei 390, Zeitplan-Legende bei 1512 und 390. Tests `morphnav`, `schedule`, `review`.
- **Sichtbar:** 390 (Pille), 1512, 1280, 390 (Legende).

### M-14 PDF-Tipp ohne künstliches Fett

- **Ziel:** Der Tipp in Rock Salt ist die kleinste Schrift auf dem Blatt und wird mit `font-weight: 500` gesetzt. Rock Salt gibt es nur in 400. Der Browser fettet künstlich, die Buchstaben laufen zu (gut zu sehen in `a4_br-04-saatenbrot-nacht-1-5x.png` und in der PDF-Vorschau auf der Rezeptseite).
- **Stellen:** `src/pages/pdf/[sheet].astro` (`.tip`, ab Zeile 381).
- **Zielzustand:** `font-weight: 400`. Größe (12 px), Farbe, Platz und Wortlaut bleiben.
- **Wirkung:** Der Tipp ist gedruckt klarer lesbar.
- **Begründung:** Leitlinie 3 (Material statt Effekt: keine künstlich gefettete Schrift), Leitlinie 1.
- **Quellen:** 9/D-19, 9/V-13.
- **Risiko:** gering. Die Zeile wird eher schmaler als breiter. Trotzdem: Build mit allen 120 PDFs, kein „does not fit“.
- **Prüfen:** Druckseiten Weizenbrot und Saatenbrot Über Nacht 1,5× vorher und nachher, Ausschnitt des Tipps vergrößert. Test `pdf`. Vergleichsbild `pdf-br-01` nur nach Ansicht erneuern.
- **Sichtbar:** PDF (A4) und die PDF-Vorschau auf der Rezeptseite bei allen Breiten.

### M-15 „S-Fit“ bricht auch auf der Webseite nicht um

- **Ziel:** In der Stückliste von Roggenmischbrot und Toast steht bei 1280 „S-“ am Zeilenende und „Fit“ in der nächsten Zeile. Im PDF ist das seit P-14 behoben.
- **Stellen:** `src/components/PartsList.astro` (Ausgabe des Zutatennamens), mit der vorhandenen Funktion aus `src/lib/typography.ts`. Gilt auch für das Blatt am Handy.
- **Zielzustand:** Dieselbe Lösung wie im PDF (Wort-Verbinder nach dem Bindestrich). Kein Wortlaut ändert sich.
- **Wirkung:** Der Mehlname bleibt ein Wort.
- **Begründung:** Leitlinie 1.
- **Quellen:** 9/D-10, 9/V-10; P-14.
- **Risiko:** gering. Eine Zeile kann dadurch an anderer Stelle umbrechen; die Höhe der Stückliste liegt unter dem ersten Bildschirm und ist für `above-the-fold` egal.
- **Prüfen:** Screenshot Stückliste Roggenmischbrot und Toast bei 1280, 1512, 390. Tests `recipe`, `review`, `test:content`.
- **Sichtbar:** vor allem 1280; 1512 und 390 prüfen.

### M-16 Merkhilfe: Spaltenkopf über seinen Werten

- **Ziel:** In der Merkhilfe auf der Starterseite steht der Kopf „fütterung“ links, die Werte „1:1:1“ stehen 340 px weiter rechts. „peak nach ca.“ bricht in zwei Zeilen.
- **Stellen:** `src/pages/starter.astro` (Tabelle „Merkhilfe“).
- **Zielzustand:** Kopf „fütterung“ rechtsbündig wie seine Werte. „peak nach ca.“ mit `white-space: nowrap`. Wortlaut bleibt.
- **Wirkung:** Man liest die Tabelle spaltenweise, ohne zu suchen.
- **Begründung:** Leitlinie 1. Swiss Design: Kopf und Spalte teilen eine Achse.
- **Quellen:** 9/D-11, 9/V-11.
- **Risiko:** gering. Am Handy prüfen, dass die drei Spalten in 354 px passen.
- **Prüfen:** Screenshot Merkhilfe bei 1512, 1280, 390.
- **Sichtbar:** 1512, 1280, 390.

---

## 3. Valentin fragen

Neue Fragen heißen Q-01 bis Q-06. Die offenen Fragen F-01 bis F-41 und A7-01 bis A7-13 stelle ich nicht neu. Am Ende steht, welche davon das Design berühren.

### Q-01 Blau im Mehl-Blatt

30 von 37 blauen Stellen der Startseite sind kleiner Text im Mehl-Blatt: Kopfzeile „ALLES ZUM MEHL“, 7 Kartentitel, 10 Eiweißwerte, 16 Brot-Links. Auf der Rezeptseite sind es 4 blaue Stellen, und jede bedeutet etwas. SPEC §1 sagt: Akzent nur für große Elemente. Die Kopfzeile in Akzentfarbe hast du in Block 76 so bestellt, die Karten in Runde 9 bis 12 entschieden. Darum frage ich. (9/D-01, Leitlinie 2.)

- (1) Nur die Brot-Links bleiben blau, weil man sie anklicken kann. Kartentitel und Eiweißwerte in Tinte, Kopfzeile in Tinte. **Meine Empfehlung.**
- (2) Nur die Kartentitel in Tinte, Werte und Kopfzeile bleiben blau.
- (3) Lassen.

### Q-02 Runde Karten im eckigen Blatt

Zwei deiner Entscheidungen widersprechen sich. `radii.css` (Block 42, Regel 1): „eine Box in einer eckigen Box bleibt eckig“. Seit Block 76 stehen die runden Menükarten (20 px Radius, 1 px grauer Rahmen) im eckigen Blatt (2 px Tinte). Im aufgeklappten Blatt gibt es damit drei Rahmenarten. Die runden Karten sind die einzige runde Form der ganzen Seite. (9/D-02, Leitlinie 8.)

- (1) Regel 1 gilt: Karten im Blatt eckig, Rahmen 1 px in Tinte mit 30 % Deckkraft wie die anderen dünnen Linien. **Meine Empfehlung:** Das Blatt spricht dann dieselbe Sprache wie Stückliste und Schriftfeld.
- (2) Runde Karten bleiben. Dann schreibe ich die Ausnahme in `radii.css` fest.

### Q-03 Rezeptliste am Handy: Foto klappt beim Scrollen auf

Beim Scrollen klappt die Zeile in der Bildmitte ihr Foto auf (276 px) und die vorige zu. Alles darunter springt. Gemessen: Layout-Verschiebung 1,33 auf 2400 px Scrollweg (gut wäre unter 0,1). Der Name, den man antippen will, wandert unter dem Daumen weg. SPEC §5.5 legt das Aufklappen fest, die Frage ist seit REPORT Frage 14 offen. (8/A-01, Leitlinie 1 und 5.)

- (1) Aufklappen bleibt, aber erst wenn das Scrollen etwa 0,3 s steht. Während des Scrollens bleibt die Liste ruhig. Die aktive Zeile bleibt an ihrem Platz. **Meine Empfehlung:** deine Idee bleibt, das Pumpen ist weg.
- (2) Kein Foto in der Liste am Handy. Die Fotos stehen auf den Rezeptseiten. Am ruhigsten, aber ein Bauteil weniger.
- (3) Foto legt sich über die nächsten Zeilen, statt sie zu schieben (Vorschlag von Agent 8). Kein Sprung, aber es verdeckt zwei bis drei Namen. Davon rate ich ab.
- (4) Lassen.

### Q-04 Laib und Starterglas laufen endlos

Der Laib läuft in einer 8-Sekunden-Schleife und verschwindet am Ende jeder Runde kurz ganz. Er blinkt damit neben dem Einleitungstext. Wer „Bewegung reduzieren“ nicht eingestellt hat, kann ihn nicht anhalten (WCAG 2.2.2). SPEC §1 legt die Schleife fest. (8/A-02, 8/V-04, Leitlinie 5 und 6.)

- (1) Der Laib geht einmal auf, wenn die Seite lädt, und bleibt dann aufgegangen stehen. Fährt man mit der Maus darüber oder tippt ihn an, geht er noch einmal auf. **Meine Empfehlung:** Der Ofentrieb ist dann ein Moment, keine Dauerschleife.
- (2) Drei Runden, dann stehen bleiben (Vorschlag von Agent 8).
- (3) Lassen.

Das Starterglas würde ich lassen, wie es ist: Es erklärt den Rhythmus (die Zeilen „gefüttert / verdoppelt / fällt“ laufen mit), und es läuft nur, wenn es sichtbar ist. Wenn du es auch anhaltbar willst: Tipp aufs Glas hält es an. Ja oder nein?

### Q-05 Rückmeldung an den Zahlen beim Umschalten

Variante, Plan und Menge tauschen die Stückliste sofort. Bei „2×“ ändern sich alle Zahlen, ohne dass man sieht, was neu ist. Vorschlag von Agent 8: Die geänderten Mengen stehen einen halben Takt (0,35 s) in Blau und gehen dann auf Tinte zurück. Keine Bewegung, nur Farbe. Unter „Bewegung reduzieren“ nichts. Das wäre ein neues Gestaltungsmittel, darum deine Entscheidung. (8/A-08, 8/V-12, Leitlinie 5.)

- (1) Ja, nur in der Stückliste. **Meine Empfehlung:** Es ist genau die Art Rückmeldung, die Leitlinie 5 meint, und das Blau bleibt dabei ein Signal.
- (2) Nein, sofort ist genug.

### Q-06 Link-Vorschaubilder

Alle 9 Vorschaubilder zeigen denselben runden Laib, auch Starter, Toast, Focaccia und Ciabatta. SPEC §11 führt das Toast-Bild als offenen Punkt. (9/D-18, Leitlinie 6 und 8.)

- (1) Starter-Vorschau mit dem ASCII-Glas statt des Laibs. Toast, Focaccia und Ciabatta ohne Laib, nur Schrift, bis es passende Zeichnungen gibt. **Meine Empfehlung.**
- (2) Nur der Starter bekommt das Glas, der Rest bleibt.
- (3) Lassen.

### Q-07 „foto folgt“ als Plan-Hinweis statt Handschrift (vorher M-07)

- **Ziel:** Handschrift bleibt Valentins Stimme. Ein fehlendes Foto ist ein technischer Hinweis. Heute steht „foto folgt“ in Rock Salt, gedreht; auf einer Rezeptseite ohne Foto sind das bis zu zwei Handschrift-Elemente mehr, auf der Startseite am Handy eines pro Zeile ohne Foto.
- **Stellen:** `src/components/PhotoPlaceholder.astro` (`.photo-placeholder__label`). Wirkt überall, wo der Platzhalter steht: Foto oben auf der Rezeptseite, Detail-Rahmen, Rezeptliste (Hover und Handy), Krumen-Vorschau und Overlay im Mehl-Blatt.
- **Zielzustand:** Die Beschriftung sieht aus wie das vorhandene Schild `.photo-pending-tag` (`base.css`): Martian Mono 11 px, klein geschrieben, Tinte, 2 px Tinte-Rahmen, Fläche `--paper`, Innenabstand 3 px / 8 px, keine Drehung, mittig. Wortlaut „foto folgt“ bleibt. Die Fläche des Platzhalters bleibt (4:3, `--sheet`).
- **Wirkung:** Ein Schild, zwei Orte: „foto folgt“ sieht überall gleich aus. Die Randnotizen sind wieder die einzige Handschrift auf der Rezeptseite.
- **Begründung:** Leitlinie 4 („Handschrift als Stimme, gezielt und sparsam“), Leitlinie 8.
- **Quellen:** 9/D-08, 9/V-08 (nur die Beschriftung).
- **Risiko:** gering. Tests, die die Schrift des Platzhalters prüfen, anpassen. `docs/TEXTE.md` ändert sich nicht.
- **Prüfen:** Screenshots Focaccia und Roggenmischbrot erster Bildschirm (1512, 1280, 390), Detail-Rahmen Saatenbrot, Startseite 390 mit aktiver Zeile ohne Foto, Overlay „foto folgt“ am Handy. Tests `round12`, `recipe`, `published`.
- **Sichtbar:** 1512, 1280, 390.

Frage an Valentin: Soll „foto folgt“ in Mono stehen wie hier beschrieben, oder bleibt die Handschrift aus Block 47 (deine Antwort in Runde 12)?

### Offene Fragen, die das Design berühren (nicht neu gestellt)

- **F-18, F-19** (gleiche Randnotizen an Toast und Focaccia): Aus Design-Sicht spricht Leitlinie 4 für Option 1 oder 2. Eine Notiz, die zum Schritt nicht passt, schwächt alle anderen.
- **F-23, F-24, F-41** (Großbuchstaben in Handschrift und Mono, Starter-Vorschaubild): Für das Schriftbild wäre einheitlich klein richtig.
- **F-35** (Leiste „DETAIL | krume vom …“ unter „foto folgt“): Mit M-07 steht im leeren Rahmen ein Mono-Schild. Die Leiste darunter wirkt dann doppelt. Ich würde Option 1 nehmen (Leiste ohne Foto weglassen).
- **F-36, F-37** (Menge leichter finden, Zeile unter dem Zeitplan, Dauer am Handy 12 px): neue sichtbare Elemente, unverändert offen.
- **F-38 b** (Lücke links neben dem Mühlenvideo bei 1512): unverändert offen, in `d1512_state_mehl_0.png` gut zu sehen.
- **F-40** (Saatenbrot-PDF): Von Option 3 (Abstände im PDF noch einmal verkleinern) rate ich ab. Das Blatt ist schon dicht.
- **A7-01 bis A7-13:** alle inhaltlich, kein Design-Punkt. Falls Varianten-Notizen dazukommen (A7-01 bis A7-04, A7-12): als Randnotiz mit Pfeil wie beim Vollkornbrot, nicht als neues Bauteil.
- **Sichtbare `TODO(valentin)`** (Maße unter dem Foto, Backzeit-Hinweis, PDF-Tipp, E-Mail): bekannt, F-39 b.

---

## 4. Verworfen

| Vorschlag | Grund |
|---|---|
| 8/V-10 Starter-Button: Füllen über `transform` statt `background-size` | Gemessen ohne Ruckeln, die Fläche ist klein. Kein sichtbarer Gewinn, aber ein Eingriff in einen festgelegten Baustein. |
| 8/V-11 Menü-Links per `transform` einrücken; 8/A-10 Menü-Morph über `width`/`height` | SPEC §3 legt `width`/`height` fest, gemessen ohne Ruckeln. Beim Einrücken würden die Fokus-Ecken mitwandern. |
| 8/V-09, Teil: neue Kurve `--ease-exit` | Es bleibt bei zwei Kurven. Das Schließen nimmt `--ease-sweep` (M-09). |
| 8/A-12 Licht-Ebene über die volle Seitenhöhe | Nur ein Hinweis, ohne Messung an einem echten älteren Handy keine Änderung. Festgelegter Baustein. |
| 9/V-01, Teil: Variantenbeschreibung 15 → 17 px | Sie steht im Kopf der Rezeptseite. Beim Weizenbrot beginnt die Stückliste bei 1280 × 800 bei 798 px. Jede Zeile mehr bricht die Regel für den ersten Bildschirm. |
| 9/V-01, Teil: Arbeitsschritt (18 px) an den Fließtext (19 px) angleichen | Ändert die Umbrüche aller Schritte und damit die Lage aller Randnotizen und Pfeile. Risiko größer als der Gewinn. |
| 9/V-08, Teil: Platzhalter-Fläche als Millimeterpapier oder Beton | Millimeterpapier steht für „hier wird gemessen“ (Stückliste, Schriftfeld). Die Fläche ist nur da, bis ein Foto kommt. M-07 ändert nur die Beschriftung. |
| 9/V-12 Starter-Kopf füllen (D-12) | Wäre ein Umbau der Starterseite. Der leere Raum rechts oben ist ruhig, nicht falsch (Leitlinie 2: viel Raum). Das Glas ist bei 1512 ganz im ersten Bildschirm. |
| 9/V-06, Alternative: beide Blätter ohne Kopfzeile | Die Kopfzeile „ALLES ZUM MEHL“ ist deine Vorgabe aus Block 76. M-11 gleicht nur die Größe an; die Farbe ist Frage Q-01. |
| 9/V-13 zu D-15: `max-width: 68ch` für Über pH4, FAQ, Datenschutz | FAQ-Antworten haben schon `60ch`. In „Über pH4“ entstünde eine Lücke zwischen Text und Foto, und das Blatt ist so entschieden. Datenschutz allein lohnt keinen Commit. |
| 9/V-13 zu D-16: Token für dünne Linien, Chip-Weiß, Caveat-Farbe im PDF | Nicht sichtbar (Deckkraft 0,25 bis 0,35, #2E2E2E gegen #3A3A3A). Beim nächsten Anfassen der Dateien mitnehmen, kein eigener Punkt. Am PDF ändere ich ohne Not nichts. |
| 9/V-13 zu D-17: 404-Seite, Footer unten und Laib im Raster | Kleine Wirkung auf einer Seite, die fast niemand sieht. Zurückgestellt, nicht falsch. |
| 9/V-13 zu D-19, Teil: PDF-Tipp 12 → 14 px | Auf drei Saatenbrot-Blättern sind 4 px frei (F-40). M-14 nimmt nur das künstliche Fett weg. |
| 9/D-20 FAQ-Hierarchie am Handy (28 → 24 px oder 34 → 40 px) | SPEC legt 28 px fest. Mit M-10 bekommen die Fragen mehr Breite, die Ebenen trennen sich über Abstand und Linien. Erst danach neu ansehen. |
| 9/V-02, Teil: Umschalter am Handy angleichen | Dort haben beide schon 17 px Schrift und mindestens 44 px Höhe. Der Mehl-Umschalter ist höher, weil er zwei Zeilen trägt. |
| 7: keine Design-Vorschläge | Agent 7 hat nur Inhalte geprüft. Seine Fragen A7-01 bis A7-13 bleiben bei dir (siehe oben). |

---

## 5. Hinweise für Agent 11 und 12

- Vor jedem Commit: `npm run build` (120 PDFs, kein „does not fit“), `npm run check`, `npx prettier --check .`, `npm run test:content`, dazu die bei der Maßnahme genannten Tests. Nach M-03, M-06 und M-07 die volle Suite.
- Screenshots vorher und nachher bei 1512 × 860, 1280 × 800 und 390 × 844, Bildschirm für Bildschirm (keine `fullPage`-Bilder, sie verzerren Größen, die an der Fensterhöhe hängen).
- Bewegung (M-01, M-02, M-08, M-09, M-12): Video und je ein Lauf mit „Bewegung reduzieren“. Dort darf `document.getAnimations()` nichts Laufendes melden.
- M-03 zuerst als reine Umstellung auf Token prüfen (keine Größe ändert sich), dann die Zusammenlegungen. Beides gehört in einen Commit, aber die Reihenfolge hilft beim Fehlersuchen.
- Wenn eine Maßnahme nach zwei Nachbesserungen nicht besteht: `git revert` und unter „Valentin fragen“ ins Ergebnis.
