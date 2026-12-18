# Agent 9: Visuelles Design (Phase A, nur lesen)

Stand: 2026-12-19, Branch `design/final`, gebauter Stand in `dist/`. Nichts geändert, nichts committet. Freier Speicher vor dem Start: 17 GB.

Gemessen mit `getComputedStyle` auf allen Seiten (Start, Starter, Datenschutz, 404, BR-01 bis BR-07) bei 1512 × 860, 1280 × 800 und 390 × 844, dazu PDF-Druckseiten (`/pdf/br-01-weizenbrot/`, `/pdf/br-04-saatenbrot-nacht-2x/`, `/pdf/br-06-focaccia/`) und Link-Vorschauen (`/og/…`, 1200 × 630). Gemessen mit „Bewegung reduzieren“, damit Einblendungen fertig sind. Screenshots liegen in `.shots/design/9-design/sl/`, jeweils ein Bildschirm pro Datei (Name: `<breite>_<seite>-<nr>.png`, z. B. `d1512_-3.png` = Startseite, 4. Bildschirm bei 1512).

Grundlage: `docs/DESIGN-BRIEF.md` (Leitlinien 1 bis 8), SPEC, bisherige Entscheidungen in REPORT, progress und `docs/review/5-ergebnis.md`.

---

## 1. Messung

### 1.1 Schriften, die tatsächlich vorkommen (Desktop 1512)

Nur sichtbare Elemente mit eigenem Text. 1280 ist identisch (alle Größen fest oder gleich geklemmt).

| Familie | Größen (px) | Zeilenhöhe | Wo (Beispiele) |
|---|---|---|---|
| Big Shoulders Stencil 900 | 387 · 172 · 22 · 20 · 18 | 0,80–1,0 | Wortmarke, 404, Pill, Codes BR-01/ST-00, Footer |
| Big Shoulders Display 900 | **136 · 120 · 72 · 68,8 · 56 · 44 · 40 · 34 · 30 · 26 · 24 · 20 · 18 · 16 · 14** (15 Stufen) | 0,82–1,15 | Rezeptliste 136, Seitentitel 120, Home-Sections 72, Rezept-Sections 56, FAQ-Fragen 40, „+“ 44, Phasen 34, Buttons 30/18, Schriftfeld-Objekt 26, Unterüberschriften 24, Mehl-Umschalter 20, Plan-Umschalter 16, „detail“ 16, „genießen“ 14 |
| Schibsted Grotesk | **20 · 19 · 18 · 17 · 15 · 13** (6 Stufen), Gewicht 400/500 | **1,35 · 1,40 · 1,45 · 1,50** | Lead/Untertitel 20, Fließtext 19, Arbeitsschritt 18, Stückliste und Karten 17, Variantenbeschreibung 15, Kleingedrucktes Mehl 13 |
| Martian Mono | 13 · 12 · 11 · 10 · 9 | 1,0–1,6 | Mengen 13, Kicker 12, Footer 11, Zeiten/Pos. 10, Schriftfeld-Label und Zeitplan-Legende 9 |
| Rock Salt | 17 · 16 · 15 · 14 · 13 · 11 | 1,2–1,5 | Laib-Notiz 17, Wortmarken-Notiz 16, „foto folgt“ 15, Randnotizen 14, Starter-Notiz 13, Zeitplan-Notizen 11 |

Handy 390: Display 64 · 52 · 47 · 40 · 34 · 30 · 28 · 26 · 24 · 22 · 18 · 17 · 16 · 14; Schibsted 18 · 17 · 16 · 15 · 13; Mono **9** · 10 · 11 · 12 · 13 (ASCII-Glas 7,6); Rock Salt 15 · 14 · 13 · 12 · 11.

Tokens dafür gibt es nur vier: `--fs-body` 19/16, `--fs-mono` 12, `--fs-hand` 15, `--section-heading-size` 56/34. Alle anderen Größen stehen fest im Komponenten-CSS (rund 45 Stellen), z. B. `HomeLessons.astro` 72 px, obwohl der Token 56 sagt.

