# Nachtrunde N5: Bewegung

Agent N5, Stand 2026-12-22. Testseite: `/aesthetik/nacht/bewegung/` (nur im Dev-Modus und im Ästhetik-Build). An der echten Seite ist nichts geändert.

## Oberste Leitlinie

Wortlaut von Valentin (2026-12-19). Gilt vor allem anderen.

> Was pH4 ist:
>
> - ein persönliches Notizbuch und eine Rezeptsammlung meiner eigenen, erprobten Sauerteig-Rezepte
> - optisch, stilistisch und ästhetisch verbindet es den Stil technischer Zeichnungen und eine brutalistische, minimalistische, moderne Ästhetik mit der traditionellen Handwerkskunst des Sauerteigbackens
>
> Ästhetik ist das wichtigste Wort. Nicht nur im Stil technischer Zeichnungen bleiben (das auch), sondern immer die Ästhetik der Seite im Blick haben: Brutalismus, Minimalismus, Inspiration aus Architektur, Mode und Kunst. Und im Kontrast dazu das Thema, die traditionelle Backkunst des Sauerteigs, in diese neue Ästhetik und technische Bildsprache übersetzen.

## Auftrag

Valentin, 2026-12-22, wörtlich: „Bewegung: Die Animationen der Ästhetik-Runde waren fast alle schlecht, der Laib ist jetzt gut. Entwirf wenige, dafür richtig gute Bewegungen für die Seite, jeweils mit Varianten zum Vergleichen.“

## Diagnose: warum die erste Runde schlecht war

Grundlage: `docs/aesthetik/23-bewegung.md`, die Fassungen in `src/aesthetik/23*/`, Valentins Urteil in `progress.md` („Die Animationen waren fast alle schlecht. Vieles hatte ich so schon entschieden, und es gab kaum Verbesserungen.“). Übernommen hat er 2306b (Blasen steigen), 2307b (Anhänger losgelassen), 2309b (Hover in zwei Stellungen), 2311b (Fotos am Schnitt) und 2312b (Takt gerade). Abgelehnt: 2301, 2302, 2303, 2304, 2305, 2308, 2310.

1. **Sie hat verpackt, nicht gezeigt.** Fast jeder Vorschlag war eine neue Art, etwas erscheinen zu lassen: Überschrift, Seite, Foto, Schublade. Der Inhalt war davor und danach derselbe.
2. **Sie hat getauscht, was schon entschieden war.** Sweep gegen Schnitt, weiche gegen harte Kurve, Rollen gegen Rasten. Ein Tausch ist kein Gewinn.
3. **Sie kam aus einem Vokabular, nicht aus der Sache.** Vier Verben (zeichnen, einrasten, stempeln, schneiden) wurden auf die Oberfläche gelegt. Eine Überschrift wird aber nicht geschnitten.
4. **Die Fassungen unterschieden sich in Zehntelsekunden und Kurven.** Das sieht man nicht, also kann man nicht wählen.
5. **Sie lief von allein.** Bewegung, die niemand ausgelöst hat und die nichts Neues zeigt, ist ein Auftritt.
6. **Was er nahm, hatte einen Körper:** Blasen steigen, ein Anhänger schwingt aus. Das sind Vorgänge, keine Übergänge.
7. **Der Laib ist gut, weil er einen echten Vorgang zeigt,** in der Reihenfolge von Valentins Fotos: aufgehen, Riss in die Breite, Ohr hoch, bräunen. Das Bild selbst bewegt sich, nicht sein Rahmen. Einmal, langsam (7 s), dann steht es. Und er wurde dreimal an der Wirklichkeit nachgestellt.

**Die Regel daraus:** Eine Bewegung zeigt, was sich geändert hat (eine Menge, eine Zeit, ein Stand), oder sie folgt der Hand. Alles andere steht.

## Wo die Seite heute Bewegung hat

Aus SPEC §7 und dem Code:

| Stelle | Heute | Urteil |
|---|---|---|
| Überschriften | Sweep, 0,7 s, einmal | entschieden, bleibt |
| Große Fotos | Schnitt 0,2 s + 0,5 s, Stempel | entschieden, bleibt |
| Anhänger | schwingt in 5,25 s aus, Antippen stößt an | gut |
| Laib | backt in 7 s, einmal | der Maßstab |
| Starterglas | Pegel steigt, Blasen | gut |
| Hover, Fokus, FAQ, Filter | ein Schritt, Sucher-Ecken in zwei Stellungen | stimmt |
| Menü | 0,35 s, linear | stimmt |
| Seitenwechsel | „Die Zeile geht auf“, sonst blauer Wischer | nicht angefasst |
| Stückliste, andere Menge | Zeichen rollen, 0,2 s | **N5-01** |
| Zeitplan, Planwechsel | zeichnet sich neu, 3,4 bis 4,4 s | **N5-02** |
| Arbeitsplan | keine | **N5-03** |
| Stückliste am Handy | Tippen, 0,35 s | **N5-04** |

