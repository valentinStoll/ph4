# Nachtrunde N7: Handy

Agent N7, Stand 2026-12-22. Testseite: `/aesthetik/nacht/handy/` (nur im Dev-Modus und im Ästhetik-Build). An der echten Seite ist nichts geändert.

## Oberste Leitlinie

Wortlaut von Valentin (2026-12-19). Gilt vor allem anderen.

> Was pH4 ist:
>
> - ein persönliches Notizbuch und eine Rezeptsammlung meiner eigenen, erprobten Sauerteig-Rezepte
> - optisch, stilistisch und ästhetisch verbindet es den Stil technischer Zeichnungen und eine brutalistische, minimalistische, moderne Ästhetik mit der traditionellen Handwerkskunst des Sauerteigbackens
>
> Ästhetik ist das wichtigste Wort. Nicht nur im Stil technischer Zeichnungen bleiben (das auch), sondern immer die Ästhetik der Seite im Blick haben: Brutalismus, Minimalismus, Inspiration aus Architektur, Mode und Kunst. Und im Kontrast dazu das Thema, die traditionelle Backkunst des Sauerteigs, in diese neue Ästhetik und technische Bildsprache übersetzen.

## Auftrag

Valentin, 2026-12-22, wörtlich: „Handy: die Seite am Handy als eigenes Erlebnis, Entwürfe.“

## Der Gedanke

Am Laptop liest man ein Rezept. Am Handy backt man damit. Heute ist die Seite am Handy der Laptop in schmal: dieselbe Tabelle, dieselben Größen, dasselbe Menü. Die Entwürfe fragen an jeder Stelle: Was tut jemand hier mit dem Handy in der Hand, und was weiß die Seite schon, das ihm dabei hilft?

Drei Regeln haben sich daraus ergeben:

1. **Nichts erfinden.** Jede Uhrzeit, jede Menge und jedes Wort eines Handgriffs kommt aus dem Rezept, wie es dasteht. Die Entwürfe rechnen nur.
2. **Keine App-Optik.** Die Werkzeuge sind aus denselben Stoffen wie die Seite: Beton, Papier, Schwarz, eine blaue Markierung. Blau misst (das Zeitfenster) oder wählt aus (der Schritt, an dem du bist). Keine Symbole, keine runden Knöpfe, keine Tab-Leiste.
3. **Die Uhr gibt keine Befehle.** Deine Seite sagt „Geh nach dem Teig, nicht nach der Uhr“. Darum gibt es Fenster statt Wecker, und es klingelt nichts.

## Was heute nur verkleinert ist

Gemessen an der gebauten Seite bei 390 px (dazu 360 und 430 px, und 844 × 390 quer), Seite für Seite benutzt.

| # | Befund | Zahl |
|---|---|---|
| 1 | Der Arbeitsplan ist die Tabelle vom Laptop, umgebrochen | Schritt 16 px, Nummer und Dauer 10 px |
| 2 | Die Seite weiß nicht, wo du bist | Weizenbrot: 5961 px hoch, 7,1 Bildschirme |
| 3 | Der Bildschirm geht aus | kein Wake Lock |
| 4 | Das Menü sitzt oben in der Mitte | 36 px hoch, 14 px vom oberen Rand |
| 5 | Der Zeitplan rechnet nicht | fest ab 21:00 oder 09:30 |
| 6 | Die Starter-Seite erklärt, hilft aber nicht beim Tun | 5,5 Bildschirme, kein Zustand |
| 7 | Quer bleibt alles klein | Leiste 58 von 390 px, Text 16 px, Zeichnung abgeschnitten |
| 8 | Kleine Ziele | Mehl 35 von 76 unter 44 px, Start 8 Links mit 20 px, Rezept 1 Link mit 41 px |

Schon heute ein eigenes Handy-Bild, das bleibt: die Stückliste als schwarze Leiste mit Blatt, der Zeitplan hochkant, die Rezeptliste mit dem Foto unter dem Namen.

Die erste Ansicht jeder Seite am Handy ist Sache von N4 (Erster Eindruck). Hier geht es um das Benutzen.

## Die Entwürfe

Jeder Entwurf steht in einem Handy-Rahmen von 390 px neben der Seite von heute. „Heute“ ist die echte Seite in einem Rahmen derselben Herkunft, an die passende Stelle gescrollt. Am Handy selbst zeigt die Testseite einen Rahmen in voller Breite, mit zwei Knöpfen zum Wechseln.

