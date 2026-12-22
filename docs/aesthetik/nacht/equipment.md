# Nachtrunde N8: Equipment und Vernachlässigtes

> Was pH4 ist:
>
> - ein persönliches Notizbuch und eine Rezeptsammlung meiner eigenen, erprobten Sauerteig-Rezepte
> - optisch, stilistisch und ästhetisch verbindet es den Stil technischer Zeichnungen und eine brutalistische, minimalistische, moderne Ästhetik mit der traditionellen Handwerkskunst des Sauerteigbackens
>
> Ästhetik ist das wichtigste Wort. Nicht nur im Stil technischer Zeichnungen bleiben (das auch), sondern immer die Ästhetik der Seite im Blick haben: Brutalismus, Minimalismus, Inspiration aus Architektur, Mode und Kunst. Und im Kontrast dazu das Thema, die traditionelle Backkunst des Sauerteigs, in diese neue Ästhetik und technische Bildsprache übersetzen.

Auftrag (Valentin, 2026-12-22, wörtlich): „Equipment: Das wollte ich eh nochmal anpassen und überarbeiten. Generell: Vorschläge, alles nochmal zu verbessern, was ich jetzt ein bisschen vernachlässigt habe und was vom Stil vielleicht noch hinterherhängt.“

- Testseite: `/aesthetik/nacht/equipment/` (nur im Ästhetik-Build). Ansehen mit `PH4_AESTHETIK=1 npm run dev`.
- Code: `src/aesthetik/nacht/equipment/`. Test: `tests/nacht-equipment.spec.ts`.
- An der echten Seite ist nichts geändert.
- Bilder: `.shots/nacht/equipment/` (nicht im Repo). Die Durchsicht liegt in `…/audit/`.

## Teil 1: Equipment

### Was es heute gibt

- **Ort:** Startseite, „Was ich gelernt habe“, Gruppe „Erste Schritte“. Zwei Fragen:
  - „Was brauche ich am Anfang?“: dein Text in fünf Abschnitten, neben vier Abschnitten je eine Zeichnung (Glas, Topf, Löffel und Dough Whisk, Gärkorb).
  - „Welches Equipment benutze ich?“ (Entwurf): ein Satz, darunter ein Blatt mit acht Zeichnungen und Maßen.
- **Code:** `src/components/EquipmentFigure.astro` (zehn Zeichnungen), `EquipmentSheet.astro` (das Blatt), `src/lib/equipment.ts` (die Arten), Daten in `src/content/faq/general.md`.
- **Geschichte:**
  - Ideen-Runde I-05 b: Zeichnungen nach deinem Set (`incoming/equipment-set.png`), ohne Logos. Dazu die neue Frage mit deinen Maßen.
  - Einbau 11b: kein „·“ in den Etiketten. Einbau 16: Brotbackform als achte Zeichnung.
  - Stil-Runde: ein Topf für alle Zeichnungen, 11 cm hoch. Maßstab „Typologie“, 5 px pro cm.
  - Echtheit E9a: die Gärkörbe als ein gewickeltes Rohr.
  - FAQ-Überarbeitung FQ1: das Thema „Equipment“ ging in „Erste Schritte“ auf.
  - Alter Vermerk im Backlog: „Equipment page: photo, explanation, maybe an affiliate link per item.“
  - Nachtrunde N4-07: die Werkzeugwand als erster Blick.

### Befund

1. Zugeklappt sieht man nichts. Das Equipment ist die vierte Frage einer Gruppe.
2. Es steht an zwei Stellen. Die Zeichnungen sind in einer Antwort, deine Sätze dazu in einer anderen.
3. Die Zeichnungen sind reine Umrisse. Gusseisen, Blech und Rohr sehen gleich aus. Die Arbeitsschritt-Zeichnungen zeigen den Stoff längst.
4. Kein Rezept verweist darauf. In der Stückliste steht nur „gärkorb rund ø 22 cm“.
5. Am Handy ist das Blatt 1900 px lang, ein Teil pro Bildschirm.
6. Zu vier Teilen gibt es keinen Satz von dir: Gärkorb oval, Bräter, Brotbackform, Klinge.
7. Gärkorb oval und Bräter nennt kein Rezept.

### Vorschläge

