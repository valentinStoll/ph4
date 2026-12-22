# Laib, zweite Fassung: Plan für einen echteren Riss

Agent L2, Stand 2026-12-21. Erst der Plan, dann die Umsetzung.

## Oberste Leitlinie

Wortlaut von Valentin (2026-12-19). Gilt vor allem anderen.

> Was pH4 ist:
>
> - ein persönliches Notizbuch und eine Rezeptsammlung meiner eigenen, erprobten Sauerteig-Rezepte
> - optisch, stilistisch und ästhetisch verbindet es den Stil technischer Zeichnungen und eine brutalistische, minimalistische, moderne Ästhetik mit der traditionellen Handwerkskunst des Sauerteigbackens
>
> Ästhetik ist das wichtigste Wort. Nicht nur im Stil technischer Zeichnungen bleiben (das auch), sondern immer die Ästhetik der Seite im Blick haben: Brutalismus, Minimalismus, Inspiration aus Architektur, Mode und Kunst. Und im Kontrast dazu das Thema, die traditionelle Backkunst des Sauerteigs, in diese neue Ästhetik und technische Bildsprache übersetzen.

## Auftrag

Valentin, wörtlich (2026-12-21; ein umgangssprachliches Wort geglättet):

> Rissfläche: wie sie aussieht ist gut, nur die Größe nicht.
> Feedback: sieht sehr gut aus. Aber schau dir meine Laib-Bilder an, der reißt ganz anders auf. Erstmal ist der Schnitt ein bisschen länger. Sobald das Brot aufgeht, geht der Schnitt bzw. dann Riss erst mal in die Breite, erst dann klappt sich das Ohr hoch und wird "braun", also in dem Fall dunkel.
> Überdenk das Ganze mit Fable nochmal, mach einen Plan, wie man das noch realistischer darstellen kann, aber im gleichen Punkte-Stil wie jetzt. Dann auch direkt umsetzen.

Fest bleibt: Canvas, 7 Sekunden, einmal, Antippen backt neu, reduzierte Bewegung zeigt das fertige Bild.

## Was die Fotos zeigen

Angesehen, nicht bearbeitet und nicht kopiert: `src/assets/photos/`.

| Foto | Schnittlänge | Breite der Rissfläche | Ohr | Dunkelste Stelle |
| --- | --- | --- | --- | --- |
| `weizenbrot.jpg` (von vorn, flach) | fast von Ende zu Ende, etwa 85–90 % der Laiblänge | sehr breit: vom Ohr bis zur bemehlten Kante etwa die halbe sichtbare Oberseite | steht 2–3 cm hoch, wie ein aufgeklappter Deckel; man sieht seine gerissene Unterseite | der schmale, ausgefranste Rand des Ohrs ist fast schwarz; die Unterseite ist mittelbraun |
| `weissbrot.jpg` (schräg von oben) | etwa 85 % der Länge, leicht gebogen, läuft an beiden Enden bis an die Mehlringe | etwa ein Drittel der Oberseite, 6–7 cm; unten eine scharfe, gebogene Kante zur bemehlten Haut | flacher, 1 cm, liegt als dunkles Band über dem Riss | Band direkt unter der Ohrkante und die Kante selbst |
| `mischbrot.jpg` (schräg von oben) | etwa 80 % der Länge, fast gerade | etwa ein Drittel bis 40 % der Oberseite | niedrig, 0,5–1 cm, klar abgesetzte Kante | schmales dunkles Band unter der Ohrkante |
| `oval.jpg` (von vorn, flach) | fast die ganze Länge | breit, etwa ein Drittel der sichtbaren Höhe | bemehlter Deckel, dessen Kante übersteht | die Fuge unter der Kante, fast schwarz |
| `rund.jpg` (von oben) | langer Bogenschnitt über etwa drei Viertel des Umfangs der Kappe, dazu drei kurze Zierschnitte | 5–6 cm | Kante steht hoch und ist verkohlt | die Ohrkante, ein schwarzes, unregelmäßiges Band |
| `dinkeltoast.jpg` | kein Schnitt, kein Ohr (Kastenbrot) | – | – | – |

