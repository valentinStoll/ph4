# Zukunft: neue Rezepte, Mehle und Fragen in 1–2 h

Agent ZK, Stand 2026-12-22. Nur Planung. An der Seite ist nichts geändert.

## Oberste Leitlinie

Wortlaut von Valentin (2026-12-19). Gilt vor allem anderen.

> Was pH4 ist:
>
> - ein persönliches Notizbuch und eine Rezeptsammlung meiner eigenen, erprobten Sauerteig-Rezepte
> - optisch, stilistisch und ästhetisch verbindet es den Stil technischer Zeichnungen und eine brutalistische, minimalistische, moderne Ästhetik mit der traditionellen Handwerkskunst des Sauerteigbackens
>
> Ästhetik ist das wichtigste Wort. Nicht nur im Stil technischer Zeichnungen bleiben (das auch), sondern immer die Ästhetik der Seite im Blick haben: Brutalismus, Minimalismus, Inspiration aus Architektur, Mode und Kunst. Und im Kontrast dazu das Thema, die traditionelle Backkunst des Sauerteigs, in diese neue Ästhetik und technische Bildsprache übersetzen.

## Auftrag

Valentin (Wortlaut):

> Überlegen, wie wir die Seite darauf vorbereiten, dass man in Zukunft ganz leicht neue Mehle, neue Rezepte usw. einfügen kann, ohne viel neu generieren oder viele Schleifen mit dir drehen zu müssen. Ziel: Ein Rezept mit ein paar Bildern soll innerhalb von 1–2 h auf der Seite sein.

## Kurzfassung

**Heute:** Ein neues Rezept mit 3 Fotos braucht etwa 6–9 h Arbeit. Dazu kommen 2–4 Schleifen mit Valentin. In der Praxis sind das 1–2 Tage. Braucht das Rezept eine neue Zeichnung, kommt ein Tag mit Fable dazu.

**Ziel:** 1–2 h, davon die meiste Zeit Valentins Text und Fotos.

**Gute Nachricht:** Der Kern ist schon da. Seite, Menü, PDFs (5 Stück pro Plan), Vorschaubild, Sitemap und Stand-Datum entstehen von selbst. Das habe ich im Trockenlauf geprüft. Die Zeit geht in Handarbeit drumherum verloren: Listen in Tests, Schrittnummern für Zeichnungen, gemessene Werte für den Anhänger, ungeschriebene Regeln, die erst ein Test meldet.

**Die 5 wichtigsten Änderungen** (nach Nutzen pro Aufwand):

| Nr. | Änderung                                                                                                                                    | Aufwand | spart pro Rezept   |
| --- | ------------------------------------------------------------------------------------------------------------------------------------------- | ------- | ------------------ |
| 1   | Tests lesen die Rezepte selbst ein, statt feste Listen und Zahlen zu haben                                                                  | 3–4 h   | 1–1,5 h, 1 Schleife |
| 2   | `npm run pruefen`: ungeschriebene Regeln als Prüfung mit deutscher Meldung, dazu ein schneller Testlauf nur für das Neue (ca. 10 min)       | 4–5 h   | 1–2 h, 1–2 Schleifen |
| 3   | Schritt-Bilder nach Regel: Der Text des Schritts wählt die Zeichnung, nicht eine Schrittnummer in einer Tabelle                             | 4–6 h   | 30–45 min          |
| 4   | Vorlage mit Kommentaren und `npm run neu:rezept BR-09 dinkelbrot`, das Datei, Foto-Namen und Checkliste anlegt                             | 2 h     | 30–60 min          |
| 5   | Sichere Vorgaben statt Handmaß: Anhänger misst ein Skript, Brot-Zeichnung im Finder per `brotform`, eine Foto-Regel ohne „foto folgt“-Falle | 4–6 h   | 45–90 min          |

Zusammen etwa 17–23 h, also 2–3 Agenten-Tage mit Opus. Danach: Rezept mit Fotos in 1–2 h, solange keine neue Zeichnung nötig ist.

## Wie ich geprüft habe

