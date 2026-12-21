# Mehl-Seite: überarbeitete Varianten

Agent MV, Stand 2026-12-21. Nur Entwürfe als Bilder. Auf der Seite ist nichts geändert.

## Oberste Leitlinie

Wortlaut von Valentin (2026-12-19). Gilt vor allem anderen.

> Was pH4 ist:
>
> - ein persönliches Notizbuch und eine Rezeptsammlung meiner eigenen, erprobten Sauerteig-Rezepte
> - optisch, stilistisch und ästhetisch verbindet es den Stil technischer Zeichnungen und eine brutalistische, minimalistische, moderne Ästhetik mit der traditionellen Handwerkskunst des Sauerteigbackens
>
> Ästhetik ist das wichtigste Wort. Nicht nur im Stil technischer Zeichnungen bleiben (das auch), sondern immer die Ästhetik der Seite im Blick haben: Brutalismus, Minimalismus, Inspiration aus Architektur, Mode und Kunst. Und im Kontrast dazu das Thema, die traditionelle Backkunst des Sauerteigs, in diese neue Ästhetik und technische Bildsprache übersetzen.

## Auftrag

Valentins Kritik an der Mehl-Seite, vier offene Punkte:

- **a) Tüten in 01:** die Tüten aus 03 nehmen, verkleinert, als kleine Grafik. Nicht in Textgröße.
- **b) Korn-Grafik im Kopf:** der Querschnitt bleibt. Neu ist, wie gezeigt wird, was in welches Mehl kommt. Keine Klammern, keine Mehlnamen in der Zeichnung. Die Aleuronschicht fällt weg oder zählt wie beim Bäcker zur Schale.
- **c) Kapitel-Hinweise 01 02 03:** anders, vielleicht größer.
- **d) Handnotizen:** neben die Überschriften.

## Wie die Bilder entstanden sind

- Gebaut ist der Stand `HEAD` (Commit `96dd650`) in einer eigenen Kopie.
- Die Varianten sind Montagen auf der echten gebauten Seite, mit den echten Schriften.
- Aufnahmen bei 1512 und 390 px Breite, Gerätefaktor 2.
- Alle Bilder liegen in `.shots/mehl-varianten/` (nicht im Repo).

## Was in allen drei Varianten gleich ist

Das sind Valentins direkte Aufträge. Agent M4 baut sie gerade ein. Die Bilder zeigen sie schon.

- Luna e Terra „Weizenmehl“ ist raus.
- Die Handnotizen stehen neben den Überschriften (Punkt d).
  - Bei 1512: rechts neben der Überschrift, der Pfeil zeigt auf sie.
  - Am Handy: rechts neben der Nummer, der Pfeil zeigt nach unten auf die Überschrift.
- „aus diesen mehlen backe ich meine brote“ statt „mische“.
- Die Links zu Rezepte und Starter am Ende sind raus.
- Am Handy läuft kein Mehlname mehr in die Punktlinie. Neben der Tüte steht der Name in einer Zeile und das Eiweiß in der Zeile darunter. Die Punktlinie entfällt dort.

Gleich ist auch die Tüte selbst:

- Es ist die Tüte aus 03: Giebel, gefalzte Naht, Stempel mit Korn, Mehlhaufen davor.
- Für die kleine Größe ist sie neu gezeichnet, nicht nur verkleinert. Die Naht hat weniger Striche. Der Mehlhaufen hat weniger Punkte. Im Stempel ersetzt Tinte die Schraffur.
- Das Namensfeld fehlt. Der Name steht daneben oder darunter.
- Der Stempel sagt weiter, wie viel vom Korn im Mehl ist: leer, halb, ganz.

Im Korn gibt es nur noch drei Teile, so wie der Bäcker sie sieht: Mehlkörper, Schale, Keimling. Die Vergrößerung der Kornwand mit der Aleuronschicht ist weg.

## Variante 1: Reihe

**Idee:** Drei Körner im Schnitt stehen nebeneinander. Unter jedem Korn steht seine Tüte. Was im Mehl ist, ist durchgezogen. Was ausgesiebt wird, ist gestrichelt.

