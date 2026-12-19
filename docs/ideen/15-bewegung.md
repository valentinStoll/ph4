## Oberste Leitlinie

Wortlaut von Valentin (2026-12-19). Gilt vor allem anderen und wird in jedem Design-Dokument mitgeführt.

Was pH4 ist:

- ein persönliches Notizbuch und eine Rezeptsammlung meiner eigenen, erprobten Sauerteig-Rezepte
- optisch, stilistisch und ästhetisch verbindet es den Stil technischer Zeichnungen und eine brutalistische, minimalistische, moderne Ästhetik mit der traditionellen Handwerkskunst des Sauerteigbackens

Ästhetik ist das wichtigste Wort. Nicht nur im Stil technischer Zeichnungen bleiben (das auch), sondern immer die Ästhetik der Seite im Blick haben: Brutalismus, Minimalismus, Inspiration aus Architektur, Mode und Kunst. Und im Kontrast dazu das Thema, die traditionelle Backkunst des Sauerteigs, in diese neue Ästhetik und technische Bildsprache übersetzen.

# Agent 15: Bewegung und Interaktion

Stand: 2026-12-19, Branch `design/ideen`, gebaute Seite aus `dist/`. Nur gelesen. Geändert ist nur diese Datei, nichts committet, nicht gebaut. Freier Speicher vor dem Start: 106 GB.

Grundlage: `docs/ideen/13-aesthetik.md` (Prinzipien 1 bis 12, „So nicht“, Prüffragen), `docs/design/8-animation.md`, `docs/design/10-plan.md` M-01. Die Seite habe ich über die Bilder von Agent 13 (1512 und 390) und über eigene Aufnahmen angesehen.

## Was für alle zehn Ideen gilt

- **Ein Takt.** Jede Dauer kommt aus den Stufen 0,2 / 0,35 / 0,5 / 0,7 / 1 s oder ist ein Vielfaches von 0,7 s. Kurven: `--ease` für die Antwort auf eine Geste, `--ease-sweep` für alles, was über die Fläche wandert. Zwei Ideen brauchen eine gleichmäßige Geschwindigkeit (`linear` oder `steps`). Das ist dieselbe Ausnahme, die Laib und Glas schon haben, und steht jeweils dabei.
- **Drei Bewegungsarten, mehr nicht.** Schneiden (eine Kante gibt etwas frei), Zeichnen (ein Strich entsteht in der Reihenfolge, in der man ihn ziehen würde), Zählen (eine Zahl läuft auf ihren Wert). Nichts schwebt, federt, zoomt oder pulsiert.
- **Reihenfolge beim Erscheinen:** erst der Plan, dann das Maß (Blau), zuletzt die Hand (Bleistift). Das ist Prinzip 8 als Zeitregel.
- **Reduzierte Bewegung:** Bei jeder Idee steht sofort der Endzustand. Keine Idee versteckt Inhalt, der ohne Skript fehlen würde.
- **Technik:** nur CSS und die Web Animations API, animiert werden `transform`, `opacity` und `clip-path`. Keine Bibliothek, kein WebGL, kein Canvas (eine Ausnahme in 15-03 c, dort begründet).
- **Unangetastet:** der blaue Wischer, der Sweep, die Sucher-Ecken, das wandernde Licht, alle Texte, Mengen, Zeiten und Temperaturen, alle Fotos.

## Probeaufnahmen

Fünf Ideen habe ich auf der gebauten Seite angespielt. Die Bewegung wird dabei zur Laufzeit in die Seite geladen, im Repo ist nichts geändert. Es sind Skizzen, keine fertigen Fassungen. Ordner: `.shots/ideen/15-bewegung/` (31 MB).

| Idee | Video | Standbilder |
|---|---|---|
| 15-01 b | `15-01b-zeitplan-plotter-1512.webm` | `…-0700ms.png`, `…-1400ms.png` |
| 15-02 b | `15-02b-zeile-geht-auf-1512.webm` | `…-0250ms.png`, `…-0400ms.png` |
| 15-04 b | `15-04b-foto-aus-raster-1512.webm` | `…-0230ms.png`, `…-0430ms.png`, `…-ende.png` |
| 15-05 b | `15-05b-zaehlwerk-1512.webm` | `…-0170ms.png` |
| 15-06 a | kein Video | `15-06a-leiste-liest-mit-390-040.png`, `…-050.png` |

Bekannte Mängel der Skizzen: In 15-02 liegt die neue Seite in einem eingebetteten Fenster, deshalb startet ihr Sweep zu früh. In 15-04 hat das Foto im Video noch keine saubere Kante am Rahmen. In 15-01 blenden die Notizen ein, statt sich zu zeichnen.

---

## 15-01 Der Zeitplan zeichnet sich in der Zeit

**Impulse:** 10 (Plotter), 2 (Messdiagramm).

**Was:** Wenn der Beispiel-Zeitplan ins Bild kommt, zieht ein Stift ihn von links nach rechts, mit gleichbleibender Geschwindigkeit. Weil Zeit hier eine Länge ist, dauert die Nacht im Kühlschrank auch beim Zeichnen lang, und Mischen, Falten und Formen huschen als dichte Folge kurzer Striche vorbei. Man sieht in zwei Sekunden, wo man etwas tun muss und wo man nur wartet. Die Bleistiftnotizen kommen einen Takt hinter dem Stift.

```
t = 0,7 s
STARTER RAUS, FÜTTERN        NOCHMAL FÜTTERN
/                            /
|///////////////[starter]////|///[3–6 h]|:|:|:|:|::::::|      <- Stift (2 px Blau)
21:00    00:00    03:00    06:00    09:00    12:00   15:00
```

