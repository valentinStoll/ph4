# Review 3: Usability (Persona: eine Testperson)

Stand: 2026-12-18, gebaute Seite aus `dist/`, Chromium über Playwright. Handy 390×844 (Touch, getippt), Laptop 1512×860 und 1280×800 (Maus und Tastatur). Speicherplatz vor dem Start: 34 GB frei.

Persona: Sie backt zu Hause, ist keine Technikerin, kennt die Seite nicht. Beispiel-Aufgabe: „Ich will ein helles Vollkornbrot backen, eineinhalb Mal so viel, am Sonntagmittag soll es fertig sein.“

Screenshots: `.shots/review/3-usability/` (Präfix `phone-`, `laptop-` = 1512, `desktop-` = 1280).

Schweregrade: **blockiert** (sie kommt nicht weiter oder backt falsch), **verwirrt** (sie zögert, rät, kommt aber hin), **kleinigkeit**.
„Valentins Text“ heißt: der Text oder die Zahl stammt von Valentin und wird in dieser Runde nicht geändert; der Punkt ist nur gelistet.

---

## Aufgabe 1: Ein Rezept finden („ich will ein Vollkornbrot backen“)

Schritte Handy: Startseite, oben „rezepte +“ getippt, Panel mit allen Broten, „Vollkornbrot“ getippt, Rezeptseite. Drei Taps, klappt sofort (`phone-01-menu-open.png`, `phone-01-br02-first.png`).
Schritte Laptop: gleich über die Pille, oder nach unten scrollen zur großen Rezeptliste (Hover zeigt Foto, `desktop-01-home-list-hover.png`). Klappt.

**U-01 Erster Bildschirm sagt nicht, wo die Rezepte sind** (kleinigkeit)
Am Laptop (`laptop-01-home-first.png`) und am Handy (`phone-01-home-first.png`) sieht man Wortmarke, Text und Laib, aber keinen Hinweis auf die Rezepte außer dem kleinen „rezepte +“ in der Pille. Am Handy liegt die Rezeptliste erst nach dem Starter-Abschnitt (etwa 2,5 Bildschirme tiefer). Sie hat es gefunden, aber erst nach kurzem Suchen.
Vorschlag: nichts umbauen; die Pille reicht. Falls gewünscht, ein Wort im Intro, das auf die Rezepte zeigt (Valentins Text).
Valentin entscheidet: ja (nur falls Text).

**U-02 Im Menü fehlt ein Eintrag „Start“** (kleinigkeit)
Das offene Panel listet Starter und die sieben Brote; der Weg zur Startseite ist nur das kleine „pH4“ oben links im Panel. SPEC §3 nennt „Start“ als ersten Eintrag. Für sie ist nicht klar, dass „pH4“ ein Link nach Hause ist.
Vorschlag: SPEC prüfen; falls „Start“ nicht bewusst gestrichen wurde, wieder als ersten Eintrag zeigen.
Valentin entscheidet: ja (Abweichung von SPEC oder bewusste Entscheidung?).

**U-03 Ohne JavaScript ist „rezepte +“ ein toter Knopf** (kleinigkeit)
Mit abgeschaltetem JavaScript ist der Knopf sichtbar, öffnet aber nichts (`aria-expanded` bleibt false). Die Rezepte sind auf der Startseite trotzdem als Links erreichbar.
Vorschlag: den Knopf erst per Script einblenden (wie beim Augen-Knopf aus Block 72), oder ohne JS als Link auf `/#rezepte` ausgeben.
Valentin entscheidet: nein.

## Aufgabe 2: Variante und Menge wählen („hell mit Weizen, 1,5×“)

Schritte Handy: Auf BR-02 „Hell“ und „Weizen“ getippt (`phone-02-variant-chosen.png`), Text darunter wechselt („Schön locker und mild…“). Menge: es gibt auf der Seite selbst keinen Mengen-Knopf. Erst nach Tippen auf die schwarze Leiste „Stückliste“ unten öffnet sich das Blatt, ganz unten im Blatt steht der kleine Link „andere menge“, erst danach erscheinen 0,5× / 1× / 1,5× / 2× (`phone-02-sheet-open.png`, `phone-02-sheet-1-5x.png`).
Schritte Laptop: Variante gleich; „andere menge“ steht klein unter der Stückliste (Text 16 px hoch), Faktoren erscheinen nach Klick (`laptop-02-after-choice.png`).

