# Ästhetik-Runde: Ergebnis

Agent 28 (Prüfer), Stand 2026-12-21. Für Valentin: was gebaut ist, wie du es ansiehst, was offen ist.

## Oberste Leitlinie

Wortlaut von Valentin (2026-12-19). Gilt vor allem anderen.

> Was pH4 ist:
>
> - ein persönliches Notizbuch und eine Rezeptsammlung meiner eigenen, erprobten Sauerteig-Rezepte
> - optisch, stilistisch und ästhetisch verbindet es den Stil technischer Zeichnungen und eine brutalistische, minimalistische, moderne Ästhetik mit der traditionellen Handwerkskunst des Sauerteigbackens
>
> Ästhetik ist das wichtigste Wort. Nicht nur im Stil technischer Zeichnungen bleiben (das auch), sondern immer die Ästhetik der Seite im Blick haben: Brutalismus, Minimalismus, Inspiration aus Architektur, Mode und Kunst. Und im Kontrast dazu das Thema, die traditionelle Backkunst des Sauerteigs, in diese neue Ästhetik und technische Bildsprache übersetzen.

## Kurz

- Gebaut und geprüft: **66 Fassungen** in 33 Vorschlägen, **3 Farbthemen** und die **Leitkombination** des Kurators.
- **62 ok, 4 nachgebessert** (2209a, 2308b, 2402c, 2406b, je ein Anlauf), **0 nicht gelungen**. Dazu ein Ein-Zeilen-Fix im Test von 2311b.
- Ohne Schalter ist die Seite unverändert: normaler Build Byte für Byte gleich, Bilder pixelgleich.
- Die Galerie `/aesthetik/` zeigt alles mit Videos bei 1512 und 390 px und je einem Link zum Ausprobieren.
- Einzelheiten pro Fassung: `28-pruefung.md`.

## Galerie öffnen

Die Galerie gibt es nur im Entwicklungsmodus und im eigenen Ästhetik-Build, nie auf der echten Seite.

**Variante 1, Entwicklungsmodus:**

```sh
npm run dev
```

Dann `http://localhost:4321/aesthetik/` öffnen.

**Variante 2, eigener Build (so, wie ich geprüft habe):**

```sh
npm run build:aesthetik
PH4_AESTHETIK=1 npm run preview
```

Dann `http://localhost:4321/aesthetik/` öffnen. Der Build schreibt nach `dist-aesthetik/`, der normale Build in `dist/` bleibt unberührt. Die Videos kommen beim Build aus `.shots/aesthetik/28-check/videos/` (140 Dateien, 47 MB, nicht im Repo) nach `dist-aesthetik/aesthetik-videos/`.

In der Sandbox der Agenten darf kein Port geöffnet werden; den Server startest du selbst.

**Ausprobieren auf jeder Seite:** `?stil=2202b` schaltet eine Fassung ein, mehrere mit Komma (`?stil=2202b,2305b`), `?thema=1` bis `?thema=3` ein Farbthema. Unten links öffnet „ästhetik“ das Schaltfeld. Die Links in der Galerie setzen das schon richtig.

**Bilder der Galerie:** `.shots/aesthetik/28-check/galerie-1512.png`, `galerie-390.png`, als ganze Seite `galerie-1512-ganz.jpg` und `galerie-390-ganz.jpg`.

## Farbthemen

| Schalter | Titel | Status | Commit |
|---|---|---|---|
| `?thema=1` | Rohbau: dieselben Stoffe, weiter auseinander | ok | 9de41b5 |
| `?thema=2` | Rauch: Ton in Ton, Wand wie Putz, Blau als einzige Farbe | ok | 28351ff |
| `?thema=3` | Gusseisen: dunkle Wand, Akzent Kruste und Malz | ok | cfe868d |

Thema 3: Der schwarze Kopf der Stückliste verliert auf der dunklen Wand seine Wirkung, und der Laib ist nur umgekehrt, nicht neu gezeichnet (beides in 25 erwartet).

## Leitkombination

Das Gesamtbild des Kurators aus `25-auswahl.md`, in der Galerie als eigener Abschnitt mit Videos:

`?thema=1&stil=2201b,2202b,2305b,2203c,2306b,2204b,2211b,2205b,2206b,2307b,2207a,2301b,2302b,2311a,2303a,2304a,2308a,2309b,2401b,2402b,2403a`

