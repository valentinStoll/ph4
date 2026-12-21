# Ästhetik-Runde: Auswahl und Aufteilung

Agent 25 (Kurator), Stand 2026-12-21. Grundlage: `21-moodboard.md`, `21-richtung.md`, `22-bildsprache.md`, `23-bewegung.md`, `24-farbe-typo.md`, die Schalter-Technik aus Commit `87012cc` (`koordination.md` in diesem Ordner). Nichts gebaut, nichts in `src/`, `scripts/` oder `tests/` geändert.

## Oberste Leitlinie

Wortlaut von Valentin (2026-12-19). Gilt vor allem anderen.

> Was pH4 ist:
>
> - ein persönliches Notizbuch und eine Rezeptsammlung meiner eigenen, erprobten Sauerteig-Rezepte
> - optisch, stilistisch und ästhetisch verbindet es den Stil technischer Zeichnungen und eine brutalistische, minimalistische, moderne Ästhetik mit der traditionellen Handwerkskunst des Sauerteigbackens
>
> Ästhetik ist das wichtigste Wort. Nicht nur im Stil technischer Zeichnungen bleiben (das auch), sondern immer die Ästhetik der Seite im Blick haben: Brutalismus, Minimalismus, Inspiration aus Architektur, Mode und Kunst. Und im Kontrast dazu das Thema, die traditionelle Backkunst des Sauerteigs, in diese neue Ästhetik und technische Bildsprache übersetzen.

## Kurz

- Der Auftrag sagt: Der Kurator „wählt die stärksten Vorschläge aus, die zusammen ein stimmiges Gesamtbild ergeben“. Es wird also ausgewählt, nicht alles gebaut.
- Vorgeschlagen sind 33 Vorschläge mit 101 Fassungen und 3 Farbthemen. Gebaut werden **alle 33 Vorschläge, aber nur 66 Fassungen**, dazu die 3 Themen. Kein Vorschlag fällt ganz weg, weil jeder einen Punkt aus der Richtung „Rohbau mit Protokoll“ trägt. Gestrichen sind Fassungen: fast alle radikalen, die ihre eigenen Autoren als Kostüm, Schau oder Gegenprobe bezeichnen, und alle, die sich gegenseitig ausschließen.
- Zwei Bereiche ohne gemeinsame Datei:
  - **Bereich A, „Dinge“** (Umsetzer 26, `registry-a.ts`): Laib, Glas, Anhänger, Backschritt, Kasten, Mehl-Blatt, Fotoplatz, Notizen. Jedes Ding gehört ganz zu A, mit Bild und Bewegung. 13 Vorschläge, 28 Fassungen.
  - **Bereich B, „Wand, Takt, Schrift“** (Umsetzer 27, `registry-b.ts`): die 3 Farbthemen, Beton, Zeitplan, Kanten, alle seitenweiten Bewegungen, alle Schrift-Vorschläge. 20 Vorschläge, 38 Fassungen, dazu die 3 Themen.
- Jeder Bereich hat eine Stufe 1 (zuerst, das Gesamtbild) und eine Stufe 2 (danach, wenn die Zeit reicht). Die Reihenfolge der Commits ist die Reihenfolge nach Wert. Bricht ein Umsetzer ab, ist das Wichtigste fertig.

## Das Gesamtbild

Die Auswahl folgt den drei Sätzen der Richtung.

1. **Kühler bauen, wärmer backen.** Der Tonumfang ist das Hauptproblem der Seite. Darauf zielen die drei Themen, der Beton mit Korn und Fuge (22-1), der schwarze Backschritt (22-4) und die zwei Schwärzen im Zeitplan (22-11). Das Warme wird stärker an seinen drei Orten: der Laib bekommt Licht (22-2), der Bleistift wird seltener (22-10) und bekommt eine glaubwürdigere Hand (Typo 3), das Foto bekommt einen Auftritt (23-11).
2. **Protokoll statt Schmuck.** Kleine Angaben in Tinte (Typo 1), der Anhänger als Chargenzettel (22-6), die Schildzeile (22-8), das Mehl-Blatt als Tabelle (22-5), Nummern an den Zeichnungen (22-12), ein Etikett für alle Schilder (Typo 7).
3. **Bewegen wie in der Werkstatt.** Der Schnitt als die eine Geste (23-1, 23-2, 23-11), Einrasten in Kasten, Zählwerk, Schublade und Hover (23-3, 23-4, 23-8, 23-9), langsame Gare mit Pause (23-5, 23-6), der Anhänger als einzige weiche Ausnahme (23-7).

### Rangfolge nach Wert für die Richtung

Die zwölf stärksten Stücke, über beide Bereiche:

| Rang | Vorschlag | Warum |
|---|---|---|
| 1 | Themen 1 bis 3 | Der Tonumfang ist die Kernfrage. Alles andere muss darauf bestehen. |
| 2 | 22-2 Laib, mit 23-5 | Wichtigste Einzelaufgabe laut 21. Valentin hat Vorschläge dazu ausdrücklich bestellt. |
| 3 | 22-4 Backschritt als Eisen | Schwarz als Stoff, der Höhepunkt bekommt Gewicht. |
| 4 | 22-1 Beton mit Korn und Fuge | Aus Hintergrund wird Wand. |
| 5 | 23-2 Seitenwechsel | Der blaue Bildschirm widerspricht der Blau-Regel am lautesten. |
| 6 | 23-1 Überschrift als Schnitt | Die häufigste Bewegung der Seite, heute weich und unscharf. |
| 7 | 22-3 Glas, mit 23-6 | Das schwächste Bild der Seite. Auch hier hat Valentin Vorschläge bestellt. |
| 8 | 22-11 Zeitplan | Nacht und Ofen als zwei Schwärzen. |
| 9 | 22-5 Mehl-Blatt | Der am wenigsten brutalistische Teil der Seite. |
| 10 | Typo 1 und Typo 3 | Protokoll in Tinte, eine Hand. |
| 11 | 22-6 Anhänger, mit 23-7 | Starke Idee, heute dünnes Objekt. |
| 12 | 22-7 „foto folgt“ | Nimmt zwei große helle Flächen aus dem ersten Bildschirm. |

### Leitkombination

Diese Kombination ist das Gesamtbild, das der Kurator für das stimmigste hält. Agent 28 prüft sie als Ganzes, die Galerie verlinkt sie:

`?thema=1&stil=2201b,2202b,2305b,2203c,2306b,2204b,2211b,2205b,2206b,2307b,2207a,2301b,2302b,2311a,2303a,2304a,2308a,2309b,2401b,2402b,2403a`