**Ort:** Rezeptseite, Abschnitt „Beispiel-Zeitplan“, nur dort. 1512 und 1280: waagerechter Balken, Stift läuft nach rechts. 390: senkrechter Balken, Stift läuft nach unten. Einmal pro Seitenaufruf, und noch einmal beim Wechsel des Plans („Über Nacht“ / „An einem Tag“), damit man den Unterschied der beiden Längen sieht.

**Zeitachse (Fassung b):**

| Zeit | Was | Kurve |
|---|---|---|
| 0 bis 2,1 s (3 × 0,7) | Balken wird freigelegt (`clip-path`), Uhrzeiten und Tagesmarken erscheinen, wenn der Stift sie passiert (0,2 s) | `linear` |
| je Notiz: Stift + 0,7 s | Hinweisstrich und Bleistiftnotiz (0,35 s) | `--ease` |
| 2,1 bis 2,45 s | Block „genießen“ wird von links freigelegt | `--ease` |

- **a (dezent):** Dauer 1 s (`--dur-sweep`), ohne Stiftlinie. Nur die Kante wandert, die Notizen stehen von Anfang an.
- **b (mittel):** wie in der Tabelle, mit 2 px blauer Stiftlinie, die am Ende verschwindet. Aufnahme vorhanden.
- **c (radikal):** Der Stift setzt an jeder „du“-Marke kurz ab (0,2 s Halt je Marke, `steps`). Die Marken werden so zu Schlägen: sieben schnelle Halte am Nachmittag, dann 13 Stunden nichts. Dazu zieht sich jeder Hinweisstrich als Linie (`stroke-dashoffset`) zur Notiz. Gesamt etwa 3,5 s (5 × 0,7).

**Leitbild:** Prinzip 7 (Zeit ist eine Länge, Langsames ist langsam: die Bewegung lügt genauso wenig wie die Strecke), 3 (jede Linie entsteht als das, was sie ist), 8 (die Hand kommt zuletzt), 9 (Blau misst: der Stift ist der Messkopf). Sol LeWitt: Die Ausführung der Anweisung ist das Werk.

**Praktischer Nutzen:** Ja. Der Zeitplan ist heute das dichteste Bild der Seite. Die Zeichenfolge führt das Auge einmal in der richtigen Reihenfolge durch.

**Aufwand:** a = S, b = S bis M, c = M. Ein kleines Skript mit `IntersectionObserver` und Web Animations API. Die Positionen stehen schon als Prozentwerte im Markup. Für c müssen die Hinweisstriche als SVG-Linien vorliegen.

**Reduzierte Bewegung:** Der Plan steht sofort fertig da.

**Risiken:** `linear` ist eine Ausnahme von den zwei Kurven (wie beim Laib). 2,1 s sind lang: Der Plan darf währenddessen nicht leer wirken, deshalb bleiben Achse, Legende und Überschrift von Anfang an stehen. Wer schnell vorbeiscrollt, sieht nur das Ende. Das ist in Ordnung, die Animation wird dann übersprungen.

---

## 15-02 Die Zeile geht auf

**Impulse:** Seitenwechsel als Blatt aus einer Mappe (neu gedacht), stärkerer erster Eindruck der Startseite.

**Was:** Auf der Startseite steht jeder Rezeptname zwischen zwei Linien. Beim Klick fahren genau diese zwei Linien auseinander, die obere nach oben, die untere nach unten, und im Spalt liegt die Rezeptseite. Das ist der Einschnitt, der im Ofen aufgeht, als Seitenwechsel. Statt ein Blatt aus einer Mappe zu ziehen, schneidet man die Liste an der Stelle auf, die man gewählt hat.

```
vorher                      0,25 s                        0,7 s
──────────────────          ────────────────── ↑
BR-03 ROGGENMISCHBROT       BR-03                         BR-03
──────────────────          ROGGEN-                       ROGGEN-
BR-04 SAATENBROT            MISCHBROT      [foto]         MISCHBROT      [foto]
                            ────────────────── ↓          20 % Roggen …
```

**Ort:** nur der Weg Startseite (Rezeptliste) → Rezeptseite. Alle anderen Seitenwechsel behalten den blauen Wischer. Zurück zur Startseite: dieselbe Bewegung rückwärts (die Linien schließen sich auf die Zeile), oder der Wischer. 1512, 1280 und 390.

**Zeitachse (Fassung b):** Klick → Linien und Spalt 0,7 s mit `--ease-sweep`, nur `clip-path` und `transform`. Danach startet der Sweep des Rezeptnamens wie heute.

- **a (dezent):** Der Wischer bleibt. Davor fahren die zwei Linien der gewählten Zeile 8 px auseinander (0,2 s, `--ease`), und der Wischer startet aus dieser Zeile. Kleine Geste, gleiches System.
- **b (mittel):** wie oben: Der Spalt öffnet sich, die alte Seite bleibt stehen und wird abgedeckt. Kein Blau. Aufnahme vorhanden.
- **c (radikal):** Die alte Seite wird wirklich geteilt: Die obere Hälfte fährt nach oben aus dem Bild, die untere nach unten. Der Name bleibt als einziges stehen und wird zum Titel der Rezeptseite (gleiche Schrift, er wandert an seinen Platz). Ein Schnitt durch die ganze Seite.

**Leitbild:** Prinzip 6 (der Schnitt ist das Motiv, „ein Schnitt, der aufgeht“ steht wörtlich in der Tabelle zum Ofentrieb), 12 (ein Ort, ein Grund: nur hier gibt es die zwei Linien), 3 (die Linien, die trennen, sind die Linien, die sich bewegen), 1 (keine neue Fläche, kein neues Element).