Die vier Stellen sind die, an denen der Leser etwas tut und sich dadurch etwas ändert. Dort trägt Bewegung Bedeutung.

## Die vier Bewegungen

Jede hat drei Fassungen nebeneinander. Fassung a ist immer die Seite von heute, mit den echten Bauteilen und, wo es eines gibt, dem echten Skript. Jede Fassung läuft einmal, sobald sie im Bild ist, und nochmal auf Knopfdruck. Nichts läuft in Schleife.

### N5-01 Nachwiegen (Stückliste, „andere menge“)

- **Bedeutet:** Du änderst die Menge, also wird neu gewogen.
- **Hilft:** Man sieht, welche Zahlen sich geändert haben und dass sie zusammengehören.
- **Kein Schmuck:** Sie läuft nur als Antwort auf einen Klick, und die Zahl ist nie verdeckt.

| | Fassung | Zeit, Kurve, Weg |
|---|---|---|
| a | Zählwerk (heute) | 0,2 s je Zeichen, linear, eine Zeilenhöhe (etwa 21 px) nach oben; je Stelle 0,05 s später, von rechts; alle Zeilen zugleich |
| **b** | **Waage** | 6 Anzeigen je Menge in 0,4 s, bei 30 / 55 / 74 / 87 / 95 / 100 % des Wegs; Abstände 60, 70, 80, 90, 100 ms; Zeilen von oben, je 0,06 s später; 5 Zeilen zusammen 0,64 s; kein Weg, die Ziffern stehen an ihrem Platz |
| c | Linie ist Gewicht | Zahl in einem Schritt; unter jeder Zeile eine 3 px starke Linie, so lang wie die Zutat schwer ist; 0,35 s, linear; die längste Linie ist bei 1× das halbe Blatt, bei 2× das ganze |

- Bei b ist jede Zwischenanzeige ein Wert, den die Waage wirklich zeigen könnte: ganze Gramm, unter 20 g halbe.
- c ist auch ein neues, festes Element der Stückliste: Die Liste zeigt dann die Verhältnisse des Teigs. Das ist eine Gestaltungsentscheidung, nicht nur eine Bewegung.
- **Ohne Bewegung:** Mengen und Linien stehen in einem Schritt.
- **Favorit: b.** Klein, nah an der Küche, und es ersetzt nichts, was Valentin mag: Die Ziffern behalten ihren festen Platz.
- **Einbau:** b klein (etwa 60 Zeilen Skript ersetzen `amountCounter.ts`, die Rollen-Styles in `PartsList.astro` fallen weg, 1 Test). c mittel (Linie auch im Blatt am Handy, beim Mehlwechsel und im PDF klären).

### N5-02 Der Zeitplan rechnet um (Beispiel-Zeitplan, Planwechsel)

- **Bedeutet:** Der andere Plan ist derselbe Teig mit anderer Zeit. Jede Strecke wandert an ihren neuen Platz.
- **Hilft:** Man sieht den Unterschied zwischen den Plänen: Der Vorabend und die Nacht im Kühlschrank fallen weg, bis zum Formen bleibt alles gleich.
- **Kein Schmuck:** Heute zeichnet sich der Plan bei jedem Wechsel neu. Das dauert bis zu 4,4 s und zeigt den Unterschied nicht.

| | Fassung | Zeit, Kurve, Weg |
|---|---|---|
| a | Neu gezeichnet (heute) | Stift 1,4 s, linear, ganze Länge; dann die Texte 2 bis 3 s, Notizen Buchstabe für Buchstabe; zusammen 3,4 bis 4,4 s |
| b | Direkt | 0,7 s, `cubic-bezier(.65, 0, .35, 1)`; jede Strecke vom alten an den neuen Platz; Texte danach in einem Schritt |
| **c** | **Erst die Nacht, dann der Tag** | 1. Stunden 0,7 s, 2. Halt 0,1 s, 3. Maßstab 0,5 s, zusammen 1,3 s; dieselbe Kurve; Texte danach in einem Schritt |

