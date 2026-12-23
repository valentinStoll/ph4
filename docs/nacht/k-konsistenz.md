# K: Konsistenzprüfung (Nachtprogramm 2026-12-23)

Nur Vorschläge, nichts davon ist auf der Seite. Valentin: „Setz die Verbesserungen als Vorschlag um und zeig sie mir morgen mit Vorher-Nachher-Bild. Auf die Seite kommen sie nach meiner Freigabe.“

- Grundlage: Stand c8ce364 (design/aesthetik). Die Patches lassen sich auch auf e226589 anwenden (geprüft mit `git apply --check`).
- Gemessen mit Playwright bei 1280 und 390, reduzierte Bewegung, auf allen Live-Seiten und auf den PDF-Blättern BR-01 und BR-06. Erfasst habe ich die berechneten Stile aller Texte (Schrift, Größe, Sperrung, Schreibweise), alle SVG-Striche (wirksame Breite, Strichelung, Enden), alle Rahmen und Linien sowie alle Knöpfe und Schalter (Höhe, Rahmen, Schrift).
- Vorher-Nachher-Bilder: `.shots/nacht/k/`. Übersicht: `.shots/nacht/k/vergleich.html`.
- Patches, einer pro Vorschlag und jeder auch allein anwendbar: `docs/nacht/k-vorschlaege/`. Anwenden mit `git apply docs/nacht/k-vorschlaege/<nr>-….patch`.
- Texte, Mengen und Zeiten sind unverändert. Es ist nichts Neues dazugekommen; jeder Vorschlag gleicht eine Stelle an die Regel an, die die Seite schon fast überall nutzt oder die in der SPEC steht.

## Zusammenfassung

Insgesamt ist die Seite sehr einheitlich. Strichstärken der Zeichnungen (1 px / 2 px, 6/4 gestrichelt, Strichpunkt), Hände (nach HA alle aus einem Satz Striche, 1 px, Zittern, gestrichelter zweiter Zug), Schilder (ein Label-Bau, 1 px Rahmen), Rahmen der Blätter (2 px), Knöpfe (2 px Rahmen, Display 30 px) und die Mono-Kleinschrift halten sich an die Regeln. Ich habe sieben echte Abweichungen gefunden: Eine Sache wird an zwei Stellen verschieden gemacht. Alle sind klein:

| Nr. | Was | Risiko |
|---|---|---|
| K1 | PDF: Code „BR-01“ im Stencil mit −0,01em statt +0,04em | sehr gering |
| K2 | Drei große Überschriften ohne die −0,01em (Kapitel auf /mehl/, „Über pH4“, 404) | gering |
| K3 | Label „mehl“ vor dem Mehlschalter ohne Mono-Sperrung, „plan“ hat sie | sehr gering |
| K4 | Phasenspalte im Arbeitsplan springt beim Planwechsel um 13 px, und zwei Rezeptgruppen haben verschiedene Spalten | gering bis mittel |
| K5 | Brotcode im Mehlfinder mit 0,08em, eine Sperrung, die es sonst nirgends gibt | sehr gering |
| K6 | PDF-Zeitplan: Striche 1,5 px / 1 px statt 2 px wie der Balken auf der Seite | gering |
| K7 | Fragen auf der Starterseite: die Art als Wort mit 3-px-Balken, auf der Startseite als Quadrat | mittel (sichtbar) |

Aus dem früheren Bericht (KO, Texte) ist für K nichts offen: Alle offenen Punkte dort sind Texte, Mengen oder Zeiten, also nicht Teil dieser Prüfung. Sie stehen weiter in jenem Bericht.

## Vorschläge