Zu prüfen ist daran vor allem die Regel „höchstens eine schwarze Fläche pro Bildschirm“ (schwarzer Backschritt neben dem schwarzen Kopf der Stückliste) und die Regel „höchstens ein Schnitt zur selben Zeit“.

### Stipple-Laib und ASCII-Glas

Valentins Vormerkung vom 2026-12-20 (er möchte Vorschläge, wie beide schöner aussehen könnten) und sein Inspirationsdokument sind Anstoß, keine Vorgabe. Die Antwort darauf sind 22-2 und 22-3 mit je allen ernsthaften Fassungen, samt Bewegung (23-5, 23-6). Ohne Schalter bleiben Laib und Glas genau, wie sie sind. Das Favicon und der kleine Laib im Anhänger bleiben in dieser Runde unverändert.

## Technik für beide Bereiche

Es gilt `docs/aesthetik/koordination.md`. Hier steht nur, was die Auswahl dazu festlegt.

### Schalternummern

- Die Nummer ist die Vorschlagsnummer vierstellig: 22-2 wird `2202`, 23-11 wird `2311`, Typo 3 wird `2403`. Der Schalter heißt dann `?stil=2202b`, das Attribut `data-stil-2202="b"`.
- Die Technik kennt nur die Fassungen `a` bis `d`. Deshalb zwei Umbenennungen:
  - 22-2: a bleibt `a`, b1 wird `b`, b2 wird `c`, c wird `d`.
  - 22-3: a bleibt `a`, b1 wird `b`, b2 wird `c`. Die Fassung c (Präparat) wird nicht gebaut.
- Sonst behalten die Fassungen ihren Buchstaben aus dem Vorschlag, auch wenn eine fehlt (2402 hat nur `b` und `c`, 2309 nur `b` und `c`).
- Im Verzeichnis stehen nur die ausgewählten Fassungen. Nicht ausgewählte werden nicht angemeldet.
- Videos von Agent 28 heißen `<nr><fassung>-<1512|390>.webm`, zum Beispiel `2202b-1512.webm`.

### Wie eine Variante an die Seite kommt

- Zuerst von außen: eine Trägerkomponente unter `src/aesthetik/<nr>-<kurzname>/`, die nur `<style is:global>` und `<script>` enthält. Jede Regel beginnt mit `html[data-stil-<nr>…]`. Vorhandene Skripte und Stile werden nie geändert.
- Braucht eine Fassung eigenes Markup oder Daten aus dem Build, steht in der vorhandenen Komponente genau das Muster aus `koordination.md`: Importzeile der `.astro`-Komponente, Importzeile `AESTHETIK_ENABLED`, eine Zeile `{AESTHETIK_ENABLED && <… />}`. Sonst nichts: keine neue Klasse, kein neues Attribut, kein Wrapper am vorhandenen Markup.
- Vorhandene Dateien, die ein Bereich mit solchen Zeilen berühren darf, stehen unten abschließend. Jede andere vorhandene Datei ist für beide tabu. Wer eine weitere braucht, baut die Fassung nicht und meldet es dem Orchestrator.
- Bilder, Kacheln, Schriftdateien und Daten einer Variante liegen unter `src/aesthetik/<nr>-…/` und werden nur von dort importiert. Nichts kommt nach `public/`.
- `package.json` und `package-lock.json` fasst niemand an. Neue Schriften kommen als lokale `woff2`-Dateien mit Lizenzdatei in den Ordner der Variante (aus dem `@fontsource`-Paket entnommen). Lässt sich eine Schrift nicht laden, bleibt die Fassung `built: false` und steht im Bericht.
- Kein PDF ändert sich. Der Ästhetik-Build übernimmt die PDFs aus `dist/`. Was ein Vorschlag „auch im PDF“ will (Typo 3, Legende von 22-11), ist Sache nach Valentins Wahl.
- `docs/aesthetik/koordination.md`, `docs/koordination.md` und `progress.md` ändert kein Umsetzer. Die erlaubten Stellen in vorhandenen Dateien stehen in diesem Dokument. Abweichungen gehen im Bericht an den Orchestrator.
- Tests: je Vorschlag eine eigene Datei `tests/aesthetik-<nr>.spec.ts` (B dazu `tests/aesthetik-thema.spec.ts`). Vorhandene Tests und Vergleichsbilder werden nicht geändert.
- Eigene Hilfsskripte heißen `scripts/aesthetik-a-*.mjs` (A) und `scripts/aesthetik-b-*.mjs` (B). Kein vorhandenes Skript wird geändert, keines hängt am normalen Build.

### Absprachen zwischen den Bereichen

Kein Bereich wartet auf den anderen. Drei feste Namen genügen:

- **Farben nur über Tokens.** A benutzt `var(--ink)`, `var(--paper)`, `var(--accent)` und so weiter, nie feste Farbwerte. Für schwarze Flächen `var(--eisen, var(--ink))`, für Schrift darauf `var(--on-eisen, var(--paper))`. So laufen A-Varianten mit den Themen von B, auch wenn B noch nicht fertig ist.
- **`.ae-ink-image`:** Diese Klasse setzt A an jedes eigene Rasterbild, das in dunkler Tinte gezeichnet ist (Laib-Sprite). B kehrt solche Bilder in Thema 3 um.
- **`.ae-mark`:** Diese Klasse trägt die Marke „foto folgt“ aus 2207b. B stempelt in 2311b alles mit dieser Klasse und die vorhandene Marke „entwurf“.

### Was „gelungen“ für jede Fassung heißt

Diese Punkte gelten immer und stehen unten nicht noch einmal:

- Ohne Schalter pixelgleich, `tests/aesthetik-infra.spec.ts` grün, `dist/` unverändert.
- Bei 1512 und 390 px geprüft. Was am Handy entfällt oder anders ist, steht im Verzeichnis-Eintrag.
- Bei reduzierter Bewegung steht sofort das Endbild.
- Sichtbarer Fokus, AA-Kontrast, 44 px Trefferfläche am Handy, axe ohne Befund.
- Kein Text, keine Menge, keine Zeit, keine Temperatur von Valentin geändert. Jedes neue Wort ist im Quelltext `TODO(valentin)` und trägt auf der Seite die Marke „entwurf“.
- Kein Verlauf, kein Leuchten, keine neue Farbe, kein Grau.
- Die Fassung bricht mit keinem der drei Themen sichtbar (Stichprobe auf ihrer `tryPath`-Seite).

### Commits

