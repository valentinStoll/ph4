# Ästhetik-Runde: Bildsprache und Details

Agent 22, Stand 2026-12-21. Vorschlagsstufe: nichts gebaut, nichts in `src/` geändert.

## Oberste Leitlinie

Wortlaut von Valentin (2026-12-19). Gilt vor allem anderen.

> Was pH4 ist:
>
> - ein persönliches Notizbuch und eine Rezeptsammlung meiner eigenen, erprobten Sauerteig-Rezepte
> - optisch, stilistisch und ästhetisch verbindet es den Stil technischer Zeichnungen und eine brutalistische, minimalistische, moderne Ästhetik mit der traditionellen Handwerkskunst des Sauerteigbackens
>
> Ästhetik ist das wichtigste Wort. Nicht nur im Stil technischer Zeichnungen bleiben (das auch), sondern immer die Ästhetik der Seite im Blick haben: Brutalismus, Minimalismus, Inspiration aus Architektur, Mode und Kunst. Und im Kontrast dazu das Thema, die traditionelle Backkunst des Sauerteigs, in diese neue Ästhetik und technische Bildsprache übersetzen.

## Worauf das beruht

- Richtung: „Rohbau mit Protokoll“ aus `21-richtung.md`, mit den Hinweisen und der „Finger weg von“-Liste für Agent 22.
- Sammlung: `21-moodboard.md`. Leitbild: `docs/ideen/13-aesthetik.md`.
- Stand der Seite: die Bilder von Agent 21 in `.shots/aesthetik/21/1512/` (Commit `633b618`). Ich habe die Seite nicht neu gebaut.
- Valentins Inspirationsdokument und die Vormerkungen in `progress.md` (Stipple-Laib, ASCII-Glas) habe ich gelesen. Sie sind Anstoß, keine Vorgabe.

## Skizzenblätter

Sieben Blätter in `.shots/aesthetik/22/` (nicht im Repo), gerendert mit Playwright bei 1512 px aus `skizzen.html` im selben Ordner.

| Blatt | Zeigt |
|---|---|
| `22-01-beton.png` | 22-1 |
| `22-02-laib.png` | 22-2 |
| `22-03-glas.png` | 22-3 |
| `22-04-11-eisen-zeitplan.png` | 22-4 und 22-11 |
| `22-05-mehl.png` | 22-5 |
| `22-06-09-details.png` | 22-6 bis 22-9 |
| `22-10-12-notizen-schraffur.png` | 22-10 und 22-12 |

Wie die Blätter zu lesen sind:

- Farben, Schriften und der Betongrund sind echt. Texte und Zahlen stammen von der Seite.
- Die Formen sind grob. Laib, Glas und Topf zeigen Aufbau, Licht und Linienart, nicht die fertige Zeichnung.
- Es gibt nur Skizzen bei 1512 px. Das Verhalten bei 390 px steht im Text.
- Drei Stellen sind Platzhalter und im Blatt so markiert:
  - die Uhrzeiten in der Liste von 22-11 c;
  - das Wort „erprobt“ in 22-7 b;
  - der Spaltenkopf „eiweiß / 100 g“ in 22-5 b.
- Schraffuren und Korn sind in der Skizze mit CSS und SVG-Filtern angedeutet. Im Bau werden es Muster und Kacheln, ohne Verlauf (siehe „Technik für alle“).

## Der Gedanke hinter allen zwölf Vorschlägen

Agent 21 nennt drei Stufen: Wand (Beton), Blatt (Papier), Eisen (Schwarz). Und drei warme Dinge: Foto, Bleistift, Laib. Jeder Vorschlag hier gehört zu genau einer Seite:

| Seite | Vorschläge |
|---|---|
| Wand | 22-1 Beton |
| Blatt | 22-5 Mehl-Blatt, 22-6 Anhänger, 22-7 „foto folgt“, 22-8 Schildzeile, 22-9 Kanten |
| Eisen | 22-4 Backschritt, 22-11 Zeitplan, 22-12 Schraffur |
| Warm | 22-2 Laib, 22-10 Notizen |
| Lebendig, aber kühl gezeichnet | 22-3 Glas |

Es kommt keine neue Bildsprache dazu. Drei Vorschläge nehmen etwas weg (22-5, 22-7, 22-10).

### Technik für alle

- CSS und Inline-SVG, zur Build-Zeit gerendert. Kein neues Client-JS, außer wo es genannt ist.
- Füllungen sind SVG-Muster wie in `DrawingPatterns.astro` oder kleine Bildkacheln. Keine Verläufe.
- Jede Fassung hängt an einem Schalter `?stil=…` und einer Klasse am Wurzelelement. Ohne Schalter bleibt die Seite pixelgleich. Die Schalternamen vergibt die Infrastruktur von Agent 20.
- Farben über die vorhandenen Tokens. So laufen die Fassungen auch mit den Themen von Agent 24.
- Jede Fassung steht ohne Bewegung fertig da. Bewegung ist Sache von Agent 23.
- Kontrast: Schrift auf Schwarz ist Papier auf Tinte (über 14 zu 1). Kleine Schrift wird nie grau auf Beton gesetzt.

### Was überall unangetastet bleibt

- Valentins Texte, Mengen, Zeiten und Temperaturen. Wo eine Fassung eine Zahl groß zeigt, ist es dieselbe Zahl aus demselben Feld.
- Die Fotos: kein Beschnitt, kein Filter.
- Die Familie der Zeichnungen aus der Stil-Runde (Linienstärken, Punktraster „Teig“, Maßregel).
- Die Notiztexte. 22-10 ändert nur, wo sie stehen.

---

## 22-1 Beton als Wand: Korn und Fuge

**In einem Satz:** Der Beton bekommt einen zweiten Maßstab und Fugen dort, wo Abschnitte aneinanderstoßen.

**Die Idee:** Der Beton liest sich heute als weiche Wolke. Ihm fehlen Maßstab und Herstellung. Eine Wand zeigt beides: Korn aus der Nähe und die Fuge, an der zwei Güsse aufeinandertreffen. Die Fuge steht nur, wo wirklich ein Abschnitt endet.

**Wo:** Seitenhintergrund auf allen Seiten. Fugen an den Grenzen der Abschnitte (heute die 2-px-Linien über „Arbeitsplan“, „Beispiel-Zeitplan“, den Blöcken der Startseite).

