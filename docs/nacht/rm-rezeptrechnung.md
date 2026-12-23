# RM: Rezeptrechnung (Nachtprogramm Punkt 4)

Stand: 2026-12-23, Nacht. Nur geprüft, nichts an der Seite geändert. Grundlage: Build von `HEAD` (1fc7735) in einer eigenen Kopie, 7 veröffentlichte Rezepte (BR-08 ist nicht veröffentlicht), 150 PDFs.

Deine Mengen, Zeiten und Temperaturen sind gesetzt. Hier steht nur, ob die Seite richtig mit ihnen rechnet und ob Seite, Zeitplan und PDF dasselbe sagen.

## Zusammenfassung

| Bereich                                      | Ergebnis                                         |
| -------------------------------------------- | ------------------------------------------------ |
| (a) klare Fehler                             | **keine**                                        |
| (b) für dich                                 | 5 Punkte, alle klein (unten)                     |
| Mengen bei 0,5× / 0,75× / 1× / 1,5× / 2×     | stimmen überall, Rundung wie geplant             |
| Hydration, Salz, Starter                     | stimmen, gleich auf Seite und PDF                |
| Gesamtdauer „ca. … h“                        | alle 14 Pläne stimmen mit deiner Mittelwert-Regel |
| Ofenzeiten und Temperaturen                  | in Text, Dauerspalte, Zeitplan und PDF gleich    |
| Seite = Zeitplan = PDF                       | in allen 150 Kombinationen gleich                |
| Nichts vor 06:00, Ofen aus bis 22:00         | **keine Verstöße**                               |
| 2×-Zeile „backzeit pro laib wie bei 1×. …“   | in allen 20 Laib-PDFs vollständig, nicht abgeschnitten |

### Für dich (b)

1. **Hydration springt bei 0,75× um 1 Punkt.** Die Seite rechnet die Prozente aus den gerundeten Gramm, die in der Stückliste stehen. Bei 0,75× gibt das zwei Abweichungen. Landbrot (BR-01): 69 % bei 1×, 68 % bei 0,75×. Exakt sind es 68,50 %, das liegt genau auf der Rundungsgrenze. Halbvollkorn hell mit Weizen (BR-02): 72 % bei 1×, 71 % bei 0,75×, exakt 71,65 %. Dazu kommt Dinkel bei BR-02 (Standard und hell mit Weizen + Dinkel): ca. 20 % bei 1×, ca. 21 % bei 0,75×. Seite und PDF zeigen jeweils denselben Wert. Willst du, dass die Prozente bei jeder Menge gleich bleiben? Dann werden sie aus den Mengen bei 1× gerechnet (`src/lib/bakersFields.ts`, Zeile 110: `ingredient.amount` statt `scaleAmount(…)`). Wenn nicht, bleibt es so, wie es der Kommentar im Code festhält („aus den Gramm, wie sie in der Liste stehen“).
2. **Bei 2× zeigen Zeitplan und Dauer nur einen Backgang.** Der zweite Laib backt danach. Rechnet man ihn dazu, ist der Ofen in diesen Plänen am spätesten aus: BR-01 tag um 21:10, BR-02 tag um 20:46, BR-03 tag um 20:40, BR-04 tag um 21:16. Das ist alles vor 22:00, aber knapp. Wie lange der Topf zwischen den Laiben wieder heizen muss, ist nicht eingerechnet. In den An-einem-Tag-Plänen kommt sonst kein Kühlschrank vor, der Satz „der zweite laib wartet im kühlschrank“ steht dort trotzdem. Passt das so für dich?
3. **Saatenbrot bei 2×: „1 Handvoll“ Leinsamen für die Kruste.** Die Menge skaliert nicht mit, weil sie auf `fixed: true` steht (`br-04-saatenbrot.md`, Zeile 21). Bei 2 Laiben bleibt es also bei 1 Handvoll, bei 0,5× auch. Ist das so gewollt?
4. **Die Starter-Notiz „wenn ich 120 g brauche, mache ich etwa 200 g“ skaliert nicht mit.** Bei 2× steht in der Stückliste 240 g Starter, die Notiz nennt weiter 200 g. Als Erzählung aus deiner Küche ist das in Ordnung. Wer aber bei 2× genau 200 g ansetzt, hat zu wenig. Lassen oder ergänzen? Das ist dein Text, ich schlage keinen vor.
5. **Saatenbrot: der Handgriff „quellstück ansetzen, mehl + wasser mischen“ steht 15 min vor der Autolyse.** Nacht: 12:45, Autolyse ab 13:00. Tag: 11:15, Autolyse ab 11:30. Das Quellstück passt zeitlich: es kommt nach genau 1 h in den Teig, wie im Text steht. Nur „mehl + wasser mischen“ beginnt laut Balken erst 15 min später. Das ist kein Rechenfehler, nur die Notiz fasst zwei Handgriffe zusammen.