Gemeinsam bei allen geschnittenen Laiben:

- Der Schnitt läuft über fast die ganze Länge.
- Die Rissfläche ist groß, etwa ein Drittel der Oberseite. Sie hat die Form eines D: oben die fast gerade Ohrkante, unten ein Bogen.
- Auf der Rissfläche liegt kein Mehl. Die Mehlringe brechen an ihr ab und laufen darunter weiter.
- Dunkel ist nicht die Rissfläche, sondern das Ohr: zuerst seine Kante, dann das Band darunter.

## Was heute nicht stimmt

- Der Schnitt ist zu kurz: 17,6 von 25 cm, also 70 %.
- Die Rissfläche ist zu schmal: höchstens 3,1 cm, eine dünne Linse statt eines Drittels der Oberseite.
- Die Reihenfolge stimmt nicht: Das Ohr hebt sich schon, während der Riss noch aufgeht (Riss 1,0–5,3 s, Ohr ab 2,5 s).
- Das Ohr ist vom ersten Moment an schwarz. Es bräunt nicht.
- Die Haut gibt nur nach unten nach. Auf den Fotos sitzt die Ohrkante hinter dem Scheitel, die Kappe weicht also auch zurück.

## Neuer Ablauf über 7 Sekunden

Vor dem Start liegt der Teigling wie bisher 0,5 s still.

| Zeit | Was passiert |
| --- | --- |
| 0,0–0,4 s | a. Der Teigling mit dem längeren Schnitt: eine feine Linie über etwa 85 % der Länge, leicht gebogen. |
| 0,4–4,8 s | Der Laib geht auf, am schnellsten bis etwa 2,5 s, viel mehr in die Höhe als in die Breite (wie bisher). |
| 0,7–4,0 s | b. Der Schnitt geht in die Breite. Er öffnet sich in der Mitte zuerst, die Enden folgen. Die Haut unter dem Schnitt rutscht nach vorn, die Kappe weicht etwas zurück. Die Ränder bleiben dabei flach. Bei 3 s ist die Rissfläche fast in voller Größe da. |
| 3,5–5,5 s | c. Erst jetzt klappt das Ohr hoch: Die Kante der Kappe hebt sich, darunter zeigt sich ihre Schnittfläche, noch hell wie die Rissfläche. |
| 4,4–6,6 s | d. Das Ohr wird dunkel. Die Punkte verdichten sich zuerst an der Kante, dann auf dem Band darunter, zuletzt in der Fuge unter dem Ohr. |
| 4,9–7,0 s | e. Der Laib setzt sich ganz leicht (etwa 2 % der Höhe) und steht. |

## Die Rissfläche: gleicher Charakter, richtige Größe

- Sie bleibt heller als die Kruste und behält die feinen, unterbrochenen Linien längs des Schnitts.
- Sie wird an der breitesten Stelle gut 5 cm breit statt 3,1 cm, also etwa ein Drittel der Oberseite.
- Der Abstand der Linien bleibt etwa gleich. Es werden deshalb mehr Linien, nicht dickere.
- Die Form wird ein D: oben die fast gerade Ohrkante, unten ein Bogen mit der festen, leicht gebrochenen Abrisskante von heute.
- Die Mehlringe bleiben auf der Haut. Sie brechen an der Rissfläche ab und laufen darunter verschoben weiter, wie auf den Fotos.

## Dunkel werden im Punkte-Stil

- Es gibt nur Punkte einer Größe und einer Farbe. Dunkler heißt: mehr Punkte auf gleicher Fläche.
- Jeder Punkt hat einen Zeitpunkt, ab dem er gezeichnet wird. Für das Ohr liegen diese Zeitpunkte in Schritt d, gestaffelt: Kante zuerst, Band danach.
- So wächst die Dichte Punkt für Punkt. Es gibt keinen Verlauf, keine Transparenz und keinen Schein.
- Am Datei-Format und am Zeichnen im Browser ändert sich dafür nichts.

## Risiken

