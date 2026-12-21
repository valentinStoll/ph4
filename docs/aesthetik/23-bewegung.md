# Ästhetik-Runde: Bewegung

Agent 23, Stand 2026-12-21. Vorschlagsstufe: nichts gebaut, nichts in `src/` geändert.

## Oberste Leitlinie

Wortlaut von Valentin (2026-12-19). Gilt vor allem anderen.

> Was pH4 ist:
>
> - ein persönliches Notizbuch und eine Rezeptsammlung meiner eigenen, erprobten Sauerteig-Rezepte
> - optisch, stilistisch und ästhetisch verbindet es den Stil technischer Zeichnungen und eine brutalistische, minimalistische, moderne Ästhetik mit der traditionellen Handwerkskunst des Sauerteigbackens
>
> Ästhetik ist das wichtigste Wort. Nicht nur im Stil technischer Zeichnungen bleiben (das auch), sondern immer die Ästhetik der Seite im Blick haben: Brutalismus, Minimalismus, Inspiration aus Architektur, Mode und Kunst. Und im Kontrast dazu das Thema, die traditionelle Backkunst des Sauerteigs, in diese neue Ästhetik und technische Bildsprache übersetzen.

## Worauf das beruht

- Richtung: „Rohbau mit Protokoll“ aus `21-richtung.md`, mit den Hinweisen und der „Finger weg von“-Liste für Agent 23. Sammlung: `21-moodboard.md`. Leitbild: `docs/ideen/13-aesthetik.md`.
- Geschwister: `22-bildsprache.md`. Wo ein Vorschlag hier eine Zeichnung von dort braucht, steht es dabei.
- Stand der Seite: Commit `2710e7a` auf `design/aesthetik`, gebaut in der eigenen Kopie (ohne PDFs).
- Gelesen: `docs/SPEC.md` §7 und der ganze Bewegungscode. Die Dateien stehen bei jedem Vorschlag.
- Valentins Inspirationsdokument und die Vormerkungen in `progress.md` habe ich gelesen. Sie sind Anstoß, keine Vorgabe.
- Grenzen:
  - Ich habe die heutige Bewegung als angehaltene Einzelbilder gesehen, nicht als Video.
  - Keine Fassung ist gebaut. Alle Zeiten sind Vorschläge. Sie müssen am Video nachgestellt werden.
  - Die Skizzen gibt es nur bei 1512 px. Was bei 390 px anders ist, steht im Text.

## Skizzenblätter

Zwölf Blätter in `.shots/aesthetik/23/` (nicht im Repo), gerendert mit Playwright aus `skizzen.html` im selben Ordner. Die Bilder des heutigen Stands liegen in `.shots/aesthetik/23/heute/`.

| Blatt | Zeigt |
|---|---|
| `23-01-ueberschrift.png` | 23-1, mit drei Bildern des heutigen Sweeps |
| `23-02-seitenwechsel.png` | 23-2, mit zwei Bildern des blauen Wischers |
| `23-03-kasten.png` | 23-3, mit der Mitte der heutigen Überblendung |
| `23-04-zaehlwerk.png` | 23-4 |
| `23-05-laib.png` | 23-5, mit fünf Bildern der heutigen Schleife und vier Zeitachsen |
| `23-06-glas.png` | 23-6, mit zwei Takten des heutigen Glases |
| `23-07-anhaenger.png` | 23-7 |
| `23-08-schublade.png` | 23-8 |
| `23-09-hover.png` | 23-9 |
| `23-10-plotter.png` | 23-10 |
| `23-11-fotos.png` | 23-11 |
| `23-12-takt.png` | 23-12 |

Wie die Blätter zu lesen sind:

- Jede Zeile ist eine Bildfolge. Unter jedem Bild steht der Zeitpunkt.
- Farben, Schriften und Beton sind echt. Zahlen und Wörter stammen von der Seite (zum Beispiel 290 g und 575 g aus der Stückliste des Weizenbrots).
- Die Formen sind grob. Laib, Glas, Schüssel und Anhänger zeigen den Ablauf, nicht die fertige Zeichnung.
- Balken mit Zeitangaben sind Zeitachsen einer Schleife. Schwarz heißt Halt.

## Der Gedanke hinter allen zwölf Vorschlägen

Agent 21 gibt vier Verben vor: zeichnen, einrasten, stempeln, schneiden. Dazu kommt eine Regel für alles, was aufgeht (langsam, mit Pause), und eine weiche Ausnahme (der Anhänger). Jeder Vorschlag gehört zu einer dieser Gruppen:

| Gruppe | Vorschläge |
|---|---|
| Schneiden | 23-1 Überschrift, 23-2 Seitenwechsel, 23-11 Fotos |
| Einrasten | 23-3 Kasten, 23-4 Zählwerk, 23-8 Schublade, 23-9 Hover und Fokus |
| Zeichnen | 23-10 Maßlinien und Zeitplan (und 23-3 b und c) |
| Stempeln | in 23-2 c, 23-10 b und 23-11 b |
| Gare, langsam | 23-5 Laib, 23-6 Glas |
| Die weiche Ausnahme | 23-7 Anhänger |
| Der Takt für alles | 23-12 |

Was heute nicht zur Richtung passt, in einem Satz je Stelle:

- Der Sweep der Überschriften hat eine weiche Kante, 8 px Unschärfe und ein blaues Punktrasterband.
- Der Seitenwechsel färbt den ganzen Bildschirm blau.
- Der Kasten blendet über. In der Mitte stehen zwei Zeichnungen ineinander.
- Der Laib blendet ein und aus.
- Das Glas wechselt alle 120 ms jedes Zeichen. Die Fläche flimmert, und es gibt keine Pause.
- Der Anhänger pendelt ohne Ende.
- Menü und Stückliste am Handy landen weich: Nach einem Viertel der Zeit sind 77 % des Wegs gemacht, nach der Hälfte 95 %. Der Rest ist Auslauf.

Die stärkste einzelne Idee: Der Schnitt wird die eine Geste der Seite. Es gibt ihn schon, auf dem Weg von der Rezeptliste zum Rezept („Die Zeile geht auf“, zwei Linien gehen auseinander). 23-1 b, 23-2 b und 23-11 a benutzen dieselbe Geste für Überschriften, für jeden Seitenwechsel und für Fotos. Der Einschnitt im Brot ist dann das Zeichen der Seite, in der Bewegung wie im Bild.

### Was für alle gilt