**Zeilenlänge** (Zeichen pro Zeile, gemessen):

| Text | 1512 | 1280 | 390 |
|---|---|---|---|
| Arbeitsschritt | 54–60 | 48–53 | 40–43 |
| Intro-Lead | 63 | 59 | 42 |
| FAQ-Antwort | 75–81 | 75–81 | 45–49 |
| Über pH4 | 84–87 | 78–81 | 42–44 |
| Datenschutz | 81–84 | 81–84 | 47–49 |
| Starter-Texte | 58–81 | 52–81 | 46–49 |

### 1.2 Hierarchie der Überschriften

| Seite | Desktop | Handy |
|---|---|---|
| Start | H1 pH4 387 · H2 „Erst der Starter“ 120 · „Rezepte“ 40 · „Mehle“, „Welches Mehl …“, „Was ich gelernt habe“ 72 · H3 Themen 56 · Fragen 40 · „Über pH4“ **40** · Unterüberschrift 24 | 168 · 64 · 34 · 34 · 28 · 22 · 34 · 24 |
| Rezept | H1 120 · „Stückliste“ 30 · „Arbeitsplan“, „Beispiel-Zeitplan“, „Rezept zum Mitnehmen“ 56 · Phasen 34 | 64 · 34 · 34 · Phasen 28 |
| Starter | H1 120 · „Fütterung“ 30 · „So füttere ich ihn“ 56 · H3 24 · „Merkhilfe“ 30 | 64 · 24 · 34 · 24 · 24 |
| Datenschutz | H1 120 · H2 30 | 64 · 30 |
| 404 | „404“ 172 · H1 68,8 | 96 · 40 |

### 1.3 Abstände, die tatsächlich vorkommen

Tokens: `--space-2xs` 6, `-xs` 12, `-s` 20, `-m` 28, `-l` 48, `-xl` 96, `-2xl` 120. Benutzt werden sie 88-mal. Daneben stehen im CSS feste Werte: 2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 13, 14, 15, 16, 18, 20, 22, 24, 26, 28, 30, 32, 34, 36, 40, 44, 48, 56, 57, 63, 64, 72, 120, 146 px. Am häufigsten: 12 (47×), 8 (44×), 10 (35×), 6 (33×), 16 (30×), 14 (29×).

**Abstand zwischen Sections** (gemessen, Unterkante bis Oberkante):

| Stelle | 1512 / 1280 | 390 |
|---|---|---|
| Start: Intro → Starter → Rezepte → Mehl-Blatt → FAQ | 120 | 30 / 30 / 30 / 34 |
| Start: FAQ → Über pH4 | **96** | **36 + 30** |
| Rezept: Arbeitsplan → Zeitplan → PDF | 120 | 34 |
| Seitenende vor dem Footer | Start 120, Rezept 120, **Starter 96, Datenschutz 96** | Start **120**, Rezept 36, Starter **96**, Datenschutz **96** |
| Überschrift → Inhalt (Section-H2) | 14–24 | 7–28 |

### 1.4 Farben, die tatsächlich vorkommen

| Farbe | Rolle | Anmerkung |
|---|---|---|
| #111111 Tinte | Text, Rahmen 2 px, Balken | 1200 Textstellen |
| #E9E7E2 Papier | Pill, Tags, Text auf Tinte | |
| #ECEAE4 `--sheet` | Blätter, Karten, „foto folgt“-Fläche | |
| #4A4845 muted | Kartenbeschreibungen, „gefüttert“, „fällt wieder zusammen“ | Kontrast auf Beton ca. 4,5:1, nur in großer Schrift |
| #3A3A3A Bleistift | alle Rock-Salt-Notizen | |
| #B7B5B0 Beton | Kartenrahmen 1 px, gepunktete Führungslinien, Platzhalter-Rahmen | |
| #FFFFFF | Chips im Zeitplan | kein Token |
| rgba(17,17,17, **0,25 / 0,30 / 0,35**) | dünne Linien (Stückliste, Arbeitsplan Desktop, Arbeitsplan Handy) | drei Werte für dieselbe Aufgabe |
| #2E2E2E | Caveat im PDF | kein Token, knapp neben Bleistift |
| #1A35C4 Akzent | siehe unten | |

