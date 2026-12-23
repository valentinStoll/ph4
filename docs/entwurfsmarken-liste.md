# Entwurfsmarken vor dem Livegang

Stand: 2026-12-23, nach Commit b7226e5 (FAQ-Fragen 05 und 18 sind raus). Noch ist keine Marke entfernt. Diese Liste ist zum Freigeben gedacht. Antworte einfach mit den Nummern, zum Beispiel: „1 ok, 4 ändern: …, 12 raus“.

So habe ich gesucht: Ich habe die Seite vollständig gebaut und alle 174 HTML-Seiten des Live-Builds durchsucht, einschließlich 404, Impressum, Datenschutz, aller Rezepte mit allen Plan- und Variantenständen (die liegen alle im HTML) und des Backmodus. Außerdem den Text aller 150 PDFs und die Skript- und Stildateien. Gesucht habe ich nach „entwurf“ (auch versteckt und nur für Screenreader), nach „TODO“ und nach dem Entwurfs-Stil (`draft-tag`).

Kurz gesagt:

- **Sichtbare Marke „entwurf“:** 4 Stellen (Teil A), alle auf der Startseite und im Backmodus.
- **„TODO“ auf der Seite:** nirgends sichtbar. Ein Kommentar steht nur im Seitenquelltext (Teil B).
- **Nur für Screenreader:** Es wird keine Marke „entwurf“ vorgelesen (Teil C).
- **PDFs:** keine Marke und kein TODO (Teil C).
- **Entwurf im Quelltext, aber ohne Marke auf der Seite:** Teil D. Diese Texte stehen heute schon unmarkiert auf der Seite. Bitte trotzdem ansehen, damit nichts verloren geht.
- **„foto folgt“ bleibt** (Teil F, nur zur Übersicht).

Die Zeilenangaben beziehen sich auf den Stand von Commit b7226e5.

---

## A. Sichtbare Marke „entwurf“

### Startseite `/`

**1. Equipment, Datenblatt „Ikea VARDAGEN Topf“** (das Teil ist beim Laden gewählt, die Marke ist also sofort sichtbar)
- Text mit Marke: „Für alle Laibe nehme ich denselben Topf, entweder den von Ikea oder den Bräter von Le Creuset. Auch die Focaccia backe ich im Topf. Sie geht aber genauso in einer Backform oder auf dem Blech.“ + `entwurf`
- sichtbar
- Quelle: Text in `src/content/tools.ts:34` (`TOOL_NOTES.pot`), Marke in `src/components/ToolWall.astro:163`

**2. Equipment, Datenblatt „Le Creuset ovaler Bräter“** (sichtbar, sobald man den Bräter wählt)
- Text mit Marke: derselbe Satz wie in 1: „Für alle Laibe nehme ich denselben Topf, entweder den von Ikea oder den Bräter von Le Creuset. Auch die Focaccia backe ich im Topf. Sie geht aber genauso in einer Backform oder auf dem Blech.“ + `entwurf`
- sichtbar
- Quelle: `src/content/tools.ts:37` (`TOOL_NOTES.roaster`), Marke in `src/components/ToolWall.astro:163`

**3. Was ich gelernt habe › „Was brauche ich am Anfang?“ (aufgeklappt), Linkzeile am Ende der Antwort**
- Text mit Marke: „Alle Teile mit Maßen: Equipment ↑“ + `entwurf`
- sichtbar
- Quelle: Linktext in `src/content/tools.ts:62` (`TOOL_WALL.faqLink`) und `:42` (`heading`), Marke in `src/components/FaqItem.astro:216`
- Bis heute stand dieselbe Zeile auch unter „Welches Equipment benutze ich?“. Die Frage ist jetzt raus.

### Alle sieben Rezeptseiten `/rezepte/br-01-weizenbrot/` bis `/rezepte/br-07-ciabatta/`

