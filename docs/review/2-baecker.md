# Review 2: Bäckermeister

Stand: 2026-12-18, Branch `review/agenten`. Nur gelesen, nichts geändert. Freier Speicher beim Start: 34 GB.

Geprüft: alle Rezepte in `src/content/recipes/*.md` (alle Varianten, beide Pläne, alle Schritte und Mengen), `src/content/starter/st-00-starter.md`, `src/content/faq/general.md`, `src/content/flours/flours.yaml`, die Texte aus `docs/TEXTE.md` und die gerenderten PDF-Blätter in `dist/pdf/` bei 2× (BR-01, BR-04, BR-05, BR-06, BR-07). BR-08 Baguette ist ein Entwurf (`published: false`) und nur kurz angesehen. Screenshots waren nicht nötig, die PDF-Texte reichten.

Die Rechnung geht davon aus, dass der Starter 100 % Hydration hat (1:1:1, so steht es auf der Starterseite). Von 120 g Starter sind also 60 g Mehl und 60 g Wasser.

## Kennzahlen (nachgerechnet)

| Rezept / Variante | Teig-Hydration inkl. Starter | Salz auf Gesamtmehl | Starter auf Mehl | vorvergärtes Mehl | Teiggewicht 1× |
|---|---|---|---|---|---|
| BR-01 Pain de Campagne | 66,9 % | 1,73 % | 20,9 % | 9,4 % | 1071 g |
| BR-01 Weißbrot | 67,7 % | 1,73 % | 20,9 % | 9,4 % | 1076 g |
| BR-01 Landbrot | 68,5 % | 1,73 % | 20,9 % | 9,4 % | 1081 g |
| BR-02 Dunkel W+D | 72,4 % | 1,73 % | 20,9 % | 9,4 % | 1106 g |
| BR-02 Dunkel W | 73,2 % | 1,73 % | 20,9 % | 9,4 % | 1111 g |
| BR-02 Hell W+D | 70,9 % | 1,73 % | 20,9 % | 9,4 % | 1096 g |
| BR-02 Hell W | 71,7 % | 1,73 % | 20,9 % | 9,4 % | 1101 g |
| BR-03 Mischbrot | 70,9 % | 1,73 % | 20,9 % | 9,4 % | 1096 g |
| BR-03 Bauernbrot | 72,4 % | 1,73 % | 20,9 % | 9,4 % | 1106 g |
| BR-04 Saatenbrot | 70,1 % (plus 60 g Quellwasser, gebunden) | 1,73 % | 20,9 % | 9,4 % | 1201 g mit Saaten |
| BR-05 Toast Butter | 62 % (Haferdrink als Flüssigkeit) | 1,8 % | 27 % | 12 % | 884 g |
| BR-05 Toast Dinkel / WVK | 65 % | 1,8 % | 27 % | 12 % | 899 g |
| BR-06 Focaccia | 80,4 % | 1,79 % | 24 % | 10,7 % | 1035 g |
| BR-07 Ciabatta | 82,1 % | 1,79 % | 24 % | 10,7 % | 1030 g |
| BR-08 Baguette (Entwurf) | 70,9 % | 1,82 % | 20 % | 9,1 % | 950 g |

Salz, Starteranteil und Hydration liegen überall im üblichen Bereich. Der Vollkornanteil passt zu den Angaben: BR-02 50 %, BR-03 20 % Roggen (passt zum Untertitel „20 % Roggen“), BR-02 Dinkel 23 %, Toast Dinkel 34 %.

## (a) Fachlich falsch oder riskant

### B-01 Backzeit-Hinweis bei 2× passt nicht zu „2 laibe“
- **Rezept/Seite:** BR-01 bis BR-04, Rezeptseite (Arbeitsplan, Backschritt) und PDF-Blätter `*-2x`.
- **Stelle:** Kopf der Stückliste „2 laibe, 2 gärkörbe“, im Backschritt darunter „TODO(valentin): grob 15–20 min länger, schätzung“ (`src/content/site.ts` › `BAKE_TIME_HINTS[2]`).
- **Befund:** Bei 2× backst du laut Stückliste zwei normale Laibe. Jeder Laib hat dann die Größe von 1× und braucht genau die Backzeit von 1×. Der Hinweis sagt aber 15–20 min länger.
- **Begründung:** Wer dem Hinweis folgt, backt einen 1,1-kg-Laib 60–65 min statt 40–45 min. Die Kruste wird zu dunkel bis verbrannt, die Krume trocken.
- **Vorschlag:** Bei 2× statt „15–20 min länger“: „backzeit wie bei 1×, pro laib“. Der Hinweis „länger“ passt nur zu 1,5× („großer laib“, dort sind „grob 10 min länger“ plausibel).
- **Quelle der Zahl:** Stückliste und Backzeit aus `br-01…br-04.md`, Hinweis aus `site.ts`; gesehen in `dist/pdf/br-01-weizenbrot-nacht-2x/` und `dist/pdf/br-04-saatenbrot-nacht-2x/`.