**Akzent (Klein-Blau), gezählt pro Seite (1512):**

| Seite | Anzahl | Was |
|---|---|---|
| Rezept BR-01 | 4 (+ Maßlinie) | aktiver Mehl-Umschalter, aktiver Plan, „andere menge“, „genießen“ |
| Starter | 1 (+ Maßlinie) | „verdoppelt, jetzt backen“ |
| Start | **37** (+ Maßlinie) | 1 Starter-Stufe, 6 „ging schief“, **30 im Mehl-Blatt**: Kopfzeile „ALLES ZUM MEHL“, 7 Kartentitel, 10 Eiweißwerte, 16 Brot-Links (aufgeklappt) |
| PDF | 3 Arten | Unterstreichung der Tageszeiten, Ring um einen Wert, Tipp |
| OG | 0 | |

Auf den Rezept- und Starterseiten ist der Akzent selten und wirkt. Auf der Startseite sammelt sich fast alles Blau als kleiner Text im Mehl-Blatt.

### 1.5 Radien, Schatten, Verläufe

| Element | Radius | gemäß `radii.css` |
|---|---|---|
| Menükarte (`.menu-card`) | 20 px | eigener Radius |
| Kartenzeile beim Hover | 11 px | 20 − 8 − 1 = 11, richtig |
| Rahmen ums Mühlenvideo | 7 px | 20 − 12 − 1 = 7, richtig |
| Video im Rahmen | 1 px | 7 − 4 − 2 = 1, richtig, aber unsichtbar |
| Alles andere | 0 | |

- Schatten: nur die Prägung der Wortmarke (`drop-shadow`, erlaubt). Keine `box-shadow`, kein `text-shadow`.
- Verläufe: nur technische Flächen (Schraffur im Zeitplan, einfarbige Füllung des Starter-Buttons, Millimeterpapier). Keine dekorativen Verläufe.
- Rahmenstärken: 2 px Tinte (282×) und 1 px (419×). Dazu die Ausnahme 1 px Beton bei den Menükarten.

### 1.6 Handschrift und Signatur-Effekte

| Seite | Rock-Salt-Elemente (1512) |
|---|---|
| Start | 3 Notizen + bis zu 4 × „foto folgt“ (Hover-Vorschau) |
| Rezept | 3–5 Randnotizen, 1 Schlusssatz, 5–8 Zeitplan-Notizen, 0–2 × „foto folgt“ = **9 bis 16** |
| Starter | 3 Notizen |
| PDF | 1 Tipp (Rock Salt 12 px, Gewicht 500) + Caveat für den ganzen Text |

Signatur-Effekte: Stippling-Laib (Start, 404, alle 9 Link-Vorschauen, Favicon), ASCII-Glas (Start, Starter), Halftone-Kante in der Einblendung, Dither im Zeitplan.

---

## 2. Befunde

Schwere: **muss** = bricht eine Leitlinie oder SPEC deutlich, **sollte** = sichtbare Unstimmigkeit, **kann** = Feinschliff. Ein „muss“ habe ich nicht gefunden.