- Ein Commit pro Vorschlag und Fassung, in der Reihenfolge der Tabellen unten. Nachricht `feat(aesthetik-<nr><fassung>): …`, für Themen `feat(aesthetik-thema-<n>): …`.
- Der erste Commit eines Vorschlags meldet ihn im Verzeichnis an (alle ausgewählten Fassungen `built: false`), setzt die Zeilen in vorhandenen Dateien und baut die erste Fassung. Jeder Commit setzt genau eine Fassung auf `built: true` und bringt ihren Test mit.
- Nach höchstens zwei Anläufen ohne Erfolg bleibt die Fassung `built: false`, der Umsetzer geht weiter und nennt sie im Bericht.

## Bereich A: Dinge (Umsetzer 26)

13 Vorschläge, 28 Fassungen. Verzeichnis: `src/aesthetik/registry-a.ts`.

### Dateien

**Neu anlegen darf A:**

- `src/aesthetik/2202-…/`, `2203-…/`, `2204-…/`, `2205-…/`, `2206-…/`, `2207-…/`, `2208-…/`, `2210-…/`, `2212-…/`, `2303-…/`, `2305-…/`, `2306-…/`, `2307-…/`
- `tests/aesthetik-<nr>.spec.ts` für diese Nummern
- `scripts/aesthetik-a-*.mjs`

**Ändern darf A:** `src/aesthetik/registry-a.ts`.

**Mit dem Zeilenmuster berühren darf A** (und nur A):

| Datei | Für |
|---|---|
| `src/components/HomeIntro.astro` | 2202, 2305, 2208 |
| `src/components/OvenSpringLoaf.astro` | 2202, 2305 (nur falls die Stelle in `HomeIntro` nicht reicht) |
| `src/components/StarterJar.astro`, `src/pages/index.astro`, `src/pages/starter.astro` | 2203, 2306 |
| `src/components/WorkPlan.astro`, `src/components/WorkPlanStepText.astro` | 2204, 2210 |
| `src/components/FlourOverview.astro` | 2205 |
| `src/components/ObjectTag.astro`, `src/components/ObjectTagCard.astro` | 2206, 2307 |
| `src/components/PhotoPlaceholder.astro` | 2207 |
| `src/components/StepCarousel.astro`, `src/components/StepDrawings.astro`, `src/components/DrawingPatterns.astro` | 2212, 2303 |

A hat keinen Träger in `BaseLayout`. Jede A-Variante hängt an der Komponente ihres Dings. `src/pages/404.astro` bleibt unberührt, der Laib dort bleibt der heutige.

### Reihenfolge, Schalter und Abnahme

**Stufe 1**

| Nr. | Schalter | Fassung | Gelungen, wenn |
|---|---|---|---|
| 1 | `2202a` | Laib, Licht von einer Seite (22-2 a) | Der Laib liest sich als Brot mit Licht von links oben: helle Seite fast leer, Schatten zum Aufliegen, Einschnitt als dunkelste Stelle, kein Umriss. Platz, Größe, Maßlinie und Notiz bleiben, nichts verschiebt sich. |
| 2 | `2202b` | Laib, Punktierstich (22-2 b1) | Wie a, mit drei Punktgrößen. Die Ringe des Gärkorbs sind Punktreihen mit Lücken und wirken nicht wie eine Schallplatte. |
| 3 | `2202c` | Laib, Raster (22-2 b2) | Der Laib steht im 6-px-Raster „Teig“ der Zeichnungen, die Punktgröße trägt das Licht, nichts flimmert bei 390 px. |
| 4 | `2202d` | Laib, Schnittstapel (22-2 c) | Etwa 30 Profile mit Kerbe und Ohr auf einer Standlinie. Man sieht ein Objekt an einem Ort, keine Höhenlinien-Fläche. |
| 5 | `2305a` | Laib ohne Blenden, mit Pause (23-5 a) | Der heutige Laib geht auf, hält 6,3 s und springt hart zurück. Keine Deckkraft bewegt sich. Reines CSS. |
| 6 | `2305b` | Der Einschnitt geht auf (23-5 b) | Der Körper steht still, nur der Schnitt wird gezogen und öffnet sich in zehn Schritten, dann Halt. Läuft auf 2202 a, b und c, ohne 2202 schaltet es den Laib von 2202b selbst ein. |
| 7 | `2204a` | Backschritt, schwarzer Kopf (22-4 a) | Genau ein schwarzes Feld pro Arbeitsplan, darin die Phase und die erste Backtemperatur groß. Die Zahl kommt aus demselben Feld wie im Text und ist `aria-hidden`. |
| 8 | `2204b` | Backschritt, der ganze Schritt (22-4 b) | Die ganze Zeile ist schwarz mit feiner Rille, Text in Papier, Temperaturen groß. Die Notiz steht unter dem Band, der Kasten hat einen Papierrand. Alle sieben Rezepte geprüft: Wo keine eindeutige Temperatur lesbar ist, steht das Feld ohne Zahl. |
| 9 | `2203a` | Glas, Kontrast und Skala (22-3 a) | Zeichen in Tinte und eine Stufe größer, Wand aus Rahmenzeichen, „start“ und „×2“ sitzen an einer Skala. |
| 10 | `2203b` | Glas, vier Zeichen (22-3 b1) | Der Inhalt besteht nur aus `:`, `o`, `O` und `~`: unten dicht, oben Blasen. Man sieht ohne Erklärung, dass der Starter lebt. Die Legende ist Entwurf. |
| 11 | `2203c` | Glas gezeichnet (22-3 b2) | Das Glas ist eine 2-px-Linie aus der Familie der Zeichnungen, mit Skala und Schriftfeld. Linie und Zeichen passen bei jeder Größe aufeinander. Die Stufe steht als Wort am Glas, „×2“ ist die eine blaue Linie. |
| 12 | `2306a` | Glas, ruhige Zeichen und Pause (23-6 a) | Kein Flimmern mehr: Jede Stelle behält ihr Zeichen, nur der Pegel rastet zeilenweise. 4,2 s Halt am Höchststand. Die Textalternative bleibt. |
| 13 | `2306b` | Glas, Blasen steigen (23-6 b) | Mit den vier Zeichen: Blasen wandern als Lücken nach oben und platzen an der Oberfläche, die Pegelmarke rastet auf „×2“. Läuft im Glas der gewählten Fassung von 2203, ohne 2203 im Glas von 2203b. |
| 14 | `2205a` | Mehl-Blatt, eckig und Tinte (22-5 a) | Keine runden Karten, keine Punktlinien, kein blauer Text. Blau steht im Mehl-Blatt nur noch für die Auswahl. Vorschaubild und Tüten sitzen wie heute. |
| 15 | `2205b` | Mehl-Blatt wie die Stückliste (22-5 b) | Jede Mühle ist ein Blatt mit schwarzem Kopf und Zeilen mit Linien, Eiweiß rechtsbündig in gleich breiten Ziffern. Es steht kein neuer Spaltenkopf: „Eiweiß“ bleibt in jeder Zeile, bis Valentin die Angabe bestätigt. |
| 16 | `2207a` | „foto folgt“ als Rahmen (22-7 a) | Keine helle Fläche mehr, ein gestrichelter 2-px-Rahmen im Format des Fotos, das Bleistiftwort bleibt. Der erste Bildschirm des Weizenbrots wirkt leichter, nicht kaputt. |
| 17 | `2207b` | „foto folgt“ als Marke (22-7 b) | 1-px-Rahmen mit gepunkteten Diagonalen, „foto folgt“ als Marke in der Ecke (Klasse `.ae-mark`). Die Marke „entwurf“ bleibt unberührt, „erprobt“ gibt es nicht. |
| 18 | `2206a` | Anhänger, Linie und Schnur (22-6 a) | 2-px-Rand samt abgeschrägter Ecke, Öse, 2-px-Schnur bis zur Überschrift. Position und Neigung 3° bleiben. |
| 19 | `2206b` | Anhänger als Chargenzettel (22-6 b) | Schwarzer Kopf mit Name und Blattnummer, darunter feste Spalten mit den heutigen Angaben. Keine neue Angabe. Der Zettel nimmt dem Foto nicht die Wirkung. Beim Starter bleibt das Glas im Anhänger. |
| 20 | `2307a` | Anhänger klingt ab (23-7 a) | Drei Halbschwingungen mit fallender Weite, dann Ruhe bei 3°, einmal je Seitenaufruf. Gilt für den heutigen Anhänger und für 2206 a und b. |
| 21 | `2307b` | Anhänger losgelassen (23-7 b) | Beginnt 4° neben der Ruhelage und klingt in 5,25 s ab. Zeigen oder Tippen stößt ihn noch einmal an. Er verdeckt dabei keinen Text der Überschrift, der vorher frei war. |
| 22 | `2303a` | Kasten, harter Schritt (23-3 a) | Bild, Beschriftung und Zähler wechseln im selben Bild. Nie stehen zwei Zeichnungen ineinander. Das letzte Bild hält doppelt so lang. Die Pfeile schalten sofort. |
| 23 | `2303b` | Kasten, das erste Bild wird gezeichnet (23-3 b) | Das erste Bild zeichnet sich einmal: Kanten, feine Linien, Maß in Blau, Wort. Ein Klick auf einen Pfeil bricht das Zeichnen ab. |