### K1: Code auf dem PDF-Blatt gesperrt wie alle Stencil-Codes
- **Abweichung:** `.za__code` (PDF, „BR-01“ über dem Titel) hat Big Shoulders Stencil 15 px mit `letter-spacing: var(--track-name)`, also −0,15 px (−0,01em). Alle anderen Codes im Stencil haben +0,04em: page-hero__code 20 px / 0,8 px, recipe-row__code 18 px / 0,72 px, home-code 18 px / 0,72 px, type-plate__code 44 px / 1,76 px. Der Kommentar im Code sagt selbst „as the code in the head of the recipe page“.
- **Regel:** SPEC §1 „Tracking (2405a)“: „Codes in the stencil keep their +0.04em.“
- **Änderung:** `src/components/pdf/DrawingSheet.astro`: `.za__code { letter-spacing: 0.04em }`.
- **Bilder:** `.shots/nacht/k/01-pdf-code-vorher.png` / `-nachher.png` (2×).
- **Patch:** `docs/nacht/k-vorschlaege/01-pdf-code-sperrung.patch`
- **Risiko:** sehr gering. Der Code wird 0,75 px breiter und steht allein in seiner Zeile. Die PDFs müssen neu gebaut werden (`npm run build`).

### K2: Große Überschriften durchgehend mit −0,01em
- **Abweichung:** Ab 768 px haben alle Abschnittsüberschriften (72 px, „Rezepte“, „Equipment“, „Arbeitsplan“, …: −0,72 px), die Seitentitel (112 px: −1,12 px), „Erst der Starter“ (120 px: −1,2 px) und die Rezeptnamen −0,01em. Ohne Sperrung bleiben die drei Kapitelüberschriften auf /mehl/ („Woher meine Mehle kommen“ usw., 72 px, gleicher Bau wie die Abschnittsüberschriften), die Überschrift „Über pH4“ auf der Startseite (140,8 px) und der Titel der 404-Seite (72 px).
- **Regel:** SPEC §1 „Tracking (2405a)“: „large names and headings −0.01em, only on the wide layout (≥ 768px) … page and recipe-row names, the home headings.“ Gilt schon für 21 Überschriften dieser Art.
- **Änderung:** `src/styles/type.css`: Die drei Klassen `.home-about__heading`, `.flour-chapter__title` und `.not-found__title` kommen in die vorhandene Liste ≥ 768 px.
- **Bilder:** `02a-mehl-kapitel-…`, `02b-ueber-ph4-…`, `02c-404-…` (je vorher/nachher).
- **Patch:** `docs/nacht/k-vorschlaege/02-ueberschriften-sperrung.patch`
- **Risiko:** gering. Die Zeilen werden etwas kürzer, die Umbrüche bleiben bei 1280 gleich (siehe Bilder). Unter 768 px ändert sich nichts.

### K3: Label „mehl“ wie Label „plan“
- **Abweichung:** Beide Schalter auf der Rezeptseite haben ein Mono-Label in 11 px. „plan“ (`.plan-toggle__label`) hat +0,33 px (0,03em), „mehl“ (`.recipe-toggles__label`) hat keine Sperrung. Die Ausnahme „flour toggle“ in type.css gilt für die Namen in den Knöpfen (sie würden umbrechen), nicht für das Label davor.
- **Regel:** SPEC §1: „Small mono lines +0.03em (… toggle labels …)“.
- **Änderung:** `src/styles/type.css`: `.recipe-toggles__label` kommt in die `--track-mono`-Liste neben `.plan-toggle__label`.
- **Bilder:** `03-mehl-label-…` (1280, 2×) und `03-mehl-label-390-…`.
- **Patch:** `docs/nacht/k-vorschlaege/03-mehl-label-sperrung.patch`
- **Risiko:** sehr gering. Vier Buchstaben werden 1 px breiter, die Knöpfe bewegen sich nicht.