- c in Worten, vom Nacht- zum Tagesplan des Weizenbrots: Im Maßstab des langen Plans (38,4 h) schließen sich der Vorabend (12,5 h) und der Kühlschrank (13 h wird 1 h Stückgare). Ofen und Auskühlen rücken nach. Alles vom Füttern am Morgen bis zum Formen steht dabei still, weil es in beiden Plänen zur selben Uhrzeit liegt. Die Leiste ist dann 36 % so lang. Nach einem kurzen Halt wird sie auf die volle Breite gezogen. Zurück läuft es umgekehrt: erst der Maßstab, dann öffnen sich Vorabend und Nacht.
- Der Kühlschrank ist nur schwarz, solange sich die Stunden ändern.
- Die „du“-Marken wandern mit ihrer Strecke. „genießen“ bleibt am Ende der Leiste.
- Am Handy dasselbe an der senkrechten Leiste.
- Uhrzeiten, Tagesmarken, Schilder und Bleistiftnotizen stehen in einem Schritt, sobald die Leiste angekommen ist. Das Schreiben der Notizen bleibt dem ersten Erscheinen vorbehalten.
- **Ohne Bewegung:** Der neue Plan steht sofort.
- **Favorit: c.** Die einzige Bewegung hier, die etwas erklärt, das sonst nirgends steht. Und der Wechsel ist dreimal so schnell lesbar wie heute.
- **Einbau:** mittel. Das Skript (`planSwitch.ts`, etwa 250 Zeilen) arbeitet auf dem echten `ScheduleBar` und braucht pro Plan die Stunden auf einer gemeinsamen Uhr. `scheduleDraws.ts` bleibt für das erste Erscheinen. Strecken werden über Name und Dauer gepaart, der Rest in der Reihenfolge. Das muss für jedes Rezept mit zwei Plänen einmal angesehen werden. 1 bis 2 Tests je Rezept.

### N5-03 Schritt erledigt (Arbeitsplan, neu)

- **Bedeutet:** Dieser Schritt ist getan. Der Knopf ist die AG-Nummer links.
- **Hilft:** Zwischen zwei Schritten liegen Stunden. Wer zum Handy zurückkommt, sieht sofort, wo er ist.
- **Kein Schmuck:** Die Bewegung ist der Bleistift. So hakt man auf Papier ab.

| | Fassung | Zeit, Kurve, Weg |
|---|---|---|
| a | Haken | 0,25 s, linear, ein gezogener Strich von etwa 40 px: kurz ab, dann lang auf |
| b | Zusammengelegt | Haken 0,25 s, dann schließt der Schritt in 0,35 s, linear, auf seine erste Zeile; Weg: Höhe des Schritts minus eine Zeile |
| **c** | **Lesezeichen** | ein blauer Balken, 4 px, neben dem aktuellen Schritt; fährt mit 1,2 px je ms, linear, mindestens 0,2 s, höchstens 0,5 s; jeder Schritt bekommt seinen Haken, sobald der Balken an ihm vorbei ist |

- c hat einen Stand statt vieler Häkchen. Tipp auf einen Schritt: Der Balken fährt hin. Tipp auf den aktuellen Schritt: einen weiter. Tipp auf einen früheren Schritt: zurück, die Haken dahinter gehen weg.
- Blau markiert hier eine Auswahl. Das ist eine der zwei Aufgaben von Blau.
- Das ist eine neue Funktion, nicht nur eine Bewegung. Auf der Testseite merkt sie sich nichts.
- **Ohne Bewegung:** Haken, gefaltete Schritte und Balken stehen in einem Schritt.
- **Favorit: c.**
- **Einbau:** mittel bis groß. Arbeitsplan am Laptop (Tabelle) und am Handy, mit den Bildkästen und Randnotizen; die Nummer wird ein Knopf mit 44 px; Stand im Browser merken (`localStorage`, je Rezept und Plan, ohne Konto, mit Verfallszeit); Tests. Die Zeichnung des Hakens sollte in die Zeichnungsfamilie (`handDrawn.ts`).

### N5-04 Das Blatt am Finger (Stückliste am Handy)

- **Bedeutet:** Die Stückliste ist ein Blatt unter dem Plan. Man zieht es an der schwarzen Leiste hoch.
- **Hilft:** Kurz nachsehen, wie viel Wasser: ein Stück hochziehen, lesen, loslassen.
- **Kein Schmuck:** Die Bewegung macht der Finger. Die Seite folgt nur.