**Stufe 2**

| Nr. | Schalter | Fassung | Gelungen, wenn |
|---|---|---|---|
| 24 | `2210a` | Notizen, Marke (22-10 a) | Je Phase steht die erste Notiz offen, jede weitere ist eine kleine Bleistiftmarke und öffnet sich an ihrem alten Platz. Jeder Notiztext steht Wort für Wort im Dokument. Das Wort „notiz“ ist Entwurf. |
| 25 | `2208a` | Schildzeile, eine Zeile (22-8 a) | Eine Mono-Zeile in Tinte unter der Maßangabe, mit Name und Zutaten aus den Daten von BR-01. Als Entwurf markiert, weil die Zuordnung zum Brot Valentins Angabe ist. |
| 26 | `2208b` | Schildzeile, Schild (22-8 b) | Kleines Papierschild mit 2-px-Rand: Name, Blattnummer, Zutaten, Maße. Kein Jahr, solange Valentin keines nennt. |
| 27 | `2212a` | Nummer an der Zeichnung (22-12 a) | Jede Zeichnung im Kasten trägt die Nummer ihres Schritts in einem kleinen schwarzen Feld. Der Zähler „1 / 8“ bleibt. |
| 28 | `2212b` | Schraffur für Eisen (22-12 b) | Geschnittenes Gusseisen und Blech sind unter 45° schraffiert statt vollschwarz. Die Schraffur flimmert in keiner Größe des Kastens. |

### Hinweise für A

- **Laib:** Die drei Punkt-Fassungen entstehen aus einem Höhenmodell mit festem Zufallskeim (`scripts/aesthetik-a-*.mjs`), mit dem Einschnitt als eigener Ebene. So kann 2305b ihn bewegen. 2202 selbst steht still und zeigt den offenen Einschnitt. Auf 2202d wirkt 2305b nicht.
- **Glas:** Am Handy (kleines Glas im schwarzen Kasten) Linie und Zeichen in Papier auf Tinte, ohne Schriftfeld und ohne Blasen.
- **Backschritt:** Die Regel „höchstens eine schwarze Fläche pro Bildschirm“ am Bild prüfen (Kopf der Stückliste daneben) und das Ergebnis im Bericht nennen. Nichts an der Stückliste ändern.
- **2210a** ändert nur den Arbeitsplan, nicht die Notizen am Zeitplan und nicht die der Startseite.

## Bereich B: Wand, Takt, Schrift (Umsetzer 27)

20 Vorschläge, 38 Fassungen, dazu die 3 Farbthemen. Verzeichnis: `src/aesthetik/registry-b.ts`.

### Dateien

**Neu anlegen darf B:**

- `src/aesthetik/b/AreaBHead.astro` und `src/aesthetik/b/AreaBBody.astro`: die zwei Träger für alles Seitenweite. Sie binden die Träger der einzelnen B-Vorschläge ein.
- `src/aesthetik/themes/ThemeBridge.astro` (der Themen-Anschluss, siehe unten)
- `src/aesthetik/2201-…/`, `2209-…/`, `2211-…/`, `2301-…/`, `2302-…/`, `2304-…/`, `2308-…/`, `2309-…/`, `2310-…/`, `2311-…/`, `2312-…/`, `2401-…/` bis `2409-…/`
- `tests/aesthetik-<nr>.spec.ts` für diese Nummern, `tests/aesthetik-thema.spec.ts`
- `scripts/aesthetik-b-*.mjs`

**Ändern darf B:** `src/aesthetik/registry-b.ts`, `src/aesthetik/themes.ts`, `src/aesthetik/themes/thema-1.css`, `thema-2.css`, `thema-3.css`.

**Mit dem Zeilenmuster berühren darf B** (und nur B):