### B-02 Zwei Laibe, ein Topf: der zweite Laib wartet im Plan „An einem Tag“ zu warm
- **Rezept/Seite:** BR-01 bis BR-04, Plan „An einem Tag“, bei 2×.
- **Stelle:** „Stückgare im Gärkorb, bis eine Delle bei der Fingerprobe langsam zurückfedert. 1–1,5 h“, danach „Topf 50 min bei 250 °C vorheizen“, Backen 40–50 min.
- **Befund:** Im Arbeitsplan steht nicht, was mit dem zweiten Laib passiert. Mit einem Topf steht er nach seiner Stückgare noch etwa 50–60 min bei Raumtemperatur, bis der erste Laib fertig ist und der Topf wieder heiß ist.
- **Begründung:** Ein Laib, der seine Stückgare schon hinter sich hat, bekommt so eine Stunde zu viel. Er wird übergar, läuft breit und hat kaum Ofentrieb. Beim Plan „Über Nacht“ ist das kein Problem, da wartet der zweite Laib im Kühlschrank.
- **Vorschlag:** Ein Satz beim Backschritt, nur bei 2×: „zweiten laib in den kühlschrank, bis der erste fertig ist; topf 10 min nachheizen.“ Oder: „mit zwei töpfen gleichzeitig backen.“
- **Quelle der Zahl:** Zeiten aus den Plänen `tag` in `br-01…br-04.md`.

### B-03 Ciabatta: „2 Ciabatta“ in der Stückliste, „4 Streifen“ im Arbeitsplan
- **Rezept/Seite:** BR-07 Ciabatta, beide Pläne, Rezeptseite und PDF.
- **Stelle:** `loaf.yieldLabel: "2 Ciabatta"` (2×: „4 Ciabatta“), im Schritt: „In 4 Streifen teilen, auf Backpapier heben und leicht in die Länge ziehen.“ PDF 2×: „4 Ciabatta“ und „4 streifen“.
- **Befund:** Bei 1× sagt die Stückliste 2 Stück, der Arbeitsplan 4 Stück. Bei 2× entstehen nach dem Text 4 Streifen zu je etwa 510 g statt 8 Streifen oder 4 normale Stücke.
- **Begründung:** Je nach Teilung wiegt ein Ciabatta 255 g oder 515 g. Für 515 g sind 10 + 10–15 min bei 240 °C knapp, die Mitte kann klitschig bleiben. Bei 2× passen 4 große Streifen kaum auf ein Blech.
- **Vorschlag:** Den Schritt an die Stückzahl binden, zum Beispiel „pro ciabatta einen streifen“, oder die Streifenzahl mit der Menge mitskalieren. Die Ausbeute selbst ist dein offenes TODO (Standing note Runde 12), daher nur der Hinweis, dass Stückliste und Arbeitsplan dann zusammenpassen müssen.
- **Quelle der Zahl:** `br-07-ciabatta.md`, `dist/pdf/br-07-ciabatta-nacht-2x/`.