### N7-01 Backmodus

- **Was:** Ein Schritt füllt den Bildschirm. Text 24 px statt 16. Wischen oder der schwarze Knopf unten rechts geht weiter, der helle links zurück. Oben zehn Felder: erledigt schwarz, jetzt blau, offen leer. Wo etwas in die Schüssel kommt, stehen die Gramm im Schritt (aus `stepUses.ts`). Die Bleistift-Notiz und die Zeichnungen des Schritts stehen darunter, unverändert. Oben rechts der Schalter „bildschirm an lassen“.
- **Warum:** Beim Backen braucht man genau einen Schritt, und den aus einem halben Meter. Die Seite zum Lesen bleibt, wie sie ist. Der Backmodus ist ein zweiter Blick auf dasselbe Rezept.
- **Technik:** Die Schritte liegen nebeneinander in einer Spur mit `scroll-snap`. Das Wischen macht der Browser, es folgt dem Finger. Kein Gesten-Code, keine Bibliothek. Wachbleiben über die Screen Wake Lock API (`navigator.wakeLock`), in Safari ab iOS 16.4, in Chrome und Edge seit Jahren, in Firefox ab 126. Wo es fehlt, steht das am Schalter. Der Browser gibt die Sperre frei, sobald die Seite verdeckt ist; bei der Rückkehr holt die Seite sie wieder.
- **Die Uhr des Schritts** ist ein Papierstreifen direkt über den beiden Knöpfen. In einem langen Schritt bleibt er dort stehen, der Schritt scrollt darunter durch. So liegt „ab jetzt“ immer am Daumen und wird nie halb verdeckt.
- **Ohne Bewegung:** Der Wechsel springt.
- **Einbau: groß.** Neues Bauteil (etwa 400 Zeilen mit Stil), ein Knopf „backen“ auf der Rezeptseite, Tests, Prüfung an allen sieben Rezepten. Offen: Mengenwahl und Mehl-Variante müssen in den Modus mitkommen (heute im Entwurf: 1×, erste Variante).
- **Die leichte Fassung** ohne neuen Modus ist N5-03c (Lesezeichen im Arbeitsplan). Beides zusammen geht: Das Lesezeichen merkt sich den Schritt, der Backmodus öffnet dort.

### N7-02 Die Uhr im Schritt

- **Was:** Jeder Schritt mit einer Dauer hat den Knopf „ab jetzt“. Danach steht dort „angefangen 14:05“ und, in Blau, „weiter um 14:35“. Bei einer Spanne im Rezept (4–5 h) wird daraus ein Fenster: „frühestens 18:05, spätestens 19:05“. Bei „3–4 Runden Dehnen und Falten im Abstand von 30 min“ bekommt jede Runde ihre Uhrzeit und ein Feld zum Abhaken; die vierte ist gestrichelt.
- **Warum:** „30 min“ heißt am Handy: Wann genau? Ein Fenster passt zu deinem Schlusssatz. Er steht im Entwurf unter jedem Fenster (Frage 4).
- **Fassungen:** a nur Uhrzeiten, nichts bewegt sich. b mit einem Balken, der sich mit der Zeit füllt; eine blaue Klammer zeigt das Fenster. Der Balken rückt alle 20 s nach, das ist die einzige Bewegung.
- **Kein Wecker:** Eine Webseite kann bei gesperrtem Handy nicht zuverlässig klingeln. Mit N7-01 bleibt der Bildschirm an und zeigt die Zeit. Mehr verspreche ich nicht.
- **Geprüft:** Alle Dauern der acht Rezepte lassen sich lesen („30 min“, „3–6 h“, „1–1,5 h“, „ca. 1 h“), bis auf „über nacht“ und leere Dauern. Die bekommen keine Uhr. Die Runden stehen in sieben Rezepten in derselben Form.
- **Einbau: mittel,** auf N7-01. Offen: Soll die Startzeit einen Seitenwechsel überleben? Dann liegt sie auf dem Handy wie bei N7-04.

### N7-03 Leiste am Daumen

