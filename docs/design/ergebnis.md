# Design-Runde: Ergebnis

Stand: 2026-12-19. Branch `design/final`, abgezweigt vom Tag `sicherung-nach-review` (4a57070). Nichts gepusht, nichts deployt. Du entscheidest, ob `design/final` übernommen wird. Jeder Punkt ist ein eigener Commit und lässt sich einzeln mit `git revert <hash>` zurücknehmen.

Grundlage: `docs/DESIGN-BRIEF.md`. Ablauf und Regeln: `docs/design/0-ablauf.md`.

## Ablauf

| Schritt | Agent | Modell | Dokument |
|---|---|---|---|
| Arbeitspläne und PDF-Texte | 7 | fable | `7-arbeitsplaene.md`: 5 Änderungen, 13 Fragen |
| Phase A: Animation | 8 | opus | `8-animation.md`: 12 Befunde, 16 Videos |
| Phase A: visuelles Design | 9 | opus | `9-design.md`: 20 Befunde, Messtabellen |
| Phase B: Design-Lead | 10 | fable | `10-plan.md`: Konzept, 16 Maßnahmen, 7 Fragen |
| Phase C: Umsetzung | 11 | fable | 14 Commits, 1 Nachbesserung |
| Phase C: Prüfung | 12 | opus | `12-vorher.md`, `12-pruefung.md` |

Gestrichen vor der Umsetzung:

- **M-07** („foto folgt“ in Mono): Ich habe die Maßnahme aus dem Plan genommen, weil sie deine Entscheidung aus Block 47 und Runde 12 geändert hätte. Sie ist jetzt Frage Q-07.
- **M-12** (Mühlen-Video anhaltbar): von dir gestrichen.

Freier Speicher vor jeder Phase: 23, 17, 130 und 131 GB, zuletzt 109 GB.

## Konzept (Design-Lead, Kurzfassung)

pH4 ist ein Bauplan, an dem jemand gearbeitet hat: kühl und genau im Plan, warm und selten in der Handschrift. Die Seite braucht keine neuen Ideen, sondern mehr Strenge im Plan (Normgrößen für Schrift, Schalter, Buttons, Abstände und ein gemeinsamer Bewegungstakt), damit die Handschrift mehr Gewicht bekommt. Die Rezeptseite bleibt, wie sie ist.

## Umgesetzt

Vorher und nachher liegen jeweils unter gleichem Namen in `.shots/design/12-check/vorher/` und `.shots/design/12-check/nachher/` (bei 1512, 1280 und 390 px; Videos als `.webm`, mit reduzierter Bewegung als `-reduce`/`-reduced`). Messwerte stehen in `measurements.json` in beiden Ordnern.

### Arbeitspläne und PDF (Agent 7)

Vorher und nachher: `.shots/design/7-arbeitsplaene/vorher/` und `…/nachher/`, Dateien `7.N-…`.

| Nr. | Commit | Was |
|---|---|---|
| 7.1 | a024584 | Ciabatta, PDF „Über Nacht“: Die Zeile beginnt mit „stockgare“, damit „nur bis +40 %“ ein Subjekt hat. |
| 7.2 | aaef321 | Zeitplan „Über Nacht“ bei Toast, Focaccia und Ciabatta: Der Starter steht in zwei Abschnitten („über nacht“ und „3–6 h“), wie bei BR-01 bis BR-04. |
| 7.3 | 251f444 | Zeitplan: Die Schilder stoßen auch ohne JavaScript nicht mehr aneinander. Gehört zu 7.2; beim Zurücknehmen beide zusammen. |
| 7.4 | 349de0f | PDF: „vorheizen“ steht in allen Rezepten gleich. |
| 7.5 | 5b3e459 | Toast, PDF: „auskühlen“ ohne „lassen“, wie auf den anderen Blättern. |

Website und PDF stimmen in allen 120 Kombinationen überein: 15 Varianten × 2 Pläne × 4 Mengen.

### Maßnahmen (Agent 11, geprüft von Agent 12)