### B-04 Saatenbrot: 1,2 kg Teig im Gärkorb oval 25 × 15 cm
- **Rezept/Seite:** BR-04 Saatenbrot, Stückliste (Gärkorb-Zeile); in kleinerem Maß auch BR-01 bis BR-03 (siehe B-13).
- **Stelle:** „gärkorb rund ø 22 cm oder oval 25 × 15 cm“ bei 1201 g Teig (575 g Mehl, 385 g Wasser, 120 g Starter, 11 g Salz, 90 g Quellstück, 20 g Hanf) plus einer Handvoll Leinsamen außen.
- **Befund:** Ovale Gärkörbe 25 × 15 cm sind im Handel meist für etwa 750 g Teig ausgelegt, runde ø 22 cm für etwa 750 g bis 1 kg. 1,2 kg sind dafür zu viel.
- **Begründung:** Deine eigene FAQ („Mein Gärkorb ist eigentlich zu klein“) sagt: über zwei Drittel voll ist riskant, der Teig geht im Kühlschrank noch auf. Bei 1,2 kg ist der ovale Korb deutlich mehr als zwei Drittel voll. Der Teig kann überlaufen oder am Tuch kleben.
- **Vorschlag:** Für BR-04 einen größeren Korb nennen (zum Beispiel oval 28–30 cm oder rund ø 24–25 cm), oder die echten Maße deines Korbs nachmessen (steht ohnehin als `TODO(valentin): echte Maße` im Rezept).
- **Quelle der Zahl:** Teiggewicht nachgerechnet aus `br-04-saatenbrot.md`; Korbgrößen aus üblichen Herstellerangaben (Erfahrungswert, ohne Netz nicht nachgeprüft).

### B-05 Kochstück „auch schon am Vorabend“: ohne Kühlschrank-Hinweis
- **Rezept/Seite:** BR-05 Sauerteig-Toast, beide Pläne, Schritt Kochstück.
- **Stelle:** „25 g Mehl und 125 g Haferdrink unter Rühren erhitzen, bis eine dicke Paste entsteht (Kochstück). Abkühlen lassen. Das geht auch schon am Vorabend.“
- **Befund:** Es steht nicht da, wo das Kochstück über Nacht steht.
- **Begründung:** Gekochte Stärke mit Haferdrink ist ein guter Nährboden. Über Nacht bei Raumtemperatur (10–14 h) ist das nach den üblichen Hygieneregeln zu lang (gekochte Speisen nicht länger als etwa 2 h warm stehen lassen). Bei Wasser-Brühstücken ist das weniger kritisch, bei Pflanzendrink schon.
- **Vorschlag:** „Das geht auch schon am Vorabend, dann abgedeckt in den Kühlschrank und vor dem Mischen auf Raumtemperatur kommen lassen.“
- **Quelle der Zahl:** `br-05-sauerteig-toast.md`; Hygieneregel aus der allgemeinen Küchenpraxis.

## (b) Ungewöhnlich, funktioniert aber

### B-06 Gärzeiten ohne Bezugstemperatur
- **Rezept/Seite:** alle Rezepte, Stockgare und Stückgare; BR-05 „Stockgare warm“.
- **Stelle:** zum Beispiel BR-01: „Ab dem Starter gerechnet sind das etwa 5–6 h.“; BR-05: „Stockgare warm, bis der Teig etwa +50 % Volumen hat.“
- **Befund:** Keine Teig- oder Raumtemperatur. „Warm“ beim Toast ist nicht beziffert.
- **Begründung:** Bei 21 % Starter passen 5–6 h zu etwa 24–26 °C Teigtemperatur. Bei 20 °C dauert es eher 7–9 h. Deine Erkennungszeichen (+50 %, gewölbt, Blasen) fangen das auf, deshalb funktioniert es.
- **Vorschlag:** Einmal pro Rezept oder im Kopf: „zeiten gelten für ca. 24–26 °C teig“. Beim Toast: „warm (ca. 26–28 °C, z. B. ofen mit licht)“.
- **Quelle der Zahl:** Faustwerte aus der Praxis; Starteranteil nachgerechnet.

### B-07 Kühlschranktemperatur bei der kalten Stückgare fehlt
- **Rezept/Seite:** BR-01 bis BR-04 „Über Nacht“, BR-05, BR-06, BR-07 „Über Nacht“.
- **Stelle:** „Abgedeckt in den Kühlschrank. 12–14 h“ nach einer vollen Stockgare bis +50 %.
- **Befund:** Nach voller Stockgare und 12–14 h kalt ist der Spielraum klein. In einem Kühlschrank mit 7–8 °C wird der Laib übergar.
- **Begründung:** Die Zeiten funktionieren bei 4–5 °C. Viele Haushaltskühlschränke sind wärmer, vor allem in der Tür und oben.
- **Vorschlag:** „im kühlschrank bei ca. 4–5 °C, hinten unten“. Oder: „ist dein kühlschrank wärmer, die stockgare etwas früher beenden (+30–40 %)“.
- **Quelle der Zahl:** Praxiswert für Teigruhe kalt.

