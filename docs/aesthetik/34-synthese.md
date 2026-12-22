# Ästhetik-Runde: Synthese aus Valentins Feedback

Agent 34 „Synthese-Skizzen“, Stand 2026-12-21. Modell: Opus. Nur Skizzen. Auf der echten Seite ändert sich nichts.

**Entscheidung (Valentin, 2026-12-22):** „Die Synthese-Skizzen von Agent 34: Davon nehmen wir nichts.“ Keine der drei Richtungen wird gebaut. Dieses Dokument bleibt als Archiv.

## Oberste Leitlinie

Wortlaut von Valentin (2026-12-19). Gilt vor allem anderen.

> Was pH4 ist:
>
> - ein persönliches Notizbuch und eine Rezeptsammlung meiner eigenen, erprobten Sauerteig-Rezepte
> - optisch, stilistisch und ästhetisch verbindet es den Stil technischer Zeichnungen und eine brutalistische, minimalistische, moderne Ästhetik mit der traditionellen Handwerkskunst des Sauerteigbackens
>
> Ästhetik ist das wichtigste Wort. Nicht nur im Stil technischer Zeichnungen bleiben (das auch), sondern immer die Ästhetik der Seite im Blick haben: Brutalismus, Minimalismus, Inspiration aus Architektur, Mode und Kunst. Und im Kontrast dazu das Thema, die traditionelle Backkunst des Sauerteigs, in diese neue Ästhetik und technische Bildsprache übersetzen.

## Grundlage