- Eigene Kopie `$TMPDIR/zk` vom Stand `HEAD` (`2ed7464`), gebaut wie im Übernahme-Brief. Zweite Kopie `$TMPDIR/zk2` für Mehl und Frage.
- Dummy-Rezept **BR-09 Dinkelbrot**: 1 Variante, 1 Plan (an einem Tag), 6 Schritte, 3 Fotos (Kopien vorhandener Fotos). `published: true`.
- `npm run build` (mit PDFs), Aufnahmen bei 1512 und 390 px, dann alle Tests außer den Ästhetik-Specs, Projekte `desktop` und `mobile`.
- Dummy-Mehl **Emmervollkorn** und eine Dummy-Frage in `$TMPDIR/zk2`, Build und die Specs zu Startseite, Mehl-Seite und Fragen.
- Nichts davon ist im Repo. Nichts ist committet.

Markierung im Text: **[geprüft]** habe ich im Trockenlauf gesehen. **[angenommen]** habe ich nur aus dem Code gelesen oder geschätzt.

## (a) Neues Rezept heute: BR-09 mit 3 Fotos

### Was von selbst entsteht [geprüft]

- Rezeptseite `/rezepte/br-09-dinkelbrot/`, Eintrag auf der Startseite, im Menü, in der Mehl-Speisekarte und im Finder.
- 5 PDF-Blätter pro Plan (0,5× bis 2×) mit Vorschaubild. Build mit 155 PDFs in 69 s.
- Vorschaubild `og/br-09-dinkelbrot.png`, Sitemap.
- Anhänger mit Hydration, Vollkorn-Anteil und Stand-Datum. Das Datum kommt aus `git log` der Rezeptdatei. Ohne Commit steht das Build-Datum da.
- `docs/TEXTE.md` mit `npm run texte` [angenommen: Skript liest alle Rezeptdateien, kein fester Eintrag].

### Was heute von Hand passiert

| Schritt | Datei                                                    | Was                                                                                                                                       | Wer               | Zeit                     |
| ------- | -------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- | ----------------- | ------------------------ |
| 1       | `src/content/recipes/br-09-….md`                         | Zutaten, 2 Pläne, Schritte, PDF-Zeile pro Schritt, Zeitplan mit `segments`, `ticks`, `notes`                                              | Agent, dann Valentin | 45–90 min + 20–30 min Prüfen |
| 2       | `incoming/fotos/` → `npm run fotos` → `src/assets/photos/` | Fotos zuschneiden (alle Fotos eines Brots im selben Format), umwandeln                                                                    | Valentin          | 15 min                   |
| 3       | Rezeptdatei                                              | Fotos eintragen. Falle: siehe unten                                                                                                       | Agent             | 10 min                   |
| 4       | `src/lib/objectTagPlacements.ts`                         | Zeilenbreite des Titels in em messen (1512 und 390 px), `RECIPE_TAG_SPOTS`; was der Anhänger am Handy verdeckt, in `KNOWN_CONFLICTS`      | Agent             | 30–45 min                |
| 5       | `src/lib/stepDrawings.ts`                                | `STEP_DRAWINGS` und `STEP_GRAPHICS`: pro Plan die Schrittnummer („050“) und welche Zeichnung dort steht                                   | Agent             | 30–45 min                |
| 5b      | `src/components/step-graphics/`                          | nur bei neuer Handbewegung oder neuem Gefäß (z. B. Flechten, Brötchen auf dem Blech): neue Zeichnung                                      | Fable + Valentin  | 2–6 h + Schleifen        |
| 6       | `src/lib/breadDrawings.ts`                               | `BREAD_KINDS`: Brot-Zeichnung im Finder und auf der Karte. Neue Form = neue Zeichnung                                                     | Fable + Valentin  | 1–3 h + Schleifen        |
| 7       | `src/lib/flourMixes.ts`                                  | `FLOUR_NAMES`, wenn ein Mehl in der Stückliste neu geschrieben ist                                                                        | Agent             | 5 min                    |
| 8       | `src/lib/stepUses.ts`                                    | optional: Stückliste liest mit (heute nur BR-01 und BR-07)                                                                                | Agent             | 15 min                   |
| 9       | ca. 10 Spec-Dateien                                      | feste Listen und Zahlen nachziehen (Liste unten)                                                                                          | Agent             | 45–90 min                |
| 10      | `tests/regression.spec.ts-snapshots/`, `tests/aesthetik-normal-build.json` | Startseiten-Bild und Build-Manifest erneuern                                                                            | Agent             | 20 min                   |
| 11      | —                                                        | Build und ganze Testsuite                                                                                                                 | Rechner           | 2 min + ca. 1 h          |
| 12      | `docs/TEXTE.md`, `progress.md`                           | Texte exportieren, Fortschritt, Commit                                                                                                    | Agent             | 15 min                   |

