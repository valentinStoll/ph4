## Oberste Leitlinie

Wortlaut von Valentin (2026-12-19). Gilt vor allem anderen und wird in jedem Design-Dokument mitgeführt.

Was pH4 ist:

- ein persönliches Notizbuch und eine Rezeptsammlung meiner eigenen, erprobten Sauerteig-Rezepte
- optisch, stilistisch und ästhetisch verbindet es den Stil technischer Zeichnungen und eine brutalistische, minimalistische, moderne Ästhetik mit der traditionellen Handwerkskunst des Sauerteigbackens

Ästhetik ist das wichtigste Wort. Nicht nur im Stil technischer Zeichnungen bleiben (das auch), sondern immer die Ästhetik der Seite im Blick haben: Brutalismus, Minimalismus, Inspiration aus Architektur, Mode und Kunst. Und im Kontrast dazu das Thema, die traditionelle Backkunst des Sauerteigs, in diese neue Ästhetik und technische Bildsprache übersetzen.

# Ideen 16: Konzept und Inszenierung

Agent 16, Stand 2026-12-19. Nur gelesen, nichts gebaut, nichts committet. Grundlage: `docs/DESIGN-BRIEF.md`, `docs/ideen/0-ablauf.md`, `docs/ideen/13-aesthetik.md` (Prinzipien 1 bis 12, Prüffragen, „So nicht“), `docs/design/ergebnis.md`, `docs/OFFENE-FRAGEN.md`. Freier Speicher beim Start: 106 GB.

Angesehen bei 1512 und 390 px. Eigene Bilder in `.shots/ideen/16-konzept/` (404, Starterseite ganz, Mehl-Blatt offen, Über pH4, Zeitplan), sonst die Bilder von Agent 13 in `.shots/ideen/13-aesthetik/`.

## Worum es in dieser Linse geht

Acht Orte, je eine Idee. Jede Idee gehört genau an ihren Ort und wäre woanders falsch.

| Nr. | Ort | Idee in einem Satz |
|---|---|---|
| 16-01 | Startseite, erster Bildschirm | Eine pH-Skala von 0 bis 14 als Horizont. Logo und Laib stehen darauf, die 4 ist markiert. |
| 16-02 | Rezeptseite, Kopf | Die Linie unter dem Kopf wird zur maßstäblichen Zeitstrecke des Brotes, auf Wunsch „ab jetzt“. |
| 16-03 | Starterseite | Das Glas bekommt eine Zeitachse. Die Merkhilfe wird vom Text zur Strecke. |
| 16-04 | Seitenwechsel Liste → Rezept | Die angeklickte Zeile öffnet sich zum Blatt. Der Name bleibt stehen. |
| 16-05 | Mehl-Blatt | Eine Matrix Mehl × Brot aus Punkten. Radikal: „Was habe ich da?“ |
| 16-06 | Über pH4 | Die Startseite bekommt unten rechts ihr Schriftfeld, mit dem Stand jedes Blatts. |
| 16-07 | PDF | Das Blatt zum Mitschreiben: Strichfelder, Uhrzeit-Felder, Backprotokoll. |
| 16-08 | 404 | Soll und Ist: der flache Laib unter dem gestrichelten Umriss des aufgegangenen. |

Regeln, die für alle acht gelten:

- Jede Idee ist ein Prototyp hinter `?idee=16-0Xa|b|c`. Ohne Schalter ist die Seite wie heute. Valentins Layouts bleiben der Standard.
- Keine neue Farbe, keine neue Schrift, kein Verlauf, kein Schatten. Blau nur dort, wo es unten ausdrücklich steht, und nie mehr als zwei Stellen pro Bildschirm.
- Neue Wörter sind Platzhalter und unten mit „platzhalter“ markiert. Valentins Texte, Mengen, Zeiten und Temperaturen bleiben unberührt.
- Bewegung nutzt nur die Takt-Stufen aus M-01 (0,2 / 0,35 / 0,5 / 0,7 / 1 s) und die zwei vorhandenen Kurven. Bei „Bewegung reduzieren“ steht überall sofort das Endbild.
- Technik: statisches SVG, CSS und wenig eigenes JavaScript. Keine Bibliothek, kein WebGL.

Ein Hinweis zu Impuls 6 (Stempel): Das Leitbild führt „Stempel“ unter „So nicht“ (Romantik durch die Hintertür). Ich habe den Impuls deshalb als Eintrag im Schriftfeld übersetzt (16-06), ohne Stempel-Optik. Ob ein echter Stempel gewünscht ist, entscheidet Valentin.

---

## 16-01 pH-Skala als Horizont

**Ort:** Startseite, erster Bildschirm (Logo, Laib, Einleitung). 1512 und 390.

**Was heute ist:** Logo links oben, Laib rechts unten, dazwischen Text und zwei Notizen. Warum die Seite pH4 heißt, erklärt nur die Bleistiftnotiz. Logo und Laib haben keine gemeinsame Linie.

**Idee:** Der Name ist ein Messwert. Also wird er gemessen. Eine dünne Skala von 0 bis 14 liegt waagerecht im ersten Bildschirm. Bei 4 sitzt der einzige blaue Strich. Die Notiz „pH4 steht für den pH-Wert von Sauerteig“ bleibt und zeigt auf diesen Strich.

```
 ██ █▀█ █ █ ▄█ █                    ← ph4 steht für den ph-wert von sauerteig
 ██ █▀▀ █▀█ ▀█ █▪                                 . : : : : : .
 ██ █   █ █  █ █                              .: : : : : : : : :.     (Laib, liegt auf der Linie)
 ├───┼───┼───┼───╋───┼───┼───┼───┼───┼───┼───┼───┼───┼───┤
 0               4           7                           14
                 (blau)
 pH4 ist mein persönliches Notizbuch …
```