| Datei | Für |
|---|---|
| `src/layouts/BaseLayout.astro` | genau zwei Zeilen, im ersten B-Commit: `AreaBHead` neben `AesthetikThemes`, `AreaBBody` neben `AesthetikPanel` |
| `src/components/ScheduleBar.astro`, `ScheduleBarHorizontal.astro`, `ScheduleBarVertical.astro`, `ScheduleChip.astro` | 2211 (Muster und Legende), nur falls es von außen nicht geht |
| `src/components/MorphNav.astro` | 2406 (Code und Dauer im Menü) |
| `src/components/DimensionLine.astro` | 2310, nur falls es von außen nicht geht |
| `src/components/HomeLessons.astro`, `src/components/FaqItem.astro` | 2402, nur falls es von außen nicht geht |

Alles andere in B kommt von außen über die zwei Träger: Seitenwechsel, Überschriften, Zählwerk, Schublade, Hover, Fotos, Takt, Kanten, Beton und alle Schrift-Vorschläge sind CSS und Skript unter dem Attribut. `src/aesthetik/AesthetikThemes.astro`, `AesthetikRuntime.astro`, `AesthetikPanel.astro`, `types.ts`, `direction.ts`, `registry-probe.ts` und die Galerie fasst B nicht an.

### Die drei Farbthemen

Die Themen gehören zu B, weil sie dieselben Schichten berühren wie der Beton (22-1) und der Zeitplan (22-11) und weil der Kontrast auf Beton mit Korn nur aus einer Hand stimmen kann.

**Wie ein Thema in die vorhandene Technik passt:**

- `thema-<n>.css` bleibt, wie `koordination.md` es verlangt: nur Custom Properties, nur unter `html[data-thema='<n>']`. Dort stehen die heutigen sieben Tokens und die neuen aus dem Token-Satz von Agent 24 (`--concrete-tint`, `--eisen`, `--on-eisen`, `--fill`, `--rule-soft`, `--focus-on-eisen` und so weiter).
- Die neuen Tokens ersetzen feste Farbwerte in vorhandenen Komponenten. Die darf niemand ändern. Deshalb gibt es den **Themen-Anschluss** `src/aesthetik/themes/ThemeBridge.astro`, eingebunden über `AreaBHead`. Er enthält nur Regeln, die mit `html[data-thema]` beginnen, und legt die neuen Tokens von außen an die Stellen mit festen Werten (Weiß im Zeitplan, weiche Linien, blaue Lasur, Lasur und Raster des Millimeterpapiers, Tönung der Betontextur mit `multiply`, Fokus auf Schwarz, Abdunklung, Prägung am Logo). Ohne `?thema=` greift keine Regel.
- Das ist eine bewusste Erweiterung der Regel „ein Thema überschreibt nur CSS-Variablen“: Die Themen-Dateien halten sie wörtlich ein, der Anschluss ist ihr Verbraucher. Ein eigener `?stil=`-Schalter dafür wäre falsch, weil `?thema=3` allein dann unlesbar wäre und Valentin die Themen als ganze Seiten-Themen bestellt hat.
- Die Farbe der Browserleiste (`THEME_COLOR`) setzt ein kleines Skript im Anschluss, nur bei gesetztem Thema, und stellt sie beim Abschalten zurück.

**Thema 3 und die Trennung Wand und Blatt** (offene Frage von Agent 24, hier entschieden): Thema 3 wird ganz gebaut, nicht nur als Skizze gezeigt. Die Technik von Agent 20 wird dafür nicht geändert.

- `thema-3.css` setzt an der Wurzel die Wand-Werte (`--ink` hell, `--muted`, `--pencil` als Kreide, `--accent` als Kruste) und daneben die Blatt-Werte unter eigenen Namen (`--blatt-ink`, `--blatt-muted`, `--blatt-pencil`, `--blatt-accent`, `--blatt-rule-soft`, `--blatt-focus`).
- Der Anschluss setzt unter `html[data-thema='3']` auf jeder Papierfläche (Millimeterpapier, Menü, Karten, Umschalter, Balken des Zeitplans, Kasten, Anhänger, Schilder) die Tokens auf die Blatt-Werte zurück: `--ink: var(--blatt-ink)` und so weiter. Weil Custom Properties vererben, gilt das für alles darin.
- Achtung: Eine geerbte Schriftfarbe ist ein fertiger Farbwert, kein Token. Die Regel auf der Papierfläche setzt deshalb auch `color: var(--ink)`.
- Der gepunktete Laib ist mit `multiply` gezeichnet und auf dunkler Wand unsichtbar. In Thema 3 kehrt der Anschluss ihn um (helle Punkte, wie im Skizzenblatt von Agent 24), ebenso jedes Bild mit `.ae-ink-image`. Einen eigens für dunklen Grund gezeichneten Laib gibt es in dieser Runde nicht. Das ist eine bekannte Schwäche von Thema 3 und steht bei den Fragen.
- Das kleine Foto in der Rezeptliste bekommt in Thema 3 eine helle Linie, der schwarze Starter-Block am Handy eine helle Linie oben und unten, wie Agent 24 es beschreibt.
- Der Rezeptname bleibt beim Überfahren hell, nur die Ecken sind farbig.

| Nr. | Schalter | Thema | Gelungen, wenn |
|---|---|---|---|
| 1 | `?thema=1` | Rohbau | Die Werte aus `24-farbe-typo.md` stehen. Blatt zu Wand etwa 2,3 zu 1. Kleine Schrift auf der Wand erreicht auch auf den dunkelsten Stellen der Textur 4,5 zu 1, Fokus auf Schwarz 3 zu 1. Mit diesem Commit kommt der Themen-Anschluss. |
| 2 | `?thema=2` | Rauch | Die Werte stehen, gleiche Kontrastgrenzen. Die Wand wirkt wie Putz, nicht wie Kraftpapier. Kein Reinweiß, kein Reinschwarz. |
| 3 | `?thema=3` | Gusseisen | Auf Start, Starter, einem Rezept, im offenen Menü und in der Stückliste am Handy steht nirgends dunkle Schrift auf dunkler Wand oder helle Schrift auf Papier. axe meldet keinen Kontrastfehler. Der Akzent ist Kruste auf der Wand und Malz auf dem Blatt, Blau kommt nicht vor. Fotos sind unverändert. |

In den Themen 1 und 2 werden Links, Werte und Mühlennamen, die heute als kleine blaue Schrift auf der Wand stehen, über den Anschluss zu Tinte. Der Akzent bleibt auf der Wand Linie, Ecke, Fläche oder sehr große Schrift.

### Reihenfolge, Schalter und Abnahme

Zuerst die drei Themen (Tabelle oben), dann:

**Stufe 1**

