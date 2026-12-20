# pH4: Bericht für Valentin

Stand: 2026-12-18, Branch `build/overnight`. Nichts wurde deployt oder gepusht. Runde 12, Runde 11, Runde 10, Runde 9, Runde 8, Runde 7, Runde 6 und Runde 5 stehen direkt hier unten; die Abschnitte 1 bis 14 beschreiben den Stand vom 2026-12-16 (Impressum und Rezept-FAQ gibt es inzwischen nicht mehr).

## Runde 12 (Blöcke 68 bis 77)

Stand: 2026-12-18. Ein Commit pro Block auf `build/overnight`: 68 64172f7, 69 88d72b8, 70 b11ac48, 71 65ef640, 72 3c19930, 73 d21d772, 74 ad84c9f, 75 23a2c61, 76 7e19d86, 77 cd55b97. Nichts deployt, nichts gepusht (und bis du sagst, dass die Seite fertig ist, wird auch nichts gepusht). Screenshots in `.shots/final/` (nicht im Repo). Jede Änderung habe ich vor dem Commit auf den Screenshots angesehen. Zweimal habe ich dabei noch korrigiert:
- **76:** Die Trennlinie zwischen den beiden Mehl-Sections fehlte zuerst, weil zwischen ihnen ein Skript-Element steht.
- **72:** Im Overlay ohne Foto stand zuerst noch ein leerer Bildrahmen über „foto folgt“.

### Was sich geändert hat, pro Block

- **68, Pfeil der Mehl-Notiz** (`b68-br-01-1512`, `-1280`, `-820`, `-390`, ebenso `b68-br-02-…` und `b68-br-05-…`):
  - Auf allen Breiten gleich: „welches mehl was ergibt? hier lang“ steht unter der Variantenbeschreibung.
  - Ein kurzer Pfeil (etwa 30 px) zeigt von unten gerade nach oben auf die Mitte der Beschreibung, nicht mehr auf die Kästen. Er kreuzt keine Linie und keinen Text.
  - Gemessen auf Weizenbrot, Vollkornbrot und Toast bei 1512, 1280, 820 und 390 px: Die Spitze sitzt bei 50 % der Beschreibungsbreite (auf dem Handy 51–54 %), 8 px unter der letzten Zeile.
  - Die Notiz neben den Kästen gibt es nicht mehr. Beim Umschalten der Variante wandert die Notiz mit der Beschreibung mit.
- **69, Über pH4 als eigenes Blatt (Variante B)** (`b69-ueber-blatt-1512`, `b69-ueber-blatt-390`):
  - Rahmen wie Stückliste und Schriftfeld (2 px Tinte), helleres Papier, eckig.
  - Darin stehen Überschrift, Text und dein Foto `valentin.jpg`, unverändert eingebunden, quadratisch wie die Datei, ohne DETAIL-Leiste.
  - Auf dem Handy: Überschrift, Foto, Text.
- **70, Fotos nie beschnitten**: Ursache und Tabelle stehen unten.
- **71, Abstand auf dem Handy** (`b71-abstand-mehle-390`): Zwischen den Rezepten und dem Mehl-Bereich liegen jetzt 30 px, wie zwischen den anderen Sections.
- **72, Augen-Symbol auf Touch-Geräten** (`b72-augen-390`, `b72-overlay-landbrot-390`, `b72-overlay-foto-folgt-390`):
  - Neben jedem Brotnamen in „Welches Mehl ergibt welches Brot?“ steht ein kleines Auge. Das Symbol ist 20 px groß, die Tippfläche 40 px.
  - Antippen öffnet das Krumenfoto als Overlay über der Seite. Das Foto erscheint ganz, im Seitenverhältnis der Datei, im Rahmen der Seite, mit einem kleinen X oben rechts.
  - Schließen geht mit dem X, mit Tippen außerhalb des Fotos und mit Escape. Die Seite dahinter scrollt nicht, und der Fokus geht zurück aufs Auge.
  - Ohne Foto zeigt das Overlay „foto folgt“.
  - Der Brotname bleibt der Link zum Rezept. Am Desktop bleibt alles wie bisher: Hover-Vorschau, kein Auge.
- **73, Merken**: Steht in `progress.md` ganz oben unter „Standing notes“:
  - Die Ciabatta-Menge kommt neu, sobald du gebacken hast; der TODO bleibt.
  - Kein Push, bis die Seite fertig ist.
- **74, FAQ-Review**: `docs/FAQ-REVIEW.md` enthält alle 29 Fragen mit Antwort, nummeriert und nach Kategorie, jeweils mit Herkunft. An der FAQ selbst habe ich nichts geändert.
  - Von dir: 1–14, 19, 20, 22, 23, 27, 29.
  - Von Claude Code: 15, 16, 18, 21, 24, 25, 26, 28.
  - Gemischt: 17 (Frage von Claude Code, Antwort von dir).
- **75, Variantennamen und Bildunterschriften** (`b75-umschalter-br-02-1280`, `b75-krume-br-01-landbrot-1280`, `b75-krume-br-02-hell-1280`, `b75-krume-br-06-1280`):
  - Neue Namen beim Vollkornbrot: „Hell mit Weizen“, „Hell mit Weizen + Dinkel“, „Dunkel mit Weizen“, „Dunkel mit Weizen + Dinkel“. Sie gelten überall: Übersicht, Links, Hinweise, Stückliste, PDF, Alt-Texte.
  - Die URL-Parameter bleiben (`?variante=mild-weizen` usw.), alte Links funktionieren weiter.
  - Bildunterschriften jetzt passend zur gezeigten Variante:
    - Weizenbrot: „krume vom landbrot“, „krume vom pain de campagne“, „krume vom weißbrot“
    - Roggenmischbrot: „krume vom mischbrot“, „krume vom bauernbrot“
    - Toast: „krume vom buttertoast“, „krume vom dinkelvollkorn“, „krume vom weizenvollkorn“
    - Rezepte mit einer Variante: „krume vom saatenbrot“, „krume von der focaccia“, „krume von der ciabatta“
    - Vollkornbrot: „krume vom vollkornbrot, hell mit weizen“ usw. (siehe Annahmen)
  - Alle übrigen „·“ habe ich nicht geändert; die Liste steht unten.
- **76, Mehl-Bereich als eigenes Blatt** (`b76-mehl-blatt-zu-1512`, `b76-mehl-blatt-zu-390`, `b76-mehl-blatt-auf-1512`, `b76-mehl-blatt-auf-390`):
  - „Mehle“ und „Welches Mehl ergibt welches Brot?“ stehen zusammen auf einem Blatt, in derselben Optik wie „Über pH4“.
  - Oben steht die Kopfzeile „ALLES ZUM MEHL“ in Mono und Akzentfarbe. Darunter folgen die beiden ausklappbaren Sections, getrennt durch eine 2-px-Linie.
  - Abstand am Desktop: 120 px zu den Rezepten darüber und 120 px zur FAQ darunter, wie zwischen den anderen Sections.
  - Abstand auf dem Handy: 30 px darüber und 34 px darunter, ebenfalls wie zwischen den anderen Sections.

- **77, Notiz springt beim Umschalten nicht mehr** (`b77-<rezept>-<variante>-1512` und `-390`, je Variante, für Weizenbrot, Vollkornbrot, Roggenmischbrot und Toast, z. B. `b77-br-01-malzig-390` gegen `b77-br-01-herzhaft-390`):
  - Die Variantenbeschreibung ist jetzt immer so hoch wie die längste Beschreibung des jeweiligen Rezepts, auf jeder Breite. Technisch liegen alle Beschreibungen übereinander, und nur die aktive ist sichtbar.
  - Die Notiz und ihr Pfeil sitzen fest darunter.
  - Gemessen bei 1512, 1280, 820 und 390 px für jede Variante: Notiz und Stückliste darunter stehen auf den Pixel gleich, egal welche Variante aktiv ist.
  - Bei einer kurzen Beschreibung bleibt dafür etwas Luft zwischen Text und Notiz (z. B. Weizenbrot, Pain de Campagne). Am Desktop zeigt der Pfeil auf die Mitte der Fläche, die für die längste Beschreibung reserviert ist.

### Block 68: Was sich in Runde 11 am Desktop verändert hat

Die Desktop-Vergleichsbilder (1280 px) haben Runde 11 unverändert bestanden. Ich habe zusätzlich Runde 10 und Runde 11 bei 1512 und 1280 px verglichen und dabei drei Unterschiede gefunden:

1. **Nicht beabsichtigt:** Der Ersatzhinweis unter den Kästen für Browser ohne JavaScript war verschwunden. Mit Block 68 ist das erledigt: Die Notiz steht jetzt ohne Skript fest unter der Beschreibung und funktioniert auch ohne JavaScript.
2. **Bei 1024 px:** Beim Vollkornbrot und beim Toast war die Notiz von neben den Kästen unter die Beschreibung gerutscht. Das war die Regel für schmale Fenster aus Block 65 und ist mit Block 68 ohnehin überall so.
3. **Über pH4:** Das war beabsichtigt (Block 67).

Sonst hat sich am Desktop nichts verändert.

### Block 70: Warum das Krumenfoto wieder falsch zugeschnitten war

- **Ursache:**
  - Im Entwicklungsserver (`npm run dev`) liefert Astro jedes Bild unter einer Adresse wie `/_image?href=…weizenbrot-krume-quadrat.jpg&w=…`. Diese Adresse enthält keinen Fingerabdruck des Inhalts.
  - Der Server schickt dazu „ein Jahr lang zwischenspeichern“ mit (`Cache-Control: max-age=31536000`).
  - `weizenbrot-krume-quadrat.jpg` wurde in den Runden 7 bis 10 viermal unter demselben Namen und in derselben Größe ersetzt. Dein Browser zeigt deshalb weiter eine alte, beschnittene Version aus seinem Zwischenspeicher.
  - Die Hover-Vorschau vom Landbrot nutzt dieselbe Datei, darum war sie genauso betroffen.
  - Dein Entwicklungsserver läuft seit dem 17.12. um 18:18 durch.
- **In der fertigen Seite (`npm run build`) gibt es das Problem nicht:**
  - Dort bekommt jede Bilddatei einen Namen mit Fingerabdruck.
  - Ich habe alle 115 erzeugten Bildvarianten mit den Originalen verglichen: gleiches Seitenverhältnis, gleicher Inhalt.
- **Was ich geändert habe:**
  1. `src/middleware.ts` gilt nur im Entwicklungsserver. Bilder werden dort jetzt mit „immer neu prüfen“ ausgeliefert, sodass ein ersetztes Foto sofort erscheint.
  2. Die Vorschaubilder in der Rezeptliste der Startseite übernehmen jetzt das Seitenverhältnis der Datei. Vorher war es fest 4:3; das passte zufällig.
  3. Im Detail-Rahmen gibt es kein `object-fit: cover` mehr.

**So prüfst du das** (ich konnte den Entwicklungsserver hier nicht starten, die Sandbox sperrt den Port):

1. Den laufenden `npm run dev` beenden (Ctrl+C) und neu starten.
2. Die Seite einmal mit Cmd+Shift+R neu laden. Das leert den alten Zwischenspeicher für diese Seite; danach braucht es das nicht mehr.
3. Prüfen: Weizenbrot, Variante Landbrot, das Krumenfoto ist ganz zu sehen (quadratisch). Ebenso die Hover-Vorschau „Landbrot“ in „Welches Mehl ergibt welches Brot?“.
4. Gegenprobe: ein Foto in `src/assets/photos/` unter demselben Namen ersetzen (z. B. über `npm run fotos`) und die Seite normal neu laden (Cmd+R). Das neue Foto sollte sofort erscheinen.

**Jede Stelle, an der ein Foto aus `src/assets/photos` erscheint**

Gemessen bei 1512, 1280, 820 und 390 px. „Rahmen“ meint das Seitenverhältnis, in dem das Foto tatsächlich gezeigt wird; bei allen Breiten weicht es höchstens 0,3 % von der Datei ab. Nirgends steht `object-fit: cover`, nirgends schneidet ein Rahmen etwas ab.

| Foto | Stelle | Datei | Rahmen | beschnitten | Screenshot |
|---|---|---|---|---|---|
| weizenbrot.jpg | Startseite, Rezeptliste (Vorschau BR-01) | 4:3 | 4:3 | nein | `b70-startseite-zeile-br-01-{1512,1280,820,390}` |
| oval.jpg | Startseite, Rezeptliste (Vorschau BR-02) | 4:3 | 4:3 | nein | `b70-startseite-zeile-br-02-…` |
| toast.jpg | Startseite, Rezeptliste (Vorschau BR-05) | 4:3 | 4:3 | nein | `b70-startseite-zeile-br-05-…` |
| weizenbrot-krume-quadrat.jpg | Startseite, Hover-Vorschau „Landbrot“ (nur Maus) | 1:1 | 1:1 | nein | `b70-uebersicht-landbrot-{1512,1280,820}` |
| vollkornbrot-krume.jpg | Startseite, Hover-Vorschau „Dunkel mit Weizen + Dinkel“ (nur Maus) | 4:3 | 4:3 | nein | `b70-uebersicht-dunkel-weizen-dinkel-…` |
| weizenbrot-krume-quadrat.jpg | Startseite, Overlay übers Auge „Landbrot“ (nur Touch, Block 72) | 1:1 | 1:1 | nein | `b72-overlay-landbrot-390` |
| vollkornbrot-krume.jpg | Startseite, Overlay übers Auge „Dunkel mit Weizen + Dinkel“ (nur Touch) | 4:3 | 4:3 | nein | (im Test geprüft) |
| valentin.jpg | Startseite, Über pH4 | 1:1 | 1:1 | nein | `b70-ueber-{1512,1280,820,390}` |
| weizenbrot.jpg | BR-01 Landbrot, Foto oben | 4:3 | 4:3 | nein | `b70-br-01-herzhaft-oben-…` |
| weizenbrot-krume-quadrat.jpg | BR-01 Landbrot, Detail-Rahmen | 1:1 | 1:1 | nein | `b70-br-01-herzhaft-krume-{1512,1280,820}` |
| oval.jpg | BR-02 Dunkel mit Weizen + Dinkel, Foto oben | 4:3 | 4:3 | nein | `b70-br-02-x-oben-…` |
| vollkornbrot-krume.jpg | BR-02 Dunkel mit Weizen + Dinkel, Detail-Rahmen | 4:3 | 4:3 | nein | `b70-br-02-x-krume-…` |
| toast.jpg | BR-05 (alle drei Varianten), Foto oben | 4:3 | 4:3 | nein | `b70-br-05-{standard,dinkelvollkorn,weizenvollkorn}-oben-…` |
| toastscheibe.jpg | BR-05 (alle drei Varianten), Detail-Rahmen | 4:3 | 4:3 | nein | `b70-br-05-…-krume-…` |
| starter-glas.jpg | Starter-Seite, Detail-Rahmen | 1:1 | 1:1 | nein | `b70-starter-{1512,1280,820,390}` |

Was sonst noch auffiel:
- **Seiten und Varianten ohne Foto:** BR-01 Pain de Campagne und Weißbrot sowie die anderen Vollkornbrot-Varianten zeigen den ruhigen „foto folgt“-Rahmen (`b70-br-01-malzig-…`, `b70-br-01-mild-…`).
- **Handy:** Dort gibt es keinen Detail-Rahmen auf der Rezeptseite und keine Hover-Vorschau. Darum fehlen die 390-px-Bilder in diesen Zeilen.
- **PDF und Link-Vorschaubilder (OG):** Sie enthalten keine Fotos.
- **Mühlenvideo:** Das Video bei „Mehle“ nutzt `object-fit: cover`. Es ist aber ein Video und kein Foto aus `src/assets/photos`; ich habe es so gelassen.
- **Nicht benutzte Fotos:** `krume.jpg`, `rund.jpg` und `weizenbrot-krume.jpg` liegen in `src/assets/photos`, werden aber nirgends gezeigt.

### Block 75: Alle übrigen „·“, mit Vorschlag (nichts davon geändert)

**Auf der Website**

| # | Wo | Beispiel | Vorschlag |
|---|---|---|---|
| 1 | Browser-Tab und Link-Titel jeder Seite | „Weizenbrot · pH4“, „Datenschutz · pH4“, „Seite nicht gefunden · pH4“ | bleibt (kaum sichtbar, einer der sparsamen Fälle); sonst Komma: „Weizenbrot, pH4“ |
| 2 | Handy, geöffnete Stückliste, Leiste oben | „1 laib · schließen ↓“ | weg (nur Abstand): „1 laib   schließen ↓“ |
| 3 | Stückliste bei anderer Menge, vor der Menge | „1,5× · 2 laibe“ | weg (nur Abstand) |
| 4 | Arbeitsplan, Backzeit-Hinweis bei anderer Menge | „grob 10–15 min länger · schätzung“ | Komma: „grob 10–15 min länger, schätzung“ |
| 5 | Rezeptseite, Plan bei nur einem Plan (zurzeit nirgends sichtbar) | „über nacht · ca. 24 h“ | Komma |
| 6 | Zeitplan-Platzhalter, wenn ein Zeitplan fehlt (zurzeit nirgends sichtbar) | „zeitplan folgt · TODO(valentin)“ | weg |
| 7 | Seitenübergang (kurz sichtbares Blatt beim Wechsel) | „pH4 · blatt 1/1“ | weg: „pH4 blatt 1/1“ |
| 8 | Link-Vorschaubilder (OG, z. B. in WhatsApp) | „BR-01 · über nacht · ca. 24 h“, „ST-00 · 1:1:1 · am Tag vor dem Backen, …“, „stückliste · arbeitsplan · zeitplan“ | Zeilenumbruch, je Teil eine Zeile |

**Im PDF**

| # | Wo | Beispiel | Vorschlag |
|---|---|---|---|
| 9 | Zeile unter der Stückliste | „1 laib · gärkorb rund ø 22 cm oder oval 25 × 15 cm“, „kleiner laib · kleinerer gärkorb“ | Komma |
| 10 | Kopf, Plan | „über nacht · ca. 24 h“ | Komma |
| 11 | jeder Arbeitsschritt, vor der Dauer | „starter raus, füttern · 5 min“ | weg: Dauer rechts in eigener Spalte wie auf der Website |
| 12 | Ofen-Schritt (mehrere Teile) | „topf 50 min auf 250 °C · kalt stürzen, bemehlen, 1 cm einschneiden · 20 min mit deckel …“ | Zeilenumbruch, je Teil eine Zeile |
| 13 | Backzeit-Hinweis bei anderer Menge | „… · grob 10–15 min länger · schätzung“ | Komma |
| 14 | Browser-Tab beim PDF | „Weizenbrot (PDF) · pH4“ | wie Nr. 1 |

Dazu kommen die internen Prüfseiten unter `/test/…` mit vielen „·“, z. B. „interne prüfseite · drei varianten …“. Sie sind nirgends verlinkt, und ich würde sie so lassen.

Sag mir einfach die Nummern, die ich so ändern soll, oder einen anderen Vorschlag.

### Annahmen

- **69/76:** „Rahmen im Stil der Seite, helleres Papier“ habe ich so umgesetzt: der 2-px-Rahmen von Stückliste und Schriftfeld, das hellere Papier der Seite, eckig, ohne Millimeterraster.
- **75, Ciabatta und Focaccia:** Die beiden bekommen „von der“ statt „vom“ („krume von der focaccia“), sonst wäre es falsches Deutsch.
- **75, Vollkornbrot:** Die Namen dort sind Mehlmischungen und keine Brotnamen. „krume vom hell mit weizen“ läse sich schief, darum steht der Brotname davor: „krume vom vollkornbrot, hell mit weizen“.
- **75, Toast:** Die drei Varianten zeigen dasselbe Buttertoast-Foto (mit „foto folgt“-Hinweis). Die Unterschrift nennt trotzdem die gezeigte Variante, z. B. „krume vom dinkelvollkorn“.
- **72, wann das Auge erscheint:** auf Geräten ohne Maus-Hover mit grobem Zeiger (Handy, Tablet).
- **72, Texte für Screenreader:** „Krume von Landbrot ansehen“ (Auge), „Schließen“ (X), Überschrift „Krume: Landbrot“, Alt-Text „Anschnitt von Landbrot“.
- **72, Overlay-Foto:** Es wird erst beim Antippen geladen, höchstens 1200 px breit.

### Fragen an dich (Runde 12)

0. **Stückliste im ersten Bildschirm:** Seit Block 68 steht die Mehl-Notiz auch am Desktop unter der Beschreibung. Dadurch beginnen beim Weizenbrot die Stückliste und der Arbeitsplan bei 1280 × 800 px gut 25 px unter dem ersten Bildschirm, bei 1512 × 860 px (MacBook 14″) 3 px darunter. Die alte Prüfung dafür (Aufgabe 3.1b) habe ich angepasst: Die Höhe der Notiz zählt jetzt als Spielraum, weil deine Vorgabe aus 68 und 77 neuer ist. Ist das so in Ordnung, oder soll ich den Abstand über der Stückliste etwas verkleinern?

1. **„·“-Liste oben:** Welche Nummern soll ich wie ändern?
2. **Bildunterschrift Vollkornbrot:** Passt „krume vom vollkornbrot, hell mit weizen“, oder lieber kürzer, z. B. nur „krume vom vollkornbrot“?

### Prüfungen

- `npm run build`: ohne Fehler und ohne „does not fit“.
- `npm run check`: 0 Fehler, 0 Warnungen, 0 Hinweise. Einen alten unbenutzten Test-Helfer aus Runde 9 habe ich dafür entfernt.
- `npm run test:content`: bestanden (4 von 4).
- `npx prettier --check .`: sauber.
- Volle Playwright-Suite nach Block 77: 2879 bestanden, 0 fehlgeschlagen, 847 übersprungen (Tests nur für Desktop oder nur fürs Handy). Die Vergleichsbilder sind unverändert bestanden.
- Neue Tests in `tests/round12.spec.ts`:
  - Fotos nie beschnitten, an jeder Stelle
  - Notiz unter der Beschreibung, kurzer Pfeil zur Mitte
  - beide Blätter (Rahmen, Papier, Kopfzeile, Linie, Abstände)
  - Bildunterschriften je Variante, neue Variantennamen und alte Links
  - Auge und Overlay (X, außerhalb tippen, Escape, Scroll-Sperre, Fokus zurück, „foto folgt“, Seitenverhältnis)
  - Notiz bleibt beim Umschalten stehen, je Variante und Breite
- Ältere Tests habe ich an die neuen Vorgaben angepasst, jeweils mit Kommentar im Test:
  - Augen-Symbole sind jetzt erlaubt.
  - Mehrere Krumen-Rahmen gibt es jetzt, einer je Variante.
  - Der Variantenhinweis wird erst nach dem Umschalten gelesen.
  - Die Notiz zählt als Spielraum im ersten Bildschirm (siehe Frage 0).
- `docs/TEXTE.md` ist neu erzeugt, mit Bildunterschriften, Kopfzeile und Overlay-Texten.

### Runde 12, Antworten (2026-12-18)

Ein Commit je Antwort auf `build/overnight` (bdb1e63, 7d3fb27 und der „·“-Commit). Screenshots in `.shots/final/` mit dem Präfix `r12a-`.

**Antwort 1, Stückliste im ersten Bildschirm** (`r12a-erster-bildschirm-br-01-*`, `r12a-erster-bildschirm-br-05-*`): Ich habe nur die Abstände darüber verkleinert, die Schrift ist gleich geblieben. Kleiner wurden der Abstand unter dem Kopf, der über der Variantenbeschreibung und der vor der Stückliste. Bei 1280 × 800 beginnt die Stückliste beim Weizenbrot und beim Toast jetzt bei 798 px, also noch im ersten Bildschirm. Über dem Arbeitsplan bleiben mindestens 16 px, sonst berührt die Mehl-Notiz die Überschrift „Arbeitsplan“. Bei den anderen Rezepten und bei 1512 × 860 sind mindestens 24 px davon zu sehen. Die alte, strenge Prüfung (Aufgabe 3.1b) gilt wieder, jetzt für alle Rezepte mit Varianten.

**Antwort 3, Toast:** Laib- und Krumenfoto gehören jetzt nur zum Buttertoast. Dinkelvollkorn und Weizenvollkorn zeigen „foto folgt“ wie in Block 47 (`r12a-toast-*-oben-1512`, `r12a-toast-*-krume-1512`). Eine Bildunterschrift steht nur noch unter einem eigenen Foto der Variante. Auf der Startseite steht das Toastfoto weiter in der Rezeptzeile.

**Frage 2:** „krume vom vollkornbrot, hell mit weizen“ bleibt, ebenso „von der“ bei Focaccia und Ciabatta.

**„·“-Liste, wie entschieden:**

| Nr. | Stelle | jetzt |
|---|---|---|
| 1, 14 | Browser-Tab | unverändert „Weizenbrot · pH4“, „Weizenbrot (PDF) · pH4“ |
| 2 | Handy, geöffnete Stückliste | „1 laib   schließen ↓“, nur Abstand (`r12a-dots-sheet-offen-390`) |
| 3 | Handy, Leiste bei anderer Menge | „2×   5 zutaten ↑“, nur Abstand (`r12a-dots-leiste-2x-390`) |
| 4 | Arbeitsplan, Backzeit-Hinweis | „… grob 10 min länger, schätzung“ (`r12a-dots-schaetzung-390`) |
| 5 | Plan bei nur einem Plan | „über nacht, ca. 24 h“ (zurzeit nirgends sichtbar) |
| 6 | Zeitplan-Platzhalter | „zeitplan folgt TODO(valentin)“ (zurzeit nirgends sichtbar) |
| 7 | Seitenübergang | „pH4 blatt 1/1“ |
| 8 | Link-Vorschaubilder | jeder Teil auf einer eigenen Zeile (`r12a-og-starter`, `r12a-og-br-03-roggenmischbrot`, `r12a-og-default`) |
| 9, 10 | PDF, Zeile unter der Stückliste und Plan | Komma: „1 laib, gärkorb rund ø 22 cm oder oval 25 × 15 cm“, „über nacht, ca. 24 h“ |
| 11 | PDF, jeder Arbeitsschritt | Die Dauer steht rechts in einer eigenen Spalte, wie auf der Website. |
| 12 | PDF, Ofen-Schritt | Jeder Teil steht auf einer eigenen Zeile. |
| 13 | PDF, Backzeit-Hinweis | eigene Zeile, mit Komma: „… grob 10–15 min länger, schätzung“ |

Die internen Prüfseiten unter `/test/` habe ich so gelassen.

Durch die eigene Dauer-Spalte und die Ofen-Teile auf eigenen Zeilen wurden 20 der 120 PDF-Blätter zu lang. Damit wieder alle auf eine Seite passen, habe ich im Notizbereich nur Abstände verkleinert, die Schrift ist gleich groß:
- Rand oben: 50 auf 40 px
- Zeilenhöhe der Überschrift „So mach ich's“: 1,25 auf 1,1
- Abstand zwischen den Zeilen: 3 auf 2 px
- Abstand vor dem Schlusssatz und dem Tipp: 16/18 auf 10 px
- Unterschrift: 8 px tiefer

Jetzt passen alle 120 Blätter. Beispiele: `r12a-pdf-br-01-weizenbrot`, `r12a-pdf-br-04-saatenbrot-nacht-2x`, `r12a-pdf-br-05-sauerteig-toast-nacht-2x`.

**Frage zu Nr. 8:** Du schreibst, die Zeile „1:1:1 · am Tag vor dem Backen, sonst alle 5–7 Tage“ gibt es auf der Seite nicht mehr. Auf der Startseite ist sie tatsächlich weg (Block 32). Auf der Starter-Seite steht sie aber noch, im Kasten „Fütterung“: Verhältnis 1:1:1, Rhythmus „am Tag vor dem Backen, sonst alle 5–7 Tage“ (`r12a-starter-fuetterung-1512`). Das Vorschaubild der Starter-Seite habe ich deshalb inhaltlich gelassen und nur die Zeilen umgebrochen. Soll die Zeile auf der Starter-Seite und im Vorschaubild weg, oder bleibt sie an beiden Stellen?

**Aufräumen:** Ich habe `test-results/` und alle Screenshot-Runden vor Runde 12 gelöscht. Ab jetzt behalte ich nach jeder Runde nur die aktuelle und die vorige Runde.

**Prüfungen:**
- `npm run build` mit allen 120 PDFs: ohne Fehler, ohne Warnungen, ohne „does not fit“.
- `npm run check`: 0/0/0.
- `npm run test:content`: 4 von 4.
- prettier: sauber.
- Volle Playwright-Suite: 2891 bestanden, 0 fehlgeschlagen, 853 übersprungen.
- Vergleichsbilder: Ich habe die Unterschiede angesehen und nur diese erneuert:
  - Rezeptseite BR-01 und Arbeitsplan bei 1512 (kleinere Abstände aus Antwort 1)
  - PDF BR-01 bei 1512 und 390 (Dauer-Spalte, Umbrüche, Abstände)
- `docs/TEXTE.md` ist neu erzeugt.

## Runde 11 (Blöcke 65 bis 67)

Stand: 2026-12-18. Ein Commit pro Block auf `build/overnight` (7b1cd77, 470b4ef, 74df672), dazu ein kleiner Nachtrag zu Block 65 (b1d41b4: zwei ältere Tests klicken jetzt die Notiz an, die gerade sichtbar ist). Nichts deployt, nichts gepusht. Screenshots in `.shots/final/` (nicht im Repo), jeweils bei 1512 und 390 px Breite, wo nichts anderes steht.

### Was sich geändert hat, pro Block

- **65, Mehl-Notiz auf schmalen Fenstern** (`b65-mehl-notiz-390-br01`, `b65-mehl-notiz-390-br02`, `b65-mehl-notiz-820-br02`, Desktop unverändert: `b65-mehl-notiz-1512-br02`): Wo die Notiz nicht neben die Kästen passt (Handy, schmale Fenster), steht „welches mehl was ergibt? hier lang“ jetzt unter der Variantenbeschreibung statt zwischen Kästen und Beschreibung. Der Pfeil läuft rechts neben der Beschreibung nach oben, biegt unter den Kästen ab und zeigt von unten auf die Mitte der letzten Kastengruppe (Regeln aus Block 25). Auf dem Handy hält die Beschreibung rechts einen schmalen Streifen für den Pfeil frei. Beim Umschalten der Variante (Beschreibung wird länger oder kürzer) wandert der Pfeil mit. Gemessen auf Weizenbrot, Vollkornbrot und Toast bei 1512, 1280, 1024, 820 und 390 px: Die Pfeilspitze sitzt genau mittig, 3 px unter den Kästen, und der Pfeil kreuzt keinen Text. Bei 1512 und 1280 steht die Notiz wie bisher neben den Kästen.
- **66, Foto-Workflow** (kein Screenshot): Neuer Ordner `incoming/fotos/` (im Repo ist nur die leere `.gitkeep`; alles andere in `incoming/` ignoriert git jetzt), Skript `tools/fotos.sh` (ausführbar) und `npm run fotos`. Es nimmt jede HEIC- oder JPG-Datei in `incoming/fotos/`, deren bearbeitete Version in `src/assets/photos/` fehlt oder älter ist. HEIC wird mit `sips` zu JPG (Zwischendatei, danach gelöscht), JPG wird direkt genommen. Dann läuft `.venv/bin/python tools/photo_look.py <jpg> src/assets/photos/<name>.jpg --width 1600 --strength 0.6`. Am Ende steht eine Liste: verarbeitet, schon aktuell, ignoriert (z. B. `.mov`), fehlgeschlagen. Es wird nichts zugeschnitten, Leerzeichen im Namen funktionieren. Fehlt `.venv`, bricht es mit dem Befehl zum Anlegen ab. In der README steht unter „Fotos“ die Kurzanleitung mit den drei Schritten, in `CLAUDE.md` die neue Regel: Liegen in `incoming/fotos/` unbearbeitete Fotos, weise ich dich zu Beginn jeder Sitzung auf `npm run fotos` hin und bearbeite selbst nie Fotos. (Heute liegt dort nichts.)
- **67, Über pH4** (`b67-ueber-1512`, `b67-ueber-390`, `b67-ueber-390-weiter`): Dein Text steht wortgetreu da, in Absätzen. „Wie alles angefangen hat“ ist eine kleine Zwischenüberschrift im Stil der Zwischenüberschriften auf der Starter-Seite und in den FAQ-Antworten. Rechts neben dem ganzen Abschnitt (Überschrift und Text) steht dein Foto, auf dem Handy zwischen Überschrift und Text. Solange `src/assets/photos/valentin.jpg` fehlt, steht dort „foto folgt“ im gleichen Rahmen wie die Krumenfotos (4:3). Sobald die Datei da ist (z. B. über `npm run fotos` mit `incoming/fotos/valentin.HEIC`), wird sie automatisch genommen und der Rahmen übernimmt ihr Seitenverhältnis (Block 62). Der alte Über-pH4-Absatz ist weg.

### So testest du `npm run fotos` (Block 66)

Ich konnte das Skript hier mit deiner `.venv` in einer Kopie des Projekts durchlaufen lassen, mit künstlichen Testbildern: JPG mit Leerzeichen im Namen, gedrehtes Hochformat, zweiter Lauf, neuere Datei, fehlende `.venv`. Alles lief wie erwartet. Nur den HEIC-Schritt nicht, weil meine Umgebung `sips` blockiert. Bitte einmal so im Projektordner:

1. **Fehlende .venv:** `mv .venv .venv-weg; npm run fotos; mv .venv-weg .venv`. Erwartet: Abbruch mit „.venv is missing …“ und der Zeile `python3 -m venv .venv && .venv/bin/pip install numpy pillow`.
2. **HEIC mit Leerzeichen:** `cp "incoming/IMG_1226 2.HEIC" "incoming/fotos/test foto.HEIC"` (oder ein beliebiges Hochformat-HEIC vom iPhone), dann `npm run fotos`. Erwartet: `Processed: test foto.HEIC -> src/assets/photos/test foto.jpg`. Öffne die JPG: aufrecht (nicht gekippt), 1600 px breit, nichts abgeschnitten, mit deinem Look. Prüfen: `sips -g pixelWidth -g pixelHeight "src/assets/photos/test foto.jpg"`. Das Verhältnis muss dem Original entsprechen.
3. **JPG:** `cp incoming/IMG_1182.jpg incoming/fotos/test-jpg.jpg`, dann `npm run fotos`. Erwartet: nur `test-jpg.jpg` wird verarbeitet, `test foto.HEIC` steht unter „Up to date (skipped)“.
4. **Nochmal:** `npm run fotos`. Erwartet: „Nothing to do …“.
5. **Neuere Datei:** `touch "incoming/fotos/test foto.HEIC"`, dann `npm run fotos`. Erwartet: das Foto wird neu verarbeitet.
6. **Aufräumen:** `rm "incoming/fotos/test foto.HEIC" incoming/fotos/test-jpg.jpg "src/assets/photos/test foto.jpg" src/assets/photos/test-jpg.jpg`. Danach zeigt `git status` keine Testdateien mehr.

Falls bei Schritt 2 etwas schiefgeht, schick mir die Ausgabe.

### Annahmen

- **65:** Bei mittleren Breiten (z. B. 820 px) liegt zwischen Kästen und Beschreibung die Trennlinie des Mehl-Bereichs. Der Pfeil kreuzt sie, anders kommt er nicht zu den Kästen. Text kreuzt er nie.
- **66:** `tools/photo_look.py` beachtet die Drehung aus der Kamera (EXIF) nicht, und `sips` behält sie beim Umwandeln. Ein Hochformat-Foto vom iPhone käme sonst gekippt heraus. Darum richtet das Skript das Foto vorher auf. Das ist nur eine Drehung, ohne Zuschnitt und ohne Farbänderung. `photo_look.py` selbst ist unverändert. Die Meldungen des Skripts sind englisch, weil laut `CLAUDE.md` alle Log-Ausgaben englisch sind. Der README-Abschnitt heißt „Fotos“ wie gewünscht, ist aber englisch wie der Rest der README. Liegen `name.HEIC` und `name.jpg` beide im Ordner, gewinnt die neuere Datei.
- **67:** Der Fotorahmen hat keine DETAIL-Leiste, damit ich keine Bildunterschrift erfinden muss. Der Alt-Text ist „Valentin“. „Handy über dem Text“ habe ich so verstanden: erst die Überschrift (jeder Abschnitt der Startseite beginnt damit), dann das Foto, dann der Text.

### Fragen an dich (Runde 11)

1. **Foto bei „Über pH4“ ohne Leiste:** Passt der Rahmen ohne die DETAIL-Leiste, oder soll eine Leiste mit Text darunter? Wenn ja, mit welchem Text?

### Prüfungen

`npm run build` ohne Fehler und ohne „does not fit“, `npm run check` 0 Fehler, 0 Warnungen, `npm run test:content` bestanden (4 von 4), `npx prettier --check .` sauber. Volle Playwright-Suite: 2795 bestanden, 0 fehlgeschlagen, 841 übersprungen (Tests nur für Desktop oder nur fürs Handy). Neue Tests in `tests/round11.spec.ts` (Lage der Mehl-Notiz, Pfeil nach Variantenwechsel, Über-pH4-Text wortgetreu, Fotorahmen und Lage). Die Randnotiz-Prüfung (`tests/margin-notes.spec.ts`) misst die neue Notiz wie alle anderen und prüft bei ihrem langen Pfeil Punkte entlang der Linie gegen jeden Text. Die BR-01-Vergleichsbilder fürs Handy (erster Bildschirm, Arbeitsplan) sind neu aufgenommen, weil die Notiz dort jetzt unter der Beschreibung steht. Ich habe sie vorher angesehen. `docs/TEXTE.md` ist neu erzeugt.

## Runde 10 (Blöcke 62 bis 64)

Stand: 2026-12-18. Ein Commit pro Block auf `build/overnight` (1d87cc7, df5adff, 28bc686). Nichts deployt, nichts gepusht. Screenshots in `.shots/final/` (nicht im Repo), jeweils bei 1512 und 390 px Breite, wo nichts anderes steht.

### Deine Antworten zu Runde 9

1. **Kartenköpfe** bleiben in Mono, so wie sie sind.
2. **Ausschnitt im 4:3-Rahmen:** Mit Block 62 erledigt, es wird nichts mehr beschnitten.

### Was sich geändert hat, pro Block

- **62, Fotos** (`b62-br-01-krume-1512`, `b62-overview-popup-1512`, `b62-br-01-390`): Fotos, die du selbst zuschneidest und mit `tools/photo_look.py` bearbeitest, werden nicht mehr beschnitten, neu eingepasst oder nachbearbeitet. Der Rahmen übernimmt das Seitenverhältnis des Fotos und zeigt es vollständig, die DETAIL-Leiste ist genauso breit. Das gilt für die Krumenfotos, die großen Fotos oben auf der Rezeptseite und das Foto beim Darüberfahren in der Übersicht. Die bestehenden Fotos haben alle schon das Format ihres Rahmens, bei ihnen ändert sich nichts. Dein neues Weizenbrot-Foto (1600 × 1600) ist so eingecheckt, wie du es geliefert hast: Es steht quadratisch und ungeschnitten in voller Breite der Seitenleiste. Auf dem Handy ist das Krumenfoto weiterhin ausgeblendet. Ich habe mir die Regel auch für spätere Sitzungen gemerkt.
- **63, Weg zur Mehl-Übersicht** (`b63-br-01-*`, `b63-br-02-*`, `b63-br-03-*`, `b63-br-05-*`): Der kleine Link unter den Mehl-Kästen ist weg. Neben den Kästen steht jetzt in Handschrift „welches mehl was ergibt? hier lang“, mit einem kurzen geschwungenen Pfeil auf die Kästen. Die ganze Notiz ist ein Link zu „Welches Mehl ergibt welches Brot?“ auf der Startseite. Der Pfeil folgt den Regeln aus Block 25: Neben den Kästen zeigt er auf ihre Mitte (18 px daneben, auf halber Höhe). Wo rechts kein Platz ist, steht die Notiz unter den Kästen und der Pfeil zeigt von unten auf ihre Mitte. Gemessen bei 1512, 1280, 1024, 820 und 390 px auf Weizenbrot, Vollkornbrot, Roggenmischbrot und Toast: Bei 1512 und 1280 steht die Notiz daneben, bei 1024 je nach Rezept, darunter und auf dem Handy immer darunter. Nichts wird überdeckt. Auf allen Rezeptseiten mit Varianten sieht es gleich aus.
- **64, Brotnamen auf der Startseite** (`b64-overview-1512` mit Foto beim Darüberfahren, `b64-overview-390`): Das Foto-Symbol ist weg. Die Brotnamen sind blau gepunktet unterstrichen, und beim Darüberfahren erscheint das Foto wie bisher. Auf Touch-Geräten gibt es keine gepunktete Linie, nur den Link.

### Annahmen

- **62:** Die Regel „nicht mehr beschneiden“ gilt bei mir auch für die großen Fotos oben auf der Rezeptseite und für das Foto beim Darüberfahren, nicht nur für den DETAIL-Rahmen. Heute sind alle großen Fotos 4:3, dort sieht man keinen Unterschied. Die „foto folgt“-Flächen bleiben 4:3. Beim Weizenbrot ändert der Rahmen darum seine Höhe, wenn man zwischen Landbrot (quadratisch) und den anderen Varianten wechselt.
- **63:** „Rechts neben den Mehl-Kästen“ heißt rechts neben der letzten Kastengruppe, beim Vollkornbrot also neben „Weizen | Weizen + Dinkel“. Die Notiz ist klein geschrieben wie die anderen Tipps. Beim Darüberfahren wird ihr Text unterstrichen, weil sie ein Link ist.
- **64:** Die gepunktete Linie bleibt auch beim Darüberfahren gepunktet. Es erscheint nur das Foto.

### Fragen an dich (Runde 10)

Keine.

### Prüfungen

`npm run build` ohne Fehler und ohne „does not fit“, `npm run check` 0 Fehler, 0 Warnungen, `npm run test:content` bestanden (4 von 4), `npx prettier --check .` sauber (nur die nicht eingecheckte `incoming/referenz-mehl-brot.html` meldet sich). Volle Playwright-Suite: 2767 bestanden, 0 fehlgeschlagen, 827 übersprungen (Tests nur für Desktop oder nur fürs Handy). Neue Tests in `tests/round10.spec.ts`. Die Randnotiz-Prüfung (`tests/margin-notes.spec.ts`) misst die neue Notiz wie alle anderen. Die BR-01-Vergleichsbilder (erster Bildschirm, Arbeitsplan) sind neu aufgenommen, weil der Bereich mit den Mehl-Kästen jetzt anders aussieht. Ich habe sie vorher angesehen. `docs/TEXTE.md` ist neu erzeugt.

## Runde 9 (Blöcke 57 bis 61)

Stand: 2026-12-18. Ein Commit pro Block auf `build/overnight`, dazu je ein Commit für deine Antworten zu Runde 8 und für deine Korrektur zu Block 57 (b60e3e0, 05cc4f6, db18a70, da82786, bad5556, 1dc86ee, 647acb0). Nichts deployt, nichts gepusht. Screenshots in `.shots/final/` (nicht im Repo), jeweils bei 1512 und 390 px Breite, wo nichts anderes steht.

### Deine Antworten zu Runde 8

1. **Ciabatta:** 1× = „2 Ciabatta“ bleibt so. Das `TODO(valentin)` bleibt stehen, bis du es beim Backen bestätigt hast.
2. **Rahmen:** Ist mit Block 57 und deiner Korrektur erledigt (siehe unten).
3. **Ausschnitt „mittig“:** Dein Foto aus `tools/photo_look.py` (`src/assets/photos/weizenbrot-krume-quadrat.jpg`) ist unverändert eingecheckt und wird nicht mehr überschrieben. `.venv/` steht in `.gitignore`.

### Was sich geändert hat, pro Block

- **57, Krumenfotos** (`b57-br-01-1512x982`, `b57-br-01-1280x800`, zum Vergleich `b57-br-06-*`): Zuerst habe ich es umgesetzt, wie du es beschrieben hattest: Der Rahmen bekam das Seitenverhältnis des Fotos und wurde kleiner, damit die Seitenleiste in den Bildschirm passt. Nach deiner Korrektur („diese Größe, so wie es dort ist“) sieht jetzt jedes Krumenfoto aus wie der Focaccia-Rahmen: 4:3, so breit wie die Seitenleiste, das Foto füllt den Rahmen ganz. Die Leiste „DETAIL | krume · …“ ist genauso breit. Nirgends ist Papier oder eine leere Fläche zu sehen. Dein quadratisches Weizenbrot-Foto wird dafür oben und unten etwas beschnitten. Am Computer ist die Scheibe oben knapp am Rahmen, der Laib unten ganz zu sehen. Auf dem Handy ist das Krumenfoto weiterhin ausgeblendet, darum gibt es kein 390-Bild.
- **58, Über Nacht / An einem Tag** (`b58-br-01-{nacht,tag}-*`, `b58-br-05-{nacht,tag}-*`): Der Umschalter ist aus dem oberen Bereich verschwunden und steht in der Kopfzeile des Arbeitsplans: links „Arbeitsplan“, ganz rechts ein kompakter Umschalter. Die Knöpfe sind 34 px hoch, in der Display-Schrift mit 16 px, mit Rahmen und Blau wie die Mehl-Knöpfe, davor klein „plan“. Auf dem Handy steht er unter der Überschrift, in voller Breite. Deine Notizen aus Block 51 erscheinen weiter beim Darüberfahren oder Antippen. Bei 1512 px stehen sie links neben dem Umschalter, im freien Teil der Kopfzeile. Wo dort kein Platz ist (1280, 1024 px), stehen sie in einer eigenen Zeile darunter, rechtsbündig. Auf dem Handy stehen sie immer darunter. Gemessen auf Weizenbrot, Vollkornbrot, Toast und Ciabatta: Die Knöpfe bewegen sich nie, und nichts wird überdeckt.
- **59, Link „welches mehl ergibt welches brot? →“** (`b59-br-01-*`, `b59-br-02-*`, `b59-br-03-*`, `b59-br-05-*`): Der Link steht jetzt in der Zeile der Mehl-Varianten, rechtsbündig direkt unter dem letzten Kasten. Beim Vollkornbrot steht er unter „Weizen | Weizen + Dinkel“. Er ist klein wie die Beschriftungen (Mono, 11 px), gedämpft, mit „→“ am Ende und erst beim Darüberfahren unterstrichen. Auf allen Rezeptseiten mit Varianten sieht er gleich aus.
- **60, Foto-Symbol in der Übersicht** (`b60-overview-1512`, `b60-overview-390`): Hinter jedem Brotnamen steht ein kleines Foto-Symbol in Blau, 13 × 11 px: ein Rahmen mit Hügel und Sonne, keine Kamera, kein Video. Fährt man über den Namen oder das Symbol, erscheint das Foto (oder „foto folgt“). Auf Touch-Geräten gibt es weder Symbol noch Foto, nur den Link.
- **61, Schriften** (`b61-uebersicht-nachher-*`, `b61-mehle-nachher-*`; vorher: `b60-overview-1512`, `b54-mehle-*`): Die Beschreibungen stehen jetzt in der normalen Fließtextschrift, aufrecht. Mehlnamen und Eiweißwerte stehen in Mono. Source Serif 4 ist komplett von der Seite entfernt. Ich habe in Chromium nachgesehen, mit welcher Schrift jedes Zeichen tatsächlich gezeichnet wird. In beiden Abschnitten sind es nur die selbst gehosteten Schriften der Seite, ohne System-Ersatzschrift, bei 1512 und 390 px. Ein Test prüft das jetzt dauerhaft.

### Block 61: welche Schrift wo

| Stelle | Vorher | Nachher |
| --- | --- | --- |
| Abschnitts-Überschriften („Mehle“, „Welches Mehl ergibt welches Brot?“) | Big Shoulders Display 900 | unverändert |
| Kartenköpfe (WEIZENBROT, MOLEN DE WINDOTTER …) | Martian Mono 12 px, Großbuchstaben, blau | unverändert (siehe Frage 1) |
| Mehlnamen links (T65 + T55, Weizenmehl …) | Schibsted Grotesk 500, 19 px | **Martian Mono 400, 13 px** |
| Eiweißwerte rechts in „Mehle“ (14,1 g Eiweiß) | Schibsted Grotesk 500, 18 px | **Martian Mono 400, 13 px**, blau |
| Brotnamen rechts in der Übersicht | Schibsted Grotesk 500, 18 px, blau | unverändert |
| Beschreibungen unter den Zeilen | Source Serif 4, kursiv, 17 px | **Schibsted Grotesk 400, aufrecht, 17 px** (Handy 16 px), gedämpft |
| Einleitung und Kleingedrucktes in „Mehle“ | Schibsted Grotesk | unverändert |
| Notiz am Mühlen-Video, „foto folgt“ | Rock Salt | unverändert (im Foto-Popup jetzt 400 statt künstlich fett) |

Mono hat 13 px. Das ist die obere Grenze, die die SPEC für Mono erlaubt (9 bis 13 px).

### Annahmen

- **57:** Für deine Korrektur ist die Regel aus Runde 7 weggefallen, dass die Seitenleiste von BR-01 bei 1280×800 und 1512×982 in den Bildschirm passt. Wie bei den anderen Rezepten ist sie dort jetzt höher als der Bildschirm.
- **58:** Die kleine Beschriftung „plan“ vor dem Umschalter bleibt. Sie benennt die Knopfgruppe für Screenreader, wie „mehl“ oben. Wo die Notiz unter dem Umschalter steht, rutscht der Arbeitsplan kurz nach unten, solange sie zu sehen ist (wie in Block 51).
- **59:** „Gedämpft“ auf dem grauen Betonhintergrund: Das gedämpfte Grau der Seite erreicht dort nur ein Kontrastverhältnis von 3,2:1, für AA braucht es 4,5:1. Der Link ist darum eine Mischung aus Schwarz und Grau (4,75:1). Er ist sichtbar heller als die Beschriftungen. Beim Darüberfahren kommt nur die Unterstreichung dazu.
- **61:** Die Brotnamen sind weder Überschrift noch Beschriftung noch Mehlangabe. Sie bleiben darum in der Fließtextschrift.

### Fragen an dich (Runde 9)

1. **Kartenköpfe:** WEIZENBROT, MOLEN DE WINDOTTER usw. habe ich als Beschriftung gelesen, sie bleiben Mono. Sind sie für dich Überschriften? Dann würden sie Display.
2. **Weizenbrot im 4:3-Rahmen:** Am Computer reicht die Scheibe oben bis an den Rahmen (`b57-br-01-1512x982`). Soll der Ausschnitt im Rahmen etwas tiefer sitzen, damit oben Luft bleibt? Unten würde dann mehr vom Laib abgeschnitten.

### Prüfungen

`npm run build` ohne Fehler und ohne „does not fit“, `npm run check` 0 Fehler, 0 Warnungen, 0 Hinweise, `npm run test:content` bestanden (4 von 4), `npx prettier --check .` sauber (nur die nicht eingecheckte `incoming/referenz-mehl-brot.html` meldet sich). Volle Playwright-Suite: 2759 bestanden, 0 fehlgeschlagen, 823 übersprungen (Tests nur für Desktop oder nur fürs Handy). Neue Tests in `tests/round9.spec.ts`. Die BR-01-Vergleichsbilder (erster Bildschirm, Laptop und Handy) sind neu aufgenommen, weil der Plan-Umschalter und der Link umgezogen sind. Ich habe sie vorher angesehen. `docs/TEXTE.md` ist neu erzeugt.

## Runde 8 (Blöcke 50 bis 56)

Stand: 2026-12-18. Ein Commit pro Block auf `build/overnight` (bd14794, 142bda9, 02a457f, 15fbe5f, 36ebe2b, 2b87c68, 072ba0a). Nichts deployt, nichts gepusht. Screenshots liegen in `.shots/final/` (nicht im Repo), jeweils bei 1512 und 390 px Breite, wo nichts anderes steht. Deine Texte stehen wörtlich drin, auch die Groß- und Kleinschreibung.

### Was sich geändert hat, pro Block

- **50, Hinweise zu den Varianten** (`b50-br-01-*`, `b50-br-02-*`): Alle bisherigen Hinweise sind durch deine ersetzt (BR-01, BR-02, BR-03, Toast). Pain de Campagne, Dunkel · Weizen + Dinkel und Buttertoast hatten vorher keinen Hinweis und haben jetzt einen. Ein Test klickt jede Variante durch und vergleicht den Text.
- **51, Über Nacht / An einem Tag** (`b51-br-01-{nacht,tag}-*`, `b51-br-05-{nacht,tag}-*`): „(empfohlen)“ ist weg, der empfohlene Plan bleibt vorausgewählt. Am Computer erscheint beim Darüberfahren deine handschriftliche Notiz, auf dem Handy beim Antippen. Vor der Begründung steht beim empfohlenen Plan „meine empfehlung“. Wenn neben den Knöpfen Platz ist, steht die Notiz rechts davon. Sonst bekommt sie eine eigene Zeile darunter, und auf dem Handy immer. Sie verdeckt nie etwas, gemessen bei 1512, 1280, 1024, 820 und 390 px auf BR-01 bis BR-07. Focaccia und Ciabatta haben jetzt „Über Nacht“ als Empfehlung, weil deine Notiz dort die Nacht empfiehlt.
- **52, Mengen in der Stückliste** (`b52-toast-2x-*`): Die Überschrift der Stückliste nennt die Menge je Faktor in deinen Worten, auf der Seite, im Handy-Blatt und auf den PDFs. Toast: kleinere Form · 1 Toastbrot · größere Form · 2 Toastbrote. Focaccia: kleines Focaccia · 1 Focaccia · großes Focaccia · 2 Focaccias. Ciabatta: 1 · 2 · 3 · 4 Ciabatta, mit `TODO(valentin): noch nicht final bestätigt` in der Rezeptdatei.
- **53, Knopf auf der Rezeptseite** (`b53-noch-fragen-*`): Der Text heißt jetzt „Noch Fragen? →“. Ort und Ziel sind gleich geblieben: am Computer die letzte Box der Seitenleiste, auf dem Handy nach dem Arbeitsplan.
- **54, Mehle** (`b54-mehle-*`): Neben dem Mühlen-Video steht „hier wird das mehl noch ganz traditionell gemahlen“, mit einem Pfeil nach den Regeln aus Block 25. Am Computer steht die Notiz links vom Video, unter den Windotter-Zeilen, und der Pfeil zeigt auf die Mitte des Videos. Auf dem Handy ist daneben kein Platz, dort steht sie unter dem Video und der Pfeil zeigt nach oben. Beim Weizenmehl von Luna e Terra ist „Type unbekannt.“ gestrichen, die Zeile heißt „Für helle Brote, gemischt mit stärkerem Mehl.“ Die drei Regel-Absätze sind durch dein Kleingedrucktes direkt unter den Karten ersetzt. Es ist kleiner (13 px) und gedämpft, ohne eigenen Kasten.
- **55, „Welches Mehl ergibt welches Brot?“** (`b55-overview-photo-1512`, `b55-overview-foto-folgt-1512`, `b55-overview-390`, `b55-link-br-02-*`): Das Kamera-Icon ist weg, mit Komponente und interner Testseite. Jeder Brotname ist ein Link aufs Rezept, in dem genau diese Variante vorausgewählt ist, über `?variante=<id>`, zum Beispiel `/rezepte/br-02-vollkornbrot/?variante=mild-weizen-dinkel`. Beim Vollkornbrot sind beide Knopfreihen richtig gesetzt. Eine unbekannte Variante in der Adresse lässt die Standardvariante stehen. Am Computer zeigt das Darüberfahren über den Brotnamen ein kleines gerahmtes Krumenfoto unter dem Namen. Ohne Foto erscheint die „foto folgt“-Fläche, in jeder Zeile gleich groß. Auf dem Handy gibt es nur den Link. Das Ganze braucht kein JavaScript, das Bild lädt erst beim ersten Zeigen.
- **56, Krumenfoto Weizenbrot (Landbrot)** (`b56-br-01-1512`; die Ausschnitte siehe unten): Neu geschnitten, quadratisch über die volle kurze Seite, ohne Papierrand und ohne Polster. Danach kam der Film-&-Teal-Look mit Stärke 0,6 dazu, 1600 × 1600 px. Auf dem Handy ist das Krumenfoto weiterhin ausgeblendet, darum gibt es davon kein 390-Bild.

### Block 56: welche Datei, welcher Ausschnitt

**Das Original ist `IMG_1226`.** `IMG_1209` zeigt einen ganzen Laib ohne Anschnitt. Mit dem bisherigen Foto verglichen ist die Pixelabweichung bei IMG_1226 185, bei IMG_1209 2307, und im Bild sieht man dieselbe Scheibe auf demselben angeschnittenen Laib.

Das Foto ist 4284 × 5712 px groß, das Quadrat also 4284 × 4284. Die Schnittfläche liegt bei etwa 36 % der Bildhöhe, darum kann das Quadrat nicht höher als bis zur Oberkante. Ganz oben angesetzt liegt die Schnittfläche bei 46 % des Quadrats, am nächsten an der Mitte. Diesen Ausschnitt nutzt die Seite.

| Datei | Ausschnitt (Abstand von oben) | Auf der Seite |
| --- | --- | --- |
| `.shots/final/b56-crop-hoeher.jpg` | 0 px, Oberkante | ja |
| `.shots/final/b56-crop-mittig.jpg` | 714 px, Bildmitte | nein |
| `.shots/final/b56-crop-tiefer.jpg` | 1071 px, zwischen Mitte und Unterkante | nein |

Alle drei nebeneinander: `.shots/final/b56-crops-vergleich.jpg` (von links: mittig, höher, tiefer). Die Ausschnitte in voller Auflösung ohne Look liegen in `.shots/media/crops/b56-crop-*.jpg`.

**Look:** `tools/photo_look.py` läuft hier nicht, weil numpy und Pillow fehlen und pip PyPI nicht erreicht. Ich habe das Skript in Node (sharp) nachgebaut, mit derselben Rechnung. Nur das Korn hat andere Zufallszahlen, und das Verkleinern nutzt einen sehr ähnlichen Filter. Für den Look genau aus deinem Skript genügt ein Befehl:

```sh
python3 tools/photo_look.py .shots/media/crops/b56-crop-hoeher.jpg src/assets/photos/weizenbrot-krume-quadrat.jpg --width 1600 --strength 0.6
```

Wenn dir ein anderer Ausschnitt lieber ist, ersetze `hoeher` durch `mittig` oder `tiefer`.

### Annahmen

- **51:** „Daneben“ heißt bei mir rechts neben den Plan-Knöpfen. Direkt neben dem Knopf, über dem die Maus ist, würde die Notiz den anderen Knopf verdecken. Wo die Zeile zu schmal ist, rutscht der Inhalt darunter kurz nach unten, solange die Notiz zu sehen ist. Das passiert bei Vollkornbrot und Toast bei 1512 und bei mehreren Rezepten bei 1280. „meine empfehlung“ steht in Blau, wie es die SPEC für Randnotizen erlaubt.
- **52:** Deine vier Angaben gelten der Reihe nach für 0,5× / 1× / 1,5× / 2×. Beim Ciabatta heißt 1× damit „2 Ciabatta“, vorher stand dort „4 ciabatta“.
- **53:** Nur der Text ist neu. Das schwarze „?“-Feld links bleibt, so sieht der Knopf aus wie die anderen Boxen der Seitenleiste.
- **54:** Die Notiz am Computer steht links vom Video, auf dem Handy darunter (siehe oben).
- **55:** Es zählen nur eigene Krumenfotos der Variante, also Landbrot und Dunkel · Weizen + Dinkel. Die Toast-Zeilen zeigen „foto folgt“, weil die Toastfotos als „wird ersetzt“ markiert sind. Die Adresse wird nur beim Öffnen gelesen. Ein späteres Umschalten ändert sie nicht. Mit der Tastatur erscheint das Foto auch, wenn der Link den Fokus hat.
- **56:** „mittig / etwas höher / etwas tiefer“ heißt bei mir: wo der Ausschnitt im Foto sitzt.

### Fragen an dich (Runde 8)

1. **Ciabatta-Mengen:** Stimmt 1× = „2 Ciabatta“ (0,5× = 1, 1,5× = 3, 2× = 4)? Vorher stand bei 1× „4 ciabatta“.
2. **Krumenfoto am Bildschirm 1512 × 982:** Die Bilddatei hat keinen Rand mehr. Damit die Seitenleiste in den Bildschirm passt (deine Antwort aus Runde 7), wird das quadratische Foto aber kleiner als der Rahmen. Links und rechts sieht man dann Papier (`b56-br-01-1512`). Soll der Rahmen mitschrumpfen, damit nirgends Papier zu sehen ist? Rahmen und Bildunterschrift wären dann schmaler als die anderen Boxen.
3. **Ausschnitt:** Ist „höher“ (Schnittfläche am nächsten an der Mitte) richtig, oder lieber „mittig“ oder „tiefer“?

### Prüfungen

`npm run build` ohne Fehler und ohne „does not fit“, `npm run check` 0 Fehler, 0 Warnungen, `npm run test:content` bestanden, `npx prettier --check .` sauber (nur die nicht eingecheckte `incoming/referenz-mehl-brot.html` meldet sich). Volle Playwright-Suite: 2715 bestanden, 0 fehlgeschlagen, 819 übersprungen (Tests nur für Desktop oder nur fürs Handy). Neue Tests stehen in `tests/round8.spec.ts`, einer oder mehrere pro Block. `docs/TEXTE.md` ist neu erzeugt.

## Runde 7 (Blöcke 41 bis 49 und deine Antworten)

Stand: 2026-12-18. Ein Commit pro Block auf `build/overnight`, nichts deployt, nichts gepusht. Screenshots in `.shots/final/` (nicht im Repo), jeweils bei 1512 und 390 px Breite, wo nichts anderes steht.

### Was sich geändert hat, pro Block

- **41, Startseite und Übersicht** (`b41-overview-*`): Die Reihenfolge ist jetzt Mehle, dann „Welches Mehl ergibt welches Brot?“, dann FAQ. Beide Abschnitte klappen auf wie „Was ich gelernt habe“. „T65/T55/550 S-Fit“ steht überall mit Schrägstrichen. „noch nicht gebacken“ ist aus den Daten und von allen Seiten verschwunden. Toast „Hell“ heißt überall „Buttertoast“, auch im PDF. Deine Texte stehen wörtlich drin.
- **44, Übersicht wie die Referenz** (`b44-overview-*`, Vergleich `b44-overview-vs-reference-*`): Eine Karte pro Rezept, die Karten untereinander in voller Breite, darin die Zeilen. Es gibt kein Raster mehr. Farben und Schriften kommen von der Seite. Die Referenz ist auf 760 px begrenzt; die Seite nutzt die volle Breite, wie du es wolltest. Auf dem Handy stehen Mehl und Brot untereinander, ohne Punktlinie. Für die kursive Beschreibung kam „Source Serif 4“ (über @fontsource, lokal) dazu.
- **45, Krumenfoto Weizenbrot** (`b45-crumb-before-*`, `b45-crumb-after-*`, nebeneinander `b45-crumb-before-after-1512`): Quadratischer Ausschnitt ohne Papierrand, Laib und Krume sind beide zu sehen. Das Original bleibt im Repo. Auf dem Handy ist das Krumenfoto ausgeblendet, darum gibt es die Bilder in 1512 und 1280.
- **46 und 48, Mühlen-Video** (`b46-mill-video-*`): Groß rechts neben Molen de Windotter, auf dem Handy darunter. Es gibt kein Popup mehr. Das Video ist stumm, läuft in Schleife und inline. Es lädt erst kurz bevor es ins Bild kommt und hält an, wenn es weg ist. Bei „Bewegung reduzieren“ bleibt das Standbild stehen, ein Klick spielt es einmal ab. Nur MP4, WebM ist überall entfernt. Das Krumen-Video (IMG_1234) ist mit Komponente und Testseite entfernt. `public/media/` ist eingecheckt und steht nicht in `.gitignore`. Das Standbild (`muehle-windotter-poster.jpg`) habe ich aus einem Frame deines Videos gezogen.
- **47, Fotos pro Variante** (`b47-br01-pain-de-campagne-*`, `b47-br01-landbrot-*`, `b47-toast-*`): Laib- und Krumenfoto wechseln mit der Variante. Fehlt ein Foto, steht eine ruhige Fläche im Seitenformat mit handgeschriebenem „foto folgt“ da, kein kaputtes Bild. Das Kamera-Icon in der Übersicht gibt es nur bei Landbrot und Dunkel · Weizen + Dinkel. Liste unten.
- **49, Mehle als Karten** (`b49-mehle-*`): Eine Karte pro Marke mit deinen Zeilen, wörtlich. Rechts steht nur Eiweiß, Ballaststoffe sind weg. Nachtrag: Deine Eiweißwerte für Luna e Terra sind drin (Weizenmehl 10,6 g, Weizenvollkorn 10,6 g, Dinkelvollkorn 14,2 g, Roggenvollkorn 9,5 g). Jetzt hat jedes Mehl einen Wert und eine Punktlinie. Die Regel „ohne Wert“ ist aus Daten, Komponente und Tests entfernt, und `protein` ist in den Mehl-Daten Pflicht. Das Video steht in der Windotter-Karte.
- **42, konzentrische Radien** (`b42-card-row-hover-1512`, `b42-card-390`): Die drei Regeln stehen als CSS-Variablen in `src/styles/radii.css` (Klasse `concentric`). Liste unten.
- **43, Vollkorn-Varianten** (`b43-before-*`, `b43-after-*`, dazu 784 und 1024/1280): Ab 816 px stand schon vorher alles in einer Reihe. Zwischen etwa 768 und 816 px brachen die Gruppen um, und die Kästen begannen versetzt, weil „basis“ und „vollkorn“ unterschiedlich breit sind. Jetzt haben die Beschriftungen eine gemeinsame Breite. Hell | Dunkel steht genau über Weizen | Weizen + Dinkel (`b43-before-784` gegen `b43-after-784`). Auf dem Handy war es schon so gruppiert.

### Deine Antworten aus Runde 6

1. „noch nicht gebacken“ ist komplett raus, aus Daten, Seiten, PDF und Tests.
2. Die zusammengelegten hellen Mehle nutzen die bisherige Wassermenge von 550 S-Fit. Gleiche Werte sind geblieben, „TODO(valentin): menge“ ist weg.
3. Der blaue Hover bleibt.
4. Die Faktor-Knöpfe bleiben. Die Gärkorb-Zeile lautet je Faktor: 1× „gärkorb oval 25 × 15 cm“, 0,5× „kleinerer gärkorb“, 1,5× „größerer gärkorb“, 2× „2 gärkörbe“ (`a4-basket-1x-*`, `a4-basket-2x-*`).
5. Die Bildunterschrift bleibt klein geschrieben.
6. Logo-Variante C (leichte Prägung) gibt es nur am Logo (`a6-logo-*`).

### „oval 30 cm“ ersetzt (Antwort 4)

| Datei | Vorher | Nachher |
| --- | --- | --- |
| `src/content/recipes/br-01` bis `br-04` (basket) | gärkorb oval 30 cm | gärkorb oval 25 × 15 cm |
| `content/recipes/br-01`, `br-02` (Vorlagen) | gärkorb oval 30 cm | gärkorb oval 25 × 15 cm |
| `docs/SPEC.md` (Beispiel und Fußzeile) | oval 30 cm | oval 25 × 15 cm |
| `src/components/PartsList.astro` (Kommentar) | oval 30 cm | oval 25 × 15 cm |

Nicht geändert: die freigegebenen Mockups in `reference/` und der Verlauf in `progress.md`. `docs/TEXTE.md` ist neu erzeugt.

### Radien vorher und nachher (Block 42)

Eigene Grundradien: Karte 20 px, Zeile 12 px, gerahmtes Medium 0.

| Stelle | Vorher | Nachher |
| --- | --- | --- |
| Übersichtskarte | 16 px fest | 20 px (`--radius-card`) |
| Übersicht, Zeile beim Hover | 8 px fest, dann 11 px gerechnet | 11 px über `concentric` (20 − 8 − 1) |
| Mehle-Karte, Zeile | 11 px gerechnet | 11 px über `concentric` |
| Mühlen-Video, Rahmen in der Karte | 0 | 7 px Desktop, 0 Handy (Regel 2: zu klein, also eigener Radius 0) |
| Mühlen-Video, Bild im Rahmen | 0 | 1 px Desktop, 0 Handy |
| Alles andere (Varianten-Knöpfe, Fotorahmen, Kamera-Popup, Akkordeons, Menü, PDF-Vorschau, Rezeptzeilen) | 0 | 0, unverändert |

### Wo „foto folgt“ steht (Block 47)

| Rezept | Variante | Fehlt | Anzeige |
| --- | --- | --- | --- |
| BR-01 Weizenbrot | Pain de Campagne | Laib + Krume | Platzhalter „foto folgt“ |
| BR-01 Weizenbrot | Weißbrot | Laib + Krume | Platzhalter „foto folgt“ |
| BR-02 Vollkornbrot | Dunkel · Weizen | Laib + Krume | Platzhalter „foto folgt“ |
| BR-02 Vollkornbrot | Hell · Weizen + Dinkel | Laib + Krume | Platzhalter „foto folgt“ |
| BR-02 Vollkornbrot | Hell · Weizen | Laib + Krume | Platzhalter „foto folgt“ |
| BR-03 Roggenmischbrot | alle Varianten | Laib + Krume | Platzhalter „foto folgt“ (es gab noch nie ein Foto) |
| BR-04 Saatenbrot | – | Laib + Krume | Platzhalter „foto folgt“ (es gab noch nie ein Foto) |
| BR-05 Sauerteig-Toast | alle Varianten | Laib + Krume | jetziges Foto bleibt, mit Hinweis „foto folgt“ |
| BR-06 Focaccia | – | Laib + Krume | Platzhalter „foto folgt“ (es gab noch nie ein Foto) |
| BR-07 Ciabatta | – | Laib + Krume | Platzhalter „foto folgt“ (es gab noch nie ein Foto) |

Bei Roggenmischbrot, Saatenbrot, Focaccia und Ciabatta gab es nie ein Foto, also bleibt dort die Fläche. Nur der Toast hatte eins, und das bleibt mit Hinweis.

### Widersprüche (von dir entschieden)

- **Runde Karten:** CLAUDE.md und base.css haben runde Karten verboten. Nach deiner Antwort sind sie jetzt in beiden Dateien erlaubt, mit konzentrischen Radien nach Block 42. Der Smoke-Test lässt nur Radien aus den Variablen zu.
- **Prägung am Logo:** Die leichte Prägung ist ein `drop-shadow`. Sie ist jetzt in beiden Dateien am Logo erlaubt, sonst nirgends.
- Source Serif 4 ist eine neue Schrift, lokal über @fontsource eingebunden, nur in kursiv 400.

### Deine Antworten auf die Fragen von Runde 7

1. **Eiweiß:** „14,1 g Eiweiß“ bleibt überall ausgeschrieben. Daran ändert sich nichts.
2. **Vorauswahl:**
   - Solange Fotos fehlen, ist die Variante mit Foto vorausgewählt: beim Weizenbrot Landbrot, beim Vollkornbrot Dunkel · Weizen + Dinkel. Das Vollkornbrot startete schon so.
   - Die Reihenfolge der Knöpfe bleibt. Dafür gibt es in den Rezeptdaten ein neues Feld `defaultVariant`.
   - Seite, Knöpfe, PDF-Link und PDF-Vorschau folgen dieser Vorauswahl. Der PDF-Link ohne Zusatz zeigt jetzt das Landbrot.
   - In `progress.md` steht, was du zurückstellen musst, wenn alle Fotos da sind: die Zeile `defaultVariant: herzhaft` in `br-01-weizenbrot.md` löschen.
3. **Seitenleiste Weizenbrot** (`r7a-aside-before-1280x800` / `-after-1280x800`, `r7a-aside-before-1512x982` / `-after-1512x982`):
   - Die Seitenleiste passt jetzt bei 1280×800 und 1512×982 in den Bildschirm, mit 24 px Luft oben und unten.
   - Nur das Krumenfoto wird kleiner und bleibt quadratisch. Es steht mittig im Rahmen. Rahmen und „detail“-Leiste behalten die volle Breite, damit die Beschriftung lesbar bleibt.
   - Größe des Fotos: 69 px bei 1280×800, 251 px bei 1512×982 und 349 px bei 1920×1080.
   - Die „foto folgt“-Flächen von Pain de Campagne und Weißbrot sind jetzt auch quadratisch und passen genauso.
   - Ein Test prüft beide Größen für alle drei Varianten.
4. **Gärkorb:**
   - Bei 1× steht überall „gärkorb rund ø 22 cm oder oval 25 × 15 cm“: auf der Seite, im PDF und in den Vorlagen und der SPEC.
   - Geändert sind BR-01 bis BR-04, die Vorlagen BR-01 und BR-02 in `content/recipes/`, die SPEC (mit beiden Körben) und der Kommentar in `PartsList.astro`.
   - 0,5×, 1,5× und 2× bleiben, wie sie sind.
   - Neu: „25 × 15 cm“ und „ø 22 cm“ brechen nicht mehr mitten in der Größe um. Vorher stand bei 1280 px „25 ×“ am Zeilenende.

### Offene Fragen an dich (Runde 7)

1. **Krumenfoto bei 1280×800:** Mit 69 px ist das Foto sehr klein. Ist das so in Ordnung, oder soll etwas anderes in der Seitenleiste Platz machen? Zum Beispiel könnte „Was ich gelernt habe“ wie auf dem Handy unter den Arbeitsplan rücken.
2. **Andere Rezepte:** Auch die anderen Seitenleisten sind bei 1280×800 höher als der Bildschirm: Vollkornbrot 1010 px, Roggenmischbrot 989 px, Toast 1144 px. Beim Toast reicht es nicht einmal ohne Foto. Sollen die auch in den Bildschirm passen?
3. **Hinweis zu Landbrot:** Dein Hinweis zum Landbrot ist bei 1280 px zweizeilig. Weil Landbrot jetzt vorausgewählt ist, beginnt die Stückliste bei 1280×800 etwa 20 px unter dem ersten Bildschirm. In Ordnung?

### Prüfungen

Nach Block 43: `npm run build` ohne Fehler und ohne „does not fit“, `npm run check` 0 Fehler, 0 Warnungen, 0 Hinweise, `npm run test:content` bestanden, volle Playwright-Suite 2589 bestanden, 0 fehlgeschlagen (807 übersprungen, das sind die Tests, die nur für Desktop oder nur für das Handy gelten). Nach dem Nachtrag zu den Eiweißwerten liefen Build, `check`, `test:content` und die betroffenen Suiten (round7, round5, home, smoke, bugs-k, faq-accordion) noch einmal: 1578 bestanden, 0 fehlgeschlagen.

Nach deinen Antworten auf Runde 7 und der Gärkorb-Ergänzung lief alles noch einmal: `npm run build` ohne Fehler und ohne „does not fit“, `npm run check` 0/0/0, `npm run test:content` bestanden. Die volle Playwright-Suite: 2605 bestanden, 0 fehlgeschlagen. Die BR-01-Vergleichsbilder (erster Bildschirm, Arbeitsplan, PDF) sind neu aufgenommen, weil jetzt Landbrot vorausgewählt ist und die Gärkorb-Zeile anders lautet. Ich habe sie vorher angesehen.

## Runde 6 (Blöcke 28 bis 40)

Stand: 2026-12-18. Ein Commit pro Block auf `build/overnight`, nichts deployt, nichts gepusht. Screenshots in `.shots/final/` (nicht im Repo), jeweils bei 1512 und 390 px Breite. Nach jedem Block liefen Build und die betroffenen Playwright-Suiten, nach den Blöcken 29, 33, 34, 35, 36, 37, 38 und 40 die ganze Suite (Ergebnis des letzten Laufs unten unter „Prüfungen“).

### Dringender Fix: verschwundene Rezepte

**Ursache.** Ob ein Rezept auf der Seite erscheint, hängt am Feld `published`. Bis Runde 5 standen BR-03, BR-04, BR-06 und BR-07 auf `published: false`. Sie waren nur sichtbar, weil der Build unveröffentlichte Rezepte standardmäßig mitgebaut hat (mit Etikett „entwurf“), solange `PH4_ONLY_PUBLISHED` nicht gesetzt war. Mit `PH4_ONLY_PUBLISHED=1` wären sie verschwunden. Das Feld `draft` hat dabei keine Rolle gespielt, es wirkt sich nirgends auf die Seite aus. In Block 29 habe ich die Logik umgedreht, damit BR-08 verschwindet: Unveröffentlichte Rezepte fehlen jetzt immer. Ein Prozess, der die neue Regel schon kannte, aber noch die alten `published: false`-Werte im Speicher hatte, blendete deshalb BR-03, 04, 06 und 07 aus. Das passt zu deinem Dev-Server, der seit dem 17.12. läuft (`npm run dev`, Port 4321). Ich kann ihn aus der Sandbox weder sehen noch neu starten. Bitte einmal beenden und `npm run dev` neu starten.

**Jetzt.** BR-01 bis BR-07 stehen auf `published: true` und haben kein `draft`-Feld mehr. Nur BR-08 steht auf `published: false`. Der alte Schalter `PH4_ONLY_PUBLISHED` ist weg. Mit `PH4_SHOW_UNPUBLISHED=1` lässt sich BR-08 zur Vorschau einblenden. Ein neuer Test (`tests/published.spec.ts`, „BR-01 to BR-07 are online, BR-08 is not“) prüft im Build: genau diese sieben Rezeptseiten, Startseite und Navigation verlinken alle sieben, BR-08 fehlt überall.

**Erreichbare Rezept-URLs im Build** (`npm run build`, `dist/rezepte/`):

- `/rezepte/br-01-weizenbrot/`
- `/rezepte/br-02-vollkornbrot/`
- `/rezepte/br-03-roggenmischbrot/`
- `/rezepte/br-04-saatenbrot/`
- `/rezepte/br-05-sauerteig-toast/`
- `/rezepte/br-06-focaccia/`
- `/rezepte/br-07-ciabatta/`

### Was sich geändert hat, pro Block

28. **Kleinkram.** 550 S-Fit steht jetzt unter Heimatsmühle, die Marke „S-Fit“ ist weg. FAQ „Wie wird das Brot fluffiger?“ sagt „findest du weiter oben“. Merkhilfe bleibt bei „bald backen“. `b34-flours-open-1512.jpg`, `-390.jpg` (Heimatsmühle mit 550 S-Fit)
29. **Entwürfe und Baguette.** BR-01 bis BR-07 ohne `draft`, nirgends mehr „entwurf“ (Karten, Navigation, Rezeptseiten). BR-08 Baguette ist nicht veröffentlicht: keine Seite, nicht in der Navigation, nicht auf der Startseite, nicht in der Übersicht, kein PDF, nicht in der Sitemap. Die Datei bleibt im Repo. Einzige Erwähnung: deine Mehltabelle nennt bei T65 „Baguette“ als Verwendung. `b29-nav-1512.jpg`, `b29-nav-390.jpg`, `b29-home-rezepte-1512.jpg`, `-390.jpg`
30. **Navigation.** „pH4“ führt zur Startseite und wird beim Überfahren blau (Akzentfarbe). Der Link „Start“ ist weg, „Starter“ steht zuerst. Hinweis: Das Kamera-Icon hatte im Code bisher **keinen** blauen Hover, es blieb schwarz. Ich habe beiden denselben Akzent-Hover gegeben, damit sie gleich aussehen. `b30-wordmark-hover-1512.jpg` (Hover gibt es nur mit Maus), `b29-nav-390.jpg`
31. **Logo-Haptik (Testseite `/test/logo/`, nichts übernommen).** A wie jetzt, B weicher Schatten, C leichte Prägung (helle Kante oben links, dunkle unten rechts), D Papierkante (schmaler papierheller Rand plus kleiner Schatten). Alles dezent, kein 3D-Block. Vorschläge für weitere Stellen, auf der Seite mit Variante B gezeigt: (1) „pH4“ in der Navigationspille, (2) die großen Abschnittsüberschriften wie „Was ich gelernt habe“, (3) der schwarze Kopfbalken der Stückliste. `b31-test-logo-1512.jpg`, `b31-test-logo-390.jpg`
32. **Startseite, Starter.** Die Zeile „1:1:1 · am tag vor dem backen, sonst alle 5–7 tage“ ist weg. Der Satz lautet „Da sich hier alles um Sauerteig dreht, brauchen wir zuerst einen *aktiven* Starter.“, „aktiven“ kursiv (der echte Kursivschnitt der Grundschrift, fett wäre nur künstlich verstärkt). `b32-home-starter-1512.jpg`, `-390.jpg`
33. **Zeitangaben.** Die Rezeptkarten auf der Startseite zeigen nur noch Code und Namen. Die Gesamtzeiten auf den Rezeptseiten waren schon grob gerundet („ca. 24 h“, nirgends eine Spanne wie „23–25 h“). Sie passen zum Beispielzeitplan, gerechnet vom Füttern am Morgen bis der Laib aus dem Ofen kommt, und bleiben so. Der empfohlene Plan trägt im Umschalter die zweite Zeile „empfohlen“ und ist beim Öffnen gewählt: BR-01 bis BR-04 „Über Nacht“, BR-05 „An einem Tag“. Die andere Option bleibt wählbar. **Focaccia und Ciabatta unverändert:** beide öffnen mit „Über Nacht“ (erster Plan), ohne Markierung. Gesamtzeiten Focaccia ca. 24 h (über Nacht) / ca. 10 h (an einem Tag), Ciabatta ca. 27 h / ca. 10 h. `b33-home-rezepte-1512.jpg`, `-390.jpg`, `b33-br-05-plan-1512.jpg`, `-390.jpg`, `b33-br-01-hero-1512.jpg`, `-390.jpg`
34. **„Welches Mehl ergibt welches Brot?“ und „Mehle“.** Beide sind eigene Sections mit einer großen Überschrift wie „Was ich gelernt habe“ und klappen wie die FAQ auf (zu beim Laden, „+“ dreht sich). Der Link von den Rezeptseiten öffnet die Übersicht. Der schwarze Titelbalken über den Tabellen ist weg, weil sein Titel jetzt die Überschrift ist. Zeilen, Spalten und Linien sind unverändert. „Basis“ ist aus der Übersicht entfernt: Die Spalte heißt „geschmack“ (wie schon das Label auf dem Handy), bei der ersten Variante bleibt die Zelle leer. „noch nicht gebacken“ tragen nur noch Pain de Campagne, Hell · Weizen + Dinkel, Hell · Weizen und alle Toast-Varianten (T55). Das steht jetzt in den Daten und gilt deshalb auch auf den Rezeptseiten. Das Bild-Icon mit Krumenfoto ist eingebaut (Mechanismus wie beim Kamera-Icon), erscheint aber erst, wenn eine Variante ein `crumbPhoto` hat. Vorschau mit Beispielfoto auf `/test/crumb-photo/`. `b34-overview-closed-*.jpg`, `b34-overview-open-*.jpg`, `b34-flours-closed-*.jpg`, `b34-flours-open-*.jpg`, `b34-crumb-icon-hover-1512.jpg`, `-390.jpg`
35. **Mehle vereinfacht.** Ein Eintrag für die hellen Mehle: Vollkornbrot Hell „Weizenmehl T65, T55 oder 550 S-Fit“ (vorher zwei Zeilen T65 + T55), Dunkel „Weizenmehl 1050“. Roggenmischbrot (Mischbrot) „Weizenmehl T65, T55 oder 550 S-Fit“. Toast „Weizenmehl 550 S-Fit, T55 oder T65“ (Kochstück und Teig). Die geänderten Mehl- und Flüssigkeitsmengen tragen in der Stückliste „TODO(valentin): menge“. `b35-br-02-hell-stueckliste-*.jpg`, `b35-br-03-stueckliste-*.jpg`, `b35-br-05-stueckliste-*.jpg`
36. **Variantenhinweise.** Jede Variante hat eine Hinweiszeile, auch die erste. Ohne eigenen Hinweis steht „TODO(valentin): hinweis zu dieser variante“ (BR-01 Pain de Campagne, BR-02 Dunkel · Weizen + Dinkel, BR-05 Hell). Die vorhandenen Texte sind unverändert. `b36-br-01-hinweis-*.jpg`, `b36-br-05-hinweis-*.jpg`
37. **Mengenauswahl.** Im Kopf der Stückliste (Seite, Handy-Sheet, PDF) steht bei den Laib-Broten BR-01 bis BR-04: 0,5× „kleiner laib“, 1× „1 laib“, 1,5× „großer laib“, 2× „2 laibe“ (klein geschrieben wie das bisherige „1 laib“). Die Knöpfe darunter bleiben „0,5× / 1× / 1,5× / 2×“. **Unverändert:** Toast „1 toastbrot“, sonst „0,5× menge“, „1,5× menge“, „2× menge“. Focaccia „1 blech“, sonst „N× menge“. Ciabatta „4 ciabatta“, sonst „N× menge“. `b37-br-01-grosser-laib-*.jpg`, `b37-br-05-faktor-*.jpg`
38. **Link „welches mehl ergibt welches brot?“** Auf BR-01, 02, 03 und 05 steht er jetzt gleich: eigene Zeile, links, direkt unter den Umschaltern (wie beim Vollkornbrot). Damit Stückliste und Arbeitsplan bei 1280×800 trotz der neuen Zeilen noch im ersten Bildschirm beginnen, sind die Abstände unter den Umschaltern etwas enger. `b38-br-01-weizenbrot-link-*.jpg`, `b38-br-02-vollkornbrot-link-*.jpg`, `b38-br-03-roggenmischbrot-link-*.jpg`, `b38-br-05-sauerteig-toast-link-*.jpg`
39. **Starter-Seite.** Merkhilfe „1:5:5“ ohne „(abends)“. Das Schriftfeld war kaputt, weil das Raster mit Feldpaaren rechnet: Unter „objekt STARTER“ gab es nur „blatt“, daneben eine leere Zelle mit einem Trennstrich ins Leere. Ein einzelnes letztes Feld geht jetzt über die ganze Breite. Bildunterschrift am Glas im Wortlaut „So sieht mein aktiver Starter vor dem Backen aus (hier als Weizenvollkorn-Starter).“ Die Bildleiste setzt alle Unterschriften klein, darum steht sie auf der Seite in Kleinbuchstaben. Vorher/nachher: `b39-schriftfeld-vorher-1512.jpg`, `b39-schriftfeld-nachher-1512.jpg` (auf dem Handy zeigt das Schriftfeld nur „blatt“, `-390.jpg`), außerdem `b39-merkhilfe-*.jpg`, `b39-glas-unterschrift-*.jpg`
40. **Fehler.** Siehe die beiden Abschnitte unten. `b40-br-01-krume-1512.jpg` (auf dem Handy zeigt die Rezeptseite kein Krumenfoto, wie bisher)

### Block 35: bisherige Mengen je Mehl

Die Mengen sind nicht geändert, nur die hellen Mehle zusammengefasst. Bitte bestätigen, vor allem das Wasser.

| Rezept · Variante | Mehl vorher | Mehl jetzt | Wasser / Flüssigkeit |
| --- | --- | --- | --- |
| BR-02 Dunkel · Weizen + Dinkel | 285 g 1050 (oder T65), 160 g Weizenvollkorn, 130 g Dinkelvollkorn | 285 g 1050, Rest gleich | 400 g Wasser |
| BR-02 Dunkel · Weizen | 285 g 1050, 290 g Weizenvollkorn | gleich | 405 g Wasser |
| BR-02 Hell · Weizen + Dinkel | 175 g T65 + 110 g T55, 160 g Weizenvollkorn, 130 g Dinkelvollkorn | 285 g T65, T55 oder 550 S-Fit, Rest gleich | 390 g Wasser (TODO) |
| BR-02 Hell · Weizen | 175 g T65 + 110 g T55, 290 g Weizenvollkorn | 285 g T65, T55 oder 550 S-Fit, Rest gleich | 395 g Wasser (TODO) |
| BR-03 Mischbrot | 460 g 550 S-Fit (Hinweis: oder 230 g T65 + 230 g T55), 115 g Roggenvollkorn | 460 g T65, T55 oder 550 S-Fit | 390 g Wasser (TODO) |
| BR-03 Bauernbrot | 460 g 1050, 115 g Roggenvollkorn | gleich | 400 g Wasser |
| BR-05 Hell | 25 g T55 (Kochstück), 415 g T55 | 25 g + 415 g 550 S-Fit, T55 oder T65 | 125 g Haferdrink im Kochstück, 125 g im Teig (TODO) |
| BR-05 Dinkelvollkorn | 25 g T55 (Kochstück), 265 g T55, 150 g Dinkelvollkorn | 25 g + 265 g 550 S-Fit, T55 oder T65 | 125 g + 140 g Haferdrink (TODO) |
| BR-05 Weizenvollkorn | 25 g T55 (Kochstück), 265 g T55, 150 g Weizenvollkorn | 25 g + 265 g 550 S-Fit, T55 oder T65 | 125 g + 140 g Haferdrink (TODO) |

In deinen Varianten-Hinweisen steht schon: BR-02 Hell „Statt T65 und T55 gehen auch 285 g Weizenmehl 550 S-Fit, gleiche Wassermenge“, BR-01 Weißbrot „5 g mehr Wasser … weil das 550 S-Fit etwas mehr Ballaststoffe hat“. Die Hinweistexte habe ich nicht geändert (Block 36).

### Block 40: Mühlen-Video

**Ursache.** Die Videodateien gibt es nicht. Das Popup sucht beim Build nach drei Dateien und zeigt ohne sie „video folgt“. Der Ordner `public/media/` existiert gar nicht. In der Sandbox gibt es kein ffmpeg, deshalb konnte ich sie in Runde 5 nicht erzeugen. Die Befehle stehen seitdem in `progress.md`. Fehlende Dateien, die nur du lokal mit ffmpeg erzeugen kannst (Quelle `incoming/ScreenRecording_09-27-2026 19-31-08_1.mov`):

- `public/media/muehle-windotter.mp4`
- `public/media/muehle-windotter.webm`
- `public/media/muehle-windotter-poster.jpg`

```sh
mkdir -p public/media
IN="incoming/ScreenRecording_09-27-2026 19-31-08_1.mov"
BOOM="scale=336:-2,fps=30,split[a][b];[b]reverse[r];[a][r]concat=n=2:v=1"
ffmpeg -i "$IN" -an -filter_complex "$BOOM" -c:v libx264 -profile:v high -crf 27 -pix_fmt yuv420p -movflags +faststart public/media/muehle-windotter.mp4
ffmpeg -i "$IN" -an -filter_complex "$BOOM" -c:v libvpx-vp9 -b:v 0 -crf 38 -row-mt 1 public/media/muehle-windotter.webm
ffmpeg -i "$IN" -frames:v 1 -vf "scale=336:-2" -y public/media/muehle-windotter-poster.jpg
npm run build
```

Danach die drei Dateien committen. Zusätzlich geändert: Das Popup bietet jetzt zuerst MP4 (H.264) an, dann WebM. Safari nimmt die erste Quelle, die es abspielen zu können glaubt, und ältere iPhones scheitern an VP9.

### Block 40: Krumenfoto Weizenbrot

Neu aus `IMG_1226` geschnitten, nur 2 % Rand je Seite. Scheibe und angeschnittener Laib sind ganz zu sehen, im Hochformat 1200×1600. Ein Hochformat-Rahmen hätte die mitlaufende Seitenspalte höher als den Bildschirm gemacht, „Was ich gelernt habe“ wäre beim Scrollen nicht mehr erreichbar gewesen. Darum bleibt der Rahmen 4:3, und das Foto sitzt ganz darin, mit Papier links und rechts. Der Look (`tools/photo_look.py`) fehlt weiterhin, der Befehl in `progress.md` gilt unverändert, der neue Ausschnitt liegt in `.shots/media/crops/weizenbrot-krume.jpg`.

### Fragen an dich (Runde 6)

1. **Toast „Hell“:** Nach deiner Regel („alle Varianten mit T65 oder T55“) ist auch der Hell-Toast als „noch nicht gebacken“ markiert, obwohl er bisher als dein gebackenes Grundrezept galt. So lassen oder bei Hell entfernen?
2. **Block 35:** Passen die Mengen in der Tabelle oben für alle drei hellen Mehle gleich, vor allem das Wasser? Bis dahin steht „TODO(valentin): menge“ an den Zeilen.
3. **Block 30:** Das Kamera-Icon hatte keinen blauen Hover. Ist der neue Akzent-Hover an „pH4“ und am Kamera-Icon das, was du meintest?
4. **Block 37:** Sollen auch die Faktor-Knöpfe („0,5×“ usw.) die Namen tragen, oder nur der Kopf der Stückliste?
5. **Block 39:** Die Bildunterschrift erscheint klein geschrieben wie alle Bildunterschriften. Soll sie ausnahmsweise mit Großbuchstaben stehen?
6. **Block 31:** Welche Logo-Variante (B, C, D oder keine), und an welchen der drei weiteren Stellen?

### Prüfungen

Letzter Stand nach Block 40: `npm run build` ohne Fehler und ohne „does not fit“, `npm run check` 0 Fehler, 0 Warnungen, 0 Hinweise, `npm run test:content` 4 von 4 bestanden (der Fall „veröffentlicht ohne Fotos“ ist entfallen, weil veröffentlichte Rezepte jetzt „foto folgt“ zeigen dürfen), volle Playwright-Suite 2491 bestanden, 0 fehlgeschlagen. Der Build enthält genau die sieben Rezeptseiten BR-01 bis BR-07.

## Runde 5 (Blöcke 1 bis 27)

Stand: 2026-12-18. Ein Commit pro Block auf `build/overnight`, nichts deployt, nichts gepusht. Alle Screenshots liegen in `.shots/final/` (nicht im Repo), jeweils bei 1512 und 390 px Breite. Nach jedem Block liefen `npm run check`, `npm run build` und die Playwright-Tests; der letzte volle Lauf (nach Block 25) ergab 2397 bestandene Tests, danach liefen für Block 26 und 27 die betroffenen Suiten.

### Was sich geändert hat, pro Block

1. **Startseite, Einleitung**: deine Texte wörtlich, Randnotiz an der Wortmarke. `b1-home-1512.jpg`, `b1-home-390.jpg`
2. **Starter-Seite**: deine Abschnittstexte wörtlich, kein Text neben dem Glas, Fütterung mit Lagerung, Merkhilfe als Tabelle. `b2-starter-1512.jpg`, `b2-starter-390.jpg`
3. **Rezepte**: Mengen und Pläne aus deinen Dateien, Mehl-Umschalter mit Namen und Mehlen darunter. `b3-br-01-weizenbrot-*.jpg`, `b3-br-02-vollkornbrot-*.jpg`, `b3-br-05-sauerteig-toast-*.jpg`
4. **Mehl-Übersicht** „Welches Mehl ergibt welches Brot?“ auf der Startseite unter den Rezepten. `b4-mehl-uebersicht-1512.jpg`, `-390.jpg`
5. **FAQ** nach Themen, Markierungen an den Fragen. `b5-faq-mehl-1512.jpg`, `-390.jpg` (zeigt noch den alten Stand mit der Mehltabelle in der FAQ, siehe Block 22)
6. **Medien**: Krume BR-02, Mühlenname mit Video-Popup (zeigt „video folgt“, bis du die ffmpeg-Befehle aus `progress.md` laufen lässt). `b6-br-02-krume-*.jpg`, `b6-muehle-popup-*.jpg`
7. **Wortmarke** mit feiner Abnutzung, Varianten auf `/test/texture/`. `b7-home-*.jpg`, `b7-test-texture-*.jpg`
8. **Reste**: PDF-Zeilen nie am Komma abgeschnitten, Einschnitttiefe wieder auf den Blättern. Keine sichtbare Änderung auf der Seite.
9. **Startseite, Aufbau**: Einleitung, „Erst der Starter“ mit Glas, Rezepte, Mehl-Übersicht, FAQ, „Über pH4“. `b9-home-*.jpg`, `b9-home-starter-*.jpg`, `b9-starterseite-glas-1512.jpg`
10. **FAQ nur noch auf der Startseite**: Rezeptseiten haben keine FAQ mehr, dafür den Kasten „? Was ich gelernt habe →“. `b10-recipe-aside-1512.png`, `b10-recipe-lessons-390.png`, `b10-recipe-end-1512.png`, `b10-recipe-end-390.png`
11. **Untertitel** der acht Rezepte, wörtlich, auch als Beschreibung für Suchmaschinen. `b11-br-08-baguette-*.png`, `b11-br-03-roggenmischbrot-*.png`
12. **Meta-Beschreibungen** für Startseite und Starter. Keine sichtbare Änderung.
13. **„ST-00 →“** in der Starter-Zeile jeder Stückliste, verlinkt auf die Starter-Seite. `b13-partslist-1512.png`, `b13-partssheet-390.png`
14. **Saatenbrot**: eigener Schritt für die Saatenkruste, „1 Handvoll Leinsamen für die Kruste“ wird nicht skaliert. `b14-saatenbrot-1512.png`, `b14-seedstep-390.png`, `b14-partssheet-390.png`
15. **PDF**: kurze Zeilen, nichts abgeschnitten, „bemehlen“ wieder in jeder Backzeile. `b15-pdf-section-1512.png`, `-390.png`, `b15-sheet-br04-nacht-2x.png`
16. **Variantennamen**: Pain de Campagne, Weißbrot, Landbrot; Hell, Dunkel; Mischbrot, Bauernbrot. Überall, auch im PDF. `b16-toggles-br01-*.png`, `b16-toggles-br02-*.png`, `b16-overview-*.png`, `b16-sheet-br02.png`
17. **Starterzeiten** einheitlich 1:1:1 3–6 h, 1:3:3 8–12 h, 1:5:5 10–16 h, dazu einmal in der FAQ und einmal in der Merkhilfe „im Sommer schneller, im Winter langsamer“. `b17-merkhilfe-*.png`, `b17-jar-*.png`
18. **FAQ**: „oder schreib mir“ ist weg, Klopftest als neuer FAQ-Eintrag, Klebeband stand schon in der Stockgare-Antwort; beide Randnotizen sind aus den Rezepten raus. `b18-faq-klopftest-*.png`, `b18-faq-klebeband-*.png`
19. **Randnotizen in den Rezepten** genau nach deiner Liste. `b19-notes-br-01-weizenbrot-*.png`, `b19-notes-br-02-vollkornbrot-*.png`, `b19-notes-br-06-focaccia-*.png`, `b19-notes-br-07-ciabatta-*.png`, `b19-sheet-br04-tip.png`
20. **Rechtliches**: kein Impressum mehr, kurze Datenschutzseite im Footer. `b20-datenschutz-*.png`, `b20-footer-390.png`
21. **Einleitung** auf der Startseite in deinem Wortlaut. `b21-intro-1512.png`, `b21-intro-390.png`
22. **Mehle als eigene Section** direkt über der FAQ, Überschrift „Mehle“, gruppiert nach Marke: Molen de Windotter, Heimatsmühle, S-Fit, Luna e Terra (Demeter). Das Mühlenvideo hängt einmal am Markennamen Windotter. Der FAQ-Eintrag „Welche Mehle verwende ich?“ ist weg, weil seine ganze Antwort die Tabelle war. Zeilen mit „wie oben“ wiederholen jetzt den gemeinten Text. `b22-flours-top-1512.png`, `b22-flours-top-390.png`, `b22-flours-1512.png`, `b22-flours-390.png`
23. **Lesbare Tabellen** (Mehle und „Welches Mehl ergibt welches Brot?“): dünne Linien zwischen den Zeilen, mehr Abstand, 17 px Text, kleine graue Spaltenköpfe. Auf dem Handy ist jede Zeile ein eigener Block, Name oben, darunter jeder Wert mit kleinem Label darüber, keine gequetschte Tabelle. `b23-flours-1512.png`, `b23-flours-390.png`, `b23-overview-1512.png`, `b23-overview-390.png`
24. **FAQ-Herkunft**: Liste unten, nichts gelöscht.
25. **Pfeile der Randnotizen**: Jeder Pfeil zeigt jetzt auf die Mitte des gemeinten Textes. Steht die Notiz unter dem Text, kommt der Pfeil oben aus der Notiz und endet knapp unter der Mitte des Arbeitsschritts. Steht sie daneben, zeigt er von rechts auf die halbe Höhe des Absatzes. Position, Länge und Neigung variieren leicht von Schritt zu Schritt. Ein Test prüft auf allen Seiten, dass keine Notiz und kein Pfeil Text oder eine andere Notiz berührt. Die Glas-Notiz „im winter eher 4–6 h“ sitzt rechts neben „verdoppelt, jetzt backen“ (auf dem Handy darunter, weil daneben kein Platz ist). Focaccia hat zwei Notizen an einem Schritt, die stehen jetzt nebeneinander. Die Mehl-Notiz auf der Starter-Seite zeigte bisher auf das Wort „Roggenanteil“; das steht bei 1512 am Zeilenende, darum zeigt sie jetzt auf die Mitte des Absatzes. Die Notiz am Laib zeigt weiter auf die Kante des Laibs (eine Zeichnung, kein Text). Ein Screenshot pro Notiz, Dateiname `b25-<seite>-<nr>-<breite>.png`:
    - Startseite: `b25-home-0-1512.png` und `b25-home-1-390.png` (Wortmarke), `b25-home-2-1512.png` und `b25-home-2-390.png` (Laib)
    - Starter: `b25-starter-0-1512.png` und `b25-starter-1-390.png` (Glas), `b25-starter-2-1512.png` und `b25-starter-3-390.png` (Temperatur und Zeit), `b25-starter-4-1512.png` und `b25-starter-5-390.png` (Welches Mehl)
    - Rezepte: `b25-br-01-weizenbrot-0…2`, `b25-br-02-vollkornbrot-0…3`, `b25-br-03-roggenmischbrot-0…3`, `b25-br-04-saatenbrot-0…3`, `b25-br-05-sauerteig-toast-0…1`, `b25-br-06-focaccia-0…2`, `b25-br-07-ciabatta-0…3`, `b25-br-08-baguette-0…2`, jeweils `-1512.png` und `-390.png`
26. **Merkhilfe**: Zeiten nur noch rechts. Die erste Zeile heißt jetzt „bald backen“ statt „in 3–6 h backen“ (Frage unten). `b26-merkhilfe-1512.png`, `b26-merkhilfe-390.png`
27. **Über pH4**: nicht angefasst.

### Block 17: andere Starterzeiten, die noch auf der Seite stehen

Gesucht auf allen gebauten Seiten. Bewusst stehen gelassen:

- Starter-Seite, Glas-Notiz „im winter eher 4–6 h“ (deine Notiz, eine andere Bedingung).
- Starter-Seite, Randnotiz „Bei 26–28 °C erreicht der Starter oft schon nach 2–3 h seinen Peak.“ (warm, eine andere Bedingung).
- Die Zeiten „ab dem Starter gerechnet …“ in den Rezepten sind Stockgare-Zeiten, keine Starterzeiten.
- Die Gesamtdauer der Rezepte („ca. 24 h“ usw.) ist unverändert.

Die Merkhilfe-Zeile „in 3–6 h backen“ aus der Liste von Block 17 ist mit Block 26 weg.

### Block 24: FAQ-Einträge, die nicht aus deinen Antworten stammen

Alle übrigen Einträge sind deine Texte aus Runde 4. Diese hier habe ich ergänzt oder aus den Rezeptseiten übernommen (Block 10), keiner ist gelöscht:

| Thema | Frage | Herkunft |
| --- | --- | --- |
| Teig & Gare | Die Stockgare lief 12–16 Stunden. | aus BR-04, von mir formuliert |
| Teig & Gare | Wohin mit den Saaten? | aus BR-04, von mir formuliert |
| Teig & Gare | Geht es beim Toast auch ohne Kochstück? | aus BR-05, Antwort ist dein Tipp wörtlich, die Frage ist von mir |
| Teig & Gare | Wann wird der Toast gebacken, damit er mild bleibt? | aus BR-05, von mir formuliert |
| Backen & Aufbewahren | Woran erkenne ich, dass das Brot fertig ist? | neu in Block 18, aus deiner Klopftest-Randnotiz von mir geschrieben |
| Backen & Aufbewahren | Der Laib reißt seitlich auf statt nach oben. | aus BR-01, von mir formuliert |
| Backen & Aufbewahren | Der Teig lässt sich warm schlecht einschneiden. | aus BR-01, von mir formuliert |
| Backen & Aufbewahren | Die Kruste am Ausbund wird fast schwarz. | aus BR-03, von mir umformuliert |
| Backen & Aufbewahren | Der Toast geht in der Form nicht bis zum Deckel auf. | aus BR-05, Antwort laut Kommentar dein Text, die Frage ist von mir |
| Mehl | Der Teig riss beim Dehnen und war zu flüssig. | aus BR-06, von mir formuliert |

In `src/content/faq/general.md` steht über jedem dieser Einträge ein Kommentar mit der Herkunft.

### Fragen aus Runde 5

- Block 22: Deine Antwort „Wie wird das Brot fluffiger?“ endet mit „Welche Mehle ich benutze, findest du weiter unten.“ Die Mehle stehen jetzt direkt über der FAQ, also wäre „weiter oben“ richtig. Ich habe deinen Text nicht geändert.
- Block 26: Passt „bald backen“ für die erste Merkhilfe-Zeile? Andere Möglichkeiten wären „vormittags backen“ oder „gleich backen“.
- Block 19: Soll BR-05 die Notiz „form gut mit butter einfetten“ trotzdem bekommen? Der Schritt sagt schon „in die gefettete Form legen“.
- Block 20: Die E-Mail-Adresse auf der Datenschutzseite fehlt noch (TODO). Lass den Text vor dem Veröffentlichen prüfen, das ist keine Rechtsberatung.
- Block 6: Das Mühlenvideo und der Foto-Look brauchen einmal deine Befehle aus `progress.md` (hier gibt es kein ffmpeg).

## 1. Kurzfassung

Die Seite steht komplett: Startseite, drei Rezeptseiten (BR-01, BR-02, BR-05), Starter-Seite, 404, Impressum, Datenschutz, Rezept-PDFs, Favicons und OG-Bilder, dazu ein manueller GitHub-Pages-Workflow. Design, Bewegung (Morph-Navigation, Starter-Glas, Laib mit Ofentrieb, Reveal, blauer Seitenwechsel) und Barrierefreiheit sind nach SPEC umgesetzt und per Playwright getestet. Die Qualitätsschleife hat 64 Funde ergeben, 48 sind behoben, 12 brauchen dich. Es fehlen vor allem deine eigenen Texte: Einleitung, Untertitel, FAQ, PDF-Zeilen, Mengen und Schritte für BR-02 und BR-05, Impressum und Datenschutz (siehe Abschnitt 6). Heute zu tun: (1) die 25 Fragen in Abschnitt 5 beantworten, vor allem Starter-Zeit, Dauer BR-01, Ofentemperatur und PDF je Plan; (2) einmal in `npm run dev` einen PDF-Link öffnen, weil ich das hier nicht testen konnte; (3) Lighthouse selbst laufen lassen; (4) echte GitHub-URL und Impressumsdaten eintragen, bevor du veröffentlichst.

## 2. Was gebaut wurde

- **Startseite `/`**: Wortmarke, Einleitung mit Starter-Button, gepunkteter Laib mit Ofentrieb, Bemaßungslinie und Randnotiz; Starter-Block mit animiertem ASCII-Glas; Rezeptliste mit Foto bei Hover (mobil: Zeile in der Mitte klappt auf); "Was ich gelernt habe".
- **Rezeptseiten `/rezepte/<slug>/`**: Hero mit Foto und Schriftfeld, Stückliste mit Umschalter für Mehl, Plan und "andere menge" (0,5× bis 2×), Arbeitsplan, Zeitplan-Balken (horizontal und vertikal, Beispiel-Uhrzeiten), FAQ, PDF-Block. Mobil: schwarze Stücklisten-Leiste unten mit Sheet.
- **Starter `/starter/`**: Glas, Fütterungsrhythmus, Fütterung, Entwurfstexte (alle mit "Entwurf:" markiert). Es gab kein Mockup; die Seite ist aus der Rezeptseiten-Familie zusammengesetzt.
- **Navigation**: Morph-Pille oben mittig (reines TypeScript, kein React), Focus-Trap, Esc, Hide-on-Scroll, Fallback ohne JavaScript.
- **Seitenwechsel**: blaue Wipe-Blende über Astro View Transitions; bei reduzierter Bewegung sofort.
- **PDF**: pro Rezept ein A4-Blatt unter `/pdf/<slug>.pdf` (ca. 200 kb), beim Build per Chromium erzeugt, mit Vorschaubild auf der Rezeptseite. In `npm run dev` rendert ein Dev-Plugin (`scripts/dev-pdf.mjs`) PDF und Vorschau bei Bedarf.
- **Favicons und OG**: `favicon.svg`/`.ico`, Apple-Touch-Icon, 512er-Icon; ein OG-Bild pro Rezept, eines für den Starter, eines als Standard. Alles beim Build gerendert.
- **404, Impressum, Datenschutz**: 404 nach Mockup (Variante b), Rechtstexte nur als Gliederung mit TODO-Zeilen.
- **Deploy**: `.github/workflows/deploy.yml`, nur manuell (`workflow_dispatch`), siehe Abschnitt 10.
- **Tests**: Playwright für Desktop 1512/1280, Mobil 390, Querformat 844×390 und reduzierte Bewegung; axe-Suite für alle Seiten.

## 3. Qualitätsschleife

Runden: a (Erstbesucher), b (Daumen mobil), c (BR-01 wirklich backen), d (Design gegen SPEC/Mockups), e (Kaputtes), dann a2 und b2 als Wiederholung. b2 fand 0 high und 2 medium, damit war das Abbruchkriterium erreicht. Acht Fix-Batches, je ein Commit "fix: …".

Zahlen aus `BUGS.md` (64 Funde, B-001 bis B-064):

| Status | Anzahl |
|---|---|
| behoben | 48 |
| braucht dich | 12 (B-010, 016, 020, 021, 024, 027, 029, 030, 031, 032, 042, 057) |
| offen (low) | 2 (B-005, B-015) |
| bewusst nicht geändert | 2 (B-004 SPEC gewinnt; B-023 Swipe-zum-Schließen zurückgestellt) |

Wichtigste behobene Funde:
- **B-001, dein Fund "PDF geht nicht"**: Ursache war, dass PDF, Vorschau und Größenangabe erst im Build entstehen; im Dev-Server gab es 404 und `__PDF_SIZE__` im Text. Der gebaute Stand war in Ordnung. Jetzt rendert das Dev-Plugin bei Bedarf, mit Fallback.
- **B-002, dein Fund "Glas mobil zu groß"**: kompaktes, animiertes 12×7-Glas in einer Spalte rechts neben dem Text, wie im Mockup Final-Mobil-Start.
- B-006/B-013: "1 laib" und Gärkorb blieben bei 2× stehen. Jetzt "2× menge" und "bei 1×: <Korb>".
- B-026: Dauer "1–1,5 h" wurde wegen eines YAML-Kommas als "1–1" gelesen. Behoben, das Schema und ein Test lehnen so etwas jetzt ab.
- B-028: im Zeitplan "Über Nacht" stand "einschneiden, ab in den Ofen" 50 min vor dem heißen Topf. Jetzt mit Vorheizen-Notiz wie im Tagesplan.
- B-037/B-038/B-053 bis B-055/B-061/B-064: Handy im Querformat (Randnotiz über dem Laib, Hero zu groß, Foto größer als der Bildschirm, Layouts nur ab 768 px).
- B-049: doppelte id `inhalt` im Impressum (Hauptbereich bekam falschen Namen).
- B-052: Schriftfeld-Werte liefen mobil ineinander ("an einem taca. 12 h").
- B-060: Tippen neben die offene Navigation löste zusätzlich die Seite darunter aus.
- B-017/B-018/B-022/B-025/B-058: Touch-Größen und Querformat bei den Rezepten.

## 4. Abweichungen von SPEC/Mockup

Nur was du sehen würdest:

**Navigation und Startseite**
- Wordmark ist Link zur Startseite; Nav-Panel ist nur eine Liste ohne Foto-Vorschau (dein Feedback 3.1c).
- Hover-Foto in der Rezeptliste ist kleiner als im Mockup (ca. 169×129 px bei 1512), damit es nie Text verdeckt; die Plan-/Dauerzeile blendet dabei aus.
- Mobiler Starter-Kasten: animiertes Mini-Glas in rechter Spalte, "ST-00" in Stencil statt Mono (SPEC).
- Erklärtext der Startseite und Einleitung sind TODO statt Mockup-Text (persönlicher Text).
- Startseite Querformat (Handy): zwei Spalten, kein Mockup dafür.

**Rezeptseite**
- Beschriftung der Stückliste mobil: "Stückliste · n zutaten ↑".
- Kicker-Zeilen reduziert (doppelte Infos entfernt), "krume · <Name>" aus Daten gebaut.
- Notiz "geh nach dem teig, nicht nach der uhr" im Arbeitsplan entfernt, weil sie 300 px darunter als Schlusszeile doppelt stand.
- Mobil: Stückliste als Sheet statt gestapelt; Krume-Foto mobil ausgeblendet (nicht im Mobil-Mockup).
- "Rezept als PDF" sitzt nur noch im PDF-Block nach dem Zeitplan (mit Vorschaubild), nicht mehr im Hero (dein Feedback, Punkt 8).
- BR-01-Fotos getauscht: BR-01 zeigt `rund.jpg`, BR-02 `oval.jpg` (Annahme, Frage 1).
- Auskühlen im Zeitplan: schlichte weiße Füllung, weil SPEC kein Muster definiert.

**Fokus, Farben, Schrift**
- Fokus-Ecken auf Schwarz (Starter-Kasten, Leisten) in Papierfarbe statt Blau, wegen Kontrast (Frage 22).
- Beschriftung der Bemaßungslinie ist Tinte statt Blau (AA-Kontrast, Frage 24).
- Schriftfeld-Labels mobil 9 px; Codes (ST-00, BR-01) in Stencil laut SPEC, nicht Mono wie im Mockup.

**Technik**
- PDF-Vorschau ist ein Screenshot der Druckseite, kein aus dem PDF gerastertes Bild.
- OG-Bilder sind PNG, nicht AVIF/WebP, weil Link-Vorschauen PNG/JPEG brauchen.
- Texturen als AVIF, Laib-Sprite als WebP, mit Fallbacks.

## 5. Fragen an dich

Alle offenen Fragen aus `progress.md` und die Zeilen "needs Valentin" aus `BUGS.md`, dedupliziert.

1. **Fotos** (Rezeptseiten, Liste): `oval.jpg` ist jetzt BR-02, BR-01 zeigt `rund.jpg`. Stimmt das, und hast du ein eigenes Weizenbrot-Foto?
2. **Starter-Entwurfstexte** (`src/content/starter/st-00-starter.md`, alle mit "Entwurf:"): Einleitung, 1:1:1 / 1:2:2, Temperatur, Mehl, Roggen auf Weizen umstellen. Bitte prüfen oder in deinen Worten neu schreiben. "1:2:2 arbeitet langsamer" ist von mir abgeleitet, nicht von dir.
3. **BR-01 "An einem Tag"** (`src/content/recipes/br-01-weizenbrot.md`): kompletter Plan ist Entwurf (Start 07:00, Autolyse 45 min, Stockgare 4–6 h, Ofen 19:15). Bitte prüfen, auch ob mehr Starter nötig ist als beim Übernacht-Plan.
4. **Mobile Leiste**: "Stückliste · n zutaten ↑" (so in SPEC/Mockup) oder "Zutaten · Stückliste"?
5. **Backzeit-Hinweis bei "andere menge"** (`BAKE_TIME_HINTS` in `src/content/site.ts`, z. B. "backzeit grob 15–20 min länger", Zusatz "schätzung"): generische Formulierung von mir. Bestätigen oder ersetzen.
6. **Hover-Foto Startseite**: reicht die kleinere Größe (ca. 169 px)? Mit Zeilen-Padding wären ca. 190 px möglich.
7. **Starter-Zeit (B-010)**: Glas-Zeile sagt "verdoppelt" bei 4–6 h, deine Notizen und BR-01 sagen 3–4 h. Was stimmt für deinen Starter? Die Glas-Zeile in `st-00-starter.md` muss dann passen.
8. **404, Impressum, Datenschutz**: 404-Text stammt aus dem Mockup (Wortlaut bestätigen). Für das Impressum brauche ich Name, Anschrift, Kontakt (§ 5 DDG); bei der Datenschutz-Gliederung Hosting-Anbieter und Aussage zu Cookies/Schriften prüfen.
9. **Domain (4.4)**: eigene Domain? Dann Variable `PH4_SITE` setzen und `PH4_BASE` auf `/`. Standard ist `https://<owner>.github.io/<repo>/`.
10. **Nav und Footer (5.0)**: (a) Pille mobil 52 px hoch für 44-px-Tippflächen? (b) Echte GitHub-URL (`GITHUB_URL` in `src/config.ts`, aktuell `https://github.com/`). (c) "Zum Starter" mobil 40 px (SPEC) oder 44 px?
11. **Menge und Ausbeute**: Bedeutet 2× zwei Laibe oder einen großen? (Betrifft Korb-Zeile und Backzeit-Hinweis.) Und BR-05 (B-016): Ausbeute-Wort "1 laib", "1 kasten" oder "1 toastbrot" (`loaf.yieldLabel`)?
12. **Build ohne `PH4_SITE`**: dann fehlen canonical, og:url und die URL-Zeile im PDF. Für lokale Builds ok, solange du beim Deploy `PH4_SITE` setzt?
13. **Navigation im Daumenbereich (B-020)**: alle Bedienelemente der Nav liegen oben (SPEC §3). Schließen-Knopf mobil nach unten legen?
14. **Aufklappendes Foto mobil (B-021/B-015)**: die Mittelzeile verschiebt beim Scrollen alles darunter um ca. 276 px (CLS ≈ 0,3). So lassen, Platz für das Foto reservieren oder Foto überlagern (SPEC §5.5)?
15. **Mehl- und Plan-Umschalter im Sheet (B-024)**: nur oben auf der Seite. Auch im mobilen Sheet anbieten?
16. **Dauer BR-01 (B-027)**: "ca. 24 h", aber der Beispielplan läuft von Vorabend 21:00 bis Ofen aus 07:30 (34,5 h). Welche Zahl stimmt, oder soll der Zeitplan geändert werden? Und was misst "dauer"?
17. **Ofen BR-01 (B-029)**: Deckel-Phase bei 250 °C oder 230 °C? Woran erkennst du "gar" (Klopfen, Kerntemperatur, Farbe)?
18. **Temperaturen (B-030)**: Wassertemperatur, Teigtemperatur, Raum- und Kühlschranktemperatur, Topfgröße stehen nirgends. In die Schritttexte oder als eigenes Feld (z. B. neben dem Gärkorb)?
19. **Starter-Quelle (B-031)**: BR-01 nimmt den Starter "aus dem Kühlschrank", die Starter-Seite sagt täglich bei Zimmertemperatur. Wie viel füttern, damit 120 g herauskommen?
20. **PDF und Pläne (B-032)**: das PDF zeigt immer "über nacht". Ein PDF pro Plan oder nur der Standardplan? Die `pdf.lines` sind noch leer.
21. **PDF-Block (B-042)**: einziger Abschnitt ohne Überschrift und Linie. Überschrift "Zum Ausdrucken"?
22. **Fokus auf Schwarz (B-040)**: Papier-Ecken statt Blau, bereits als konservative Lösung umgesetzt. OK?
23. **PDF und 2× (B-057)**: PDF ist immer 1×. Hinweis "pdf · 1× menge · 201 kb" ergänzen oder PDF je Menge erzeugen?
24. **Bemaßungslinie (5.2)**: Beschriftung in Tinte lassen, oder blau mit einem dunkleren Blau nur für kleine Schrift?
25. **Starter-Seite (3.4)**: kein Mockup, Aufbau von mir. Rechte Hero-Hälfte auf Desktop ist leer, das Glas sitzt darunter. Passt das, oder soll das Glas in den Hero?

## 6. Offene TODO(valentin)-Texte

Rund 100 Fundstellen in `src/` (Test-Seiten ausgenommen), davon 67 in den acht Rezeptdateien (Tabelle unten), 1 in den allgemeinen FAQ (Stand Runde 3).

**Startseite**
- Einleitungstext: `src/components/HomeIntro.astro`.
- "Was ich gelernt habe": zeigt die allgemeinen Fragen (Entwurf) aus `src/content/faq/general.md`, 4 Stück, aus den Rezepten dorthin verschoben; Rezeptseiten zeigen nur rezeptspezifische Fragen plus Link hierher.
- Texte zu bestätigen (aus Mockup): Randnotiz "das ohr! …", Standard-OG-Text: `src/content/site.ts`.

**Rezept-Entwürfe BR-01 bis BR-08** (B-073, B-074). Alle acht Rezepte sind vollständig angelegt, alle mit `draft: true` (Texte aus deinen Notizen umformuliert, nichts wörtlich kopiert). `published: true` nur bei BR-01, BR-02 und BR-05 (haben Fotos); BR-03, 04, 06, 07 und 08 sind `published: false` und fehlen im Produktions-Build vollständig (Startseite, Navigation, Seite, PDF, OG-Bild, Sitemap). Wie du ein Rezept freischaltest, steht in `README-UEBERGABE.md` ("Rezept veröffentlichen"). Alle Zeiten und Temperaturen der neuen Pläne sind Entwurf: "An einem Tag" ist der Plan "Über Nacht" ohne Kühlschrank (Stockgare bei Raumtemperatur, formen, kurze Stückgare mit Vorheizen, am selben Tag backen), Backwerte stammen vom BR-01-Muster.

| Rezept | veröffentlicht | TODO(valentin) | aus den Notizen | offen (TODO) |
|---|---|---|---|---|
| BR-01 Weizenbrot | ja | 5 | Mengen, Ablauf, 3 FAQ (Schnitt, Krume, Einschneiden); Backen 250/220 °C, Garprobe als Randnotiz (Entwurf) | Untertitel, Maße, Schritttexte, kern 96–98 °C bestätigen |
| BR-02 Vollkornbrot | ja | 3 | 50 % Vollkorn, ca. 72 %, Stockgare früh prüfen (+30–40 %), keine eigene FAQ (nur allgemeine) | Untertitel, Maße, echte Mengen |
| BR-03 Roggenmischbrot | nein | 3 | alle Mengen, Stockgare 0,5–1 h kürzer, 2 FAQ | Untertitel, Maße, Fotos |
| BR-04 Saatenbrot | nein | 4 | 30 g Lein-Quellstück mit 60 g heißem Wasser, 20 g Hanf mit dem Salz, länger backen, 2 FAQ (Variante "groß" entfernt) | Untertitel, Maße, Fotos; Basis (Weizenbrot-Mehle) ist meine Annahme |
| BR-05 Sauerteig-Toast | ja | 11 | alle Mengen, Fenstertest, 3 Stücke, Deckel bei 1,5–2 cm, Kochstück, 2 FAQ | Untertitel, Maße, Formgröße, Dinkel-Variante, Backtemperatur und -zeit, 1 FAQ "ging schief" |
| BR-06 Focaccia | nein | 13 | 75–85 % Hydration, Mehl mit 13 % Eiweiß, FAQ "Teig riss" | alle Mengen, Backwerte, Formgröße, 1 FAQ, Fotos |
| BR-07 Ciabatta | nein | 13 | nur der Name (Notizen enthalten keine Daten) | alle Mengen, Backwerte, Maße, 1 FAQ, Fotos |
| BR-08 Baguette | nein | 15 | nur der Name (Formskizze fehlt) | alle Mengen, Backwerte, Formskizze, Maße, 1 FAQ, Fotos |

Ohne Fotos zeigen Entwürfe einen Rahmen "foto folgt" (Hero, Krume, Listenfoto). Bis zum Start erscheinen alle Rezepte in `npm run dev` und im Build; unveröffentlichte tragen ein kleines Etikett "entwurf". `PH4_ONLY_PUBLISHED=1` blendet sie überall aus (siehe README-UEBERGABE.md).

**Starter** (`src/content/starter/st-00-starter.md`, `src/pages/starter.astro`)
- Untertitel, drei Hinweise zu den Glas-Zeilen, alle Entwurfstexte, konkrete Fütterungsschritte (Platzhalter in `starter.astro`).

**Rezeptfunktionen**
- Backzeit-Hinweise je Faktor: `src/content/site.ts` (3 Zeilen, erscheinen nur direkt hinter der Backzeit im Arbeitsplan, bei 1× nicht).
- Zeitplan "zeitplan folgt" bei leerem Plan: `src/components/ScheduleBar.astro`.
- Schlusszeile "Geh nach dem Teig, nicht nach der Uhr." und 404-Text bestätigen: `src/content/site.ts`.

**Impressum** (`src/pages/impressum.astro`, 4 Zeilen): Anbieter, Kontakt, Verantwortlicher für den Inhalt, Haftung.

**Datenschutz** (`src/pages/datenschutz.astro`, 4 Zeilen): Verantwortlicher, Hosting, Cookies/Tracking/Schriften, Rechte.

**Config**: GitHub-URL `src/config.ts`.

## 7. Usability-Audit: offene Punkte

Aus `docs/usability-audit.md` (13 Punkte, 4 behoben, 9 offen) und offenen BUGS:

1. Pille mobil 36 px innen statt 44 px: Pille auf 52 px erhöhen (Frage 10a).
2. GitHub-Link: Platzhalter-URL, öffnet im selben Tab: echte URL eintragen, evtl. `target="_blank" rel="noopener"`.
3. Home-Zeilenfotos nur bei Hover oder Mittelzeile sichtbar: so gelassen; optional kleine Fotos in allen Zeilen auf Touch.
4. Nach Seitenwechsel liegt der Fokus auf `body`: Fokus auf `main` setzen (Screenreader-Gewinn, kleine Änderung).
5. 404-Button springt nach `/#rezepte`: ok; alternativ Link auf `/`.
6. Mobile Stücklisten-Leiste verdeckt untere 56 px: kein Handlungsbedarf, Seite hat Polster.
7. Sichtbare TODO-Texte: vor Veröffentlichung füllen (Abschnitt 6).
8. "andere menge" überlappt bei 320 px den Faktor-Knopf um 3 px: Rand verkleinern.
9. "Zum Starter" 40 px laut SPEC statt 44 px (Frage 10c); optische Markierung der aktuellen Seite im Nav-Panel nicht gebaut (nur `aria-current`).
10. BUGS B-005: schlägt das Dev-PDF-Rendering fehl, speichert der Redirect die HTML-Druckseite als Download (nur Dev).
11. BUGS B-015/B-021: Layoutsprung beim Aufklappen der Rezeptzeile (Frage 14).

## 8. Leistung und Barrierefreiheit

Aus `docs/performance.md` (390×844, 4× CPU-Drossel, Median aus 3 Läufen):

| Messwert | Start vorher | Start nachher | BR-01 vorher | BR-01 nachher |
|---|---|---|---|---|
| JS (gzip) | 78,1 KB | 10,6 KB | 77,9 KB | 10,5 KB |
| CSS (gzip) | 6,7 KB | 6,8 KB | 8,6 KB | 8,7 KB |
| Schriften | 173,3 KB | 143,4 KB | 198,7 KB | 143,7 KB |
| Bilder | 2458 KB | 647 KB | 1178 KB | 276 KB |
| HTML (gzip) | 9,2 KB | 7,2 KB | 12,5 KB | 10,4 KB |
| Gesamt | 2725 KB | 815 KB | 1476 KB | 449 KB |
| TBT | 0 ms | 0 ms | 0 ms | 18 ms |
| CLS | 0 | 0 | 0 | 0 |

Haupthebel: Navigation ohne React, Texturen als AVIF, latin-ext-Schriften nur bei Bedarf. Netzwerk-Drosselung war nicht möglich, LCP-Werte sind deshalb zu optimistisch; die Bytes sind aussagekräftig.

Barrierefreiheit: axe (WCAG 2.2 AA plus best-practice) meldet 0 Verstöße auf allen Seiten; Kontrast wird für Text auf Textur separat berechnet; ein Fund (Bemaßungsbeschriftung) wurde behoben.

**Lighthouse lief nicht im Sandbox.** Bitte selbst ausführen (Chrome DevTools, Tab Lighthouse, oder `npx lighthouse http://localhost:4321/ --view` gegen `npm run preview`) für Start und eine Rezeptseite; Ziel Barrierefreiheit ≥ 95. Zusätzlich einmal in den DevTools unter Performance den Reveal-Sweep und den Concrete-Crossfade aufzeichnen; ein echter Trace war im Sandbox nicht möglich.

## 9. Lokal starten

```
npm ci
PLAYWRIGHT_BROWSERS_PATH=.playwright-browsers npx playwright install chromium   # einmal, für PDFs, Icons, Tests
npm run dev            # Entwicklung
npm run build          # Astro-Build + PDFs + Icons/OG
npm run check          # astro check
npm run test:visual    # baut und startet Playwright
npm run shoot -- <name>   # Screenshots nach .shots/<name>/
```

**Dev-PDF**: Das Dev-Plugin konnte ich hier nicht ausführen (der Sandbox erlaubt keinen Port). Bitte einmal in `npm run dev` ein Rezept öffnen und den PDF-Link, die Vorschau und den Download prüfen. Im gebauten Stand (`npm run build`, dann `npm run preview`) war alles in Ordnung.

## 10. Deployen

Siehe `README.md`. Kurz: in den Repo-Einstellungen Pages auf "GitHub Actions" stellen, optional `PH4_SITE`/`PH4_BASE` als Variablen setzen, dann Actions, "Deploy to GitHub Pages", Run workflow. Der Workflow läuft nur manuell, entfernt `dist/test/` aus dem Deploy und gibt `robots.txt` mit Sitemap-Verweis aus. Ich habe nichts deployt und nichts nach `main` oder zum Remote gepusht; alles liegt auf `build/overnight` (Tags `phase-0` bis `phase-4`).

## 11. Screenshots

`.shots/final/<viewport>/<seite>.png`, erzeugt mit `npm run shoot -- final`. Viewports: `desktop` (1280), `laptop` (1512×860), `mobile` (390) jeweils auch als `-reduced` (reduzierte Bewegung), dazu `landscape` (844×390). Pro Viewport: Startseite, drei Rezepte, Starter, Impressum, Datenschutz, 404, PDF-Druckseiten und OG-Bilder. `.shots/` ist nicht im Repo (git-ignoriert), du musst die Aufnahmen bei Bedarf selbst neu erzeugen. Stichproben (Laptop und Mobil Startseite) angesehen: Layout wie beschrieben, Platzhalter-TODOs sichtbar.

## 12. Sandbox-Grenzen

- Kein Port-Binding: `astro dev`, `astro preview`, Lighthouse konnten nicht laufen; Tests laden `dist/` über Request-Interception auf einer Fake-Origin.
- Chromium nur mit `--single-process` (macOS-Sandbox); pro Test ein eigener Browser.
- `page.pdf()` scheitert (IO.read); PDFs entstehen über `Page.printToPDF` per CDP.
- Keine Git-Worktrees (`.git/worktrees` schreibgeschützt); Phase-2-Aufgaben liefen nacheinander.
- Der Dev-Server und damit das Dev-PDF-Plugin wurde nie live gestartet.
- Kein DevTools-Performance-Trace und keine Netzwerk-Drosselung.
- Hallmark-Skill war nicht installiert, der Anti-Slop-Durchgang lief per Hand (`docs/anti-slop-pass.md`).

## 13. Übergangs-Varianten

Drei Alternativen zum blauen Wischer, jeweils etwa 0,9 s, reduzierte Bewegung = sofortiger Wechsel. Der blaue Wischer bleibt Standard und unverändert; die Varianten laden nur, wenn sie gewählt sind.

- **Zeichenblatt** (`blatt`): Ein Bogen Millimeterpapier schiebt sich von unten über die Seite, danach werden Raster und Rahmen gezeichnet; beim Aufdecken fährt er nach oben weg. Fühlt sich nach Zeichentisch an, ruhig und dicht; Kosten: zwei Rasterebenen, günstig.
- **Schriftfeld** (`schriftfeld`): Ein Papierblatt schiebt sich hoch, und ein Schriftfeld mit Code und Titel der Zielseite (z. B. BR-01 · WEIZENBROT, Stencil) wird in drei Stufen gestempelt, dann hebt das Blatt ab. Wirkt am meisten nach Plan und zeigt, wohin es geht; Kosten: Text aus der Adresse abgeleitet, keine eigenen Texte.
- **Schalung** (`schalung`): Zwei Betonhälften schließen sich von links und rechts, in der Fuge zeichnet sich kurz eine blaue Passlinie, dann öffnen sie sich wieder. Wirkt am schwersten und handfestesten; Kosten: zwei Flächen, sehr günstig.

Ausprobieren: `npm run dev`, dann `/test/transitions/` öffnen, eine Variante wählen (der Knopf öffnet danach BR-01; mit Zurück siehst du die Gegenrichtung). Alternativ `?transition=blatt`, `schriftfeld`, `schalung` oder `wipe` (zurück zum Standard) an eine beliebige Adresse hängen; gespeichert wird in `localStorage` unter `ph4-transition`. Mehrkosten auf jeder Seite: etwa 2,3 KB roh bzw. 1 KB gzip im Wipe-Chunk; der Variantencode (4,5 KB, 1,8 KB gzip) lädt nur bei gesetztem Schlüssel. Mid-Transition-Bilder: `.shots/transitions/`.

## 14. Backlog

- Ausrüstungsseite: Foto, Erklärung, evtl. Affiliate-Link je Gerät.
- Technik-Anleitungen (Einschneiden, Dehnen und Falten, Formen) mit deinen Fotos/Videos.
- Kurzer Abschnitt zu den Mehlen, die du nutzt, und ihren Unterschieden (Inhalt noch zu besprechen).
- Aus der Qualitätsschleife zurückgestellt: Swipe-nach-unten zum Schließen des Sheets (B-023); `NOTE_SHOTS`-Debug-Overlay in `tests/margin-notes.spec.ts` zeichnet den Zielpunkt mobil um ca. 25 px daneben (nur Debug).

## 15. Einbau der Ideen

Stand 2026-12-19, Zweig `design/ideen`, Start-Tag `sicherung-nach-ideen`. Deine Entscheidungen aus der Ideen-Runde sind fest eingebaut, ohne Schalter und ohne `?idee=`. Ein Commit pro Punkt, nichts gepusht. Bilder liegen unter `.shots/einbau/` (nicht im Repo).

### Die Punkte

| Punkt | Was sich geändert hat | Commit | Bilder |
| --- | --- | --- | --- |
| 01 | Die Zeile geht auf, der Name wandert in den Rezeptkopf (I-02 b) | `8c34b71` | `01/`, `videos/01-zeile-geht-auf-*.webm` (Stand vor Punkt 11) |
| 02 | Equipment als Zeichnungen, neue Frage „Welches Equipment benutze ich?“, Abschnitt „Gärkorb“ (I-05 b) | `ee4689e` | `02/anfang-*.png`, `02/equipment-*.png` |
| 03 | Mehl-Matrix als erste Karte über der Übersicht, drei ruhige Punktgrößen, Ring für „eins von diesen“ (I-06 b) | `dab4241` | `03/vorher-{1512,390}.png`, `03/nachher-{1512,1280,390}.png` |
| 04 | Der Zeitplan zeichnet sich in etwa 3 s, Notizen Buchstabe für Buchstabe (I-09 b) | `cb576e7` | `04/zeitplan-{1512,390}-t*.png` |
| 05 | Hydration und Mehl-Anteile als Felder unter der Stückliste, die alten Balken sind weg (I-10 C) | `39bef3c` | `05/mit-anteilen-{1512,390}.png`, `05/ohne-anteile-1512.png` |
| 06 | Zählwerk in der Stückliste, jede Ziffer behält ihren Platz (I-11 b) | `171f05d` | `06/menge-1x-1512.png`, `06/menge-1-5x-1512.png`, `06/vergleich.png` |
| 07 | Die Stückliste liest mit, Zeile im Balken am Handy, Marken am Laptop (I-12) | `3a40b7d`, Nachbesserung `6a9902d` | `07/liest-mit-{390,1512}.png` |
| 08 | Schnitt und Aufgehen am Arbeitsplan, Teigkugel vorher und nachher statt Gefäß (I-13 b) | `f5c67ac` | `08/aufgehen-br01-{1512,390}.png`, `08/aufgehen-br02-1512.png` |
| 09 | Saatenbrot nennt die hellen Mehle als einen Eintrag | `cb1d616` | `09/stueckliste-br04-1512.png` |
| 10 | Schalter und alle verworfenen Ideen entfernt | `edc847d` | keine |
| 11 | Der Name wandert mit den Zeilenumbrüchen des Kopfes und kommt in einer Bewegung an | `887742c` | `11/vorher-1512-*.png`, `11/nachher-{1512,1280,1024,390}-*.png`, `videos/11-name-wandert-{1512,1280,390}.webm` |
| 11b | Equipment-Zeilen mit Komma statt „·“ | `de15ba7` | `16/equipment-{1512,390}.png` |
| 12 | Die Plan-Notiz hat einen festen Platz, nichts verschiebt sich | `d22593f` | `12/vorher-*.png`, `12/nachher-*.png` |
| 13 | Focaccia und Ciabatta empfehlen „an einem tag“ und starten damit | `30862f5` | `13/empfehlung-br06-*.png`, `13/empfehlung-br07-*.png` |
| 14 | Krumenfoto Landbrot geprüft, keine Änderung nötig (siehe unten) | kein Commit | `14/stand-rezeptseite-{1512,1280}.png`, `14/stand-mehl-uebersicht-{1512,1280,390}.png` |
| 15 | Neue Stufe 0,75× mit deinen Beschriftungen, 150 PDFs statt 120 | `1935398` | `15/menge-0-75-br01-{1512,390}.png`, `15/menge-0-75-br05-1512.png`, `15/pdf-0-75-br01-1512.png` |
| 16 | Maße der Laibe und der Toast-Form, Kastenform als Zeichnung | `4522b8c` | `16/masse-br-01-{1512,390}.png`, `16/masse-br-05-{1512,390}.png`, `16/masse-br-06-{1512,390}.png`, `16/equipment-{1512,390}.png`, `16/pdf-br05-1512.png` |

### Punkt 11, der Name wandert

Es gab zwei Fehler. Das Foto im Rezeptkopf hatte vor dem Laden keine Höhe, deshalb stand der Kopf zuerst 57 px zu hoch und rutschte dann nach. Und der Buchstabe nach dem Trennstrich wurde in der falschen Zeile gemessen („Vollkornb- / rot“ statt „Vollkorn- / brot“). Beides ist behoben. Der Name hat jetzt vom ersten Bild an die Umbrüche des Kopfes, alle Zeilen bewegen sich als ein Block, und das letzte Bild der Bewegung steht genau auf dem Kopf. Geprüft bei 1512, 1280, 1024, 800 und 390. Ein Test misst jetzt, dass jeder Schritt in dieselbe Richtung geht und der Kopf danach nicht mehr wandert.

### Punkt 12, Verschiebungen bei Hover, Tippen und Umschalten

Gemessen wurde jede Schaltfläche und jeder Link auf Startseite (mit FAQ), allen sieben Rezepten, Starter, Datenschutz und 404, bei 1512 und 390. Verglichen wird die Lage aller anderen Elemente vorher und nachher.

- Plan-Notiz vorher: Hover schob den Arbeitsplan bei 1512 und 1280 um 37,7 px (empfohlener Plan) und 18,9 px (anderer Plan) nach unten, bei 1024 um 43,6 px. Am Handy schob das Antippen um 59,7 px und 40,9 px.
- Plan-Notiz jetzt: 0 px überall. Am Laptop steht die Notiz im freien Teil der Überschriftenzeile. Am Handy und in schmalen Zeilen ist ihre Zeile immer reserviert.
- Hover sonst: 0 px auf allen Seiten.
- Umschalter Mehl und Plan: Der Umschalter selbst und alles darüber bleibt stehen. Darunter ändert sich nur die Länge des Inhalts, weil ein anderer Plan andere Schritte hat (zum Beispiel BR-05 Plan 183 px, BR-07 Plan 151 px bei 1512).
- „andere menge“: klappt die Auswahl auf, die Stückliste wird 25 px höher.
- FAQ und die Klappabschnitte der Startseite: klappen auf und schieben den Rest nach unten, das ist gewollt.
- Grenze der Messung: Elemente in zugeklappten Bereichen (Mengen-Knöpfe, Augen-Knopf in der Mehl-Übersicht) wurden nicht einzeln gemessen.

### Punkt 14, Krumenfoto Landbrot

Beide Stellen zeigen schon `weizenbrot-krume-quadrat.jpg`, ganz und ohne Beschnitt. Auf der Rezeptseite steht es quadratisch in voller Spaltenbreite (404 × 404 px bei 1512, 377 × 377 px bei 1280, geprüft von 900 bis 1920 px Breite). In der Mehl-Übersicht ist die Vorschau 164 × 164 px, am Handy 342 × 342 px. Kein Rahmen schneidet etwas ab. Deshalb gibt es keine neue Datei und keinen Zuschnitt. Im Foto selbst liegt das Motiv waagrecht bei 6 bis 84 Prozent und senkrecht bei 10 bis 89 Prozent, also leicht links von der Mitte.

### I-10, Hydration und Anteile bei 1×

Der Starter zählt halb als Weizenvollkorn und halb als Wasser. Anteile stehen nur bei Broten mit Vollkorn, Roggen, Dinkel oder Saaten im Teig.

| Rezept | Variante | Hydration | Anteile |
| --- | --- | --- | --- |
| BR-01 | Pain de Campagne | 67 % | |
| BR-01 | Weißbrot | 68 % | |
| BR-01 | Landbrot | 69 % | |
| BR-02 | Dunkel mit Weizen + Dinkel | 72 % | vollkorn ca. 55 %, davon dinkel ca. 20 % |
| BR-02 | Dunkel mit Weizen | 73 % | vollkorn ca. 55 % |
| BR-02 | Hell mit Weizen + Dinkel | 71 % | vollkorn ca. 55 %, davon dinkel ca. 20 % |
| BR-02 | Hell mit Weizen | 72 % | vollkorn ca. 55 % |
| BR-03 | Mischbrot | 71 % | vollkorn ca. 28 %, davon roggen ca. 18 % |
| BR-03 | Bauernbrot | 72 % | vollkorn ca. 28 %, davon roggen ca. 18 % |
| BR-04 | Saatenbrot | 80 % | vollkorn ca. 25 %, saaten ca. 8 % |
| BR-05 | Buttertoast | 62 % | |
| BR-05 | Dinkelvollkorn | 65 % | vollkorn ca. 42 %, davon dinkel ca. 30 % |
| BR-05 | Weizenvollkorn | 65 % | vollkorn ca. 42 % |
| BR-06 | Focaccia | 80 % | |
| BR-07 | Ciabatta | 82 % | |

Abweichungen zu deinen Angaben:

- Landbrot: gerechnet 69 % (435 g Wasser auf 635 g Mehl sind 68,5 %), in `incoming/rezept-varianten.md` steht 68 %.
- Ciabatta: gerechnet 82 %, in der Rezeptdatei steht als Notiz „80 % Hydration“.
- Baguette (nicht veröffentlicht): gerechnet 71 %, in der Notiz steht „ca. 72 %“.
- Alle anderen Werte stimmen mit deiner Datei überein.

BR-04 vorher und nachher: aus `475 g Weizenmehl T65` wurde `475 g Weizenmehl T65/T55/550 S-Fit`. Menge und Wasser sind unverändert.

### Textentwürfe

Alle Entwürfe tragen auf der Seite die kleine Marke „entwurf“ und im Quelltext `TODO(valentin)`.

- Abschnitt „Gärkorb“ in „Was brauche ich am Anfang?“: „Einen Gärkorb würde ich mir von Anfang an besorgen, weil er für die Gare wirklich wichtig ist. Im Notfall geht am Anfang aber auch eine Schüssel. Was du dabei beachten solltest, steht weiter oben bei der Frage zum zu kleinen Gärkorb.“
- Frage „Welches Equipment benutze ich?“ mit der Antwort: „Das sind die Sachen, mit denen ich backe. Die Knetmaschine hilft und macht es entspannter, vor allem beim Toast, den man länger kneten muss.“
- Zeilen am Equipment: „Gärkorb rund“, „Gärkorb oval“ mit „8 cm hoch“, „Ikea VARDAGEN Topf“ mit „gusseisen, 3 l“, „Le Creuset ovaler Bräter“ mit „gusseisen, 4,7 l“, „Städter Brotbackform mit Deckel“ mit „edelstahl, 12 cm breit, 2,36 l“, „Starterglas“, „Klinge“, „Knetmaschine“.
- Legende der Mehl-Matrix: „anteil am mehl“ und „eins von diesen“.
- Feldnamen unter der Stückliste: „hydration“, „vollkorn“, „davon dinkel“, „davon roggen“, „saaten“.
- Zeichnungen am Arbeitsplan: „schnitt“, „stockgare“, „start“.
- Backzeit-Hinweis bei 0,75×: „TODO(valentin): backzeit etwas kürzer“, ohne Zahl, weil keine bekannt ist.

### Punkt 15 und 16 in Kürze

- Stufen: 0,5× / 0,75× / 1× / 1,5× / 2×. Laib-Brote: mini laib, kleiner laib, 1 laib, großer laib, 2 laibe. Gärkorb: kleinerer gärkorb, gärkorb oval 25 × 15 cm, gärkorb rund ø 22 cm, größerer gärkorb, 2 gärkörbe.
- Toast: mini Toast, kleiner Toast, 1 Toastbrot, großer Toast, 2 Toastbrote. Form: kleinere form, kleinere form, kastenform 21,5 × 12 cm, größere form, 2 formen.
- Focaccia: mini Focaccia, kleines Focaccia, 1 Focaccia, großes Focaccia, 2 Focaccias. Ciabatta: 1 Ciabatta, 1 großes Ciabatta, 2 Ciabatta, 3 Ciabatta, 4 Ciabatta.
- PDFs: 150 statt 120, alle passen auf ein Blatt. Die Adresse kennt `?menge=0.75`.
- Maße unter dem Foto: Laib-Brote „ca. 25 × 20 cm, höhe ca. 10 cm“, Toast „form 21,5 × 12 cm, höhe 11 cm“, Focaccia und Ciabatta „TODO(valentin): maße“.

### Prüfungen

- Jeder Commit: Build ohne Warnung, `npm run check` 0/0/0, Prettier sauber, Inhaltstest und Text-Export ohne Fehler, dazu die betroffenen Playwright-Tests.
- Ausnahme, ehrlich gesagt: Nach Commit 07 waren zwei Tests rot (ein Selektor in `review.spec`, die Regel „kein box-shadow“ in `smoke.spec`). Der erste ist in Commit 09 behoben, der zweite in `6a9902d`. Die Vergleichsbilder des Arbeitsplans sind in Commit 08 und in Commit 12 erneuert, jeweils nach Ansicht der Unterschiede.
- Volle Suite am Ende (Stand `3435b8d`): 3503 bestanden, 1021 übersprungen, 0 fehlgeschlagen (alle sieben Projekte, in zwei Läufen: 1841 und 1662).

### Annahmen

- 03: Die Legende ist ein Entwurf. Am Handy steht der Mehlname in einer eigenen Zeile über der Punktlinie.
- 04: Zeiten und Versatz der Zeichnung sind von mir gewählt (Stift 2,1 s, Notizen bis etwa 3 s).
- 05: Wasser im Quellstück und Haferdrink zählen als Wasser. Werte sind auf ganze Prozent gerundet und folgen der gewählten Menge. Im PDF stehen die Felder nicht.
- 06: Die Zahlen sind am Komma ausgerichtet.
- 07: Die Zuordnung Schritt zu Zutat gibt es nur für BR-01 und BR-07.
- 08: Die Teigkugel wächst gleichmäßig mit der dritten Wurzel des Volumens.
- 11: Am Handy liegt der zweizeilige Name im ersten Bild kurz über dem Foto der Zeile.
- 12: Am Handy bleibt unter dem Plan-Umschalter eine leere Zeile, solange keine Notiz zu sehen ist.
- 13: Der Ein-Tages-Plan steht jetzt als erster Knopf, wie beim Toast. So folgen Seite, Adresse und der kurze PDF-Name der Empfehlung.
- 15: Die Kopfzeile der Laib-Brote bleibt klein geschrieben wie bisher („mini laib“).
- 16: Die Höhe steht mit an der einen Maßlinie unter dem Foto. Die Kastenform ist von der langen Seite gezeichnet, die 12 cm Breite stehen in der Zeile darunter. Bei der Focaccia zeigt die Maßlinie jetzt den Platzhalter statt „30 × 20 cm“, die Zeile „backform, ca. 30 × 20 cm“ in der Stückliste ist geblieben.

### Offen für Valentin

- Krumenfoto Landbrot: Ich finde im aktuellen Stand keinen falschen Zuschnitt. An welcher Stelle und bei welcher Breite siehst du ihn?
- Startseite: Unter dem Laib steht weiter „Länge × Breite“ ohne Zahlen. Soll dort auch „ca. 25 × 20 cm“ stehen?
- Landbrot 69 % oder 68 %, Ciabatta 82 % oder 80 %.
- Zählen Quellstück-Wasser und Haferdrink zur Hydration?
- Texte zum Freigeben: Legende der Matrix, Feldnamen, „schnitt“ und „stockgare“, Gärkorb-Abschnitt, Equipment-Frage.
- Backzeit-Hinweis bei 0,75× und die drei anderen Schätzungen.
- Zuordnung Schritt zu Zutat für BR-02 bis BR-06.
- Pizzamehl bei Focaccia und Ciabatta: kann T55 ersetzen, die Mehldaten fehlen noch.
- Focaccia und Ciabatta: Form und Maße.
- Handy: Soll das Foto der Zeile ausblenden, während der Name wandert? Soll die Notiz des gewählten Plans dauerhaft stehen statt einer leeren Zeile?

## 16. Einbau, Teil 2

Stand 2026-12-19, Zweig `design/ideen`. Deine Antworten und die Punkte A bis E sind eingebaut, ein Commit pro Punkt, nichts gepusht. Bilder liegen unter `.shots/einbau2/` (nicht im Repo).

### Die Punkte

| Punkt | Was sich geändert hat | Commit | Bilder |
| --- | --- | --- | --- |
| 17 | Hydration überall gerechnet. Haferdrink zählt als Wasser, das Wasser im Quellstück zählt nicht, das Restwasser mit dem Salz zählt. | `26f3655` | siehe `21/` |
| 18 | Startseite: Unter dem Laib steht „ca. 25 × 20 cm“. | `3b47068` | `18/start-masslinie-{1512,390}.png` |
| 19 | Handy: Die Notiz des gewählten Plans steht immer da, auch vor dem ersten Tippen. | `56a4891`, Nachbesserung `1513b01` | `19/plan-notiz-br01-390.png`, `19/plan-notiz-br06-390.png`, `19/plan-notiz-br01-390-anderer-plan.png`, `19/plan-notiz-br01-1512-ruhe.png` |
| 20 | Krumenfoto Landbrot neu zugeschnitten, als neue Datei. | `71b5043` | `20/{vorher,nachher}-rezeptseite-{1512,1280}.png`, `20/{vorher,nachher}-mehl-uebersicht-{1512,390}.png` |
| 21 (A) | Hydration und Anteile stehen als zweite Zeile im Schriftfeld. Der Kasten unter der Stückliste ist weg. Der Toast zeigt seinen Butteranteil. | `651f13e` | `21/schriftfeld-mit-anteilen-{1512,390}.png`, `21/schriftfeld-ohne-anteile-1512.png`, `21/schriftfeld-toast-butter-{1512,1280,390}.png` |
| 22 (B) | Ein Name, der im Kopf umbricht, bricht unterwegs um, im Tempo der Wanderung. | `a6a3fc7` | `22/{vollkornbrot,roggenmischbrot,sauerteig-toast}-{1512,1280,390}-{0-zeile … 6-fertig}.png`, `videos/22-name-wandert-*.webm` |
| 23 (C) | Der Zeitplan baut zuerst die Zeitachse (1,4 s), dann kommen die Texte nacheinander (2 bis 3 s). | `27b3462` | `23/zeitplan-{1512,390}-t{0000 … 4400}.png`, `videos/23-zeitplan-{1512,390}.webm` |
| 24 (D) | Toast, Focaccia und Ciabatta haben eigene Zeichnungen am Arbeitsplan. Die Schnitt-Zeichnung steht dort nicht mehr. | `b814071` | `24/{toast,focaccia,ciabatta}-1512.png`, `24/toast-390-{formen,stueckgare}.png`, `24/{focaccia,ciabatta}-390.png`, `24/detail-*.png` |
| 25 (E) | „Was kann ich mit meinem Mehl backen?“ ersetzt die Mehl-Matrix. | `3435b8d` | `25/mehl-vorrat-{1512,390}-{offen,auswahl}.png`, `25/mehl-blatt-zu-1512.png`, `25/mehl-uebersicht-ohne-matrix-1512.png` |

### 17: Hydration je Rezept und Variante

Gerechnet bei 1× aus den Gramm der Stückliste. Der Starter ist 1:1:1 gefüttert, also halb Mehl, halb Wasser. Geändert hat sich auf der Seite nur das Saatenbrot.

| Rezept | Variante | vorher | jetzt gerechnet |
| --- | --- | --- | --- |
| BR-01 Weizenbrot | Pain de Campagne | 67 % | 67 % |
| BR-01 Weizenbrot | Weißbrot | 68 % | 68 % |
| BR-01 Weizenbrot | Landbrot | 69 % (deine Notiz: 68 %) | 69 % |
| BR-02 Vollkornbrot | Hell mit Weizen | 72 % | 72 % |
| BR-02 Vollkornbrot | Hell mit Weizen + Dinkel | 71 % | 71 % |
| BR-02 Vollkornbrot | Dunkel mit Weizen | 73 % | 73 % |
| BR-02 Vollkornbrot | Dunkel mit Weizen + Dinkel | 72 % | 72 % |
| BR-03 Roggenmischbrot | Mischbrot | 71 % | 71 % |
| BR-03 Roggenmischbrot | Bauernbrot | 72 % | 72 % |
| BR-04 Saatenbrot | | 80 % (mit Quellstück-Wasser) | 70 % |
| BR-05 Toast | Buttertoast | 62 % | 62 %, Butter ca. 10 % |
| BR-05 Toast | Dinkelvollkorn | 65 % | 65 %, Butter ca. 10 % |
| BR-05 Toast | Weizenvollkorn | 65 % | 65 %, Butter ca. 10 % |
| BR-06 Focaccia | | 80 % | 80 % |
| BR-07 Ciabatta | | 82 % (deine Notiz: 80 %) | 82 % |
| BR-08 Baguette (Entwurf) | | deine Notiz: ca. 72 % | 71 % |

Geänderte Stellen: `src/lib/bakersFields.ts` (Quellstück-Wasser zählt nicht mehr), der Test für BR-04 (80 % wird 70 %) und zwei Kommentare in den Rezeptdateien BR-07 und BR-08. Im sichtbaren Text der Seite steht nirgends sonst eine Hydration in Prozent, auch nicht im PDF.

### 20: Zuschnitt

Neue Datei `src/assets/photos/weizenbrot-krume-mittig.jpg`, 1428 × 1448 px. Ausgeschnitten aus `weizenbrot-krume-quadrat.jpg` (1600 × 1600 px): links 0, oben 68, Breite 1428, Höhe 1448. Laib und Scheibe haben jetzt auf allen vier Seiten 84 px Rand. Mehr geht nicht, weil das Foto links nicht weiter reicht. Kein vorhandenes Foto ist verändert. Am Handy zeigt die Rezeptseite keine Krume, darum gibt es den Vergleich bei 390 nur in der Mehl-Übersicht.

### 24: Pegel je Brot

Toast: Stockgare +50 % als Teigkugel, dann drei Stücke aufgerollt in der Form, dann die Stückgare in der Form bis 1,5 bis 2 cm unter den Rand. Focaccia: kein Pegel, dafür das Blech mit Dellen und eine Delle im Schnitt. Ciabatta: Stockgare +40 % (über Nacht) und +70 % (an einem Tag) als Teigkugel, dann das Teilen. Die Zahlen stehen so in deinen Schritten.

### 25: Was kann ich mit meinem Mehl backen?

- Eigener Punkt im Blatt „Alles zum Mehl“, unter der Übersicht. Die Matrix ist ganz entfernt, auch ihr Code und ihre Tests.
- Oben die fünf Mehle als echte Kästchen. Jedes zeigt seine Füllung, die Reihe ist also zugleich die Legende der Leisten. Füllungen wie in der Zeitplan-Legende: weiß, helles Raster, mittleres Raster, senkrechte Schraffur, schwarz. Der Starter behält seine schräge Schraffur.
- Darunter 15 Varianten, nach Brot gruppiert. Saatenbrot, Focaccia und Ciabatta teilen sich die letzte Karte, wie in deinem Mockup.
- Die Anteile sind ganze Prozent vom gesamten Mehl, gerechnet aus den Rezepten, und ergeben immer 100. Die Zahlen stehen unter der Leiste, nicht auf dem Raster, damit sie lesbar bleiben.
- Sobald ein Mehl gewählt ist, steht bei jeder Variante „kann ich backen“ oder „fehlt: …“. Was nicht geht, tritt zurück, der Text bleibt lesbar. Nichts verschiebt sich dabei.
- Der Name führt zum Rezept mit der passenden Variante. Bei der Standard-Variante steht kein `?variante=` in der Adresse.
- Ohne JavaScript stehen alle Varianten mit ihren Leisten da, die Mehle sind dann nur Legende.

### Entwürfe zum Freigeben

Alle sind sichtbar mit „entwurf“ markiert oder im Quelltext mit `TODO(valentin)`.

- 18, nur vorgelesen: „Laib etwa 25 cm lang und 20 cm breit“
- 21: Feldname „butter“
- 24, Notizen unter den Zeichnungen: „formen“, „stückgare“, „dellen“, „delle im schnitt“, „teilen“
- 24, Beschriftung in den Zeichnungen: „naht unten“, „start“, „bis zum boden“, „federt zurück“, „teigkarte“, „abstand“
- 25: Überschrift „Was kann ich mit meinem Mehl backen?“ (dein Arbeitstitel)
- 25: „starter“ in der Legende
- 25: Zählzeile „kann ich backen: 8 von 15“
- 25, nur vorgelesen: „Mehlmischung: 91 % T55/T65/550 S-Fit, 9 % Starter“

### Prüfungen

- Jeder Commit: Build ohne Warnung mit 150 PDFs, `npm run check` 0/0/0, Inhaltstest und Text-Export ohne Fehler, dazu die betroffenen Playwright-Tests.
- Ausnahme, ehrlich gesagt: Commit 19 (`56a4891`) ging ohne den Kontrast-Test raus. Der zeigte danach am Handy 3,70:1 für „meine empfehlung“ in Blau auf Beton. In `1513b01` behoben: Die stehende Notiz ist am Handy schwarz.
- Prettier: am Ende im ganzen Repo sauber. Zwischendurch meldete ein Lauf eine fremde Hilfsdatei der Ästhetik-Runde (`scripts/.tmp-aesthetik-21-walk.mjs`), die inzwischen weg ist.
- Vergleichsbilder: keine erneuert.
- Volle Suite am Ende (Stand `3435b8d`): 3535 bestanden, 1019 übersprungen, 0 fehlgeschlagen (alle sieben Projekte, ein Lauf, 8,7 min).

### Annahmen

- 18: Nur „ca. 25 × 20 cm“, ohne Höhe, wie du es geschrieben hast.
- 19: Die Regel gilt am Handy und auf allen Touch-Geräten. Mit Maus bleibt es wie bisher (Notiz bei Hover und Fokus). Die erste Zeile der stehenden Notiz ist schwarz statt blau, wegen des Kontrasts.
- 20: Zuschnitt aus der Fassung mit deinem Look, als JPEG mit Qualität 92 gespeichert.
- 21: Die Felder stehen unter „objekt“, am Handy unter Blatt und Stand. Im PDF stehen sie nicht.
- 22: Die zweite Zeile fällt wie ein Wagenrücklauf an ihren Platz. Ein Trennstrich blendet dabei ein.
- 23: 1,4 s Achse, dann 2 bis 3 s Texte, zusammen bis 4,4 s. Erst die gedruckten Texte in schneller Folge, dann die Notizen Buchstabe für Buchstabe.
- 24: Der Startpegel in der Toastform ist frei gewählt (halbe Höhe), ohne Maß. Einige Phasen sind durch die Zeichnung höher als ihr Text.
- 25: Das Mehl im Starter ist ein eigener Teil der Leiste und zählt nie als fehlend. Wer backt, hat den Starter. Am Anfang ist kein Mehl gewählt, die Liste sieht dann aus wie ohne JavaScript. Die Auswahl wird nicht gespeichert. Bei „fehlt:“ steht der ganze Name „T55/T65/550 S-Fit“.

### Offen für Valentin

- 25: Soll das Mehl im Starter als Weizenvollkorn zählen? Dann stünde beim Weißbrot „fehlt: Weizenvollkorn“. Ich habe es als eigenen Teil „starter“ gezeichnet.
- 25: Soll ein Mehl vorgewählt sein, wie „hell“ in deinem Mockup?
- 24: Ciabatta: Im Schritt steht „In 4 Streifen teilen“, die Zeichnung zeigt zwei Stücke. Der Text ist unverändert. Was stimmt für 1×?
- 19: Ist die schwarze erste Zeile der Notiz am Handy in Ordnung?
- 17: Landbrot 69 % gerechnet, deine Notiz sagt 68 %. Ciabatta 82 % gerechnet, deine Notiz sagt 80 %. Die Seite zeigt die gerechneten Werte.
- Schon vorher da, nicht angefasst: Am Handy wirkt „WEIZENVOLLKORN“ im Mehl-Umschalter des Toasts abgeschnitten.
- Die Entwürfe oben.

## 17. Antworten zu Teil 2

Stand 2026-12-19, Zweig `design/ideen`. Deine Antworten 1, 2, 3 und 5 sind eingebaut, nichts gepusht. Antwort 4 (Notiz am Handy in Schwarz) bleibt, wie sie ist. Bilder liegen unter `.shots/antworten/` (nicht im Repo), jeweils als `…-vorher.png` und `…-nachher.png`.

### Die Punkte

| Punkt | Was sich geändert hat | Commit | Bilder |
| --- | --- | --- | --- |
| 1 + 2 | „Was kann ich mit meinem Mehl backen?“: Der Starter steht nicht mehr in den Leisten und nicht mehr in der Legende. Das helle Mehl ist beim Laden angehakt. | `810aa84` | `1-2-mehl-{1512,390}-laden-{vorher,nachher}.png`, `1-2-mehl-{1512,390}-helles-mehl-{vorher,nachher}.png` |
| 3 | Ciabatta: Die Zahl der Stücke richtet sich nach der Menge, im Text, in der Zeichnung und im PDF. | `d1cb7aa` | `3-ciabatta-{1512,390}-{0-5x,1x,2x}-schritt-{vorher,nachher}.png`, `3-ciabatta-{1512,390}-{0-5x,1x,2x}-kopf-{vorher,nachher}.png`, `3-ciabatta-pdf-tag-{0-5x,1x,2x}-nachher.png`, `3-ciabatta-pdf-tag-{0-5x,2x}-vorher.png` |
| 5 | Toast am Handy: „WEIZENVOLLKORN“ steht ganz im Umschalter. | `2ec822d` | `5-toast-{390,1280,1512}-seite-{vorher,nachher}.png` |

### 1 + 2: Mehl-Auswahl

- Rechenregel: Die Anteile sind Anteile am Mehl, das in den Teig eingewogen wird. Der Starter und das Mehl darin zählen nicht mit. Ganze Prozent, die Summe ist immer 100. Das Weißbrot zeigt also 100 % helles Mehl, das Landbrot 50 % hell und 50 % 1050.
- Das ist eine andere Rechnung als bei der Hydration im Schriftfeld. Dort zählt das Mehl im Starter weiter mit.
- Die Seite und die beiden ruhigeren Fassungen auf `/test/mehl` rechnen mit demselben Code und zeigen dieselben Werte.
- Beim Laden ist das helle Mehl angehakt, die Liste zeigt sofort „kann ich backen“ oder „fehlt: …“. Ohne JavaScript ist nichts angehakt und alle Varianten stehen da wie bisher.
- Der Entwurf „starter“ in der Legende ist weg.

### 3: Ciabatta

| Menge | Stücke | Kopf der Stückliste | Zeichnung |
| --- | --- | --- | --- |
| 0,5× | 1 | 1 Ciabatta | Teig ganz, ohne Teigkarte, ein Stück auf dem Blech |
| 0,75× | 1 | 1 großes Ciabatta | wie 0,5× |
| 1× | 2 | 2 Ciabatta | ein Schnitt, zwei Stücke |
| 1,5× | 3 | 3 Ciabatta | drei Streifen, drei Stücke |
| 2× | 4 | 4 Ciabatta | vier Streifen, vier Stücke |

Deine Beschriftungen im Kopf passen zu dieser Regel, dort war nichts zu ändern.

Der Text des Schritts, in beiden Plänen gleich (An einem Tag 060, Über Nacht 090):

- Vorher, bei jeder Menge: „Den Teig auf eine stark bemehlte Fläche kippen und nicht entgasen. In 4 Streifen teilen, auf Backpapier heben und leicht in die Länge ziehen. 30–40 min ruhen lassen.“
- Jetzt bei 1×: „Den Teig auf eine stark bemehlte Fläche kippen und nicht entgasen. In 2 Streifen teilen, auf Backpapier heben und leicht in die Länge ziehen. 30–40 min ruhen lassen.“
- Jetzt bei 1,5×: „… In 3 Streifen teilen, …“
- Jetzt bei 2×: „… In 4 Streifen teilen, …“
- Jetzt bei 0,5× und 0,75×: „Den Teig auf eine stark bemehlte Fläche kippen und nicht entgasen. Nicht teilen, auf Backpapier heben und leicht in die Länge ziehen. 30–40 min ruhen lassen.“

Die Zeile im PDF:

- Vorher: „auf bemehlte fläche kippen, nicht entgasen, 4 streifen, auf backpapier, leicht lang ziehen, ruhen“
- Jetzt: „… 2 streifen …“ bei 1×, „… 3 streifen …“ bei 1,5×, „… 4 streifen …“ bei 2×, „… nicht teilen …“ bei 0,5× und 0,75×.

Ohne JavaScript steht der Text und die Zeichnung für 1×. Der Bau bricht ab, wenn der Text einer Menge die Stückzahl der Zeichnung nicht nennt.

### 5: Toast-Umschalter

Am Handy haben die drei Felder des Toasts jetzt 6 px Rand links und rechts statt 10 px. Bei 390 px bleibt die Schrift bei 17 px. Auf schmaleren Handys wird sie so weit kleiner, wie die Breite es braucht (375 px: 16,4 px, 360 px: 15,6 px). Der Text ist unverändert. Bei 1280 und 1512 sind die Bilder vorher und nachher Pixel für Pixel gleich. Die Umschalter der anderen Rezepte sind nicht angefasst.

### Entwürfe zum Freigeben

- 3: „Nicht teilen“ im Schritt und „nicht teilen“ im PDF bei 0,5× und 0,75×
- 3: „nicht teilen“ unter der Zeichnung bei 0,5× und 0,75× (mit „entwurf“ markiert)

### Prüfungen

- Jeder Commit: Build ohne Warnung mit 150 PDFs, `npm run check` 0/0/0, Prettier sauber, Inhaltstest und Text-Export ohne Fehler, dazu die betroffenen Playwright-Tests.
- Vergleichsbilder: keine erneuert.
- Volle Suite am Ende (Stand `2ec822d`): 3604 bestanden, 1124 übersprungen, 0 fehlgeschlagen (alle sieben Projekte, ein Lauf, 8,6 min).

### Annahmen

- 1: Das Mehl im Kochstück des Toasts zählt als Mehl im Teig.
- 2: Die Vorauswahl wird nicht gespeichert. Nach jedem Laden ist wieder nur das helle Mehl angehakt.
- 3: Bei 3 und 4 Stücken sind die Stücke in der Zeichnung etwas schmaler, damit das Blech in die Spalte passt.
- 5: Enger gesetzt wird nur ein Umschalter, dessen Namen bei 390 px sonst nicht passen. Das ist zurzeit nur der Toast.

### Offen für Valentin

- 3: Deine Randnotiz am Schritt sagt „nicht mehr formen, nur teilen. die luft soll im teig bleiben.“ Sie steht auch bei 0,5× und 0,75×, wo nicht geteilt wird. Ich habe sie nicht angefasst.
- 3: Im Zeitplan steht bei jeder Menge die Notiz „teilen“. Der Zeitplan folgt der Menge nicht.
- 5: Beim Weizenbrot ist der Umschalter auf Handys mit 360 px Breite 1 px zu breit („Landbrot“ bleibt lesbar). Das war schon vorher so und ist nicht angefasst.

### Nachtrag 2026-12-20

Die drei offenen Punkte oben sind erledigt. Bilder liegen unter `.shots/fixes/`, jeweils als `…-vorher.png` und `…-nachher.png`.

- Ciabatta (`e9302bc`): Bei 0,5× und 0,75× stehen die Randnotiz „nicht mehr formen, nur teilen. die luft soll im teig bleiben.“ und die Zeitplan-Notiz „teilen“ nicht mehr da. Bei 1×, 1,5× und 2× stehen beide Wort für Wort wie bisher. Das gilt für beide Pläne, am Laptop und am Handy. Der Strich „du“ im Zeitplan bleibt an der Stelle, weil der Teig dort weiter auf die Fläche gekippt wird. Ohne JavaScript steht der Stand von 1×. Auf den PDFs stand die Notiz bei keiner Menge. Bilder: `br07-{1512,390}-{0-5x,0-75x,1x,2x}-tag-{schritt,zeitplan}-…`, `br07-{1512,390}-0-5x-nacht-{schritt,zeitplan}-…`. Bei 1× und 2× sind die Bilder vorher und nachher gleich.
- Weizenbrot (`1842335`): Der Mehl-Umschalter passt bei 360 px in seinen Rahmen. Wie beim Toast haben die Felder dort 6 px Rand links und rechts statt 10 px. Die Schrift bleibt bei 17 px, der Text ist unverändert. Enger gesetzt wird erst unter 375 px. Bei 375, 390, 1280 und 1512 sind die Bilder vorher und nachher Pixel für Pixel gleich, ebenso die Umschalter der anderen Rezepte. Der Test prüft das Weizenbrot bei 360 px jetzt mit. Bilder: `br01-{360,375,390,1280,1512}-umschalter-…`.
- Prüfungen: je Commit Build ohne Warnung mit 150 PDFs, `npm run check` 0/0/0, Prettier sauber, Inhaltstest und Text-Export ohne Fehler, dazu die betroffenen Playwright-Tests. Volle Suite am Ende (Stand `1842335`): 3614 bestanden, 1126 übersprungen, 0 fehlgeschlagen (alle sieben Projekte, ein Lauf, 8,7 min). Vergleichsbilder: keine erneuert.
- Annahme: Der Strich im Zeitplan bleibt bei 0,5× und 0,75× stehen, nur die Notiz fällt weg.

## 18. Einbau der Arbeitsschritt-Grafiken

Stand 2026-12-20, Zweig `design/ideen`, nichts gepusht. Die Grafiken stehen jetzt im Arbeitsplan der Rezepte und auf der Starter-Seite, so wie du sie auf `/test/grafiken` freigegeben hast. An den Rezepttexten ist nichts geändert. Alle Beschriftungen der Grafiken bleiben als „entwurf“ markiert.

Bilder liegen unter `.shots/einbau-grafiken/` (nicht im Repo): `vorher/` und `nachher/`, darin je `1512/`, `1280/` und `390/`. Jede Datei ist ein Bildschirm, von oben nach unten durch den Arbeitsplan: `br-01-nacht-01.png`, `br-01-nacht-02.png` …, für jedes Rezept und beide Pläne, dazu `starter-01.png` ….

### Wo welche Grafik steht

| Grafik | Rezept | Über Nacht | An einem Tag | Commit |
| --- | --- | --- | --- | --- |
| 01 Dehnen | Weizenbrot, Vollkornbrot, Roggenmischbrot | 060 | 050 | `622b9dc` |
| 01 Dehnen | Saatenbrot | 070 | 060 | `622b9dc` |
| 01 Dehnen | Focaccia | 040 | 030 | `622b9dc` |
| 01 Dehnen | Ciabatta | 060 | 050 | `622b9dc` |
| 01 Dehnen | Baguette (noch nicht veröffentlicht) | 060 | 050 | `622b9dc` |
| 03 Einrollen, danach 03b Auf der Arbeitsfläche spannen | Weizenbrot, Vollkornbrot, Roggenmischbrot | 070 | 060 | `3dbf7fa` |
| 05 Vom Gärkorb in den Topf, danach 06 Backen | Weizenbrot, Vollkornbrot, Roggenmischbrot | 090 | 090 | `0f12c42` |
| 05 Vom Gärkorb in den Topf, danach 06 Backen | Saatenbrot | 110 | 110 | `0f12c42` |
| 07 Starter füttern | Starter-Seite, als Erstes unter „So füttere ich ihn“ | | | `eb258ce` |

Grafik 06 zeigt bei jedem Rezept und Plan die Zeiten und Temperaturen aus dem eigenen Backschritt. Der Hinweis „zeiten aus BR-01“ steht nur noch auf der Prüfseite.

### Nicht eingebaut

- 02 Falten (Coil Folds): In keinem Schritt steht „Coil Fold“. Die Grafik ist vorbereitet. Sobald ein Schritt das Wort nennt, kommt sie mit einer Zeile in `src/lib/stepDrawings.ts` dazu.
- 04 Vernähen: Kein Schritt nennt das Vernähen.
- 03 und 03b beim Saatenbrot: Der Schritt sagt nur „Dann straff formen“, weder aufrollen noch über die Fläche ziehen.
- Toast: Er hat keinen Schritt mit „Dehnen und Falten“ und backt in der Form, nicht im Topf. Seine eigenen Zeichnungen (formen, Stückgare) bleiben.
- Baguette: Das Formen ist ein anderer Handgriff, dafür gibt es keine Grafik.
- 07 bei den Rezeptschritten „Starter füttern“: nur auf der Starter-Seite.
- PDFs: Die Grafiken stehen auf keinem PDF.

### So stehen sie im Arbeitsplan

- Jede Grafik steht direkt unter ihrem Schritt in einer eigenen Zeile ohne Trennlinie. Am Laptop beginnt sie am Schritttext und läuft bis zum rechten Rand der Tabelle. Am Handy steht sie nach der Dauer über die ganze Breite.
- Bilder nebeneinander: drei bei 1512, zwei bei 1280 und bei 390. Die Bilder sind so groß wie auf der Prüfseite.
- Die kleinen Zeichnungen in der Phasenspalte (Stockgare, Schnitt, Toast, Focaccia, Ciabatta) stehen unverändert.
- Der Arbeitsplan wird dadurch deutlich länger. Beim Weizenbrot „Über Nacht“ bei 1512 sind es etwa 3100 px statt 1240 px.
- Beim Wechsel von Plan, Menge oder Mehl springt nichts. Die Grafiken sind fest im HTML, ohne Skript und ohne Bewegung.
- Für Screenreader bringt jede Grafik ihren eigenen Beschreibungstext mit, wie auf der Prüfseite.

### Entwürfe zum Freigeben

- Alle Beschriftungen in und unter den Grafiken, wie auf `/test/grafiken`.
- 01: Wo der Schritt keine Zahl der Züge nennt (Focaccia, Ciabatta, Baguette), steht unter der Grafik nur „schüssel ¼ drehen“ ohne „insgesamt 4×“.

### Prüfungen

- Build ohne Warnung mit 150 PDFs, `npm run check` 0/0/0, Inhaltstest ohne Fehler. Prettier ist für meine Dateien sauber.
- Neue Tests in `tests/step-graphics.spec.ts`: welche Grafik an welchem Schritt steht, dass der Schritttext sie nennt, die Zeiten in Grafik 06, gleiche Größe bei jeder Menge und jedem Mehl, Planwechsel hin und zurück, Starter-Seite, keine Grafik in den PDFs.
- Der Bau bricht ab, wenn eine Grafik an einem Schritt steht, dessen Text sie nicht nennt.
- Vergleichsbilder erneuert: `recipe-br-01-work-plan-laptop-darwin.png` und `recipe-br-01-work-plan-mobile-darwin.png`. Der Unterschied sind nur die neuen Grafik-Zeilen, ich habe das Bild vorher angesehen.
- Drei bestehende Tests angepasst: Die Temperatur in Grafik 06 (48 px) ist von der Schriftgrößen-Prüfung ausgenommen. Beschriftungen in skalierten Grafiken zählen mit ihrer Größe am Bildschirm (10 px). Das Wort „gummiband“ darf auf der Starter-Seite in Grafik 07 stehen, sonst weiter nirgends.
- Volle Suite am Ende: 3737 bestanden, 1135 übersprungen, 0 fehlgeschlagen (alle sieben Projekte, ein Lauf, 9,7 min).

### Annahmen

- Die Grafiken stehen bei jeder Breite unter dem Schritt, nicht in der schmalen Phasenspalte.
- Reihenfolge an einem Schritt: 03 vor 03b, 05 vor 06.
- Die Grafiken haben im Arbeitsplan keinen eigenen Titel. Es steht nur die Zeile „beschriftungen entwurf“ darunter.
- Starter-Seite: Die Grafik steht ohne Trennlinie über dem ersten Abschnitt, weil unter der Überschrift keine Linie stehen soll.
- Beim Roggenmischbrot zeigt Grafik 06 die zwei Phasen mit und ohne Deckel. Die letzten 10 min ohne Topf auf dem Rost stehen nur im Text.

### Offen für Valentin

- Saatenbrot: Soll der Formschritt wie bei den anderen Laiben lauten, damit 03 und 03b dort auch stehen?
- 04 Vernähen: Soll das Vernähen in den Formschritt, damit die Grafik einen Platz bekommt?
- Sollen die Grafiken an einem Schritt mit zwei Folgen (03 und 03b, 05 und 06) je eine kleine Titelzeile bekommen? Beide Folgen zählen ihre Bilder ab 1.
- Grafik 05 endet mit „deckel drauf“, Grafik 06 beginnt mit demselben Topf mit Deckel. Passt die Dopplung?
- Die Temperatur in Grafik 06 ist 48 px groß. Die Schriftskala der Seite kennt 40 und 56 px.
- Länge des Arbeitsplans: so lassen oder die Grafiken einklappbar machen?

## 19. Einbau des Mehl-Finders (Fassung 05)

Stand 2026-12-20, Zweig `design/ideen`, nichts gepusht. „Was kann ich mit meinem Mehl backen?“ auf der Startseite ist jetzt Fassung 05 („Tüten neu“), genau so, wie sie auf `/test/mehl` stand: Tüten, Brot-Grafiken, Liste A, Foto am Namen, ausgegraute Brote, Grauton und Toast-Ecken unverändert. Die bisherige Fassung mit den Mehl-Balken ist weg. Der Abschnitt hat seinen Platz und seinen Anker behalten (`#mehl-vorrat`, im Blatt „Alles zum Mehl“ unter „Welches Mehl ergibt welches Brot?“).

Bilder unter `.shots/einbau-mehl/` (nicht im Repo), Abschnitt aufgeklappt: `vorher-1512.png`, `vorher-1280.png`, `vorher-390.png` (alte Fassung) und `nachher-…` (Fassung 05). Zum Vergleich `referenz-testseite-05-1512.png` und `-390.png`: Fassung 05 auf der alten Prüfseite, aus einem älteren Bau, darum dort noch das kräftigere Weizen-Ohr und der Toast als Trapez.

### Was sich geändert hat

- Fassung 05 ist jetzt eine feste Komponente der Startseite: `src/components/FlourFinder.astro`, die Teile in `src/components/flour-finder/` (Tüte, Brotliste, Brot-Grafik) und die Rechnungen in `src/lib/`.
- Entfernt: die alte Fassung (`FlourPantry.astro` mit ihrem Skript), die Fassungen 01, 03 und 04, die Vorschläge der ersten Runde (Tüten, Brote, Namenslisten) und die Prüfseite `/test/mehl`. Die Seite hatte keinen Zweck mehr, die Startseite zeigt jetzt dasselbe. Was du dort angesehen hast, steht weiter in der Git-Geschichte.
- Welches Foto zu welcher Variante gehört, steht jetzt an einer einzigen Stelle (`src/lib/variantPhotos.ts`). Die Rezeptseite und das Foto am Namen im Mehl-Finder lesen beide von dort. Es zeigt sich nichts anders als vorher.
- Die Textliste (`npm run texte`) führt die Texte des neuen Abschnitts. Die Zeilen der Mehl-Balken sind raus.

### Entwürfe zum Freigeben

Unverändert als Entwurf markiert: der Titel „Was kann ich mit meinem Mehl backen?“, „ich habe zu hause“ über den Tüten, und die Texte nur für Screenreader („fehlt: …“, „kann ich backen: … von …“, „Foto von … ansehen“, „Foto: …“, „Schließen“).

### Prüfungen

- Die Tests der alten Fassung sind ersetzt durch Tests für Fassung 05 (`tests/home.spec.ts`): Tüten an- und abwählen, helles Mehl vorausgewählt, Quadrate der Liste A (gefüllt oder gestrichelt), ein Brot mit Varianten nur grau, wenn keine geht (Focaccia und Ciabatta genauso), Foto am Namen beim Darüberfahren und mit der Tastatur (Laptop), Auge und X mit dem richtigen Foto oder „foto folgt“ (Handy), jeder Name führt zur Variante im Rezept, nichts verschiebt sich beim Wählen (CLS 0), sichtbarer Tastaturfokus, keine Skriptfehler, ohne JavaScript alles lesbar und verlinkt.
- Eine bestehende Prüfung angepasst (`tests/design.spec.ts`, Schriftskala): Die Variantennamen im Mehl-Finder sind 16 px mit Zeilenabstand 1,3. Das liegt außerhalb der Schriftskala der Seite, so stand es aber in Fassung 05. Sie sind jetzt ausdrücklich ausgenommen, wie die Temperatur in Grafik 06.
- Vergleichsbilder: keines erneuert. Die Bilder der Startseite zeigen den Abschnitt zugeklappt, sie haben sich nicht geändert.
- In einer eigenen Kopie (Stand `1d1ad04` mit den Rezept-Commits von Agent N, dazu meine Änderungen): Build ohne Warnung mit 150 PDFs, `npm run check` 0/0/0, Prettier sauber, Inhaltstest ohne Fehler, volle Suite 3729 bestanden, 1143 übersprungen, 0 fehlgeschlagen.

### Annahmen

- Der Abschnitt heißt in den Reihenfolge-Tests weiter `flour-pantry`, damit die Reihenfolge der Startseite unverändert geprüft bleibt.
- Die Augen-Knöpfe am Handy trugen dasselbe Merkmal wie die Brote, darum bekam auch ein Auge den Zustand „fehlt“. Man sah davon nichts. Das Merkmal heißt jetzt anders, sonst ist nichts geändert.

### Offen für Valentin

- Die Variantennamen im Mehl-Finder (16 px, Zeilenabstand 1,3) liegen außerhalb der Schriftskala der Seite (17 px oder 15 px, Zeilenabstand 1,35 oder 1,45). So lassen oder an die Skala anpassen?
- `docs/TEXTE.md` ist nicht neu erzeugt. Sie war schon vorher nicht mehr aktuell (Fotos der Varianten), und die Rezepttexte ändern sich gerade. Am besten einmal `npm run texte`, wenn die Rezepte fertig sind.

## 20. Mehl-Finder und Alles zum Mehl

Stand 2026-12-20, Zweig `design/ideen`, nichts gepusht. Punkte 1 und 2 des großen Auftrags.

Bilder unter `.shots/mehl-q/` (nicht im Repo), je bei 1512 und 390, `vorher-…` und `nachher-…`: `…-zu.png` (Blatt zugeklappt), `…-offen-mehle.png`, `…-offen-mehl-uebersicht.png`, `…-offen-mehl-vorrat.png` (je ein Teil offen), `…-1512-finder-hoverfoto.png` (Foto am Variantennamen) und `…-390-finder-auge.png` (Auge am Handy).

### 1. Mehl-Finder

- **Springen behoben.** Ursache: Das unsichtbare Ankreuzfeld jeder Tüte lag als 1 px großes Kästchen ganz oben an der Tüte. Ein Klick auf die Tüte gab ihm den Fokus, und der Browser holte es ins Bild. Stand die Oberkante der Tüte über dem Fensterrand (also immer dann, wenn man nach unten zu den Broten gescrollt hatte), sprang die Seite um bis zu 570 px nach oben. Jetzt liegt das Ankreuzfeld unsichtbar über der ganzen Tüte. Der Klick trifft es direkt, es gibt nichts mehr ins Bild zu holen. Tastatur und Screenreader arbeiten wie vorher.
- **Kleiner.** Laptop: Tüten 108 statt 132 px breit, Brot-Grafiken 160 statt 200 px, Brottitel 24 statt 30 px, Abstände enger. Handy: Tüten 88 statt 92 px (die Etiketten wären sonst nicht mehr lesbar), die zwei Reihen stehen enger, Brot-Grafiken 88 statt 104 px, Brottitel 24 statt 26 px, Variantennamen 16 statt 17 px. Die Zeilen der Varianten bleiben am Handy 44 px hoch zum Antippen.
- **Foto nur am Variantennamen.** Die Brottitel („Weizenbrot“, „Vollkornbrot“ …) sind ein einfacher Link zur Rezeptseite, ohne Foto und ohne Auge. Ein Variantenname führt immer zu genau seiner Variante, auch bei der vorausgewählten (vorher stand dort die Adresse ohne Variante).
- **Schriftgrößen in der Skala.** Variantennamen 17 px mit Zeilenabstand 1,35 (vorher 16 bis 18 px mit 1,3), Brottitel 24 px. Die Ausnahme für den Mehl-Finder in der Skala-Prüfung ist gestrichen.

### 2. „Alles zum Mehl“: zugeklappt gegen aufgeklappt

- Jeder der drei Teile ist eine Zeile zwischen zwei Linien. Zugeklappt steht der Titel schwarz auf dem Blatt. Aufgeklappt wird die Zeile ein schwarzer Balken von Blattrand zu Blattrand, der Titel steht hell darin, aus dem Plus wird das Kreuz. Das ist dieselbe Sprache wie beim Mehl-Finder, wo das Etikett einer gewählten Tüte schwarz wird.
- Die Zeile ist in beiden Zuständen gleich hoch, es verschiebt sich nichts. Über dem ersten Teil steht jetzt auch eine Linie, damit alle drei Zeilen gleich aussehen. Unter einem offenen Teil steht ein Abstand bis zur nächsten Linie.
- Alle Funktionen sind geblieben: Mehlkarten mit Mühlenfoto, Übersicht mit Krumenfoto, Mehl-Finder. Titelgrößen und Texte sind unverändert.

### Vorschläge für die drei Überschriften (nicht eingebaut, du entscheidest)

Jeweils Überschrift und Halbsatz. Alles Entwürfe von mir.

Teil 1, bisher „Mehle“:

- a) „Meine Mehle“, die Mehle, die ich gerade benutze, mit Mühle und Eiweiß
- b) „Mehle im Schrank“, was bei mir steht und wie stark es ist
- c) „Mehl-Steckbriefe“, jedes Mehl mit Mühle, Eiweiß und wofür ich es nehme

Teil 2, bisher „Welches Mehl ergibt welches Brot?“:

- a) „Vom Mehl zum Brot“, welche Mischung welches Brot ergibt, mit Foto der Krume
- b) „Brote nach Mehl“, jede Variante mit ihrer Mischung und ihrem Geschmack
- c) „Mehl macht das Brot“, wie sich ein Brot mit dem Mehl verändert

Teil 3, bisher „Was kann ich mit meinem Mehl backen?“ (Arbeitstitel):

- a) „Mehl-Finder“, Mehle wählen und sehen, welche Brote damit gehen
- b) „Was geht mit meinem Mehl?“, antippen, was zu Hause steht, und die Brote dazu sehen
- c) „Vorrat prüfen“, welche Brote ich mit dem Mehl im Schrank backen kann

### Geänderte sichtbare Texte

Keine. Geändert haben sich nur Adressen: Die Variantennamen „Landbrot“, „Dunkel mit Weizen + Dinkel“, „Mischbrot“ und „Buttertoast“ führen jetzt auf `…/?variante=herzhaft`, `…/?variante=standard`, `…/?variante=mild` und `…/?variante=standard` statt auf die Rezeptseite ohne Angabe.

### Annahmen

- Saatenbrot, Focaccia und Ciabatta haben nur ein Rezept und darum keinen Variantennamen. Nach deinem Satz „Foto nur bei den Variantennamen“ zeigen sie im Mehl-Finder jetzt kein Foto und kein Auge mehr.
- Der schwarze Balken gilt nur für die drei Teile in diesem Blatt. Die FAQ und andere aufklappbare Stellen sind unverändert.
- Am Handy bleiben die Tüten in zwei Reihen (drei und zwei). Fünf in einer Reihe wären so schmal, dass die Etiketten nicht mehr lesbar sind.
- Die Schrift auf den Tüten ist am Laptop 10 statt 11 px (Mono, innerhalb 9 bis 13 px), passend zur kleineren Tüte.

### Prüfungen

- Neue Prüfung (`tests/home.spec.ts`): bei 1512 und 390 jede der fünf Tüten in drei Lagen anklicken (ganz im Fenster, Oberkante über dem Fensterrand, nur die Oberkante am unteren Rand). Die Seite scrollt dabei nicht, und die Tüte bleibt im Fenster. Mit dem alten Stand sprang die Seite in der zweiten Lage um 370 bis 570 px.
- Angepasst (`tests/home.spec.ts`): Titel ohne Foto und ohne Auge, zwölf Fotos an zwölf Variantennamen, jeder Variantenname mit seiner Variante in der Adresse, Schriftgrößen aus der Skala.
- Angepasst (`tests/design.spec.ts`, Schriftskala): Die Ausnahme für den Mehl-Finder ist gestrichen, Größe und Zeilenabstand.
- Vergleichsbilder: keines erneuert, keines hat sich geändert.
- In einer eigenen Kopie: Build ohne Warnung mit 150 PDFs, `npm run check` 0/0/0, Prettier sauber, Inhaltstest ohne Fehler. Volle Suite: 3733 bestanden, 1149 übersprungen, 2 fehlgeschlagen. Die zwei gehören zu den Rezepttexten (`tests/round5.spec.ts`, Saatenbrot-Formschritt und Falt-Notiz): Meine Kopie hatte noch den Stand vor dem Rezept-Commit `e8f398b`. Auf dem neuen Stand nachgeprüft (`round5`, `home`, `design`, Laptop und Handy): alles bestanden.

### Offen für Valentin

- Saatenbrot, Focaccia und Ciabatta: ohne Foto im Mehl-Finder lassen, oder soll dort unter dem Titel eine Zeile mit Foto stehen wie bei den Varianten?
- Welche Überschriften sollen es werden (siehe Vorschläge), und soll der Halbsatz zugeklappt unter dem Titel stehen?
- Der Arbeitstitel „Was kann ich mit meinem Mehl backen?“ bricht bei 72 px in zwei Zeilen und macht den Balken hoch. Mit einem kürzeren Titel wäre das erledigt.

## 21. Rezepte

Auftrag Punkt 3 (Rezepte) und aus Punkt 4 die Frage nach den Temperaturen. Agent „Rezepte R“ (Opus), 2026-12-20.

### Was geändert ist

- **Falt-Satz als Randnotiz.** Der Satz „Meistens ist die erste Runde nur Dehnen, danach mache ich Coil Folds, je nachdem wie weit der Teig schon ist.“ steht nicht mehr im Schritttext. Er ist jetzt eine Handschrift-Notiz am Faltschritt, bei BR-01 bis BR-04 und BR-06 bis BR-08, in beiden Plänen. Wo schon eine Notiz stand (Roggenmischbrot, Ciabatta, Vollkornbrot mit Dinkel), stehen jetzt zwei Notizen nebeneinander. Sie passen bei 1512 und 390. Die PDF-Zeile „(dehnen, dann coil folds)“ bleibt.
- **Grafik 02 (Coil Folds)** steht weiter an diesen Schritten. Der Build sucht das Wort jetzt auch in den Notizen des Schritts.
- **„4–5× von allen Seiten“** ist für Focaccia und Ciabatta unter Grafik 01 eingetragen (in `src/lib/stepDrawings.ts`, Entwurf). Sichtbar wird es erst mit dem Umbau des Arbeitsplans, weil die Zeichnung und `StepGraphics.astro` in dieser Runde nicht angefasst werden durften.
- **Ciabatta über Nacht:** Stockgare 2–3 h (vorher ca. 2 h). Der Zeitplan-Balken heißt jetzt „3–4 h“ (ab Starter, vorher „ca. 3 h“). Länge, Uhrzeiten und Gesamtdauer bleiben: Stockgare 10:45 bis 14:00 am Tag 1, Gesamtdauer ca. 27 h. Der Balken folgt wie bei den Laiben der unteren Grenze plus 15 min.
- **Saatenbrot:** Der Formschritt hat jetzt die Sätze der anderen Laibe. Die Grafiken 03 und 03b stehen dort.
- **Vernähen:** Ein neuer Satz (Entwurf) im Formschritt von BR-01 bis BR-03 und im Gärkorb-Schritt des Saatenbrots. Grafik 04 ist dort eingetragen und wird mit dem Umbau sichtbar.
- **Toast:** Die Salz-Notiz ist weg. Neue Notiz (Entwurf) zu Salz, Zucker und Butter in 3 Häppchen. Die Stockgare sagt jetzt, dass sie ab dem Ende des Knetens zählt. Der Hinweis unter dem Umschalter ist relativiert. Die Knetmaschine aus der Ausstattung ist als Grafik 09 am Knetschritt eingetragen (neue Hülle `src/components/step-graphics/09-knetmaschine.astro`, nutzt `EquipmentFigure` unverändert) und wird mit dem Umbau sichtbar.
- `scripts/export-texts.mjs` nimmt jetzt auch die zweite Randnotiz eines Schritts in `docs/TEXTE.md` auf.

### Temperaturen (nur Bericht)

| Brot | Vorheizen | Mit Deckel / Dampf | Ohne Deckel / fertig |
| --- | --- | --- | --- |
| BR-01 Weizenbrot | Topf 50 min, 250 °C | 20 min, 250 °C | 20–25 min, 220 °C |
| BR-02 Vollkornbrot | Topf 50 min, 250 °C | 20 min, 250 °C | 25–30 min, 220 °C |
| BR-03 Roggenmischbrot | Topf 50 min, 250 °C | 15–20 min, 250 °C | 25–30 min, 220 °C, die letzten 10 min ohne Topf auf dem Rost |
| BR-04 Saatenbrot | Topf 50 min, 250 °C | 20 min, 250 °C | 25–30 min, 220 °C |
| BR-05 Toast | Ofen 200 °C | 35–40 min mit Deckel, 200 °C | – |
| BR-06 Focaccia | Ofen 220 °C | – | 22–25 min, 220 °C, unterste Schiene |
| BR-07 Ciabatta | Ofen mit Blech und Wasserschale, 240 °C | 10 min mit Dampf | 10–15 min fertig (keine eigene Temperatur, also 240 °C) |
| BR-08 Baguette | Ofen mit Blech und leerem Blech, 250 °C | 10 min mit Dampf | ca. 12 min, 230 °C |

Beide Pläne eines Brots haben dieselben Werte. Die vier Laibe (BR-01 bis BR-04) backen alle mit 250 °C mit Deckel und 220 °C ohne Deckel. Nur die Zeiten unterscheiden sich: Das Weizenbrot ist ohne Deckel 5 min kürzer, das Roggenmischbrot mit Deckel 15–20 min und am Ende auf dem Rost.

### Vorschlag Vorauswahl der Varianten (nicht geändert)

- **Weizenbrot:** Landbrot bleibt vorausgewählt. Es hat Laib- und Krumenfoto, und sein Foto ist auch das Foto der Rezeptseite und der Übersicht. Weißbrot hat jetzt auch Fotos und wäre die Alternative. Pain de Campagne hat noch keine.
- **Vollkornbrot:** „Dunkel mit Weizen + Dinkel“ bleibt. Nur diese Variante hat Fotos.
- **Roggenmischbrot:** Mischbrot bleibt. Es hat die neuen Fotos, Bauernbrot nicht.
- **Toast:** Buttertoast bleibt. Er ist „der Klassiker“ und sein Foto ist das Rezeptfoto. Dinkelvollkorn hat jetzt auch Fotos und wäre die Alternative.
- Saatenbrot, Focaccia, Ciabatta, Baguette haben nur eine Variante.

### Prüfungen (in der Kopie)

- `npm run build`: 150 PDFs, keine Warnung, kein „does not fit“.
- `npm run check`: 0 Fehler, 0 Warnungen, 0 Hinweise. `prettier --check .`: sauber.
- `npm run test:content`: grün (die „PASS … exited 1“-Zeilen sind die erwarteten Negativtests).
- Alle Playwright-Tests: 3728 bestanden, nur die zwei Bilder `recipe-br-01-work-plan` (laptop, mobile) wichen ab. Das Diff-Bild zeigt nur die neue Notiz, den Vernähen-Satz und die Zeilen darunter, die nachrutschen. Beide Bilder sind erneuert, danach war `regression.spec.ts` grün.

### Offen für Valentin

- Vernähen: Der Entwurfssatz steht auch beim runden Gärkorb (BR-01 bis BR-03). Grafik 04 zeigt den ovalen Korb. Passt das so?
- Toast: Die neue Notiz sagt, dass Salz, Zucker und Butter beim Kneten dazukommen. Im Mischschritt steht aber „… Starter und Zucker mischen“. Soll der Zucker dort raus?
- Ciabatta über Nacht: Soll der Zeitplan mit 2,5 h rechnen (der Mitte)? Dann rückt alles ab 14:00 um 30 min nach hinten und die Gesamtdauer wird ca. 27,5 h.
- Welche Variante soll jeweils vorausgewählt sein? Vorschlag siehe oben.

## 22. Objektkarte

Auftrag vom 2026-12-20, Punkt 6, mit den zwei Nachträgen zur Starterseite.

### Was sich geändert hat

Rezeptseiten (alle sieben Brote, beide Pläne, alle Varianten):

- Die Karte hat jetzt ein Raster: zwei gleich breite Spalten, eine dünne Linie, eine Zeilenhöhe (57 px, am Handy 50 px), eine Schrift für Namen und Werte. Jede Zelle ist eine Spalte breit oder geht über beide.
- Hydration und Mehlanteile stehen im selben Raster wie blatt, plan, dauer und stand. Vorher teilten sie sich ihre Zeile frei auf, darum lagen die senkrechten Linien versetzt.
  - Ein Wert: ganze Breite.
  - Zwei Werte: nebeneinander.
  - Drei Werte: hydration über die ganze Breite, die zwei Anteile darunter nebeneinander.
  - Vier Werte (Toast mit Vollkorn): zwei mal zwei.
- Oben rechts steht der Laib des Brots aus dem Mehl-Finder, 128 px breit. Er steht auf der Linie unter dem Namen. Die Zuordnung ist dieselbe wie im Mehl-Finder (nach Blattnummer, ein Laib je Brot, nicht je Variante).
- Am Handy fehlt der Name wie bisher (er steht direkt darüber als Überschrift). Dort stehen blatt und stand links untereinander, der Laib rechts daneben über beide Zeilen, darunter Hydration und Anteile.
- Die Werte wechseln weiter mit Plan, Variante und Menge.

Starterseite:

- Dasselbe Raster. Oben rechts steht das Glas aus der Arbeitsschritt-Grafik 07 „Starter füttern“, und zwar das vierte Bild (Tuch, Gummiband, Starter auf das Doppelte gestiegen). Dieses Bild liest sich klein am besten, weil es das Glas so zeigt, wie man den Starter kennt. Die anderen drei Bilder sind ohne Bildtext nicht zu verstehen.
- Die Grafik ist unverändert eingebunden. Die Karte zeigt nur den Ausschnitt mit dem Glas, auf 60 % verkleinert (am Handy 52 %). Maßlinie, „start“, „×2“ und die Bildtexte bleiben in der Karte weg, sie wären zu klein.
- Das ASCII-Glas steht nicht in der Karte.

Im PDF kommt die Objektkarte nicht vor, dort hat sich nichts geändert.

### Nur zum Anschauen: `/test/objektkarte/`

Nicht verlinkt, nicht in der Sitemap, nicht auf der Seite. Gezeigt für BR-01, BR-05 und BR-07.

- a) Anhänger: oben ein Streifen mit dem Loch rechts, darunter die Karte. Die oberen Ecken sind abgeschnitten. Das Loch ist ein echtes Loch, der Hintergrund scheint durch. Die Karte hängt 2,5° schräg, die linke Seite tiefer, weil das Loch rechts sitzt.
- b) Wie a), an einer Schnur an einem Nagel. Die Schnur ist eine Schlaufe: ein Faden läuft vor der Karte ins Loch, einer dahinter. Die Schnur pendelt um den Nagel (0,7° nach jeder Seite), die Karte dreht sich um das Loch (1° nach jeder Seite) und folgt der Schnur leicht verzögert. Eine halbe Schwingung dauert 2,6 s. Nur CSS, kein Skript. Bei „Bewegung reduzieren“ hängt die Karte still wie in a).

### Geänderte sichtbare Texte

Keine. Kein Feldname und kein Wert ist umformuliert, gekürzt oder weggefallen.

### Annahmen

- Bei drei oder vier Werten ist die Karte eine Zeile höher als vorher. Wechselt man zwischen einer Variante mit zwei und einer mit drei Werten (Vollkornbrot), ändert sich die Höhe der Karte um eine Zeile. Die Alternative wären Drittel- und Viertelspalten gewesen, also wieder versetzte Linien.
- Die Zeile mit Name und Laib ist zwei Zeilen hoch, damit der Laib Platz hat.
- Am Handy ist die Karte höher als vorher (drei bis vier Zeilen statt zwei), weil der Laib dazukommt.
- Auf der Starterseite ist das Feld blatt am Handy zwei Zeilen hoch, so hoch wie das Glas daneben.
- Die Pendelbewegung nutzt die vorhandene Kurve `--ease-sweep`. Die Dauer steht in der Komponente, nicht in den Tokens. Kommt b) auf die Seite, gehört sie in die Tokens.

### Screenshots

Alle in `.shots/karte-s/`, jeweils bei 1512 und 390.

- Karte vorher und nachher: `vorher-br-01-…`, `nachher-br-01-…`, ebenso `br-05`, `br-07` und `starter`.
- Testseite ganz: `nachher-test-1512.png`, `nachher-test-390.png`.
- Bewegung von b), vier Bilder über eine halbe Schwingung: `nachher-test-b-bild1-…` bis `nachher-test-b-bild4-…`.
- Alle sieben Brote bei 1280 zur Kontrolle: `pruef-br-01-1280.png` bis `pruef-br-07-1280.png`.

### Prüfungen

Geprüft in einer Kopie auf dem Stand nach dem Stil der Grafiken (Abschnitt 23), mit diesen Änderungen:

- `npm run build`: läuft durch, 150 PDFs, keine Warnung.
- `npm run check`: 0 Fehler, 0 Warnungen.
- `prettier --check .`: sauber.
- `npm run test:content`: läuft durch.
- Ganze Playwright-Suite: 3778 bestanden, 0 fehlgeschlagen, 1154 übersprungen.
- Neu: `tests/objektkarte.spec.ts`. Es prüft das Raster auf allen Rezeptseiten und Varianten, den Laib oben rechts, die Starterkarte, die Testseite ohne Konsolenfehler, den Drehpunkt am Loch und den Stillstand bei „Bewegung reduzieren“.
- Angepasst: `tests/recipe.spec.ts` (drei und vier Werte stehen jetzt in zwei Zeilen statt in einer) und `tests/step-graphics.spec.ts` (die Grafik 07 wird auf der Starterseite in der Arbeitsspalte gezählt, weil ihr Glas nun auch in der Karte steht).
- Keine Vergleichsbilder erneuert.

### Offen für Valentin

- Anhänger a) oder b), oder die Karte so lassen wie jetzt?
- Falls b): Wo soll der Nagel sitzen? Mein Vorschlag ist oben in der Seitenspalte, über der Stückliste.
- Ist die Höhe der Karte bei drei und vier Werten in Ordnung, oder sollen die Anteile lieber wieder in einer Zeile stehen (dann mit schmaleren Spalten)?
- Starterkarte: Passt das vierte Bild der Grafik 07, oder lieber das erste (Glas mit dem Rest)?

## 23. Stil der Grafiken

Stand 2026-12-20, Agent "Stil T". Grundlage ist `docs/grafik-stil-analyse.md` mit Valentins Entscheidungen. Die Regeln stehen jetzt in `docs/SPEC.md` §12 und im Kopf von `src/styles/drawing.css`.

### Was je Vorschlag gemacht wurde

**Vorschlag 1, Teigkontur 1 px (Option A).** Teig hat jetzt überall die 1-px-Linie, auch in den kleinen Zeichnungen der Phasenspalte (Stockgare, Schnitt, Toast-Stücke, Ciabatta-Streifen). 2 px bleibt Gefäßen und Werkzeug vorbehalten (Kastenform, Blech). Datei: `src/components/StepDrawings.astro`.

**Vorschlag 2, ein Topf (Option B).** Der Topf im Equipment ist jetzt der Topf aus Grafik 05 und 06, als Ansicht gezeichnet: gleiche Proportion, gleicher Rand, gleiche Ösen, gleicher Knauf, der Laib gestrichelt darin. Die Ansicht wird aus derselben Geometrie abgeleitet (`POT_VIEW`). Dateien: `src/components/step-graphics/shared-pot.ts`, `src/components/EquipmentFigure.astro`.

**Vorschlag 3, Teig-Raster überall 6 px.** Das Raster ist nur noch in `DrawingPatterns.astro` definiert, einmal je Maßstab (1, 1,25 und 1,5 px pro Einheit). Eine Zeichnung sagt ihren Maßstab mit `drawing--scale-125` oder `drawing--scale-150`. Das Starterglas im Equipment hat damit 6 px statt 7,5 px. Die eigenen Raster-Kopien in 05 und 06 sind weg. Dateien: `DrawingPatterns.astro`, `drawing.css`, `EquipmentFigure.astro`, `05-gaerkorb-topf.astro`, `06-backen.astro`.

**Vorschlag 4, benannte Raster-Familie.** Es gibt zwei benannte Raster an einer Stelle: "Teig" (6 px) und "Mehl" (5 px, bisher nur in Grafik 07 versteckt). Als Regel steht fest, dass kein Raster enger als 4 px ist. Der Mehl-Finder ist nicht angefasst (siehe unten). Dateien: `DrawingPatterns.astro`, `drawing.css`, `07-starter-fuettern.astro`.

**Vorschlag 5, Maßstab in zwei Stufen (Option B).** "Typologie" mit 5 px pro cm für das Equipment, "Arbeit" mit 6 px pro cm für Arbeitsschritt-Grafiken und Arbeitsplan. Der Laib beim Einschnitt ist jetzt 120 px breit statt 160 px, genau so breit wie der Laib im Topf. Die Kastenform im Arbeitsplan ist von 5 auf 6 px pro cm gewachsen (129 statt 107,5 px). Datei: `StepDrawings.astro`.

**Vorschlag 6, ein gemeinsamer Pfeil.** Eine Definition in `src/components/step-graphics/shared-arrow.ts`: Linie 1 px, gefüllte Spitze 7 × 5 px. Alle Grafiken 01 bis 08 und die Zeichnungen im Arbeitsplan nutzen sie. Die vier alten Rechnungen sind entfernt. Im Arbeitsplan ist die Spitze jetzt gefüllt (Toast, Formen). Der Abstand zwischen den Ciabatta-Stücken ist kein Doppelpfeil mehr, sondern ein Maß mit Endstrichen wie im Equipment. Dateien: `shared-arrow.ts`, `shared-hand.ts`, `03-einrollen.geometry.ts`, alle Grafiken, `StepDrawings.astro`.

**Vorschlag 8, Teig im Zeitplan (Option B).** Teig im Zeitplan ist jetzt das Punktraster der Zeichnungen (6 px). Der Kühlschrank hat dieselben Punkte im 4-px-Abstand. Starter bleibt Schraffur, Ofen bleibt Tinte, Auskühlen bleibt weiß. Balken und Legende ändern sich gemeinsam. Sonst ist am Zeitplan nichts geändert. Dateien: `src/components/ScheduleBar.css`, `docs/SPEC.md` §1 und §6.

**Vorschlag 9, Hände (Option A).** Hände gibt es weiter nur in 01, 02 und 03b. Klinge, Löffel und Laschen bleiben ohne Hand. In 03b sind die Arme gekürzt: Das Bild ist 104 statt 140 px hoch und endet knapp unter dem Teig. Dateien: `08-rolle-spannen.astro`, `shared-hand.ts` (Regel im Kommentar).

**Vorschlag 11, Bildunterschriften.** Das siebenfach kopierte CSS für "Nummer | Wort" steht jetzt einmal in `src/components/step-graphics/step-frame.css`. Grafik 06 ist als bewusste Ausnahme benannt (zwei Zustände, keine Folge). Die Regel für Wörter im Bild steht in `drawing.css` und SPEC §12.

**Vorschlag 12, Strichlinien.** Die Strichlinie 3/2 am Löffel in 07 ist jetzt eine benannte Klasse `drawing__hidden--fine`, nur für sehr kurze Strecken. Dateien: `drawing.css`, `07-starter-fuettern.astro`.

**Vorschlag 13, ovaler Gärkorb.** Grafik 04 zeichnet den Korb jetzt mit 25 × 15 cm bei 6 px pro cm, also 150 × 90 px statt 180 × 144 px. Laib und Laschen sind daran angepasst. In der Grafik steht kein Maß. Datei: `04-vernaehen.astro`.

**Vorschlag 14, Papier-Füllung.** `drawing__paper` füllt über die Variable `--drawing-paper`. Das Equipment-Blatt setzt sie auf seinen eigenen Ton. Hände nutzen jetzt diese Klasse. Dateien: `drawing.css`, `EquipmentSheet.astro`, 01, 02, 08.

**Vorschlag 15, Bildsprachen benennen.** Die fünf Bildsprachen und Valentins benannte Ausnahmen (Krusten-Halbton, Schraffur im Stempel, Grauton für nicht backbare Brote) stehen in `docs/SPEC.md` §12.

**Schrift.** Die Temperatur in Grafik 06 ist jetzt 34 px (Größe der Phasennamen, `--fs-display-phase`) statt 48 px. Die Ausnahme in `tests/design.spec.ts` (M-03) ist gestrichen. Temperatur und Zeit kommen weiter von außen: neu über die Angabe `phases`, sonst wie bisher aus dem Backschritt des Rezepts. Die Zeichnung selbst ist für jedes Brot gleich.

### Geänderte sichtbare Texte

- Grafik 03b, Bild 3: "unten fassen und nach innen ziehen, so formt sich die kugel" → "unten fassen, nach innen ziehen". Bleibt Entwurf. Die Textalternative behält die lange Fassung.

Sonst ist kein Text geändert.

### Nicht angefasst, mit Grund

- **Pfeile der Randnotizen.** Sie sind handgezeichnet und gehören zur Bildsprache "Bleistift". Der Bericht nennt sie bewusst eine andere Familie, und SPEC §1 schreibt sie so vor. Ich habe sie gelassen. Wenn Valentin auch dort die gefüllte Spitze will, ist das eine kleine Änderung in `MarginNote.astro`.
- **Mehl-Finder** (Dateien von Agent Q): die 2-px-Kontur der Brote, die Strichlinie 2,5/2,5 des Platzhalters, die Etiketten mit 11, 10 und 9 px und der Mehlhaufen als zweite Darstellung von Mehl. Das betrifft die Vorschläge 1, 4, 7 und 12.
- **Arbeitsplan** (Agent U): Titelzeilen über zwei Folgen an einem Schritt (Vorschlag 11) und die Temperatur je Brot.
- **Maßstab von 03 und 03b.** Rolle und Kugel sind kleiner als 6 px pro cm gezeichnet, damit Hände und Pfeile ins Bild passen. Ein Umzeichnen wäre eine eigene Runde.
- **Grafik 07** bleibt ein Detail in freiem, größerem Maßstab.
- `dither-light.png` und `dither-mid.png` liegen noch in `public/assets/` und werden auf `/test/assets` gezeigt. Die Seite nutzt sie nicht mehr.
- Stipple-Laib und ASCII-Glas sind unangetastet.

### Annahmen

- Temperatur in 06 mit 34 px und nicht 40 px, weil sie dann so groß ist wie die Phasennamen und nicht größer.
- Kühlschrank im Zeitplan mit 4 px, der engsten erlaubten Stufe.
- Der Topf aus 05 und 06 ist 11,5 cm hoch gezeichnet. Im Equipment steht daran weiter Valentins Maß "11 cm".

### Screenshots

Alle in `.shots/stil-t/`, vorher und nachher, bei 1512 und 390: `vorher-…` und `nachher-…` mit `grafiken`, `br-01-arbeitsplan`, `br-01-zeitplan`, `br-05-arbeitsplan`, `br-05-zeitplan`, `starter`, `equipment`, dazu `test-schedule` und `test-assets`. Ausschnitt von 03b und 04: `nachher-ausschnitt-03b-04.png`.

### Prüfungen

Alles in der eigenen Kopie (`$TMPDIR/stil-t`), Stand HEAD `d521dbe` plus diese Änderungen.

- `npm run build`: läuft durch, 150 PDFs, keine Warnung.
- `npm run check`: 0 Fehler, 0 Warnungen.
- `npx prettier --check .`: sauber.
- `npm run test:content`: die vier erwarteten Negativtests bestehen.
- Playwright, ganze Suite: 3734 bestanden, 1154 übersprungen, 2 fehlgeschlagen. Die zwei waren die Bild-Baselines des Arbeitsplans von BR-01 (laptop und mobile). Ich habe die Differenzbilder angesehen: Sie zeigen genau die gewollten Änderungen (Teigkontur und kleinerer Laib in der Phasenspalte, niedrigeres Bild und kürzere Unterschrift in 03b, Temperatur in 06). Diese zwei Baselines sind erneuert, danach besteht `regression.spec.ts` ganz (24 bestanden).
- Angepasste Tests: `tests/design.spec.ts` (M-03 ohne Ausnahme für die Temperatur), `tests/step-drawings.spec.ts` (Teig 1 px, Laib 120 px), `tests/step-graphics.spec.ts` (Raster einmal auf der Seite statt je Plan).

### Offen für Valentin

- Sollen auch die Pfeile der handschriftlichen Randnotizen die gefüllte Spitze bekommen, oder bleiben sie handgezeichnet?
- Temperatur in Grafik 06: 34 px wie die Phasennamen, oder lieber 40 px?
- Topf: Ist "11 cm" die Höhe mit oder ohne Deckel? Gezeichnet ist der Topf ohne Deckel 11,5 cm hoch.
- Sollen 03 und 03b auf 6 px pro cm umgezeichnet werden (größerer Teig, engeres Bild)?
- Die Kastenform im Arbeitsplan ist jetzt größer. Passt das in der Phasenspalte?

## 24. Arbeitsplan

Stand 2026-12-20, Zweig `design/ideen`, nichts gepusht. Auftrag Punkt 4: Der Arbeitsplan ist neu gebaut. Jeder Schritt hat genau einen Ort für Bilder. An den Rezepttexten, Mengen, Zeiten und Temperaturen ist nichts geändert.

### Was sich geändert hat

- **Ein Bild pro Schritt, neben dem Text.** Am Laptop (1512) steht das Bild rechts neben dem Schritttext in einer festen Spalte von 192 px. Bei 1280 und am Handy steht es unter dem Text, vor der Dauer, weil der Text daneben zu schmal würde.
- **Ein „Bild“ ist ein einzelnes Bild einer Folge**, nicht die ganze Folge. Grund: Die ganze Folge (3 bis 5 Bilder) passt nur verkleinert neben den Text. Ein Einzelbild bleibt so groß, wie es gezeichnet ist. Linien bleiben 1 px und 2 px, der Maßstab bleibt 6 px pro cm (Stil-Runde, Punkt 5).
- **Punkte unter dem Bild.** Ein Punkt pro Bild, die Punkte einer Zeichnung stehen als Gruppe zusammen (zum Beispiel 3 Punkte Dehnen, 4 Punkte Falten, 1 Punkt Stockgare). Der Punkt des gezeigten Bilds ist gefüllt.
- **Handgriff über dem Bild.** Über jedem Bild steht in Versalien, welcher Handgriff es ist: „Dehnen“, „Falten (Coil Folds)“, „Vernähen“ … Die Bildunterschrift („2 | hochziehen“) bleibt.
- **Die Bilder laufen von selbst.** Alle 1,5 s kommt das nächste Bild, mit einer weichen Überblendung von 0,35 s (ein halber Takt der Seite). 1 s war zum Lesen der Unterschrift zu knapp. Alle Schritte im Bild wechseln im selben Takt, damit die Seite nicht flackert.
- **Wann die Bilder stehen bleiben.** Solange die Maus über dem Bild ist oder ein Punkt den Tastaturfokus hat, pausiert der Lauf. Ein Klick auf einen Punkt (oder eine Pfeiltaste) hält den Schritt an. Er läuft erst wieder, wenn der Schritt aus dem Bild gescrollt war und zurückkommt. Außerhalb des sichtbaren Bereichs läuft nichts.
- **Nichts springt.** Der Platz ist so hoch wie das höchste Bild des Schritts. Beim Wechsel bewegt sich nichts, auch nicht beim Laden.
- **Keine Dopplung mehr.** Die kleinen Zeichnungen unter der Tageszeit („mittags“) sind aus der Phasenspalte weg. Stockgare, Schnitt, Toast-Formen, Stückgare, Dellen und Teilen sind jetzt Bilder in derselben Reihe wie die Arbeitsschritt-Grafiken. Die Phasenspalte zeigt nur noch den Namen der Phase.
- **Tastatur und Screenreader.** Die Punkte sind echte Knöpfe in einer Gruppe („Bilder zu Schritt 060“), mit Namen wie „Dehnen, Bild 2 von 3“. Ein Tab-Stopp pro Schritt, Pfeiltasten wechseln, Pos1 und Ende springen. Fokus mit den Sucher-Ecken. Ein Screenreader liest alle Unterschriften der Reihe nach.
- **Weniger Bewegung gewünscht** (`prefers-reduced-motion`): kein Lauf, keine Überblendung, die Punkte gehen.
- **Ohne Skript und im Druck** stehen alle Bilder untereinander in Reihen, mit ihren Handgriff-Titeln, ohne Punkte.
- **PDFs:** weiter ohne Zeichnungen.
- **Starter-Seite:** Grafik 07 steht unverändert als Reihe von vier Bildern unter „So füttere ich ihn“. Dort ist Platz für die ganze Folge, und sie gehört zu keinem einzelnen Schritt.
- **Prüfseite `/test/grafiken`:** neu „09 Kneten“ und unten „Bilder am Schritt“ mit fünf echten Schritten.

### Länge des Arbeitsplans

Höhe der Arbeitsplan-Tabelle des gezeigten Plans, gemessen im Browser.

| Brot | 1512 vorher | 1512 nachher | 390 vorher | 390 nachher |
| --- | --- | --- | --- | --- |
| Weizenbrot, Über Nacht | 3486 px | 1930 px | 4943 px | 2965 px |
| Saatenbrot, Über Nacht | 3884 px | 2379 px | 5458 px | 3753 px |
| Toast, An einem Tag | 1439 px | 1622 px | 2411 px | 2588 px |
| Focaccia, An einem Tag | 1597 px | 1225 px | 2445 px | 1882 px |
| Ciabatta, An einem Tag | 1821 px | 1570 px | 2747 px | 2332 px |

Der Toast ist etwas länger geworden, weil er zwei Bilder dazubekommen hat (Kneten und Backen) und der Text neben dem Bild schmaler läuft.

### Welche Bilder an welchem Schritt stehen

Schrittnummern als „Über Nacht / An einem Tag“. In Klammern die Zahl der Bilder.

| Brot | Schritt | Bilder in dieser Reihenfolge |
| --- | --- | --- |
| Weizenbrot, Vollkornbrot | 060 / 050 | Dehnen (3), Falten (Coil Folds) (4), Stockgare (1) |
| Roggenmischbrot | 060 / 050 | Dehnen (3), Falten (Coil Folds) (4). Keine Stockgare-Zeichnung, weil der Schritt kein Ziel in Prozent nennt. |
| Weizenbrot, Vollkornbrot, Roggenmischbrot | 070 / 060 | Einrollen beim Formen (5), Auf der Arbeitsfläche spannen (5), Vernähen (3) |
| Weizenbrot, Vollkornbrot, Roggenmischbrot | 090 / 090 | Vom Gärkorb in den Topf (4), Schnitt (1), Backen (2) |
| Saatenbrot | 070 / 060 | Dehnen (3), Falten (Coil Folds) (4), Stockgare (1) |
| Saatenbrot | 080 / 070 | Einrollen beim Formen (5), Auf der Arbeitsfläche spannen (5) |
| Saatenbrot | 090 / 080 | Vernähen (3) |
| Saatenbrot | 110 / 110 | Vom Gärkorb in den Topf (4), Schnitt (1), Backen (2) |
| Toast | 050 / 040 | Kneten (1), die Knetmaschine aus dem Equipment |
| Toast | 060 / 050 | Dehnen (3), Stockgare (1) |
| Toast | 070 / 060 | Formen (1) |
| Toast | 090 / 070 | Stückgare (1) |
| Toast | 100 / 080 | Backen (1): 200 °C, die Toastform aus dem Equipment |
| Focaccia | 040 / 030 | Dehnen (3), Falten (Coil Folds) (4) |
| Focaccia | 070 / 050 | Dellen (1), Delle im Schnitt (1), Backen (1): 220 °C |
| Ciabatta | 060 / 050 | Dehnen (3), Falten (Coil Folds) (4), Stockgare (1) |
| Ciabatta | 090 / 060 | Teilen (1) |
| Ciabatta | 100 / 070 | Backen (2): 240 °C mit Dampf, 240 °C fertig backen |
| Baguette (nicht veröffentlicht) | 060 / 050 | Dehnen (3), Falten (Coil Folds) (4), Stockgare (1) |
| Baguette (nicht veröffentlicht) | 110 / 090 | Backen (2): 250 °C mit Dampf, 230 °C fertig backen |

Mehrfach verwendet: 01 Dehnen und 02 Falten stehen bei jedem Brot und in beiden Plänen, 06 Backen bei jedem Brot, die Knetmaschine und die Toastform kommen unverändert aus dem Equipment, das Starter-Glas aus 07 steht auch in der Objektkarte des Starters. Keine Kennung (id) kommt auf einer Seite doppelt vor, das prüft ein Test.

### Temperaturen (geprüft gegen die Rezeptdaten)

Alle vier Laibe backen bei derselben Temperatur: 250 °C mit Deckel, dann 220 °C ohne Deckel. Der Topf wird bei allen 50 min bei 250 °C vorgeheizt. Nur die Zeiten sind verschieden.

| Brot | mit Deckel, 250 °C | ohne Deckel, 220 °C | sonst |
| --- | --- | --- | --- |
| Weizenbrot | 20 min | 20–25 min | |
| Vollkornbrot | 20 min | 25–30 min | |
| Roggenmischbrot | 15–20 min | 25–30 min | die letzten 10 min ohne Topf auf dem Rost (nur im Text) |
| Saatenbrot | 20 min | 25–30 min | |

Die anderen Brote: Toast 200 °C, 35–40 min, in der Form mit Deckel. Focaccia 220 °C, 22–25 min, unterste Schiene. Ciabatta 240 °C, 10 min mit Dampf, dann 10–15 min ohne Wasserschale. Baguette 250 °C, 10 min mit Dampf, dann 230 °C etwa 12 min. Beide Pläne eines Brots nennen dieselben Werte.

### Ofen-Grafik bei Toast, Focaccia und Ciabatta

Grafik 06 zeigt den Gusstopf mit einem runden Laib. Das passt nicht zu Form und Blech. Die Zeichnung wird nicht pro Brot umgezeichnet, deshalb:

- **Toast:** Temperatur und Zeit aus dem Arbeitsplan, darunter die Toastform mit Deckel aus dem Equipment, unverändert (so wie die Knetmaschine bei „Kneten“).
- **Focaccia und Ciabatta:** nur Temperatur und Zeit, groß wie bei den Laiben, ohne Gefäß. Ein Blech gibt es als Zeichnung noch nicht, und den Topf dort zu zeigen wäre falsch.
- **Was eine Blech-Zeichnung bräuchte:** ein Backblech im Schnitt von der Seite im Maßstab 6 px pro cm, 2 px Linie. Darauf für die Focaccia der flache Teig in der Form, für die Ciabatta zwei Stücke nebeneinander. Für die Ciabatta zwei Zustände: mit Wasserschale (Dampf), dann ohne. Für das Baguette später dasselbe mit drei Stangen.

### Geänderte sichtbare Texte

Alle neuen Wörter sind Entwürfe (`TODO(valentin)`), auf der Seite steht „beschriftungen entwurf“ darunter.

| Wo | Alt | Neu |
| --- | --- | --- |
| über jedem Bild von 01 | (nichts) | „Dehnen“ |
| über jedem Bild von 02 | (nichts) | „Falten (Coil Folds)“ |
| über jedem Bild von 03 | (nichts) | „Einrollen beim Formen“ |
| über jedem Bild von 03b | (nichts) | „Auf der Arbeitsfläche spannen“ |
| über jedem Bild von 04 | (nichts, war nicht auf der Seite) | „Vernähen“ |
| über jedem Bild von 05 | (nichts) | „Vom Gärkorb in den Topf“ |
| über jedem Bild von 06 | (nichts) | „Backen“ |
| über der Knetmaschine | „kneten entwurf“ unter der Zeichnung (nur Prüfstand) | „Kneten“ darüber, „beschriftungen entwurf“ darunter |
| Stockgare-Zeichnung | „stockgare entwurf“ darunter | „Stockgare“ darüber, „beschriftungen entwurf“ darunter |
| Schnitt-Zeichnung | „schnitt entwurf“ | „Schnitt“ darüber, „beschriftungen entwurf“ darunter |
| Toast, Formen | „formen entwurf“ | „Formen“ darüber, „beschriftungen entwurf“ darunter |
| Toast, Stückgare | „stückgare entwurf“ | „Stückgare“ darüber, „beschriftungen entwurf“ darunter |
| Focaccia, Dellen | „dellen entwurf“ | „Dellen“ darüber, „beschriftungen entwurf“ darunter |
| Focaccia, Delle | „delle im schnitt entwurf“ | „Delle im Schnitt“ darüber, „beschriftungen entwurf“ darunter |
| Ciabatta, Teilen | „teilen entwurf“ | „Teilen“ darüber, „beschriftungen entwurf“ darunter |
| Ciabatta bei 0,5× und 0,75× | „nicht teilen entwurf“ | „Teilen“ darüber, „nicht teilen“ unter der Zeichnung, „beschriftungen entwurf“ |
| 01 bei Focaccia und Ciabatta | „schüssel ¼ drehen, beschriftungen entwurf“ | „schüssel ¼ drehen, 4–5× von allen seiten, beschriftungen entwurf“ |
| Toast, Backschritt | (keine Grafik) | „200 °C“, „35–40 min, mit deckel“ |
| Focaccia, Backschritt | (keine Grafik) | „220 °C“, „22–25 min, unterste schiene“ |
| Ciabatta, Backschritt | (keine Grafik) | „240 °C“, „10 min, mit dampf“ und „240 °C“, „10–15 min, fertig backen“ |
| Punkte, für Screenreader | (nichts) | Gruppe „Bilder zu Schritt 060“, Punkte „Dehnen, Bild 1 von 3“ … |
| 01 bei Focaccia und Ciabatta, für Screenreader | „… Danach die Schüssel um ein Viertel drehen.“ | „… Danach die Schüssel um ein Viertel drehen, 4–5× von allen Seiten.“ |
| 06 beim Toast, für Screenreader | (nichts) | „Die Toastform mit Deckel von der langen Seite.“ |
| 06 bei Focaccia, für Screenreader | (nichts) | „Backen: 22–25 min bei 220 °C, unterste schiene.“ |
| 06 bei Ciabatta, für Screenreader | (nichts) | „Backen: 10 min bei 240 °C, mit dampf, dann 10–15 min bei 240 °C, fertig backen.“ |
| Prüfseite, Kopfzeile | „interne prüfseite · arbeitsschritt-grafiken, noch nicht eingebaut“ | „interne prüfseite · arbeitsschritt-grafiken“ |
| Prüfseite | (nichts) | „09 Kneten“, „neu Bilder am Schritt“ |

### Annahmen

- Bildgröße: so groß wie gezeichnet, nicht hochskaliert. Sonst gälten die 1 px für Teig und die zwei Maßstabsstufen aus der Stil-Runde nicht mehr.
- Reihenfolge an einem Schritt nach dem Ablauf der Arbeit: Dehnen, Falten, dann die Stockgare. Am Backschritt 05, dann der Schnitt, dann 06. Der Schnitt steht damit nach „deckel drauf“ aus 05, weil 05 als Folge nicht geteilt wird.
- Takt 1,5 s statt 1 s.
- Punkte am Handy: eine Reihe, 44 px hoch, je nach Zahl der Bilder 22 bis 44 px breit. Bei 13 Bildern (Formschritt der Laibe) sind es 22 px Breite. Zwei oder drei Reihen mit vollen 44 px hätten mehr Platz gebraucht.
- Punkte am Laptop: 16 × 24 px. Beim Formschritt mit 13 Bildern stehen sie in zwei Zeilen.
- Die Toastform und die Knetmaschine stehen im Equipment-Maßstab (5 px pro cm) im Arbeitsplan, weil sie unverändert übernommen sind.
- Beim Wechsel der Menge bleibt der Platz der Ciabatta-Zeichnung gleich hoch (so hoch wie die höchste Fassung).

### Screenshots

Alle in `.shots/arbeitsplan-u/`, in `vorher/` und `nachher/`, darin `1512/` und `390/`:

- `br-01-arbeitsplan.png`, `br-04-arbeitsplan.png`, `br-05-arbeitsplan.png`, `br-06-arbeitsplan.png`, `br-07-arbeitsplan.png`: der ganze Arbeitsplan.
- `br-06-backschritt.png`, `br-07-backschritt.png`: der Backschritt.
- `starter.png`: die Starter-Seite.
- Nur in `nachher/`: `br-01-schritt-060-bild-1.png` und `br-01-schritt-060-bild-5.png`, ein Schritt mit seinen Punkten in zwei Zuständen.

### Prüfungen

Alles in der eigenen Kopie (`$TMPDIR/arbeitsplan-u`), Stand HEAD `7aa4daf` plus diese Änderungen.

- `npm run build`: läuft durch, 150 PDFs, keine Warnung.
- `npm run check`: 0 Fehler, 0 Warnungen, 1 Hinweis. Der Hinweis steht in `tests/objektkarte.spec.ts` (`webkitMaskImage` ist veraltet) und gehört zur Objektkarte, nicht zu dieser Arbeit.
- `npx prettier --check .`: sauber.
- `npm run test:content`: die vier erwarteten Negativtests bestehen.
- Playwright, ganze Suite: 3851 bestanden, 1175 übersprungen, 8 fehlgeschlagen. Sechs davon waren ein Test (M-01 in allen sechs Projekten): Die Überblendung hatte eine feste Dauer statt der Bewegungs-Tokens. Das ist behoben (`--dur-half`, `--ease-sweep`). Zwei waren die Bild-Baselines des Arbeitsplans von BR-01 (laptop und mobile). Ich habe die neuen Bilder angesehen: Sie zeigen genau den neuen Arbeitsplan. Diese zwei Baselines sind erneuert. Danach bestehen `design`, `regression`, `step-carousel`, `step-graphics` und `step-drawings` ganz. Die ganze Suite ist nach diesen zwei Korrekturen nicht noch einmal gelaufen.
- Neu: `tests/step-carousel.spec.ts`. Es prüft Punkte und Titel, Klick, Tastatur und Fokus, den Takt mit gestellter Uhr, Pause bei Maus und Fokus, Stopp nach Klick und Weiterlauf nach dem Zurückscrollen, weniger Bewegung, dass nichts springt (auch beim Laden), die Lage neben oder unter dem Text, die Punkte am Handy, keine doppelten Kennungen (Rezepte, Starter, Prüfseite), ohne Skript und Druck.
- Angepasst: `tests/step-graphics.spec.ts` (Orte je Brot mit 04, 09 und 06 bei Toast, Focaccia, Ciabatta; Temperaturen je Brot; „4–5× von allen Seiten“) und `tests/step-drawings.spec.ts` (Zeichnungen im Karussell statt in der Phasenspalte, Name als Titel).
- Der Bau bricht weiter ab, wenn ein Bild an einem Schritt steht, dessen Text es nicht nennt. Das gilt jetzt auch für Temperatur und Zeit der Backschritte von Toast, Focaccia, Ciabatta und Baguette.

### Offen für Valentin

- Bildgröße: Die Bilder sind so groß wie auf der Prüfseite (164 px breit). Sollen sie größer werden? Das ginge nur mit einer dritten Maßstabsstufe oder dickeren Linien.
- Takt: 1,5 s pro Bild. Passt das, oder lieber 1 s oder 2 s?
- Nach einem Klick bleibt der Schritt stehen, bis er aus dem Bild gescrollt war. Passt das, oder soll er nach ein paar Sekunden von selbst weiterlaufen?
- Focaccia und Ciabatta zeigen am Backschritt nur Temperatur und Zeit. Soll eine Blech-Zeichnung dazukommen (siehe oben)?
- Toast: Passt die Toastform aus dem Equipment unter der Temperatur?
- Starter-Seite: Grafik 07 bleibt als Reihe von vier Bildern. Oder soll sie auch ein Bild mit Punkten werden?
- Die Titel über den Bildern sind die Titel der Prüfseite. „Auf der Arbeitsfläche spannen“ und „Einrollen beim Formen“ sind lang. Sollen sie kürzer werden (zum Beispiel „Spannen“, „Einrollen“)?
- Reihenfolge am Backschritt: Soll der Schnitt vor „Vom Gärkorb in den Topf“ stehen statt danach?
- Handy: Bei 13 Bildern sind die Punkte 22 px breit (44 px hoch). Reicht das, oder lieber zwei Reihen?

## 25. Anhänger

Auftrag vom 2026-12-20, Punkt 1. Der Anhänger ist jetzt auf den echten Seiten eingebaut, nicht mehr nur auf der Testseite.

### Was sich geändert hat

Der Anhänger selbst:

- Er ist 232 px breit statt 256 px. Die Zeilen sind 37 px hoch statt 44 px, der Laib oben rechts ist 60 px breit statt 72 px, die Schnur ist 10 px kürzer.
- Kein Feld fehlt und kein Wert ist gekürzt. Name 20 px, Werte 11 px, Feldnamen 9 px, wie auf der Testseite vorher.
- Neigung 3°, Loch und Schnur links, Schwingen wie vorher. Bei „Bewegung reduzieren“ hängt er still.
- Je nach Zahl der Mehlanteile ist er 218 px oder 255 px hoch, mit Schnur, Nagel und Schwingen gemessen. Auf der Starterseite sind es 205 px.

Rezeptseiten ab 1260 px Breite (also bei 1280 und 1512):

- Der Anhänger hängt an der Überschrift, rechts neben Untertitel und Dauer. Das Schriftfeld in der Seitenspalte gibt es nicht mehr.
- Der Nagel sitzt direkt unter der Schrift der Überschrift, höchstens 12 px darunter und mindestens 8 px vor dem Ende der Zeile.
- Wo genau, hängt von der Überschrift ab:
  - Weizenbrot, Saatenbrot: unter der einen Zeile, nahe am Zeilenende.
  - Roggenmischbrot: unter der zweiten Zeile („mischbrot“), weil sie die lange ist.
  - Vollkornbrot, Sauerteig-Toast: unter der ersten Zeile. Der Anhänger hängt neben der kurzen zweiten Zeile („brot“, „Toast“).
  - Focaccia, Ciabatta: Die Überschrift ist kurz. Der Anhänger rückt nach links, bis der Nagel unter der Schrift sitzt.
- Der Anhänger ragt nicht ins Foto. Er endet 11 px vor dem Foto, bei Focaccia und Ciabatta 52 bis 83 px davor. Damit kann er auch keinen Laib verdecken, egal welches Foto später kommt.
- Der Untertitel endet 16 px links vom Anhänger. Dadurch bricht er an manchen Stellen ein Wort früher um. Bei 1512 sind es zwei bis drei Zeilen, bei 1280 zwei bis vier.
- Die Seite ist nicht länger geworden. Der Kopf ist bei jedem Rezept so hoch wie vorher, Stückliste und Arbeitsplan beginnen an derselben Stelle. Der Textblock im Kopf steht dafür etwas höher, weil der Anhänger zu ihm gehört und mit ihm zusammen mittig steht.
- Die Position ist reines CSS, kein Skript. Der Anhänger steht im Raster des Kopfs, deshalb kann er nicht auf Titel, Untertitel oder Dauer liegen. Das gilt bei jeder Fenstergröße, nicht nur bei den gemessenen.

Rezeptseiten unter 1260 px Breite:

- Am Handy hängt der Anhänger im Lauf der Seite, wo vorher das Schriftfeld stand, zwischen Mehl-Hinweis und Arbeitsplan. Das ist die Stelle aus der letzten Runde.
- An die Überschrift passt er am Handy nicht. Er würde das Foto um 220 bis 255 px nach unten schieben oder auf dem Laib liegen.
- Zwischen 768 und 1259 px hängt er in der Seitenspalte am unteren Rahmen der Stückliste. Dort ist die Textspalte neben dem Foto zu schmal für Untertitel und Anhänger nebeneinander.
- Am Handy fehlen objekt, plan und dauer wie bisher, weil sie direkt darüber stehen.

Starterseite:

- Derselbe Anhänger mit objekt und blatt. Das Glas ist unverändert das vierte Bild der Grafik 07, in derselben Größe wie vorher (60 %, am Handy 52 %).
- Ab 1260 px hängt er rechts neben der Überschrift, der Nagel auf Höhe der Großbuchstaben. Das Schriftfeld in der Seitenspalte gibt es nicht mehr.
- Der Nagel sitzt rund 91 px (bei 1512) und rund 118 px (bei 1280) rechts vom letzten Buchstaben. Näher geht es nicht, ohne den Untertitel schmaler zu machen. Dann bräuchte er eine Zeile mehr, und das Glas darunter stünde bei 1280 nicht mehr ganz im ersten Bildschirm.
- Unter 1260 px hängt er in der Seitenspalte unter dem Foto, wo vorher das Schriftfeld stand.

Werte:

- Die Werte wechseln weiter mit Plan, Variante und Menge.
- Im PDF kommt die Objektkarte nicht vor. Die 150 PDFs werden gebaut wie vorher.

### Testseite `/test/objektkarte/`

- Variante a ist entfernt.
- Die drei Vorschläge aus der letzten Runde sind entfernt, mit ihren 21 Unterseiten. Die Stelle ist entschieden.
- Die Seite zeigt jetzt den Anhänger allein (BR-01, BR-05, BR-07), sagt, wo er hängt, und zeigt die Tabelle der Messung. Jede Zeile verlinkt auf die echte Seite mit dieser Variante.

### Messung

Gemessen wird auf den echten Seiten, nicht auf einem Nachbau.

- Der Kasten des Anhängers enthält Karte, Schnur und Nagel an beiden Enden des Schwingens.
- Geprüft gegen den Kasten des Laibs im großen Foto, gegen Blattnummer, Titel, Untertitel, Dauer, Maßlinie, Mehl-Schalter, Variantentext, Stückliste, Anschnitt-Foto, Arbeitsplan und Navigation.
- Hat eine Variante kein Foto, zählt die ganze „foto folgt“-Fläche als Laib.
- Für alle 7 Rezepte, alle 15 Varianten und beide Pläne, bei 1512, 1280 und 390, jeweils mit und ohne Bewegung.
- Jede Seite einmal so, wie ein normaler Besuch sie zeigt, und jede Variante über `?variante=`. Seit der Vorauswahl aus Abschnitt 26 öffnen Weizenbrot und Vollkornbrot mit „foto folgt“. Beide Zustände sind gemessen.
- Ergebnis: überall „frei“. Der Anhänger verdeckt nichts.

| Rezept | Abstand zum Foto 1512 / 1280 | Abstand zum Untertitel 1512 / 1280 | Abstand zum Ende des Kopfs 1512 / 1280 |
|---|---|---|---|
| BR-01 Weizenbrot | 11 / 11 px | 51 / 49 px | 88 / 76 px |
| BR-02 Vollkornbrot | 11 / 11 px | 49 / 29 px | 112 / 94 px |
| BR-03 Roggenmischbrot | 11 / 11 px | 45 / 86 px | 16 / 7 px |
| BR-04 Saatenbrot | 11 / 11 px | 22 / 18 px | 70 / 57 px |
| BR-05 Sauerteig-Toast | 11 / 11 px | 103 / 64 px | 112 / 94 px |
| BR-06 Focaccia | 61 / 52 px | 24 / 46 px | 88 / 76 px |
| BR-07 Ciabatta | 83 / 73 px | 39 / 28 px | 88 / 76 px |
| ST-00 Starter | kein Foto | 21 / 21 px | 57 / 47 px |

Die Abstände gelten für die Variante, mit der die Seite öffnet. Der Abstand zum Untertitel ist der zur längsten Zeile.

Zusätzlich prüft ein Test elf andere Fenstergrößen von 1024 × 768 bis 2560 × 1300, darunter kurze und hohe Fenster und beide Seiten der Grenze bei 1260 px. Auch dort verdeckt der Anhänger nichts.

### Geänderte sichtbare Texte

Keine. Kein Feldname und kein Wert ist umformuliert, gekürzt oder weggefallen. Neu sind nur die internen Hinweise auf der Testseite, sie sind als Entwurf markiert.

### Annahmen

- Der Anhänger ragt nicht ins Foto, obwohl er dürfte. Neben dem Untertitel ist genug Platz, und so bleibt jedes künftige Foto frei.
- 232 px ist der „Tick kleiner“. Schmaler passt „Roggenmischbrot“ nicht mehr neben den Laib in eine Zeile.
- Die Grenze von 1260 px ist neu. Darunter ist die Textspalte neben dem Foto zu schmal.
- Die Breiten der Titelzeilen stehen je Rezept in `src/lib/objectTagPlacements.ts`. Aus ihnen rechnet das CSS die Stelle des Nagels. Heißt ein Rezept später anders, schlägt der Test fehl, bis die Breite nachgetragen ist. Ein Rezept ohne Eintrag bekommt den Anhänger unter dem Titel am Spaltenende.
- Bei Roggenmischbrot füllt der Anhänger den Platz unter dem Titel fast ganz. Er endet 16 px (1512) und 7 px (1280) über dem Strich unter dem Kopf.
- Die Seite enthält den Anhänger zweimal, einmal für breite und einmal für schmale Fenster. Sichtbar ist immer nur einer, der andere ist auch für Vorleseprogramme ausgeblendet.

### Screenshots

Alle in `.shots/anhaenger-w/`, vorher in `before/`, nachher in `after/`.

- Kopf der Seite bei 1512 und 390: `br-01-1512-kopf.png`, `br-01-390-kopf.png`, ebenso `br-02`, `br-05`, `br-06`, `br-07` und `starter`.
- Stelle der Karte bei 1512 und 390: `br-01-1512-karte.png`, `br-01-390-karte.png`, ebenso für die anderen. Bei 1512 zeigt das Nachher-Bild die Seitenspalte ohne Schriftfeld.
- Weizenbrot und Vollkornbrot mit Foto: `after/br-01-landbrot-1512-kopf.png`, `after/br-02-dunkel-1512-kopf.png`, beide auch mit `390`.
- Bei 1280: `after/br-01-1280-kopf.png`, `br-02-1280-kopf.png`, `br-03-1280-kopf.png`, `br-07-1280-kopf.png`, `starter-1280-kopf.png`.
- Roggenmischbrot, der engste Fall: `after/br-03-1512-kopf.png`.
- Schmale Fenster: `after/br-01-1024-seitenspalte.png`.
- Schwingen in vier Bildern über eine ganze Schwingung (0, 1,3, 2,6 und 3,9 s): `after/schwingen-1512-1-0ms.png` bis `schwingen-1512-4-3900ms.png`, ebenso mit `390`.
- Testseite ganz: `after/testseite-1512.png`, `after/testseite-390.png`.

Die Vorher-Bilder von Weizenbrot und Vollkornbrot zeigen noch die alte Vorauswahl mit Foto.

### Prüfungen

Geprüft in einer Kopie auf dem Stand nach den Rezepten (Abschnitt 26) und dem Mehl (Abschnitt 27), mit diesen Änderungen:

- `npm run build`: läuft durch, 150 PDFs, keine Warnung.
- `npm run check`: 0 Fehler, 0 Warnungen, 0 Hinweise.
- `prettier --check .`: sauber.
- `npm run test:content`: läuft durch (Exit 0, die vier erwarteten Gegenproben schlagen wie gewollt an).
- Ganze Playwright-Suite: 3901 bestanden, 1195 übersprungen, 4 fehlgeschlagen. Die vier sind Vergleichsbilder von BR-01, die gemeinsam erneuert werden: `recipe-br-01-laptop` und `recipe-br-01-mobile` (neue Vorauswahl und Anhänger) sowie `pdf-br-01-laptop` und `pdf-br-01-mobile` (nur Rezepte, Abschnitt 26; der Anhänger kommt im PDF nicht vor).
- `tests/objektkarte.spec.ts` misst jetzt die echten Seiten. Neu sind die Prüfung, dass der Nagel unter der Schrift sitzt, die elf weiteren Fenstergrößen und die Prüfung, dass beide Kopien des Anhängers Plan, Variante und Menge folgen.
- Angepasst, weil das Schriftfeld jetzt der schräge Anhänger ist und zweimal im Dokument steht: `tests/recipe.spec.ts`, `tests/round5.spec.ts`, `tests/bugs-b5.spec.ts`, `tests/design.spec.ts` (der Name auf der Karte ist 20 px statt 24 px).
- Vergleichsbild erneuert: `starter-laptop`. Der einzige Unterschied ist der neue Anhänger neben der Überschrift, alles andere liegt deckungsgleich.
- Nicht erneuert: `recipe-br-01-laptop` und `recipe-br-01-mobile`. Sie ändern sich auch durch die neue Vorauswahl und werden gemeinsam erneuert.

### Offen für Valentin

- Starterseite: Der Nagel sitzt 91 bis 118 px rechts vom Titel. Soll er näher heran, müsste der Untertitel schmaler werden und der Kopf würde 29 px höher. Dann rutscht das Glas bei 1280 × 800 unten aus dem ersten Bildschirm. Was ist dir wichtiger?
- Focaccia und Ciabatta: Der Untertitel ist dort schmaler als bei den anderen (bei 1280 vier Zeilen bei Ciabatta), weil der Anhänger unter die kurze Überschrift rückt. Passt das, oder soll der Anhänger dort rechts vom Titelende hängen wie beim Starter?
- Fenster zwischen 768 und 1259 px: Passt die Stelle am Rahmen der Stückliste?

## 26. Rezepte

Stand 2026-12-20, Zweig `design/ideen`, nichts gepusht. Punkt 4 deines Auftrags. Agent „Rezepte X“ (Opus).

### Was geändert ist

- **Vernähen.** Der Satz steht weiter im Formschritt von Weizenbrot, Vollkornbrot und Roggenmischbrot (also auch beim runden Gärkorb) und im Gärkorb-Schritt des Saatenbrots, in beiden Plänen. Er bleibt ein Entwurf.
  - Vorher: „Dann die Naht vernähen, also kleine Teiglaschen im Wechsel von links und von rechts über die Naht ziehen, vom hinteren bis zum vorderen Ende.“
  - Jetzt: „Dann den Teig im Wechsel von links und von rechts über die Naht ziehen.“
  - Grafik 04 steht weiter dort. Der Bau prüft jetzt die Worte „im Wechsel von links und von rechts über die Naht ziehen“ statt „Naht vernähen“.
  - Das PDF behält sein Kurzwort „…, vernähen“ (zum Beispiel „vorformen, 20 min ruhen, straff formen, naht oben in den gärkorb, vernähen“). Es ist die Abkürzung des Handgriffs auf dem Zettel, wie der Titel „Vernähen“ über Grafik 04, nicht der Satz im Schritt.
- **Toast, Zucker.** Der Zucker bleibt im Mischschritt („Das Kochstück mit Mehl, Haferdrink, Starter und Zucker mischen …“). Damit sich die Randnotiz am Knetschritt nicht widerspricht, nennt sie den Zucker nicht mehr. Sie bleibt ein Entwurf, in beiden Plänen.
  - Vorher: „salz, zucker und butter gebe ich meistens jeweils in 3 häppchen dazu, während alles knetet.“
  - Jetzt: „salz und butter gebe ich meistens jeweils in 3 häppchen dazu, während alles knetet.“
- **Ciabatta über Nacht.** Der Zeitplan rechnet die Stockgare mit 2,5 h statt 2 h. Der Schritt sagt weiter „2–3 h“, der Balken heißt weiter „3–4 h“ (ab dem Starter). Alles ab dem Ende der Stockgare rückt um 30 min nach hinten:
  - Stockgare-Ende und „in die dose, kühlschrank“: Tag 1 14:00 → 14:30
  - Kühlschrank bis: Tag 2 06:00 → 06:30
  - „teilen“ (Ende Akklimatisieren): 07:30 → 08:00
  - „ab in den ofen“: 08:10 → 08:40
  - aus dem Ofen: 08:33 → 09:03
  - Auskühlen bis: 09:10 → 09:40
  - Die Gesamtdauer bleibt „ca. 27 h“. Die Seite rechnet sie überall vom Füttern am Morgen bis der Laib aus dem Ofen kommt und rundet auf ganze Stunden: vorher 26,55 h, jetzt 27,05 h. Die „ca. 27,5 h“ aus Abschnitt 21 waren zu grob geschätzt.
- **Falten „4×“.** Unter Grafik 01 steht bei der Focaccia jetzt „schüssel ¼ drehen, insgesamt 4×, beschriftungen“ wie bei den Laiben (vorher „… 4–5× von allen Seiten, …“). Beim Baguette ebenso (vorher stand dort keine Zahl). Das Baguette ist noch nicht veröffentlicht, man sieht es also erst später. Nur das Ciabatta behält „4–5× von allen Seiten“.
  - Die Schritte nennen Runden, nicht Züge: Focaccia „3–4 Runden Dehnen und Falten“, Baguette „3 Runden“, PDF „3–4× falten“ und „3× falten“. „insgesamt 4×“ unter der Grafik zählt die Viertel-Drehungen einer Runde, also kein Widerspruch. Ich habe nur die Zeile unter der Grafik geändert.
- **Vorauswahl der Varianten.** Wer normal auf ein Rezept kommt, sieht die erste Variante der Knopfleiste. Nur ein Variantenlink (`?variante=…`) wählt eine andere. Die Reihenfolge der Knöpfe ist unverändert. Das gilt für den Ausgangszustand der Seite, das große Foto, das Krumenfoto, die Stückliste, das Schriftfeld, das Standard-PDF und den Hinweis unter den Knöpfen. `defaultVariant` ist aus den Daten und dem Schema entfernt. Beim Vollkornbrot (zwei Knopfreihen) ist die erste Variante die mit dem ersten Knopf jeder Reihe, „Hell“ und „Weizen“.

| Brot | öffnet jetzt mit | vorher | Foto |
| --- | --- | --- | --- |
| BR-01 Weizenbrot | Pain de Campagne | Landbrot | „foto folgt“ (Foto und Krume) |
| BR-02 Vollkornbrot | Hell mit Weizen | Dunkel mit Weizen + Dinkel | „foto folgt“ (Foto und Krume) |
| BR-03 Roggenmischbrot | Mischbrot | Mischbrot | Foto |
| BR-04 Saatenbrot | (eine Variante) | gleich | „foto folgt“ |
| BR-05 Toast | Buttertoast | Buttertoast | Foto |
| BR-06 Focaccia | (eine Variante) | gleich | „foto folgt“ |
| BR-07 Ciabatta | (eine Variante) | gleich | „foto folgt“ |

- Der Mehl-Finder und „Welches Mehl ergibt welches Brot?“ verlinken weiter jede Variante ausdrücklich, auch die erste (zum Beispiel `/rezepte/br-01-weizenbrot/?variante=herzhaft` für das Landbrot). Die Rezeptliste und das Menü verlinken ohne Variante und öffnen damit die erste.
- Die Standard-PDFs heißen weiter `br-01-weizenbrot.pdf` usw., zeigen jetzt aber die erste Variante. Das Landbrot-PDF heißt jetzt `br-01-weizenbrot-herzhaft.pdf`, das Vollkornbrot „Dunkel mit Weizen + Dinkel“ `br-02-vollkornbrot-standard.pdf`.

### Bilder

`.shots/rezepte-x/` (nicht im Repo), je `-1512-` und `-390-`, `vorher` und `nachher`:

- `br-01-hero-…`, `br-02-hero-…`, `br-03-hero-…`, `br-05-hero-…`: der erste Bildschirm ohne Variantenlink.
- `br-01-vernaehen-…`, `br-04-vernaehen-…`: der Schritt mit dem neuen Satz.
- `br-05-kneten-…`: der Knetschritt mit der Notiz.
- `br-06-dehnen-…`, `br-07-dehnen-…`: die Zeile unter Grafik 01.
- `br-07-nacht-zeitplan-…`: der Zeitplan über Nacht.

### Prüfungen

In der eigenen Kopie (`$TMPDIR/rezepte-x`), Stand HEAD `286ca30` plus diese Änderungen.

- `npm run build`: 150 PDFs, keine Warnung, kein „does not fit“.
- `npm run check`: 0 Fehler, 0 Warnungen, 0 Hinweise. `npx prettier --check .`: sauber.
- `npm run test:content`: die vier erwarteten Negativtests bestehen.
- Playwright: Die erste volle Runde (noch mit den alten Tests) zeigte 171 Fehler in 9 Dateien, alle wegen der neuen Vorauswahl, des neuen Satzes, der Toast-Notiz, „insgesamt 4×“ und der BR-01-Bilder. Die Tests sind angepasst: Wo ein Test das Landbrot oder „Dunkel mit Weizen + Dinkel“ meint (Fotos, Mengen, Dinkel-Notiz), öffnet er es jetzt über den Variantenlink. Die Tests der Vorauswahl prüfen jetzt Pain de Campagne und Hell mit Weizen.
- Vergleichsbilder (nach Ansicht der Diff-Bilder): `recipe-br-01-work-plan` (laptop, mobile: der kürzere Satz, die Zeilen darunter rücken hoch) ist erneuert und eingecheckt. `recipe-br-01` (laptop, mobile: „foto folgt“, Pain de Campagne gewählt) und `pdf-br-01` (laptop, mobile: Stückliste des Pain de Campagne) ändern sich auch durch den Anhänger (Agent W). Sie sind in meiner Kopie erneuert, aber nicht eingecheckt; der Orchestrator erneuert sie, wenn beide Änderungen drin sind. In der Kopie war `regression.spec.ts` danach dreimal hintereinander grün.
- Volle Suite in der Kopie nach den Anpassungen: 4013 bestanden, 1177 übersprungen, 0 fehlgeschlagen.

### Offen für Valentin

- Die Startseite (Rezeptliste) zeigt beim Weizenbrot weiter das Landbrot-Foto und beim Vollkornbrot das Foto von „Dunkel mit Weizen + Dinkel“. Die Seite selbst öffnet jetzt mit „foto folgt“. Soll das so bleiben?
- Weizenbrot: Der Pfeil der Notiz „welches mehl was ergibt? hier lang“ steht für den längsten Hinweis (alle Hinweise teilen sich eine Fläche, damit nichts springt). Beim kurzen Hinweis des Pain de Campagne zeigt er jetzt beim Öffnen knapp hinter das Textende. Soll er dem gezeigten Hinweis folgen? Das betrifft die Rezeptseite, die ein anderer Agent gerade umbaut.
- Toast: Das Dehnen dort ist eine Runde, unter Grafik 01 steht keine Zahl. Soll dort auch „insgesamt 4×“ stehen?

## 27. Mehl

Stand 2026-12-20, Zweig `design/ideen`, nichts gepusht. Punkt 5 deines Auftrags.

Bilder unter `.shots/mehl-y/` (nicht im Repo), `vorher-…` und `nachher-…`, je bei 1512 und 390 (das Blatt auch bei 1280):

- `…-zu.png`: das Blatt „Alles zum Mehl“ zugeklappt.
- `…-offen-mehle.png`, `…-offen-mehl-uebersicht.png`, `…-offen-mehl-vorrat.png`: je ein Teil offen.
- `…-1512-finder-hover-focaccia.png`: die Maus steht auf der Überschrift „Focaccia“.
- `…-390-finder-auge.png` (die ganze Brotliste am Handy), `…-390-finder-auge-titel.png` (Ausschnitt mit Saatenbrot, Focaccia und Ciabatta) und `nachher-390-finder-auge-offen.png` (das Auge an „Focaccia“ angetippt).

### 1. Saatenbrot, Focaccia, Ciabatta

- Die drei Brote haben keine Fotozeile. Fährt man mit der Maus über die Überschrift, erscheint darunter das gerahmte Vorschaubild, dasselbe wie an den Variantennamen. Mit der Tastatur erscheint es ebenso, sobald die Überschrift den Fokus hat.
- Die Überschrift bleibt der Link zur Rezeptseite.
- Am Handy steht das Auge rechts neben der Überschrift, in derselben Spalte wie die Augen der Varianten, 44 px groß zum Antippen. Ein Tipp öffnet das Bild über der Seite, mit dem X in der Ecke.
- Alle drei Brote haben noch kein Foto. Darum zeigen Vorschaubild und Auge im Moment „foto folgt“. Sobald ein Rezept ein Foto hat, erscheint es dort von selbst (dieselbe Regel wie auf der Rezeptseite).
- Die Überschriften der anderen Brote (Weizenbrot, Vollkornbrot, Roggenmischbrot, Toast) sind unverändert und zeigen kein Foto.
- Die Tüten am Handy sind unverändert.

Dabei aufgefallen und behoben: Auf einem Tablet (Touch, breite Liste) standen alle Augen eines Brotes übereinander in der oberen rechten Ecke des Brotes. Jetzt steht jedes Auge an seinem Namen, und jede Zeile ist dort 44 px hoch.

### 2. Überschrift von Teil 1

Teil 1 heißt jetzt „Meine Mehle“ (vorher „Mehle“).

### 3. Halbsatz, auch zugeklappt

- Unter jeder der drei Überschriften steht ein Halbsatz, der sagt, was der Teil ist. Er steht in der Zeile selbst und ist darum zugeklappt und aufgeklappt zu sehen.
- Zugeklappt steht er schwarz auf dem Blatt. Aufgeklappt wird die ganze Zeile der schwarze Balken, Überschrift und Halbsatz stehen hell darin, aus dem Plus wird das Kreuz. Der Unterschied zwischen zu und offen ist so deutlich wie vorher.
- Beim Auf- und Zuklappen verschiebt sich in der Zeile nichts. Geprüft bei 1512, 1280 und 390.
- Schrift: Fließtextschrift, 20 px am Laptop, 16 px am Handy (beide aus der Skala).
- Alle drei Halbsätze sind Entwürfe von mir und tragen am Ende die Marke „entwurf“. Pro Zeile steht nur eine Marke. Bei Teil 3 stand sie vorher unter dem Arbeitstitel, jetzt steht sie am Ende des Halbsatzes.

Die Halbsätze auf der Seite:

- „Meine Mehle“: „die Mehle, die ich gerade benutze, mit Mühle und Eiweiß“
- „Welches Mehl ergibt welches Brot?“: „jede Mehlmischung mit dem Brot, das daraus wird, und wie es schmeckt“
- „Was kann ich mit meinem Mehl backen?“: „auswählen, welche Mehle zu Hause stehen, und sehen, welche Brote damit gehen“

### 4. Neue Vorschläge für die Überschriften von Teil 2 und 3

Nicht eingebaut. Auf der Seite stehen weiter die bisherigen Überschriften. Jeweils Überschrift und Halbsatz, alles Entwürfe von mir.

Teil 2, bisher „Welches Mehl ergibt welches Brot?“:

- a) „Welches Mehl für welches Brot?“, welche Mehle in welches Brot kommen und wie es dann schmeckt
- b) „Jedes Brot und sein Mehl“, alle Brote mit ihrer Mehlmischung und ihrem Geschmack
- c) „Anderes Mehl, anderes Brot“, dasselbe Rezept mit anderem Mehl und was dabei herauskommt
- d) „So schmeckt welches Mehl“, was jedes Mehl im Brot ausmacht, mit Foto der Krume

Teil 3, bisher „Was kann ich mit meinem Mehl backen?“ (Arbeitstitel):

- a) „Was kann ich heute backen?“, auswählen, welches Mehl da ist, und sehen, welche Brote damit gehen
- b) „Passendes Brot finden“, Mehle auswählen, die zu Hause stehen, und die Brote dazu sehen
- c) „Brote für mein Mehl“, die Brote, die mit dem Mehl gehen, das ich zu Hause habe
- d) „Welches Brot passt zu meinem Mehl?“, Mehl auswählen und sehen, welches Brot damit geht

### Geänderte sichtbare Texte

- Überschrift Teil 1: „Mehle“ → „Meine Mehle“.
- Neu unter „Meine Mehle“: „die Mehle, die ich gerade benutze, mit Mühle und Eiweiß“ mit der Marke „entwurf“.
- Neu unter „Welches Mehl ergibt welches Brot?“: „jede Mehlmischung mit dem Brot, das daraus wird, und wie es schmeckt“ mit der Marke „entwurf“.
- Neu unter „Was kann ich mit meinem Mehl backen?“: „auswählen, welche Mehle zu Hause stehen, und sehen, welche Brote damit gehen“. Die Marke „entwurf“ steht jetzt am Ende dieses Halbsatzes statt unter der Überschrift.
- Nur für Screenreader, neu: „Foto von Saatenbrot ansehen“, „Foto von Focaccia ansehen“, „Foto von Ciabatta ansehen“ (Auge) und „Foto: Saatenbrot“, „Foto: Focaccia“, „Foto: Ciabatta“ (Bild über der Seite). Das ist dasselbe Muster wie bei den Varianten.

### Annahmen

- Das Vorschaubild hängt unter der Überschrift, wie bei den Varianten unter den Namen. Focaccia und Ciabatta stehen in der letzten Reihe. Dort ragt das Bild am Laptop unten über den Rand des Blatts hinaus (siehe `nachher-1512-finder-hover-focaccia.png`).
- Eine Zeile trägt höchstens eine Marke „entwurf“, auch wenn Überschrift und Halbsatz beide Entwürfe sind.
- `docs/TEXTE.md` ist nicht neu erzeugt. Dort steht Teil 1 noch als „Mehle“, und die Halbsätze fehlen.

### Prüfungen

Alles in der eigenen Kopie (`$TMPDIR/mehl-y`), Stand HEAD `286ca30` plus diese Änderungen.

- `npm run build`: läuft durch, 150 PDFs, keine Warnung.
- `npm run check`: 0 Fehler, 0 Warnungen, 0 Hinweise im Quelltext.
- `npx prettier --check .`: sauber.
- `npm run test:content`: die vier erwarteten Negativtests bestehen.
- Playwright, ganze Suite: 4018 bestanden, 1188 übersprungen, 8 fehlgeschlagen. Keiner der acht gehört zum Mehl. Sieben stehen in `tests/round5.spec.ts`: Meine Kopie hatte dort schon die noch nicht eingecheckten Prüfungen der Rezept-Arbeit (Vorauswahl, Zucker beim Toast), aber nicht deren Quelltext. Mit dem eingecheckten Stand plus meinen zwei Zeilen besteht `round5` ganz (338 bestanden). Der achte ist die Zeitmessung des Zeitplans (`tests/schedule.spec.ts`, laptop), sie besteht beim zweiten Lauf.
- Neu in `tests/home.spec.ts`: Vorschaubild an der Überschrift von Saatenbrot, Focaccia und Ciabatta (Maus und Tastatur, Link bleibt, „foto folgt“, das Bild hängt unter der Überschrift), das Auge an der Überschrift am Handy (44 px, in der Spalte der anderen Augen, öffnet und schließt, Fokus kehrt zurück), der Halbsatz zugeklappt und aufgeklappt bei 1512, 1280 und 390 (Farben, Schriftgröße, nichts verschiebt sich, Kontrast), die Augen am Tablet.
- Angepasst: `tests/home.spec.ts` (15 statt 12 Fotos und Augen), `tests/round5.spec.ts` und `tests/faq-accordion.spec.ts` (Überschrift „Meine Mehle“).
- Vergleichsbilder: keines erneuert, keines hat sich geändert.

### Offen für Valentin

- Welche Überschriften sollen Teil 2 und Teil 3 bekommen (siehe Vorschläge)?
- Passen die drei Halbsätze, oder willst du sie selbst schreiben?
- Der Halbsatz unter „Meine Mehle“ sagt fast dasselbe wie der erste Satz im aufgeklappten Teil („Das sind die Mehle, die ich gerade benutze. Alle Werte sind pro 100 g.“). Soll einer der beiden anders lauten oder wegfallen?
- Vorschaubild bei Focaccia und Ciabatta: Darf es unten über das Blatt hinausragen, oder soll es in der letzten Reihe über der Überschrift erscheinen?

## 28. Arbeitsplan mit Kasten

Stand 2026-12-20, Zweig `design/ideen`, nichts gepusht. Auftrag Punkt 2: Die Bildfolge steht in einem Kasten ganz rechts, statt Punkten gibt es Pfeile, nach einem Klick läuft die Folge von selbst weiter. An den Rezepttexten, Mengen, Zeiten, Temperaturen und an den Zeichnungen selbst ist nichts geändert.

### Was sich geändert hat

- **Kasten.** Jede Bildfolge steht in einem Kasten. Er ist gebaut wie das Equipment-Blatt: 2 px Rahmen in Tinte, Papierton als Grund, eckig. Innen 10 px Rand, am Handy 8 px.
- **Ort am Laptop (1512).** Der Kasten steht ganz rechts im Arbeitsplan, bündig mit der rechten Kante der Tabelle, direkt unter der Dauer seines Schritts. Er ragt aus der Textspalte über die Dauerspalte. So bleiben alle Dauern in einer Spalte rechts oben in der Zeile lesbar, und der Text muss nur dem Rest des Kastens ausweichen.
- **Der Text läuft wieder breiter.** Neben einem Kasten ist die Textspalte jetzt 359 px breit, vorher waren es 255 px. Schritte ohne Bild sind unverändert breit (471 px). Die volle Breite neben dem Kasten geht nicht: Die Tabelle ist 816 px breit, Phase, Nummer und Dauer brauchen ihren Platz. Die Alternative wäre der Kasten unter dem Text, dann wird der Plan deutlich länger.
- **Ort bei 1280.** Dort ist die Tabelle zu schmal. Der Kasten steht unter dem Text, der Text hat die ganze Spalte.
- **Ort am Handy.** Der Kasten steht unter dem Text und vor der Dauer, so breit wie die Textspalte. Die Pfeile stehen links und rechts vom Bild, die Position steht oben rechts neben dem Titel. So braucht der Kasten keine eigene Zeile für die Bedienung und ist die kompakteste Fassung.
- **Handy quer (844 × 390).** Dort ist Platz neben dem Text. Der Kasten steht rechts neben dem Text in seiner Zelle, oben bündig mit der ersten Zeile, mit den Pfeilen links und rechts vom Bild.
- **Pfeile statt Punkte.** Es gibt keine Punkte mehr, also auch nie zwei Reihen. Zwei Knöpfe „zurück“ und „weiter“ mit dem Pfeil der Zeichnungen (1 px Linie, gefüllte Spitze 7 × 5 px). Nach dem letzten Bild kommt das erste.
- **Position.** „2 / 8“ in Mono 10 px zählt über alle Bilder des Schritts. Der Titel über dem Bild sagt weiter, welcher Handgriff es ist.
- **Fuß des Kastens am Laptop.** Drei Felder mit dünnen Linien, wie ein Schriftfeld: Pfeil, Position, Pfeil. 28 px hoch. Beim Überfahren wird das Feld schwarz.
- **Größe am Handy.** Jeder Pfeil ist 44 px breit und so hoch wie das Bild (mindestens 44 px).
- **Takt.** Weiter 1,5 s mit weicher Überblendung. Nach einem Klick bleibt das Bild **5 s** stehen, dann läuft die Folge von selbst weiter. Weil alle Folgen im selben Takt wechseln, sind es 5 bis 6,5 s.
- **Pause.** Wie bisher pausiert die Folge, solange die Maus über dem Kasten ist oder ein Pfeil den Tastaturfokus hat. Eine Ausnahme: Nach einem Klick läuft sie nach den 5 s weiter, auch wenn die Maus noch auf dem Pfeil liegt. Sonst würde am Laptop nach einem Klick nie etwas weiterlaufen. Sie pausiert wieder, sobald die Maus den Kasten verlässt und zurückkommt.
- **Tastatur.** Beide Pfeile sind Tab-Stopps. Pfeiltasten blättern, Pos1 und Ende springen. Fokus mit den Sucher-Ecken, im Feld.
- **Screenreader.** Die Knöpfe heißen „Vorheriges Bild“ und „Nächstes Bild“, die Gruppe „Bilder zu Schritt 060“. Nach einem Schritt von Hand wird „Bild 2 von 8: Dehnen“ angesagt. Beim Lauf von selbst wird nichts angesagt.
- **Weniger Bewegung gewünscht:** kein Lauf, keine Überblendung, die Pfeile gehen.
- **Nichts springt.** Der Kasten ist so hoch wie das höchste Bild des Schritts. Das Feld der Position ist so breit wie sein längster Stand („13 / 13“), damit die Pfeile nie wandern. Ein Test misst das.
- **Eine Breite pro Plan.** Ein Kasten ist 188 px breit (Bild 164 px). Hat ein Plan eine breitere Zeichnung, sind alle Kästen dieses Plans so breit: Toast 215 px (Form mit Maß), Focaccia 201 px (Delle im Schnitt).
- **Bildgröße.** Unverändert, so groß wie gezeichnet. Kleiner hätte die Linien und den Maßstab verändert.
- **Kürzere Titel.** „Einrollen“ und „Spannen“ über den Bildern. Die Prüfseite `/test/grafiken` behält die langen Namen als Namen der Zeichnungen.
- **Starter-Seite.** Grafik 07 ist jetzt dieselbe Bildfolge im Kasten mit Pfeilen, unter „So füttere ich ihn“. Das Glas in der Objektkarte ist eine eigene Kopie von Bild 4 und sieht aus wie vorher. Ein Test prüft Bild, Ausschnitt und Größe.
- **Ohne Skript und im Druck:** alle Bilder stehen in Reihen im Kasten, ohne Pfeile. Der Kasten steht dann unter dem Text.
- **Unverändert:** Reihenfolge am Backschritt, Toastform am Backschritt, Temperatur mit 34 px, Grafiken 03 und 03b.

### Länge des Arbeitsplans

Höhe der Tabelle des gezeigten Plans, im Browser gemessen. „Vorher“ ist der Stand nach den Rezeptänderungen aus Abschnitt 26.

| Brot | 1512 vorher | 1512 nachher | 390 vorher | 390 nachher |
| --- | --- | --- | --- | --- |
| Weizenbrot, Über Nacht | 1851 px | 1826 px | 2942 px | 2870 px |
| Toast, An einem Tag | 1622 px | 1773 px | 2588 px | 2675 px |
| Ciabatta, An einem Tag | 1570 px | 1500 px | 2332 px | 2308 px |

Der Toast ist länger geworden. Er hat fünf Schritte mit kurzem Text und Bild. Dort bestimmt der Kasten die Zeilenhöhe, und der Kasten beginnt jetzt unter der Dauer und hat einen Rahmen.

### Geänderte sichtbare Texte

Neue Wörter sind Entwürfe (`TODO(valentin)`).

| Wo | Alt | Neu |
| --- | --- | --- |
| über den Bildern von 03 im Arbeitsplan | „Einrollen beim Formen“ | „Einrollen“ |
| über den Bildern von 03b im Arbeitsplan | „Auf der Arbeitsfläche spannen“ | „Spannen“ |
| unter dem Bild | Punkte, ein Punkt pro Bild | zwei Pfeile und die Position, zum Beispiel „1 / 8“ |
| Starter-Seite, über Grafik 07 | (nichts) | „Starter füttern“ und „1 / 4“ |
| Knöpfe, für Screenreader | „Dehnen, Bild 1 von 3“ … (ein Name pro Punkt) | „Vorheriges Bild“, „Nächstes Bild“ |
| Ansage nach einem Klick, für Screenreader | (nichts) | „Bild 2 von 8: Dehnen“ (Zahl und Titel je nach Bild) |
| Starter-Seite, Gruppe für Screenreader | (nichts) | „Bilder zu „Starter füttern““ |
| Prüfseite, „Bilder am Schritt“ | (nichts) | „Starter · Starter füttern“ |

### Annahmen

- Ort des Kastens unter der Dauer statt links oder rechts von ihr. Stünde die Dauer links vom Kasten, spränge sie in Zeilen mit Bild nach links.
- 5 s Wartezeit nach einem Klick.
- Der Klick hebt die Maus-Pause auf (siehe oben).
- Position zählt über alle Bilder des Schritts („1 / 13“ beim Formen der Laibe), nicht pro Zeichnung.
- Am Handy stehen einzelne Bilder (ohne Pfeile) in der Mitte des Kastens, damit sie so stehen wie die Bilder mit Pfeilen.
- `docs/SPEC.md`, Abschnitt „Pictures at a work-plan step“, ist an den Kasten und die Pfeile angepasst.

### Screenshots

Alle in `.shots/arbeitsplan-z/`, in `vorher/` und `nachher/`, darin `1512/` und `390/`:

- `br-01-arbeitsplan.png` (Über Nacht), `br-05-arbeitsplan.png`, `br-07-arbeitsplan.png`: der ganze Arbeitsplan.
- `starter.png`: die Starter-Seite.
- `br-01-schritt-060-bild-1.png` und `br-01-schritt-060-bild-5.png`: ein Schritt mit seinem Kasten in zwei Zuständen.
- Nur in `nachher/`: `1512/br-01-schritt-060-fokus-und-hover.png` (Maus auf dem linken Pfeil, Tastaturfokus auf dem rechten), `br-01-schritt-060-bei-1280.png` und `br-01-schritt-060-handy-quer-844.png`.

### Fragen an dich

- Passt der Kasten unter der Dauer, oder soll er lieber unter dem Text stehen (Text in voller Breite, Plan länger)?
- Passen 5 s Wartezeit nach einem Klick?
- Soll über Grafik 07 auf der Starter-Seite „Starter füttern“ stehen, oder reicht die Überschrift „So füttere ich ihn“?

## 29. Fehlende und falsche Grafiken

Stand 2026-12-20, Zweig `design/ideen`, nichts gepusht, Agent „Grafik AE“. Auftrag Punkt 3 und die Topfhöhe (Frage 17). An Rezepttexten, Mengen, Zeiten und Temperaturen ist nichts geändert. Die Übersicht aller Grafiken steht in `docs/grafik-uebersicht.md`.

### Was sich geändert hat

- **Stockgare, neu gezeichnet.** Vorher standen zwei Teigkugeln ohne Gefäß oben links im Kasten. Jetzt steht die Schüssel aus „Dehnen“ und „Falten“ im Schnitt, im selben Rahmen und auf derselben Grundlinie. Beim Wechsel von „Falten“ zu „Stockgare“ bleibt die Schüssel also stehen, nur der Teig steigt.
  - Der Teig ist bis zum Ziel des Brots gestiegen. Die Strichlinie zeigt den Teig am Anfang, wie in Grafik 06 (Strichlinie heißt „vorher“).
  - Das Ziel („+50 %“) hängt an einem blauen Maß rechts neben der Schüssel.
  - Die Höhe ist gerechnet: Die Schüssel fasst bis zur neuen Linie das 1,5-fache Volumen. In dieser Schüssel sind +50 % nur 6 px, das ist ehrlich und zeigt, warum man den Anstieg in einer weiten Schüssel schlecht sieht.
  - Bei einer Spanne („+30–40 %“) ist die Mitte gezeichnet. Die beiden Enden lägen 1 px auseinander.
  - Ein Pfeil kommt in der Zeichnung nicht vor. Das Wort „start“ ist entfallen.
- **Schnitt, an der richtigen Stelle.** Vorher stand er als eigenes Bild „Schnitt“ nach „deckel drauf“. Der Schritttext sagt aber „stürzen, leicht bemehlen und oben etwa 1 cm tief schräg einschneiden“, und erst danach kommt der Deckel. Der Schnitt ist deshalb jetzt Bild 4 von „Vom Gärkorb in den Topf“: 1 Laib im Gärkorb, 2 umdrehen, 3 einschneiden, **4 wie der Schnitt sitzt**, 5 Deckel drauf, dann „Backen“. Die Zahl der Bilder am Schritt bleibt 7.
  - Er ist als Einzelheit im doppelten Maßstab gezeichnet (12 px pro cm). Im normalen Maßstab ist der Schnitt nur 6 px tief, das Maß war kaum zu lesen. Grafik 07 ist schon so eine Einzelheit in größerem Maßstab.
  - Zu sehen ist die linke Hälfte des Laibs mit Bruchlinie, die Mittellinie, der Schnitt (2 px) und das blaue Maß „1 cm“.
  - Das Maß kommt weiter aus dem Schritttext. Der Bau bricht ab, wenn der Schritt es nicht nennt.
- **Focaccia, Backen.** Neu: die Form im Schnitt über die kurze Seite (20 cm), darin die Focaccia mit ihren Dellen. Form 2 px, Teig 1 px mit Raster. Die lange Seite (30 cm) wäre 180 px breit und passt nicht in das Bild.
- **Ciabatta, Backen.** Neu, zwei Bilder. Bild 1: ein Stück von der Seite auf dem Blech, darunter die Wasserschale, drei dünne Pfeile für den Dampf. Bild 2: ohne Schale, das Stück ist höher, die Strichlinie zeigt es vor dem Backen. Es ist ein Stück von der langen Seite, die anderen liegen dahinter. So stimmt das Bild bei jeder Menge.
- **Temperatur und Zeit** kommen bei beiden wie bisher aus dem Arbeitsplan. Der Bau prüft jetzt auch, dass der Schritt Blech, Wasserschale und das Herausnehmen nennt.
- **Topf, 11 cm.** Der Topf ist in 05, 06 und im Equipment 11 cm hoch statt 11,5 cm. Die 11 cm stehen in deiner Liste (I-05, Ikea VARDAGEN). Der gebackene Laib in 06 ist dafür 9 cm statt 9,6 cm hoch und bleibt 1 cm unter dem Rand.
- **Quadratisches Bild.** Alle neuen Bilder passen in 164 × 164 px und haben genau eine Unterschrift. An Kasten und Bildfolge selbst ist nichts geändert.
- **Prüfseite `/test/grafiken`:** neu „Stockgare“ mit drei Zielen, „Backen in der Form (Focaccia)“, „Backen auf dem Blech (Ciabatta)“ und der Backschritt der Focaccia als Bildfolge.

### Geänderte sichtbare Texte

Neue Wörter sind Entwürfe (`TODO(valentin)`).

| Wo | Alt | Neu |
| --- | --- | --- |
| Stockgare, im Bild | „start“ und „+50 %“ | „+50 %“ |
| Stockgare, Unterschrift | (nichts) | „1 \| bis +50 % volumen“ (je Brot mit seinem Ziel) |
| Laibe, Backschritt, Titel über dem Schnitt | „Schnitt“ | „Vom Gärkorb in den Topf“ |
| Laibe, Backschritt, Unterschrift am Schnitt | (nichts) | „4 \| 1 cm tief, schräg“ |
| Grafik 05, letztes Bild | „4 \| deckel drauf“ | „5 \| deckel drauf“ |
| Grafik 05, für Screenreader | „Vier Bilder: … wird schräg eingeschnitten. Der Deckel kommt drauf.“ | „Fünf Bilder: … wird schräg eingeschnitten. Der Schnitt sitzt links neben der Mitte und geht 1 cm tief. Der Deckel kommt drauf.“ |
| Focaccia, Backen, für Screenreader | „Backen: 22–25 min bei 220 °C, unterste schiene.“ | „Die Form im Schnitt von der Seite, darin die Focaccia mit ihren Dellen.“ |
| Ciabatta, Backen, für Screenreader | „Backen: 10 min bei 240 °C, mit dampf, dann 10–15 min bei 240 °C, fertig backen.“ | „Das Blech im Schnitt von der Seite, darauf ein Stück Ciabatta. Im ersten Bild steht darunter die Wasserschale, Dampf steigt auf. Im zweiten Bild ist die Schale weg und das Stück ist höher.“ |
| Prüfseite | (nichts) | „neu Stockgare“, „neu Backen in der Form (Focaccia)“, „neu Backen auf dem Blech (Ciabatta)“, „BR-06 · 050 · Focaccia, Backen“ |

Temperatur und Zeit unter den neuen Blech-Bildern sind unverändert („220 °C“, „22–25 min, unterste schiene“, „240 °C“, „10 min, mit dampf“, „10–15 min, fertig backen“).

### Annahmen

- Der Schnitt ist ein Bild von Grafik 05 und kein eigenes Bild mehr. So bleibt die Folge am Stück und die Nummern laufen durch.
- Die Einzelheit im doppelten Maßstab ist eine dritte Größe neben den zwei Maßstabsstufen. `docs/SPEC.md` §12 nennt sie jetzt als Einzelheit, wie Grafik 07.
- Maße ohne Vorgabe: Ciabatta 25 cm lang und 3,5 cm hoch, gebacken 5 cm. Focaccia-Form 20 cm breit und 4 cm hoch, Teig 2,5 cm. Wasserschale 16 cm breit. Nirgends steht ein Maß im Bild.
- Die Wasserschale steht unter dem Blech auf dem Ofenboden. Der Schritt nennt keinen Ort.
- `docs/SPEC.md` §12 ist nachgezogen (Topfhöhe, Blech, Stockgare, Schnitt, quadratisches Bild).
- Zwei kleine Änderungen außerhalb meiner Dateien, weil sie nötig waren: in `EquipmentFigure.astro` die Maßlinie des Topfs (eine Zahl), in `StepCarousel.astro` zwei Angaben an die Zeichnungen. Am Aussehen von Kasten und Bildfolge ist nichts geändert.

### Offene Punkte aus der Übersicht

Die ganze Liste steht in `docs/grafik-uebersicht.md`. Kurz:

- **Passt nicht in ein Quadrat:** Grafik 05 (186 px hoch), Grafik 07 (184 px hoch), Vernähen (166 px hoch), Stückgare beim Toast (191 px breit), Delle im Schnitt (177 px breit). Die Zeile „22–25 min, unterste schiene“ ist breiter als 164 px.
- **Noch nicht im Stil:** Formen, Stückgare, Dellen, Delle im Schnitt und Teilen haben keine Grundlinie und keine Unterschrift „Nummer | Wort“. Dellen ist mit 5 statt 6 px pro cm gezeichnet, Teilen ist nicht maßstäblich.
- **Aus dem Equipment übernommen:** Knetmaschine und Toastform (5 px pro cm, Ansicht).
- **Fehlt:** beim Baguette (nicht veröffentlicht) Formen, Schnitte und Blech. Kleine Vorschläge: Fingerprobe, Focaccia in der Form, Saatenbrot in den Leinsamen.

### Screenshots

Alle in `.shots/grafik-ae/`, in `vorher/` und `nachher/`, darin `1512/` und `390/`:

- `stockgare-br-01.png`, `stockgare-br-02.png` (Spanne), nur nachher auch `stockgare-br-07.png`.
- `focaccia-backen.png`, `focaccia-dellen.png`.
- `ciabatta-backen-bild-1.png`, `ciabatta-backen-bild-2.png`.
- `br-01-schnitt.png`: vorher das Bild „Schnitt“, nachher Bild 4 von Grafik 05.
- `br-01-topf-05-bild-1.png` bis `-bild-4.png` (nachher bis `-bild-5.png`), `br-01-topf-06-bild-1.png`, `-bild-2.png`: der Topf.
- `toast-backen.png`: unverändert, zum Vergleich.
- `test-grafiken.png`: die Prüfseite.

### Prüfungen

Alles in der eigenen Kopie (`$TMPDIR/grafik-ae`), Stand HEAD `f6e2816` plus diese Änderungen.

- `npm run build`: läuft durch, 150 PDFs, keine Warnung.
- `npm run check`: 0 Fehler, 0 Warnungen, 1 Hinweis (der bekannte in `tests/objektkarte.spec.ts`).
- `npx prettier --check .`: sauber.
- `npm run test:content`: die vier erwarteten Negativtests bestehen.
- Playwright, ganze Suite: 3937 bestanden, 1205 übersprungen, 0 fehlgeschlagen.
- Keine Baseline erneuert. Die Bild-Baselines des Arbeitsplans zeigen das erste Bild jeder Folge, und das ist unverändert.
- Angepasst: `tests/step-drawings.spec.ts` (Stockgare in der Schüssel, Volumen nachgerechnet, kein eigenes Bild „Schnitt“), `tests/step-graphics.spec.ts` (Schnitt als Bild 4 von 05 bei allen vier Laiben und beiden Plänen, Form und Blech mit Strichstärken und Dampf, Topf 11 cm, Laib unter dem Rand), `tests/step-carousel.spec.ts` (Prüfseite).

### Fragen an dich

- Passt der Schnitt als vergrößerte Einzelheit ohne Topf, oder soll er im Topf im normalen Maßstab stehen (dann ist das Maß nur 6 px hoch)?
- Stockgare: Der Anstieg ist ehrlich gerechnet und deshalb klein (6 px bei +50 %). Soll er so bleiben oder deutlicher gezeichnet werden?
- Ciabatta: Passt ein Stück von der langen Seite, oder möchtest du die Stücke im Querschnitt sehen? Dann ändert sich das Bild mit der Menge.
- Wo steht deine Wasserschale im Ofen? Gezeichnet ist sie unter dem Blech auf dem Boden.
- Sollen Formen, Stückgare, Dellen, Delle im Schnitt und Teilen als Nächstes genauso angeglichen werden wie die Stockgare?

## 30. Kasten im Arbeitsplan

Stand 2026-12-20, Zweig `design/ideen`, nichts gepusht. Auftrag: dein Nachtrag zum Kasten. An Rezepttexten, Mengen, Zeiten und Temperaturen ist nichts geändert.

### Was sich geändert hat

- **Quadratisches Bild auf hellem Grund.** Jedes Bild steht mittig in einem Quadrat von 192 px, auf dem Papierton der Blätter (`--sheet`). Das Quadrat ist auf der ganzen Seite gleich groß.
- **Warum 192 px und nicht 164 px.** Fünf Zeichnungen sind größer als 164 px: Grafik 05 (186 px hoch), Grafik 07 (184 px hoch), Vernähen (166 px hoch), Stückgare vom Toast und Delle im Schnitt (breiter). Bei 192 px passen alle in ihrer gezeichneten Größe. Keine Zeichnung ist verkleinert, die Maßstäbe (6 px und 5 px pro cm) stimmen weiter.
- **Dunkler Streifen darunter.** Grund in Tinte, Schrift im Papierton. Oben steht der Handgriff („Dehnen“, Display 16 px), darunter klein die Beschriftung des Bildes („rand greifen“, Mono 10 px).
- **Warum der Handgriff im Streifen steht und nicht über dem Kasten.** So ist der Kasten ein geschlossenes Ding, um das nur noch die Pfeile stehen. Außerdem haben einige Bilder keine eigene Beschriftung (Kneten, Formen, Stückgare vom Toast, Teilen, Dellen, Delle im Schnitt). Ihr Streifen wäre sonst leer.
- **Keine Bildnummer mehr.** „1 |“ vor der Beschriftung ist weg. Unter dem Kasten steht schon „2 / 8“, zwei Zählungen wären eine zu viel.
- **Backen.** Die Temperatur steht weiter groß (34 px) im Bild über dem Gefäß. Die Zeitzeile („20 min, mit deckel“) ist die Beschriftung im Streifen.
- **Was weg ist.** Alle Zusatzzeilen und überall die Zeile „beschriftungen entwurf“. Die Liste steht unten Wort für Wort. Die Entwürfe sind im Quelltext weiter mit `TODO(valentin)` markiert.
- **Pfeile außerhalb, unter dem Kasten.** Eine Zeile so breit wie der Kasten: Pfeil links, „2 / 8“ in der Mitte, Pfeil rechts. Am Laptop sind die Knöpfe 44 × 28 px, am Handy 44 × 44 px und direkt unter dem Kasten. Ein Kasten mit nur einem Bild hat keine Pfeile.
- **Größe des Kastens.** 196 px breit, überall. Hoch ist er 247 px, mit einer zweizeiligen Beschriftung 262 px. Vorher war er 188 px breit (Toast 215 px, Focaccia 201 px).
- **Text am Laptop (1512).** Neben dem Kasten ist die Textspalte 351 px breit. Vorher waren es 359 px, beim Toast 332 px und bei der Focaccia 346 px.
- **Ort.** Unverändert: bei 1512 ganz rechts unter der Dauer, bei 1280 und am Handy unter dem Text. Am Handy ist der Kasten jetzt 196 px breit und steht links bündig, vorher war er so breit wie die Textspalte.
- **Starter-Seite.** Derselbe Kasten für Grafik 07. Das Glas im Anhänger ist Pixel für Pixel gleich geblieben (Vergleich der Bildschirmfotos bei 1512 und 390).
- **Ohne Skript und im Druck.** Alle Bilder stehen in Reihen, jedes als eigener Kasten mit seinem dunklen Streifen, ohne Pfeile. Der Streifen bleibt auch auf Papier dunkel.
- **Unverändert:** Takt 1,5 s, 5 s Pause nach einem Klick, Pause unter der Maus und bei Tastaturfokus, kein Lauf und keine Überblendung bei „weniger Bewegung“, Tastatur, Namen für Screenreader, Reihenfolge am Backschritt, Toastform, Grafiken 03 und 03b.
- **Nichts springt.** Rahmen, heller Grund und dunkler Streifen gehören dem Kasten selbst. Bei der Überblendung wechseln nur Zeichnung und Wörter.

### Eine Zeichnung habe ich angefasst

- **Stückgare vom Toast.** Das Maß „1,5–2 cm“ stand rechts neben der Maßlinie und war schon vorher am Rand abgeschnitten („1,5–2 c“). Im Quadrat hätte es 7 px über den Rand geragt. Es hängt jetzt an der blauen Maßlinie auf einer kleinen Ablage über der Form, so wie „+50 %“ bei der Stockgare. Form, Teig und Maß selbst sind gleich.
- **Stockgare und Ciabatta.** „+50 %“ und „teigkarte“ waren am rechten Rand 2 bis 5 px angeschnitten, weil die Breite der Schrift zu klein gerechnet war. Das stimmt jetzt. Ein Test prüft bei allen Rezepten und beiden Plänen, dass kein Wort abgeschnitten ist und keine Zeichnung aus dem Quadrat ragt.

### Höhe des Arbeitsplans

Gemessen am ganzen Arbeitsplan, in px.

| Seite | 1512 vorher | 1512 nachher | 390 vorher | 390 nachher |
| --- | --- | --- | --- | --- |
| BR-01 über Nacht | 1880 | 1778 | 2913 | 3000 |
| BR-05 Toast | 1826 | 2075 | 2718 | 3027 |
| BR-06 Focaccia | 1319 | 1393 | 1881 | 2056 |
| BR-07 Ciabatta | 1668 | 1635 | 2465 | 2583 |
| Starter, „So füttere ich ihn“ | 1555 | 1509 | 1796 | 1808 |

- BR-01 wird am Laptop 102 px kürzer und am Handy 87 px länger.
- **Der Toast wird deutlich länger** (249 px am Laptop, 309 px am Handy). Er hat fünf Schritte mit Bild und vier davon mit nur einem kleinen Bild (Knetmaschine, Formen, Stückgare, Backen). Diese Kästen waren vorher 155 bis 204 px hoch und sind jetzt 247 px. Das ist der Preis für ein Quadrat, das überall gleich groß ist. Kleiner geht es nur, wenn alle Zeichnungen verkleinert werden.

### Entfernte und geänderte sichtbare Texte

Entfernt, überall:

- „beschriftungen entwurf“ unter jeder Zeichnung (01 bis 09, Stockgare, Formen, Stückgare, Teilen, Dellen, Delle im Schnitt).
- Die Bildnummern „1 |“, „2 |“ … vor jeder Beschriftung.

Entfernt bei Dehnen (Grafik 01):

- „schüssel ¼ drehen, insgesamt 4×, beschriftungen entwurf“ (Weizenbrot, Vollkornbrot, Roggenmischbrot, Saatenbrot, Focaccia, Baguette).
- „schüssel ¼ drehen, 4–5× von allen seiten, beschriftungen entwurf“ (Ciabatta).
- „schüssel ¼ drehen, beschriftungen entwurf“ (Toast).

Entfernt bei Backen auf der Prüfseite:

- „zeiten aus BR-01, beschriftungen entwurf“.

Geändert:

- Stockgare: „1 | bis +50 % volumen“ → „bis +50 % volumen“ (ebenso mit den anderen Zielen).
- Der Handgriff („Dehnen“, „Falten (Coil Folds)“, „Einrollen“ …) steht nicht mehr einmal über dem Bild, sondern im dunklen Streifen jedes Bildes. Der Wortlaut ist gleich.
- Nur für Screenreader, Grafik 01: „Danach die Schüssel um ein Viertel drehen, insgesamt viermal.“ → „Danach die Schüssel um ein Viertel drehen.“ (bei der Focaccia stand dort „…, insgesamt 4×.“, bei der Ciabatta „…, 4–5× von allen Seiten.“).

Geblieben sind die Wörter in den Zeichnungen: „naht oben“, „heiß“, „1 cm“, „+50 %“, „start“, „1,5–2 cm“, „naht unten“, „bis zum boden“, „federt zurück“, „teigkarte“, „abstand“, „naht“, „wasser“, „mehl“, „starter“, „×2“. Geblieben ist auch „nicht teilen“ bei der Ciabatta in halber und dreiviertel Menge, jetzt als Beschriftung im Streifen.

### Bildschirmfotos

In `.shots/kasten-af/`, jeweils `vorher-…` und `nachher-…`, bei 1512 und 390:

- `br01-1512.png`, `br01-390.png`: BR-01 über Nacht, ganzer Arbeitsplan.
- `br01-box-1-1512.png`, `br01-box-5-1512.png` (und `-390`): ein Kasten in zwei Zuständen, Bild 1 „Dehnen“ und Bild 5 „Falten (Coil Folds)“.
- `br05-…`, `br06-…`, `br07-…`: Toast, Focaccia, Ciabatta.
- `starter-…`: die Starter-Seite ab „So füttere ich ihn“. `starter-jar-…`: das Glas im Anhänger.
- Nur nachher: `nachher-pruefseite-1512.png` (`/test/grafiken`), `nachher-br01-ohne-js-1512.png` und `-390.png` (ohne Skript).

### Prüfungen

Alles in der eigenen Kopie (`$TMPDIR/kasten-af`), Stand HEAD `0c49355` plus diese Änderungen.

- `npm run build`: läuft durch, 150 PDFs, keine Warnung.
- `npm run check`: 0 Fehler, 0 Warnungen, 0 Hinweise.
- `npx prettier --check .`: sauber.
- `npm run test:content`: die vier erwarteten Negativtests bestehen.
- Playwright, ganze Suite: 3944 bestanden, 1203 übersprungen, 1 fehlgeschlagen. Der eine ist `tests/round7.spec.ts` „43. Vollkorn variant boxes“ im Projekt `laptop-reduced`. Er hat mit dem Kasten nichts zu tun und besteht einzeln 18 von 18 Mal (wackelt unter Last).
- Erneuerte Baselines, nach Blick auf die Unterschiedsbilder: `recipe-br-01-work-plan-laptop-darwin.png` und `recipe-br-01-work-plan-mobile-darwin.png`. Die Unterschiede liegen in den drei Kästen und im Text, der danach anders umbricht. Die Baselines der Starter-Seite sind unverändert und bestehen.
- Angepasst: `tests/step-carousel.spec.ts` (Quadrat, Streifen, Pfeile unter dem Kasten, 44 px am Handy, ein neuer Test für alle Rezepte: nichts verkleinert, nichts abgeschnitten, nichts ragt heraus; ohne Skript; Druck), `tests/step-graphics.spec.ts` und `tests/step-drawings.spec.ts` (Beschriftung im Streifen, keine Zusatzzeilen, kein „entwurf“). `tests/design.spec.ts` brauchte keine Änderung: Die Schriftgrößen des Kastens (16 px und 10 px) stehen in der Skala, der Test besteht.
- Die Prüfung im Build verlangt bei Dehnen nicht mehr „pro Runde 4 Züge“ im Schritttext, weil die Zeichnung die Zahl nicht mehr nennt.

### Fragen an dich

- Passt der Handgriff im dunklen Streifen, oder soll dort nur die kleine Beschriftung stehen und der Handgriff über den Kasten?
- Der Toast-Plan wird durch das einheitliche Quadrat rund 250 px länger. Ist das in Ordnung?
- „naht unten“ steht als Wort in der Zeichnung „Formen“ vom Toast, mit einer kleinen Hinweislinie. Ich habe es dort gelassen. Soll es weg, oder als Beschriftung in den Streifen?
- Bei „Spannen“ und am Ende von „Starter füttern“ ist die Beschriftung zweizeilig, der Kasten ist dort 15 px höher. Soll ich dir kürzere Wörter vorschlagen?
- `docs/grafik-uebersicht.md` nennt noch Bilder als „zu hoch für ein Quadrat“. Mit 192 px passen jetzt alle. Die Übersicht gehört nicht zu meinen Dateien, sie müsste nachgezogen werden.

## 31. Kleine Zeichnungen im Stil

Stand 2026-12-20, Zweig `design/ideen`, nichts gepusht, Agent „Grafik AG“. Dein Auftrag: „Ja, alle kleinen Zeichnungen (Formen, Stückgare, Dellen, Delle im Schnitt, Teilen) an den Stil angleichen, alles einheitlich.“ An Rezepttexten, Mengen, Zeiten und Temperaturen ist nichts geändert. Die Übersicht steht in `docs/grafik-uebersicht.md`.

### Was jetzt für alle fünf gilt

- Jede Zeichnung steht im Rahmen der Familie (164 px breit) und passt in ihrer gezeichneten Größe ins Quadrat von 192 px.
- Ein Schnitt steht auf einer Grundlinie. Eine Ansicht von oben hat keine, so wie „Einrollen“ und „Vernähen“.
- Jedes Bild hat eine Zeile Beschriftung im dunklen Streifen. Keine ist zweizeilig.
- Teig 1 px mit Raster, Form und Teigkarte 2 px, Backpapier 1 px, der gemeinsame Pfeil.
- Ein Wort bleibt nur im Bild, wenn es an einer Hinweislinie einen Punkt oder ein Werkzeug benennt („naht unten“, „teigkarte“, „abstand“, das Maß „1,5–2 cm“).

### Was sich je Zeichnung geändert hat

- **Formen (Toast).** Die Form steht auf einer Grundlinie. „naht unten“ bleibt im Bild, wie von dir freigegeben. Die Form ist mit 6 px pro cm gezeichnet. Die Reihe darüber (drei Stücke, Streifen, Rolle) ist ein Schema ohne Maßstab und steht jetzt mittig über der Form.
- **Stückgare (Toast).** Dieselbe Form an derselben Stelle auf derselben Grundlinie. Das Wort „start“ ist weg, die Strichlinie heißt „vorher“ wie bei der Stockgare. Das blaue Maß „1,5–2 cm“ hängt weiter auf seiner Ablage.
- **Eine Grundlinie im Toast-Plan.** Die Grundlinie der Form liegt im Quadrat auf derselben Höhe wie die Grundlinie der Schüssel bei „Dehnen“ und „Stockgare“.
- **Dellen (Focaccia).** Die Form ist mit 6 statt 5 px pro cm gezeichnet und steht hochkant (20 × 30 cm, 120 × 180 px). So ist sie genau so breit wie die Form im Schnitt beim Backen danach. Eine Reihe mit vier Dellen steht dort, wo der Schnitt seine vier Dellen zeigt. Es sind 25 Dellen statt 28.
- **Delle im Schnitt (Focaccia).** Zwei Bilder statt einem, so wie in der Übersicht vorgeschlagen. Es ist eine Einzelheit im doppelten Maßstab (12 px pro cm), wie der Schnitt bei den Laiben. Der Teig ist 2,5 cm dick und links und rechts mit einer Bruchlinie abgebrochen. Bild 1 zeigt den Finger bis zum Boden, mit einem Pfeil. Bild 2 zeigt die Delle danach, die gedrückte Delle ist gestrichelt. Die zwei Wörter stehen jetzt im Streifen.
- **Teilen (Ciabatta).** Zwei Bilder statt einem, beide von oben. Bild 1 zeigt den Teig mit der Teigkarte im letzten Schnitt. Bild 2 zeigt die Stücke mit Abstand auf dem Backpapier. Vorher stand beides ohne Maßstab übereinander. Der Kasten hat dadurch jetzt Pfeile und „1 / 2“.
- **Teilen folgt weiter der Menge.** Bei 0,5× und 0,75× bleibt der Teig ganz, bei 0,75× ist das eine Stück größer. Bei 1,5× sind es drei Streifen, bei 2× vier. Bei 2× stehen die vier Stücke enger, damit sie auf ein Backpapier passen.
- **Prüfseite `/test/grafiken`:** neu die fünf Zeichnungen mit allen Bildern in einer Reihe, dazu der Schritt „Ciabatta, Teilen“ als Bildfolge.

### Geänderte sichtbare Texte

Neue Wörter sind Entwürfe (`TODO(valentin)`).

| Wo | Alt | Neu |
| --- | --- | --- |
| Toast, Formen, Streifen | (nichts) | „3 stücke eng aufrollen“ |
| Toast, Stückgare, im Bild | „1,5–2 cm“ und „start“ | „1,5–2 cm“ |
| Toast, Stückgare, Streifen | (nichts) | „1,5–2 cm unter dem rand“ |
| Focaccia, Dellen, Streifen | (nichts) | „mit geölten fingern“ |
| Focaccia, Delle im Schnitt, Bild 1 | „bis zum boden“ im Bild | „bis zum boden“ im Streifen |
| Focaccia, Delle im Schnitt, Bild 2 | „federt zurück“ im Bild | „federt zurück“ im Streifen |
| Focaccia, Backschritt, Zähler | „1 / 3“ | „1 / 4“ |
| Ciabatta, Teilen, Bild 1, Streifen | (nichts), bei 0,5× und 0,75× „nicht teilen“ | „in 2 streifen“, bei 1,5× „in 3 streifen“, bei 2× „in 4 streifen“. „nicht teilen“ bleibt. |
| Ciabatta, Teilen, Bild 2, Streifen | (nichts) | „auf backpapier heben“ |
| Ciabatta, Teilen, unter dem Kasten | (nichts) | Pfeile und „1 / 2“ |
| Prüfseite | (nichts) | „neu Formen (Toast)“, „neu Stückgare (Toast)“, „neu Dellen (Focaccia)“, „neu Delle im Schnitt (Focaccia)“, „neu Teilen (Ciabatta)“, „BR-07 · 060 · Ciabatta, Teilen“ |

Unverändert im Bild: „naht unten“, „teigkarte“, „abstand“.

### Annahmen

- **Zwei Bilder bei „Teilen“.** Im Maßstab passen Schnitt und Stücke nicht zusammen in ein Quadrat. Deshalb zwei Bilder.
- **Maßstab 3 px pro cm bei „Teilen“.** Das ist eine neue, dritte Stufe: die halbe Arbeitsstufe. Mit 6 px pro cm wäre der Teig der doppelten Menge breiter als das Quadrat.
- **Backpapier statt Blech.** Das Rechteck in Bild 2 war als Blech gezeichnet (2 px, runde Ecken). Der Schritt sagt aber „auf Backpapier heben“. Es ist jetzt ein Bogen Backpapier (1 px, eckig).
- **Maße ohne Vorgabe:** Ciabatta-Streifen 10 × 22 cm, Stück nach dem Ziehen 9 × 25 cm, Teigkarte 12 cm, Backpapier 46 × 37 cm. Focaccia-Form 20 × 30 cm, Teig 2,5 cm, Finger 1,6 cm. Nirgends steht ein Maß im Bild.
- **Keine Grundlinie unter Ansichten von oben** (Dellen, Teilen). So halten es auch „Einrollen“ und „Vernähen“.
- Der Bau prüft jetzt zusätzlich, dass der Schritt „Rand“, „Mit geölten Fingern“ und „auf Backpapier heben“ sagt.
- `docs/SPEC.md` §12 ist nachgezogen (Maßstäbe, größte Zeichnungen, die fünf Zeichnungen). Die Datei stand nicht in meiner Liste, die Änderung war aber nötig, damit die Regeln stimmen.

### Kürzere Beschriftungen, nur Vorschläge

Auf der Seite ist davon nichts geändert. In eine Zeile passen 24 Zeichen.

| Bild | Jetzt | Vorschlag A | Vorschlag B |
| --- | --- | --- | --- |
| Spannen, Bild 1 | „teig mit beiden händen umfassen“ | „mit beiden händen fassen“ | „teig umfassen“ |
| Spannen, Bild 2 | „über die fläche zu sich ziehen“ | „zu sich ziehen“ | „über die fläche ziehen“ |
| Spannen, Bild 3 | „unten fassen, nach innen ziehen“ | „unten nach innen ziehen“ | „nach innen ziehen“ |
| Spannen, Bild 4 | „etwas drehen, wiederholen“ | „drehen, wiederholen“ | „drehen und nochmal“ |
| Starter füttern, Bild 4 | „gummiband an den stand, warten bis ×2“ | „gummiband, warten bis ×2“ | „warten bis ×2“ |
| Focaccia, Backen | „22–25 min, unterste schiene“ | „22–25 min, ganz unten“ | „22–25 min, unten“ |

Die neuen Beschriftungen aus dieser Runde sind alle einzeilig.

### Screenshots

Alle in `.shots/grafik-ag/`, bei 1512 und 390, vorher und nachher. Das Muster ist `<name>-<breite>-vorher.png` und `<name>-<breite>-nachher.png`. Mit `-zeile` am Ende ist es die ganze Zeile im Arbeitsplan.

- `toast-formen`, `toast-stueckgare`, `focaccia-dellen`.
- `focaccia-delle-schnitt`: nachher `-bild-1` und `-bild-2`.
- `ciabatta-teilen`: nachher `-bild-1` und `-bild-2`. Dazu `ciabatta-teilen-0.5`, `-1.5` und `-2` für die anderen Mengen, und `ciabatta-teilen-0.75-1512-nachher-zeile.png`.
- `pruefseite-1512-nachher.png`, `pruefseite-390-nachher.png`: die Prüfseite.

### Prüfungen

Alles in der eigenen Kopie (`$TMPDIR/grafik-ag`), Stand HEAD `355d930` plus diese Änderungen. Die Arbeit von Agent AH lief gleichzeitig und ist darin nicht enthalten.

- `npm run build`: läuft durch, 150 PDFs, keine Warnung.
- `npm run check`: 0 Fehler, 0 Warnungen, 3 Hinweise.
- `npx prettier --check .`: sauber.
- `npm run test:content`: die vier erwarteten Negativtests bestehen.
- Playwright, ganze Suite: 3945 bestanden, 1203 übersprungen, 0 fehlgeschlagen.
- Keine Baseline erneuert. Die Bild-Baselines zeigen BR-01 und die Starter-Seite, dort steht keine der fünf Zeichnungen.
- Angepasst: `tests/step-drawings.spec.ts` (Grundlinie auf der Höhe der Schüssel, Form an derselben Stelle, Maßstäbe, Strichstärken, einzeilige Beschriftung, zwei Bilder bei Delle im Schnitt und Teilen, Stücke je Menge), `tests/step-graphics.spec.ts` (Zahl der Bilder), `tests/step-carousel.spec.ts` (Prüfseite).

### Fragen an dich

- Passen die neuen Beschriftungen: „3 stücke eng aufrollen“, „1,5–2 cm unter dem rand“, „mit geölten fingern“, „in 2 streifen“, „auf backpapier heben“?
- Teilen: Sind zwei Bilder in Ordnung, und ist Backpapier statt Blech richtig?
- Teilen bei 0,5× und 0,75×: Bild 1 zeigt nur den ganzen Teig mit „nicht teilen“. Soll das Bild dort bleiben?
- Dellen: Die Form steht hochkant und füllt das Quadrat fast ganz (oben und unten 4 px). Passt das, oder lieber quer?
- Formen: Die Reihe über der Form ist ein Schema ohne Maßstab. Soll sie bleiben?
- Welche der kürzeren Beschriftungen möchtest du?

## 32. Anhänger am Starter, Überschriften im Mehl-Teil

Stand 2026-12-20, Zweig `design/ideen`, nichts gepusht. Zwei Punkte aus deinen Antworten auf den letzten Bericht.

### 1. Anhänger auf der Starterseite

Du hast geschrieben: „Die Position muss nochmal angepasst werden. Mir gefällt nicht, dass rechts so viel Platz ist.“

Was jetzt anders ist, bei 1280 und 1512 (ab 1260 px Breite):

- Der Kopf ist eine Zeile: Überschrift, Anhänger, Untertitel.
- Der Anhänger hängt direkt hinter „Starter“. Der Nagel sitzt 39 px hinter dem letzten Buchstaben, vorher 91 px (1512) und 118 px (1280). Näher geht es nicht, sonst liegt die geneigte Karte auf dem R.
- Der Untertitel steht rechts vom Anhänger, auf Höhe der Großbuchstaben der Überschrift. Er ist so breit wie vorher und hat weiter vier Zeilen.
- Rechts im Kopf bleiben 227 px frei (1512) und 173 px (1280). Vorher waren es rechts vom Anhänger 602 px und 522 px.
- Der Kopf ist rund 50 px (1512) und 40 px (1280) niedriger. Das Glas rückt entsprechend nach oben und steht bei 1280 × 800 mit 56 px Luft im ersten Bildschirm (vorher 16 px).

Warum so: Unter der Überschrift, wie bei Focaccia und Ciabatta, wäre der Kopf rund 90 px höher geworden, und das Glas hätte bei 1280 × 800 nicht mehr in den ersten Bildschirm gepasst. Neben der Überschrift war der Untertitel im Weg. Deshalb steht er jetzt rechts vom Anhänger und füllt den Platz, der leer war.

Unverändert:

- Die Zeichnung im Anhänger (das Glas aus Grafik 07), Größe, Neigung und Schwingen.
- Unter 1260 px Breite (also 1024 und Handy): Überschrift, darunter der Untertitel, der Anhänger hängt in der Seitenspalte unter dem Foto.
- Die Rezeptseiten. Die neue Regel gilt nur für einen Kopf ohne Foto, das ist allein die Starterseite.

Messung: Der Anhänger verdeckt nichts, weder Überschrift noch Untertitel, Glas oder Text. Geprüft bei 1512, 1280 und 390, mit und ohne Bewegung, dazu in elf weiteren Fenstergrößen von 1024 × 768 bis 2560 × 1300.

### 2. Überschriften in „Alles zum Mehl“

Geänderte sichtbare Texte, alt → neu:

- Teil 2: „Welches Mehl ergibt welches Brot?“ → „Anderes Mehl, anderes Brot“
- Teil 3: „Was kann ich mit meinem Mehl backen?“ → „Was kann ich heute backen?“

Dazu:

- Beide Überschriften stehen bei 1512 und 1280 in einer Zeile. Teil 3 brach dort vorher in zwei Zeilen um. Am Handy sind es zwei Zeilen statt drei.
- Die Überschrift von Teil 3 gilt nicht mehr als Entwurf (in `docs/TEXTE.md` jetzt „fertig“, vorher „Entwurf“ mit dem Zusatz „Arbeitstitel“). Die drei Halbsätze unter den Überschriften bleiben Entwürfe und tragen weiter die Marke „entwurf“.
- Die Sprungziele `#mehl-uebersicht` und `#mehl-vorrat` sind gleich geblieben, alle Links funktionieren weiter.
- Im Menü und in anderen Sprungtexten kamen die alten Überschriften nicht vor.

Nicht geändert, aber es zitiert die alte Überschrift von Teil 2 sinngemäß:

- Die Handschrift-Notiz auf den Rezeptseiten unter der Variantenbeschreibung: „welches mehl was ergibt? hier lang“ (`src/lib/overviewNote.ts`). Sie ist dein Text und führt weiter zu Teil 2. Sie passt inhaltlich noch, klingt aber nicht mehr wie die Überschrift, zu der sie führt.

### Bilder

In `.shots/anhaenger-ah/`, jeweils `-vorher` und `-nachher`:

- `starter-kopf-1512`, `starter-kopf-1280`, `starter-kopf-1024`, `starter-kopf-390`: der Kopf der Starterseite. 1024 und 390 sind vorher und nachher gleich.
- `mehl-blatt-zu-1512`, `mehl-blatt-zu-1280`, `mehl-blatt-zu-390`: das Mehl-Blatt zugeklappt.

### Prüfungen

Alles in der eigenen Kopie (`$TMPDIR/anhaenger-ah`), Stand HEAD `355d930` plus diese Änderungen.

- `npm run build`: läuft durch, 150 PDFs, keine Warnung.
- `npm run check`: 0 Fehler, 0 Warnungen, 0 Hinweise.
- `npx prettier --check .`: sauber.
- `npm run test:content`: die vier erwarteten Negativtests bestehen.
- Playwright, ganze Suite: 3944 bestanden, 1203 übersprungen, 1 fehlgeschlagen. Der eine war die Baseline des ersten Bildschirms der Starterseite bei 1512 (`tests/regression.spec.ts`), also genau die Änderung. Nach Blick auf das Unterschiedsbild erneuert: `starter-laptop-darwin.png`. Danach bestehen `regression`, `objektkarte` und `starter` ganz (137 bestanden). Die Handy-Baseline ist unverändert.
- Angepasst: `tests/objektkarte.spec.ts` (Nagel höchstens 48 px hinter der Überschrift statt 130 px; neu: der Untertitel steht rechts vom Anhänger in der Zeile der Überschrift), `tests/home.spec.ts`, `tests/round5.spec.ts` (neue Überschriften), `tests/round9.spec.ts` und `tests/review.spec.ts` (nur Testnamen). `tests/starter.spec.ts` und `tests/faq-accordion.spec.ts` brauchten keine Änderung.
- `docs/TEXTE.md` neu erzeugt: 420 fertig, 1050 Entwurf, 13 TODO.

### Frage an dich

- Starterseite: Passt die Reihenfolge Überschrift, Anhänger, Untertitel? Der Untertitel steht damit nicht mehr direkt unter der Überschrift.
- Soll die Notiz „welches mehl was ergibt? hier lang“ an die neue Überschrift angepasst werden? Wenn ja, brauche ich deinen Wortlaut.

## 33. Starterkopf

Stand 2026-12-21, Zweig `design/ideen`, nichts gepusht.

Du hast geschrieben: „Feedback Starterseite: passt noch nicht. Der Text (Untertitel) kommt wieder unter die Überschrift, dafür hängt der Anhänger weiter rechts. Was ganz rechts hinkommt, müssen wir noch schauen. Schlag eine stilvolle und sinnvolle Variante vor und setz sie direkt um, morgen korrigieren wir gegebenenfalls.“

### Was jetzt anders ist

Der Kopf hat drei Teile, von links nach rechts.

1. **Überschrift und Untertitel.** Der Untertitel steht wieder unter „Starter“, wie auf den Rezeptseiten. Er ist so breit wie vorher und hat weiter vier Zeilen.
2. **Anhänger.** Er hängt nicht mehr an der Überschrift, sondern weiter rechts, auf einer Linie der Seite: Die linke obere Ecke der Karte steht genau über dem Anfang der drei Zeilen „gefüttert / verdoppelt / fällt wieder zusammen“ darunter. Der Nagel sitzt weiter auf Höhe der Großbuchstaben der Überschrift. Das gilt ab 1260 px Breite. Zeichnung, Größe, Neigung und Schwingen sind unverändert.
3. **Ganz rechts: der Verlauf des Starters als Zeichnung** (neu, mein Vorschlag). Ab 1024 px Breite.

### Der Vorschlag für ganz rechts

Eine kleine technische Zeichnung, 372 × 200 px: der Stand des Starters im Glas über die Zeit nach dem Füttern.

- Die dicke Linie links und unten ist Glaswand und Glasboden.
- Die gepunktete Fläche ist der Starter (dasselbe Raster wie der Teig in allen Zeichnungen).
- Die gestrichelte waagrechte Linie ist der Stand nach dem Füttern, also das Gummiband: „start“. Oben an der Wand steht „×2“.
- Die Kurve steigt von „start“ auf „×2“, bleibt dort und fällt dann wieder. Das Fallen ist gestrichelt („später“).
- Das eine Blau ist das Maß: das Zeitfenster, in dem der Starter verdoppelt ist.
- Unter der Zeitachse stehen die drei Zeiten deiner drei Zeilen: „0 h“, „3–6 h“, „danach“.

Warum diese Variante: Sie übersetzt das Handwerk in die Bildsprache der Seite, denn sie zeigt das Aufgehen als Messkurve und nicht noch einmal als Glas. Ein großes Glas oder ein großes Bild aus Grafik 07 hätte das Glas ein viertes Mal auf dieselbe Seite gebracht (Anhänger, ASCII-Glas, Bildfolge). Ein leerer Fotorahmen mit „foto folgt“ hätte nichts gesagt, und dein Starterfoto steht schon weiter unten.

Was sie nicht behauptet: Die Kurve ist schematisch. Sie hat keine Stundenskala, nur die zwei Stände und das Zeitfenster. Alles, was sie zeigt, steht schon in deinen drei Zeilen darunter.

Ohne Bewegung, ohne Skript. Für Vorleseprogramme hat sie einen Satz, der aus deinen drei Zeilen gebaut ist.

### Sichtbare Texte

Kein Text wurde geändert. Neu sichtbar, in der Zeichnung:

- „start“ und „×2“: dieselben zwei Wörter wie am ASCII-Glas und in Grafik 07. Sie gelten dort schon als Entwurf, hier auch (`TODO(valentin)` im Quelltext).
- „0 h“, „3–6 h“, „danach“: kommen aus dem Inhalt (die Zeiten der drei Zeilen). Änderst du sie dort, ändern sie sich hier mit.

Nicht sichtbar, nur für Vorleseprogramme, Entwurf: „Stand des Starters nach dem Füttern: 0 h gefüttert; 3–6 h verdoppelt, jetzt backen; danach fällt wieder zusammen.“

### Maße

| | 1512 | 1280 |
| --- | --- | --- |
| Untertitel bis Karte | 142 px | 108 px |
| Karte bis Zeichnung | 110 px | 63 px |
| Zeichnung endet | am rechten Seitenrand | am rechten Seitenrand |
| Kopf gegenüber gestern | 50 px höher | 40 px höher |
| Luft unter dem Glas im ersten Bildschirm | 36 px (bei 860 Höhe) | 16 px (bei 800 Höhe) |

Der Kopf ist wieder so hoch wie vor der Runde von gestern, weil der Untertitel wieder unter der Überschrift steht. Die Zeichnung macht ihn nicht höher: Sie steht im freien rechten Teil, ihre Unterkante auf der Unterkante des Untertitels. Das Glas bleibt bei 1280 × 800 ganz im ersten Bildschirm.

### Andere Breiten

- **1024 bis 1259 px:** Überschrift und Untertitel links, die Zeichnung rechts. Der Anhänger hängt wie bisher in der Seitenspalte unter dem Foto.
- **768 bis 1023 px und Handy (390):** unverändert. Die Zeichnung ist dort ausgeblendet. Am Handy ist der Kopf knapp, und die drei Zeilen direkt darunter sagen dasselbe.

### Messung

- Der Anhänger verdeckt nichts: weder Überschrift, Untertitel, die neue Zeichnung, das Glas noch den Text. Geprüft bei 1512, 1280 und 390, mit und ohne Bewegung, dazu in elf weiteren Fenstergrößen von 1024 × 768 bis 2560 × 1300.
- Die Zeichnung hält mindestens 16 px Abstand zu Überschrift, Untertitel und Anhänger und ragt nicht aus dem Kopf. Geprüft bei 1024, 1259, 1260, 1280, 1512 und 2560 px Breite.

### Bilder

In `.shots/starter-ai/`, jeweils `-vorher` und `-nachher`:

- `starter-kopf-1512`, `starter-kopf-1280`, `starter-kopf-1024`, `starter-kopf-390`: der erste Bildschirm der Starterseite. 390 ist vorher und nachher gleich.
- `regression-regression-starter-starter-first-screen-baseline-laptop-diff.png`: das Unterschiedsbild, nach dem ich die Baseline erneuert habe.

### Prüfungen

Alles in der eigenen Kopie (`$TMPDIR/starter-ai`), Stand HEAD `f1b0e36` plus diese Änderungen.

- `npm run build`: läuft durch, 150 PDFs, keine Warnung.
- `npm run check`: 0 Fehler, 0 Warnungen, 0 Hinweise.
- `npx prettier --check .`: sauber.
- `npm run test:content`: die vier erwarteten Negativtests bestehen.
- Playwright, ganze Suite: 3951 bestanden, 1203 übersprungen, 0 fehlgeschlagen.
- Erneuerte Baseline, nach Blick auf das Unterschiedsbild: `starter-laptop-darwin.png` (erster Bildschirm der Starterseite bei 1512). Der Unterschied ist genau die Änderung: Untertitel, Anhänger, neue Zeichnung, alles darunter 50 px tiefer. Die Handy-Baseline ist unverändert.
- Angepasst: `tests/objektkarte.spec.ts` (der Anhänger hängt auf der Linie der drei Zeilen, der Untertitel steht unter der Überschrift, die neue Zeichnung zählt als etwas, das der Anhänger nicht verdecken darf) und `tests/starter.spec.ts` (neu: die Zeichnung zeigt die Zeiten aus dem Inhalt, hält Abstand, macht den Kopf nicht höher, fehlt am Handy).
- Die Prüfseite `/test/objektkarte` nennt den Platz am Starter jetzt „rechts neben überschrift und untertitel“ (vorher „am ende der überschrift“). Das ist nur die interne Prüfseite.
- `docs/TEXTE.md`: neu erzeugt, keine Änderung.

### Fragen an dich

- Passt die Zeichnung ganz rechts, oder soll dort etwas anderes hin?
- Soll die Zeichnung am Handy auch zu sehen sein? Dann stünde sie unter dem Untertitel, über dem Glas.
- Bei 1512 ist zwischen Karte und Zeichnung mehr Luft (110 px) als bei 1280 (63 px), weil die Karte an der Linie der drei Zeilen hängt und die Zeichnung am rechten Rand steht. Wenn dich das stört, kann die Zeichnung auf breiten Fenstern größer werden.