**4. Backmodus (Handy quer), Leiste unten zwischen ← und „weiter →“**
- Text mit Marke: „bildschirm an lassen“ (der Schalter, angeschaltet heißt er „bildschirm bleibt an“) · „zur seite“ + `entwurf`
- sichtbar im Backmodus. Den Schalter gibt es nur auf Geräten, die den Bildschirm wach halten können.
- Quelle: `src/components/BakeMode.astro:55` („bildschirm an lassen“), `:58` („zur seite“), Marke `:60`; die beiden Schalterwörter in `src/lib/bakeMode.ts:36`

---

## B. „TODO“ im Seitenquelltext (nicht sichtbar)

**5. Starterseite `/starter/`, HTML-Kommentar über „So füttere ich ihn“**
- Text: `<!-- TODO(valentin): add concrete feeding steps; the sections are drafts. -->`
- nur im Quelltext der Seite, wer „Seitenquelltext anzeigen“ öffnet, sieht ihn
- Quelle: `src/pages/starter.astro:172`

---

## C. Nur für Screenreader und in den PDFs

**Nur Screenreader:** Es wird keine Marke „entwurf“ und kein „TODO“ vorgelesen. Es gibt keine versteckten Marken. Die Texte, die nur vorgelesen werden und im Quelltext als Entwurf gelten, stehen in Teil D und sind dort mit „nur Screenreader“ gekennzeichnet.

**PDFs:** Alle 150 PDFs (alle Rezepte, Pläne und Mengen) habe ich als Text ausgelesen. Sie enthalten kein „entwurf“ und kein „TODO“.

---

## D. Entwurf im Quelltext, aber ohne Marke auf der Seite

Diese Texte sind im Quelltext als Entwurf vermerkt (`TODO(valentin)` oder `draft: true`), tragen auf der Seite aber keine Marke. Wenn du sie freigibst, nehme ich nur den Vermerk im Quelltext weg.

### Startseite `/`

**6. Equipment, Zeile neben der Überschrift**
- „8 teile, ein maßstab“
- sichtbar
- `src/content/tools.ts:45`, `src/components/ToolWall.astro:54`

**7. Equipment, Feldnamen und Angaben im Datenblatt**
- „teil“ · „maße“ · „stoff, inhalt“ · „maßstab“ · „ansicht“ · „10 px pro cm“ (Handy: „5 px pro cm“) · „links ansicht, rechts schnitt“ · „gebraucht in“
- sichtbar
- `src/content/tools.ts:46–60`, `src/components/ToolWall.astro:124`

**8. Equipment, Ersatztexte, wenn etwas fehlt**
- „in keinem rezept genannt“ · „notiz folgt“
- heute nirgends zu sehen: jedes Teil hat eine Notiz und ein Rezept
- `src/content/tools.ts:47–48`

**9. Equipment, Namen der Bedienteile**
- „Teil wählen“ (die Auswahl der Teile) · „Datenblatt ‹Name des Teils›“
- nur Screenreader
- `src/content/tools.ts:50`, `src/components/ToolWall.astro:98`

**10. Was ich gelernt habe, Anzahl über jeder Gruppe**
- „4 fragen“ · „5 fragen“ · „6 fragen“ · „6 fragen“ (Erste Schritte, Starter, Teig & Gare, Backen & Aufbewahren)
- sichtbar
- `src/components/HomeLessons.astro:103–105`

**11. Was ich gelernt habe, Name des Filters**
- „Fragen filtern“
- nur Screenreader
- `src/components/HomeLessons.astro:79–80`

**12. Was ich gelernt habe › „Was ist Discard, und muss ich den wegwerfen?“, Etikett**
- „faustregel“. Das Etikett hat der Einbau gewählt, weil jede Starter-Frage eins braucht. Vor FQ1 hatte die Frage keins.
- sichtbar
- `src/content/faq/general.md:103–106`

**13. Was ich gelernt habe, die ganze Fragendatei**
- Die Datei ist als Ganzes noch als Entwurf vermerkt (`draft: true`). Fragen und Antworten sind deine eigenen Texte, deshalb steht keine Marke an ihnen. Der Vermerk sorgt nur dafür, dass docs/TEXTE.md sie als „Entwurf“ führt.
- keine Marke
- `src/content/faq/general.md:14–15`