**U-04 Die Wahl geht verloren, wenn sie kurz zum Starter schaut** (blockiert)
Sie wählt Hell + Weizen, „An einem Tag“ und 2×, tippt in der Stückliste auf „ST-00 →“, liest die Starterseite und geht mit „Zurück“ zurück. Danach steht alles wieder auf Standard: Dunkel + Weizen/Dinkel, Über Nacht, 1×. Die Adresse ändert sich bei der Wahl nicht (kein `?variante=`). Wer das nicht merkt, wiegt die Mengen der falschen Variante ab.
Vorschlag (geringes Risiko): Variante, Plan und Menge per `history.replaceState` in die Adresse schreiben (`?variante=` wird schon gelesen; `plan` und `menge` dazu) oder in `sessionStorage` merken und beim Laden wiederherstellen. Kein sichtbarer Umbau.
Valentin entscheidet: nein (reines Verhalten), nur Bestätigung.

**U-05 „andere menge“ ist schwer zu finden** (verwirrt)
Sie sucht „2 Brote“ und findet zuerst nichts. Am Handy steckt die Menge zwei Ebenen tief (Leiste öffnen, dann „andere menge“). Am Laptop ist es ein kleiner Mono-Link. Wenn sie es findet, ist es gut: 2× heißt im Kopf der Liste „2 laibe“, 1,5× „großer laib“, und die Leiste zeigt danach „1,5×“.
Vorschlag: Faktor-Reihe unter der Stückliste immer offen zeigen (ohne den Zwischenschritt „andere menge“), Label bleibt. Kein neues Element, nur der Klapp-Schritt entfällt.
Valentin entscheidet: ja (SPEC beschreibt „andere menge“ als kleine Option).

**U-06 Zwei Reihen „basis“ / „vollkorn“ sind nicht selbsterklärend** (verwirrt)
Auf BR-02 muss sie in zwei Reihen wählen; die Beschriftungen „basis“ und „vollkorn“ sind 9 px Mono (Handy). Dass Hell/Dunkel das Grundmehl und Weizen/Weizen + Dinkel das Vollkornmehl ist, versteht sie erst über die Mehlangaben in den Knöpfen. Die Notiz „welches mehl was ergibt? hier lang“ hilft.
Vorschlag: Beschriftungen auf die Größe der übrigen Kicker (Mono 10–12 px) bringen; Wortlaut bleibt.
Valentin entscheidet: nein (nur Größe), Wortlaut ja.

**U-07 Im Stücklisten-Blatt steht nicht sichtbar, für welche Variante es gilt** (kleinigkeit)
Das offene Blatt (`phone-02-sheet-1-5x.png`) zeigt Kopf „STÜCKLISTE großer laib“; der Variantenname („Hell mit Weizen“) steht nur für Screenreader im Text. Sie sieht die Knöpfe darüber noch abgedunkelt, aber nicht sicher.
Vorschlag: den vorhandenen Variantennamen klein (Mono) im Kopf neben der Menge sichtbar machen.
Valentin entscheidet: ja (neue sichtbare Kickerzeile).

## Aufgabe 3: Stückliste und Arbeitsplan verstehen

Schritte: Stückliste gelesen (Pos., Menge, Zutat; klar). Arbeitsplan Schritt für Schritt (Handy: `phone-03-step-090.png`; Laptop: `laptop-02-after-choice.png`). Tageszeiten als Überschriften (Vorabend, Morgens, Mittags…) helfen sehr.

**U-08 Stockgare: 3–4 h im Arbeitsplan, 4–5 h im Zeitplan** (verwirrt, Valentins Zahlen)
Schritt 060 hat als Dauer „3–4 h“, im Text „ab dem Starter gerechnet etwa 4–5 h“, im Beispiel-Zeitplan steht „stockgare 4–5 h“. Sie weiß nicht, welche Zahl gilt.
Vorschlag: keiner in dieser Runde (Valentins Zahlen). Valentin prüft, ob eine Angabe gereicht.
Valentin entscheidet: ja.

**U-09 Skalierte Zahlen im Text wirken krumm** (kleinigkeit)
Bei 1,5× wird „10–15 g Wasser“ zu „15–23 g Wasser“, Salz zu „16,5 g“. Richtig gerechnet, aber „23 g“ wirkt wie ein Fehler.
Vorschlag: Bereiche im Text beim Skalieren auf 5 g runden (nur Textstellen, Stückliste bleibt genau).
Valentin entscheidet: ja (Rundungsregel).