| ID | Seite | Breite | Screenshot | Was | Leitlinie | Schwere |
|---|---|---|---|---|---|---|
| D-01 | Start, Mehl-Blatt | alle | `d1512-mehl_-0` bis `-3`, `m390_-3` | 30 von 37 blauen Elementen der Startseite sind kleine Texte im Mehl-Blatt: Kopfzeile, 7 Kartentitel (Mono 12, gesperrt, Großbuchstaben), 10 Eiweißwerte, 16 Brot-Links. Das Blau verliert hier seine Signalwirkung („aktiv“, „ging schief“, „genießen“). SPEC §1: Akzent nur für große Elemente. | 2, 8 | sollte (Valentin fragen, die Menükarten sind entschieden) |
| D-02 | Start, Mehl-Blatt | alle | `d1512-mehl_-0` | Zwei Entscheidungen widersprechen sich: `radii.css` (Block 42, Regel 1) sagt „eine Box in einer eckigen Box bleibt eckig“. Seit Block 76 stehen die runden Menükarten (20 px) im eckigen Blatt (2 px Tinte). Dazu drei Rahmenarten in einem Blatt: eckig 2 px Tinte, rund 1 px Beton, rund 2 px Tinte (Video). Die Karten haben dieselbe Fläche wie das Blatt (`--sheet`), sie werden nur durch die graue Linie sichtbar. | 8, Block 42 | sollte (Valentin fragen) |
| D-03 | Start | alle | `d1512_-3`, `d1512_-6` | Die beiden gleich gebauten Blätter haben verschiedene Köpfe: Mehl-Blatt mit blauer Kopfzeile und 72-px-Überschriften, „Über pH4“ ohne Kopfzeile und mit 40 px. Ohne erkennbaren Grund. | 8 | sollte |
| D-04 | alle | alle | – (Messung 1.1) | Typografie ohne Skala: 15 Display-Größen, 6 Fließtextgrößen, 4 Zeilenhöhen. Nahe Doppelungen: 14/16/18/20, 24/26, 40/44, 68,8/72. Fast alles fest im Komponenten-CSS, der Token `--section-heading-size` (56) wird auf der Startseite mit 72 überschrieben. | 2 („klares Raster“), 8 | sollte |
| D-05 | Rezept | 1512, 1280, 390 | `d1512_rezepte_br-01-weizenbrot_-0`, `d1280_rezepte_br-03-roggenmischbrot_-0` | Zwei Umschalter in Sichtweite, zwei Maße: Mehl 52 px hoch, Beschriftung 20 px; Plan 34 px hoch, Beschriftung 16 px. Handy 56 gegen 44 px. SPEC §5.3 beschreibt beide gleich („square segments“). | 8, 1 | sollte |
| D-06 | Starter, 404 | alle | `d1512_starter_-2`, `d1512_404.html-0` | Rahmen-Buttons in zwei Größen: „So füttere ich ihn“ und „PDF laden“ 62 px / 30 px, „Zu allen Rezepten“ 38 px / 18 px. Der kleine wirkt neben 120-px-Titeln verloren. | 8 | sollte |
| D-07 | Start, Starter, Datenschutz | alle | Messung 1.3 | Section-Abstände nicht einheitlich: Desktop überall 120, nur FAQ → Über pH4 96 und Seitenende auf Starter/Datenschutz 96. Handy: 30, 34 und 36 zwischen Sections (Block 71 sagt 30 „wie zwischen den anderen“), Seitenende 120 / 96 / 36. | 2 | sollte |
| D-08 | Start (Hover), Rezepte ohne Foto | 1512, 1280, 390 | `m390_-2`, `d1280_rezepte_br-03-roggenmischbrot_-0`, `d1512_rezepte_br-06-focaccia_-1` | „foto folgt“ steht in Rock Salt. Das ist ein technischer Platzhalter, keine persönliche Erfahrung. Auf einer Rezeptseite ohne Foto steigen die Handschrift-Elemente damit auf bis zu 16. Die hellen, leeren Flächen mit kleiner Handschrift sind auf BR-03, BR-04, BR-06, BR-07 die hellste Fläche im ersten Bildschirm. | 4 | sollte |
| D-09 | alle | 390 | `m390_-0` | Menü-Knopf „rezepte +“ in Mono 9 px (Desktop 10). SPEC: Mono am Handy 10 px; P-11 hat die Umschalter-Labels schon auf 10 gehoben. Ebenso die Zeitplan-Legende mit 9 px (Desktop und Handy). | 1 | sollte |
| D-10 | BR-03, BR-05 | 1280 | `d1280_rezepte_br-03-roggenmischbrot_-1` | „Weizenmehl T65/T55/550 S-Fit“ bricht in der Stückliste nach „S-“ um („S-“ / „Fit“). Gemessen: BR-03 und BR-05 (auch „(Kochstück)“) bei 1280. P-14 hat das nur im PDF behoben. | 1 | sollte |
| D-11 | Starter, Merkhilfe | alle | `d1512_starter_-2` | Spaltenkopf „fütterung“ steht links (x 904), die Werte „1:1:1“ rechtsbündig (bis x 1306). Kopf und Werte stehen 340 px auseinander. „peak nach ca.“ bricht in zwei Zeilen. | 1 | sollte |
| D-12 | Starter | 1512, 1280 | `d1512_starter_-0` | Im ersten Bildschirm ist die rechte Hälfte neben „STARTER“ leer (ca. 800 × 300 px Beton). Das Glas beginnt erst darunter. Auf allen anderen Seiten mit großem Titel steht rechts ein Bild. | 2 | sollte (Valentin fragen) |
| D-13 | Start, FAQ | 390 | `m390_-3` | Das Etikett „ging schief“/„abkürzung“ steht am Handy zwischen Frage und „+“ und nimmt der Frage ein Drittel der Breite. Fragen brechen deshalb in drei Zeilen. Am Desktop steht es links in einer eigenen Spalte. | 1 | kann |
| D-14 | Rezept | 1512, 1280 | `d1512_rezepte_br-01-weizenbrot_-0` | Die Variantenbeschreibung unter den Umschaltern steht in 15 px, kleiner als jeder andere Inhaltstext der Seite (Schritt 18, Stückliste 17). Sie erklärt aber gerade den Unterschied der Mehle. Ebenso das Kleingedruckte im Mehl-Blatt mit 13 px. | 1 | kann |
| D-15 | Start (FAQ, Über pH4), Datenschutz | 1512, 1280 | `d1512-faq-open`, `d1512_-7` | Zeilenlänge 81 bis 87 Zeichen bei längeren Texten (Über pH4, Datenschutz). Angenehm sind etwa 60–75. | 1 | kann |
| D-16 | alle, PDF | alle | Messung 1.4 | Kleine Farb-Streuung: dünne Linien mit drei Deckkräften (0,25 / 0,30 / 0,35), Chips in reinem Weiß ohne Token, Caveat im PDF in #2E2E2E statt Bleistift #3A3A3A. | 2 | kann |
| D-17 | 404 | 1512, 1280 | `d1512_404.html-0` | Der Footer schwebt in der Mitte, darunter rund 220 px leerer Beton. Der flache Laib ragt 27 px über den rechten Seitenrand. | 8 | kann |
| D-18 | Link-Vorschauen | 1200 × 630 | `og_og_starter_-0`, `og_og_br-05-sauerteig-toast_-0` | Alle 9 Vorschauen zeigen denselben runden Stippling-Laib, auch Starter, Toast, Focaccia und Ciabatta. Die Signatur wird so zum Muster. (SPEC kennt das Toast-Problem.) Beim Starter wäre das ASCII-Glas die passende Signatur. | 6, 8 | kann (Valentin fragen) |
| D-19 | PDF | A4 | `a4_pdf_br-01-weizenbrot_-0` | Der Tipp in Rock Salt ist mit 12 px die kleinste Schrift auf dem Blatt, in Blau, und mit `font-weight: 500` gesetzt. Rock Salt gibt es nur in 400, der Browser fettet künstlich. Ausgedruckt schwer lesbar. | 1, 4 | kann |
| D-20 | Start, FAQ | 390 | `m390_-3` | Drei Ebenen in fast derselben Schrift: „Was ich gelernt habe“ 34, Thema 28, Frage 22, alle Display 900 in Großbuchstaben. Am Desktop trägt 72/56/40, am Handy kaum. SPEC legt 28 px fest. | 2 | kann (Valentin fragen) |