- **Ein Takt.** Dauern kommen aus den vorhandenen Stufen 0,2 / 0,35 / 0,5 / 0,7 / 1 s oder sind Vielfache von 0,7 s. Kleiner sind nur 0,1 s (zwei Stellungen) und 40 ms je gesetztem Wort oder Blatt. Den Wert 40 ms gibt es schon im Zeitplan.
- **Drei Kurven.** `--ease-sweep` (`cubic-bezier(0.65, 0, 0.35, 1)`) für alles, was über die Fläche fährt. `linear` für alles, was gezogen oder gezeichnet wird. `steps(n, end)` für alles, was einrastet. Die weiche Kurve `--ease` (`cubic-bezier(0.2, 0.8, 0.2, 1)`) kommt in keinem neuen Ablauf vor.
- **Keine Unschärfe, keine weiche Maske, kein Überblenden.** Deckkraft wechselt nur in einem Schritt.
- **Nichts federt.** Die einzige Ausnahme ist der Anhänger in 23-7. Keine Parallaxe, nichts hängt am Scrollen.
- **Die Bedienung wartet nie.** Ein Klick wirkt sofort. Die Bewegung folgt ihm, sie hält ihn nicht auf.
- **Reihenfolge beim Erscheinen:** erst der Plan (Linie, Schrift), dann das Maß (Blau), zuletzt die Hand (Bleistift).
- **Höchstens ein Schnitt zur selben Zeit im Bild.** Kommen Überschrift und Foto zusammen ins Bild, öffnet sich das Foto 0,35 s später.
- **Schleifen haben eine Pause.** Die Pause ist mindestens so lang wie die Bewegung davor.
- **Reduzierte Bewegung:** In jeder Fassung steht sofort das Endbild. Keine Fassung versteckt Inhalt, der ohne Skript fehlen würde.
- **Technik:** CSS und die Web Animations API. Bewegt werden nur `transform`, `clip-path` und `opacity`. Keine Bibliothek, kein Canvas, keine Verläufe.
- **Unangetastet:** Valentins Texte, Mengen, Zeiten und Temperaturen. Die Fotos (kein Beschnitt, kein Filter). „Die Zeile geht auf“ bleibt in allen Fassungen, wie sie ist.

### Pixelgleichheit ohne Schalter

Das Risiko ist bei jedem Vorschlag null, wenn der Umsetzer diese fünf Regeln hält. Wo ein Vorschlag eine eigene Falle hat, steht sie dort unter „Pixelgleichheit“.

- Jede CSS-Regel beginnt mit dem Attribut der Fassung (`html[data-stil-…]`). Ohne Attribut greift keine Regel.
- Vorhandene Skripte werden nicht geändert. Der normale Build wird mit Prüfsummen verglichen (`tests/aesthetik-normal-build.json`), und eine Zeile in `src/lib/*.ts` würde sie ändern.
- Eine Fassung, die einen vorhandenen Ablauf in JS ersetzt, übernimmt ihn von außen. Dafür gibt es drei Wege:
  - Sie überschreibt die CSS-Variablen oder die CSS-Animation, die das Skript benutzt.
  - Sie bringt ein eigenes Markup mit und blendet das Original unter dem Attribut aus. Die Skripte von Glas und Kasten pausieren von selbst, wenn ihr Element nicht im Bild ist.
  - Sie fängt das Ereignis vor dem vorhandenen Skript ab. So macht es `src/lib/rowOpens.ts` heute schon mit dem blauen Wischer.
- Ein Skript der Fassung tut ohne Attribut nichts.
- Neue Bilder (Sprite, Kachel) stehen nur im CSS oder Markup der Fassung. So landen sie nicht im normalen Build.

Die Schalternummern vergibt Agent 25. Unten heißt eine Fassung „23-1 a“.

---

## 23-1 Die Überschrift als Schnitt

**In einem Satz:** Überschriften erscheinen mit einer harten Kante oder öffnen sich an einer Schnittlinie, ohne Unschärfe und ohne blaues Raster.

**Verb:** schneiden.

**Ersetzt:** den Sweep in `src/styles/reveal.css`, gesteuert von `src/lib/reveal.ts`, Markup aus `src/components/Reveal.astro`. Er läuft an der Wortmarke der Startseite (beim Laden) und an allen Abschnittsüberschriften (beim Eintritt ins Bild). Heute: 1 s (`--dur-sweep`), `--ease-sweep`, eine Maske mit weichem Auslauf, eine Geisterkopie mit 8 px Unschärfe und ein blaues Punktrasterband über 34 % der Breite.

**Skizze:** `23-01-ueberschrift.png`

**Fassungen:**

- **a (dezent), Kante.** Die Richtung bleibt, von links nach rechts. Die Kante ist hart (`clip-path` von `inset(0 100% 0 0)` auf `inset(0)`). Auf der Kante fährt eine 2 px breite blaue Linie mit, als Messkopf. Sie verschwindet am Ende in einem Schritt. 0,7 s, `--ease-sweep`.
- **b (mittel), Schnitt.** 0 bis 0,2 s: Eine 2 px starke Tintenlinie zieht sich auf halber Höhe der Überschrift von links nach rechts, `linear`. 0,2 bis 0,7 s: Die Schrift öffnet sich von dieser Linie nach oben und unten (`inset(50% 0)` auf `inset(0)`), `--ease-sweep`. Die Linie teilt sich in zwei, die mit den Kanten fahren und am Ende in einem Schritt verschwinden. Zusammen 0,7 s. Mehrzeilige Überschriften öffnen sich als ein Block. Kein Blau.
- **c (radikal), schräger Schnitt in Schritten.** Wie b, aber die Öffnung läuft in sechs harten Schritten (`steps(6, end)`, 0,7 s). An der Wortmarke liegt der Schnitt schräg, von links unten nach rechts oben, wie der Einschnitt im Laib.

**Reduzierte Bewegung:** Die Überschrift steht sofort, wie heute.

**Pixelgleichheit:** null. Reines CSS unter dem Attribut. Zwei Fallen:

- `reveal.ts` wartet auf das Ende der Animation mit dem Namen `reveal-band` und räumt erst dann auf. Die Fassung muss eine Animation dieses Namens behalten, die als letzte endet.
- Die Regel `.wipe-hold` in `transition.css` hält den Sweep an, solange die neue Seite verdeckt ist. Sie muss auch die neuen Animationen anhalten.

**Sonstiges Risiko:**

- Die Wortmarke hat einen leichten Schatten. Der Ausschnitt braucht etwas Rand, damit der Schatten während des Ablaufs nicht abgeschnitten wird.
- c ist nah an der Schau. Der schräge Schnitt gehört nur an die Wortmarke.

**Aufwand:** a = S, b = S bis M, c = M.

**Bezug zur Richtung:** „Erscheinen der Überschriften: eine Fassung ohne Unschärfe, als Schnitt.“ Die Schnittlinie ist dieselbe Geste wie in „Die Zeile geht auf“. In a bleibt Blau beim Messen.