**Fassungen**

- **a (dezent):** Die Skala liegt nur unter dem Logo, so breit wie das Logo (1512: etwa 553 px; 390: 241 px). 1 px Tinte, 15 Teilstriche, Zahlen 0, 7 und 14 in Mono 10 px. Bei 4 ein blauer Strich in 2 px. Sonst ändert sich nichts.
- **b (mittel):** Die Skala läuft über die ganze Spalte (1280 px) und ist der Horizont des Bildschirms. Das Logo steht auf der Linie, der Laib liegt rechts auf derselben Linie. Der Text steht darunter. Die Skala ist so gelegt, dass der Stamm der „4“ im Logo genau über dem Teilstrich 4 steht (Logo etwa 6 % kleiner oder Skala leicht eingerückt; das wird beim Bauen gemessen). Am Handy liegt die Skala in voller Breite (354 px) unter dem Logo, ohne den Anspruch, dass die 4 trifft.
- **c (radikal):** Der erste Bildschirm zeigt nur noch drei Dinge: das Logo (etwa 1,5-fach), die Skala, den Laib. Einleitung und die zweite Notiz rücken unter die Linie in das untere Drittel bzw. am Handy in den zweiten Bildschirm. Beim Laden zeichnet sich die Skala einmal von links nach rechts (0,7 s, Sweep-Kurve), dann springt der Strich bei 4 auf Blau (0,2 s). Danach steht alles still.

**Begründung aus dem Leitbild:** Prinzip 4 (messen statt malen: der Name wird zum Maß, und es steht ein echter Wert dran). Prinzip 1 (eine Linie ordnet den leeren Platz, wie die Wasserlinie bei Kahn). Prinzip 9 (Blau misst). Prinzip 3 (die Linie sagt, was sie ist: Maß). Tabelle „Sauerteig übersetzen“: Flächen liegen auf (Andre), der Laib liegt auf der Linie statt zu schweben.

**Prüffragen:** Stoff: Linie in Tinte auf Beton, ein Blau. Thema: Säure, der Name selbst. Bildschirm: eine Masse (Logo), zwei Blau (Teilstrich und die vorhandene Maßlinie unter dem Laib), in a und b zwei Notizen wie heute, in c nur noch eine. Andere Website: nein, es gibt nur eine Seite, die pH4 heißt. Standbild und 390: ja.

**Nutzen:** Wer die Seite zum ersten Mal sieht, versteht den Namen in drei Sekunden, auch ohne die Notiz zu lesen.

**Aufwand und Technik:** a = S, b = M, c = M. Ein Inline-SVG (15 Striche, 4 Zahlen) in `HomeIntro.astro`, `aria-hidden`, dazu ein unsichtbarer Satz für Screenreader. Zeichnen in c über `stroke-dashoffset`, einmal, nur wenn Bewegung erlaubt ist. Kein JavaScript.

**Risiken:** Kann nach Chemie-Unterricht aussehen, wenn mehr als 0, 4, 7 und 14 beschriftet wird. Deshalb keine Wörter wie „sauer“ oder „Wasser“ an der Skala. In b braucht das Treffen der „4“ eine kleine Größenänderung am Logo; ohne das Treffen ist b schwächer. c verschiebt Valentins Einleitung aus dem ersten Bildschirm, das ist sein Layout und bleibt nur Prototyp. Der Laib und seine Schleife (Q-04) werden nicht angefasst.

**Impulse:** „stärkerer erster Eindruck mit Wortmarke und Laib“, 10 (Plotter, nur in c).

---

## 16-02 Der Tag als Strecke, auf Wunsch „ab jetzt“

**Ort:** Rezeptseite, Kopf. Genau: die 2-px-Linie unter dem Kopf (bei 1512 auf y ≈ 622, 1280 px breit) und die Mono-Zeile „ca. 24 h“.

**Was heute ist:** Die sieben Rezeptseiten unterscheiden sich im ersten Bildschirm nur durch Name und Foto (so steht es auch im Leitbild). Die Dauer ist eine kleine Zeile. Der Zeitplan liegt rund 2200 px tiefer.

**Idee:** Die Linie unter dem Kopf ist die Zeit. Sie wird auf ganzer Breite zu einem 10 px hohen Band mit den Schraffuren aus der Legende des Zeitplans (Starter, Teig, Kühlschrank, Ofen, Auskühlen). Der Maßstab ist auf allen Seiten gleich: 1280 px sind 40 Stunden. „Über Nacht“ füllt fast die ganze Breite, „An einem Tag“ nur ein Drittel, der Rest bleibt eine nackte 2-px-Linie. Beim Umschalten des Plans ändert sich das Band mit.

```
 BR-01
 WEIZENBROT                                   [ Foto ]
 Krachende Kruste …
 ca. 24 h
 ▨▨▨▨▨▨▨▨▨▨▨▨▨▨▨▨░░░░░░░░▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒██▁▁────────
 starter         teig    kühlschrank             ofen        (Rest: leere Linie)
 mehl [ PAIN DE CAMPAGNE | WEISSBROT | LANDBROT ]
```

**Fassungen**

- **a (dezent):** Nur das Band, ohne Zahlen und ohne Wörter. Schraffuren wie in der Legende. Ein Klick springt zum Zeitplan. Am Handy liegt das Band unter dem Foto, 8 px hoch, volle Breite.
- **b (mittel):** Dazu eine Mono-Zeile rechts über dem Band, aus der Uhr des Geräts gerechnet: „jetzt starten → fertig morgen 11:30“ (platzhalter). Die Zeile stellt sich jede Minute neu. Am Bandanfang steht ein 2-px-Strich in Tinte mit „jetzt“. Ohne JavaScript fehlt die Zeile, das Band bleibt.
- **c (radikal):** Rückwärts planen. Neben der Zeile ein Feld „fertig um“ (heute / morgen / übermorgen und eine Uhrzeit). Dann tragen Band, Zeitplan-Achse und die Phasen im Arbeitsplan echte Uhrzeiten („fr 21:00 starter füttern“). Die Wahl steht in der Adresse und lässt sich weiterschicken. Das PDF bleibt, wie es ist.