Nur als Hinweis, keine Frage: Bei BR-01 tag (bis 22:25), BR-04 tag (bis 22:28) und BR-05 tag (bis 22:23) endet das Auskühlen nach 22:00. Der Ofen ist dort jeweils schon vorher aus.

## Wie geprüft

- **Faktoren:** `SCALE_FACTORS = [0.5, 0.75, 1, 1.5, 2]` (`src/lib/scaling.ts`). Rundung: g und ml ab 20 auf ganze Einheiten, darunter auf 0,5. Alles andere wird auf eine Nachkommastelle gerundet, fest gesetzte Mengen (`fixed`) bleiben, wie sie sind.
- **Eigene Nachrechnung:** Alle Mengen, Hydrationen und Anteile habe ich unabhängig vom Code neu gerechnet. Die Regel ist deine (Starter 1:1:1, also die Hälfte Mehl und die Hälfte Wasser; Haferdrink zählt als Wasser; das Wasser im Quellstück zählt nicht). Das Ergebnis habe ich verglichen mit:
  - der Seite im Browser für jede Kombination `?variante=…&plan=…&menge=…` (150 Aufrufe): Stückliste, Menge, Korb, Hydration und Anteile, Dauer, jeder Schritt mit Text, Gramm, Dauer und Backhinweis;
  - der Druckseite und dem Text, der aus jedem der 150 PDFs gezogen wurde (pdfjs): Stückliste, Felder, jede Schrittzeile, Dauer, Uhrzeiten und Chips im Zeitplan.
- **Gegenprobe:** Mit absichtlich falscher Rundung meldet die Prüfung 74 Abweichungen. Sie findet also Fehler, wenn es welche gibt.
- **2×-Zeile:** Text im PDF geprüft und auf der Druckseite nachgemessen: zwei Zeilen, rechter Rand bei 426 px, Zone bei 518 px, nichts abgeschnitten. Dazu ein Blick auf den Ausschnitt von BR-02 tag 2×.

## BR-01 Weizenbrot

| Variante         | 0,5×  | 0,75× | 1×   | 1,5× | 2×   | Salz* | Starter** |
| ---------------- | ----- | ----- | ---- | ---- | ---- | ----- | --------- |
| Pain de Campagne | 67 %  | 67 %  | 67 % | 67 % | 67 % | 1,7 % | 21 %      |
| Weißbrot         | 68 %  | 68 %  | 68 % | 68 % | 68 % | 1,7 % | 21 %      |
| Landbrot         | 69 %  | **68 %** | 69 % | 69 % | 69 % | 1,7 % | 21 % |

| Plan       | Dauer    | nachgerechnet | Ofen 1×            | Ofen 2× (2. Laib) | früheste Handlung |
| ---------- | -------- | ------------- | ------------------ | ----------------- | ----------------- |
| über nacht | ca. 23 h | 22,6 h        | tag 2 08:40–09:25  | bis 10:10         | tag 2 07:55       |
| an einem tag | ca. 11 h | 11,1 h      | tag 1 19:40–20:25  | bis 21:10         | tag 1 08:00       |

Backen: 20 min mit Deckel bei 250 °C + 20–25 min ohne Deckel bei 220 °C = 40–45 min. Das ist im Text, im PDF, in der Dauerspalte (tag) und im Zeitplan gleich.

## BR-02 Halbvollkornbrot

| Variante              | 0,5× | 0,75× | 1×   | 1,5× | 2×   | Vollkorn | Dinkel        | Salz* | Starter** |
| --------------------- | ---- | ----- | ---- | ---- | ---- | -------- | ------------- | ----- | --------- |
| Dunkel Weizen + Dinkel | 72 % | 72 % | 72 % | 72 % | 72 % | ca. 55 % | ca. 20 % (0,75×: **21 %**) | 1,7 % | 21 % |
| Dunkel Weizen         | 73 % | 73 %  | 73 % | 73 % | 73 % | ca. 55 % | –             | 1,7 % | 21 %      |
| Hell Weizen + Dinkel  | 71 % | 71 %  | 71 % | 71 % | 71 % | ca. 55 % | ca. 20 % (0,75×: **21 %**) | 1,7 % | 21 % |
| Hell Weizen           | 72 % | **71 %** | 72 % | 72 % | 72 % | ca. 55 % | –          | 1,7 % | 21 %      |