| Nr. | Commit | Was | Vorher/nachher |
|---|---|---|---|
| M-01 | 58d5097 | **Ein Takt.** Dauer-Stufen 0,2 / 0,35 / 0,5 / 0,7 / 1 s und zwei Kurven als Token. Im CSS steht keine feste Dauer mehr. Laib (8 s) und Licht bleiben. | `M-01-*` (Videos) |
| M-02 | c4105f2 | **Sucher-Ecken** fahren aus festen 8 px ein, statt zu skalieren. Vorher legten sie am großen Rezeptnamen etwa 81 px zurück, an kleinen Links etwa 13 px. | `M-02-*` (Standbilder nach 100 ms und am Ende, Videos) |
| M-03 | 9c05d8b | **Schriftskala** als Token: acht Überschrift-Stufen (16 bis 72 px) und fünf Textgrößen (15 bis 20 px). Nahe Doppelungen sind zusammengelegt, Zeilenhöhe 1,45. | `M-03-*` |
| M-04 | 5c0e2ca | **Plan-Umschalter** am Desktop wie der Mehl-Umschalter: 20 px Schrift, 40 px hoch. Die Stückliste beginnt an derselben Stelle wie vorher. | `M-04-*` |
| M-05 | 92fd926 | **Ein Rahmen-Button.** „Zu allen Rezepten“ (Starter, 404) hat jetzt die Größe von „PDF laden“, die kleine Größe gibt es nicht mehr. | `M-05-*` |
| M-06 | b865c3d, ca5e23f | **Ein Abschnittsabstand:** 120 px am Desktop, 30 px am Handy; Seitenende 120 und 48 px. Die Nachbesserung korrigiert den Abstand FAQ → „Über pH4“ (vorher 132 und 42 px). | `M-06-*` |
| M-08 | 6824a67 | **Krumen-Vorschau und Overlay** blenden in 0,2 s ein; die Vorschau erst nach 70 ms, damit nichts flackert. Bei „Bewegung reduzieren“ passiert nichts. Fotos laden weiter erst beim Zeigen. | `M-08-*` (Videos) |
| M-09 | 8624456 | **Stückliste am Handy:** öffnet in 0,5 s, schließt schneller in 0,35 s. | `M-09-*` (Videos) |
| M-10 | 82a3fc7 | **FAQ am Handy:** Das Etikett steht über der Frage, die Frage nutzt die volle Breite (324 statt 218 px) und braucht eine Zeile weniger. | `M-10-*` |
| M-11 | d0fd3a5 | **„Über pH4“** am Desktop mit 72 px Kopf wie „Mehle“. | `M-11-*` |
| M-13 | f5e0e6b | **Kleinste Mono-Schrift 10 px:** Menü-Knopf am Handy, Zeitplan-Legende. | `M-13-*` |
| M-14 | b27e085 | **PDF-Tipp** mit Gewicht 400 statt 500. Ohne sichtbare Wirkung: Chromium fettet erst ab 600 künstlich. Der Commit ist richtig, ändert aber nichts am Bild. | `M-14-*` |
| M-15 | c376f84 | **„S-Fit“** bricht auch in der Stückliste der Website nicht mehr um (1280, 390). | `M-15-*` |
| M-16 | 4943110 | **Merkhilfe** auf der Starterseite: Der Spaltenkopf „fütterung“ steht über seinen Werten, „peak nach ca.“ auf einer Zeile. | `M-16-*` |

Test-Commits: 055fcf4 (Namensvergleich mit „S-Fit“), 8158f13 (Fotoprüfung gegen Zeitprobleme gehärtet). Neue Tests: `tests/design.spec.ts` (M-01 bis M-16).

Abweichungen vom Plan, die Agent 12 geprüft und für in Ordnung befunden hat:

- **M-02:** Im Menü fahren die Ecken nur 2 px, weil das Menü sonst abschneidet.
- **M-03:** Einige Handy-Größen, die der Plan nicht nennt, bleiben.
- **M-05:** Bei Handy quer hat die 404-Einleitung 12 statt 20 px Abstand nach unten, damit der Button im ersten Bildschirm bleibt.
- **M-06:** Auf der Rezeptseite hat sich nur das Seitenende geändert.

Einzelheiten stehen in progress.md.

## Zurückgenommen

Nichts. 13 Maßnahmen haben im ersten Durchgang bestanden. M-06 hat nach einer Nachbesserung bestanden.

## Prüfungen

- `npm run build` mit allen 120 PDFs: ohne Fehler, ohne Warnungen, kein „does not fit“.
- `npm run check`: 0 Fehler, 0 Warnungen, 0 Hinweise.
- prettier: sauber.
- `npm run test:content`: bestanden.
- **Volle Suite** nach der letzten Änderung: 3151 bestanden, 0 fehlgeschlagen, 941 übersprungen.
- **Vergleichsbild:** eines erneuert, `home-mobile` (M-03). Durch die Zeilenhöhe 1,45 rutscht der Inhalt um etwa 5 px nach unten. Agent 11 hat den Unterschied vorher angesehen.
- **Unberührt:** deine Texte, Mengen, Zeiten und Temperaturen (`git diff` auf `src/content/` ist leer), das Mühlen-Video und das handgeschriebene „foto folgt“.

**Leistung, vorher → nachher:**

| Seite | Layout-Verschiebung beim Laden | beim Scrollen | lange Tasks | CSS | JS |
|---|---|---|---|---|---|
| Startseite 1512 | 0,002 → 0,002 | 0 → 0 | 0 → 0 | 47,6 → 50,0 kB (+5 %) | gleich |
| Startseite 390 | 0 → 0 | 0,85 → 0,68 | 0 → 0 | wie oben | gleich |
| Weizenbrot 1512 / 390 | unverändert | 0 → 0 | 0 → 0 | 50,2 → 51,4 kB (+2,4 %) | gleich |

Die Verschiebung beim Scrollen am Handy kommt weiter von der Rezeptliste, die ihr Foto aufklappt (Frage Q-03).

## Valentin fragen

Alle offenen Fragen stehen in einer Liste, sortiert nach Wichtigkeit, mit Optionen, Empfehlung, Screenshot und Platz für deine Antwort: **`docs/OFFENE-FRAGEN.md`**. Aus dieser Runde neu dazugekommen:

- **A7-01 bis A7-13** (Arbeitspläne): u. a. die Varianten, bei denen deine Notizen vom gemeinsamen Plan abweichen, die fehlende Volumenangabe beim Roggenmischbrot und das Kühlen des Gärkorbs im Plan „An einem Tag“. Bei A7-11 stellt sich heraus, dass FAQ 25 in der Review-Runde mit einer falschen Begründung gestrichen wurde.
- **Q-01 bis Q-07** (Design):
  - Q-01: Blau im Mehl-Blatt
  - Q-02: runde Karten im eckigen Blatt
  - Q-03: Rezeptliste am Handy
  - Q-04: Laib- und Glas-Schleife
  - Q-05: Rückmeldung an den Zahlen
  - Q-06: Link-Vorschaubilder
  - Q-07: „foto folgt“ in Mono
