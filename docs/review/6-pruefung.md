# Review 6: Prüfung der Umsetzung

Stand: 2026-12-18, Branch `review/agenten`, HEAD 911d4b4 (geprüft: `d8bc1af..HEAD`, P-01 bis P-14, dazu c65c848 TEXTE.md und 911d4b4 Testkorrektur). Am Repo nichts geändert außer dieser Datei. Freier Speicher zu Beginn: 26 GB.

Bilder: vorher `.shots/review/6-check/vorher/`, nachher `.shots/review/6-check/nachher/` (gleiche Namen, 68 Bilder je Ordner, Messwerte in `measurements.json`). Das Hilfsskript lag nur kurz unter `scripts/` und ist wieder gelöscht.

## Ergebnis je Punkt

| Punkt | Ergebnis | Bilder (vorher → nachher, gleicher Name) | Was ich gesehen habe | Nacharbeit |
|---|---|---|---|---|
| P-01 FAQ 15 streichen | bestanden | `P-01-faq-teig-gare-{1512,1280,390}.png` | „Die Stockgare lief 12–16 Stunden.“ fehlt bei allen drei Breiten. „Teig & Gare“ hat jetzt 7 statt 10 Fragen (P-01 bis P-03 zusammen). | keine |
| P-02 FAQ 16 streichen | bestanden | `P-02-faq-teig-gare-{1512,1280,390}.png` | „Wohin mit den Saaten?“ fehlt. Die Erwartung in `tests/round5.spec.ts` ist angepasst. | keine |
| P-03 FAQ 18 streichen | bestanden | `P-03-faq-teig-gare-{1512,1280,390}.png` | „Teig & Gare“ endet mit „Geht es beim Toast auch ohne Kochstück?“, wie verlangt. | keine |
| P-04 FAQ 25 streichen | bestanden | `P-04-faq-backen-aufbewahren-{1512,1280,390}.png` | „Der Teig lässt sich warm schlecht einschneiden.“ fehlt. | keine |
| P-05 FAQ 26 streichen | bestanden | `P-05-faq-backen-aufbewahren-{1512,1280,390}.png` | „Die Kruste am Ausbund wird fast schwarz.“ fehlt. „Backen & Aufbewahren“ hat jetzt 7 statt 9 Fragen. | keine |
| P-06 FAQ 28 und Thema „Mehl“ streichen | bestanden | `P-06-faq-backen-bis-equipment-{1512,1280,390}.png` | Nach „Der Toast geht in der Form nicht bis zum Deckel auf.“ folgt direkt „Equipment“. Die Themen sind jetzt: Erste Schritte, Starter, Teig & Gare, Backen & Aufbewahren, Equipment. `faqTopics.ts` und SPEC §4.6 sind angepasst. | keine |
| P-07 FAQ 24 neu | bestanden | `P-07-faq-backen-aufbewahren-{1512,1280,390}.png` | Die neue Frage „Der Schnitt saß zu weit an der Seite.“ steht an 6. Stelle mit „ging schief“. Die Antwort stimmt Wort für Wort mit dem Plan überein, der Kommentar „# rewritten in the review round … (draft)“ steht im Quelltext. Vorher war die offene Frage blau, nachher schwarz. Das liegt nur an der Mausposition: Blau ist der Hover-Zustand, kein Fehler. Der Text bleibt ein Entwurf, bis Valentin ihn bestätigt (F-25). | keine |
| P-08 Wahl in der Adresse | bestanden | `P-08-{1-geladen,2-gewaehlt,4-zurueck}-{regler,stueckliste}-{1512,1280,390}.png`, `P-08-3-starter-*` | Nach dem Laden bleibt die Adresse ohne Parameter. Nach der Wahl steht `?variante=mild-weizen&plan=tag&menge=2` in der Adresse. Nach „Zurück“ von `/starter/` sind bei allen drei Breiten Hell, Weizen, An einem Tag, 2× und „2 laibe“ noch gewählt. Der PDF-Link ist `br-02-vollkornbrot-mild-weizen-tag-2x.pdf` und „andere menge“ ist offen. Am Handy zeigt die Leiste „2×  5 zutaten ↑“. | keine |
| P-09 Reduzierte Bewegung, Hintergrund | bestanden | `P-09-br-02-blatt-{40ms,offen}-{reduce,no-preference}-390.png` | Gemessen mit `reduce`: `::backdrop` hat `transition: none 0s`. Nach 40 ms ist der Hintergrund schon voll abgedunkelt. Ohne reduzierte Bewegung bleiben 0,45 s wie bisher. | keine |
| P-10 „Mehle“ 44 px | bestanden | `P-10-home-mehl-zeilen-390.png` | „Mehle“ ist jetzt 44 px hoch (vorher 34 px), „Welches Mehl ergibt welches Brot?“ unverändert 91,8 px. Die Optik ist gleich, die Zeile ist nur etwas höher. | keine |
| P-11 Beschriftungen 10 px | bestanden | `P-11-br-02-regler-390.png` | „basis“, „vollkorn“ und „plan“ messen 10 px (vorher 9 px). Nichts bricht um, die Seite rückt nur ein paar Pixel nach unten. Das Schriftfeld (blatt/stand) ist unverändert. | keine |
| P-12 „schließen ↓“ | bestanden | `P-12-br-02-schliessen-390.png` | Der Kopf zeigt „1 laib   schließen ↓“, mit Leerzeichen vor dem Pfeil. | keine |
| P-13 Stückliste-Kopf klein | bestanden | `P-13-br-0{5,6,7}-stueckliste-{1512,1280}.png`, `P-13-br-0{5,6,7}-blatt-kopf-390.png` | Auf dem Desktop steht jetzt „1 toastbrot“, „1 focaccia“ und „2 ciabatta“ (vorher groß). Am Handy war es schon klein und ist es geblieben. „kleinere form“ (0,5×) habe ich nicht aufgenommen; dieselbe CSS-Regel gilt aber auch dafür. | keine |
| P-14 „S-Fit“ ganz lassen | bestanden | `P-14-pdf-br-01-weizenbrot.png`, `P-14-pdf-br-01-weizenbrot-mild.png`, `P-14-pdf-br-05-sauerteig-toast.png`, `P-14-br-01-{standard,mild}-pdf-vorschau-{1512,1280}.png` | Auf den Blättern BR-01 Landbrot und Weißbrot sowie in der Vorschau steht jetzt „Weizenmehl 550“ / „S-Fit“ (vorher „550 S-“ / „Fit“). BR-05 war schon richtig und ist gleich geblieben. Alle Blätter sind genau 1123 px hoch (A4), der Build meldet kein „does not fit“. Hinweis: Das Messskript fand „S-Fit“ nachher nicht mehr (leere Liste in `measurements.json`), weil jetzt ein unsichtbarer Word Joiner zwischen „S-“ und „Fit“ steht. Mit angepasster Suche nachgemessen: Der Umbruch liegt vor „S-Fit“. | keine |
| P-15 Saatenbrot-Kurzzeilen | übersprungen | `P-15-pdf-br-04-saatenbrot-{nacht,tag}-2x.png` | Nicht umgesetzt. Laut Umsetzung passen die Nacht-Blätter dann nicht mehr auf A4. Nachher wie vorher: „abgedeckt in kühlschrank“ (1 Zeile) und „… saatenseite unten in gärkorb“ (3 Zeilen). Beide Blätter sind bis zum letzten Pixel gefüllt (1123 px). | Der Plan sah als Ausweg vor, nur die Kühlschrank-Zeile zu ändern. Ob das versucht wurde, steht nirgends. Da das Blatt schon randvoll ist, würde eine zusätzliche Zeile wohl auch nicht passen. Vorschlag: als Frage an Valentin übernehmen (Artikel weglassen oder Abstände im PDF ändern), keine Nacharbeit jetzt. |