Status: ok, stimmig. Auf einem Bildschirm kommen zwei schwarze Flächen vor (Kopf der Stückliste und schwarzer Backschritt), nie zwei Schnitte zugleich.

## Alle Fassungen

Spalte „Commits“: zuerst der Bau, dann gegebenenfalls die Nachbesserung des Prüfers.

| Vorschlag | Fassung | Schalter | Titel | Status | Commits |
|---|---|---|---|---|---|
| 2201 Beton als Wand: Korn und Fuge | a | `?stil=2201a` | Beton, Korn | ok | 64f42ec |
| 2201 Beton als Wand: Korn und Fuge | b | `?stil=2201b` | Beton, Korn und Fuge | ok | 2cc678d |
| 2202 Der Laib: Licht, Punkt, Rand | a | `?stil=2202a` | Laib, Licht | ok | e4103a7 |
| 2202 Der Laib: Licht, Punkt, Rand | b | `?stil=2202b` | Laib, Punktierstich | ok | 13886a0 |
| 2202 Der Laib: Licht, Punkt, Rand | c | `?stil=2202c` | Laib, Raster | ok | 85e8406 |
| 2202 Der Laib: Licht, Punkt, Rand | d | `?stil=2202d` | Laib, Schnittstapel | ok | 6006dd1 |
| 2203 Das Starterglas: Zeichen mit Aufgabe | a | `?stil=2203a` | Glas, Kontrast und Skala | ok | a03514f |
| 2203 Das Starterglas: Zeichen mit Aufgabe | b | `?stil=2203b` | Glas, vier Zeichen | ok | 8e863f8 |
| 2203 Das Starterglas: Zeichen mit Aufgabe | c | `?stil=2203c` | Glas gezeichnet | ok | c3d6324 |
| 2204 Der Backschritt als Eisen | a | `?stil=2204a` | Backschritt, schwarzer Kopf | ok | 7ed526f |
| 2204 Der Backschritt als Eisen | b | `?stil=2204b` | Backschritt ganz schwarz | ok | dc13463 |
| 2205 Das Mehl-Blatt als Blatt mit Linien | a | `?stil=2205a` | Mehl-Blatt eckig | ok | e313a6b |
| 2205 Das Mehl-Blatt als Blatt mit Linien | b | `?stil=2205b` | Mehl-Blatt wie Stückliste | ok | c84c0e3 |
| 2206 Der Anhänger als Chargenzettel | a | `?stil=2206a` | Anhänger, Linie und Schnur | ok | d01eec0 |
| 2206 Der Anhänger als Chargenzettel | b | `?stil=2206b` | Chargenzettel | ok | 467801f |
| 2207 „foto folgt“ als Linie | a | `?stil=2207a` | „foto folgt“ als Rahmen | ok | ca3cb25 |
| 2207 „foto folgt“ als Linie | b | `?stil=2207b` | „foto folgt“ als Marke | ok | 0fd108d |
| 2208 Die Schildzeile unter dem Laib | a | `?stil=2208a` | Schildzeile | ok | 59c0fc7 |
| 2208 Die Schildzeile unter dem Laib | b | `?stil=2208b` | Schild | ok | 2475cb1 |
| 2209 Eine Kantenregel | a | `?stil=2209a` | Kantenregel | nachgebessert | c843733, Fix 4225f1c |
| 2210 Notizen: weniger offen | a | `?stil=2210a` | Notizen als Marke | ok | 76f8aad |
| 2211 Der Zeitplan: Nacht und Ofen als zwei Schwärzen | a | `?stil=2211a` | Zeitplan schärfer | ok | 9ea5f5a |
| 2211 Der Zeitplan: Nacht und Ofen als zwei Schwärzen | b | `?stil=2211b` | zwei Schwärzen | ok | b05f0a8 |
| 2212 Nummern an den Zeichnungen, Schraffur für Eisen | a | `?stil=2212a` | Nummer an der Zeichnung | ok | 4dfa5f6 |
| 2212 Nummern an den Zeichnungen, Schraffur für Eisen | b | `?stil=2212b` | Schraffur für Eisen | ok | f326761 |
| 2301 Die Überschrift als Schnitt | a | `?stil=2301a` | Überschrift, Kante | ok | 8d247ed |
| 2301 Die Überschrift als Schnitt | b | `?stil=2301b` | Überschrift, Schnitt | ok | 5b4f0b5 |
| 2302 Seitenwechsel: Blatt, Schnitt oder Klappe | a | `?stil=2302a` | Seitenwechsel, Blatt | ok | 30e7e15 |
| 2302 Seitenwechsel: Blatt, Schnitt oder Klappe | b | `?stil=2302b` | Seitenwechsel, Schnitt | ok | 2014c1a |
| 2302 Seitenwechsel: Blatt, Schnitt oder Klappe | c | `?stil=2302c` | Seitenwechsel, Klappe | ok | 8845fa3 |
| 2303 Der Kasten im Arbeitsplan: harter Schritt | a | `?stil=2303a` | Kasten, harter Schritt | ok | abde9de |
| 2303 Der Kasten im Arbeitsplan: harter Schritt | b | `?stil=2303b` | Kasten, erstes Bild gezeichnet | ok | 90caa7d |
| 2304 Das Zählwerk rastet: Mengen und Umschalter | a | `?stil=2304a` | Zählwerk | ok | 519fc00 |
| 2304 Das Zählwerk rastet: Mengen und Umschalter | b | `?stil=2304b` | Umschalter springen | ok | 20f8a98 |
| 2305 Der Laib: der Einschnitt geht auf | a | `?stil=2305a` | Laib ohne Blenden | ok | 69a0575 |
| 2305 Der Laib: der Einschnitt geht auf | b | `?stil=2305b` | Einschnitt geht auf | ok | 35c6694 |
| 2306 Das Starterglas: Blasen steigen, der Pegel rastet | a | `?stil=2306a` | Glas, ruhige Zeichen | ok | 4b31802 |
| 2306 Das Starterglas: Blasen steigen, der Pegel rastet | b | `?stil=2306b` | Glas, Blasen steigen | ok | 1507d12 |
| 2307 Der Anhänger schwingt einmal aus | a | `?stil=2307a` | Anhänger klingt ab | ok | a87b389 |
| 2307 Der Anhänger schwingt einmal aus | b | `?stil=2307b` | Anhänger losgelassen | ok | 9ba64c7 |
| 2308 Schublade: Menü und Stückliste am Handy | a | `?stil=2308a` | Schublade gerade | ok | 2802e84 |
| 2308 Schublade: Menü und Stückliste am Handy | b | `?stil=2308b` | Schublade | nachgebessert | a4d128f, Fix 2efe184 |
| 2309 Hover und Fokus: hart statt weich | b | `?stil=2309b` | Hover zwei Stellungen | ok | 4497ca5 |
| 2309 Hover und Fokus: hart statt weich | c | `?stil=2309c` | Hover Eisen | ok | 0c9912c |
| 2310 Am Plotter: Maßlinien und Zeitplan | a | `?stil=2310a` | Maßlinie und kürzere Texte | ok | 0b1d1b5 |
| 2311 Fotos am Schnitt, Marken gestempelt | a | `?stil=2311a` | Fotos am Schnitt | ok | af55055 |
| 2311 Fotos am Schnitt, Marken gestempelt | b | `?stil=2311b` | mit Stempel | ok (Test nachgebessert) | e4e36d1, Fix b2e0afa |
| 2312 Der Takt: gerade Kurven, langsames Licht | a | `?stil=2312a` | Takt kürzer | ok | f41212b |
| 2312 Der Takt: gerade Kurven, langsames Licht | b | `?stil=2312b` | Takt gerade | ok | f52822a |
| 2312 Der Takt: gerade Kurven, langsames Licht | c | `?stil=2312c` | Takt in Rasten | ok | bf625f6 |
| 2401 Protokoll-Schrift | a | `?stil=2401a` | Protokoll-Schrift Tinte | ok | 1d5015e |
| 2401 Protokoll-Schrift | b | `?stil=2401b` | Protokoll-Schrift dicht | ok | f195910 |
| 2402 Größensprung | b | `?stil=2402b` | Größensprung | ok | 9784d44 |
| 2402 Größensprung | c | `?stil=2402c` | Verzeichnis | nachgebessert | 672080c, Fix 67505c3 |
| 2403 Eine Hand | a | `?stil=2403a` | Caveat | ok | df2bc59 |
| 2403 Eine Hand | b | `?stil=2403b` | Reenie Beanie | ok | 8ba513e |
| 2403 Eine Hand | c | `?stil=2403c` | Covered By Your Grace | ok | 9c2d426 |
| 2404 Ziffern | a | `?stil=2404a` | Tabellenziffern | ok | 10cbcfe |
| 2405 Laufweite | a | `?stil=2405a` | Laufweite dezent | ok | bd56e04 |
| 2405 Laufweite | b | `?stil=2405b` | Laufweite mittel | ok | b1e3583 |
| 2406 Das Menü als Verzeichnis | a | `?stil=2406a` | Menü mit Code | ok | ecdf153 |
| 2406 Das Menü als Verzeichnis | b | `?stil=2406b` | Menü als Rezeptliste | nachgebessert | 5fb10c3, Fix 30f6e49 |
| 2407 Ein Etikett | a | `?stil=2407a` | Ein Etikett | ok | 5ed9a69 |
| 2408 Lesetext | a | `?stil=2408a` | Lesetext 500 | ok | 12f292b |
| 2409 Masse und Linie | a | `?stil=2409a` | Display 800 | ok | 9f94b21 |
| 2409 Masse und Linie | b | `?stil=2409b` | Unterzeilen Display 400 | ok | 4092435 |