- Die Notiz „das ohr!“ zielt auf einen festen Punkt (72 % / 22 %, am Handy 80 % / 22 %). Das Ohr muss am Ende dort liegen. Ich lege die Ohrlinie so, dass sie durch beide Punkte läuft, und prüfe es mit `tests/margin-notes.spec.ts`.
- Eine doppelt so breite Rissfläche schiebt die Haut weiter. Die Punkte dort können im Teigling zu dünn oder im Laib zu dicht stehen. Ich verteile das Rutschen auf Kappe und Vorderseite und prüfe den Teigling im Filmstreifen.
- Ein höheres Ohr darf oben nicht aus dem Rahmen ragen.
- Mehr Punkte heißen eine größere Datei. Die Grenze: nicht größer als heute (333 kB Punkte, 161 kB Bild) und 60 Bilder pro Sekunde.
- Das Vorschaubild für Links (Agent K1) liest `public/assets/loaf-baked.webp`. Pfad und Rahmen (900 × 581) bleiben.
- Die Bildvergleiche der Startseite (Laptop und Handy) ändern sich. Ich erneuere sie nicht, ich nenne sie.

## Umsetzung (Stand nach dem Bau)

- Schnitt: 21,3 von 25 cm, also 85 % der Länge (vorher 70 %).
- Rissfläche: 5,3 cm an der breitesten Stelle (vorher 3,1 cm). Die Kappe weicht um 30 % davon zurück, die Haut vorn rutscht um 70 %.
- Ohr: bis 1,5 cm hoch (vorher 0,85 cm), in der Mitte am höchsten, Kante ausgefranst.
- Ablauf wie in der Tabelle oben. Das Ohr beginnt bei 3,5 s; da ist der Riss zu 97 % offen.
- Die Linien der Rissfläche: fünf statt vier, gleich fein.
- Dunkel werden: nur über den Zeitpunkt, ab dem ein Punkt gezeichnet wird. Die Kante ist bei etwa 5,4 s dunkel, das Band bei etwa 6,3 s.
- Die Punkte-Datei ist neu gepackt (Fassung 2), damit sie trotz mehr Punkten kleiner bleibt: 302 kB statt 333 kB. Das fertige Bild: 128 kB statt 161 kB.
- Die Notiz trifft das Ohr an beiden festen Punkten (72 % und 80 % / 22 %).

## Varianten

Agent L3, Stand 2026-12-22. Zwei weitere Fassungen von Zeichnung und Animation, nur auf der Testseite `/aesthetik/laib/` (Ästhetik-Build). Die echte Seite bleibt beim Laib von oben.

Valentin, wörtlich (2026-12-22):

> Ohrhöhe 1,5 cm: passt. Rissfläche: egal, passt schon. Linie unter dem Ohr: ja, unruhiger.
> Ich finde die Grafik echt schon gut, würde aber gerne noch 2 weitere Varianten von Grafik und Animation sehen. Es soll wirklich so natürlich wie möglich sein, wie das Brot aufgeht: bisschen unregelmäßig, der Schnitt am Anfang nicht ganz gerade, sondern mit leichter Rundung, kleine Mikrorisse beim Aufgehen usw.

### Am echten Laib

Nur eine Änderung: Die schwarze Linie unter dem Ohr ist unruhig. Sie wird breiter und schmaler und bricht stellenweise in lose Punkte ab. Der frische Schnitt im Teigling bleibt eine saubere Linie.

### Beiden Varianten gemeinsam

- Gleicher Punkte-Stil, 7 Sekunden, einmal, Antippen backt neu. Reduzierte Bewegung zeigt nur das fertige Bild.
- Der Schnitt ist von Anfang an sichtbar gebogen, wie mit der Hand gezogen, mit einem kleinen Haken am Ansatz.
- Der Laib geht ungleich auf: Eine Seite ist etwa eine halbe Sekunde voraus. Am Ende steht er leicht schief.
- Der Riss öffnet sich nicht genau in der Mitte zuerst, und nicht gleichmäßig zu den Enden.
- Die Abrisskante unten ist gerissen: wellig, mit kleinen Kerben, keine gestrichelte Linie.
- Mikrorisse entstehen während des Aufgehens. Ein Riss ist eine dünne Reihe von Punkten, die Punkt für Punkt wächst.
- Das Ohr bleibt wie jetzt: bis 1,5 cm, Kante ausgefranst, unruhige Linie darunter.