---

## 23-2 Seitenwechsel: Blatt, Schnitt oder Klappe

**In einem Satz:** Beim Seitenwechsel wird der Bildschirm nicht mehr blau, sondern ein Blatt fährt durch, die neue Seite öffnet sich an einer Linie, oder es gibt einen harten Wechsel mit Kennung.

**Verb:** schneiden (a, b), stempeln (c).

**Ersetzt:** den blauen Wischer in `src/lib/pageWipe.ts` und `src/styles/transition.css`. Heute: Eine blaue Fläche mit Punktrasterkante deckt in 0,42 s zu und gibt in 0,5 s frei, zusammen etwa 0,92 s, `--ease-sweep`. Der Weg von der Rezeptliste zum Rezept (`src/lib/rowOpens.ts`) bleibt in allen Fassungen.

**Was es schon gibt:** `src/lib/pageVariants.ts` enthält seit Aufgabe 5.3b drei Alternativen zum Vergleich (`blatt` mit Millimeterraster, `schriftfeld`, `schalung`), zu sehen unter `/test/transitions/`. Alle drei decken zu und geben wieder frei, in etwa 0,9 s. Die Fassungen hier sind kürzer, und b und c kommen ohne Deckblatt aus.

**Skizze:** `23-02-seitenwechsel.png`

**Fassungen:**

- **a (dezent), Blatt.** Der Ablauf bleibt, die Fläche ist Papier mit 2 px Tintenkante vorn und hinten. Kein Punktraster, kein Blau. 0,35 s zudecken, 0,35 s freigeben, zusammen 0,7 s, `--ease-sweep`. Zurück läuft es gespiegelt.
- **b (mittel), Schnitt.** Kein Deckblatt. 0 bis 0,2 s: Eine 2 px starke Tintenlinie zieht sich über die ganze Breite, auf der Höhe des Klicks und von der Klickstelle nach beiden Seiten, `linear`. 0,2 bis 0,7 s: Die neue Seite öffnet sich von dieser Linie nach oben und unten, `--ease-sweep`. Die alte Seite steht darunter still. Zusammen 0,7 s. Mit der Tastatur liegt die Linie auf der Höhe des fokussierten Links. Zurück schließt sich die Seite auf die Linie, dann zieht sich die Linie zurück.
- **c (radikal), Klappe.** Keine Fahrt. Mit dem Klick ist die alte Seite weg. 0,2 s lang steht nur Beton, in der Mitte eine Mono-Zeile mit Kennung und Namen der Zielseite über einer 2 px Linie (zum Beispiel „BR-01 · weizenbrot“). Dann steht die neue Seite, hart. Ist sie nach 0,2 s nicht fertig, bleibt die Klappe so lange stehen.

**Reduzierte Bewegung:** Der Wechsel ist sofort, wie heute.

**Pixelgleichheit:** null. Die Fassung hört in der Capture-Phase auf `astro:before-preparation`, wie `rowOpens.ts`, und hält das Ereignis nur mit gesetztem Attribut vom Wischer fern. Zwei Fallen:

- Der Wischer setzt `wipe-hold`, damit die Überschriften der neuen Seite warten. Die Fassung muss das selbst setzen und lösen.
- b braucht die View Transitions API. Ohne sie läuft Fassung a.

**Sonstiges Risiko:**

- c kann wie ein Flackern oder ein Ladefehler wirken. 0,2 s sind kurz. Das muss man am Video sehen.
- c zeigt Kennung und Namen aus den Daten, kein neues Wort. Seiten ohne Kennung (Start, Über pH4) zeigen nur den Namen.
- b: Liegt der Klick sehr weit oben oder unten, öffnet sich fast alles in eine Richtung. Das ist gewollt, aber zu prüfen.

**Aufwand:** a = S, b = M, c = S bis M.

**Bezug zur Richtung:** „Seitenwechsel: Blatt oder Schnitt statt blauer Fläche.“ Blau ist damit wieder nur Maß und Auswahl. b macht aus „Die Zeile geht auf“ die Regel für die ganze Seite.

---

## 23-3 Der Kasten im Arbeitsplan: harter Schritt, gezeichnetes Bild

**In einem Satz:** Die Bilder im Kasten wechseln hart statt in einer Überblendung, die Reihe hält am Ende, und in den stärkeren Fassungen wird die Zeichnung gezeichnet.

**Verb:** einrasten (a), zeichnen (b, c).

**Ersetzt:** die Überblendung in `src/components/StepCarousel.astro` (Deckkraft, 0,35 s, `--ease-sweep`) und den Takt in `src/lib/stepCarousel.ts` (alle 1,5 s ein Bild, nach einem Klick 5 s Ruhe). Heute stehen in der Mitte der Überblendung zwei Zeichnungen und zwei Beschriftungen ineinander.

**Skizze:** `23-03-kasten.png`

**Fassungen:**

- **a (dezent), harter Schritt.** Bild, Beschriftung und Zähler „2 / 8“ wechseln im selben Bild, ohne Übergang. Jedes Bild steht 1,4 s. Das letzte Bild der Reihe steht doppelt so lang (2,8 s), dann beginnt die Reihe neu.
- **b (mittel), das erste Bild wird gezeichnet.** Wie a. Dazu zeichnet sich das erste Bild jedes Kastens einmal, wenn der Kasten zur Hälfte im Bild ist: 0 bis 0,7 s die Kanten (2 px), `linear`. 0,7 bis 1,05 s die feinen Linien, die Teigfüllung setzt in einem Schritt auf. 1,05 bis 1,4 s das Maß in Blau. Dann das Wort im dunklen Streifen, in einem Schritt. Danach läuft die Reihe wie in a.
- **c (radikal), jedes Bild wird gezeichnet.** Jedes Bild zeichnet sich bei jedem Durchlauf in 0,7 s (Kanten 0,35 s, alles Weitere 0,35 s) und steht dann 1,4 s. Das macht 2,1 s je Bild.

In allen Fassungen schalten die Pfeile sofort und brechen ein laufendes Zeichnen ab.

**Reduzierte Bewegung:** Kein Lauf, kein Zeichnen. Das erste Bild steht, die Pfeile schalten, wie heute.

**Pixelgleichheit:** null. Der harte Schritt ist reines CSS (`transition: none` unter dem Attribut). Der eigene Takt und die Pause brauchen ein Skript der Fassung. Der vorhandene Takt lässt sich von außen nur anhalten, nicht ändern. Der Umsetzer hat zwei Wege: den vorhandenen Lauf anhalten und selbst schalten, oder in a beim heutigen Takt von 1,5 s ohne Pause bleiben.