Alle Namen, Maße und Sätze kommen aus den Daten der Seite (`tools.ts`). Deine Sätze sind Wort für Wort die aus „Was brauche ich am Anfang?“. Wo ein Satz fehlt, steht „notiz folgt“. Die Schritte findet der Bau im Rezepttext: Er sucht das Wort des Teils (Gärkorb, Topf, Form, einschneiden, „… min kneten“).

| Nr. | Name | Was | Aufwand |
| --- | --- | --- | --- |
| N8-01a | Bestand | Eigenes Blatt EQ-00. Oben alle acht Teile auf einer Linie, ein Maßstab. Darunter die Liste: Nummer, Name, Maße, dein Satz, Rezepte mit Schritt. Am Handy zu zweit nebeneinander, ein Tippen öffnet die Zeile. | etwa 1 Tag |
| N8-01b | Werkzeugwand mit Datenblatt | Abschnitt auf der Startseite. Schwarze Platte mit den Teilen, darunter das Datenblatt des gewählten Teils: Zeichnung in 10 px pro cm, Schriftfeld, dein Satz, Rezepte. | etwa 1 Tag |
| N8-01c | In der Frage, aufgeräumt | Bleibt, wo es ist. Das Blatt bekommt Nummern, Halbschnitte und die Rezept-Nummern. Am Handy zu zweit, das Blatt wird gut ein Drittel kürzer. | etwa ½ Tag |
| N8-02 | Halbschnitt | Die vier Gefäße links als Ansicht, rechts als Schnitt mit dem Teig darin. Nach den Regeln aus SPEC §12. | 2 bis 3 Stunden |
| N8-03 | Werkzeug in der Stückliste | Unter den Zutaten ein zweiter Teil mit den Stücken des Rezepts und ihrem Schritt. Ersetzt die Zeile mit dem Gärkorb. | etwa ½ Tag |

Die drei Orte schließen sich aus. N8-02 und N8-03 passen zu jedem.

### Meine Empfehlung

- **N8-02 zuerst.** Es kostet am wenigsten und holt das Equipment auf den Stand der anderen Zeichnungen.
- **N8-01a mit N8-03.** Das Equipment wird ein Blatt wie Starter und Mehl, und jedes Rezept führt dorthin. Die beiden Fragen bleiben und verweisen auf das Blatt.
- **N8-01b** ist das stärkere Bild. Es bringt aber ein weiteres schwarzes Feld auf die Startseite. N4 warnt davor, mehr als eines neben dem Dunkelfeld zu nehmen.

### Was zu beachten ist

- Der Teig im Bräter und in der Brotbackform ist neu gezeichnet. Bitte einmal ansehen.
- Der ovale Gärkorb bleibt die Ansicht von oben (E9a, von dir so genommen). Er steht deshalb als einziges Teil nicht „auf“ der Linie.
- Löffel und Dough Whisk sind nicht im Bestand. Sie stehen heute nur bei „Was brauche ich am Anfang?“.
- „andere menge“ steht heute im Fuß der Stückliste neben dem Gärkorb. Mit N8-03 braucht der Knopf einen neuen Platz. Im Entwurf ist der Fuß ausgeblendet.
- Die Suche nach dem Wort im Schritt ist einfach. Ein neues Rezept, das „Kastenform“ statt „Form“ schreibt, braucht eine Zeile mehr in `tools.ts`.

## Teil 2: Was dem Stil hinterherhängt

Maßstab: der Laib, das Typenschild, die Mehl-Seite mit dem Sieb, die Handnotizen. Angesehen: Start, alle sieben Rezepte, Starter, Mehl, Datenschutz, 404, Menü offen, Stückliste mit „andere menge“, Fragen offen, Link-Vorschau, Druckansicht, je bei 1280 und 390.

Sortiert danach, wie groß die Lücke ist und wie viele Leute sie sehen.

### Mit Entwurf auf der Testseite