**14. Einleitung, Maßlinie am Laib, vorgelesen**
- „Laib etwa 25 cm lang und 20 cm breit“
- nur Screenreader. Sichtbar steht dort „ca. 25 × 20 cm“, das sind deine Worte.
- `src/components/HomeIntro.astro:56–59`

**15. Mehl-Block, Name der Mehltüten-Liste**
- „Mehle im Mehl-Finder“
- nur Screenreader
- `src/components/HomeFlourBlock.astro:42`

### Mehl-Seite `/mehl/`

**16. Die ganze Mehlliste**
- Die Datei ist als Ganzes noch als Entwurf vermerkt (`draft: true`). Die Texte sind deine Liste, deshalb steht keine Marke an ihnen.
- keine Marke
- `src/content/flours/flours.yaml:8`

**17. Mehl-Finder, Hinweis zu fehlenden Mehlen**
- „ fehlt: ‹Mehle›“ (zum Beispiel „fehlt: Roggenvollkornmehl“)
- nur Screenreader
- `src/components/FlourFinder.astro:106–108`

**18. Mehl-Finder, Brotliste mit Fotos**
- „Foto von ‹Brot› ansehen“ (das Auge) · „Schließen“ · „Foto: ‹Brot›“ (Name des Fotofensters)
- nur Screenreader
- `src/components/flour-finder/BreadList.astro:168, 240, 252`, `src/lib/breadPhotoOverlay.ts:32`

**19. Sieb-Film, vorgelesen**
- „Gezeichnetes Sieb: Mehl fällt durch und bildet unten einen Hügel, die Kleie bleibt im Sieb.“
- nur Screenreader
- `src/components/flour-page/SieveFilm.astro:38`

### Starterseite `/starter/`

**20. Typenschild, Name**
- „Typenschild ST-00“
- nur Screenreader
- `src/components/starter/TypePlate.astro:93`

**21. Starter unter dem Mikroskop, vorgelesen**
- „Der Starter unter dem Mikroskop, als Schema: wenige große, ovale Hefezellen zwischen vielen kleinen Stäbchen, den Milchsäurebakterien. Hefe lässt das Brot aufgehen, Milchsäurebakterien machen es sauer. Maßstab: 10 µm.“
- nur Screenreader
- `src/components/starter/CultureField.astro:50–52`

**22. Zeichnung 07 „Starter füttern“, Wörter**
- In der Zeichnung: „starter“ · „mehl“ · „wasser“ · „start“ · „×2“. Unter den Bildern: „rest im glas“ · „gleiche teile,“ · „umrühren“ · „gummiband an den stand, warten bis ×2“
- sichtbar
- `src/components/step-graphics/07-starter-fuettern.astro:41–53`

### Alle Rezeptseiten `/rezepte/…`

**23. Arbeitsplan, Hinweis auf den Backmodus (Handy hochkant)**
- „quer halten: backmodus“
- sichtbar
- `src/components/WorkPlan.astro:119–121`

**24. Backmodus, Überschrift der Zutaten eines Schritts**
- „kommt jetzt rein“
- sichtbar im Backmodus
- `src/lib/bakeMode.ts:204`

**25. Arbeitsplan, Lesezeichen**
- „lesezeichen: schritt ‹Nr.›“, erledigt: „…, erledigt“
- nur Screenreader
- `src/lib/workPlanBookmark.ts:84–85`

**26. Bilderfolgen der Arbeitsschritte, Pfeile und Position**
- „Vorheriges Bild“ · „Nächstes Bild“ · „Bild ‹n› von ‹m›: ‹Titel›“
- nur Screenreader
- `src/components/StepCarousel.astro:105`, `src/lib/stepCarousel.ts:86–87`

