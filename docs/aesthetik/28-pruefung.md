# 28 – Prüfung aller Fassungen (Ästhetik-Runde, Agent 28)

Stand: 2026-12-21. Geprüft wurden alle 66 Fassungen, die 3 Farbthemen und die Leitkombination aus `25-auswahl.md`, jeweils bei 1512 × 860 und 390 × 844 (Telefon). Maßstab ist pro Fassung die Zeile „Gelungen, wenn“ in `25-auswahl.md`, dazu: kein seitliches Überlaufen, keine Konsolenfehler, Fokus sichtbar, reduzierte Bewegung respektiert, AA-Kontrast für Fließtext, kein Text, keine Menge, keine Zeit und keine Temperatur von Valentin verändert.

## Oberste Leitlinie

Wortlaut von Valentin (2026-12-19). Gilt vor allem anderen.

> Was pH4 ist:
>
> - ein persönliches Notizbuch und eine Rezeptsammlung meiner eigenen, erprobten Sauerteig-Rezepte
> - optisch, stilistisch und ästhetisch verbindet es den Stil technischer Zeichnungen und eine brutalistische, minimalistische, moderne Ästhetik mit der traditionellen Handwerkskunst des Sauerteigbackens
>
> Ästhetik ist das wichtigste Wort. Nicht nur im Stil technischer Zeichnungen bleiben (das auch), sondern immer die Ästhetik der Seite im Blick haben: Brutalismus, Minimalismus, Inspiration aus Architektur, Mode und Kunst. Und im Kontrast dazu das Thema, die traditionelle Backkunst des Sauerteigs, in diese neue Ästhetik und technische Bildsprache übersetzen.

## Wie geprüft wurde

- **Pro Fassung und Breite** eine kurze, gescriptete Tour auf der Seite, auf der die Fassung am besten zu sehen ist (scrollen zum Element, Umschalter, Menü, Stückliste, Pfeile, Zeigen). Dieselbe Tour einmal ohne und einmal mit Schalter. An festen Stellen je ein Bild, nebeneinander als „heute | Fassung“ (`.shots/aesthetik/28-check/shots/<fassung>/cmp-*.png`). Alle Bilder habe ich mir angesehen.
- **Automatisch pro Tour:** Konsolen- und Seitenfehler, fehlgeschlagene Anfragen, seitliches Überlaufen an jedem Bild, Wörter im `main` vor und nach dem Schalter (jedes Wort von heute muss im Dokument bleiben), Texte unter AA gegenüber heute.
- **Bewegung, reduzierte Bewegung, axe, 44 px am Telefon:** über die Tests der Umsetzer in der vollen Suite (Projekte `*-reduced` laufen jede Fassung mit reduzierter Bewegung), dazu die Videos.
- **Ergebnis der Automatik:** 0 Konsolenfehler, 0 × seitliches Überlaufen, in keiner Fassung fehlt ein Wort von Valentin im Dokument. Gemeldete Wortverluste waren nur die Zeichen des ASCII-Glases (2203, 2306, Leitkombination; das Glas besteht aus anderen Zeichen, gewollt) und bei 2402c die Großschreibung der Fragen (sie stehen dort als normaler Text, gewollt). Gemeldete Kontraste unter AA waren bis auf einen (2402c, behoben) Fehlmeldungen der Messung: Schrift in Papierfarbe auf einem schwarzen Feld, dessen Hintergrund die Messung nicht sieht (Kopf von 2206b, schwarzes Feld der Notizöffnung, Zwischenbild von 2302c).

## Ergebnis

- **ok:** 62 Fassungen, 3 Themen, Leitkombination.
- **nachgebessert:** 4 Fassungen, je 1 Anlauf (2308b, 2406b, 2402c, 2209a), dazu der Test von 2311b.
- **nicht gelungen:** keine.