Summe ohne neue Zeichnung: etwa 6–9 h. Dazu Valentins Text und Fotos.

### Was im Trockenlauf aufgefallen ist [geprüft]

**Die Seite selbst** (Aufnahmen 1512 und 390 px):

- Der Build lief ohne Fehler durch. Kein Eintrag in den Tabellen ist Pflicht.
- **„foto folgt“-Falle:** Das Rezept hatte eigene Fotos unter `photos:`. Trotzdem stand auf Kopf- und Krumenfoto „foto folgt“. Grund: `hasPendingPhotos` in `src/lib/variantPhotos.ts` hält Rezeptfotos für einen Platzhalter, solange die Variante keine eigenen Fotos hat. Man muss die Fotos also an der Variante eintragen (`photo`, `crumbPhoto`). Das weiß nur, wer den Code kennt.
- **Drittes Foto:** Ein Rezept hat genau zwei Foto-Plätze, Laib und Krume. Für ein drittes Foto gibt es keinen Platz. Das ist eine Design-Frage (siehe offene Fragen).
- **Anhänger ohne Messwerte:** Der Ersatzwert (`UNDER_THE_TITLE`) sah bei „Dinkelbrot“ ordentlich aus. Desktop: unter dem Ende des Titels. Handy: über der rechten oberen Fotoecke. Bei einem zweizeiligen Titel ist das nicht geprüft.
- **Keine Schritt-Bilder:** Der Plan hatte „Dehnen und Falten“, „bis +50 % Volumen“ und „stürzen, einschneiden … mit Deckel“. Trotzdem stand kein einziges Bild da. Die Tabelle kennt BR-09 nicht.
- **Finder:** Ohne Eintrag in `BREAD_KINDS` steht statt der Brot-Zeichnung ein „foto folgt“-Kasten. Das ist ein Bruch neben 7 gezeichneten Broten.

**Tests, die mit BR-09 rot werden:** Lauf aller Specs außer den Ästhetik-Specs, Projekte `desktop` und `mobile`: 1882 Tests in 16 min, 24 rot. 23 davon kommen von BR-09. Gegenprobe ohne BR-09: Nur 1 Test bleibt rot (`regression.spec.ts`, mobile, „lesson topics: 4 visible, expected >= 5“; der Fehler war schon vorher da).

| Spec                                    | warum rot                                                                                 | Art                       |
| --------------------------------------- | ----------------------------------------------------------------------------------------- | ------------------------- |
| `published.spec.ts` (3 Tests)           | feste Liste `ONLINE_RECIPES` (7 Slugs), feste Liste der Codes ohne `draft`                | feste Liste               |
| `published.spec.ts`                     | jedes Rezept muss die Pläne `nacht` und `tag` haben                                       | ungeschriebene Regel      |
| `home.spec.ts` (4 Tests)                | 7 Zeichnungen, 15 Namen, „5 von 15“, Liste aller Links                                    | feste Zahl                |
| `round5.spec.ts`                        | 7 Zeilen auf der Startseite                                                               | feste Zahl                |
| `round5.spec.ts`                        | ohne Deckel immer 220 °C                                                                  | ungeschriebene Regel      |
| `bugs-j.spec.ts`                        | jeder Schritt braucht eine PDF-Zeile (`pdf:`); das Schema erlaubt sie als optional        | ungeschriebene Regel      |
| `bugs-l.spec.ts`                        | Backzeit-Hinweis nur bei BR-01 bis BR-04 (`bakeTimeHint` ist sonst Pflicht-`false`)       | feste Liste + Regel       |
| `pdf.spec.ts`                           | Backschritt muss auf dem PDF als „20 min mit deckel 250 °C“ stehen; das schreibt nur die Hand-`pdf`-Zeile | ungeschriebene Regel |
| `objektkarte.spec.ts`                   | feste Liste `RECIPES` (7 Slugs)                                                           | feste Liste               |

