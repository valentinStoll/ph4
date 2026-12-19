## Oberste Leitlinie

Wortlaut von Valentin (2026-12-19). Gilt vor allem anderen und wird in jedem Design-Dokument mitgeführt.

Was pH4 ist:

- ein persönliches Notizbuch und eine Rezeptsammlung meiner eigenen, erprobten Sauerteig-Rezepte
- optisch, stilistisch und ästhetisch verbindet es den Stil technischer Zeichnungen und eine brutalistische, minimalistische, moderne Ästhetik mit der traditionellen Handwerkskunst des Sauerteigbackens

Ästhetik ist das wichtigste Wort. Nicht nur im Stil technischer Zeichnungen bleiben (das auch), sondern immer die Ästhetik der Seite im Blick haben: Brutalismus, Minimalismus, Inspiration aus Architektur, Mode und Kunst. Und im Kontrast dazu das Thema, die traditionelle Backkunst des Sauerteigs, in diese neue Ästhetik und technische Bildsprache übersetzen.

## Ideen 14: Grafik und Element-Familien

Agent 14, Stand 2026-12-19. Nur gelesen, nichts gebaut, nichts committet. Grundlage: `docs/ideen/13-aesthetik.md` (Prinzipien 1 bis 12, „So nicht“, Prüffragen), der heutige Stand bei 1512 und 390 px (Bilder von Agent 13 in `.shots/ideen/13-aesthetik/`) und die Inhalte in `src/content/`.

**Skizzenblatt:** `.shots/ideen/14-grafik/skizzen.png`. Grobe Skizzen der Fassungen b in den echten Farben und Schriften. Sie zeigen Aufbau und Linienarten, nicht die fertige Zeichnung. Freier Speicher beim Start: 106 GB.

### Der Gedanke hinter allen neun Ideen

Die Seite hat heute zwei Arten von Bild: das Foto und die Punktwolke (Laib, Starterglas). Dazwischen fehlt die eigentliche Sprache des Bauplans: die **Linienzeichnung mit Maß**. Meine Ideen führen genau eine neue Familie ein und halten sie streng:

- **Familie „Zeichnung“:** Ansicht, Schnitt, Explosionszeichnung. 2 px für sichtbare Kanten, 1 px für Maß und Hilfslinien, Strichlinie für Verdecktes, Strichpunktlinie für die Mittelachse. Teig und Krume im Schnitt bekommen das Punktraster aus der Legende des Zeitplans (Prinzip 10), sonst bleibt die Zeichnung leer.
- **Feste Regel:** Eine Maßlinie steht nur, wo Valentin im Rezept oder in der FAQ eine Zahl nennt (Prinzip 4). Alle Zahlen unten stammen aus `src/content/`. Wo eine fehlt, steht in der Zeichnung keine Maßlinie, sondern `TODO(valentin)`.
- **Blau:** Pro Zeichnung ist höchstens ein Maß blau, nämlich das, auf das es ankommt. Alle anderen Maße sind dünn und schwarz. So bleibt Prinzip 9 gewahrt (höchstens zwei Blau pro Bildschirm).
- **Technik für alle:** statisches Inline-SVG, zur Build-Zeit von Astro gerendert, kein Client-JS (Ausnahmen sind genannt). `vector-effect: non-scaling-stroke`, damit 1 px und 2 px bei jeder Breite stimmen. Farben über die vorhandenen Tokens. Jede Zeichnung hat einen deutschen Alternativtext oder ist `aria-hidden`, wenn der Text daneben dasselbe sagt. Weil alles Pfade sind, kann Agent 15 sie später Strich für Strich zeichnen lassen (Impuls 10). Ohne Bewegung und bei `prefers-reduced-motion` stehen sie einfach da.

Neue Beschriftungen in den Zeichnungen (z. B. „ohr“, „kruste“, „ansicht“) sind Platzhalter und im Prototyp als solche markiert.

---

### 14-01 Explosionszeichnung des Laibs als Inhaltsverzeichnis

**Impuls:** 3 (Explosionszeichnung), vorbereitet für 10 (Plotter).

**Ort:** Startseite, FAQ-Gruppe „Backen & Aufbewahren“, genau dort und nirgends sonst. 1512: rechts neben der Überschrift, im heute leeren Beton. 390: zwischen Überschrift und erster Frage, die Zeichnung steht hochkant und passt deshalb gut.

**Was:** Der Laib, senkrecht auseinandergezogen an einer Strichpunkt-Achse: Ohr, Kruste, Krume, Boden. Jedes Teil hat eine Positionsnummer im Kreis. Die Nummern stehen auch vor den passenden Fragen. Die Zeichnung ist damit die Stückliste des Brots und zugleich der Wegweiser durch die Fragen.

```
          ___
        -´___`-            (1) ohr     DER SCHNITT SASS ZU WEIT AN DER SEITE.
     .-´¨¨¨¨¨¨¨`-.
    /:::::::::::::\        (2) kruste  MEIN BROT GEHT IM OFEN KAUM AUF.
     .-´¨¨¨¨¨¨¨`-.
    ( . o  O .  o )        (3) krume   DIE KRUME IST FEUCHT UND KLEBRIG …
     `-.________.-´
     \___________/         (4) boden   WORAN ERKENNE ICH, DASS DAS BROT FERTIG IST?
          ¦  Achse
```