**Begründung aus dem Leitbild:** Prinzip 7 (Zeit ist eine Länge, und die Strecke lügt nicht). Prinzip 5 (gleicher Maßstab auf sieben Seiten zeigt den Unterschied, wie bei Becher). Prinzip 11 (das Detail sitzt in der Fuge: Es kommt kein Element dazu, eine vorhandene Linie bekommt eine Aufgabe). Prinzip 10 (jede Schraffur behält ihre Bedeutung). Bezug On Kawara: Zeit wird hingeschrieben.

**Prüffragen:** Stoff: Tinte, Schraffur, Mono. Thema: Zeit und Zustände. Bildschirm: Masse bleibt der Name. Kein neues Blau, denn der erste Bildschirm hat schon zwei (Maßlinie am Foto, aktiver Mehl-Schalter). Andere Website: nein, das Band entsteht aus dem Plan genau dieses Brotes. Standbild und 390: ja, a ist ein Standbild.

**Nutzen:** Man sieht vor dem Scrollen, wie lang das Brot dauert und wie viel davon Warten ist. b und c beantworten die häufigste Küchenfrage: Wann muss ich anfangen?

**Aufwand und Technik:** a = S, b = M, c = L. Das Band ist dasselbe CSS wie in `ScheduleBar`, gespeist aus `schedule.segments`. b: etwa 30 Zeilen JavaScript, `setInterval` einmal pro Minute. c: Rechnen mit `schedule.start` und den Segmenten, Zustand in `?fertig=`, im Bereich von `recipeControls.ts`. Bei „Bewegung reduzieren“ ändert sich nichts, es bewegt sich ohnehin nichts.

**Risiken:** Das Band wiederholt den Zeitplan im Kleinen; deshalb in a ohne jede Beschriftung, als Übersicht zum Detail. b und c zeigen eine errechnete Endzeit. Das berührt F-37 (a) (sichtbares Ende im Zeitplan) und F-07 (welche Gesamtdauer im Kopf). Beides entscheide ich nicht: Fassung a kommt ohne Zahl aus. Die Zeiten sind Beispielwerte aus Toleranzen („3–6 h“); deshalb immer „ca.“, und der Satz „geh nach dem Teig, nicht nach der Uhr“ darf nicht untergehen.

**Impulse:** 7 (Live-Zeitstrahl).

---

## 16-03 Glas am Maßstab

**Ort:** Starterseite `/starter/`, erster Bildschirm (ASCII-Glas und die drei Zustände) und die Merkhilfe am Seitenende.

**Was heute ist:** Das Glas steigt und fällt in einer Schleife von etwa 14 s. Wie lange das in echt dauert, steht 1300 px tiefer in der Merkhilfe als Tabelle (1:1:1 → 3–6 h, 1:3:3 → 8–12 h, 1:5:5 → 10–16 h). Glas und Tabelle wissen nichts voneinander.

**Idee:** Das Glas ist ein Messgerät, also bekommt es eine Zeitachse. Die drei Zeitfenster der Merkhilfe werden Strecken auf einer gemeinsamen Achse von 0 bis 16 h. Ein Fenster ist ein Bereich mit zwei Enden, kein Punkt.

```
 │            │
 │~~~~~~~~~~~~│- ×2          0 h      GEFÜTTERT
 │%#&@8B%#&@8B│              3–6 h    VERDOPPELT, JETZT BACKEN
 │%#&@8B%#&@8B│= start       danach   FÄLLT WIEDER ZUSAMMEN
 └────────────┘
 0    2    4    6    8    10   12   14   16 h
 1:1:1     ├▨▨▨▨▨┤
 1:3:3                   ├▨▨▨▨▨▨▨▨▨┤
 1:5:5                        ├▨▨▨▨▨▨▨▨▨▨▨▨▨▨┤
```

**Fassungen**

- **a (dezent):** Nur in der Merkhilfe. Die Tabelle bekommt rechts eine Spalte mit drei Bereichs-Balken auf einer gemeinsamen Achse (Schraffur „starter“ aus der Legende). Die Zahlen bleiben daneben stehen. Auf Papier, weil es Zahlen sind.
- **b (mittel):** Die Achse mit den drei Fenstern wandert zusätzlich nach oben unter das Glas. Ein 2-px-Strich läuft im Takt der Schleife über die Achse. Man sieht, wo in den Stunden das Glas gerade steht. Die Zeile „3–6 h“ rechts und das Fenster 1:1:1 sind dann dasselbe Maß, zweimal gezeigt.
- **c (radikal):** Das Glas wird bedienbar. Ein Schalter 1:1:1 / 1:3:3 / 1:5:5 (dieselbe Bauart wie der Plan-Umschalter) und ein Schieber auf der Achse, mit Maus, Finger oder Pfeiltasten. Das Glas zeigt den Stand zur gewählten Stunde, die drei Zustände rechts schalten mit. Dazu eine Mono-Zeile „jetzt gefüttert → backbereit 14:10 bis 17:10“ (platzhalter). Sobald jemand den Schieber anfasst, hält die Schleife an.

**Begründung aus dem Leitbild:** Tabelle „Sauerteig übersetzen“: Gare ist ein Stand gegen eine Marke; Toleranz ist ein Bereich mit zwei Maßbegrenzungen. Prinzip 4 (messen statt malen). Prinzip 7 (gleiche Dauer, gleiche Strecke; 10–16 h ist sichtbar länger und breiter als 3–6 h). Prinzip 12 (das Glas steht nur hier, die Achse auch).