### K4: Eine Phasenspalte für alle Pläne
- **Abweichung:** `.work-plan__phase` ist 180 px breit. „Nachmittags“ braucht bei 34 px aber 177 px plus 16 px Abstand, also 193 px. Daher wächst die Tabelle (Auto-Layout) in jedem Plan, der eine Phase „Nachmittags“ hat. Gemessen bei 1280: BR-01 bis BR-04 „Über Nacht“ haben Spalten 180 / 52 / 447 / 84, „An einem Tag“ dagegen 193 / 52 / 434 / 84. **Beim Wechsel des Plans springen Nr., Text und Kasten um 13 px.** Bei 1512, 1024 und 800 ist es dasselbe. BR-05 bis BR-07 stehen immer auf 193, BR-01 bis BR-04 über Nacht auf 180. Dieselbe Tabelle hat also zwei Raster.
- **Regel:** feste Spalten, damit beim Wechsel nichts springt. Die Seite nutzt diese Regel überall sonst (Datenblätter gleich hoch, „nothing jumps on a flour switch“, SPEC §5/§13; Tabellenziffern 2404a).
- **Änderung:** `src/components/WorkPlan.astro`: `.work-plan__phase { width: 196px }` (Platz für „Nachmittags“ mit 3 px Reserve), mit Kommentar.
- **Nachher gemessen:** alle 7 Rezepte und beide Pläne 196 / 52 / 431 / 84 bei 1280 (bei 1024: 196 / 52 / 260 / 84, bei 800: 196 / 52 / 388 / 84). Am Handy ändert sich nichts (dort gilt das Grid-Layout).
- **Bilder:** `04-arbeitsplan-nacht-…` und `04-arbeitsplan-tag-…`, BR-01, beide Pläne, vorher und nachher.
- **Patch:** `docs/nacht/k-vorschlaege/04-phasenspalte.patch`
- **Risiko:** gering bis mittel. Im Plan „Über Nacht“ von BR-01 bis BR-04 ist die Textspalte 16 px schmaler. Ein Satz kann dort eine Zeile mehr bekommen (z. B. BR-01, Schritt 010), so wie heute schon im Plan „An einem Tag“. Der Schrittkasten (196 px) passt auch bei 1024 (Textspalte 260 px). Die Tests für den ersten Bildschirm betrifft das nicht, weil die Überschrift „Arbeitsplan“ über der Tabelle steht. Bitte nach dem Einbau `tests/above-the-fold.spec.ts` und die Baselines laufen lassen.

### K5: Brotcode im Mehlfinder
- **Abweichung:** `.bread__code` auf /mehl/ („BR-01“ über „WEIZENBROT“) hat Mono 11 px mit 0,08em (0,88 px). Diesen Wert hat keine andere Mono-Zeile der Seite. Die Mono-Codes sonst: Fußzeile 12 px mit 0,03em, Menü, Schild und Label 10 px ohne Sperrung.
- **Regel:** SPEC §1 `--track-mono` 0,03em für kleine Mono-Zeilen.
- **Änderung:** `src/components/flour-finder/BreadList.astro`: `letter-spacing: var(--track-mono)`.
- **Bilder:** `05-brotcode-…` (2×).
- **Patch:** `docs/nacht/k-vorschlaege/05-brotcode-sperrung.patch`
- **Risiko:** sehr gering.

### K6: PDF-Zeitplan mit den Strichen des Balkens
- **Abweichung:** Laut `SheetSchedule.astro` ist es „the same drawing as the bar of the recipe page“. Auf der Seite haben Rahmen, Trennlinien und Legendenfelder 2 px (`--rule`, SPEC §6: „A 2px ink frame; between two states one 2px line“, „swatches … with a 2px frame“). Im PDF haben die Segmente 1,5 px und die Legendenfelder 1 px. 1,5 px ist außerdem eine dritte Stärke auf dem Blatt, das sonst nur 1 px und 2 px kennt (SPEC §8: „rules in ink 1px, 2px at the start of a phase“).
- **Regel:** SPEC §6 und §8.
- **Änderung:** `src/components/pdf/SheetSchedule.astro`: `.sheet-schedule__segment { stroke-width: 2 }` und `.sheet-schedule__segment--swatch { stroke-width: 2 }`.
- **Bilder:** `06-pdf-zeitplan-…` (2×).
- **Patch:** `docs/nacht/k-vorschlaege/06-pdf-zeitplan-striche.patch`
- **Risiko:** gering. Der schmale Balken (26 px) wirkt etwas kräftiger, genau wie auf der Seite. Die Beschriftungen liegen weiter frei. PDFs neu bauen.