**Praktischer Nutzen:** Man sieht, woher die neue Seite kommt. Sonst keiner.

**Aufwand:** a = S, b = M, c = L. Technik: View Transitions API des Browsers (Astro nutzt sie schon für den Wechsel) mit eigenem `clip-path` für die neue Seite. Die Lage der Zeile wird beim Klick gemessen und als CSS-Variable übergeben. Ohne Unterstützung im Browser läuft der blaue Wischer wie heute. c braucht ein gemeinsames Element für den Namen und zwei Bildhälften der alten Seite.

**Reduzierte Bewegung:** sofortiger Wechsel wie heute.

**Risiken:** Der blaue Wischer ist ein festgelegter Baustein. Diese Idee ersetzt ihn an genau einer Stelle. Das ist eine Entscheidung für Valentin, deshalb gibt es a, die ihn behält. Drei andere Seitenwechsel (Blatt, Schriftfeld, Schalung) wurden früher schon verglichen und nicht genommen. Diese Idee ist keiner davon. Am Handy kollidiert sie mit dem aufklappenden Foto der Liste (Q-03, offen): b und c erst festlegen, wenn Q-03 beantwortet ist.

---

## 15-03 Auftritt der Startseite: Masse, Schnitt, Maß, Hand

**Impulse:** stärkerer erster Eindruck mit Wortmarke und Laib, 10 (Plotter).

**Was:** Heute kommen Wortmarke, Text, Laib, Maßlinie und zwei Notizen fast gleichzeitig. Die Idee gibt dem ersten Bildschirm eine Reihenfolge, die das Leitbild in zwei Sekunden vorführt: Erst steht die schwarze Masse. Dann wird sie geschnitten. Dann wird gemessen. Zuletzt schreibt die Hand.

**Ort:** Startseite, erster Bildschirm, nur beim ersten Laden und nach dem Wischer. 1512, 1280, 390.

**Zeitachse (Fassung b):**

| Zeit | Was | Kurve |
|---|---|---|
| 0 bis 1 s | Wortmarke „PH4.“ kommt mit dem Sweep, aber als volle Blockschrift ohne Stege (Big Shoulders Display statt Stencil, gleiche Breiten) | `--ease-sweep` |
| 0,7 bis 1,05 s | Die Stege werden geschnitten: Die volle Schrift wird von oben nach unten weggenommen, darunter steht die Schablonenschrift. Buchstabe für Buchstabe, 0,07 s versetzt | `--ease` |
| 1,05 bis 1,75 s | Die blaue Maßlinie unter dem Laib zieht sich von der linken Begrenzung zur rechten, dann erscheint ihre Beschriftung | `--ease-sweep` |
| 1,75 bis 2,1 s | Die zwei Bleistiftnotizen: erst der Pfeil (gezeichnet), dann die Schrift | `--ease` |

- **a (dezent):** nur die Reihenfolge. Maßlinie und Notizen warten auf die Wortmarke und kommen in der Folge Plan, Maß, Hand. Keine neue Bewegungsart.
- **b (mittel):** wie in der Tabelle, mit den geschnittenen Stegen.
- **c (radikal):** Zusätzlich wird der Laib beim ersten Erscheinen „gesiebt“: Seine Punkte fallen in 1 s in zufälliger Reihenfolge an ihren Platz (ein Zufallsraster gibt das erste Bild des vorhandenen Sprites frei), dann läuft der Ofentrieb wie heute. Das ist die einzige Stelle, an der ich ein Canvas vorschlage, weil ein Zufallsraster mit CSS nicht geht. Mehl macht eine Form sichtbar.

**Leitbild:** Prinzip 1 (eine Masse, erst allein), 6 (die Stege im Logo sind Schnitte, jetzt sieht man sie entstehen), 4 und 9 (Blau misst), 8 (die Hand kommt zuletzt), 10 (Punkte sind Mehl, c).

**Praktischer Nutzen:** keiner. Es ist der Moment, in dem man versteht, was für eine Seite das ist.

**Aufwand:** a = S (nur Verzögerungen), b = M, c = L. b: zwei übereinanderliegende Schriftebenen, die obere mit `clip-path`. Vorher prüfen, ob beide Schriften wirklich dieselben Buchstabenbreiten haben und wie die Prägung des Logos darauf reagiert.

**Reduzierte Bewegung:** alles steht sofort, Wortmarke in Schablonenschrift.

**Risiken:** Der erste Bildschirm darf nicht langsamer lesbar werden: Der Einleitungstext steht deshalb in allen Fassungen von Anfang an. Die Laib-Schleife ist Frage Q-04 und bleibt unberührt, c betrifft nur das erste Erscheinen. „Buchstaben, die einzeln hereinwackeln“ steht unter „So nicht“: Hier bewegt sich kein Buchstabe, es wird nur geschnitten. Trotzdem ist b die Fassung, die am ehesten zu viel ist.

---

## 15-04 Das Foto entwickelt sich aus dem Raster

**Impulse:** Fotos entwickeln sich bei Hover aus dem Stippling-Raster.

**Was:** Zeigt man in der Rezeptliste auf einen Namen, erscheint das Brotfoto heute durch Einblenden. Neu erscheint es als Punktraster: erst kleine Punkte auf dem Beton, die wachsen, bis sie sich berühren und das Foto geschlossen ist. Der gepunktete Laib oben auf der Seite und das echte Brot werden so ein und dasselbe Ding in zwei Zuständen. Das Foto selbst wird nicht verändert, es liegt nur eine Lochmaske davor.