**Sonstiges Risiko:**

- b und c: Die Zeichnungen sind Inline-SVG. Das Zeichnen braucht je Linie eine bekannte Länge. Das Skript der Fassung setzt sie zur Laufzeit, das Markup bleibt gleich.
- c macht die Reihe langsamer. Wer nur die Schritte sehen will, wartet länger.

**Aufwand:** a = S, b = M, c = M bis L.

**Bezug zur Richtung:** „Kasten im Arbeitsplan: Bildwechsel als harter Schritt, und eine Fassung, in der die Zeichnung gezeichnet wird.“ Die Reihenfolge Kante, Maß, Wort ist die des Plotters. „Die Pause gehört zur Schleife.“

---

## 23-4 Das Zählwerk rastet: Mengen und Umschalter

**In einem Satz:** Mengen in der Stückliste rollen in harten Schritten statt weich, und die Umschalter springen statt zu blenden.

**Verb:** einrasten.

**Ersetzt:**

- die Rolle der Ziffern in `src/components/PartsList.astro` (`counter-roll`, 0,35 s, `--ease`, je Stelle 0,05 s versetzt), gesteuert von `src/lib/amountCounter.ts`;
- die Farbblende der Umschalter in `src/components/RecipeToggles.astro` und `src/components/PlanToggle.astro` (0,2 s, `--ease`);
- den Zeilenwechsel im mitlesenden Balken am Handy, `src/lib/partsFollow.ts` (0,35 s, `--ease`).

**Skizze:** `23-04-zaehlwerk.png`

**Fassungen:**

- **a (dezent), Rolle in Schritten.** Dieselbe Rolle, aber in drei harten Schritten: 0,2 s, `steps(3, end)`. Der Versatz von 0,05 s je Stelle bleibt. Der Balken am Handy wechselt seine Zeile genauso.
- **b (mittel), Umschalter springen.** Wie a. Dazu wechselt das gewählte Feld der Umschalter in einem Bild, ohne Blende. Die Mengen rasten Zeile für Zeile von oben nach unten, 40 ms je Zeile.
- **c (radikal), Fallblatt.** Jede Stelle, die sich ändert, zählt über höchstens vier Zwischenwerte auf ihren Wert, 40 ms je Blatt, hart. Die rechte Stelle steht zuletzt. Zusammen etwa 0,35 s. Das ist die Anzeigetafel im Bahnhof.

Die Uhrzeiten im Zeitplan stehen in 23-10 b.

**Reduzierte Bewegung:** Die Werte wechseln sofort, wie heute.

**Pixelgleichheit:** null. a und b sind reines CSS. Die Rolle ist eine CSS-Animation, und der Balken am Handy liest seine Kurve aus der Variable `--ease` an seiner Zeile. c braucht ein Skript der Fassung, das die vorhandene Rolle unter dem Attribut ausblendet und seine eigene zeigt.

**Sonstiges Risiko:**

- Die Dauer im Balken am Handy steht fest im Skript (0,35 s). Dort ändert a nur die Kurve.
- c ist Schau. Bei fünf Zeilen mit je drei Stellen klappert viel auf einmal.
- In jeder Fassung steht die neue Zahl sofort für Screenreader im Feld, wie heute.

**Aufwand:** a = S, b = S, c = M.

**Bezug zur Richtung:** „Mengen und Uhrzeiten: einrasten beim Umschalten.“ Die Stückliste ist das Protokoll. Ihre Zahlen stellen sich wie an einer Waage.

---

## 23-5 Der Laib: der Einschnitt geht auf

**In einem Satz:** Der Laib blendet nicht mehr ein und aus, sondern steht, und was sich bewegt, ist der Einschnitt, langsam und mit langer Pause.

**Verb:** zeichnen (der Schnitt), dann Gare (langsam).

**Ersetzt:** die Schleife in `src/components/OvenSpringLoaf.astro`. Heute: 8 s. Der Laib blendet in 0,3 s ein, geht in 12 Bildern auf (3,7 s, `steps(11, end)`), hält 3,4 s und blendet in 0,6 s aus.

**Skizze:** `23-05-laib.png`

**Fassungen:**

- **a (dezent), ohne Blenden, mit Pause.** Dasselbe Bild-Sprite. 11,2 s (16 × 0,7): 0,7 s steht das erste Bild. 4,2 s Aufgehen in 12 Bildern, `steps(11, end)`. 6,3 s Halt. Dann springt die Schleife hart zurück. Keine Deckkraft.
- **b (mittel), der Einschnitt geht auf.** Der Körper des Laibs steht immer still. 14 s (20 × 0,7): 0 bis 0,7 s wird der Schnitt als Linie gezogen, `linear`. 0,7 bis 7,7 s öffnet er sich in zehn Schritten, einer je 0,7 s (`steps(10, end)`), und das Ohr hebt sich. 6,3 s Halt. Dann hart zurück auf geschlossen.
- **c (radikal), einmal.** Beim Laden setzen sich die Punkte vom Schatten zum Licht (2,1 s, zwölf Schritte). Dann wird der Schnitt gezogen (0,7 s) und geht auf (7 s). Danach steht der Laib für immer. Keine Schleife.

**Reduzierte Bewegung:** Der fertige Laib mit offenem Einschnitt, wie heute das letzte Bild.

**Pixelgleichheit:** null. a ist reines CSS: Die Fassung setzt unter dem Attribut eine eigene Animation auf dasselbe Element. b und c brauchen neue Bilder, die nur die Fassung lädt.

**Sonstiges Risiko:**

- b und c brauchen die Zeichnung aus 22-2, mit dem Einschnitt als eigener Ebene. Ohne 22-2 gibt es nur a.
- a und b: Der harte Rücksprung alle 11 bis 14 s kann im Kopf der Startseite zucken. c hat das nicht.
- c: Wer die Seite länger offen hat, sieht nichts mehr aufgehen. Das ist die Frage an Valentin.
- Das Favicon bleibt, wie es ist.

**Aufwand:** a = S, b = M (dazu die Zeichnung aus 22-2), c = M.

**Bezug zur Richtung:** „Laib: der Einschnitt geht auf, Pause am Ende.“ „Gare ist langsam“: Mit 7 s ist das Aufgehen das Langsamste auf der Seite. Der Laib ist warm, er darf Zeit haben.

---

## 23-6 Das Starterglas: Blasen steigen, der Pegel rastet

**In einem Satz:** Die Zeichen im Glas stehen ruhig, der Pegel steigt Zeile für Zeile, Blasen wandern nach oben, und am Höchststand hält das Glas.

**Verb:** einrasten, langsam.