Galerie und Leitkombination: 781635f. Prüfbericht: 6976694.

### Was nachgebessert wurde

- **2209a:** Der Link „ausprobieren“ zeigte auf `/#mehl`, den Anker gibt es nicht; jetzt `/#mehle`.
- **2308b:** Im offenen Menü blieben Focaccia und Ciabatta dauerhaft unsichtbar (das Einrasten der Zeilen endete durch eine Rundung knapp vor seinem Ende). Jetzt sind die Zeilen nur während ihres Schritts verborgen; der Test prüft jede Zeile.
- **2402c:** Beim Zeigen wurde die Frage blau, auf dem Beton 4,36 zu 1, unter AA. Jetzt bleibt sie Tinte, das Blau ist eine Linie darunter.
- **2406b:** Am Telefon brach bei Roggenmischbrot die Dauer in eine zweite Zeile. Spalten etwas enger, jede Zeile passt.
- **2311b (Test):** Der Test griff eine verborgene Marke aus Bereich A; er nimmt jetzt die erste Marke der Seite selbst.

## Prüfungen

Auf dem letzten Code-Stand (67505c3 plus Galerie 781635f), in einer eigenen Kopie, nie im Repo:

- `npm run build`: ohne Fehler und Warnungen, 150 PDFs.
- Normaler Build Byte für Byte gleich: 703 von 703 Dateien, 0 Unterschiede (Liste `tests/aesthetik-normal-build.json`).
- Pixelgleich ohne Schalter: 620 von 620 Bildern gleich gegenüber `.shots/aesthetik/20-basis/run1`, 0 Konsolenfehler (allein gelaufen; gemessen vor den Nachbesserungen, die nur mit eingeschaltetem Schalter wirken).
- `npm run check`: 0 Fehler, 0 Warnungen, 0 Hinweise.
- Prettier: sauber.
- `npm run test:content`: grün.
- `npm run build:aesthetik`: ohne Fehler, 140 Videos kopiert; Galerie bei 1512 und 390 ohne Konsolenfehler und ohne Überlaufen, alle 140 Videos erreichbar, 70 Links zum Ausprobieren.
- Volle Playwright-Suite: 5547 bestanden, 0 fehlgeschlagen, 1359 übersprungen (16,1 min).