Keine ungewollten Nebenwirkungen auf den Bildern. Die einzigen Unterschiede außerhalb der Punkte sind der Versatz durch die 1 px größeren Beschriftungen (P-11) und die 10 px höhere „Mehle“-Zeile (P-10). Das Vergleichsbild `recipe-br-01-mobile-darwin.png` wurde dafür erneuert.

## Prüfungen

| Prüfung | Ergebnis |
|---|---|
| `npm run build` | läuft durch, „Complete!“, kein „does not fit“, kein Fehler, keine Warnung |
| `npm run check` | 147 Dateien, 0 Fehler, 0 Warnungen, 0 Hinweise |
| `npx prettier --check .` | alles formatiert |
| `npm run test:content` | 4 von 4 PASS (alle ungültigen Inhalte brechen den Build wie erwartet ab) |
| Playwright gesamt | **2937 bestanden, 0 fehlgeschlagen, 891 übersprungen** (7,1 min), keine Flakes |

## FAQ-Schutz

`git diff d8bc1af..HEAD -- src/content/faq/` ändert nur `general.md`:

- Gestrichen: Nr. 15, 16, 18, 25, 26, 28. Alle haben laut `docs/FAQ-REVIEW.md` die Herkunft „Claude Code“. Dazu sind ihre Kommentarzeilen und die Kommentare „# Mehl …“ weg.
- Neu geschrieben: Nr. 24 (Herkunft „Claude Code“), Text wie im Plan.
- Nr. 17 „Geht es beim Toast auch ohne Kochstück?“: Frage und Antwort unverändert.
- Nr. 21 (Klopftest) bleibt.
- Alle Einträge mit Herkunft „Valentin“ sind Wort für Wort unverändert (im Diff nur Kontextzeilen, keine geänderten Zeilen).

Rezepte und Zahlen: `git diff d8bc1af..HEAD -- src/content/recipes/ src/content/*.ts` ist leer. Keine Menge, keine Zeit, keine Temperatur und kein Text von Valentin ist geändert.
