# Nachtrunde N3: 20 % besser

Agent N3, Stand 2026-12-22. Testseite: `/aesthetik/nacht/zwanzig-prozent/` (nur im Dev-Modus und im Ästhetik-Build). An der echten Seite ist nichts geändert.

## Oberste Leitlinie

Wortlaut von Valentin (2026-12-19). Gilt vor allem anderen.

> Was pH4 ist:
>
> - ein persönliches Notizbuch und eine Rezeptsammlung meiner eigenen, erprobten Sauerteig-Rezepte
> - optisch, stilistisch und ästhetisch verbindet es den Stil technischer Zeichnungen und eine brutalistische, minimalistische, moderne Ästhetik mit der traditionellen Handwerkskunst des Sauerteigbackens
>
> Ästhetik ist das wichtigste Wort. Nicht nur im Stil technischer Zeichnungen bleiben (das auch), sondern immer die Ästhetik der Seite im Blick haben: Brutalismus, Minimalismus, Inspiration aus Architektur, Mode und Kunst. Und im Kontrast dazu das Thema, die traditionelle Backkunst des Sauerteigs, in diese neue Ästhetik und technische Bildsprache übersetzen.

## Auftrag

Valentin, 2026-12-22, sinngemäß: „"20 % besser": Schau auf die ganze Seite und zeig mir die Änderungen, die die Seite insgesamt nochmal deutlich besser machen, als Skizzen mit Vorher/Nachher."

Gesucht waren Hebel für die ganze Seite, keine einzelnen Stellen. Einzelne Stellen macht N4 (erster Eindruck), Bewegung N5, Zeichnungen N2, Texturen N1.

## Wie ich geschaut habe

- Alle Seiten bei 1280 und 390 px: Start, sieben Rezepte, Starter, Mehl, Datenschutz. Grundlage waren die Bilder der Gesamt-Durchsicht (`.shots/durchsicht/nachher/`) und ein eigener Build.
- Gemessen, nicht geschätzt:
  - jede Überschrift mit Größe, Zeilenhöhe und linker Kante;
  - jede Linie mit Stärke, Art und Farbe;
  - jede Stelle mit blauer Schrift;
  - der Weißraum vor jedem Großbuchstaben der Plakatschrift;
  - die Absätze, die auf ein einzelnes Wort enden.
- Jeden Hebel zuerst auf den echten Seiten ausprobiert und als Bild beurteilt. Zwei Ideen sind dabei gefallen (siehe unten).

## Was die Messung zeigt

| Thema | Befund |
| --- | --- |
| Größen | Abschnittsüberschriften: 40 px (Startseite „Dann das Mehl“, „Rezepte“), 56 px (Rezept, Starter), 72 px (Mehl, „Was ich gelernt habe“, „Über pH4“), 120 px („Erst der Starter“). Am Handy fast alle 34 px. |
| Abstände | Zwischen zwei Abschnitten: 120 px am Laptop, 30 px am Handy. Vor dem Fuß: 120 und 48 px. |
| Linien | Sechs Arten: Tinte 2 px, Tinte 1 px, Tinte mit 38 % Deckung (Arbeitsplan), Tinte mit 28 % (Stückliste), Betongrau 1 px (Mehl-Karten, Brotliste), Betongrau gepunktet (Führungslinien). Fragen: 2 px am Laptop, 1 px am Handy. |
| Blau | Schrift in Blau gibt es nur auf der Mehl-Seite (3 Mühlennamen, 9 Eiweißwerte, 16 Links) und beim Link „andere menge“. Sonst misst Blau oder zeigt die Wahl. |
| Kante | Plakatschrift hat vor einem geraden Stamm 0,04 em Weißraum (M, E, B, R …), vor W 0,017 em, vor A und V 0,01 em. Bei 126 px sind das bis zu 5 px. Das Logo der Startseite ist schon ausgeglichen (x = 34 statt 40). |
| Umbruch | Einzelnes Wort in der letzten Zeile: 47 Absätze auf sechs Seiten am Laptop, 49 am Handy. |
| Seitenende | Jede Seite endet mit Linie, kleinem Logo, zwei Links. Rezepte haben keinen Weg zum nächsten Rezept. |