**Ersetzt:** den Ablauf in `src/lib/starterJar.ts` und das Skript in `src/components/StarterJar.astro`. Heute: ein Takt von 120 ms, eine Schleife von 14,4 s. Der Pegel steigt 10,8 s lang, fällt 3,6 s lang, ohne Halt. Bei jedem Takt wechselt jedes Zeichen. Die Fläche flimmert.

**Skizze:** `23-06-glas.png`

**Fassungen:**

- **a (dezent), ruhige Zeichen, Pause.** Die heutigen Zeichen. Jede Stelle behält ihr Zeichen, nur der Pegel bewegt sich, eine Zeile je Schritt. Takt 0,35 s. Schleife 16,8 s (24 × 0,7): 9,8 s steigen, 4,2 s Halt am Höchststand, 2,1 s fallen in drei harten Schritten, 0,7 s Ruhe am Start.
- **b (mittel), Blasen steigen.** Mit den vier Zeichen aus 22-3 b1. Blasen sind Lücken. Kleine steigen alle 0,35 s eine Zeile, große alle 0,7 s. An der Oberfläche platzen sie: Dort fehlt für einen Takt das Zeichen. Erreicht der Pegel die Marke „×2“, rastet die blaue Pegelmarke auf sie, und das Wort der Stufe wechselt in einem Schritt. Während des Halts steigen die Blasen weiter. Zeiten wie a.
- **c (radikal), einmal, dann auf Abruf.** Das Glas läuft einmal, wenn es ins Bild kommt, und bleibt bei „verdoppelt“ stehen. Danach stellen die drei Zeilen daneben das Glas: Zeigen, Fokus oder Tippen auf eine Stufe fährt den Pegel in harten Zeilenschritten dorthin (0,7 s).

**Reduzierte Bewegung:** Das Standbild „verdoppelt“, wie heute.

**Pixelgleichheit:** null. Die Fassung bringt ihr eigenes Glas mit (Markup und Skript) und blendet das Original unter dem Attribut aus. Das Skript des Originals pausiert, sobald sein Element nicht im Bild ist. Die Textalternative des Glases bleibt.

**Sonstiges Risiko:**

- b braucht die Zeichen aus 22-3 b1. Ohne sie gibt es a.
- c macht aus den drei Zeilen Bedienelemente. Sie brauchen Fokus, Namen und am Handy 44 px Höhe.
- Am Handy steht das kleine Glas im schwarzen Kasten. Es bekommt dieselben Zeiten, aber keine Blasen (zu wenig Zeilen).

**Aufwand:** a = M, b = M (dazu 22-3), c = M bis L.

**Bezug zur Richtung:** „Glas: Blasen steigen, die Oberfläche hebt sich langsam, Pause am Höchststand.“ Blau bleibt bei der Pegelmarke. Der Starter lebt, aber er zappelt nicht.

---

## 23-7 Der Anhänger schwingt einmal aus

**In einem Satz:** Der Anhänger pendelt nicht mehr ohne Ende, sondern schwingt einmal aus und hängt dann still.

**Verb:** keines. Das ist die eine weiche Bewegung der Seite.

**Ersetzt:** die Schleife in `src/components/ObjectTag.astro`. Heute: Die Schnur pendelt um ±0,7°, die Karte um ±1°, 2,6 s je Halbschwingung, `--ease-sweep`, ohne Ende.

**Skizze:** `23-07-anhaenger.png`

**Fassungen:**

- **a (dezent), klingt ab.** Dasselbe Tempo. Drei Halbschwingungen mit fallender Weite: Karte ±1°, ±0,5°, ±0,2°, die Schnur jeweils das 0,7-Fache. Dann Ruhe bei 3°. Zusammen 7,8 s, einmal je Seitenaufruf.
- **b (mittel), losgelassen.** Der Anhänger beginnt 4° neben der Ruhelage und wird losgelassen. Halbschwingungen von 1,05 s: −4°, +2,5°, −1,5°, +0,8°, −0,3°, Ruhe. Zusammen 5,25 s. Zeigen oder Tippen stößt ihn noch einmal an: ±1,5°, in drei Halbschwingungen abklingend (3,15 s). Solange er schwingt, wirkt kein neuer Anstoß.
- **c (radikal), still.** Der Anhänger hängt still. Er schwingt nur, wenn man ihn berührt (wie in b), und einmal, wenn man über „Die Zeile geht auf“ auf der Seite ankommt.

Jede Halbschwingung läuft mit `--ease-sweep`. Es gibt keine Federkurve und kein Überschwingen über die genannte Weite.

**Reduzierte Bewegung:** Ruhelage, wie heute.

**Pixelgleichheit:** null. a und b sind CSS-Keyframes unter dem Attribut. Der Anstoß in b und c braucht ein kleines Skript der Fassung.

**Sonstiges Risiko:**

- Die Ruhelage bleibt 3° (Valentin: „Neigung 3° passt“). Mit 22-6 c hinge er im Lot. Die Weiten oben gelten dann um 0°.
- b: 4° sind bei der kleinen Karte gut sichtbar. Die Karte darf dabei keinen Text der Überschrift verdecken, der vorher frei war.

**Aufwand:** a = S, b = S bis M, c = S bis M.

**Bezug zur Richtung:** „Anhänger: einmal ausschwingen, als einzige weiche Bewegung.“ Weil sonst nichts schwingt, wirkt dieses eine Mal.

---

## 23-8 Schublade: Menü und Stückliste am Handy

**In einem Satz:** Menü und Stückliste fahren flach und gerade aus und schlagen hart an, statt weich auszulaufen.

**Verb:** einrasten.

**Ersetzt:**

- das Menü in `src/components/MorphNav.css` und `src/lib/morphNav.ts`: Der Rahmen ändert Breite und Höhe in 0,5 s mit `--ease`. Die Links rücken in 0,35 s ein.
- das Blatt der Stückliste am Handy in `src/components/PartsSheet.astro` und `src/lib/partsSheet.ts`: auf in 0,5 s mit `--ease`, zu in 0,35 s mit `--ease-sweep`. Die Abdunkelung dahinter blendet in derselben Zeit.

**Skizze:** `23-08-schublade.png`. Sie zeigt fünf Bilder in gleichen Zeitabständen. Heute liegen die letzten drei fast aufeinander.

**Fassungen:**

