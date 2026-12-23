# Texte der Seite

Alle Texte, die auf pH4 zu sehen sind oder vorgelesen werden, nach Seiten sortiert. Zum Durchlesen und Umschreiben; geändert wird weiterhin in den Quelldateien. Die Datei steht jeweils im letzten Teil der Spalte „Ort/Feld“ (nach dem letzten „·“), bei Inhaltsdateien mit dem Feld dahinter (nach „›“).

Stand: 2026-12-23. Gesamt: **1685 Texte**, davon **439 fertig**, **1235 Entwurf**, **11 TODO(valentin)**.

## So ist die Liste zu lesen

- **fertig**: abgestimmt, aus SPEC oder Mockup, oder eine neutrale Beschriftung (Knöpfe, Spaltenköpfe, vorgelesene Bezeichnungen). „fertig (bestätigen)“ heißt: aus dem Mockup übernommen, im Code aber noch als „bitte bestätigen“ markiert. Zählt als fertig.
- **Entwurf**: Text steht, ist aber noch nicht von dir freigegeben. Dazu gehört alles aus Rezepten und Startertext, die als Entwurf markiert sind (alle acht Rezepte sind es zurzeit), Texte mit „Entwurf:“ davor und neutrale Sätze, die Claude ohne Vorlage geschrieben hat.
- **TODO(valentin)**: Platzhalter, hier fehlt dein Text.

Weitere Hinweise:

- Steht in „Aktueller Text“ ein „ / “, sind das Teile, die getrennt angezeigt werden (z. B. Menge und Zutat in zwei Spalten, oder zwei Zeilen).
- Spitze Klammern wie ‹Plan› sind Stellen, die automatisch gefüllt werden.
- „vorgelesen“ heißt: nur für Screenreader, nicht sichtbar.
- Groß- und Kleinschreibung wie in der Quelle. Manche Stellen zeigt die Seite per Gestaltung in Großbuchstaben oder klein (z. B. die Mono-Zeilen).
- Rezepte, die noch nicht veröffentlicht sind, tragen auf der Seite die Marke „entwurf“ (siehe „Überall“).

## Überall

Texte, die auf jeder Seite oder auf jeder Rezeptseite gleich sind. Sie stehen hier einmal und werden bei den einzelnen Seiten nicht wiederholt.

106 Texte: 76 fertig, 25 Entwurf, 5 TODO(valentin).

| Ort/Feld | Aktueller Text | Status |
| --- | --- | --- |
| Sprunglink (nur Tastatur) · BaseLayout.astro | Zum Inhalt | fertig |
| Browser-Tab und Link-Vorschau · Muster für alle Seiten außer der Startseite · BaseLayout.astro | ‹Seitenname› · pH4 | fertig |
| Navigation · Wortmarke · MorphNav.astro | pH4 | fertig |
| Navigation · Wortmarke, vorgelesen · MorphNav.astro | pH4, zur Startseite | fertig |
| Navigation · Bereich, vorgelesen · MorphNav.astro | Hauptnavigation | fertig |
| Navigation · Knopf geschlossen · MorphNav.astro | rezepte / + | fertig |
| Navigation · Knopf offen · morphNav.ts | schließen / × | fertig |
| Navigation · offenes Menü, vorgelesen · morphNav.ts | Rezepte | fertig |
| Navigation · erster Eintrag · MorphNav.astro | Start | fertig |
| Navigation · weitere Einträge · MorphNav.astro | Titel von Starter, Mehl und allen Rezepten (siehe dort) | fertig |
| Navigation · Marke bei unveröffentlichten Rezepten · DraftTag.astro | entwurf | fertig |
| Navigation ohne JavaScript · Zusatz bei unveröffentlichten Rezepten · MorphNav.astro | (entwurf) | fertig |
| Fußzeile · Wortmarke · Footer.astro | pH4 | fertig |
| Fußzeile · Wortmarke, vorgelesen · Footer.astro | pH4, zur Startseite | fertig |
| Fußzeile · Bereich, vorgelesen · Footer.astro | Rechtliches und Quellcode | fertig |
| Fußzeile · Link 1 · Footer.astro | impressum | fertig |
| Fußzeile · Link 2 · Footer.astro | datenschutz | fertig |
| Fußzeile · Link 3 · Footer.astro | github | fertig |
| Fußzeile · Schriftfeld · Feldnamen (Blätter wie Starter, Mehl, Rezepte) · Footer.astro | blatt / titel / stand | Entwurf |
| Fußzeile · Schriftfeld · Inhalt auf einem Blatt · Footer.astro (aus lib/sheets.ts) | ‹Code› / ‹Titel› / ‹Stand wie am Anhänger› | fertig |
| Fußzeile · Schriftfeld · Startseite · Footer.astro | blatt: Start / blätter: ‹Anzahl› / stand: ‹Monat des Builds› | Entwurf |
| Fußzeile · Schriftfeld · andere Seiten (Impressum, Datenschutz, 404) · Footer.astro | blatt: – / titel: ‹Seitenname› / stand: ‹Monat des Builds› | Entwurf |
| Fußzeile · Liste aller Blätter · Überschrift · Footer.astro | alle blätter | Entwurf |
| Fußzeile · Liste aller Blätter, vorgelesen · Footer.astro | Alle Blätter | Entwurf |
| Fußzeile · Liste aller Blätter · Einträge · Footer.astro (aus lib/sheets.ts) | ‹Code› ‹Titel› je Blatt (Starter, Mehl, alle Rezepte) | fertig |
| Quelltext und Konsole · Schriftfeld · Feldnamen · sourceTitleBlock.ts | blatt / stand / gebaut / code / werkzeug / quelltext | Entwurf |
| Quelltext und Konsole · Schriftfeld · Zeile werkzeug · sourceTitleBlock.ts | astro, statisch, ohne tracker | Entwurf |
| Quelltext und Konsole · Schriftfeld · code ohne Git · sourceTitleBlock.ts | ohne git gebaut | Entwurf |
| Fotoplatzhalter (Rezepte ohne Foto) · PhotoPlaceholder.astro | foto folgt | fertig |
| Mehle · Mühlen-Video, Platzhalter ohne Datei · OriginVideo.astro | video folgt | fertig |
| Rezept · Handschrift-Notiz unter der Variantenbeschreibung, kurzer Pfeil auf die Beschreibung, Link zur Übersicht · lib/overviewNote.ts | welches mehl für welches brot | fertig |
| Rezept-Foto · Hinweis bei Mehl-Varianten ohne eigenes Foto · rezepte/[slug].astro | foto folgt | fertig |
| Fragen · Markierung · Tag.astro (Inhalt aus den Fragen) | ging schief | fertig |
| Fragen · Markierung · Tag.astro (Inhalt aus den Fragen) | abkürzung | fertig |
| Fragen · Markierung · Tag.astro (Inhalt aus den Fragen) | faustregel | fertig |
| Fragen · Aufklapp-Zeichen · FaqItem.astro | + | fertig |
| Rezeptseite · Hero · Marke bei unveröffentlichten Rezepten · DraftTag.astro | entwurf | fertig |
| Rezeptseite · Umschalter · Beschriftung Mehl (nur bei mehr als einer Mehl-Variante) · RecipeToggles.astro | mehl | fertig |
| Rezeptseite · Arbeitsplan-Kopfzeile · Umschalter, Beschriftung Plan (nur bei mehr als einem Plan) · PlanToggle.astro | plan | fertig |
| Rezeptseite · Seitenspalte, vorgelesen · rezepte/[slug].astro | Stückliste und Schriftfeld | fertig |
| Rezeptseite · Stückliste · Überschrift · PartsList.astro | Stückliste | fertig |
| Rezeptseite · Stückliste · Tabellenbeschriftung, vorgelesen · PartsList.astro | Zutaten ‹Mehl-Variante› | fertig |
| Rezeptseite · Stückliste · Spaltenköpfe, vorgelesen · PartsList.astro | Pos. / Menge / Zutat | fertig |
| Rezeptseite · Stückliste · Knopf · PartsList.astro | andere menge | fertig |
| Rezeptseite · Stückliste · Mengen-Auswahl, vorgelesen · PartsList.astro | Menge | fertig |
| Rezeptseite · Stückliste · Faktoren · scaling.ts | 0,5× / 0,75× / 1× / 1,5× / 2× | fertig |
| Rezeptseite · Stückliste · Kopf je Faktor, Laib-Brote (0,5× / 0,75× / 1× / 1,5× / 2×) · scaling.ts › LOAF_YIELDS | mini laib / kleiner laib / 1 laib / großer laib / 2 laibe | fertig |
| Rezeptseite · Stückliste · Kopf bei anderem Faktor, Form/Blech ohne eigene Wörter (zurzeit keins) · scaling.ts | ‹Faktor› menge (z. B. 2× menge) | fertig |
| Rezeptseite · Stückliste · Fußzeile bei anderem Faktor, Form/Blech/Tuch · scaling.ts | bei 1×: ‹Form› | fertig |
| Rezeptseite · Stückliste · Fußzeile Kastenform bei 0,5× und 0,75× · scaling.ts › TIN_HINTS | kleinere form | fertig |
| Rezeptseite · Stückliste · Fußzeile Kastenform bei 1,5× · scaling.ts › TIN_HINTS | größere form | fertig |
| Rezeptseite · Stückliste · Fußzeile Kastenform bei 2× · scaling.ts › TIN_HINTS | 2 formen | fertig |
| Rezeptseite · Stückliste · Fußzeile Gärkorb bei 0,5× · scaling.ts › BASKET_HINTS | kleinerer gärkorb | fertig |
| Rezeptseite · Stückliste · Fußzeile Gärkorb bei 0,75× · scaling.ts › BASKET_HINTS | gärkorb oval 25 × 15 × 8 cm | fertig |
| Rezeptseite · Stückliste · Fußzeile Gärkorb bei 1,5× · scaling.ts › BASKET_HINTS | größerer gärkorb | fertig |
| Rezeptseite · Stückliste · Fußzeile Gärkorb bei 2× · scaling.ts › BASKET_HINTS | 2 gärkörbe | fertig |
| Rezeptseite · Stückliste · Standard-Ertrag, wenn das Rezept keinen eigenen nennt · scaling.ts | 1 laib | fertig |
| Rezeptseite mobil · Stückliste-Leiste · PartsSheet.astro | Stückliste | fertig |
| Rezeptseite mobil · Stückliste-Leiste · Zähler · scaling.ts | ‹n› zutaten / 1 zutat | fertig |
| Rezeptseite mobil · Stückliste-Leiste · Faktor vor dem Zähler (nur bei anderem Faktor) · recipeControls.ts | ‹Faktor› · (z. B. 2× · ) | fertig |
| Rezeptseite mobil · Stückliste-Leiste · Pfeil · PartsSheet.astro | ↑ | fertig |
| Rezeptseite mobil · offene Stückliste · Kopf · PartsSheet.astro | Stückliste / ‹Ertrag› · schließen ↓ | fertig |
| Rezeptseite · Schriftfeld · vorgelesen · TitleBlock.astro | Schriftfeld | fertig |
| Rezeptseite · Schriftfeld · Feldnamen · rezepte/[slug].astro | objekt / blatt / plan / dauer / stand | fertig |
| Rezeptseite · Krume · Beschriftung links · rezepte/[slug].astro | detail | fertig |
| Rezeptseite · Arbeitsplan · Überschrift · rezepte/[slug].astro | Arbeitsplan | fertig |
| Rezeptseite · Arbeitsplan · Tabellenbeschriftung, vorgelesen · WorkPlan.astro | Arbeitsplan „‹Plan›“ | fertig |
| Rezeptseite · Arbeitsplan · Spaltenköpfe · WorkPlan.astro | phase / ag / arbeitsgang / dauer | fertig |
| Rezeptseite · Maßblatt statt Laib-Foto (Laibe ohne Foto) · Ansichten · LoafSheet.astro | von vorn, von oben, / von der seite | Entwurf |
| Rezeptseite · Maßblatt · vorgelesen · LoafSheet.astro | Maßblatt: ‹Brot› von vorn, von oben und von der Seite gezeichnet, ‹etwa› ‹L› cm lang, ‹B› cm breit und ‹H› cm hoch | Entwurf |
| Rezeptseite · Maßblatt · Hinweis · LoafSheet.astro | foto folgt | fertig |
| Rezeptseite · Krume ohne Foto · gezeichneter Film, vorgelesen · rezepte/[slug].astro | Gezeichneter Schnitt durch einen Laib: Beim Backen geht er auf, die Poren öffnen sich | Entwurf |
| Rezeptseite · Beispiel-Zeitplan · Einschneide-Film, vorgelesen · rezepte/[slug].astro | Gezeichneter Teigling von oben: Eine Klinge zieht einen gebogenen Schnitt, der sich öffnet | Entwurf |
| Rezeptseite · Arbeitsplan · Lesezeichen je Schritt, vorgelesen · workPlanBookmark.ts | lesezeichen: schritt ‹AG› / lesezeichen: schritt ‹AG›, erledigt | Entwurf |
| Rezeptseite · Arbeitsplan · Hinweis auf den Backmodus (nur Handy mit Touch) · WorkPlan.astro | quer halten: backmodus | Entwurf |
| Rezeptseite · Backmodus (Handy quer) · vorgelesen · BakeMode.astro | Backmodus: ‹Rezept› | Entwurf |
| Rezeptseite · Backmodus · Schritte, vorgelesen · BakeMode.astro | Arbeitsschritte, einer je Bild | Entwurf |
| Rezeptseite · Backmodus · Schritt, vorgelesen · bakeMode.ts | Schritt ‹n› von ‹m›, ‹Phase› / schritt ‹n› von ‹m› | Entwurf |
| Rezeptseite · Backmodus · Mengen im Schritt · bakeMode.ts | kommt jetzt rein | Entwurf |
| Rezeptseite · Backmodus · Dauer im Schritt · bakeMode.ts | dauer ‹Dauer› | Entwurf |
| Rezeptseite · Backmodus · Leiste, vorgelesen · BakeMode.astro | Schritt wechseln | Entwurf |
| Rezeptseite · Backmodus · Knopf zurück (vorgelesen) · BakeMode.astro | ← / Schritt zurück | Entwurf |
| Rezeptseite · Backmodus · Knopf vor · BakeMode.astro | weiter → | Entwurf |
| Rezeptseite · Backmodus · Bildschirm-Schalter (nur wo der Browser es kann) · bakeMode.ts | bildschirm an lassen / bildschirm bleibt an | Entwurf |
| Rezeptseite · Backmodus · Schließen · BakeMode.astro | zur seite | Entwurf |
| Rezeptseite · Backmodus · Marke · DraftTag.astro | entwurf | fertig |
| Rezeptseite · Arbeitsplan · Backschritt · Zusatz bei 0,5× · site.ts › BAKE_TIME_HINTS | TODO(valentin): backzeit grob 10–15 min kürzer · schätzung | TODO(valentin) |
| Rezeptseite · Arbeitsplan · Backschritt · Zusatz bei 0,75× · site.ts › BAKE_TIME_HINTS | TODO(valentin): backzeit etwas kürzer · schätzung | TODO(valentin) |
| Rezeptseite · Arbeitsplan · Backschritt · Zusatz bei 1,5× · site.ts › BAKE_TIME_HINTS | TODO(valentin): backzeit grob 10 min länger · schätzung | TODO(valentin) |
| Rezeptseite · Arbeitsplan · Backschritt · Zusatz bei 2× · site.ts › BAKE_TIME_HINTS | TODO(valentin): backzeit grob 15–20 min länger · schätzung | TODO(valentin) |
| Rezeptseite · Arbeitsplan · Schlusssatz · site.ts › SITE_NOTES.closing | Geh nach dem Teig, nicht nach der Uhr. | fertig (bestätigen) |
| Rezeptseite · Zeitplan · Überschrift · rezepte/[slug].astro | Beispiel-Zeitplan | fertig |
| Rezeptseite · Zeitplan · Ende der Leiste · ScheduleBarHorizontal.astro | genießen | fertig |
| Rezeptseite · Zeitplan · Legende · ScheduleBar.astro | du | fertig |
| Rezeptseite · Zeitplan · Legende (nur die Arten, die im Plan vorkommen) · schedule.ts | starter / teig / kühlschrank / ofen / auskühlen | fertig |
| Rezeptseite · Zeitplan mobil · Pfeil vor jedem Handgriff · ScheduleBarVertical.astro | ← ‹Handgriff› | fertig |
| Rezeptseite · Zeitplan · Platzhalter, solange ein Plan keinen Zeitplan hat · ScheduleBar.astro | zeitplan folgt · TODO(valentin) | TODO(valentin) |
| Rezeptseite · Zeitplan · vorgelesen · Titel · ScheduleBar.astro | Beispiel-Zeitplan „‹Plan›“ | fertig |
| Rezeptseite · Zeitplan · vorgelesen · Start · ScheduleBar.astro | Start als Beispiel: ‹Tag› ‹Uhrzeit› Uhr. | fertig |
| Rezeptseite · Zeitplan · vorgelesen · je Abschnitt · ScheduleBar.astro | ‹Abschnitt›, ‹Dauer›: ‹Tag› ‹Uhrzeit› bis ‹Tag› ‹Uhrzeit› | fertig |
| Rezeptseite · Zeitplan · vorgelesen · letzter Abschnitt · ScheduleBar.astro | danach: genießen | fertig |
| Rezeptseite · Zeitplan · vorgelesen · Liste der Handgriffe · ScheduleBar.astro | Handgriffe: / ‹Tag› ‹Uhrzeit›: ‹Handgriff› | fertig |
| Rezeptseite · Zeitplan · Tagesnamen · schedule.ts | vorabend / tag 1 / tag 2 | fertig |
| Rezeptseite · PDF-Bereich · Überschrift · rezepte/[slug].astro | Rezept zum Mitnehmen | fertig |
| Rezeptseite · PDF-Bereich · Text · rezepte/[slug].astro | Stückliste und Ablauf auf einer Seite, zum Ausdrucken oder Aufhängen in der Küche. | Entwurf |
| Rezeptseite · PDF-Bereich · Knopf · rezepte/[slug].astro | PDF laden | fertig |

## Startseite

190 Texte: 63 fertig, 127 Entwurf, 0 TODO(valentin).

| Ort/Feld | Aktueller Text | Status |
| --- | --- | --- |
| Browser-Tab und Link-Vorschau · Titel · index.astro | pH4 | fertig |
| Suchmaschinen und Link-Vorschau · Beschreibung · site.ts › META_DESCRIPTIONS.home | Mein persönliches Sauerteig-Notizbuch. Wie ich backe, was ich gelernt habe und was dabei schiefgelaufen ist. | fertig |
| Link-Vorschau-Bild · Titel · site.ts › SITE_NOTES.ogDefault.title (auch für 404, Datenschutz) | Sauerteig-Rezepte | fertig (bestätigen) |
| Link-Vorschau-Bild · Zeile · site.ts › SITE_NOTES.ogDefault.meta | stückliste / arbeitsplan / zeitplan (je eine Zeile) | fertig (bestätigen) |
| Link-Vorschau-Bild · Wortmarke · og/[slug].astro | pH4 | fertig |
| Wortmarke oben · index.astro | pH4 | fertig |
| Einleitung · Bereich, vorgelesen · HomeIntro.astro | Einleitung | fertig |
| Wortmarke · Randnotiz mit Pfeil · site.ts › HOME_INTRO.wordmarkNote | pH4 steht für den pH-Wert von Sauerteig | fertig |
| Einleitung · Leitabsatz (groß) · site.ts › HOME_INTRO.lead | pH4 ist mein persönliches Notizbuch für Sauerteig-Rezepte. Hier zeige ich dir, wie ich meine Brote backe und was ich bisher in meiner Sauerteig-Journey gelernt habe, was bei mir schiefgelaufen ist und welches Equipment und Mehl ich selbst benutze. | fertig |
| Über pH4 · Absatz 1 · site.ts › ABOUT.intro | pH4 ist mein persönliches Notizbuch für Sauerteig-Rezepte. Hier zeige ich dir, wie ich meine Brote backe, was ich bisher in meiner Sauerteig-Journey gelernt habe, was bei mir schiefgelaufen ist und welches Equipment und Mehl ich selbst benutze. | fertig |
| Über pH4 · Absatz 2 · site.ts › ABOUT.intro | Entstanden ist die Seite, weil ich meine selbst erprobten Rezepte festhalten und mit Freunden und Familie teilen wollte. Ich bekomme oft Fragen, wie genau ich vorgehe, was bei dem Thema auch absolut verständlich ist. Sobald man sich mit Sauerteig beschäftigt, wird man von allen Seiten mit Infos, Tipps und Rezepten erschlagen. So ging es mir am Anfang auch. Hier stehen jetzt all meine Kniffe und Tricks an einem Ort. | fertig |
| Über pH4 · Absatz 3 · site.ts › ABOUT.intro | Außerdem ist die Seite nicht ganz uneigennützig entstanden, denn ich hatte es satt, ständig in meiner Galerie nach den richtigen Screenshots zu suchen. Jetzt reicht ein Blick auf die Seite und ich habe alle Rezepte direkt griffbereit. | fertig |
| Über pH4 · Zwischenüberschrift · site.ts › ABOUT.subheading | Wie alles angefangen hat | fertig |
| Über pH4 · Absatz 4 · site.ts › ABOUT.story | Die Motivation, mich mit Sauerteig zu beschäftigen, hatte einen ganz pragmatischen Grund. Ich war gerade in mein Auslandssemester in den Niederlanden gestartet und vom Brot aus dem Supermarkt dort enttäuscht. Außerdem habe ich eine neue Challenge gesucht, ein Hobby, in das ich einmal wieder richtig eintauchen kann. Da ich eh gerne koche (und obwohl Backen eigentlich gar nicht mein Ding ist), hat mich das traditionelle Bäckerhandwerk interessiert. | fertig |
| Über pH4 · Absatz 5 · site.ts › ABOUT.story | Dazu kommt, dass ich mich gerne bewusst ernähre. Statt irgendeinem Industriebrot habe ich jetzt immer frisches, selbstgebackenes Brot zu Hause, das auch noch viel besser verträglich ist. Heute backe ich meistens ein- bis zweimal pro Woche, und das lässt sich super in den Alltag integrieren. | fertig |
| Über pH4 · Absatz 6 · site.ts › ABOUT.story | Und ganz ehrlich, ich halte mich auch nicht immer ans Rezept oder an den Zeitplan, und es klappt trotzdem. Es ist wirklich nicht so deep. Probier's einfach aus. | fertig |
| Über pH4 · Foto von Valentin (src/assets/photos/valentin.jpg), bis dahin · DetailPhoto.astro | foto folgt | fertig |
| Starter · Satz unter „Erst der Starter“ (aktiven kursiv) · site.ts › HOME_INTRO.starterLead | Da sich hier alles um Sauerteig dreht, brauchen wir zuerst einen aktiven Starter. | fertig |
| Einleitung · Laib-Grafik, vorgelesen · OvenSpringLoaf.astro | Gestippelte Grafik meines Laibs, der im Ofen aufgeht | fertig |
| Einleitung · Randnotiz am Laib (zwei Zeilen) · site.ts › SITE_NOTES.loafNote | damit dein brot / genauso aufgeht | fertig |
| Einleitung · Maßlinie unter dem Laib · HomeIntro.astro | ca. 25 × 20 cm | fertig |
| Einleitung · Maßlinie unter dem Laib, vorgelesen · HomeIntro.astro | Laib etwa 25 cm lang und 20 cm breit | Entwurf |
| Starter · Bereich, vorgelesen · index.astro | Starter | fertig |
| Starter · Code · st-00-starter.md › code | ST-00 | fertig |
| Starter · Überschrift · index.astro | Erst der Starter | fertig |
| Starter · Glas, vorgelesen · StarterJar.astro | Gezeichnetes Glas mit Starter: Er geht nach dem Füttern auf das Doppelte auf und fällt wieder zusammen. | Entwurf |
| Starter · Glas-Stufe 1 (Zeit / Text) · st-00-starter.md › jarStages[0] | 0 h / gefüttert | fertig |
| Starter · Glas-Stufe 2 (Zeit / Text) · st-00-starter.md › jarStages[1] | 3–6 h / verdoppelt, jetzt backen | fertig |
| Starter · Glas-Stufe 3 (Zeit / Text) · st-00-starter.md › jarStages[2] | danach / fällt wieder zusammen | fertig |
| Starter · Glas, Skala · StarterJar.astro | start / ×2 | fertig |
| Starter · Knopf (der einzige auf der Startseite) · index.astro | So füttere ich ihn | fertig |
| Mehl · Überschrift · site.ts › FLOUR_PAGE.homeBlock.heading | Dann das Mehl | Entwurf |
| Mehl · Satz (mit Marke „entwurf“) · site.ts › FLOUR_PAGE.homeBlock.sentence | Welche Mehle ich benutze, was ich daraus backe und welches Brot mit deinem Mehl geht. | Entwurf |
| Mehl · Knopf zur Mehl-Seite · site.ts › FLOUR_PAGE.homeBlock.link | Alles zum Mehl | fertig |
| Mehl · Tüten, vorgelesen · HomeFlourBlock.astro | Mehle im Mehl-Finder | Entwurf |
| Mehl · Tüten (je ein Link zum Mehl-Finder mit diesem Mehl) · flourMixes.ts | Etiketten wie im Mehl-Finder (siehe Mehl) | fertig |
| Rezepte · Überschrift · index.astro | Rezepte | fertig |
| Über pH4 · Überschrift · index.astro | Über pH4 | fertig |
| Rezepte · Zähler · index.astro | 7 brote | fertig |
| Rezepte · Zeile BR-01 (Code / Name) · br-01-weizenbrot.md › code, title | BR-01 / Weizenbrot | fertig |
| Rezepte · Zeile BR-02 (Code / Name) · br-02-halbvollkornbrot.md › code, title | BR-02 / Halbvollkornbrot | fertig |
| Rezepte · Zeile BR-03 (Code / Name) · br-03-weizenroggenbrot.md › code, title | BR-03 / Weizenroggenbrot | fertig |
| Rezepte · Zeile BR-04 (Code / Name) · br-04-saatenbrot.md › code, title | BR-04 / Saatenbrot | fertig |
| Rezepte · Zeile BR-05 (Code / Name) · br-05-sauerteig-toast.md › code, title | BR-05 / Sauerteig-Toast | fertig |
| Rezepte · Zeile BR-06 (Code / Name) · br-06-focaccia.md › code, title | BR-06 / Focaccia | fertig |
| Rezepte · Zeile BR-07 (Code / Name) · br-07-ciabatta.md › code, title | BR-07 / Ciabatta | fertig |
| Equipment · Überschrift (auch Link in den Fragen) · tools.ts › TOOL_WALL.heading | Equipment | Entwurf |
| Equipment · Zeile neben der Überschrift · tools.ts › TOOL_WALL.kicker | ‹Anzahl› teile, ein maßstab | Entwurf |
| Equipment · Auswahl der Teile, vorgelesen · tools.ts › TOOL_WALL.choose | Teil wählen | Entwurf |
| Equipment · Datenblatt, vorgelesen · ToolWall.astro | Datenblatt ‹Teil› | Entwurf |
| Equipment · Datenblatt · Feldnamen · tools.ts › TOOL_WALL.fields | teil / maße / stoff, inhalt / maßstab / ansicht | Entwurf |
| Equipment · Datenblatt · Maßstab (Desktop / Handy) · tools.ts › TOOL_WALL.scale, scalePhone | 10 px pro cm / 5 px pro cm | Entwurf |
| Equipment · Datenblatt · Ansicht beim Halbschnitt · tools.ts › TOOL_WALL.halfView | links ansicht, rechts schnitt | Entwurf |
| Equipment · Datenblatt · Zeile über den Rezepten · tools.ts › TOOL_WALL.usedIn | gebraucht in | Entwurf |
| Equipment · Datenblatt · ohne Rezept · tools.ts › TOOL_WALL.noUse | in keinem rezept genannt | Entwurf |
| Equipment · Datenblatt · ohne eigenen Satz · tools.ts › TOOL_WALL.noWords | notiz folgt | Entwurf |
| Equipment · Link am Ende der Equipment-Antworten · FaqItem.astro + tools.ts › TOOL_WALL.faqLink | Alle Teile mit Maßen: Equipment ↑ | Entwurf |
| Equipment · Datenblatt „Gärkorb rund“ · Schriftfeld · ToolWall.astro | teil EQ-01: Gärkorb rund / maße: ø 22 cm × 9,5 cm / maßstab: 10 px pro cm / 5 px pro cm / ansicht: links ansicht, rechts schnitt | Entwurf |
| Equipment · Datenblatt „Gärkorb rund“ · Text 1 · lib/tools.ts (aus den Fragen) und tools.ts › TOOL_NOTES | Einen Gärkorb würde ich mir von Anfang an holen. Zur Not tut es am Anfang aber auch eine Schüssel. Im Gärkorb kommt von allen Seiten Luft an den Teig, deshalb wird er nicht so klebrig wie in der Schüssel. | Entwurf |
| Equipment · Datenblatt „Gärkorb rund“ · gebraucht in (aus den Arbeitsplänen) · lib/tools.ts | BR-01 Weizenbrot · schritt 070 090 / BR-02 Halbvollkornbrot · schritt 070 090 / BR-03 Weizenroggenbrot · schritt 070 090 / BR-04 Saatenbrot · schritt 080 090 110 | Entwurf |
| Equipment · Datenblatt „Gärkorb oval“ · Schriftfeld · ToolWall.astro | teil EQ-02: Gärkorb oval / maße: 25 cm × 15 cm / stoff, inhalt: 8 cm hoch / maßstab: 10 px pro cm / 5 px pro cm | Entwurf |
| Equipment · Datenblatt „Gärkorb oval“ · Text 1 · lib/tools.ts (aus den Fragen) und tools.ts › TOOL_NOTES | Den ovalen Gärkorb nehme ich vor allem für den länglichen Bräter, weil er dem Laib gleich die passende Form gibt. Er ist etwas kleiner als der runde und passt deshalb gut zur 0,75-fachen Menge. | Entwurf |
| Equipment · Datenblatt „Gärkorb oval“ · gebraucht in (aus den Arbeitsplänen) · lib/tools.ts | BR-01 Weizenbrot · schritt 070 090 / BR-02 Halbvollkornbrot · schritt 070 090 / BR-03 Weizenroggenbrot · schritt 070 090 / BR-04 Saatenbrot · schritt 080 090 110 | Entwurf |
| Equipment · Datenblatt „Ikea VARDAGEN Topf“ · Schriftfeld · ToolWall.astro | teil EQ-03: Ikea VARDAGEN Topf / maße: ø 22 cm × 11 cm / stoff, inhalt: gusseisen, 3 l / maßstab: 10 px pro cm / 5 px pro cm / ansicht: links ansicht, rechts schnitt | Entwurf |
| Equipment · Datenblatt „Ikea VARDAGEN Topf“ · Text 1 · lib/tools.ts (aus den Fragen) und tools.ts › TOOL_NOTES | Als Topf habe ich mir damals einfach einen Gusseisentopf von Ikea geholt. Der kostet unter 50 € und macht seinen Job wirklich gut. Ich habe ehrlich gesagt keinen Unterschied zu einem Topf von Le Creuset gemerkt, außer dass der natürlich deutlich cooler aussieht, haha. | Entwurf |
| Equipment · Datenblatt „Ikea VARDAGEN Topf“ · Text 2 · lib/tools.ts (aus den Fragen) und tools.ts › TOOL_NOTES | Für alle Laibe nehme ich denselben Topf, entweder den von Ikea oder den Bräter von Le Creuset. Auch die Focaccia backe ich im Topf. Sie geht aber genauso in einer Backform oder auf dem Blech. | Entwurf |
| Equipment · Datenblatt „Ikea VARDAGEN Topf“ · gebraucht in (aus den Arbeitsplänen) · lib/tools.ts | BR-01 Weizenbrot · schritt 090 / BR-02 Halbvollkornbrot · schritt 090 / BR-03 Weizenroggenbrot · schritt 090 / BR-04 Saatenbrot · schritt 110 / BR-06 Focaccia · schritt 070 090 | Entwurf |
| Equipment · Datenblatt „Le Creuset ovaler Bräter“ · Schriftfeld · ToolWall.astro | teil EQ-04: Le Creuset ovaler Bräter / maße: 29 cm / stoff, inhalt: gusseisen, 4,7 l / maßstab: 10 px pro cm / 5 px pro cm / ansicht: links ansicht, rechts schnitt | Entwurf |
| Equipment · Datenblatt „Le Creuset ovaler Bräter“ · Text 1 · lib/tools.ts (aus den Fragen) und tools.ts › TOOL_NOTES | Für alle Laibe nehme ich denselben Topf, entweder den von Ikea oder den Bräter von Le Creuset. Auch die Focaccia backe ich im Topf. Sie geht aber genauso in einer Backform oder auf dem Blech. | Entwurf |
| Equipment · Datenblatt „Le Creuset ovaler Bräter“ · gebraucht in (aus den Arbeitsplänen) · lib/tools.ts | BR-01 Weizenbrot · schritt 090 / BR-02 Halbvollkornbrot · schritt 090 / BR-03 Weizenroggenbrot · schritt 090 / BR-04 Saatenbrot · schritt 110 / BR-06 Focaccia · schritt 070 090 | Entwurf |
| Equipment · Datenblatt „Städter Toastform mit Deckel“ · Schriftfeld · ToolWall.astro | teil EQ-05: Städter Toastform mit Deckel / maße: 21,5 cm × 11 cm / stoff, inhalt: edelstahl, 12 cm breit, 2,36 l / maßstab: 10 px pro cm / 5 px pro cm / ansicht: links ansicht, rechts schnitt | Entwurf |
| Equipment · Datenblatt „Städter Toastform mit Deckel“ · Text 1 · lib/tools.ts (aus den Fragen) und tools.ts › TOOL_NOTES | Das ist meine Toastform. Der Deckel hält den Teig beim Backen in Form, deshalb wird der Toast auf allen Seiten gerade und schön eckig. | Entwurf |
| Equipment · Datenblatt „Städter Toastform mit Deckel“ · gebraucht in (aus den Arbeitsplänen) · lib/tools.ts | BR-05 Toast · schritt 080 090 110 | Entwurf |
| Equipment · Datenblatt „Starterglas“ · Schriftfeld · ToolWall.astro | teil EQ-06: Starterglas / maßstab: 10 px pro cm / 5 px pro cm | Entwurf |
| Equipment · Datenblatt „Starterglas“ · Text 1 · lib/tools.ts (aus den Fragen) und tools.ts › TOOL_NOTES | Was die Arbeit angenehmer macht, sind 2 bis 3 Gläser für den Starter, da tun es auch Joghurtgläser. | Entwurf |
| Equipment · Datenblatt „Starterglas“ · gebraucht in (aus den Arbeitsplänen) · lib/tools.ts | ST-00 Starter | Entwurf |
| Equipment · Datenblatt „Klinge“ · Schriftfeld · ToolWall.astro | teil EQ-07: Klinge / maßstab: 10 px pro cm / 5 px pro cm | Entwurf |
| Equipment · Datenblatt „Klinge“ · Text 1 · lib/tools.ts (aus den Fragen) und tools.ts › TOOL_NOTES | Das ist ein klassisches Bäckermesser, eine Rasierklinge an einem Stab. Damit schneide ich den Teig kurz vor dem Backen ein, damit das Brot im Ofen genau an dieser Stelle aufreißt. | Entwurf |
| Equipment · Datenblatt „Klinge“ · gebraucht in (aus den Arbeitsplänen) · lib/tools.ts | BR-01 Weizenbrot · schritt 090 / BR-02 Halbvollkornbrot · schritt 090 / BR-03 Weizenroggenbrot · schritt 090 / BR-04 Saatenbrot · schritt 110 | Entwurf |
| Equipment · Datenblatt „Küchenmaschine“ · Schriftfeld · ToolWall.astro | teil EQ-08: Küchenmaschine / maßstab: 10 px pro cm / 5 px pro cm | Entwurf |
| Equipment · Datenblatt „Küchenmaschine“ · Text 1 · lib/tools.ts (aus den Fragen) und tools.ts › TOOL_NOTES | Wenn du eine Küchenmaschine hast, ist das natürlich viel entspannter. Gerade beim Toast, den man eine Weile kneten sollte, erleichtert das den Ablauf enorm. | Entwurf |
| Equipment · Datenblatt „Küchenmaschine“ · gebraucht in (aus den Arbeitsplänen) · lib/tools.ts | BR-05 Toast · schritt 060 | Entwurf |
| Was ich gelernt habe · Überschrift · HomeLessons.astro | Was ich gelernt habe | fertig |
| Was ich gelernt habe · Filter der Markierungen, vorgelesen · HomeLessons.astro | Fragen filtern | Entwurf |
| Was ich gelernt habe · Zähler je Thema · HomeLessons.astro | ‹n› fragen / 1 frage | Entwurf |
| Was ich gelernt habe · Thema · Überschrift · general.md › topic | Erste Schritte | fertig |
| Was ich gelernt habe · Thema „Erste Schritte“ · Frage · general.md › entries[0].question | Ich will anfangen. Was sollte ich wissen? | Entwurf |
| Was ich gelernt habe · Thema „Erste Schritte“ · Antwort Absatz 1 · general.md › entries[0].answer | Probier es einfach aus. Es ist wirklich gar nicht so schwer, und du hast schnell Erfolge. Bei mir hat tatsächlich schon das allererste Brot richtig gut geklappt. Die ganzen Feinheiten lernst du im Prozess, und du entwickelst langsam ein Verständnis dafür, worauf es wirklich ankommt. | Entwurf |
| Was ich gelernt habe · Thema „Erste Schritte“ · Frage · general.md › entries[1].question | Wie oft backe ich? | Entwurf |
| Was ich gelernt habe · Thema „Erste Schritte“ · Antwort Absatz 1 · general.md › entries[1].answer | Ich backe in der Regel 1 bis 2 Mal die Woche, meistens direkt 2 Brote auf einmal. Das lässt sich eigentlich gut in den Alltag integrieren, gerade wenn man mal einen Nachmittag in der Woche von zu Hause aus lernen oder arbeiten kann. | Entwurf |
| Was ich gelernt habe · Thema „Erste Schritte“ · Antwort Absatz 2 · general.md › entries[1].answer | Abends den Starter rausstellen und füttern, morgens nochmal füttern und am Nachmittag einmal kurz den Teig machen. Dann lerne ich meistens weiter und gehe alle 30 Minuten kurz in die Küche, um den Teig zu falten. | Entwurf |
| Was ich gelernt habe · Thema „Erste Schritte“ · Antwort Absatz 3 · general.md › entries[1].answer | Auf den ersten Blick wirkt das alles sehr aufwendig, aber die meiste Zeit wartest du einfach und lässt den Teig arbeiten. | Entwurf |
| Was ich gelernt habe · Thema „Erste Schritte“ · Frage · general.md › entries[2].question | Was ist dein Lieblingsbrot? | Entwurf |
| Was ich gelernt habe · Thema „Erste Schritte“ · Antwort Absatz 1 · general.md › entries[2].answer | Momentan ist mein Lieblingsbrot das Saatenbrot. Aber ein klassisches, reines Weizenbrot ist auch immer richtig gut. | Entwurf |
| Was ich gelernt habe · Thema „Erste Schritte“ · Frage · general.md › entries[3].question | Was brauche ich am Anfang? | Entwurf |
| Was ich gelernt habe · Thema „Erste Schritte“ · Antwort Absatz 1 · general.md › entries[3].answer | Man braucht eigentlich nicht viel. Gärkorb, Starterglas, Messer und Topf reichen für den Anfang völlig aus. Ich habe mir damals direkt ein Sauerteig-Starter-Kit gekauft, in dem schon alles drin war, und dazu einen Gusseisentopf. | Entwurf |
| Was ich gelernt habe · Thema „Erste Schritte“ · Antwort Zwischenüberschrift 2 · general.md › entries[3].answer | Gläser | Entwurf |
| Was ich gelernt habe · Thema „Erste Schritte“ · Antwort Absatz 3 · general.md › entries[3].answer | Was die Arbeit angenehmer macht, sind 2 bis 3 Gläser für den Starter, da tun es auch Joghurtgläser. | Entwurf |
| Was ich gelernt habe · Thema „Erste Schritte“ · Antwort Zwischenüberschrift 4 · general.md › entries[3].answer | Topf | Entwurf |
| Was ich gelernt habe · Thema „Erste Schritte“ · Antwort Absatz 5 · general.md › entries[3].answer | Als Topf habe ich mir damals einfach einen Gusseisentopf von Ikea geholt. Der kostet unter 50 € und macht seinen Job wirklich gut. Ich habe ehrlich gesagt keinen Unterschied zu einem Topf von Le Creuset gemerkt, außer dass der natürlich deutlich cooler aussieht, haha. | Entwurf |
| Was ich gelernt habe · Thema „Erste Schritte“ · Antwort Zwischenüberschrift 6 · general.md › entries[3].answer | Rühren und Kneten | Entwurf |
| Was ich gelernt habe · Thema „Erste Schritte“ · Antwort Absatz 7 · general.md › entries[3].answer | Den Danish Dough Whisk, also diesen Stab zum Umrühren, finde ich dagegen extrem unpraktisch und verwende ihn kaum. Ich rühre am Anfang lieber alles mit einem Löffel um und knete den Teig dann mit der Hand. | Entwurf |
| Was ich gelernt habe · Thema „Erste Schritte“ · Antwort Absatz 8 · general.md › entries[3].answer | Wenn du eine Küchenmaschine hast, ist das natürlich viel entspannter. Gerade beim Toast, den man eine Weile kneten sollte, erleichtert das den Ablauf enorm. | Entwurf |
| Was ich gelernt habe · Thema „Erste Schritte“ · Antwort Zwischenüberschrift 9 · general.md › entries[3].answer | Gärkorb | Entwurf |
| Was ich gelernt habe · Thema „Erste Schritte“ · Antwort Absatz 10 · general.md › entries[3].answer | Einen Gärkorb würde ich mir von Anfang an holen. Zur Not tut es am Anfang aber auch eine Schüssel. Im Gärkorb kommt von allen Seiten Luft an den Teig, deshalb wird er nicht so klebrig wie in der Schüssel. | Entwurf |
| Was ich gelernt habe · Thema „Erste Schritte“ · Antwort Zwischenüberschrift 11 · general.md › entries[3].answer | Für den Anfang | Entwurf |
| Was ich gelernt habe · Thema „Erste Schritte“ · Antwort Absatz 12 · general.md › entries[3].answer | Zusammengefasst tun es für den Anfang ein Gärkorb und ein Glas für den Starter. Einen Gusseisentopf kannst du dir besorgen, wenn du merkst, dass dir das Backen Spaß macht. Vorher reicht auch eine Schale Wasser im Ofen, so wie beim Ciabatta. | Entwurf |
| Was ich gelernt habe · Thema „Erste Schritte“ · Equipment-Blatt · Teil 1 · Name · general.md › entries[3].equipment[0].name | Gärkorb rund | Entwurf |
| Was ich gelernt habe · Thema „Erste Schritte“ · Equipment-Blatt · Teil 1 · Maß (Breite) · general.md › entries[3].equipment[0].width | ø 22 cm | Entwurf |
| Was ich gelernt habe · Thema „Erste Schritte“ · Equipment-Blatt · Teil 1 · Maß (Höhe) · general.md › entries[3].equipment[0].height | 9,5 cm | Entwurf |
| Was ich gelernt habe · Thema „Erste Schritte“ · Equipment-Blatt · Teil 2 · Name · general.md › entries[3].equipment[1].name | Gärkorb oval | Entwurf |
| Was ich gelernt habe · Thema „Erste Schritte“ · Equipment-Blatt · Teil 2 · Maß (Breite) · general.md › entries[3].equipment[1].width | 25 cm | Entwurf |
| Was ich gelernt habe · Thema „Erste Schritte“ · Equipment-Blatt · Teil 2 · Maß (Höhe) · general.md › entries[3].equipment[1].height | 15 cm | Entwurf |
| Was ich gelernt habe · Thema „Erste Schritte“ · Equipment-Blatt · Teil 2 · Zusatzzeile · general.md › entries[3].equipment[1].detail | 8 cm hoch | Entwurf |
| Was ich gelernt habe · Thema „Erste Schritte“ · Equipment-Blatt · Teil 3 · Name · general.md › entries[3].equipment[2].name | Ikea VARDAGEN Topf | Entwurf |
| Was ich gelernt habe · Thema „Erste Schritte“ · Equipment-Blatt · Teil 3 · Maß (Breite) · general.md › entries[3].equipment[2].width | ø 22 cm | Entwurf |
| Was ich gelernt habe · Thema „Erste Schritte“ · Equipment-Blatt · Teil 3 · Maß (Höhe) · general.md › entries[3].equipment[2].height | 11 cm | Entwurf |
| Was ich gelernt habe · Thema „Erste Schritte“ · Equipment-Blatt · Teil 3 · Zusatzzeile · general.md › entries[3].equipment[2].detail | gusseisen, 3 l | Entwurf |
| Was ich gelernt habe · Thema „Erste Schritte“ · Equipment-Blatt · Teil 4 · Name · general.md › entries[3].equipment[3].name | Le Creuset ovaler Bräter | Entwurf |
| Was ich gelernt habe · Thema „Erste Schritte“ · Equipment-Blatt · Teil 4 · Maß (Breite) · general.md › entries[3].equipment[3].width | 29 cm | Entwurf |
| Was ich gelernt habe · Thema „Erste Schritte“ · Equipment-Blatt · Teil 4 · Zusatzzeile · general.md › entries[3].equipment[3].detail | gusseisen, 4,7 l | Entwurf |
| Was ich gelernt habe · Thema „Erste Schritte“ · Equipment-Blatt · Teil 5 · Name · general.md › entries[3].equipment[4].name | Städter Toastform mit Deckel | Entwurf |
| Was ich gelernt habe · Thema „Erste Schritte“ · Equipment-Blatt · Teil 5 · Maß (Breite) · general.md › entries[3].equipment[4].width | 21,5 cm | Entwurf |
| Was ich gelernt habe · Thema „Erste Schritte“ · Equipment-Blatt · Teil 5 · Maß (Höhe) · general.md › entries[3].equipment[4].height | 11 cm | Entwurf |
| Was ich gelernt habe · Thema „Erste Schritte“ · Equipment-Blatt · Teil 5 · Zusatzzeile · general.md › entries[3].equipment[4].detail | edelstahl, 12 cm breit, 2,36 l | Entwurf |
| Was ich gelernt habe · Thema „Erste Schritte“ · Equipment-Blatt · Teil 6 · Name · general.md › entries[3].equipment[5].name | Starterglas | Entwurf |
| Was ich gelernt habe · Thema „Erste Schritte“ · Equipment-Blatt · Teil 7 · Name · general.md › entries[3].equipment[6].name | Klinge | Entwurf |
| Was ich gelernt habe · Thema „Erste Schritte“ · Equipment-Blatt · Teil 8 · Name · general.md › entries[3].equipment[7].name | Küchenmaschine | Entwurf |
| Was ich gelernt habe · Thema · Überschrift · general.md › topic | Starter | fertig |
| Was ich gelernt habe · Thema „Starter“ · Frage · Markierung · general.md › entries[4].tag | abkürzung | fertig |
| Was ich gelernt habe · Thema „Starter“ · Frage · general.md › entries[4].question | Woher bekomme ich einen Starter? | Entwurf |
| Was ich gelernt habe · Thema „Starter“ · Antwort Absatz 1 · general.md › entries[4].answer | Ich habe meinen Starter bei der KEEK Bakkerij in Utrecht gekauft. Der Starter ist bereits über 10 Jahre alt. Das ist der einfachste und schnellste Weg, um an eine schon richtig aktive Sauerteigkultur zu kommen. | Entwurf |
| Was ich gelernt habe · Thema „Starter“ · Antwort Absatz 2 · general.md › entries[4].answer | Ehrlich gesagt habe ich keine andere Möglichkeit getestet. Ich habe einfach einmal einen gekauft und pflege ihn seitdem. Ich würde dir also empfehlen, bei deiner Bäckerei vor Ort oder bei Freunden nachzufragen. | Entwurf |
| Was ich gelernt habe · Thema „Starter“ · Frage · Markierung · general.md › entries[5].tag | ging schief | fertig |
| Was ich gelernt habe · Thema „Starter“ · Frage · general.md › entries[5].question | Da steht Flüssigkeit auf meinem Starter. Ist der kaputt? | Entwurf |
| Was ich gelernt habe · Thema „Starter“ · Antwort Absatz 1 · general.md › entries[5].answer | Nein. Das ist ganz normal. Der Starter wurde einfach länger nicht gefüttert. Schütte einfach die Flüssigkeit weg und füttere ihn wie gewohnt. Es kann ein paar Fütterungen dauern, bis er wieder bei alter Stärke ist. Wenn er aber schimmelt oder rosa oder orange Stellen hat, solltest du ihn auf jeden Fall wegschmeißen. | Entwurf |
| Was ich gelernt habe · Thema „Starter“ · Frage · Markierung · general.md › entries[6].tag | abkürzung | fertig |
| Was ich gelernt habe · Thema „Starter“ · Frage · general.md › entries[6].question | Mein Starter ist zu früh fertig. | Entwurf |
| Was ich gelernt habe · Thema „Starter“ · Antwort Absatz 1 · general.md › entries[6].answer | Wenn du nicht die Möglichkeit hast, den Starter später zu füttern, kannst du ihn auch einfach in einem höheren Verhältnis wie 1:5:5 füttern. Dadurch hat er mehr Futter und braucht entsprechend länger, bis er an seinem Peak ankommt. Bei so einem Verhältnis würde ich je nach Temperatur grob von 10–16 h ausgehen. Im Sommer schneller, im Winter langsamer. | Entwurf |
| Was ich gelernt habe · Thema „Starter“ · Frage · Markierung · general.md › entries[7].tag | faustregel | fertig |
| Was ich gelernt habe · Thema „Starter“ · Frage · general.md › entries[7].question | Was ist Discard, und muss ich den wegwerfen? | Entwurf |
| Was ich gelernt habe · Thema „Starter“ · Antwort Absatz 1 · general.md › entries[7].answer | Discard ist der Teil, der jedes Mal beim Füttern des Starters übrig bleibt. Man muss ihn nicht wegschmeißen, man kann ihn auch sammeln und für andere Rezepte verwenden. Damit habe ich allerdings selbst noch keine Erfahrung gemacht. | Entwurf |
| Was ich gelernt habe · Thema „Starter“ · Antwort Absatz 2 · general.md › entries[7].answer | Schau einfach mal auf TikTok oder in Instagram-Reels. Das ist immer eine gute Inspirationsquelle für neue und ausgefallene Sauerteig-Rezepte. | Entwurf |
| Was ich gelernt habe · Thema „Starter“ · Frage · Markierung · general.md › entries[8].tag | abkürzung | fertig |
| Was ich gelernt habe · Thema „Starter“ · Frage · general.md › entries[8].question | Welcher Teil des Starters kommt zurück in den Kühlschrank? | Entwurf |
| Was ich gelernt habe · Thema „Starter“ · Antwort Absatz 1 · general.md › entries[8].answer | Ich möchte immer einen möglichst aktiven und gesunden Starter behalten. Deshalb nehme ich direkt beim Teigmischen eine kleine Menge vom aktiven Starter und füttere sie nochmal im Verhältnis 1:1:1. Dann lasse ich sie noch 1 h bei Raumtemperatur stehen, bevor sie in den Kühlschrank kommt. Dort lasse ich den Starter bis zu einer Woche, aber meistens brauche ich ihn eh schon vorher wieder. | Entwurf |
| Was ich gelernt habe · Thema · Überschrift · general.md › topic | Teig & Gare | fertig |
| Was ich gelernt habe · Thema „Teig & Gare“ · Frage · Markierung · general.md › entries[9].tag | abkürzung | fertig |
| Was ich gelernt habe · Thema „Teig & Gare“ · Frage · general.md › entries[9].question | Geht es beim Toast auch ohne Kochstück? | Entwurf |
| Was ich gelernt habe · Thema „Teig & Gare“ · Antwort Absatz 1 · general.md › entries[9].answer | Das Kochstück kannst du auch weglassen. Dann gibst du die 25 g Mehl und die 125 g Haferdrink einfach direkt mit in den Teig. | Entwurf |
| Was ich gelernt habe · Thema „Teig & Gare“ · Frage · Markierung · general.md › entries[10].tag | faustregel | fertig |
| Was ich gelernt habe · Thema „Teig & Gare“ · Frage · general.md › entries[10].question | Woran erkenne ich, dass die Stockgare fertig ist? | Entwurf |
| Was ich gelernt habe · Thema „Teig & Gare“ · Antwort Absatz 1 · general.md › entries[10].answer | Vor allem am Volumen. Bei hellem Teig sind es etwa 50 % mehr, bei Vollkorn oder Saaten eher 30 bis 40 %. Am einfachsten markierst du dir den Anfangsstand mit einem Klebeband am Gefäß. Außerdem ist der Teig dann schön gewölbt und hat am Rand und an der Oberfläche Blasen. | Entwurf |
| Was ich gelernt habe · Thema „Teig & Gare“ · Frage · Markierung · general.md › entries[11].tag | abkürzung | fertig |
| Was ich gelernt habe · Thema „Teig & Gare“ · Frage · general.md › entries[11].question | Mein Gärkorb ist eigentlich zu klein. | Entwurf |
| Was ich gelernt habe · Thema „Teig & Gare“ · Antwort Absatz 1 · general.md › entries[11].answer | Wenn der Gärkorb schon von Beginn an mehr als zu zwei Dritteln gefüllt ist, wäre ich vorsichtig. Der Teig geht im Kühlschrank nochmal ein bisschen auf, und übergelaufener Teig im Kühlschrank macht keinen Spaß. | Entwurf |
| Was ich gelernt habe · Thema „Teig & Gare“ · Antwort Absatz 2 · general.md › entries[11].answer | Du kannst dir aber auch einen Gärkorb aus einem Nudelsieb und einem gut bemehlten Küchentuch bauen. Das funktioniert genauso. | Entwurf |
| Was ich gelernt habe · Thema „Teig & Gare“ · Antwort Absatz 3 · general.md › entries[11].answer | Zur Not geht auch eine Schüssel, so habe ich auch angefangen. Leg am besten auch da ein gut bemehltes Küchentuch rein. Ohne Tuch bleibt der Teig klebrig und lässt sich schlecht stürzen und einschneiden. | Entwurf |
| Was ich gelernt habe · Thema „Teig & Gare“ · Frage · Markierung · general.md › entries[12].tag | ging schief | fertig |
| Was ich gelernt habe · Thema „Teig & Gare“ · Frage · general.md › entries[12].question | Der Teig klebt am Gärkorb fest. | Entwurf |
| Was ich gelernt habe · Thema „Teig & Gare“ · Antwort Absatz 1 · general.md › entries[12].answer | Ist mir am Anfang auch oft passiert. Bemehl den Gärkorb richtig großzügig, genauso wie den Topf. Lieber etwas zu viel Mehl als zu wenig, es darf gerne überall eine richtige Schicht sein. | Entwurf |
| Was ich gelernt habe · Thema „Teig & Gare“ · Antwort Absatz 2 · general.md › entries[12].answer | Durch die Feuchtigkeit im Kühlschrank ist die Gefahr groß, dass der Teig am Gärkorb hängen bleibt. Und nichts ist ärgerlicher, als wenn ein perfektes Brot im letzten Schritt beim Stürzen in den Topf aufreißt. | Entwurf |
| Was ich gelernt habe · Thema „Teig & Gare“ · Antwort Absatz 3 · general.md › entries[12].answer | Hab keine Angst vor zu viel Mehl. Nach dem Backen kannst du es ganz einfach wieder abklopfen. | Entwurf |
| Was ich gelernt habe · Thema „Teig & Gare“ · Frage · Markierung · general.md › entries[13].tag | faustregel | fertig |
| Was ich gelernt habe · Thema „Teig & Gare“ · Frage · general.md › entries[13].question | Mild oder sauer, woran liegt das? | Entwurf |
| Was ich gelernt habe · Thema „Teig & Gare“ · Antwort Absatz 1 · general.md › entries[13].answer | Es kommt immer darauf an. Als grobe Regel kann man sich aber merken, dass ein Teig, der warm und kurz geht, eher mild wird. Geht er lange und kalt, zum Beispiel über Nacht im Kühlschrank, wird das Brot saurer und aromatischer. | Entwurf |
| Was ich gelernt habe · Thema „Teig & Gare“ · Frage · Markierung · general.md › entries[14].tag | faustregel | fertig |
| Was ich gelernt habe · Thema „Teig & Gare“ · Frage · general.md › entries[14].question | Wie wird das Brot fluffiger? | Entwurf |
| Was ich gelernt habe · Thema „Teig & Gare“ · Antwort Absatz 1 · general.md › entries[14].answer | Da gibt es viele Einflussfaktoren. Den größten Effekt hat bei mir ein eiweißreicheres Mehl gebracht. Welche Mehle ich benutze, steht auf der [Mehl-Seite](/mehl/). | Entwurf |
| Was ich gelernt habe · Thema · Überschrift · general.md › topic | Backen & Aufbewahren | fertig |
| Was ich gelernt habe · Thema „Backen & Aufbewahren“ · Frage · Markierung · general.md › entries[15].tag | ging schief | fertig |
| Was ich gelernt habe · Thema „Backen & Aufbewahren“ · Frage · general.md › entries[15].question | Der Toast geht in der Form nicht bis zum Deckel auf. | Entwurf |
| Was ich gelernt habe · Thema „Backen & Aufbewahren“ · Antwort Absatz 1 · general.md › entries[15].answer | Kein Problem, vorausgesetzt du hast der Gare lange genug Zeit gegeben. Falls der Teig immer noch nicht bis etwa 2 cm unter den Rand der Form geht, kannst du ihn trotzdem backen. Im Ofen geht er nochmal auf. Vielleicht bekommst du dann ein oben abgerundetes Brot statt eines perfekt eckigen, aber das macht keinen Unterschied. | Entwurf |
| Was ich gelernt habe · Thema „Backen & Aufbewahren“ · Frage · Markierung · general.md › entries[16].tag | faustregel | fertig |
| Was ich gelernt habe · Thema „Backen & Aufbewahren“ · Frage · general.md › entries[16].question | Wie viel soll das Brot im Ofen noch aufgehen? | Entwurf |
| Was ich gelernt habe · Thema „Backen & Aufbewahren“ · Antwort Absatz 1 · general.md › entries[16].answer | Je nach Brotsorte etwa 20 bis 50 %. Ein helles Weizenbrot geht eher mehr auf, Brote mit Vollkorn oder Saaten eher weniger. Das meiste passiert direkt in den ersten 15 bis 20 Minuten. Sobald du den Deckel abnimmst, siehst du also direkt, ob es geklappt hat. | Entwurf |
| Was ich gelernt habe · Thema „Backen & Aufbewahren“ · Frage · Markierung · general.md › entries[17].tag | ging schief | fertig |
| Was ich gelernt habe · Thema „Backen & Aufbewahren“ · Frage · general.md › entries[17].question | Mein Brot geht im Ofen kaum auf. | Entwurf |
| Was ich gelernt habe · Thema „Backen & Aufbewahren“ · Antwort Absatz 1 · general.md › entries[17].answer | Wenn man danach googelt, heißt es immer gleich Übergare oder ein zu inaktiver Starter. Das kann natürlich sein, war bei mir aber in den seltensten Fällen das Problem. | Entwurf |
| Was ich gelernt habe · Thema „Backen & Aufbewahren“ · Antwort Absatz 2 · general.md › entries[17].answer | Bei mir lag es meistens daran, dass mein Teig nicht genug Spannung hatte und im Topf eher in die Breite ging, als schön nach oben aufzugehen. Deshalb forme ich ihn erst vor, lasse ihn kurz ruhen und forme ihn dann richtig straff. | Entwurf |
| Was ich gelernt habe · Thema „Backen & Aufbewahren“ · Antwort Absatz 3 · general.md › entries[17].answer | Außerdem sollte man gerade bei Broten mit viel Vollkorn oder Saaten nicht zu viel erwarten. Die gehen in der Regel nicht so weit auf wie ein reines Weizenbrot. | Entwurf |
| Was ich gelernt habe · Thema „Backen & Aufbewahren“ · Frage · Markierung · general.md › entries[18].tag | faustregel | fertig |
| Was ich gelernt habe · Thema „Backen & Aufbewahren“ · Frage · general.md › entries[18].question | Woran erkenne ich, dass das Brot fertig ist? | Entwurf |
| Was ich gelernt habe · Thema „Backen & Aufbewahren“ · Antwort Absatz 1 · general.md › entries[18].answer | Nach dem Backen drehe ich den Laib um und klopfe auf den Boden. Klingt er hohl, ist das Brot fertig. Falls nicht, schieb es einfach nochmal kurz in den Ofen. Die Farbe ist nur ein grober Hinweis, zu dunkel sollte es nicht werden. Sicher geht es mit einem Thermometer, vor allem bei großen Laiben. Im Kern sollte es dann etwa 96 bis 98 °C haben. | Entwurf |
| Was ich gelernt habe · Thema „Backen & Aufbewahren“ · Frage · Markierung · general.md › entries[19].tag | ging schief | fertig |
| Was ich gelernt habe · Thema „Backen & Aufbewahren“ · Frage · general.md › entries[19].question | Die Krume ist feucht und klebrig, obwohl die Kruste perfekt aussieht. | Entwurf |
| Was ich gelernt habe · Thema „Backen & Aufbewahren“ · Antwort Absatz 1 · general.md › entries[19].answer | Bei mir lag das meistens daran, dass ich es nicht abwarten konnte und das Brot zu früh angeschnitten habe, oder dass es noch nicht ganz durch war. Das Auskühlen ist wirklich wichtig, dabei entweicht noch einiges an Feuchtigkeit aus dem Brot. Falls das nichts bringt, kannst du auch versuchen, den Deckel im Ofen ein paar Minuten früher abzunehmen. Denn solange der Deckel drauf ist, entweicht kaum Feuchtigkeit. | Entwurf |
| Was ich gelernt habe · Thema „Backen & Aufbewahren“ · Frage · Markierung · general.md › entries[20].tag | abkürzung | fertig |
| Was ich gelernt habe · Thema „Backen & Aufbewahren“ · Frage · general.md › entries[20].question | Wie halte ich mein Brot länger frisch? | Entwurf |
| Was ich gelernt habe · Thema „Backen & Aufbewahren“ · Antwort Absatz 1 · general.md › entries[20].answer | Wenn ich mein Brot nicht innerhalb der nächsten 2 bis 3 Tage aufbrauche, schneide ich es in Scheiben und friere sie ein. Dann einfach wieder auftauen, kurz in der Pfanne, im Toaster oder im Airfryer warm machen, und man hat wieder ein (fast) perfektes, frisches Brot. Ganz wie frisch gebacken ist es natürlich nicht. Der Unterschied ist aber wirklich klein, und im Alltag ist es so viel praktischer. | Entwurf |

## Starter

Seite /starter/.

46 Texte: 38 fertig, 8 Entwurf, 0 TODO(valentin).

| Ort/Feld | Aktueller Text | Status |
| --- | --- | --- |
| Browser-Tab und Link-Vorschau · Titel · BaseLayout.astro | Starter · pH4 | fertig |
| Suchmaschinen und Link-Vorschau · Beschreibung · site.ts › META_DESCRIPTIONS.starter | Das Herz jedes Sauerteigs. So füttere und lagere ich meinen Starter und halte ihn ohne großen Aufwand fit. | fertig |
| Link-Vorschau-Bild · Code / Titel · st-00-starter.md › code, title | ST-00 / Starter | fertig |
| Link-Vorschau-Bild · Zeile · og/[slug].astro | ST-00 · 1:1:1 · am Tag vor dem Backen, sonst alle 5–7 Tage | Entwurf |
| Hero · Code · st-00-starter.md › code | ST-00 | fertig |
| Hero · Titel · st-00-starter.md › title | Starter | fertig |
| Hero · Untertitel · st-00-starter.md › subtitle | Ein Starter ist Mehl und Wasser, in dem wilde Hefen und Milchsäurebakterien leben. Die Hefen lassen das Brot aufgehen, die Bakterien machen es sauer. | fertig |
| Glas · vorgelesen · StarterJar.astro | Gezeichnetes Glas mit Starter: Er geht nach dem Füttern auf das Doppelte auf und fällt wieder zusammen. | Entwurf |
| Glas · Stufe 1 (Zeit / Text) · st-00-starter.md › jarStages[0] | 0 h / gefüttert | fertig |
| Glas · Stufe 2 (Zeit / Text) · st-00-starter.md › jarStages[1] | 3–6 h / verdoppelt, jetzt backen | fertig |
| Glas · Stufe 3 (Zeit / Text) · st-00-starter.md › jarStages[2] | danach / fällt wieder zusammen | fertig |
| Glas · Stufe 2 · Randnotiz · st-00-starter.md › jarStages[1].note | im winter eher 4–6 h | fertig |
| Glas · Skala · StarterJar.astro | start / ×2 | fertig |
| Seitenspalte · vorgelesen · starter.astro | Fütterung, Foto, Schriftfeld und Kultur | fertig |
| Fütterung · Überschrift · starter.astro | Fütterung | fertig |
| Fütterung · Zeile 01 · starter.astro / st-00-starter.md › feeding.ratio | Verhältnis / 1:1:1 | fertig |
| Fütterung · Zeile 02 · starter.astro / st-00-starter.md › flour | Mehl / Weizenvollkorn | fertig |
| Fütterung · Zeile 03 · starter.astro / st-00-starter.md › feeding.schedule | Rhythmus / am Tag vor dem Backen, sonst alle 5–7 Tage | fertig |
| Fütterung · Zeile 04 · starter.astro / st-00-starter.md › feeding.storage | Lagerung / Kühlschrank | fertig |
| Foto Starterglas · Beschriftung (Kasten / Text) · DetailPhoto.astro / st-00-starter.md › photo.caption | detail / So sieht mein aktiver Starter vor dem Backen aus (hier als Weizenvollkorn-Starter). | fertig |
| Foto Starterglas · Alternativtext, vorgelesen · st-00-starter.md › photo.alt | Aktiver Weizenvollkorn-Starter im Glas, von oben, mit Blasen an der Oberfläche. | fertig |
| Schriftfeld · objekt (nur Desktop) · starter.astro | objekt / Starter | fertig |
| Schriftfeld · blatt · starter.astro | blatt / ST-00 | fertig |
| Typenschild · Art (zwei Zeilen) · TypePlate.astro › KIND | sauerteigkultur / weizen | fertig |
| Typenschild · Feldnamen · TypePlate.astro › FIELD_LABELS | angesetzt / mehl / fütterung / rhythmus / lagerung | fertig |
| Typenschild · Feld "rhythmus" · TypePlate.astro › FEEDING_RHYTHM | alle 5–7 tage | fertig |
| Typenschild · vorgelesen · TypePlate.astro › DRAFT_NAME | Typenschild ST-00 | Entwurf |
| Kultur (Mikroskop-Bild) · Bildunterschrift · CultureField.astro › DRAFT_CAPTION | Weizensauerteig unter dem Mikroskop, als Schema: Hefezellen und Milchsäurebakterien, ungefähr im echten Größenverhältnis. | Entwurf |
| Hauptteil · Überschrift · starter.astro | So füttere ich ihn | fertig |
| Hauptteil · Abschnitt 1 · Überschrift · st-00-starter.md › sections[0].heading | Was 1:1:1 heißt | Entwurf |
| Hauptteil · Abschnitt 1 · Absatz 1 · st-00-starter.md › sections[0].body[0] | 1:1:1 sind Anteile von Starter, Mehl und Wasser. Zum Beispiel 50 g Starter, 50 g Mehl und 50 g Wasser. Ein höheres Verhältnis, z. B. 1:3:3, füttere ich ab und zu, wenn es sehr warm ist oder ich erst zu einem späteren Zeitpunkt backen will. | fertig |
| Hauptteil · Abschnitt 2 · Überschrift · st-00-starter.md › sections[1].heading | Temperatur und Zeit | Entwurf |
| Hauptteil · Abschnitt 2 · Absatz 1 · st-00-starter.md › sections[1].body[0] | Je wärmer, desto schneller erreicht der Starter seinen Peak. Bei Raumtemperatur erreicht mein Starter nach etwa 3–6 h sein Maximum. Du wirst aber merken, dass das im Sommer schneller geht als im Winter. | fertig |
| Hauptteil · Abschnitt 2 · Randnotiz (Pfeil auf die Mitte des Absatzes) · st-00-starter.md › sections[1].note | Wenn es mal schnell gehen soll: Starter in den Ofen und Licht an. Bei 26–28 °C erreicht der Starter oft schon nach 2–4 h seinen Peak. | fertig |
| Hauptteil · Abschnitt 3 · Überschrift · st-00-starter.md › sections[2].heading | Welches Mehl | Entwurf |
| Hauptteil · Abschnitt 3 · Absatz 1 · st-00-starter.md › sections[2].body[0] | Roggenvollkorn ist eigentlich das beste Futter für den Starter. Da ich aber nicht in allen Broten einen Roggenanteil haben will, nehme ich meistens Weizenvollkorn. Das passt für alle meine Rezepte. | fertig |
| Hauptteil · Abschnitt 3 · Randnotiz (Pfeil auf die Mitte des Absatzes) · st-00-starter.md › sections[2].note | Der Starter, der in deinem Teig landet, besteht ja zur Hälfte aus Mehl. | fertig |
| Hauptteil · Abschnitt 4 · Überschrift · st-00-starter.md › sections[3].heading | Weizen auf Roggen umstellen | Entwurf |
| Hauptteil · Abschnitt 4 · Absatz 1 · st-00-starter.md › sections[3].body[0] | Man kann den Starter auch ganz einfach umstellen. Ich füttere meinen Weizenstarter einfach ein paar Mal mit Roggenmehl. Dann ist der Weizenanteil irgendwann nur noch verschwindend gering, und ich habe einen reinen Roggenstarter. | fertig |
| Merkhilfe · Überschrift · starter.astro | Merkhilfe | fertig |
| Merkhilfe · Spaltenköpfe · starter.astro | wann backen / fütterung / peak nach ca. | fertig |
| Merkhilfe · Zeile 01 · st-00-starter.md › feedGuide[0] | bald backen / 1:1:1 / 3–6 h | fertig |
| Merkhilfe · Zeile 02 · st-00-starter.md › feedGuide[1] | nachmittags backen / 1:3:3 / 8–12 h | fertig |
| Merkhilfe · Zeile 03 · st-00-starter.md › feedGuide[2] | nächster Morgen / 1:5:5 / 10–16 h | fertig |
| Merkhilfe · Zeile darunter · st-00-starter.md › feedGuideNote | im Sommer schneller, im Winter langsamer | fertig |
| Knopf unten · starter.astro | Zu allen Rezepten | fertig |

## Mehl

Seite /mehl/. Bis 2026-12-21 das Blatt „Alles zum Mehl“ auf der Startseite.

86 Texte: 61 fertig, 25 Entwurf, 0 TODO(valentin).

| Ort/Feld | Aktueller Text | Status |
| --- | --- | --- |
| Browser-Tab und Link-Vorschau · Titel · mehl.astro | Mehl · pH4 | fertig |
| Suchmaschinen und Link-Vorschau · Beschreibung · site.ts › META_DESCRIPTIONS.mehl | Woher meine Mehle kommen, welche Brote ich daraus backe und was du mit deinem Mehl heute backen kannst. | Entwurf |
| Link-Vorschau-Bild · Code / Titel / Zeile · og/[slug].astro | MH-00 / Mehl / MH-00 / mühlen und marken / mehl-finder | Entwurf |
| Navigation · Eintrag · MorphNav.astro | Mehl | fertig |
| Kopf · Code · site.ts › FLOUR_PAGE.code | MH-00 | Entwurf |
| Kopf · Überschrift · site.ts › FLOUR_PAGE.title | Mehl | fertig |
| Kopf · Einleitung (mit Marke „entwurf“) · site.ts › FLOUR_PAGE.intro | Vom Korn zum Brot. Woher meine Mehle kommen, was ich daraus backe und was du mit deinem Mehl heute backen kannst. | Entwurf |
| Kopf · Satz zum Eiweiß, nach der Einleitung (eine Marke „entwurf“ für beide) · site.ts › FLOUR_PAGE.protein | Beim Mehl schaue ich vor allem auf den Eiweißgehalt, nicht auf die Type. Deshalb steht er bei jedem Mehl dabei. | Entwurf |
| Kopf · Kapitelliste, vorgelesen · mehl.astro | Kapitel | Entwurf |
| Kopf · Kapitelliste (Nummer und Überschrift, je ein Link) · mehl.astro | 01 Woher meine Mehle kommen / 02 Was ich daraus backe / 03 Was kannst du heute backen? | Entwurf |
| Übergang Einleitung → 01 (Handschrift, mit Marke „entwurf“) · site.ts › FLOUR_PAGE.transitions.introToOrigin | zuerst das mehl selbst: wo ich es kaufe | Entwurf |
| Kapitel 01 · Überschrift · site.ts › FLOUR_PAGE.chapters.origin.title | Woher meine Mehle kommen | Entwurf |
| Kapitel 01 · Halbsatz (mit Marke „entwurf“) · site.ts › FLOUR_PAGE.chapters.origin.sub | wo ich mein Mehl kaufe, jedes Mehl mit seinem Eiweiß und wofür ich es nehme | Entwurf |
| Mehle · flours.yaml › intro | Das sind die Mehle, die ich gerade benutze. Alle Werte sind pro 100 g. | Entwurf |
| Mehle · flours.yaml › groups[0].heading (Karte, mit Mühlenvideo) | MOLEN DE WINDOTTER | fertig |
| Mehle · flours.yaml › groups[0].flours[0] (Name / Eiweiß; Ballaststoffe nicht angezeigt) | T55 / 14,1 g Eiweiß | fertig |
| Mehle · flours.yaml › groups[0].flours[0].description | Mit Weizengluten aufgestärkt, mein stärkstes Mehl. Gut für Ciabatta, Focaccia und Toast. | fertig |
| Mehle · flours.yaml › groups[0].flours[1] (Name / Eiweiß; Ballaststoffe nicht angezeigt) | T65 / 11,1 g Eiweiß | fertig |
| Mehle · flours.yaml › groups[0].flours[1].description | Mit Malz, bräunt gut und schmeckt kräftig. Gut für Pain de Campagne oder auch Baguette. | fertig |
| Mehle · flours.yaml › groups[1].heading (Karte) | HEIMATSMÜHLE | fertig |
| Mehle · flours.yaml › groups[1].flours[0] (Name / Eiweiß; Ballaststoffe nicht angezeigt) | 550 S-Fit / 12 g Eiweiß | fertig |
| Mehle · flours.yaml › groups[1].flours[0].description | Für ein deutsches 550 sehr backstark. Gut für Weißbrot, gern 50/50 mit 1050. | fertig |
| Mehle · flours.yaml › groups[1].flours[1] (Name / Eiweiß; Ballaststoffe nicht angezeigt) | 1050 / 12 g Eiweiß | fertig |
| Mehle · flours.yaml › groups[1].flours[1].description | Kein Vollkorn, aber kräftiger und dunkler. Gut für Landbrot und Mischungen. | fertig |
| Mehle · flours.yaml › groups[1].flours[2] (Name / Eiweiß; Ballaststoffe nicht angezeigt) | Weizenvollkorn / 11 g Eiweiß | fertig |
| Mehle · flours.yaml › groups[1].flours[2].description | Bindet mehr Wasser und gärt schneller. | fertig |
| Mehle · flours.yaml › groups[1].flours[3] (Name / Eiweiß; Ballaststoffe nicht angezeigt) | Dinkelvollkorn / 12 g Eiweiß | fertig |
| Mehle · flours.yaml › groups[1].flours[3].description | Empfindliches Gluten, sanft falten. Bis ca. 30 % im Brot. | fertig |
| Mehle · flours.yaml › groups[2].heading (Karte) | LUNA E TERRA | fertig |
| Mehle · flours.yaml › groups[2].flours[0] (Name / Eiweiß; Ballaststoffe nicht angezeigt) | Weizenvollkorn / 10,6 g Eiweiß | fertig |
| Mehle · flours.yaml › groups[2].flours[0].description | Für den Vollkornanteil im Brot. | fertig |
| Mehle · flours.yaml › groups[2].flours[1] (Name / Eiweiß; Ballaststoffe nicht angezeigt) | Dinkelvollkorn / 14,2 g Eiweiß | fertig |
| Mehle · flours.yaml › groups[2].flours[1].description | Bis ca. 30 % im Brot. | fertig |
| Mehle · flours.yaml › groups[2].flours[2] (Name / Eiweiß; Ballaststoffe nicht angezeigt) | Roggenvollkorn / 9,5 g Eiweiß | fertig |
| Mehle · flours.yaml › groups[2].flours[2].description | Viel Aroma, hält das Brot lange saftig. Zum Füttern vom Starter und für 10–20 % im Brot. | fertig |
| Mehle · flours.yaml › finePrint (Kleingedrucktes unter den Karten) | Wie stark ein helles Weizenmehl ist, zeigt das Eiweiß und nicht die Type. Für Brot nehme ich helle Mehle ab 11 g, für eine höhere Hydration 12 bis 14 g. Vollkorn zieht mehr Wasser und gärt schneller, deshalb gebe ich dort ein paar Gramm Wasser mehr dazu. | Entwurf |
| Mehle · Notiz neben dem Mühlen-Video · FlourTable.astro | hier wird das mehl noch ganz traditionell gemahlen | fertig |
| Sieb-Zeichnung · Wörter · SieveDiagram.astro › PART_LABELS / sieveDiagram.ts | mehlkörper / schale / keimling / gemahlen / fein gesiebt / grob gesiebt / ungesiebt | fertig |
| Kopf · Sieb-Film · vorgelesen · flour-page/SieveFilm.astro | Gezeichnetes Sieb: Mehl fällt durch und bildet unten einen Hügel, die Kleie bleibt im Sieb. | Entwurf |
| Übergang 01 → 02 (Handschrift, mit Marke „entwurf“) · site.ts › FLOUR_PAGE.transitions.originToMenu | aus diesen mehlen backe ich meine brote | Entwurf |
| Kapitel 02 · Überschrift · site.ts › FLOUR_PAGE.chapters.menu.title | Was ich daraus backe | Entwurf |
| Kapitel 02 · Halbsatz (mit Marke „entwurf“) · site.ts › FLOUR_PAGE.chapters.menu.sub | jede Mehlmischung mit dem Brot, das daraus wird, und wie es schmeckt | Entwurf |
| Mehl-Übersicht · Karte BR-01 · Überschrift · br-01-weizenbrot.md › title | WEIZENBROT | fertig |
| Mehl-Übersicht · BR-01 „Pain de Campagne“ · Mehl · br-01-weizenbrot.md › variants[0].flours | T65 + T55 | fertig |
| Mehl-Übersicht · BR-01 „Pain de Campagne“ · Beschreibung · br-01-weizenbrot.md › variants[0].taste | Krachende Kruste, offene Krume und eine feine Säure. | fertig |
| Mehl-Übersicht · BR-01 „Weißbrot“ · Mehl · br-01-weizenbrot.md › variants[1].flours | 550 S-Fit | fertig |
| Mehl-Übersicht · BR-01 „Weißbrot“ · Beschreibung · br-01-weizenbrot.md › variants[1].taste | Hellere Kruste und ein milder, runder Geschmack. | fertig |
| Mehl-Übersicht · BR-01 „Landbrot“ · Mehl · br-01-weizenbrot.md › variants[2].flours | 550 S-Fit + 1050 | fertig |
| Mehl-Übersicht · BR-01 „Landbrot“ · Beschreibung · br-01-weizenbrot.md › variants[2].taste | Kräftig gebräunte Kruste, cremefarbene Krume und deutlich mehr Aroma. | fertig |
| Mehl-Übersicht · Karte BR-02 · Überschrift · br-02-halbvollkornbrot.md › title | HALBVOLLKORNBROT | fertig |
| Mehl-Übersicht · BR-02 „Dunkel mit Weizen + Dinkel“ · Mehl · br-02-halbvollkornbrot.md › variants[0].flours | 1050 + Weizen- und Dinkelvollkorn | fertig |
| Mehl-Übersicht · BR-02 „Dunkel mit Weizen + Dinkel“ · Beschreibung · br-02-halbvollkornbrot.md › variants[0].taste | Volles Getreidearoma mit nussiger Dinkelnote. | fertig |
| Mehl-Übersicht · BR-02 „Dunkel mit Weizen“ · Mehl · br-02-halbvollkornbrot.md › variants[1].flours | 1050 + Weizenvollkorn | fertig |
| Mehl-Übersicht · BR-02 „Dunkel mit Weizen“ · Beschreibung · br-02-halbvollkornbrot.md › variants[1].taste | Dunkle Krume und ein kräftiger, voller Geschmack. | fertig |
| Mehl-Übersicht · BR-02 „Hell mit Weizen + Dinkel“ · Mehl · br-02-halbvollkornbrot.md › variants[2].flours | T65/T55/550 S-Fit + Weizen- und Dinkelvollkorn | fertig |
| Mehl-Übersicht · BR-02 „Hell mit Weizen + Dinkel“ · Beschreibung · br-02-halbvollkornbrot.md › variants[2].taste | Helle Krume, zartere Kruste und die nussige Note vom Dinkel. | fertig |
| Mehl-Übersicht · BR-02 „Hell mit Weizen“ · Mehl · br-02-halbvollkornbrot.md › variants[3].flours | T65/T55/550 S-Fit + Weizenvollkorn | fertig |
| Mehl-Übersicht · BR-02 „Hell mit Weizen“ · Beschreibung · br-02-halbvollkornbrot.md › variants[3].taste | Helle, lockere Krume und ein milder Geschmack. | fertig |
| Mehl-Übersicht · Karte BR-03 · Überschrift · br-03-weizenroggenbrot.md › title | WEIZENROGGENBROT | fertig |
| Mehl-Übersicht · BR-03 „Mischbrot“ · Mehl · br-03-weizenroggenbrot.md › variants[0].flours | T65/T55/550 S-Fit + Roggenvollkorn | fertig |
| Mehl-Übersicht · BR-03 „Mischbrot“ · Beschreibung · br-03-weizenroggenbrot.md › variants[0].taste | Feine Roggensäure, helle Kruste und hält lange frisch. | fertig |
| Mehl-Übersicht · BR-03 „Bauernbrot“ · Mehl · br-03-weizenroggenbrot.md › variants[1].flours | 1050 + Roggenvollkorn | fertig |
| Mehl-Übersicht · BR-03 „Bauernbrot“ · Beschreibung · br-03-weizenroggenbrot.md › variants[1].taste | Dunkle Krume, kräftige Kruste und herzhaft wie vom Bäcker. | fertig |
| Mehl-Übersicht · Karte BR-05 · Überschrift · br-05-sauerteig-toast.md › overviewTitle | TOAST | fertig |
| Mehl-Übersicht · BR-05 „Buttertoast“ · Mehl · br-05-sauerteig-toast.md › variants[0].flours | T65/T55/550 S-Fit | fertig |
| Mehl-Übersicht · BR-05 „Buttertoast“ · Beschreibung · br-05-sauerteig-toast.md › variants[0].taste | Der Klassiker. Weich, fluffig und goldbraun aus der Form. | fertig |
| Mehl-Übersicht · BR-05 „Dinkelvollkorn“ · Mehl · br-05-sauerteig-toast.md › variants[1].flours | T65/T55/550 S-Fit + Dinkelvollkorn | fertig |
| Mehl-Übersicht · BR-05 „Dinkelvollkorn“ · Beschreibung · br-05-sauerteig-toast.md › variants[1].taste | Etwas kerniger als der Klassiker, mit nussiger Dinkelnote. | fertig |
| Mehl-Übersicht · BR-05 „Weizenvollkorn“ · Mehl · br-05-sauerteig-toast.md › variants[2].flours | T65/T55/550 S-Fit + Weizenvollkorn | fertig |
| Mehl-Übersicht · BR-05 „Weizenvollkorn“ · Beschreibung · br-05-sauerteig-toast.md › variants[2].taste | Herzhafter und kräftiger im Geschmack, mit vollem Getreidearoma. | fertig |
| Mehl-Übersicht · Augen-Symbol (Touch), vorgelesen · FlourOverview.astro | Krume von ‹brot› ansehen | fertig |
| Mehl-Übersicht · Foto-Overlay, Name (vorgelesen) · crumbOverlay.ts | Krume: ‹brot› | fertig |
| Mehl-Übersicht · Foto-Overlay, Foto (vorgelesen) · crumbOverlay.ts | Anschnitt von ‹brot› | fertig |
| Mehl-Übersicht · Foto-Overlay, X (vorgelesen) · FlourOverview.astro | Schließen | fertig |
| Mehl-Übersicht · Foto-Overlay ohne Foto · PhotoPlaceholder.astro | foto folgt | fertig |
| Übergang 02 → 03 (Handschrift, mit Marke „entwurf“) · site.ts › FLOUR_PAGE.transitions.menuToFinder | und was geht mit dem mehl, das bei dir im schrank steht? | Entwurf |
| Kapitel 03 · Überschrift · site.ts › FLOUR_PAGE.chapters.finder.title | Was kannst du heute backen? | Entwurf |
| Kapitel 03 · Halbsatz (mit Marke „entwurf“) · site.ts › FLOUR_PAGE.chapters.finder.sub | auswählen, welche Mehle zu Hause stehen, und sehen, welche Brote damit gehen | Entwurf |
| Mehl-Vorrat · Über den Tüten · FlourFinder.astro | ich habe zu hause | Entwurf |
| Mehl-Vorrat · Tüten, Etiketten (auch im Mehl-Block der Startseite) · flourMixes.ts | T55/T65/550 S-Fit / 1050 / Weizenvollkorn / Dinkelvollkorn / Roggenvollkorn | fertig |
| Mehl-Vorrat · Zählzeile (vorgelesen) · FlourFinder.astro | kann ich backen: ‹n› von ‹alle› | Entwurf |
| Mehl-Vorrat · Variante geht nicht (vorgelesen) · FlourFinder.astro | fehlt: ‹mehle› | Entwurf |
| Mehl-Vorrat · Augen-Symbol (Touch), vorgelesen · BreadList.astro | Foto von ‹brot› ansehen | Entwurf |
| Mehl-Vorrat · Foto-Overlay, Foto (vorgelesen) · breadPhotoOverlay.ts | Foto: ‹brot› | Entwurf |
| Mehl-Vorrat · Foto-Overlay, X (vorgelesen) · BreadList.astro | Schließen | Entwurf |
| Mehl-Vorrat · Foto am Namen ohne Foto · PhotoPlaceholder.astro | foto folgt | fertig |

## BR-01 Weizenbrot

Seite /rezepte/br-01-weizenbrot/. Quelle: br-01-weizenbrot.md.

145 Texte: 25 fertig, 120 Entwurf, 0 TODO(valentin).

| Ort/Feld | Aktueller Text | Status |
| --- | --- | --- |
| Browser-Tab und Link-Vorschau · Titel · BaseLayout.astro | Weizenbrot · pH4 | fertig |
| Suchmaschinen und Link-Vorschau · Beschreibung · br-01-weizenbrot.md › subtitle | Krachende Kruste, offene Krume und gerade so viel Säure, dass man es merkt. | Entwurf |
| Link-Vorschau-Bild · Code / Titel / Zeile · og/[slug].astro | BR-01 / Weizenbrot / BR-01 · über nacht · ca. 23 h | fertig |
| Hero · Code · br-01-weizenbrot.md › code | BR-01 | fertig |
| Hero · Titel (auch Navigation, Rezeptliste, Schriftfeld) · br-01-weizenbrot.md › title | Weizenbrot | fertig |
| Hero · Untertitel · br-01-weizenbrot.md › subtitle | Krachende Kruste, offene Krume und gerade so viel Säure, dass man es merkt. | Entwurf |
| Hero · Zeile unter dem Untertitel, Plan „Über Nacht“ · br-01-weizenbrot.md › plans.nacht.duration | ca. 23 h | Entwurf |
| Hero · Zeile unter dem Untertitel, Plan „An einem Tag“ · br-01-weizenbrot.md › plans.tag.duration | ca. 11 h | Entwurf |
| Hero · „Pain de Campagne“ · Foto fehlt noch (Platzhalter) · PhotoPlaceholder.astro | foto folgt | fertig |
| Hero · Foto, vorgelesen · rezepte/[slug].astro | Weizenbrot, Weißbrot | fertig |
| Hero · Foto, vorgelesen · rezepte/[slug].astro | Weizenbrot, Landbrot | fertig |
| Hero · Maßlinie · br-01-weizenbrot.md › loaf.lengthCm, loaf.widthCm | ca. 25 × 20 cm, höhe ca. 10 cm | Entwurf |
| Hero · Maßlinie, vorgelesen · rezepte/[slug].astro | Laib etwa 25 cm lang, 20 cm breit und etwa 10 cm hoch | Entwurf |
| Umschalter mehl · Option 1 (Name / Mehle, Name ist Arbeitstitel) · br-01-weizenbrot.md › variants[0].label, flours | Pain de Campagne / T65 + T55 | Entwurf |
| Umschalter mehl · Option 2 (Name / Mehle, Name ist Arbeitstitel) · br-01-weizenbrot.md › variants[1].label, flours | Weißbrot / 550 S-Fit | Entwurf |
| Umschalter mehl · Option 3 (Name / Mehle, Name ist Arbeitstitel) · br-01-weizenbrot.md › variants[2].label, flours | Landbrot / 550 S-Fit + 1050 | Entwurf |
| Mehl-Variante „Pain de Campagne“ · Hinweis unter dem Umschalter · br-01-weizenbrot.md › variants[0].note | Das T65 hat Malz und bräunt dadurch schön kräftig. | Entwurf |
| Mehl-Variante „Weißbrot“ · Hinweis unter dem Umschalter · br-01-weizenbrot.md › variants[1].note | Das 550 S-Fit nimmt etwas mehr Wasser auf, deshalb kommt hier ein bisschen mehr rein. | Entwurf |
| Mehl-Variante „Landbrot“ · Hinweis unter dem Umschalter · br-01-weizenbrot.md › variants[2].note | Das 1050 bindet mehr Wasser, deshalb kommt hier etwas mehr rein. Dafür bekommt das Brot eine kräftige Kruste und deutlich mehr Aroma. | Entwurf |
| Umschalter plan · Option 1 · br-01-weizenbrot.md › plans.nacht.label | Über Nacht | fertig |
| Umschalter plan · Notiz bei Hover/Antippen (empfohlen: erste Zeile „meine empfehlung“, PlanToggle.astro) · br-01-weizenbrot.md › plans.nacht.choiceNote | meine empfehlung / für mehr aroma und bessere verträglichkeit | fertig |
| Umschalter plan · Option 2 · br-01-weizenbrot.md › plans.tag.label | An einem Tag | fertig |
| Umschalter plan · Notiz bei Hover/Antippen · br-01-weizenbrot.md › plans.tag.choiceNote | wenn's mal schnell gehen muss | fertig |
| Stückliste · Kopf rechts (Ertrag) · br-01-weizenbrot.md › loaf.yieldLabel | 1 laib | fertig |
| Stückliste „Pain de Campagne“ · Pos. 01 (Menge / Zutat) · br-01-weizenbrot.md › variants[0].ingredients[0] | 290 g / Weizenmehl T65 | Entwurf |
| Stückliste „Pain de Campagne“ · Pos. 02 (Menge / Zutat) · br-01-weizenbrot.md › variants[0].ingredients[1] | 285 g / Weizenmehl T55 | Entwurf |
| Stückliste „Pain de Campagne“ · Pos. 03 (Menge / Zutat) · br-01-weizenbrot.md › variants[0].ingredients[2] | 365 g / Wasser | Entwurf |
| Stückliste „Pain de Campagne“ · Pos. 04 (Menge / Zutat) · br-01-weizenbrot.md › variants[0].ingredients[3] | 120 g / Starter | Entwurf |
| Stückliste „Pain de Campagne“ · Pos. 05 (Menge / Zutat) · br-01-weizenbrot.md › variants[0].ingredients[4] | 11 g / Salz | Entwurf |
| Stückliste „Weißbrot“ · Pos. 01 (Menge / Zutat) · br-01-weizenbrot.md › variants[1].ingredients[0] | 575 g / Weizenmehl 550 S-Fit | Entwurf |
| Stückliste „Weißbrot“ · Pos. 02 (Menge / Zutat) · br-01-weizenbrot.md › variants[1].ingredients[1] | 370 g / Wasser | Entwurf |
| Stückliste „Weißbrot“ · Pos. 03 (Menge / Zutat) · br-01-weizenbrot.md › variants[1].ingredients[2] | 120 g / Starter | Entwurf |
| Stückliste „Weißbrot“ · Pos. 04 (Menge / Zutat) · br-01-weizenbrot.md › variants[1].ingredients[3] | 11 g / Salz | Entwurf |
| Stückliste „Landbrot“ · Pos. 01 (Menge / Zutat) · br-01-weizenbrot.md › variants[2].ingredients[0] | 290 g / Weizenmehl 550 S-Fit | Entwurf |
| Stückliste „Landbrot“ · Pos. 02 (Menge / Zutat) · br-01-weizenbrot.md › variants[2].ingredients[1] | 285 g / Weizenmehl Type 1050 | Entwurf |
| Stückliste „Landbrot“ · Pos. 03 (Menge / Zutat) · br-01-weizenbrot.md › variants[2].ingredients[2] | 375 g / Wasser | Entwurf |
| Stückliste „Landbrot“ · Pos. 04 (Menge / Zutat) · br-01-weizenbrot.md › variants[2].ingredients[3] | 120 g / Starter | Entwurf |
| Stückliste „Landbrot“ · Pos. 05 (Menge / Zutat) · br-01-weizenbrot.md › variants[2].ingredients[4] | 11 g / Salz | Entwurf |
| Stückliste · Fußzeile (Gärkorb/Form) · br-01-weizenbrot.md › loaf.basket | gärkorb rund ø 22 cm | Entwurf |
| Schriftfeld · plan, nur Desktop („Über Nacht“) · br-01-weizenbrot.md › plans.nacht.label | Über Nacht | fertig |
| Schriftfeld · dauer, nur Desktop („Über Nacht“) · br-01-weizenbrot.md › plans.nacht.duration | ca. 23 h | Entwurf |
| Schriftfeld · plan, nur Desktop („An einem Tag“) · br-01-weizenbrot.md › plans.tag.label | An einem Tag | fertig |
| Schriftfeld · dauer, nur Desktop („An einem Tag“) · br-01-weizenbrot.md › plans.tag.duration | ca. 11 h | Entwurf |
| Schriftfeld · stand (Datum der letzten Änderung, automatisch aus Git) · recipeStand.ts | 12/2026 | fertig |
| Krume · „Pain de Campagne“ · Foto fehlt noch (Platzhalter) · PhotoPlaceholder.astro | foto folgt | fertig |
| Krume · „Weißbrot“ · Foto, vorgelesen · rezepte/[slug].astro | Anschnitt von Weizenbrot | fertig |
| Krume · „Landbrot“ · Foto, vorgelesen · rezepte/[slug].astro | Anschnitt von Weizenbrot | fertig |
| Krume · „Pain de Campagne“ · Bildunterschrift rechts · rezepte/[slug].astro | krume vom pain de campagne | fertig |
| Krume · „Weißbrot“ · Bildunterschrift rechts · rezepte/[slug].astro | krume vom weißbrot | fertig |
| Krume · „Landbrot“ · Bildunterschrift rechts · rezepte/[slug].astro | krume vom landbrot | fertig |
| Arbeitsplan „Über Nacht“ · Phase ab 010 · br-01-weizenbrot.md › plans.nacht.steps[0].phase | Vorabend | Entwurf |
| Arbeitsplan „Über Nacht“ · 010 · Arbeitsgang · br-01-weizenbrot.md › plans.nacht.steps[0].text | Starter aus dem Kühlschrank nehmen und füttern. | Entwurf |
| Arbeitsplan „Über Nacht“ · 010 · Dauer · br-01-weizenbrot.md › plans.nacht.steps[0].duration | 5 min | Entwurf |
| Arbeitsplan „Über Nacht“ · Phase ab 020 · br-01-weizenbrot.md › plans.nacht.steps[1].phase | Morgens | Entwurf |
| Arbeitsplan „Über Nacht“ · 020 · Arbeitsgang · br-01-weizenbrot.md › plans.nacht.steps[1].text | Starter füttern, etwas mehr ansetzen als das Rezept braucht (so bleibt genug für einen frischen Starter übrig), warten, bis er verdoppelt ist. | Entwurf |
| Arbeitsplan „Über Nacht“ · 020 · Dauer · br-01-weizenbrot.md › plans.nacht.steps[1].duration | 3–6 h | Entwurf |
| Arbeitsplan „Über Nacht“ · 020 · Randnotiz · br-01-weizenbrot.md › plans.nacht.steps[1].note | ich setze immer deutlich mehr an. wenn ich 120 g brauche, mache ich etwa 200 g. im glas bleibt immer was hängen, und so reicht es noch für den nächsten starter. | Entwurf |
| Arbeitsplan „Über Nacht“ · Phase ab 030 · br-01-weizenbrot.md › plans.nacht.steps[2].phase | Mittags | Entwurf |
| Arbeitsplan „Über Nacht“ · 030 · Arbeitsgang · br-01-weizenbrot.md › plans.nacht.steps[2].text | Mehl und Wasser mischen und ruhen lassen (Autolyse). Starter und Salz kommen noch nicht dazu. | Entwurf |
| Arbeitsplan „Über Nacht“ · 030 · Dauer · br-01-weizenbrot.md › plans.nacht.steps[2].duration | 45 min | Entwurf |
| Arbeitsplan „Über Nacht“ · 030 · Randnotiz · br-01-weizenbrot.md › plans.nacht.steps[2].note | autolyse lasse ich meistens weg. der starter kommt bei mir direkt mit rein. | Entwurf |
| Arbeitsplan „Über Nacht“ · 040 · Arbeitsgang · br-01-weizenbrot.md › plans.nacht.steps[3].text | Starter einarbeiten. | Entwurf |
| Arbeitsplan „Über Nacht“ · 050 · Arbeitsgang · br-01-weizenbrot.md › plans.nacht.steps[4].text | Salz einarbeiten. | Entwurf |
| Arbeitsplan „Über Nacht“ · 050 · Randnotiz · br-01-weizenbrot.md › plans.nacht.steps[4].note | das salz gebe ich meistens direkt vor dem ersten falten dazu. das verteilt sich dann schon. | Entwurf |
| Arbeitsplan „Über Nacht“ · Phase ab 060 · br-01-weizenbrot.md › plans.nacht.steps[5].phase | Nachmittags | Entwurf |
| Arbeitsplan „Über Nacht“ · 060 · Arbeitsgang · br-01-weizenbrot.md › plans.nacht.steps[5].text | Stockgare mit 3–4 Runden Dehnen und Falten im Abstand von 30 min, pro Runde 4 Züge. Dann weiter gehen lassen bis etwa +50 % Volumen, der Teig ist gewölbt und hat Blasen am Rand. Die Zeit zählt ab dem Starter. | Entwurf |
| Arbeitsplan „Über Nacht“ · 060 · Dauer · br-01-weizenbrot.md › plans.nacht.steps[5].duration | 5–6 h | Entwurf |
| Arbeitsplan „Über Nacht“ · 060 · Randnotiz · br-01-weizenbrot.md › plans.nacht.steps[5].note | meistens ist die erste runde nur dehnen, danach mache ich coil folds, je nachdem wie weit der teig schon ist. | Entwurf |
| Arbeitsplan „Über Nacht“ · Phase ab 070 · br-01-weizenbrot.md › plans.nacht.steps[6].phase | Abends | Entwurf |
| Arbeitsplan „Über Nacht“ · 070 · Arbeitsgang · br-01-weizenbrot.md › plans.nacht.steps[6].text | Vorformen und 20 min offen ruhen lassen. Dann falten, aufrollen und mit der Naht nach unten auf der unbemehlten Fläche zu dir ziehen, bis die Oberfläche straff ist. Mit der Naht nach oben in den bemehlten Gärkorb legen. Dann den Teig im Wechsel von links und von rechts über die Naht ziehen. | Entwurf |
| Arbeitsplan „Über Nacht“ · 070 · Dauer · br-01-weizenbrot.md › plans.nacht.steps[6].duration | 40 min | Entwurf |
| Arbeitsplan „Über Nacht“ · 070 · Randnotiz · br-01-weizenbrot.md › plans.nacht.steps[6].note | gärkorb großzügig bemehlen | Entwurf |
| Arbeitsplan „Über Nacht“ · 080 · Arbeitsgang · br-01-weizenbrot.md › plans.nacht.steps[7].text | Abgedeckt in den Kühlschrank. | Entwurf |
| Arbeitsplan „Über Nacht“ · 080 · Dauer · br-01-weizenbrot.md › plans.nacht.steps[7].duration | 12–14 h | Entwurf |
| Arbeitsplan „Über Nacht“ · Phase ab 090 · br-01-weizenbrot.md › plans.nacht.steps[8].phase | Tag 2 | Entwurf |
| Arbeitsplan „Über Nacht“ · 090 · Arbeitsgang (Backschritt, bekommt bei anderer Menge den Zusatz aus „Überall“) · br-01-weizenbrot.md › plans.nacht.steps[8].text | Topf 45 min bei 250 °C vorheizen und dann bemehlen. Den Teig direkt aus dem Kühlschrank leicht bemehlen, aus dem Gärkorb in den heißen Topf stürzen und oben etwa 1 cm tief schräg einschneiden. 20 min mit Deckel bei 250 °C, dann 20–25 min ohne Deckel bei 220 °C. | Entwurf |
| Arbeitsplan „Über Nacht“ · 090 · Dauer · br-01-weizenbrot.md › plans.nacht.steps[8].duration | 1,5 h | Entwurf |
| Arbeitsplan „Über Nacht“ · 100 · Arbeitsgang · br-01-weizenbrot.md › plans.nacht.steps[9].text | Auf dem Gitter auskühlen lassen. | Entwurf |
| Arbeitsplan „Über Nacht“ · 100 · Dauer · br-01-weizenbrot.md › plans.nacht.steps[9].duration | mind. 2 h | Entwurf |
| Arbeitsplan „An einem Tag“ · Phase ab 010 · br-01-weizenbrot.md › plans.tag.steps[0].phase | Vorabend | Entwurf |
| Arbeitsplan „An einem Tag“ · 010 · Arbeitsgang · br-01-weizenbrot.md › plans.tag.steps[0].text | Starter aus dem Kühlschrank nehmen und füttern. | Entwurf |
| Arbeitsplan „An einem Tag“ · 010 · Dauer · br-01-weizenbrot.md › plans.tag.steps[0].duration | 5 min | Entwurf |
| Arbeitsplan „An einem Tag“ · Phase ab 020 · br-01-weizenbrot.md › plans.tag.steps[1].phase | Morgens | Entwurf |
| Arbeitsplan „An einem Tag“ · 020 · Arbeitsgang · br-01-weizenbrot.md › plans.tag.steps[1].text | Starter füttern, etwas mehr ansetzen als das Rezept braucht (so bleibt genug für einen frischen Starter übrig), warten, bis er verdoppelt ist. | Entwurf |
| Arbeitsplan „An einem Tag“ · 020 · Dauer · br-01-weizenbrot.md › plans.tag.steps[1].duration | 3–6 h | Entwurf |
| Arbeitsplan „An einem Tag“ · 020 · Randnotiz · br-01-weizenbrot.md › plans.tag.steps[1].note | ich setze immer deutlich mehr an. wenn ich 120 g brauche, mache ich etwa 200 g. im glas bleibt immer was hängen, und so reicht es noch für den nächsten starter. | Entwurf |
| Arbeitsplan „An einem Tag“ · Phase ab 030 · br-01-weizenbrot.md › plans.tag.steps[2].phase | Mittags | Entwurf |
| Arbeitsplan „An einem Tag“ · 030 · Arbeitsgang · br-01-weizenbrot.md › plans.tag.steps[2].text | Mehl und Wasser mischen und ruhen lassen (Autolyse). Starter und Salz kommen noch nicht dazu. | Entwurf |
| Arbeitsplan „An einem Tag“ · 030 · Dauer · br-01-weizenbrot.md › plans.tag.steps[2].duration | 45 min | Entwurf |
| Arbeitsplan „An einem Tag“ · 030 · Randnotiz · br-01-weizenbrot.md › plans.tag.steps[2].note | autolyse lasse ich meistens weg. der starter kommt bei mir direkt mit rein. | Entwurf |
| Arbeitsplan „An einem Tag“ · 040 · Arbeitsgang · br-01-weizenbrot.md › plans.tag.steps[3].text | Starter einarbeiten. | Entwurf |
| Arbeitsplan „An einem Tag“ · 050 · Arbeitsgang · br-01-weizenbrot.md › plans.tag.steps[4].text | Salz einarbeiten. | Entwurf |
| Arbeitsplan „An einem Tag“ · 050 · Randnotiz · br-01-weizenbrot.md › plans.tag.steps[4].note | das salz gebe ich meistens direkt vor dem ersten falten dazu. das verteilt sich dann schon. | Entwurf |
| Arbeitsplan „An einem Tag“ · Phase ab 060 · br-01-weizenbrot.md › plans.tag.steps[5].phase | Nachmittags | Entwurf |
| Arbeitsplan „An einem Tag“ · 060 · Arbeitsgang · br-01-weizenbrot.md › plans.tag.steps[5].text | Stockgare mit 3–4 Runden Dehnen und Falten im Abstand von 30 min, pro Runde 4 Züge. Dann weiter gehen lassen bis etwa +50 % Volumen, der Teig ist gewölbt und hat Blasen am Rand. Die Zeit zählt ab dem Starter. | Entwurf |
| Arbeitsplan „An einem Tag“ · 060 · Dauer · br-01-weizenbrot.md › plans.tag.steps[5].duration | 5–6 h | Entwurf |
| Arbeitsplan „An einem Tag“ · 060 · Randnotiz · br-01-weizenbrot.md › plans.tag.steps[5].note | meistens ist die erste runde nur dehnen, danach mache ich coil folds, je nachdem wie weit der teig schon ist. | Entwurf |
| Arbeitsplan „An einem Tag“ · Phase ab 070 · br-01-weizenbrot.md › plans.tag.steps[6].phase | Abends | Entwurf |
| Arbeitsplan „An einem Tag“ · 070 · Arbeitsgang · br-01-weizenbrot.md › plans.tag.steps[6].text | Vorformen und 20 min offen ruhen lassen. Dann falten, aufrollen und mit der Naht nach unten auf der unbemehlten Fläche zu dir ziehen, bis die Oberfläche straff ist. Mit der Naht nach oben in den bemehlten Gärkorb legen. Dann den Teig im Wechsel von links und von rechts über die Naht ziehen. | Entwurf |
| Arbeitsplan „An einem Tag“ · 070 · Dauer · br-01-weizenbrot.md › plans.tag.steps[6].duration | 40 min | Entwurf |
| Arbeitsplan „An einem Tag“ · 070 · Randnotiz · br-01-weizenbrot.md › plans.tag.steps[6].note | gärkorb großzügig bemehlen | Entwurf |
| Arbeitsplan „An einem Tag“ · 080 · Arbeitsgang · br-01-weizenbrot.md › plans.tag.steps[7].text | Stückgare im Gärkorb bei Raumtemperatur, bis eine Delle bei der Fingerprobe langsam zurückfedert. | Entwurf |
| Arbeitsplan „An einem Tag“ · 080 · Dauer · br-01-weizenbrot.md › plans.tag.steps[7].duration | 1–2 h | Entwurf |
| Arbeitsplan „An einem Tag“ · 090 · Arbeitsgang · br-01-weizenbrot.md › plans.tag.steps[8].text | Topf bei 250 °C vorheizen (Start noch während der Stückgare). | Entwurf |
| Arbeitsplan „An einem Tag“ · 090 · Dauer · br-01-weizenbrot.md › plans.tag.steps[8].duration | 45 min | Entwurf |
| Arbeitsplan „An einem Tag“ · 100 · Arbeitsgang (Backschritt, bekommt bei anderer Menge den Zusatz aus „Überall“) · br-01-weizenbrot.md › plans.tag.steps[9].text | Den heißen Topf bemehlen. Den Teig leicht bemehlen, aus dem Gärkorb in den Topf stürzen und oben etwa 1 cm tief schräg einschneiden. 20 min mit Deckel bei 250 °C, dann 20–25 min ohne Deckel bei 220 °C. | Entwurf |
| Arbeitsplan „An einem Tag“ · 100 · Dauer · br-01-weizenbrot.md › plans.tag.steps[9].duration | 40–45 min | Entwurf |
| Arbeitsplan „An einem Tag“ · 110 · Arbeitsgang · br-01-weizenbrot.md › plans.tag.steps[10].text | Auf dem Gitter auskühlen lassen. | Entwurf |
| Arbeitsplan „An einem Tag“ · 110 · Dauer · br-01-weizenbrot.md › plans.tag.steps[10].duration | mind. 2 h | Entwurf |
| Zeitplan „Über Nacht“ · Tagesnamen unter der Leiste (aus dem Start vorabend 21:00) · br-01-weizenbrot.md › plans.nacht.schedule.start | vorabend / tag 1 / tag 2 | fertig |
| Zeitplan „Über Nacht“ · Abschnitt 1 (Name / Dauer) · br-01-weizenbrot.md › plans.nacht.schedule.segments[0] | starter / über nacht | Entwurf |
| Zeitplan „Über Nacht“ · Abschnitt 2 (Name / Dauer) · br-01-weizenbrot.md › plans.nacht.schedule.segments[1] | starter / 3–6 h | Entwurf |
| Zeitplan „Über Nacht“ · Abschnitt 3 (Name / Dauer) · br-01-weizenbrot.md › plans.nacht.schedule.segments[2] | autolyse / 45 min | Entwurf |
| Zeitplan „Über Nacht“ · Abschnitt 4 (Name / Dauer) · br-01-weizenbrot.md › plans.nacht.schedule.segments[3] | stockgare / 5–6 h | Entwurf |
| Zeitplan „Über Nacht“ · Abschnitt 5 (Name / Dauer) · br-01-weizenbrot.md › plans.nacht.schedule.segments[4] | formen / 40 min | Entwurf |
| Zeitplan „Über Nacht“ · Abschnitt 6 (Name / Dauer) · br-01-weizenbrot.md › plans.nacht.schedule.segments[5] | kühlschrank / 12–14 h | Entwurf |
| Zeitplan „Über Nacht“ · Abschnitt 7 (Name / Dauer) · br-01-weizenbrot.md › plans.nacht.schedule.segments[6] | ofen / 40–45 min | Entwurf |
| Zeitplan „Über Nacht“ · Abschnitt 8 (Name / Dauer) · br-01-weizenbrot.md › plans.nacht.schedule.segments[7] | auskühlen / 2 h | Entwurf |
| Zeitplan „Über Nacht“ · Handgriff 1 · br-01-weizenbrot.md › plans.nacht.schedule.notes[0] | starter raus, füttern | Entwurf |
| Zeitplan „Über Nacht“ · Handgriff 2 · br-01-weizenbrot.md › plans.nacht.schedule.notes[1] | nochmal füttern | Entwurf |
| Zeitplan „Über Nacht“ · Handgriff 3 · br-01-weizenbrot.md › plans.nacht.schedule.notes[2] | mehl + wasser mischen | Entwurf |
| Zeitplan „Über Nacht“ · Handgriff 4 · br-01-weizenbrot.md › plans.nacht.schedule.notes[3] | starter + salz rein | Entwurf |
| Zeitplan „Über Nacht“ · Handgriff 5 · br-01-weizenbrot.md › plans.nacht.schedule.notes[4] | dehnen & falten | Entwurf |
| Zeitplan „Über Nacht“ · Handgriff 6 · br-01-weizenbrot.md › plans.nacht.schedule.notes[5] | formen | Entwurf |
| Zeitplan „Über Nacht“ · Handgriff 7 · br-01-weizenbrot.md › plans.nacht.schedule.notes[6] | ofen vorheizen | Entwurf |
| Zeitplan „Über Nacht“ · Handgriff 8 · br-01-weizenbrot.md › plans.nacht.schedule.notes[7] | einschneiden, ab in den ofen | Entwurf |
| Zeitplan „An einem Tag“ · Tagesnamen unter der Leiste (aus dem Start vorabend 21:00) · br-01-weizenbrot.md › plans.tag.schedule.start | vorabend / tag 1 | fertig |
| Zeitplan „An einem Tag“ · Abschnitt 1 (Name / Dauer) · br-01-weizenbrot.md › plans.tag.schedule.segments[0] | starter / über nacht | Entwurf |
| Zeitplan „An einem Tag“ · Abschnitt 2 (Name / Dauer) · br-01-weizenbrot.md › plans.tag.schedule.segments[1] | starter / 3–6 h | Entwurf |
| Zeitplan „An einem Tag“ · Abschnitt 3 (Name / Dauer) · br-01-weizenbrot.md › plans.tag.schedule.segments[2] | autolyse / 45 min | Entwurf |
| Zeitplan „An einem Tag“ · Abschnitt 4 (Name / Dauer) · br-01-weizenbrot.md › plans.tag.schedule.segments[3] | stockgare / 5–6 h | Entwurf |
| Zeitplan „An einem Tag“ · Abschnitt 5 (Name / Dauer) · br-01-weizenbrot.md › plans.tag.schedule.segments[4] | formen / 40 min | Entwurf |
| Zeitplan „An einem Tag“ · Abschnitt 6 (Name / Dauer) · br-01-weizenbrot.md › plans.tag.schedule.segments[5] | stückgare / 1–2 h | Entwurf |
| Zeitplan „An einem Tag“ · Abschnitt 7 (Name / Dauer) · br-01-weizenbrot.md › plans.tag.schedule.segments[6] | ofen / 40–45 min | Entwurf |
| Zeitplan „An einem Tag“ · Abschnitt 8 (Name / Dauer) · br-01-weizenbrot.md › plans.tag.schedule.segments[7] | auskühlen / 2 h | Entwurf |
| Zeitplan „An einem Tag“ · Handgriff 1 · br-01-weizenbrot.md › plans.tag.schedule.notes[0] | starter raus, füttern | Entwurf |
| Zeitplan „An einem Tag“ · Handgriff 2 · br-01-weizenbrot.md › plans.tag.schedule.notes[1] | nochmal füttern | Entwurf |
| Zeitplan „An einem Tag“ · Handgriff 3 · br-01-weizenbrot.md › plans.tag.schedule.notes[2] | mehl + wasser mischen | Entwurf |
| Zeitplan „An einem Tag“ · Handgriff 4 · br-01-weizenbrot.md › plans.tag.schedule.notes[3] | starter + salz rein | Entwurf |
| Zeitplan „An einem Tag“ · Handgriff 5 · br-01-weizenbrot.md › plans.tag.schedule.notes[4] | dehnen & falten | Entwurf |
| Zeitplan „An einem Tag“ · Handgriff 6 · br-01-weizenbrot.md › plans.tag.schedule.notes[5] | formen | Entwurf |
| Zeitplan „An einem Tag“ · Handgriff 7 · br-01-weizenbrot.md › plans.tag.schedule.notes[6] | ofen vorheizen | Entwurf |
| Zeitplan „An einem Tag“ · Handgriff 8 · br-01-weizenbrot.md › plans.tag.schedule.notes[7] | einschneiden, ab in den ofen | Entwurf |
| PDF-Bereich · Vorschaubild, vorgelesen · rezepte/[slug].astro | Vorschau: erste Seite des Rezept-PDFs Weizenbrot | fertig |
| Knopf zur FAQ der Startseite (Seitenleiste, mobil nach dem Arbeitsplan) · LessonsLink.astro | ? / Noch Fragen? → | fertig |

## BR-02 Halbvollkornbrot

Seite /rezepte/br-02-halbvollkornbrot/. Quelle: br-02-halbvollkornbrot.md.

160 Texte: 28 fertig, 132 Entwurf, 0 TODO(valentin).

| Ort/Feld | Aktueller Text | Status |
| --- | --- | --- |
| Browser-Tab und Link-Vorschau · Titel · BaseLayout.astro | Halbvollkornbrot · pH4 | fertig |
| Suchmaschinen und Link-Vorschau · Beschreibung · br-02-halbvollkornbrot.md › subtitle | Saftige Krume und volles Getreidearoma. Ein rustikales Brot, das lange satt hält und tagelang frisch bleibt. | Entwurf |
| Link-Vorschau-Bild · Code / Titel / Zeile · og/[slug].astro | BR-02 / Halbvollkornbrot / BR-02 · über nacht · ca. 23 h | fertig |
| Hero · Code · br-02-halbvollkornbrot.md › code | BR-02 | fertig |
| Hero · Titel (auch Navigation, Rezeptliste, Schriftfeld) · br-02-halbvollkornbrot.md › title | Halbvollkornbrot | fertig |
| Hero · Untertitel · br-02-halbvollkornbrot.md › subtitle | Saftige Krume und volles Getreidearoma. Ein rustikales Brot, das lange satt hält und tagelang frisch bleibt. | Entwurf |
| Hero · Zeile unter dem Untertitel, Plan „Über Nacht“ · br-02-halbvollkornbrot.md › plans.nacht.duration | ca. 23 h | Entwurf |
| Hero · Zeile unter dem Untertitel, Plan „An einem Tag“ · br-02-halbvollkornbrot.md › plans.tag.duration | ca. 10 h | Entwurf |
| Hero · Foto, vorgelesen · rezepte/[slug].astro | Halbvollkornbrot, Dunkel mit Weizen + Dinkel | fertig |
| Hero · „Dunkel mit Weizen“ · Foto fehlt noch (Platzhalter) · PhotoPlaceholder.astro | foto folgt | fertig |
| Hero · „Hell mit Weizen + Dinkel“ · Foto fehlt noch (Platzhalter) · PhotoPlaceholder.astro | foto folgt | fertig |
| Hero · „Hell mit Weizen“ · Foto fehlt noch (Platzhalter) · PhotoPlaceholder.astro | foto folgt | fertig |
| Hero · Maßlinie · br-02-halbvollkornbrot.md › loaf.lengthCm, loaf.widthCm | ca. 25 × 20 cm, höhe ca. 10 cm | Entwurf |
| Hero · Maßlinie, vorgelesen · rezepte/[slug].astro | Laib etwa 25 cm lang, 20 cm breit und etwa 10 cm hoch | Entwurf |
| Umschalter mehl „basis“ · Option 1 (Name / Mehle, Name ist Arbeitstitel) · br-02-halbvollkornbrot.md › variantAxes.basis.options[0] | Hell / T65/T55/550 S-Fit | Entwurf |
| Umschalter mehl „basis“ · Option 2 (Name / Mehle, Name ist Arbeitstitel) · br-02-halbvollkornbrot.md › variantAxes.basis.options[1] | Dunkel / 1050 | Entwurf |
| Umschalter mehl „vollkorn“ · Option 1 (Name / Mehle, Name ist Arbeitstitel) · br-02-halbvollkornbrot.md › variantAxes.vollkorn.options[0] | Weizen / Weizenvollkorn | Entwurf |
| Umschalter mehl „vollkorn“ · Option 2 (Name / Mehle, Name ist Arbeitstitel) · br-02-halbvollkornbrot.md › variantAxes.vollkorn.options[1] | Weizen + Dinkel / Weizen- + Dinkelvollkorn | Entwurf |
| Mehl-Variante „Dunkel mit Weizen + Dinkel“ · Hinweis unter dem Umschalter · br-02-halbvollkornbrot.md › variants[0].note | Etwas vorsichtiger kneten und falten, der Dinkel reißt schneller. | Entwurf |
| Mehl-Variante „Dunkel mit Weizen“ · Hinweis unter dem Umschalter · br-02-halbvollkornbrot.md › variants[1].note | Etwas mehr Flüssigkeit, das 1050 und Weizenvollkorn ziehen beide Wasser. | Entwurf |
| Mehl-Variante „Hell mit Weizen + Dinkel“ · Hinweis unter dem Umschalter · br-02-halbvollkornbrot.md › variants[2].note | Etwas vorsichtiger kneten und falten, der Dinkel reißt schneller. | Entwurf |
| Mehl-Variante „Hell mit Weizen“ · Hinweis unter dem Umschalter · br-02-halbvollkornbrot.md › variants[3].note | Schön locker und mild. | Entwurf |
| Umschalter plan · Option 1 · br-02-halbvollkornbrot.md › plans.nacht.label | Über Nacht | fertig |
| Umschalter plan · Notiz bei Hover/Antippen (empfohlen: erste Zeile „meine empfehlung“, PlanToggle.astro) · br-02-halbvollkornbrot.md › plans.nacht.choiceNote | meine empfehlung / für mehr aroma und bessere verträglichkeit | fertig |
| Umschalter plan · Option 2 · br-02-halbvollkornbrot.md › plans.tag.label | An einem Tag | fertig |
| Umschalter plan · Notiz bei Hover/Antippen · br-02-halbvollkornbrot.md › plans.tag.choiceNote | wenn's mal schnell gehen muss | fertig |
| Stückliste · Kopf rechts (Ertrag) · br-02-halbvollkornbrot.md › loaf.yieldLabel | 1 laib | fertig |
| Stückliste „Dunkel mit Weizen + Dinkel“ · Pos. 01 (Menge / Zutat) · br-02-halbvollkornbrot.md › variants[0].ingredients[0] | 285 g / Weizenmehl 1050 | Entwurf |
| Stückliste „Dunkel mit Weizen + Dinkel“ · Pos. 02 (Menge / Zutat) · br-02-halbvollkornbrot.md › variants[0].ingredients[1] | 160 g / Weizenvollkornmehl | Entwurf |
| Stückliste „Dunkel mit Weizen + Dinkel“ · Pos. 03 (Menge / Zutat) · br-02-halbvollkornbrot.md › variants[0].ingredients[2] | 130 g / Dinkelvollkornmehl | Entwurf |
| Stückliste „Dunkel mit Weizen + Dinkel“ · Pos. 04 (Menge / Zutat) · br-02-halbvollkornbrot.md › variants[0].ingredients[3] | 400 g / Wasser | Entwurf |
| Stückliste „Dunkel mit Weizen + Dinkel“ · Pos. 05 (Menge / Zutat) · br-02-halbvollkornbrot.md › variants[0].ingredients[4] | 120 g / Starter | Entwurf |
| Stückliste „Dunkel mit Weizen + Dinkel“ · Pos. 06 (Menge / Zutat) · br-02-halbvollkornbrot.md › variants[0].ingredients[5] | 11 g / Salz | Entwurf |
| Stückliste „Dunkel mit Weizen“ · Pos. 01 (Menge / Zutat) · br-02-halbvollkornbrot.md › variants[1].ingredients[0] | 285 g / Weizenmehl 1050 | Entwurf |
| Stückliste „Dunkel mit Weizen“ · Pos. 02 (Menge / Zutat) · br-02-halbvollkornbrot.md › variants[1].ingredients[1] | 290 g / Weizenvollkornmehl | Entwurf |
| Stückliste „Dunkel mit Weizen“ · Pos. 03 (Menge / Zutat) · br-02-halbvollkornbrot.md › variants[1].ingredients[2] | 405 g / Wasser | Entwurf |
| Stückliste „Dunkel mit Weizen“ · Pos. 04 (Menge / Zutat) · br-02-halbvollkornbrot.md › variants[1].ingredients[3] | 120 g / Starter | Entwurf |
| Stückliste „Dunkel mit Weizen“ · Pos. 05 (Menge / Zutat) · br-02-halbvollkornbrot.md › variants[1].ingredients[4] | 11 g / Salz | Entwurf |
| Stückliste „Hell mit Weizen + Dinkel“ · Pos. 01 (Menge / Zutat) · br-02-halbvollkornbrot.md › variants[2].ingredients[0] | 285 g / Weizenmehl T65/T55/550 S-Fit | Entwurf |
| Stückliste „Hell mit Weizen + Dinkel“ · Pos. 02 (Menge / Zutat) · br-02-halbvollkornbrot.md › variants[2].ingredients[1] | 160 g / Weizenvollkornmehl | Entwurf |
| Stückliste „Hell mit Weizen + Dinkel“ · Pos. 03 (Menge / Zutat) · br-02-halbvollkornbrot.md › variants[2].ingredients[2] | 130 g / Dinkelvollkornmehl | Entwurf |
| Stückliste „Hell mit Weizen + Dinkel“ · Pos. 04 (Menge / Zutat) · br-02-halbvollkornbrot.md › variants[2].ingredients[3] | 390 g / Wasser | Entwurf |
| Stückliste „Hell mit Weizen + Dinkel“ · Pos. 05 (Menge / Zutat) · br-02-halbvollkornbrot.md › variants[2].ingredients[4] | 120 g / Starter | Entwurf |
| Stückliste „Hell mit Weizen + Dinkel“ · Pos. 06 (Menge / Zutat) · br-02-halbvollkornbrot.md › variants[2].ingredients[5] | 11 g / Salz | Entwurf |
| Stückliste „Hell mit Weizen“ · Pos. 01 (Menge / Zutat) · br-02-halbvollkornbrot.md › variants[3].ingredients[0] | 285 g / Weizenmehl T65/T55/550 S-Fit | Entwurf |
| Stückliste „Hell mit Weizen“ · Pos. 02 (Menge / Zutat) · br-02-halbvollkornbrot.md › variants[3].ingredients[1] | 290 g / Weizenvollkornmehl | Entwurf |
| Stückliste „Hell mit Weizen“ · Pos. 03 (Menge / Zutat) · br-02-halbvollkornbrot.md › variants[3].ingredients[2] | 395 g / Wasser | Entwurf |
| Stückliste „Hell mit Weizen“ · Pos. 04 (Menge / Zutat) · br-02-halbvollkornbrot.md › variants[3].ingredients[3] | 120 g / Starter | Entwurf |
| Stückliste „Hell mit Weizen“ · Pos. 05 (Menge / Zutat) · br-02-halbvollkornbrot.md › variants[3].ingredients[4] | 11 g / Salz | Entwurf |
| Stückliste · Fußzeile (Gärkorb/Form) · br-02-halbvollkornbrot.md › loaf.basket | gärkorb rund ø 22 cm | Entwurf |
| Schriftfeld · plan, nur Desktop („Über Nacht“) · br-02-halbvollkornbrot.md › plans.nacht.label | Über Nacht | fertig |
| Schriftfeld · dauer, nur Desktop („Über Nacht“) · br-02-halbvollkornbrot.md › plans.nacht.duration | ca. 23 h | Entwurf |
| Schriftfeld · plan, nur Desktop („An einem Tag“) · br-02-halbvollkornbrot.md › plans.tag.label | An einem Tag | fertig |
| Schriftfeld · dauer, nur Desktop („An einem Tag“) · br-02-halbvollkornbrot.md › plans.tag.duration | ca. 10 h | Entwurf |
| Schriftfeld · stand (Datum der letzten Änderung, automatisch aus Git) · recipeStand.ts | 12/2026 | fertig |
| Krume · „Dunkel mit Weizen + Dinkel“ · Foto, vorgelesen · rezepte/[slug].astro | Anschnitt von Halbvollkornbrot | fertig |
| Krume · „Dunkel mit Weizen“ · Foto fehlt noch (Platzhalter) · PhotoPlaceholder.astro | foto folgt | fertig |
| Krume · „Hell mit Weizen + Dinkel“ · Foto fehlt noch (Platzhalter) · PhotoPlaceholder.astro | foto folgt | fertig |
| Krume · „Hell mit Weizen“ · Foto fehlt noch (Platzhalter) · PhotoPlaceholder.astro | foto folgt | fertig |
| Krume · „Dunkel mit Weizen + Dinkel“ · Bildunterschrift rechts · rezepte/[slug].astro | krume vom halbvollkornbrot, dunkel mit weizen + dinkel | fertig |
| Krume · „Dunkel mit Weizen“ · Bildunterschrift rechts · rezepte/[slug].astro | krume vom halbvollkornbrot, dunkel mit weizen | fertig |
| Krume · „Hell mit Weizen + Dinkel“ · Bildunterschrift rechts · rezepte/[slug].astro | krume vom halbvollkornbrot, hell mit weizen + dinkel | fertig |
| Krume · „Hell mit Weizen“ · Bildunterschrift rechts · rezepte/[slug].astro | krume vom halbvollkornbrot, hell mit weizen | fertig |
| Arbeitsplan „Über Nacht“ · Phase ab 010 · br-02-halbvollkornbrot.md › plans.nacht.steps[0].phase | Vorabend | Entwurf |
| Arbeitsplan „Über Nacht“ · 010 · Arbeitsgang · br-02-halbvollkornbrot.md › plans.nacht.steps[0].text | Starter aus dem Kühlschrank nehmen und füttern. | Entwurf |
| Arbeitsplan „Über Nacht“ · 010 · Dauer · br-02-halbvollkornbrot.md › plans.nacht.steps[0].duration | 5 min | Entwurf |
| Arbeitsplan „Über Nacht“ · Phase ab 020 · br-02-halbvollkornbrot.md › plans.nacht.steps[1].phase | Morgens | Entwurf |
| Arbeitsplan „Über Nacht“ · 020 · Arbeitsgang · br-02-halbvollkornbrot.md › plans.nacht.steps[1].text | Starter füttern, etwas mehr ansetzen als das Rezept braucht (so bleibt genug für einen frischen Starter übrig), warten, bis er verdoppelt ist. | Entwurf |
| Arbeitsplan „Über Nacht“ · 020 · Dauer · br-02-halbvollkornbrot.md › plans.nacht.steps[1].duration | 3–6 h | Entwurf |
| Arbeitsplan „Über Nacht“ · 020 · Randnotiz · br-02-halbvollkornbrot.md › plans.nacht.steps[1].note | ich setze immer deutlich mehr an. wenn ich 120 g brauche, mache ich etwa 200 g. im glas bleibt immer was hängen, und so reicht es noch für den nächsten starter. | Entwurf |
| Arbeitsplan „Über Nacht“ · Phase ab 030 · br-02-halbvollkornbrot.md › plans.nacht.steps[2].phase | Mittags | Entwurf |
| Arbeitsplan „Über Nacht“ · 030 · Arbeitsgang · br-02-halbvollkornbrot.md › plans.nacht.steps[2].text | Mehl und Wasser mischen und ruhen lassen (Autolyse). Starter und Salz kommen noch nicht dazu. | Entwurf |
| Arbeitsplan „Über Nacht“ · 030 · Dauer · br-02-halbvollkornbrot.md › plans.nacht.steps[2].duration | 45 min | Entwurf |
| Arbeitsplan „Über Nacht“ · 030 · Randnotiz · br-02-halbvollkornbrot.md › plans.nacht.steps[2].note | autolyse lasse ich meistens weg. der starter kommt bei mir direkt mit rein. | Entwurf |
| Arbeitsplan „Über Nacht“ · 040 · Arbeitsgang · br-02-halbvollkornbrot.md › plans.nacht.steps[3].text | Starter einarbeiten. | Entwurf |
| Arbeitsplan „Über Nacht“ · 050 · Arbeitsgang · br-02-halbvollkornbrot.md › plans.nacht.steps[4].text | Salz einarbeiten. | Entwurf |
| Arbeitsplan „Über Nacht“ · 050 · Randnotiz · br-02-halbvollkornbrot.md › plans.nacht.steps[4].note | das salz gebe ich meistens direkt vor dem ersten falten dazu. das verteilt sich dann schon. | Entwurf |
| Arbeitsplan „Über Nacht“ · Phase ab 060 · br-02-halbvollkornbrot.md › plans.nacht.steps[5].phase | Nachmittags | Entwurf |
| Arbeitsplan „Über Nacht“ · 060 · Arbeitsgang · br-02-halbvollkornbrot.md › plans.nacht.steps[5].text | Stockgare mit 3 sanften Runden Dehnen und Falten im Abstand von 30 min, pro Runde 4 Züge. Dann weiter gehen lassen bis etwa +30–40 % Volumen. Die Zeit zählt ab dem Starter. | Entwurf |
| Arbeitsplan „Über Nacht“ · 060 · Dauer · br-02-halbvollkornbrot.md › plans.nacht.steps[5].duration | 4–5 h | Entwurf |
| Arbeitsplan „Über Nacht“ · 060 · Randnotiz · br-02-halbvollkornbrot.md › plans.nacht.steps[5].note | meistens ist die erste runde nur dehnen, danach mache ich coil folds, je nachdem wie weit der teig schon ist. | Entwurf |
| Arbeitsplan „Über Nacht“ · 060 · zweite Randnotiz (nur bei standard, mild-weizen-dinkel) · br-02-halbvollkornbrot.md › plans.nacht.steps[5].extraNote | dinkel reißt schneller, beim dehnen und falten vorsichtiger sein. | Entwurf |
| Arbeitsplan „Über Nacht“ · Phase ab 070 · br-02-halbvollkornbrot.md › plans.nacht.steps[6].phase | Abends | Entwurf |
| Arbeitsplan „Über Nacht“ · 070 · Arbeitsgang · br-02-halbvollkornbrot.md › plans.nacht.steps[6].text | Vorformen und 20 min offen ruhen lassen. Dann falten, aufrollen und mit der Naht nach unten auf der unbemehlten Fläche zu dir ziehen, bis die Oberfläche straff ist. Mit der Naht nach oben in den bemehlten Gärkorb legen. Dann den Teig im Wechsel von links und von rechts über die Naht ziehen. | Entwurf |
| Arbeitsplan „Über Nacht“ · 070 · Dauer · br-02-halbvollkornbrot.md › plans.nacht.steps[6].duration | 40 min | Entwurf |
| Arbeitsplan „Über Nacht“ · 070 · Randnotiz · br-02-halbvollkornbrot.md › plans.nacht.steps[6].note | gärkorb großzügig bemehlen | Entwurf |
| Arbeitsplan „Über Nacht“ · 080 · Arbeitsgang · br-02-halbvollkornbrot.md › plans.nacht.steps[7].text | Abgedeckt in den Kühlschrank. | Entwurf |
| Arbeitsplan „Über Nacht“ · 080 · Dauer · br-02-halbvollkornbrot.md › plans.nacht.steps[7].duration | 12–14 h | Entwurf |
| Arbeitsplan „Über Nacht“ · Phase ab 090 · br-02-halbvollkornbrot.md › plans.nacht.steps[8].phase | Tag 2 | Entwurf |
| Arbeitsplan „Über Nacht“ · 090 · Arbeitsgang (Backschritt, bekommt bei anderer Menge den Zusatz aus „Überall“) · br-02-halbvollkornbrot.md › plans.nacht.steps[8].text | Topf 45 min bei 250 °C vorheizen und dann bemehlen. Den Teig direkt aus dem Kühlschrank leicht bemehlen, aus dem Gärkorb in den heißen Topf stürzen und oben etwa 1 cm tief schräg einschneiden. 20 min mit Deckel bei 250 °C, dann 25–30 min ohne Deckel bei 220 °C. | Entwurf |
| Arbeitsplan „Über Nacht“ · 090 · Dauer · br-02-halbvollkornbrot.md › plans.nacht.steps[8].duration | 1,5 h | Entwurf |
| Arbeitsplan „Über Nacht“ · 100 · Arbeitsgang · br-02-halbvollkornbrot.md › plans.nacht.steps[9].text | Auf dem Gitter auskühlen lassen. | Entwurf |
| Arbeitsplan „Über Nacht“ · 100 · Dauer · br-02-halbvollkornbrot.md › plans.nacht.steps[9].duration | mind. 2 h | Entwurf |
| Arbeitsplan „An einem Tag“ · Phase ab 010 · br-02-halbvollkornbrot.md › plans.tag.steps[0].phase | Vorabend | Entwurf |
| Arbeitsplan „An einem Tag“ · 010 · Arbeitsgang · br-02-halbvollkornbrot.md › plans.tag.steps[0].text | Starter aus dem Kühlschrank nehmen und füttern. | Entwurf |
| Arbeitsplan „An einem Tag“ · 010 · Dauer · br-02-halbvollkornbrot.md › plans.tag.steps[0].duration | 5 min | Entwurf |
| Arbeitsplan „An einem Tag“ · Phase ab 020 · br-02-halbvollkornbrot.md › plans.tag.steps[1].phase | Morgens | Entwurf |
| Arbeitsplan „An einem Tag“ · 020 · Arbeitsgang · br-02-halbvollkornbrot.md › plans.tag.steps[1].text | Starter füttern, etwas mehr ansetzen als das Rezept braucht (so bleibt genug für einen frischen Starter übrig), warten, bis er verdoppelt ist. | Entwurf |
| Arbeitsplan „An einem Tag“ · 020 · Dauer · br-02-halbvollkornbrot.md › plans.tag.steps[1].duration | 3–6 h | Entwurf |
| Arbeitsplan „An einem Tag“ · 020 · Randnotiz · br-02-halbvollkornbrot.md › plans.tag.steps[1].note | ich setze immer deutlich mehr an. wenn ich 120 g brauche, mache ich etwa 200 g. im glas bleibt immer was hängen, und so reicht es noch für den nächsten starter. | Entwurf |
| Arbeitsplan „An einem Tag“ · Phase ab 030 · br-02-halbvollkornbrot.md › plans.tag.steps[2].phase | Mittags | Entwurf |
| Arbeitsplan „An einem Tag“ · 030 · Arbeitsgang · br-02-halbvollkornbrot.md › plans.tag.steps[2].text | Mehl und Wasser mischen und ruhen lassen (Autolyse). Starter und Salz kommen noch nicht dazu. | Entwurf |
| Arbeitsplan „An einem Tag“ · 030 · Dauer · br-02-halbvollkornbrot.md › plans.tag.steps[2].duration | 45 min | Entwurf |
| Arbeitsplan „An einem Tag“ · 030 · Randnotiz · br-02-halbvollkornbrot.md › plans.tag.steps[2].note | autolyse lasse ich meistens weg. der starter kommt bei mir direkt mit rein. | Entwurf |
| Arbeitsplan „An einem Tag“ · 040 · Arbeitsgang · br-02-halbvollkornbrot.md › plans.tag.steps[3].text | Starter einarbeiten. | Entwurf |
| Arbeitsplan „An einem Tag“ · 050 · Arbeitsgang · br-02-halbvollkornbrot.md › plans.tag.steps[4].text | Salz einarbeiten. | Entwurf |
| Arbeitsplan „An einem Tag“ · 050 · Randnotiz · br-02-halbvollkornbrot.md › plans.tag.steps[4].note | das salz gebe ich meistens direkt vor dem ersten falten dazu. das verteilt sich dann schon. | Entwurf |
| Arbeitsplan „An einem Tag“ · Phase ab 060 · br-02-halbvollkornbrot.md › plans.tag.steps[5].phase | Nachmittags | Entwurf |
| Arbeitsplan „An einem Tag“ · 060 · Arbeitsgang · br-02-halbvollkornbrot.md › plans.tag.steps[5].text | Stockgare mit 3 sanften Runden Dehnen und Falten im Abstand von 30 min, pro Runde 4 Züge. Dann weiter gehen lassen bis etwa +30–40 % Volumen. Die Zeit zählt ab dem Starter. | Entwurf |
| Arbeitsplan „An einem Tag“ · 060 · Dauer · br-02-halbvollkornbrot.md › plans.tag.steps[5].duration | 4–5 h | Entwurf |
| Arbeitsplan „An einem Tag“ · 060 · Randnotiz · br-02-halbvollkornbrot.md › plans.tag.steps[5].note | meistens ist die erste runde nur dehnen, danach mache ich coil folds, je nachdem wie weit der teig schon ist. | Entwurf |
| Arbeitsplan „An einem Tag“ · 060 · zweite Randnotiz (nur bei standard, mild-weizen-dinkel) · br-02-halbvollkornbrot.md › plans.tag.steps[5].extraNote | dinkel reißt schneller, beim dehnen und falten vorsichtiger sein. | Entwurf |
| Arbeitsplan „An einem Tag“ · Phase ab 070 · br-02-halbvollkornbrot.md › plans.tag.steps[6].phase | Abends | Entwurf |
| Arbeitsplan „An einem Tag“ · 070 · Arbeitsgang · br-02-halbvollkornbrot.md › plans.tag.steps[6].text | Vorformen und 20 min offen ruhen lassen. Dann falten, aufrollen und mit der Naht nach unten auf der unbemehlten Fläche zu dir ziehen, bis die Oberfläche straff ist. Mit der Naht nach oben in den bemehlten Gärkorb legen. Dann den Teig im Wechsel von links und von rechts über die Naht ziehen. | Entwurf |
| Arbeitsplan „An einem Tag“ · 070 · Dauer · br-02-halbvollkornbrot.md › plans.tag.steps[6].duration | 40 min | Entwurf |
| Arbeitsplan „An einem Tag“ · 070 · Randnotiz · br-02-halbvollkornbrot.md › plans.tag.steps[6].note | gärkorb großzügig bemehlen | Entwurf |
| Arbeitsplan „An einem Tag“ · 080 · Arbeitsgang · br-02-halbvollkornbrot.md › plans.tag.steps[7].text | Stückgare im Gärkorb bei Raumtemperatur, bis eine Delle bei der Fingerprobe langsam zurückfedert. Ab 1 h prüfen, Vollkorn gärt schneller. | Entwurf |
| Arbeitsplan „An einem Tag“ · 080 · Dauer · br-02-halbvollkornbrot.md › plans.tag.steps[7].duration | 1–2 h | Entwurf |
| Arbeitsplan „An einem Tag“ · 090 · Arbeitsgang · br-02-halbvollkornbrot.md › plans.tag.steps[8].text | Topf bei 250 °C vorheizen (Start noch während der Stückgare). | Entwurf |
| Arbeitsplan „An einem Tag“ · 090 · Dauer · br-02-halbvollkornbrot.md › plans.tag.steps[8].duration | 45 min | Entwurf |
| Arbeitsplan „An einem Tag“ · 100 · Arbeitsgang (Backschritt, bekommt bei anderer Menge den Zusatz aus „Überall“) · br-02-halbvollkornbrot.md › plans.tag.steps[9].text | Den heißen Topf bemehlen. Den Teig leicht bemehlen, aus dem Gärkorb in den Topf stürzen und oben etwa 1 cm tief schräg einschneiden. 20 min mit Deckel bei 250 °C, dann 25–30 min ohne Deckel bei 220 °C. | Entwurf |
| Arbeitsplan „An einem Tag“ · 100 · Dauer · br-02-halbvollkornbrot.md › plans.tag.steps[9].duration | 45–50 min | Entwurf |
| Arbeitsplan „An einem Tag“ · 110 · Arbeitsgang · br-02-halbvollkornbrot.md › plans.tag.steps[10].text | Auf dem Gitter auskühlen lassen. | Entwurf |
| Arbeitsplan „An einem Tag“ · 110 · Dauer · br-02-halbvollkornbrot.md › plans.tag.steps[10].duration | mind. 2 h | Entwurf |
| Zeitplan „Über Nacht“ · Tagesnamen unter der Leiste (aus dem Start vorabend 21:00) · br-02-halbvollkornbrot.md › plans.nacht.schedule.start | vorabend / tag 1 / tag 2 | fertig |
| Zeitplan „Über Nacht“ · Abschnitt 1 (Name / Dauer) · br-02-halbvollkornbrot.md › plans.nacht.schedule.segments[0] | starter / über nacht | Entwurf |
| Zeitplan „Über Nacht“ · Abschnitt 2 (Name / Dauer) · br-02-halbvollkornbrot.md › plans.nacht.schedule.segments[1] | starter / 3–6 h | Entwurf |
| Zeitplan „Über Nacht“ · Abschnitt 3 (Name / Dauer) · br-02-halbvollkornbrot.md › plans.nacht.schedule.segments[2] | autolyse / 45 min | Entwurf |
| Zeitplan „Über Nacht“ · Abschnitt 4 (Name / Dauer) · br-02-halbvollkornbrot.md › plans.nacht.schedule.segments[3] | stockgare / 4–5 h | Entwurf |
| Zeitplan „Über Nacht“ · Abschnitt 5 (Name / Dauer) · br-02-halbvollkornbrot.md › plans.nacht.schedule.segments[4] | formen / 40 min | Entwurf |
| Zeitplan „Über Nacht“ · Abschnitt 6 (Name / Dauer) · br-02-halbvollkornbrot.md › plans.nacht.schedule.segments[5] | kühlschrank / 12–14 h | Entwurf |
| Zeitplan „Über Nacht“ · Abschnitt 7 (Name / Dauer) · br-02-halbvollkornbrot.md › plans.nacht.schedule.segments[6] | ofen / 45–50 min | Entwurf |
| Zeitplan „Über Nacht“ · Abschnitt 8 (Name / Dauer) · br-02-halbvollkornbrot.md › plans.nacht.schedule.segments[7] | auskühlen / 2 h | Entwurf |
| Zeitplan „Über Nacht“ · Handgriff 1 · br-02-halbvollkornbrot.md › plans.nacht.schedule.notes[0] | starter raus, füttern | Entwurf |
| Zeitplan „Über Nacht“ · Handgriff 2 · br-02-halbvollkornbrot.md › plans.nacht.schedule.notes[1] | nochmal füttern | Entwurf |
| Zeitplan „Über Nacht“ · Handgriff 3 · br-02-halbvollkornbrot.md › plans.nacht.schedule.notes[2] | mehl + wasser mischen | Entwurf |
| Zeitplan „Über Nacht“ · Handgriff 4 · br-02-halbvollkornbrot.md › plans.nacht.schedule.notes[3] | starter + salz rein | Entwurf |
| Zeitplan „Über Nacht“ · Handgriff 5 · br-02-halbvollkornbrot.md › plans.nacht.schedule.notes[4] | sanft falten | Entwurf |
| Zeitplan „Über Nacht“ · Handgriff 6 · br-02-halbvollkornbrot.md › plans.nacht.schedule.notes[5] | formen | Entwurf |
| Zeitplan „Über Nacht“ · Handgriff 7 · br-02-halbvollkornbrot.md › plans.nacht.schedule.notes[6] | ofen vorheizen | Entwurf |
| Zeitplan „Über Nacht“ · Handgriff 8 · br-02-halbvollkornbrot.md › plans.nacht.schedule.notes[7] | einschneiden, ab in den ofen | Entwurf |
| Zeitplan „An einem Tag“ · Tagesnamen unter der Leiste (aus dem Start vorabend 21:00) · br-02-halbvollkornbrot.md › plans.tag.schedule.start | vorabend / tag 1 | fertig |
| Zeitplan „An einem Tag“ · Abschnitt 1 (Name / Dauer) · br-02-halbvollkornbrot.md › plans.tag.schedule.segments[0] | starter / über nacht | Entwurf |
| Zeitplan „An einem Tag“ · Abschnitt 2 (Name / Dauer) · br-02-halbvollkornbrot.md › plans.tag.schedule.segments[1] | starter / 3–6 h | Entwurf |
| Zeitplan „An einem Tag“ · Abschnitt 3 (Name / Dauer) · br-02-halbvollkornbrot.md › plans.tag.schedule.segments[2] | autolyse / 45 min | Entwurf |
| Zeitplan „An einem Tag“ · Abschnitt 4 (Name / Dauer) · br-02-halbvollkornbrot.md › plans.tag.schedule.segments[3] | stockgare / 4–5 h | Entwurf |
| Zeitplan „An einem Tag“ · Abschnitt 5 (Name / Dauer) · br-02-halbvollkornbrot.md › plans.tag.schedule.segments[4] | formen / 40 min | Entwurf |
| Zeitplan „An einem Tag“ · Abschnitt 6 (Name / Dauer) · br-02-halbvollkornbrot.md › plans.tag.schedule.segments[5] | stückgare / 1–2 h | Entwurf |
| Zeitplan „An einem Tag“ · Abschnitt 7 (Name / Dauer) · br-02-halbvollkornbrot.md › plans.tag.schedule.segments[6] | ofen / 45–50 min | Entwurf |
| Zeitplan „An einem Tag“ · Abschnitt 8 (Name / Dauer) · br-02-halbvollkornbrot.md › plans.tag.schedule.segments[7] | auskühlen / 2 h | Entwurf |
| Zeitplan „An einem Tag“ · Handgriff 1 · br-02-halbvollkornbrot.md › plans.tag.schedule.notes[0] | starter raus, füttern | Entwurf |
| Zeitplan „An einem Tag“ · Handgriff 2 · br-02-halbvollkornbrot.md › plans.tag.schedule.notes[1] | nochmal füttern | Entwurf |
| Zeitplan „An einem Tag“ · Handgriff 3 · br-02-halbvollkornbrot.md › plans.tag.schedule.notes[2] | mehl + wasser mischen | Entwurf |
| Zeitplan „An einem Tag“ · Handgriff 4 · br-02-halbvollkornbrot.md › plans.tag.schedule.notes[3] | starter + salz rein | Entwurf |
| Zeitplan „An einem Tag“ · Handgriff 5 · br-02-halbvollkornbrot.md › plans.tag.schedule.notes[4] | sanft falten | Entwurf |
| Zeitplan „An einem Tag“ · Handgriff 6 · br-02-halbvollkornbrot.md › plans.tag.schedule.notes[5] | formen | Entwurf |
| Zeitplan „An einem Tag“ · Handgriff 7 · br-02-halbvollkornbrot.md › plans.tag.schedule.notes[6] | ofen vorheizen | Entwurf |
| Zeitplan „An einem Tag“ · Handgriff 8 · br-02-halbvollkornbrot.md › plans.tag.schedule.notes[7] | einschneiden, ab in den ofen | Entwurf |
| PDF-Bereich · Vorschaubild, vorgelesen · rezepte/[slug].astro | Vorschau: erste Seite des Rezept-PDFs Halbvollkornbrot | fertig |
| Knopf zur FAQ der Startseite (Seitenleiste, mobil nach dem Arbeitsplan) · LessonsLink.astro | ? / Noch Fragen? → | fertig |

## BR-03 Weizenroggenbrot

Seite /rezepte/br-03-weizenroggenbrot/. Quelle: br-03-weizenroggenbrot.md.

138 Texte: 22 fertig, 116 Entwurf, 0 TODO(valentin).

| Ort/Feld | Aktueller Text | Status |
| --- | --- | --- |
| Browser-Tab und Link-Vorschau · Titel · BaseLayout.astro | Weizenroggenbrot · pH4 | fertig |
| Suchmaschinen und Link-Vorschau · Beschreibung · br-03-weizenroggenbrot.md › subtitle | Knapp 20 % Roggen. Etwas säuerlicher, kräftiger und bleibt länger frisch. | Entwurf |
| Link-Vorschau-Bild · Code / Titel / Zeile · og/[slug].astro | BR-03 / Weizenroggenbrot / BR-03 · über nacht · ca. 23 h | fertig |
| Hero · Code · br-03-weizenroggenbrot.md › code | BR-03 | fertig |
| Hero · Titel (auch Navigation, Rezeptliste, Schriftfeld) · br-03-weizenroggenbrot.md › title | Weizenroggenbrot | fertig |
| Hero · Untertitel · br-03-weizenroggenbrot.md › subtitle | Knapp 20 % Roggen. Etwas säuerlicher, kräftiger und bleibt länger frisch. | Entwurf |
| Hero · Zeile unter dem Untertitel, Plan „Über Nacht“ · br-03-weizenroggenbrot.md › plans.nacht.duration | ca. 23 h | Entwurf |
| Hero · Zeile unter dem Untertitel, Plan „An einem Tag“ · br-03-weizenroggenbrot.md › plans.tag.duration | ca. 10 h | Entwurf |
| Hero · Foto, vorgelesen · rezepte/[slug].astro | Weizenroggenbrot, Mischbrot | fertig |
| Hero · „Bauernbrot“ · Foto fehlt noch (Platzhalter) · PhotoPlaceholder.astro | foto folgt | fertig |
| Hero · Maßlinie · br-03-weizenroggenbrot.md › loaf.lengthCm, loaf.widthCm | ca. 25 × 20 cm, höhe ca. 10 cm | Entwurf |
| Hero · Maßlinie, vorgelesen · rezepte/[slug].astro | Laib etwa 25 cm lang, 20 cm breit und etwa 10 cm hoch | Entwurf |
| Umschalter mehl · Option 1 (Name / Mehle, Name ist Arbeitstitel) · br-03-weizenroggenbrot.md › variants[0].label, flours | Mischbrot / T65/T55/550 S-Fit + Roggenvollkorn | Entwurf |
| Umschalter mehl · Option 2 (Name / Mehle, Name ist Arbeitstitel) · br-03-weizenroggenbrot.md › variants[1].label, flours | Bauernbrot / 1050 + Roggenvollkorn | Entwurf |
| Mehl-Variante „Mischbrot“ · Hinweis unter dem Umschalter · br-03-weizenroggenbrot.md › variants[0].note | Der Roggen bringt eine feine Säure und hält das Brot länger frisch. | Entwurf |
| Mehl-Variante „Bauernbrot“ · Hinweis unter dem Umschalter · br-03-weizenroggenbrot.md › variants[1].note | Das 1050 bindet mehr Wasser, deshalb kommt hier etwas mehr rein. | Entwurf |
| Umschalter plan · Option 1 · br-03-weizenroggenbrot.md › plans.nacht.label | Über Nacht | fertig |
| Umschalter plan · Notiz bei Hover/Antippen (empfohlen: erste Zeile „meine empfehlung“, PlanToggle.astro) · br-03-weizenroggenbrot.md › plans.nacht.choiceNote | meine empfehlung / für mehr aroma und bessere verträglichkeit | fertig |
| Umschalter plan · Option 2 · br-03-weizenroggenbrot.md › plans.tag.label | An einem Tag | fertig |
| Umschalter plan · Notiz bei Hover/Antippen · br-03-weizenroggenbrot.md › plans.tag.choiceNote | wenn's mal schnell gehen muss | fertig |
| Stückliste · Kopf rechts (Ertrag) · br-03-weizenroggenbrot.md › loaf.yieldLabel | 1 laib | fertig |
| Stückliste „Mischbrot“ · Pos. 01 (Menge / Zutat) · br-03-weizenroggenbrot.md › variants[0].ingredients[0] | 460 g / Weizenmehl T65/T55/550 S-Fit | Entwurf |
| Stückliste „Mischbrot“ · Pos. 02 (Menge / Zutat) · br-03-weizenroggenbrot.md › variants[0].ingredients[1] | 115 g / Roggenvollkornmehl | Entwurf |
| Stückliste „Mischbrot“ · Pos. 03 (Menge / Zutat) · br-03-weizenroggenbrot.md › variants[0].ingredients[2] | 390 g / Wasser | Entwurf |
| Stückliste „Mischbrot“ · Pos. 04 (Menge / Zutat) · br-03-weizenroggenbrot.md › variants[0].ingredients[3] | 120 g / Starter | Entwurf |
| Stückliste „Mischbrot“ · Pos. 05 (Menge / Zutat) · br-03-weizenroggenbrot.md › variants[0].ingredients[4] | 11 g / Salz | Entwurf |
| Stückliste „Bauernbrot“ · Pos. 01 (Menge / Zutat) · br-03-weizenroggenbrot.md › variants[1].ingredients[0] | 460 g / Weizenmehl Type 1050 | Entwurf |
| Stückliste „Bauernbrot“ · Pos. 02 (Menge / Zutat) · br-03-weizenroggenbrot.md › variants[1].ingredients[1] | 115 g / Roggenvollkornmehl | Entwurf |
| Stückliste „Bauernbrot“ · Pos. 03 (Menge / Zutat) · br-03-weizenroggenbrot.md › variants[1].ingredients[2] | 400 g / Wasser | Entwurf |
| Stückliste „Bauernbrot“ · Pos. 04 (Menge / Zutat) · br-03-weizenroggenbrot.md › variants[1].ingredients[3] | 120 g / Starter | Entwurf |
| Stückliste „Bauernbrot“ · Pos. 05 (Menge / Zutat) · br-03-weizenroggenbrot.md › variants[1].ingredients[4] | 11 g / Salz | Entwurf |
| Stückliste · Fußzeile (Gärkorb/Form) · br-03-weizenroggenbrot.md › loaf.basket | gärkorb rund ø 22 cm | Entwurf |
| Schriftfeld · plan, nur Desktop („Über Nacht“) · br-03-weizenroggenbrot.md › plans.nacht.label | Über Nacht | fertig |
| Schriftfeld · dauer, nur Desktop („Über Nacht“) · br-03-weizenroggenbrot.md › plans.nacht.duration | ca. 23 h | Entwurf |
| Schriftfeld · plan, nur Desktop („An einem Tag“) · br-03-weizenroggenbrot.md › plans.tag.label | An einem Tag | fertig |
| Schriftfeld · dauer, nur Desktop („An einem Tag“) · br-03-weizenroggenbrot.md › plans.tag.duration | ca. 10 h | Entwurf |
| Schriftfeld · stand (Datum der letzten Änderung, automatisch aus Git) · recipeStand.ts | 12/2026 | fertig |
| Krume · „Mischbrot“ · Foto, vorgelesen · rezepte/[slug].astro | Anschnitt von Weizenroggenbrot | fertig |
| Krume · „Bauernbrot“ · Foto fehlt noch (Platzhalter) · PhotoPlaceholder.astro | foto folgt | fertig |
| Krume · „Mischbrot“ · Bildunterschrift rechts · rezepte/[slug].astro | krume vom mischbrot | fertig |
| Krume · „Bauernbrot“ · Bildunterschrift rechts · rezepte/[slug].astro | krume vom bauernbrot | fertig |
| Arbeitsplan „Über Nacht“ · Phase ab 010 · br-03-weizenroggenbrot.md › plans.nacht.steps[0].phase | Vorabend | Entwurf |
| Arbeitsplan „Über Nacht“ · 010 · Arbeitsgang · br-03-weizenroggenbrot.md › plans.nacht.steps[0].text | Starter aus dem Kühlschrank nehmen und füttern. | Entwurf |
| Arbeitsplan „Über Nacht“ · 010 · Dauer · br-03-weizenroggenbrot.md › plans.nacht.steps[0].duration | 5 min | Entwurf |
| Arbeitsplan „Über Nacht“ · Phase ab 020 · br-03-weizenroggenbrot.md › plans.nacht.steps[1].phase | Morgens | Entwurf |
| Arbeitsplan „Über Nacht“ · 020 · Arbeitsgang · br-03-weizenroggenbrot.md › plans.nacht.steps[1].text | Starter füttern, etwas mehr ansetzen als das Rezept braucht (so bleibt genug für einen frischen Starter übrig), warten, bis er verdoppelt ist. | Entwurf |
| Arbeitsplan „Über Nacht“ · 020 · Dauer · br-03-weizenroggenbrot.md › plans.nacht.steps[1].duration | 3–6 h | Entwurf |
| Arbeitsplan „Über Nacht“ · 020 · Randnotiz · br-03-weizenroggenbrot.md › plans.nacht.steps[1].note | ich setze immer deutlich mehr an. wenn ich 120 g brauche, mache ich etwa 200 g. im glas bleibt immer was hängen, und so reicht es noch für den nächsten starter. | Entwurf |
| Arbeitsplan „Über Nacht“ · Phase ab 030 · br-03-weizenroggenbrot.md › plans.nacht.steps[2].phase | Mittags | Entwurf |
| Arbeitsplan „Über Nacht“ · 030 · Arbeitsgang · br-03-weizenroggenbrot.md › plans.nacht.steps[2].text | Mehl und Wasser mischen und ruhen lassen (Autolyse). Starter und Salz kommen noch nicht dazu. | Entwurf |
| Arbeitsplan „Über Nacht“ · 030 · Dauer · br-03-weizenroggenbrot.md › plans.nacht.steps[2].duration | 45 min | Entwurf |
| Arbeitsplan „Über Nacht“ · 030 · Randnotiz · br-03-weizenroggenbrot.md › plans.nacht.steps[2].note | autolyse lasse ich meistens weg. der starter kommt bei mir direkt mit rein. | Entwurf |
| Arbeitsplan „Über Nacht“ · 040 · Arbeitsgang · br-03-weizenroggenbrot.md › plans.nacht.steps[3].text | Starter einarbeiten. | Entwurf |
| Arbeitsplan „Über Nacht“ · 050 · Arbeitsgang · br-03-weizenroggenbrot.md › plans.nacht.steps[4].text | Salz einarbeiten. | Entwurf |
| Arbeitsplan „Über Nacht“ · 050 · Randnotiz · br-03-weizenroggenbrot.md › plans.nacht.steps[4].note | das salz gebe ich meistens direkt vor dem ersten falten dazu. das verteilt sich dann schon. | Entwurf |
| Arbeitsplan „Über Nacht“ · Phase ab 060 · br-03-weizenroggenbrot.md › plans.nacht.steps[5].phase | Nachmittags | Entwurf |
| Arbeitsplan „Über Nacht“ · 060 · Arbeitsgang · br-03-weizenroggenbrot.md › plans.nacht.steps[5].text | Stockgare mit 3–4 sanften Runden Dehnen und Falten im Abstand von 30 min, pro Runde 4 Züge. Dann weiter gehen lassen bis etwa +40 % Volumen. Das geht etwas schneller als beim Weizenbrot. Der Teig riecht säuerlicher, das ist normal. Die Zeit zählt ab dem Starter. | Entwurf |
| Arbeitsplan „Über Nacht“ · 060 · Dauer · br-03-weizenroggenbrot.md › plans.nacht.steps[5].duration | 4,5–5 h | Entwurf |
| Arbeitsplan „Über Nacht“ · 060 · Randnotiz · br-03-weizenroggenbrot.md › plans.nacht.steps[5].note | mit nassen händen arbeiten, roggen macht den teig klebriger. | Entwurf |
| Arbeitsplan „Über Nacht“ · 060 · zweite Randnotiz · br-03-weizenroggenbrot.md › plans.nacht.steps[5].extraNote | meistens ist die erste runde nur dehnen, danach mache ich coil folds, je nachdem wie weit der teig schon ist. | Entwurf |
| Arbeitsplan „Über Nacht“ · Phase ab 070 · br-03-weizenroggenbrot.md › plans.nacht.steps[6].phase | Abends | Entwurf |
| Arbeitsplan „Über Nacht“ · 070 · Arbeitsgang · br-03-weizenroggenbrot.md › plans.nacht.steps[6].text | Vorformen und 20 min offen ruhen lassen. Dann falten, aufrollen und mit der Naht nach unten auf der unbemehlten Fläche zu dir ziehen, bis die Oberfläche straff ist. Mit der Naht nach oben in den bemehlten Gärkorb legen. Dann den Teig im Wechsel von links und von rechts über die Naht ziehen. | Entwurf |
| Arbeitsplan „Über Nacht“ · 070 · Dauer · br-03-weizenroggenbrot.md › plans.nacht.steps[6].duration | 40 min | Entwurf |
| Arbeitsplan „Über Nacht“ · 070 · Randnotiz · br-03-weizenroggenbrot.md › plans.nacht.steps[6].note | gärkorb großzügig bemehlen | Entwurf |
| Arbeitsplan „Über Nacht“ · 080 · Arbeitsgang · br-03-weizenroggenbrot.md › plans.nacht.steps[7].text | Abgedeckt in den Kühlschrank. | Entwurf |
| Arbeitsplan „Über Nacht“ · 080 · Dauer · br-03-weizenroggenbrot.md › plans.nacht.steps[7].duration | 12–14 h | Entwurf |
| Arbeitsplan „Über Nacht“ · Phase ab 090 · br-03-weizenroggenbrot.md › plans.nacht.steps[8].phase | Tag 2 | Entwurf |
| Arbeitsplan „Über Nacht“ · 090 · Arbeitsgang (Backschritt, bekommt bei anderer Menge den Zusatz aus „Überall“) · br-03-weizenroggenbrot.md › plans.nacht.steps[8].text | Topf 45 min bei 250 °C vorheizen und dann bemehlen. Den Teig direkt aus dem Kühlschrank leicht bemehlen, aus dem Gärkorb in den heißen Topf stürzen und oben etwa 1 cm tief schräg einschneiden. 15–20 min mit Deckel bei 250 °C, dann 25–30 min ohne Deckel bei 220 °C. | Entwurf |
| Arbeitsplan „Über Nacht“ · 090 · Dauer · br-03-weizenroggenbrot.md › plans.nacht.steps[8].duration | 1,5 h | Entwurf |
| Arbeitsplan „Über Nacht“ · 100 · Arbeitsgang · br-03-weizenroggenbrot.md › plans.nacht.steps[9].text | Auf dem Gitter auskühlen lassen. | Entwurf |
| Arbeitsplan „Über Nacht“ · 100 · Dauer · br-03-weizenroggenbrot.md › plans.nacht.steps[9].duration | mind. 2 h | Entwurf |
| Arbeitsplan „An einem Tag“ · Phase ab 010 · br-03-weizenroggenbrot.md › plans.tag.steps[0].phase | Vorabend | Entwurf |
| Arbeitsplan „An einem Tag“ · 010 · Arbeitsgang · br-03-weizenroggenbrot.md › plans.tag.steps[0].text | Starter aus dem Kühlschrank nehmen und füttern. | Entwurf |
| Arbeitsplan „An einem Tag“ · 010 · Dauer · br-03-weizenroggenbrot.md › plans.tag.steps[0].duration | 5 min | Entwurf |
| Arbeitsplan „An einem Tag“ · Phase ab 020 · br-03-weizenroggenbrot.md › plans.tag.steps[1].phase | Morgens | Entwurf |
| Arbeitsplan „An einem Tag“ · 020 · Arbeitsgang · br-03-weizenroggenbrot.md › plans.tag.steps[1].text | Starter füttern, etwas mehr ansetzen als das Rezept braucht (so bleibt genug für einen frischen Starter übrig), warten, bis er verdoppelt ist. | Entwurf |
| Arbeitsplan „An einem Tag“ · 020 · Dauer · br-03-weizenroggenbrot.md › plans.tag.steps[1].duration | 3–6 h | Entwurf |
| Arbeitsplan „An einem Tag“ · 020 · Randnotiz · br-03-weizenroggenbrot.md › plans.tag.steps[1].note | ich setze immer deutlich mehr an. wenn ich 120 g brauche, mache ich etwa 200 g. im glas bleibt immer was hängen, und so reicht es noch für den nächsten starter. | Entwurf |
| Arbeitsplan „An einem Tag“ · Phase ab 030 · br-03-weizenroggenbrot.md › plans.tag.steps[2].phase | Mittags | Entwurf |
| Arbeitsplan „An einem Tag“ · 030 · Arbeitsgang · br-03-weizenroggenbrot.md › plans.tag.steps[2].text | Mehl und Wasser mischen und ruhen lassen (Autolyse). Starter und Salz kommen noch nicht dazu. | Entwurf |
| Arbeitsplan „An einem Tag“ · 030 · Dauer · br-03-weizenroggenbrot.md › plans.tag.steps[2].duration | 45 min | Entwurf |
| Arbeitsplan „An einem Tag“ · 030 · Randnotiz · br-03-weizenroggenbrot.md › plans.tag.steps[2].note | autolyse lasse ich meistens weg. der starter kommt bei mir direkt mit rein. | Entwurf |
| Arbeitsplan „An einem Tag“ · 040 · Arbeitsgang · br-03-weizenroggenbrot.md › plans.tag.steps[3].text | Starter einarbeiten. | Entwurf |
| Arbeitsplan „An einem Tag“ · 050 · Arbeitsgang · br-03-weizenroggenbrot.md › plans.tag.steps[4].text | Salz einarbeiten. | Entwurf |
| Arbeitsplan „An einem Tag“ · 050 · Randnotiz · br-03-weizenroggenbrot.md › plans.tag.steps[4].note | das salz gebe ich meistens direkt vor dem ersten falten dazu. das verteilt sich dann schon. | Entwurf |
| Arbeitsplan „An einem Tag“ · Phase ab 060 · br-03-weizenroggenbrot.md › plans.tag.steps[5].phase | Nachmittags | Entwurf |
| Arbeitsplan „An einem Tag“ · 060 · Arbeitsgang · br-03-weizenroggenbrot.md › plans.tag.steps[5].text | Stockgare mit 3–4 sanften Runden Dehnen und Falten im Abstand von 30 min, pro Runde 4 Züge. Dann weiter gehen lassen bis etwa +40 % Volumen. Das geht etwas schneller als beim Weizenbrot. Der Teig riecht säuerlicher, das ist normal. Die Zeit zählt ab dem Starter. | Entwurf |
| Arbeitsplan „An einem Tag“ · 060 · Dauer · br-03-weizenroggenbrot.md › plans.tag.steps[5].duration | 4,5–5 h | Entwurf |
| Arbeitsplan „An einem Tag“ · 060 · Randnotiz · br-03-weizenroggenbrot.md › plans.tag.steps[5].note | mit nassen händen arbeiten, roggen macht den teig klebriger. | Entwurf |
| Arbeitsplan „An einem Tag“ · 060 · zweite Randnotiz · br-03-weizenroggenbrot.md › plans.tag.steps[5].extraNote | meistens ist die erste runde nur dehnen, danach mache ich coil folds, je nachdem wie weit der teig schon ist. | Entwurf |
| Arbeitsplan „An einem Tag“ · Phase ab 070 · br-03-weizenroggenbrot.md › plans.tag.steps[6].phase | Abends | Entwurf |
| Arbeitsplan „An einem Tag“ · 070 · Arbeitsgang · br-03-weizenroggenbrot.md › plans.tag.steps[6].text | Vorformen und 20 min offen ruhen lassen. Dann falten, aufrollen und mit der Naht nach unten auf der unbemehlten Fläche zu dir ziehen, bis die Oberfläche straff ist. Mit der Naht nach oben in den bemehlten Gärkorb legen. Dann den Teig im Wechsel von links und von rechts über die Naht ziehen. | Entwurf |
| Arbeitsplan „An einem Tag“ · 070 · Dauer · br-03-weizenroggenbrot.md › plans.tag.steps[6].duration | 40 min | Entwurf |
| Arbeitsplan „An einem Tag“ · 070 · Randnotiz · br-03-weizenroggenbrot.md › plans.tag.steps[6].note | gärkorb großzügig bemehlen | Entwurf |
| Arbeitsplan „An einem Tag“ · 080 · Arbeitsgang · br-03-weizenroggenbrot.md › plans.tag.steps[7].text | Stückgare im Gärkorb bei Raumtemperatur, bis eine Delle bei der Fingerprobe langsam zurückfedert. Ab 1 h prüfen, Vollkorn gärt schneller. | Entwurf |
| Arbeitsplan „An einem Tag“ · 080 · Dauer · br-03-weizenroggenbrot.md › plans.tag.steps[7].duration | 1–2 h | Entwurf |
| Arbeitsplan „An einem Tag“ · 090 · Arbeitsgang · br-03-weizenroggenbrot.md › plans.tag.steps[8].text | Topf bei 250 °C vorheizen (Start noch während der Stückgare). | Entwurf |
| Arbeitsplan „An einem Tag“ · 090 · Dauer · br-03-weizenroggenbrot.md › plans.tag.steps[8].duration | 45 min | Entwurf |
| Arbeitsplan „An einem Tag“ · 100 · Arbeitsgang (Backschritt, bekommt bei anderer Menge den Zusatz aus „Überall“) · br-03-weizenroggenbrot.md › plans.tag.steps[9].text | Den heißen Topf bemehlen. Den Teig leicht bemehlen, aus dem Gärkorb in den Topf stürzen und oben etwa 1 cm tief schräg einschneiden. 15–20 min mit Deckel bei 250 °C, dann 25–30 min ohne Deckel bei 220 °C. | Entwurf |
| Arbeitsplan „An einem Tag“ · 100 · Dauer · br-03-weizenroggenbrot.md › plans.tag.steps[9].duration | 40–50 min | Entwurf |
| Arbeitsplan „An einem Tag“ · 110 · Arbeitsgang · br-03-weizenroggenbrot.md › plans.tag.steps[10].text | Auf dem Gitter auskühlen lassen. | Entwurf |
| Arbeitsplan „An einem Tag“ · 110 · Dauer · br-03-weizenroggenbrot.md › plans.tag.steps[10].duration | mind. 2 h | Entwurf |
| Zeitplan „Über Nacht“ · Tagesnamen unter der Leiste (aus dem Start vorabend 21:00) · br-03-weizenroggenbrot.md › plans.nacht.schedule.start | vorabend / tag 1 / tag 2 | fertig |
| Zeitplan „Über Nacht“ · Abschnitt 1 (Name / Dauer) · br-03-weizenroggenbrot.md › plans.nacht.schedule.segments[0] | starter / über nacht | Entwurf |
| Zeitplan „Über Nacht“ · Abschnitt 2 (Name / Dauer) · br-03-weizenroggenbrot.md › plans.nacht.schedule.segments[1] | starter / 3–6 h | Entwurf |
| Zeitplan „Über Nacht“ · Abschnitt 3 (Name / Dauer) · br-03-weizenroggenbrot.md › plans.nacht.schedule.segments[2] | autolyse / 45 min | Entwurf |
| Zeitplan „Über Nacht“ · Abschnitt 4 (Name / Dauer) · br-03-weizenroggenbrot.md › plans.nacht.schedule.segments[3] | stockgare / 4,5–5 h | Entwurf |
| Zeitplan „Über Nacht“ · Abschnitt 5 (Name / Dauer) · br-03-weizenroggenbrot.md › plans.nacht.schedule.segments[4] | formen / 40 min | Entwurf |
| Zeitplan „Über Nacht“ · Abschnitt 6 (Name / Dauer) · br-03-weizenroggenbrot.md › plans.nacht.schedule.segments[5] | kühlschrank / 12–14 h | Entwurf |
| Zeitplan „Über Nacht“ · Abschnitt 7 (Name / Dauer) · br-03-weizenroggenbrot.md › plans.nacht.schedule.segments[6] | ofen / 40–50 min | Entwurf |
| Zeitplan „Über Nacht“ · Abschnitt 8 (Name / Dauer) · br-03-weizenroggenbrot.md › plans.nacht.schedule.segments[7] | auskühlen / 2 h | Entwurf |
| Zeitplan „Über Nacht“ · Handgriff 1 · br-03-weizenroggenbrot.md › plans.nacht.schedule.notes[0] | starter raus, füttern | Entwurf |
| Zeitplan „Über Nacht“ · Handgriff 2 · br-03-weizenroggenbrot.md › plans.nacht.schedule.notes[1] | nochmal füttern | Entwurf |
| Zeitplan „Über Nacht“ · Handgriff 3 · br-03-weizenroggenbrot.md › plans.nacht.schedule.notes[2] | mehl + wasser mischen | Entwurf |
| Zeitplan „Über Nacht“ · Handgriff 4 · br-03-weizenroggenbrot.md › plans.nacht.schedule.notes[3] | starter + salz rein | Entwurf |
| Zeitplan „Über Nacht“ · Handgriff 5 · br-03-weizenroggenbrot.md › plans.nacht.schedule.notes[4] | sanft falten | Entwurf |
| Zeitplan „Über Nacht“ · Handgriff 6 · br-03-weizenroggenbrot.md › plans.nacht.schedule.notes[5] | formen | Entwurf |
| Zeitplan „Über Nacht“ · Handgriff 7 · br-03-weizenroggenbrot.md › plans.nacht.schedule.notes[6] | ofen vorheizen | Entwurf |
| Zeitplan „Über Nacht“ · Handgriff 8 · br-03-weizenroggenbrot.md › plans.nacht.schedule.notes[7] | einschneiden, ab in den ofen | Entwurf |
| Zeitplan „An einem Tag“ · Tagesnamen unter der Leiste (aus dem Start vorabend 21:00) · br-03-weizenroggenbrot.md › plans.tag.schedule.start | vorabend / tag 1 | fertig |
| Zeitplan „An einem Tag“ · Abschnitt 1 (Name / Dauer) · br-03-weizenroggenbrot.md › plans.tag.schedule.segments[0] | starter / über nacht | Entwurf |
| Zeitplan „An einem Tag“ · Abschnitt 2 (Name / Dauer) · br-03-weizenroggenbrot.md › plans.tag.schedule.segments[1] | starter / 3–6 h | Entwurf |
| Zeitplan „An einem Tag“ · Abschnitt 3 (Name / Dauer) · br-03-weizenroggenbrot.md › plans.tag.schedule.segments[2] | autolyse / 45 min | Entwurf |
| Zeitplan „An einem Tag“ · Abschnitt 4 (Name / Dauer) · br-03-weizenroggenbrot.md › plans.tag.schedule.segments[3] | stockgare / 4,5–5 h | Entwurf |
| Zeitplan „An einem Tag“ · Abschnitt 5 (Name / Dauer) · br-03-weizenroggenbrot.md › plans.tag.schedule.segments[4] | formen / 40 min | Entwurf |
| Zeitplan „An einem Tag“ · Abschnitt 6 (Name / Dauer) · br-03-weizenroggenbrot.md › plans.tag.schedule.segments[5] | stückgare / 1–2 h | Entwurf |
| Zeitplan „An einem Tag“ · Abschnitt 7 (Name / Dauer) · br-03-weizenroggenbrot.md › plans.tag.schedule.segments[6] | ofen / 40–50 min | Entwurf |
| Zeitplan „An einem Tag“ · Abschnitt 8 (Name / Dauer) · br-03-weizenroggenbrot.md › plans.tag.schedule.segments[7] | auskühlen / 2 h | Entwurf |
| Zeitplan „An einem Tag“ · Handgriff 1 · br-03-weizenroggenbrot.md › plans.tag.schedule.notes[0] | starter raus, füttern | Entwurf |
| Zeitplan „An einem Tag“ · Handgriff 2 · br-03-weizenroggenbrot.md › plans.tag.schedule.notes[1] | nochmal füttern | Entwurf |
| Zeitplan „An einem Tag“ · Handgriff 3 · br-03-weizenroggenbrot.md › plans.tag.schedule.notes[2] | mehl + wasser mischen | Entwurf |
| Zeitplan „An einem Tag“ · Handgriff 4 · br-03-weizenroggenbrot.md › plans.tag.schedule.notes[3] | starter + salz rein | Entwurf |
| Zeitplan „An einem Tag“ · Handgriff 5 · br-03-weizenroggenbrot.md › plans.tag.schedule.notes[4] | sanft falten | Entwurf |
| Zeitplan „An einem Tag“ · Handgriff 6 · br-03-weizenroggenbrot.md › plans.tag.schedule.notes[5] | formen | Entwurf |
| Zeitplan „An einem Tag“ · Handgriff 7 · br-03-weizenroggenbrot.md › plans.tag.schedule.notes[6] | ofen vorheizen | Entwurf |
| Zeitplan „An einem Tag“ · Handgriff 8 · br-03-weizenroggenbrot.md › plans.tag.schedule.notes[7] | einschneiden, ab in den ofen | Entwurf |
| PDF-Bereich · Vorschaubild, vorgelesen · rezepte/[slug].astro | Vorschau: erste Seite des Rezept-PDFs Weizenroggenbrot | fertig |
| Knopf zur FAQ der Startseite (Seitenleiste, mobil nach dem Arbeitsplan) · LessonsLink.astro | ? / Noch Fragen? → | fertig |

## BR-04 Saatenbrot

Seite /rezepte/br-04-saatenbrot/. Quelle: br-04-saatenbrot.md.

139 Texte: 19 fertig, 120 Entwurf, 0 TODO(valentin).

| Ort/Feld | Aktueller Text | Status |
| --- | --- | --- |
| Browser-Tab und Link-Vorschau · Titel · BaseLayout.astro | Saatenbrot · pH4 | fertig |
| Suchmaschinen und Link-Vorschau · Beschreibung · br-04-saatenbrot.md › subtitle | Hanf und Leinsamen. Nussiges Aroma, saftige Krume und knusprige Leinsamen auf der Kruste. | Entwurf |
| Link-Vorschau-Bild · Code / Titel / Zeile · og/[slug].astro | BR-04 / Saatenbrot / BR-04 · über nacht · ca. 24 h | fertig |
| Hero · Code · br-04-saatenbrot.md › code | BR-04 | fertig |
| Hero · Titel (auch Navigation, Rezeptliste, Schriftfeld) · br-04-saatenbrot.md › title | Saatenbrot | fertig |
| Hero · Untertitel · br-04-saatenbrot.md › subtitle | Hanf und Leinsamen. Nussiges Aroma, saftige Krume und knusprige Leinsamen auf der Kruste. | Entwurf |
| Hero · Zeile unter dem Untertitel, Plan „Über Nacht“ · br-04-saatenbrot.md › plans.nacht.duration | ca. 24 h | Entwurf |
| Hero · Zeile unter dem Untertitel, Plan „An einem Tag“ · br-04-saatenbrot.md › plans.tag.duration | ca. 11 h | Entwurf |
| Hero · Foto fehlt noch (Platzhalter) · PhotoPlaceholder.astro | foto folgt | fertig |
| Hero · Maßlinie · br-04-saatenbrot.md › loaf.lengthCm, loaf.widthCm | ca. 25 × 20 cm, höhe ca. 10 cm | Entwurf |
| Hero · Maßlinie, vorgelesen · rezepte/[slug].astro | Laib etwa 25 cm lang, 20 cm breit und etwa 10 cm hoch | Entwurf |
| Mehl-Variante (nur vorgelesen, Tabellenbeschriftung „Zutaten …“) · br-04-saatenbrot.md › variants[0].label | Standard | Entwurf |
| Umschalter plan · Option 1 · br-04-saatenbrot.md › plans.nacht.label | Über Nacht | fertig |
| Umschalter plan · Notiz bei Hover/Antippen (empfohlen: erste Zeile „meine empfehlung“, PlanToggle.astro) · br-04-saatenbrot.md › plans.nacht.choiceNote | meine empfehlung / für mehr aroma und bessere verträglichkeit | fertig |
| Umschalter plan · Option 2 · br-04-saatenbrot.md › plans.tag.label | An einem Tag | fertig |
| Umschalter plan · Notiz bei Hover/Antippen · br-04-saatenbrot.md › plans.tag.choiceNote | wenn's mal schnell gehen muss | fertig |
| Stückliste · Kopf rechts (Ertrag) · br-04-saatenbrot.md › loaf.yieldLabel | 1 laib | fertig |
| Stückliste · Pos. 01 (Menge / Zutat) · br-04-saatenbrot.md › variants[0].ingredients[0] | 475 g / Weizenmehl T65/T55/550 S-Fit | Entwurf |
| Stückliste · Pos. 02 (Menge / Zutat) · br-04-saatenbrot.md › variants[0].ingredients[1] | 100 g / Weizenvollkornmehl | Entwurf |
| Stückliste · Pos. 03 (Menge / Zutat) · br-04-saatenbrot.md › variants[0].ingredients[2] | 385 g / Wasser | Entwurf |
| Stückliste · Pos. 04 (Menge / Zutat) · br-04-saatenbrot.md › variants[0].ingredients[3] | 120 g / Starter | Entwurf |
| Stückliste · Pos. 05 (Menge / Zutat) · br-04-saatenbrot.md › variants[0].ingredients[4] | 11 g / Salz | Entwurf |
| Stückliste · Pos. 06 (Menge / Zutat) · br-04-saatenbrot.md › variants[0].ingredients[5] | 30 g / Leinsamen (Quellstück) | Entwurf |
| Stückliste · Pos. 07 (Menge / Zutat) · br-04-saatenbrot.md › variants[0].ingredients[6] | 60 g / Wasser, kochend (Quellstück) | Entwurf |
| Stückliste · Pos. 08 (Menge / Zutat) · br-04-saatenbrot.md › variants[0].ingredients[7] | 20 g / Hanfsamen | Entwurf |
| Stückliste · Pos. 09 (Menge / Zutat) · br-04-saatenbrot.md › variants[0].ingredients[8] | 1 Handvoll / Leinsamen für die Kruste | Entwurf |
| Stückliste · Fußzeile (Gärkorb/Form) · br-04-saatenbrot.md › loaf.basket | gärkorb rund ø 22 cm | Entwurf |
| Schriftfeld · plan, nur Desktop („Über Nacht“) · br-04-saatenbrot.md › plans.nacht.label | Über Nacht | fertig |
| Schriftfeld · dauer, nur Desktop („Über Nacht“) · br-04-saatenbrot.md › plans.nacht.duration | ca. 24 h | Entwurf |
| Schriftfeld · plan, nur Desktop („An einem Tag“) · br-04-saatenbrot.md › plans.tag.label | An einem Tag | fertig |
| Schriftfeld · dauer, nur Desktop („An einem Tag“) · br-04-saatenbrot.md › plans.tag.duration | ca. 11 h | Entwurf |
| Schriftfeld · stand (Datum der letzten Änderung, automatisch aus Git) · recipeStand.ts | 12/2026 | fertig |
| Krume · Foto fehlt noch (Platzhalter) · PhotoPlaceholder.astro | foto folgt | fertig |
| Krume · Bildunterschrift rechts · rezepte/[slug].astro | krume vom saatenbrot | fertig |
| Arbeitsplan „Über Nacht“ · Phase ab 010 · br-04-saatenbrot.md › plans.nacht.steps[0].phase | Vorabend | Entwurf |
| Arbeitsplan „Über Nacht“ · 010 · Arbeitsgang · br-04-saatenbrot.md › plans.nacht.steps[0].text | Starter aus dem Kühlschrank nehmen und füttern. | Entwurf |
| Arbeitsplan „Über Nacht“ · 010 · Dauer · br-04-saatenbrot.md › plans.nacht.steps[0].duration | 5 min | Entwurf |
| Arbeitsplan „Über Nacht“ · Phase ab 020 · br-04-saatenbrot.md › plans.nacht.steps[1].phase | Morgens | Entwurf |
| Arbeitsplan „Über Nacht“ · 020 · Arbeitsgang · br-04-saatenbrot.md › plans.nacht.steps[1].text | Starter füttern, etwas mehr ansetzen als das Rezept braucht (so bleibt genug für einen frischen Starter übrig), warten, bis er verdoppelt ist. | Entwurf |
| Arbeitsplan „Über Nacht“ · 020 · Dauer · br-04-saatenbrot.md › plans.nacht.steps[1].duration | 3–6 h | Entwurf |
| Arbeitsplan „Über Nacht“ · 020 · Randnotiz · br-04-saatenbrot.md › plans.nacht.steps[1].note | ich setze immer deutlich mehr an. wenn ich 120 g brauche, mache ich etwa 200 g. im glas bleibt immer was hängen, und so reicht es noch für den nächsten starter. | Entwurf |
| Arbeitsplan „Über Nacht“ · Phase ab 030 · br-04-saatenbrot.md › plans.nacht.steps[2].phase | Mittags | Entwurf |
| Arbeitsplan „Über Nacht“ · 030 · Arbeitsgang · br-04-saatenbrot.md › plans.nacht.steps[2].text | 30 g Leinsamen mit 60 g kochendem Wasser übergießen und quellen lassen (Quellstück). Nach etwa 1 h ist es kalt genug für den Teig. Du kannst es auch schon am Vorabend machen, dann kommt es abgekühlt in den Kühlschrank. | Entwurf |
| Arbeitsplan „Über Nacht“ · 030 · Dauer · br-04-saatenbrot.md › plans.nacht.steps[2].duration | 5 min | Entwurf |
| Arbeitsplan „Über Nacht“ · 030 · Randnotiz · br-04-saatenbrot.md › plans.nacht.steps[2].note | leinsamen müssen vorher quellen, sonst ziehen sie dem teig das wasser. | Entwurf |
| Arbeitsplan „Über Nacht“ · 040 · Arbeitsgang · br-04-saatenbrot.md › plans.nacht.steps[3].text | Mehl und Wasser mischen und ruhen lassen (Autolyse). Starter und Salz kommen noch nicht dazu. | Entwurf |
| Arbeitsplan „Über Nacht“ · 040 · Dauer · br-04-saatenbrot.md › plans.nacht.steps[3].duration | 45 min | Entwurf |
| Arbeitsplan „Über Nacht“ · 040 · Randnotiz · br-04-saatenbrot.md › plans.nacht.steps[3].note | autolyse lasse ich meistens weg. der starter kommt bei mir direkt mit rein. | Entwurf |
| Arbeitsplan „Über Nacht“ · 050 · Arbeitsgang · br-04-saatenbrot.md › plans.nacht.steps[4].text | Starter einarbeiten. | Entwurf |
| Arbeitsplan „Über Nacht“ · 060 · Arbeitsgang · br-04-saatenbrot.md › plans.nacht.steps[5].text | Salz, das abgekühlte Quellstück und 20 g Hanfsamen einarbeiten. Der Teig wirkt kurz zerrissen, das gibt sich beim Falten. | Entwurf |
| Arbeitsplan „Über Nacht“ · 060 · Randnotiz · br-04-saatenbrot.md › plans.nacht.steps[5].note | das salz gebe ich meistens direkt vor dem ersten falten dazu. das verteilt sich dann schon. | Entwurf |
| Arbeitsplan „Über Nacht“ · Phase ab 070 · br-04-saatenbrot.md › plans.nacht.steps[6].phase | Nachmittags | Entwurf |
| Arbeitsplan „Über Nacht“ · 070 · Arbeitsgang · br-04-saatenbrot.md › plans.nacht.steps[6].text | Stockgare mit 3–4 Runden Dehnen und Falten im Abstand von 30 min, pro Runde 4 Züge. Dann weiter gehen lassen bis etwa +30–40 % Volumen. Die Zeit zählt ab dem Starter. | Entwurf |
| Arbeitsplan „Über Nacht“ · 070 · Dauer · br-04-saatenbrot.md › plans.nacht.steps[6].duration | 5–6 h | Entwurf |
| Arbeitsplan „Über Nacht“ · 070 · Randnotiz · br-04-saatenbrot.md › plans.nacht.steps[6].note | meistens ist die erste runde nur dehnen, danach mache ich coil folds, je nachdem wie weit der teig schon ist. | Entwurf |
| Arbeitsplan „Über Nacht“ · Phase ab 080 · br-04-saatenbrot.md › plans.nacht.steps[7].phase | Abends | Entwurf |
| Arbeitsplan „Über Nacht“ · 080 · Arbeitsgang · br-04-saatenbrot.md › plans.nacht.steps[7].text | Vorformen und 20 min offen ruhen lassen. Dann falten, aufrollen und mit der Naht nach unten auf der unbemehlten Fläche zu dir ziehen, bis die Oberfläche straff ist. Statt Gärkorb geht auch eine Schüssel mit Tuch, sie sollte aber höchstens zu zwei Dritteln voll sein. | Entwurf |
| Arbeitsplan „Über Nacht“ · 080 · Dauer · br-04-saatenbrot.md › plans.nacht.steps[7].duration | 35 min | Entwurf |
| Arbeitsplan „Über Nacht“ · 090 · Arbeitsgang · br-04-saatenbrot.md › plans.nacht.steps[8].text | Den geformten Teigling oben kurz anfeuchten, in eine Schüssel mit Leinsamen drücken und mit der Saatenseite nach unten in den Gärkorb legen. Dann den Teig im Wechsel von links und von rechts über die Naht ziehen. | Entwurf |
| Arbeitsplan „Über Nacht“ · 090 · Dauer · br-04-saatenbrot.md › plans.nacht.steps[8].duration | 5 min | Entwurf |
| Arbeitsplan „Über Nacht“ · 090 · Randnotiz · br-04-saatenbrot.md › plans.nacht.steps[8].note | gärkorb großzügig bemehlen | Entwurf |
| Arbeitsplan „Über Nacht“ · 100 · Arbeitsgang · br-04-saatenbrot.md › plans.nacht.steps[9].text | Abgedeckt in den Kühlschrank. | Entwurf |
| Arbeitsplan „Über Nacht“ · 100 · Dauer · br-04-saatenbrot.md › plans.nacht.steps[9].duration | 12–14 h | Entwurf |
| Arbeitsplan „Über Nacht“ · Phase ab 110 · br-04-saatenbrot.md › plans.nacht.steps[10].phase | Tag 2 | Entwurf |
| Arbeitsplan „Über Nacht“ · 110 · Arbeitsgang (Backschritt, bekommt bei anderer Menge den Zusatz aus „Überall“) · br-04-saatenbrot.md › plans.nacht.steps[10].text | Topf 45 min bei 250 °C vorheizen und dann bemehlen. Den Teig direkt aus dem Kühlschrank leicht bemehlen, aus dem Gärkorb in den heißen Topf stürzen und oben etwa 1 cm tief schräg einschneiden. 20 min mit Deckel bei 250 °C, dann 25–30 min ohne Deckel bei 220 °C. | Entwurf |
| Arbeitsplan „Über Nacht“ · 110 · Dauer · br-04-saatenbrot.md › plans.nacht.steps[10].duration | 1,5 h | Entwurf |
| Arbeitsplan „Über Nacht“ · 120 · Arbeitsgang · br-04-saatenbrot.md › plans.nacht.steps[11].text | Auf dem Gitter auskühlen lassen. | Entwurf |
| Arbeitsplan „Über Nacht“ · 120 · Dauer · br-04-saatenbrot.md › plans.nacht.steps[11].duration | mind. 2 h | Entwurf |
| Arbeitsplan „An einem Tag“ · Phase ab 010 · br-04-saatenbrot.md › plans.tag.steps[0].phase | Vorabend | Entwurf |
| Arbeitsplan „An einem Tag“ · 010 · Arbeitsgang · br-04-saatenbrot.md › plans.tag.steps[0].text | Starter aus dem Kühlschrank nehmen und füttern. | Entwurf |
| Arbeitsplan „An einem Tag“ · 010 · Dauer · br-04-saatenbrot.md › plans.tag.steps[0].duration | 5 min | Entwurf |
| Arbeitsplan „An einem Tag“ · Phase ab 020 · br-04-saatenbrot.md › plans.tag.steps[1].phase | Morgens | Entwurf |
| Arbeitsplan „An einem Tag“ · 020 · Arbeitsgang · br-04-saatenbrot.md › plans.tag.steps[1].text | Starter füttern, etwas mehr ansetzen als das Rezept braucht (so bleibt genug für einen frischen Starter übrig), warten, bis er verdoppelt ist. | Entwurf |
| Arbeitsplan „An einem Tag“ · 020 · Dauer · br-04-saatenbrot.md › plans.tag.steps[1].duration | 3–6 h | Entwurf |
| Arbeitsplan „An einem Tag“ · 020 · Randnotiz · br-04-saatenbrot.md › plans.tag.steps[1].note | ich setze immer deutlich mehr an. wenn ich 120 g brauche, mache ich etwa 200 g. im glas bleibt immer was hängen, und so reicht es noch für den nächsten starter. | Entwurf |
| Arbeitsplan „An einem Tag“ · Phase ab 030 · br-04-saatenbrot.md › plans.tag.steps[2].phase | Mittags | Entwurf |
| Arbeitsplan „An einem Tag“ · 030 · Arbeitsgang · br-04-saatenbrot.md › plans.tag.steps[2].text | 30 g Leinsamen mit 60 g kochendem Wasser übergießen und quellen lassen (Quellstück). Nach etwa 1 h ist es kalt genug für den Teig. Du kannst es auch schon am Vorabend machen, dann kommt es abgekühlt in den Kühlschrank. | Entwurf |
| Arbeitsplan „An einem Tag“ · 030 · Dauer · br-04-saatenbrot.md › plans.tag.steps[2].duration | 5 min | Entwurf |
| Arbeitsplan „An einem Tag“ · 030 · Randnotiz · br-04-saatenbrot.md › plans.tag.steps[2].note | leinsamen müssen vorher quellen, sonst ziehen sie dem teig das wasser. | Entwurf |
| Arbeitsplan „An einem Tag“ · 040 · Arbeitsgang · br-04-saatenbrot.md › plans.tag.steps[3].text | Mehl und Wasser mischen und ruhen lassen (Autolyse). Starter und Salz kommen noch nicht dazu. | Entwurf |
| Arbeitsplan „An einem Tag“ · 040 · Dauer · br-04-saatenbrot.md › plans.tag.steps[3].duration | 45 min | Entwurf |
| Arbeitsplan „An einem Tag“ · 040 · Randnotiz · br-04-saatenbrot.md › plans.tag.steps[3].note | autolyse lasse ich meistens weg. der starter kommt bei mir direkt mit rein. | Entwurf |
| Arbeitsplan „An einem Tag“ · 050 · Arbeitsgang · br-04-saatenbrot.md › plans.tag.steps[4].text | Starter einarbeiten. | Entwurf |
| Arbeitsplan „An einem Tag“ · 060 · Arbeitsgang · br-04-saatenbrot.md › plans.tag.steps[5].text | Salz, das abgekühlte Quellstück und 20 g Hanfsamen einarbeiten. Der Teig wirkt kurz zerrissen, das gibt sich beim Falten. | Entwurf |
| Arbeitsplan „An einem Tag“ · 060 · Randnotiz · br-04-saatenbrot.md › plans.tag.steps[5].note | das salz gebe ich meistens direkt vor dem ersten falten dazu. das verteilt sich dann schon. | Entwurf |
| Arbeitsplan „An einem Tag“ · Phase ab 070 · br-04-saatenbrot.md › plans.tag.steps[6].phase | Nachmittags | Entwurf |
| Arbeitsplan „An einem Tag“ · 070 · Arbeitsgang · br-04-saatenbrot.md › plans.tag.steps[6].text | Stockgare mit 3–4 Runden Dehnen und Falten im Abstand von 30 min, pro Runde 4 Züge. Dann weiter gehen lassen bis etwa +30–40 % Volumen. Die Zeit zählt ab dem Starter. | Entwurf |
| Arbeitsplan „An einem Tag“ · 070 · Dauer · br-04-saatenbrot.md › plans.tag.steps[6].duration | 5–6 h | Entwurf |
| Arbeitsplan „An einem Tag“ · 070 · Randnotiz · br-04-saatenbrot.md › plans.tag.steps[6].note | meistens ist die erste runde nur dehnen, danach mache ich coil folds, je nachdem wie weit der teig schon ist. | Entwurf |
| Arbeitsplan „An einem Tag“ · Phase ab 080 · br-04-saatenbrot.md › plans.tag.steps[7].phase | Abends | Entwurf |
| Arbeitsplan „An einem Tag“ · 080 · Arbeitsgang · br-04-saatenbrot.md › plans.tag.steps[7].text | Vorformen und 20 min offen ruhen lassen. Dann falten, aufrollen und mit der Naht nach unten auf der unbemehlten Fläche zu dir ziehen, bis die Oberfläche straff ist. Statt Gärkorb geht auch eine Schüssel mit Tuch, sie sollte aber höchstens zu zwei Dritteln voll sein. | Entwurf |
| Arbeitsplan „An einem Tag“ · 080 · Dauer · br-04-saatenbrot.md › plans.tag.steps[7].duration | 35 min | Entwurf |
| Arbeitsplan „An einem Tag“ · 090 · Arbeitsgang · br-04-saatenbrot.md › plans.tag.steps[8].text | Den geformten Teigling oben kurz anfeuchten, in eine Schüssel mit Leinsamen drücken und mit der Saatenseite nach unten in den Gärkorb legen. Dann den Teig im Wechsel von links und von rechts über die Naht ziehen. | Entwurf |
| Arbeitsplan „An einem Tag“ · 090 · Dauer · br-04-saatenbrot.md › plans.tag.steps[8].duration | 5 min | Entwurf |
| Arbeitsplan „An einem Tag“ · 090 · Randnotiz · br-04-saatenbrot.md › plans.tag.steps[8].note | gärkorb großzügig bemehlen | Entwurf |
| Arbeitsplan „An einem Tag“ · 100 · Arbeitsgang · br-04-saatenbrot.md › plans.tag.steps[9].text | Stückgare im Gärkorb bei Raumtemperatur, bis eine Delle bei der Fingerprobe langsam zurückfedert. | Entwurf |
| Arbeitsplan „An einem Tag“ · 100 · Dauer · br-04-saatenbrot.md › plans.tag.steps[9].duration | 1–2 h | Entwurf |
| Arbeitsplan „An einem Tag“ · 110 · Arbeitsgang · br-04-saatenbrot.md › plans.tag.steps[10].text | Topf bei 250 °C vorheizen (Start noch während der Stückgare). | Entwurf |
| Arbeitsplan „An einem Tag“ · 110 · Dauer · br-04-saatenbrot.md › plans.tag.steps[10].duration | 45 min | Entwurf |
| Arbeitsplan „An einem Tag“ · 120 · Arbeitsgang (Backschritt, bekommt bei anderer Menge den Zusatz aus „Überall“) · br-04-saatenbrot.md › plans.tag.steps[11].text | Den heißen Topf bemehlen. Den Teig leicht bemehlen, aus dem Gärkorb in den Topf stürzen und oben etwa 1 cm tief schräg einschneiden. 20 min mit Deckel bei 250 °C, dann 25–30 min ohne Deckel bei 220 °C. | Entwurf |
| Arbeitsplan „An einem Tag“ · 120 · Dauer · br-04-saatenbrot.md › plans.tag.steps[11].duration | 45–50 min | Entwurf |
| Arbeitsplan „An einem Tag“ · 130 · Arbeitsgang · br-04-saatenbrot.md › plans.tag.steps[12].text | Auf dem Gitter auskühlen lassen. | Entwurf |
| Arbeitsplan „An einem Tag“ · 130 · Dauer · br-04-saatenbrot.md › plans.tag.steps[12].duration | mind. 2 h | Entwurf |
| Zeitplan „Über Nacht“ · Tagesnamen unter der Leiste (aus dem Start vorabend 21:00) · br-04-saatenbrot.md › plans.nacht.schedule.start | vorabend / tag 1 / tag 2 | fertig |
| Zeitplan „Über Nacht“ · Abschnitt 1 (Name / Dauer) · br-04-saatenbrot.md › plans.nacht.schedule.segments[0] | starter / über nacht | Entwurf |
| Zeitplan „Über Nacht“ · Abschnitt 2 (Name / Dauer) · br-04-saatenbrot.md › plans.nacht.schedule.segments[1] | starter / 3–6 h | Entwurf |
| Zeitplan „Über Nacht“ · Abschnitt 3 (Name / Dauer) · br-04-saatenbrot.md › plans.nacht.schedule.segments[2] | autolyse / 45 min | Entwurf |
| Zeitplan „Über Nacht“ · Abschnitt 4 (Name / Dauer) · br-04-saatenbrot.md › plans.nacht.schedule.segments[3] | stockgare / 5–6 h | Entwurf |
| Zeitplan „Über Nacht“ · Abschnitt 5 (Name / Dauer) · br-04-saatenbrot.md › plans.nacht.schedule.segments[4] | formen / 40 min | Entwurf |
| Zeitplan „Über Nacht“ · Abschnitt 6 (Name / Dauer) · br-04-saatenbrot.md › plans.nacht.schedule.segments[5] | kühlschrank / 12–14 h | Entwurf |
| Zeitplan „Über Nacht“ · Abschnitt 7 (Name / Dauer) · br-04-saatenbrot.md › plans.nacht.schedule.segments[6] | ofen / 45–50 min | Entwurf |
| Zeitplan „Über Nacht“ · Abschnitt 8 (Name / Dauer) · br-04-saatenbrot.md › plans.nacht.schedule.segments[7] | auskühlen / 2 h | Entwurf |
| Zeitplan „Über Nacht“ · Handgriff 1 · br-04-saatenbrot.md › plans.nacht.schedule.notes[0] | starter raus, füttern | Entwurf |
| Zeitplan „Über Nacht“ · Handgriff 2 · br-04-saatenbrot.md › plans.nacht.schedule.notes[1] | nochmal füttern | Entwurf |
| Zeitplan „Über Nacht“ · Handgriff 3 · br-04-saatenbrot.md › plans.nacht.schedule.notes[2] | quellstück ansetzen, mehl + wasser mischen | Entwurf |
| Zeitplan „Über Nacht“ · Handgriff 4 · br-04-saatenbrot.md › plans.nacht.schedule.notes[3] | starter + salz + saaten rein | Entwurf |
| Zeitplan „Über Nacht“ · Handgriff 5 · br-04-saatenbrot.md › plans.nacht.schedule.notes[4] | dehnen & falten | Entwurf |
| Zeitplan „Über Nacht“ · Handgriff 6 · br-04-saatenbrot.md › plans.nacht.schedule.notes[5] | formen | Entwurf |
| Zeitplan „Über Nacht“ · Handgriff 7 · br-04-saatenbrot.md › plans.nacht.schedule.notes[6] | ofen vorheizen | Entwurf |
| Zeitplan „Über Nacht“ · Handgriff 8 · br-04-saatenbrot.md › plans.nacht.schedule.notes[7] | einschneiden, ab in den ofen | Entwurf |
| Zeitplan „An einem Tag“ · Tagesnamen unter der Leiste (aus dem Start vorabend 21:00) · br-04-saatenbrot.md › plans.tag.schedule.start | vorabend / tag 1 | fertig |
| Zeitplan „An einem Tag“ · Abschnitt 1 (Name / Dauer) · br-04-saatenbrot.md › plans.tag.schedule.segments[0] | starter / über nacht | Entwurf |
| Zeitplan „An einem Tag“ · Abschnitt 2 (Name / Dauer) · br-04-saatenbrot.md › plans.tag.schedule.segments[1] | starter / 3–6 h | Entwurf |
| Zeitplan „An einem Tag“ · Abschnitt 3 (Name / Dauer) · br-04-saatenbrot.md › plans.tag.schedule.segments[2] | autolyse / 45 min | Entwurf |
| Zeitplan „An einem Tag“ · Abschnitt 4 (Name / Dauer) · br-04-saatenbrot.md › plans.tag.schedule.segments[3] | stockgare / 5–6 h | Entwurf |
| Zeitplan „An einem Tag“ · Abschnitt 5 (Name / Dauer) · br-04-saatenbrot.md › plans.tag.schedule.segments[4] | formen / 40 min | Entwurf |
| Zeitplan „An einem Tag“ · Abschnitt 6 (Name / Dauer) · br-04-saatenbrot.md › plans.tag.schedule.segments[5] | stückgare / 1–2 h | Entwurf |
| Zeitplan „An einem Tag“ · Abschnitt 7 (Name / Dauer) · br-04-saatenbrot.md › plans.tag.schedule.segments[6] | ofen / 45–50 min | Entwurf |
| Zeitplan „An einem Tag“ · Abschnitt 8 (Name / Dauer) · br-04-saatenbrot.md › plans.tag.schedule.segments[7] | auskühlen / 2 h | Entwurf |
| Zeitplan „An einem Tag“ · Handgriff 1 · br-04-saatenbrot.md › plans.tag.schedule.notes[0] | starter raus, füttern | Entwurf |
| Zeitplan „An einem Tag“ · Handgriff 2 · br-04-saatenbrot.md › plans.tag.schedule.notes[1] | nochmal füttern | Entwurf |
| Zeitplan „An einem Tag“ · Handgriff 3 · br-04-saatenbrot.md › plans.tag.schedule.notes[2] | quellstück ansetzen, mehl + wasser mischen | Entwurf |
| Zeitplan „An einem Tag“ · Handgriff 4 · br-04-saatenbrot.md › plans.tag.schedule.notes[3] | starter + salz + saaten rein | Entwurf |
| Zeitplan „An einem Tag“ · Handgriff 5 · br-04-saatenbrot.md › plans.tag.schedule.notes[4] | dehnen & falten | Entwurf |
| Zeitplan „An einem Tag“ · Handgriff 6 · br-04-saatenbrot.md › plans.tag.schedule.notes[5] | formen | Entwurf |
| Zeitplan „An einem Tag“ · Handgriff 7 · br-04-saatenbrot.md › plans.tag.schedule.notes[6] | ofen vorheizen | Entwurf |
| Zeitplan „An einem Tag“ · Handgriff 8 · br-04-saatenbrot.md › plans.tag.schedule.notes[7] | einschneiden, ab in den ofen | Entwurf |
| PDF-Bereich · Vorschaubild, vorgelesen · rezepte/[slug].astro | Vorschau: erste Seite des Rezept-PDFs Saatenbrot | fertig |
| Knopf zur FAQ der Startseite (Seitenleiste, mobil nach dem Arbeitsplan) · LessonsLink.astro | ? / Noch Fragen? → | fertig |

## BR-05 Sauerteig-Toast

Seite /rezepte/br-05-sauerteig-toast/. Quelle: br-05-sauerteig-toast.md.

162 Texte: 24 fertig, 138 Entwurf, 0 TODO(valentin).

| Ort/Feld | Aktueller Text | Status |
| --- | --- | --- |
| Browser-Tab und Link-Vorschau · Titel · BaseLayout.astro | Sauerteig-Toast · pH4 | fertig |
| Suchmaschinen und Link-Vorschau · Beschreibung · br-05-sauerteig-toast.md › subtitle | Duftet schon im Ofen nach Butter. Goldbraun, fluffig und so, wie Toast eigentlich schmecken sollte. | Entwurf |
| Link-Vorschau-Bild · Code / Titel / Zeile · og/[slug].astro | BR-05 / Sauerteig-Toast / BR-05 · an einem tag · ca. 11 h | fertig |
| Hero · Code · br-05-sauerteig-toast.md › code | BR-05 | fertig |
| Hero · Titel (auch Navigation, Rezeptliste, Schriftfeld) · br-05-sauerteig-toast.md › title | Sauerteig-Toast | fertig |
| Hero · Untertitel · br-05-sauerteig-toast.md › subtitle | Duftet schon im Ofen nach Butter. Goldbraun, fluffig und so, wie Toast eigentlich schmecken sollte. | Entwurf |
| Hero · Zeile unter dem Untertitel, Plan „An einem Tag“ · br-05-sauerteig-toast.md › plans.tag.duration | ca. 11 h | Entwurf |
| Hero · Zeile unter dem Untertitel, Plan „Über Nacht“ · br-05-sauerteig-toast.md › plans.nacht.duration | ca. 21 h | Entwurf |
| Hero · Foto, vorgelesen · rezepte/[slug].astro | Sauerteig-Toast, Buttertoast | fertig |
| Hero · Foto, vorgelesen · rezepte/[slug].astro | Sauerteig-Toast, Dinkelvollkorn | fertig |
| Hero · „Weizenvollkorn“ · Foto fehlt noch (Platzhalter) · PhotoPlaceholder.astro | foto folgt | fertig |
| Hero · Maßlinie · br-05-sauerteig-toast.md › loaf.lengthCm, loaf.widthCm | form 21,5 × 12 cm, höhe 11 cm | Entwurf |
| Hero · Maßlinie, vorgelesen · rezepte/[slug].astro | Form 21,5 cm lang, 12 cm breit und 11 cm hoch | Entwurf |
| Umschalter mehl · Option 1 (Name / Mehle, Name ist Arbeitstitel) · br-05-sauerteig-toast.md › variants[0].label, flours | Buttertoast / T65/T55/550 S-Fit | Entwurf |
| Umschalter mehl · Option 2 (Name / Mehle, Name ist Arbeitstitel) · br-05-sauerteig-toast.md › variants[1].label, flours | Dinkelvollkorn / T65/T55/550 S-Fit + Dinkelvollkorn | Entwurf |
| Umschalter mehl · Option 3 (Name / Mehle, Name ist Arbeitstitel) · br-05-sauerteig-toast.md › variants[2].label, flours | Weizenvollkorn / T65/T55/550 S-Fit + Weizenvollkorn | Entwurf |
| Mehl-Variante „Buttertoast“ · Hinweis unter dem Umschalter · br-05-sauerteig-toast.md › variants[0].note | Hier wird hauptsächlich geknetet, das Dehnen danach ist nur ein kleiner Zusatzschritt. Die Butter erst einkneten, wenn der Teig schon glatt ist. | Entwurf |
| Mehl-Variante „Dinkelvollkorn“ · Hinweis unter dem Umschalter · br-05-sauerteig-toast.md › variants[1].note | Etwas mehr Haferdrink, weil das Vollkorn mehr aufnimmt. Kürzer kneten als beim Buttertoast, der Dinkel verträgt nicht so viel. | Entwurf |
| Mehl-Variante „Weizenvollkorn“ · Hinweis unter dem Umschalter · br-05-sauerteig-toast.md › variants[2].note | Etwas mehr Haferdrink, weil das Vollkorn mehr aufnimmt. | Entwurf |
| Umschalter plan · Option 1 · br-05-sauerteig-toast.md › plans.tag.label | An einem Tag | fertig |
| Umschalter plan · Notiz bei Hover/Antippen (empfohlen: erste Zeile „meine empfehlung“, PlanToggle.astro) · br-05-sauerteig-toast.md › plans.tag.choiceNote | meine empfehlung / für einen milden, leichten toast | fertig |
| Umschalter plan · Option 2 · br-05-sauerteig-toast.md › plans.nacht.label | Über Nacht | fertig |
| Umschalter plan · Notiz bei Hover/Antippen · br-05-sauerteig-toast.md › plans.nacht.choiceNote | für bessere verträglichkeit und eine sauerteig-note | fertig |
| Stückliste · Kopf rechts (Ertrag) · br-05-sauerteig-toast.md › loaf.yieldLabel | 1 Toastbrot | Entwurf |
| Stückliste · Kopf bei 0,5× / 0,75× / 1,5× / 2× · br-05-sauerteig-toast.md › loaf.scaledYields | mini Toast / kleiner Toast / großer Toast / 2 Toastbrote | Entwurf |
| Stückliste „Buttertoast“ · Pos. 01 (Menge / Zutat) · br-05-sauerteig-toast.md › variants[0].ingredients[0] | 25 g / Weizenmehl T65/T55/550 S-Fit (Kochstück) | Entwurf |
| Stückliste „Buttertoast“ · Pos. 02 (Menge / Zutat) · br-05-sauerteig-toast.md › variants[0].ingredients[1] | 125 g / Haferdrink (Kochstück) | Entwurf |
| Stückliste „Buttertoast“ · Pos. 03 (Menge / Zutat) · br-05-sauerteig-toast.md › variants[0].ingredients[2] | 415 g / Weizenmehl T65/T55/550 S-Fit | Entwurf |
| Stückliste „Buttertoast“ · Pos. 04 (Menge / Zutat) · br-05-sauerteig-toast.md › variants[0].ingredients[3] | 125 g / Haferdrink | Entwurf |
| Stückliste „Buttertoast“ · Pos. 05 (Menge / Zutat) · br-05-sauerteig-toast.md › variants[0].ingredients[4] | 120 g / Starter | Entwurf |
| Stückliste „Buttertoast“ · Pos. 06 (Menge / Zutat) · br-05-sauerteig-toast.md › variants[0].ingredients[5] | 15 g / Zucker | Entwurf |
| Stückliste „Buttertoast“ · Pos. 07 (Menge / Zutat) · br-05-sauerteig-toast.md › variants[0].ingredients[6] | 9 g / Salz | Entwurf |
| Stückliste „Buttertoast“ · Pos. 08 (Menge / Zutat) · br-05-sauerteig-toast.md › variants[0].ingredients[7] | 50 g / Butter, weich | Entwurf |
| Stückliste „Dinkelvollkorn“ · Pos. 01 (Menge / Zutat) · br-05-sauerteig-toast.md › variants[1].ingredients[0] | 25 g / Weizenmehl T65/T55/550 S-Fit (Kochstück) | Entwurf |
| Stückliste „Dinkelvollkorn“ · Pos. 02 (Menge / Zutat) · br-05-sauerteig-toast.md › variants[1].ingredients[1] | 125 g / Haferdrink (Kochstück) | Entwurf |
| Stückliste „Dinkelvollkorn“ · Pos. 03 (Menge / Zutat) · br-05-sauerteig-toast.md › variants[1].ingredients[2] | 265 g / Weizenmehl T65/T55/550 S-Fit | Entwurf |
| Stückliste „Dinkelvollkorn“ · Pos. 04 (Menge / Zutat) · br-05-sauerteig-toast.md › variants[1].ingredients[3] | 150 g / Dinkelvollkornmehl | Entwurf |
| Stückliste „Dinkelvollkorn“ · Pos. 05 (Menge / Zutat) · br-05-sauerteig-toast.md › variants[1].ingredients[4] | 140 g / Haferdrink | Entwurf |
| Stückliste „Dinkelvollkorn“ · Pos. 06 (Menge / Zutat) · br-05-sauerteig-toast.md › variants[1].ingredients[5] | 120 g / Starter | Entwurf |
| Stückliste „Dinkelvollkorn“ · Pos. 07 (Menge / Zutat) · br-05-sauerteig-toast.md › variants[1].ingredients[6] | 15 g / Zucker | Entwurf |
| Stückliste „Dinkelvollkorn“ · Pos. 08 (Menge / Zutat) · br-05-sauerteig-toast.md › variants[1].ingredients[7] | 9 g / Salz | Entwurf |
| Stückliste „Dinkelvollkorn“ · Pos. 09 (Menge / Zutat) · br-05-sauerteig-toast.md › variants[1].ingredients[8] | 50 g / Butter, weich | Entwurf |
| Stückliste „Weizenvollkorn“ · Pos. 01 (Menge / Zutat) · br-05-sauerteig-toast.md › variants[2].ingredients[0] | 25 g / Weizenmehl T65/T55/550 S-Fit (Kochstück) | Entwurf |
| Stückliste „Weizenvollkorn“ · Pos. 02 (Menge / Zutat) · br-05-sauerteig-toast.md › variants[2].ingredients[1] | 125 g / Haferdrink (Kochstück) | Entwurf |
| Stückliste „Weizenvollkorn“ · Pos. 03 (Menge / Zutat) · br-05-sauerteig-toast.md › variants[2].ingredients[2] | 265 g / Weizenmehl T65/T55/550 S-Fit | Entwurf |
| Stückliste „Weizenvollkorn“ · Pos. 04 (Menge / Zutat) · br-05-sauerteig-toast.md › variants[2].ingredients[3] | 150 g / Weizenvollkornmehl | Entwurf |
| Stückliste „Weizenvollkorn“ · Pos. 05 (Menge / Zutat) · br-05-sauerteig-toast.md › variants[2].ingredients[4] | 140 g / Haferdrink | Entwurf |
| Stückliste „Weizenvollkorn“ · Pos. 06 (Menge / Zutat) · br-05-sauerteig-toast.md › variants[2].ingredients[5] | 120 g / Starter | Entwurf |
| Stückliste „Weizenvollkorn“ · Pos. 07 (Menge / Zutat) · br-05-sauerteig-toast.md › variants[2].ingredients[6] | 15 g / Zucker | Entwurf |
| Stückliste „Weizenvollkorn“ · Pos. 08 (Menge / Zutat) · br-05-sauerteig-toast.md › variants[2].ingredients[7] | 9 g / Salz | Entwurf |
| Stückliste „Weizenvollkorn“ · Pos. 09 (Menge / Zutat) · br-05-sauerteig-toast.md › variants[2].ingredients[8] | 50 g / Butter, weich | Entwurf |
| Stückliste · Fußzeile (Gärkorb/Form) · br-05-sauerteig-toast.md › loaf.basket | kastenform 21,5 × 12 cm | Entwurf |
| Schriftfeld · plan, nur Desktop („An einem Tag“) · br-05-sauerteig-toast.md › plans.tag.label | An einem Tag | fertig |
| Schriftfeld · dauer, nur Desktop („An einem Tag“) · br-05-sauerteig-toast.md › plans.tag.duration | ca. 11 h | Entwurf |
| Schriftfeld · plan, nur Desktop („Über Nacht“) · br-05-sauerteig-toast.md › plans.nacht.label | Über Nacht | fertig |
| Schriftfeld · dauer, nur Desktop („Über Nacht“) · br-05-sauerteig-toast.md › plans.nacht.duration | ca. 21 h | Entwurf |
| Schriftfeld · stand (Datum der letzten Änderung, automatisch aus Git) · recipeStand.ts | 12/2026 | fertig |
| Krume · „Buttertoast“ · Foto, vorgelesen · rezepte/[slug].astro | Anschnitt von Sauerteig-Toast | fertig |
| Krume · „Dinkelvollkorn“ · Foto, vorgelesen · rezepte/[slug].astro | Anschnitt von Sauerteig-Toast | fertig |
| Krume · „Weizenvollkorn“ · Foto fehlt noch (Platzhalter) · PhotoPlaceholder.astro | foto folgt | fertig |
| Krume · „Buttertoast“ · Bildunterschrift rechts · rezepte/[slug].astro | krume vom buttertoast | fertig |
| Krume · „Dinkelvollkorn“ · Bildunterschrift rechts · rezepte/[slug].astro | krume vom dinkelvollkorn | fertig |
| Krume · „Weizenvollkorn“ · Bildunterschrift rechts · rezepte/[slug].astro | krume vom weizenvollkorn | fertig |
| Arbeitsplan „An einem Tag“ · Phase ab 010 · br-05-sauerteig-toast.md › plans.tag.steps[0].phase | Vorabend | Entwurf |
| Arbeitsplan „An einem Tag“ · 010 · Arbeitsgang · br-05-sauerteig-toast.md › plans.tag.steps[0].text | Starter aus dem Kühlschrank nehmen und füttern. | Entwurf |
| Arbeitsplan „An einem Tag“ · 010 · Dauer · br-05-sauerteig-toast.md › plans.tag.steps[0].duration | 5 min | Entwurf |
| Arbeitsplan „An einem Tag“ · Phase ab 020 · br-05-sauerteig-toast.md › plans.tag.steps[1].phase | Morgens | Entwurf |
| Arbeitsplan „An einem Tag“ · 020 · Arbeitsgang · br-05-sauerteig-toast.md › plans.tag.steps[1].text | Starter füttern, etwas mehr ansetzen als das Rezept braucht (so bleibt genug für einen frischen Starter übrig), warten, bis er verdoppelt ist. | Entwurf |
| Arbeitsplan „An einem Tag“ · 020 · Dauer · br-05-sauerteig-toast.md › plans.tag.steps[1].duration | 3–6 h | Entwurf |
| Arbeitsplan „An einem Tag“ · 020 · Randnotiz · br-05-sauerteig-toast.md › plans.tag.steps[1].note | ich setze immer deutlich mehr an. wenn ich 120 g brauche, mache ich etwa 200 g. im glas bleibt immer was hängen, und so reicht es noch für den nächsten starter. | Entwurf |
| Arbeitsplan „An einem Tag“ · 030 · Arbeitsgang · br-05-sauerteig-toast.md › plans.tag.steps[2].text | 25 g Mehl und 125 g Haferdrink unter Rühren erhitzen, bis eine dicke Paste entsteht (Kochstück). Abkühlen lassen. Das geht auch schon am Vorabend, dann abgedeckt in den Kühlschrank. | Entwurf |
| Arbeitsplan „An einem Tag“ · 030 · Dauer · br-05-sauerteig-toast.md › plans.tag.steps[2].duration | 1 h | Entwurf |
| Arbeitsplan „An einem Tag“ · 040 · Arbeitsgang · br-05-sauerteig-toast.md › plans.tag.steps[3].text | Das Kochstück mit Mehl, Haferdrink und Zucker mischen und ruhen lassen (Autolyse). Starter und Salz kommen noch nicht dazu. | Entwurf |
| Arbeitsplan „An einem Tag“ · 040 · Dauer · br-05-sauerteig-toast.md › plans.tag.steps[3].duration | 45 min | Entwurf |
| Arbeitsplan „An einem Tag“ · 040 · Randnotiz · br-05-sauerteig-toast.md › plans.tag.steps[3].note | autolyse lasse ich meistens weg. der starter kommt bei mir direkt mit rein. | Entwurf |
| Arbeitsplan „An einem Tag“ · 050 · Arbeitsgang · br-05-sauerteig-toast.md › plans.tag.steps[4].text | Starter einarbeiten. | Entwurf |
| Arbeitsplan „An einem Tag“ · 060 · Arbeitsgang · br-05-sauerteig-toast.md › plans.tag.steps[5].text | Salz zugeben und 10 min kneten, bis der Teig glatt ist. Mit Dinkelvollkorn knete ich nur 6–8 min. Dann die Butter stückweise einkneten. | Entwurf |
| Arbeitsplan „An einem Tag“ · 060 · Randnotiz · br-05-sauerteig-toast.md › plans.tag.steps[5].note | salz und butter gebe ich meistens jeweils in 3 häppchen dazu, während alles knetet. | Entwurf |
| Arbeitsplan „An einem Tag“ · Phase ab 070 · br-05-sauerteig-toast.md › plans.tag.steps[6].phase | Mittags | Entwurf |
| Arbeitsplan „An einem Tag“ · 070 · Arbeitsgang · br-05-sauerteig-toast.md › plans.tag.steps[6].text | Stockgare warm, bis der Teig etwa +50 % Volumen hat. Nach den ersten 30 min mache ich eine Runde Dehnen. Mit Dinkelvollkorn geht es schneller. | Entwurf |
| Arbeitsplan „An einem Tag“ · 070 · Dauer · br-05-sauerteig-toast.md › plans.tag.steps[6].duration | 3–4 h | Entwurf |
| Arbeitsplan „An einem Tag“ · 070 · Randnotiz · br-05-sauerteig-toast.md › plans.tag.steps[6].note | warm heißt bei mir in einer warmen küche oder im ofen, nur mit licht. so 26–28 °C sind gut. | Entwurf |
| Arbeitsplan „An einem Tag“ · 070 · zweite Randnotiz (nur bei dinkelvollkorn) · br-05-sauerteig-toast.md › plans.tag.steps[6].extraNote | mit dinkelvollkorn sind es eher 2,5–3,5 h. | Entwurf |
| Arbeitsplan „An einem Tag“ · Phase ab 080 · br-05-sauerteig-toast.md › plans.tag.steps[7].phase | Nachmittags | Entwurf |
| Arbeitsplan „An einem Tag“ · 080 · Arbeitsgang · br-05-sauerteig-toast.md › plans.tag.steps[7].text | Den Teig in 3 gleich schwere Stücke teilen, rund formen und 15 min ruhen lassen. Dann flach drücken, die Luft herausdrücken, eng aufrollen und mit der Naht nach unten in die gefettete Form legen. | Entwurf |
| Arbeitsplan „An einem Tag“ · 080 · Dauer · br-05-sauerteig-toast.md › plans.tag.steps[7].duration | 30 min | Entwurf |
| Arbeitsplan „An einem Tag“ · 080 · Randnotiz · br-05-sauerteig-toast.md › plans.tag.steps[7].note | die 15 min ruhe skippe ich sogar meistens. | Entwurf |
| Arbeitsplan „An einem Tag“ · 090 · Arbeitsgang · br-05-sauerteig-toast.md › plans.tag.steps[8].text | Stückgare in der Form, der Deckel kommt direkt drauf. Wenn zum Rand nur noch 1–2 cm fehlen, ist der Toast bereit für den Ofen. | Entwurf |
| Arbeitsplan „An einem Tag“ · 090 · Dauer · br-05-sauerteig-toast.md › plans.tag.steps[8].duration | 3–4 h | Entwurf |
| Arbeitsplan „An einem Tag“ · Phase ab 100 · br-05-sauerteig-toast.md › plans.tag.steps[9].phase | Abends | Entwurf |
| Arbeitsplan „An einem Tag“ · 100 · Arbeitsgang · br-05-sauerteig-toast.md › plans.tag.steps[9].text | Den Ofen auf 200 °C vorheizen, am besten schon, während der Teig noch geht. Den Toast mit Deckel bei 200 °C backen. | Entwurf |
| Arbeitsplan „An einem Tag“ · 100 · Dauer · br-05-sauerteig-toast.md › plans.tag.steps[9].duration | 35–40 min | Entwurf |
| Arbeitsplan „An einem Tag“ · 110 · Arbeitsgang · br-05-sauerteig-toast.md › plans.tag.steps[10].text | Sofort aus der Form stürzen und auf dem Gitter auskühlen lassen. | Entwurf |
| Arbeitsplan „An einem Tag“ · 110 · Dauer · br-05-sauerteig-toast.md › plans.tag.steps[10].duration | 2 h | Entwurf |
| Arbeitsplan „Über Nacht“ · Phase ab 010 · br-05-sauerteig-toast.md › plans.nacht.steps[0].phase | Vorabend | Entwurf |
| Arbeitsplan „Über Nacht“ · 010 · Arbeitsgang · br-05-sauerteig-toast.md › plans.nacht.steps[0].text | Starter aus dem Kühlschrank nehmen und füttern. | Entwurf |
| Arbeitsplan „Über Nacht“ · 010 · Dauer · br-05-sauerteig-toast.md › plans.nacht.steps[0].duration | 5 min | Entwurf |
| Arbeitsplan „Über Nacht“ · Phase ab 020 · br-05-sauerteig-toast.md › plans.nacht.steps[1].phase | Nachmittags | Entwurf |
| Arbeitsplan „Über Nacht“ · 020 · Arbeitsgang · br-05-sauerteig-toast.md › plans.nacht.steps[1].text | Starter füttern, etwas mehr ansetzen als das Rezept braucht (so bleibt genug für einen frischen Starter übrig), warten, bis er verdoppelt ist. | Entwurf |
| Arbeitsplan „Über Nacht“ · 020 · Dauer · br-05-sauerteig-toast.md › plans.nacht.steps[1].duration | 3–6 h | Entwurf |
| Arbeitsplan „Über Nacht“ · 020 · Randnotiz · br-05-sauerteig-toast.md › plans.nacht.steps[1].note | ich setze immer deutlich mehr an. wenn ich 120 g brauche, mache ich etwa 200 g. im glas bleibt immer was hängen, und so reicht es noch für den nächsten starter. | Entwurf |
| Arbeitsplan „Über Nacht“ · 030 · Arbeitsgang · br-05-sauerteig-toast.md › plans.nacht.steps[2].text | 25 g Mehl und 125 g Haferdrink unter Rühren erhitzen, bis eine dicke Paste entsteht (Kochstück). Abkühlen lassen. Das geht auch schon am Vorabend, dann abgedeckt in den Kühlschrank. | Entwurf |
| Arbeitsplan „Über Nacht“ · 030 · Dauer · br-05-sauerteig-toast.md › plans.nacht.steps[2].duration | 1 h | Entwurf |
| Arbeitsplan „Über Nacht“ · Phase ab 040 · br-05-sauerteig-toast.md › plans.nacht.steps[3].phase | Abends | Entwurf |
| Arbeitsplan „Über Nacht“ · 040 · Arbeitsgang · br-05-sauerteig-toast.md › plans.nacht.steps[3].text | Das Kochstück mit Mehl, Haferdrink und Zucker mischen und ruhen lassen (Autolyse). Starter und Salz kommen noch nicht dazu. | Entwurf |
| Arbeitsplan „Über Nacht“ · 040 · Dauer · br-05-sauerteig-toast.md › plans.nacht.steps[3].duration | 45 min | Entwurf |
| Arbeitsplan „Über Nacht“ · 040 · Randnotiz · br-05-sauerteig-toast.md › plans.nacht.steps[3].note | autolyse lasse ich meistens weg. der starter kommt bei mir direkt mit rein. | Entwurf |
| Arbeitsplan „Über Nacht“ · 050 · Arbeitsgang · br-05-sauerteig-toast.md › plans.nacht.steps[4].text | Starter einarbeiten. | Entwurf |
| Arbeitsplan „Über Nacht“ · 060 · Arbeitsgang · br-05-sauerteig-toast.md › plans.nacht.steps[5].text | Salz zugeben und 10 min kneten, bis der Teig glatt ist. Mit Dinkelvollkorn knete ich nur 6–8 min. Dann die Butter stückweise einkneten. | Entwurf |
| Arbeitsplan „Über Nacht“ · 060 · Randnotiz · br-05-sauerteig-toast.md › plans.nacht.steps[5].note | salz und butter gebe ich meistens jeweils in 3 häppchen dazu, während alles knetet. | Entwurf |
| Arbeitsplan „Über Nacht“ · 070 · Arbeitsgang · br-05-sauerteig-toast.md › plans.nacht.steps[6].text | Stockgare warm, bis der Teig etwa +50 % Volumen hat. Nach den ersten 30 min mache ich eine Runde Dehnen. Mit Dinkelvollkorn geht es schneller. | Entwurf |
| Arbeitsplan „Über Nacht“ · 070 · Dauer · br-05-sauerteig-toast.md › plans.nacht.steps[6].duration | 3–4 h | Entwurf |
| Arbeitsplan „Über Nacht“ · 070 · Randnotiz · br-05-sauerteig-toast.md › plans.nacht.steps[6].note | warm heißt bei mir in einer warmen küche oder im ofen, nur mit licht. so 26–28 °C sind gut. | Entwurf |
| Arbeitsplan „Über Nacht“ · 070 · zweite Randnotiz (nur bei dinkelvollkorn) · br-05-sauerteig-toast.md › plans.nacht.steps[6].extraNote | mit dinkelvollkorn sind es eher 2,5–3,5 h. | Entwurf |
| Arbeitsplan „Über Nacht“ · 080 · Arbeitsgang · br-05-sauerteig-toast.md › plans.nacht.steps[7].text | Den Teig in 3 gleich schwere Stücke teilen, rund formen und 15 min ruhen lassen. Dann flach drücken, die Luft herausdrücken, eng aufrollen und mit der Naht nach unten in die gefettete Form legen. | Entwurf |
| Arbeitsplan „Über Nacht“ · 080 · Dauer · br-05-sauerteig-toast.md › plans.nacht.steps[7].duration | 30 min | Entwurf |
| Arbeitsplan „Über Nacht“ · 080 · Randnotiz · br-05-sauerteig-toast.md › plans.nacht.steps[7].note | die 15 min ruhe skippe ich sogar meistens. | Entwurf |
| Arbeitsplan „Über Nacht“ · 090 · Arbeitsgang · br-05-sauerteig-toast.md › plans.nacht.steps[8].text | Den Deckel draufsetzen und die Form direkt in den Kühlschrank stellen. Über Nacht wird der Toast etwas säuerlicher. | Entwurf |
| Arbeitsplan „Über Nacht“ · 090 · Dauer · br-05-sauerteig-toast.md › plans.nacht.steps[8].duration | 8–12 h | Entwurf |
| Arbeitsplan „Über Nacht“ · Phase ab 100 · br-05-sauerteig-toast.md › plans.nacht.steps[9].phase | Tag 2 | Entwurf |
| Arbeitsplan „Über Nacht“ · 100 · Arbeitsgang · br-05-sauerteig-toast.md › plans.nacht.steps[9].text | Morgens bei Raumtemperatur stehen lassen, bis zum Rand nur noch 1–2 cm fehlen. Geh hier nach der Höhe, nicht nach der Uhr. | Entwurf |
| Arbeitsplan „Über Nacht“ · 100 · Dauer · br-05-sauerteig-toast.md › plans.nacht.steps[9].duration | 2–4 h | Entwurf |
| Arbeitsplan „Über Nacht“ · 110 · Arbeitsgang · br-05-sauerteig-toast.md › plans.nacht.steps[10].text | Den Ofen auf 200 °C vorheizen, am besten schon, während der Teig noch geht. Den Toast mit Deckel bei 200 °C backen. | Entwurf |
| Arbeitsplan „Über Nacht“ · 110 · Dauer · br-05-sauerteig-toast.md › plans.nacht.steps[10].duration | 35–40 min | Entwurf |
| Arbeitsplan „Über Nacht“ · 120 · Arbeitsgang · br-05-sauerteig-toast.md › plans.nacht.steps[11].text | Sofort aus der Form stürzen und auf dem Gitter auskühlen lassen. | Entwurf |
| Arbeitsplan „Über Nacht“ · 120 · Dauer · br-05-sauerteig-toast.md › plans.nacht.steps[11].duration | 2 h | Entwurf |
| Zeitplan „An einem Tag“ · Tagesnamen unter der Leiste (aus dem Start vorabend 21:00) · br-05-sauerteig-toast.md › plans.tag.schedule.start | vorabend / tag 1 | fertig |
| Zeitplan „An einem Tag“ · Abschnitt 1 (Name / Dauer) · br-05-sauerteig-toast.md › plans.tag.schedule.segments[0] | starter / über nacht | Entwurf |
| Zeitplan „An einem Tag“ · Abschnitt 2 (Name / Dauer) · br-05-sauerteig-toast.md › plans.tag.schedule.segments[1] | starter / 3–6 h | Entwurf |
| Zeitplan „An einem Tag“ · Abschnitt 3 (Name / Dauer) · br-05-sauerteig-toast.md › plans.tag.schedule.segments[2] | autolyse / 45 min | Entwurf |
| Zeitplan „An einem Tag“ · Abschnitt 4 (Name / Dauer) · br-05-sauerteig-toast.md › plans.tag.schedule.segments[3] | stockgare / 3–4 h | Entwurf |
| Zeitplan „An einem Tag“ · Abschnitt 5 (Name / Dauer) · br-05-sauerteig-toast.md › plans.tag.schedule.segments[4] | formen / 30 min | Entwurf |
| Zeitplan „An einem Tag“ · Abschnitt 6 (Name / Dauer) · br-05-sauerteig-toast.md › plans.tag.schedule.segments[5] | stückgare / 3–4 h | Entwurf |
| Zeitplan „An einem Tag“ · Abschnitt 7 (Name / Dauer) · br-05-sauerteig-toast.md › plans.tag.schedule.segments[6] | ofen / 35–40 min | Entwurf |
| Zeitplan „An einem Tag“ · Abschnitt 8 (Name / Dauer) · br-05-sauerteig-toast.md › plans.tag.schedule.segments[7] | auskühlen / 2 h | Entwurf |
| Zeitplan „An einem Tag“ · Handgriff 1 · br-05-sauerteig-toast.md › plans.tag.schedule.notes[0] | starter raus, füttern | Entwurf |
| Zeitplan „An einem Tag“ · Handgriff 2 · br-05-sauerteig-toast.md › plans.tag.schedule.notes[1] | nochmal füttern | Entwurf |
| Zeitplan „An einem Tag“ · Handgriff 3 · br-05-sauerteig-toast.md › plans.tag.schedule.notes[2] | kochstück kochen | Entwurf |
| Zeitplan „An einem Tag“ · Handgriff 4 · br-05-sauerteig-toast.md › plans.tag.schedule.notes[3] | kneten, butter rein | Entwurf |
| Zeitplan „An einem Tag“ · Handgriff 5 · br-05-sauerteig-toast.md › plans.tag.schedule.notes[4] | einmal dehnen | Entwurf |
| Zeitplan „An einem Tag“ · Handgriff 6 · br-05-sauerteig-toast.md › plans.tag.schedule.notes[5] | formen, deckel drauf | Entwurf |
| Zeitplan „An einem Tag“ · Handgriff 7 · br-05-sauerteig-toast.md › plans.tag.schedule.notes[6] | ab in den ofen | Entwurf |
| Zeitplan „Über Nacht“ · Tagesnamen unter der Leiste (aus dem Start vorabend 21:00) · br-05-sauerteig-toast.md › plans.nacht.schedule.start | vorabend / tag 1 / tag 2 | fertig |
| Zeitplan „Über Nacht“ · Abschnitt 1 (Name / Dauer) · br-05-sauerteig-toast.md › plans.nacht.schedule.segments[0] | starter / über nacht | Entwurf |
| Zeitplan „Über Nacht“ · Abschnitt 2 (Name / Dauer) · br-05-sauerteig-toast.md › plans.nacht.schedule.segments[1] | starter / 3–6 h | Entwurf |
| Zeitplan „Über Nacht“ · Abschnitt 3 (Name / Dauer) · br-05-sauerteig-toast.md › plans.nacht.schedule.segments[2] | autolyse / 45 min | Entwurf |
| Zeitplan „Über Nacht“ · Abschnitt 4 (Name / Dauer) · br-05-sauerteig-toast.md › plans.nacht.schedule.segments[3] | stockgare / 3–4 h | Entwurf |
| Zeitplan „Über Nacht“ · Abschnitt 5 (Name / Dauer) · br-05-sauerteig-toast.md › plans.nacht.schedule.segments[4] | formen / 30 min | Entwurf |
| Zeitplan „Über Nacht“ · Abschnitt 6 (Name / Dauer) · br-05-sauerteig-toast.md › plans.nacht.schedule.segments[5] | kühlschrank / 8–12 h | Entwurf |
| Zeitplan „Über Nacht“ · Abschnitt 7 (Name / Dauer) · br-05-sauerteig-toast.md › plans.nacht.schedule.segments[6] | stückgare / 2–4 h | Entwurf |
| Zeitplan „Über Nacht“ · Abschnitt 8 (Name / Dauer) · br-05-sauerteig-toast.md › plans.nacht.schedule.segments[7] | ofen / 35–40 min | Entwurf |
| Zeitplan „Über Nacht“ · Abschnitt 9 (Name / Dauer) · br-05-sauerteig-toast.md › plans.nacht.schedule.segments[8] | auskühlen / 2 h | Entwurf |
| Zeitplan „Über Nacht“ · Handgriff 1 · br-05-sauerteig-toast.md › plans.nacht.schedule.notes[0] | starter raus, füttern | Entwurf |
| Zeitplan „Über Nacht“ · Handgriff 2 · br-05-sauerteig-toast.md › plans.nacht.schedule.notes[1] | nochmal füttern | Entwurf |
| Zeitplan „Über Nacht“ · Handgriff 3 · br-05-sauerteig-toast.md › plans.nacht.schedule.notes[2] | kochstück kochen | Entwurf |
| Zeitplan „Über Nacht“ · Handgriff 4 · br-05-sauerteig-toast.md › plans.nacht.schedule.notes[3] | kneten, butter rein | Entwurf |
| Zeitplan „Über Nacht“ · Handgriff 5 · br-05-sauerteig-toast.md › plans.nacht.schedule.notes[4] | einmal dehnen | Entwurf |
| Zeitplan „Über Nacht“ · Handgriff 6 · br-05-sauerteig-toast.md › plans.nacht.schedule.notes[5] | formen, deckel drauf, kühlschrank | Entwurf |
| Zeitplan „Über Nacht“ · Handgriff 7 · br-05-sauerteig-toast.md › plans.nacht.schedule.notes[6] | raus aus dem kühlschrank | Entwurf |
| Zeitplan „Über Nacht“ · Handgriff 8 · br-05-sauerteig-toast.md › plans.nacht.schedule.notes[7] | ab in den ofen | Entwurf |
| PDF-Bereich · Vorschaubild, vorgelesen · rezepte/[slug].astro | Vorschau: erste Seite des Rezept-PDFs Sauerteig-Toast | fertig |
| Knopf zur FAQ der Startseite (Seitenleiste, mobil nach dem Arbeitsplan) · LessonsLink.astro | ? / Noch Fragen? → | fertig |

## BR-06 Focaccia

Seite /rezepte/br-06-focaccia/. Quelle: br-06-focaccia.md.

121 Texte: 18 fertig, 101 Entwurf, 2 TODO(valentin).

| Ort/Feld | Aktueller Text | Status |
| --- | --- | --- |
| Browser-Tab und Link-Vorschau · Titel · BaseLayout.astro | Focaccia · pH4 | fertig |
| Suchmaschinen und Link-Vorschau · Beschreibung · br-06-focaccia.md › subtitle | Viel Wasser, gutes Olivenöl und Meersalz. Außen knusprig, innen luftig mit großen Poren. | Entwurf |
| Link-Vorschau-Bild · Code / Titel / Zeile · og/[slug].astro | BR-06 / Focaccia / BR-06 · an einem tag · ca. 9 h | fertig |
| Hero · Code · br-06-focaccia.md › code | BR-06 | fertig |
| Hero · Titel (auch Navigation, Rezeptliste, Schriftfeld) · br-06-focaccia.md › title | Focaccia | fertig |
| Hero · Untertitel · br-06-focaccia.md › subtitle | Viel Wasser, gutes Olivenöl und Meersalz. Außen knusprig, innen luftig mit großen Poren. | Entwurf |
| Hero · Zeile unter dem Untertitel, Plan „An einem Tag“ · br-06-focaccia.md › plans.tag.duration | ca. 9 h | Entwurf |
| Hero · Zeile unter dem Untertitel, Plan „Über Nacht“ · br-06-focaccia.md › plans.nacht.duration | ca. 21 h | Entwurf |
| Hero · Foto fehlt noch (Platzhalter) · PhotoPlaceholder.astro | foto folgt | fertig |
| Hero · Maßlinie · br-06-focaccia.md › loaf.sizePlaceholder | TODO(valentin): maße | TODO(valentin) |
| Hero · Maßlinie, vorgelesen · rezepte/[slug].astro | Focaccia, TODO(valentin): maße | TODO(valentin) |
| Mehl-Variante (nur vorgelesen, Tabellenbeschriftung „Zutaten …“) · br-06-focaccia.md › variants[0].label | Standard | Entwurf |
| Umschalter plan · Option 1 · br-06-focaccia.md › plans.tag.label | An einem Tag | fertig |
| Umschalter plan · Notiz bei Hover/Antippen (empfohlen: erste Zeile „meine empfehlung“, PlanToggle.astro) · br-06-focaccia.md › plans.tag.choiceNote | meine empfehlung / mild und frisch, mit wenig säure | fertig |
| Umschalter plan · Option 2 · br-06-focaccia.md › plans.nacht.label | Über Nacht | fertig |
| Umschalter plan · Notiz bei Hover/Antippen · br-06-focaccia.md › plans.nacht.choiceNote | für ein stärkeres sauerteig-aroma | fertig |
| Stückliste · Kopf rechts (Ertrag) · br-06-focaccia.md › loaf.yieldLabel | 1 Focaccia | Entwurf |
| Stückliste · Kopf bei 0,5× / 0,75× / 1,5× / 2× · br-06-focaccia.md › loaf.scaledYields | mini Focaccia / kleine Focaccia / große Focaccia / 2 Focaccias | Entwurf |
| Stückliste · Pos. 01 (Menge / Zutat) · br-06-focaccia.md › variants[0].ingredients[0] | 500 g / Weizenmehl T55, mind. 12 % Eiweiß | Entwurf |
| Stückliste · Pos. 02 (Menge / Zutat) · br-06-focaccia.md › variants[0].ingredients[1] | 390 g / Wasser | Entwurf |
| Stückliste · Pos. 03 (Menge / Zutat) · br-06-focaccia.md › variants[0].ingredients[2] | 120 g / Starter | Entwurf |
| Stückliste · Pos. 04 (Menge / Zutat) · br-06-focaccia.md › variants[0].ingredients[3] | 15 ml / Olivenöl (im Teig) | Entwurf |
| Stückliste · Pos. 05 (Menge / Zutat) · br-06-focaccia.md › variants[0].ingredients[4] | 10 g / Salz | Entwurf |
| Stückliste · Fußzeile (Gärkorb/Form) · br-06-focaccia.md › loaf.basket | topf | Entwurf |
| Schriftfeld · plan, nur Desktop („An einem Tag“) · br-06-focaccia.md › plans.tag.label | An einem Tag | fertig |
| Schriftfeld · dauer, nur Desktop („An einem Tag“) · br-06-focaccia.md › plans.tag.duration | ca. 9 h | Entwurf |
| Schriftfeld · plan, nur Desktop („Über Nacht“) · br-06-focaccia.md › plans.nacht.label | Über Nacht | fertig |
| Schriftfeld · dauer, nur Desktop („Über Nacht“) · br-06-focaccia.md › plans.nacht.duration | ca. 21 h | Entwurf |
| Schriftfeld · stand (Datum der letzten Änderung, automatisch aus Git) · recipeStand.ts | 12/2026 | fertig |
| Krume · Foto fehlt noch (Platzhalter) · PhotoPlaceholder.astro | foto folgt | fertig |
| Krume · Bildunterschrift rechts · rezepte/[slug].astro | krume von der focaccia | fertig |
| Arbeitsplan „An einem Tag“ · Phase ab 010 · br-06-focaccia.md › plans.tag.steps[0].phase | Vorabend | Entwurf |
| Arbeitsplan „An einem Tag“ · 010 · Arbeitsgang · br-06-focaccia.md › plans.tag.steps[0].text | Starter aus dem Kühlschrank nehmen und füttern. | Entwurf |
| Arbeitsplan „An einem Tag“ · 010 · Dauer · br-06-focaccia.md › plans.tag.steps[0].duration | 5 min | Entwurf |
| Arbeitsplan „An einem Tag“ · Phase ab 020 · br-06-focaccia.md › plans.tag.steps[1].phase | Morgens | Entwurf |
| Arbeitsplan „An einem Tag“ · 020 · Arbeitsgang · br-06-focaccia.md › plans.tag.steps[1].text | Starter füttern, etwas mehr ansetzen als das Rezept braucht (so bleibt genug für einen frischen Starter übrig), warten, bis er verdoppelt ist. | Entwurf |
| Arbeitsplan „An einem Tag“ · 020 · Dauer · br-06-focaccia.md › plans.tag.steps[1].duration | 3–6 h | Entwurf |
| Arbeitsplan „An einem Tag“ · 020 · Randnotiz · br-06-focaccia.md › plans.tag.steps[1].note | ich setze immer deutlich mehr an. wenn ich 120 g brauche, mache ich etwa 200 g. im glas bleibt immer was hängen, und so reicht es noch für den nächsten starter. | Entwurf |
| Arbeitsplan „An einem Tag“ · Phase ab 030 · br-06-focaccia.md › plans.tag.steps[2].phase | Mittags | Entwurf |
| Arbeitsplan „An einem Tag“ · 030 · Arbeitsgang · br-06-focaccia.md › plans.tag.steps[2].text | Mehl und Wasser mischen und ruhen lassen (Autolyse). Starter und Salz kommen noch nicht dazu. | Entwurf |
| Arbeitsplan „An einem Tag“ · 030 · Dauer · br-06-focaccia.md › plans.tag.steps[2].duration | 45 min | Entwurf |
| Arbeitsplan „An einem Tag“ · 030 · Randnotiz · br-06-focaccia.md › plans.tag.steps[2].note | autolyse lasse ich meistens weg. der starter kommt bei mir direkt mit rein. | Entwurf |
| Arbeitsplan „An einem Tag“ · 040 · Arbeitsgang · br-06-focaccia.md › plans.tag.steps[3].text | Starter einarbeiten. | Entwurf |
| Arbeitsplan „An einem Tag“ · 050 · Arbeitsgang · br-06-focaccia.md › plans.tag.steps[4].text | Salz und 15 ml Olivenöl einarbeiten. | Entwurf |
| Arbeitsplan „An einem Tag“ · 050 · Randnotiz · br-06-focaccia.md › plans.tag.steps[4].note | das salz gebe ich meistens direkt vor dem ersten falten dazu. das verteilt sich dann schon. | Entwurf |
| Arbeitsplan „An einem Tag“ · Phase ab 060 · br-06-focaccia.md › plans.tag.steps[5].phase | Nachmittags | Entwurf |
| Arbeitsplan „An einem Tag“ · 060 · Arbeitsgang · br-06-focaccia.md › plans.tag.steps[5].text | Stockgare mit 3–4 Runden Dehnen und Falten im Abstand von 30 min. Nur falten, nie kneten. Dann weiter gehen lassen bis etwa +70 % Volumen. Die Zeit zählt ab dem Starter. | Entwurf |
| Arbeitsplan „An einem Tag“ · 060 · Dauer · br-06-focaccia.md › plans.tag.steps[5].duration | 5–6 h | Entwurf |
| Arbeitsplan „An einem Tag“ · 060 · Randnotiz · br-06-focaccia.md › plans.tag.steps[5].note | meistens ist die erste runde nur dehnen, danach mache ich coil folds, je nachdem wie weit der teig schon ist. | Entwurf |
| Arbeitsplan „An einem Tag“ · Phase ab 070 · br-06-focaccia.md › plans.tag.steps[6].phase | Abends | Entwurf |
| Arbeitsplan „An einem Tag“ · 070 · Arbeitsgang · br-06-focaccia.md › plans.tag.steps[6].text | Den Topf mit Backpapier auslegen und reichlich Olivenöl hineingeben. Den Teig hineingeben, mit geölten Fingern bis an den Rand schieben und ruhen lassen, bis er weich und blasig ist. Nicht mehr falten. | Entwurf |
| Arbeitsplan „An einem Tag“ · 070 · Dauer · br-06-focaccia.md › plans.tag.steps[6].duration | 1,5–2 h | Entwurf |
| Arbeitsplan „An einem Tag“ · 070 · Randnotiz · br-06-focaccia.md › plans.tag.steps[6].note | mit geölten fingern bis an den rand schieben. die dellen kommen erst vor dem backen. | Entwurf |
| Arbeitsplan „An einem Tag“ · 070 · zweite Randnotiz · br-06-focaccia.md › plans.tag.steps[6].extraNote | form oder blech gehen auch. ungefähr so groß wie der topf oder etwas größer. | Entwurf |
| Arbeitsplan „An einem Tag“ · 080 · Arbeitsgang · br-06-focaccia.md › plans.tag.steps[7].text | Den Ofen auf 220 °C vorheizen, am besten schon, während der Teig noch geht. Mit geölten Fingern Dellen in den Teig drücken, Olivenöl und grobes Meersalz darauf geben, dazu Belag nach Wahl. Auf der untersten Schiene ohne Deckel bei 220 °C backen. Sie ist fertig, wenn sie oben kräftig goldbraun und am Boden knusprig ist. | Entwurf |
| Arbeitsplan „An einem Tag“ · 080 · Dauer · br-06-focaccia.md › plans.tag.steps[7].duration | 25–30 min | Entwurf |
| Arbeitsplan „An einem Tag“ · 090 · Arbeitsgang · br-06-focaccia.md › plans.tag.steps[8].text | Sofort aus dem Topf nehmen und auf dem Gitter auskühlen lassen. | Entwurf |
| Arbeitsplan „An einem Tag“ · 090 · Dauer · br-06-focaccia.md › plans.tag.steps[8].duration | 15–20 min | Entwurf |
| Arbeitsplan „Über Nacht“ · Phase ab 010 · br-06-focaccia.md › plans.nacht.steps[0].phase | Vorabend | Entwurf |
| Arbeitsplan „Über Nacht“ · 010 · Arbeitsgang · br-06-focaccia.md › plans.nacht.steps[0].text | Starter aus dem Kühlschrank nehmen und füttern. | Entwurf |
| Arbeitsplan „Über Nacht“ · 010 · Dauer · br-06-focaccia.md › plans.nacht.steps[0].duration | 5 min | Entwurf |
| Arbeitsplan „Über Nacht“ · Phase ab 020 · br-06-focaccia.md › plans.nacht.steps[1].phase | Morgens | Entwurf |
| Arbeitsplan „Über Nacht“ · 020 · Arbeitsgang · br-06-focaccia.md › plans.nacht.steps[1].text | Starter füttern, etwas mehr ansetzen als das Rezept braucht (so bleibt genug für einen frischen Starter übrig), warten, bis er verdoppelt ist. | Entwurf |
| Arbeitsplan „Über Nacht“ · 020 · Dauer · br-06-focaccia.md › plans.nacht.steps[1].duration | 3–6 h | Entwurf |
| Arbeitsplan „Über Nacht“ · 020 · Randnotiz · br-06-focaccia.md › plans.nacht.steps[1].note | ich setze immer deutlich mehr an. wenn ich 120 g brauche, mache ich etwa 200 g. im glas bleibt immer was hängen, und so reicht es noch für den nächsten starter. | Entwurf |
| Arbeitsplan „Über Nacht“ · Phase ab 030 · br-06-focaccia.md › plans.nacht.steps[2].phase | Mittags | Entwurf |
| Arbeitsplan „Über Nacht“ · 030 · Arbeitsgang · br-06-focaccia.md › plans.nacht.steps[2].text | Mehl und Wasser mischen und ruhen lassen (Autolyse). Starter und Salz kommen noch nicht dazu. | Entwurf |
| Arbeitsplan „Über Nacht“ · 030 · Dauer · br-06-focaccia.md › plans.nacht.steps[2].duration | 45 min | Entwurf |
| Arbeitsplan „Über Nacht“ · 030 · Randnotiz · br-06-focaccia.md › plans.nacht.steps[2].note | autolyse lasse ich meistens weg. der starter kommt bei mir direkt mit rein. | Entwurf |
| Arbeitsplan „Über Nacht“ · 040 · Arbeitsgang · br-06-focaccia.md › plans.nacht.steps[3].text | Starter einarbeiten. | Entwurf |
| Arbeitsplan „Über Nacht“ · 050 · Arbeitsgang · br-06-focaccia.md › plans.nacht.steps[4].text | Salz und 15 ml Olivenöl einarbeiten. | Entwurf |
| Arbeitsplan „Über Nacht“ · 050 · Randnotiz · br-06-focaccia.md › plans.nacht.steps[4].note | das salz gebe ich meistens direkt vor dem ersten falten dazu. das verteilt sich dann schon. | Entwurf |
| Arbeitsplan „Über Nacht“ · 060 · Arbeitsgang · br-06-focaccia.md › plans.nacht.steps[5].text | Stockgare mit 3–4 Runden Dehnen und Falten im Abstand von 30 min. Nur falten, nie kneten. Sie läuft hier nur bis etwa +40 % Volumen. Die Zeit zählt ab dem Starter. | Entwurf |
| Arbeitsplan „Über Nacht“ · 060 · Dauer · br-06-focaccia.md › plans.nacht.steps[5].duration | 3–4 h | Entwurf |
| Arbeitsplan „Über Nacht“ · 060 · Randnotiz · br-06-focaccia.md › plans.nacht.steps[5].note | meistens ist die erste runde nur dehnen, danach mache ich coil folds, je nachdem wie weit der teig schon ist. | Entwurf |
| Arbeitsplan „Über Nacht“ · Phase ab 070 · br-06-focaccia.md › plans.nacht.steps[6].phase | Nachmittags | Entwurf |
| Arbeitsplan „Über Nacht“ · 070 · Arbeitsgang · br-06-focaccia.md › plans.nacht.steps[6].text | Den Topf mit Backpapier auslegen und reichlich Olivenöl hineingeben. Den Teig in den Topf geben, abdecken und in den Kühlschrank stellen. | Entwurf |
| Arbeitsplan „Über Nacht“ · 070 · Dauer · br-06-focaccia.md › plans.nacht.steps[6].duration | 12–16 h | Entwurf |
| Arbeitsplan „Über Nacht“ · 070 · Randnotiz · br-06-focaccia.md › plans.nacht.steps[6].note | form oder blech gehen auch. ungefähr so groß wie der topf oder etwas größer. | Entwurf |
| Arbeitsplan „Über Nacht“ · Phase ab 080 · br-06-focaccia.md › plans.nacht.steps[7].phase | Tag 2 | Entwurf |
| Arbeitsplan „Über Nacht“ · 080 · Arbeitsgang · br-06-focaccia.md › plans.nacht.steps[7].text | Den Teig bei Raumtemperatur stehen lassen, bis er weich und blasig ist. Mit geölten Fingern bis an den Rand schieben, nicht mehr falten. | Entwurf |
| Arbeitsplan „Über Nacht“ · 080 · Dauer · br-06-focaccia.md › plans.nacht.steps[7].duration | 1,5–2 h | Entwurf |
| Arbeitsplan „Über Nacht“ · 080 · Randnotiz · br-06-focaccia.md › plans.nacht.steps[7].note | mit geölten fingern bis an den rand schieben. die dellen kommen erst vor dem backen. | Entwurf |
| Arbeitsplan „Über Nacht“ · 090 · Arbeitsgang · br-06-focaccia.md › plans.nacht.steps[8].text | Den Ofen auf 220 °C vorheizen, am besten schon, während der Teig noch geht. Mit geölten Fingern Dellen in den Teig drücken, Olivenöl und grobes Meersalz darauf geben, dazu Belag nach Wahl. Auf der untersten Schiene ohne Deckel bei 220 °C backen. Sie ist fertig, wenn sie oben kräftig goldbraun und am Boden knusprig ist. | Entwurf |
| Arbeitsplan „Über Nacht“ · 090 · Dauer · br-06-focaccia.md › plans.nacht.steps[8].duration | 25–30 min | Entwurf |
| Arbeitsplan „Über Nacht“ · 100 · Arbeitsgang · br-06-focaccia.md › plans.nacht.steps[9].text | Sofort aus dem Topf nehmen und auf dem Gitter auskühlen lassen. | Entwurf |
| Arbeitsplan „Über Nacht“ · 100 · Dauer · br-06-focaccia.md › plans.nacht.steps[9].duration | 15–20 min | Entwurf |
| Zeitplan „An einem Tag“ · Tagesnamen unter der Leiste (aus dem Start vorabend 21:00) · br-06-focaccia.md › plans.tag.schedule.start | vorabend / tag 1 | fertig |
| Zeitplan „An einem Tag“ · Abschnitt 1 (Name / Dauer) · br-06-focaccia.md › plans.tag.schedule.segments[0] | starter / über nacht | Entwurf |
| Zeitplan „An einem Tag“ · Abschnitt 2 (Name / Dauer) · br-06-focaccia.md › plans.tag.schedule.segments[1] | starter / 3–6 h | Entwurf |
| Zeitplan „An einem Tag“ · Abschnitt 3 (Name / Dauer) · br-06-focaccia.md › plans.tag.schedule.segments[2] | autolyse / 45 min | Entwurf |
| Zeitplan „An einem Tag“ · Abschnitt 4 (Name / Dauer) · br-06-focaccia.md › plans.tag.schedule.segments[3] | stockgare / 5–6 h | Entwurf |
| Zeitplan „An einem Tag“ · Abschnitt 5 (Name / Dauer) · br-06-focaccia.md › plans.tag.schedule.segments[4] | im topf / 1,5–2 h | Entwurf |
| Zeitplan „An einem Tag“ · Abschnitt 6 (Name / Dauer) · br-06-focaccia.md › plans.tag.schedule.segments[5] | ofen / 25–30 min | Entwurf |
| Zeitplan „An einem Tag“ · Abschnitt 7 (Name / Dauer) · br-06-focaccia.md › plans.tag.schedule.segments[6] | auskühlen / 15–20 min | Entwurf |
| Zeitplan „An einem Tag“ · Handgriff 1 · br-06-focaccia.md › plans.tag.schedule.notes[0] | starter raus, füttern | Entwurf |
| Zeitplan „An einem Tag“ · Handgriff 2 · br-06-focaccia.md › plans.tag.schedule.notes[1] | nochmal füttern | Entwurf |
| Zeitplan „An einem Tag“ · Handgriff 3 · br-06-focaccia.md › plans.tag.schedule.notes[2] | mehl + wasser mischen | Entwurf |
| Zeitplan „An einem Tag“ · Handgriff 4 · br-06-focaccia.md › plans.tag.schedule.notes[3] | starter, salz + öl rein | Entwurf |
| Zeitplan „An einem Tag“ · Handgriff 5 · br-06-focaccia.md › plans.tag.schedule.notes[4] | dehnen & falten | Entwurf |
| Zeitplan „An einem Tag“ · Handgriff 6 · br-06-focaccia.md › plans.tag.schedule.notes[5] | in den topf | Entwurf |
| Zeitplan „An einem Tag“ · Handgriff 7 · br-06-focaccia.md › plans.tag.schedule.notes[6] | dellen, ab in den ofen | Entwurf |
| Zeitplan „Über Nacht“ · Tagesnamen unter der Leiste (aus dem Start vorabend 21:00) · br-06-focaccia.md › plans.nacht.schedule.start | vorabend / tag 1 / tag 2 | fertig |
| Zeitplan „Über Nacht“ · Abschnitt 1 (Name / Dauer) · br-06-focaccia.md › plans.nacht.schedule.segments[0] | starter / über nacht | Entwurf |
| Zeitplan „Über Nacht“ · Abschnitt 2 (Name / Dauer) · br-06-focaccia.md › plans.nacht.schedule.segments[1] | starter / 3–6 h | Entwurf |
| Zeitplan „Über Nacht“ · Abschnitt 3 (Name / Dauer) · br-06-focaccia.md › plans.nacht.schedule.segments[2] | autolyse / 45 min | Entwurf |
| Zeitplan „Über Nacht“ · Abschnitt 4 (Name / Dauer) · br-06-focaccia.md › plans.nacht.schedule.segments[3] | stockgare / 3–4 h | Entwurf |
| Zeitplan „Über Nacht“ · Abschnitt 5 (Name / Dauer) · br-06-focaccia.md › plans.nacht.schedule.segments[4] | kühlschrank / 12–16 h | Entwurf |
| Zeitplan „Über Nacht“ · Abschnitt 6 (Name / Dauer) · br-06-focaccia.md › plans.nacht.schedule.segments[5] | akklimatisieren / 1,5–2 h | Entwurf |
| Zeitplan „Über Nacht“ · Abschnitt 7 (Name / Dauer) · br-06-focaccia.md › plans.nacht.schedule.segments[6] | ofen / 25–30 min | Entwurf |
| Zeitplan „Über Nacht“ · Abschnitt 8 (Name / Dauer) · br-06-focaccia.md › plans.nacht.schedule.segments[7] | auskühlen / 15–20 min | Entwurf |
| Zeitplan „Über Nacht“ · Handgriff 1 · br-06-focaccia.md › plans.nacht.schedule.notes[0] | starter raus, füttern | Entwurf |
| Zeitplan „Über Nacht“ · Handgriff 2 · br-06-focaccia.md › plans.nacht.schedule.notes[1] | nochmal füttern | Entwurf |
| Zeitplan „Über Nacht“ · Handgriff 3 · br-06-focaccia.md › plans.nacht.schedule.notes[2] | mehl + wasser mischen | Entwurf |
| Zeitplan „Über Nacht“ · Handgriff 4 · br-06-focaccia.md › plans.nacht.schedule.notes[3] | starter, salz + öl rein | Entwurf |
| Zeitplan „Über Nacht“ · Handgriff 5 · br-06-focaccia.md › plans.nacht.schedule.notes[4] | dehnen & falten | Entwurf |
| Zeitplan „Über Nacht“ · Handgriff 6 · br-06-focaccia.md › plans.nacht.schedule.notes[5] | in den topf, kühlschrank | Entwurf |
| Zeitplan „Über Nacht“ · Handgriff 7 · br-06-focaccia.md › plans.nacht.schedule.notes[6] | raus aus dem kühlschrank | Entwurf |
| Zeitplan „Über Nacht“ · Handgriff 8 · br-06-focaccia.md › plans.nacht.schedule.notes[7] | dellen, ab in den ofen | Entwurf |
| PDF-Bereich · Vorschaubild, vorgelesen · rezepte/[slug].astro | Vorschau: erste Seite des Rezept-PDFs Focaccia | fertig |
| Knopf zur FAQ der Startseite (Seitenleiste, mobil nach dem Arbeitsplan) · LessonsLink.astro | ? / Noch Fragen? → | fertig |

## BR-07 Ciabatta

Seite /rezepte/br-07-ciabatta/. Quelle: br-07-ciabatta.md.

131 Texte: 18 fertig, 111 Entwurf, 2 TODO(valentin).

| Ort/Feld | Aktueller Text | Status |
| --- | --- | --- |
| Browser-Tab und Link-Vorschau · Titel · BaseLayout.astro | Ciabatta · pH4 | fertig |
| Suchmaschinen und Link-Vorschau · Beschreibung · br-07-ciabatta.md › subtitle | Dünne, splittrige Kruste und eine offene, glänzende Krume. Zum Belegen oder einfach mit Olivenöl. | Entwurf |
| Link-Vorschau-Bild · Code / Titel / Zeile · og/[slug].astro | BR-07 / Ciabatta / BR-07 · an einem tag · ca. 8 h | fertig |
| Hero · Code · br-07-ciabatta.md › code | BR-07 | fertig |
| Hero · Titel (auch Navigation, Rezeptliste, Schriftfeld) · br-07-ciabatta.md › title | Ciabatta | fertig |
| Hero · Untertitel · br-07-ciabatta.md › subtitle | Dünne, splittrige Kruste und eine offene, glänzende Krume. Zum Belegen oder einfach mit Olivenöl. | Entwurf |
| Hero · Zeile unter dem Untertitel, Plan „An einem Tag“ · br-07-ciabatta.md › plans.tag.duration | ca. 8 h | Entwurf |
| Hero · Zeile unter dem Untertitel, Plan „Über Nacht“ · br-07-ciabatta.md › plans.nacht.duration | ca. 21 h | Entwurf |
| Hero · Foto fehlt noch (Platzhalter) · PhotoPlaceholder.astro | foto folgt | fertig |
| Hero · Maßlinie · br-07-ciabatta.md › loaf.sizePlaceholder | TODO(valentin): maße | TODO(valentin) |
| Hero · Maßlinie, vorgelesen · rezepte/[slug].astro | Ciabatta, TODO(valentin): maße | TODO(valentin) |
| Mehl-Variante (nur vorgelesen, Tabellenbeschriftung „Zutaten …“) · br-07-ciabatta.md › variants[0].label | Standard | Entwurf |
| Umschalter plan · Option 1 · br-07-ciabatta.md › plans.tag.label | An einem Tag | fertig |
| Umschalter plan · Notiz bei Hover/Antippen (empfohlen: erste Zeile „meine empfehlung“, PlanToggle.astro) · br-07-ciabatta.md › plans.tag.choiceNote | meine empfehlung / mild und frisch, mit wenig säure | fertig |
| Umschalter plan · Option 2 · br-07-ciabatta.md › plans.nacht.label | Über Nacht | fertig |
| Umschalter plan · Notiz bei Hover/Antippen · br-07-ciabatta.md › plans.nacht.choiceNote | für ein stärkeres sauerteig-aroma | fertig |
| Stückliste · Kopf rechts (Ertrag) · br-07-ciabatta.md › loaf.yieldLabel | 2 Ciabattas | Entwurf |
| Stückliste · Kopf bei 0,5× / 0,75× / 1,5× / 2× · br-07-ciabatta.md › loaf.scaledYields | 1 Ciabatta / 1 großes Ciabatta / 3 Ciabattas / 4 Ciabattas | Entwurf |
| Stückliste · Pos. 01 (Menge / Zutat) · br-07-ciabatta.md › variants[0].ingredients[0] | 500 g / Weizenmehl T55, mind. 12 % Eiweiß | Entwurf |
| Stückliste · Pos. 02 (Menge / Zutat) · br-07-ciabatta.md › variants[0].ingredients[1] | 370 g / Wasser | Entwurf |
| Stückliste · Pos. 03 (Menge / Zutat) · br-07-ciabatta.md › variants[0].ingredients[2] | 30 g / Wasser (mit dem Salz) | Entwurf |
| Stückliste · Pos. 04 (Menge / Zutat) · br-07-ciabatta.md › variants[0].ingredients[3] | 120 g / Starter | Entwurf |
| Stückliste · Pos. 05 (Menge / Zutat) · br-07-ciabatta.md › variants[0].ingredients[4] | 10 g / Salz | Entwurf |
| Stückliste · Fußzeile (Gärkorb/Form) · br-07-ciabatta.md › loaf.basket | blech mit backpapier | Entwurf |
| Schriftfeld · plan, nur Desktop („An einem Tag“) · br-07-ciabatta.md › plans.tag.label | An einem Tag | fertig |
| Schriftfeld · dauer, nur Desktop („An einem Tag“) · br-07-ciabatta.md › plans.tag.duration | ca. 8 h | Entwurf |
| Schriftfeld · plan, nur Desktop („Über Nacht“) · br-07-ciabatta.md › plans.nacht.label | Über Nacht | fertig |
| Schriftfeld · dauer, nur Desktop („Über Nacht“) · br-07-ciabatta.md › plans.nacht.duration | ca. 21 h | Entwurf |
| Schriftfeld · stand (Datum der letzten Änderung, automatisch aus Git) · recipeStand.ts | 12/2026 | fertig |
| Krume · Foto fehlt noch (Platzhalter) · PhotoPlaceholder.astro | foto folgt | fertig |
| Krume · Bildunterschrift rechts · rezepte/[slug].astro | krume von der ciabatta | fertig |
| Arbeitsplan „An einem Tag“ · Phase ab 010 · br-07-ciabatta.md › plans.tag.steps[0].phase | Vorabend | Entwurf |
| Arbeitsplan „An einem Tag“ · 010 · Arbeitsgang · br-07-ciabatta.md › plans.tag.steps[0].text | Starter aus dem Kühlschrank nehmen und füttern. | Entwurf |
| Arbeitsplan „An einem Tag“ · 010 · Dauer · br-07-ciabatta.md › plans.tag.steps[0].duration | 5 min | Entwurf |
| Arbeitsplan „An einem Tag“ · Phase ab 020 · br-07-ciabatta.md › plans.tag.steps[1].phase | Morgens | Entwurf |
| Arbeitsplan „An einem Tag“ · 020 · Arbeitsgang · br-07-ciabatta.md › plans.tag.steps[1].text | Starter füttern, etwas mehr ansetzen als das Rezept braucht (so bleibt genug für einen frischen Starter übrig), warten, bis er verdoppelt ist. | Entwurf |
| Arbeitsplan „An einem Tag“ · 020 · Dauer · br-07-ciabatta.md › plans.tag.steps[1].duration | 3–6 h | Entwurf |
| Arbeitsplan „An einem Tag“ · 020 · Randnotiz · br-07-ciabatta.md › plans.tag.steps[1].note | ich setze immer deutlich mehr an. wenn ich 120 g brauche, mache ich etwa 200 g. im glas bleibt immer was hängen, und so reicht es noch für den nächsten starter. | Entwurf |
| Arbeitsplan „An einem Tag“ · 030 · Arbeitsgang · br-07-ciabatta.md › plans.tag.steps[2].text | Mehl mit 370 g Wasser mischen und ruhen lassen (Autolyse). Starter und Salz kommen noch nicht dazu. | Entwurf |
| Arbeitsplan „An einem Tag“ · 030 · Dauer · br-07-ciabatta.md › plans.tag.steps[2].duration | 45 min | Entwurf |
| Arbeitsplan „An einem Tag“ · 030 · Randnotiz · br-07-ciabatta.md › plans.tag.steps[2].note | autolyse lasse ich meistens weg. der starter kommt bei mir direkt mit rein. | Entwurf |
| Arbeitsplan „An einem Tag“ · 040 · Arbeitsgang · br-07-ciabatta.md › plans.tag.steps[3].text | Starter einarbeiten. | Entwurf |
| Arbeitsplan „An einem Tag“ · 050 · Arbeitsgang · br-07-ciabatta.md › plans.tag.steps[4].text | Salz mit den restlichen 30 g Wasser einarbeiten. | Entwurf |
| Arbeitsplan „An einem Tag“ · 050 · Randnotiz · br-07-ciabatta.md › plans.tag.steps[4].note | das salz gebe ich meistens direkt vor dem ersten falten dazu. das verteilt sich dann schon. | Entwurf |
| Arbeitsplan „An einem Tag“ · Phase ab 060 · br-07-ciabatta.md › plans.tag.steps[5].phase | Mittags | Entwurf |
| Arbeitsplan „An einem Tag“ · 060 · Arbeitsgang · br-07-ciabatta.md › plans.tag.steps[5].text | Stockgare mit 4–5 Runden Dehnen und Falten im Abstand von 30 min, mit nassen Händen. Dann weiter gehen lassen, bis der Teig etwa +70 % Volumen hat. Das Volumen zählt, nicht die Uhr. Ist es kühl, dauert es länger. Die Zeit zählt ab dem Starter. | Entwurf |
| Arbeitsplan „An einem Tag“ · 060 · Dauer · br-07-ciabatta.md › plans.tag.steps[5].duration | 6 h | Entwurf |
| Arbeitsplan „An einem Tag“ · 060 · Randnotiz · br-07-ciabatta.md › plans.tag.steps[5].note | nasse hände, sonst klebt alles. | Entwurf |
| Arbeitsplan „An einem Tag“ · 060 · zweite Randnotiz · br-07-ciabatta.md › plans.tag.steps[5].extraNote | meistens ist die erste runde nur dehnen, danach mache ich coil folds, je nachdem wie weit der teig schon ist. | Entwurf |
| Arbeitsplan „An einem Tag“ · Phase ab 070 · br-07-ciabatta.md › plans.tag.steps[6].phase | Nachmittags | Entwurf |
| Arbeitsplan „An einem Tag“ · 070 · Arbeitsgang · br-07-ciabatta.md › plans.tag.steps[6].text | Den Teig auf eine stark bemehlte Fläche kippen und nicht entgasen. In 2 Streifen teilen, auf Backpapier heben und leicht in die Länge ziehen. Ruhen lassen. | Entwurf |
| Arbeitsplan „An einem Tag“ · 070 · Arbeitsgang bei 2× · br-07-ciabatta.md › plans.tag.steps[6].textByFactor | Den Teig auf eine stark bemehlte Fläche kippen und nicht entgasen. In 4 Streifen teilen, auf Backpapier heben und leicht in die Länge ziehen. Ruhen lassen. | Entwurf |
| Arbeitsplan „An einem Tag“ · 070 · Arbeitsgang bei 0,5× · br-07-ciabatta.md › plans.tag.steps[6].textByFactor | Den Teig auf eine stark bemehlte Fläche kippen und nicht entgasen. Auf Backpapier heben und leicht in die Länge ziehen. Ruhen lassen. | Entwurf |
| Arbeitsplan „An einem Tag“ · 070 · Arbeitsgang bei 0,75× · br-07-ciabatta.md › plans.tag.steps[6].textByFactor | Den Teig auf eine stark bemehlte Fläche kippen und nicht entgasen. Auf Backpapier heben und leicht in die Länge ziehen. Ruhen lassen. | Entwurf |
| Arbeitsplan „An einem Tag“ · 070 · Arbeitsgang bei 1,5× · br-07-ciabatta.md › plans.tag.steps[6].textByFactor | Den Teig auf eine stark bemehlte Fläche kippen und nicht entgasen. In 3 Streifen teilen, auf Backpapier heben und leicht in die Länge ziehen. Ruhen lassen. | Entwurf |
| Arbeitsplan „An einem Tag“ · 070 · Dauer · br-07-ciabatta.md › plans.tag.steps[6].duration | 30–40 min | Entwurf |
| Arbeitsplan „An einem Tag“ · 070 · Randnotiz (nur bei 1×, 1,5×, 2×) · br-07-ciabatta.md › plans.tag.steps[6].note | nicht mehr formen, nur teilen. die luft soll im teig bleiben. | Entwurf |
| Arbeitsplan „An einem Tag“ · 080 · Arbeitsgang · br-07-ciabatta.md › plans.tag.steps[7].text | Den Ofen mit Blech und einer Schale Wasser auf 240 °C vorheizen, am besten schon während der Ruhezeit. Die Ciabattas mit dem Backpapier aufs heiße Blech setzen und 10 min mit Dampf backen. Dann die Wasserschale herausnehmen und 10–15 min fertig backen. | Entwurf |
| Arbeitsplan „An einem Tag“ · 080 · Dauer · br-07-ciabatta.md › plans.tag.steps[7].duration | 20–25 min | Entwurf |
| Arbeitsplan „An einem Tag“ · 090 · Arbeitsgang · br-07-ciabatta.md › plans.tag.steps[8].text | Auf dem Gitter auskühlen lassen. | Entwurf |
| Arbeitsplan „An einem Tag“ · 090 · Dauer · br-07-ciabatta.md › plans.tag.steps[8].duration | 30–40 min | Entwurf |
| Arbeitsplan „Über Nacht“ · Phase ab 010 · br-07-ciabatta.md › plans.nacht.steps[0].phase | Vorabend | Entwurf |
| Arbeitsplan „Über Nacht“ · 010 · Arbeitsgang · br-07-ciabatta.md › plans.nacht.steps[0].text | Starter aus dem Kühlschrank nehmen und füttern. | Entwurf |
| Arbeitsplan „Über Nacht“ · 010 · Dauer · br-07-ciabatta.md › plans.nacht.steps[0].duration | 5 min | Entwurf |
| Arbeitsplan „Über Nacht“ · Phase ab 020 · br-07-ciabatta.md › plans.nacht.steps[1].phase | Morgens | Entwurf |
| Arbeitsplan „Über Nacht“ · 020 · Arbeitsgang · br-07-ciabatta.md › plans.nacht.steps[1].text | Starter füttern, etwas mehr ansetzen als das Rezept braucht (so bleibt genug für einen frischen Starter übrig), warten, bis er verdoppelt ist. | Entwurf |
| Arbeitsplan „Über Nacht“ · 020 · Dauer · br-07-ciabatta.md › plans.nacht.steps[1].duration | 3–6 h | Entwurf |
| Arbeitsplan „Über Nacht“ · 020 · Randnotiz · br-07-ciabatta.md › plans.nacht.steps[1].note | ich setze immer deutlich mehr an. wenn ich 120 g brauche, mache ich etwa 200 g. im glas bleibt immer was hängen, und so reicht es noch für den nächsten starter. | Entwurf |
| Arbeitsplan „Über Nacht“ · 030 · Arbeitsgang · br-07-ciabatta.md › plans.nacht.steps[2].text | Mehl mit 370 g Wasser mischen und ruhen lassen (Autolyse). Starter und Salz kommen noch nicht dazu. | Entwurf |
| Arbeitsplan „Über Nacht“ · 030 · Dauer · br-07-ciabatta.md › plans.nacht.steps[2].duration | 45 min | Entwurf |
| Arbeitsplan „Über Nacht“ · 030 · Randnotiz · br-07-ciabatta.md › plans.nacht.steps[2].note | autolyse lasse ich meistens weg. der starter kommt bei mir direkt mit rein. | Entwurf |
| Arbeitsplan „Über Nacht“ · 040 · Arbeitsgang · br-07-ciabatta.md › plans.nacht.steps[3].text | Starter einarbeiten. | Entwurf |
| Arbeitsplan „Über Nacht“ · 050 · Arbeitsgang · br-07-ciabatta.md › plans.nacht.steps[4].text | Salz mit den restlichen 30 g Wasser einarbeiten. | Entwurf |
| Arbeitsplan „Über Nacht“ · 050 · Randnotiz · br-07-ciabatta.md › plans.nacht.steps[4].note | das salz gebe ich meistens direkt vor dem ersten falten dazu. das verteilt sich dann schon. | Entwurf |
| Arbeitsplan „Über Nacht“ · Phase ab 060 · br-07-ciabatta.md › plans.nacht.steps[5].phase | Mittags | Entwurf |
| Arbeitsplan „Über Nacht“ · 060 · Arbeitsgang · br-07-ciabatta.md › plans.nacht.steps[5].text | Stockgare mit 4–5 Runden Dehnen und Falten im Abstand von 30 min, mit nassen Händen. Sie läuft hier nur bis etwa +40 % Volumen. Die Zeit zählt ab dem Starter. | Entwurf |
| Arbeitsplan „Über Nacht“ · 060 · Dauer · br-07-ciabatta.md › plans.nacht.steps[5].duration | 3–4 h | Entwurf |
| Arbeitsplan „Über Nacht“ · 060 · Randnotiz · br-07-ciabatta.md › plans.nacht.steps[5].note | nasse hände, sonst klebt alles. | Entwurf |
| Arbeitsplan „Über Nacht“ · 060 · zweite Randnotiz · br-07-ciabatta.md › plans.nacht.steps[5].extraNote | meistens ist die erste runde nur dehnen, danach mache ich coil folds, je nachdem wie weit der teig schon ist. | Entwurf |
| Arbeitsplan „Über Nacht“ · 070 · Arbeitsgang · br-07-ciabatta.md › plans.nacht.steps[6].text | Den Teig in der Schüssel abdecken und in den Kühlschrank stellen. | Entwurf |
| Arbeitsplan „Über Nacht“ · 070 · Dauer · br-07-ciabatta.md › plans.nacht.steps[6].duration | 12–16 h | Entwurf |
| Arbeitsplan „Über Nacht“ · 070 · Randnotiz · br-07-ciabatta.md › plans.nacht.steps[6].note | schüssel einölen, damit der teig am morgen gut rausrutscht. | Entwurf |
| Arbeitsplan „Über Nacht“ · Phase ab 080 · br-07-ciabatta.md › plans.nacht.steps[7].phase | Tag 2 | Entwurf |
| Arbeitsplan „Über Nacht“ · 080 · Arbeitsgang · br-07-ciabatta.md › plans.nacht.steps[7].text | Den Teig aus dem Kühlschrank nehmen und bei Raumtemperatur stehen lassen, damit er nicht mehr kalt ist. | Entwurf |
| Arbeitsplan „Über Nacht“ · 080 · Dauer · br-07-ciabatta.md › plans.nacht.steps[7].duration | 1–2 h | Entwurf |
| Arbeitsplan „Über Nacht“ · 090 · Arbeitsgang · br-07-ciabatta.md › plans.nacht.steps[8].text | Den Teig auf eine stark bemehlte Fläche kippen und nicht entgasen. In 2 Streifen teilen, auf Backpapier heben und leicht in die Länge ziehen. Ruhen lassen. | Entwurf |
| Arbeitsplan „Über Nacht“ · 090 · Arbeitsgang bei 2× · br-07-ciabatta.md › plans.nacht.steps[8].textByFactor | Den Teig auf eine stark bemehlte Fläche kippen und nicht entgasen. In 4 Streifen teilen, auf Backpapier heben und leicht in die Länge ziehen. Ruhen lassen. | Entwurf |
| Arbeitsplan „Über Nacht“ · 090 · Arbeitsgang bei 0,5× · br-07-ciabatta.md › plans.nacht.steps[8].textByFactor | Den Teig auf eine stark bemehlte Fläche kippen und nicht entgasen. Auf Backpapier heben und leicht in die Länge ziehen. Ruhen lassen. | Entwurf |
| Arbeitsplan „Über Nacht“ · 090 · Arbeitsgang bei 0,75× · br-07-ciabatta.md › plans.nacht.steps[8].textByFactor | Den Teig auf eine stark bemehlte Fläche kippen und nicht entgasen. Auf Backpapier heben und leicht in die Länge ziehen. Ruhen lassen. | Entwurf |
| Arbeitsplan „Über Nacht“ · 090 · Arbeitsgang bei 1,5× · br-07-ciabatta.md › plans.nacht.steps[8].textByFactor | Den Teig auf eine stark bemehlte Fläche kippen und nicht entgasen. In 3 Streifen teilen, auf Backpapier heben und leicht in die Länge ziehen. Ruhen lassen. | Entwurf |
| Arbeitsplan „Über Nacht“ · 090 · Dauer · br-07-ciabatta.md › plans.nacht.steps[8].duration | 30–40 min | Entwurf |
| Arbeitsplan „Über Nacht“ · 090 · Randnotiz (nur bei 1×, 1,5×, 2×) · br-07-ciabatta.md › plans.nacht.steps[8].note | nicht mehr formen, nur teilen. die luft soll im teig bleiben. | Entwurf |
| Arbeitsplan „Über Nacht“ · 100 · Arbeitsgang · br-07-ciabatta.md › plans.nacht.steps[9].text | Den Ofen mit Blech und einer Schale Wasser auf 240 °C vorheizen, am besten schon während der Ruhezeit. Die Ciabattas mit dem Backpapier aufs heiße Blech setzen und 10 min mit Dampf backen. Dann die Wasserschale herausnehmen und 10–15 min fertig backen. | Entwurf |
| Arbeitsplan „Über Nacht“ · 100 · Dauer · br-07-ciabatta.md › plans.nacht.steps[9].duration | 20–25 min | Entwurf |
| Arbeitsplan „Über Nacht“ · 110 · Arbeitsgang · br-07-ciabatta.md › plans.nacht.steps[10].text | Auf dem Gitter auskühlen lassen. | Entwurf |
| Arbeitsplan „Über Nacht“ · 110 · Dauer · br-07-ciabatta.md › plans.nacht.steps[10].duration | 30–40 min | Entwurf |
| Zeitplan „An einem Tag“ · Tagesnamen unter der Leiste (aus dem Start vorabend 21:00) · br-07-ciabatta.md › plans.tag.schedule.start | vorabend / tag 1 | fertig |
| Zeitplan „An einem Tag“ · Abschnitt 1 (Name / Dauer) · br-07-ciabatta.md › plans.tag.schedule.segments[0] | starter / über nacht | Entwurf |
| Zeitplan „An einem Tag“ · Abschnitt 2 (Name / Dauer) · br-07-ciabatta.md › plans.tag.schedule.segments[1] | starter / 3–6 h | Entwurf |
| Zeitplan „An einem Tag“ · Abschnitt 3 (Name / Dauer) · br-07-ciabatta.md › plans.tag.schedule.segments[2] | autolyse / 45 min | Entwurf |
| Zeitplan „An einem Tag“ · Abschnitt 4 (Name / Dauer) · br-07-ciabatta.md › plans.tag.schedule.segments[3] | stockgare / 6 h | Entwurf |
| Zeitplan „An einem Tag“ · Abschnitt 5 (Name / Dauer) · br-07-ciabatta.md › plans.tag.schedule.segments[4] | ruhen / 30–40 min | Entwurf |
| Zeitplan „An einem Tag“ · Abschnitt 6 (Name / Dauer) · br-07-ciabatta.md › plans.tag.schedule.segments[5] | ofen / 20–25 min | Entwurf |
| Zeitplan „An einem Tag“ · Abschnitt 7 (Name / Dauer) · br-07-ciabatta.md › plans.tag.schedule.segments[6] | auskühlen / 30–40 min | Entwurf |
| Zeitplan „An einem Tag“ · Handgriff 1 · br-07-ciabatta.md › plans.tag.schedule.notes[0] | starter raus, füttern | Entwurf |
| Zeitplan „An einem Tag“ · Handgriff 2 · br-07-ciabatta.md › plans.tag.schedule.notes[1] | nochmal füttern | Entwurf |
| Zeitplan „An einem Tag“ · Handgriff 3 · br-07-ciabatta.md › plans.tag.schedule.notes[2] | mehl + wasser mischen | Entwurf |
| Zeitplan „An einem Tag“ · Handgriff 4 · br-07-ciabatta.md › plans.tag.schedule.notes[3] | starter + salz rein | Entwurf |
| Zeitplan „An einem Tag“ · Handgriff 5 · br-07-ciabatta.md › plans.tag.schedule.notes[4] | falten, nasse hände | Entwurf |
| Zeitplan „An einem Tag“ · Handgriff 6 (nur bei 1×, 1,5×, 2×) · br-07-ciabatta.md › plans.tag.schedule.notes[5] | teilen | Entwurf |
| Zeitplan „An einem Tag“ · Handgriff 7 · br-07-ciabatta.md › plans.tag.schedule.notes[6] | ab in den ofen | Entwurf |
| Zeitplan „Über Nacht“ · Tagesnamen unter der Leiste (aus dem Start vorabend 18:00) · br-07-ciabatta.md › plans.nacht.schedule.start | vorabend / tag 1 / tag 2 | fertig |
| Zeitplan „Über Nacht“ · Abschnitt 1 (Name / Dauer) · br-07-ciabatta.md › plans.nacht.schedule.segments[0] | starter / über nacht | Entwurf |
| Zeitplan „Über Nacht“ · Abschnitt 2 (Name / Dauer) · br-07-ciabatta.md › plans.nacht.schedule.segments[1] | starter / 3–6 h | Entwurf |
| Zeitplan „Über Nacht“ · Abschnitt 3 (Name / Dauer) · br-07-ciabatta.md › plans.nacht.schedule.segments[2] | autolyse / 45 min | Entwurf |
| Zeitplan „Über Nacht“ · Abschnitt 4 (Name / Dauer) · br-07-ciabatta.md › plans.nacht.schedule.segments[3] | stockgare / 3–4 h | Entwurf |
| Zeitplan „Über Nacht“ · Abschnitt 5 (Name / Dauer) · br-07-ciabatta.md › plans.nacht.schedule.segments[4] | kühlschrank / 12–16 h | Entwurf |
| Zeitplan „Über Nacht“ · Abschnitt 6 (Name / Dauer) · br-07-ciabatta.md › plans.nacht.schedule.segments[5] | akklimatisieren / 1–2 h | Entwurf |
| Zeitplan „Über Nacht“ · Abschnitt 7 (Name / Dauer) · br-07-ciabatta.md › plans.nacht.schedule.segments[6] | ruhen / 30–40 min | Entwurf |
| Zeitplan „Über Nacht“ · Abschnitt 8 (Name / Dauer) · br-07-ciabatta.md › plans.nacht.schedule.segments[7] | ofen / 20–25 min | Entwurf |
| Zeitplan „Über Nacht“ · Abschnitt 9 (Name / Dauer) · br-07-ciabatta.md › plans.nacht.schedule.segments[8] | auskühlen / 30–40 min | Entwurf |
| Zeitplan „Über Nacht“ · Handgriff 1 · br-07-ciabatta.md › plans.nacht.schedule.notes[0] | starter raus, füttern | Entwurf |
| Zeitplan „Über Nacht“ · Handgriff 2 · br-07-ciabatta.md › plans.nacht.schedule.notes[1] | nochmal füttern | Entwurf |
| Zeitplan „Über Nacht“ · Handgriff 3 · br-07-ciabatta.md › plans.nacht.schedule.notes[2] | mehl + wasser mischen | Entwurf |
| Zeitplan „Über Nacht“ · Handgriff 4 · br-07-ciabatta.md › plans.nacht.schedule.notes[3] | starter + salz rein | Entwurf |
| Zeitplan „Über Nacht“ · Handgriff 5 · br-07-ciabatta.md › plans.nacht.schedule.notes[4] | falten, nasse hände | Entwurf |
| Zeitplan „Über Nacht“ · Handgriff 6 · br-07-ciabatta.md › plans.nacht.schedule.notes[5] | abdecken, kühlschrank | Entwurf |
| Zeitplan „Über Nacht“ · Handgriff 7 (nur bei 1×, 1,5×, 2×) · br-07-ciabatta.md › plans.nacht.schedule.notes[6] | teilen | Entwurf |
| Zeitplan „Über Nacht“ · Handgriff 8 · br-07-ciabatta.md › plans.nacht.schedule.notes[7] | ab in den ofen | Entwurf |
| PDF-Bereich · Vorschaubild, vorgelesen · rezepte/[slug].astro | Vorschau: erste Seite des Rezept-PDFs Ciabatta | fertig |
| Knopf zur FAQ der Startseite (Seitenleiste, mobil nach dem Arbeitsplan) · LessonsLink.astro | ? / Noch Fragen? → | fertig |

## PDF

Das Rezept-PDF (ein A4-Blatt, das Zeichnungsblatt der Nachtrunde N6-A; Valentin, 2026-12-22: „Zeichnungsblatt A übernehmen, nur diese eine Version“). Pro Rezept gibt es ein Blatt je Mehl, Plan und Menge (0,5×, 0,75×, 1×, 1,5×, 2×); alle Blätter entstehen aus denselben Daten wie die Rezeptseite. Oben der Name des Brotes (bei Rezepten mit benannten Varianten der Name der Variante, z. B. „Pain de Campagne“), darunter der Untertitel. Links der Arbeitsplan als Tabelle: Phase, Arbeitsgang-Nummer, die kurze PDF-Zeile („pdf“ im Rezept) und die Dauer, dazu die Randnotizen in der Hand, so viele wie auf das Blatt passen (von oben). Rechts die Brotzeichnung mit Maß, die Stückliste, ein Feld „notizen“ aus Millimeterpapier und das Schriftfeld. Unten der Beispiel-Zeitplan. Unten steht pro Rezept das Standard-Blatt (erstes Mehl, erster Plan, 1×).

221 Texte: 28 fertig, 193 Entwurf, 0 TODO(valentin).

| Ort/Feld | Aktueller Text | Status |
| --- | --- | --- |
| Allgemein · Dateititel · pdf/[sheet].astro | ‹Brotname› (PDF) · pH4 | fertig |
| Allgemein · Wortmarke im Schriftfeld · DrawingSheet.astro | pH4 | fertig |
| Allgemein · Arbeitsplan · Überschrift · DrawingSheet.astro | Arbeitsplan | fertig |
| Allgemein · Arbeitsplan · Spaltenköpfe · DrawingSheet.astro | phase / ag / arbeitsgang / dauer | Entwurf |
| Allgemein · Stückliste · Überschrift · DrawingSheet.astro | Stückliste | fertig |
| Allgemein · Feld für eigene Notizen · DrawingSheet.astro | notizen | Entwurf |
| Allgemein · Schriftfeld · Feldnamen · DrawingSheet.astro (mehl nur bei Rezepten mit Mehl-Auswahl wie BR-02) | objekt / blatt / stand / mehl / plan / dauer / menge | Entwurf |
| Allgemein · Zeitplan · Überschrift · DrawingSheet.astro | beispiel-zeitplan | fertig |
| Allgemein · Schlusssatz (klein geschrieben) · site.ts › SITE_NOTES.closing | geh nach dem teig, nicht nach der uhr. | fertig (bestätigen) |
| Allgemein · Unterschrift · DrawingSheet.astro | – Valentin, ‹MM/JJ› | fertig |
| BR-01 Weizenbrot („Über Nacht“, 1×) · Code / Name des Brotes · pdf/[sheet].astro aus br-01-weizenbrot.md | BR-01 / Pain de Campagne | fertig |
| BR-01 Weizenbrot („Über Nacht“, 1×) · Untertitel · pdf/[sheet].astro aus br-01-weizenbrot.md | Krachende Kruste, offene Krume und gerade so viel Säure, dass man es merkt. | fertig |
| BR-01 Weizenbrot („Über Nacht“, 1×) · Stückliste · Zeile 01 (Zutat / Menge) · pdf/[sheet].astro aus br-01-weizenbrot.md | Weizenmehl T65 / 290 g | Entwurf |
| BR-01 Weizenbrot („Über Nacht“, 1×) · Stückliste · Zeile 02 (Zutat / Menge) · pdf/[sheet].astro aus br-01-weizenbrot.md | Weizenmehl T55 / 285 g | Entwurf |
| BR-01 Weizenbrot („Über Nacht“, 1×) · Stückliste · Zeile 03 (Zutat / Menge) · pdf/[sheet].astro aus br-01-weizenbrot.md | Wasser / 365 g | Entwurf |
| BR-01 Weizenbrot („Über Nacht“, 1×) · Stückliste · Zeile 04 (Zutat / Menge) · pdf/[sheet].astro aus br-01-weizenbrot.md | Starter / 120 g | Entwurf |
| BR-01 Weizenbrot („Über Nacht“, 1×) · Stückliste · Zeile 05 (Zutat / Menge) · pdf/[sheet].astro aus br-01-weizenbrot.md | Salz / 11 g | Entwurf |
| BR-01 Weizenbrot („Über Nacht“, 1×) · Schriftfeld · pdf/[sheet].astro aus br-01-weizenbrot.md | blatt: BR-01 / stand: 12/2026 / plan: über nacht / dauer: ca. 23 h / menge: 1 laib / hydration: 67 % | Entwurf |
| BR-01 Weizenbrot („Über Nacht“, 1×) · Phase ab Arbeitsgang 010 · pdf/[sheet].astro aus br-01-weizenbrot.md | vorabend | Entwurf |
| BR-01 Weizenbrot („Über Nacht“, 1×) · Arbeitsgang 010 · pdf/[sheet].astro aus br-01-weizenbrot.md | starter raus, füttern (5 min) | Entwurf |
| BR-01 Weizenbrot („Über Nacht“, 1×) · Phase ab Arbeitsgang 020 · pdf/[sheet].astro aus br-01-weizenbrot.md | morgens | Entwurf |
| BR-01 Weizenbrot („Über Nacht“, 1×) · Arbeitsgang 020 · pdf/[sheet].astro aus br-01-weizenbrot.md | starter füttern, etwas mehr ansetzen, bis verdoppelt (3–6 h) | Entwurf |
| BR-01 Weizenbrot („Über Nacht“, 1×) · Phase ab Arbeitsgang 030 · pdf/[sheet].astro aus br-01-weizenbrot.md | mittags | Entwurf |
| BR-01 Weizenbrot („Über Nacht“, 1×) · Arbeitsgang 030 · pdf/[sheet].astro aus br-01-weizenbrot.md | mehl + wasser mischen (autolyse), noch ohne starter + salz (45 min) | Entwurf |
| BR-01 Weizenbrot („Über Nacht“, 1×) · Arbeitsgang 040 · pdf/[sheet].astro aus br-01-weizenbrot.md | starter einarbeiten | Entwurf |
| BR-01 Weizenbrot („Über Nacht“, 1×) · Arbeitsgang 050 · pdf/[sheet].astro aus br-01-weizenbrot.md | salz einarbeiten | Entwurf |
| BR-01 Weizenbrot („Über Nacht“, 1×) · Phase ab Arbeitsgang 060 · pdf/[sheet].astro aus br-01-weizenbrot.md | nachmittags | Entwurf |
| BR-01 Weizenbrot („Über Nacht“, 1×) · Arbeitsgang 060 · pdf/[sheet].astro aus br-01-weizenbrot.md | stockgare, 3–4× falten alle 30 min (dehnen, dann coil folds), bis +50 % (ab starter) (5–6 h) | Entwurf |
| BR-01 Weizenbrot („Über Nacht“, 1×) · Phase ab Arbeitsgang 070 · pdf/[sheet].astro aus br-01-weizenbrot.md | abends | Entwurf |
| BR-01 Weizenbrot („Über Nacht“, 1×) · Arbeitsgang 070 · pdf/[sheet].astro aus br-01-weizenbrot.md | vorformen, 20 min ruhen, straff formen, naht oben in den gärkorb, vernähen (40 min) | Entwurf |
| BR-01 Weizenbrot („Über Nacht“, 1×) · Arbeitsgang 080 · pdf/[sheet].astro aus br-01-weizenbrot.md | abgedeckt in den kühlschrank (12–14 h) | Entwurf |
| BR-01 Weizenbrot („Über Nacht“, 1×) · Phase ab Arbeitsgang 090 · pdf/[sheet].astro aus br-01-weizenbrot.md | tag 2 | Entwurf |
| BR-01 Weizenbrot („Über Nacht“, 1×) · Arbeitsgang 090 · pdf/[sheet].astro aus br-01-weizenbrot.md | topf 45 min auf 250 °C vorheizen / topf und teig bemehlen, kalt in den topf stürzen, 1 cm einschneiden / 20 min mit deckel 250 °C / 20–25 min ohne deckel 220 °C | Entwurf |
| BR-01 Weizenbrot („Über Nacht“, 1×) · Arbeitsgang 100 · pdf/[sheet].astro aus br-01-weizenbrot.md | auf dem gitter auskühlen (mind. 2 h) | Entwurf |
| BR-01 Weizenbrot („Über Nacht“, 1×) · Randnotiz 1 · pdf/[sheet].astro aus br-01-weizenbrot.md | ich setze immer deutlich mehr an. wenn ich 120 g brauche, mache ich etwa 200 g. im glas bleibt immer was hängen, und so reicht es noch für den nächsten starter. | Entwurf |
| BR-01 Weizenbrot („Über Nacht“, 1×) · Randnotiz 2 · pdf/[sheet].astro aus br-01-weizenbrot.md | autolyse lasse ich meistens weg. der starter kommt bei mir direkt mit rein. | Entwurf |
| BR-01 Weizenbrot („Über Nacht“, 1×) · Randnotiz 3 · pdf/[sheet].astro aus br-01-weizenbrot.md | das salz gebe ich meistens direkt vor dem ersten falten dazu. das verteilt sich dann schon. | Entwurf |
| BR-01 Weizenbrot („Über Nacht“, 1×) · Randnotiz 4 · pdf/[sheet].astro aus br-01-weizenbrot.md | meistens ist die erste runde nur dehnen, danach mache ich coil folds, je nachdem wie weit der teig schon ist. | Entwurf |
| BR-01 Weizenbrot („Über Nacht“, 1×) · Unterschrift · pdf/[sheet].astro aus br-01-weizenbrot.md | – Valentin, 12/26 | fertig |
| BR-02 Halbvollkornbrot („Über Nacht“, 1×) · Code / Name des Brotes · pdf/[sheet].astro aus br-02-halbvollkornbrot.md | BR-02 / Halbvollkornbrot | fertig |
| BR-02 Halbvollkornbrot („Über Nacht“, 1×) · Untertitel · pdf/[sheet].astro aus br-02-halbvollkornbrot.md | Saftige Krume und volles Getreidearoma. Ein rustikales Brot, das lange satt hält und tagelang frisch bleibt. | fertig |
| BR-02 Halbvollkornbrot („Über Nacht“, 1×) · Stückliste · Zeile 01 (Zutat / Menge) · pdf/[sheet].astro aus br-02-halbvollkornbrot.md | Weizenmehl T65/T55/550 S-Fit / 285 g | Entwurf |
| BR-02 Halbvollkornbrot („Über Nacht“, 1×) · Stückliste · Zeile 02 (Zutat / Menge) · pdf/[sheet].astro aus br-02-halbvollkornbrot.md | Weizenvollkornmehl / 290 g | Entwurf |
| BR-02 Halbvollkornbrot („Über Nacht“, 1×) · Stückliste · Zeile 03 (Zutat / Menge) · pdf/[sheet].astro aus br-02-halbvollkornbrot.md | Wasser / 395 g | Entwurf |
| BR-02 Halbvollkornbrot („Über Nacht“, 1×) · Stückliste · Zeile 04 (Zutat / Menge) · pdf/[sheet].astro aus br-02-halbvollkornbrot.md | Starter / 120 g | Entwurf |
| BR-02 Halbvollkornbrot („Über Nacht“, 1×) · Stückliste · Zeile 05 (Zutat / Menge) · pdf/[sheet].astro aus br-02-halbvollkornbrot.md | Salz / 11 g | Entwurf |
| BR-02 Halbvollkornbrot („Über Nacht“, 1×) · Schriftfeld · pdf/[sheet].astro aus br-02-halbvollkornbrot.md | blatt: BR-02 / stand: 12/2026 / mehl: hell mit weizen / plan: über nacht / dauer: ca. 23 h / menge: 1 laib / hydration: 72 % / vollkorn: ca. 55 % | Entwurf |
| BR-02 Halbvollkornbrot („Über Nacht“, 1×) · Phase ab Arbeitsgang 010 · pdf/[sheet].astro aus br-02-halbvollkornbrot.md | vorabend | Entwurf |
| BR-02 Halbvollkornbrot („Über Nacht“, 1×) · Arbeitsgang 010 · pdf/[sheet].astro aus br-02-halbvollkornbrot.md | starter raus, füttern (5 min) | Entwurf |
| BR-02 Halbvollkornbrot („Über Nacht“, 1×) · Phase ab Arbeitsgang 020 · pdf/[sheet].astro aus br-02-halbvollkornbrot.md | morgens | Entwurf |
| BR-02 Halbvollkornbrot („Über Nacht“, 1×) · Arbeitsgang 020 · pdf/[sheet].astro aus br-02-halbvollkornbrot.md | starter füttern, etwas mehr ansetzen, bis verdoppelt (3–6 h) | Entwurf |
| BR-02 Halbvollkornbrot („Über Nacht“, 1×) · Phase ab Arbeitsgang 030 · pdf/[sheet].astro aus br-02-halbvollkornbrot.md | mittags | Entwurf |
| BR-02 Halbvollkornbrot („Über Nacht“, 1×) · Arbeitsgang 030 · pdf/[sheet].astro aus br-02-halbvollkornbrot.md | mehl + wasser mischen (autolyse), noch ohne starter + salz (45 min) | Entwurf |
| BR-02 Halbvollkornbrot („Über Nacht“, 1×) · Arbeitsgang 040 · pdf/[sheet].astro aus br-02-halbvollkornbrot.md | starter einarbeiten | Entwurf |
| BR-02 Halbvollkornbrot („Über Nacht“, 1×) · Arbeitsgang 050 · pdf/[sheet].astro aus br-02-halbvollkornbrot.md | salz einarbeiten | Entwurf |
| BR-02 Halbvollkornbrot („Über Nacht“, 1×) · Phase ab Arbeitsgang 060 · pdf/[sheet].astro aus br-02-halbvollkornbrot.md | nachmittags | Entwurf |
| BR-02 Halbvollkornbrot („Über Nacht“, 1×) · Arbeitsgang 060 · pdf/[sheet].astro aus br-02-halbvollkornbrot.md | stockgare, 3× sanft falten alle 30 min (dehnen, dann coil folds), bis +30–40 % (ab starter) (4–5 h) | Entwurf |
| BR-02 Halbvollkornbrot („Über Nacht“, 1×) · Phase ab Arbeitsgang 070 · pdf/[sheet].astro aus br-02-halbvollkornbrot.md | abends | Entwurf |
| BR-02 Halbvollkornbrot („Über Nacht“, 1×) · Arbeitsgang 070 · pdf/[sheet].astro aus br-02-halbvollkornbrot.md | vorformen, 20 min ruhen, straff formen, naht oben in den gärkorb, vernähen (40 min) | Entwurf |
| BR-02 Halbvollkornbrot („Über Nacht“, 1×) · Arbeitsgang 080 · pdf/[sheet].astro aus br-02-halbvollkornbrot.md | abgedeckt in den kühlschrank (12–14 h) | Entwurf |
| BR-02 Halbvollkornbrot („Über Nacht“, 1×) · Phase ab Arbeitsgang 090 · pdf/[sheet].astro aus br-02-halbvollkornbrot.md | tag 2 | Entwurf |
| BR-02 Halbvollkornbrot („Über Nacht“, 1×) · Arbeitsgang 090 · pdf/[sheet].astro aus br-02-halbvollkornbrot.md | topf 45 min auf 250 °C vorheizen / topf und teig bemehlen, kalt in den topf stürzen, 1 cm einschneiden / 20 min mit deckel 250 °C / 25–30 min ohne deckel 220 °C | Entwurf |
| BR-02 Halbvollkornbrot („Über Nacht“, 1×) · Arbeitsgang 100 · pdf/[sheet].astro aus br-02-halbvollkornbrot.md | auf dem gitter auskühlen (mind. 2 h) | Entwurf |
| BR-02 Halbvollkornbrot („Über Nacht“, 1×) · Randnotiz 1 · pdf/[sheet].astro aus br-02-halbvollkornbrot.md | ich setze immer deutlich mehr an. wenn ich 120 g brauche, mache ich etwa 200 g. im glas bleibt immer was hängen, und so reicht es noch für den nächsten starter. | Entwurf |
| BR-02 Halbvollkornbrot („Über Nacht“, 1×) · Randnotiz 2 · pdf/[sheet].astro aus br-02-halbvollkornbrot.md | autolyse lasse ich meistens weg. der starter kommt bei mir direkt mit rein. | Entwurf |
| BR-02 Halbvollkornbrot („Über Nacht“, 1×) · Randnotiz 3 · pdf/[sheet].astro aus br-02-halbvollkornbrot.md | das salz gebe ich meistens direkt vor dem ersten falten dazu. das verteilt sich dann schon. | Entwurf |
| BR-02 Halbvollkornbrot („Über Nacht“, 1×) · Randnotiz 4 · pdf/[sheet].astro aus br-02-halbvollkornbrot.md | meistens ist die erste runde nur dehnen, danach mache ich coil folds, je nachdem wie weit der teig schon ist. | Entwurf |
| BR-02 Halbvollkornbrot („Über Nacht“, 1×) · Unterschrift · pdf/[sheet].astro aus br-02-halbvollkornbrot.md | – Valentin, 12/26 | fertig |
| BR-03 Weizenroggenbrot („Über Nacht“, 1×) · Code / Name des Brotes · pdf/[sheet].astro aus br-03-weizenroggenbrot.md | BR-03 / Mischbrot | fertig |
| BR-03 Weizenroggenbrot („Über Nacht“, 1×) · Untertitel · pdf/[sheet].astro aus br-03-weizenroggenbrot.md | Knapp 20 % Roggen. Etwas säuerlicher, kräftiger und bleibt länger frisch. | fertig |
| BR-03 Weizenroggenbrot („Über Nacht“, 1×) · Stückliste · Zeile 01 (Zutat / Menge) · pdf/[sheet].astro aus br-03-weizenroggenbrot.md | Weizenmehl T65/T55/550 S-Fit / 460 g | Entwurf |
| BR-03 Weizenroggenbrot („Über Nacht“, 1×) · Stückliste · Zeile 02 (Zutat / Menge) · pdf/[sheet].astro aus br-03-weizenroggenbrot.md | Roggenvollkornmehl / 115 g | Entwurf |
| BR-03 Weizenroggenbrot („Über Nacht“, 1×) · Stückliste · Zeile 03 (Zutat / Menge) · pdf/[sheet].astro aus br-03-weizenroggenbrot.md | Wasser / 390 g | Entwurf |
| BR-03 Weizenroggenbrot („Über Nacht“, 1×) · Stückliste · Zeile 04 (Zutat / Menge) · pdf/[sheet].astro aus br-03-weizenroggenbrot.md | Starter / 120 g | Entwurf |
| BR-03 Weizenroggenbrot („Über Nacht“, 1×) · Stückliste · Zeile 05 (Zutat / Menge) · pdf/[sheet].astro aus br-03-weizenroggenbrot.md | Salz / 11 g | Entwurf |
| BR-03 Weizenroggenbrot („Über Nacht“, 1×) · Schriftfeld · pdf/[sheet].astro aus br-03-weizenroggenbrot.md | blatt: BR-03 / stand: 12/2026 / plan: über nacht / dauer: ca. 23 h / menge: 1 laib / hydration: 71 % / vollkorn: ca. 28 % / davon roggen: ca. 18 % | Entwurf |
| BR-03 Weizenroggenbrot („Über Nacht“, 1×) · Phase ab Arbeitsgang 010 · pdf/[sheet].astro aus br-03-weizenroggenbrot.md | vorabend | Entwurf |
| BR-03 Weizenroggenbrot („Über Nacht“, 1×) · Arbeitsgang 010 · pdf/[sheet].astro aus br-03-weizenroggenbrot.md | starter raus, füttern (5 min) | Entwurf |
| BR-03 Weizenroggenbrot („Über Nacht“, 1×) · Phase ab Arbeitsgang 020 · pdf/[sheet].astro aus br-03-weizenroggenbrot.md | morgens | Entwurf |
| BR-03 Weizenroggenbrot („Über Nacht“, 1×) · Arbeitsgang 020 · pdf/[sheet].astro aus br-03-weizenroggenbrot.md | starter füttern, etwas mehr ansetzen, bis verdoppelt (3–6 h) | Entwurf |
| BR-03 Weizenroggenbrot („Über Nacht“, 1×) · Phase ab Arbeitsgang 030 · pdf/[sheet].astro aus br-03-weizenroggenbrot.md | mittags | Entwurf |
| BR-03 Weizenroggenbrot („Über Nacht“, 1×) · Arbeitsgang 030 · pdf/[sheet].astro aus br-03-weizenroggenbrot.md | mehl + wasser mischen (autolyse), noch ohne starter + salz (45 min) | Entwurf |
| BR-03 Weizenroggenbrot („Über Nacht“, 1×) · Arbeitsgang 040 · pdf/[sheet].astro aus br-03-weizenroggenbrot.md | starter einarbeiten | Entwurf |
| BR-03 Weizenroggenbrot („Über Nacht“, 1×) · Arbeitsgang 050 · pdf/[sheet].astro aus br-03-weizenroggenbrot.md | salz einarbeiten | Entwurf |
| BR-03 Weizenroggenbrot („Über Nacht“, 1×) · Phase ab Arbeitsgang 060 · pdf/[sheet].astro aus br-03-weizenroggenbrot.md | nachmittags | Entwurf |
| BR-03 Weizenroggenbrot („Über Nacht“, 1×) · Arbeitsgang 060 · pdf/[sheet].astro aus br-03-weizenroggenbrot.md | stockgare, 3–4× sanft falten alle 30 min (dehnen, dann coil folds), bis +40 % (ab starter) (4,5–5 h) | Entwurf |
| BR-03 Weizenroggenbrot („Über Nacht“, 1×) · Phase ab Arbeitsgang 070 · pdf/[sheet].astro aus br-03-weizenroggenbrot.md | abends | Entwurf |
| BR-03 Weizenroggenbrot („Über Nacht“, 1×) · Arbeitsgang 070 · pdf/[sheet].astro aus br-03-weizenroggenbrot.md | vorformen, 20 min ruhen, straff formen, naht oben in den gärkorb, vernähen (40 min) | Entwurf |
| BR-03 Weizenroggenbrot („Über Nacht“, 1×) · Arbeitsgang 080 · pdf/[sheet].astro aus br-03-weizenroggenbrot.md | abgedeckt in den kühlschrank (12–14 h) | Entwurf |
| BR-03 Weizenroggenbrot („Über Nacht“, 1×) · Phase ab Arbeitsgang 090 · pdf/[sheet].astro aus br-03-weizenroggenbrot.md | tag 2 | Entwurf |
| BR-03 Weizenroggenbrot („Über Nacht“, 1×) · Arbeitsgang 090 · pdf/[sheet].astro aus br-03-weizenroggenbrot.md | topf 45 min auf 250 °C vorheizen / topf und teig bemehlen, kalt in den topf stürzen, 1 cm einschneiden / 15–20 min mit deckel 250 °C / 25–30 min ohne deckel 220 °C | Entwurf |
| BR-03 Weizenroggenbrot („Über Nacht“, 1×) · Arbeitsgang 100 · pdf/[sheet].astro aus br-03-weizenroggenbrot.md | auf dem gitter auskühlen (mind. 2 h) | Entwurf |
| BR-03 Weizenroggenbrot („Über Nacht“, 1×) · Randnotiz 1 · pdf/[sheet].astro aus br-03-weizenroggenbrot.md | ich setze immer deutlich mehr an. wenn ich 120 g brauche, mache ich etwa 200 g. im glas bleibt immer was hängen, und so reicht es noch für den nächsten starter. | Entwurf |
| BR-03 Weizenroggenbrot („Über Nacht“, 1×) · Randnotiz 2 · pdf/[sheet].astro aus br-03-weizenroggenbrot.md | autolyse lasse ich meistens weg. der starter kommt bei mir direkt mit rein. | Entwurf |
| BR-03 Weizenroggenbrot („Über Nacht“, 1×) · Randnotiz 3 · pdf/[sheet].astro aus br-03-weizenroggenbrot.md | das salz gebe ich meistens direkt vor dem ersten falten dazu. das verteilt sich dann schon. | Entwurf |
| BR-03 Weizenroggenbrot („Über Nacht“, 1×) · Randnotiz 4 · pdf/[sheet].astro aus br-03-weizenroggenbrot.md | mit nassen händen arbeiten, roggen macht den teig klebriger. | Entwurf |
| BR-03 Weizenroggenbrot („Über Nacht“, 1×) · Unterschrift · pdf/[sheet].astro aus br-03-weizenroggenbrot.md | – Valentin, 12/26 | fertig |
| BR-04 Saatenbrot („Über Nacht“, 1×) · Code / Name des Brotes · pdf/[sheet].astro aus br-04-saatenbrot.md | BR-04 / Saatenbrot | fertig |
| BR-04 Saatenbrot („Über Nacht“, 1×) · Untertitel · pdf/[sheet].astro aus br-04-saatenbrot.md | Hanf und Leinsamen. Nussiges Aroma, saftige Krume und knusprige Leinsamen auf der Kruste. | fertig |
| BR-04 Saatenbrot („Über Nacht“, 1×) · Stückliste · Zeile 01 (Zutat / Menge) · pdf/[sheet].astro aus br-04-saatenbrot.md | Weizenmehl T65/T55/550 S-Fit / 475 g | Entwurf |
| BR-04 Saatenbrot („Über Nacht“, 1×) · Stückliste · Zeile 02 (Zutat / Menge) · pdf/[sheet].astro aus br-04-saatenbrot.md | Weizenvollkornmehl / 100 g | Entwurf |
| BR-04 Saatenbrot („Über Nacht“, 1×) · Stückliste · Zeile 03 (Zutat / Menge) · pdf/[sheet].astro aus br-04-saatenbrot.md | Wasser / 385 g | Entwurf |
| BR-04 Saatenbrot („Über Nacht“, 1×) · Stückliste · Zeile 04 (Zutat / Menge) · pdf/[sheet].astro aus br-04-saatenbrot.md | Starter / 120 g | Entwurf |
| BR-04 Saatenbrot („Über Nacht“, 1×) · Stückliste · Zeile 05 (Zutat / Menge) · pdf/[sheet].astro aus br-04-saatenbrot.md | Salz / 11 g | Entwurf |
| BR-04 Saatenbrot („Über Nacht“, 1×) · Stückliste · Zeile 06 (Zutat / Menge) · pdf/[sheet].astro aus br-04-saatenbrot.md | Leinsamen (Quellstück) / 30 g | Entwurf |
| BR-04 Saatenbrot („Über Nacht“, 1×) · Stückliste · Zeile 07 (Zutat / Menge) · pdf/[sheet].astro aus br-04-saatenbrot.md | Wasser, kochend (Quellstück) / 60 g | Entwurf |
| BR-04 Saatenbrot („Über Nacht“, 1×) · Stückliste · Zeile 08 (Zutat / Menge) · pdf/[sheet].astro aus br-04-saatenbrot.md | Hanfsamen / 20 g | Entwurf |
| BR-04 Saatenbrot („Über Nacht“, 1×) · Stückliste · Zeile 09 (Zutat / Menge) · pdf/[sheet].astro aus br-04-saatenbrot.md | Leinsamen für die Kruste / 1 Handvoll | Entwurf |
| BR-04 Saatenbrot („Über Nacht“, 1×) · Schriftfeld · pdf/[sheet].astro aus br-04-saatenbrot.md | blatt: BR-04 / stand: 12/2026 / plan: über nacht / dauer: ca. 24 h / menge: 1 laib / hydration: 70 % / vollkorn: ca. 25 % / saaten: ca. 8 % | Entwurf |
| BR-04 Saatenbrot („Über Nacht“, 1×) · Phase ab Arbeitsgang 010 · pdf/[sheet].astro aus br-04-saatenbrot.md | vorabend | Entwurf |
| BR-04 Saatenbrot („Über Nacht“, 1×) · Arbeitsgang 010 · pdf/[sheet].astro aus br-04-saatenbrot.md | starter raus, füttern (5 min) | Entwurf |
| BR-04 Saatenbrot („Über Nacht“, 1×) · Phase ab Arbeitsgang 020 · pdf/[sheet].astro aus br-04-saatenbrot.md | morgens | Entwurf |
| BR-04 Saatenbrot („Über Nacht“, 1×) · Arbeitsgang 020 · pdf/[sheet].astro aus br-04-saatenbrot.md | starter füttern, etwas mehr ansetzen, bis verdoppelt (3–6 h) | Entwurf |
| BR-04 Saatenbrot („Über Nacht“, 1×) · Phase ab Arbeitsgang 030 · pdf/[sheet].astro aus br-04-saatenbrot.md | mittags | Entwurf |
| BR-04 Saatenbrot („Über Nacht“, 1×) · Arbeitsgang 030 · pdf/[sheet].astro aus br-04-saatenbrot.md | 30 g leinsamen mit 60 g kochendem wasser (quellstück), nach etwa 1 h kalt genug (5 min) | Entwurf |
| BR-04 Saatenbrot („Über Nacht“, 1×) · Arbeitsgang 040 · pdf/[sheet].astro aus br-04-saatenbrot.md | mehl + wasser mischen (autolyse), noch ohne starter + salz (45 min) | Entwurf |
| BR-04 Saatenbrot („Über Nacht“, 1×) · Arbeitsgang 050 · pdf/[sheet].astro aus br-04-saatenbrot.md | starter einarbeiten | Entwurf |
| BR-04 Saatenbrot („Über Nacht“, 1×) · Arbeitsgang 060 · pdf/[sheet].astro aus br-04-saatenbrot.md | salz, quellstück + 20 g hanfsamen einarbeiten | Entwurf |
| BR-04 Saatenbrot („Über Nacht“, 1×) · Phase ab Arbeitsgang 070 · pdf/[sheet].astro aus br-04-saatenbrot.md | nachmittags | Entwurf |
| BR-04 Saatenbrot („Über Nacht“, 1×) · Arbeitsgang 070 · pdf/[sheet].astro aus br-04-saatenbrot.md | stockgare, 3–4× falten alle 30 min (dehnen, dann coil folds), bis +30–40 % (ab starter) (5–6 h) | Entwurf |
| BR-04 Saatenbrot („Über Nacht“, 1×) · Phase ab Arbeitsgang 080 · pdf/[sheet].astro aus br-04-saatenbrot.md | abends | Entwurf |
| BR-04 Saatenbrot („Über Nacht“, 1×) · Arbeitsgang 080 · pdf/[sheet].astro aus br-04-saatenbrot.md | vorformen, 20 min ruhen, straff formen (35 min) | Entwurf |
| BR-04 Saatenbrot („Über Nacht“, 1×) · Arbeitsgang 090 · pdf/[sheet].astro aus br-04-saatenbrot.md | oben anfeuchten, in leinsamen, saatenseite unten in den gärkorb, vernähen (5 min) | Entwurf |
| BR-04 Saatenbrot („Über Nacht“, 1×) · Arbeitsgang 100 · pdf/[sheet].astro aus br-04-saatenbrot.md | abgedeckt in den kühlschrank (12–14 h) | Entwurf |
| BR-04 Saatenbrot („Über Nacht“, 1×) · Phase ab Arbeitsgang 110 · pdf/[sheet].astro aus br-04-saatenbrot.md | tag 2 | Entwurf |
| BR-04 Saatenbrot („Über Nacht“, 1×) · Arbeitsgang 110 · pdf/[sheet].astro aus br-04-saatenbrot.md | topf 45 min auf 250 °C vorheizen / topf und teig bemehlen, kalt in den topf stürzen, 1 cm einschneiden / 20 min mit deckel 250 °C / 25–30 min ohne deckel 220 °C | Entwurf |
| BR-04 Saatenbrot („Über Nacht“, 1×) · Arbeitsgang 120 · pdf/[sheet].astro aus br-04-saatenbrot.md | auf dem gitter auskühlen (mind. 2 h) | Entwurf |
| BR-04 Saatenbrot („Über Nacht“, 1×) · Randnotiz 1 · pdf/[sheet].astro aus br-04-saatenbrot.md | ich setze immer deutlich mehr an. wenn ich 120 g brauche, mache ich etwa 200 g. im glas bleibt immer was hängen, und so reicht es noch für den nächsten starter. | Entwurf |
| BR-04 Saatenbrot („Über Nacht“, 1×) · Randnotiz 2 · pdf/[sheet].astro aus br-04-saatenbrot.md | leinsamen müssen vorher quellen, sonst ziehen sie dem teig das wasser. | Entwurf |
| BR-04 Saatenbrot („Über Nacht“, 1×) · Randnotiz 3 · pdf/[sheet].astro aus br-04-saatenbrot.md | autolyse lasse ich meistens weg. der starter kommt bei mir direkt mit rein. | Entwurf |
| BR-04 Saatenbrot („Über Nacht“, 1×) · Randnotiz 4 · pdf/[sheet].astro aus br-04-saatenbrot.md | das salz gebe ich meistens direkt vor dem ersten falten dazu. das verteilt sich dann schon. | Entwurf |
| BR-04 Saatenbrot („Über Nacht“, 1×) · Randnotiz 5 · pdf/[sheet].astro aus br-04-saatenbrot.md | meistens ist die erste runde nur dehnen, danach mache ich coil folds, je nachdem wie weit der teig schon ist. | Entwurf |
| BR-04 Saatenbrot („Über Nacht“, 1×) · Unterschrift · pdf/[sheet].astro aus br-04-saatenbrot.md | – Valentin, 12/26 | fertig |
| BR-05 Sauerteig-Toast („An einem Tag“, 1×) · Code / Name des Brotes · pdf/[sheet].astro aus br-05-sauerteig-toast.md | BR-05 / Buttertoast | fertig |
| BR-05 Sauerteig-Toast („An einem Tag“, 1×) · Untertitel · pdf/[sheet].astro aus br-05-sauerteig-toast.md | Duftet schon im Ofen nach Butter. Goldbraun, fluffig und so, wie Toast eigentlich schmecken sollte. | fertig |
| BR-05 Sauerteig-Toast („An einem Tag“, 1×) · Stückliste · Zeile 01 (Zutat / Menge) · pdf/[sheet].astro aus br-05-sauerteig-toast.md | Weizenmehl T65/T55/550 S-Fit (Kochstück) / 25 g | Entwurf |
| BR-05 Sauerteig-Toast („An einem Tag“, 1×) · Stückliste · Zeile 02 (Zutat / Menge) · pdf/[sheet].astro aus br-05-sauerteig-toast.md | Haferdrink (Kochstück) / 125 g | Entwurf |
| BR-05 Sauerteig-Toast („An einem Tag“, 1×) · Stückliste · Zeile 03 (Zutat / Menge) · pdf/[sheet].astro aus br-05-sauerteig-toast.md | Weizenmehl T65/T55/550 S-Fit / 415 g | Entwurf |
| BR-05 Sauerteig-Toast („An einem Tag“, 1×) · Stückliste · Zeile 04 (Zutat / Menge) · pdf/[sheet].astro aus br-05-sauerteig-toast.md | Haferdrink / 125 g | Entwurf |
| BR-05 Sauerteig-Toast („An einem Tag“, 1×) · Stückliste · Zeile 05 (Zutat / Menge) · pdf/[sheet].astro aus br-05-sauerteig-toast.md | Starter / 120 g | Entwurf |
| BR-05 Sauerteig-Toast („An einem Tag“, 1×) · Stückliste · Zeile 06 (Zutat / Menge) · pdf/[sheet].astro aus br-05-sauerteig-toast.md | Zucker / 15 g | Entwurf |
| BR-05 Sauerteig-Toast („An einem Tag“, 1×) · Stückliste · Zeile 07 (Zutat / Menge) · pdf/[sheet].astro aus br-05-sauerteig-toast.md | Salz / 9 g | Entwurf |
| BR-05 Sauerteig-Toast („An einem Tag“, 1×) · Stückliste · Zeile 08 (Zutat / Menge) · pdf/[sheet].astro aus br-05-sauerteig-toast.md | Butter, weich / 50 g | Entwurf |
| BR-05 Sauerteig-Toast („An einem Tag“, 1×) · Schriftfeld · pdf/[sheet].astro aus br-05-sauerteig-toast.md | blatt: BR-05 / stand: 12/2026 / plan: an einem tag / dauer: ca. 11 h / menge: 1 Toastbrot / hydration: 62 % / butter: ca. 10 % | Entwurf |
| BR-05 Sauerteig-Toast („An einem Tag“, 1×) · Phase ab Arbeitsgang 010 · pdf/[sheet].astro aus br-05-sauerteig-toast.md | vorabend | Entwurf |
| BR-05 Sauerteig-Toast („An einem Tag“, 1×) · Arbeitsgang 010 · pdf/[sheet].astro aus br-05-sauerteig-toast.md | starter raus, füttern (5 min) | Entwurf |
| BR-05 Sauerteig-Toast („An einem Tag“, 1×) · Phase ab Arbeitsgang 020 · pdf/[sheet].astro aus br-05-sauerteig-toast.md | morgens | Entwurf |
| BR-05 Sauerteig-Toast („An einem Tag“, 1×) · Arbeitsgang 020 · pdf/[sheet].astro aus br-05-sauerteig-toast.md | starter füttern, etwas mehr ansetzen, bis verdoppelt (3–6 h) | Entwurf |
| BR-05 Sauerteig-Toast („An einem Tag“, 1×) · Arbeitsgang 030 · pdf/[sheet].astro aus br-05-sauerteig-toast.md | kochstück, 25 g mehl + 125 g haferdrink zur dicken paste erhitzen, abkühlen (auch am vorabend) (1 h) | Entwurf |
| BR-05 Sauerteig-Toast („An einem Tag“, 1×) · Arbeitsgang 040 · pdf/[sheet].astro aus br-05-sauerteig-toast.md | kochstück, mehl, haferdrink + zucker mischen (autolyse), noch ohne starter + salz (45 min) | Entwurf |
| BR-05 Sauerteig-Toast („An einem Tag“, 1×) · Arbeitsgang 050 · pdf/[sheet].astro aus br-05-sauerteig-toast.md | starter einarbeiten | Entwurf |
| BR-05 Sauerteig-Toast („An einem Tag“, 1×) · Arbeitsgang 060 · pdf/[sheet].astro aus br-05-sauerteig-toast.md | salz rein, 10 min kneten (dinkel 6–8 min), butter stückweise rein | Entwurf |
| BR-05 Sauerteig-Toast („An einem Tag“, 1×) · Phase ab Arbeitsgang 070 · pdf/[sheet].astro aus br-05-sauerteig-toast.md | mittags | Entwurf |
| BR-05 Sauerteig-Toast („An einem Tag“, 1×) · Arbeitsgang 070 · pdf/[sheet].astro aus br-05-sauerteig-toast.md | stockgare warm bis +50 % (ab kneten), nach 30 min einmal dehnen (dinkel 2,5–3,5 h) (3–4 h) | Entwurf |
| BR-05 Sauerteig-Toast („An einem Tag“, 1×) · Phase ab Arbeitsgang 080 · pdf/[sheet].astro aus br-05-sauerteig-toast.md | nachmittags | Entwurf |
| BR-05 Sauerteig-Toast („An einem Tag“, 1×) · Arbeitsgang 080 · pdf/[sheet].astro aus br-05-sauerteig-toast.md | 3 gleiche stücke, rund formen, 15 min ruhen, flach drücken, eng aufrollen, naht unten in die gefettete form (30 min) | Entwurf |
| BR-05 Sauerteig-Toast („An einem Tag“, 1×) · Arbeitsgang 090 · pdf/[sheet].astro aus br-05-sauerteig-toast.md | stückgare mit deckel, bis 1–2 cm unter den rand (3–4 h) | Entwurf |
| BR-05 Sauerteig-Toast („An einem Tag“, 1×) · Phase ab Arbeitsgang 100 · pdf/[sheet].astro aus br-05-sauerteig-toast.md | abends | Entwurf |
| BR-05 Sauerteig-Toast („An einem Tag“, 1×) · Arbeitsgang 100 · pdf/[sheet].astro aus br-05-sauerteig-toast.md | ofen auf 200 °C vorheizen / 35–40 min mit deckel 200 °C | Entwurf |
| BR-05 Sauerteig-Toast („An einem Tag“, 1×) · Arbeitsgang 110 · pdf/[sheet].astro aus br-05-sauerteig-toast.md | sofort stürzen, auf dem gitter auskühlen (2 h) | Entwurf |
| BR-05 Sauerteig-Toast („An einem Tag“, 1×) · Randnotiz 1 · pdf/[sheet].astro aus br-05-sauerteig-toast.md | ich setze immer deutlich mehr an. wenn ich 120 g brauche, mache ich etwa 200 g. im glas bleibt immer was hängen, und so reicht es noch für den nächsten starter. | Entwurf |
| BR-05 Sauerteig-Toast („An einem Tag“, 1×) · Randnotiz 2 · pdf/[sheet].astro aus br-05-sauerteig-toast.md | autolyse lasse ich meistens weg. der starter kommt bei mir direkt mit rein. | Entwurf |
| BR-05 Sauerteig-Toast („An einem Tag“, 1×) · Randnotiz 3 · pdf/[sheet].astro aus br-05-sauerteig-toast.md | salz und butter gebe ich meistens jeweils in 3 häppchen dazu, während alles knetet. | Entwurf |
| BR-05 Sauerteig-Toast („An einem Tag“, 1×) · Randnotiz 4 · pdf/[sheet].astro aus br-05-sauerteig-toast.md | warm heißt bei mir in einer warmen küche oder im ofen, nur mit licht. so 26–28 °C sind gut. | Entwurf |
| BR-05 Sauerteig-Toast („An einem Tag“, 1×) · Randnotiz 5 · pdf/[sheet].astro aus br-05-sauerteig-toast.md | die 15 min ruhe skippe ich sogar meistens. | Entwurf |
| BR-05 Sauerteig-Toast („An einem Tag“, 1×) · Unterschrift · pdf/[sheet].astro aus br-05-sauerteig-toast.md | – Valentin, 12/26 | fertig |
| BR-06 Focaccia („An einem Tag“, 1×) · Code / Name des Brotes · pdf/[sheet].astro aus br-06-focaccia.md | BR-06 / Focaccia | fertig |
| BR-06 Focaccia („An einem Tag“, 1×) · Untertitel · pdf/[sheet].astro aus br-06-focaccia.md | Viel Wasser, gutes Olivenöl und Meersalz. Außen knusprig, innen luftig mit großen Poren. | fertig |
| BR-06 Focaccia („An einem Tag“, 1×) · Stückliste · Zeile 01 (Zutat / Menge) · pdf/[sheet].astro aus br-06-focaccia.md | Weizenmehl T55, mind. 12 % Eiweiß / 500 g | Entwurf |
| BR-06 Focaccia („An einem Tag“, 1×) · Stückliste · Zeile 02 (Zutat / Menge) · pdf/[sheet].astro aus br-06-focaccia.md | Wasser / 390 g | Entwurf |
| BR-06 Focaccia („An einem Tag“, 1×) · Stückliste · Zeile 03 (Zutat / Menge) · pdf/[sheet].astro aus br-06-focaccia.md | Starter / 120 g | Entwurf |
| BR-06 Focaccia („An einem Tag“, 1×) · Stückliste · Zeile 04 (Zutat / Menge) · pdf/[sheet].astro aus br-06-focaccia.md | Olivenöl (im Teig) / 15 ml | Entwurf |
| BR-06 Focaccia („An einem Tag“, 1×) · Stückliste · Zeile 05 (Zutat / Menge) · pdf/[sheet].astro aus br-06-focaccia.md | Salz / 10 g | Entwurf |
| BR-06 Focaccia („An einem Tag“, 1×) · Schriftfeld · pdf/[sheet].astro aus br-06-focaccia.md | blatt: BR-06 / stand: 12/2026 / plan: an einem tag / dauer: ca. 9 h / menge: 1 Focaccia / hydration: 80 % | Entwurf |
| BR-06 Focaccia („An einem Tag“, 1×) · Phase ab Arbeitsgang 010 · pdf/[sheet].astro aus br-06-focaccia.md | vorabend | Entwurf |
| BR-06 Focaccia („An einem Tag“, 1×) · Arbeitsgang 010 · pdf/[sheet].astro aus br-06-focaccia.md | starter raus, füttern (5 min) | Entwurf |
| BR-06 Focaccia („An einem Tag“, 1×) · Phase ab Arbeitsgang 020 · pdf/[sheet].astro aus br-06-focaccia.md | morgens | Entwurf |
| BR-06 Focaccia („An einem Tag“, 1×) · Arbeitsgang 020 · pdf/[sheet].astro aus br-06-focaccia.md | starter füttern, etwas mehr ansetzen, bis verdoppelt (3–6 h) | Entwurf |
| BR-06 Focaccia („An einem Tag“, 1×) · Phase ab Arbeitsgang 030 · pdf/[sheet].astro aus br-06-focaccia.md | mittags | Entwurf |
| BR-06 Focaccia („An einem Tag“, 1×) · Arbeitsgang 030 · pdf/[sheet].astro aus br-06-focaccia.md | mehl + wasser mischen (autolyse), noch ohne starter + salz (45 min) | Entwurf |
| BR-06 Focaccia („An einem Tag“, 1×) · Arbeitsgang 040 · pdf/[sheet].astro aus br-06-focaccia.md | starter einarbeiten | Entwurf |
| BR-06 Focaccia („An einem Tag“, 1×) · Arbeitsgang 050 · pdf/[sheet].astro aus br-06-focaccia.md | salz + 15 ml olivenöl einarbeiten | Entwurf |
| BR-06 Focaccia („An einem Tag“, 1×) · Phase ab Arbeitsgang 060 · pdf/[sheet].astro aus br-06-focaccia.md | nachmittags | Entwurf |
| BR-06 Focaccia („An einem Tag“, 1×) · Arbeitsgang 060 · pdf/[sheet].astro aus br-06-focaccia.md | stockgare, 3–4× falten alle 30 min (dehnen, dann coil folds), nie kneten, bis +70 % (ab starter) (5–6 h) | Entwurf |
| BR-06 Focaccia („An einem Tag“, 1×) · Phase ab Arbeitsgang 070 · pdf/[sheet].astro aus br-06-focaccia.md | abends | Entwurf |
| BR-06 Focaccia („An einem Tag“, 1×) · Arbeitsgang 070 · pdf/[sheet].astro aus br-06-focaccia.md | topf mit backpapier + viel öl, teig rein, bis an den rand schieben, ruhen, bis er weich und blasig ist (1,5–2 h) | Entwurf |
| BR-06 Focaccia („An einem Tag“, 1×) · Arbeitsgang 080 · pdf/[sheet].astro aus br-06-focaccia.md | ofen auf 220 °C vorheizen / dellen, öl, grobes meersalz, belag / unten 25–30 min ohne deckel bei 220 °C, bis oben goldbraun + boden knusprig | Entwurf |
| BR-06 Focaccia („An einem Tag“, 1×) · Arbeitsgang 090 · pdf/[sheet].astro aus br-06-focaccia.md | sofort aus dem topf, auf dem gitter auskühlen (15–20 min) | Entwurf |
| BR-06 Focaccia („An einem Tag“, 1×) · Randnotiz 1 · pdf/[sheet].astro aus br-06-focaccia.md | ich setze immer deutlich mehr an. wenn ich 120 g brauche, mache ich etwa 200 g. im glas bleibt immer was hängen, und so reicht es noch für den nächsten starter. | Entwurf |
| BR-06 Focaccia („An einem Tag“, 1×) · Randnotiz 2 · pdf/[sheet].astro aus br-06-focaccia.md | autolyse lasse ich meistens weg. der starter kommt bei mir direkt mit rein. | Entwurf |
| BR-06 Focaccia („An einem Tag“, 1×) · Randnotiz 3 · pdf/[sheet].astro aus br-06-focaccia.md | das salz gebe ich meistens direkt vor dem ersten falten dazu. das verteilt sich dann schon. | Entwurf |
| BR-06 Focaccia („An einem Tag“, 1×) · Randnotiz 4 · pdf/[sheet].astro aus br-06-focaccia.md | meistens ist die erste runde nur dehnen, danach mache ich coil folds, je nachdem wie weit der teig schon ist. | Entwurf |
| BR-06 Focaccia („An einem Tag“, 1×) · Randnotiz 5 · pdf/[sheet].astro aus br-06-focaccia.md | mit geölten fingern bis an den rand schieben. die dellen kommen erst vor dem backen. | Entwurf |
| BR-06 Focaccia („An einem Tag“, 1×) · Unterschrift · pdf/[sheet].astro aus br-06-focaccia.md | – Valentin, 12/26 | fertig |
| BR-07 Ciabatta („An einem Tag“, 1×) · Code / Name des Brotes · pdf/[sheet].astro aus br-07-ciabatta.md | BR-07 / Ciabatta | fertig |
| BR-07 Ciabatta („An einem Tag“, 1×) · Untertitel · pdf/[sheet].astro aus br-07-ciabatta.md | Dünne, splittrige Kruste und eine offene, glänzende Krume. Zum Belegen oder einfach mit Olivenöl. | fertig |
| BR-07 Ciabatta („An einem Tag“, 1×) · Stückliste · Zeile 01 (Zutat / Menge) · pdf/[sheet].astro aus br-07-ciabatta.md | Weizenmehl T55, mind. 12 % Eiweiß / 500 g | Entwurf |
| BR-07 Ciabatta („An einem Tag“, 1×) · Stückliste · Zeile 02 (Zutat / Menge) · pdf/[sheet].astro aus br-07-ciabatta.md | Wasser / 370 g | Entwurf |
| BR-07 Ciabatta („An einem Tag“, 1×) · Stückliste · Zeile 03 (Zutat / Menge) · pdf/[sheet].astro aus br-07-ciabatta.md | Wasser (mit dem Salz) / 30 g | Entwurf |
| BR-07 Ciabatta („An einem Tag“, 1×) · Stückliste · Zeile 04 (Zutat / Menge) · pdf/[sheet].astro aus br-07-ciabatta.md | Starter / 120 g | Entwurf |
| BR-07 Ciabatta („An einem Tag“, 1×) · Stückliste · Zeile 05 (Zutat / Menge) · pdf/[sheet].astro aus br-07-ciabatta.md | Salz / 10 g | Entwurf |
| BR-07 Ciabatta („An einem Tag“, 1×) · Schriftfeld · pdf/[sheet].astro aus br-07-ciabatta.md | blatt: BR-07 / stand: 12/2026 / plan: an einem tag / dauer: ca. 8 h / menge: 2 Ciabattas / hydration: 82 % | Entwurf |
| BR-07 Ciabatta („An einem Tag“, 1×) · Phase ab Arbeitsgang 010 · pdf/[sheet].astro aus br-07-ciabatta.md | vorabend | Entwurf |
| BR-07 Ciabatta („An einem Tag“, 1×) · Arbeitsgang 010 · pdf/[sheet].astro aus br-07-ciabatta.md | starter raus, füttern (5 min) | Entwurf |
| BR-07 Ciabatta („An einem Tag“, 1×) · Phase ab Arbeitsgang 020 · pdf/[sheet].astro aus br-07-ciabatta.md | morgens | Entwurf |
| BR-07 Ciabatta („An einem Tag“, 1×) · Arbeitsgang 020 · pdf/[sheet].astro aus br-07-ciabatta.md | starter füttern, etwas mehr ansetzen, bis verdoppelt (3–6 h) | Entwurf |
| BR-07 Ciabatta („An einem Tag“, 1×) · Arbeitsgang 030 · pdf/[sheet].astro aus br-07-ciabatta.md | mehl + 370 g wasser mischen (autolyse) (45 min) | Entwurf |
| BR-07 Ciabatta („An einem Tag“, 1×) · Arbeitsgang 040 · pdf/[sheet].astro aus br-07-ciabatta.md | starter einarbeiten | Entwurf |
| BR-07 Ciabatta („An einem Tag“, 1×) · Arbeitsgang 050 · pdf/[sheet].astro aus br-07-ciabatta.md | salz + 30 g wasser einarbeiten | Entwurf |
| BR-07 Ciabatta („An einem Tag“, 1×) · Phase ab Arbeitsgang 060 · pdf/[sheet].astro aus br-07-ciabatta.md | mittags | Entwurf |
| BR-07 Ciabatta („An einem Tag“, 1×) · Arbeitsgang 060 · pdf/[sheet].astro aus br-07-ciabatta.md | stockgare, 4–5× falten alle 30 min (dehnen, dann coil folds), nasse hände, bis +70 % (ab starter) (6 h) | Entwurf |
| BR-07 Ciabatta („An einem Tag“, 1×) · Phase ab Arbeitsgang 070 · pdf/[sheet].astro aus br-07-ciabatta.md | nachmittags | Entwurf |
| BR-07 Ciabatta („An einem Tag“, 1×) · Arbeitsgang 070 · pdf/[sheet].astro aus br-07-ciabatta.md | auf bemehlte fläche kippen, nicht entgasen, 2 streifen, auf backpapier, leicht lang ziehen, ruhen (30–40 min) | Entwurf |
| BR-07 Ciabatta („An einem Tag“, 1×) · Arbeitsgang 080 · pdf/[sheet].astro aus br-07-ciabatta.md | ofen mit blech + wasserschale auf 240 °C vorheizen / mit papier aufs heiße blech, 10 min mit dampf / wasser raus, 10–15 min fertig | Entwurf |
| BR-07 Ciabatta („An einem Tag“, 1×) · Arbeitsgang 090 · pdf/[sheet].astro aus br-07-ciabatta.md | auf dem gitter auskühlen (30–40 min) | Entwurf |
| BR-07 Ciabatta („An einem Tag“, 1×) · Randnotiz 1 · pdf/[sheet].astro aus br-07-ciabatta.md | ich setze immer deutlich mehr an. wenn ich 120 g brauche, mache ich etwa 200 g. im glas bleibt immer was hängen, und so reicht es noch für den nächsten starter. | Entwurf |
| BR-07 Ciabatta („An einem Tag“, 1×) · Randnotiz 2 · pdf/[sheet].astro aus br-07-ciabatta.md | autolyse lasse ich meistens weg. der starter kommt bei mir direkt mit rein. | Entwurf |
| BR-07 Ciabatta („An einem Tag“, 1×) · Randnotiz 3 · pdf/[sheet].astro aus br-07-ciabatta.md | das salz gebe ich meistens direkt vor dem ersten falten dazu. das verteilt sich dann schon. | Entwurf |
| BR-07 Ciabatta („An einem Tag“, 1×) · Randnotiz 4 · pdf/[sheet].astro aus br-07-ciabatta.md | nasse hände, sonst klebt alles. | Entwurf |
| BR-07 Ciabatta („An einem Tag“, 1×) · Randnotiz 5 · pdf/[sheet].astro aus br-07-ciabatta.md | nicht mehr formen, nur teilen. die luft soll im teig bleiben. | Entwurf |
| BR-07 Ciabatta („An einem Tag“, 1×) · Unterschrift · pdf/[sheet].astro aus br-07-ciabatta.md | – Valentin, 12/26 | fertig |

## 404

Seite für Adressen, die es nicht gibt.

8 Texte: 6 fertig, 2 Entwurf, 0 TODO(valentin).

| Ort/Feld | Aktueller Text | Status |
| --- | --- | --- |
| Browser-Tab · 404.astro | Seite nicht gefunden · pH4 | fertig |
| Beschreibung · 404.astro | Diese Seite gibt es nicht. | fertig |
| Große Zahl · 404.astro | 404 | fertig |
| Überschrift · site.ts › SITE_NOTES.notFound.title | Diese Seite ist nicht aufgegangen. | fertig (bestätigen) |
| Text · site.ts › SITE_NOTES.notFound.lead | Passiert mir auch manchmal. Alle Rezepte, die funktionieren, findest du auf der Startseite. | fertig (bestätigen) |
| Knopf · site.ts › SITE_NOTES.notFound.button | Zu allen Rezepten | fertig (bestätigen) |
| Zeichnung · Maß links (gestrichelter Umriss) · 404.astro | soll | Entwurf |
| Zeichnung · Maß rechts (der flache Laib) · 404.astro | ist | Entwurf |

## Impressum

Seite /impressum/ (noindex). Seit N8-08 (Valentin, 2026-12-22) stehen die Angaben in einem Schriftfeld, ein Feld je Angabe. Das Feld „anschrift“ steht nur, wenn es das Anschrift-Bild gibt. Ohne Mailadresse steht im Feld „kontakt“ Absatz 2 statt Absatz 1.

12 Texte: 5 fertig, 6 Entwurf, 1 TODO(valentin).

| Ort/Feld | Aktueller Text | Status |
| --- | --- | --- |
| Browser-Tab · impressum.astro | Impressum · pH4 | fertig |
| Beschreibung · impressum.astro | Wer hinter pH4 steht. | fertig |
| Hero · Code · impressum.astro | MStV | fertig |
| Hero · Titel · impressum.astro | Impressum | fertig |
| Schriftfeld „verantwortlich“ · Feldname · impressum.astro | verantwortlich | Entwurf |
| Schriftfeld „verantwortlich“ · Inhalt · impressum.astro | Valentin Stoll | Entwurf |
| Schriftfeld „anschrift“ · Feldname · impressum.astro | anschrift | Entwurf |
| Schriftfeld „anschrift“ · Inhalt · impressum.astro | (nur mit Anschrift-Bild:) Anschrift als Bild, Alternativtext siehe unten | fertig |
| Schriftfeld „kontakt“ · Feldname · impressum.astro | kontakt | Entwurf |
| Schriftfeld „kontakt“ · Inhalt · Absatz 1 · impressum.astro | Du erreichst mich per E-Mail unter TODO(valentin): E-Mail-Adresse. (nur mit Anschrift-Bild:) Die Anschrift steht oben als Bild; als Text schicke ich sie dir gern per E-Mail. | TODO(valentin) |
| Schriftfeld „kontakt“ · Inhalt · Absatz 2 · impressum.astro | Eine E-Mail-Adresse für den Kontakt folgt. | Entwurf |
| Anschrift als Bild · Alternativtext · config.ts › IMPRINT_ADDRESS_ALT | Postanschrift von Valentin Stoll, als Bild | Entwurf |

## Datenschutz

Seite /datenschutz/.

20 Texte: 8 fertig, 11 Entwurf, 1 TODO(valentin).

| Ort/Feld | Aktueller Text | Status |
| --- | --- | --- |
| Browser-Tab · datenschutz.astro | Datenschutz · pH4 | fertig |
| Beschreibung · datenschutz.astro | Wie pH4 mit deinen Daten umgeht. | fertig |
| Hero · Code · datenschutz.astro | DSGVO | fertig |
| Hero · Titel · datenschutz.astro | Datenschutz | fertig |
| Abschnitt „Verantwortlich“ · Überschrift · datenschutz.astro | Verantwortlich | fertig |
| Abschnitt „Verantwortlich“ · Text · Absatz 1 · datenschutz.astro | Verantwortlich für diese Seite ist Valentin Stoll. Du erreichst mich per E-Mail unter TODO(valentin): E-Mail-Adresse. | TODO(valentin) |
| Abschnitt „Verantwortlich“ · Text · Absatz 2 · datenschutz.astro | Die Angaben zu mir stehen im Impressum. | Entwurf |
| Abschnitt „Hosting“ · Überschrift · datenschutz.astro | Hosting | fertig |
| Abschnitt „Hosting“ · Text · Absatz 1 · datenschutz.astro | Die Seite wird über GitHub Pages ausgeliefert, einen Dienst von GitHub. Wenn du sie aufrufst, speichert GitHub in seinen Server-Logs technische Daten, darunter deine IP-Adresse. | Entwurf |
| Abschnitt „Hosting“ · Text · Absatz 2 · datenschutz.astro | Anbieter ist für Nutzer in der EU die GitHub B.V. in Amsterdam. GitHub nutzt die Daten, um die Seite auszuliefern und vor Angriffen zu schützen. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO: Ich habe ein berechtigtes Interesse daran, dass die Seite sicher und zuverlässig erreichbar ist. | Entwurf |
| Abschnitt „Hosting“ · Text · Absatz 3 · datenschutz.astro | GitHub verarbeitet Daten auch in den USA und stützt sich dafür auf das EU-US Data Privacy Framework und auf Standardvertragsklauseln. Ich selbst speichere nichts. Wie lange GitHub die Daten aufbewahrt, steht in der Datenschutzerklärung von GitHub. | Entwurf |
| Abschnitt „Cookies und Tracking“ · Überschrift · datenschutz.astro | Cookies und Tracking | fertig |
| Abschnitt „Cookies und Tracking“ · Text · Absatz 1 · datenschutz.astro | pH4 setzt keine Cookies und nutzt kein Tracking. | Entwurf |
| Abschnitt „Cookies und Tracking“ · Text · Absatz 2 · datenschutz.astro | Im Speicher deines Browsers (sessionStorage) merkt sich die Seite nur zwei Dinge: über welche Rezeptzeile du ein Rezept geöffnet hast, damit der Weg zurück dort ansetzt, und bei welchem Schritt im Arbeitsplan dein Lesezeichen steht. Das verlässt deinen Browser nicht und ist weg, sobald du den Tab schließt. | Entwurf |
| Abschnitt „Deine Rechte“ · Überschrift · datenschutz.astro | Deine Rechte | fertig |
| Abschnitt „Deine Rechte“ · Text · Absatz 1 · datenschutz.astro | Du hast das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung, Datenübertragbarkeit und Widerspruch (Art. 15 bis 21 DSGVO). Außerdem kannst du dich bei einer Datenschutz-Aufsichtsbehörde beschweren (Art. 77 DSGVO). | Entwurf |
| Abschnitt „Deine Rechte“ · Text · Absatz 2 · datenschutz.astro | Stand: Dezember 2026 | Entwurf |
| Dreimal null · 1 · datenschutz.astro › ZERO_FACTS | 0 / cookies | Entwurf |
| Dreimal null · 2 · datenschutz.astro › ZERO_FACTS | 0 / tracking | Entwurf |
| Dreimal null · 3 · datenschutz.astro › ZERO_FACTS | 0 / schriften von fremden servern | Entwurf |