**U-10 Sichtbares „TODO(valentin): backzeit grob 10 min länger, schätzung“** (offen)
Erscheint bei 1,5× direkt im Backschritt und auf dem PDF. Bekannter Platzhalter, nur gelistet.

**U-11 Dauern und Mono-Beschriftungen am Handy sehr klein** (verwirrt)
Die Dauer pro Schritt („3–6 h“, „45 min“), die AG-Nummern und die Mehlangaben in den Knöpfen sind am Handy 10 px, Beschriftungen wie „basis“, „plan“, „blatt“ 9 px. Die Dauer ist für sie die wichtigste Zahl im Arbeitsplan. Fließtext ist 16–19 px und gut.
Vorschlag: am Handy die Dauer im Arbeitsplan auf 12 px (SPEC erlaubt Mono bis 13 px), 9-px-Labels auf 10 px.
Valentin entscheidet: ja (Typo-Größe).

## Aufgabe 4: Zeitplan planen („Brot am Sonntag 12 Uhr“)

Schritte: Zum „Beispiel-Zeitplan“ gescrollt. Handy: senkrechte Leiste mit Uhrzeiten links und Handgriffen rechts, gut lesbar (`phone-04-zeitplan-p0.png`, `-p1.png`). Laptop: waagrechte Leiste, Handgriffe schräg gestellt (`laptop-04-zeitplan.png`).
Ihre Rechnung: Brot aus dem Ofen „tag 2“ gegen 09:00, ausgekühlt gegen 11:00. Also für Sonntag 12 Uhr: Freitagabend gegen 22 Uhr den Starter rausholen. Sie kommt hin, braucht aber lange.

**U-12 „ca. 23 h“ passt nicht zum Zeitplan über zwei Nächte** (verwirrt, Valentins Zahl)
Kopf und Schriftfeld sagen „ca. 23 h“, der Zeitplan läuft aber vom Vorabend 21:00 bis Tag 2 nach 10:00 (etwa 38 h). Mit „23 h“ würde sie Samstagmittag anfangen und den Vorabend-Schritt verpassen. Entspricht der offenen Frage B-027.
Vorschlag: keiner in dieser Runde; Valentin entscheidet, was die Dauer zählt.
Valentin entscheidet: ja.

**U-13 Kein sichtbares Ende im Zeitplan** (verwirrt)
Start und Ende muss sie von der Achse ablesen. Die Zeile „Start als Beispiel: vorabend 21:00 Uhr“ und die Liste „ofen … bis tag 2 08:55, auskühlen bis 10:55“ gibt es schon, aber nur für Screenreader. Am Laptop fehlt zusätzlich der Chip „auskühlen 2 h“ (bewusst, B-102).
Vorschlag: aus den vorhandenen Daten eine Mono-Zeile unter der Leiste sichtbar machen, z. B. „aus dem ofen: tag 2, ca. 08:55“. Keine Uhr-Umschaltung, kein Rechner.
Valentin entscheidet: ja (neue sichtbare Zeile).

**U-14 „vorabend / tag 1 / tag 2“ ohne Bezug zu Wochentagen** (kleinigkeit)
Sie muss selbst übersetzen, dass „vorabend“ der Abend vor Tag 1 ist, also zwei Abende vor dem Brot. Mit U-13 wird das leichter. Kein eigener Vorschlag.

**U-15 Handgriffe am Laptop schräg** (kleinigkeit)
Die handschriftlichen Notizen über der Leiste stehen am Laptop stark schräg (etwa 60°), sie muss den Kopf neigen. Laut SPEC §6 sind sie um −1,5° gedreht, in bis zu drei Ebenen. Wohl eine spätere Entscheidung; bitte prüfen.
Valentin entscheidet: ja (falls nicht bewusst).

## Aufgabe 5: Starter vorbereiten

Schritte: In der Stückliste „ST-00 →“ angetippt, Starterseite (`phone-05-starter-first.png`, `laptop-05-starter-full.png`). Erklärung, Glas, Rhythmus, „Fütterung“-Kasten, „So füttere ich ihn“, Merkhilfe-Tabelle. Inhaltlich das Beste für sie: die Merkhilfe (wann backen, welches Verhältnis, Peak nach).

