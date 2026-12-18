# Review 1: Gesamt

Stand: 2026-12-18, Branch `review/agenten`, geprüft am fertigen Build in `dist/`. Nichts am Repo geändert.

Screenshots: `.shots/review/1-gesamt/` (ganze Seiten je Breite: `<seite>-1512.png`, `-1280.png`, `-390.png`; Ausschnitte in `tiles/`).

Hinweis zu den ganzen Seiten: Auf `br-01-weizenbrot-1512.png` und `-1280.png` fehlt das große Foto oben. Das ist ein Fehler der Aufnahme, nicht der Seite. Im normalen Fenster ist es da (`br-01-erster-bildschirm-1280.png`, `br-01-fokus-1512.png`).

## Was geprüft wurde und in Ordnung ist

- **Seiten:** Start, Starter, Datenschutz und alle 7 Rezepte bei 1512, 1280 und 390 px. Keine Konsolenfehler, keine fehlenden Dateien, nirgends seitliches Scrollen.
- **PDF:** 120 Dateien in `dist/pdf/`, je Rezept × Variante × Plan × Menge vollständig. Jede hat genau eine Seite. Auf keinem der 120 Blätter läuft Text über den Rand.
- **Varianten-Links:** Alle 12 Links `?variante=…` aus „Welches Mehl ergibt welches Brot?“ wählen die richtige Variante (Kasten, Stückliste, Hinweis, Foto oder „foto folgt“, PDF-Link). Ein unbekannter Wert fällt sauber auf die Standardvariante zurück.
- **PDF-Link:** folgt Variante, Plan und Menge (z. B. Pain de Campagne, An einem Tag, 2× → `br-01-weizenbrot-malzig-tag-2x.pdf`).
- **Rezept-Mathe:** Mehl gesamt 575 g bei BR-01 bis BR-04, 440 g bei allen drei Toasts. Salz 1,9–2,0 %. „20 % Roggen“ stimmt (115 von 575 g). „Etwas mehr Wasser/Haferdrink“ in den Variantenhinweisen stimmt jeweils mit den Mengen. Skalierung 0,5× / 1,5× / 2× rechnet richtig, auch in den Schritttexten („30 g Leinsamen“ → 60 g, „10–15 g Wasser“ → 20–30 g) und auf den PDFs.
- **Gärkorb:** „gärkorb rund ø 22 cm oder oval 25 × 15 cm“ steht wortgleich in BR-01 bis BR-04 (Seite, Handy-Blatt, PDF, `TEXTE.md`). Bei anderer Menge: „kleinerer gärkorb“, „größerer gärkorb“, „2 gärkörbe“.
- **Starterzeiten:** 1:1:1 3–6 h, 1:3:3 8–12 h, 1:5:5 10–16 h stehen überall gleich (Starter-Seite, Merkhilfe, FAQ 7, alle Rezepte „3–6 h“, Zeitplan, PDF, Vorschaubild).
- **„·“:** nur noch in den Browser-Tab-Titeln. Auf Seiten, PDFs und Vorschaubildern keins mehr.
- **Fotos:** nirgends beschnitten. Alle gezeigten Fotos haben das Seitenverhältnis der Datei (4:3 bzw. 1:1), kein `object-fit: cover`. Fehlende Fotos zeigen „foto folgt“.
- **Technik:** eine H1 je Seite, Überschriften ohne Sprünge, Alt-Texte vorhanden, Fokus-Ecken sichtbar, kein Text unter Kontrast 4,5:1 (gemessen auf Start, Starter, Datenschutz, BR-01, BR-05). Fotos als AVIF/WebP mit Breite und Höhe. Jede Seite hat Titel, Beschreibung und ein eigenes Vorschaubild (1200 × 630).

## Muss

### G-01 Ciabatta: „2 Ciabatta“, aber „In 4 Streifen teilen“