**Skizze:** `22-01-beton.png`

**Fassungen:**

- **a (dezent), Korn.** Über dem heutigen Beton liegt eine feine Kornkachel (256 px, kachelbar, Deckkraft etwa 20 %, multipliziert). Aus der Ferne bleibt die Fläche ruhig, aus der Nähe sieht man Zuschlag. Sonst ändert sich nichts.
- **b (mittel), Korn und Fuge.** Wie a, mit etwas gröberem zweitem Korn. Dazu wird die Trennlinie zwischen zwei Abschnitten zur Fuge: 4 px im dunkleren Betonton, darunter 1 px Lichtkante. Sie läuft über die volle Fensterbreite, nicht nur über die Spalte. Die schwarze 2-px-Linie über den Überschriften bleibt, wo sie ein Blatt oder eine Liste begrenzt.
- **c (radikal), Schalungstafeln.** Wie b. Zusätzlich senkrechte Fugen auf Spaltenlinien des 12er-Rasters (bei 1512 px drei, bei 390 px keine) und Ankerlöcher auf den Kreuzungen. Jeder Abschnitt ist ein Guss. Die wolkige Kachel wird flacher gestellt, damit das Korn trägt.

**Technik:** Eine oder zwei kleine Kornkacheln (AVIF mit JPEG als Rückfall, je unter 15 kB) als zusätzliche Hintergrundebene auf dem Seitengrund. Fugen als `border` oder Pseudo-Element am Abschnitt. Ankerlöcher in c als eine SVG-Kachel in der Breite einer Rasterspalte. Kein JS.

**Aufwand:** a = S, b = M, c = M.

**Risiko:**

- Korn unter kleiner Schrift senkt den wahrgenommenen Kontrast. Agent 24 prüft Kontrast auf dem Beton mit Textur. Die Deckkraft muss gemeinsam festgelegt werden.
- c steht nahe an der Kostüm-Grenze. Senkrechte Fugen und Ankerlöcher haben keinen Abschnitt, den sie trennen. Ich zeige sie, damit man die Grenze sieht. Meine Empfehlung ist b.
- Der Lichtwechsel des Betons (zwei Kacheln im Wechsel) muss mit dem Korn zusammen geprüft werden.

**Bezug:** Richtung „Beton als Wand“ und „Die Fuge als Detail“. Moodboard 14 (gestockter Beton), 11 (Lewerentz). Leitlinie: brutalistisch heißt Stoff und Herstellung.

**Unangetastet:** Betonton (die Töne zeigt Agent 24), Raster, alle Inhalte.

---

## 22-2 Der Laib: Licht, Punkt, Rand

**In einem Satz:** Der Laib bekommt Licht von einer Seite, einen Schatten zum Aufliegen und einen Rand, der aus dem Ende der Punkte entsteht.

**Die Idee:** Heute sind die Punkte fast überall gleich dicht, der Rand ist rundum gleich. Der Laib wirkt wie ein Stein. Ein Brot hat eine helle und eine dunkle Seite, einen Schnitt als tiefste Stelle und Mehlringe vom Gärkorb. Alle vier Fassungen folgen denselben Regeln:

- Licht von links oben. Die helle Seite ist fast leer.
- Kein Umriss.
- Ein schmaler, dichter Schatten unter dem Laib.
- Der Einschnitt ist die dunkelste und schärfste Stelle. Das Ohr darüber bleibt leer.
- Die Mehlringe sind helle Bänder.
- Die Maßlinie „ca. 25 × 20 cm“ bleibt.

**Wo:** Startseite, Kopf. Dieselbe Fassung dann klein im Favicon und im Anhänger (dort erst nach Valentins Wahl).

**Skizze:** `22-02-laib.png`

**Fassungen:**

- **a (dezent), Licht von einer Seite.** Heutige Technik, gleiche Punktgröße. Die Dichte folgt dem Licht (etwa 2 % im Licht bis 95 % im Schatten), die Mehlringe senken sie auf 40 %. Dazu der Schatten.
- **b1 (mittel), Punktierstich.** Punkte in drei Größen (etwa 1,3, 2,2 und 3,2 px bei voller Breite). Die Ringe des Gärkorbs sind klare Punktreihen mit Lücken: je zwei Reihen pro Ring, im Licht reißen sie ab. Zwischen den Reihen stehen nur im Schatten lose Punkte. Das ist die Fassung mit dem meisten Körper.
- **b2 (mittel), Raster.** Der Laib im Punktraster „Teig“ der Zeichnungen (6 px, versetzt). Die Punktgröße trägt das Licht. So gehört er zur Familie der Zeichnungen. Er wird kühler und härter, das ist der Preis.
- **c (radikal), Schnittstapel.** Der Laib aus etwa 30 Profillinien. Jede Linie ist ein Schnitt quer durch das Brot, von hinten nach vorn gestapelt. Der Einschnitt zeigt sich in jedem Profil als Kerbe mit Ohr. Unten eine 2-px-Standlinie. Keine Punkte mehr.

**Technik:**

- a, b1, b2: Ein Build-Skript rechnet die Punkte aus einem einfachen Höhenmodell des Laibs (Licht, Ringe, Einschnitt) mit festem Zufallskeim und schreibt wie heute ein Bild-Sprite. So bleibt der Ofentrieb als Bildfolge möglich. Für b2 genügt auch ein SVG mit Kreisen (etwa 2000).
- c: Inline-SVG mit 30 Pfaden, jeder mit der Grundfarbe gefüllt, damit er die hinteren verdeckt. Auf dem texturierten Beton braucht die Füllung dieselbe Kachel oder die Profile stehen auf einem Papierfeld.
- Kein neues JS. Der heutige Ofentrieb läuft weiter oder wird von Agent 23 neu gefasst (der Einschnitt geht auf).

**Aufwand:** a = M, b1 = M, b2 = S bis M, c = M.

**Risiko:**