**Offen, schon bei Valentin (keine neuen Vorschläge):** F-18 gleiche Randnotizen „autolyse …“ und „das salz …“ auf allen 7 Rezepten (auch Toast und Focaccia), F-19 Focaccia-Notiz, F-23 Handschrift mit Großbuchstaben, F-24/F-41 Mono-Zeilen mit Großbuchstaben (auch im Starter-Vorschaubild), F-35 Bildunterschrift unter „foto folgt“, F-38b Lücke neben dem Mühlenvideo (bei 1512 sichtbar in `d1512-mehl_-0`), sichtbare `TODO(valentin)` (Maße, Backzeit-Hinweis, E-Mail).

---

## 3. Vorschläge

Verfeinern, nicht umbauen. Reihenfolge nach Wirkung.

### V-01 Schrift-Skala als Tokens (zu D-04, D-05, D-06, D-14)
- **Datei:** `src/styles/tokens.css`, danach die Komponenten.
- **Ziel:** sechs Display-Stufen und vier Text-Stufen als Tokens:
  - `--fs-display-xs: 16px` (detail, genießen: 14 → 16)
  - `--fs-display-s: 20px` (Umschalter, kleiner Button 18 → 20)
  - `--fs-display-m: 30px` (Buttons, Stückliste-Kopf; Schriftfeld 26 bleibt als begründete Ausnahme, weil das Feld eng ist)
  - `--fs-display-l: 40px` (FAQ-Fragen, „Rezepte“, „+“ 44 → 40)
  - `--fs-display-xl: 56px` (Section-Überschriften der Rezept- und Starterseite, Themen der FAQ)
  - `--fs-display-2xl: 72px` (Section-Überschriften der Startseite)
  - Text: `--fs-lead: 20px`, `--fs-body: 19px`, `--fs-table: 17px`, `--fs-small: 15px`.