- **Seite:** `/rezepte/br-07-ciabatta/`, beide Pläne, alle Mengen. Dazu alle 8 Ciabatta-PDFs.
- **Stelle:** Stückliste-Kopf „2 Ciabatta“ (0,5×: „1 Ciabatta“, 1,5×: „3 Ciabatta“, 2×: „4 Ciabatta“). Arbeitsplan Tag 2: „In 4 Streifen teilen, auf Backpapier heben …“. PDF: „4 streifen“.
- **Screenshot:** `tiles/br-07-ciabatta-1512-t2.png`, `tiles/skalierung-sheet.png` (Mitte: 4 Ciabatta), `tiles/pdf-sheet.png` (zweites Blatt).
- **Was auffällt:** Die Zahl der Streifen bleibt bei jeder Menge 4. Bei 1× stehen also 2 Ciabatta gegen 4 Streifen, bei 0,5× 1 Ciabatta gegen 4 Streifen.
- **Vorschlag:** Kopf und Schritt auf dieselbe Zahl bringen. Entweder der Schritt nennt die Zahl aus dem Kopf (1× „In 2 Streifen“, 2× „In 4 Streifen“), oder der Kopf heißt bei 1× „4 Ciabatta“.
- **Valentin entscheiden?** Ja. Die Menge ist ohnehin offen, bis du gebacken hast. Nur du weißt, wie viele Stücke es werden.
- **Valentins Text?** Nein (Entwurf).

### G-02 Toast: bei 2× „2 Toastbrote“, aber weiter „in 3 gleich schwere Stücke“

- **Seite:** `/rezepte/br-05-sauerteig-toast/`, alle Varianten und Pläne, Mengen 0,5× / 1,5× / 2×. Dazu die passenden PDFs.
- **Stelle:** Arbeitsplan „Den Teig in 3 gleich schwere Stücke teilen … in die gefettete Form legen.“ PDF: „3 gleiche stücke … in die gefettete form“.
- **Screenshot:** `tiles/skalierung-sheet.png` (unten), `pdf-br-05-sauerteig-toast-nacht-2x.png`.
- **Was auffällt:** Bei 2× nennt der Kopf zwei Brote. Der Schritt teilt die doppelte Teigmenge trotzdem in 3 Stücke für eine Form.
- **Vorschlag:** Schritt ohne feste Gesamtzahl: „Den Teig je Form in 3 gleich schwere Stücke teilen …“. PDF: „je form 3 gleiche stücke“.
- **Valentin entscheiden?** Nein, außer du machst es bei 2 Broten anders.
- **Valentins Text?** Nein (Entwurf aus deinen Notizen).

### G-03 Eiweiß fürs Focaccia-Mehl: „mind. 12 %“ gegen „Mindestens 13 %“

- **Seite:** Startseite (FAQ, Mehl) gegen `/rezepte/br-06-focaccia/`, `/rezepte/br-07-ciabatta/` und „Mehle“.
- **Stelle:**
  - FAQ 28 „Der Teig riss beim Dehnen und war zu flüssig.“: „Zu schwaches Mehl für 80 % Wasser (Tipo 00 mit etwa 9,8 % Eiweiß). Auf den Eiweißwert achten, nicht auf die Type. Mindestens 13 %.“
  - Stückliste Focaccia und Ciabatta (Seite und PDF): „Weizenmehl T55, mind. 12 % Eiweiß“.
  - „Mehle“, Kleingedrucktes: „für eine höhere Hydration 12 bis 14 g“.
- **Screenshot:** `tiles/br-06-focaccia-1512-t1.png`, `home-offen-1512.png`.
- **Was auffällt:** Zwei verschiedene Mindestwerte für dasselbe Mehl.
- **Vorschlag:** FAQ 28 an die Stückliste angleichen: „Mindestens 12 %.“
- **Valentin entscheiden?** Ja, kurz: 12 oder 13.
- **Valentins Text?** Nein. FAQ 28 stammt laut `docs/FAQ-REVIEW.md` von Claude Code.