14 Tests auf `desktop`, 9 auf `mobile` (dieselben Specs). 17 der 23 sind feste Listen oder Zahlen. 6 sind Regeln, die nur ein Test kennt.

Dazu, ohne dass ich es laufen ließ:

- `regression.spec.ts`: Die Bilder der Startseite (Projekt `laptop`) ändern sich, weil eine Zeile dazukommt [angenommen].
- `aesthetik-infra.spec.ts`: Das Build-Manifest kennt jede Datei in `dist/` mit Prüfsumme. Jede Inhaltsänderung macht es rot [aus dem Code; in meiner Kopie übersprungen, weil `dist-aesthetik` fehlt. Agent U6 räumt das nach der Ästhetik-Runde auf].
- `step-graphics.spec.ts` und `objektkarte.spec.ts` haben feste Listen. BR-09 fehlt dort und wird darum gar nicht geprüft. Das ist nicht rot, aber eine Lücke.

## (b) Neues Mehl heute

Zwei Fälle.

**Fall 1: neues Mehl einer bekannten Sorte** (z. B. ein zweites T65). [angenommen, aus dem Code]

1. `src/content/flours/flours.yaml`: Eintrag mit Name, Eiweiß, Ballaststoffe, Beschreibung. 5 min.
2. `src/lib/flourBagSymbols.ts`: Name → Tüte. Sonst stoppt der Build mit klarer Meldung. 2 min.
3. Tests: `mehl-seite.spec.ts` und `faq-accordion.spec.ts` zählen genau 9 Mehle. 10 min.

Etwa 20–30 min. Das ist heute schon fast im Ziel.

**Fall 2: neue Sorte** (Dummy „Emmervollkorn“) [geprüft]

| Schritt | Datei                                     | Was                                                                                                             | Zeit                  |
| ------- | ----------------------------------------- | --------------------------------------------------------------------------------------------------------------- | --------------------- |
| 1       | `flours.yaml`                             | Eintrag                                                                                                         | 5 min                 |
| 2       | `flourBagSymbols.ts`                      | Build stoppt sonst: „bagOfFlour: unknown flour "Emmervollkorn"“                                                 | 2 min                 |
| 3       | `flourMixes.ts`                           | `PANTRY_FLOURS` (Tüte im Finder) und `FLOUR_NAMES` (Name in der Stückliste)                                     | 5 min                 |
| 4       | `flourBagGeometry.ts`                     | 4 Tabellen: Korn, Ausmahlung, Mahlbild, Rauheit des Häufchens. `npm run check` meldet alle 4                    | 15 min                |
| 5       | `flourBagGeometry.ts`, Fable              | neues Korn (Emmer ist kein Dinkel): neue Korn-Zeichnung im Tüten-Stempel                                        | 1–2 h + Schleife      |
| 6       | `FlourFinder.astro`                       | Regal für 6 Tüten (siehe unten)                                                                                 | 1–2 h                 |
| 7       | `SieveDiagram.astro`                      | nur Weizen: Text nennt die Weizenmehle fest. Bei Weizen-Typen nachziehen                                        | 10 min                |
| 8       | Tests                                     | 6 Specs zählen 5 Tüten oder 9 Mehle                                                                             | 20–30 min             |