**Prüffragen:** Stoff: Mono und Tinte auf Beton oben, Papier in der Merkhilfe. Thema: Gare, Toleranz, Zeit. Bildschirm: Masse bleibt „STARTER“. Blau: „fällt wieder zusammen“ ist heute schon blau, der Schieber in c wäre das zweite. Andere Website: nein. Standbild und 390: a ja; b und c brauchen am Handy die Achse in voller Breite unter dem Glas, das passt (354 px für 16 h).

**Nutzen:** „Wann füttere ich, wenn ich morgen früh backen will?“ lässt sich ablesen statt ausrechnen.

**Aufwand und Technik:** a = S (CSS-Raster in der Tabelle), b = M, c = M bis L. `renderJarFrame(tick)` in `src/lib/starterJar.ts` ist schon eine reine Funktion; der Schieber ruft sie mit einer aus der Stunde gerechneten Zahl auf. Schieber als `<input type="range">` mit eigenem Aussehen, damit Tastatur und Screenreader funktionieren. Bei „Bewegung reduzieren“: Standbild wie heute, der Schieber geht trotzdem, weil der Mensch bewegt.

**Risiken:** Zwischen den Fenstern gibt es keine Messwerte. Die Kurve „steigt, dann fällt“ ist ein Schema und muss so heißen (Mono „schema“, platzhalter). Für 1:3:3 und 1:5:5 gibt es nur das Fenster, kein „verdoppelt nach“. c berührt Q-04 (soll das Glas auf Antippen anhalten?); hier hält es nur an, wenn man misst. Das ist eine eigene Sache, die Frage bleibt offen.

**Impulse:** 2 (Messdiagramm: Starter steigt und fällt), 7 (in c).

---

## 16-04 Die Zeile wird zum Blatt

**Ort:** Seitenwechsel von der Rezeptliste der Startseite auf eine Rezeptseite und zurück. In c zusätzlich ein Register auf den Rezeptseiten.

**Was heute ist:** Der blaue Wischer deckt die Seite zu und wieder auf (etwa 0,9 s). Er ist bei jedem Wechsel gleich. In Aufgabe 5.3b wurden schon drei andere Vorhänge verglichen (Blatt, Schriftfeld, Schalung), der blaue Wischer hat gewonnen. Ich schlage deshalb keinen vierten Vorhang vor.

**Idee:** Kein Vorhang, sondern ein Zusammenhang. Jede Zeile der Liste liegt zwischen zwei Linien, wie ein Blatt in einer Mappe von der Kante gesehen. Beim Klick fahren diese zwei Linien auseinander, und der Name wandert an seinen Platz im Kopf der Rezeptseite. Man zieht das Blatt aus der Mappe. Zurück schließt es sich wieder in seine Zeile.

```
 ──────────────────────          ────────────────────── (fährt nach oben)
 BR-01 WEIZENBROT                BR-01
 ──────────────────────    →     WEIZENBROT                    [ Foto ]
 BR-02 VOLLKORNBROT              Krachende Kruste …
 ──────────────────────          ────────────────────── (fährt nach unten)
```

Ablauf in Fassung b (zusammen 1 s, heute 0,92 s):

| Zeit | Was | Kurve |
|---|---|---|
| 0 bis 0,35 s | Linie über der Zeile fährt an den oberen Rand, Linie darunter an den unteren. Die anderen Zeilen fahren mit hinaus. Der Name bleibt stehen. | Sweep |
| 0,35 bis 0,7 s | Name und „BR-01“ fahren an ihre Stelle im Rezeptkopf und nehmen dessen Größe an. | Sweep |
| 0,7 bis 1 s | Foto und Unterzeile erscheinen mit dem vorhandenen Sweep. | wie heute |

**Fassungen**

- **a (dezent):** Der blaue Wischer bleibt, aber er beginnt in der angeklickten Zeile: Die Zeile wird blau und öffnet sich nach oben und unten zum vollen Bild (0,35 s), dann gibt Blau die neue Seite frei (0,5 s). Nur für Liste → Rezept. Alle anderen Wechsel wie heute.
- **b (mittel):** Wie in der Tabelle, ohne Blau. Zurück läuft es rückwärts, und die Liste steht wieder auf der Zeile, aus der man kam.
- **c (radikal):** Die Mappe wird ein Bedienelement. Auf jeder Rezeptseite steht am rechten Rand ein senkrechtes Register in Mono 10 px: 01 bis 07 und ST, das aktuelle Blatt schwarz hinterlegt. Ein Klick wechselt das Blatt: Das alte fährt nach oben hinaus, das neue kommt von unten, dazwischen läuft eine 2-px-Linie durch (0,7 s). Pfeiltasten links und rechts gehen auch. Am Handy gibt es kein Register (dafür ist das Menü da), nur den Wechsel aus b.

**Begründung aus dem Leitbild:** Prinzip 6 (der Schnitt ist das Motiv: teilen und aufklappen statt überblenden). Tabelle: Ofentrieb ist ein Schnitt, der aufgeht, zwei Kanten fahren auseinander. Prinzip 1 (die Masse, der Name, bleibt als Einziges stehen). Bezug Margiela (c): Die Nummer ist das Etikett. Leitlinie 5: Die Bewegung erklärt, wo man ist und woher man kam.

**Prüffragen:** Stoff: Tinte und Linie. Funktion: Orientierung beim Wechsel, in c ein direkter Weg zum nächsten Brot. Bildschirm: eine Masse; in a ein Blau, in b und c keins. Andere Website: Ein Wechsel mit gemeinsamem Element ist verbreitet. Eigen wird er hier dadurch, dass die Linien der Liste selbst die Schnittkanten sind. Das muss beim Bauen genau so sitzen, sonst ist es beliebig. Standbild: Start- und Endbild sind die heutigen Seiten.