### B-08 Verhältnis der Vorabend-Fütterung steht nicht im Rezept
- **Rezept/Seite:** alle Pläne „Über Nacht“.
- **Stelle:** „Starter aus dem Kühlschrank nehmen und füttern.“ (Vorabend 21:00), nächste Fütterung 12,5 h später.
- **Befund:** Die Starterseite sagt für „nächster Morgen“ 1:5:5 (10–16 h). Im Rezept fehlt das. Wer 1:1:1 füttert, hat morgens einen Starter, der schon seit Stunden zusammengefallen ist.
- **Begründung:** Funktioniert trotzdem, weil morgens noch einmal gefüttert wird. Mit 1:5:5 ist der Starter aber morgens kräftiger.
- **Vorschlag:** „Starter aus dem Kühlschrank nehmen und füttern (1:5:5).“ Und beim Morgen-Schritt „(1:1:1)“. Das verbindet Rezept und Merkhilfe der Starterseite.
- **Quelle der Zahl:** `st-00-starter.md` › `feedGuide`; Zeiten aus den Plänen.

### B-09 Mehlangabe „T65/T55/550 S-Fit“ mit derselben Wassermenge
- **Rezept/Seite:** BR-02 Hell, BR-03 Mischbrot, BR-05 alle Varianten.
- **Stelle:** „Weizenmehl T65/T55/550 S-Fit“ mit einer Wassermenge (zum Beispiel BR-03 Mischbrot 390 g).
- **Befund:** Deine drei Mehle haben laut Mehltabelle 11,1 g, 14,1 g und 12 g Eiweiß. Das T55 nimmt deutlich mehr Wasser auf als das T65. Bei BR-01 hast du für genau diesen Unterschied eigene Wassermengen (365 / 370 g).
- **Begründung:** Es funktioniert, der Teig ist nur mal fester, mal weicher. Deine Entscheidung aus Runde 6 (Block 35) steht, das ist nur ein Hinweis.
- **Vorschlag:** Ein kurzer Satz bei der Mehlzeile, z. B. „mit dem T55 10 g wasser mehr“.
- **Quelle der Zahl:** `flours.yaml` (Eiweiß), `br-01-weizenbrot.md` (365 / 370 / 375 g).

### B-10 FAQ „Der Teig riss beim Dehnen“: 13 % gegen 12 % im Rezept
- **Rezept/Seite:** Startseite, FAQ Nr. 28 (Mehl); BR-06, BR-07 Stückliste; Kleingedrucktes unter den Mehlen.
- **Stelle:** FAQ: „Auf den Eiweißwert achten, nicht auf die Type. Mindestens 13 %.“ Rezept: „Weizenmehl T55, mind. 12 % Eiweiß“. Kleingedrucktes: „für eine höhere Hydration 12 bis 14 g“.
- **Befund:** Drei Stellen, zwei verschiedene Untergrenzen.
- **Begründung:** 12 % reichen für 80 % Hydration mit Dehnen und Falten. 13 % ist strenger als nötig, verunsichert aber, wenn das Rezept 12 % sagt. Die FAQ-Antwort ist ein Entwurf von Claude Code, kein Text von dir.
- **Vorschlag:** FAQ auf „mindestens 12 %“ angleichen.
- **Quelle der Zahl:** `general.md` Zeile 158, `br-06-focaccia.md`, `br-07-ciabatta.md`, `flours.yaml` › `finePrint`.