- Die Form muss stimmen. Die Skizze nutzt eine Halbkugel, das echte Modell braucht die flachere Form eines Laibs aus dem runden Gärkorb.
- b1: Zu regelmäßige Ringe wirken wie eine Schallplatte. Die Reihen brauchen Lücken und leichte Unruhe.
- b2: Bei kleiner Darstellung (Favicon, Anhänger) kann das Raster flimmern. Dort bleibt ein eigenes kleines Bild.
- c: Darf nicht als Höhenlinien-Tapete wirken. Es steht ein Objekt an einem Ort, mit Standlinie. Und c gibt den Punkt auf, der bisher „Teig“ heißt.
- Das Favicon zeigt den heutigen Laib. Es bleibt in dieser Runde unverändert.

**Bezug:** Richtung, Abschnitt „Stipple-Laib“, alle vier Fassungen. Moodboard 19 (Punktierstich), 23 (Schnittstapel), 32 (Stillleben, Licht von einer Seite). Leitlinie: Der Laib ist das eine gezeichnete Bild, das Körper und Licht haben darf.

**Unangetastet:** Maßangabe, Notiz „damit dein Brot genauso aufgeht“, Platz und Größe im Kopf der Startseite.

---

## 22-3 Das Starterglas: Zeichen mit Aufgabe

**In einem Satz:** Das Glas wird eine gezeichnete Linie mit Skala und Schriftfeld, und sein Inhalt besteht aus vier Zeichen, von denen jedes etwas bedeutet.

**Die Idee:** Heute ist der Inhalt eine gleichmäßige graue Suppe aus sechs gemischten Zeichen, und die Wand besteht aus Strichen. Man sieht nicht, dass der Starter lebt. Ein Starter ist unten dichter Teig und oben voller Blasen. Wenn jedes Zeichen eine Aufgabe hat, zeigt das Bild genau das.

**Wo:** Startseite, Block „Erst der Starter“. Starter-Seite, Kopf. Nur dort.

**Skizze:** `22-03-glas.png`

**Fassungen:**

- **a (dezent), Kontrast und Skala.** Zeichen in Tinte statt Grau, eine Stufe größer. Die Wand aus Rahmenzeichen statt aus Strichen. Rechts eine Skala aus Teilstrichen. „start“ und „×2“ sitzen an dieser Skala.
- **b1 (mittel), vier Zeichen.** Der Inhalt besteht nur aus `:` (Teig), `o` (kleine Blase), `O` (große Blase) und `~` (Oberfläche). Unten fast nur Teig, nach oben mehr und größere Blasen. Eine kleine Legende steht darunter. Das Glas bleibt wie in a.
- **b2 (mittel), Glas gezeichnet.** Wie b1, aber das Glas ist eine 2-px-Linie aus der Familie der Zeichnungen: offene Oberkante, Skala als 1-px-Teilstriche an der rechten Wand, ein Schriftfeld auf Papier am Glas. Im Schriftfeld steht die Stufe als Wort (aus der Liste daneben, zum Beispiel „verdoppelt“). Die Marke „×2“ ist die eine blaue Linie.
- **c (radikal), Präparat.** Wie b2. Dazu rechts oben eine runde Einzelheit, etwa 130 px, mit Hinweislinie zu einem kleinen Kreis im Glas. Sie zeigt dieselben Zeichen stark vergrößert: Blasen aus der Nähe. Beschriftung „einzelheit a“. Das ist der eine Ort für Mikroskopie auf der Seite.

**Technik:**

- Der Inhalt bleibt Text in einem `pre`, wie heute. `src/lib/starterJar.ts` bekommt eine zweite Zeichenfunktion (Teig, Blase, Oberfläche nach Höhe). Das bestehende Skript läuft weiter, es kommt kein neues JS dazu.
- Das Glas in b2 und c ist ein Inline-SVG hinter dem Text. Die Maße kommen aus Spalten und Zeilen der Zeichen, damit Linie und Zeichen bei jeder Größe passen.
- Das Schriftfeld ist HTML. Die Stufe steht dort als Text und wechselt mit derselben Logik wie die Liste.
- Am Handy (kleines, stehendes Glas im schwarzen Kasten): Linie und Zeichen in Papier auf Tinte, Schriftfeld entfällt in a und b1.

**Aufwand:** a = S, b1 = M, b2 = M, c = L.

**Risiko:**

- `:` und `o` sind bei 8 bis 10 px klein. Die Zeichengröße muss am Gerät geprüft werden.
- Die Legende ist ein neuer kurzer Text (vier Wörter). Sie ist als Platzhalter markiert, bis Valentin sie freigibt.
- Das Schriftfeld verdeckt einen Teil des Inhalts. Es sitzt deshalb unten, wo nur Teig steht.
- c: Die Einzelheit braucht Platz. Bei 390 px steht sie unter dem Glas oder entfällt.
- Blau: Die Marke „×2“ ist blau, die aktive Stufe in der Liste heute auch. Zusammen sind das zwei Blau im Block, das ist die Obergrenze.

**Bezug:** Richtung, Abschnitt „ASCII-Glas“, alle vier Fassungen. Moodboard 3 (Laborglas mit Schriftfeld), 20 (Micrographia, nur in c). Leitlinie: das Lebendige wird gemessen und beschriftet, nicht bebildert.

**Unangetastet:** Die drei Stufen und ihre Texte, die Zeiten, der Takt der Schleife, die Marken „start“ und „×2“.

---

## 22-4 Der Backschritt als Eisen

**In einem Satz:** Der Backschritt ist der einzige schwarze Schritt im Arbeitsplan, mit der Temperatur als größter Zahl.

**Die Idee:** Der Backschritt ist der Höhepunkt jedes Rezepts und sieht heute aus wie jeder andere Schritt. Schwarz heißt auf der Seite Ofen. Der Schritt wird die eine schwarze Fläche des Arbeitsplans. Das Schwarz hat Struktur (Rille oder Raster), damit es Stoff ist und kein Loch.

**Wo:** Arbeitsplan aller Rezepte, der Schritt mit `bake: true`. Genau einer pro Plan.

**Skizze:** `22-04-11-eisen-zeitplan.png`, oben

**Fassungen:**