**Nutzen:** Zurück landet man auf der richtigen Zeile. Das Register in c spart den Umweg über die Startseite.

**Aufwand und Technik:** a = M, b = M bis L, c = L. Astro hat `ClientRouter` schon eingebaut. Name und Code bekommen `transition:name` je Rezept (View Transitions API). Der Anschluss liegt in `src/lib/pageWipe.ts`, wo es schon einen Schalter für Varianten gibt. Browser ohne die API bekommen den blauen Wischer. Bei „Bewegung reduzieren“ wechselt die Seite sofort, wie heute. Nur `transform` und `clip-path`, keine Layout-Arbeit.

**Risiken:** Der blaue Wischer ist ein festgelegter Baustein. b und c ersetzen ihn nur auf diesem einen Weg und nur im Prototyp. Am Handy klappt die Zeile heute ihr Foto auf (Q-03); der Wechsel muss von der Zeile ausgehen, wie sie gerade steht, und darf Q-03 nicht vorwegnehmen. Der Name ändert seine Größe (Liste groß, Kopf anders); das Wachsen oder Schrumpfen darf nicht wie ein Zoom wirken, deshalb kurz und linear in der Größe. Das Register in c ist ein neues Bedienelement auf jeder Rezeptseite und muss gegen „Masse braucht Leere“ bestehen: sehr klein, am Rand, kein Rahmen.

**Impulse:** „Seitenwechsel als Blatt, das man aus einer Mappe nimmt“.

---

## 16-05 Mehlmatrix

**Ort:** Startseite, Mehl-Blatt, Kopf des zweiten Abschnitts „Welches Mehl ergibt welches Brot?“. 1512 und 390.

**Was heute ist:** Das Blatt zeigt die Mehle nach Mühle (mit Eiweißwert) und darunter Text je Brot. Die Frage aus der Überschrift beantwortet man durch Lesen von vier Absätzen.

**Idee:** Eine Kreuztabelle. Zeilen sind die sieben Mehlsorten, Spalten die sieben Brote. Wo ein Mehl in einem Brot steckt, sitzt ein Punkt. Mehl ist im Leitbild ohnehin der Punkt. Die Punkte kommen aus den Zutaten der Rezepte, nichts wird neu geschrieben.

```
                  BR-01  BR-02  BR-03  BR-04  BR-05  BR-06  BR-07
 T55                ●      ○      ○             ○      ●      ●
 T65                ●      ○      ○             ○
 550 S-Fit          ●      ○      ○             ○
 1050               ●      ●      ●
 Weizenvollkorn            ●                    ●
 Dinkelvollkorn            ●                    ●
 Roggenvollkorn                   ●
 (Skizze. Die echten Punkte rechnet der Build aus den Zutaten.)
```

**Fassungen**

- **a (dezent):** Punkt ja oder nein, alle gleich groß (8 px, Tinte). Spaltenköpfe sind die Codes und führen zum Rezept. Mono, 1-px-Linien, auf dem Papier des Blatts. Am Handy: Namensspalte 110 px, sieben Spalten zu 34 px, Köpfe „01“ bis „07“.
- **b (mittel):** Die Punktfläche zeigt den Anteil am Mehl des Rezepts (größter Wert über die Varianten). Ein hohler Ring heißt „eins von diesen“ (T65, T55 oder 550 S-Fit sind in manchen Rezepten austauschbar). So sieht man: Roggenmischbrot hat wenig Roggen und viel Weizen, Vollkornbrot ist wirklich Vollkorn.
- **c (radikal):** „Was habe ich da?“ Die Zeilen sind Schalter. Man tippt die Mehle an, die im Schrank stehen. Spalten, die sich damit backen lassen, bekommen einen schwarzen Kopf, die anderen treten zurück. Darunter stehen die passenden Varianten als Links („BR-01 Weißbrot“). Die Auswahl merkt sich der Browser. Gewählt heißt schwarz gefüllt, nicht blau.

**Begründung aus dem Leitbild:** Gerstner (erst das Programm, dann die Fälle: sieben Rezepte mal sieben Mehle ist das Programm der Seite). Prinzip 5 (die Reihe zeigt den Unterschied). Prinzip 10 (Punkte gehören dem Material, hier dem Mehl). Prinzip 2 (Papier hält Zahlen und Tabellen). Vignelli: Eine Tabelle aus dem Handbuch ist selbst schön.

**Prüffragen:** Stoff: Papier, Tinte, Mono. Thema: Mehl. Bildschirm: Masse ist die Überschrift des Abschnitts; kein neues Blau, keine Notiz. Andere Website: nein, die Matrix ist der Bestand dieser Küche. Standbild und 390: ja.

**Nutzen:** Einkaufen. Ein Blick zeigt, mit welchen zwei oder drei Mehlen man die meisten Brote backen kann. c beantwortet „was kann ich heute backen?“.

**Aufwand und Technik:** a = M, b = M, c = L. Eine echte `<table>` mit Zeilen- und Spaltenköpfen, die Punkte als CSS, dazu je Zelle ein unsichtbarer Text („enthalten“). Die Daten kommen zur Build-Zeit aus `src/content/recipes/*.md`. Dafür braucht jede Zutat einen sauberen Schlüssel für die Mehlsorte (heute steht das Mehl nur im Namen); das ist eine Ergänzung im Schema, kein Text ändert sich. c: etwa 60 Zeilen JavaScript, `localStorage`, Schalter als `<button aria-pressed>`. Keine Bewegung außer dem Farbwechsel in 0,2 s.