### B-11 Brotnamen nach den deutschen Leitsätzen
- **Rezept/Seite:** BR-02 Vollkornbrot, BR-03 Roggenmischbrot.
- **Stelle:** Titel „Vollkornbrot“ bei 50 % Vollkornmehl; Titel „Roggenmischbrot“ und Untertitel „20 % Roggen“.
- **Befund:** Nach den Leitsätzen für Brot und Kleingebäck braucht ein Vollkornbrot mindestens 90 % Vollkornerzeugnisse. Ein Roggenmischbrot hat mehr als 50 % Roggen. Mit 80 % Weizen und 20 % Roggen ist BR-03 dort ein Weizenmischbrot.
- **Begründung:** Für eine private Rezeptseite nicht rechtlich relevant, und der Untertitel nennt die 20 % ehrlich. Ein Bäcker stolpert aber über die Namen.
- **Vorschlag:** Wenn du willst: „Weizenbrot mit Vollkorn“ bzw. „Weizenmischbrot mit Roggen“, oder die Namen lassen und die Anteile wie bei BR-03 im Untertitel nennen (bei BR-02 „50 % Vollkorn“).
- **Quelle der Zahl:** Anteile nachgerechnet aus `br-02…`, `br-03…`; Grenzwerte aus den Leitsätzen (aus Fachwissen, nicht nachgeschlagen).

### B-12 Saatenbrot: Saatenseite oben, dann „leicht bemehlen“
- **Rezept/Seite:** BR-04, beide Pläne, Backschritt.
- **Stelle:** „mit der Saatenseite nach unten in den Gärkorb legen“, dann „Den Teig … stürzen, leicht bemehlen und oben etwa 1 cm tief schräg einschneiden.“
- **Befund:** Nach dem Stürzen liegt die Leinsamenkruste oben. Bemehlen ist dort unnötig, und beim Einschneiden schiebt die Klinge die Saaten oft nur zur Seite.
- **Begründung:** Funktioniert, sieht aber anders aus als beschrieben. Die Schritte sind aus dem Grundablauf übernommen.
- **Vorschlag:** „stürzen, nicht bemehlen, mit scharfer klinge durch die saatenschicht einschneiden“. Bei „Hanfsamen“ zusätzlich „geschält“ dazuschreiben, falls du geschälte nimmst (ungeschälte sind hart).
- **Quelle der Zahl:** `br-04-saatenbrot.md`.

### B-13 Gärkorb bei BR-01 bis BR-03: knapp beim ovalen Korb
- **Rezept/Seite:** BR-01, BR-02, BR-03, Stückliste.
- **Stelle:** „gärkorb rund ø 22 cm oder oval 25 × 15 cm“ bei 1071–1111 g Teig.
- **Befund:** Rund ø 22 cm passt. Oval 25 × 15 cm ist für etwa 1,1 kg an der oberen Grenze.
- **Begründung:** Funktioniert, wenn dein Korb tief genug ist; bei flachen Körben läuft der Teig über die zwei Drittel.
- **Vorschlag:** Beim Nachmessen (`TODO(valentin): echte Maße`) auch die Tiefe oder das Teiggewicht nennen, für das der Korb gedacht ist.
- **Quelle der Zahl:** Teiggewichte nachgerechnet; Korbgrößen Erfahrungswerte.

### B-14 „Großer Laib“ bei 1,5×: Topfgröße fehlt
- **Rezept/Seite:** BR-01 bis BR-04, 1,5×.
- **Stelle:** „großer laib“, „größerer gärkorb“, „backzeit grob 10 min länger“.
- **Befund:** 1,6–1,8 kg Teig passen nicht in jeden Gusseisentopf. Der Ikea-Topf aus der FAQ ist dafür eventuell zu klein.
- **Begründung:** Im zu kleinen Topf berührt der Laib Deckel oder Wand und reißt seitlich auf.
- **Vorschlag:** „großer laib: topf ab ca. 5 l / ø 26–28 cm“. Und als Backzeit-Hinweis 1,5×: „grob 10 min länger, kern 96–98 °C“.
- **Quelle der Zahl:** Teiggewicht 1,5 × 1071–1201 g; Topfgröße Erfahrungswert.

### B-15 Gar-Probe: Thermometer ohne Zielwert
- **Rezept/Seite:** FAQ Nr. 21 „Woran erkenne ich, dass das Brot fertig ist?“.
- **Stelle:** „Sicher geht es mit einem Thermometer, vor allem bei großen Laiben.“
- **Befund:** Es fehlt der Wert, auf den man messen soll.
- **Begründung:** Ohne Zahl hilft der Satz nicht. Die Antwort ist von Claude Code formuliert, nicht von dir.
- **Vorschlag:** „…mit einem Thermometer: ca. 96–98 °C im Kern, beim Toast ca. 92–95 °C.“
- **Quelle der Zahl:** gängige Kerntemperaturen für Weizen-Sauerteigbrot und Toast.