- **Was, a:** Das Menü sitzt unten links, in einer Leiste mit der Stückliste. Es öffnet nach oben über die ganze Breite und versteckt sich nicht mehr beim Scrollen. Auf Seiten ohne Stückliste ist es eine Leiste über die ganze Breite.
- **Was, b:** Kein mitlaufendes Menü. Es steht am Seitenanfang und scrollt weg. Unten ist nur die Stückliste.
- **Warum:** Oben in der Mitte ist am Handy die teuerste Stelle. Unten liegt schon die Stückliste; eine Leiste für beides ist ein Gegenstand statt zwei.
- **So gezeigt:** Der Rahmen rechts ist die echte Rezeptseite. Die Testseite schreibt nur ein Stylesheet hinein (`thumbBar.ts`), das echte Menü und das echte Blatt arbeiten weiter.
- **Einbau:** a klein bis mittel (etwa 40 Zeilen CSS in `MorphNav.css` und `PartsSheet.astro`, das Verstecken beim Scrollen am Handy abschalten, Menü-Tests anpassen, Abstand für die iPhone-Leiste unten). b klein (zwei Zeilen).

### N7-04 Starter-Uhr

- **Was:** Der Kopf der Starter-Seite fragt am Handy „wann backst du?“. Die drei Zeilen sind deine Merkhilfe (bald backen 1:1:1, nachmittags 1:3:3, nächster Morgen 1:5:5). „Jetzt gefüttert“ schreibt die Uhrzeit auf. Danach: gefüttert um, bereit ab, bis etwa; der Balken; deine drei Stufen, die aktuelle blau; „im Sommer schneller, im Winter langsamer“; und wann das Glas im Kühlschrank wieder Futter will (aus „alle 5–7 Tage“).
- **Warum:** Das ist die Frage, die man wirklich ans Handy stellt. Und es ist ein Grund, wiederzukommen.
- **Bewusst nicht:** kein Pegel, der im Glas mitsteigt. Die Seite sieht nicht ins Glas. Zeiten und Stufen sind ehrlich, ein gemalter Pegel wäre es nicht.
- **Einbau: mittel.** Eine Insel, etwa 200 Zeilen. Die Zeit liegt nur auf dem Handy (`localStorage`), kein Konto, kein Server. Die Datenschutz-Seite braucht einen Satz dazu.

### N7-05 Quer auf der Arbeitsplatte

- **Was:** Im Backmodus quer: links die Nummer des Schritts in 96 px, daneben der Text (27 px, mit Zeichnung 21 px), rechts die Zeichnung in voller Größe. Unten „weiter“ über ein Drittel der Breite, der Fortschritt als dünne Linie.
- **Warum:** Quer lehnt das Handy an der Mehltüte und steht.
- **Heute:** als Bild gezeigt, weil ein Rahmen am Laptop die Handy-Abfrage (`pointer: coarse`) nicht auslöst.
- **Einbau: klein,** wenn N7-01 steht (eine Medienabfrage, etwa 60 Zeilen CSS).

### N7-06 Wann anfangen?

- **Was:** Eine Uhrzeit einstellen: „ich fange an um“ oder „genießen um“. Die Handgriffe aus dem Beispiel-Zeitplan bekommen ihre Uhrzeit, nach Tagen geordnet. Minus und Plus (30 min) sitzen an den Rändern. Die Uhrzeit selbst öffnet das Rad des Handys. Ein Handgriff zwischen 23 und 6 Uhr wird schwarz, darunter steht, wie viele es sind.
- **Warum:** Geplant wird im Bett oder in der Bahn. Am Anfang steht dein Beispiel unverändert (21:00 bis 11:25), erst beim Drehen wird es der eigene Plan.
- **Einbau: mittel.** Etwa 150 Zeilen, die Abstände stehen in `plans[].schedule`. Über dem gezeichneten Zeitplan oder am Handy an seiner Stelle.

### N7-07 Griffgrößen

| Wo | Was | Heute |
|---|---|---|
| alle Seiten | Menü „pH4“ und „rezepte +“ | 36 px hoch |
| Start | Links unter den Antworten, 8 Stück | 20 px hoch |
| Mehl | Brotnamen in der Übersicht, 12 Stück | 21 px hoch |
| Mehl | Auge „Krume ansehen“, 12 Stück | 40 × 40 px |
| Mehl | Rezeptnamen über den Gruppen, 4 Stück | 14 px hoch |
| Mehl | Rezeptnamen in „Welches Brot“, 7 Stück | 42 px hoch |
| Rezept | „welches mehl für welches brot“ | 41 px hoch |