### V-A: der heutige Laib, natürlicher

- Form, Blickwinkel und Licht wie heute.
- Risse: kurze Kerben an der Abrisskante, je ein gegabelter Riss an den Enden des Schnitts, ein Haarriss in der Seitenwand (wie rechts auf `weizenbrot.jpg`).
- Die Linien auf der Rissfläche laufen unregelmäßig, gabeln sich und brechen ab.

### V-B: nach `mischbrot.jpg`, mutiger

- Form: runder (etwa 23 × 21 cm), leicht gedreht, damit der Schnitt schräg durchs Bild läuft wie auf `mischbrot.jpg` und `weissbrot.jpg`. Blick etwas steiler.
- Die Kappe hinter dem Schnitt ist ganz bemehlt, also fast weiß. Die Rissfläche ist das Dunkle im Bild, rau, mit Blasen und Querrissen.
- Das Mehl reißt auf, wenn sich die Haut dehnt: ein Netz feiner Risse (Craquelé) in den Mehlringen der Seitenwand und am Rand der Kappe, wie unten auf `oval.jpg` und `mischbrot.jpg`.
- Am rechten Ende läuft der Riss als gegabelte Kerbe in den Mehlrand (`mischbrot.jpg`, rechts).

### Technik

- Eigener Erzeuger `src/aesthetik/laib/make-variants.mjs` und eigene Zeichenroutine. Die Dateien des echten Laibs bleiben unberührt, der normale Build bleibt gleich.
- Neu in der Punkte-Datei der Varianten: Jeder Punkt hat eine eigene Verzögerung beim Aufgehen.

### Umsetzung (Stand nach dem Bau)

- Testseite `/aesthetik/laib/`: der Laib von heute, V-A und V-B untereinander, dazu die drei Endbilder nebeneinander. Ein Knopf backt alle drei neu.
- Ungleiches Aufgehen: Die rechte Seite ist voraus, die linke bis etwa eine halbe Sekunde dahinter. Der Fuß läuft auf der gemeinsamen Uhr, damit der Schatten passt.
- Punkte-Dateien: V-A 322 kB, V-B 400 kB (heute 298 kB). Für die echte Seite müsste V-B kleiner werden.
- Die Notiz „das ohr!“ ist für die Varianten nicht eingepasst. Wird eine Variante übernommen, muss die Ohrlinie wieder durch die beiden festen Punkte laufen.

### Entscheidung (2026-12-22)

Valentin, wörtlich: „Ich nehme V-B, so wie er jetzt ist. Er ersetzt den echten Laib. Die anderen Laib-Fragen sind damit nicht mehr relevant.“

Umsetzung (Agent W1):

- V-B ist jetzt der Laib der Startseite, unverändert: dieselben Punkte (400 kB), dieselbe Zeichenroutine, 7 Sekunden, Antippen backt neu, reduzierte Bewegung zeigt das Endbild.
- Der Erzeuger ist jetzt `scripts/loaf-oven-spring.mjs` (vorher `src/aesthetik/laib/make-variants.mjs`). Ohne Angabe schreibt er V-B nach `public/assets/` (`loaf-oven-spring.bin`, `loaf-baked.webp`), mit `a` V-A für die Testseite. Die Dateien sind Byte für Byte die der Testseite.
- Die Zeichenroutine `src/lib/ovenSpringLoaf.ts` liest Dateiversion 3. Der erste Laib ist nur noch in der Git-Geschichte.
- Das Endbild `loaf-baked.webp` ist auch das Vorschaubild für Links.
- Die Notiz „damit dein brot genauso aufgeht“ zeigt wieder auf die Oberkante des Ohrs: 72 % / 16 % des Bildes (Handy 80 % / 18 %), auf der bemehlten Kappe direkt über dem dunklen Riss.
- Testseite `/aesthetik/laib/`: oben „heute · v-b“ (die echte Komponente), darunter V-A.