## Offene Fragen

Nichts davon hält etwas auf: Jede Stelle ist als Entwurf markiert oder als Schalter gebaut.

### Aus 21 bis 25 (gesammelt in `25-auswahl.md`)

- Welche Notizen bleiben offen, wenn es weniger pro Bildschirm werden (2210a)?
- Ein Schwarzweiß-Look für Fotos wäre deine Entscheidung und dein Arbeitsschritt.
- 22-8: Welches Brot ist der Laib der Startseite, und welches Jahr steht auf dem Schild?
- 22-5 b: Gilt der Eiweißwert je 100 g? Dann kann der Spaltenkopf „eiweiß / 100 g“ kommen.
- 22-7 b: Soll es die Marke „erprobt“ geben?
- 22-3 b1: Darf die Legende der vier Zeichen so stehen (teig, kleine blase, große blase, oberfläche)?
- 22-10: Welche Notiz bleibt je Phase offen, wenn nicht die erste? Passt das Wort „notiz“ an der Marke?
- 23-10 b: Soll die Fassung „Zeitplan zeichnet sich beim Planwechsel nicht ganz neu“ nachkommen?
- 23-7: Soll der Anhänger nach dem Ausschwingen stillhängen? Heute pendelt er ohne Ende.
- 23-5 c und 23-6 c: Dürfen Laib und Glas nach einem Durchlauf stehen bleiben?
- 23-2 c: Passt die Zeile der Klappe so, „BR-01 · weizenbrot“? Und bei Seiten ohne Kennung nur der Name?
- 23-6 c: Dürfen die drei Stufen neben dem Glas zu Bedienelementen werden?
- 23-9 c: Darf die gezeigte Zeile schwarz werden statt blau?
- Thema 3: Soll der Arbeitsplan ein Blatt werden, damit der Schritttext in der Küche dunkel auf hell steht? Soll der Laib für Thema 3 neu gezeichnet werden? Liest du Kruste und Malz als eine Farbe?
- Kontrast auf Beton: gerechnet streng gegen die dunkelsten 1 % der Textur. Einverstanden?
- Typo 3: Willst du statt einer Schrift deine eigene Hand (ein Dutzend Notizen mit Stift)? Und soll eine neue Hand auch ins PDF?
- 22-9 a zeigt die Seite ohne runde Karten. Soll die Erlaubnis aus Runde 7 bleiben?
- Nach deiner Wahl beim Laib: Sollen Favicon und der kleine Laib im Anhänger folgen?
- 22-11 b: Soll das PDF dieselben Füllungen des Zeitplans bekommen?
- Neue Schriftdateien (Reenie Beanie, Covered By Your Grace, Martian Mono variabel) liegen bei der Variante; die gewählte kommt danach als Paket ins Projekt.
- Von 101 Fassungen sind 35 nicht gebaut (siehe unten, `29-gestrichen.md`).