- **Konkret:** Variantenbeschreibung 15 → 17 (`[slug].astro` Zeile 448, nur wenn die Stückliste bei 1280 × 800 im ersten Bildschirm bleibt; sonst lassen), Kleingedrucktes Mehl 13 → 15, Zeilenhöhe Fließtext überall 1,45, nur Tabellen 1,35.
- **Wirkung:** dieselbe Rolle hat überall dieselbe Größe; neue Teile greifen zu einem Token statt zu einer neuen Zahl.
- **Risiko:** Größen nahe am Above-the-fold-Test (Rezeptkopf, Umschalter). Pro Stufe einzeln umstellen und testen.

### V-02 Ein Maß für beide Umschalter (zu D-05)
- **Datei:** `src/components/PlanToggle.astro`, `RecipeToggles.astro`.
- **Ziel:** Plan-Umschalter Beschriftung 16 → 20 px (`--fs-display-s`), Höhe am Desktop 34 → 40 px; Mehl-Umschalter bleibt (er trägt zwei Zeilen). Am Handy beide mit 44 px Mindesthöhe, Beschriftung beide 17.
- **Wirkung:** Die zwei Schalter lesen sich als ein System. Prüfen, dass „Arbeitsplan“ und der Umschalter in einer Zeile bleiben und die Stückliste bei 1280 × 800 im ersten Bildschirm.

### V-03 Ein Rahmen-Button (zu D-06)
- **Datei:** `src/components/Button.astro` (Zeile 73).
- **Ziel:** die kleine Größe `18px / 8px 12px` entfällt; „Zu allen Rezepten“ (Starter, 404) nimmt die Größe von „PDF laden“ (30 px, 14 px / 20 px Innenabstand, 62 px hoch). Falls zu groß neben der Merkhilfe: eine Zwischenstufe 20 px / 44 px hoch, dann aber für alle sekundären Buttons dieselbe.
- **Wirkung:** zwei statt drei Button-Gestalten (Rahmen, Starter-Füllung), passend zu SPEC §3.

### V-04 Akzent im Mehl-Blatt zurücknehmen (zu D-01) – Valentin fragen
- **Datei:** `src/styles/menu-card.css`, `src/components/HomeSheet.astro`.
- **Vorschlag:** Kartentitel (`.menu-card__title`) und Eiweißwerte (`.menu-card__value--spec`) in Tinte statt Blau; die Kopfzeile „ALLES ZUM MEHL“ in `--muted`. Die Brot-Links bleiben die einzige blaue Stelle im Blatt, weil sie klickbar sind.
- **Wirkung:** auf der Startseite bleiben rund 23 statt 37 blaue Elemente, davon 16 Links. Das Blau bedeutet wieder „hier passiert etwas“.
- **Alternative, falls die blauen Werte bleiben sollen:** nur die Kartentitel in Tinte (7 Stellen weniger).