**U-16 Wie viel Starter sie ansetzen soll, steht nirgends** (verwirrt, Valentins Text)
Rezept: „120 g Starter“ (bei 1,5×: 180 g) und „etwas mehr ansetzen als das Rezept braucht“. Starterseite: Beispiel 50 g + 50 g + 50 g. Sie weiß nicht, ob 150 g für 180 g reichen und wie viel „etwas mehr“ ist. Entspricht der offenen Frage B-031 / „Starter amount“.
Vorschlag: keiner in dieser Runde (Valentins Zahl).
Valentin entscheidet: ja.

**U-17 Von der Starterseite kein Weg zurück zum Rezept** (kleinigkeit, wird mit U-04 schlimmer)
Am Ende steht nur „Zu allen Rezepten“. Sie nutzt den Zurück-Knopf des Browsers, und dann ist ihre Wahl weg (U-04).
Vorschlag: U-04 lösen; dann reicht „Zurück“. Kein neuer Knopf.
Valentin entscheidet: nein.

**U-18 „3–6 h“ und „im winter eher 4–6 h“** (kleinigkeit, Valentins Text)
Die Notiz neben „verdoppelt, jetzt backen“ wirkt wie ein Widerspruch zu 3–6 h. Nur gelistet.

## Aufgabe 6: PDF drucken

Schritte: Ganz unten „Rezept zum Mitnehmen“, Vorschau-Bild und großer Knopf „PDF laden“ (62 px hoch, gut). Nach Wahl Hell + Weizen, Über Nacht, 1,5× zeigt der Link auf `br-02-vollkornbrot-mild-weizen-nacht-1-5x.pdf`, auch der Dateiname beim Speichern passt. Die Druckseite `/pdf/br-02-vollkornbrot-mild-weizen-nacht-1-5x/` hat genau ihre Mengen (428 g / 435 g / 593 g / 180 g / 16,5 g), „hell mit weizen, großer laib, über nacht“ (`desktop-06-pdf-sheet-hell-weizen-1-5x.png`). Das PDF stimmt.

**U-19 Die Vorschau zeigt nicht ihre Wahl** (verwirrt)
Das Vorschau-Bild bleibt immer das Standardblatt (Dunkel mit Weizen + Dinkel, 1×, 285 g Weizenmehl 1050 …), auch nachdem sie Hell + Weizen und 1,5× gewählt hat (`phone-06-pdf-preview-after-choice.png`). Sie denkt, das PDF sei falsch, und lädt es eventuell nicht. Laut SPEC §8 ist die Vorschau absichtlich das Standardblatt.
Vorschlag (geringes Risiko): unter „PDF laden“ eine Mono-Zeile, die per Script mitläuft und sagt, was im PDF steht, z. B. „hell mit weizen, über nacht, 1,5×“. Oder die Vorschau leicht abdecken, sobald nicht Standard gewählt ist.
Valentin entscheidet: ja.

**U-20 Am Handy wird die Datei heruntergeladen statt geöffnet** (kleinigkeit)
Der Link hat `download`; am Handy landet die Datei im Download-Ordner, sie sieht zuerst nichts und muss sie suchen. Am Laptop unproblematisch.
Vorschlag: `download` behalten; falls gewünscht nur auf Touch-Geräten weglassen, dann öffnet der Browser das PDF direkt.
Valentin entscheidet: ja.

**U-21 Im PDF kein Uhrzeit-Beispiel** (kleinigkeit)
Das Blatt hat Tageszeiten (vorabend, morgens…) und Dauern, aber keine Startuhrzeit. Für die Küche reicht das. Nur gelistet.

## Aufgabe 7: FAQ-Antworten finden

Schritte: Auf dem Rezept „Noch Fragen? →“ getippt, landet auf der Startseite bei „Was ich gelernt habe“ (`phone-07-landing.png`). 29 Fragen in sechs Themen, alle zu. „Woran erkenne ich, dass das Brot fertig ist?“ unter „Backen & Aufbewahren“ gefunden, Antwort klar (`phone-07-fertig-open.png`). „Mein Teig geht nicht auf“: es gibt nur „Mein Brot geht im Ofen kaum auf.“ und „Woran erkenne ich, dass die Stockgare fertig ist?“; sie muss raten, welche passt.

**U-22 Die FAQ ist nur über „Noch Fragen?“ oder langes Scrollen erreichbar** (verwirrt)
Das Menü listet Starter und Brote, aber nicht „Was ich gelernt habe“. Von der Startseite aus liegt die FAQ am Handy etwa 7 Bildschirme tief.
Vorschlag: im Menü-Panel nach den Broten einen Eintrag „Was ich gelernt habe“ (Link auf `/#gelernt`), gleiche Optik wie die anderen.
Valentin entscheidet: ja (neuer Menüeintrag).