| Fassung | Ergebnis | Notiz |
|---|---|---|
| `?thema=1` Rohbau | ok | Wand dunkler, Blatt heller, Blau bleibt. |
| `?thema=2` Rauch | ok | Ton in Ton, Wand wie Putz. |
| `?thema=3` Gusseisen | ok | Keine dunkle Schrift auf dunkler Wand gefunden, Akzent Kruste und Malz, Fotos unverändert. Der schwarze Kopf der Stückliste verliert auf der dunklen Wand seine Wirkung (erwartet, siehe 25). |
| 2201a Beton, Korn | ok | Korn aus der Nähe, aus der Ferne ruhig. |
| 2201b Beton, Korn und Fuge | ok | Fuge über die volle Breite zwischen den Abschnitten. |
| 2202a Laib, Licht | ok | Licht von links oben, Schnitt als dunkelste Stelle, Maßlinie und Notiz bleiben an ihrem Platz. |
| 2202b Laib, Punktierstich | ok | Ringe als Punktreihen mit Lücken. |
| 2202c Laib, Raster | ok | Raster flimmert bei 390 nicht. |
| 2202d Laib, Schnittstapel | ok | Liest sich als Objekt auf der Standlinie. Die Profile erinnern von weitem an ein Drahtmodell; das ist die Fassung, kein Fehler. |
| 2203a Glas, Kontrast und Skala | ok | |
| 2203b Glas, vier Zeichen | ok | Legende als Entwurf markiert. |
| 2203c Glas gezeichnet | ok | Linie und Zeichen passen, „×2“ die eine blaue Linie, Stufe als Wort am Glas. |
| 2204a Backschritt, schwarzer Kopf | ok | Ein schwarzes Feld mit „Tag 2“ und 250°. |
| 2204b Backschritt ganz schwarz | ok | Notiz unter dem Band. Neben dem schwarzen Kopf der Stückliste sind es zwei schwarze Flächen auf einem Bildschirm, aber nicht auf derselben Höhe. |
| 2205a Mehl-Blatt eckig | ok | Blau nur noch in der gewählten Zeile. |
| 2205b Mehl-Blatt wie Stückliste | ok | „Eiweiß“ bleibt in jeder Zeile, kein neuer Spaltenkopf. Viele schwarze Köpfe untereinander, das gehört zur Fassung. |
| 2206a Anhänger, Linie und Schnur | ok | Unterschied zu heute klein (Öse, Schnur). |
| 2206b Chargenzettel | ok | Keine neue Angabe. Der kleine Laib im Anhänger entfällt in dieser Fassung. |
| 2207a „foto folgt“ als Rahmen | ok | |
| 2207b „foto folgt“ als Marke | ok | |
| 2208a Schildzeile | ok | Als Entwurf markiert. |
| 2208b Schild | ok | Schiebt bei 1512 × 860 die Linie „ST-00“ etwas tiefer (Notiz von 26). |
| 2209a Kantenregel | nachgebessert (1) | Karten bei 0 px, wie verlangt. Nachbesserung: der Link „ausprobieren“ zeigte auf `/#mehl`, den es nicht gibt; jetzt `/#mehle`. |
| 2210a Notizen als Marke | ok | Marke öffnet die Notiz an ihrem Platz, jeder Notiztext steht im Dokument. |
| 2211a Zeitplan schärfer | ok | |
| 2211b zwei Schwärzen | ok | Kühlschrank schwarz mit Punktraster, Ofen mit Rille, Legende geht mit. |
| 2212a Nummer an der Zeichnung | ok | Nummer ist die Arbeitsgang-Nummer (z. B. „090“). |
| 2212b Schraffur für Eisen | ok | Schraffur bei 390 scharf, kein Flimmern im Bild. |
| 2301a Überschrift, Kante | ok | Im Video beurteilt. |
| 2301b Überschrift, Schnitt | ok | Im Video beurteilt. |
| 2302a Seitenwechsel, Blatt | ok | Kein Blau mehr. |
| 2302b Seitenwechsel, Schnitt | ok | |
| 2302c Seitenwechsel, Klappe | ok | Zeile „BR-01 · weizenbrot“ in der Mitte, wirkt wie ein Halt. |
| 2303a Kasten, harter Schritt | ok | Behält den 1,5-s-Takt der Seite (Notiz von 26). |
| 2303b Kasten, erstes Bild gezeichnet | ok | |
| 2304a Zählwerk | ok | Mengen nach dem Wechsel richtig (580 g, 570 g, 750 g, 240 g, 22 g bei 2×). |
| 2304b Umschalter springen | ok | |
| 2305a Laib ohne Blenden | ok | |
| 2305b Einschnitt geht auf | ok | |
| 2306a Glas, ruhige Zeichen | ok | |
| 2306b Glas, Blasen steigen | ok | |
| 2307a Anhänger klingt ab | ok | |
| 2307b Anhänger losgelassen | ok | |
| 2308a Schublade gerade | ok | |
| 2308b Schublade | nachgebessert (1) | Fehler: Im offenen Menü blieben Focaccia und Ciabatta dauerhaft unsichtbar (das Einrasten der Zeilen endete durch eine Rundung knapp vor seinem Ende). Jetzt sind die Zeilen nur während ihres Schritts verborgen; der Test prüft jede Zeile. |
| 2309b Hover zwei Stellungen | ok | |
| 2309c Hover Eisen | ok | Gezeigte Zeile schwarz mit Papierschrift, auch im Menü. |
| 2310a Maßlinie und kürzere Texte | ok | |
| 2311a Fotos am Schnitt | ok | Am Telefon gibt es kein Krumenfoto; der Schnitt wirkt dort nur am großen Foto. |
| 2311b mit Stempel | ok, Test nachgebessert | Der Test griff zuerst eine verborgene Marke aus Bereich A (Schild unter dem Laib, Legende des Glases); er nimmt jetzt die erste Marke der Seite selbst. |
| 2312a Takt kürzer | ok | |
| 2312b Takt gerade | ok | |
| 2312c Takt in Rasten | ok | Nur allein zeigen (25). |
| 2401a Protokoll-Schrift Tinte | ok | Unterschied klein. |
| 2401b Protokoll-Schrift dicht | ok | |
| 2402b Größensprung | ok | |
| 2402c Verzeichnis | nachgebessert (1) | Fehler: Beim Zeigen wurde die Frage (20 px, Schibsted 500) blau, auf dem Beton 4,36 zu 1, also unter AA. Jetzt bleibt sie Tinte, das Blau ist eine 2-px-Linie darunter. |
| 2403a Caveat | ok | Notizen lesbar, nichts überdeckt Text. |
| 2403b Reenie Beanie | ok | |
| 2403c Covered By Your Grace | ok | |
| 2404a Tabellenziffern | ok | Unterschied klein. |
| 2405a Laufweite dezent | ok | |
| 2405b Laufweite mittel | ok | |
| 2406a Menü mit Code | ok | |
| 2406b Menü als Rezeptliste | nachgebessert (1) | Fehler: Am Telefon brach bei Roggenmischbrot die Dauer in eine zweite Zeile (2 px zu breit). Spalten etwas enger, jetzt passt jede Zeile. |
| 2407a Ein Etikett | ok | Nur „ging schief“ gefüllt. |
| 2408a Lesetext 500 | ok | |
| 2409a Display 800 | ok | |
| 2409b Unterzeilen Display 400 | ok | Bei 390 lesbar. |
| Leitkombination | ok | Stimmig. Laib 2202b mit 2305b, gezeichnetes Glas, Chargenzettel, Rahmen statt Fläche bei „foto folgt“. Zwei schwarze Flächen pro Bildschirm kommen vor (Kopf der Stückliste und schwarzer Backschritt 2204b, weiter unten 2211b); nie zwei Schnitte zugleich gesehen. |

## Tore

Siehe `ergebnis.md`, Abschnitt „Prüfungen“.