## Die acht Hebel

Die Nummer ist die Rangfolge: Wirkung pro Aufwand, das Beste zuerst.

| Nr. | Name | Was sich ändert | Wo | Wirkung | Aufwand |
| --- | --- | --- | --- | --- | --- |
| Z-01 | Plakatgröße | Eine Größe für jede Abschnittsüberschrift: 72 px am Laptop, 44 px am Handy | Rezepte, Starter, Startseite; am Handy alle | groß | 1 h |
| Z-02 | Luft am Handy | 64 px zwischen Abschnitten statt 30, 80 px vor dem Fuß statt 48, Schritttext 17 statt 16 px | alle, nur Handy | groß | 0,5 h |
| Z-03 | Umbruch | `text-wrap: pretty` für Absätze, `balance` für Überschriften, Fragen und Vorspann | alle | mittel | 0,25 h |
| Z-04 | Linien aus Tinte | a: alle Linien Tinte, 2 px für Teile und Rahmen, 1 px für Zeilen. b: dazu eckige Karten auf der Mehl-Seite | Rezepte, Starter, Mehl, Fragen | mittel | 1 h |
| Z-05 | Schriftfeld am Fuß | Der Fuß als Schriftfeld: Logo, Blatt, Titel, Stand, alle neun Blätter | alle | groß | 0,5 Tag |
| Z-06 | Nächstes Blatt | Blatt davor und nächstes Blatt über dem Fuß, in der Schrift der Rezeptliste | Rezepte, Starter, Mehl | mittel | 2–3 h |
| Z-07 | Blau misst oder wählt | Namen, Werte und Links der Mehl-Seite und „andere menge“ in Tinte | Mehl, Stückliste | mittel | 0,5 h |
| Z-08 | Kante | Große Überschriften rücken um den Weißraum ihres ersten Buchstabens nach links | alle | klein | 1 h |

### Z-01 Plakatgröße

- Vorher: vier Größen für dieselbe Rolle. Rezept und Starter wirken neben der Mehl-Seite leiser. Auf der Startseite stehen „Dann das Mehl“ und „Rezepte“ mit 40 px unter „Erst der Starter“ mit 120 px.
- Nachher: 72 px und Zeilenhöhe 0,9 für jeden Abschnitt am Laptop, 44 px am Handy. Der Starter-Titel der Startseite bleibt größer, die Themen der Fragen (96 und 48 px) auch.
- Warum: Valentin zum Monolith: „Den oberen Bereich (Kopf) und die Plakatschrift finde ich sehr cool, auch auf der Rezeptseite.“ Hier kommt die Plakatschrift ohne die schwarzen Blöcke.
- Einbau: `--fs-display-xl` in `tokens.css` (56 → 72, am Handy 34 → 44), dazu die eigenen Größen in `index.astro` und `HomeFlourBlock.astro`.

### Z-02 Luft am Handy

- Vorher: Der Abstand zwischen Abschnitten ist am Handy ein Viertel des Laptops. Die Abschnitte stoßen aneinander.
- Nachher: 64 px, 80 px vor dem Fuß. Der Text der Arbeitsschritte 17 px.
- Preis: Die Startseite wird am Handy 3 % länger (7118 → 7320 px), das Weizenbrot 2 % (5961 → 6094 px).
- Einbau: `--section-gap` und `--page-end-gap` im Handy-Block von `tokens.css`, eine Zeile in `WorkPlan.astro`.

### Z-03 Umbruch