- **a (dezent), schwarzer Kopf.** Nur die Phasenspalte des Backschritts wird ein schwarzes Feld. Darin die Phase und darunter die erste Backtemperatur groß (etwa 64 px). Der Schritttext bleibt, wie er ist.
- **b (mittel), der ganze Schritt.** Die ganze Zeile ist schwarz mit feiner senkrechter Rille (1 px alle 6 px, eine Spur heller). Text in Papier. Unter dem Text stehen die Temperaturen groß (etwa 84 px), daneben klein in Mono Dauer und „mit deckel“ oder „ohne deckel“. Die Angaben stammen aus dem Feld `pdf` desselben Schritts, das diese Teile schon getrennt führt.
- **c (radikal), Ofenband.** Der Schritt wird ein Band über die volle Fensterbreite, schwarz mit Punktraster. Die erste Temperatur steht sehr groß (etwa 150 px), die zweite klein daneben. Der Text läuft darunter über die volle Breite. Der Kasten mit der Bildfolge sitzt rechts im Band.

**Technik:** CSS an der Zeile des Backschritts. Die großen Zahlen werden zur Build-Zeit aus dem Schritt gelesen (erste und zweite Angabe mit „°C“). Sie sind `aria-hidden`, weil der Text sie schon nennt. Rille und Raster als SVG-Muster. Kein JS.

**Aufwand:** a = S, b = M, c = L.

**Risiko:**

- Die Zahlen müssen sicher aus dem Text kommen. Baguette und Focaccia haben andere Abläufe (Dampf, Blech). Wo sich keine eindeutige Temperatur lesen lässt, zeigt die Fassung nur das schwarze Feld ohne Zahl.
- Der Kasten mit der Bildfolge hat schon einen dunklen Streifen. In b und c steht er auf Schwarz und braucht einen Papierrand.
- Die Notiz am Backschritt ist Bleistift auf Beton. Auf Schwarz geht sie nicht. Sie rückt unter das Band.
- Höchstens eine schwarze Fläche pro Bildschirm: Der schwarze Kopf der Stückliste steht daneben. In b und c sollte die Stückliste dann nicht mehr mitlaufen oder ihren Kopf behalten und als zweite Fläche gelten. Das muss am Bild entschieden werden.
- c bricht die Spalten des Arbeitsplans. Bei 390 px sind b und c gleich.

**Bezug:** Richtung „Schwarz als Stoff“ und „Der Höhepunkt bekommt Gewicht“. Moodboard 10 (Soulages), 9 (Masse und Dunkelheit). Leitlinie: brutalistisch, und der Ofen als Gegenpol zum weichen Teig.

**Unangetastet:** Schritttext, Dauer, Nummer, Reihenfolge, die Zeichnungen im Kasten.

---

## 22-5 Das Mehl-Blatt als Blatt mit Linien

**In einem Satz:** Die runden Karten, die Punktlinien und das blaue Kleingedruckte im Mehl-Blatt weichen einer Tabelle, wie die Stückliste eine ist.

**Die Idee:** Das Mehl-Blatt spricht heute die Sprache einer gewöhnlichen Web-Oberfläche. Die Seite hat für Zahlen auf Papier schon eine eigene Form: die Stückliste mit schwarzem Kopf, Linien und Mono. Das Mehl-Blatt übernimmt sie.

**Wo:** Startseite, Mehl-Blatt, Teil 1 („Meine Mehle“). Die Regel gilt danach auch für die Karten in Teil 2 und 3.

**Skizze:** `22-05-mehl.png`

**Fassungen:**

- **a (dezent), eckig und Tinte.** Die Karten verlieren Rand und Rundung. Jede Mühle beginnt mit einer 2-px-Linie und ihrem Namen in Mono. Die Führungslinie ist durchgezogen statt gepunktet. Mühlenname und Eiweißwert stehen in Tinte. Blau bleibt nur für die Auswahl.
- **b (mittel), wie die Stückliste.** Jede Mühle ist ein Blatt: schwarzer Kopf mit dem Namen in der Display-Schrift, darunter Zeilen mit 1-px-Linien. Spalten: laufende Nummer, Mehl, Eiweiß rechtsbündig in gleich breiten Ziffern. Die Beschreibung steht als eigene Zeile darunter.
- **c (radikal), Etikett.** Wie b, aber dicht gesetzt in zwei Spalten mit Spaltenlinie: Mehlname in der Display-Schrift (18 px), Eiweiß in Mono (10 px), Beschreibung klein (etwa 12 px). Von weitem wirkt das Blatt wie eine Fläche aus Text. Bei 390 px eine Spalte.

**Technik:** Nur CSS und etwas Markup in `FlourOverview.astro` (hinter dem Schalter). Kein JS.

**Aufwand:** a = S, b = M, c = M.

**Risiko:**

- c setzt die Beschreibung unter 13 px. Das ist für ein Etikett richtig, für die Küche knapp. Am Handy bleibt die Beschreibung bei 15 px.
- Der Spaltenkopf „eiweiß / 100 g“ in b ist neu. Er steht nur, wenn Valentin die Angabe so bestätigt, sonst bleibt „Eiweiß“ in jeder Zeile.
- Das Hover-Vorschaubild und die Tüten hängen an den heutigen Zeilen. Sie müssen in b und c wieder sitzen.
- Agent 24 zeigt am Mehl-Blatt seine Größen. Beide Fassungen sollten zusammen geprüft werden.

**Bezug:** Richtung „Papier nur unter Zahlen“, „Blau zurück auf zwei Aufgaben“, „Dichte, wo Zahlen stehen“. Moodboard 2 (Aesop, Text als Fläche). Leitlinie: minimalistisch, die Runde darf wegnehmen.

**Unangetastet:** Alle Mehlnamen, Werte und Beschreibungen, die Reihenfolge, die drei schwarzen Balken der Teile, das Mühlenfoto.

---

## 22-6 Der Anhänger als Chargenzettel

**In einem Satz:** Der Anhänger bekommt eine kräftige Linie, eine sichtbare Schnur mit Öse und die Ordnung eines Chargenzettels.

**Die Idee:** Der Anhänger ist als Idee stark und als Objekt dünn: 1-px-Linien, sehr kleine Schrift, die Schnur kaum zu sehen. Ein Zettel, der an etwas hängt, braucht drei Dinge: einen Rand, den man greifen kann, ein Loch und eine Schnur.

**Wo:** Rezeptseiten und Starter-Seite, Anhänger an der Überschrift. Position und Neigung bleiben, wie Valentin sie festgelegt hat (3°, so nah wie möglich an der Überschrift, nie über dem Laib).

**Skizze:** `22-06-09-details.png`, erste Reihe