Was rot wurde [geprüft]: `home.spec.ts` (3 Tests: 5 Kästchen, Regal), `mehl-seite.spec.ts` (4 Tests: 9 Mehle, 5 Tüten auf der Startseite), `faq-accordion.spec.ts` (Mehl-Karte).

Ein Test war zufällig rot: `faq-accordion.spec.ts` sucht, dass „13 g“ nirgends steht, weil das der versteckte Ballaststoff-Wert von Roggen ist. Mein Dummy hatte 13 g Eiweiß. Solche Tests prüfen Werte statt Regeln.

**Regal mit 6 Tüten** [geprüft, Aufnahmen 1512 und 390 px]: Am Desktop bricht die Regal-Linie unter der 6. Tüte ab und setzt dicker neu an. Am Handy stehen 3 + 3 Tüten und darunter hängt eine leere dritte Regal-Linie. Das Regal ist für 5 Tüten gebaut.

Summe Fall 2: 3–5 h, mit Fable-Zeichnung.

## (c) Neue Frage heute [geprüft]

1. `src/content/faq/general.md`: Eintrag mit `topic`, `tag`, optional `refs`, `question`, `answer`. 10 min plus Valentins Text.
2. Build prüft: Thema bekannt, Tag passt zum Thema, `refs` nennt nur Rezepte, die es gibt. Meldung bei falschem Code: „refs: no recipe with this code“.
3. Die Frage steht auf der Startseite in ihrem Thema.
4. Rot wird `faq-accordion.spec.ts`, „groups and order follow the bake“: Der Test hat die Reihenfolge aller 21 Fragen als feste Liste.
5. `npm run texte`, Startseiten-Bild der Regression.

Summe: 20–30 min. Hinweis: Die Fragen sind gerade in Arbeit (FQ2, nicht committete Änderungen an `FaqItem.astro`, `faqRefs.ts`). Wie `refs` auf Rezeptseiten erscheinen, ist noch offen.

## Vorschläge im Detail

Reihenfolge nach Nutzen pro Aufwand. Aufwand für einen Opus-Agenten, mit Tests.

### 1. Tests lesen die Rezepte selbst (3–4 h)

- Eine Hilfsdatei `tests/content.ts` liest `src/content/recipes/*.md` einmal ein: veröffentlichte Rezepte, Varianten, Pläne, Mehle, Fragen.
- Feste Listen und Zahlen (`ONLINE_RECIPES`, `RECIPES`, „7“, „15“, „5 von 15“, „9 Mehle“, „5 Tüten“, die Fragen-Reihenfolge) werden daraus berechnet.
- Tests, die gezielt ein altes Rezept prüfen („BR-05 hat zwei Mehl-Varianten“), bleiben, wie sie sind. Sie brechen bei einem neuen Rezept nicht.
- Tests, die Valentins Entscheidungen festhalten (Reihenfolge der Fragen), lesen die Reihenfolge aus `general.md` und prüfen nur noch, dass die Seite sie so zeigt.
- Neue Rezepte laufen damit automatisch durch die Smoke-, PDF-, Anhänger- und Schritt-Bild-Tests. Heute fehlt BR-09 dort.
- Startseiten-Bild der Regression: Rezeptliste und Fragen maskieren, oder das Bild nur bis über die Liste schneiden. 30 min.

### 2. `npm run pruefen` (4–5 h)

Ein Befehl für alles, was ein neues Rezept braucht, mit deutschen Meldungen.

Teil 1, Inhalts-Prüfung (Sekunden, vor dem Build):

- Regeln, die heute nur ein Test kennt, werden Schema-Regeln oder Prüfungen mit Meldung. Zum Beispiel:
  - jeder Schritt hat eine `pdf`-Zeile;
  - die PDF-Zeile des Backschritts nennt Zeit, Deckel, Temperatur in der Form „20 min mit deckel 250 °C“;
  - Pläne `nacht` und `tag` (wenn das eine Regel bleibt);
  - `bakeTimeHint: false` außer bei Laiben im Topf;
  - jedes Mehl in der Stückliste steht in `FLOUR_NAMES`;
  - alle Fotos eines Brots haben dasselbe Seitenverhältnis;
  - Zeitplan: Notizen und Ticks liegen in ihrem Abschnitt (gibt es schon im Schema).