### G-04 Randnotizen passen bei Toast und Focaccia nicht zum Schritt

- **Seite:** `/rezepte/br-05-sauerteig-toast/` und `/rezepte/br-06-focaccia/`, beide Pläne.
- **Stelle:**
  - Toast, Schritt 030 „Das Kochstück mit Mehl, Haferdrink, Starter und Zucker mischen …“: Notiz „autolyse lasse ich meistens weg. starter kommt bei mir direkt mit rein.“ Das Rezept hat keine Autolyse, der Starter ist im Schritt schon drin.
  - Toast, Schritt 040 „Salz zugeben und 10 min kneten …“: Notiz „das salz gebe ich meistens direkt vor dem ersten falten dazu …“. Der Toast wird nicht gefaltet. Der Variantenhinweis darüber sagt: „Hier wird geknetet, nicht gefaltet.“
  - Focaccia, Schritt 030 „Mehl, Wasser und Starter mischen. Dann Salz und 15 ml Olivenöl einarbeiten.“: beide Notizen nebeneinander. Der Schritt macht schon genau das, was die Notizen als Abweichung beschreiben.
- **Screenshot:** `tiles/br-05-sauerteig-toast-1512-t1.png`, `tiles/br-05-sauerteig-toast-1512-t2.png`, `tiles/br-06-focaccia-1512-t1.png`.
- **Was auffällt:** Die Notizen stehen seit Runde 5 (Block 19) an allen Rezepten. Bei diesen beiden widersprechen sie dem Schritt oder wiederholen ihn.
- **Vorschlag:** Beide Notizen bei Toast und Focaccia weglassen. Bei BR-01 bis BR-04 und Ciabatta passen sie.
- **Valentin entscheiden?** Ja. Du hattest „an allen Rezepten“ vorgegeben.
- **Valentins Text?** Ja, der Wortlaut. Es geht nur um die Stelle.

### G-05 Offen: sichtbare `TODO(valentin)` (nur Liste, kein Textvorschlag)

Bekannt und gewollt, bis du die Angaben lieferst. Vor dem Veröffentlichen müssen sie weg, weil sie als roher Text auf Seite und PDF stehen.

| Wo | Text | Anzahl |
|---|---|---|
| Rezeptseite, Maßlinie unter dem Foto (auch als Vorlesetext „Laib, TODO(valentin): maße“) | „TODO(valentin): maße“ | 6 Rezepte (alle außer Focaccia) |
| Rezeptseite, Arbeitsplan, Backschritt bei 0,5× / 1,5× / 2× | „TODO(valentin): backzeit grob 15–20 min länger, schätzung“ | BR-01 bis BR-04 |
| PDF, Backschritt bei 0,5× / 1,5× / 2× | „TODO(valentin): grob 10–15 min kürzer, schätzung“ usw. | 60 Blätter |
| PDF, Tipp-Zeile | „TODO(valentin): ein kurzer Tipp“ | 40 Blätter (Toast, Focaccia, Ciabatta) |
| Toast, Stückliste-Fuß (Seite und PDF, im PDF klein geschrieben „todo(valentin): größe“) | „kastenform mit deckel, TODO(valentin): größe“ | Seite + 24 Blätter |
| Datenschutz, „Verantwortlich“ | „… per E-Mail unter TODO(valentin): E-Mail-Adresse.“ | 1 |

- **Screenshot:** `br-01-fokus-1512.png`, `tiles/skalierung-sheet.png` (oben), `pdf-br-05-sauerteig-toast-nacht-2x.png`, `tiles/pdf-sheet.png`, `datenschutz-1512.png`.
- **Valentin entscheiden?** Ja, das sind deine Angaben.
- Nicht sichtbar, nur im Quelltext offen: „Rezept zum Mitnehmen“-Satz, Schlusssatz, 404-Text, Ciabatta-Menge, `pdf`-Zeilen „prüfen“.

### G-06 Vor dem Veröffentlichen: Adresse der Seite fehlt in den Meta-Angaben