**27. Titel der kleinen Zeichnungen**
- „Kneten“ (Toast) und die Titel der Zeichnungen, die nicht zu deinen Zeichnungen 01–09 gehören: „Formen“, „Stückgare“, „Teilen“, „Dellen“, „Delle im Schnitt“
- sichtbar als Titel der Zeichnung
- `src/lib/stepDrawings.ts:542–561`

**28. Krumen-Film, vorgelesen** (Laibe BR-01 bis BR-04)
- „Gezeichneter Schnitt durch einen Laib: Beim Backen geht er auf, die Poren öffnen sich“
- nur Screenreader
- `src/pages/rezepte/[slug].astro:127–129`

**29. Einschneide-Film, vorgelesen** (Laibe, die eingeschnitten werden)
- „Gezeichneter Teigling von oben: Eine Klinge zieht einen gebogenen Schnitt, der sich öffnet“
- nur Screenreader
- `src/pages/rezepte/[slug].astro:144–146`

**30. Maßblatt des Laibs** (BR-01 bis BR-04)
- In der Zeichnung: „von vorn, von oben, von der seite“. Vorgelesen: „Maßblatt: ‹Brot› von vorn, von oben und von der Seite gezeichnet, …“
- sichtbar und Screenreader
- `src/components/LoafSheet.astro:18–19, 39, 169`

**31. Toast, Schriftfeld/Bäckerfelder, Etikett**
- „butter“
- sichtbar (BR-05)
- `src/lib/bakersFields.ts:133–134`

**32. Zeichnung 01 „Dehnen“, Wörter unter den Bildern**
- „rand greifen“ · „hochziehen“ · „über den teig legen“
- sichtbar
- `src/components/step-graphics/01-dehnen-falten.astro:47, 52, 58`

**33. Zeichnung 02 „Falten (Coil Folds)“, Wörter**
- „unter die mitte“ · „anheben“ · „ablegen“ · „eingerollt“
- sichtbar
- `src/components/step-graphics/02-coil-fold.astro:66, 71, 102, 134`

**34. Zeichnung 03 „Einrollen“, Wörter und vorgelesener Text**
- „in die länge ziehen“ · „links zur mitte“ · „rechts darüber“ · „aufrollen“ · „aufgerollt“. Vorgelesen: „Einrollen in fünf Bildern, von oben gesehen. 1: Die Teigkugel etwas in die Länge ziehen, …“
- sichtbar und Screenreader
- `src/components/step-graphics/03-einrollen.astro:280–290`

**35. Zeichnung „Spannen“, Wörter und vorgelesener Text**
- „teig mit beiden händen umfassen“ · „über die fläche zu sich ziehen“ · „unten fassen, nach innen ziehen“ · „etwas drehen, wiederholen“. Vorgelesen: „Den Teig auf der Arbeitsfläche spannen, in fünf Bildern, von oben gesehen. …“
- sichtbar und Screenreader
- `src/components/step-graphics/08-rolle-spannen.astro:215–227`

**36. Zeichnung 04 „Vernähen“, Wörter und vorgelesener Text**
- „naht“ · „von links“ · „von rechts“ · „im wechsel bis vorn“. Vorgelesen: „Vernähen in drei Bildern, der Laib im Gärkorb von oben, Naht oben. …“
- sichtbar und Screenreader
- `src/components/step-graphics/04-vernaehen.astro:151–160`

**37. Zeichnung 05 „Vom Gärkorb in den Topf“, Wörter und vorgelesener Text**
- In der Zeichnung: „naht oben“ · „heiß“. Unter den Bildern: „laib im gärkorb“ · „über dem topf umdrehen“ · „einschneiden“ · „deckel drauf“ · „tief, schräg“ (nach dem Maß aus dem Schritt). Vorgelesen: „Vier Bilder“ bzw. „Fünf Bilder: Der Laib liegt mit der Naht nach oben im Gärkorb. …“
- sichtbar und Screenreader
- `src/components/step-graphics/05-gaerkorb-topf.astro:68–80`