| Nr. | Schalter | Fassung | Gelungen, wenn |
|---|---|---|---|
| 4 | `2201a` | Beton, Korn (22-1 a) | Aus der Ferne ruhig, aus der Nähe Zuschlag. Kleine Schrift auf der Wand hält 4,5 zu 1 mit Korn, heute und in den Themen 1 und 2 gemessen. Der Lichtwechsel des Betons läuft weiter. |
| 5 | `2201b` | Beton, Korn und Fuge (22-1 b) | Wie a. Zwischen zwei Abschnitten liegt eine Fuge über die volle Fensterbreite (4 px dunkler, 1 px Lichtkante). Keine Fuge ohne Abschnitt. Die schwarze Linie an Blättern und Listen bleibt. |
| 6 | `2302a` | Seitenwechsel, Blatt (23-2 a) | Ein Papierblatt mit Tintenkanten fährt durch, 0,7 s, kein Blau. „Die Zeile geht auf“ bleibt unverändert. Überschriften der neuen Seite warten, bis sie frei ist. |
| 7 | `2302b` | Seitenwechsel, Schnitt (23-2 b) | Eine Tintenlinie auf Klickhöhe, dann öffnet sich die neue Seite nach oben und unten. Mit Tastatur liegt die Linie am fokussierten Link. Ohne View Transitions läuft Fassung a. |
| 8 | `2302c` | Seitenwechsel, Klappe (23-2 c) | Harter Wechsel mit einer Mono-Zeile aus Kennung und Name der Zielseite. Im Video wirkt es wie ein gewollter Halt, nicht wie ein Ladefehler. Kein neues Wort. |
| 9 | `2301a` | Überschrift, Kante (23-1 a) | Harte Kante von links nach rechts mit 2-px-Messkopf in Blau, 0,7 s. Keine Unschärfe, kein Rasterband. `reveal.ts` räumt wie heute auf, der Schatten der Wortmarke wird nicht abgeschnitten. |
| 10 | `2301b` | Überschrift, Schnitt (23-1 b) | Tintenlinie auf halber Höhe, dann öffnet sich die Schrift nach oben und unten. Kein Blau. Mehrzeilige Überschriften öffnen als ein Block. |
| 11 | `2211a` | Zeitplan, schärfer (22-11 a) | 2-px-Rahmen und Trennlinien, Etiketten in Tinte auf Papier, Legende in einer Zeile. Waagerecht und senkrecht. |
| 12 | `2211b` | Zeitplan, zwei Schwärzen (22-11 b) | Kühlschrank schwarz mit hellem Punktraster, Ofen schwarz mit Rille, Etiketten in Papier darauf, Legende geht mit. Auch bei „an einem Tag“ stimmig. Bedeutung der Füllungen unverändert. |
| 13 | `2401a` | Protokoll-Schrift, Tinte (Typo 1a) | Kleine Mono-Angaben auf der Wand stehen in Tinte statt Grau. Sonst nichts verschoben. |
| 14 | `2401b` | Protokoll-Schrift, dicht (Typo 1b) | 11 px, Gewicht 500, schmaler gesetzt, Zahlen rechtsbündig in fester Spalte, wo das Markup Zahl und Einheit trennt. Nichts bricht um, was heute in einer Zeile steht. |
| 15 | `2403a` | Eine Hand, Caveat (Typo 3a) | Alle Notizen der Seite in Caveat 600, etwa 23 px. Pfeile zeigen weiter auf ihr Ziel, keine Notiz überdeckt Text. Bei 15 px Vergleichsgröße klar besser lesbar als heute. |
| 16 | `2403b` | Eine Hand, Reenie Beanie (Typo 3b) | Wie a, 28 px, Bleistift in voller Tinte. Das ü stimmt. |
| 17 | `2403c` | Eine Hand, Covered By Your Grace (Typo 3c) | Wie a, 23 px. Hält das Gewicht neben der Display-Schrift. |
| 18 | `2402b` | Größensprung, Thema als Ereignis (Typo 2b) | In „Was ich gelernt habe“ stehen Themen in 96 px (Handy 48), Fragen in 24 (Handy 20). Der Abschnitt hat Höhepunkte statt dreißig gleicher Zeilen. Fragen bleiben bedienbar. |
| 19 | `2402c` | Größensprung, Verzeichnis (Typo 2c) | Themen in 136 px (Handy 64), Fragen als Text in Schibsted 500, 20 px. Lange Themen brechen sauber um. |
| 20 | `2308a` | Schublade, gerade (23-8 a) | Blatt und Menü fahren in 0,2 s `linear`, die Abdunklung schaltet in einem Schritt. Das Menü ist nicht früher offen als bedienbar, oder die Abweichung steht im Bericht. |
| 21 | `2308b` | Schublade (23-8 b) | Der schwarze Balken fährt als Front mit. Die Liste des Menüs fährt gerade heraus, die Zeilen setzen von oben nach unten auf. |
| 22 | `2304a` | Zählwerk, Rolle in Schritten (23-4 a) | Mengen rollen in drei harten Schritten, 0,2 s. Die neue Zahl steht für Screenreader sofort im Feld. |
| 23 | `2304b` | Zählwerk, Umschalter springen (23-4 b) | Wie a. Das gewählte Feld wechselt ohne Blende, die Mengen rasten Zeile für Zeile. |
| 24 | `2311a` | Fotos am Schnitt (23-11 a) | Große Fotos öffnen sich einmal an einer Linie auf halber Höhe, 0,7 s. Ohne Skript ist nichts versteckt. Das Foto ist nie beschnitten oder gefiltert. Nie zwei Schnitte zugleich im Bild. |
| 25 | `2311b` | Fotos am Schnitt, Marken gestempelt (23-11 b) | Wie a. „entwurf“ und alles mit `.ae-mark` setzt 0,2 s nach seinem Träger in einem Schritt auf. |
| 26 | `2309b` | Hover und Fokus, zwei Stellungen (23-9 b) | Farben schalten in einem Schritt, die Sucher-Ecken springen in zwei Stellungen und sind vom ersten Bild an sichtbar, das „+“ wechselt. |
| 27 | `2309c` | Hover und Fokus, Eisen (23-9 c) | Wie b. Die gezeigte oder fokussierte Zeile in Rezeptliste und Menü wird schwarz mit Schrift in Papier. Blau kommt bei Hover nicht mehr vor. Fokus bleibt deutlich. |

**Stufe 2**

