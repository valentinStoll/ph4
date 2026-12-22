# Echtheit, zweite Runde

Agent E2R, Stand 2026-12-22. Testseite `/aesthetik/echtheit-2/` (nur im Ästhetik-Build). An der echten Seite ist nichts geändert.

## Oberste Leitlinie

Wortlaut von Valentin (2026-12-19). Gilt vor allem anderen.

> Was pH4 ist:
>
> - ein persönliches Notizbuch und eine Rezeptsammlung meiner eigenen, erprobten Sauerteig-Rezepte
> - optisch, stilistisch und ästhetisch verbindet es den Stil technischer Zeichnungen und eine brutalistische, minimalistische, moderne Ästhetik mit der traditionellen Handwerkskunst des Sauerteigbackens
>
> Ästhetik ist das wichtigste Wort. Nicht nur im Stil technischer Zeichnungen bleiben (das auch), sondern immer die Ästhetik der Seite im Blick haben: Brutalismus, Minimalismus, Inspiration aus Architektur, Mode und Kunst. Und im Kontrast dazu das Thema, die traditionelle Backkunst des Sauerteigs, in diese neue Ästhetik und technische Bildsprache übersetzen.

## Auftrag

Valentin, 2026-12-22: Die erste Runde war gut, aber er hatte sich mehr erhofft. Jetzt das, was noch fehlte: Material und Texturen, Drucktechnik, ein neu gedachter Grafikstil, Licht und Fotos. Dazu zwei Nachträge aus Runde 1: E4 in sehr abgeschwächter Form und ein Vorschlag für Mehlstaub im Hintergrund.

## Was ich aus Runde 1 mitgenommen habe

- Ja sagte er zu dem, was leise, gezeichnet und stofflich ist (E5a, E6a, E7a, E9a).
- Nein sagte er zu dem, was man erklären muss (E7c, E8) und was zu stark ist (E4).
- Deshalb hier: keine Spur, die eine Geschichte braucht. Jede Idee ist entweder ein Material, das man sofort als Material sieht, eine Drucktechnik, die die Form nicht ändert, oder eine neue Zeichnung in der Sprache, die die Seite schon spricht.

## Wie die Seite gebaut ist

- 14 Paare, jedes mit „heute“ und „nachher“, 9 davon mit zwei Fassungen (a und b).
- „heute“ ist immer das echte Bauteil der Seite.
- Jede Bildunterschrift sagt: was, warum, Bezug zur Inspirationsliste. Alle Texte sind „entwurf“.
- Bewegung gibt es an genau einer Stelle (F-Staub b). Mit reduzierter Bewegung steht sie still.
- Kein Glow. Schatten nur als harte Kante ohne Unschärfe (F5).
- Verläufe nur an zwei Stellen, und dort braucht sie die Technik: F7 (der Rasterpunkt ist eine Verlaufs-Kachel, die man nie als Verlauf sieht) und F12 (Licht fällt nicht mit harter Kante ab).
- Fotos: Die Dateien in `src/assets/photos/` sind unberührt. Jede Behandlung ist CSS auf der Kopie, die der Build ausliefert.
- Bilder aller Paare bei 1512 und 390 px: `.shots/echtheit-2/` (nicht im Repo).

## Texturen: Quellen und Lizenzen