**38. Zeichnung 06 „Backen“, Wörter und vorgelesene Texte**
- „mit deckel“ · „ohne deckel“, außerdem die Wörter hinter der Zeit: „unterste schiene“ (Focaccia), „mit dampf“ · „fertig backen“ (Ciabatta). Vorgelesen zum Beispiel: „Zwei Töpfe im Schnitt. Links mit Deckel: der eingeschnittene Laib. Rechts ohne Deckel: …“
- sichtbar und Screenreader
- `src/components/step-graphics/06-backen.astro:125–139`, `src/lib/stepDrawings.ts:314–363`

**39. Zeichnung „Saatenkruste“ (BR-04), Wörter und vorgelesener Text**
- „oben anfeuchten“ · „in die leinsamen drücken“ · „saatenseite nach unten“ · „naht oben“ · „nass“. Vorgelesen: „Saatenkruste in drei Bildern, alles im Schnitt. …“
- sichtbar und Screenreader
- `src/components/step-graphics/10-saatenkruste.astro:60–65`

**40. Zeichnung „Fingerprobe“ (nur Pläne „An einem Tag“, BR-01 bis BR-04), Wörter und vorgelesener Text**
- „finger sanft eindrücken“ · „bemehlt“ · „zu früh“ / „federt sofort zurück“ · „genau richtig“ / „federt langsam zurück“ · „zu spät“ / „die delle bleibt“. Vorgelesen: „Fingerprobe in vier Bildern. 1: Der Teigling liegt im Gärkorb, im Schnitt gezeichnet. …“
- sichtbar und Screenreader
- `src/components/step-graphics/11-fingerprobe.astro:52–61`

**41. Zeichnungen Toast, Focaccia, Ciabatta und Stockgare, Wörter**
- „bis ‹Ziel› volumen“ (Stockgare) · „naht unten“ · „teigkarte“ · „abstand“ · „3 stücke eng aufrollen“ · „luft zum rand“ · „mit geölten fingern“ · „bis zum boden“ · „federt zurück“ · „in ‹n› streifen“ · „nicht teilen“ · „auf backpapier heben“
- sichtbar
- `src/components/StepDrawings.astro:552–580`

### PDFs `/pdf/…`

**42. Handschriftliche Zeile auf dem Blatt, BR-05 bis BR-07**
- BR-05: „die butter erst einkneten, wenn der teig schon glatt ist.“ · BR-06: „beim olivenöl nicht sparen. es kommt reichlich in den topf und nochmal obendrauf.“ · BR-07: „die arbeitsfläche stark bemehlen. dann klebt der teig nicht, und die luft bleibt drin.“
- sichtbar in den PDFs (30 Dateien)
- `src/content/sheetTips.ts:15–20`

### 404 `/404.html`

**43. Zeichnung „Soll und Ist“**
- „soll“ · „ist“
- sichtbar
- `src/pages/404.astro:14, 164, 170`

**44. Knopf**
- „Zu allen Rezepten“
- sichtbar
- `src/content/site.ts:23–24`

### Impressum `/impressum/`

**45. Feldnamen und Sätze**
- „verantwortlich“ · „kontakt“ · „Du erreichst mich per E-Mail unter kontakt@ph4-sauerteig.de.“
- sichtbar
- `src/pages/impressum.astro:17, 25, 55, 75, 79–80`

**46. Seitenbeschreibung**
- „Wer hinter pH4 steht.“
- Suchmaschinen und Linkvorschau. Die Seite selbst steht auf noindex.
- `src/pages/impressum.astro:50`

### Alle Seiten

**47. Schriftfeld im Seitenquelltext**
- Zeile „werkzeug | astro, statisch, ohne tracker“
- nur im Quelltext der Seite (HTML-Kommentar ganz oben)
- `src/lib/sourceTitleBlock.ts:37–38`

### Datenschutz `/datenschutz/`

Keine Marke und kein Entwurfsvermerk.

---

## E. Marken, die heute nicht erscheinen, aber anspringen können

Diese Stellen zeigen die Marke „entwurf“ erst, wenn sich etwas ändert. Heute stehen sie auf keiner Seite.