- **Seite:** alle.
- **Stelle:** `<meta property="og:image" content="/og/default.png">` ist ein relativer Pfad. `canonical` und `og:url` fehlen. Die Sitemap nennt `https://example.org/…`. `robots.txt` hat keine Sitemap-Zeile.
- **Was auffällt:** Mit relativem Bildpfad zeigen WhatsApp, iMessage und andere kein Vorschaubild. Ursache ist bekannt (REPORT, Abschnitt 5, Frage 12): Der Build lief ohne `PH4_SITE`.
- **Vorschlag:** Beim Deploy `PH4_SITE` setzen, danach einmal prüfen, dass `og:image` mit `https://` beginnt. `robots.txt` um `Sitemap: <adresse>/sitemap-index.xml` ergänzen.
- **Valentin entscheiden?** Nein, nur die Domain nennen.
- **Valentins Text?** Nein.

## Sollte

### G-07 „Mehle“: T65 „Gut für Baguette, Landbrot und Standardbrot“

- **Seite:** Startseite, „Mehle“, Karte Molen de Windotter.
- **Screenshot:** `tiles/home-offen-1512-t3.png`, `tiles/home-offen-1512-t4.png`.
- **Was auffällt:** Direkt darunter, in „Welches Mehl ergibt welches Brot?“, ist das Landbrot „550 S-Fit + 1050“, ohne T65. T65 steckt im Pain de Campagne und im Saatenbrot. Ein „Standardbrot“ gibt es auf der Seite nicht, das Baguette ist nicht veröffentlicht.
- **Vorschlag:** Die Brotnamen der Seite nehmen, z. B. „Gut für Pain de Campagne und Saatenbrot.“
- **Valentin entscheiden?** Ja.
- **Valentins Text?** Ja. Nur gemeldet.

### G-08 Unter „foto folgt“ steht trotzdem eine Bildunterschrift

- **Seite:** alle Rezepte und Varianten ohne Krumenfoto: BR-01 Pain de Campagne und Weißbrot, BR-02 (drei Varianten), BR-03, BR-04, BR-05 Dinkelvollkorn und Weizenvollkorn, BR-06, BR-07.
- **Stelle:** DETAIL-Rahmen in der Seitenleiste: Fläche „foto folgt“, darunter z. B. „krume vom dinkelvollkorn“.
- **Screenshot:** `br-05-dinkelvollkorn-krume-1512.png`, `tiles/skalierung-sheet.png` (oben links), `tiles/br-07-ciabatta-1512-t2.png`.
- **Was auffällt:** Im REPORT (Runde 12, Antwort 3) steht: „Eine Bildunterschrift steht nur noch unter einem eigenen Foto der Variante.“ Auf der Seite steht sie weiter unter jedem leeren Rahmen.
- **Vorschlag:** Ohne Foto die Leiste „DETAIL | krume …“ weglassen, oder den Satz im REPORT streichen, wenn die Leiste bleiben soll.
- **Valentin entscheiden?** Ja, kurz: Leiste unter „foto folgt“ ja oder nein.
- **Valentins Text?** Nein.

### G-09 Dasselbe Mehl heißt in den Stücklisten verschieden

- **Seite:** BR-01, BR-02, BR-03 (Seite, Handy-Blatt, PDF).
- **Stelle:** BR-01 Landbrot und BR-03 Bauernbrot: „Weizenmehl Type 1050“. BR-02: „Weizenmehl 1050“. In derselben Liste daneben „Weizenmehl 550 S-Fit“ ohne „Type“. Kästen und „Mehle“ schreiben nur „1050“.
- **Screenshot:** `br-01-sheet-offen-390.png`, `pdf-br-01-weizenbrot.png`, `pdf-br-02-vollkornbrot.png`.
- **Vorschlag:** Überall „Weizenmehl 1050“.
- **Valentin entscheiden?** Nein.
- **Valentins Text?** Nein.

### G-10 Handschrift nicht überall klein geschrieben

