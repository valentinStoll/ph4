# Gusseisen: Plan für die schwarzen Flächen

Stand: 23.12.2026. Entschieden und eingebaut.

Valentin, wörtlich (23.12.2026): „GUSSEISEN - Ja: G-1, G-2, G-3, G-4, G-5, G-6. - Nein: G-7, G-8.“ und „Der Mehlstaub bleibt auch auf dem Eisen liegen.“

Eingebaut sind G-1 bis G-6 (`src/styles/surfaces.css`, die Wortmarke in `src/pages/index.astro`, Tests in `tests/anpassung-ei.spec.ts`). G-7 und G-8 bleiben Tinte. Der Rest dieses Dokuments ist der Plan vom 22.12.2026, wie er vor der Entscheidung stand.

Nachträge, Valentin wörtlich (23.12.2026):

- „Auf der Rezeptseite ist der Titel des Brotes in Gusseisen, auf der Startseite nicht. Auch auf der Startseite einbauen.“ Eingebaut: Die Brotnamen der Rezeptliste auf der Startseite sind Eisen wie die Seitentitel (G-6: Schleier 40 %, gleiche Kachel); Hover, Fokus und die aktive Zeile bleiben blau (`src/styles/surfaces.css`).
- „Gusseisen auch im PDF einbauen. Generell das PDF dem Stil angleichen, wo es sinnvoll ist.“ und „Der Schleier bleibt.“ und „Ja, die Eisenplatte bitte.“ Eingebaut: Titel des PDF-Blatts in Eisen unter dem Schleier, Kopf „Stückliste“ Eisen mit Staub, Feld „objekt“ als Eisenplatte mit hellen Buchstaben (`scripts/make-sheet-iron.mjs`, `public/assets/textures/sheet-iron-*.jpg`, `src/components/pdf/DrawingSheet.astro`).

Damit gelten im Plan unten die Sätze „Rezeptnamen in der Liste der Startseite … bleiben Tinte“ und „PDF-Blätter … schlichtes Schwarz“ nicht mehr.

## Oberste Leitlinie

Wortlaut von Valentin (2026-12-19). Gilt vor allem anderen.

> Was pH4 ist:
>
> - ein persönliches Notizbuch und eine Rezeptsammlung meiner eigenen, erprobten Sauerteig-Rezepte
> - optisch, stilistisch und ästhetisch verbindet es den Stil technischer Zeichnungen und eine brutalistische, minimalistische, moderne Ästhetik mit der traditionellen Handwerkskunst des Sauerteigbackens
>
> Ästhetik ist das wichtigste Wort. Nicht nur im Stil technischer Zeichnungen bleiben (das auch), sondern immer die Ästhetik der Seite im Blick haben: Brutalismus, Minimalismus, Inspiration aus Architektur, Mode und Kunst. Und im Kontrast dazu das Thema, die traditionelle Backkunst des Sauerteigs, in diese neue Ästhetik und technische Bildsprache übersetzen.

## Auftrag

Valentin, wörtlich: „Gusseisen (F4a): Und die anderen schwarzen Flächen? Auch kleinere, vielleicht sogar bei den großen Überschriften, falls das geht. Ich würde die Textur gerne öfter sehen. Mach dazu mal einen Plan.“

## Ansehen

```
PH4_AESTHETIK=1 npm run dev
```

Dann `/aesthetik/nacht/gusseisen/`. Die Seite zeigt deine echten Seiten in Rahmen, am Laptop (1512 px) und am Handy (390 px, heute daneben). Jeder Vorschlag lässt sich einzeln ein- und ausschalten. Der Knopf „auf der seite zeigen“ an jeder Karte springt zur passenden Stelle.

Bilder heute und Vorschlag: `.shots/anpassungen/b2/` (`g-<nr>-<fläche>-<breite>-heute.png` und `-eisen.png`).

## Die Regel

- Schwarz, das ein Gegenstand ist, ist Gusseisen: Platte, Schild, Kachel, Kopf, Leiste.
- Schwarz, das Druck ist, bleibt Tinte: Schrift, Striche, Marken, Diagramm.
- Einzige Ausnahme: die Wortmarke pH4. Sie ist groß genug, um selbst ein Gegenstand zu sein.
- Der Mehlstaub (T-10) bleibt, wo er heute liegt (Köpfe, Etiketten, Typenschild), und liegt dann auf dem Eisen. Auf der Equipment-Platte, den Kacheln und der Wortmarke liegt kein Staub.
- Unter etwa 40 px Kantenlänge sieht man keine Textur. Dort bleibt Tinte.

## Vorschläge nach Rang