**U-23 Keine Frage zu „Teig geht nicht auf“** (verwirrt, Valentins Text)
Für das häufigste Anfängerproblem (Teig bleibt in der Stockgare flach) gibt es keine eigene Frage; die Antworten stecken verteilt in Starter- und Stockgare-Fragen. Neue Fragen werden in dieser Runde nicht geschrieben; nur gelistet.
Valentin entscheidet: ja.

**U-24 Die Etiketten „abkürzung“ / „ging schief“ erklären sich nicht** (kleinigkeit)
„abkürzung“ steht auch an „Woran erkenne ich, dass das Brot fertig ist?“ und „Wohin mit den Saaten?“. Sie versteht nicht, was daran eine Abkürzung ist. Tags sind beschlossen.
Vorschlag: keiner im Layout; Valentin prüft nur die Zuordnung einzelner Tags.
Valentin entscheidet: ja.

**U-25 „Mehle +“ am Handy nur 34 px hoch** (kleinigkeit)
Die Klapp-Zeile „Mehle“ im Mehl-Blatt ist 34 px hoch (die anderen Fragen 52–92 px). Die Brotnamen-Links in „Welches Mehl ergibt welches Brot?“ sind 20 px hoch, daneben aber ein 40 × 40 px Augen-Knopf (`phone-07b-mehl-brot-open.png`).
Vorschlag: der Zeile „Mehle“ unten etwas Polster geben, bis 44 px; Optik bleibt gleich.
Valentin entscheidet: nein.

## Querschnitt: Tastatur, Tippgrößen, Bewegung, ohne JS

- **Tastatur (Laptop):** Jeder Halt hat die Sucher-Ecken in Blau, auch „andere menge“ und die Faktoren (`laptop-kb-focus-9.png`). Reihenfolge logisch; einzig der Plan-Schalter („Über Nacht / An einem Tag“) kommt erst nach „Noch Fragen?“, weil die Stückliste im Quelltext vorne steht. Kleinigkeit, kein Vorschlag.
- **Tippgrößen (Handy):** Alles Wesentliche ≥ 44 px (Schalter 52 px, Plan 44 px, Faktoren, Leiste 58 px, PDF 62 px). Unter 44 px: Pille „pH4“ und „rezepte +“ 36 px (bekannt, entschieden), „Mehle +“ (U-25).
- **Reduzierte Bewegung:** Laib, Glas, Überschriften stehen still. Das Stücklisten-Blatt blendet aber noch mit 450 ms Deckkraft ein. Kein Schieben, daher unkritisch; SPEC sagt „aus oder sofort“. Kleinigkeit (U-26, Valentin entscheidet: nein).
- **Ohne JavaScript:** Rezeptseite zeigt die Stückliste gestapelt (gut), Schalter verschwinden, PDF-Link zeigt aufs Standardblatt. Einziger Fehler: U-03.

## Top 5 Hürden

1. **U-04** Wahl (Variante, Plan, Menge) geht verloren nach Starterseite und Zurück; Gefahr, falsch abzuwiegen.
2. **U-12 / U-08** Zeitangaben widersprechen sich („ca. 23 h“ gegen zwei Nächte; Stockgare 3–4 h gegen 4–5 h). Valentins Zahlen.
3. **U-05** Menge ändern ist versteckt (Handy: Leiste öffnen, dann „andere menge“).
4. **U-19** PDF-Vorschau zeigt nicht ihre Variante und Menge, obwohl das PDF stimmt.
5. **U-13 / U-22** Zeitplan ohne sichtbares Ende, und die FAQ ist nicht im Menü.

## Was gut funktioniert

- Rezept finden über „rezepte +“: drei Taps, große Namen, sofort verständlich.
- Arbeitsplan mit Tageszeiten als Überschriften und Dauer je Schritt; Fließtext groß genug.
- Senkrechter Zeitplan am Handy ist sehr gut lesbar.
- 2× heißt „2 laibe“, die Leiste zeigt den Faktor danach an.
- Das PDF passt genau zu Variante, Plan und Menge, auch der Dateiname.
- Starterseite: Merkhilfe-Tabelle beantwortet „wann backe ich mit welchem Verhältnis“.
- Fokus mit Tastatur überall sichtbar; reduzierte Bewegung wird respektiert.