| Rang | Nr. | Stelle | Was hinterherhängt | Aufwand |
| --- | --- | --- | --- | --- |
| 1 | N8-04 | Druckansicht eines Rezepts | Es gibt keine. Drucken aus dem Browser ergibt neun Seiten mit Menü, Schaltern und allen Bildern untereinander. | etwa ½ Tag |
| 2 | N8-05 | Link-Vorschau | Alle Seiten verschicken den Weizenlaib, auch Toast, Starter und Mehl. Die Wörter der Mehl-Karte sind von der alten Mehl-Seite. | 2 bis 3 Stunden |
| 3 | N8-06 | Menü | Es kennt nur Blätter und zeigt nicht, wo man ist. Fragen, „Über pH4“ und Datenschutz fehlen. | 2 bis 3 Stunden |
| 4 | N8-07 | Über pH4 | Seit Runde 11 unverändert. Sechs gleich schwere Absätze, kleine Überschrift. | etwa 2 Stunden |
| 5 | N8-08 | Impressum | Die Seite fehlt. `docs/livegang.md` empfiehlt sie. | 1 Stunde, mit deinen Angaben |

### Schon von einer anderen Seite der Nachtrunde abgedeckt

| Rang | Stelle | Was hinterherhängt | Wo |
| --- | --- | --- | --- |
| 6 | Leerer Fotorahmen im Rezeptkopf | Größte leere Fläche der Seite, am Handy fast der ganze erste Bildschirm. | N4-02 Maßblatt |
| 7 | Starter-Block der Startseite | Das Glas aus Zeichen ist das älteste Bild der Seite. | N2-01 Starter im Glas |
| 8 | Mehl-Seite, Kapitel 01 und 02 | Runde Karten mit dünnem grauem Rand, blaue Etiketten, blaue Links. | N3 Z-04, Z-07, Z-08 |
| 9 | Fußzeile und Seitenende | Zwei Links und ein Logo. Jede Seite hört einfach auf. | N3 Z-05, Z-06 |
| 10 | 404 | Der gestauchte Laib ist ein Rest der alten Fassung. | N4-09 |
| 11 | Datenschutz | Nur Text, kein eigenes Bild. | N4-08 |
| 12 | Leerer Krumen-Rahmen neben der Stückliste | Zweiter leerer Rahmen im ersten Bildschirm. | N2-02 Krume |
| 13 | Rezept am Handy | Viel Weg bis zum ersten Schritt. | N7 |

### Ohne Entwurf, als Hinweis

| Rang | Stelle | Was hinterherhängt | Vorschlag |
| --- | --- | --- | --- |
| 14 | „Was brauche ich am Anfang?“ | Die Zeichnungen stehen frei neben dem Text, ohne Linie und ohne Maß. | Geht mit N8-01a in den Bestand auf. Sonst: Zeichnungen auf eine gemeinsame Linie stellen. |
| 15 | Offene Antwort in „Was ich gelernt habe“ | Text auf dem Beton, 60 Zeichen breit, rechts leer. | Erst nach deiner Entscheidung zu N4-06 (Register) anfassen. |
| 16 | „Noch Fragen? →“ und „Zu allen Rezepten“ | Zwei Knöpfe untereinander am Ende von Starter und Rezept. | Mit N3 Z-06 (Nächstes Blatt) lösen. |
| 17 | Brote im Mehl-Finder | Andere Sprache als der Laib. | So lassen. Das Kruste-Raster ist eine von dir benannte Ausnahme (SPEC §12). |
| 18 | „genießen“ im Zeitplan | Blaues Feld, obwohl Blau misst oder wählt. | Mit N3 Z-07. |
| 19 | Legende des Zeitplans | Sehr kleine Muster-Felder, bei 768 px eng. | Felder so hoch wie der Balken der Mono-Zeile, 12 px. |
| 20 | Kopf des Arbeitsplans | „ag“ wird nirgends erklärt. | Ausschreiben („schritt“) oder beim ersten Mal ein Titel-Attribut. Text: deine Entscheidung. |
| 21 | Rezeptliste der Startseite | Stark. Es fehlt nur die Dauer. | Dauer in Mono am rechten Rand, wie im Menü-Entwurf N8-06. |
| 22 | „andere menge“ in der Stückliste | Kleiner blauer Link in 10 px, leicht zu übersehen. | Mit N3 Z-07 (Blau) und N8-03 neu setzen. |
| 23 | Sichtbare „entwurf“-Marken | 12 Marken, vor allem auf der Mehl-Seite. | Verschwinden mit deiner Text-Durchsicht (`docs/texte-durchsicht.md`). |
| 24 | Auswahlfarbe beim Markieren von Text | Farbe des Browsers. | Tinte auf Papier umgekehrt. Kleine Überraschung, gehört zu N9. |