- **Seite:** Startseite, Starter-Seite, alle Rezeptseiten.
- **Stelle:**
  - Startseite, Notiz am Schriftzug: „pH4 steht für den pH-Wert von Sauerteig“
  - Rezeptseiten, Schlusssatz unter dem Arbeitsplan: „Geh nach dem Teig, nicht nach der Uhr.“ Im PDF steht derselbe Satz klein: „geh nach dem teig, nicht nach der uhr.“
  - Starter-Seite: „Wenn es mal schnell gehen soll: Starter in den Ofen und Licht an. Bei 26–28 °C erreicht der Starter oft schon nach 2–3 h seinen Peak.“ und „Der Starter, der in deinem Teig landet, besteht ja zur Hälfte aus Mehl.“
- **Screenshot:** `tiles/home-1512-t1.png`, `tiles/br-01-weizenbrot-1512-t2.png`, `tiles/starter-1512-t1.png`, `tiles/starter-1512-t2.png`.
- **Was auffällt:** In Rock Salt sind Großbuchstaben sichtbar größer. Alle anderen Handnotizen (Arbeitsplan, Zeitplan, „damit dein brot genauso aufgeht“, „im winter eher 4–6 h“) sind klein.
- **Vorschlag:** Diese vier klein setzen, „pH4“ und „pH“ bleiben wie sie sind.
- **Valentin entscheiden?** Ja.
- **Valentins Text?** Ja. Nur gemeldet.

### G-11 Focaccia: Randnotiz wiederholt den Schritt

- **Seite:** `/rezepte/br-06-focaccia/`, beide Pläne.
- **Stelle:** Über Nacht, Schritt 060: „… Mit geölten Fingern in die Ecken schieben, nicht mehr falten.“ Notiz daran: „mit geölten fingern in die ecken schieben und kleine kuhlen in den teig drücken.“ Die Kuhlen kommen erst im nächsten Schritt 070 („Dellen in den Teig drücken“). An einem Tag: dieselbe Notiz am Schritt „… mit geölten Fingern in die Ecken schieben und 45 min ruhen lassen.“
- **Screenshot:** `br-06-focaccia-1512.png`.
- **Was auffällt:** SPEC §5: Randnotizen wiederholen keinen Text der Seite. Die erste Hälfte der Notiz steht wörtlich im Schritt, die zweite gehört zum nächsten. Dazu zwei Wörter für dasselbe: „Kuhlen“ und „Dellen“.
- **Vorschlag:** Notiz an den Backschritt hängen und auf den neuen Teil kürzen, oder weglassen.
- **Valentin entscheiden?** Ja.
- **Valentins Text?** Ja (die Notiz). Nur gemeldet.

### G-12 FAQ 18: Antwort beantwortet die Frage nur im ersten Satz

- **Seite:** Startseite, „Teig & Gare“.
- **Stelle:** „Wann wird der Toast gebacken, damit er mild bleibt?“ Antwort: „Am selben Tag. Kräftig kneten (Fenstertest), beim Formen die Luft herausdrücken und eng aufrollen.“
- **Screenshot:** `home-offen-1512.png`.
- **Was auffällt:** Kneten und Aufrollen haben mit „mild“ nichts zu tun und stehen schon im Arbeitsplan.
- **Vorschlag:** „Am selben Tag, ohne Nacht im Kühlschrank.“
- **Valentin entscheiden?** Nein.
- **Valentins Text?** Nein (Claude Code laut `docs/FAQ-REVIEW.md`).

### G-13 PDF: „550 S-Fit“ bricht nach dem Bindestrich um

- **Seite:** PDF-Blätter von BR-01 Landbrot und Weißbrot, dazu die PDF-Vorschau auf der Rezeptseite.
- **Stelle:** Stückliste links: „Weizenmehl 550 S-“ / „Fit“.
- **Screenshot:** `pdf-br-01-weizenbrot.png`, `tiles/br-01-weizenbrot-1512-t3.png`.
- **Vorschlag:** „S-Fit“ mit geschütztem Bindestrich setzen, dann bricht die Zeile vor „S-Fit“ um.
- **Valentin entscheiden?** Nein.
- **Valentins Text?** Nein.