- Ausgabe als Liste: „BR-09, Plan tag, Schritt 050: keine PDF-Zeile.“
- Dazu ein Bericht, was der Build für das Rezept wählt: welche Schritt-Bilder, welche Brot-Zeichnung, wo der Anhänger hängt.

Teil 2, schneller Testlauf (ca. 10 min statt ca. 1 h):

- `npm run build`, `npm run check`.
- Nur die Specs, die Inhalte prüfen (Smoke, PDF, Anhänger, Schritt-Bilder, Barrierefreiheit), nur für die neuen und geänderten Seiten, auf `desktop` und `mobile`.
- Die ganze Suite läuft wie bisher vor einem Push oder nachts. Gemessen: 1882 Tests (2 von 7 Projekten, ohne Ästhetik-Specs) in 16 min. Alle 7 Projekte schätze ich auf ca. 1 h [angenommen].

Offen ist, welche Test-Regeln echte Regeln sind. „Ohne Deckel immer 220 °C“ ist vermutlich nur ein Abbild der 7 Rezepte. Das muss Valentin einmal durchsehen (siehe offene Fragen).

### 3. Schritt-Bilder nach Regel (4–6 h)

- Heute steht in `src/lib/stepDrawings.ts` pro Rezept und Plan, an welcher Schrittnummer welches Bild steht. Wird ein Schritt eingefügt, verrutscht alles.
- Die Regeln gibt es schon. `saidBy` und `saidByGraphic` prüfen, ob der Schritt die Wörter wirklich sagt („Dehnen“, „Coil Folds“, „falten, aufrollen“, „stürzen“, „einschneiden“, „mit Deckel“, „bis +50 % Volumen“).
- Neu: Der Build wählt die Bilder selbst aus diesen Wörtern. Die Tabelle bleibt nur für Ausnahmen (z. B. Saatenbrot: Vernähen erst im Gärkorb-Schritt).
- Sicherung: Ein Test prüft, dass die Regel für BR-01 bis BR-08 genau die heutige Tabelle ergibt. So ändert sich an den 8 Rezepten nichts.
- Backen außerhalb des Topfs (Blech, Form) hat eigene Zahlen pro Rezept. Hier liest die Regel Temperatur und Zeit aus dem Backschritt, wenn er die Form „10 min mit Dampf … bei 230 °C“ hat. Sonst: kein Bild, nur Temperatur und Zeit (wie heute beim Baguette).
- **Wenn es keine Zeichnung gibt:** Der Schritt bleibt ohne Bild. Das ist heute schon so und sieht ruhig aus (Roggenmischbrot ohne Stockgare-Bild). Kein Platzhalter. Eine neue Zeichnung ist eine eigene Aufgabe für Fable und blockiert das Rezept nicht.

### 4. Vorlage und `npm run neu:rezept` (2 h)

- `docs/vorlagen/rezept.md`: ein vollständiges Rezept mit Kommentaren auf Deutsch. Jedes Feld erklärt, mit Beispiel und Regel („PDF-Zeile klein geschrieben, kurz, nie abgeschnitten“).
- `npm run neu:rezept BR-09 dinkelbrot "Dinkelbrot"`:
  - legt `src/content/recipes/br-09-dinkelbrot.md` aus der Vorlage an, mit `published: false`;
  - nennt die Foto-Namen (`br-09-laib`, `br-09-krume`) für `incoming/fotos/`;
  - druckt die Checkliste aus der Anleitung unten.
- Für Mehl: `npm run neu:mehl` fragt Sorte oder neue Sorte und zeigt, welche Dateien betroffen sind.

### 5. Sichere Vorgaben statt Handmaß (4–6 h)