**Risiken:** Q-01 (Blau im Mehl-Blatt) und Q-02 (runde Karten im Blatt) sind offen. Die Matrix nutzt deshalb weder Blau noch Karten und entscheidet beides nicht. Dieselbe Sorte gibt es von mehreren Mühlen; die Matrix zählt nach Sorte, nicht nach Marke, und das muss ein Satz im Blatt sagen (platzhalter). In b sind Anteile bei Rezepten mit mehreren Varianten ein Höchstwert; die Legende muss das nennen. Der vorhandene Text je Brot bleibt darunter stehen, die Matrix ersetzt ihn nicht.

**Impulse:** keiner direkt; denkt das Mehl-Blatt weiter.

---

## 16-06 Schriftfeld der ganzen Seite

**Ort:** Startseite, Kasten „Über pH4“ am Seitenende, rechte Spalte unter dem Foto (bei 1512 sind dort heute etwa 500 px leeres Papier).

**Was heute ist:** Text links, Foto rechts oben, darunter nichts. Der Kasten ist der einzige Ort der Seite, der wie eine gewöhnliche „Über mich“-Box aussieht.

**Idee:** Auf einer technischen Zeichnung sitzt das Schriftfeld unten rechts. „Über pH4“ ist das Letzte auf der Startseite und sitzt genau dort. Also bekommt die Seite hier ihr Schriftfeld: Wer hat gezeichnet, welcher Stand. Die Rezeptseiten haben ihr Schriftfeld schon, mit dem Feld „stand 12/2026“.

```
 ÜBER PH4                                      ┌───────────────┐
 pH4 ist mein persönliches Notizbuch …         │    [ Foto ]   │
 …                                             └───────────────┘
                                               ┌───────────────┐
                                               │ objekt        │
                                               │ PH4           │
                                               ├───────┬───────┤
                                               │ von   │ stand │
                                               │ valentin 12/2026
                                               └───────┴───────┘
```

**Fassungen**

- **a (dezent):** Ein Schriftfeld in der Bauart der Rezeptseiten (`TitleBlock`), unter dem Foto, gleiche Breite wie das Foto. Felder: objekt „pH4“, von (platzhalter), stand (jüngster Stand aller Rezepte, wird gerechnet).
- **b (mittel):** Das Schriftfeld bekommt darunter ein Blattverzeichnis, wie die Änderungsliste einer Zeichnung: eine Zeile je Blatt mit Code, Name und Stand (BR-01 Weizenbrot 12/2026 … ST-00 Starter). Der Stand kommt aus `recipeStand.ts`, also aus dem echten letzten Änderungsdatum. Die Zeilen sind Links. Wer wiederkommt, sieht, an welchem Rezept zuletzt gearbeitet wurde.
- **c (radikal):** Das Schriftfeld wird zur Fußleiste des ganzen Kastens, über die volle Breite (1280 px), wie auf einem Normblatt: objekt | von | stand | blätter. Im Feld „von“ steht der Name in Bleistift (Rock Salt) als Unterschrift. Das ist die eine Notiz dieses Bildschirms. Im Feld daneben ein Prüfvermerk in Mono: „gebacken“ mit dem Datum des jüngsten Stands (platzhalter). Kein Stempelrahmen, keine Schräglage, keine Stempelfarbe.

**Begründung aus dem Leitbild:** Technische Zeichnung, Schriftfeld nach ISO 7200. Prinzip 11 (das Detail sitzt in der Fuge: gleiche Bauart, gleiche Achsen wie auf den Rezeptseiten). On Kawara und Darboven: Zeit wird aufgeschrieben, „stand 12/2026“ ist so ein Eintrag. Prinzip 8 (die Hand kommt zuletzt: Die Unterschrift liegt auf dem fertigen Feld). Oberste Leitlinie: ein persönliches Notizbuch, an dem man sieht, dass daran gearbeitet wird.

**Prüffragen:** Stoff: Papier, Mono, in c ein Bleistift. Funktion: zeigt, wie aktuell die Sammlung ist, und führt zu den Blättern. Bildschirm: Masse „ÜBER PH4“, kein Blau, höchstens eine Notiz. Andere Website: nein, weil es die Schriftfelder der Rezeptseiten fortsetzt. Standbild und 390: ja; am Handy steht das Schriftfeld unter dem Text, volle Breite.

**Nutzen:** Klein. b zeigt, was neu ist.

**Aufwand und Technik:** a = S, b = S bis M, c = M. Vorhandene Komponente `TitleBlock.astro`, Daten aus `recipeStand.ts`. Kein JavaScript, keine Bewegung.

**Risiken:** Das Leitbild verbietet Zahlenkacheln („7 Brote, 120 PDFs“). Deshalb stehen im Schriftfeld keine Stückzahlen; das Feld „blätter“ in c ist grenzwertig und kann entfallen. Die Leere unter dem Foto wird gefüllt; Prinzip 1 verlangt dafür einen Grund. Der Grund ist der Ort (unten rechts auf dem Blatt). Wenn das beim Ansehen nicht trägt, ist die Idee zu streichen. b wiederholt die Rezeptliste in klein; es darf deshalb nur Mono 12 px sein, nie eine zweite Liste in Display-Schrift. Der Prüfvermerk braucht Valentins Wortlaut.

**Impulse:** 6 (Prüfvermerk im Schriftfeld), ohne Stempel-Optik, siehe Hinweis oben.

---

## 16-07 Das Blatt zum Mitschreiben

**Ort:** Das PDF-Blatt (A4, alle 120 Fassungen) und seine schräge Vorschau im Abschnitt „Rezept zum Mitnehmen“.

**Was heute ist:** Das Blatt ist zum Ausdrucken und Aufhängen. Es ist schon wie von Hand geschrieben, mit blauem Kringel um „+50 %“. Man kann darauf aber nichts eintragen, obwohl genau dafür ein Blatt in der Küche hängt.

**Idee:** Sol LeWitt: Das Werk ist die Anweisung, ausgeführt wird sie von anderen. Wer ausführt, hakt ab und schreibt mit. Das Blatt bekommt Felder für den Bleistift des Lesers.