### Zu den fünf Entwürfen

- **N8-04 Druckansicht.** Zwei Blätter, Tinte auf Weiß. Blatt 1: Kopf, Stückliste, Arbeitsplan im vollen Wortlaut, deine Notizen klein dabei. Blatt 2 (nicht gezeichnet): Zeitplan und Zeichnungen der Schritte. Gedruckt wird, was gerade gewählt ist. Das Bild „heute“ ist die erste Seite der echten Druckausgabe (`make-print-today.mjs`). Chrome macht daraus neun Seiten.
- **N8-05 Link-Vorschau.** Links bleibt alles. Rechts: Starter mit Typenschild, Mehl mit drei Tüten auf dem Regal, Rezept mit Foto zeigt das Foto unbeschnitten. Rezepte ohne Foto behalten den Laib. Das Datum auf dem Typenschild müsste auf der Karte fest sein (Tag des Baus).
- **N8-06 Menü.** Dauer jedes Brots am rechten Rand, ein Tintenquadrat vor dem Blatt, auf dem man steht, darunter eine kleine zweite Gruppe. Die drei Namen der Gruppe sind Arbeitswörter. EQ-00 steht nur mit N8-01a in der Liste.
- **N8-07 Über pH4.** Kein Wort geändert, keine Reihenfolge geändert. Überschrift groß, zwei Spalten, Foto unbeschnitten neben der Überschrift. Deine letzten zwei Sätze stehen in deiner Handschrift.
- **N8-08 Impressum.** Schriftfeld mit einem Feld pro Angabe. Anschrift und Kontakt sind Platzhalter. Was rechtlich hinein muss, steht in `docs/livegang.md`.

## Meine drei

1. **N8-02 Halbschnitt.** Wenig Arbeit, und das Equipment sieht danach aus wie der Rest der Zeichnungen.
2. **N8-01a Bestand**, zusammen mit N8-03. Alles zum Equipment an einem Ort, und jedes Rezept führt dorthin.
3. **N8-04 Druckansicht.** Die größte Lücke der Seite, an einem halben Tag zu.

## Fragen an Valentin

1. N8-01 Wo soll das Equipment stehen: (a) eigenes Blatt EQ-00, (b) Platte auf der Startseite, (c) in der Frage wie heute?
2. N8-01 Zu vier Teilen gibt es noch keinen Satz von dir (Gärkorb oval, Bräter, Brotbackform, Klinge). Schreibst du je einen? (ja / nein, die Zeile bleibt leer)
3. N8-01 Gärkorb oval und Bräter nennt kein Rezept. In welchen Broten benutzt du sie? (Rezept-Nummern)
4. N8-01 Löffel und Dough Whisk stehen heute nur bei „Was brauche ich am Anfang?“. Sollen sie in den Bestand? (ja / nein)
5. N8-02 Gefäße im Halbschnitt, links Ansicht, rechts Schnitt mit Teig? (ja / nein)
6. N8-03 Werkzeug als zweiter Teil der Stückliste? (ja / nein)
7. N8-04 Druckansicht bauen, zwei Blätter statt neun Seiten? (ja / nein, das PDF reicht)
8. N8-05 Jede Seite ihr eigenes Bild in der Link-Vorschau? (ja / nein)
9. N8-06 Menü: (a) Dauer am Rand, (b) kleine zweite Gruppe, (c) beides, (d) lassen?
10. N8-07 Über pH4: die letzten zwei Sätze mit der Hand? (ja / nein) Und zwei Spalten? (ja / nein)
11. N8-08 Impressum als eigene Seite in dieser Form? (ja / nein) Wenn ja: Anschrift und Kontakt brauche ich von dir.

## Grenzen

- Die Entwürfe der drei Orte und der Stellen N8-06 bis N8-08 sind Standbilder. Der Umschalter der Werkzeugwand und das Aufklappen am Handy sind nicht gebaut.
- Die Druckansicht ist ein gezeichnetes Blatt, kein Druck-Stylesheet. Blatt 2 fehlt.
- Die Bilder „heute“ sind die echten Seiten in einem Rahmen. Nur die Druckseite und die Link-Vorschauen sind Bilder.
- Safari ist nicht geprüft (WebKit startet hier nicht).