- **a (dezent), gerade.** Derselbe Aufbau. Das Blatt fährt in 0,2 s auf und in 0,2 s zu, `linear`. Die Abdunkelung schaltet in einem Schritt: an mit dem Beginn des Öffnens, aus mit dem Ende des Schließens. Das Menü ändert seine Größe in 0,2 s, `linear`.
- **b (mittel), Schublade.** Blatt wie a. Der schwarze Balken ist die Front der Schublade und fährt mit der Oberkante. Beim Menü bleibt die Leiste, wie sie ist. Die Liste fährt darunter gerade heraus (`clip-path`, 0,2 s, `linear`). Der Rahmen springt auf seine Breite, er wächst nicht. Die Zeilen der Liste setzen von oben nach unten auf, 40 ms je Zeile. Beim Schließen sind die Zeilen sofort weg, die Liste fährt in 0,2 s zurück.
- **c (radikal), Rastschiene.** Die Fahrt läuft in vier Rasten (`steps(4, end)`, 0,2 s). Das Blatt am Handy hat zwei Haltestellen, halb und ganz. Man zieht am schwarzen Balken, beim Loslassen rastet das Blatt hart an der näheren Haltestelle ein. Tippen öffnet ganz.

**Reduzierte Bewegung:** Auf und zu ohne Fahrt, wie heute.

**Pixelgleichheit:** null. a und b sind CSS unter dem Attribut. c braucht ein Skript der Fassung für das Ziehen.

**Sonstiges Risiko:**

- `morphNav.ts` verschluckt nach dem Öffnen 0,5 s lang Klicks. Diese Zeit steht fest im Skript. Mit 0,2 s Fahrt ist das Menü dann schneller offen als bedienbar. Das widerspräche „nichts, was die Bedienung verzögert“ und ist am Gerät zu prüfen.
- c: Ziehen mit dem Finger ist der größte Aufwand der Runde. Der Balken bleibt 56 px hoch.
- 0,2 s `linear` kann am großen Menü abgehackt wirken. Dann 0,35 s.

**Aufwand:** a = S, b = M, c = L.

**Bezug zur Richtung:** „Menü und Stückliste am Handy: wie eine Schublade, flach und gerade.“ Der schwarze Balken ist heute schon das kräftigste Bedienelement am Handy. Er bekommt die passende Bewegung.

---

## 23-9 Hover und Fokus: hart statt weich

**In einem Satz:** Farben schalten statt zu blenden, die Sucher-Ecken haben zwei Stellungen, und in der stärksten Fassung wird die gezeigte Zeile schwarz statt blau.

**Verb:** einrasten.

**Ersetzt:**

- die Sucher-Ecken in `src/styles/focus.css` (0,35 s Einfahren mit `--ease`, dazu 0,2 s Deckkraft);
- die Füllung des Starter-Knopfs in `src/components/StarterButton.astro` (0,35 s, `--ease`);
- die Farbblenden an Links, Zeilen und Umschaltern (0,2 s, an der Rezeptliste 0,35 s): `src/components/RecipeList.astro`, `src/styles/row-opens.css`, `src/components/MorphNav.css`, `src/styles/menu-card.css`;
- das Foto beim Zeigen auf eine Zeile der Rezeptliste (Deckkraft 0,2 s, Fahrt und Drehung 0,35 s);
- das „+“ und das Einblenden der Antwort in `src/components/FaqItem.astro` und `src/components/HomeFoldSection.astro` (0,35 s).

**Skizze:** `23-09-hover.png`

**Fassungen:**

- **a (dezent), Farbe schaltet.** Jede Farbe wechselt bei Zeigen, Fokus und Druck in einem Schritt. Was fährt (Ecken, Füllung, Foto), fährt weiter, aber in 0,2 s.
- **b (mittel), zwei Stellungen.** Wie a. Die Sucher-Ecken springen in zwei Stellungen an ihren Platz (`steps(2, end)`, 0,1 s) und sind vom ersten Bild an voll sichtbar. Die Füllung des Starter-Knopfs steigt in vier Stufen (`steps(4, end)`, 0,35 s). Das „+“ dreht nicht, es wechselt. Antworten und das Foto an der Zeile stehen in einem Schritt.
- **c (radikal), Eisen.** Wie b. Die gezeigte oder fokussierte Zeile der Rezeptliste und des Menüs wird in einem Schritt schwarz, mit Schrift in Papier. Blau kommt bei Hover nicht mehr vor. Es bleibt bei Auswahl und Maß.

**Reduzierte Bewegung:** Dieselben Endzustände, sofort.

**Pixelgleichheit:** null. Reines CSS unter dem Attribut.

**Sonstiges Risiko:**

- Der Starter-Knopf behält in b seine 0,35 s. Dort steigt etwas, und was steigt, darf Zeit haben.
- c berührt die Blau-Regel von Agent 24 und die Regel „höchstens eine schwarze Fläche pro Bildschirm“ aus 21. Die schwarze Zeile ist flüchtig, aber neben dem schwarzen Kopf der Stückliste oder einem schwarzen Backschritt (22-4) kann es zu viel werden.
- c: Papier auf Tinte liegt über 14 zu 1. Die Sucher-Ecken stehen dann in Tinte auf Beton.
- Am Handy gibt es kein Zeigen. Dort gilt c nur für den Tastaturfokus.

**Aufwand:** a = S, b = S, c = S bis M.

**Bezug zur Richtung:** „Nichts blendet weich.“ c nimmt „Schwarz als Stoff“ und „Blau zurück auf zwei Aufgaben“ in die Bedienung.

---

## 23-10 Am Plotter: Maßlinien und Zeitplan

**In einem Satz:** Maßlinien ziehen sich einmal von der Mitte zu ihren Anschlägen, und der Zeitplan zeichnet sich kürzer, mit gestempelten statt geschriebenen Texten.

**Verb:** zeichnen, dann stempeln.

**Ersetzt und ergänzt:**

- neu: Bewegung an der Maßlinie, `src/components/DimensionLine.astro` (heute ohne Bewegung);
- ersetzt: den Ablauf in `src/lib/scheduleDraws.ts`. Heute: Der Stift fährt 1,4 s, `linear`. Danach kommen alle Texte nacheinander, 2 bis 3 s: die gedruckten in höchstens 0,6 s, die Notizen Buchstabe für Buchstabe (26 ms je Buchstabe), zuletzt „genießen“ (0,35 s). Bei jedem Planwechsel läuft alles neu.

**Skizze:** `23-10-plotter.png`

**Fassungen:**