- Vorher: Im Arbeitsplan des Weizenbrots enden drei Schritte nacheinander auf ein einzelnes Wort („füttern.“, „ist.“, „dazu.“).
- Nachher: 47 → 17 solcher Zeilen am Laptop, 49 → 12 am Handy. Der Rest sind fast nur Marken „entwurf“ am Absatzende, die mit den Texten verschwinden.
- Kein Wort ändert sich, keine Höhe ändert sich (gemessen auf vier Seiten bei beiden Breiten).
- Einbau: zwei Regeln in `base.css`. Browser ohne `pretty` zeigen den Stand von heute.

### Z-04 Linien aus Tinte

- Vorher: sechs Arten von Linie, vier davon grau.
- Nachher a: jede Linie ist Tinte. 2 px, wo ein Teil beginnt oder etwas gerahmt ist. 1 px zwischen Zeilen. Gestrichelt heißt weiter „kommt noch“, gepunktet führt weiter vom Namen zum Wert.
- Nachher b: wie a, und die Karten der Mehl-Seite und das Mühlenvideo sind eckig.
- Warum: Richtung der Ästhetik-Runde: „Kühl bleibt und wird härter … Was in der Mitte liegt (halb weich, halb grau, halb rund), fällt weg.“
- Achtung: b nimmt die runden Karten aus Runde 7 zurück. Das ist Valentins Entscheidung, deshalb eine eigene Frage.
- Einbau: `--rule-soft` und `--rule-soft-sheet` in `tokens.css`, dazu `FaqItem.astro`, `menu-card.css`, `BreadList.astro`.

### Z-05 Schriftfeld am Fuß

- Vorher: Linie, Logo 20 px, zwei Links.
- Nachher: ein Schriftfeld über die ganze Breite, auf Papier, mit 2-px-Rahmen.
  - Oben: Logo, dann drei Felder `blatt`, `titel`, `stand`.
  - Unten: alle neun Blätter mit Code, das aktuelle unterstrichen. Rechts Datenschutz und GitHub.
  - Am Handy: Logo, die drei Felder, die Blätter in zwei Spalten mit 44 px Zeilenhöhe.
- Nichts ist erfunden: Code, Titel und Stand stehen heute am Anhänger. Auf Seiten ohne eigenes Datum steht der Monat des Builds.
- Startseite: `blatt` = „Start“, statt `titel` das Feld `blätter` = 9. Das ist eine Frage an Valentin.
- Einbau: `Footer.astro` neu. Die Fußzeile braucht die Liste der Blätter (wie `MorphNav`) und den Stand des Blatts.

### Z-06 Nächstes Blatt

- Vorher: Ein Rezept endet mit dem PDF.
- Nachher: eine Zeile über dem Fuß, links das Blatt davor, rechts das nächste, je mit Code und Name in 72 px (30 px am Handy). Reihenfolge wie im Menü: ST-00, MH-00, BR-01 bis BR-07. Das erste Blatt hat nur „nächstes“, das letzte nur „davor“.
- Einbau: eine kleine Komponente auf Rezept, Starter und Mehl.
- Die Startseite bekommt die Zeile nicht, sie ist die Liste selbst.

### Z-07 Blau misst oder wählt

- Vorher: 28 blaue Textstellen auf der Mehl-Seite.
- Nachher: Tinte. Links bleiben unterstrichen. Blau bleibt für Maßlinie, Pegel am Glas, Schalter, aktive Stufe, „ging schief“, „genießen“ und den Namen unter dem Zeiger.
- Einbau: `menu-card.css`, `FlourOverview.astro`, `PartsList.astro`, `HomeSheet.astro`.

### Z-08 Kante

- Vorher: „MEHL“ beginnt bei 126 px Schriftgröße 5 px rechts vom Code „MH-00“ und vom Text darunter.
- Nachher: Jede große Überschrift rückt um den Weißraum ihres ersten Buchstabens nach links (0,04 em vor einem Stamm, weniger vor W, A, V, T, S, Z).
- Die blaue Hilfslinie auf der Testseite zeigt den Seitenrand. Sie gehört nicht zum Vorschlag.
- Einbau: eine Regel in `type.css` und eine kleine Tabelle mit dem Weißraum je Anfangsbuchstabe. Der Anhänger am Titel rechnet mit der Breite des Titels und muss danach nachgemessen werden.