**Fassungen:**

- **a (dezent), Linie und Schnur.** Rand 2 px. Eine Öse als Kreis mit 2-px-Rand, durch den der Beton scheint. Die Schnur ist 2 px stark und läuft sichtbar bis zur Überschrift. Felder und Schrift bleiben.
- **b (mittel), Chargenzettel.** Wie a. Der Kopf des Zettels ist schwarz: Name in der Display-Schrift, rechts die Blattnummer. Darunter feste Spalten: links das Etikett, rechts der Wert, eine Zeile pro Angabe. Die kleine Laib-Zeichnung entfällt oder rückt in den Kopf.
- **c (radikal), groß und im Lot.** Der Zettel hängt gerade an einer senkrechten Schnur. Er ist breiter (etwa 240 px). Zwei Angaben stehen groß in der Display-Schrift (Hydration und Dauer), der Rest klein. Das widerspricht Valentins Neigung von 3° und ist nur als Gegenprobe gedacht.

**Technik:** CSS und SVG in `ObjectTag.astro` und `ObjectTagCard.astro` hinter dem Schalter. Die Schnur ist ein SVG-Pfad. Kein JS. Das Ausschwingen ist Sache von Agent 23.

**Aufwand:** a = S, b = M, c = M.

**Risiko:**

- Die abgeschrägte Ecke und ein 2-px-Rand vertragen sich nicht mit `clip-path` allein. Der Rand muss als SVG oder mit zwei Ebenen gebaut werden.
- Ein schwarzer Kopf macht den Zettel schwerer. Er darf dem Laib-Foto nicht die Wirkung nehmen.
- Die Angaben bleiben die heutigen (Hydration, Blatt, Plan, Dauer, Stand). „Gebacken am“ oder eine Charge wären neue Angaben und brauchen Valentin.
- Beim Starter bleibt das Glas im Anhänger, wie es ist.
- c braucht mehr Platz und überdeckt mehr. Bei 390 px ist c nicht sinnvoll.

**Bezug:** Richtung „Protokoll statt Schmuck“, Hinweis für Agent 22. Moodboard 1 (Etikett als Protokoll), 32 und 40 (das Hängende). Leitlinie: das Notizbuch, das festhält.

**Unangetastet:** Alle Werte, Position, Neigung (außer in c), das Verhalten gegenüber dem Foto.

---

## 22-7 „foto folgt“ als Linie, und die Marken als Familie

**In einem Satz:** Der Platzhalter wird ein gestrichelter Rahmen statt einer hellen Fläche, und „foto folgt“ wird eine Marke wie „entwurf“.

**Die Idee:** Gestrichelt heißt auf der Seite schon „später“. Ein gestrichelter Rahmen sagt dasselbe wie das helle Feld und nimmt weniger Gewicht. Auf dem Weizenbrot stehen heute zwei große helle Rechtecke im ersten Bildschirm. Papier soll nur unter Zahlen liegen.

**Wo:** Alle Fotoplätze ohne Foto (`PhotoPlaceholder.astro`): Rezeptkopf, Detailfoto unter der Stückliste, Schritte.

**Skizze:** `22-06-09-details.png`, zweite Reihe

**Fassungen:**

- **a (dezent), Rahmen.** Keine Fläche. Ein gestrichelter 2-px-Rahmen im Format des Fotos, der Beton scheint durch. „foto folgt“ bleibt als Bleistiftwort in der Mitte.
- **b (mittel), Marke.** Der Rahmen ist 1 px gestrichelt mit zwei gepunkteten Diagonalen, wie ein leeres Feld im Plan. „foto folgt“ steht als Marke in der Ecke oben links: Mono, Rahmen, leicht schräg. Dieselbe Form bekommen „entwurf“ (gestrichelt, wie heute gemeint) und, falls Valentin will, „erprobt“ (durchgezogen).
- **c (radikal), nur Eckmarken.** Die Fläche fällt ganz weg. Vier Winkel markieren die Ecken des Fotoformats, in der Form der Fokus-Ecken. Dazu die Marke. Der erste Bildschirm des Weizenbrots wird damit fast leer, und der Anhänger hängt vor Beton.

**Technik:** CSS am Platzhalter, SVG für die Diagonalen. Die Marke ist eine kleine Komponente neben `DraftTag.astro`. Kein JS.

**Aufwand:** a = S, b = S bis M, c = S.

**Risiko:**

- Die Maßlinie unter dem Rezeptfoto misst dann einen leeren Rahmen. Das ist ehrlich, sieht aber in c nach einem Fehler aus.
- Die Eckmarken in c gleichen den Fokus-Ecken. Sie müssen schwarz und dünner sein, sonst liest man sie als Fokus.
- „erprobt“ ist ein neues Wort und in der Skizze Platzhalter. Ohne Freigabe bleibt die Familie bei „entwurf“ und „foto folgt“.
- Das Wort wandert in b und c vom Bleistift in die Mono-Schrift. Wenn Valentin das Bleistiftwort mag, ist a die richtige Fassung.

**Bezug:** Richtung „‚foto folgt‘ als Linie statt als Fläche“ und „Marken als kleine Familie“. Moodboard 7, 33 (die ehrliche Lücke), 38 (Stempel). Leitlinie: minimalistisch.

**Unangetastet:** Format und Platz der Fotos, alle echten Fotos, der Text „foto folgt“.

---

## 22-8 Die Schildzeile unter dem Laib

**In einem Satz:** Unter dem Laib der Startseite steht ein trockenes Schild wie im Museum: Name, Stoffe, Maße.

**Die Idee:** Der Laib steht groß und allein, darunter nur ein Maß. Ein Schild mit wenigen genauen Zeilen macht aus dem Bild ein Objekt und bringt das Protokoll an die erste Stelle der Seite. Es behauptet nichts, es hält fest.

**Wo:** Startseite, Kopf, unter der blauen Maßlinie des Laibs. Nur dort.

**Skizze:** `22-06-09-details.png`, dritte Reihe links

**Fassungen:**