Alle fünf Texturen kommen von ambientCG (https://ambientcg.com). Lizenz für alle: Creative Commons CC0 1.0, also frei ohne Nennung (https://docs.ambientcg.com/license/). Ich habe nur die Farbkarte genommen, in Grau gewandelt, Helligkeit und Kontrast auf die Seite eingestellt und als AVIF-Kachel gespeichert. Das Skript dazu ist `src/aesthetik/echtheit-2/make-textures.mjs`. Die Downloads liegen nicht im Repo.

| Datei                  | Quelle                                    | Was es ist                        | Kachel  | Größe  | Paar    |
| ---------------------- | ----------------------------------------- | --------------------------------- | ------- | ------ | ------- |
| `paper-rough.avif`     | https://ambientcg.com/view?id=Paper001    | raues, ungestrichenes Papier      | 512 px  | 17 kB  | F1      |
| `concrete-fair.avif`   | https://ambientcg.com/view?id=Concrete034 | Sichtbeton mit Schlieren, Lunkern | 1600 px | 158 kB | F2a     |
| `concrete-boards.avif` | https://ambientcg.com/view?id=Concrete027 | Schalungsbeton, Brettabdrücke     | 1600 px | 165 kB | F2b     |
| `linen.avif`           | https://ambientcg.com/view?id=Fabric036   | Leinengewebe                      | 640 px  | 33 kB  | F3      |
| `iron.avif`            | https://ambientcg.com/view?id=Metal046B   | dunkles, fleckiges Metall         | 1280 px | 87 kB  | F4a, 4b |

Nicht gefunden: ein freies Foto von Mehl auf dunklem Grund. Auf Wikimedia Commons war nichts Brauchbares unter CC0 oder gemeinfrei. Das Mehl in F4b und F-Staub ist deshalb gezeichnet, so wie die Mehlspur E7a, die du genommen hast.

Nicht gelungen: ein gemeinfreier Kupferstich als Vorbild neben F10 (Wikimedia Commons hat in der Sandbox nicht zuverlässig geantwortet). Das Paar steht ohne Vorbild.

## Die Paare

Bewertung: stark, mittel, schwach. Das ist meine Sicht nach den Bildern.

### Material

**F1 · Papier mit Faser.** Unter dem Gitter der Blätter liegt die Aufnahme eines echten, rauen Papiers.
Bezug: Le Labo, Aesop, Wabi-Sabi.
Quelle: Paper001, CC0.
Bewertung: mittel. Die Körnung ist da, aber das weiße Gitter liegt darüber und macht sie unruhig. Ohne Gitter wäre sie schöner; das Gitter steht aber nicht zur Wahl.

**F2 · Beton, der gegossen wurde.** a: Sichtbeton mit Schlieren und Luftporen. b: Schalungsbeton, man sieht die Bretter.
Bezug: Berghain, Brutalismus, Architektur.
Quelle: Concrete034 und Concrete027, CC0.
Bewertung: a stark, b mittel. a liest man sofort als Beton, der Grund von heute könnte auch Karton sein. b ist der Beton der Bauten, die die Leitlinie meint, gibt dem Grund aber eine Richtung und könnte unter langem Text stören. Die Kachel ist 1600 px breit; auf sehr breiten Bildschirmen müsste man wie heute zwei Größen übereinanderlegen.

**F3 · Der Gärkorb liegt auf Leinen.** Ein Abschnitt bekommt ein eigenes Grundmaterial, der Rest bleibt Beton.
Bezug: Aesop (ein Material pro Raum), Parts of Four.
Quelle: Fabric036, CC0.
Bewertung: mittel. Das Gewebe ist schön und hat einen Grund. Es ist aber ein zweites Grundmaterial, und die Seite lebt von einem.

**F4 · Schwarz als Material.** a: eine große schwarze Fläche mit der Oberfläche von Gusseisen. b: dieselbe mit Mehl, das sich unten gesetzt hat.
Bezug: Berghain (Schwarz als Material), Parts of Four, Makro.
Quelle: Metal046B, CC0. Mehl gezeichnet.
Bewertung: a stark, b mittel. Die Fläche selbst ist eine Skizze: Eine so große schwarze Fläche gibt es auf der Seite noch nicht. Für die schmalen schwarzen Leisten lohnt es nicht.

### Druck

**F5 · Geprägt statt gedruckt.** a: Blindprägung der Marke unten rechts im Blatt, ohne Farbe. b: Buchdruck, die Schrift drückt sich ins Papier.
Bezug: Le Labo, 44 Label Group.
Bewertung: a mittel, b schwach. a ist leise und stimmt, aber man muss wissen, wo man hinsieht. b sieht man fast nicht; das wäre ein letzter Schliff wie E10. Hinweis: Die Prägung ist laut Regel nur am Logo erlaubt, a wäre eine zweite Stelle.

**F6 · Zweiter Druckgang in Blau.** a: Der Teig ist die blaue Platte, dieselben Punkte in Blau. b: Raster bleibt schwarz, darunter ein blauer Fond, zwei Pixel versetzt.
Bezug: Public Domain Review, technical schematic.
Bewertung: a stark, b mittel. a gibt dem einen Blau eine zweite Aufgabe und macht den Teig zum Lebendigen im Bild, ohne dass eine Linie anders ist. b wirkt etwas schmutzig.

**F7 · Foto im Druckraster.** a: Halbton in Tinte. b: Halbton im Blau der Seite.
Bezug: Berghain und Ostgut Ton, Vintage Armani.
Bewertung: mittel. Es verbindet Foto und Zeichnung in einer Sprache. Bei 420 px Breite geht viel vom Brot verloren; das taugt für kleine Bilder und Vorschauen, nicht für das Bild oben.

**F8 · Die Zeichnung als Lichtpause.** a: blaue Linie auf Papier. b: helle Linie auf Blau.
Bezug: technical schematic, Architektur.
Bewertung: a mittel bis stark, b mittel. a ist ruhig und sofort verständlich. b ist laut; als einzelnes Blatt stark, auf einer ganzen Rezeptseite zu viel. Beide ändern den Charakter der Arbeitsschritte deutlich.

### Zeichnung

**F9 · Der Laib, auseinandergenommen.** Explosionszeichnung: Ohr, Kruste, Krume, Boden auf einer Achse, mit Positionsnummern und Liste.
Bezug: technical schematic, Parts of Four, Public Domain Review.
Bewertung: stark. Das ist die Idee der Seite, auf das Brot selbst angewandt. Neu gezeichnet; die Krume mit ihren Poren ist aus dem Kopf, nicht nach deinem Foto.

**F10 · Der Topf als Tafel, halb im Schnitt.** Links Ansicht, rechts Schnitt; Gusseisen schraffiert, Laib und Dampf darin, Buchstaben an Hinweislinien, Legende.
Bezug: Public Domain Review (Tafelwerk, Schraffur), technical schematic.
Bewertung: stark. Mehr Information als der Umriss von heute, gleiche Geometrie. Die Schraffur widerspricht der heutigen Regel „Schnitt durch Gusseisen ist schwarz gefüllt“; das müsste dann für alle Zeichnungen gelten.

**F11 · Linien, über die Ecke gezogen.** Der Rahmen des Blatts besteht aus vier Linien, die verschieden weit über die Ecken laufen.
Bezug: Architektur (Reißbrett), Wabi-Sabi.
Bewertung: mittel bis stark. Klein, sofort lesbar, passt zu E6a. Offen ist, wie es bei Blättern aussieht, die dicht nebeneinander stehen.

### Licht

**F12 · Hell-Dunkel am Foto.** a: Seitenlicht, der Rand versinkt. b: körniges Schwarzweiß.
Bezug: Chiaroscuro, Vintage Armani.
Bewertung: a stark, b mittel. a nimmt die Küche aus dem Bild und lässt den Laib stehen. Es bleibt eine Behandlung: Ein echtes Foto mit Seitenlicht wäre besser. In b fehlt die Farbe der Kruste, und die macht Appetit.

### Nachtrag zu Runde 1

**F-E4 · Gitter, sehr abgeschwächt.** a: nur verschoben, Linien weiß wie heute. b: verschoben und ganz schwach gedruckt (2,5 % und 5 % Tinte statt 6 % und 12 % in E4).
Bezug: Runde 1, E4.
Bewertung: a schwach (man sieht keinen Unterschied, es kostet aber auch nichts), b mittel.

**F-Staub · Mehlstaub im Grund.** a: Staub liegt still auf dem Beton, nicht auf den Blättern. b: Ein Teil treibt sehr langsam.
Bezug: Makro, Wabi-Sabi, Flamingo Estate (ein üppiges Element in strenger Umgebung).
Bewertung: a mittel bis stark, b mittel. Mein Vorschlag: nur auf der Mehl-Seite und im Mehl-Teil der Startseite. Die Bewegung in b ist so langsam, dass man sie kaum bemerkt; sie bringt wenig.

## Meine fünf

1. **F9**, die Explosionszeichnung des Laibs.
2. **F2a**, Sichtbeton als Grund.
3. **F10**, der Topf als Tafel im Halbschnitt.
4. **F6a**, der Teig als blaue Platte.
5. **F12a**, Hell-Dunkel am Foto.

Knapp dahinter: F-Staub a, F8a und F11.

## Offene Fragen

1. F2: Soll der neue Beton den heutigen ersetzen, oder nur an einer Stelle stehen?
2. F6a und F8a schließen sich aus (blauer Teig oder ganz blaue Zeichnung). Welche Richtung?
3. F10: Wenn die Schraffur gefällt, gilt sie dann für alle geschnittenen Teile (Schüssel, Topf in den Arbeitsschritten)?
4. F9: Wo stünde das Blatt? Ich sehe es bei den Fragen zu Kruste und Krume oder auf der Startseite unter dem Laib.
5. F12a: als Behandlung für alle Laib-Fotos, oder nur als Anstoß für ein neues Foto mit Seitenlicht?
6. F-Staub: nur auf der Mehl-Seite, oder überall?

## Dateien

- `src/aesthetik/echtheit-2/Echtheit2Page.astro`: die Seite.
- `src/aesthetik/echtheit-2/Pair.astro`: ein Paar.
- `src/aesthetik/echtheit-2/ExplodedLoaf.astro`, `PotCutaway.astro`: die zwei neuen Zeichnungen.
- `src/aesthetik/echtheit-2/geometry.ts`: Mehlstaub und Laib-Geometrie, mit festem Zufall.
- `src/aesthetik/echtheit-2/make-textures.mjs`, `assets/`: die Texturen.
- `tests/aesthetik-echtheit-2.spec.ts`: Tests.