- **a) Tüten in 01:** 36 px breit, links neben jedem Mehl. Das ist die kleinste der drei Größen.
- **b) Korn-Grafik:**
  - Helles Mehl: nur der Mehlkörper ist durchgezogen. Schale und Keimling sind gestrichelt.
  - 1050: die untere Hälfte der Schale ist durchgezogen, wie im Stempel der Tüte.
  - Vollkorn: alles ist durchgezogen.
  - Ein Pfeil führt von jedem Korn zu seiner Tüte. Die drei Tüten stehen auf einer Linie, wie im Regal von 03.
  - Die Mehlnamen stehen unter den Tüten, nicht in der Zeichnung.
  - Am Handy steht die Reihe unter der Einleitung, ohne die Wörter an den Körnern.
- **c) Kapitel-Hinweise:** ein Schriftfeld mit drei Zellen. Oben eine dicke Linie, zwischen den Zellen dünne Linien. Nummer in Schablonenschrift 40 px, darunter der Titel in der Überschrift-Schrift. Am Handy drei Zeilen untereinander.
- **d) Handnotizen:** wie oben.

**Aufwand:** klein bis mittel. Das Korn gibt es schon. Neu sind die drei Zustände, die kleine Tüte und das Schriftfeld. Etwa ein halber Tag.

**Bilder:**

- `.shots/mehl-varianten/v1-reihe-1512-seite.png`
- `.shots/mehl-varianten/v1-reihe-1512-kopf.png`
- `.shots/mehl-varianten/v1-reihe-1512-kapitel.png`
- `.shots/mehl-varianten/v1-reihe-1512-01.png`
- `.shots/mehl-varianten/v1-reihe-1512-01-nah.png`
- `.shots/mehl-varianten/v1-reihe-390-seite.png`
- `.shots/mehl-varianten/v1-reihe-390-kopf.png`
- `.shots/mehl-varianten/v1-reihe-390-kapitel.png`
- `.shots/mehl-varianten/v1-reihe-390-01.png`
- `.shots/mehl-varianten/v1-reihe-390-01-nah.png`

## Variante 2: Stückliste

**Idee:** Das Korn ist eine Explosionszeichnung mit drei Positionsnummern. Daneben steht eine Stückliste: pro Tüte eine Zeile, pro Teil ein Kästchen.

- **a) Tüten in 01:** 48 px breit, links neben jedem Mehl.
- **b) Korn-Grafik:**
  - Die Schale ist in zwei Hälften nach außen gezogen. Der Keimling ist an einer Strichpunktlinie herausgezogen. Sein Platz im Korn bleibt gestrichelt.
  - Drei Nummern im Kreis: 1 Mehlkörper, 2 Schale, 3 Keimling.
  - Die Liste daneben: volles Kästchen heißt „ist drin“, halbes „zum Teil“, leeres „nicht drin“.
  - Jede Zeile beginnt mit der kleinen Tüte und dem Mehlnamen.
  - Am Handy fehlt die Grafik, wie heute.
- **c) Kapitel-Hinweise:** ein Inhaltsverzeichnis. Drei Zeilen untereinander, Nummer und Titel in 28 px, Punktlinie, Pfeil nach unten.
- **d) Handnotizen:** wie oben.

**Aufwand:** mittel. Die Explosionszeichnung ist neu zu bauen. Die Liste ist einfaches HTML. Etwa ein Tag.

**Bilder:**

- `.shots/mehl-varianten/v2-stueckliste-1512-seite.png`
- `.shots/mehl-varianten/v2-stueckliste-1512-kopf.png`
- `.shots/mehl-varianten/v2-stueckliste-1512-kapitel.png`
- `.shots/mehl-varianten/v2-stueckliste-1512-01.png`
- `.shots/mehl-varianten/v2-stueckliste-1512-01-nah.png`
- `.shots/mehl-varianten/v2-stueckliste-390-seite.png`
- `.shots/mehl-varianten/v2-stueckliste-390-kopf.png`
- `.shots/mehl-varianten/v2-stueckliste-390-kapitel.png`
- `.shots/mehl-varianten/v2-stueckliste-390-01.png`
- `.shots/mehl-varianten/v2-stueckliste-390-01-nah.png`

## Variante 3: Sieb

**Idee:** Die Grafik zeigt den Weg vom Korn in die Tüte. Das Korn wird gemahlen und dann fein gesiebt, grob gesiebt oder gar nicht gesiebt. Was durchfällt, landet in der Tüte.