- **a (dezent), eine Zeile.** Unter „ca. 25 × 20 cm“ kommt eine zweite Mono-Zeile in Tinte: Name und Zutaten, zum Beispiel „weizenbrot · mehl, wasser, starter, salz“.
- **b (mittel), Schild.** Ein kleines Papierschild mit 2-px-Rand, linksbündig unter dem Laib: Name in der Display-Schrift, darunter drei Mono-Zeilen (Blattnummer und Jahr, Zutaten, Maße). Die Maßlinie bleibt darüber.
- **c (radikal), Sockel.** Der Laib steht auf einer 2-px-Standlinie über die volle Spaltenbreite. Die Maßlinie wandert an die Seite als Höhenmaß, falls Valentin die Höhe nennt, sonst bleibt sie. Das Schild steht rechts neben dem Laib auf Augenhöhe der Standlinie, wie neben einem Sockel. Die Notiz „damit dein Brot genauso aufgeht“ bleibt die einzige Notiz am Laib.

**Technik:** HTML und CSS in `HomeIntro.astro` hinter dem Schalter. Die Zutaten kommen aus der Stückliste von BR-01, die Maße aus der vorhandenen Angabe. Kein JS.

**Aufwand:** a = S, b = S, c = M.

**Risiko:**

- Das Jahr und die Wahl, welches Brot der Laib ist, sind persönliche Angaben. Sie stehen als `TODO(valentin)`, nichts wird erfunden.
- Die Museumsgeste kann überheblich wirken. Sie braucht den trockenen Ton, und der kommt nur von Valentin.
- Das Schild ist die dritte kleine Schrift im Kopf neben zwei Notizen. Zusammen mit 22-10 (weniger Notizen) wird es ruhiger.
- Bei 390 px steht das Schild unter dem Laib, in a und b gleich.

**Bezug:** Richtung „Protokoll statt Schmuck“, dort ausdrücklich genannt. Moodboard 4 (Museumsschild), 6. Leitlinie: das Alltägliche ernst nehmen.

**Unangetastet:** Laib, Maßangabe, Intro-Text, Logo.

---

## 22-9 Eine Kantenregel

**In einem Satz:** Gebautes ist eckig, was aus Papier in die Hand genommen wird, hat die abgeschrägte Ecke, und rund ist nur das Glas.

**Die Idee:** Heute gibt es drei Arten von Ecke ohne erkennbare Regel: eckig fast überall, rund im Mehl-Blatt und am Mühlenfoto, abgeschrägt am Anhänger. Eine Regel macht aus dem Zufall ein Detail.

**Wo:** Überall. Gezeigt an drei Stellen: Mehl-Blatt (Karten, Mühlenfoto), PDF-Blatt und Marken, Stückliste.

**Skizze:** `22-06-09-details.png`, dritte Reihe rechts

**Fassungen:**

- **a (dezent), Regel anwenden.** Blätter, Kästen, Balken, Karten und Fotorahmen haben 0 px. Der Anhänger behält seine abgeschrägte Ecke. Rund bleibt nur, was im Gegenstand rund ist (Glas, Topf, Gärkorb in den Zeichnungen).
- **b (mittel), die Ecke der Hand.** Wie a. Dazu bekommen alle Papierdinge, die man in die Hand nimmt, dieselbe abgeschrägte Ecke oben links (16 px): Anhänger, PDF-Blatt, die Marken aus 22-7, das Notizblatt aus 22-10 c.
- **c (radikal), überstehende Linien.** Wie b. Dazu stehen die Randlinien der großen Blätter (Stückliste, Mehl-Blatt, Kasten) an jeder Ecke 8 px über, wie angerissene Linien auf einem Werkstück. Bei 390 px nur 4 px.

**Technik:** a nimmt die Radien hinter dem Schalter auf 0 (über die Variablen in `src/styles/radii.css`). b nutzt `clip-path` oder ein SVG wie am Anhänger. c zeichnet die Randlinien als vier Pseudo-Elemente oder ein SVG statt `border`. Kein JS.

**Aufwand:** a = S, b = M, c = M.

**Risiko:**

- Valentin hat runde Karten mit konzentrischen Radien in Runde 7 ausdrücklich erlaubt. a und b nehmen das zurück. Das ist seine Entscheidung, die Fassung zeigt nur, wie es aussieht.
- c: Überstehende Linien können wie Schnittmarken wirken, also wie ein Druckbogen. An zu vielen Stellen wird es Kostüm. Nur an Blättern, nie an Fotos und Knöpfen.
- Die Fokus-Ecken sitzen an denselben Ecken. c muss mit sichtbarem Fokus geprüft werden.

**Bezug:** Richtung „Eine Kantensprache mit Regel“ und „Die Fuge als Detail“. Moodboard 12 (Rietveld, Utrecht). Leitlinie: brutalistisch und genau.

**Unangetastet:** Alle Inhalte, Größen und Abstände der Blätter.

---

## 22-10 Notizen: eine pro Bildschirm

**In einem Satz:** Pro Bildschirm steht eine Notiz offen, die anderen warten als kleine Bleistiftmarke oder auf einem eigenen Blatt.

**Die Idee:** Jede Notiz ist gut. Drei bis vier auf einem Bildschirm nehmen einander die Wirkung der Ausnahme. Der Bleistift ist eines von drei warmen Dingen und wirkt nur, wenn er selten ist. Diese Fassungen ändern keinen Text. Sie zeigen nur, wie die Seite mit weniger offenen Notizen aussieht. Welche offen bleibt, entscheidet Valentin.

**Wo:** Arbeitsplan der Rezepte (dort stehen die meisten), Kopf der Startseite.

**Skizze:** `22-10-12-notizen-schraffur.png`, oben

**Fassungen:**

- **a (dezent), Marke.** Je Phase bleibt die erste Notiz offen. Jede weitere wird zu einer kleinen Bleistiftmarke am Ende des Schritts (ein kurzer Pfeil und das Wort „notiz“). Tippen oder Fokus öffnet sie an ihrem alten Platz.
- **b (mittel), Randspalte.** Die Notizen verlassen den Textfluss und stehen in einer schmalen Spalte rechts außen, kleiner (12 px), ohne Pfeil, auf der Höhe ihres Schritts. Der Schritttext läuft ruhig durch. Bei 390 px wie a.
- **c (radikal), ein Blatt.** Am Schritt steht nur eine kleine Bleistiftziffer. Alle Notizen eines Plans stehen gesammelt auf einem Papierblatt am Ende des Arbeitsplans, leicht schräg, mit der abgeschrägten Ecke, überschrieben „randnotizen“. Der Arbeitsplan selbst ist dann frei von Handschrift.