| Plan         | Dauer    | nachgerechnet | Ofen 1×           | Ofen 2×   | früheste Handlung |
| ------------ | -------- | ------------- | ----------------- | --------- | ----------------- |
| über nacht   | ca. 22 h | 21,7 h        | tag 2 08:10–08:58 | bis 09:46 | tag 2 07:25       |
| an einem tag | ca. 10 h | 10,2 h        | tag 1 19:10–19:58 | bis 20:46 | tag 1 08:00       |

Backen: 20 + 25–30 min = 45–50 min, überall gleich.

## BR-03 Weizenroggenbrot

| Variante   | alle Faktoren | Vollkorn | Roggen   | Salz* | Starter** |
| ---------- | ------------- | -------- | -------- | ----- | --------- |
| Mischbrot  | 71 %          | ca. 28 % | ca. 18 % | 1,7 % | 21 %      |
| Bauernbrot | 72 %          | ca. 28 % | ca. 18 % | 1,7 % | 21 %      |

„Knapp 20 % Roggen“ im Untertitel passt: 115 g sind 20 % des Mehls im Teig und 18 % mit dem Mehl aus dem Starter.

| Plan         | Dauer    | nachgerechnet | Ofen 1×           | Ofen 2×   | früheste Handlung |
| ------------ | -------- | ------------- | ----------------- | --------- | ----------------- |
| über nacht   | ca. 22 h | 21,9 h        | tag 2 08:10–08:55 | bis 09:40 | tag 2 07:25       |
| an einem tag | ca. 10 h | 10,4 h        | tag 1 19:10–19:55 | bis 20:40 | tag 1 08:00       |

Backen: 15–20 + 25–30 min = 40–50 min, überall gleich.

## BR-04 Saatenbrot

| Variante | alle Faktoren | Vollkorn | Saaten  | Salz* | Starter** |
| -------- | ------------- | -------- | ------- | ----- | --------- |
| Standard | 70 %          | ca. 25 % | ca. 8 % | 1,7 % | 21 %      |

Die Gramm im Schritttext skalieren richtig mit, gleich wie in der Stückliste, zum Beispiel „30 g Leinsamen mit 60 g …“ → bei 0,75× „23 g … 45 g“, bei 2× „60 g … 120 g“, und „20 g Hanfsamen“.

| Plan         | Dauer    | nachgerechnet | Ofen 1×           | Ofen 2×   | früheste Handlung |
| ------------ | -------- | ------------- | ----------------- | --------- | ----------------- |
| über nacht   | ca. 23 h | 22,7 h        | tag 2 08:40–09:28 | bis 10:16 | tag 2 07:55       |
| an einem tag | ca. 11 h | 11,2 h        | tag 1 19:40–20:28 | bis 21:16 | tag 1 08:00       |

Quellstück → Teig: genau 1 h, wie im Text. Formen 35 + 5 min = 40 min im Balken. Backen 20 + 25–30 = 45–50 min.

## BR-05 Sauerteig-Toast

| Variante       | alle Faktoren | Vollkorn | Dinkel   | Butter   | Salz* | Starter** |
| -------------- | ------------- | -------- | -------- | -------- | ----- | --------- |
| Buttertoast    | 62 %          | –        | –        | ca. 10 % | 1,8 % | 27 %      |
| Dinkelvollkorn | 65 %          | ca. 42 % | ca. 30 % | ca. 10 % | 1,8 % | 27 %      |
| Weizenvollkorn | 65 %          | ca. 42 % | –        | ca. 10 % | 1,8 % | 27 %      |

Rundung bei kleinen Mengen: Salz bei 0,75× 6,75 → 7 g, Zucker 11,25 → 11,5 g, Kochstück-Mehl bei 0,5× 12,5 g. Das ist sinnvoll, die Abweichung bleibt unter 0,3 g.