**Ort:** Startseite, Rezeptliste, das Foto neben dem Namen. 1512 und 1280 bei Hover und Fokus. Nur dort. Auf der Rezeptseite steht das Foto sofort, weil man dort backen will.

**Zeitachse (Fassung b):** Punktradius 0 → voll in 0,7 s mit `--ease-sweep`. Raster 7 px. Beim Verlassen in 0,2 s weg (ohne Raster). Die Wartezeit von 70 ms gegen Flackern bleibt.

- **a (dezent):** 0,35 s, feines Raster (4 px). Man nimmt es eher als körniges Einblenden wahr.
- **b (mittel):** 0,7 s, Raster 7 px, gut sichtbare Punkte. Aufnahme vorhanden.
- **c (radikal):** Solange man nur zeigt, bleibt das Foto ein Rasterbild in halber Deckung (Punkte bei etwa 60 % ihres Wegs), also eine Vorschau in der Sprache der Seite. Erst beim Klick schließt es sich ganz, und dieser Moment geht in den Seitenwechsel über (passt zu 15-02). Das warme Foto gibt es dann erst auf der Rezeptseite.

**Leitbild:** Prinzip 10 (Punkte gehören dem Lebendigen), 6 (freilegen statt überblenden), 12 (ein Ort), dazu die stärkste Wirkung der Seite aus dem Leitbild: Das Foto ist das einzig Warme, und hier sieht man es aus dem Kalten kommen.

**Praktischer Nutzen:** keiner.

**Aufwand:** a und b = S. Eine CSS-Maske (`mask-image` mit Punktmuster, harte Kante), der Punktradius als registrierte CSS-Variable (`@property`), eine `transition`. Kein Skript. Der 2-px-Rahmen muss von der Bildebene auf den Rahmen darum wandern, sonst wird er mit gerastert. c = M.

**Reduzierte Bewegung:** Foto sofort, wie heute.

**Risiken:** Die Maske nutzt technisch einen radialen Verlauf mit harter Kante. Sichtbar ist kein Verlauf, nur Punkte. Browser ohne `@property` zeigen das Foto sofort. Am Handy klappt das Foto beim Scrollen auf (Q-03, offen): Dort erst einsetzen, wenn Q-03 entschieden ist. c nimmt dem Zeigen das echte Foto weg. Das kann zu streng sein.

---

## 15-05 Zählwerk in der Stückliste

**Impulse:** Mengen in der Stückliste zählen wie ein Zählwerk beim Umschalten.

**Hinweis zu Q-05:** Die offene Frage Q-05 schlägt für denselben Moment eine kurze blaue Färbung vor. Ich entscheide sie nicht. Das Zählwerk ist eine andere Antwort auf dieselbe Lücke. Beides zusammen wäre zu viel.

**Was:** Beim Wechsel von Menge oder Mehl rollen in der Gramm-Spalte nur die Ziffern, die sich ändern, wie die Rollen einer mechanischen Waage. Die Einerstelle zuerst, dann Zehner, dann Hunderter. Ziffern, die gleich bleiben, stehen still. So sieht man ohne Farbe, welche Zeilen sich geändert haben und welche nicht (beim Mehlwechsel bleiben Starter und Salz ruhig).

```
01   2[9→8]0 g   Weizenmehl 550 S-Fit       1× → 2×
     5 8 0
05     [1→2][1→2] g   Salz
```

**Ort:** Rezeptseite, Stückliste, Spalte der Mengen. Am Handy im aufgezogenen Blatt. Nicht im Arbeitsplan, nicht im Zeitplan.

**Zeitachse (Fassung b):** je Ziffer 0,35 s mit `--ease`, von rechts nach links um 0,05 s versetzt. Eine dreistellige Zahl steht nach 0,45 s. Der neue Wert steht sofort im Dokument, die Bewegung liegt nur darüber.

- **a (dezent):** kein Rollen. Die Zahl springt in vier Schritten über Zwischenwerte auf den neuen Wert (0,2 s, `steps(4)`), wie eine Waage, die sich einpendelt.
- **b (mittel):** Rollen je Ziffer wie oben. Aufnahme vorhanden.
- **c (radikal):** Die Liste wird wie beim Abwiegen abgearbeitet: Position 01 rollt, dann 02, dann 03 (je 0,2 s versetzt, Gesamt 1 s). Dazu rollt im schwarzen Kopf „1 laib“ auf „2 laibe“ mit. Das ist die langsamste Fassung, für eine Bedienung eigentlich zu langsam.

**Leitbild:** Prinzip 4 (messen statt malen), Tabelle „Teig“ (Gewicht in Mono, rechtsbündig, wie auf einer Waage abgelesen), 2 (Papier hält Zahlen), 12 (nur hier).

**Praktischer Nutzen:** Ja. Man sieht, dass und wo sich Zahlen geändert haben. Das ist der Befund A-08 aus der Design-Runde.

**Aufwand:** a = S, b = M, c = M. Das Skript in `recipeControls.ts` kennt alten und neuen Wert. Je geänderter Ziffer ein Fenster mit zwei Ziffern übereinander, `transform` auf dem inneren Teil. Mono-Schrift hat feste Breiten, deshalb springt nichts. Für Screenreader bleibt der Zellentext der neue Wert, die Rollen sind `aria-hidden`.

**Reduzierte Bewegung:** Zahlen wechseln sofort, wie heute.

**Risiken:** „Ladebildschirm mit Zähler“ steht unter „So nicht“. Hier zählt nichts hoch, um Zeit zu füllen, sondern die Zahl ist der Inhalt, und sie steht nach einer halben Sekunde. Trotzdem: nicht langsamer als b. Stellenwechsel (95 → 190 g) und Kommazahlen brauchen saubere Behandlung.