- **Anhänger (2–3 h):** Ein Skript `npm run messen` misst die Titelzeilen im gebauten Rezept (Playwright, 1512 und 390 px) und schreibt die Werte in eine erzeugte Datei `src/lib/generated/tag-spots.json`. Was der Anhänger am Handy verdeckt (`KNOWN_CONFLICTS`), schreibt es gleich mit. Fehlt ein Wert, gilt der Ersatzwert. Der sah im Trockenlauf gut aus.
- **Brot-Zeichnung (1 h):** Neues Feld `brotform` in der Rezeptdatei, z. B. `brotform: vollkorn`. Es nimmt eine der 8 vorhandenen Zeichnungen. Die Körnung folgt schon heute dem Mehl. Eine eigene Zeichnung kann Fable später nachliefern.
- **Fotos (1–2 h):** siehe Foto-Ablauf.

### 6. Foto-Ablauf (1–2 h, Teil von 5)

- Namensregel: `br-09-laib.heic`, `br-09-krume.heic`. Pro Variante `br-09-<variante>-laib`.
- `npm run fotos` bleibt Valentins Schritt. Neu meldet es das Seitenverhältnis und warnt, wenn Laib-Fotos eines Brots verschieden sind.
- Die Rezeptdatei braucht keinen Foto-Pfad mehr, wenn die Namen der Regel folgen. Ein eingetragener Pfad gewinnt.
- Die „foto folgt“-Falle fällt weg: Hat ein Rezept nur eine Variante, sind seine Fotos echte Fotos.
- Ein drittes Foto braucht erst einen Platz im Design (offene Frage).

### 7. Mehl: Sorten als eine Tabelle (3–5 h)

- Heute steht eine Sorte in 6 Tabellen in 3 Dateien. Neu: eine Tabelle pro Sorte mit Korn, Ausmahlung, Mahlbild-Vorgabe („wie Dinkelvollkorn“).
- Regal im Finder für beliebig viele Tüten: Linie und Umbruch aus der Zahl der Tüten berechnet. Am Handy 3 pro Reihe.
- Neues Korn (Emmer, Einkorn, Kamut) bleibt eine Zeichnung für Fable. Bis dahin der Stempel des nächsten Korns.

### 8. Manifest und Bilder der Regression (1 h)

- `tests/aesthetik-normal-build.json` ist für die Ästhetik-Runde gebaut. Nach der Runde (Agent U6) fällt es weg oder prüft nur noch, dass keine Ästhetik-Spur im Build ist.
- Regression nur für Teile, die ein neues Rezept nicht ändert (siehe Vorschlag 1).

## Was weiter Mensch oder Agent braucht

- **Valentin:** Rezepttext, Mengen, Zeiten, Fotos, Zuschnitt, Freigabe. Das bleibt so.
- **Agent (Opus):** Valentins Notizen in die Vorlage übertragen, Zeitplan (`segments`, `ticks`, `notes`) setzen, PDF-Zeilen kürzen. Mit Vorlage und `pruefen` etwa 30–45 min.
- **Fable:** nur bei einer neuen Zeichnung: neue Handbewegung, neues Gefäß, neue Brotform, neues Korn. Läuft getrennt und blockiert das Rezept nicht.
- **Ganze Testsuite:** einmal vor dem Push, nicht pro Rezept.

## Anleitung für Valentin (künftiger Ablauf)

Gilt, sobald die Vorschläge 1 bis 5 gebaut sind.

**Neues Rezept**

1. Schreib das Rezept so auf, wie du es backst. Stichpunkte reichen: Zutaten, Schritte, Zeiten, Temperaturen, deine Randnotizen.
2. Schneide die Fotos zu. Alle Laib-Fotos eines Brots im selben Format. Leg sie in `incoming/fotos/` als `br-09-laib` und `br-09-krume`.
3. Führe `npm run fotos` aus.
4. Sag Claude: „Neues Rezept BR-09 Dinkelbrot, hier meine Notizen.“ Claude führt `npm run neu:rezept` aus und füllt die Datei.
5. Claude führt `npm run pruefen` aus und zeigt dir die Meldungen und die Seite bei 1512 und 390 px.
6. Lies Text und PDF. Sag, was anders soll. Eine Runde reicht meistens.
7. Wenn alles passt: `published: true`, Claude committet.

