# Übersicht aller Grafiken im Arbeitsplan

> Was pH4 ist:
>
> - ein persönliches Notizbuch und eine Rezeptsammlung meiner eigenen, erprobten Sauerteig-Rezepte
> - optisch, stilistisch und ästhetisch verbindet es den Stil technischer Zeichnungen und eine brutalistische, minimalistische, moderne Ästhetik mit der traditionellen Handwerkskunst des Sauerteigbackens
>
> Ästhetik ist das wichtigste Wort. Nicht nur im Stil technischer Zeichnungen bleiben (das auch), sondern immer die Ästhetik der Seite im Blick haben: Brutalismus, Minimalismus, Inspiration aus Architektur, Mode und Kunst. Und im Kontrast dazu das Thema, die traditionelle Backkunst des Sauerteigs, in diese neue Ästhetik und technische Bildsprache übersetzen.

Stand 2026-12-20, Agent „Grafik AE“. Auftrag Punkt 3: jede Grafik prüfen, pro Rezept, Plan und Schritt. Nachtrag am selben Tag von Agent „Grafik AG“: Die fünf kleinen Zeichnungen sind angeglichen, die Tabellen unten zeigen den neuen Stand.

## Nachtrag 2026-12-22: Echtheit übernommen

Deine Antworten zur Echtheits-Testseite (progress.md, „Valentin's answers and the second authenticity round“) gelten jetzt für alle Grafiken der Seite. Die Tabellen unten bleiben gültig; geändert hat sich nur, wie gezeichnet wird:

- **Teig-Raster (E5a, „für alle Grafiken“):** Statt der 6-px-Kachel sind die Punkte einzeln gesetzt, gleiche Dichte, keine Reihen, leicht verschieden groß und nie ganz rund. Ein Punktefeld von 120 px mit festem Zufallskeim (`src/lib/doughDots.ts`) für jede Zeichnung, in jedem Maßstab, und für Teig und Kühlschrank im Zeitplan.
- **Von Hand gezogen (E6a):** Teiglinien und Hände zittern leicht (unter 1 px), fest beim Bau, ohne Bewegung. An der Hand ein zweiter Zug, wo der Stift fester drückte, und ein Tintenpunkt am Ansatz jeder Fingerlinie. Die Grundlinie unter der Schüssel ist in zwei Zügen gezogen. Schüssel, Topf, Form, Werkzeug, Pfeile und Maße bleiben exakt.
- **Blau neben der Tinte (E10):** Jedes blaue Maß sitzt einen halben Pixel rechts unten.
- **Gärkörbe (E9a):** im Geräteblatt als ein gewickeltes Rohr, Maße unverändert. Der Gärkorb im Schnitt in Zeichnung 05 bleibt die Kette aus Ringen.
- **Mehltüten (E9d):** mit Seitenfalten, Falz unter der Naht, Bodenfalz (nur die große Tüte) und einer Knitterfalte.

## So liest du die Übersicht

- **AG** ist die Nummer des Schritts im Arbeitsplan.
- **Bilder** nennt die Zeichnungen am Schritt in der Reihenfolge der Bildfolge. Die Zahl in Klammern ist die Zahl der Einzelbilder.
- **Fehlt** nennt, was an diesem Schritt fehlt. Ein „Vorschlag“ ist kein Fehler, sondern eine Idee.
- **Passt nicht zum Stil** nennt Abweichungen von den Regeln aus `docs/SPEC.md` §12. Dazu zählt jetzt auch dein Wunsch nach einem quadratischen Bild: Seit dem Kasten-Umbau (Abschnitt 30 in REPORT.md) ist das Quadrat 192 × 192 px groß, und alle Zeichnungen passen in ihrer gezeichneten Größe hinein.
- Die Tabellen sind aus den Rezeptdaten und der Zuordnung `src/lib/stepDrawings.ts` erzeugt. Die Bildgrößen sind im Browser gemessen.

## In dieser Runde behoben

- **Stockgare:** neu gezeichnet. Die Schüssel aus „Dehnen“ und „Falten“ im Schnitt, der Teig ist bis zum Ziel gestiegen, die Strichlinie zeigt den Teig am Anfang. Das Ziel („+50 %“) hängt an einem blauen Maß neben der Schüssel. Unterschrift „1 | bis +50 % volumen“.
- **Schnitt:** steht jetzt an der richtigen Stelle. Er ist Bild 4 von „Vom Gärkorb in den Topf“, nach „einschneiden“ und vor „deckel drauf“. Er ist als Einzelheit im doppelten Maßstab gezeichnet, damit das Maß „1 cm“ lesbar ist.
- **Focaccia, Backen:** die Form im Schnitt mit der Focaccia und ihren Dellen.
- **Ciabatta, Backen:** zwei Bilder. Erst das Blech mit einem Stück, darunter die Wasserschale mit Dampf. Dann ohne Schale, das Stück ist höher.
- **Topf:** in 05, 06 und im Equipment 11 cm hoch statt 11,5 cm. Der gebackene Laib in 06 ist 9 cm hoch und bleibt 1 cm unter dem Rand.

## Nachtrag: die fünf kleinen Zeichnungen sind angeglichen

Dein Auftrag: „Ja, alle kleinen Zeichnungen (Formen, Stückgare, Dellen, Delle im Schnitt, Teilen) an den Stil angleichen, alles einheitlich.“ Das gilt jetzt für alle fünf:

- Jede steht im Rahmen der Familie (164 px breit) und passt in ihrer gezeichneten Größe ins Quadrat.
- Ein Schnitt steht auf einer Grundlinie. Eine Ansicht von oben hat keine, so wie „Einrollen“ und „Vernähen“.
- Jedes Bild hat genau eine Zeile Beschriftung im dunklen Streifen.
- Teig 1 px mit Raster, Form und Teigkarte 2 px, Backpapier 1 px, der gemeinsame Pfeil.

| Zeichnung | Bilder | Maßstab | Grundlinie | Beschriftung im Streifen | Wörter im Bild |
| --- | --- | --- | --- | --- | --- |
| Formen (Toast) | 1 | Form 6 px pro cm. Die Reihe darüber (Stücke, Streifen, Rolle) ist ein Schema ohne Maßstab. | ja | „3 stücke eng aufrollen“ | „naht unten“ (bleibt, von dir freigegeben) |
| Stückgare (Toast) | 1 | 6 px pro cm | ja | „1,5–2 cm unter dem rand“ | „1,5–2 cm“ am blauen Maß |
| Dellen (Focaccia) | 1 | 6 px pro cm, Form 20 × 30 cm hochkant | nein, Ansicht von oben | „mit geölten fingern“ | keine |
| Delle im Schnitt (Focaccia) | 2 | Einzelheit, 12 px pro cm | ja | „bis zum boden“, dann „federt zurück“ | keine |
| Teilen (Ciabatta) | 2 | Übersicht, 3 px pro cm | nein, Ansicht von oben | „in 2 streifen“ (je Menge „in 3 streifen“, „in 4 streifen“, „nicht teilen“), dann „auf backpapier heben“ | „teigkarte“, „abstand“ |

Was sich dabei geändert hat:

- **Formen und Stückgare:** Die Form steht in beiden Bildern an derselben Stelle. Ihre Grundlinie liegt im Quadrat auf derselben Höhe wie die Grundlinie der Schüssel bei „Dehnen“ und „Stockgare“. Das Wort „start“ in der Stückgare ist weg. Die Strichlinie heißt „vorher“, wie bei der Stockgare.
- **Dellen:** Die Form ist jetzt mit 6 statt 5 px pro cm gezeichnet und steht hochkant (120 × 180 px). So ist sie genau so breit wie die Form im Schnitt beim Backen danach, und eine Reihe mit vier Dellen steht dort, wo der Schnitt seine vier Dellen zeigt. Es sind 25 Dellen statt 28.
- **Delle im Schnitt:** Aus einem Bild mit zwei Wörtern sind zwei Bilder geworden, so wie in Punkt 5 unten vorgeschlagen. Der Teig ist 2,5 cm dick gezeichnet und links und rechts mit einer Bruchlinie abgebrochen. Bild 1 zeigt den Finger bis zum Boden mit einem Pfeil. Bild 2 zeigt die Delle danach, die gedrückte Delle ist gestrichelt.
- **Teilen:** Zwei Bilder. Bild 1 zeigt den Teig von oben mit der Teigkarte im letzten Schnitt. Bild 2 zeigt die Stücke mit Abstand auf dem Backpapier. Vorher stand beides übereinander in einem Bild, ohne Maßstab. Das Rechteck ist jetzt das Backpapier (1 px), weil der Schritt „auf Backpapier heben“ sagt. Vorher war es als Blech (2 px, runde Ecken) gezeichnet.
- **Teilen folgt der Menge:** Bei 0,5× und 0,75× bleibt der Teig ganz, bei 0,75× ist das eine Stück größer. Bei 2× stehen die vier Stücke enger, damit sie auf ein Backpapier passen.

Annahmen, weil die Rezepte die Maße nicht nennen:

- Ein Ciabatta-Streifen ist 10 × 22 cm, ein Stück nach dem Ziehen 9 × 25 cm (25 cm wie in der Back-Zeichnung). Die Teigkarte ist 12 cm lang, das Backpapier 46 × 37 cm.
- Die Focaccia-Form ist 20 × 30 cm, der Teig 2,5 cm dick, ein Finger 1,6 cm breit.
- Der Maßstab 3 px pro cm für „Teilen“ ist neu. Mit 6 px pro cm wäre der Teig der doppelten Menge breiter als das Quadrat.

## Offene Punkte, mit Vorschlag

Die Punkte 4, 5, 7, 8 und 9 sind mit dem Nachtrag oben erledigt.

Zum quadratischen Bild. Nachtrag: Das Quadrat ist jetzt 192 × 192 px groß, alle Bilder passen hinein. Die Punkte 1 bis 8 unten beschreiben den Stand vor dem Umbau, mit 164 px als Maß. Die Stückgare beim Toast ist jetzt 178 px breit.

1. **Vom Gärkorb in den Topf (05):** Die Bilder sind 186 px hoch. Grund ist der umgedrehte Korb über dem Topf in Bild 2. Vorschlag: den Korb in Bild 2 tiefer setzen und den Pfeil in Bild 5 kürzen, dann reichen 164 px.
2. **Starter füttern (07):** Die Bilder sind 184 px hoch. Vorschlag: das Glas um 20 px kürzen oder den Deckel in Bild 4 weglassen.
3. **Vernähen (04):** 166 px hoch, also 2 px zu viel. Vorschlag: den Rand oben und unten um je 1 px kürzen.
4. Erledigt. **Stückgare beim Toast:** 191 px breit, weil Maß und Wort rechts neben der Form stehen. Vorschlag: das Maß über die Form setzen.
5. Erledigt. **Delle im Schnitt:** 177 px breit, weil die Wörter rechts neben dem Teig stehen. Vorschlag: die Wörter in die Unterschrift nehmen und zwei Bilder daraus machen („bis zum boden“, „federt zurück“).
6. **Backen (06) im Quadrat:** Die Temperatur steht als Text über der Zeichnung. Topf mit Temperatur ist zusammen rund 155 px hoch und passt knapp. Die Zeile „22–25 min, unterste schiene“ bei der Focaccia ist aber breiter als 164 px.

Zum Stil:

7. Erledigt. **Kleine Zeichnungen ohne Grundlinie und ohne Unterschrift:** Formen und Stückgare (Toast), Dellen und Delle im Schnitt (Focaccia), Teilen (Ciabatta). Sie stehen oben links im Bild und haben Wörter im Bild statt einer Unterschrift „Nummer | Wort“. Stockgare ist jetzt angeglichen, diese fünf noch nicht. Vorschlag: genauso angleichen, je ein Bild mit Grundlinie und einer Unterschrift.
8. Erledigt. **Dellen (Focaccia):** Das Blech von oben ist mit 5 px pro cm gezeichnet (150 × 100 px für 30 × 20 cm). Mit 6 px pro cm wäre es 180 px breit und passt nicht in 164 px. Vorschlag: so lassen und als Ausnahme benennen, oder die Form hochkant zeigen.
9. Erledigt. **Teilen (Ciabatta):** Blech und Stücke sind nicht maßstäblich. Vorschlag: mit Punkt 7 zusammen neu zeichnen.
10. **Kneten und Backen beim Toast:** Knetmaschine und Toastform kommen unverändert aus dem Equipment (5 px pro cm, Ansicht). Du hast die Toastform so freigegeben. Zur Einheit mit Focaccia und Ciabatta würde ein Schnitt der Form mit dem Toast darin passen.
11. **Einrollen und Spannen (03, 03b):** kleiner als 6 px pro cm. Du hast entschieden, sie so zu lassen.
12. **Stockgare mit Spanne („+30–40 %“):** Der Teig ist in der Mitte der Spanne gezeichnet. Beide Enden lägen nur 1 px auseinander.
13. **Länge der Ciabatta und Größe der Focaccia-Form:** In den Rezepten stehen dafür noch Platzhalter. Gezeichnet sind 25 cm Länge und eine Form von 20 cm Breite und 4 cm Höhe.

Was fehlt:

14. **Baguette (nicht veröffentlicht):** kein Bild zum Formen, kein Bild zu den Schnitten, keine Blech-Zeichnung beim Backen. Das Blech der Ciabatta passt nicht direkt, weil das Wasser dort auf ein zweites Blech kommt.
15. **Roggenmischbrot und Focaccia:** keine Stockgare-Zeichnung, weil der Schritt kein Ziel in Prozent nennt. Das ist richtig so.
16. **Saatenbrot:** Das Wälzen in Leinsamen hat kein Bild.
17. **Focaccia:** Der Schritt „Teig in die Form geben, in die Ecken schieben“ hat kein Bild. Vorschlag: die Form von oben ohne Dellen.
18. **Weizenbrot, An einem Tag:** Die Fingerprobe hat kein Bild. Vorschlag: die Zeichnung „Delle im Schnitt“ passt fast unverändert.
19. Schritte wie Starter füttern, Mischen, Kühlschrank und Auskühlen haben kein Bild. Dort fehlt nichts.

Neu aus dem Nachtrag:

20. **Formen (Toast):** Die Reihe über der Form (drei Stücke, Streifen, Rolle) ist ein Schema ohne Maßstab. Im Maßstab der Form passt sie nicht in eine Zeile.
21. **Teilen (Ciabatta):** Bei 0,5× und 0,75× zeigt Bild 1 nur den ganzen Teig mit „nicht teilen“. Das Bild ist dort fast leer.
22. **Dellen (Focaccia):** Die Form ist 184 px hoch und füllt das Quadrat fast ganz. Oben und unten bleiben 4 px.

## Starter-Seite

| Ort | Bilder | Fehlt | Passt nicht zum Stil |
| --- | --- | --- | --- |
| „So füttere ich ihn“ | Starter füttern (4) | – | Im Stil: Glas 2 px, Starter 1 px mit Raster, ein blaues Maß. |
| Objektkarte | das Glas aus Bild 4, eigene Kopie | – | Bleibt, wie es ist (deine Vorgabe). |

## Mehl-Seite

Nachtrag 2026-12-21 (Mehl-Zeichnungen, seit M5 Variante 3 „Sieb“). Beide Zeichnungen gehören zur Familie „Zeichnung“ (`docs/SPEC.md` §12).

| Ort | Bilder | Fehlt | Passt nicht zum Stil |
| --- | --- | --- | --- |
| Kopf rechts (ab 1024 px) | Vom Korn in die Tüte, Variante 3 „Sieb“ (1): Korn im Schnitt, gemahlen, fein/grob/ungesiebt, drei Weizentüten im Regal. Breit 553 px ab 1340 px, schmal 276 px von 1024 bis 1339 px. Am Handy keine. | – | Im Stil: freier Maßstab; geschnittene Schale und Siebe 2 px, sonst 1 px, Mehl als Punkte, Schalenstücke als kurze Bögen. |
| Kapitel 01, an jedem Mehl | Die Tüte aus 03, klein neu gezeichnet (1), 56 px, auf kurzer Regallinie, ohne Namensfeld | – | Benannte Ausnahme: Statt der Schraffur im Stempel steht Tusche (leeres Korn = helles Mehl, untere Hälfte = Type 1050, ganz = Vollkorn). |

Mehlnamen in der Zeichnung behalten die Schreibweise, die sie auf der Tüte haben.

## Prüfseite

`/test/grafiken` zeigt jetzt zusätzlich: die Stockgare mit drei Zielen, „Backen in der Form (Focaccia)“, „Backen auf dem Blech (Ciabatta)“ und den Backschritt der Focaccia als Bildfolge. Grafik 05 zeigt dort das neue Bild 4 mit dem Schnitt.

Mit dem Nachtrag stehen dort auch die fünf kleinen Zeichnungen, jede mit allen ihren Bildern in einer Reihe: „Formen (Toast)“, „Stückgare (Toast)“, „Dellen (Focaccia)“, „Delle im Schnitt (Focaccia)“ und „Teilen (Ciabatta)“. Bei „Bilder am Schritt“ steht neu der Schritt „Ciabatta, Teilen“ als Bildfolge.

## BR-01 Weizenbrot


### Über Nacht

| AG | Schritt | Bilder | Fehlt | Passt nicht zum Stil |
| --- | --- | --- | --- | --- |
| 010 | Vorabend: Starter aus dem Kühlschrank nehmen und füttern | kein Bild | – | – |
| 020 | Morgens: Starter füttern, etwas mehr ansetzen als das Rezept braucht (so … | kein Bild | – | – |
| 030 | Mittags: Mehl und Wasser mischen und ruhen lassen (Autolyse) | kein Bild | – | – |
| 040 | Mittags: Starter einarbeiten und 30 min ruhen lassen | kein Bild | – | – |
| 050 | Mittags: Salz einarbeiten und 30 min ruhen lassen | kein Bild | – | – |
| 060 | Nachmittags: Stockgare mit 3–4 Runden Dehnen und Falten im Abstand von 30 min, … | Dehnen (3), Falten (Coil Folds) (4), Stockgare (1) | – | – |
| 070 | Abends: Vorformen und 20 min offen ruhen lassen | Einrollen (5), Spannen (5), Vernähen (3) | – | Einrollen: Kleiner als 6 px pro cm (so freigegeben). Spannen: Kleiner als 6 px pro cm (so freigegeben). |
| 080 | Abends: Abgedeckt in den Kühlschrank | kein Bild | – | – |
| 090 | Tag 2: Topf 50 min bei 250 °C vorheizen | Vom Gärkorb in den Topf (5), Backen (2) | – | |
| 100 | Tag 2: Mindestens 2 h auf dem Gitter auskühlen lassen | kein Bild | – | – |

### An einem Tag

| AG | Schritt | Bilder | Fehlt | Passt nicht zum Stil |
| --- | --- | --- | --- | --- |
| 010 | Morgens: Starter füttern, etwas mehr ansetzen als das Rezept braucht (so … | kein Bild | – | – |
| 020 | Mittags: Mehl und Wasser mischen und ruhen lassen (Autolyse) | kein Bild | – | – |
| 030 | Mittags: Starter einarbeiten und 30 min ruhen lassen | kein Bild | – | – |
| 040 | Mittags: Salz einarbeiten und 30 min ruhen lassen | kein Bild | – | – |
| 050 | Nachmittags: Stockgare mit 3–4 Runden Dehnen und Falten im Abstand von 30 min, … | Dehnen (3), Falten (Coil Folds) (4), Stockgare (1) | – | – |
| 060 | Abends: Vorformen und 20 min offen ruhen lassen | Einrollen (5), Spannen (5), Vernähen (3) | – | Einrollen: Kleiner als 6 px pro cm (so freigegeben). Spannen: Kleiner als 6 px pro cm (so freigegeben). |
| 070 | Abends: Stückgare im Gärkorb, bis eine Delle bei der Fingerprobe langsam … | kein Bild | Vorschlag: ein Bild zur Fingerprobe. | – |
| 080 | Abends: Topf 50 min bei 250 °C vorheizen (Start noch während der Stückgare) | kein Bild | – | – |
| 090 | Abends: Den Teig stürzen, leicht bemehlen und oben etwa 1 cm tief schräg … | Vom Gärkorb in den Topf (5), Backen (2) | – | |
| 100 | Abends: Mindestens 2 h auf dem Gitter auskühlen lassen | kein Bild | – | – |

## BR-02 Vollkornbrot


### Über Nacht

| AG | Schritt | Bilder | Fehlt | Passt nicht zum Stil |
| --- | --- | --- | --- | --- |
| 010 | Vorabend: Starter aus dem Kühlschrank nehmen und füttern | kein Bild | – | – |
| 020 | Morgens: Starter füttern, etwas mehr ansetzen als das Rezept braucht (so … | kein Bild | – | – |
| 030 | Mittags: Mehl und Wasser mischen und ruhen lassen (Autolyse) | kein Bild | – | – |
| 040 | Mittags: Starter einarbeiten und 30 min ruhen lassen | kein Bild | – | – |
| 050 | Mittags: Salz einarbeiten und 30 min ruhen lassen | kein Bild | – | – |
| 060 | Nachmittags: Stockgare mit 3 sanften Runden Dehnen und Falten im Abstand von 30 … | Dehnen (3), Falten (Coil Folds) (4), Stockgare (1) | – | – |
| 070 | Abends: Vorformen und 20 min offen ruhen lassen | Einrollen (5), Spannen (5), Vernähen (3) | – | Einrollen: Kleiner als 6 px pro cm (so freigegeben). Spannen: Kleiner als 6 px pro cm (so freigegeben). |
| 080 | Abends: Abgedeckt in den Kühlschrank | kein Bild | – | – |
| 090 | Tag 2: Topf 50 min bei 250 °C vorheizen | Vom Gärkorb in den Topf (5), Backen (2) | – | |
| 100 | Tag 2: Mindestens 2 h auf dem Gitter auskühlen lassen | kein Bild | – | – |

### An einem Tag

| AG | Schritt | Bilder | Fehlt | Passt nicht zum Stil |
| --- | --- | --- | --- | --- |
| 010 | Morgens: Starter füttern, etwas mehr ansetzen als das Rezept braucht (so … | kein Bild | – | – |
| 020 | Mittags: Mehl und Wasser mischen und ruhen lassen (Autolyse) | kein Bild | – | – |
| 030 | Mittags: Starter einarbeiten und 30 min ruhen lassen | kein Bild | – | – |
| 040 | Mittags: Salz einarbeiten und 30 min ruhen lassen | kein Bild | – | – |
| 050 | Nachmittags: Stockgare mit 3 sanften Runden Dehnen und Falten im Abstand von 30 … | Dehnen (3), Falten (Coil Folds) (4), Stockgare (1) | – | – |
| 060 | Abends: Vorformen und 20 min offen ruhen lassen | Einrollen (5), Spannen (5), Vernähen (3) | – | Einrollen: Kleiner als 6 px pro cm (so freigegeben). Spannen: Kleiner als 6 px pro cm (so freigegeben). |
| 070 | Abends: Stückgare im Gärkorb bei Raumtemperatur | kein Bild | – | – |
| 080 | Abends: Topf 50 min bei 250 °C vorheizen (Start noch während der Stückgare) | kein Bild | – | – |
| 090 | Abends: Den Teig stürzen, leicht bemehlen und oben etwa 1 cm tief schräg … | Vom Gärkorb in den Topf (5), Backen (2) | – | |
| 100 | Abends: Mindestens 2 h auf dem Gitter auskühlen lassen | kein Bild | – | – |

## BR-03 Roggenmischbrot


### Über Nacht

| AG | Schritt | Bilder | Fehlt | Passt nicht zum Stil |
| --- | --- | --- | --- | --- |
| 010 | Vorabend: Starter aus dem Kühlschrank nehmen und füttern | kein Bild | – | – |
| 020 | Morgens: Starter füttern, etwas mehr ansetzen als das Rezept braucht (so … | kein Bild | – | – |
| 030 | Mittags: Mehl und Wasser mischen und ruhen lassen (Autolyse) | kein Bild | – | – |
| 040 | Mittags: Starter einarbeiten und 30 min ruhen lassen | kein Bild | – | – |
| 050 | Mittags: Salz einarbeiten und 30 min ruhen lassen | kein Bild | – | – |
| 060 | Nachmittags: Stockgare mit 3–4 sanften Runden Dehnen und Falten im Abstand von … | Dehnen (3), Falten (Coil Folds) (4) | Keine Stockgare-Zeichnung, weil der Schritt kein Ziel in Prozent nennt. Das ist richtig so. | – |
| 070 | Abends: Vorformen und 20 min offen ruhen lassen | Einrollen (5), Spannen (5), Vernähen (3) | – | Einrollen: Kleiner als 6 px pro cm (so freigegeben). Spannen: Kleiner als 6 px pro cm (so freigegeben). |
| 080 | Abends: Abgedeckt in den Kühlschrank | kein Bild | – | – |
| 090 | Tag 2: Topf 50 min bei 250 °C vorheizen | Vom Gärkorb in den Topf (5), Backen (2) | – | |
| 100 | Tag 2: Mindestens 2 h auf dem Gitter auskühlen lassen | kein Bild | – | – |

### An einem Tag

| AG | Schritt | Bilder | Fehlt | Passt nicht zum Stil |
| --- | --- | --- | --- | --- |
| 010 | Morgens: Starter füttern, etwas mehr ansetzen als das Rezept braucht (so … | kein Bild | – | – |
| 020 | Mittags: Mehl und Wasser mischen und ruhen lassen (Autolyse) | kein Bild | – | – |
| 030 | Mittags: Starter einarbeiten und 30 min ruhen lassen | kein Bild | – | – |
| 040 | Mittags: Salz einarbeiten und 30 min ruhen lassen | kein Bild | – | – |
| 050 | Nachmittags: Stockgare mit 3–4 sanften Runden Dehnen und Falten im Abstand von … | Dehnen (3), Falten (Coil Folds) (4) | Keine Stockgare-Zeichnung, weil der Schritt kein Ziel in Prozent nennt. Das ist richtig so. | – |
| 060 | Abends: Vorformen und 20 min offen ruhen lassen | Einrollen (5), Spannen (5), Vernähen (3) | – | Einrollen: Kleiner als 6 px pro cm (so freigegeben). Spannen: Kleiner als 6 px pro cm (so freigegeben). |
| 070 | Abends: Stückgare im Gärkorb bei Raumtemperatur | kein Bild | – | – |
| 080 | Abends: Topf 50 min bei 250 °C vorheizen (Start noch während der Stückgare) | kein Bild | – | – |
| 090 | Abends: Den Teig stürzen, leicht bemehlen und oben etwa 1 cm tief schräg … | Vom Gärkorb in den Topf (5), Backen (2) | – | |
| 100 | Abends: Mindestens 2 h auf dem Gitter auskühlen lassen | kein Bild | – | – |

## BR-04 Saatenbrot


### Über Nacht

| AG | Schritt | Bilder | Fehlt | Passt nicht zum Stil |
| --- | --- | --- | --- | --- |
| 010 | Vorabend: Starter aus dem Kühlschrank nehmen und füttern | kein Bild | – | – |
| 020 | Vorabend: 30 g Leinsamen mit 60 g kochendem Wasser übergießen und quellen … | kein Bild | – | – |
| 030 | Morgens: Starter füttern, etwas mehr ansetzen als das Rezept braucht (so … | kein Bild | – | – |
| 040 | Mittags: Mehl und Wasser mischen und ruhen lassen (Autolyse) | kein Bild | – | – |
| 050 | Mittags: Starter einarbeiten und 30 min ruhen lassen | kein Bild | – | – |
| 060 | Mittags: Salz, das abgekühlte Quellstück und 20 g Hanfsamen einarbeiten und … | kein Bild | – | – |
| 070 | Nachmittags: Stockgare mit 3–4 Runden Dehnen und Falten im Abstand von 30 min, … | Dehnen (3), Falten (Coil Folds) (4), Stockgare (1) | – | – |
| 080 | Abends: Vorformen und 20 min offen ruhen lassen | Einrollen (5), Spannen (5) | – | Einrollen: Kleiner als 6 px pro cm (so freigegeben). Spannen: Kleiner als 6 px pro cm (so freigegeben). |
| 090 | Abends: Den geformten Teigling oben kurz anfeuchten, in eine Schüssel mit … | Vernähen (3) | Das Wälzen in Leinsamen hat kein Bild. | |
| 100 | Abends: Abgedeckt in den Kühlschrank | kein Bild | – | – |
| 110 | Tag 2: Topf 50 min bei 250 °C vorheizen | Vom Gärkorb in den Topf (5), Backen (2) | – | |
| 120 | Tag 2: Mindestens 2 h auf dem Gitter auskühlen lassen | kein Bild | – | – |

### An einem Tag

| AG | Schritt | Bilder | Fehlt | Passt nicht zum Stil |
| --- | --- | --- | --- | --- |
| 010 | Morgens: Starter füttern, etwas mehr ansetzen als das Rezept braucht (so … | kein Bild | – | – |
| 020 | Morgens: 30 g Leinsamen mit 60 g kochendem Wasser übergießen und quellen … | kein Bild | – | – |
| 030 | Mittags: Mehl und Wasser mischen und ruhen lassen (Autolyse) | kein Bild | – | – |
| 040 | Mittags: Starter einarbeiten und 30 min ruhen lassen | kein Bild | – | – |
| 050 | Mittags: Salz, das abgekühlte Quellstück und 20 g Hanfsamen einarbeiten und … | kein Bild | – | – |
| 060 | Nachmittags: Stockgare mit 3–4 Runden Dehnen und Falten im Abstand von 30 min, … | Dehnen (3), Falten (Coil Folds) (4), Stockgare (1) | – | – |
| 070 | Abends: Vorformen und 20 min offen ruhen lassen | Einrollen (5), Spannen (5) | – | Einrollen: Kleiner als 6 px pro cm (so freigegeben). Spannen: Kleiner als 6 px pro cm (so freigegeben). |
| 080 | Abends: Den geformten Teigling oben kurz anfeuchten, in eine Schüssel mit … | Vernähen (3) | Das Wälzen in Leinsamen hat kein Bild. | |
| 090 | Abends: Stückgare im Gärkorb bei Raumtemperatur | kein Bild | – | – |
| 100 | Abends: Topf 50 min bei 250 °C vorheizen (Start noch während der Stückgare) | kein Bild | – | – |
| 110 | Abends: Den Teig stürzen, leicht bemehlen und oben etwa 1 cm tief schräg … | Vom Gärkorb in den Topf (5), Backen (2) | – | |
| 120 | Abends: Mindestens 2 h auf dem Gitter auskühlen lassen | kein Bild | – | – |

## BR-05 Sauerteig-Toast


### Über Nacht

| AG | Schritt | Bilder | Fehlt | Passt nicht zum Stil |
| --- | --- | --- | --- | --- |
| 010 | Vorabend: Starter aus dem Kühlschrank nehmen und füttern | kein Bild | – | – |
| 020 | Morgens: Starter füttern, etwas mehr ansetzen als das Rezept braucht (so … | kein Bild | – | – |
| 030 | Morgens: 25 g Mehl und 125 g Haferdrink unter Rühren erhitzen, bis eine … | kein Bild | – | – |
| 040 | Morgens: Das Kochstück mit Mehl, Haferdrink, Starter und Zucker mischen und … | kein Bild | – | – |
| 050 | Morgens: Salz zugeben und 10 min kneten | Kneten (1) | – | Kneten: Equipment-Maßstab (5 px pro cm). Keine Unterschrift. |
| 060 | Mittags: Stockgare warm, bis der Teig etwa +50 % Volumen hat | Dehnen (3), Stockgare (1) | – | – |
| 070 | Nachmittags: Den Teig in 3 gleich schwere Stücke teilen, rund formen und 15 min … | Formen (1) | – | Formen: Die Reihe über der Form ist ein Schema ohne Maßstab. |
| 080 | Nachmittags: Die Form abdecken und direkt in den Kühlschrank stellen | kein Bild | – | – |
| 090 | Tag 2: Morgens 1–2 h bei Raumtemperatur stehen lassen | Stückgare (1) | – | – |
| 100 | Tag 2: Den Ofen auf 200 °C vorheizen | Backen (1) | – | Backen: Toastform aus dem Equipment (5 px pro cm, Ansicht statt Schnitt, kein Teig). |
| 110 | Tag 2: Sofort aus der Form stürzen und 2 h auskühlen lassen | kein Bild | – | – |

### An einem Tag

| AG | Schritt | Bilder | Fehlt | Passt nicht zum Stil |
| --- | --- | --- | --- | --- |
| 010 | Morgens: Starter füttern, etwas mehr ansetzen als das Rezept braucht (so … | kein Bild | – | – |
| 020 | Morgens: 25 g Mehl und 125 g Haferdrink unter Rühren erhitzen, bis eine … | kein Bild | – | – |
| 030 | Morgens: Das Kochstück mit Mehl, Haferdrink, Starter und Zucker mischen und … | kein Bild | – | – |
| 040 | Morgens: Salz zugeben und 10 min kneten | Kneten (1) | – | Kneten: Equipment-Maßstab (5 px pro cm). Keine Unterschrift. |
| 050 | Mittags: Stockgare warm, bis der Teig etwa +50 % Volumen hat | Dehnen (3), Stockgare (1) | – | – |
| 060 | Nachmittags: Den Teig in 3 gleich schwere Stücke teilen, rund formen und 15 min … | Formen (1) | – | Formen: Die Reihe über der Form ist ein Schema ohne Maßstab. |
| 070 | Nachmittags: Stückgare in der Form | Stückgare (1) | – | – |
| 080 | Abends: Den Ofen auf 200 °C vorheizen | Backen (1) | – | Backen: Toastform aus dem Equipment (5 px pro cm, Ansicht statt Schnitt, kein Teig). |
| 090 | Abends: Sofort aus der Form stürzen und 2 h auskühlen lassen | kein Bild | – | – |

## BR-06 Focaccia


### Über Nacht

| AG | Schritt | Bilder | Fehlt | Passt nicht zum Stil |
| --- | --- | --- | --- | --- |
| 010 | Vorabend: Starter aus dem Kühlschrank nehmen und füttern | kein Bild | – | – |
| 020 | Morgens: Starter füttern, etwas mehr ansetzen als das Rezept braucht (so … | kein Bild | – | – |
| 030 | Mittags: Mehl, Wasser und Starter mischen | kein Bild | – | – |
| 040 | Mittags: Stockgare mit 3–4 Runden Dehnen und Falten im Abstand von 30 min | Dehnen (3), Falten (Coil Folds) (4) | Keine Stockgare-Zeichnung, weil der Schritt kein Ziel in Prozent nennt. Das ist richtig so. | – |
| 050 | Nachmittags: Die Form mit Backpapier auslegen und reichlich Olivenöl hineingeben | kein Bild | Vorschlag: der Teig in der Form von oben, ohne Dellen. | – |
| 060 | Tag 2: Den Teig bei Raumtemperatur stehen lassen, bis er weich und blasig ist | kein Bild | Vorschlag: der Teig in der Form von oben, ohne Dellen. | – |
| 070 | Tag 2: Den Ofen auf 220 °C vorheizen | Dellen (1), Delle im Schnitt (2), Backen (1) | – | Delle im Schnitt: Einzelheit mit 12 px pro cm. Backen: Die Zeile „22–25 min, unterste schiene“ läuft im Streifen über zwei Zeilen. |
| 080 | Tag 2: Sofort aus der Form nehmen und 15–20 min auskühlen lassen | kein Bild | – | – |

### An einem Tag

| AG | Schritt | Bilder | Fehlt | Passt nicht zum Stil |
| --- | --- | --- | --- | --- |
| 010 | Morgens: Starter füttern, etwas mehr ansetzen als das Rezept braucht (so … | kein Bild | – | – |
| 020 | Mittags: Mehl, Wasser und Starter mischen | kein Bild | – | – |
| 030 | Nachmittags: Stockgare mit 3–4 Runden Dehnen und Falten im Abstand von 30 min | Dehnen (3), Falten (Coil Folds) (4) | Keine Stockgare-Zeichnung, weil der Schritt kein Ziel in Prozent nennt. Das ist richtig so. | – |
| 040 | Abends: Die Form mit Backpapier auslegen und reichlich Olivenöl hineingeben | kein Bild | Vorschlag: der Teig in der Form von oben, ohne Dellen. | – |
| 050 | Abends: Den Ofen auf 220 °C vorheizen | Dellen (1), Delle im Schnitt (2), Backen (1) | – | Delle im Schnitt: Einzelheit mit 12 px pro cm. Backen: Die Zeile „22–25 min, unterste schiene“ läuft im Streifen über zwei Zeilen. |
| 060 | Abends: Sofort aus der Form nehmen und 15–20 min auskühlen lassen | kein Bild | – | – |

## BR-07 Ciabatta


### Über Nacht

| AG | Schritt | Bilder | Fehlt | Passt nicht zum Stil |
| --- | --- | --- | --- | --- |
| 010 | Vorabend: Starter aus dem Kühlschrank nehmen und füttern | kein Bild | – | – |
| 020 | Morgens: Starter füttern, etwas mehr ansetzen als das Rezept braucht (so … | kein Bild | – | – |
| 030 | Morgens: Mehl mit 370 g Wasser mischen und ruhen lassen (Autolyse) | kein Bild | – | – |
| 040 | Morgens: Starter einarbeiten und 30 min ruhen lassen | kein Bild | – | – |
| 050 | Morgens: Salz mit den restlichen 30 g Wasser einarbeiten und 30 min ruhen … | kein Bild | – | – |
| 060 | Mittags: 4–5 Runden Dehnen und Falten im Abstand von 30 min, mit nassen Händen | Dehnen (3), Falten (Coil Folds) (4), Stockgare (1) | – | – |
| 070 | Mittags: Den Teig in eine geölte Dose geben und in den Kühlschrank stellen | kein Bild | – | – |
| 080 | Tag 2: Den Teig 1–2 h bei Raumtemperatur akklimatisieren lassen | kein Bild | – | – |
| 090 | Tag 2: Den Teig auf eine stark bemehlte Fläche kippen und nicht entgasen | Teilen (2) | – | Teilen: Übersicht mit 3 px pro cm. |
| 100 | Tag 2: Den Ofen mit Blech und einer Schale Wasser auf 240 °C vorheizen, … | Backen (2) | – | – |
| 110 | Tag 2: 30–40 min auskühlen lassen | kein Bild | – | – |

### An einem Tag

| AG | Schritt | Bilder | Fehlt | Passt nicht zum Stil |
| --- | --- | --- | --- | --- |
| 010 | Morgens: Starter füttern, etwas mehr ansetzen als das Rezept braucht (so … | kein Bild | – | – |
| 020 | Morgens: Mehl mit 370 g Wasser mischen und ruhen lassen (Autolyse) | kein Bild | – | – |
| 030 | Morgens: Starter einarbeiten und 30 min ruhen lassen | kein Bild | – | – |
| 040 | Morgens: Salz mit den restlichen 30 g Wasser einarbeiten und 30 min ruhen … | kein Bild | – | – |
| 050 | Mittags: Stockgare mit 4–5 Runden Dehnen und Falten im Abstand von 30 min, … | Dehnen (3), Falten (Coil Folds) (4), Stockgare (1) | – | – |
| 060 | Nachmittags: Den Teig auf eine stark bemehlte Fläche kippen und nicht entgasen | Teilen (2) | – | Teilen: Übersicht mit 3 px pro cm. |
| 070 | Nachmittags: Den Ofen mit Blech und einer Schale Wasser auf 240 °C vorheizen, … | Backen (2) | – | – |
| 080 | Nachmittags: 30–40 min auskühlen lassen | kein Bild | – | – |

## BR-08 Baguette (nicht veröffentlicht)


### Über Nacht

| AG | Schritt | Bilder | Fehlt | Passt nicht zum Stil |
| --- | --- | --- | --- | --- |
| 010 | Vorabend: Starter aus dem Kühlschrank nehmen und füttern | kein Bild | – | – |
| 020 | Morgens: Starter füttern, etwas mehr ansetzen als das Rezept braucht (so … | kein Bild | – | – |
| 030 | Morgens: Mehl mit 320 g Wasser mischen und ruhen lassen (Autolyse) | kein Bild | – | – |
| 040 | Morgens: Starter einarbeiten und 30 min ruhen lassen | kein Bild | – | – |
| 050 | Morgens: Salz mit den restlichen 20 g Wasser einarbeiten und 30 min ruhen … | kein Bild | – | – |
| 060 | Mittags: 3 Runden Dehnen und Falten im Abstand von 30 min | Dehnen (3), Falten (Coil Folds) (4), Stockgare (1) | – | – |
| 070 | Mittags: Den Teig in einer Dose in den Kühlschrank stellen | kein Bild | – | – |
| 080 | Tag 2: Den kalten Teig in 3 Stücke teilen, locker zu Rechtecken vorformen … | kein Bild | Das Formen der Baguettes hat kein Bild. | – |
| 090 | Tag 2: Jedes Stück zu einem Rechteck von etwa 20 cm flach drücken | kein Bild | Das Formen der Baguettes hat kein Bild. | – |
| 100 | Tag 2: Die Baguettes auf Backpapier rollen und mit 3–4 Schnitten fast … | kein Bild | Die Schnitte der Baguettes haben kein Bild. | – |
| 110 | Tag 2: Den Ofen mit einem Blech und einem leeren Blech am Boden auf 250 … | Backen (2) | Keine Blech-Zeichnung, nur Temperatur und Zeit. | – |
| 120 | Tag 2: 20 min auskühlen lassen | kein Bild | – | – |

### An einem Tag

| AG | Schritt | Bilder | Fehlt | Passt nicht zum Stil |
| --- | --- | --- | --- | --- |
| 010 | Morgens: Starter füttern, etwas mehr ansetzen als das Rezept braucht (so … | kein Bild | – | – |
| 020 | Morgens: Mehl mit 320 g Wasser mischen und ruhen lassen (Autolyse) | kein Bild | – | – |
| 030 | Morgens: Starter einarbeiten und 30 min ruhen lassen | kein Bild | – | – |
| 040 | Morgens: Salz mit den restlichen 20 g Wasser einarbeiten und 30 min ruhen … | kein Bild | – | – |
| 050 | Mittags: Stockgare warm mit 3 Runden Dehnen und Falten im Abstand von 30 … | Dehnen (3), Falten (Coil Folds) (4), Stockgare (1) | – | – |
| 060 | Nachmittags: Den Teig in 3 Stücke teilen, locker zu Rechtecken vorformen und 20 … | kein Bild | Das Formen der Baguettes hat kein Bild. | – |
| 070 | Nachmittags: Jedes Stück zu einem Rechteck von etwa 20 cm flach drücken | kein Bild | Das Formen der Baguettes hat kein Bild. | – |
| 080 | Nachmittags: Die Baguettes auf Backpapier rollen und mit 3–4 Schnitten fast … | kein Bild | Die Schnitte der Baguettes haben kein Bild. | – |
| 090 | Nachmittags: Den Ofen mit einem Blech und einem leeren Blech am Boden auf 250 … | Backen (2) | Keine Blech-Zeichnung, nur Temperatur und Zeit. | – |
| 100 | Nachmittags: 20 min auskühlen lassen | kein Bild | – | – |