| Nr. | Schalter | Fassung | Gelungen, wenn |
|---|---|---|---|
| 28 | `2312a` | Takt, kürzer (23-12 a) | Drei Dauern kürzer, Betonlicht 28 s. Nichts wirkt gehetzt. |
| 29 | `2312b` | Takt, gerade (23-12 b) | `--ease` ist `linear`, Betonlicht 56 s. Antworten stoppen hart. |
| 30 | `2312c` | Takt, Rasten (23-12 c) | Beide Kurven in Schritten, das Betonlicht steht. Als Versuch für sich gedacht, in der Galerie so benannt. |
| 31 | `2209a` | Kantenregel anwenden (22-9 a) | Blätter, Kästen, Karten und Fotorahmen haben 0 px. Der Anhänger behält seine Ecke, rund ist nur, was im Gegenstand rund ist. |
| 32 | `2310a` | Maßlinie und kürzere Texte (23-10 a) | Die Maßlinie zieht sich einmal von der Mitte zu den Anschlägen. Im Zeitplan brauchen die Texte zusammen höchstens 1,4 s. Der Plan zeichnet sich bei jedem Planwechsel weiter neu. |
| 33 | `2404a` | Tabellenziffern (Typo 4a) | Zahlen untereinander stehen gleich breit: Mehl-Blatt, Bäckerprozente, Uhrzeiten. Keine Zeile bricht anders um. |
| 34 | `2405a` | Laufweite, dezent (Typo 5a) | Namen ab 72 px −0,01 em, Mono +0,03 em, Codes +0,04 em. Kein Umbruch ändert sich. |
| 35 | `2405b` | Laufweite, mittel (Typo 5b) | Namen −0,02 em, Mono +0,06 em, Codes +0,12 em. Kein Buchstabenpaar stößt zusammen. |
| 36 | `2407a` | Ein Etikett (Typo 7a) | Alle kleinen Schilder haben eine Bauart: Mono 10 px, Tinte, 1-px-Rahmen, Papiergrund. Nur „ging schief“ ist gefüllt. |
| 37 | `2406a` | Menü mit Code (Typo 6a) | Vor jedem Namen steht der Code in Mono, die Namen stehen in einer Flucht. Die Marke „entwurf“ im Menü sitzt weiter richtig. |
| 38 | `2406b` | Menü als Rezeptliste (Typo 6b) | Code in Schablone, Name in 40 px, rechts die Dauer aus den Daten. Am Handy passt jede Zeile. |
| 39 | `2408a` | Lesetext 500 auf Beton (Typo 8a) | Schritttext auf der Wand in Gewicht 500, Text auf Papier bleibt 400. Kein Schritt wird länger als eine Zeile mehr. |
| 40 | `2409a` | Kleine Display-Zeilen in 800 (Typo 9a) | Display-Zeilen von 16 bis 20 px in 800. Die Innenräume sind offen. |
| 41 | `2409b` | Unterzeilen in Display 400 (Typo 9b) | Unterzeilen der Umschalter in Display 400 statt Mono. Lesbar bei 390 px. |

### Hinweise für B

- **Reihenfolge der Fallen aus 23:** `reveal.ts` wartet auf eine Animation namens `reveal-band`, `.wipe-hold` muss auch neue Animationen anhalten, der Seitenwechsel fängt `astro:before-preparation` in der Capture-Phase ab. Alles steht in `23-bewegung.md` unter „Pixelgleichheit“.
- **Eine Schnittrichtung:** waagerecht. Der schräge Schnitt wird nirgends gebaut.
- **2402** zeigt den Größensprung nur an „Was ich gelernt habe“. Das Mehl-Blatt gehört zu A.
- **2407a** ist der Ort für die gemeinsame Form der Marken. 2207b in A fasst „entwurf“ nicht an.
- **2401b:** Das statische Paket von Martian Mono hat keine Breitenachse. Die variable Schrift kommt als lokale Datei. Geht das nicht, wird 1b mit Gewicht 500 und 11 px ohne schmale Breite gebaut und so benannt.
- **2403:** `tests/margin-notes.spec.ts` läuft ohne Schalter weiter unverändert. Der eigene Test prüft die Pfeile mit Schalter.
- **2201 und die Themen** zusammen messen: Die Töne von Agent 24 gelten für die heutige Textur. Mit Korn zählen die dunkelsten Stellen neu. Die Deckkraft des Korns richtet sich nach dem Kontrast, nicht umgekehrt.

## Nicht gebaut, mit Grund

| Fassung | Grund |
|---|---|
| 22-1 c Schalungstafeln | Senkrechte Fugen und Ankerlöcher trennen keinen Abschnitt. Laut 22 selbst nahe am Kostüm. |
| 22-3 c Präparat | Aufwand L, neues Wort, braucht Platz, den 390 px nicht haben. Erst sinnvoll, wenn 2203c gewählt ist. |
| 22-4 c Ofenband | Aufwand L, bricht die Spalten des Arbeitsplans. Mit 22-11 b darunter zu viel Schwarz. |
| 22-5 c Etikett | Setzt Beschreibungen unter 13 px. Für die Küche zu knapp. |
| 22-6 c groß und im Lot | Widerspricht Valentins Neigung von 3°. Laut 22 nur Gegenprobe. |
| 22-7 c nur Eckmarken | Sieht laut 22 nach einem Fehler aus und gleicht den Fokus-Ecken. |
| 22-8 c Sockel | Braucht ein Höhenmaß, das Valentin nennen müsste. |
| 22-9 b, c | b hängt an 22-7 b und 22-10 c. c (überstehende Linien) wirkt wie Schnittmarken und kippt ins Kostüm. |
| 22-10 b, c | b geht nicht neben dem Kasten. c nimmt den Notizen ihren Ort. |
| 22-11 c Programm | Aufwand L. Nimmt Valentins Bleistiftwörter vom Balken. |
| 22-12 c Kruste | Dritte Füllung, zweite neue Sprache neben 22-2 d. |
| 23-1 c, 23-11 c | Schräger Schnitt. Die Seite bekommt eine Schnittrichtung, die waagerechte. |
| 23-3 c | Macht die Reihe langsamer, ohne mehr zu zeigen als b. |
| 23-4 c Fallblatt | Laut 23 Schau. |
| 23-5 c, 23-6 c | Laib und Glas stehen nach einem Durchlauf still. Das ist zuerst eine Frage an Valentin. 23-6 c macht außerdem Text zu Bedienelementen. |
| 23-7 c still | Mit a und b ist die Frage „pendeln oder ausschwingen“ schon gezeigt. |
| 23-8 c Rastschiene | Aufwand L, der größte der Runde. |
| 23-9 a | Steckt ganz in b. |
| 23-10 b, c | b nimmt Valentins Auftrag vom 19.12. zurück (Plan zeichnet sich bei jedem Planwechsel neu). c baut auf b. |
| Typo 1c | Bricht die Regel „Angaben klein geschrieben“ und schließt 7a aus. |
| Typo 2a | Kaum sichtbar. Der Sprung ist erst ab b ein Sprung. |
| Typo 4b | Macht den Schritttext unruhig. |
| Typo 4c, Typo 9c | Schließen sich aus. Die große Temperatur zeigt 2204 als Masse. Das folgt 21 („schwarz, mit großer Temperatur“). |
| Typo 5c | Buchstabenpaare stoßen zusammen. |
| Typo 6c | Widerspricht Thema 3 und der Regel „eine schwarze Fläche“. |
| Typo 7b, 7c | Schließen sich aus. b ist schwer lesbar, c bringt viele schwarze Flecken. |
| Typo 8b, 8c | b macht die Seite weicher. c ist eine fünfte Schrift und kippt in Nostalgie, laut 24 nicht empfohlen. |