- **Einbau: klein.** Je Stelle zwei bis vier Zeilen CSS. Dazu ein Test, der auf jeder Seite alle Ziele misst, damit es nicht wieder durchrutscht.

## Rangfolge

1. **N7-01 Backmodus, mit N7-05 quer.** Aufwand groß. Der Moment, für den die Seite am Handy da ist.
2. **N7-06 Wann anfangen?** Aufwand mittel. Die Seite hat alle Zahlen, heute rechnet der Leser.
3. **N7-04 Starter-Uhr.** Aufwand mittel. Ein Grund, jede Woche wiederzukommen.

Danach: N7-07 (klein, gehört einfach gemacht), N7-03a, N7-02.

## Fragen an Valentin

1. Backmodus (N7-01) bauen? ja / nein
2. Wenn ja: Einstieg als Knopf „backen“ unten in der Leiste, oder oben am Arbeitsplan? leiste / arbeitsplan
3. Die Uhr im Schritt (N7-02): a nur Uhrzeiten, b mit Balken, oder keine Uhr? a / b / keine
4. Darf „Geh nach dem Teig, nicht nach der Uhr.“ unter jedem Zeitfenster stehen? ja / nein
5. Leiste am Daumen (N7-03): a, b oder wie heute? a / b / heute
6. Starter-Uhr (N7-04) bauen? Sie merkt sich die Zeit auf dem Handy (kein Server). ja / nein
7. Wann anfangen? (N7-06) bauen? ja / nein
8. Griffgrößen (N7-07) gleich mit in den nächsten Einbau? ja / nein
9. Soll die Seite sich auf den Home-Bildschirm legen lassen (eigenes Symbol, ohne Browser-Leiste)? ja / nein

## Arbeitstexte

Alle Wörter der Entwürfe außer den Rezepttexten sind Arbeitstexte und müssten vor einem Einbau von dir kommen oder bestätigt werden: „kommt jetzt rein“, „ab jetzt“, „angefangen“, „frühestens“, „spätestens“, „weiter um“, „im fenster“, „zeit ist um“, „uhr löschen“, „bildschirm an lassen“, „wann backst du?“, „jetzt gefüttert“, „bereit ab“, „bis etwa“, „neu füttern“, „Wann anfangen?“, „ich fange an um“, „genießen um“, „handgriff“. „genießen“ und der Schlusssatz stehen schon auf der Seite.

## Technik

- Ordner `src/aesthetik/nacht/handy/`:
  - `Page.astro` (Testseite), `Stage.astro` (ein Vorschlag), `PhoneFrame.astro` (ein Handy-Rahmen), `phoneFrames.ts` (Rahmen, Schalter, Vorspulen);
  - `BakeMode.astro` + `bakeMode.ts` (N7-01, N7-02, N7-05), `durations.ts` (Dauern und Runden aus dem Rezepttext lesen), `clock.ts` (die Uhr aller Entwürfe, zum Ausprobieren vorspulbar);
  - `StarterClock.astro` (N7-04), `BakePlanner.astro` (N7-06), `thumbBar.ts` (die Stylesheets von N7-03);
  - `assets/heute-quer-060.webp` (Bild der Seite von heute im Querformat).
- Echt und unverändert eingebunden: `StepCarousel.astro` mit allen Zeichnungen, `stepUses.ts`, `stepDrawings.ts`, `scaling.ts`, `schedule.ts`, `SITE_NOTES.closing`. Die Rahmen „heute“ sind die echten Seiten.
- Rezept: BR-01 Weizenbrot, erste Variante, 1×; N7-01 „Über Nacht“, N7-05 „An einem Tag“. Starter: ST-00.
- Kein Canvas, keine Bibliothek. Das Wischen ist `scroll-snap`, der Rest sind Knöpfe.
- Test: `tests/nacht-handy.spec.ts`, 12 Fälle in 6 Projekten.
- Beim Testen gefunden und behoben: Der liegende Rahmen hat am Handy vor dem ersten Skriptlauf die ganze Seite auf 844 px gezogen. Sein Raum schneidet jetzt ab.