- **a (dezent), Maßlinie und kürzere Texte.** Die blaue Maßlinie zieht sich beim ersten Erscheinen von der Mitte zu beiden Anschlägen, 0,5 s, `linear`. Die Anschläge setzen auf, wenn die Linie sie erreicht. Die Zahl steht 0,1 s später, in einem Schritt. Im Zeitplan bleibt die Folge, aber die Texte brauchen zusammen höchstens 1,4 s. Die Notizen kommen Wort für Wort statt Buchstabe für Buchstabe.
- **b (mittel), Stempel unterwegs.** Maßlinie wie a. Im Zeitplan fährt der Stift weiter 1,4 s. Uhrzeiten, Tagesmarken und Beschriftungen setzen in einem Schritt auf, wenn der Stift sie passiert, nicht danach. Dann die Notizen, jede in 0,2 s, zusammen höchstens 0,7 s. „genießen“ kommt zuletzt, in einem Schritt. Zusammen höchstens 2,1 s. Beim Planwechsel läuft nicht alles neu: Die Balken liegen in einem Schritt neu, und die Uhrzeiten, die sich ändern, zählen um wie in 23-4 (0,2 s).
- **c (radikal), Halte.** Wie b. Der Stift hält an jeder „du“-Marke 0,1 s, und die Marke wird gestempelt. Alle Halte zusammen dauern höchstens 0,7 s. Die Nacht läuft ohne Halt durch. Zusammen höchstens 2,8 s.

**Reduzierte Bewegung:** Maßlinie und Zeitplan stehen fertig da, wie heute.

**Pixelgleichheit:** null. Die Maßlinie ist CSS und ein kleiner Beobachter in der Fassung. Am sichersten ist ein Ausschnitt (`clip-path`) über die ganze Linie samt Anschlägen. Der Zeitplan ist die schwierigste Stelle: `scheduleDraws.ts` hat seinen eigenen Ablauf und lässt sich nicht von außen umstellen. Die Fassung muss dessen Animationen beim Start beenden und ihre eigenen setzen, oder ein eigenes Markup mitbringen.

**Sonstiges Risiko:**

- b nimmt einen Auftrag von Valentin zurück (2026-12-19: Der Plan zeichnet sich nach jedem Planwechsel neu). Das ist eine Frage an ihn.
- Mit 22-10 (eine Notiz pro Bildschirm) gibt es weniger Notizen zu setzen. Die Zeiten werden dann von selbst kürzer.
- Die Zeichnung des Zeitplans ist für Screenreader verborgen. Der Plan steht als Text von Anfang an da. Das bleibt.

**Aufwand:** a = S bis M, b = M bis L, c = L.

**Bezug zur Richtung:** „Zeichnen: erst Kanten, dann Maße, dann Wörter. Einmal, beim ersten Erscheinen.“ „Stempeln: Marken und Datum setzen in einem Schritt auf.“ Zeit bleibt eine Länge: Der Stift fährt gleichmäßig.

---

## 23-11 Fotos am Schnitt, Marken gestempelt

**In einem Satz:** Große Fotos öffnen sich einmal an einer Schnittlinie, und kleine Marken setzen in einem Schritt auf.

**Verb:** schneiden, stempeln.

**Ergänzt:** Fotos erscheinen heute ohne Bewegung (Kopf der Rezeptseite, `src/components/DetailPhoto.astro`, das Foto in „Über pH4“). Marken stehen von Anfang an (`src/components/DraftTag.astro`, „foto folgt“ in `src/components/PhotoPlaceholder.astro`).

**Skizze:** `23-11-fotos.png`

**Fassungen:**

- **a (dezent), Schnitt, einmal.** Kommt ein großes Foto zu einem Drittel ins Bild, zieht sich auf halber Höhe eine 2 px starke Tintenlinie über seine Breite (0,2 s, `linear`). Dann öffnet es sich nach oben und unten (0,5 s, `--ease-sweep`). Zusammen 0,7 s, einmal. Am Ende steht das Foto ganz.
- **b (mittel), dazu Stempel.** Wie a. Marken („entwurf“, „foto folgt“ in der Form von 22-7 b) setzen 0,2 s nach ihrem Träger auf: in einem Schritt, mit einem Druck von zwei Stellungen (Größe 1,06 auf 1, `steps(2, end)`, 0,1 s). Keine Drehung, kein Farbspritzer.
- **c (radikal), schräger Schnitt.** Wie b, aber der Schnitt liegt schräg wie der Einschnitt im Laib und öffnet sich in sechs Schritten (`steps(6, end)`, 0,7 s). Das gilt auch für das kleine Foto an der Zeile der Rezeptliste (dort drei Schritte, 0,2 s).

**Reduzierte Bewegung:** Fotos und Marken stehen.

**Pixelgleichheit:** null. CSS und ein Beobachter in der Fassung. Der versteckte Anfangszustand gilt nur, wenn das Skript der Fassung läuft. Ohne Skript ist nichts versteckt.

**Sonstiges Risiko:**

- Das Foto wird nie verändert: kein Beschnitt, kein Filter. Der Ausschnitt gilt nur während der 0,7 s.
- Ein Foto im ersten Bildschirm wäre kurz verdeckt. Das kann die Messung der Ladezeit (größtes sichtbares Bild) verschieben. Vor einer Übernahme messen.
- Schnitt an Überschrift, Foto und Seitenwechsel zugleich wäre ein Muster ohne Grund. Deshalb die Regel oben: ein Schnitt zur selben Zeit.
- Die Richtung des Schnitts (waagerecht oder schräg) muss für die ganze Seite dieselbe sein. Wer 23-1 b wählt, nimmt hier a oder b.

**Aufwand:** a = S bis M, b = S, c = M.

**Bezug zur Richtung:** „Schneiden: Fotos und Überschriften öffnen sich entlang einer Schnittlinie.“ Das Foto ist eine der drei warmen Stellen. Der Schnitt gibt ihm einen Auftritt, ohne es anzufassen.

---

## 23-12 Der Takt: gerade Kurven, langsames Licht

**In einem Satz:** Die zwei Kurven und die Dauern der ganzen Seite werden kürzer und gerader, und das wandernde Licht auf dem Beton wird so langsam, dass man es nicht mehr als Bewegung sieht.

**Verb:** einrasten, für alles, was die anderen Vorschläge nicht einzeln fassen.

**Ersetzt:**

- die Bewegungswerte in `src/styles/tokens.css`: `--ease` (`cubic-bezier(0.2, 0.8, 0.2, 1)`), `--ease-sweep`, `--dur-half` 0,35 s, `--dur-panel` 0,5 s, `--dur-sweep` 1 s, `--dur-light` 14 s;
- das Betonlicht in `src/styles/base.css` (`concrete-light`): Zwei Betonkacheln blenden in 14 s weich ineinander, hin und her.

**Skizze:** `23-12-takt.png`. Ein Klotz auf einer Schiene, fünf Bilder in gleichen Zeitabständen, je Kurve.

**Fassungen:**