### K7: Art der Frage auf der Starterseite wie auf der Startseite
- **Abweichung:** Auf der Startseite zeigt jede Frage ihre Art als Quadrat (`.lessons-mark`, 9 px, 1 px Rahmen: grundlagen offen mit unterer Hälfte in Tinte, fail blau, faustregel Tinte, tipp offen). Der Schlüssel zeigt Quadrat und Wort. Dieselben Fragen auf der Starterseite (`FaqItem`, gleiche Nummern) zeigen nur das Wort. Fail bekommt dort einen 3 px breiten blauen Balken. 3 px ist die einzige Linie dieser Stärke außerhalb der Hand-Ticks im Zeitplan.
- **Regel:** SPEC §4 Punkt 6 („Kinds: … grundlagen (open square, lower half ink), fail (blue square), faustregel (ink square), tipp (open square)“; Schlüssel: Quadrat und Wort). Die Mehrheit sind die 21 Fragen der Startseite, dazu die Linien 1/2 px.
- **Änderung:** nur CSS in `src/components/FaqItem.astro`. Der Balken fällt weg, vor dem Wort steht das Quadrat der Startseite (über `data-faq-kind`, das schon im HTML steht). Das Wort bleibt in Tinte, es ändert sich kein Wort.
- **Bilder:** `07-starter-fragen-…` (1280) und `07-starter-fragen-390-…`.
- **Patch:** `docs/nacht/k-vorschlaege/07-starter-fragen-art.patch`
- **Risiko:** mittel, weil sichtbar. Das Quadrat baut den Stil der Startseite nach (`HomeLessons.css` bleibt unverändert). Erzwungene Farben: Das Quadrat hat wie auf der Startseite einen Rahmen und bleibt sichtbar. Wenn du den Balken lieber behältst: Die SPEC erlaubt für fail „a square or a bar“. Dann bleibt alles, wie es ist.

## Geprüft und einheitlich (kein Vorschlag)
- **Zeichnungen:** Kanten 2 px, alles andere 1 px, verdeckt 6/4 (3/2 nur an kurzen Stücken, Starter), Mittellinie Strichpunkt. Teig 1 px, Maß in Blau, Pfeile 1 px. Auf `drawing--scale-150` bleibt die Strichstärke 1 px / 2 px (non-scaling). Runde Ecken haben nur die gezitterten Linien (Hand, Teig) und der Brotumriss, also Kurven. Das gehört zum Bau „von Hand gezeichnet“ (E6a).
- **Hände:** In 37 Feldern mit Hand (Dehnen, Falten, Spannen, Saatenkruste, Delle) gelten derselbe Umriss, das Zittern und der gestrichelte zweite Zug. Die Delle als vergrößerter Finger trägt den Nagel und keine Fingerpunkte, wie in der SPEC. Hinweis ohne Vorschlag: Die Hand bei „Saatenkruste / oben anfeuchten“ (BR-04) steht nicht in der SPEC-Liste der Felder mit Hand (01, 02, 03b, 10, 11, Delle). Sie ist aber im Stil gleich. Wenn sie bleiben soll, gehört sie in die Liste.
- **Schilder:** Alle Labels (Kategorien, Code-Label, ST-00, „foto folgt“, „detail“, „entwurf“) haben Mono 10 px, 1 px Rahmen, Papier und keine Sperrung. Nur fail ist gefüllt.
- **Knöpfe:** Alle Rahmenknöpfe haben 2 px, Display 30 px, 62 px Höhe und Innenabstand 14/20. Die Schalter haben Display 20 px (Handy 17 px), 2 px Rahmen und aktiv Blau. Der Plan-Schalter ist 44 px hoch, der Mehlschalter 56 px (zweizeilig mit Mehlen, so gewollt).
- **Linien:** Zeilen in Listen und Tabellen 1 px, Phasenanfang und Blattköpfe 2 px.
- **Bewusst gelassen:** Die Feldnamen der Schriftfelder haben 9 px (Rezept, Anhänger), die der Fußzeile und des Datenblatts 10 px. SPEC §1 nimmt die Felder aus („measured to their box“). Die Mühlennamen auf /mehl/ in Mono-Versalien mit 0,14em sind ein eigener Bau der Speisekarte (2205), nur dort und in sich einheitlich. Der Tag „vorabend“ fehlt im PDF-Zeitplan nur aus Platzgründen (Platzregel in `SheetSchedule.astro`). Das Augen-Symbol am Handy auf /mehl/ ist ein UI-Zeichen mit 1,5 px, keine Zeichnung.