- Einzige Grundlage ist Valentins Feedback im Wortlaut (progress.md, Abschnitt „Valentin's feedback on the nine whole-page directions“). Zitate unten sind wörtlich.
- Verwendet werden nur drei Quellen, weil nur sie ein „ja, das“ bekommen haben: **Monolith**, **a1 Fachblatt** und **a3 Kopierheft**.
- **b3 Tafel:** „es sind ein paar coole Ideen drin … konkret übernehmen möchte ich aber nichts.“ Deshalb ist aus b3 nichts übernommen. Keine Karten, kein Schriftfeld, keine Tafeln.
- Bauplan, Katalog, a2 Fahrplan, b1 Raster und b2 Magazin sind nicht verwendet.
- Was er bemängelt hat und hier vermieden wird:
  - Monolith: „die vielen großen schwarzen Blöcke“ und „weil die Schriftstile alle gleich sind, heben sich die Bereiche … nicht voneinander ab“.
  - a3: „Die Typografie ist etwas too much.“
  - b1: „unnötig viel Freiraum, und der Rest ist dafür gequetscht“.
- Ausgangsstand: die Seite mit allen übernommenen Fassungen. Also Thema 1 Rohbau, der Laib 2202a, das gezeichnete Glas 2203c, „foto folgt“ als Rahmen (2207a), der Zeitplan mit schwarzem Kühlschrank und hellem Ofen (2211b), die Nummern an den Zeichnungen (2212a), der Anhänger, die Schrift-Fassungen 2401a bis 2408a, die neue Seite /mehl/ und seine Handschrift „Leonie Handschrift“.
- Nicht zurückgeholt: generierte Körnung, schwarzer Backschritt, Varianten des Mehlblatts, Chargenzettel, Plotter.

## Kurz

| Richtung | Die Seite ist … | Zutaten |
| --- | --- | --- |
| s1 Plakat und Heft | oben ein Plakat, darunter einzelne Seiten aus seinem Heft | Monolith (Kopf, Plakatschrift, Mühlen-Video), a3 (einzelne Notizbuchseiten, andersfarbig, herausgerissen) |
| s2 Bogen | ein einziger Bogen Papier auf dem Beton, gesetzt wie ein Fachblatt | a1 (Wärme, Aufgeräumtheit, Übersichtlichkeit, nicht überladen, mehr Abstände) |
| s3 Plakat über dem Bogen | Kopf als Plakat, darunter der Bogen aus s2, einmal pro Seite eine herausgerissene Heftseite | Monolith + a1 + a3, die Mischung |

Meine Empfehlung: **s3**. Begründung am Ende.

## Die Skizzen

- 18 Bilder in `.shots/aesthetik/34/` (nicht im Repo), ganze Seiten bei 1512 und 390 px:
  - `s1-plakat-heft-{home,rezept,mehl}-{1512,390}.png`
  - `s2-bogen-{home,rezept,mehl}-{1512,390}.png`
  - `s3-plakat-bogen-{home,rezept,mehl}-{1512,390}.png`
- Zum Vergleich der heutige Stand mit allen übernommenen Fassungen: `.shots/aesthetik/34/heute/{home,rezept,mehl}-1512.png`.
- Es sind statische Nachbauten, keine Bildschirmfotos der Seite. Quellen in der Arbeitskopie `$TMPDIR/ae-34/s34/` (`s1.mjs`, `s2.mjs`, `s3.mjs`, `lib34.mjs`, gebaut mit `build34.mjs`, aufgenommen mit `shot.sh`).
- Echt sind: alle Texte, Mengen, Zeiten und Eiweißwerte, die Fotos, die Schriften (auch seine Handschrift), der Laib 2202a, das Glas 2203c, der Anhänger, der Zeitplan 2211b, die Arbeitsschritt-Zeichnungen mit Nummern (2212a), die Mehltüten und Brot-Zeichnungen der Mehl-Seite. Die Zeichnungen sind aus der gebauten Seite (Ästhetik-Build mit den übernommenen Fassungen) ausgeschnitten.
- Rezeptseite: Weizenbrot in der Fassung Landbrot, weil es dazu Fotos gibt (290 g 550 S-Fit, 285 g 1050, 375 g Wasser, 120 g Starter, 11 g Salz).
- Kein Foto ist beschnitten, gefärbt oder gefiltert. Jedes Foto steht in seinem eigenen Seitenverhältnis. Die Mühle ist das Standbild des Videos (`muehle-windotter-poster.jpg`).
- Bei 390 px läuft keine Seite seitlich über (geprüft: `scrollWidth` gleich Fensterbreite, alle 9 Seiten).
- Bewegung ist nicht gebaut, nur beschrieben.
- Keine Verläufe, kein Glühen, kein Emoji, kein Lila, keine Schatten. Die Linien im Heftpapier sind harte, gedruckte Linien.

### Neue Wörter (Entwürfe)

Alles hier ist Vorschlag und auf den Bildern mit „entwurf“ markiert, wo es im Text steht.

| Wo | Neue Wörter |
| --- | --- |
| alle | Kopfzeile über dem Plakat (s1, s3): „notizbuch für sauerteig“, „7 brote · stand 12/2026“, „BR-01 · rezepte“, „MH-00 · mehl“, „3 mühlen · 10 mehle“ |
| s1, s3 | Seitenzahlen auf den Heftseiten: „ST-00 / 1“, „BR-01 / 1 … 3“, „MH-00 / 1 … 3“; „ST-00 / aus dem heft“, „BR-01 / zum mitnehmen“, „MH-00 / zettel“ |
| s1 | Notiz am Zeitplan: „diese seite reiße ich raus und hänge sie an den kühlschrank“ (Entwurf in seiner Hand, muss er selbst schreiben) |
| s1, s3 Mehl | „Ich achte beim Mehl vor allem auf das Eiweiß. Deshalb steht es bei jedem Mehl dabei.“ (sein Punkt 6 der Mehl-Rückmeldung), „molen de windotter · video“ |
| s1, s2, s3 Mehl | „Zu den Rezepten →“, „Zum Starter →“ (sein Punkt 7) |
| s2, s3 | Randspalte: „laib, licht von links“, „BR-01 bis BR-07“, „24 fragen“, „über“, „pdf“; Bildunterschriften „foto Landbrot, ganzer Laib.“, „detail Krume vom Landbrot.“, „video Molen de Windotter.“; „fünf tüten, zehn mehle“; Tabellenköpfe „zeit / zustand“, „menge / zutat“, „mühle / mehl / eiweiß / wofür“, „brot / mehle / was daraus wird“; im Finder „fehlt: …“ |
| s1 | „24 fragen“, „weiterlesen +“ |

Die Kapiteltitel, Halbsätze und Übergänge der Mehl-Seite sind die heutigen Entwürfe aus `src/content/site.ts`.

---

## s1 Plakat und Heft

### Die Idee

Jede Seite beginnt mit einem Plakat: ein Wort in voller Breite, wie im Kopf von Monolith. Darunter liegen einzelne, aufgeräumte Seiten aus seinem Notizbuch auf dem Beton. Manche sind andersfarbig, eine pro Seite ist herausgerissen, und zwar dort, wo man sie wirklich herausreißen würde.

### Welches Feedback es aufnimmt

- Monolith: „Den oberen Bereich (Kopf) und die Plakatschrift finde ich sehr cool, auch auf der Rezeptseite.“ → Plakat nur im Kopf, auf allen drei Seiten.
- Monolith: „Vorstellbar: einzelne obere Sections etwas mehr in diesem Stil“. → Nur der Kopf ist Monolith. Darunter nicht.
- Monolith: „Auf der Mehl-Seite gefällt mir nur, wie das Mühlen-Video aussieht.“ → Die Mühle als Band: Bild links, schwarze Fläche rechts mit Text und Handschrift. Das ist der einzige schwarze Block der Mehl-Seite.
- Monolith: „die vielen großen schwarzen Blöcke“ machen es „unruhig“. → Sonst keine schwarzen Flächen.
- Monolith: „weil die Schriftstile alle gleich sind, heben sich die Bereiche (z. B. Starter und Rezepte) nicht voneinander ab“. → Jeder Bereich hat eine eigene Schriftrolle (siehe Schrift).
- a3: „Die einzelnen, relativ aufgeräumten, manchmal andersfarbigen Notizbuchseiten gefallen mir.“ → Jeder Bereich ist eine Seite. Zwei Papiertöne.
- a3: „Idee: vereinzelt mit herausgerissenen Seiten auch auf unserer Seite arbeiten.“ → Eine herausgerissene Seite pro Seite.
- a3: „Die Typografie ist etwas too much.“ → Keine Doppeldrucke, keine zweite Farbe in der Schrift, kein Plakat unterhalb des Kopfs (außer der Rezeptliste, die es heute schon gibt).

### Zutaten

| Aus | Zutat |
| --- | --- |
| Monolith | Kopf mit Plakatschrift über die Breite; Mühlen-Band mit schwarzer Seite |
| a3 Kopierheft | einzelne Notizbuchseiten; andersfarbige Seite; herausgerissene Seite |
| heute | Beton Rohbau, Rezeptliste in Big Shoulders, Glas, Anhänger, Zeitplan, Zeichnungen, Handschrift, Pill-Menü |

### Raster, Schrift, Farbe

- **Raster:** 12 Spalten, Abstand 48 px, Rand 40 px, Inhalt höchstens 1432 px. Am Handy eine Spalte, Rand 18 px. Die Seiten haben innen 44 / 48 px Abstand (Handy 30 / 18 px).
- **Schrift:**

| Rolle | Schrift | 1512 | 390 |
| --- | --- | --- | --- |
| Plakat „PH4.“ | Big Shoulders Stencil 900, auf 8 Spalten eingepasst | ca. 400 px hoch | ca. 230 px hoch |
| Plakat „WEIZENBROT“, „MEHL“ | Big Shoulders Display 900, auf die Breite eingepasst | ca. 190 bis 330 px | ca. 80 bis 150 px |
| Seitentitel | Big Shoulders Display 800 | 44 px | 32 px |
| Rezeptliste | Big Shoulders Display 900 | 96 px | 37 px |
| Lesetext | Schibsted Grotesk 500 (2408a) | 17 bis 21 px | 16 bis 18 px |
| Fragen | Schibsted Grotesk 600, normale Schreibung | 18 px | 16 px |
| Angaben | Martian Mono 400, Tabellenziffern | 10 bis 13 px | 10 bis 12 px |
| Handschrift | Leonie Handschrift | 24 bis 34 px | 21 bis 30 px |

- **Schrift trennt die Bereiche:** Kopf = Plakat. Starter = Handschrift (die drei Zustände sind von Hand geschrieben). Rezepte = große Liste. Mehl = Mono und Grotesk. Fragen = ruhige Grotesk in zwei Spalten statt Großbuchstaben.
- **Farbe:**

| Stoff | Wert | Wofür |
| --- | --- | --- |
| Beton | `concrete-a.jpg` × `#e3e2e0` | Grund (Rohbau) |
| Tinte | `#0a0a0a` | Schrift, Linien, Mühlen-Band |
| Heftseite | `#eceae4` × `paper-fine.jpg` | die meisten Seiten |
| Durchschlag | `#dde2e6` × `paper-fine.jpg` | andersfarbige Seite (Mehl auf der Startseite, Kapitel 02) |
| Linien im Heft | Tinte 9 %, alle 32 px, nicht an der Kante ausgerichtet | herausgerissene Seiten |
| Blau | `#152db0` | Maße, „jetzt backen“, gewählte Fassung, Eiweiß |
| Bleistift | `#262626` | Handschrift |

### Bewegung

- Fast keine. Das Plakat steht still. Die Seiten bewegen sich nicht.
- Was bleibt: der Laib (neue Animation kommt mit 2202a), der Anhänger (2307b), das Glas (2306b), das Foto beim Hover in zwei Stellungen (2309b).
- Die herausgerissene Seite liegt schräg (0,3 bis 0,4°). Sie bewegt sich nicht.

### So sieht es aus

- **Startseite:** „PH4.“ über acht Spalten, rechts die Notiz und der Einleitungstext. Darunter der Laib groß mit Maßlinie. Der Starter ist eine herausgerissene Heftseite mit Linien: links das Glas, rechts die drei Zustände in seiner Handschrift. „Dann das Mehl“ liegt auf Durchschlagpapier mit den fünf Tüten. Die Rezepte stehen wie heute groß auf dem Beton, mit Plan und Dauer rechts. Die Fragen sind eine Seite mit zwei Spalten. „Über pH4“ ist eine Seite mit „foto folgt“.
- **Rezeptseite:** „WEIZENBROT“ über die ganze Breite. Darunter links Untertitel, Anhänger, Fassungen; rechts das Foto mit Stempel „landbrot · 12/2026“ und Maßlinie. Dann zwei Heftseiten: die Stückliste (klein) und der Arbeitsplan (groß, mit Zeichnungen und Notizen). Der Beispiel-Zeitplan und das PDF sind eine herausgerissene Seite. Grund: das ist die Seite, die man mit in die Küche nimmt.
- **Mehl:** „MEHL“ über sieben Spalten, rechts Einleitung und die drei Kapitel. Darunter das Mühlen-Band. 01 ist eine Seite mit drei Spalten, eine pro Mühle, und einem Tüten-Symbol an jedem Mehl. 02 liegt auf Durchschlagpapier, vier Brote in zwei Spalten. 03 ist ein herausgerissener Zettel: Tüten und Brote. Am Ende „Zu den Rezepten“ und „Zum Starter“.

### Was sich an der echten Seite ändern müsste

- Ein neuer Kopf-Baustein mit eingepasster Plakatschrift (statische Größe pro Wort beim Bauen, kein Client-JS).
- Ein Baustein „Heftseite“ mit zwei Papiertönen und einer Kante „herausgerissen“ (fester Zufallskeim, `clip-path`).
- Die Fragen bekommen eine zweite, ruhigere Schrift.
- Die Mehl-Kapitel 01 und 02 gehen in Spalten, das macht sie deutlich kürzer.
- **Aufwand:** mittel. Struktur und Inhalte bleiben, neu sind Kopf, Heftseite und Fragen.
- **Risiken:**
  - Zu viele schräge Seiten wirken gebastelt. Regel: höchstens eine herausgerissene Seite pro Seite.
  - Die Kante ist heute generiert. Echter wäre ein Scan einer echten herausgerissenen Seite (siehe 31-echtheit, Vorlagen).
  - Das Plakat „PH4.“ ist sehr groß. Der Laib rutscht unter den ersten Bildschirm.

### Bilder

`.shots/aesthetik/34/s1-plakat-heft-{home,rezept,mehl}-{1512,390}.png`

---

## s2 Bogen

### Die Idee

Die ganze Seite liegt auf einem großen Bogen Papier, der auf dem Beton liegt. Darauf ist alles gesetzt wie in a1: links eine schmale Randspalte für Code, Angaben und Notizen, in der Mitte der Text, rechts die Bilder. Mehr Abstand zwischen den Teilen, Tabellen mit drei Linien, eine Serifenschrift für den Lesetext.

### Welches Feedback es aufnimmt

- a1: „richtig cool, wäre eine gute alternative Designsprache.“
- a1: „Ich mag die Wärme, die Aufgeräumtheit, die Übersichtlichkeit, dass es nicht überladen ist und mehr Abstände hat.“ → Bogen in Papier statt Beton, Lesetext in Serife, 150 px zwischen den Bereichen, keine Rahmen und Kästen, Tabellen mit drei Linien.
- a1: „Direkt übernehmen lässt sich wenig.“ → Keine „Abb.“, keine „Tab.“, kein Rostbraun, kein Kopf wie eine Zeitschrift. Die Nummern bleiben seine (ST-00, BR-01, 060).
- Monolith: „weil die Schriftstile alle gleich sind, heben sich die Bereiche … nicht voneinander ab“. → Überschriften Big Shoulders, Lesetext Serife, Angaben Mono, Notizen Handschrift. Vier klar getrennte Rollen.
- b1: „unnötig viel Freiraum, und der Rest ist dafür gequetscht“. → Die Randspalte ist nie leer: dort stehen Code, Fassungen, Phase und Dauer. Die Bilder stehen rechts neben dem Text, nicht in eigenen Zeilen.

### Zutaten

| Aus | Zutat |
| --- | --- |
| a1 Fachblatt | Randspalte, Serife im Lesetext, Tabellen mit drei Linien, Bildunterschriften, mehr Abstand, Fassungen als Optionen mit Punkt |
| heute | Rohbau-Farben, Big Shoulders für Titel, Laib, Glas, Anhänger, Zeitplan, Zeichnungen, Handschrift, Pill-Menü, Brot-Zeichnungen in der Rezeptliste |

### Raster, Schrift, Farbe

- **Raster:** ein Bogen mit 72 px Innenrand, darauf 12 Spalten, Abstand 40 px. Randspalte 3, Text 6, Bild 3 Spalten. Abstand zwischen den Bereichen 150 px. Am Handy eine Spalte, Bogen mit 18 px Innenrand, Abstand 72 px.
- **Schrift:**

| Rolle | Schrift | 1512 | 390 |
| --- | --- | --- | --- |
| Logo | Big Shoulders Stencil 900 | 250 px | 150 px |
| Titel Rezept, Mehl | Big Shoulders Display 900 | 150 px | 70 px |
| Bereichstitel | Big Shoulders Display 800 | 56 px | 36 px |
| Phasen, Fragen-Themen | Big Shoulders Display 800 | 24 bis 28 px | 24 bis 28 px |
| Vorspann | Newsreader 400 kursiv | 21 bis 25 px | 21 px |
| Lesetext, Tabellen, Fragen | Newsreader 400 | 17 bis 20 px | 15 bis 18 px |
| Angaben | Martian Mono 400, Tabellenziffern | 10 bis 13 px | 10 bis 12 px |
| Handschrift | Leonie Handschrift | 24 bis 32 px | 21 px |

- Newsreader ist neu (SIL Open Font License, `@fontsource/newsreader`). Agent 32 hat sie schon in a1 benutzt.
- **Farbe:**

| Stoff | Wert | Wofür |
| --- | --- | --- |
| Beton | `concrete-a.jpg` × `#e3e2e0` | nur der Rand um den Bogen |
| Bogen | `#f0eee9` × `paper-fine.jpg` | Grund der Inhalte |
| Tinte | `#0a0a0a` | Schrift, Linien |
| Linien in Tabellen | Tinte 100 % (2 px oben und unten), 12 bis 18 % dazwischen | Tabellen, Listen |
| Blau | `#152db0` | Maße, Eiweiß, gewählte Fassung, Links im Mehl |

### Bewegung

- Fast keine. Keine Bewegung beim Scrollen.
- Es bleiben Laib, Glas, Anhänger und Hover wie heute.

### So sieht es aus

- **Startseite:** links „PH4.“, rechts der Einleitungstext in Serife. Darunter der Laib groß auf dem Papier. Starter: Titel, Satz, Tabelle „zeit / zustand“, rechts das Glas. Mehl: Satz und Link, rechts die fünf Tüten. Rezepte wie ein Inhaltsverzeichnis: Code, Name, Untertitel in Kursiv, Plan und Dauer, Brot-Zeichnung. Fragen: Thema links, Fragen in zwei Spalten.
- **Rezeptseite:** links der Anhänger, rechts „WEIZENBROT“ groß, Vorspann kursiv. Links die Fassungen als Optionen, rechts das Foto mit Maßlinie und Unterschrift. Stückliste als Tabelle mit drei Linien, rechts die Krume. Arbeitsplan: Phase und Dauer links, Schritt mit Nummer in der Mitte, Zeichnung rechts. Zeitplan über die ganze Breite. PDF mit Vorschau rechts.
- **Mehl:** links die drei Kapitel, Mitte „MEHL“ und der Satz zum Eiweiß, rechts die Mühle mit Notiz. 01 ist eine Tabelle: Mühle, Tüte, Mehl, Eiweiß, wofür. Der Satz „Wie stark ein Mehl ist …“ steht in der Randspalte. 02 ist eine Tabelle: Brot, Mehle, was daraus wird. 03: links die Tüten, rechts die Brote mit „geht“ oder „fehlt: …“. Am Handy werden die Tabellen zu Zeilen.

### Was sich an der echten Seite ändern müsste

- Eine neue Schrift für den Lesetext. Das ist eine Änderung von SPEC (Schibsted für Text) und braucht Valentins Ja.
- Ein Bogen-Container statt einzelner Blätter; Randspalte als festes Raster auf allen Seiten.
- Stückliste, Mehle und Mischungen als Tabellen mit drei Linien.
- **Aufwand:** mittel bis groß. Viele Bausteine bekommen ein neues Raster.
- **Risiken:**
  - Der Beton ist nur noch Rand. Der Brutalismus wird leiser.
  - Serife plus Big Shoulders plus Mono plus Hand sind vier Schriften.
  - Die Seite wird länger, weil die Abstände größer sind.

### Bilder

`.shots/aesthetik/34/s2-bogen-{home,rezept,mehl}-{1512,390}.png`

---

## s3 Plakat über dem Bogen

### Die Idee

Der Kopf jeder Seite ist das Plakat aus s1, auf dem Beton. Darunter liegt der Bogen aus s2 mit Randspalte, Abständen und Tabellen. Einmal pro Seite liegt auf dem Bogen eine herausgerissene Heftseite auf Durchschlagpapier, und auf der Mehl-Seite beginnt der Bogen mit dem Mühlen-Band.

### Welches Feedback es aufnimmt

- Monolith: „Den oberen Bereich (Kopf) und die Plakatschrift finde ich sehr cool, auch auf der Rezeptseite.“ und „einzelne obere Sections etwas mehr in diesem Stil“. → Nur der Kopf.
- Monolith: „Auf der Mehl-Seite gefällt mir nur, wie das Mühlen-Video aussieht.“ → Mühlen-Band als Anfang des Bogens.
- Monolith: „Der Stil ist fundamental anders und schwer zu kombinieren.“ → Deshalb trennt der Rand des Bogens die beiden Welten. Oben Plakat auf Beton, unten Papier.
- a1: „die Wärme, die Aufgeräumtheit, die Übersichtlichkeit, dass es nicht überladen ist und mehr Abstände hat“. → Der Bogen aus s2.
- a3: „manchmal andersfarbigen Notizbuchseiten“ und „vereinzelt mit herausgerissenen Seiten“. → Eine Seite pro Seite, auf Durchschlagpapier, mit Linien.
- Monolith: „weil die Schriftstile alle gleich sind …“. → Plakat, Big Shoulders, Serife, Mono und Hand haben je eine Rolle.

### Zutaten

| Aus | Zutat |
| --- | --- |
| Monolith | Plakat-Kopf, Mühlen-Band |
| a1 Fachblatt | Bogen, Randspalte, Serife, Tabellen, Abstände |
| a3 Kopierheft | eine herausgerissene, andersfarbige Heftseite pro Seite |
| heute | Rohbau, alle übernommenen Fassungen, Handschrift |

### Raster, Schrift, Farbe

- Kopf wie s1 (Plakat eingepasst, Vorspann in Newsreader kursiv 24 px, Handy 20 px).
- Bogen wie s2 (Raster, Schrift, Farben).
- Herausgerissene Seite: `#dde2e6` × `paper-fine.jpg`, Linien Tinte 8 % alle 32 px, obere Kante gerissen (14 px), um 0,4° gedreht, ragt 28 px links und rechts über den Bogen hinaus.
- Mühlen-Band: Tinte `#0a0a0a`, Bild 4 Spalten, Text 8 Spalten, Schrift `#f0eee9`.

### Bewegung

- Wie s1 und s2: fast keine. Plakat still, Seiten still.

### So sieht es aus

- **Startseite:** Plakat „PH4.“ mit Notiz und Vorspann auf dem Beton. Dann der Bogen: Laib, der Starter als herausgerissene Heftseite, Mehl, Rezepte als Verzeichnis, Fragen, Über pH4.
- **Rezeptseite:** Plakat „WEIZENBROT“ mit Vorspann. Im Bogen links Anhänger und Fassungen, rechts das Foto. Stückliste, Arbeitsplan wie s2. Der Zeitplan ist die herausgerissene Seite („BR-01 / zum mitnehmen“), darunter das PDF.
- **Mehl:** Plakat „MEHL“ mit Vorspann und Kapiteln. Der Bogen beginnt mit dem Mühlen-Band (Bild, Satz zum Eiweiß, Notiz). 01 und 02 als Tabellen. 03 ist der herausgerissene Zettel („MH-00 / zettel“).

### Was sich an der echten Seite ändern müsste

- Alles aus s1 (Plakat-Kopf, Heftseite mit Kante) und aus s2 (Bogen, Randspalte, Serife, Tabellen), aber die Heftseite nur einmal pro Seite.
- **Aufwand:** groß, aber in Schritten machbar: zuerst der Kopf, dann der Bogen, zuletzt die Heftseite.
- **Risiken:**
  - Drei Quellen in einer Seite. Wenn jede Zutat lauter wird, kippt es ins Kostüm.
  - Serife ist eine SPEC-Änderung (wie in s2).
  - Die Kante der Heftseite ist generiert; besser wäre ein Scan.

### Bilder

`.shots/aesthetik/34/s3-plakat-bogen-{home,rezept,mehl}-{1512,390}.png`

---

## Vergleich

| | s1 Plakat und Heft | s2 Bogen | s3 Plakat über dem Bogen |
| --- | --- | --- | --- |
| Plakatschrift | ja, Kopf | nein (nur großer Titel) | ja, Kopf |
| Beton sichtbar | viel | nur als Rand | oben viel, unten Rand |
| Schwarze Flächen | nur Mühlen-Band | keine | nur Mühlen-Band |
| Bereiche trennen sich durch | Papier und Schriftrolle | Schriftrolle und Abstand | beides |
| Notizbuch-Gefühl | stark | schwach | mittel |
| Aufgeräumt, nicht überladen | mittel | stark | stark |
| Länge der Mehl-Seite | kurz (Spalten) | mittel (Tabellen) | mittel |
| Neue Schrift | keine | Newsreader | Newsreader |
| Aufwand | mittel | mittel bis groß | groß |
| Nähe zu heute | nah | weiter weg | mittel |

## Empfehlung

**s3 Plakat über dem Bogen.** Begründung:

- Es nimmt genau die Teile, die Valentin gelobt hat, und lässt die weg, die er bemängelt hat: Plakat nur oben, schwarze Fläche nur für die Mühle, Heftseiten nur vereinzelt.
- Die Bereiche trennen sich wirklich, weil jede Schrift nur eine Aufgabe hat.
- Es bleibt „mein Notizbuch“: die herausgerissene Seite hat einen Grund (Zeitplan zum Mitnehmen, Zettel für den Schrank, Starter-Notiz).
- Es lässt sich in Schritten bauen. Der Plakat-Kopf allein (aus s1) ist schon ein Gewinn und braucht keine SPEC-Änderung.

Wenn ihm die Serife zu viel ist: **s1** ohne neue Schrift ist der kleinere Schritt und am nächsten an heute.

## Offene Fragen an Valentin

1. Plakat-Kopf auf allen drei Seiten oder nur auf Start- und Rezeptseite?
2. Serife (Newsreader) für den Lesetext: ja, nein, oder erst als Versuch auf einer Seite?
3. Herausgerissene Seite: bei Starter, Zeitplan und Finder richtig gewählt? Und darf die Kante aus einem Scan einer echten Seite kommen?
4. Durchschlagpapier `#dde2e6` als zweiter Papierton, oder lieber ein anderer Ton?
5. Das Mühlen-Band ist eine schwarze Fläche. Ist das die eine erlaubte, oder soll es hell sein?
6. In den Notizen zur Korrektur stand, „Wärme“ beim Fachblatt sei nicht von dir. Im Wortlaut in progress.md steht aber „Ich mag die Wärme, …“. Ich habe den Wortlaut zitiert. Stimmt das so?