| | Fassung | Zeit, Kurve, Weg |
|---|---|---|
| a | Tippen (heute) | auf 0,35 s, linear; zu 0,2 s, `cubic-bezier(.65, 0, .35, 1)`; Weg: die Höhe der Liste, etwa 300 px |
| **b** | **Ziehen** | am Finger 1 zu 1; loslassen: in Fingerrichtung ab 0,4 px je ms, sonst zur näheren Seite; der Rest mit der Geschwindigkeit des Fingers, mindestens 1,2 px je ms, linear, 0,08 bis 0,25 s; harter Halt |
| c | Deckel | wie b, aber die Liste liegt still an ihrem Platz und die Leiste fährt hoch; die letzte Zeile wird zuerst frei |

- In b und c geht Tippen weiter wie heute. Die Abdunklung folgt der Öffnung.
- Auf der Testseite ist das Blatt eine Kopie in einem handygroßen Rahmen (Leiste und Blatt als ein Teil), kein Dialog.
- **Ohne Bewegung:** Am Finger folgt das Blatt weiter (das ist der Finger, keine Animation). Nach dem Loslassen steht es in einem Schritt.
- **Favorit: b.** c ist die eigenere Idee, aber die erste Zeile (das Mehl) kommt dort zuletzt.
- **Einbau:** mittel. Heute sind Leiste und Blatt zwei Teile, das Blatt ist ein `<dialog>`. Zum Ziehen müssen sie eins werden oder die Leiste zieht den Dialog mit. Fokusfalle, Esc und Scroll-Sperre müssen bleiben. Unbedingt am echten iPhone prüfen (Safari, Gummiband-Scrollen).

## Was ich nicht vorschlage

- **Das erste Erscheinen einer Seite.** Dort laufen schon Sweep, Foto am Schnitt, Stempel, Anhänger und Laib. Mehr wäre wieder Auftritt.
- **Den Seitenwechsel.** „Die Zeile geht auf“ ist gut. Drei Ersatzfassungen (2302) wurden abgelehnt.
- **Hover, Fokus, FAQ, Filter.** Schalten in einem Schritt. Das stimmt so.
- **Den Starter.** Die vier Schritte stehen seit S3 nebeneinander, da öffnet sich nichts mehr.

## Auswahl

1. **N5-02c** Erst die Nacht, dann der Tag.
2. **N5-03c** Lesezeichen.
3. **N5-01b** Waage.

Danach: N5-04b Ziehen.

## Technik

- Ordner `src/aesthetik/nacht/bewegung/`: `Page.astro`, `Variant.astro` (Rahmen einer Fassung), `demo.ts` (einmal im Bild, nochmal auf Knopf, Schalter „ohne bewegung“), `WeighList.astro` + `weighList.ts`, `PlanSwitch.astro` + `planSwitch.ts`, `StepsDone.astro` + `stepsDone.ts`, `PartsDrawer.astro` + `partsDrawer.ts`.
- Echt und unverändert eingebunden: `PartsList.astro`, `ScheduleBar.astro`, `amountCounter.ts`, `scheduleDraws.ts`, `scheduleChips.ts`, `scaling.ts`, `amountCell.ts`. Kopien: der Plan-Umschalter, die Handy-Zeilen des Arbeitsplans, Leiste und Blatt der Stückliste.
- Rezept: BR-01 Weizenbrot, Pain de Campagne. Texte, Mengen und Zeiten unverändert aus dem Inhalt.
- Keine Bibliothek, kein Canvas. Web Animations API und Zeitgeber. Bewegt werden `left`/`width` oder `top`/`height` von höchstens 25 kleinen Elementen (Zeitplan), `transform`, `clip-path`, `stroke-dashoffset`, `height` eines Schritts und eine eingetragene Zahl `--n5-open` (`@property`, Safari ab 16.4).
- Reduzierte Bewegung: Systemeinstellung oder der Schalter oben auf der Seite. Dann steht überall sofort das Endbild.
- Tests: `tests/nacht-bewegung.spec.ts` (66 Läufe über sechs Projekte).
- Bilder: `.shots/nacht/bewegung/` (nicht im Repo).

## Fragen an Valentin

1. Nachwiegen: a, b oder c?
2. Die Linie als Gewicht (N5-01c) als festes Element der Stückliste, auch ohne Bewegung: ja oder nein?
3. Zeitplan beim Planwechsel: a, b oder c?
4. Schritte abhaken überhaupt einbauen: ja oder nein? Wenn ja: a, b oder c?
5. Soll sich die Seite den Stand im Browser merken, bis das Brot fertig ist: ja oder nein?
6. Blatt am Handy: a, b oder c?