| Nr. | Fläche | Urteil | Größe Laptop / Handy | Warum |
| --- | --- | --- | --- | --- |
| G-1 | Typenschild der Starter-Seite | empfohlen | 316 × 224 / 104 × 74 | Ein Typenschild ist ein gegossenes Schild. Die beste Stelle von allen. |
| G-2 | pH4 auf der Startseite | empfohlen | Balken rund 95 / 38 px breit | Die einzige Schrift, in der das Eisen als Material lesbar ist. Um 40 % abgedunkelt, damit Schwarz schwarz bleibt. Abrieb und Prägung bleiben. |
| G-3 | Kacheln 01 bis 03 der Mehl-Seite | empfohlen | 212 × 101 / 354 × 48 | Einzige schwarze Fläche der Mehl-Seite. Jede Kachel zeigt einen anderen Ausschnitt. |
| G-4 | Köpfe (Stückliste, Fütterung, Merkhilfe, Backmodus) und Etiketten der Schrittzeichnungen | empfohlen | 55 hoch / 44 bis 46 hoch | Leise. Man sieht ein Schwarz, das nicht mehr glatt ist. Mit dem Staub darauf stimmig. |
| G-5 | Bedienflächen: Leiste „Stückliste“ am Handy, Blattkopf, „weiter“ im Backmodus, Feld mit Fragezeichen | möglich | 54 × 54 / Leiste 390 × 58 | Die Leiste trägt das Eisen. Das Feld mit dem Fragezeichen wirkt im schwarzen Rahmen eher grau. |
| G-6 | Seitentitel und 404 | eher nicht | Schrift 120 / 62 | Am Laptop fleckiges Schwarz, eher abgenutzter Druck als Guss. Am Handy unsichtbar. |
| G-7 | Überschriften der Abschnitte | nein | Schrift 72 bis 150 / 44 bis 64 | Spielerei. In 12 bis 30 px breiten Balken bleibt nur ein Flimmern, die Überschrift wirkt blasser. |
| G-8 | Kühlschrank im Zeitplan | nein | 401 × 46 / 40 × 257 | Schon gepunktet, das Eisen geht darunter verloren. Ein Diagramm ist Zeichen, kein Material. |

Bleibt Tinte, ohne Vorschlag: Rezeptnamen in der Liste der Startseite (werden unter dem Zeiger blau, das ginge mit Eisen in der Schrift verloren), Schrittnummern, Marken der Fragen, Nagel und Rahmen des Anhängers, Striche der Skalen, Zustände unter dem Zeiger, markierter Text, PDF-Blätter. Fuß, Menü, Impressum, Datenschutz und 404 haben keine schwarze Fläche.

Der volle Bestand mit Maßen steht auf der Testseite unter „Bestand“ (`src/aesthetik/nacht/gusseisen/proposals.ts`, `INVENTORY`).

## Überschriften: geht das?

Technisch ja. Die Startseite macht es mit dem Abrieb der Wortmarke schon so: Die Textur wird auf die Buchstaben beschnitten (`background-clip: text`). Abgesichert ist es so:

- Nur am Bildschirm, nur wenn der Browser das Beschneiden kann, nie bei erzwungenen Farben. Sonst steht die Überschrift als schlichter schwarzer Text da, wie heute. Im Druck auch.
- Kein Verlauf: Über dem Eisen liegt nur ein gleichmäßiger dunkler Schleier (40 %).
- Kontrast auf der Wand: rund 7,0 zu 1 (Tinte heute 7,5 zu 1, Eisen ohne Schleier 6,3 zu 1). Für große Schrift reichen 3 zu 1.

Ob es gut aussieht, hängt nur an der Balkenbreite. Bei pH4 (95 px) ist es Material. Bei den Seitentiteln (25 px) ist es ein fleckiges Schwarz. Darunter ist es nichts.

## Technik für den Einbau (G-1 bis G-4)

- Ein paar Zeilen in `src/styles/surfaces.css`, die Wortmarke in `src/pages/index.astro`. Keine neue Datei, kein JavaScript.
- Kleine Flächen zeigen die Kachel in halber Größe (640 statt 1280 px). So sind die Wolken klein genug für einen 55 px hohen Kopf und auf scharfen Bildschirmen scharf.
- Wiederholte Flächen (drei Kacheln, viele Etiketten) bekommen verschiedene Ausschnitte.
- Eisen unter dem Staub: zwei Schichten, der Staub aufgehellt (`screen`), das Eisen normal. Helle Schrift auf Eisen: mindestens 7 zu 1.
- Die Eisen-Kachel (88 kB AVIF) lädt heute nur auf der Startseite. Danach auch auf Starter, Mehl und den Rezepten, einmal, dann aus dem Zwischenspeicher.
- Druck, PDF, erzwungene Farben: schlichtes Schwarz.
- Neu aufzunehmen wären danach die Vergleichsbilder von Start, Starter, Mehl und Rezept.

## Fragen an Valentin

1. G-1 Typenschild aus Eisen: ja oder nein?
2. G-2 pH4 auf der Startseite aus Eisen: ja oder nein?
3. G-3 Kacheln der Mehl-Seite aus Eisen: ja oder nein?
4. G-4 schwarze Köpfe und Etiketten aus Eisen: ja oder nein?
5. G-5 Bedienflächen: alle, nur Leiste und „weiter“, oder keine?
6. G-6 Seitentitel: ich rate ab. Trotzdem?
7. Mehlstaub: bleibt er auf dem Eisen liegen, wo er heute liegt, oder dort nur Eisen? (Schalter auf der Testseite.)