### G-14 Handy: „schließen↓“ ohne Leerzeichen

- **Seite:** alle Rezeptseiten bei 390 px, geöffnete Stückliste.
- **Stelle:** Leiste oben: „1 laib schließen↓“. Die geschlossene Leiste hat das Leerzeichen: „5 zutaten ↑“.
- **Screenshot:** `br-01-sheet-offen-390.png`.
- **Vorschlag:** Leerzeichen vor „↓“.
- **Valentin entscheiden?** Nein.
- **Valentins Text?** Nein.

### G-15 Stückliste-Kopf: mal klein, mal groß geschrieben

- **Seite:** alle Rezeptseiten.
- **Stelle:** „1 laib“, „kleiner laib“, „2 laibe“ gegen „1 Toastbrot“, „kleinere Form“, „1 Focaccia“, „2 Ciabatta“. Im PDF ist alles klein („2 toastbrote“, „1 ciabatta“).
- **Screenshot:** `tiles/br-05-sauerteig-toast-1512-t1.png`, `tiles/br-06-focaccia-1512-t1.png`, `tiles/br-01-weizenbrot-1512-t1.png`.
- **Vorschlag:** Auf der Seite auch klein, wie die anderen Mono-Beschriftungen.
- **Valentin entscheiden?** Nein.
- **Valentins Text?** Ja (die Wörter aus Runde 8). Es geht nur um die Schreibweise.

### G-16 Focaccia und Ciabatta: Artikel wechselt

- **Stelle:**
  - Focaccia, Stückliste-Kopf: „kleines Focaccia“, „großes Focaccia“ (sächlich). Bildunterschrift: „krume von der focaccia“ (weiblich).
  - FAQ 29 „Was brauche ich am Anfang?“: „so wie beim Ciabatta“. Rezept: „Die Ciabatta mit dem Backpapier … setzen“, Bildunterschrift „krume von der ciabatta“.
- **Screenshot:** `br-06-focaccia-2x-1512.png` (2×; 0,5× und 1,5× im Seitentext geprüft), `home-offen-1512.png`.
- **Vorschlag:** Einen Artikel wählen. Mit „die“: „kleine Focaccia“, „große Focaccia“, „wie bei der Ciabatta“.
- **Valentin entscheiden?** Ja.
- **Valentins Text?** Ja. Nur gemeldet.

## Kann

### G-17 PDF Saatenbrot: zwei Zeilen ohne Artikel

- **Stelle:** BR-04, alle 8 Blätter: „abgedeckt in kühlschrank“ und „saatenseite unten in gärkorb“. Alle anderen Rezepte: „abgedeckt in den kühlschrank“, „naht oben in den gärkorb“.
- **Screenshot:** `pdf-br-04-saatenbrot-nacht-2x.png`.
- **Vorschlag:** „in den kühlschrank“, „in den gärkorb“. Danach das 2×-Blatt „Über Nacht“ ansehen, dort ist am wenigsten Platz.
- **Valentin entscheiden?** Nein. **Valentins Text?** Nein (Entwurf).

### G-18 Gerader Apostroph

- **Stelle:** „Probier's einfach aus.“ (Über pH4), „wenn's mal schnell gehen muss“ (Plan-Notiz), „So mach ich's:“ (PDF).
- **Screenshot:** `tiles/home-1512-t6.png`.
- **Vorschlag:** typografischer Apostroph: „Probier’s“, „wenn’s“, „ich’s“.
- **Valentin entscheiden?** Nein. **Valentins Text?** Ja, „Probier's“ und „wenn's“. Nur gemeldet.

### G-19 Startseite: derselbe Satz zweimal, mit anderem Komma