Zuordnung aus Valentins Antworten: Boden gehört zu „fertig?“, weil er dort auf den Boden klopft. Ohr gehört zum Schnitt. Dazu ein Höhenmaß „+20–50 %“ für „Wie viel soll das Brot im Ofen noch aufgehen?“ (Zahl aus der Antwort). „Frisch halten“ und die Toast-Frage bleiben ohne Nummer.

- **a (dezent):** Reine Linienzeichnung, 220 px breit, vier Teile, vier Nummern, rechts oben neben der Überschrift. Die Fragen bleiben, wie sie sind, und bekommen nur die kleine Nummer in Mono vor dem Etikett.
- **b (mittel):** Wie in der Skizze: ca. 360 px, Teile mit Punktraster gefüllt (Kruste dicht, Krume offen mit Löchern), Führungslinien zu den Nummern. Zeigt oder tippt man eine Nummer, bekommt die passende Frage den blauen Fokus und umgekehrt (kleines Skript, ca. 20 Zeilen; ohne JS sind es normale Sprunglinks).
- **c (radikal):** Die Gruppe wird neu gebaut. Die Zeichnung steht groß (ca. 560 px) als Abschnittsauftakt allein vor leerem Beton. Die Fragen hängen als Stückliste mit Positionsnummern daneben, schwarzer Kopf „BACKEN & AUFBEWAHREN“, Papier darunter. Die Teile bestehen aus derselben Punktwolke wie der Laib der Startseite (gleiche Punktgröße, damit es ein Brot bleibt).

**Leitbild:** 6 (der Schnitt ist das Motiv), 10 (Punkte für das Lebendige), 12 (ein Höhepunkt für die lange FAQ, den Agent 13 vermisst), 5 (Positionsnummern verbinden Zeichnung und Liste), 1 (in c steht die Masse allein).

**Nutzen:** Wer ein Problem mit Krume, Kruste oder Schnitt hat, findet die Frage über das Bild, ohne 23 Zeilen zu lesen.

**Aufwand:** a = S, b = M, c = L. Statisches SVG. b braucht das kleine Skript. In c entsteht die Punktwolke per Build-Skript aus den Umrisspfaden.

**Risiken:** Die Zeichnung muss wirklich gut gezeichnet sein, sonst wird sie ein Brot-Icon („erfundene Bilder“). Deshalb streng als Schnitt, ohne Schatten und ohne Perspektive. c ändert die Struktur einer FAQ-Gruppe und berührt deren Abstände. Die Startseite hat mit dem Laib oben dann zwei Brote, aber mehrere Bildschirme auseinander.

---

### 14-02 Gärkurve auf Millimeterpapier, an der Skala des Starterglases

**Impuls:** 2 (Messdiagramm), 10.

**Ort:** Starter-Seite, erster Bildschirm, rechts vom ASCII-Glas. Dort stehen heute die drei Zeilen „0 h gefüttert / 3–6 h verdoppelt, jetzt backen / danach fällt wieder zusammen“. Nur hier.

**Was:** Das Glas hat schon zwei Marken: „start“ und „×2“. Diese beiden Marken laufen als dünne Linien nach rechts weiter in ein Blatt Millimeterpapier. Das Glas ist die senkrechte Achse des Diagramms. Waagerecht läuft die Zeit in Stunden. Gezeichnet wird nur, was Valentin sagt:

```
 Glas |          Papier
      |                 |--3–6 h--|        (blau, das eine Maß)
  ×2 -|- - - - - - - - -/¨¨¨¨¨¨¨¨/- - .
      |              /  ///// /        ` .  danach (Strichlinie)
start-|- ●--------/-------/- - - - - - - - -
      |  gefüttert
      +--+----+----+----+----+
         0 h  2    4    6    8