```
 nachmittags   stockgare, 3–4× falten alle 30 min, bis (+50 %)      4–5 h
 __:__         □ □ □ □
 abends        vorformen, 20 min ruhen, straff formen …             40 min
 __:__
```

**Fassungen**

- **a (dezent):** Strichfelder. Nur an Zeilen mit Wiederholungen („3–4× falten“) stehen kleine leere Kästchen, so viele wie die größte Zahl (hier vier), 4 mm, 1 px Linie. Man hakt jede Runde ab. Sonst bleibt das Blatt gleich.
- **b (mittel):** Dazu unter jeder Tageszeit links ein leeres Feld „__:__“ für die echte Uhrzeit. Aus dem Plan wird ein Protokoll. Das hilft gerade bei „5–6 h ab Starter“: Man weiß, wann man angefangen hat.
- **c (radikal):** Ein zweites Blatt „Backprotokoll“ (platzhalter), ein einziges PDF für alle Rezepte: Millimeterpapier, schwarzer Kopf, acht leere Zeilen mit den Spalten datum, mehl, raumtemperatur, stockgare, kühlschrank, ergebnis (alle platzhalter). Auf der Website liegt es in der Vorschau unter dem Rezeptblatt, ein Stück versetzt, wie hingelegt. pH4 ist Valentins Notizbuch; das Protokoll ist der Anfang des eigenen.

**Begründung aus dem Leitbild:** Tabelle „Hände, Griffe“: Strichliste für Wiederholungen („4 Züge“, „3–4 Runden“). Prinzip 2 (Papier hält Zahlen, Bleistift ist die Hand, hier die Hand des Lesers). Prinzip 12 (Felder zum Ausfüllen sind nur auf Papier richtig, auf dem Bildschirm wären sie falsch). Haptik: Dinge liegen auf Dingen (zwei Blätter in c). Leitlinie 1: Funktion zuerst, mit Teig an den Händen.

**Prüffragen:** Stoff: Papier und Linie. Thema: Griffe und Wiederholungen, Zeit. Bildschirm bzw. Blatt: Masse bleibt der Name, Blau bleibt bei Kringel und Unterstreichungen, keine neue Notiz. Andere Website: nein, die Kästchen ergeben sich aus den Zahlen des Rezepts. Standbild: ja, es ist Papier.

**Nutzen:** Hoch für alle, die das Blatt wirklich aufhängen. Nach der dritten Faltrunde weiß niemand mehr, ob es die dritte war.

**Aufwand und Technik:** a = S bis M, b = M, c = M. Die Zahl der Kästchen kommt in `pdfLines.ts` aus einem neuen Feld am Arbeitsschritt (z. B. `rounds: 4`), nicht aus dem Text geraten. Kästchen und Felder sind CSS in `src/pages/pdf/[sheet].astro`. c ist eine eigene Seite und ein Eintrag in `scripts/build-pdfs.mjs`. Danach müssen alle 120 Blätter wieder auf eine Seite passen (die Prüfung „does not fit“ gibt es) und der Vergleich Website gegen PDF muss weiter stimmen.

**Risiken:** Platz. Einige Blätter sind schon voll; b kostet je Tageszeit eine halbe Zeile. Kästchen neben der Handschrift können nach Formular aussehen; deshalb klein, dünn und nur dort, wo wirklich gezählt wird. Uhrzeit-Felder stehen neben dem Satz „geh nach dem teig, nicht nach der uhr“; das ist kein Widerspruch (man notiert, man richtet sich nicht danach), aber Valentin sollte es so sehen. Die offene Frage F-36 (Vorschau zeigt immer das Standardblatt) bleibt unberührt.

**Impulse:** „Backmodus für die Küche (Schritte abhaken)“, hier auf Papier übersetzt.

---

## 16-08 Soll und Ist

**Ort:** 404-Seite. 1512 und 390.

**Was heute ist:** „404.“ in Schablonenschrift, „Diese Seite ist nicht aufgegangen.“, ein Knopf, daneben der gepunktete Laib, flach und grau. Der Witz sitzt schon. Das Bild erklärt ihn aber nur, wenn man den Laib der Startseite kennt.

**Idee:** Eine Zeichnung zeigt Abweichungen als Soll und Ist. Über dem flachen Laib steht der Umriss des aufgegangenen Laibs, gestrichelt. Gestrichelt heißt im Leitbild „verdeckt“ oder „später“. Mehr braucht es nicht.

```
 404.                                        ┌ ─ ─ ─ ─ ─ ─ ─ ─ ┐
 DIESE SEITE IST                           ╱    soll             ╲
 NICHT AUFGEGANGEN.                       │                       │
 Passiert mir auch manchmal …              ░░▒▒▓▓▓▓▓▓▓▓▓▓▓▒▒░░   ist
 [ ZU ALLEN REZEPTEN ]                     ░░░░░░░░░░░░░░░░░░░
```

**Fassungen**

- **a (dezent):** Der gestrichelte Umriss in 1 px Tinte, gleiche Breite wie der flache Laib, Höhe wie der Laib der Startseite. Zwei Mono-Wörter, „soll“ und „ist“ (platzhalter). Keine Maßlinie und keine Zahl, weil es kein echtes Maß gibt.
- **b (mittel):** Dazu der Ausweg über die Fehler. Unter dem Text stehen die sechs Fragen, die in der FAQ das Etikett „ging schief“ tragen, als kurze Liste zwischen 1-px-Linien, z. B. „Mein Brot geht im Ofen kaum auf.“ Jede führt auf die Startseite und öffnet dort ihre Antwort. Die Fehlerseite wird zur Tür in das, was die Einleitung verspricht: „was bei mir schiefgelaufen ist“.
- **c (radikal):** Das Brot geht doch noch auf. Beim Klick auf „Zu allen Rezepten“ wächst der flache Laib in 0,7 s bis in den gestrichelten Umriss, und der Seitenwechsel setzt ihn an die Stelle des Laibs der Startseite. Kein Aufploppen: Die Punkte fahren zeilenweise nach oben, die Breite bleibt. Ohne Klick bewegt sich nichts.