---

## 15-06 Die Stückliste liest mit

**Impulse:** keiner direkt. Nah an 7 (Zeit) und am Backmodus, aber ohne Modus.

**Was:** Positionsnummern verbinden Stückliste und Arbeitsplan, heute nur im Kopf des Lesers. Neu antwortet die Stückliste auf den Arbeitsgang, bei dem man gerade ist. Am Handy zeigt die schwarze Leiste unten statt „5 zutaten“ das, was dieser Schritt braucht: „04  120 g starter“. Mit Teig an den Händen muss man das Blatt nicht aufziehen. Am Desktop wird die Zeile in der Stückliste markiert.

```
390 px, Leiste unten:

| STÜCKLISTE                 5 zutaten ↑ |     bei 010, 020, 060 …
| STÜCKLISTE        04  120 g starter ↑ |     bei 040
| STÜCKLISTE           05  11 g salz ↑ |     bei 050
```

**Ort:** Rezeptseite. 390: die feste Leiste „Stückliste“. 1512 und 1280: die Stückliste links neben dem Arbeitsplan. Nur bei Arbeitsgängen, in denen eine Zutat dazukommt.

**Zeitachse:** Wechsel der Leistenzeile 0,35 s mit `--ease`: Die alte Zeile wird nach oben weggeschnitten, die neue kommt von unten (derselbe Schnitt wie im Zählwerk 15-05). Am Desktop: 2 px blaue Marke links an der Zeile, 0,2 s.

- **a (dezent):** nur am Handy, nur der Text der Leiste. Bild vorhanden (`…-040.png`, `…-050.png`). Die blaue Nummer im Bild ist nur zur Erklärung da und gehört nicht zur Fassung a.
- **b (mittel):** dazu am Desktop: Zeigt oder tippt man auf einen Arbeitsgang, bekommt die passende Zeile der Stückliste die blaue Marke, und umgekehrt (Zeile in der Stückliste → Arbeitsgang, in dem die Zutat dazukommt).
- **c (radikal):** Am Desktop zieht sich eine blaue Hinweislinie vom Arbeitsgang zur Position in der Stückliste, im rechten Winkel wie in einer Zeichnung (0,5 s, gezeichnet). Am Handy steht die Menge zusätzlich in Mono direkt unter dem Arbeitsgang.

**Leitbild:** Prinzip 12 (die Probe „was erfährt jemand mit Teig an den Händen dadurch“ besteht diese Idee am klarsten), 9 (Blau markiert, was gewählt ist), 11 (die Fuge zwischen Liste und Plan), Positionsnummern aus der technischen Zeichnung.

**Praktischer Nutzen:** hoch. Es ist die einzige Idee hier, die eine Handbewegung in der Küche spart.

**Aufwand:** a = M, b = M, c = L. Es fehlt eine Zuordnung von Arbeitsgang zu Zutat. Sie ist eine Datenergänzung in den Rezeptdateien (ein Feld je Schritt, z. B. `uses: [starter]`), kein Text von Valentin und keine geänderte Menge: Die Zahl kommt aus der Stückliste, mit der gewählten Menge. Der Schritt in der Bildmitte wird mit `IntersectionObserver` bestimmt, kein Scroll-Handler.

**Reduzierte Bewegung:** Der Text wechselt ohne Bewegung. Die Funktion bleibt.

**Risiken:** Die Leistenzeile ist neuer Text. Er besteht aber nur aus Positionsnummer, Menge und Zutatenname aus der Stückliste. Bei „Mehl und Wasser mischen“ sind es drei Positionen: Dann steht „01–03“ mit der Zahl der Zutaten, oder die Leiste bleibt bei „5 zutaten“. Valentins Randnotizen weichen an zwei Stellen vom Plan ab (Autolyse, Salz): Die Leiste folgt dem Plan, nicht der Notiz. Screenreader: Die Leiste darf nicht bei jedem Scrollen vorgelesen werden (kein `aria-live`).

---

## 15-07 Garpegel am Arbeitsgang Stockgare

**Impulse:** 9 (ASCII-Animation an einzelnen Arbeitsschritten), 2 (Teigvolumen in der Stockgare).

**Zum Impuls:** Das Leitbild schließt Blasen-Animationen aus („Gare ist immer ein Stand gegen eine Marke“) und warnt davor, das ASCII-Glas zu vervielfachen. Ich übersetze den Impuls deshalb: kein ASCII-Bild und keine Blasen, sondern ein Pegel aus Mono-Zeichen mit zwei Marken. Er ist das Gegenstück zum Starterglas, nicht dessen Kopie.

**Was:** Neben dem einen Arbeitsgang, in dem der Teig wachsen soll, steht ein schmaler Pegel: unten die Marke „start“, oben die Marke aus dem Rezepttext („+50 %“). Der Stand steigt sehr langsam von der einen zur anderen Marke. Es ist die langsamste Bewegung der Seite.

```
060   Stockgare mit 3–4 Runden Dehnen und Falten …        ┤ +50 %
      Dann weiter gehen lassen bis etwa +50 % Volumen …   │
                                                           │░░░
                                                           │▒▒▒
                                                           ┤ start
```

**Ort:** Rezeptseite, Arbeitsplan, nur der Arbeitsgang Stockgare, rechts unter der Dauer. 1512 und 1280 in der Dauer-Spalte, 390 unter der Dauerangabe. Die obere Marke kommt aus dem Rezept: Weizenbrot +50 %, Ciabatta +40 %. Wo das Rezept kein Ziel nennt (Roggenmischbrot, siehe A7-05), gibt es keinen Pegel.

**Zeitachse:**