### V-05 Mehl-Blatt: eckig oder rund entscheiden (zu D-02) – Valentin fragen
- Zwei Optionen, beide nur CSS:
  1. **Regel 1 gilt:** Im eckigen Blatt werden die Karten eckig (`--radius-card` im `.home-sheet` auf 0, Zeilen und Video folgen von selbst über `concentric`). Kartenrahmen 1 px in `rgba(17,17,17,.3)` wie die anderen dünnen Linien.
  2. **Runde Karten bleiben:** dann eine Ausnahme in `radii.css` dokumentieren („Menükarten sind die äußere Box, auch im eckigen Blatt“).
- Empfehlung: Option 1. Sie folgt der eigenen Regel, und das Blatt bekommt eine Rahmensprache statt drei.

### V-06 Beide Blätter mit demselben Kopf (zu D-03)
- **Datei:** `src/pages/index.astro` (`.home-about`), `HomeSheet.astro`.
- **Ziel:** „Über pH4“ mit derselben Überschriftgröße wie „Mehle“ (72 / Handy 34) oder beide Blätter ohne blaue Kopfzeile. Ich empfehle: Größe angleichen, Kopfzeile nur beim Mehl-Blatt (es fasst zwei Teile zusammen, „Über pH4“ nicht).
- **Wirkung:** gleich gebaute Blätter sehen gleich aus.

### V-07 Section-Abstände als zwei Tokens (zu D-07)
- **Datei:** `tokens.css` neu `--section-gap: 120px` (Handy `30px`), dann `HomeLessons.astro` (`padding-bottom: var(--space-xl)` → `--section-gap`; Handy `34px 0 36px` → `30px 0`), `HomeFoldSection.astro`, `starter.astro`, `datenschutz.astro`, `index.astro` (`.home-about` Handy-Ende 120).
- **Ziel:** Desktop überall 120, Handy überall 30, Seitenende vor dem Footer überall gleich (Desktop 120, Handy 48).
- **Wirkung:** ein gleichmäßiger Takt auf allen Seiten, wie in Block 71 und 76 gewollt.

### V-08 „foto folgt“ in Mono (zu D-08)
- **Datei:** `src/components/PhotoPlaceholder.astro` (Zeile 40, `font-size: var(--fs-hand)`).
- **Ziel:** Beschriftung in Martian Mono 11 px, klein geschrieben, Tinte, ohne Drehung, wie das schon vorhandene `.photo-pending-tag` in `base.css`. Fläche: statt heller Papierfläche das Millimeterpapier (`.mm-paper`) oder `--concrete` mit 1 px Rahmen, damit der leere Rahmen nicht die hellste Fläche der Seite ist.
- **Wirkung:** Handschrift bleibt für Valentins Erfahrungen (Leitlinie 4); pro Rezeptseite bis zu zwei Rock-Salt-Elemente weniger. Der Platzhalter liest sich als technischer Plan-Hinweis.

### V-09 Kleinste Mono-Schrift 10 px (zu D-09)
- **Dateien:** `src/components/MorphNav.css` (Handy-Toggle 9 → 10 px), `ScheduleBar.css` (Legende 9 → 10 px).
- Das Schriftfeld bleibt bei 9 px (entschieden, F-37).

### V-10 „S-Fit“ nicht trennen (zu D-10)
- **Datei:** `PartsList.astro` (Ausgabe des Zutatennamens).
- **Ziel:** dieselbe Lösung wie P-14 im PDF (Wort-Verbinder nach dem Bindestrich, `S-⁠Fit`) auch auf der Website, inklusive Handy-Blatt.