**Begründung aus dem Leitbild:** Prinzip 3 (jede Linie sagt, was sie ist; gestrichelt = später). Prinzip 4 (eine Maßlinie steht nur dort, wo ein Maß dransteht; deshalb hier keine). Smithson „as found“: Das Misslungene wird ernst genommen und gezeigt. Prinzip 10 (Punkte gehören dem Lebendigen). Tabelle: Ofentrieb ist kein Aufblähen.

**Prüffragen:** Stoff: Tinte und Punkt auf Beton. Thema: Ofentrieb, und in b Valentins eigene Fehler. Bildschirm: Masse „404.“, kein Blau, keine Notiz. Andere Website: nein. Standbild und 390: a und b ja; am Handy steht der Laib unter dem Knopf, der Umriss braucht dort etwa 120 px mehr Höhe.

**Nutzen:** b macht aus einer Sackgasse einen Einstieg in die FAQ.

**Aufwand und Technik:** a = S (ein SVG-Pfad mit `stroke-dasharray`, aus der Silhouette von `OvenSpringLoaf` abgeleitet), b = S bis M (Fragen aus `src/content/faq/general.md`, gefiltert nach `tag: ging schief`, Links mit Anker), c = M (gemeinsames Element über View Transitions, hängt an 16-04). Bei „Bewegung reduzieren“ entfällt c, a und b sind Standbilder.

**Risiken:** Ein erklärter Witz ist schwächer. „soll“ und „ist“ müssen winzig bleiben. In b darf die Liste den ersten Bildschirm am Handy nicht sprengen, der Knopf bleibt darüber. c widerspricht „Langsames ist langsam“, wenn es zu flott wirkt; 0,7 s ist die Untergrenze, sonst lieber weglassen. Der Laib auf der Startseite (Q-04) wird nicht verändert.

**Impulse:** keiner direkt; nutzt das Etikett „ging schief“ und den Laib.

---

## Bewusst nicht aufgenommen

- **Backmodus am Bildschirm** (Schritte abhaken, Bildschirm bleibt an, aktueller Schritt groß): gehört zur Linse Bewegung und Interaktion (Agent 15). Meine Papierfassung dazu ist 16-07.
- **Bäckerprozente als Proportionsbalken im Rezeptkopf:** steht im Leitbild als Übersetzung und gehört zur Linse Grafik (Agent 14). Für den Kopf habe ich die Zeit gewählt (16-02), damit nicht zwei Bänder übereinander liegen. Der Kurator sollte höchstens eines davon in den Kopf nehmen.
- **Ein neuer Vorhang für den Seitenwechsel:** drei wurden schon verglichen, der blaue Wischer steht.
- **Stempel-Optik:** nach dem Leitbild „So nicht“. Siehe Hinweis oben und 16-06.
- **Neue Vorschaubilder für Links:** offene Frage Q-06.

## Berührungen mit offenen Fragen

Keine Idee entscheidet eine offene Frage. Wo es nahe kommt:

| Idee | Frage | Wie ich Abstand halte |
|---|---|---|
| 16-01 | Q-04 Laib-Schleife | Der Laib bleibt, wie er ist; nur seine Lage zur Linie ändert sich in b und c. |
| 16-02 b, c | F-37 (a) Zeitplan-Ende, F-07 Gesamtdauer | Fassung a zeigt keine Zahl. b und c hängen von Valentins Antwort ab. |
| 16-03 c | Q-04 Glas anhalten | Das Glas hält nur beim Messen an. |
| 16-04 | Q-03 Rezeptliste am Handy | Der Wechsel startet von der Zeile, wie sie gerade steht. |
| 16-05 | Q-01 Blau, Q-02 runde Karten | Kein Blau, keine Karten. |
| 16-07 | F-36 PDF-Vorschau | Unberührt. |

## Rangfolge

1. **16-02 Der Tag als Strecke.** Die größte Wirkung mit dem kleinsten Eingriff: Eine vorhandene Linie bekommt eine Aufgabe, sieben Seiten sehen im ersten Bildschirm verschieden aus, und b beantwortet „wann muss ich anfangen?“.
2. **16-01 pH-Skala als Horizont.** Der Name wird zum Maß, Logo und Laib bekommen eine gemeinsame Linie; das ist der erste Eindruck, den nur diese Seite haben kann.
3. **16-04 Die Zeile wird zum Blatt.** Macht aus der stärksten Stelle der Seite (der Rezeptliste) den Seitenwechsel und setzt „der Schnitt ist das Motiv“ wörtlich um; teuer zu bauen.
4. **16-05 Mehlmatrix.** Beantwortet die Frage aus der Überschrift auf einen Blick und ist ein Bild aus echten Daten; c ist ein kleines Werkzeug.
5. **16-03 Glas am Maßstab.** Verbindet zwei Dinge, die heute 1300 px auseinander liegen, und macht aus der Schleife ein Messgerät.
6. **16-07 Das Blatt zum Mitschreiben.** Kaum sichtbar auf der Website, aber der größte Nutzen in der Küche; Fassung a ist klein und sicher.
7. **16-08 Soll und Ist.** Eine Linie mehr, und der Witz erklärt sich selbst; b gibt der Fehlerseite einen Zweck.
8. **16-06 Schriftfeld der ganzen Seite.** Schlüssig im Konzept, aber leise; lohnt sich vor allem in b und nur, wenn die gefüllte Leere beim Ansehen trägt.