### Aus dem Bau (26, 27, 27b) und der Prüfung

- 2303a behält den 1,5-s-Takt der Seite. Soll der harte Schritt auch den Takt ändern?
- 2208b schiebt bei 1512 × 860 die Linie „ST-00“ unter den ersten Bildschirm.
- Menüzeilen sind am Desktop 43 px hoch; die 44-px-Prüfung läuft nur am Telefon. Für die Maus reicht das, als Hinweis.
- 2202d liest sich von weitem etwas wie ein Drahtmodell.
- 2206b: Der kleine Laib im Anhänger entfällt in dieser Fassung.
- 2311a: Am Telefon gibt es kein Krumenfoto; der Schnitt wirkt dort nur am großen Foto.
- 2312c nur allein zeigen (25).
- Leitkombination: zwei schwarze Flächen pro Bildschirm (Kopf der Stückliste und schwarzer Backschritt 2204b, weiter unten 2211b).
- Wackelige Tests unter Last, nicht durch diese Runde: Starter-Glas (desktop-reduced), Runde 7 #43 (laptop-reduced), Bugs-K B-094 (laptop-reduced), dazu 2405 „Zeilenzahl“ unter voller Last (allein 20 von 20 grün).

## Was es außerdem gibt

- **`29-gestrichen.md`:** die 35 vom Kurator gestrichenen Fassungen mit kurzer Beschreibung. Bei jeder steht „[ ] zurück“; ein Kreuz heißt, sie wird nachgebaut.
- **`30-gesamtrichtungen.md`:** drei Gesamtrichtungen (Bauplan, Monolith, Katalog) als Skizzen in `.shots/aesthetik/30/`. Gebaut wird erst, wenn du das Dokument gesehen hast.
- **`31-echtheit.md`:** Analyse, warum die Seite noch nach Computer aussieht, mit eigenen offenen Fragen.

## Videos

`.shots/aesthetik/28-check/videos/`: 140 Videos, je 4 bis 13 s, `<nr><fassung>-<1512|390>.webm`, `thema-<n>-<breite>.webm`, `leit-<breite>.webm`. Aufgenommen auf dem Stand mit allen Nachbesserungen.