## Alles zusammen

Der Schalter „alles zusammen“ auf der Testseite legt Z-01, Z-02, Z-03, Z-04b, Z-05, Z-06, Z-07 und Z-08 gleichzeitig auf die Seite. Links steht die Seite von heute.

Geprüft mit allen Hebeln zusammen, auf Start, Weizenbrot, Starter und Mehl bei 1280 und 390 px: Keine Seite wird breiter als der Bildschirm.

## Mein Urteil

1. **Z-01 Plakatgröße.** Der größte Sprung für die kleinste Änderung.
2. **Z-05 Schriftfeld am Fuß.** Der einzige Hebel, der der Seite etwas Neues gibt: einen Schluss, der zur Bildsprache gehört.
3. **Z-02 Luft am Handy.** Am Handy ist die Seite heute am engsten.

Z-03 würde ich ohne Frage dazunehmen. Z-01 bis Z-04 und Z-07 sind zusammen ein halber Tag. Z-05 und Z-06 sind neue Bauteile und brauchen einen ganzen.

## Angesehen, nicht vorgeschlagen

- **Farben von Wand, Papier und Tinte:** seit dem Thema Rohbau stimmen die Abstände. Das Material der Flächen zeigt N1 (`/aesthetik/nacht/texturen/`).
- **Zahlen im Schritttext in Mono:** ausprobiert und verworfen. Der Absatz wird unruhig, und die Dauer steht schon rechts in Mono.
- **Striche zwischen Zahlen, festes Leerzeichen vor der Einheit:** beides setzt die Seite schon richtig (`src/lib/typography.ts`).
- **Kleine Mono-Schrift von 12 auf 13 px:** viele Felder sind in Zeichen gemessen, der Gewinn ist klein.
- **Nummern vor jedem Abschnitt:** wäre eine Nummer ohne Bedeutung.
- **Weniger Handnotizen pro Bildschirm:** Valentins Texte, Valentins Entscheidung.
- **Bildzeilen:** schwarzer Streifen unter Zeichnungen, Papierstreifen unter Fotos. Das ist schon eine Regel.

## Wie die Testseite gebaut ist

- `src/aesthetik/nacht/zwanzig-prozent/Page.astro`: die Seite und die Bühne. Zwei Rahmen mit den echten Seiten, gleicher Ursprung. Ansichten: zwei Laptops (1280 px, verkleinert), zwei Handys (390 px), ein Rahmen in ganzer Breite.
- `leverStyles.ts`: ein Stylesheet für alle Hebel. Jede Regel hängt an einem Wort im Attribut `data-zp` des gerahmten `<html>`.
- `frameLevers.ts`: setzt das Attribut, baut Schriftfeld (Z-05) und Blattzeile (Z-06) und nimmt sie wieder weg.
- `levers.ts`: die Texte der Karten und wohin die Bühne für jeden Hebel springt.
- Test: `tests/nacht-zwanzig-prozent.spec.ts`.
- Bilder: `.shots/nacht/zwanzig-prozent/` (nicht im Repo).

## Fragen an Valentin

1. Z-01 Plakatgröße: ja oder nein?
2. Z-02 Luft am Handy: ja oder nein? Auch der größere Schritttext?
3. Z-03 Umbruch: ja oder nein?
4. Z-04 Linien: a, b oder heute?
5. Z-05 Schriftfeld am Fuß: ja oder nein?
6. Z-05: Soll auf der Startseite im Feld „blatt“ das Wort „Start“ stehen: ja oder nein?
7. Z-06 Nächstes Blatt: ja oder nein?
8. Z-07 Blau nur zum Messen und Wählen: ja oder nein?
9. Z-08 Kante: ja oder nein?