- **a) Tüten in 01:** 56 px breit, links neben jedem Mehl. Jede Tüte steht auf einer kurzen Linie, wie im Regal von 03. Das ist die größte der drei Größen.
- **b) Korn-Grafik:**
  - Links das ganze Korn im Schnitt mit drei Wörtern.
  - Eine Linie führt nach rechts zu drei Spalten.
  - Feines Sieb: Schale und Keimling bleiben oben liegen. Nur Mehl fällt durch.
  - Grobes Sieb: ein Teil der Schale fällt mit durch.
  - Kein Sieb: alles fällt in die Tüte.
  - Die Schalenstücke sind kurze Bögen im dicken Strich der Schale. Das Mehl sind Punkte.
  - Unter jeder Spalte steht die Tüte auf einer Linie, darunter der Mehlname.
  - Am Handy stehen nur die drei Spalten unter der Einleitung, ohne das Korn.
- **c) Kapitel-Hinweise:** drei schwarze Felder mit heller Schrift. Nummer in Schablonenschrift 36 px, darunter der Titel in der Schreibmaschinenschrift. Am Handy drei schwarze Balken untereinander.
- **d) Handnotizen:** wie oben.

**Aufwand:** mittel bis groß. Siebe, Schalenstücke und fallendes Mehl sind neu zu zeichnen und sauber zu setzen. Etwa ein bis anderthalb Tage.

**Bilder:**

- `.shots/mehl-varianten/v3-sieb-1512-seite.png`
- `.shots/mehl-varianten/v3-sieb-1512-kopf.png`
- `.shots/mehl-varianten/v3-sieb-1512-kapitel.png`
- `.shots/mehl-varianten/v3-sieb-1512-01.png`
- `.shots/mehl-varianten/v3-sieb-1512-01-nah.png`
- `.shots/mehl-varianten/v3-sieb-390-seite.png`
- `.shots/mehl-varianten/v3-sieb-390-kopf.png`
- `.shots/mehl-varianten/v3-sieb-390-kapitel.png`
- `.shots/mehl-varianten/v3-sieb-390-01.png`
- `.shots/mehl-varianten/v3-sieb-390-01-nah.png`

## Neue Wörter

Alle neuen Wörter sind Entwürfe.

- Variante 1: „ausgesiebt“.
- Variante 3: „gemahlen“, „fein gesiebt“, „grob gesiebt“, „ungesiebt“.
- Alle Varianten: „mehlkörper“, „schale“, „keimling“ (schon heute Entwürfe).

## Empfehlung

Die Teile lassen sich mischen. Ich würde so kombinieren:

- **b) Korn-Grafik: Variante 3, das Sieb.**
  - Sie erklärt als einzige, warum die Mehle verschieden sind. Die anderen zeigen nur das Ergebnis.
  - Sie zeigt Handwerk in technischer Bildsprache. Das ist genau die Leitlinie.
  - Sie passt zum Mehlhaufen vor der Tüte in 03. Dort sind die Schalenstücke schon zu sehen.
  - Variante 1 ist die ruhigste und am schnellsten zu lesen. Sie ist meine zweite Wahl.
  - Variante 2 ist die strengste. Sie verlangt aber, dass man Nummern nachschlägt. Für den Kopf ist das zu viel Arbeit.
- **a) Tüten in 01: 48 px, wie in Variante 2.**
  - 36 px wirkt noch wie ein Symbol. 56 px macht kurze Zeilen am Handy sehr luftig.
  - Die kurze Linie unter der Tüte aus Variante 3 würde ich dazunehmen.
- **c) Kapitel-Hinweise: das Schriftfeld aus Variante 1.**
  - Es ist größer als heute und bleibt Teil der Zeichnungssprache.
  - Die schwarzen Felder aus Variante 3 sind stärker. Neben der Sieb-Grafik wird der Kopf damit aber zu laut.

## Offene Fragen

1. Soll die Korn-Grafik auch am Handy stehen? Heute fehlt sie dort. Variante 1 und 3 zeigen sie, Variante 2 nicht.
2. Die Grafiken sind breiter als die heutige (bis etwa 580 px statt 284 px). Bei 1512 passt das. Für 1024 bis 1280 braucht es eine schmalere Fassung oder die Grafik rückt unter den Text. Das ist nicht gezeichnet.
3. Stimmt das Bild fachlich für dich? 1050 ist hier „grob gesiebt“ und ohne Keimling. Das ist ein Schema, kein Maß.
4. Im Kopf stehen nur die drei Weizen-Tüten. Dinkel und Roggen kommen erst in 01 und 03 vor. Ist das in Ordnung?
5. Soll die Tüte in 01 ihr Namensfeld behalten? Ich habe es weggelassen, weil der Name daneben steht.