**Technik:**

- a: `details` und `summary`, kein JS. Die Notiz bleibt im Dokument und für Vorleseprogramme lesbar. Die Marke ist als Tippziel 44 px groß.
- b: CSS-Raster im Schritt.
- c: Die Notizen werden zur Build-Zeit zusätzlich am Ende ausgegeben, die Ziffer ist ein Sprunglink dorthin und zurück.
- Welche Notiz in a offen bleibt, ist eine feste Regel (die erste je Phase), keine inhaltliche Wahl.

**Aufwand:** a = M, b = M, c = M.

**Risiko:**

- Die Notizen hängen heute an bestimmten Zeilen des Schritts. Das muss in a erhalten bleiben.
- In c verliert die Notiz ihren Ort. Viele Notizen sind Hinweise zum Handgriff und gehören genau neben den Schritt. c ist deshalb eher eine Gegenprobe.
- Die Wörter „notiz“ und „randnotizen“ sind neu und als Platzhalter markiert.
- Der Kasten mit der Bildfolge steht rechts im Schritt. Für b bleibt daneben wenig Platz, b geht nur bei Schritten ohne Kasten oder unter dem Kasten.

**Bezug:** Richtung „Eine Notiz pro Bildschirm“ und „Die Regel dahinter“ (der Bleistift als Ausnahme). Moodboard, Gruppe E. Leitlinie: ein persönliches Notizbuch, die Hand wirkt als Ausnahme.

**Unangetastet:** Jeder Notiztext, Wort für Wort. Die Notizschrift (Alternativen zeigt Agent 24).

---

## 22-11 Der Zeitplan: Nacht und Ofen als zwei Schwärzen

**In einem Satz:** Die lange Strecke im Kühlschrank wird schwarz mit Raster, der Ofen schwarz mit Rille, und der Balken bekommt einen festen Rahmen.

**Die Idee:** Der Zeitplan ist ein eigenes Bild und trägt. Zwei Dinge fehlen ihm. Die Nacht im Kühlschrank ist seine längste Strecke und sieht aus wie ein mittleres Grau, weil das dichte Punktraster von weitem verschwimmt. Und der Ofen ist ein kleines schwarzes Feld ohne Gewicht. Schwarz heißt Ofen und Nacht. Beide unterscheiden sich durch Struktur, nicht durch Grau.

**Wo:** Beispiel-Zeitplan auf allen Rezeptseiten, waagerecht (Desktop) und senkrecht (Handy), samt Legende.

**Skizze:** `22-04-11-eisen-zeitplan.png`, unten

**Fassungen:**

- **a (dezent), schärfer.** Die Füllungen bleiben. Der Balken bekommt einen 2-px-Rahmen und 2-px-Trennlinien zwischen den Zuständen. Die Etiketten im Balken stehen in Tinte auf Papier. Die Legende rückt in eine Zeile mit festen Abständen.
- **b (mittel), zwei Schwärzen.** Kühlschrank: schwarz mit feinem hellem Punktraster (6 px). Ofen: schwarz mit senkrechter Rille, wie in 22-4 b. Die Etiketten „kühlschrank 12–14 h“ und „ofen“ stehen in Papier direkt auf dem Schwarz. Die Legende zeigt die neuen Füllungen.
- **c (radikal), Programm.** Der Balken wie in a oder b. Darunter steht dieselbe Strecke als Liste in drei festen Spalten: Uhrzeit, Handgriff, Dauer des folgenden Zustands. Die schrägen Bleistiftbeschriftungen über dem Balken entfallen in dieser Fassung, weil die Liste sie trägt. Am Handy ist die Liste die Hauptansicht.

**Technik:** Neue SVG-Muster neben den heutigen in `ScheduleBar.css` und in der Legende. c gibt die vorhandenen Zeitplandaten ein zweites Mal als Tabelle aus (`table` mit Spaltenköpfen). Kein JS über das heutige hinaus. Die Uhrzeiten rechnen weiter wie heute.

**Aufwand:** a = S, b = M, c = L.

**Risiko:**

- b macht ein Drittel des Balkens schwarz. Zusammen mit dem blauen Feld „genießen“ wird der Balken schwer. Zu prüfen bei „an einem Tag“, wo es keine Nacht gibt: Dann ist nur der Ofen schwarz.
- Höchstens eine schwarze Fläche pro Bildschirm: Der Zeitplan steht allein in seinem Abschnitt, das geht. Mit 22-4 c direkt darüber wird es zu viel.
- Die Schraffuren haben eine feste Bedeutung. b ändert das Aussehen von zweien, die Bedeutung bleibt. Die Legende muss mitgehen, auch im PDF, falls dort dieselben Füllungen stehen.
- c: Die Bleistiftbeschriftungen sind Valentins Wörter. In der Liste stehen dieselben Wörter in Mono. Ob die Handschrift dort fehlen darf, entscheidet er.
- Die Uhrzeiten in der Skizze sind Platzhalter.

**Bezug:** Richtung „Schwarz als Stoff“ (Kühlschrank-Strecke ausdrücklich genannt). Moodboard 10, 24 (Programmfaltblatt), 26 (Dauer). Leitlinie: Zeit wird gemessen und gereiht.

**Unangetastet:** Alle Zeiten, Dauern, Reihenfolgen und Beschriftungstexte. Das blaue Feld „genießen“. Die Füllungen für Starter, Teig und Auskühlen.

---

## 22-12 Eine Schraffur für Eisen und Kruste, und Nummern an den Zeichnungen

**In einem Satz:** Gusseisen im Schnitt wird schraffiert statt vollschwarz, die Kruste bekommt kurze Striche, und jede Zeichnung trägt die Nummer ihres Schritts.

**Die Idee:** Die Zeichnungen sind eine stimmige Familie. Zwei kleine Ergänzungen machen sie genauer. Erstens ist Vollschwarz im Schnitt die schwerste Fläche der Zeichnung und zieht den Blick vom Brot weg. In der technischen Zeichnung ist geschnittenes Metall schraffiert. Zweitens stehen Bild und Text nebeneinander, ohne dass etwas sie verbindet. Die Schrittnummer (060, 090) gibt es schon. Sie kann am Bild wiederkehren.

