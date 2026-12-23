# HP: Prüfung des Responsive-Durchgangs (Nachtaufgabe Punkt 2b)

Unabhängige Prüfung nach Screenshots. HP hat am Durchgang nichts gebaut und keine Quelldatei geändert. Geprüft wurde HEAD `676fca4` (Branch `design/aesthetik`).

## Zusammenfassung

Der Durchgang von H hält, was er verspricht. **Kein Muss-Fund.** Auf keiner Live-Seite gibt es eine Breite mit seitlichem Scrollen, auch nicht bei 360 px (eigene Messung: 13 Seiten plus der zweite Plan aller 7 Rezepte, 24 aufrechte Breiten von 360 bis 1512, dazu Handy quer und Tablet). Der Sprung beim Starter-Schild ist weg, das Schild wächst zwischen 768 und 1024 gleichmäßig mit. Der Pfeil am Handy auf der Startseite ist jetzt kurz und zeigt auf „pH4“ im Einleitungstext, statt quer über das Bild zu laufen. Das Auge auf /mehl/ bleibt bei 360 px neben dem Namen. Vergleicht man „vorher“ und „nachher“, ist nichts schlechter geworden.

Offen sind sechs Soll-Funde und einige Kann-Funde. Fast alle waren schon vor H da: H hat sie nicht angefasst, aber sie fallen beim Durchgehen der Breiten auf. Am stärksten fallen am Handy auf: das Loch unter der FAQ-Liste auf der Startseite (S2) und die unsichtbare Überschrift „Erst der Starter“ im ersten Bildschirm bei 430 × 900 (S3). Bei 768 bis 880 px sind die Starter-Stufen auf der Startseite gemischt gesetzt (S4). Das Starter-Schild am Handy ist so klein, dass man es nicht lesen kann (S1, H's Frage 1).

Valentins Vorgaben sind eingehalten:
- Lange Brotnamen am Handy stehen zweizeilig in voller Größe (HALB-/VOLLKORNBROT, WEIZEN-/ROGGENBROT, SAUERTEIG-/TOAST).
- Untergrenze ist 360 px.
- Im Backmodus scrollen lange Schritte innerhalb der Folie; geprüft bei 667 × 375 und 844 × 390, Schritt 070 lässt sich bis „dauer 40 min“ scrollen.
- Die Notiz am Laib fehlt am Handy und auf dem aufrechten Tablet. Ausnahme: das Tablet quer bei 1024 × 768 (Touch), dort steht sie noch (S6).

## Methode

- Gesichtet: die Aufnahmen von H in `.shots/nacht-h/vorher/` und `nachher/`, die Vergleichstafel `.shots/nacht-h/vergleich.html` und die Sprung-Messung `$TMPDIR/h-sweep-nachher.json`.
- Mit dem Auge durchgesehen, ganze Seite oder erster Bildschirm: alle Live-Seiten bei 360, 390, 414, 430, 480, 540, 600, 640, 700, 767, 768, 800, 900, 1000, 1024, 1100, 1180, 1259, 1280, 1366 und 1512, dazu 667 × 375, 844 × 390 und 932 × 430 (Touch).
- Eigene Kopie in `$TMPDIR/hp` (Build sauber, 0 Warnungen). Darin eine Messung (`$TMPDIR/hp/hp-audit.mjs`, Ergebnis `$TMPDIR/hp/hp-audit.json`): seitliches Scrollen, Text außerhalb des Viewports, Text-auf-Text-Überlappung und abgeschnittener Text, für jede Seite, Breite und beide Pläne.
- Ergebnis der Messung: 0 × seitliches Scrollen und 0 × Text außerhalb des Viewports. Die gemeldeten Überlappungen sind Fehlalarme, das wurde mit dem Auge geprüft:
  - Zeilenboxen der großen Schrift,
  - die mitlaufende Stückliste über dem gescrollten Inhalt,
  - gedrehte Zeitplan-Notizen,
  - zugeklappte FAQ-Antworten,
  - Folien des Backmodus außerhalb des Bildes.
- Eigene Nachaufnahmen: Schrittbilder um 856 und 1304 px (`$TMPDIR/hp/shots/`), Backmodus Schritt für Schritt (`$TMPDIR/hp/bake-*.png`) und die Reveal-Prüfung bei 430 × 900 (`$TMPDIR/hp/rev430.png`).

## Funde

Pfade zu den Aufnahmen gehen von `.shots/nacht-h/` aus, sofern nichts anderes dabeisteht.

| Nr | Seite | Breite | Was | Aufnahme | Schwere | Kleinste Lösung |
|---|---|---|---|---|---|---|
| S1 | /starter/ | 360–767 und Handy quer | Das dunkle Starter-Schild ist am Handy nur 104 px breit (quer etwa 60 px). Die Schrift darin ist nicht lesbar. Es steht allein rechts unter dem Einleitungstext und wiederholt, was das Schildchen „blatt ST-00“ neben dem Titel schon sagt. Quer schwebt es unten rechts im leeren Feld. | `nachher/starter/360x780.png`, `nachher/starter/667x375-touch-first.png`, `nachher/starter/932x430-touch-first.png` | soll | H's Frage 1 mit Ja beantworten: Schild unter 768 px und bei Handy quer ausblenden. Das Schildchen neben dem Titel bleibt. |
| S2 | / (FAQ „Was ich gelernt habe“) | 360–767 | Unter den vier Fragen von Thema 01 klafft ein Loch von etwa 240–290 px bis zum Kasten „Über pH4“. Die Themen liegen übereinander in einer Rasterzelle, und die Zelle ist so hoch wie das längste Thema (6 Fragen, zum Teil zweizeilig). Das gab es schon vorher, H hat es nicht verursacht. | `nachher/home/360x780.png` (y ≈ 5150–5440), `vorher/home/360x780.png` | soll | Nur am Handy die ausgeblendeten Gruppen mit `display: none` aus dem Fluss nehmen, statt nur `visibility: hidden` (`HomeLessons.css`, `.lessons-stack__group[data-lessons-off]`). Dann ist die Liste so hoch wie das gewählte Thema. Die Reiter stehen darüber, ein Wechsel verschiebt also nur Inhalt unterhalb. |
| S3 | / | 430 × 900 (gilt immer, wenn eine Überschrift beim Laden im untersten Zehntel des Bildschirms steht) | Im ersten Bildschirm stehen „ST-00“ und der Satz „Da sich hier alles …“, die Überschrift „Erst der Starter“ dazwischen bleibt leer, auch nach 5 s. Grund: `src/lib/reveal.ts` beobachtet mit `rootMargin: '0px 0px -10% 0px'`. Die Überschrift steht bei y 817–857 und damit unter der Linie bei 810. Das Loch wirkt wie ein Fehler; nach dem Scrollen verschwindet es. | `nachher/home/430x900-first.png`, `$TMPDIR/hp/rev430.png` | soll | In `reveal.ts` beim Start alles sofort aufdecken, was schon ganz im Viewport liegt (`getBoundingClientRect().bottom <= innerHeight`). Für alles andere bleibt der Rand von −10 %. |
| S4 | / (Starter-Block) | 768–~880 | Die drei Stufen sind unterschiedlich gesetzt. „0 h GEFÜTTERT“ steht in einer Zeile, bei „3–6 h / VERDOPPELT, JETZT BACKEN“ und „danach / FÄLLT WIEDER ZUSAMMEN“ steht die Zeit über dem Namen. Bei 850 px ist es noch einmal anders: Zeile 1 und 3 einzeilig, Zeile 2 zweizeilig. Ab 900 px sind alle einzeilig. So sieht es nach einem Fehler aus, nicht nach einer Regel. Das gab es schon vorher. | `nachher/home/768x900.png` (y ≈ 1050–1600), `vorher/home/768x900.png` | soll | Eine Regel für alle drei Zeilen: Bricht eine Zeile um, wird der ganze Block gestapelt (zwischen 768 und 899 alle drei Zeilen gestapelt). Alternativ den Namen in diesem Bereich so weit verkleinern, dass „VERDOPPELT, JETZT BACKEN“ in eine Zeile passt. |
| S5 | /datenschutz/ | alle | Textfehler: „… ist Valentin Stoll.Du erreichst mich …“ ohne Leerzeichen nach dem Punkt. Astro schluckt den Zeilenumbruch vor dem `{CONTACT_EMAIL && …}`-Ausdruck. Das gab es schon vorher. | `nachher/datenschutz/360x780-first.png` | soll | `src/pages/datenschutz.astro:57`: nach „Stoll.“ ein `{' '}` einfügen. |
| S6 | / | 1024 × 768 Touch (Tablet quer, z. B. iPad) | Die Notiz „damit dein brot genauso aufgeht“ am Laib ist zu sehen. Valentin (2026-12-23 ~04:00): „Die Notiz am Laib fehlt auf Tablet und Handy weiter.“ Ausgeblendet ist sie bisher nur bis 768 px und am Handy quer, das Tablet quer fällt durch. | `nachher/home/1024x768-touch-first.png` | soll | Die Bedingung zum Ausblenden um `(hover: none) and (pointer: coarse)` erweitern, ohne Breitengrenze. Vorher kurz bei Valentin rückfragen, ob „Tablet“ auch quer meint. |
| K1 | /mehl/ (Kapitel 02) | 360–~400 | „Dunkel mit Weizen / + Dinkel“: „+ Dinkel“ steht allein in der zweiten Zeile, das Auge hängt mittig rechts daneben. Das sieht gebrochen aus. „Hell mit Weizen + Dinkel“ passt bei derselben Breite noch in eine Zeile. | `nachher/mehl/360x780.png` (y ≈ 3850), `vergleich/11-mehl-auge-360-nachher.png` | kann | Das Plus mit festen Leerzeichen an „Weizen“ binden („Weizen + Dinkel“). Dann bricht es zu „Dunkel mit / Weizen + Dinkel“. |
| K2 | / | 900–1023 | Der begrenzte Block aus Wortmarke und Laib steht links. Bei 1000 px bleibt rechts ein leerer Streifen von etwa 250 px, die Navigation ist mittig. Die Komposition wirkt aus der Achse gerückt. Bei 900 px fällt es kaum auf. | `vergleich/04-start-1000-nachher.png`, `nachher/home/1000x800-first.png` | kann | Den begrenzten Block im Bereich 768–1023 mit `margin-inline: auto` mittig setzen, oder so lassen (links ist rastertreu). Valentin entscheidet. |
| K3 | Rezepte (z. B. BR-03, BR-05) | 640–767 | Das Foto wird so hoch, dass die mitlaufende Leiste „Stückliste“ im ersten Bildschirm die Maßlinie („ca. 25 × 20 cm“ bzw. „form 21,5 × 12 cm“) zum Teil verdeckt. Die Mehl-Umschalter rutschen unter den ersten Bildschirm. | `nachher/rezepte-br-03-weizenroggenbrot/640x800-first.png`, `700x800-first.png`, `nachher/rezepte-br-05-sauerteig-toast/640x800-first.png` | kann | Die Fotohöhe am Handy so begrenzen, dass die Maßlinie über der Leiste steht (z. B. `max-height` aus `100svh` minus Kopf und Leiste). Valentins Fotos werden nicht beschnitten, also das Bild nur verkleinern, nicht croppen. |
| K4 | Rezepte, Arbeitsplan | 856 und 1304 | Die Schrittbilder springen zweimal zwischen „neben dem Text“ und „unter dem Text“: daneben bei 860–1023 und ab 1310, darunter bei 1024–1303 (dort ist die Spalte wegen der Stückliste links schmaler). Zieht man das Fenster langsam kleiner, wird der Plan an zwei Stellen schlagartig etwa 400 px länger. | `$TMPDIR/hp/shots/rezepte-br-01-weizenbrot/850x800.png`, `860x800.png`, `1300x800.png`, `1310x800.png` | kann | Lässt sich vertreten (es folgt dem Platz). Wenn glätten: Schrittbild ab 1024 kleiner (z. B. 160 statt 196 px), damit es neben dem Text bleibt. |
| K5 | /starter/ (So füttere ich ihn) | 360–379 | Die vier Fütterungsbilder stehen einzeln untereinander, je etwa 230 px hoch, zusammen fast 1000 px. Ab 380 px stehen sie zu zweit. | `nachher/starter/360x780.png` (y ≈ 2200–3150) | kann | H's Frage 3 mit Ja beantworten: ab 360 zu zweit, die Bodenlinie verliert dabei 4 px je Seite. |
| K6 | Backmodus | 667 × 375, 844 × 390, 932 × 430 | Beim Öffnen hat die Spur sofort einen vollen blauen 2-px-Rahmen (`.bake-mode__track:focus-visible`), weil der Fokus per Skript gesetzt wird. Laut SPEC ist der sichtbare Fokus die Sucherecken; der Rahmen wirkt wie ein Fehler. Das gab es schon vorher. | `nachher/rezepte-br-01-weizenbrot/667x375-touch-first.png`, `vorher/…/667x375-touch-first.png` | kann | Beim Öffnen `focus({ focusVisible: false })` setzen oder die Spur mit den Sucherecken zeichnen statt mit einem Rahmen. |
| K7 | Backmodus | 667 × 375 | Bei langen Schritten (020, 030, 060) läuft die letzte Zeile der Handnotiz halb unter die Fortschrittsleiste („direkt mit rein.“). Scrollen funktioniert, wie Valentin es erlaubt hat. Es gibt aber keinen Hinweis, dass es weitergeht, und „dauer …“ fehlt im ersten Blick. | `$TMPDIR/hp/bake-667-2.png`, `bake-667-5.png`, `bake-667-scrolled.png` | kann | Unten in der Folie so viel Innenabstand lassen, dass die letzte sichtbare Zeile nicht an der Leiste klebt (z. B. `scroll-padding-bottom` und `padding-bottom: 12px`). Ohne Verlauf, wegen der Anti-AI-Regel. |
| K8 | / | 667 × 375 | Quer steht der Einleitungstext in einer Spalte von etwa 190 px rechts neben dem Laib: 9 und mehr kurze Zeilen, die Notiz bricht vierzeilig um. Unverändert gegenüber vorher, und die Regel aus Block 1 (nur der Anfang muss im ersten Bildschirm stehen) ist eingehalten. | `nachher/home/667x375-touch-first.png` | kann | Lassen. Wenn ändern: bei Höhe ≤ 400 px die Wortmarke etwas kleiner, damit die Textspalte breiter wird. |

## Antworten auf die Fragen von H (Empfehlung HP, Valentin entscheidet)
1. Das 104-px-Starter-Schild am Handy weglassen? **Ja** (siehe S1).
2. Siebregel auf /mehl/ (Siebfilm immer, Diagramm ab 1200)? **Passt.** Der Wechsel bei 1196/1200 ist ruhig, und bei 1100 sowie 1024 ist der Kopf aufgeräumter als vorher.
3. Fütterungsbilder ab 360 zu zweit? **Ja** (siehe K5).

## Was gut ist
- Bei keiner Breite von 360 bis 1512 und in keiner Lage scrollt eine Seite seitlich. Die frühere Überbreite von /mehl/ bei 360–368 px ist weg.
- Das Starter-Schild wächst zwischen 768 und 1024 gleichmäßig mit, ohne Sprung (`vergleich/05–07`). Bei 1000 ist es endlich lesbar.
- Der kurze Pfeil auf der Startseite am Handy und am aufrechten Tablet zeigt eindeutig auf „pH4“ im Text. Bei 360 bis 767 sitzt er ruhig zwischen Maßlinie und Text.
- Die fünf Mehltüten auf der Startseite sind gleich groß, die Reihe steht sauber auf der Grundlinie (`vergleich/10`).
- /mehl/: Der Kopf bei 1024 und 1100 ist ruhiger, das Auge bleibt bei 360 neben dem Namen (`vergleich/11`).
- Auf dem aufrechten Tablet passt die Wortmarke so, dass Laib und Maßlinie im ersten Bildschirm stehen (768 × 1024, 820 × 1180).
- Die Rezeptköpfe folgen Valentins Regel: lange Namen zweizeilig in voller Größe, kein Sprung beim Variantenwechsel.
- Zeitpläne: Die schrägen Notizen kollidieren bei 768–1024 nirgends sichtbar, die Segmentbeschriftungen fallen sauber weg, wo kein Platz ist.
- Backmodus quer: Lange Schritte scrollen innerhalb der Folie, die Leiste mit „weiter“ bleibt fest.
- Fußzeile, Impressum, Datenschutz und 404 sind bei allen Breiten sauber. Der Titel in der Fußzeile bricht zwischen Wörtern um.