### B-16 Toast: Randnotizen zu Falten und Autolyse passen nicht
- **Rezept/Seite:** BR-05, beide Pläne.
- **Stelle:** Beim Knet-Schritt die Notiz „das salz gebe ich meistens direkt vor dem ersten falten dazu. das verteilt sich dann schon.“; beim Mischen „autolyse lasse ich meistens weg. starter kommt bei mir direkt mit rein.“ Variantennotiz: „Hier wird geknetet, nicht gefaltet.“
- **Befund:** Der Toast wird geknetet und hat keine Autolyse. Die beiden Notizen gehören zu den Laib-Broten. Beim Toast kommt das Salz ohnehin direkt mit dem Kneten.
- **Begründung:** Kein Backfehler, aber widersprüchlich für jemanden, der zum ersten Mal Toast backt.
- **Vorschlag:** Beide Notizen beim Toast weglassen oder durch einen Toast-Satz ersetzen (der Wortlaut ist deine Sache).
- **Quelle der Zahl:** `br-05-sauerteig-toast.md`; Platzierung siehe progress.md Block 19.

### B-17 Toast über Nacht: 1–2 h nach dem Kühlschrank ist kurz
- **Rezept/Seite:** BR-05, Plan „Über Nacht“.
- **Stelle:** „Morgens 1–2 h bei Raumtemperatur stehen lassen. Wenn zum Rand nur noch 1,5–2 cm fehlen, kommt der Deckel drauf.“ (vorher etwa 17 h im Kühlschrank, Schema 14:30 bis 07:30)
- **Befund:** Kalter Butterteig ist fest und kommt langsam in Gang. Im Plan „An einem Tag“ braucht die Stückgare warm 3–4 h.
- **Begründung:** Der Satz „wenn zum Rand nur noch 1,5–2 cm fehlen“ rettet es. Die Zeitangabe weckt aber falsche Erwartungen, und wer nach Uhr geht, bäckt untergar.
- **Vorschlag:** „1–2 h, oft auch länger (bis 3 h)“.
- **Quelle der Zahl:** Zeiten aus `br-05-sauerteig-toast.md`.

### B-18 Focaccia: dicker Teig in der Form, Backzeit knapp
- **Rezept/Seite:** BR-06, Backschritt.
- **Stelle:** „backform, ca. 30 × 20 cm“, 1035 g Teig, „Auf der untersten Schiene 22–25 min bei 220 °C backen.“
- **Befund:** Das sind etwa 1,7 g Teig pro cm², eine hohe Focaccia (gebacken 4–5 cm). Für diese Dicke sind 22–25 min bei 220 °C eher knapp.
- **Begründung:** Funktioniert in vielen Öfen. In schwächeren Öfen bleibt die Mitte feucht oder der Boden hell.
- **Vorschlag:** „22–25 min, bis der boden goldbraun ist (mit dem pfannenwender anheben)“ oder eine größere Form (z. B. 30 × 40 cm für eine flachere Focaccia).
- **Quelle der Zahl:** Teiggewicht und Fläche nachgerechnet.

### B-19 Dampf mit der Wasserschale, die schon beim Vorheizen im Ofen steht
- **Rezept/Seite:** BR-07 Ciabatta, Backschritt; FAQ Nr. 29 („eine Schale Wasser im Ofen, so wie beim Ciabatta“).
- **Stelle:** „Den Ofen mit Blech und einer Schale Wasser auf 240 °C vorheizen…“
- **Befund:** Valentins Methode, kein Fehler. Ein Großteil des Wassers verdampft schon beim Vorheizen; beim Einschießen ist weniger Dampf da als mit heißem Wasser auf ein vorgeheiztes leeres Blech (so machst du es beim Baguette).
- **Begründung:** Funktioniert, die Kruste wird nur etwas matter und der Ausbund kleiner.
- **Vorschlag:** Optional: „schale erst beim einschießen mit heißem wasser füllen“. In der FAQ Nr. 29 dazuschreiben, dass ohne Topf auch ein mitvorgeheiztes Blech oder ein Backstein nötig ist.
- **Quelle der Zahl:** `br-07-ciabatta.md`, `br-08-baguette.md`.