```

Kein erfundener Kurvenverlauf: Vom Punkt „gefüttert“ gehen zwei gerade Linien zum frühesten (3 h) und zum spätesten (6 h) Erreichen von „×2“. Die Fläche dazwischen ist die Toleranz. Danach fällt eine Strichlinie („später“, Prinzip 3). Valentins Notiz „im winter eher 4–6 h“ liegt wie heute als Bleistift daneben.

- **a (dezent):** Die drei Zeilen bleiben. Nur die Marken „start“ und „×2“ werden als 1-px-Linien bis an die Zeilen verlängert, und die Zeile „3–6 h“ bekommt einen kleinen Toleranzbalken (zwei Begrenzungen, Strecke dazwischen).
- **b (mittel):** Wie in der Skizze. Ein Papierblatt (ca. 420 × 330 px) ersetzt die drei Zeilen. Die drei Texte stehen als Mono-Beschriftung an ihren Stellen im Diagramm. „3–6 h“ ist das blaue Maß.
- **c (radikal):** Glas und Diagramm werden ein Messgerät. Die blaue Zeitmarke im Diagramm läuft mit dem Füllstand des ASCII-Glases mit (das Glas gibt seinen Stand heute schon als Schleife aus). Dazu als zweites Toleranzfenster die Zahl aus Valentins Randnotiz: „26–28 °C: 2–3 h“, dünn schwarz. Bei 390 px steht das Papier unter dem Glas, die Marken knicken nicht, sondern werden dort als eigene Skala wiederholt.

**Leitbild:** 4 (messen statt malen, Toleranz zeigen), 7 (Zeit ist eine Länge), 11 (die Fuge: Glas-Marke trifft Papierlinie auf den Pixel), 2 (Papier unter Zahlen), 9 (ein Blau).

**Nutzen:** Man sieht auf einen Blick das Zeitfenster zum Backen und dass danach Schluss ist. Das erklärt die drei Zeilen besser als die Zeilen selbst.

**Aufwand:** a = S, b = M, c = L. Statisches SVG. c koppelt an die vorhandene Glas-Animation (Client-JS ist dort schon da). Bei reduzierter Bewegung steht die Marke am Fenster „3–6 h“.

**Risiken:** Der Text „fällt wieder zusammen“ ist heute blau. Mit dem blauen Maß wären es zwei Blau im selben Bildschirm, das ist die Obergrenze. Die Ausrichtung Glas zu Papier hängt an der Zeichenhöhe des ASCII-Glases und muss pro Breite gerechnet werden. Die Zeilen heißen im Inhalt noch `hint: TODO(valentin)`, daran ändert die Idee nichts. Q-04 (Glas läuft endlos) wird nicht entschieden. Fassung c hängt von der Antwort ab, a und b nicht.

---

### 14-03 Bäckerprozent-Maßstab in der Stückliste

**Impuls:** keiner direkt, kommt aus dem Leitbild (Modulor, „Bäckerprozente“ in der Übersetzungstabelle). Passt zu „Mengen zählen beim Umschalten“.

**Ort:** Stückliste der Rezeptseite (Spalte 408 px am Laptop, Blatt von unten am Handy). Nur dort.

**Was:** Mehl ist die volle Länge, 100 %. Unter jeder Zeile liegt ein schwarzer Strich in der Länge ihres Anteils am Mehl. Die Prozentzahl steht rechts in Mono. Alles wird aus den vorhandenen Gramm gerechnet. Beispiel Landbrot: 50,4 % + 49,6 % Mehl, 65,2 % Wasser, 20,9 % Starter, 1,9 % Salz. Die beiden Mehle liegen hintereinander auf derselben Strecke und ergeben zusammen 100.

```
 STÜCKLISTE                      mehl = 100 %
 01  290 g  Weizenmehl 550 S-Fit       50,4 %
 ━━━━━━━━━━━━━━━━━━━━················
 02  285 g  Weizenmehl Type 1050       49,6 %
 ····················━━━━━━━━━━━━━━━━━━
 03  375 g  Wasser                     65,2 %
 ━━━━━━━━━━━━━━━━━━━━━━━━━━|···········     (| blau)
 04  120 g  Starter                    20,9 %
 ━━━━━━━━·····························
 05   11 g  Salz                        1,9 %
 ━····································
 |---------|---------|---------|---------|
 0                  50                 100