- **a (dezent), kürzer.** Die Kurven bleiben. `--dur-half` 0,2 s, `--dur-panel` 0,35 s, `--dur-sweep` 0,7 s. Das Betonlicht braucht 28 s je Richtung.
- **b (mittel), gerade.** Dauern wie a. `--ease` wird `linear`: Antworten auf eine Geste fahren gerade und stoppen hart. `--ease-sweep` bleibt. Das Betonlicht braucht 56 s und läuft `linear`, wie Tageslicht.
- **c (radikal), Rasten.** `--ease` wird `steps(4, end)`, `--ease-sweep` wird `steps(6, end)`. Die ganze Seite bewegt sich in sichtbaren Schritten. Das Betonlicht steht: Die Wand bewegt sich nicht.

**Reduzierte Bewegung:** Wie heute. Das Betonlicht steht dann ohnehin.

**Pixelgleichheit:** null. Drei bis sechs Variablen unter dem Attribut. Das ist der kleinste Eingriff der Runde.

**Sonstiges Risiko:**

- Einige Skripte lesen die Kurven aus dem CSS (`pageWipe.ts`, `rowOpens.ts`, `partsFollow.ts`). Sie folgen der Fassung von selbst. Ihre Dauern stehen aber fest im Skript und folgen nicht. In c fährt dann auch der Name in „Die Zeile geht auf“ in sechs Schritten. Das muss man sehen, bevor man es zeigt.
- c ist die Fassung, die am ehesten wie ein Fehler wirkt (ruckelnde Seite statt gewollter Raste). Sie zeigt, wo die Grenze liegt.
- Das Betonlicht muss mit dem Korn aus 22-1 zusammen geprüft werden.
- Die Einzelvorschläge 23-1 bis 23-11 setzen eigene Werte. 23-12 wirkt auf alles Übrige.

**Aufwand:** a = S, b = S, c = S.

**Bezug zur Richtung:** „Mechanisch. Nichts federt, nichts blendet weich.“ Der Beton wird Wand: Eine Wand ändert ihr Licht über den Tag, nicht über 14 Sekunden.

---

## Übersicht

| Nr. | Titel | Verb | a | b | c | Aufwand a/b/c |
|---|---|---|---|---|---|---|
| 23-1 | Überschrift als Schnitt | schneiden | harte Kante | Schnittlinie | schräg, in Schritten | S / S–M / M |
| 23-2 | Seitenwechsel | schneiden, stempeln | Blatt | Schnitt | Klappe | S / M / S–M |
| 23-3 | Kasten im Arbeitsplan | einrasten, zeichnen | harter Schritt, Pause | erstes Bild gezeichnet | jedes Bild gezeichnet | S / M / M–L |
| 23-4 | Zählwerk | einrasten | Rolle in Schritten | Umschalter springen | Fallblatt | S / S / M |
| 23-5 | Laib | zeichnen, Gare | ohne Blenden, Pause | Einschnitt geht auf | einmal | S / M / M |
| 23-6 | Starterglas | einrasten, langsam | ruhige Zeichen, Pause | Blasen steigen | einmal, auf Abruf | M / M / M–L |
| 23-7 | Anhänger | weiche Ausnahme | klingt ab | losgelassen | still | S / S–M / S–M |
| 23-8 | Schublade | einrasten | gerade | Schublade | Rastschiene | S / M / L |
| 23-9 | Hover und Fokus | einrasten | Farbe schaltet | zwei Stellungen | Eisen | S / S / S–M |
| 23-10 | Maßlinien und Zeitplan | zeichnen, stempeln | Maßlinie, kürzere Texte | Stempel unterwegs | Halte | S–M / M–L / L |
| 23-11 | Fotos und Marken | schneiden, stempeln | Schnitt | dazu Stempel | schräger Schnitt | S–M / S / M |
| 23-12 | Der Takt | einrasten | kürzer | gerade | Rasten | S / S / S |

## Hinweise für den Kurator (Agent 25)

- **Was zusammengehört:**
  - 23-1 b, 23-2 b und 23-11 a sind eine Geste: der Schnitt. Zusammen mit „Die Zeile geht auf“ hat die Seite dann eine einzige Art zu erscheinen. Das ist mein stärkster Block.
  - 23-3 a, 23-4 a, 23-8 a und 23-9 a oder b sind klein und billig. Gemeinsam machen sie die Bedienung hart und gerade.
  - 23-5, 23-6 und 23-7 sind die drei langsamen Dinge. Sie sollten dieselbe Regel bekommen: mit Pause oder einmal.
- **Was sich beißt:**
  - Der waagerechte Schnitt (23-1 b, 23-11 a) und der schräge (23-1 c, 23-11 c). Eine Richtung für die ganze Seite.
  - 23-12 c mit fast allem. Es ist ein Versuch für sich.
  - 23-9 c mit 22-4 und 22-11 auf demselben Bildschirm: zu viel Schwarz.
  - 23-5 c und 23-6 c zusammen: Dann bewegt sich auf der Startseite nach 30 s nichts mehr. Das kann gewollt sein.
- **Abhängig von Agent 22:**
  - 23-5 b und c brauchen die Zeichnung aus 22-2.
  - 23-6 b braucht die Zeichen aus 22-3 b1.
  - 23-7 passt zu jeder Fassung von 22-6. 23-11 b nutzt die Marke aus 22-7 b.
  - 23-10 wird mit 22-10 kürzer.
- **Abhängig von Agent 24:** 23-9 c nimmt Blau aus dem Hover. Das passt zur Blau-Regel, muss aber mit den Themen geprüft werden.
- **Aufteilung ohne Überschneidung:** 23-1, 23-2, 23-11 und 23-12 fassen globale Dateien an (Sweep, Seitenwechsel, Tokens). Sie gehören zu einem Umsetzer. 23-3 bis 23-10 hängen an einzelnen Komponenten.
- **Meine Reihenfolge nach Wirkung:** 23-2 (b), 23-1 (b), 23-5 (a, mit 22-2 dann b), 23-3 (a), 23-7 (b), 23-6 (a), 23-8 (a), 23-4 (a), 23-11 (a), 23-9 (b), 23-10 (a), 23-12 (a).

## Offene Fragen an Valentin

- 23-10 b: Der Zeitplan würde sich beim Planwechsel nicht mehr ganz neu zeichnen. Das hattest du am 19.12. so bestellt. Darf die Fassung das zeigen?
- 23-7: Soll der Anhänger nach dem Ausschwingen wirklich stillhängen? Heute pendelt er ohne Ende.
- 23-5 c und 23-6 c: Dürfen Laib und Glas nach einem Durchlauf stehen bleiben?
- 23-2 c: Passt die Zeile der Klappe so, „BR-01 · weizenbrot“? Und bei Seiten ohne Kennung nur der Name?
- 23-6 c: Dürfen die drei Stufen neben dem Glas zu Bedienelementen werden?
- 23-9 c: Darf die gezeigte Zeile schwarz werden statt blau?