- **a (dezent):** Standbild. Der Pegel steht auf der oberen Marke. Keine Bewegung, nur das Maß.
- **b (mittel):** Einmal, wenn der Arbeitsgang ins Bild kommt: Der Stand steigt in 8 Schritten von „start“ zur Marke, ein Schritt je 0,7 s (5,6 s, `steps`). Dann bleibt er stehen. So langsam, dass man es erst beim zweiten Hinsehen merkt.
- **c (radikal):** echte Zeit. Ein Tipp auf den Pegel startet ihn, und er braucht für den Weg die Dauer aus dem Rezept. Das Zeitfenster „4–5 h“ ist als Bereich an der Skala markiert (Toleranz), nicht als Punkt. Der Stand bleibt beim Neuladen erhalten. Es wäre vermutlich die langsamste Animation, die eine Rezeptseite je hatte.

**Leitbild:** Prinzip 7 (Langsames ist langsam), 4 (ein Stand gegen eine Marke statt ein Bild von Teig), 10 (Raster zeigt, was lebt), 12 (ein Arbeitsgang, nicht jeder), Tabelle „Toleranz“ (c).

**Praktischer Nutzen:** a und b: Man findet den wichtigsten Wert des Rezepts sofort. c: ein Küchenwecker, der zur Seite passt.

**Aufwand:** a = S, b = S bis M, c = L. Mono-Text in einem `<pre>`, per Skript zeilenweise gefüllt wie beim Starterglas. Der Wert „+50 %“ muss als Feld am Schritt stehen (heute nur im Fließtext), das ist eine Datenergänzung ohne Textänderung.

**Reduzierte Bewegung:** Fassung a.

**Risiken:** c widerspricht Valentins eigenem Satz „Geh nach dem Teig, nicht nach der Uhr“, wenn der Pegel nach der Uhr steigt. Ich würde c deshalb nur als Bereich zeigen („frühestens“ bis „spätestens“) oder weglassen. Ein zweites ASCII-Objekt kann das Starterglas entwerten (Prinzip 12): Der Pegel muss klein und ohne Glasform bleiben. Die Kopfhöhe der Rezeptseite ist nicht betroffen, die Zeilenhöhe des Arbeitsgangs darf aber nicht wachsen.

---

## 15-08 Einzelheit: die Lupe auf der Krume

**Impulse:** 5 (Lupe auf dem Krumenfoto mit Sucher-Ecken).

**Was:** Das Krumenfoto heißt schon „Detail“. Neu kann man darin eine Einzelheit herausnehmen, wie in einer Zeichnung: Ein Sucher-Rahmen folgt dem Zeiger oder Finger über das Foto, und daneben liegt derselbe Ausschnitt doppelt so groß, mit dem Maßstab „2 : 1“. Das Foto wird nicht beschnitten oder bearbeitet. Gezeigt wird ein Ausschnitt derselben Datei in höherer Auflösung.

```
┌───────────────┐
│   krume       │        ┌──────────┐
│     ⌜ ⌝       │ ────── │ ausschnitt│
│     ⌞ ⌟       │        │   2 : 1   │
└───────────────┘        └──────────┘
 DETAIL  krume vom landbrot
```

**Zum Vermessen der Poren:** Eine Porengröße in Millimetern braucht ein echtes Maß am Foto. Das gibt es heute nicht (die Brotmaße sind noch `TODO(valentin)`). Ohne Wert keine Maßlinie (Prinzip 4). Der Maßstab „2 : 1“ ist dagegen immer wahr. Sobald Valentin die Breite des Anschnitts einträgt, kann b eine echte Skala zeigen.

**Ort:** Rezeptseite, das Krumenfoto unter Stückliste und Schriftfeld. Nur bei Rezepten mit eigenem Krumenfoto, nie bei „foto folgt“. 1512 und 1280: der Ausschnitt liegt rechts neben dem Foto auf dem Beton, über dem Rand des Arbeitsplans. 390: der Ausschnitt ersetzt das Foto an Ort und Stelle, solange der Finger aufliegt.

**Zeitachse:** Sucher-Ecken erscheinen wie überall (8 px Weg, 0,35 s, `--ease`). Der Ausschnitt wird von der Fotokante her freigelegt (`clip-path`, 0,35 s). Der Rahmen folgt dem Zeiger ohne Verzögerung.

- **a (dezent):** Ecken und Ausschnitt nur bei Zeigen, „2 : 1“ in Mono. Beim Verlassen ist alles weg.
- **b (mittel):** Ein Klick oder Tipp legt die Einzelheit fest: Der Rahmen bleibt stehen und bekommt einen Kennbuchstaben („A“), der Ausschnitt bleibt liegen. Mit Skala, sobald es ein echtes Maß gibt (bis dahin sichtbar als Platzhalter markiert).
- **c (radikal):** Die Stelle ist bei allen Broten dieselbe (gleicher relativer Ausschnitt, gleiche Vergrößerung). Auf der Startseite im Mehl-Blatt lassen sich die Einzelheiten zweier Brote nebeneinander legen. Erst die gleiche Aufnahme zeigt den Unterschied.

**Leitbild:** Prinzip 6 (der Anschnitt ist der Moment der Wahrheit), 5 (c: die Reihe zeigt den Unterschied), 4 (Maßstab statt Schmuck), 7 der Leitlinien (ehrliche Fotos: nichts wird verändert), technische Zeichnung „Einzelheit“.

**Praktischer Nutzen:** Man sieht die Porung, an der man das eigene Ergebnis misst. Besonders am Handy, wo das Foto klein ist.