### B-20 Starter „in den Ofen, Licht an“
- **Rezept/Seite:** Starterseite, Randnotiz bei „Temperatur und Zeit“.
- **Stelle:** „Starter in den Ofen und Licht an. Bei 26–28 °C erreicht der Starter oft schon nach 2–3 h seinen Peak.“
- **Befund:** Valentins Methode, funktioniert. Zwei bekannte Fallen: Manche Ofenlampen heizen auf über 30 °C, und wer den Starter vergisst, heizt ihn mit dem Topf mit vor (Glas kann springen).
- **Begründung:** Häufiger Anfängerfehler, nicht theoretisch.
- **Vorschlag:** Ein kurzer Zusatz wie „tür einen spalt offen lassen; zettel an den ofen, bevor du vorheizt.“
- **Quelle der Zahl:** `st-00-starter.md`.

### B-21 Leinsamen-Quellstück über Nacht bei Raumtemperatur
- **Rezept/Seite:** BR-04, Plan „Über Nacht“.
- **Stelle:** Quellstück am Vorabend um 21:00, eingearbeitet am nächsten Tag nach etwa 19–20 h.
- **Befund:** Mit kochendem Wasser angesetzt und nur Wasser plus Saat: in Bäckereien üblich, funktioniert. Bei warmer Küche im Sommer kann es nach so langer Zeit säuerlich riechen.
- **Begründung:** Geringes Risiko, nicht vergleichbar mit B-05.
- **Vorschlag:** „im sommer nach dem abkühlen in den kühlschrank“.
- **Quelle der Zahl:** Schema BR-04 `nacht` (Ticks 0 bis 16,75).

### B-22 FAQ-Antworten, die fachlich nur halb passen
- **Rezept/Seite:** Startseite, FAQ Nr. 18, 22, 13.
- **Stelle und Befund:**
  - Nr. 18 „Wann wird der Toast gebacken, damit er mild bleibt? Am selben Tag. Kräftig kneten (Fenstertest), beim Formen die Luft herausdrücken und eng aufrollen.“ Der zweite Teil hat mit mild oder sauer nichts zu tun (Entwurf von Claude Code). Vorschlag: nur „Am selben Tag, warm geführt.“
  - Nr. 22 „…den Deckel im Ofen ein paar Minuten früher abnehmen.“ Feuchte Krume kommt meist von zu kurzer Backzeit. Wirksamer: insgesamt 5–10 min länger backen oder auf Kerntemperatur prüfen. Valentins Text, deshalb nur als Hinweis.
  - Nr. 13 „…genauso wie den Topf. Hau lieber etwas zu viel Mehl drauf“: Valentins Methode, kein Fehler. Mehl im 250 °C heißen Topf qualmt und wird bitter. Alternativen: grober Grieß oder Backpapier.
- **Begründung:** Keine Brote misslingen dadurch, aber ein Profi würde die Ursachen anders gewichten.
- **Quelle der Zahl:** `general.md`, Herkunft laut `docs/FAQ-REVIEW.md`.

### B-23 Toast 2×: „3 gleich schwere Stücke“
- **Rezept/Seite:** BR-05, 2× („2 Toastbrote“), Rezeptseite und PDF.
- **Stelle:** „Den Teig in 3 gleich schwere Stücke teilen … in die gefettete Form legen.“
- **Befund:** Bei 2 Toastbroten müssten es 6 Stücke sein, 3 pro Form.
- **Begründung:** Die meisten verstehen das von selbst. Wörtlich genommen sind es 3 Stücke à 590 g für eine Form.
- **Vorschlag:** „3 gleich schwere stücke pro form“.
- **Quelle der Zahl:** `dist/pdf/br-05-sauerteig-toast-tag-2x/`.

### B-24 Französische Typen ohne deutsche Entsprechung
- **Rezept/Seite:** Startseite „Mehle“ und „Welches Mehl ergibt welches Brot?“.
- **Stelle:** „T55“, „T65“ (Molen de Windotter) neben „550 S-Fit“, „1050“.
- **Befund:** Die Typen sind richtig benannt, aber es fehlt eine Brücke für Leser in Deutschland, die kein T65 bekommen. Grob: T55 ≈ 550, T65 liegt zwischen 550 und 812, 1050 ≈ T110. Dein Kleingedrucktes („zeigt das Eiweiß und nicht die Type“) stimmt; das Windotter-T55 ist mit 14,1 g nur wegen des zugesetzten Glutens so stark, ein normales T55 hat etwa 10–11 g.
- **Begründung:** Wer im Laden „T55“ kauft, bekommt fast nie 14 g Eiweiß. Für Focaccia und Ciabatta steht deshalb zu Recht „mind. 12 % Eiweiß“ dabei.
- **Vorschlag:** Optional eine Zeile im Kleingedruckten mit den groben Entsprechungen.
- **Quelle der Zahl:** Aschegrenzen der deutschen und französischen Mehltypen (Fachwissen), Eiweiß aus `flours.yaml`.