**48. Impressum, Satz zur Anschrift**
- „Die Anschrift steht oben als Bild; als Text schicke ich sie dir gern per E-Mail.“ + `entwurf`
- erscheint, sobald das Bild der Anschrift eingetragen ist (`IMPRINT_ADDRESS_IMAGE`, heute leer). Dazu gehören der Feldname „anschrift“ und der Alt-Text „Postanschrift von Valentin Stoll, als Bild“ (`src/config.ts:29–31`), beide als Entwurf vermerkt.
- `src/pages/impressum.astro:60, 84–85`

**49. Impressum, Ersatzzeile ohne E-Mail**
- „Eine E-Mail-Adresse für den Kontakt folgt.“ + `entwurf`
- erscheint nur, wenn keine E-Mail-Adresse eingetragen ist. Heute ist eine eingetragen.
- `src/pages/impressum.astro:91–92`

**50. Unveröffentlichte Rezepte (heute BR-08 Baguette)**
- `entwurf` am Titel, in der Rezeptliste und im Menü
- im Live-Build nie zu sehen, nur in der Vorschau (`astro dev`)
- `src/pages/rezepte/[slug].astro:269`, `src/components/RecipeList.astro:92`, `src/components/MorphNav.astro:77`, `src/content/recipes/br-08-baguette.md:91`

**51. Einzelne Fragen und Absätze, Mehlseite**
- Die Marke erscheint an einer Frage mit `draft: true`, an einem Absatz, der mit „Entwurf: “ beginnt, und an Mehltexten mit Entwurfsvermerk. Heute gibt es keine solche Stelle.
- `src/components/FaqItem.astro:126, 173, 201`, `src/components/flour-page/FlourChapter.astro:74`, `src/components/flour-page/FlourTransition.astro:47`

---

## Offene Platzhalter im Quelltext, ohne Text auf der Seite

Nur zur Vollständigkeit, nicht nummeriert, weil auf der Seite kein Text davon steht:

- Fotos fehlen noch für BR-04, BR-06 und BR-07 (`TODO(valentin)` in den Rezeptdateien, Zeile 7). Auf der Seite steht dafür „foto folgt“.
- Maße von Focaccia und Ciabatta sind Platzhalter (`sizePlaceholder: true`, Zeile 6). Deshalb ist keine Maßlinie zu sehen.
- Backzeit-Hinweis bei Toast, Focaccia und Ciabatta ist aus (`bakeTimeHint: false … TODO(valentin): eigene werte`).
- Hinweise am Starterglas (`src/content/starter/st-00-starter.md:12, 16, 19`, `hint: "TODO(valentin)"`) werden nirgends angezeigt.
- Anschrift für das Impressum (`src/config.ts:18`): heute ohne Anschriftfeld.
- Regel „Stückliste liest mit“ (`src/lib/stepUses.ts:8`), noch zu bestätigen. Sie steuert die Markierung der Zutaten, ohne eigene Wörter.
- Ersatztexte, die heute nie greifen: „hinweis zu dieser variante“ (`src/pages/rezepte/[slug].astro:52`), „beschreibung“ (`src/components/FlourOverview.astro:106`), „bestätigen“ in der Merkhilfe (`src/pages/starter.astro:226`).

---

## F. „foto folgt“ (bleibt, nur zur Übersicht)

| Seite | Anzahl | Wo |
|---|---|---|
| `/` | 3 | Rezeptliste, Fotos der Brote ohne eigenes Foto |
| `/mehl/` | 18 | Mehl-Übersicht und Fotofenster der Brotliste |
| `/rezepte/br-01-weizenbrot/`, `br-03`, `br-04` | je 2 | Detailfoto und Maßblatt (`photo-pending-tag`) |
| `/rezepte/br-02-halbvollkornbrot/` | 6 | Detailfoto und Maßblatt, je Variante |
| `/rezepte/br-05-sauerteig-toast/`, `br-06`, `br-07` | je 2 | Kopffoto und Krumenfoto (`photo-placeholder`) |
| PDFs | 0 | |