**Aufwand:** a = M, b = M, c = L. Zweite, größere Fassung desselben Fotos aus der vorhandenen Bildpipeline, als Hintergrund im Ausschnitt mit `background-position` aus der Zeigerposition. Tastatur: Fokus auf dem Foto, Pfeiltasten bewegen den Rahmen.

**Reduzierte Bewegung:** Ausschnitt erscheint ohne Freilegen. Die Funktion bleibt.

**Risiken:** Nah an zwei Punkten aus „So nicht“: „eigener Mauszeiger“ und „Bilder, die beim Zeigen zoomen“. Der normale Zeiger bleibt deshalb sichtbar, und das Foto selbst wird nie größer. Vergrößert wird nur daneben. Sucher-Ecken stehen sonst nur an Dingen, die man anklicken kann: In a ist das Foto das nicht, erst b macht es bedienbar. Deshalb ist b die sauberere Fassung. Die Fotos müssen genug Auflösung für 2 : 1 haben (prüfen). c setzt Fotos mit gleichem Standpunkt voraus. Die gibt es heute nicht.

---

## 15-09 Der Zeitplan ab jetzt

**Impulse:** 7 (Live-Zeitstrahl: „wenn du jetzt startest, ist es morgen um 11:30 fertig“).

**Was:** Der Beispiel-Zeitplan beginnt um 21:00. Ein Tipp stellt ihn auf die eigene Uhr: Die Uhrzeiten unter dem Balken rutschen auf „jetzt“, und am Ende steht, wann das Brot fertig ist. Der Balken selbst bewegt sich nicht, weil die Dauern gleich bleiben. Es verschiebt sich nur die Skala darunter, wie ein Lineal, das man anlegt.

```
[//////starter/////][::teig::][:::::kühlschrank:::::][█][  ] GENIESSEN
21:00   00:00   03:00   06:00  …                              beispiel
   ↓ tippen
14:20   17:20   20:20   23:20  …            fertig: morgen 04:45   ab jetzt
```

**Ort:** Rezeptseite, Beispiel-Zeitplan, die Uhrzeit-Achse. 1512 und 1280 waagerecht, 390 senkrecht.

**Zeitachse:** Die Uhrzeiten wechseln durch Rollen der Ziffern (0,35 s, wie 15-05), von links nach rechts um 0,05 s versetzt. In c fährt die Achse als Ganzes (0,7 s, `--ease-sweep`).

- **a (dezent):** ein kleiner Umschalter in Mono an der Achse, „beispiel / ab jetzt“. Nur die Uhrzeiten und Tagesmarken ändern sich.
- **b (mittel):** dazu eine blaue Marke „jetzt“ am Anfang des Balkens und die Endzeit als Maß am Block „genießen“. Fällt ein „du“-Schritt in die Nacht (zwischen 23 und 6 Uhr), wird seine Marke gestrichelt gezeichnet (Linienart „später“ aus Prinzip 3).
- **c (radikal):** Man fasst die Achse an und zieht sie: Entweder der Anfang hängt an „jetzt“ oder man zieht das Ende auf die Uhrzeit, zu der das Brot fertig sein soll, und liest ab, wann man anfangen muss. Die Achse rastet in Schritten von 15 Minuten.

**Leitbild:** Prinzip 7 (Zeit ist eine Länge: Die Länge bleibt, nur der Nullpunkt wandert), 4 (Bemaßung), 9 (Blau markiert „jetzt“), On Kawara (eine Uhrzeit aufgeschrieben, nicht illustriert).

**Praktischer Nutzen:** hoch. „Wann muss ich anfangen?“ ist die erste Frage beim Planen.

**Aufwand:** a = M, b = M, c = L. Rechnen im Browser aus den vorhandenen Segmenten (`schedule.ts` kann Uhrzeiten schon umrechnen). Die Uhrzeit des Besuchers gibt es erst im Browser, im HTML steht deshalb immer der Beispielplan.

**Reduzierte Bewegung:** Uhrzeiten wechseln sofort.

**Risiken:** Die neuen Wörter („ab jetzt“, „fertig“) sind neue Texte und in jedem Prototyp als Platzhalter markiert. Die Spannen („3–6 h“, „12–14 h“) machen eine Endzeit auf die Minute unehrlich: besser „ca.“ und auf Viertelstunden gerundet. Am Block „genießen“ steht schon Blau, mit „jetzt“ sind es zwei Stellen im Bild, mehr geht nicht (Prinzip 9). F-37 (sichtbare Endzeit im Zeitplan) ist offen und wird hier nicht entschieden: Diese Idee ist ein Umschalter, keine Änderung am Beispielplan. Zusammen mit 15-01: Erst zeichnet sich der Plan, der Umschalter kommt danach.

---

## 15-10 Backmodus: ein Arbeitsgang, groß

**Impulse:** Backmodus für die Küche (Schritte abhaken, Bildschirm bleibt an, aktueller Schritt groß).

**Abgrenzung:** Das Konzept eines Backmodus liegt bei Agent 16. Hier steht nur, wie er sich bewegt und bedienen lässt.

**Was:** Der Arbeitsplan wird zu einer Folge, in der immer genau ein Arbeitsgang groß steht: Nummer, Text, Dauer. Die anderen sind nur noch ihre Nummern am Rand, wie Positionen in einer Zeichnung. Abhaken ist ein Bleistiftstrich durch die Nummer. Dann schneidet sich der nächste Schritt herein.

```
390 px
┌─────────────────────────┐
│ 010 020 030             │  erledigt: Nummern, mit Bleistift durchgestrichen
│                         │
│ 040                     │
│ STARTER EINARBEITEN     │  der laufende Schritt: Valentins Text, unverändert,
│ UND 30 MIN RUHEN        │  nur größer gesetzt
│ LASSEN.                 │
│                 30 min  │
│                         │
│ 050 060 070 080 090 100 │  kommt noch
│ [ erledigt ]            │
└─────────────────────────┘
```