| Plan         | Dauer    | nachgerechnet | Ofen 1×           | früheste Handlung |
| ------------ | -------- | ------------- | ----------------- | ----------------- |
| an einem tag | ca. 11 h | 10,9 h        | tag 1 19:45–20:23 | tag 1 08:00       |
| über nacht   | ca. 22 h | 22,4 h        | tag 2 11:00–11:38 | tag 1 11:00 / tag 2 08:00 |

Backen: 35–40 min mit Deckel bei 200 °C, überall gleich. Kühlschrank über Nacht 10–14 h, im Balken 12 h. Das passt jetzt zum Ablauf (der Punkt aus der Bäcker-Prüfung 2 ist erledigt).

## BR-06 Focaccia

| Variante | alle Faktoren | Salz* | Starter** |
| -------- | ------------- | ----- | --------- |
| Standard | 80 %          | 1,8 % | 24 %      |

Olivenöl in ml: 7,5 / 11,5 / 15 / 23 / 30 ml. Es zählt nicht zur Hydration, wie es deine Regel sagt.

| Plan         | Dauer    | nachgerechnet | Ofen 1×           | früheste Handlung |
| ------------ | -------- | ------------- | ----------------- | ----------------- |
| an einem tag | ca. 9 h  | 8,8 h         | tag 1 19:15–19:43 | tag 1 08:00       |
| über nacht   | ca. 21 h | 20,8 h        | tag 2 09:00–09:28 | tag 2 07:15       |

Backen: 25–30 min bei 220 °C, überall gleich.

## BR-07 Ciabatta

| Variante | alle Faktoren | Salz* | Starter** |
| -------- | ------------- | ----- | --------- |
| Standard | 82 %          | 1,8 % | 24 %      |

Das Restwasser mit dem Salz zählt zur Hydration. Die Schritttexte nennen „740 g Wasser“ und „60 g Wasser“ bei 2×. Die Zahl der Streifen passt zur Menge: keiner bei 0,5× und 0,75×, dann 2, 3 und 4. Die Notiz „teilen“ steht nur bei 1×, 1,5× und 2×.

| Plan         | Dauer    | nachgerechnet | Ofen 1×           | früheste Handlung |
| ------------ | -------- | ------------- | ----------------- | ----------------- |
| an einem tag | ca. 8 h  | 8,3 h         | tag 1 17:20–17:43 | tag 1 06:30       |
| über nacht   | ca. 21 h | 21,3 h        | tag 2 08:50–09:13 | tag 2 06:45       |

Backen: 10 min mit Dampf + 10–15 min = 20–25 min bei 240 °C, überall gleich. Die früheste Handlung von allen Plänen ist „nochmal füttern“ um 06:30 (BR-07 an einem Tag). Das ist nach 06:00.

\* Salz: geteilt durch das ganze Mehl, Starter-Mehl eingerechnet. Bei 0,75× liegt der Wert durch die 0,5-g-Rundung etwas höher (1,8–1,9 %).
\*\* Starter: geteilt durch das Mehl im Teig, ohne das Starter-Mehl.

## Weitere Befunde, alle in Ordnung

- **Zeitplan:** Jeder Abschnitt liegt mit seiner Länge im genannten Bereich, zum Beispiel Stockgare 5,25 h bei „5–6 h“. Jede Abschnittsdauer stimmt mit der Dauer des passenden Schritts überein. Auch die Tageszeit passt zum Schritt (Morgens, Mittags, Nachmittags, Abends).
- **PDF-Zeitplan:** Die Uhrzeiten auf der Leiste sind dieselben wie auf der Seite. Das PDF zeigt nur die Chips, für die auf dem schmalen Blatt Platz ist, zum Beispiel bei den Plänen über Nacht nur „starter über nacht“ und „kühlschrank“. Das ist so gebaut und widerspricht der Seite nicht.
- **PDF-Dauerspalte:** Beim Backschritt bleibt sie leer, weil die Zeiten in der Zeile selbst stehen. Den Zusatz „bei etwa 22 °C“ hat nur die Seite. Beides ist so gebaut.
- **Backhinweis pro Menge:** Seite und PDF zeigen ihn bei BR-01 bis BR-04 gleich: 0,5× „grob 10–15 min kürzer“, 0,75× „etwas kürzer“, 1,5× „grob 10–15 min länger“, jeweils mit „schätzung“; 2× der ganze Satz. Bei Toast, Focaccia und Ciabatta gibt es keinen Hinweis, dort ist `bakeTimeHint: false` gesetzt.