## Konflikte und Abhängigkeiten

- **2305b braucht 2202** (Einschnitt als eigene Ebene). Beide liegen in A, 2305b bringt den Laib von 2202b mit.
- **2306b braucht die vier Zeichen von 2203b.** Beide in A.
- **2307 und 2206:** Das Ausschwingen gilt für den heutigen Anhänger und für beide Fassungen von 2206. Beide in A.
- **2311b und 2207b:** über die Klasse `.ae-mark`. Ohne 2207b stempelt 2311b nur „entwurf“.
- **Zu viel Schwarz:** 2204b, 2211b und 2309c nicht auf einem Bildschirm beurteilen, ohne es zu merken. Agent 28 prüft Paare: 2204b mit 2211b auf einer Rezeptseite, 2309c mit 2204b.
- **2312c** beißt sich mit fast allem und wird nur allein gezeigt.
- **2209a und 2205a** nehmen beide die runden Karten weg. Zusammen verträglich.
- **2209a** nimmt Valentins Entscheidung aus Runde 7 zurück (runde Karten mit konzentrischen Radien). Als Schalter darf es das zeigen.
- **2401 und 2407a:** verträglich, weil 1c entfällt.
- **Thema 3** verträgt sich mit allen gebauten Schrift-Fassungen. 2204b, 2211b und 2309c verlieren in Thema 3 ihre Wirkung (Wand zu Schwarz 1,28 zu 1). Das ist erwartet und gehört zum Befund über Thema 3.
- **2201 und 2312:** Betonlicht und Korn zusammen ansehen.

## Offene Fragen an Valentin

Gesammelt aus 21 bis 24, dazu die Punkte, die bei der Auswahl entstanden sind. Nichts davon hält den Bau auf: Jede Stelle ist als Entwurf markiert oder als Schalter gebaut.

### Aus 21 (Richtung)

- Welche Notizen bleiben offen, wenn es weniger pro Bildschirm werden? Die Runde zeigt nur das Bild (2210a), die Wahl ist deine.
- Ein Schwarzweiß-Look für Fotos wäre deine Entscheidung und dein Arbeitsschritt. Kein Thema fasst die Fotos an.

### Aus 22 (Bildsprache)

- 22-8: Welches Brot ist der Laib der Startseite, und welches Jahr steht auf dem Schild?
- 22-5 b: Gilt der Eiweißwert je 100 g? Dann kann der Spaltenkopf „eiweiß / 100 g“ kommen.
- 22-7 b: Soll es die Marke „erprobt“ geben?
- 22-3 b1: Darf die Legende der vier Zeichen so stehen (teig, kleine blase, große blase, oberfläche)?
- 22-10: Welche Notiz bleibt je Phase offen, wenn nicht die erste? Und passt das Wort „notiz“ an der Marke?

### Aus 23 (Bewegung)

- 23-10 b: Der Zeitplan würde sich beim Planwechsel nicht mehr ganz neu zeichnen. Das hattest du am 19.12. so bestellt. Die Fassung ist deshalb nicht gebaut. Soll sie nachkommen?
- 23-7: Soll der Anhänger nach dem Ausschwingen wirklich stillhängen? Heute pendelt er ohne Ende.
- 23-5 c und 23-6 c: Dürfen Laib und Glas nach einem Durchlauf stehen bleiben? Nicht gebaut, bis du es sagst.
- 23-2 c: Passt die Zeile der Klappe so, „BR-01 · weizenbrot“? Und bei Seiten ohne Kennung nur der Name?
- 23-6 c: Dürfen die drei Stufen neben dem Glas zu Bedienelementen werden? Nicht gebaut.
- 23-9 c: Darf die gezeigte Zeile schwarz werden statt blau?

### Aus 24 (Farbe und Typografie)

- Thema 3, Trennung Wand und Blatt: hier entschieden, es wird ganz gebaut (siehe oben). Offen bleibt für dich: Wenn Thema 3 gewinnt, soll der Arbeitsplan dann ein Blatt werden, damit der Schritttext in der Küche dunkel auf hell steht?
- Thema 3, Laib auf dunklem Grund: In dieser Runde wird er nur umgekehrt. Soll er für Thema 3 neu gezeichnet werden, falls du es wählst?
- Thema 3, Akzent: Krustenton statt Blau, in zwei Helligkeiten (Kruste auf der Wand, Malz auf dem Blatt). Liest du das als eine Farbe?
- Kontrast auf Beton: Agent 24 rechnet streng gegen die dunkelsten 1 % der Textur. Die Auswahl bleibt bei dieser strengen Rechnung. Einverstanden?
- Typo 3: Die glaubwürdigste Hand wäre deine eigene (ein Dutzend Notizen mit Stift geschrieben und nachgezeichnet). Willst du das statt einer Schrift?
- Typo 3: Wenn eine neue Hand gewinnt, soll sie auch ins PDF? Das PDF bleibt in dieser Runde bei Caveat.

### Aus der Auswahl

- 22-9 a zeigt die Seite ohne runde Karten. Du hast sie in Runde 7 erlaubt. Soll die Erlaubnis bleiben?
- Nach deiner Wahl beim Laib: Sollen Favicon und der kleine Laib im Anhänger folgen?
- 22-11 b ändert zwei Füllungen des Zeitplans. Soll das PDF dieselben Füllungen bekommen?
- Neue Schriftdateien (Reenie Beanie, Covered By Your Grace, Martian Mono variabel) liegen in dieser Runde lokal bei der Variante. Die gewählte kommt danach als Paket ins Projekt.
- Von 101 Fassungen sind 35 nicht gebaut. Wenn dir eine davon fehlt (Liste oben), kann sie nachkommen.