**Ort:** Rezeptseite, Arbeitsplan, vor allem 390. Einstieg über einen Umschalter am Arbeitsplan.

**Zeitachse:**

| Zeit | Was | Kurve |
|---|---|---|
| 0 bis 0,35 s | Bleistiftstrich zieht sich durch die Nummer (gezeichnet, leicht schief) | `--ease` |
| 0,2 bis 0,7 s | Der erledigte Schritt wird nach oben weggeschnitten, der nächste von unten freigelegt | `--ease-sweep` |
| danach | Die Leiste „Stückliste“ zeigt die Zutat des neuen Schritts (15-06) | `--ease` |

- **a (dezent):** kein Modus. Im normalen Arbeitsplan lässt sich jeder Arbeitsgang durch Tippen auf die Nummer abhaken (Bleistiftstrich, der Text wird grau). Der Stand bleibt beim Neuladen erhalten.
- **b (mittel):** der Modus wie skizziert, dazu bleibt der Bildschirm an (Wake Lock). Tippen irgendwo auf den Schritt hakt ab, Wischen nach unten geht einen Schritt zurück.
- **c (radikal):** Vollbild in Schwarz auf Papier, der Schritt in Display-Schrift so groß, dass man ihn aus zwei Metern liest. Die Ziele sind so groß, dass ein Fingerknöchel reicht. Beim Backschritt steht nur die Temperatur riesig im Bild.

**Leitbild:** Prinzip 1 (eine Masse pro Bildschirm: hier der eine Schritt), 8 (die Hand hakt ab, und nur der Strich ist schief), 6 (Schneiden als Wechsel), Sol LeWitt und Richard Serra (die Anweisung ist das Werk), Leitlinie 1 (Küche, Teig an den Händen).

**Praktischer Nutzen:** sehr hoch. Es ist die Funktion, für die man die Seite in der Küche offen hat.

**Aufwand:** a = M, b = L, c = L. Zustand im `localStorage` je Rezept, Variante und Plan. Wake Lock API mit stillem Verzicht, wo sie fehlt. Der Text bleibt Valentins Text, nur größer gesetzt.

**Reduzierte Bewegung:** Strich und Wechsel sofort. Die Funktion bleibt.

**Risiken:** Der größte Umbau in dieser Liste, mit eigener Navigation, Fokusführung und Zustand. Valentins Randnotizen müssen im Modus beim richtigen Schritt bleiben, sonst fehlt die persönliche Ebene genau dort, wo sie hilft. Ein Schritt wie 090 ist lang: In c muss er trotzdem ohne Scrollen passen, sonst kippt die Idee. Versehentliches Abhaken mit nassen Fingern braucht einen einfachen Weg zurück.

---

## Was ich bewusst nicht vorschlage

- **Stempel „gebacken“ (Impuls 6):** Das Leitbild führt Stempel unter „Romantik durch die Hintertür“. Die Entsprechung ohne Stempel ist der Bleistiftstrich in 15-10 a.
- **Plotter für jede Grafik:** Zeichnen gibt es an zwei Orten (Zeitplan, Maßlinie der Startseite). Überall wäre es ein Muster ohne Grund (Prinzip 12).
- **ASCII-Blasen an Arbeitsschritten (Impuls 9, wörtlich):** siehe 15-07.
- **Explosionszeichnung, Equipment, Messdiagramme (Impulse 1 bis 3):** Das ist die Linse von Agent 14. Wenn eine dieser Grafiken kommt, gilt für ihre Bewegung die Regel von oben: Sie zeichnet sich einmal, in der Reihenfolge Kante, Maß, Hand, in höchstens 2,1 s.

## Rangfolge

1. **15-01 Zeitplan zeichnet sich in der Zeit.** Stärkste Deckung mit dem Leitbild bei kleinem Aufwand: Die Bewegung sagt dasselbe wie die Grafik, nur schneller.
2. **15-06 Die Stückliste liest mit.** Der größte Nutzen in der Küche und die unauffälligste Idee, sie macht aus den Positionsnummern endlich eine Verbindung.
3. **15-02 Die Zeile geht auf.** Der eine Moment, bei dem man „nice“ sagt: Der Seitenwechsel ist der Einschnitt, und er nutzt nur Linien, die schon da sind.
4. **15-04 Foto aus dem Raster.** Verbindet den gepunkteten Laib mit dem echten Brot, kostet fast nichts (reines CSS) und sitzt an genau einer Stelle.
5. **15-05 Zählwerk.** Schließt eine bekannte Lücke (A-08) in der Sprache einer Waage, konkurriert aber mit Q-05.
6. **15-09 Zeitplan ab jetzt.** Hoher Nutzen, aber neue Texte und die Unschärfe der Spannen müssen sauber gelöst sein.
7. **15-10 Backmodus.** Der größte Nutzen überhaupt, aber auch der größte Umbau, und das Konzept gehört zu Agent 16.
8. **15-03 Auftritt der Startseite.** Fassung a ist fast geschenkt und richtig, b und c sind schön, aber am ehesten Schau.
9. **15-08 Lupe auf der Krume.** Gute Übersetzung von „Einzelheit“, steht aber nah an zwei Verboten und braucht für das Vermessen Werte, die noch fehlen.
10. **15-07 Garpegel.** Als Standbild (a) richtig und klein, als Bewegung heikel: zweites ASCII-Objekt, und c widerspricht „Geh nach dem Teig, nicht nach der Uhr“.