- **Stelle:** Einleitung oben: „… wie ich meine Brote backe und was ich bisher … gelernt habe, was bei mir schiefgelaufen ist …“. Über pH4, erster Absatz: „… wie ich meine Brote backe, was ich bisher … gelernt habe, was bei mir schiefgelaufen ist …“.
- **Screenshot:** `tiles/home-1512-t1.png`, `tiles/home-1512-t6.png`.
- **Vorschlag:** Gleiche Kommasetzung, oder der Absatz steht nur an einer Stelle.
- **Valentin entscheiden?** Ja. **Valentins Text?** Ja. Nur gemeldet.

### G-20 „ca. 24 h“ gegen den Zeitplan darunter

- **Seite:** alle Rezepte, Plan „Über Nacht“.
- **Stelle:** Kopf und Schriftfeld „ca. 24 h“ (BR-01). Der Zeitplan läuft von 21:00 am Vorabend bis etwa 11:30 an Tag 2.
- **Screenshot:** `tiles/br-01-weizenbrot-1512-t2.png`.
- **Was auffällt:** Die Dauer zählt vom Füttern am Morgen bis aus dem Ofen. Vorabend und Auskühlen sind nicht drin. Das ist bei allen Rezepten gleich gerechnet, steht aber nirgends.
- **Vorschlag:** So lassen, oder die Dauer ab Vorabend angeben.
- **Valentin entscheiden?** Ja (die Gesamtdauer war schon als offen notiert). **Valentins Text?** Nein.

### G-21 Starter-Seite und Vorschaubild: Groß- und Kleinschreibung in Mono

- **Stelle:** Merkhilfe: „bald backen“, „nachmittags backen“, „nächster Morgen“. Fußzeile der Merkhilfe: „im Sommer schneller, im Winter langsamer“. Vorschaubild Starter: „am Tag vor dem Backen, sonst alle 5–7 Tage“. Alle anderen Mono-Zeilen sind klein („über nacht“, „ca. 24 h“).
- **Screenshot:** `tiles/starter-1512-t2.png`, `og-uebersicht.png`.
- **Vorschlag:** einheitlich klein.
- **Valentin entscheiden?** Ja. **Valentins Text?** Ja. Nur gemeldet.

### G-22 FAQ 3 und Arbeitsplan beschreiben den Vorabend verschieden

- **Stelle:** FAQ 3: „Abends den Starter rausstellen, morgens füttern und am Nachmittag einmal kurz den Teig machen.“ Arbeitsplan: Vorabend „Starter aus dem Kühlschrank nehmen und füttern“, Morgens nochmal füttern, Mittags mischen.
- **Screenshot:** `home-offen-1512.png`, `tiles/br-01-weizenbrot-1512-t1.png`.
- **Valentin entscheiden?** Ja. **Valentins Text?** Ja (FAQ 3). Nur gemeldet.

### G-23 Dinkelvollkorn „Bis ca. 30 % im Brot“ gegen Toast Dinkelvollkorn

- **Stelle:** „Mehle“: „Bis ca. 30 % im Brot.“ Toast Dinkelvollkorn: 150 g von 440 g Mehl, das sind 34 %. Vollkornbrot liegt mit 130 von 575 g bei 23 %.
- **Screenshot:** `tiles/home-offen-1512-t3.png`.
- **Valentin entscheiden?** Ja, falls es dich stört. **Valentins Text?** Ja. Nur gemeldet.

### G-24 Ciabatta: Stockgare im Zeitplan eine Stunde länger als im Schritt

- **Stelle:** Über Nacht: Schritt „ca. 2 h“, Zeitplan „stockgare, ca. 3 h“. An einem Tag: Schritt „ca. 3 h“, Zeitplan „ca. 4 h“. Am Computer ist das Kästchen nicht zu sehen (`tiles/br-07-ciabatta-1512-t2.png`), der Wert steht aber in der Textfassung des Zeitplans für Screenreader.
- **Was auffällt:** Der Zeitplan rechnet ab Starter. Bei BR-01 bis BR-04 und Focaccia erklärt das der Schritt („Ab dem Starter gerechnet …“), bei der Ciabatta nicht.
- **Vorschlag:** Den Halbsatz auch bei der Ciabatta ergänzen.
- **Valentin entscheiden?** Nein. **Valentins Text?** Nein (Entwurf). Geprüft in der Quelle und im Seitentext.