**Neues Mehl**

1. Sag Claude Name, Mühle, Eiweiß, Ballaststoffe und deine eine Zeile dazu.
2. Sag, zu welcher Tüte es gehört (hell, 1050, Weizen-, Dinkel-, Roggenvollkorn) oder ob es eine neue Sorte ist.
3. Bekannte Tüte: fertig in 20 min. Neue Sorte: Claude baut sie mit dem Stempel des ähnlichsten Korns ein. Eine eigene Korn-Zeichnung kann später kommen.

**Neue Frage**

1. Sag Claude Frage, Antwort, Thema und Art (ging schief, abkürzung, faustregel).
2. Gehört sie zu einem Rezept oder zum Starter, sag welches.
3. Fertig in 15 min.

## Offene Fragen

1. **Drittes Foto:** Wohin kommt ein drittes Foto eines Rezepts (z. B. Formen, Anschnitt)? Heute gibt es nur Laib und Krume.
2. **Regeln oder Zufall:** Sind diese Test-Regeln echte Regeln für jedes Rezept?
   - jedes Rezept hat „über Nacht“ und „an einem Tag“;
   - ohne Deckel immer 220 °C;
   - Backzeit-Hinweis nur bei Laiben im Topf.
3. **Brot-Zeichnung:** Reicht für ein neues Brot eine vorhandene Zeichnung (`brotform`), bis Fable eine eigene macht? Oder lieber gar keine Zeichnung als eine geliehene?
4. **Schritt-Bilder nach Regel:** Darf der Build die Bilder selbst wählen, wenn der Text die Wörter sagt? Oder willst du jedes Bild einzeln freigeben?
5. **Vorschau:** Soll ein neues Rezept erst mit `published: false` und `PH4_SHOW_UNPUBLISHED=1` als Vorschau laufen, oder gleich sichtbar sein?

## Antworten von Valentin (2026-12-22)

Wortlaut:

> 1. Drittes Foto: nicht unbedingt nötig.
> 2. Jedes Rezept mit beiden Plänen ("über Nacht" und "an einem Tag"): keine Pflicht, wäre aber cool.
> 3. Eine vorhandene Brot-Zeichnung für ein neues Brot leihen: nein, das finde ich nicht gut.
> 4. Die Seite wählt die Anleitungsgrafiken selbst, wenn die passenden Wörter im Schritt stehen: ja.
> 5. Ein neues Rezept läuft erst als unsichtbare Vorschau, bis ich es freigebe: ja.
>
> "Ohne Deckel immer 220 °C" und "Backzeit-Hinweis nur bei Laiben im Topf" sind keine festen Regeln für neue Rezepte.
>
> Start des Umbaus: nach dem Livegang.

Was daraus folgt:

- **Drittes Foto:** kein Platz nötig. Ein Rezept hat weiter Laib und Krume.
- **Pläne:** Ein Rezept darf nur einen Plan haben. Die Prüfung „jedes Rezept hat `nacht` und `tag`“ wird zu einem Hinweis, nicht zu einem Fehler.
- **Brot-Zeichnung:** Ein neues Brot bekommt keine geliehene Zeichnung. Bis Fable eine eigene zeichnet, steht es ohne Zeichnung da.
- **Schritt-Bilder:** Vorschlag 3 gilt. Der Build wählt die Bilder aus den Wörtern im Schritt.
- **Vorschau:** Ein neues Rezept startet mit `published: false` und ist nur mit `PH4_SHOW_UNPUBLISHED=1` zu sehen, bis Valentin es freigibt.
- **Keine festen Regeln:** „ohne Deckel immer 220 °C“ (`round5.spec.ts`) und „Backzeit-Hinweis nur bei Laiben im Topf“ (`bugs-l.spec.ts`) prüfen künftig nur die heutigen Rezepte, nicht jedes neue.
- **Zeitpunkt:** Der Umbau (Vorschläge 1 bis 8) beginnt nach dem Livegang.