```

- **a (dezent):** Eine einzige Maßstabsleiste unter der letzten Zeile: Strecke 0 bis 100, darauf drei Marken (Wasser, Starter, Salz) mit Mono-Zahl. Die Zeilen bleiben unverändert.
- **b (mittel):** Wie in der Skizze: ein Strich pro Zeile, Prozentzahl rechts, Skala am Fuß. Blau ist nur die Endmarke beim Wasser. Beim Wechsel des Mehls (Pain de Campagne 63,5 %, Weißbrot 64,3 %, Landbrot 65,2 %) verschiebt sie sich. Das ist genau das, was Valentins Mehl-Notiz sagt („deshalb kommt hier etwas mehr rein“).
- **c (radikal):** Die Stückliste wird selbst maßstäblich. Die Zeilenhöhe folgt dem Gewicht: Mehl und Wasser sind hohe Felder, Salz ist ein schmaler Streifen mit 2-px-Kante. Die Liste sieht aus wie ein Schichtenprofil des Teigs. Mindesthöhe einer Zeile 32 px, damit Salz lesbar bleibt. Die Prozentzahlen stehen wie Höhenmaße am rechten Rand.

**Leitbild:** 4 (messen), 5 (sieben Rezepte ergeben sieben verschiedene Bilder aus einer Regel: Ciabatta 80 %, Weizenbrot um 65 %), 2 (Papier hält Zahlen), 9 (ein Blau, und es misst).

**Nutzen:** Wer schon backt, liest die Teigführung an einer Zahl ab. Wer neu ist, sieht ohne Rechnen, dass Ciabatta viel nasser ist als Weizenbrot. Bei 0,5× bis 2× bleiben die Striche gleich, und das ist die Aussage: Das Verhältnis ändert sich nicht.

**Aufwand:** a = S, b = S bis M, c = M. Reines CSS (Breite als `calc()` aus einem Wert pro Zeile), gerechnet in der vorhandenen Mengen-Logik. Kein zusätzliches JS außer einem Attribut beim Umschalten.

**Risiken:** Die Prozentzahlen sind neue Zahlen auf der Seite. Sie sind gerechnet, nicht erfunden, aber Valentin sollte die Rechenregel bestätigen (Wasser im Starter zählt nicht mit, „Wasser (mit dem Salz)“ bei Ciabatta zählt zum Wasser, Haferdrink und Kochstück beim Toast). Bei Toast und Saatenbrot mit vielen Zeilen wird b unruhig, dort eher a. In der schmalen Spalte bricht „Weizenmehl Type 1050“ mit der Prozentzahl am Handy vielleicht um. c ändert die Höhe der Stückliste je Rezept und verschiebt alles darunter. Q-05 (Rückmeldung an den Zahlen) bleibt unberührt.

---

### 14-04 Equipment-Blatt: vier Zeichnungen in einer Reihe

**Impuls:** 1 (Equipment als Strichzeichnung mit Maßlinien), 10.

**Ort:** Startseite, FAQ „Equipment: Was brauche ich am Anfang?“. Die Antwort hat schon Zwischentitel (Gläser, Topf …). Nur dort.

**Was:** Ein Blatt Papier mit Gärkorb rund (Ansicht), Gärkorb oval (Draufsicht), Gusseisentopf (Schnitt, mit dem Laib als Strichlinie darin) und Klinge (Ansicht mit Anstellwinkel). Alle auf derselben Grundlinie, in derselben Strichstärke, mit demselben Abstand, wie eine Typologie. Maße nur, wo es sie gibt:

| Teil | Maß | Quelle |
|---|---|---|
| Gärkorb rund | ø 22 cm | Stückliste BR-01 bis BR-04 |
| Gärkorb oval | 25 × 15 cm | Stückliste BR-01 bis BR-04 |
| Klinge | etwa 20° | BR-08 Baguette, Schnitt |
| Topf | keines | `TODO(valentin)`, deshalb ohne Maßlinie |
| Kastenform | keines | `TODO(valentin): größe` |

- **a (dezent):** Pro Zwischentitel der Antwort eine kleine Linienzeichnung (96 px hoch) links in der Spalte, in der bei den anderen Fragen das Etikett steht. Ohne Papier, direkt auf dem Beton, ohne Maß.
- **b (mittel):** Wie in der Skizze: ein Papierblatt über die volle Breite der Antwort, vier Zeichnungen in Reihe, darunter Name in Display und Ansichtsart in Mono. Blau ist nur „ø 22 cm“. Am Handy stehen die vier untereinander im selben Takt.
- **c (radikal):** Equipment verlässt das Akkordeon und wird ein eigenes Blatt unter der FAQ: schwarzer Kopf „EQUIPMENT“, alle Teile im selben Maßstab (z. B. 1 : 4, mit Angabe im Schriftfeld), dazu Starterglas und Kastenform. Der Laib liegt gestrichelt im Topf und im Korb. Man sieht, was in was passt. Valentins Text bleibt wörtlich daneben.

**Leitbild:** 3 (jede Linie sagt, was sie ist: Kante, Maß, verdeckt, Achse), 5 (Reihe mit festem Intervall), 4 (kein Maß ohne Wert), 2 (Papier), 12 (ein Ort).

**Nutzen:** Die Gärkorb-Maße stehen heute nur klein unter der Stückliste. Hier sieht man beim Einkauf, welche Größe gemeint ist.

**Aufwand:** a = M, b = M, c = L. Vier bis sechs handgebaute SVGs, das ist vor allem Zeichenarbeit. Kein JS.

**Risiken:** Der echte Maßstab in c braucht echte Maße von Topf, Glas und Form, die fehlen (alles `TODO(valentin)`). Ohne sie ist c nicht ehrlich baubar, dann nur a oder b. Eine Zeichnung des Topfs ohne Maß kann wie Deko wirken. Deshalb zeigt sie etwas, das der Text sagt: den Laib im Topf, unter dem Deckel. Formen dürfen nicht nach einer Marke aussehen (Ikea, Le Creuset kommen im Text vor). c ist nah an F-38 (Menü und Mehlkarte), weil ein neuer Abschnitt ins Menü wollen könnte. Das wird hier nicht entschieden.

---

### 14-05 Der kritische Schnitt: eine Schnittzeichnung pro Brot

**Impuls:** 1 (Klinge, Kastenform mit Maßlinien), 3 (Laib beschriftet), 10.

**Ort:** Rezeptseite, Arbeitsplan, genau am Arbeitsgang, in dem Valentin ein Zentimeter-Maß nennt. 1512: in der linken Phasen-Spalte unter dem Phasen-Namen (unter „TAG 2“ ist heute leerer Beton, ca. 170 px breit). 390: unter dem Text des Arbeitsgangs, vor der Dauer.

**Was:** Jedes Brot bekommt genau eine Schnittzeichnung, und zwar seine eigene:

- BR-01 bis BR-04: Laib im Querschnitt, eine schräge Schnittlinie oben, Tiefenmaß **1 cm** („oben etwa 1 cm tief schräg einschneiden“).
- BR-05 Toast: Kastenform im Schnitt, Teigstand, Maß **1,5–2 cm** bis zum Rand, Deckel als Strichlinie darüber („Wenn zum Rand nur noch 1,5–2 cm fehlen, kommt der Deckel drauf“).
- BR-06 Focaccia: Form in der Draufsicht mit **30 × 20 cm**.
- BR-07 Ciabatta: heute kein Maß im Text, also keine Zeichnung. Die Lücke ist richtig (Prinzip 4).

```
        /\  klinge                      - - - - - - - -   deckel
  1 cm { /`·.                          |              |} 1,5–2 cm
      .-/-----`-.                      |.-¨¨¨¨¨¨¨¨¨¨-.|
     / ::::¦:::: \                     |::::::::::::::|
    (::::::¦::::::)                    |::::::::::::::|
  ──┴──────¦──────┴──                  └──────────────┘
```

- **a (dezent):** 120 px breit, nur Umriss, Schnittlinie und das eine Maß in Blau. Keine Füllung.
- **b (mittel):** Wie in der Skizze: ca. 200 px, Teig im Schnitt mit Punktraster (dieselbe Schraffur wie „Teig“ im Zeitplan), Mittelachse, Maß in Blau, Unterzeile in Mono.
- **c (radikal):** Zwei Zustände in einer Zeichnung: vor dem Backen als Strichlinie, nach dem Backen als Volllinie, der Schnitt klafft auf und wird zum Ohr. Dazu das Höhenmaß „+20–50 %“ aus der FAQ. Ofentrieb als Zeichnung, nicht als Animation. Die Zeichnung wächst auf die Breite der Textspalte und wird der eine besondere Moment des Arbeitsplans.

**Leitbild:** 6 (der Schnitt ist das Motiv, hier wörtlich), 4 (Maß mit Toleranz), 12 (jedes Brot hat sein eigenes Bild, kein kopierter Schmuck), 10 (Punktraster für Teig), 3 (Strichlinie = später).

**Nutzen:** „1 cm tief schräg“ ist der Handgriff, bei dem Anfänger am meisten zögern. Ein Schnittbild zeigt Tiefe und Richtung schneller als der Satz. Es gibt dem Arbeitsplan unter dem ersten Bildschirm die Wucht zurück, die Agent 13 dort vermisst.

**Aufwand:** a = S, b = M, c = M bis L. Drei SVG-Vorlagen (Laib, Form, Blech), per Feld im Rezept zugewiesen. Kein JS.

**Risiken:** Der Winkel ist für den Laib nicht genannt („schräg“). Die Zeichnung darf also keine Gradzahl tragen und die Schräge nur andeuten. Am Laptop stehen im selben Bildschirm oft schon eine Bleistiftnotiz und der blaue Plan-Schalter. Mit dem blauen Maß sind es zwei Blau, das ist die Grenze. In der schmalen Phasen-Spalte muss b bei 1280 geprüft werden. c zeigt eine Wölbung, die bei Vollkorn kleiner ausfällt. Die Zeichnung muss das Maß „+20–50 %“ als Bereich zeigen, nicht als eine Höhe.

---

### 14-06 Stockgare-Pegel: zwei Gefäße, zwei Marken

**Impuls:** 2 (Teigvolumen in der Stockgare). Ersetzt bewusst Impuls 9 (ASCII-Blasen), siehe unten.

**Ort:** Startseite, FAQ „Woran erkenne ich, dass die Stockgare fertig ist?“, in der geöffneten Antwort. Nur dort. Die Antwort nennt alle Zahlen: etwa 50 % bei hellem Teig, 30 bis 40 % bei Vollkorn oder Saaten, Anfangsstand am Gefäß markieren.

**Was:** Zwei gleiche Gefäße im Schnitt nebeneinander, gleicher Anfangsstand, gleiche Größe. Links „heller teig“ mit einer Marke bei +50 %. Rechts „vollkorn, saaten“ mit einem Band von +30 bis +40 %. Weil alles gleich ist, sieht man nur den Unterschied.

```
   |            |                |            |
   |            |                |            |
 ──|────────────|── +50 %        |////////////|  +30–40 %
   |            |                |            |
  -|::::::::::::|-- start       -|▓▓▓▓▓▓▓▓▓▓▓▓|-- start
   |::::::::::::|                |▓▓▓▓▓▓▓▓▓▓▓▓|
   └────────────┘                └────────────┘
    heller teig                   vollkorn, saaten
```

- **a (dezent):** Ein Gefäß, 96 px hoch, zwei Marken („start“, „+50 %“), rechts neben dem Antworttext.
- **b (mittel):** Wie in der Skizze: zwei Gefäße, je ca. 150 × 220 px, Teig als Punktraster (hell: lockeres Raster, Vollkorn: dichteres), „+50 %“ als blaue Linie, „+30–40 %“ als schraffiertes Band zwischen zwei dünnen Linien.
- **c (radikal):** Der Pegel wird eine Familie mit festem Aufbau (Gefäß im Schnitt, Start-Marke, Ziel-Marke) und kommt an vier Stellen vor, jedes Mal mit einer anderen echten Zahl: Starterglas „×2“ (gibt es schon), Stockgare „+50 %“, Gärkorb „höchstens zwei Drittel voll“ (FAQ „Mein Gärkorb ist eigentlich zu klein“), Toastform „1,5–2 cm unter dem Rand“ (dann zusammen mit 14-05). Gare sieht dann auf der ganzen Seite gleich aus: ein Stand gegen eine Marke.

**Leitbild:** 4 („+50 % als Pegel mit zwei Marken“ ist dort wörtlich das Beispiel), 5 (die Reihe zeigt den Unterschied), 7 (Gare ist ein Stand, kein Aufploppen), 10.

**Nutzen:** Das ist die wichtigste und unsicherste Entscheidung beim Backen. Das Bild zeigt, wie viel „+50 %“ im Gefäß wirklich ist, und dass es bei Vollkorn weniger sein darf.

**Aufwand:** a = S, b = S, c = M. Ein SVG-Baustein mit zwei Parametern (Start, Ziel oder Zielbereich).

**Risiken:** Der Anfangsstand in der Zeichnung ist frei gewählt (kein Wert bei Valentin). Das ist in Ordnung, solange das Verhältnis stimmt, sollte aber nicht bemaßt werden. Die Marke am Gefäß wird als Linie gezeichnet, nicht als gemaltes Klebeband („So nicht: Klebestreifen“). In der Skizze ist noch ein kleines Rechteck zu sehen, das fällt weg. c widerspricht der Vorgabe „genau ein Ort“ nur scheinbar: Jeder Pegel hat seinen eigenen Ort und seine eigene Zahl. Der Kurator kann aber auch nur b nehmen.

**Warum nicht ASCII-Blasen (Impuls 9):** Das Leitbild sagt in Prinzip 12, dass ASCII beim Starterglas bleibt, und in der Übersetzungstabelle: „Gare ist immer ein Stand gegen eine Marke, nie eine Blasen-Animation“. Der Pegel ist die Form, in der der Impuls zum Leitbild passt.

---

### 14-07 Faltprotokoll: Runden als Takt, Züge als Strichliste

**Impuls:** frei, aus dem Leitbild (Hände als Bleistift-Strichliste, Zeit als Länge). Passt zu „Schritte abhaken“ im Backmodus.

**Ort:** Rezeptseite, Arbeitsplan, Arbeitsgang Stockgare („3–4 Runden Dehnen und Falten im Abstand von 30 min, pro Runde 4 Züge“), unter dem Text. Nur an diesem Arbeitsgang.

**Was:** Eine kurze Zeitachse mit drei festen Marken und einer vierten als Strichlinie (weil „3–4“). Abstand der Marken = 30 min, einmal bemaßt. Über jeder Marke vier Bleistiftstriche für die vier Züge.

```
   ||||        ||||        ||||        ¦¦¦¦
    |-----------|-----------|- - - - - -¦- - - -
  runde 1     runde 2     runde 3    (runde 4)
    |--30 min--|
```

- **a (dezent):** Nur die Strichliste in Bleistift am Rand, wie eine Randnotiz: drei Bündel zu vier Strichen, das vierte blasser. Keine Achse.
- **b (mittel):** Wie in der Skizze: Achse in Schwarz (Plan), Striche in Bleistift (Hand), ein Maß „30 min“ dünn schwarz. Breite ca. 440 px, am Handy volle Textbreite.
- **c (radikal):** Die Achse hat denselben Zeitmaßstab wie der Beispiel-Zeitplan weiter unten und wird über die ganze Dauer der Stockgare gezogen („4–5 h“): vorn die Runden dicht, dahinter eine lange leere Strecke bis zur Marke „+50 %“. Die Leere zeigt, dass man danach nur wartet. Die Striche lassen sich antippen und bleiben dann dunkel (Zustand nur im Gerät gespeichert). So kann man beim Backen mitzählen.

**Leitbild:** 8 (die Hand kommt zuletzt und ist das einzig Schiefe: Die Achse ist gerade, die Striche sind es nicht), 7 (gleicher Abstand = gleiche Dauer), 3 (Strichlinie = vielleicht), 4.

**Nutzen:** „Welche Runde war das jetzt?“ ist die häufigste Frage in diesen zwei Stunden. Die Strichliste ist die Art, wie man das am Kühlschrank wirklich notiert.

**Aufwand:** a = S, b = S, c = M (kleines Skript, `localStorage`, Tasten bedienbar, jede Marke ein echter Schalter mit Namen).

**Risiken:** In manchen Bildschirmen steht schon eine Bleistiftnotiz. Mit der Strichliste wären es zwei Bleistift-Elemente (Prinzip 8: höchstens eine Notiz). Die Strichliste ist keine Notiz, sondern ein Zähler, aber der Kurator sollte das am Bild prüfen. Die Runden-Zahlen unterscheiden sich je Rezept (Focaccia, Toast). Das Bauteil muss die Werte aus dem Rezept bekommen und nicht aus dem Fließtext raten, also ein neues Feld pro Arbeitsgang. Offene Fragen A7-09 (Focaccia, erster Faltstrich) und F-08 (Stockgare, zwei Zahlen) werden nicht berührt. Bis sie geklärt sind, nur bei BR-01 zeigen.

---

### 14-08 Prüfvermerk „gebacken“ im Schriftfeld

**Impuls:** 6 (Stempel bzw. Prüfvermerk im Schriftfeld).

**Hinweis vorab:** Das Leitbild führt „Stempel“ unter „So nicht“ (Romantik durch die Hintertür). Valentins Impuls nennt ihn ausdrücklich. Ich löse das so: kein Gummistempel mit fleckiger Farbe, sondern der **Prüfvermerk**, den ein Schriftfeld nach Norm wirklich hat (Felder „geprüft“, „freigegeben“, mit Datum). Scharfe Kanten, Mono, keine Abnutzung. Der Kurator entscheidet, ob das genügt.

**Ort:** Rezeptseite, Schriftfeld unter der Stückliste (heute vier Felder: Blatt, Plan, Dauer, Stand). Nur dort.

- **a (dezent):** Ein fünftes Feld „geprüft“ über die volle Breite, Inhalt in Mono: `TODO(valentin): wie oft gebacken`. Dazu als Bleistift-Strichliste die Zahl der Backversuche, wenn Valentin sie nennt. Kein Rahmen, kein Blau.
- **b (mittel):** Wie in der Skizze: Im Feld „gebacken“ sitzt ein blauer Vermerk, ein Rechteck mit 2-px-Linie, zweigeteilt in „GEBACKEN“ und Datum, um 4 bis 5 Grad gedreht (von Hand gesetzt, deshalb darf er schief sein). Das Datum kommt aus einem neuen Feld im Rezept (`TODO(valentin)`: wann zuletzt gebacken).
- **c (radikal):** Der Vermerk gehört dem Leser. Unter dem Arbeitsplan steht ein Button „gebacken“ (mit Sucher-Ecken, wie alle Buttons). Ein Klick setzt den Vermerk mit dem heutigen Datum ins Schriftfeld, und eine Strichliste zählt mit: „3× · zuletzt 19.12.26“. Gespeichert nur im Gerät. Das Notizbuch wird so auch das Notizbuch dessen, der nachbackt. Auf dem PDF-Blatt bleibt das Feld leer, zum Ausfüllen mit dem Stift.

```
 ┌─────────────────┬─────────────────┐
 │ blatt           │ plan            │
 │ BR-01           │ über nacht      │
 ├─────────────────┼─────────────────┤
 │ stand           │ gebacken        │
 │ 12/2026         │ ⌜GEBACKEN│19.12.26⌟   (blau, leicht schief)
 └─────────────────┴─────────────────┘
```

**Leitbild:** 9 (Blau = von Hand markiert), 8 (das einzig Schiefe ist von Hand), 11 (das Schriftfeld ist die Fuge, in der Sorgfalt sichtbar wird), On Kawara im Leitbild („Zeit wird aufgeschrieben“).

**Nutzen:** a und b sagen: Das Rezept ist erprobt, nicht ausgedacht. Das ist der Kern der Seite. c ist ein kleines Backtagebuch ohne Konto und ohne Server.

**Aufwand:** a = S, b = S, c = M (Client-JS als kleine Insel nur im Schriftfeld, `localStorage`, ohne JS ist der Button nicht da).

**Risiken:** Das Datum darf nicht erfunden werden. Ohne Angabe von Valentin zeigt b nur den Platzhalter. Das Feld „dauer“ müsste Platz machen oder das Schriftfeld bekommt eine dritte Zeile. Das ändert ein Element, das Agent 13 unter „trägt schon“ führt. c bringt JS auf eine Stelle, die heute ohne auskommt, und speichert etwas im Gerät: Die Datenschutzseite müsste das in einem Satz nennen (Text von Valentin). Ein blauer Vermerk plus blauer Plan-Schalter sind am Laptop zwei Blau im selben Bildschirm.

---

### 14-09 Zustandsschiene: die Schraffuren des Zeitplans am Arbeitsplan

**Impuls:** frei, aus dem Leitbild („Je Zustand eine Schraffur … Dieselbe Schraffur bedeutet überall dasselbe“).

**Ort:** Rezeptseite, Arbeitsplan, eine schmale senkrechte Schiene zwischen Phasen-Spalte und Arbeitsgang-Nummer. Nur dort.

**Was:** Der Zeitplan unten hat fünf Schraffuren (Starter, Teig, Kühlschrank, Ofen, Auskühlen). Der Arbeitsplan oben zeigt davon nichts. Die Schiene trägt neben jedem Arbeitsgang die Schraffur seines Zustands. Damit ist der Arbeitsplan der Zeitplan, nur hochkant und mit Text.

```
 VORABEND   ▨  010  Starter aus dem Kühlschrank …      5 min
 ──────────────────────────────────────────────────────────
 MORGENS    ▨  020  Starter füttern …                  3–6 h
 ──────────────────────────────────────────────────────────
 MITTAGS    ░  030  Mehl und Wasser mischen …         45 min
            ░  040  Starter einarbeiten …             30 min
 ──────────────────────────────────────────────────────────
 ABENDS     ▓  080  Abgedeckt in den Kühlschrank.    12–14 h
 TAG 2      █  090  Topf 50 min bei 250 °C …           1,5 h
            □  100  Mindestens 2 h auskühlen …           2 h
```

- **a (dezent):** Ein Quadrat von 12 × 12 px mit der Schraffur vor jeder Arbeitsgang-Nummer.
- **b (mittel):** Eine durchgehende Schiene, 12 px breit, über die volle Höhe jedes Arbeitsgangs. Gleiche Zustände fließen zusammen, an den Wechseln sitzt eine harte Kante. Man sieht die Blöcke „Starter, Teig, kalt, heiß“ schon aus zwei Metern Abstand.
- **c (radikal):** Die Schiene wird 40 px breit, und ihre Länge ist maßstäblich zur Dauer: Der Arbeitsgang „12–14 h Kühlschrank“ bekommt eine lange dichte Strecke, obwohl sein Text nur eine Zeile hat. Der Arbeitsplan bekommt dadurch bewusst eine leere lange Stelle (Prinzip 7: Die Leere ist die Aussage). Der waagerechte Zeitplan darunter kann dann am Handy entfallen oder wird zur Kurzfassung.

**Leitbild:** 10 (jede Schraffur hat eine feste Bedeutung und behält sie überall), 7 (c: Zeit ist eine Länge), 3 (harte Kante am Wechsel), 6.

**Nutzen:** Man sieht sofort, wo man etwas tun muss und wo der Teig allein arbeitet. Am Handy, wo der Zeitplan weit unten liegt, ist das die einzige Stelle, an der man es beim Arbeiten sieht.

**Aufwand:** a = S, b = S bis M, c = L. CSS-Hintergründe mit den vorhandenen Schraffur-Mustern aus `ScheduleBar.css`. Der Zustand pro Arbeitsgang steckt schon in den Daten des Zeitplans, muss aber dem Arbeitsgang zugeordnet werden.

**Risiken:** Nah an „ein Stil stumpf überall“: Die Schiene ist nur dann richtig, wenn sie wirklich Zustand zeigt und nicht schmückt. Deshalb keine Schraffur an Arbeitsgängen ohne klaren Zustand. c ändert die Zeilenhöhen des Arbeitsplans stark und greift in F-37 (Zeitplan am Handy) hinein. Das bleibt Valentins Entscheidung, c wäre nur als Vorschau sinnvoll. Die Zuordnung Arbeitsgang zu Zeitplan-Abschnitt ist nicht bei allen Rezepten eins zu eins (A7-07, A7-08).

---

### Bewusst nicht aufgenommen

- **Lupe auf dem Krumenfoto, die Poren vermisst (Impuls 5):** Zum Messen braucht es einen echten Maßstab des Fotos. Die Laibmaße sind noch Platzhalter (`sizePlaceholder: true`). Eine Maßzahl an einer Pore wäre heute erfunden („Maßlinien ohne Maß“). Sobald Valentin die Brote gemessen hat, ist das eine gute Idee für Agent 15.
- **Sieben Krumen in einer Reihe:** Das Beispiel aus Prinzip 5. Scheitert heute an den fehlenden Fotos und daran, dass Fotos nicht beschnitten werden. Eine Reihe braucht aber gleiche Ausschnitte.
- **Krumenbild aus der Hydration gerechnet:** Wäre ein schönes Programm, aber die Aussage stimmt nicht (Vollkorn hat viel Wasser und trotzdem dichte Krume).
- **Live-Zeitstrahl, Zähler, Backmodus, Seitenwechsel (Impulse 7 und weitere):** gehören zu den Agenten 15 und 16.

### Meine Rangfolge

1. **14-01 Explosionszeichnung als Inhaltsverzeichnis.** Das eine Bild, das man in drei Sekunden versteht, nur auf einer Brotseite möglich ist und der langen FAQ ihren Höhepunkt gibt.
2. **14-02 Gärkurve am Starterglas.** Verbindet zwei Dinge, die schon da sind (Glas-Marken und Papier), zu einem Messgerät. Die Fuge zwischen beiden ist der schönste Moment.
3. **14-05 Der kritische Schnitt.** Übersetzt „der Schnitt ist das Motiv“ wörtlich, hilft beim schwierigsten Handgriff und gibt jedem Brot sein eigenes Bild.
4. **14-03 Bäckerprozent-Maßstab.** Wenig Aufwand, große Wirkung: Aus der Tabelle wird ein Proportionssystem, und jedes Rezept sieht anders aus.
5. **14-04 Equipment-Blatt.** Valentins erster Impuls und die reinste technische Zeichnung. Steht nur auf Platz fünf, weil die radikale Fassung an fehlenden Maßen hängt.
6. **14-06 Stockgare-Pegel.** Klein, aber er beantwortet die wichtigste Frage beim Backen und begründet eine Familie, die das Starterglas schon angefangen hat.
7. **14-09 Zustandsschiene.** Macht aus zwei getrennten Elementen ein System. Wirkt eher beim Benutzen als beim ersten Blick.
8. **14-07 Faltprotokoll.** Der einzige Ort, an dem Bleistift zählt statt kommentiert. Charmant, aber klein.
9. **14-08 Prüfvermerk.** Als Lesertagebuch (c) eine echte Funktion, aber am nächsten an „So nicht: Stempel“ und abhängig von Daten, die noch fehlen.