**Wo:** Zeichnungen der Arbeitsschritte im Kasten, vor allem der Backschritt (Topf im Schnitt, Blech), und das Werkzeug-Blatt.

**Skizze:** `22-10-12-notizen-schraffur.png`, unten

**Fassungen:**

- **a (dezent), Nummer.** Jede Zeichnung im Kasten trägt oben links ein kleines schwarzes Feld mit der Nummer ihres Schritts in Mono. Sonst ändert sich nichts.
- **b (mittel), Eisen.** Wie a. Geschnittenes Gusseisen und Blech bekommen eine enge Linienschraffur unter 45° (Linie 2 px, Abstand 4 px) mit 2-px-Umriss statt der Vollfläche. Die Schraffur hat genau diese Bedeutung und steht in der Legende der Zeichnungen, falls es eine gibt.
- **c (radikal), Kruste.** Wie b. Dazu bekommt der Rand des Teigs im Ofen kurze Striche senkrecht zur Oberfläche (1 px, etwa 7 px lang): Kruste. Nur in Zeichnungen, in denen gebacken wird. Das Innere bleibt das Punktraster „Teig“.

**Technik:** Ein neues Muster in `DrawingPatterns.astro`, eine Klasse in `src/styles/drawing.css`. Die Nummer kommt aus den Daten des Schritts. Die Krustenstriche sind einzelne Linien entlang des Pfads, zur Build-Zeit gesetzt. Kein JS.

**Aufwand:** a = S, b = S bis M, c = M.

**Risiko:**

- Im Kasten wechseln mehrere Zeichnungen. Die Nummer gilt für den Schritt, nicht für das einzelne Bild. Der Zähler „1 / 8“ unter dem Kasten bleibt daneben bestehen.
- Die Schraffur macht den Topf leichter. Das widerspricht „Schwarz als Stoff“ ein Stück weit. Mein Vorschlag: Die Zeichnung wird leichter, die Masse liegt im schwarzen Schritt (22-4). Beides zusammen prüfen.
- Bei kleiner Darstellung kann die enge Schraffur flimmern. Sie skaliert mit der Zeichnung und braucht eine Mindestgröße.
- c ist eine dritte Füllung. Sie muss selten bleiben, sonst wird aus der Zeichnung ein Stich.

**Bezug:** Richtung, Abschnitt „Bestehende Zeichnungen“ (beide Ergänzungen genannt). Moodboard 18 (Schraffur), 22 (Patentzeichnung). Leitlinie: der Stil technischer Zeichnungen.

**Unangetastet:** Linienstärken, Punktraster, Maßregel, alle Beschriftungen und Titel der Zeichnungen. Es entsteht keine neue Tafel.

---

## Übersicht

| Nr. | Titel | a | b | c | Aufwand a/b/c |
|---|---|---|---|---|---|
| 22-1 | Beton als Wand | Korn | Korn und Fuge | Schalungstafeln | S / M / M |
| 22-2 | Der Laib | Licht von einer Seite | b1 Punktierstich, b2 Raster | Schnittstapel | M / M, S–M / M |
| 22-3 | Das Starterglas | Kontrast und Skala | b1 vier Zeichen, b2 Glas gezeichnet | Präparat | S / M, M / L |
| 22-4 | Backschritt als Eisen | schwarzer Kopf | ganzer Schritt | Ofenband | S / M / L |
| 22-5 | Mehl-Blatt mit Linien | eckig und Tinte | wie die Stückliste | Etikett | S / M / M |
| 22-6 | Anhänger als Chargenzettel | Linie und Schnur | Chargenzettel | groß und im Lot | S / M / M |
| 22-7 | „foto folgt“ als Linie | Rahmen | Marke | nur Eckmarken | S / S–M / S |
| 22-8 | Schildzeile unter dem Laib | eine Zeile | Schild | Sockel | S / S / M |
| 22-9 | Kantenregel | Regel anwenden | Ecke der Hand | überstehende Linien | S / M / M |
| 22-10 | Notizen | Marke | Randspalte | ein Blatt | M / M / M |
| 22-11 | Zeitplan | schärfer | zwei Schwärzen | Programm | S / M / L |
| 22-12 | Schraffur und Nummern | Nummer | Eisen | Kruste | S / S–M / M |

## Hinweise für den Kurator (Agent 25)

- **Was zusammengehört:**
  - 22-4 b, 22-11 b und 22-12 b nutzen dieselbe Idee von Schwarz mit Struktur. Zusammen ergeben sie ein Bild, aber nicht alle auf einem Bildschirm.
  - 22-5, 22-7 und 22-9 a räumen auf. Sie sind klein und wirken gemeinsam am stärksten.
  - 22-6 b, 22-7 b und 22-8 b sind das Protokoll.
- **Was sich beißt:**
  - 22-4 c und 22-11 b direkt untereinander: zu viel Schwarz.
  - 22-2 c und 22-12 c: Der Laib ohne Punkte und die Zeichnung mit Strichkruste sind zwei neue Sprachen auf einmal.
  - 22-9 a und b nehmen eine Entscheidung von Valentin zurück (runde Karten).
- **Überschneidung mit anderen Agenten:**
  - Agent 24 zeigt Töne und Größen. Kontrast auf dem Beton mit Korn (22-1) und die Größen im Mehl-Blatt (22-5) gemeinsam prüfen.
  - Agent 23 bewegt Laib, Glas und Anhänger. Meine Fassungen sind die Standbilder dazu.
- **Meine Reihenfolge nach Wirkung:** 22-2 (b1), 22-4 (b), 22-1 (b), 22-3 (b2), 22-5 (b), 22-7 (a), 22-6 (b), 22-11 (b), 22-10 (a), 22-9 (a), 22-8 (b), 22-12 (b).

## Offene Fragen an Valentin

- 22-8: Welches Brot ist der Laib der Startseite, und welches Jahr steht auf dem Schild?
- 22-5 b: Gilt der Eiweißwert je 100 g?
- 22-7 b: Soll es die Marke „erprobt“ geben?
- 22-3 b1: Darf die Legende der vier Zeichen so stehen (teig, kleine blase, große blase, oberfläche)?
- 22-10: Welche Notiz bleibt je Phase offen, wenn nicht die erste?