### G-25 „Mehle“: leere Fläche neben dem Mühlen-Video

- **Stelle:** Karte Molen de Windotter bei 1512 px: unter T65 bleiben links rund 300 px leer, weil das Video die Höhe vorgibt.
- **Screenshot:** `tiles/home-offen-1512-t3.png`.
- **Valentin entscheiden?** Ja, Geschmackssache. **Valentins Text?** Nein.

### G-26 Hohes Fenster: „WEIZEN-BROT“ wird getrennt

- **Stelle:** Rezeptseite bei 1280 × 1400 px. Das Foto wächst mit der Fensterhöhe, die Textspalte wird schmal, der Name bricht um.
- **Screenshot:** `tiles/br-01-hero-vergleich.png` (rechts).
- **Was auffällt:** Bei 1280 × 800 und 1512 × 860 steht der Name in einer Zeile. Trennung ist laut SPEC als Notlösung erlaubt.
- **Valentin entscheiden?** Nein. **Valentins Text?** Nein.

### G-27 Startseite: ein `<img>` ohne Quelle und ohne Maße

- **Stelle:** Das Overlay-Bild fürs Auge (Touch) steht leer im HTML: `alt=""`, kein `src`, keine Breite und Höhe. Es wird erst beim Antippen gefüllt.
- **Screenshot:** keiner, im HTML geprüft.
- **Vorschlag:** `width` und `height` beim Füllen mitsetzen. Kein sichtbarer Fehler.
- **Valentin entscheiden?** Nein. **Valentins Text?** Nein.

## Rechtschreibung in Valentins Texten

Nur Liste, nichts geändert:

- „Probier's“ mit geradem Apostroph (G-18).
- „beim Ciabatta“ (FAQ 29) und „kleines / großes Focaccia“ gegen „die Ciabatta“, „von der focaccia“ (G-16).
- „nächster Morgen“ groß zwischen klein geschriebenen Zeilen (G-21).
- Sonst keine Tippfehler gefunden in: Einleitung, Über pH4, Untertitel, Variantenhinweise, Handnotizen, FAQ 1–14, 19, 20, 22, 23, 27, 29, Starter-Seite, Rezepttexte.

## Top 10

1. **G-01** Ciabatta: „2 Ciabatta“ im Kopf, „In 4 Streifen teilen“ im Schritt, bei jeder Menge.
2. **G-04** Toast und Focaccia: Autolyse- und Salz-Notiz widersprechen dem Schritt.
3. **G-03** Focaccia-Mehl: „mind. 12 % Eiweiß“ in der Stückliste, „Mindestens 13 %“ in FAQ 28.
4. **G-02** Toast bei 2×: zwei Brote, aber „in 3 gleich schwere Stücke“.
5. **G-05** Offen: `TODO(valentin)` steht sichtbar auf 6 Rezeptseiten, auf 100 der 120 PDF-Blätter und im Datenschutz.
6. **G-06** Vor dem Veröffentlichen `PH4_SITE` setzen, sonst kein Vorschaubild in WhatsApp.
7. **G-07** „Mehle“: T65 „gut für Landbrot und Standardbrot“ passt nicht zur Übersicht darunter.
8. **G-08** Unter „foto folgt“ steht weiter eine Bildunterschrift, anders als im REPORT.
9. **G-10** Vier Handnotizen haben Großbuchstaben, der Schlusssatz ist im PDF klein und auf der Seite groß.
10. **G-09** „Weizenmehl Type 1050“ und „Weizenmehl 1050“ für dasselbe Mehl.