### V-11 Merkhilfe-Kopf über seine Werte (zu D-11)
- **Datei:** `src/pages/starter.astro` (Merkhilfe-Tabelle).
- **Ziel:** Spaltenkopf „fütterung“ rechtsbündig wie seine Werte (`text-align: right`); „peak nach ca.“ → `white-space: nowrap` oder Spalte etwas breiter.

### V-12 Starter-Kopf füllen (zu D-12) – Valentin fragen
- Option A (klein): Glas und Stufen eine Zeile höher holen, sodass das Glas rechts neben Titel und Text steht und die Stufen darunter über die volle Breite laufen.
- Option B (ohne Umbau): den leeren Raum über dem Glas verkleinern (die Glasgrafik beginnt rund 40 px unter dem Kopf, das Glas selbst erst etwa 110 px darunter), damit Glas und Stufen im ersten Bildschirm ganz zu sehen sind.

### V-13 Kleinere Punkte (kann)
- **D-13:** Am Handy das Etikett über die Frage setzen (eigene Zeile, links), die Frage bekommt die volle Breite. Datei `FaqItem.astro`.
- **D-15:** `max-width: 68ch` für Fließtext in Über pH4, FAQ-Antworten und Datenschutz.
- **D-16:** ein Token `--rule-hair: rgba(17,17,17,.3)` für alle dünnen Linien; `--chip: #fff` als Token; Caveat im PDF in `--pencil`.
- **D-17:** 404: `.page` als Spalte mit `min-height: 100svh`, Footer `margin-top: auto`; Laib mit `max-width: 100%` im Raster.
- **D-19:** PDF-Tipp 12 → 14 px, `font-weight: 400`. Vorher prüfen, ob alle 120 Blätter auf eine Seite passen (F-40 zeigt, wie knapp das ist).
- **D-18 (Valentin fragen):** Vorschaubild des Starters mit dem ASCII-Glas statt des Laibs; für Toast, Focaccia und Ciabatta das Vorschaubild ohne Laib (nur Typografie), bis es passende Zeichnungen gibt.
- **D-20 (Valentin fragen):** am Handy Themen-Überschrift 28 → 24 px oder „Was ich gelernt habe“ 34 → 40 px, damit drei Ebenen unterscheidbar bleiben.

---

## 4. Was stark ist (behalten)

- **Rezeptseite als Bauplan.** Stückliste, Schriftfeld, Detail-Rahmen und „Noch Fragen?“ teilen sich eine Sprache: 2 px Tinte, schwarze Kopfzelle, Millimeterpapier nur dort, wo gemessen wird. Das ist die Idee aus dem Brief in Reinform.
- **Akzent auf den Rezept- und Starterseiten.** 4 blaue Stellen pro Rezeptseite, alle mit Bedeutung (aktiv, Link, genießen, Maßlinie). Genau „selten und deshalb wirksam“.
- **Keine Effekte.** Keine Schatten außer der erlaubten Prägung, keine dekorativen Verläufe, keine Unschärfe. Radien nur dort, wo `radii.css` sie rechnet, und die Rechnung stimmt.
- **Arbeitsplan.** Phasen 34 px Display, Arbeitsgang-Nummern, Dauer rechts in Mono, Linien 2 px zwischen Phasen und 1 px zwischen Schritten: klare Hierarchie, gut aus Entfernung lesbar (Leitlinie 1).
- **Typografie im Großen.** Die riesige Wortmarke, die 136-px-Rezeptliste und die 120-px-Seitentitel tragen die Seiten, wie Leitlinie 2 es will. Die Schablonenschrift bleibt für Codes und Wortmarke reserviert.
- **Signaturen am richtigen Ort.** Stippling-Laib im Intro und ASCII-Glas beim Starter sind echte „besondere Momente“; Dither und Schraffur im Zeitplan haben eine Bedeutung (Teig, Kühlschrank, Starter).
- **PDF.** Konkret-Seitenleiste, Caveat auf Millimeterpapier, ein Ring, blaue Unterstreichung der Tageszeiten: wenig Mittel, klar ein Notizzettel von Valentin.
- **Farbpalette.** Praktisch nur die fünf Tokens plus Beton; kein Lila, kein Grau-Wildwuchs.