## (c) Geschmackssache

### B-25 Autolyse mit späterem Starter und Salz, Salz direkt vor dem ersten Falten
- **Rezept/Seite:** BR-01 bis BR-04, BR-07, BR-08.
- **Stelle:** „Mehl und Wasser mischen und ruhen lassen (Autolyse)…“, Notizen „autolyse lasse ich meistens weg“ und „das salz gebe ich meistens direkt vor dem ersten falten dazu“.
- **Befund:** Valentins Methode, kein Fehler. Plan und Notiz zeigen zwei Wege, beide funktionieren.
- **Vorschlag:** Keiner.

### B-26 „Pain de Campagne“ ohne Roggen oder Vollkorn
- **Rezept/Seite:** BR-01, Variante `malzig`.
- **Stelle:** Name „Pain de Campagne“, Mehle „T65 + T55“.
- **Befund:** Ein klassisches Pain de Campagne hat meist etwas Roggen oder ein dunkleres Mehl. Mit T65 und T55 ist es eher ein Pain au levain. Die Namen sind laut Rezept Arbeitstitel.
- **Vorschlag:** Nur falls du den Namen ohnehin noch änderst.

### B-27 Kleine Unterschiede zwischen FAQ und Rezepten
- **Rezept/Seite:** FAQ Nr. 9, BR-07; Mehltabelle, BR-05 Dinkel.
- **Befund:** FAQ „Bei hellem Teig etwa 50 %“, Ciabatta „An einem Tag“ geht bis +70 % (für Ciabatta richtig so). Mehltabelle „Dinkelvollkorn bis ca. 30 %“, Toast Dinkel hat 34 % (in der Toleranz von „ca.“). Schreibweise „Weizenmehl 1050“ (BR-02) und „Weizenmehl Type 1050“ (BR-01, BR-03).
- **Vorschlag:** Nichts nötig; bei Gelegenheit die Schreibweise vereinheitlichen.

### B-28 Baguette (Entwurf, nicht veröffentlicht)
- **Rezept/Seite:** BR-08.
- **Befund:** Zahlen plausibel: 70,9 % Hydration (die Notiz im Quelltext sagt „ca. 72 %“), 2 % Salz auf Mehl, 3 × ca. 315 g, 250 °C mit Dampf, dann 230 °C, zusammen ca. 22 min. Formen und Schneiden sind fachlich korrekt beschrieben.
- **Vorschlag:** Keiner, bis du es selbst gebacken hast.

## Gesamteindruck

Die Rezepte sind fachlich solide: Hydration, Salz (1,7–1,8 % auf Gesamtmehl) und Starteranteil (rund 21 %) liegen im üblichen Bereich, die Backtemperaturen und Topfzeiten passen zu Laiben von etwa 1,1 kg, und die Starterzeiten (1:1:1 3–6 h, 1:3:3 8–12 h, 1:5:5 10–16 h) sind auf Starterseite, FAQ und Rezepten einheitlich. Die echten Probleme kommen fast alle aus dem Mengen-Umschalter: Bei 2× passen Backzeit-Hinweis, Topf-Ablauf und Stückzahl beim Ciabatta nicht zu „2 laibe“ bzw. „2 Ciabatta“. Dazu kommen ein zu kleiner Gärkorb fürs Saatenbrot und ein Hygiene-Satz beim Kochstück. Viele Punkte unter (b) sind fehlende Bezugswerte (Teigtemperatur, Kühlschrank, Kerntemperatur, Fütterungsverhältnis am Vorabend), die mit einem halben Satz behoben wären. Deine eigenen Methoden (Salz vor dem ersten Falten, Autolyse oft weglassen) sind keine Fehler.
