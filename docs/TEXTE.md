# Texte der Seite

Alle Texte, die auf pH4 zu sehen sind oder vorgelesen werden, nach Seiten sortiert. Zum Durchlesen und Umschreiben; geändert wird weiterhin in den Quelldateien. Die Datei steht jeweils im letzten Teil der Spalte „Ort/Feld“ (nach dem letzten „·“), bei Inhaltsdateien mit dem Feld dahinter (nach „›“).

Stand: 2026-12-17. Gesamt: **1374 Texte**, davon **311 fertig**, **967 Entwurf**, **96 TODO(valentin)**.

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

67 Texte: 61 fertig, 2 Entwurf, 4 TODO(valentin).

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
| Navigation · weitere Einträge · MorphNav.astro | Titel von Starter und allen Rezepten (siehe dort) | fertig |
| Navigation · Marke bei unveröffentlichten Rezepten · DraftTag.astro | entwurf | fertig |
| Navigation ohne JavaScript · Zusatz bei unveröffentlichten Rezepten · MorphNav.astro | (entwurf) | fertig |
| Fußzeile · Wortmarke · Footer.astro | pH4 | fertig |
| Fußzeile · Wortmarke, vorgelesen · Footer.astro | pH4, zur Startseite | fertig |
| Fußzeile · Bereich, vorgelesen · Footer.astro | Rechtliches und Quellcode | fertig |
| Fußzeile · Link 1 · Footer.astro | impressum | fertig |
| Fußzeile · Link 2 · Footer.astro | datenschutz | fertig |
| Fußzeile · Link 3 · Footer.astro | github | fertig |
| Fotoplatzhalter (Rezepte ohne Foto) · PhotoPlaceholder.astro | foto folgt | fertig |
| Fragen · Markierung · Tag.astro (Inhalt aus den Fragen) | ging schief | fertig |
| Fragen · Markierung · Tag.astro (Inhalt aus den Fragen) | abkürzung | fertig |
| Fragen · Aufklapp-Zeichen · FaqItem.astro | + | fertig |
| Rezeptseite · Hero · Marke bei unveröffentlichten Rezepten · DraftTag.astro | entwurf | fertig |
| Rezeptseite · Umschalter · Beschriftung Mehl (nur bei mehr als einer Mehl-Variante) · RecipeToggles.astro | mehl | fertig |
| Rezeptseite · Umschalter · Beschriftung Plan (nur bei mehr als einem Plan) · RecipeToggles.astro | plan | fertig |
| Rezeptseite · Seitenspalte, vorgelesen · rezepte/[slug].astro | Stückliste und Schriftfeld | fertig |
| Rezeptseite · Stückliste · Überschrift · PartsList.astro | Stückliste | fertig |
| Rezeptseite · Stückliste · Tabellenbeschriftung, vorgelesen · PartsList.astro | Zutaten ‹Mehl-Variante› | fertig |
| Rezeptseite · Stückliste · Spaltenköpfe, vorgelesen · PartsList.astro | Pos. / Menge / Zutat | fertig |
| Rezeptseite · Stückliste · Knopf · PartsList.astro | andere menge | fertig |
| Rezeptseite · Stückliste · Mengen-Auswahl, vorgelesen · PartsList.astro | Menge | fertig |
| Rezeptseite · Stückliste · Faktoren · scaling.ts | 0,5× / 1× / 1,5× / 2× | fertig |
| Rezeptseite · Stückliste · Kopf bei anderem Faktor · scaling.ts | ‹Faktor› menge (z. B. 2× menge) | fertig |
| Rezeptseite · Stückliste · Fußzeile bei anderem Faktor · scaling.ts | bei 1×: ‹Gärkorb/Form› | fertig |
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
| Rezeptseite · Arbeitsplan · Backschritt · Zusatz bei 0,5× · site.ts › BAKE_TIME_HINTS | TODO(valentin): backzeit grob 10–15 min kürzer · schätzung | TODO(valentin) |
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
| Rezeptseite · Fragen · Überschrift · RecipeFaq.astro | Was ich gelernt habe | fertig |
| Rezeptseite · Fragen · Hinweis unter der Liste (Link auf „Allgemeine Fragen“) · RecipeFaq.astro | Allgemeine Fragen zu Teig, Starter und Ofen stehen auf der Startseite. | Entwurf |

## Startseite

137 Texte: 50 fertig, 86 Entwurf, 1 TODO(valentin).

| Ort/Feld | Aktueller Text | Status |
| --- | --- | --- |
| Browser-Tab und Link-Vorschau · Titel · index.astro | pH4 | fertig |
| Suchmaschinen und Link-Vorschau · Beschreibung · index.astro | pH4: Sauerteig-Rezepte mit Stückliste, Arbeitsplan und Beispiel-Zeitplan. | Entwurf |
| Link-Vorschau-Bild · Titel · site.ts › SITE_NOTES.ogDefault.title (auch für 404, Impressum, Datenschutz) | Sauerteig-Rezepte | fertig (bestätigen) |
| Link-Vorschau-Bild · Zeile · site.ts › SITE_NOTES.ogDefault.meta | stückliste · arbeitsplan · zeitplan | fertig (bestätigen) |
| Link-Vorschau-Bild · Wortmarke · og/[slug].astro | pH4 | fertig |
| Wortmarke oben · index.astro | pH4 | fertig |
| Einleitung · Bereich, vorgelesen · HomeIntro.astro | Einleitung | fertig |
| Einleitung · Text · HomeIntro.astro | TODO(valentin): kurzer Einleitungstext. | TODO(valentin) |
| Einleitung · Knopf · Code · st-00-starter.md › code | ST-00 | fertig |
| Einleitung · Knopf · Text · HomeIntro.astro | Zuerst: Starter füttern | fertig |
| Einleitung · Laib-Grafik, vorgelesen · OvenSpringLoaf.astro | Gestippelte Grafik meines Laibs, der im Ofen aufgeht | fertig |
| Einleitung · Randnotiz am Laib (zwei Zeilen) · site.ts › SITE_NOTES.loafNote | das ohr! entsteht im ofen, / wenn der schnitt aufreißt. | fertig (bestätigen) |
| Einleitung · Maßlinie unter dem Laib · HomeIntro.astro | Länge × Breite | fertig |
| Starter · Bereich, vorgelesen · index.astro | Starter | fertig |
| Starter · Code · st-00-starter.md › code | ST-00 | fertig |
| Starter · Zeile neben dem Code (Desktop) · st-00-starter.md › feeding.ratio, feeding.schedule | 1:1:1 · einmal täglich, bei Zimmertemperatur | Entwurf |
| Starter · Überschrift Desktop (zwei Zeilen) · index.astro | Erst der / Starter | fertig |
| Starter · Überschrift mobil · index.astro | Erst der Starter | fertig |
| Starter · Text (Desktop und mobil) · st-00-starter.md › intro | Entwurf: Mein Starter ist ein Weizenvollkorn-Starter. Ich füttere ihn einmal am Tag und backe, wenn er verdoppelt ist. | Entwurf |
| Starter · Glas, vorgelesen · StarterJar.astro | ASCII-Glas mit Starter, der aufgeht und wieder fällt. | fertig |
| Starter · Glas-Stufe 1 (Zeit / Text) · st-00-starter.md › jarStages[0] | 0 h / gefüttert | fertig |
| Starter · Glas-Stufe 2 (Zeit / Text) · st-00-starter.md › jarStages[1] | 4–6 h / verdoppelt, jetzt backen | fertig |
| Starter · Glas-Stufe 3 (Zeit / Text) · st-00-starter.md › jarStages[2] | danach / fällt wieder zusammen | fertig |
| Starter · Randnotiz am Glas (Desktop) · st-00-starter.md › jarNote | die = striche sind mein gummiband. | fertig (bestätigen) |
| Starter · Knopf Desktop · index.astro | So füttere ich ihn | fertig |
| Starter · Knopf mobil · index.astro | Zum Starter | fertig |
| Rezepte · Überschrift · index.astro | Rezepte | fertig |
| Rezepte · Zähler · index.astro | 8 brote | fertig |
| Rezepte · Zeile BR-01 (Code / Name / Plan / Dauer) · br-01-weizenbrot.md › code, title, plans[0].label, plans[0].duration | BR-01 / Weizenbrot / Über Nacht / ca. 24 h | Entwurf |
| Rezepte · Zeile BR-02 (Code / Name / Plan / Dauer) · br-02-vollkornbrot.md › code, title, plans[0].label, plans[0].duration | BR-02 / Vollkornbrot / Über Nacht / ca. 24 h | Entwurf |
| Rezepte · Zeile BR-03 (Code / Name / Plan / Dauer) · br-03-roggenmischbrot.md › code, title, plans[0].label, plans[0].duration | BR-03 / Roggenmischbrot / Über Nacht / ca. 24 h | Entwurf |
| Rezepte · Zeile BR-03 · Marke · DraftTag.astro | entwurf | fertig |
| Rezepte · Zeile BR-04 (Code / Name / Plan / Dauer) · br-04-saatenbrot.md › code, title, plans[0].label, plans[0].duration | BR-04 / Saatenbrot / Über Nacht / ca. 24 h | Entwurf |
| Rezepte · Zeile BR-04 · Marke · DraftTag.astro | entwurf | fertig |
| Rezepte · Zeile BR-05 (Code / Name / Plan / Dauer) · br-05-sauerteig-toast.md › code, title, plans[0].label, plans[0].duration | BR-05 / Sauerteig-Toast / An einem Tag / ca. 12 h | Entwurf |
| Rezepte · Zeile BR-06 (Code / Name / Plan / Dauer) · br-06-focaccia.md › code, title, plans[0].label, plans[0].duration | BR-06 / Focaccia / Über Nacht / ca. 24 h | Entwurf |
| Rezepte · Zeile BR-06 · Marke · DraftTag.astro | entwurf | fertig |
| Rezepte · Zeile BR-07 (Code / Name / Plan / Dauer) · br-07-ciabatta.md › code, title, plans[0].label, plans[0].duration | BR-07 / Ciabatta / Über Nacht / ca. 24 h | Entwurf |
| Rezepte · Zeile BR-07 · Marke · DraftTag.astro | entwurf | fertig |
| Rezepte · Zeile BR-08 (Code / Name / Plan / Dauer) · br-08-baguette.md › code, title, plans[0].label, plans[0].duration | BR-08 / Baguette / Über Nacht / ca. 24 h | Entwurf |
| Rezepte · Zeile BR-08 · Marke · DraftTag.astro | entwurf | fertig |
| Was ich gelernt habe · Überschrift · HomeLessons.astro | Was ich gelernt habe | fertig |
| Was ich gelernt habe · Thema · Überschrift · general.md › topic | Erste Schritte | fertig |
| Was ich gelernt habe · Thema „Erste Schritte“ · Frage · general.md › entries[0].question | Ich will anfangen. Was sollte ich wissen? | Entwurf |
| Was ich gelernt habe · Thema „Erste Schritte“ · Antwort Absatz 1 · general.md › entries[0].answer | Probier es einfach aus. Es ist wirklich gar nicht so schwer, und du hast schnell Erfolge. Bei mir hat tatsächlich schon das allererste Brot richtig gut geklappt. Die ganzen Feinheiten lernst du im Prozess, und du entwickelst langsam ein Verständnis dafür, worauf es wirklich ankommt. | Entwurf |
| Was ich gelernt habe · Thema „Erste Schritte“ · Frage · general.md › entries[1].question | Woher bekomme ich einen Starter? | Entwurf |
| Was ich gelernt habe · Thema „Erste Schritte“ · Antwort Absatz 1 · general.md › entries[1].answer | Ich habe meinen Starter bei der KEEK Bakkerij in Utrecht gekauft. Der Starter ist bereits über 10 Jahre alt. Das ist der einfachste und schnellste Weg, um an eine schon richtig aktive Sauerteigkultur zu kommen. | Entwurf |
| Was ich gelernt habe · Thema „Erste Schritte“ · Antwort Absatz 2 · general.md › entries[1].answer | Ehrlich gesagt habe ich keine andere Möglichkeit getestet. Ich habe einfach einmal einen gekauft und pflege ihn seitdem. Ich würde dir also empfehlen, bei deiner Bäckerei vor Ort oder bei Freunden nachzufragen. | Entwurf |
| Was ich gelernt habe · Thema „Erste Schritte“ · Frage · general.md › entries[2].question | Wie oft backe ich, und passt das in den Alltag? | Entwurf |
| Was ich gelernt habe · Thema „Erste Schritte“ · Antwort Absatz 1 · general.md › entries[2].answer | Ich backe in der Regel 1 bis 2 Mal die Woche, meistens direkt 2 Brote auf einmal. Das lässt sich eigentlich gut in den Alltag integrieren, gerade wenn man mal einen Nachmittag in der Woche von zu Hause aus lernen oder arbeiten kann. | Entwurf |
| Was ich gelernt habe · Thema „Erste Schritte“ · Antwort Absatz 2 · general.md › entries[2].answer | Abends den Starter rausstellen, morgens füttern und am Nachmittag einmal kurz den Teig machen. Dann lerne ich meistens weiter und gehe alle 30 Minuten kurz in die Küche, um den Teig zu falten. | Entwurf |
| Was ich gelernt habe · Thema „Erste Schritte“ · Antwort Absatz 3 · general.md › entries[2].answer | Auf den ersten Blick wirkt das alles sehr aufwendig, aber die meiste Zeit wartest du einfach und lässt den Teig arbeiten. | Entwurf |
| Was ich gelernt habe · Thema „Erste Schritte“ · Frage · general.md › entries[3].question | Was ist dein Lieblingsbrot? | Entwurf |
| Was ich gelernt habe · Thema „Erste Schritte“ · Antwort Absatz 1 · general.md › entries[3].answer | Momentan ist mein Lieblingsbrot das Saatenbrot. Aber ein klassisches, reines Weizenbrot ist auch immer richtig gut. | Entwurf |
| Was ich gelernt habe · Thema · Überschrift · general.md › topic | Starter | fertig |
| Was ich gelernt habe · Thema „Starter“ · Frage · Markierung · general.md › entries[4].tag | ging schief | fertig |
| Was ich gelernt habe · Thema „Starter“ · Frage · general.md › entries[4].question | Da steht Flüssigkeit auf meinem Starter. Ist der kaputt? | Entwurf |
| Was ich gelernt habe · Thema „Starter“ · Antwort Absatz 1 · general.md › entries[4].answer | Das ist ganz normal. Der Starter wurde einfach länger nicht gefüttert. Ich schütte die Flüssigkeit weg und füttere ihn wie gewohnt. Es kann ein paar Fütterungen dauern, bis er wieder bei alter Stärke ist. | Entwurf |
| Was ich gelernt habe · Thema „Starter“ · Frage · Markierung · general.md › entries[5].tag | abkürzung | fertig |
| Was ich gelernt habe · Thema „Starter“ · Frage · general.md › entries[5].question | Welcher Teil des Starters kommt zurück in den Kühlschrank? | Entwurf |
| Was ich gelernt habe · Thema „Starter“ · Antwort Absatz 1 · general.md › entries[5].answer | Ich möchte immer einen möglichst aktiven und gesunden Starter behalten. Deshalb nehme ich direkt beim Teigmischen eine kleine Menge vom aktiven Starter und füttere sie nochmal im Verhältnis 1:1:1. Dann lasse ich sie noch 1 h bei Zimmertemperatur stehen, bevor sie in den Kühlschrank kommt. Dort lasse ich den Starter bis zu einer Woche, aber meistens brauche ich ihn eh schon vorher wieder. | Entwurf |
| Was ich gelernt habe · Thema „Starter“ · Frage · Markierung · general.md › entries[6].tag | abkürzung | fertig |
| Was ich gelernt habe · Thema „Starter“ · Frage · general.md › entries[6].question | Mein Starter ist zu früh fertig. | Entwurf |
| Was ich gelernt habe · Thema „Starter“ · Antwort Absatz 1 · general.md › entries[6].answer | Wenn du nicht die Möglichkeit hast, den Starter später zu füttern, kannst du ihn auch einfach in einem höheren Verhältnis wie 1:5:5 füttern. Dadurch hat er mehr Futter und braucht entsprechend länger, bis er an seinem Peak ankommt. Bei so einem Verhältnis würde ich je nach Temperatur grob von 8 bis 12 h ausgehen. | Entwurf |
| Was ich gelernt habe · Thema „Starter“ · Frage · general.md › entries[7].question | Was ist Discard, und muss ich den wegwerfen? | Entwurf |
| Was ich gelernt habe · Thema „Starter“ · Antwort Absatz 1 · general.md › entries[7].answer | Discard ist der Teil, der jedes Mal beim Füttern des Starters übrig bleibt. Man muss ihn nicht wegschmeißen, man kann ihn auch sammeln und für andere Rezepte verwenden. Damit habe ich allerdings selbst noch keine Erfahrung gemacht. | Entwurf |
| Was ich gelernt habe · Thema „Starter“ · Antwort Absatz 2 · general.md › entries[7].answer | Schau einfach mal auf TikTok oder in Instagram-Reels. Das ist immer eine gute Inspirationsquelle für neue und ausgefallene Sauerteig-Rezepte. | Entwurf |
| Was ich gelernt habe · Thema · Überschrift · general.md › topic | Teig & Gare | fertig |
| Was ich gelernt habe · Thema „Teig & Gare“ · Frage · general.md › entries[8].question | Woran erkenne ich, dass die Stockgare fertig ist? | Entwurf |
| Was ich gelernt habe · Thema „Teig & Gare“ · Antwort Absatz 1 · general.md › entries[8].answer | Vor allem am Volumen. Bei hellem Teig sind es etwa 50 % mehr, bei Vollkorn oder Saaten eher 30 bis 40 %. Am einfachsten markierst du dir den Anfangsstand mit einem Klebeband am Gefäß. Außerdem ist der Teig dann schön gewölbt und hat am Rand und an der Oberfläche Blasen. | Entwurf |
| Was ich gelernt habe · Thema „Teig & Gare“ · Frage · Markierung · general.md › entries[9].tag | abkürzung | fertig |
| Was ich gelernt habe · Thema „Teig & Gare“ · Frage · general.md › entries[9].question | Wie wird das Brot fluffiger? | Entwurf |
| Was ich gelernt habe · Thema „Teig & Gare“ · Antwort Absatz 1 · general.md › entries[9].answer | Da gibt es viele Einflussfaktoren. Den größten Effekt hat bei mir ein eiweißreicheres Mehl gebracht. Welche Mehle ich benutze, findest du weiter unten. | Entwurf |
| Was ich gelernt habe · Thema „Teig & Gare“ · Frage · Markierung · general.md › entries[10].tag | abkürzung | fertig |
| Was ich gelernt habe · Thema „Teig & Gare“ · Frage · general.md › entries[10].question | Mild oder sauer, woran liegt das? | Entwurf |
| Was ich gelernt habe · Thema „Teig & Gare“ · Antwort Absatz 1 · general.md › entries[10].answer | Es kommt immer darauf an. Als grobe Regel kann man sich aber merken, dass ein Teig, der warm und kurz geht, eher mild wird. Geht er lange und kalt, zum Beispiel über Nacht im Kühlschrank, wird das Brot saurer und aromatischer. | Entwurf |
| Was ich gelernt habe · Thema „Teig & Gare“ · Frage · Markierung · general.md › entries[11].tag | abkürzung | fertig |
| Was ich gelernt habe · Thema „Teig & Gare“ · Frage · general.md › entries[11].question | Mein Gärkorb ist eigentlich zu klein. | Entwurf |
| Was ich gelernt habe · Thema „Teig & Gare“ · Antwort Absatz 1 · general.md › entries[11].answer | Wenn der Gärkorb schon von Beginn an mehr als zu zwei Dritteln gefüllt ist, wäre ich vorsichtig. Der Teig geht im Kühlschrank nochmal ein bisschen auf, und übergelaufener Teig im Kühlschrank macht keinen Spaß. | Entwurf |
| Was ich gelernt habe · Thema „Teig & Gare“ · Antwort Absatz 2 · general.md › entries[11].answer | Du kannst dir aber auch einen Gärkorb aus einem Nudelsieb und einem gut bemehlten Küchentuch bauen. Das funktioniert genauso. | Entwurf |
| Was ich gelernt habe · Thema „Teig & Gare“ · Antwort Absatz 3 · general.md › entries[11].answer | Zur Not kannst du den Teig auch einfach über Nacht in eine Schüssel geben, so habe ich auch angefangen. Allerdings kommt dann keine Luft an den Teig, und er bleibt klebrig und lässt sich schlecht stürzen und einschneiden. | Entwurf |
| Was ich gelernt habe · Thema „Teig & Gare“ · Frage · Markierung · general.md › entries[12].tag | ging schief | fertig |
| Was ich gelernt habe · Thema „Teig & Gare“ · Frage · general.md › entries[12].question | Der Teig klebt am Gärkorb fest. | Entwurf |
| Was ich gelernt habe · Thema „Teig & Gare“ · Antwort Absatz 1 · general.md › entries[12].answer | Ich würde auf jeden Fall empfehlen, das Gärkörbchen richtig großzügig zu bemehlen, genauso wie den Topf. Hau lieber etwas zu viel Mehl drauf, es darf gerne überall eine richtige Schicht sein. | Entwurf |
| Was ich gelernt habe · Thema „Teig & Gare“ · Antwort Absatz 2 · general.md › entries[12].answer | Durch die Feuchtigkeit im Kühlschrank ist die Gefahr groß, dass der Teig am Gärkorb hängen bleibt. Und nichts ist ärgerlicher, als wenn ein perfektes Brot im letzten Schritt beim Stürzen in den Topf aufreißt. | Entwurf |
| Was ich gelernt habe · Thema „Teig & Gare“ · Antwort Absatz 3 · general.md › entries[12].answer | Hab keine Angst vor zu viel Mehl. Nach dem Backen kannst du es ganz einfach wieder abklopfen. | Entwurf |
| Was ich gelernt habe · Thema „Teig & Gare“ · Frage · Markierung · general.md › entries[13].tag | ging schief | fertig |
| Was ich gelernt habe · Thema „Teig & Gare“ · Frage · general.md › entries[13].question | Welcher Fehler ist mir am häufigsten passiert? | Entwurf |
| Was ich gelernt habe · Thema „Teig & Gare“ · Antwort Absatz 1 · general.md › entries[13].answer | Zu wenig Spannung beim Formen. Der Laib läuft dann im Topf in die Breite, statt nach oben zu gehen. Deshalb forme ich ihn erst vor, lasse ihn kurz ruhen und forme ihn dann richtig straff. | Entwurf |
| Was ich gelernt habe · Thema · Überschrift · general.md › topic | Backen & Aufbewahren | fertig |
| Was ich gelernt habe · Thema „Backen & Aufbewahren“ · Frage · Markierung · general.md › entries[14].tag | ging schief | fertig |
| Was ich gelernt habe · Thema „Backen & Aufbewahren“ · Frage · general.md › entries[14].question | Mein Brot geht im Ofen kaum auf. | Entwurf |
| Was ich gelernt habe · Thema „Backen & Aufbewahren“ · Antwort Absatz 1 · general.md › entries[14].answer | Wenn man danach googelt oder TikTok oder eine KI fragt, heißt es immer gleich Übergare oder ein zu inaktiver Starter. Das kann natürlich sein, war bei mir aber in den seltensten Fällen das Problem. | Entwurf |
| Was ich gelernt habe · Thema „Backen & Aufbewahren“ · Antwort Absatz 2 · general.md › entries[14].answer | Bei mir lag es meistens daran, dass mein Teig nicht genug Spannung hatte und im Topf eher in die Breite ging, als schön nach oben aufzugehen. | Entwurf |
| Was ich gelernt habe · Thema „Backen & Aufbewahren“ · Antwort Absatz 3 · general.md › entries[14].answer | Außerdem sollte man gerade bei Broten mit viel Vollkorn oder Saaten nicht zu viel erwarten. Die gehen in der Regel nicht so weit auf wie ein reines Weizenbrot. | Entwurf |
| Was ich gelernt habe · Thema „Backen & Aufbewahren“ · Frage · Markierung · general.md › entries[15].tag | abkürzung | fertig |
| Was ich gelernt habe · Thema „Backen & Aufbewahren“ · Frage · general.md › entries[15].question | Wie viel soll das Brot im Ofen noch aufgehen? | Entwurf |
| Was ich gelernt habe · Thema „Backen & Aufbewahren“ · Antwort Absatz 1 · general.md › entries[15].answer | Je nach Brotsorte etwa 20 bis 50 %. Ein helles Weizenbrot geht eher mehr auf, Brote mit Vollkorn oder Saaten eher weniger. Das meiste passiert direkt in den ersten 15 bis 20 Minuten. Sobald du den Deckel abnimmst, siehst du also direkt, ob es geklappt hat. | Entwurf |
| Was ich gelernt habe · Thema „Backen & Aufbewahren“ · Frage · Markierung · general.md › entries[16].tag | ging schief | fertig |
| Was ich gelernt habe · Thema „Backen & Aufbewahren“ · Frage · general.md › entries[16].question | Die Krume ist feucht und klebrig, obwohl die Kruste perfekt aussieht. | Entwurf |
| Was ich gelernt habe · Thema „Backen & Aufbewahren“ · Antwort Absatz 1 · general.md › entries[16].answer | Das passiert mir, wenn ich es nicht mehr abwarten kann und das Brot zu früh anschneide. Das Auskühlen ist wirklich wichtig, dabei entweicht noch einiges an Feuchtigkeit aus dem Brot. Falls das nichts bringt, kannst du auch versuchen, den Deckel im Ofen ein paar Minuten früher abzunehmen. Denn solange der Deckel drauf ist, entweicht kaum Feuchtigkeit. | Entwurf |
| Was ich gelernt habe · Thema „Backen & Aufbewahren“ · Frage · Markierung · general.md › entries[17].tag | abkürzung | fertig |
| Was ich gelernt habe · Thema „Backen & Aufbewahren“ · Frage · general.md › entries[17].question | Wie halte ich mein Brot länger frisch? | Entwurf |
| Was ich gelernt habe · Thema „Backen & Aufbewahren“ · Antwort Absatz 1 · general.md › entries[17].answer | Wenn ich mein Brot nicht innerhalb der nächsten 2 bis 3 Tage aufbrauche, schneide ich es in Scheiben und friere sie ein. Dann einfach wieder auftauen, kurz in der Pfanne, im Toaster oder im Airfryer warm machen, und man hat wieder ein (fast) perfektes, frisches Brot. Ich muss allerdings sagen, dass es natürlich nicht 100 % das Gleiche ist wie ein frisch gebackenes Brot. Aber der Unterschied ist wirklich klein, und für den Alltag ist das einfach viel praktischer. | Entwurf |
| Was ich gelernt habe · Thema · Überschrift · general.md › topic | Mehl | fertig |
| Was ich gelernt habe · Thema „Mehl“ · Frage · general.md › entries[18].question | Welche Mehle verwende ich? | Entwurf |
| Was ich gelernt habe · Thema „Mehl“ · Mehltabelle · flours.yaml › intro | Das sind die Mehle, die ich gerade benutze. Alle Werte sind pro 100 g. | Entwurf |
| Was ich gelernt habe · Thema „Mehl“ · Mehltabelle · flours.yaml · Kopfleiste · FlourTable.astro | Mehle / werte pro 100 g | fertig |
| Was ich gelernt habe · Thema „Mehl“ · Mehltabelle · flours.yaml · Spaltenköpfe (Herkunft klein unter dem Mehl) · FlourTable.astro | Mehl / Eiweiß / Besonderheit / Wofür | fertig |
| Was ich gelernt habe · Thema „Mehl“ · Mehltabelle · flours.yaml › groups[0].heading | Helle Weizenmehle | Entwurf |
| Was ich gelernt habe · Thema „Mehl“ · Mehltabelle · flours.yaml › groups[0].flours[0] (Ballaststoffe nicht angezeigt) | T55 / T550 (Tarwebloem T55/505) / Molen de Windotter / 14,1 g / mit Weizengluten aufgestärkt, stärkstes Mehl / Ciabatta, Focaccia, Toast, Teige mit 75–85 % Wasser | Entwurf |
| Was ich gelernt habe · Thema „Mehl“ · Mehltabelle · flours.yaml › groups[0].flours[1] (Ballaststoffe nicht angezeigt) | T65 (Franse Tarwebloem T65) / Molen de Windotter / 11,1 g / mit Malz und Enzym, bräunt gut, kräftiger Geschmack / Baguette, Landbrot, Standardbrot (68–75 % Wasser) | Entwurf |
| Was ich gelernt habe · Thema „Mehl“ · Mehltabelle · flours.yaml › groups[0].flours[2] (Ballaststoffe nicht angezeigt) | Weizenmehl Type 550 S-Fit / Heimatsmühle / 12 g / laut Packung hoher Feuchtklebergehalt, für ein deutsches 550 sehr backstark / Weißbrot, gern 50/50 mit 1050 | Entwurf |
| Was ich gelernt habe · Thema „Mehl“ · Mehltabelle · flours.yaml › groups[0].flours[3] (Ballaststoffe nicht angezeigt) | Weizenmehl (Tarwebloem) / Luna e Terra (Demeter) / – / Type unbekannt / helle Brote, besser gemischt mit stärkerem Mehl | Entwurf |
| Was ich gelernt habe · Thema „Mehl“ · Mehltabelle · flours.yaml › groups[1].heading | Dunkleres Weizenmehl | Entwurf |
| Was ich gelernt habe · Thema „Mehl“ · Mehltabelle · flours.yaml › groups[1].flours[0] (Ballaststoffe nicht angezeigt) | Weizenmehl Type 1050 / Heimatsmühle / 12 g / kein Vollkorn, aber kräftiger und dunkler / helles Landbrot, Mischungen, Ersatz für T65 in Vollkornbroten | Entwurf |
| Was ich gelernt habe · Thema „Mehl“ · Mehltabelle · flours.yaml › groups[2].heading | Vollkornmehle | Entwurf |
| Was ich gelernt habe · Thema „Mehl“ · Mehltabelle · flours.yaml › groups[2].flours[0] (Ballaststoffe nicht angezeigt) | Weizenvollkorn / Heimatsmühle / 11 g / bindet mehr Wasser, gärt schneller / Vollkornanteil im Brot | Entwurf |
| Was ich gelernt habe · Thema „Mehl“ · Mehltabelle · flours.yaml › groups[2].flours[1] (Ballaststoffe nicht angezeigt) | Weizenvollkorn / Luna e Terra (Demeter) / – / wie oben / Vollkornanteil im Brot | Entwurf |
| Was ich gelernt habe · Thema „Mehl“ · Mehltabelle · flours.yaml › groups[2].flours[2] (Ballaststoffe nicht angezeigt) | Dinkelvollkorn / Heimatsmühle / 12 g / empfindliches Gluten: wenig kneten, sanft falten / Dinkelanteil bis ca. 30 % | Entwurf |
| Was ich gelernt habe · Thema „Mehl“ · Mehltabelle · flours.yaml › groups[2].flours[3] (Ballaststoffe nicht angezeigt) | Dinkelvollkorn (Volkoren Speltmeel) / Luna e Terra (Demeter) / – / wie oben / Dinkelanteil bis ca. 30 % | Entwurf |
| Was ich gelernt habe · Thema „Mehl“ · Mehltabelle · flours.yaml › groups[2].flours[4] (Ballaststoffe nicht angezeigt) | Roggenvollkorn (Roggemeel Volkoren) / Luna e Terra (Demeter) / 9,5 g / kaum backstarkes Gluten, viel Aroma, hält Brot lange saftig / Starter füttern, 10–20 % im Brot | Entwurf |
| Was ich gelernt habe · Thema „Mehl“ · Mehltabelle · flours.yaml › rules[0] | Die Backstärke steht im Eiweiß, nicht in der Type-Zahl. Für Brot nehme ich mindestens 11 g, für viel Wasser 12 bis 14 g. | Entwurf |
| Was ich gelernt habe · Thema „Mehl“ · Mehltabelle · flours.yaml › rules[1] | Mehr Ballaststoffe heißt mehr Wasser im Teig und eine schnellere Gärung, deshalb gebe ich je nach Mehl ein paar Gramm Wasser mehr dazu. | Entwurf |
| Was ich gelernt habe · Thema „Mehl“ · Mehltabelle · flours.yaml › rules[2] | Vollkorn lagere ich kühl und verbrauche es innerhalb von 1 bis 3 Monaten. | Entwurf |
| Was ich gelernt habe · Thema · Überschrift · general.md › topic | Equipment | fertig |
| Was ich gelernt habe · Thema „Equipment“ · Frage · general.md › entries[19].question | Was brauche ich am Anfang? | Entwurf |
| Was ich gelernt habe · Thema „Equipment“ · Antwort Absatz 1 · general.md › entries[19].answer | Ich kann gar nicht genau sagen, was man am Anfang wirklich braucht. Als ich angefangen habe, habe ich direkt ein Sauerteig-Starter-Kit mit Gärkorb, Starterglas, Messer und Topf bekommen. Mehr braucht man definitiv nicht. | Entwurf |
| Was ich gelernt habe · Thema „Equipment“ · Antwort Zwischenüberschrift 2 · general.md › entries[19].answer | Gläser | Entwurf |
| Was ich gelernt habe · Thema „Equipment“ · Antwort Absatz 3 · general.md › entries[19].answer | Was die Arbeit angenehmer macht, sind 2 bis 3 alte Gläser für den Starter, da tun es auch Joghurtgläser. | Entwurf |
| Was ich gelernt habe · Thema „Equipment“ · Antwort Zwischenüberschrift 4 · general.md › entries[19].answer | Topf | Entwurf |
| Was ich gelernt habe · Thema „Equipment“ · Antwort Absatz 5 · general.md › entries[19].answer | Als Topf habe ich mir damals einfach einen Gusseisentopf von Ikea geholt. Der kostet unter 50 € und macht seinen Job wirklich gut. Ich habe ehrlich gesagt keinen Unterschied zu einem Topf von Le Creuset gemerkt, außer dass der deutlich cooler aussieht, haha. | Entwurf |
| Was ich gelernt habe · Thema „Equipment“ · Antwort Zwischenüberschrift 6 · general.md › entries[19].answer | Rühren und Kneten | Entwurf |
| Was ich gelernt habe · Thema „Equipment“ · Antwort Absatz 7 · general.md › entries[19].answer | Den Danish Dough Whisk, also diesen Stab zum Umrühren, finde ich dagegen extrem unpraktisch und verwende ihn kaum. Ich rühre am Anfang lieber alles mit einem Löffel um und knete den Teig dann mit der Hand. | Entwurf |
| Was ich gelernt habe · Thema „Equipment“ · Antwort Absatz 8 · general.md › entries[19].answer | Wenn du eine Küchenmaschine hast, ist das natürlich viel entspannter. Gerade beim Toast, den man eine Weile kneten sollte, erleichtert das den Ablauf enorm. | Entwurf |
| Was ich gelernt habe · Thema „Equipment“ · Antwort Zwischenüberschrift 9 · general.md › entries[19].answer | Für den Anfang | Entwurf |
| Was ich gelernt habe · Thema „Equipment“ · Antwort Absatz 10 · general.md › entries[19].answer | Zusammengefasst tun es für den Anfang ein Gärkorb und ein Glas für den Starter. Einen Gusseisentopf kannst du dir besorgen, wenn du merkst, dass dir das Backen Spaß macht. Vorher reicht auch eine Schale Wasser im Ofen, so wie beim Ciabatta. | Entwurf |

## Starter

Seite /starter/.

36 Texte: 17 fertig, 17 Entwurf, 2 TODO(valentin).

| Ort/Feld | Aktueller Text | Status |
| --- | --- | --- |
| Browser-Tab und Link-Vorschau · Titel · BaseLayout.astro | Starter · pH4 | fertig |
| Suchmaschinen und Link-Vorschau · Beschreibung · st-00-starter.md › subtitle | TODO(valentin): ein Satz | TODO(valentin) |
| Link-Vorschau-Bild · Code / Titel · st-00-starter.md › code, title | ST-00 / Starter | fertig |
| Link-Vorschau-Bild · Zeile · og/[slug].astro | ST-00 · 1:1:1 · einmal täglich, bei Zimmertemperatur | Entwurf |
| Hero · Code · st-00-starter.md › code | ST-00 | fertig |
| Hero · Titel · st-00-starter.md › title | Starter | fertig |
| Hero · Untertitel · st-00-starter.md › subtitle | TODO(valentin): ein Satz | TODO(valentin) |
| Glas · vorgelesen · StarterJar.astro | ASCII-Glas mit Starter, der aufgeht und wieder fällt. | fertig |
| Glas · Text · st-00-starter.md › intro | Entwurf: Mein Starter ist ein Weizenvollkorn-Starter. Ich füttere ihn einmal am Tag und backe, wenn er verdoppelt ist. | Entwurf |
| Glas · Stufe 1 (Zeit / Text) · st-00-starter.md › jarStages[0] | 0 h / gefüttert | fertig |
| Glas · Stufe 2 (Zeit / Text) · st-00-starter.md › jarStages[1] | 4–6 h / verdoppelt, jetzt backen | fertig |
| Glas · Stufe 3 (Zeit / Text) · st-00-starter.md › jarStages[2] | danach / fällt wieder zusammen | fertig |
| Glas · Randnotiz · st-00-starter.md › jarNote | die = striche sind mein gummiband. | fertig (bestätigen) |
| Seitenspalte · vorgelesen · starter.astro | Fütterung, Foto und Schriftfeld | fertig |
| Fütterung · Überschrift · starter.astro | Fütterung | fertig |
| Fütterung · Zeile 01 · starter.astro / st-00-starter.md › feeding.ratio | Verhältnis / 1:1:1 | Entwurf |
| Fütterung · Zeile 02 · starter.astro / st-00-starter.md › flour | Mehl / Weizenvollkorn | Entwurf |
| Fütterung · Zeile 03 · starter.astro / st-00-starter.md › feeding.schedule | Rhythmus / einmal täglich, bei Zimmertemperatur | Entwurf |
| Foto Starterglas · Beschriftung (Kasten / Text) · DetailPhoto.astro / st-00-starter.md › photo.caption | detail / so sieht mein aktiver starter aus (hier mit weizenvollkorn) | fertig |
| Foto Starterglas · Alternativtext, vorgelesen · st-00-starter.md › photo.alt | Aktiver Weizenvollkorn-Starter im Glas, von oben, mit Blasen an der Oberfläche. | fertig |
| Schriftfeld · objekt (nur Desktop) · starter.astro | objekt / Starter | fertig |
| Schriftfeld · blatt · starter.astro | blatt / ST-00 | fertig |
| Schriftfeld · mehl · st-00-starter.md › flour | mehl / weizenvollkorn | Entwurf |
| Hauptteil · Überschrift · starter.astro | So füttere ich ihn | fertig |
| Hauptteil · Abschnitt 1 · Überschrift · st-00-starter.md › sections[0].heading | Was 1:1:1 heißt | Entwurf |
| Hauptteil · Abschnitt 1 · Absatz 1 · st-00-starter.md › sections[0].body[0] | Entwurf: 1:1:1 sind Gewichtsteile von Starter, Mehl und Wasser. Beispiel: 50 g Starter, 50 g Mehl und 50 g Wasser. | Entwurf |
| Hauptteil · Abschnitt 1 · Absatz 2 · st-00-starter.md › sections[0].body[1] | Entwurf: 1:2:2 nehme ich, wenn es warm ist oder bis zum Backen mehr Zeit vergeht. Mit der doppelten Menge Futter arbeitet er langsamer und hält länger durch. | Entwurf |
| Hauptteil · Abschnitt 2 · Überschrift · st-00-starter.md › sections[1].heading | Temperatur und Zeit | Entwurf |
| Hauptteil · Abschnitt 2 · Absatz 1 · st-00-starter.md › sections[1].body[0] | Entwurf: Je wärmer, desto schneller ist der Starter oben, je kühler, desto später. Bei Zimmertemperatur dauert es nach dem Füttern bei mir etwa 3–4 h, bis er verdoppelt ist. | Entwurf |
| Hauptteil · Abschnitt 2 · Absatz 2 · st-00-starter.md › sections[1].body[1] | Entwurf: Über 24 °C füttere ich zweimal am Tag oder 1:2:2. Ist der Starter kalt, füttere ich ihn mit etwa 45 °C warmem Wasser und stelle ihn danach warm, dann wird er schneller wach. | Entwurf |
| Hauptteil · Abschnitt 3 · Überschrift · st-00-starter.md › sections[2].heading | Welches Mehl | Entwurf |
| Hauptteil · Abschnitt 3 · Absatz 1 · st-00-starter.md › sections[2].body[0] | Entwurf: Für einen Starter ist Roggenvollkorn meist am besten. Ich nehme oft Weizenvollkorn, wenn kein Roggen ins Brot soll: Etwa die Hälfte des Starters ist Mehl, und das landet im Teig. | Entwurf |
| Hauptteil · Abschnitt 3 · Absatz 2 · st-00-starter.md › sections[2].body[1] | Entwurf: Fehlt das Vollkorn, geht T65 mit Malz fast genauso gut. | Entwurf |
| Hauptteil · Abschnitt 4 · Überschrift · st-00-starter.md › sections[3].heading | Roggen auf Weizen umstellen | Entwurf |
| Hauptteil · Abschnitt 4 · Absatz 1 · st-00-starter.md › sections[3].body[0] | Entwurf: Einen Roggenstarter stelle ich um, indem ich ihn einige Fütterungen lang mit Weizenmehl füttere. | Entwurf |
| Knopf unten · starter.astro | Zu allen Rezepten | fertig |

## BR-01 Weizenbrot

Seite /rezepte/br-01-weizenbrot/. Quelle: br-01-weizenbrot.md.

119 Texte: 18 fertig, 99 Entwurf, 2 TODO(valentin).

| Ort/Feld | Aktueller Text | Status |
| --- | --- | --- |
| Browser-Tab und Link-Vorschau · Titel · BaseLayout.astro | Weizenbrot · pH4 | fertig |
| Suchmaschinen und Link-Vorschau · Beschreibung · br-01-weizenbrot.md › subtitle | TODO(valentin): ein Satz | TODO(valentin) |
| Link-Vorschau-Bild · Code / Titel / Zeile · og/[slug].astro | BR-01 / Weizenbrot / BR-01 · über nacht · ca. 24 h | fertig |
| Hero · Code · br-01-weizenbrot.md › code | BR-01 | fertig |
| Hero · Titel (auch Navigation, Rezeptliste, Schriftfeld) · br-01-weizenbrot.md › title | Weizenbrot | fertig |
| Hero · Untertitel · br-01-weizenbrot.md › subtitle | TODO(valentin): ein Satz | TODO(valentin) |
| Hero · Zeile unter dem Untertitel, Plan „Über Nacht“ · br-01-weizenbrot.md › plans.nacht.duration | ca. 24 h | Entwurf |
| Hero · Zeile unter dem Untertitel, Plan „An einem Tag“ · br-01-weizenbrot.md › plans.tag.duration | ca. 13 h | Entwurf |
| Hero · Foto, vorgelesen · rezepte/[slug].astro | Weizenbrot, der ganze Laib | fertig |
| Hero · Maßlinie · br-01-weizenbrot.md › loaf.lengthCm, loaf.widthCm | 30 × 20 cm | Entwurf |
| Hero · Maßlinie, vorgelesen · rezepte/[slug].astro | Laib etwa 30 cm lang und 20 cm breit | Entwurf |
| Mehl-Variante (nur vorgelesen, Tabellenbeschriftung „Zutaten …“) · br-01-weizenbrot.md › variants[0].label | Standard | Entwurf |
| Umschalter plan · Option 1 · br-01-weizenbrot.md › plans.nacht.label | Über Nacht | fertig |
| Umschalter plan · Option 2 · br-01-weizenbrot.md › plans.tag.label | An einem Tag | fertig |
| Stückliste · Kopf rechts (Ertrag) · br-01-weizenbrot.md › loaf.yieldLabel | 1 laib | fertig |
| Stückliste · Pos. 01 (Menge / Zutat) · br-01-weizenbrot.md › variants[0].ingredients[0] | 350 g / Weizenmehl T65 | Entwurf |
| Stückliste · Pos. 02 (Menge / Zutat) · br-01-weizenbrot.md › variants[0].ingredients[1] | 225 g / Weizenmehl T55 | Entwurf |
| Stückliste · Pos. 03 (Menge / Zutat) · br-01-weizenbrot.md › variants[0].ingredients[2] | 365 g / Wasser | Entwurf |
| Stückliste · Pos. 04 (Menge / Zutat) · br-01-weizenbrot.md › variants[0].ingredients[3] | 120 g / Starter | Entwurf |
| Stückliste · Pos. 05 (Menge / Zutat) · br-01-weizenbrot.md › variants[0].ingredients[4] | 11 g / Salz | Entwurf |
| Stückliste · Fußzeile (Gärkorb/Form) · br-01-weizenbrot.md › loaf.basket | gärkorb oval 30 cm | Entwurf |
| Schriftfeld · plan („Über Nacht“) · br-01-weizenbrot.md › plans.nacht.label | Über Nacht | fertig |
| Schriftfeld · dauer („Über Nacht“) · br-01-weizenbrot.md › plans.nacht.duration | ca. 24 h | Entwurf |
| Schriftfeld · plan („An einem Tag“) · br-01-weizenbrot.md › plans.tag.label | An einem Tag | fertig |
| Schriftfeld · dauer („An einem Tag“) · br-01-weizenbrot.md › plans.tag.duration | ca. 13 h | Entwurf |
| Schriftfeld · stand (Datum der letzten Änderung, automatisch aus Git) · recipeStand.ts | 12/2026 | fertig |
| Krume · Foto, vorgelesen · rezepte/[slug].astro | Anschnitt von Weizenbrot | fertig |
| Krume · Bildunterschrift rechts · rezepte/[slug].astro | krume · Weizenbrot | fertig |
| Arbeitsplan „Über Nacht“ · Phase ab 010 · br-01-weizenbrot.md › plans.nacht.steps[0].phase | Vorabend | Entwurf |
| Arbeitsplan „Über Nacht“ · 010 · Arbeitsgang · br-01-weizenbrot.md › plans.nacht.steps[0].text | Starter aus dem Kühlschrank nehmen und füttern. | Entwurf |
| Arbeitsplan „Über Nacht“ · 010 · Dauer · br-01-weizenbrot.md › plans.nacht.steps[0].duration | 5 min | Entwurf |
| Arbeitsplan „Über Nacht“ · Phase ab 020 · br-01-weizenbrot.md › plans.nacht.steps[1].phase | Morgens | Entwurf |
| Arbeitsplan „Über Nacht“ · 020 · Arbeitsgang · br-01-weizenbrot.md › plans.nacht.steps[1].text | Starter füttern, etwas mehr ansetzen als das Rezept braucht (so bleibt genug für einen frischen Starter übrig), warten bis er verdoppelt ist. | Entwurf |
| Arbeitsplan „Über Nacht“ · 020 · Dauer · br-01-weizenbrot.md › plans.nacht.steps[1].duration | 3–4 h | Entwurf |
| Arbeitsplan „Über Nacht“ · 030 · Arbeitsgang · br-01-weizenbrot.md › plans.nacht.steps[2].text | Mehl und Wasser mischen (Autolyse). | Entwurf |
| Arbeitsplan „Über Nacht“ · 030 · Dauer · br-01-weizenbrot.md › plans.nacht.steps[2].duration | 45 min | Entwurf |
| Arbeitsplan „Über Nacht“ · Phase ab 040 · br-01-weizenbrot.md › plans.nacht.steps[3].phase | Mittags | Entwurf |
| Arbeitsplan „Über Nacht“ · 040 · Arbeitsgang · br-01-weizenbrot.md › plans.nacht.steps[3].text | Starter und Salz einarbeiten. | Entwurf |
| Arbeitsplan „Über Nacht“ · 040 · Dauer · br-01-weizenbrot.md › plans.nacht.steps[3].duration | 10 min | Entwurf |
| Arbeitsplan „Über Nacht“ · 040 · Randnotiz · br-01-weizenbrot.md › plans.nacht.steps[3].note | salz kommt bei mir oft erst beim 1. falten rein. merkt keiner. | Entwurf |
| Arbeitsplan „Über Nacht“ · 050 · Arbeitsgang · br-01-weizenbrot.md › plans.nacht.steps[4].text | Stockgare mit 3–4 Mal Dehnen und Falten, bis +50 % Volumen. | Entwurf |
| Arbeitsplan „Über Nacht“ · 050 · Dauer · br-01-weizenbrot.md › plans.nacht.steps[4].duration | 4–6 h | Entwurf |
| Arbeitsplan „Über Nacht“ · 050 · Randnotiz · br-01-weizenbrot.md › plans.nacht.steps[4].note | klebeband ans gefäß: anfangsstand markieren, dann siehst du die +50 %. | Entwurf |
| Arbeitsplan „Über Nacht“ · Phase ab 060 · br-01-weizenbrot.md › plans.nacht.steps[5].phase | Nachmittags | Entwurf |
| Arbeitsplan „Über Nacht“ · 060 · Arbeitsgang · br-01-weizenbrot.md › plans.nacht.steps[5].text | Vorformen, 20 min ruhen, straff formen, in den Gärkorb. | Entwurf |
| Arbeitsplan „Über Nacht“ · 060 · Dauer · br-01-weizenbrot.md › plans.nacht.steps[5].duration | 40 min | Entwurf |
| Arbeitsplan „Über Nacht“ · Phase ab 070 · br-01-weizenbrot.md › plans.nacht.steps[6].phase | Abends | Entwurf |
| Arbeitsplan „Über Nacht“ · 070 · Arbeitsgang · br-01-weizenbrot.md › plans.nacht.steps[6].text | Abgedeckt in den Kühlschrank. | Entwurf |
| Arbeitsplan „Über Nacht“ · 070 · Dauer · br-01-weizenbrot.md › plans.nacht.steps[6].duration | 10–14 h | Entwurf |
| Arbeitsplan „Über Nacht“ · Phase ab 080 · br-01-weizenbrot.md › plans.nacht.steps[7].phase | Tag 2 | Entwurf |
| Arbeitsplan „Über Nacht“ · 080 · Arbeitsgang (Backschritt, bekommt bei anderer Menge den Zusatz aus „Überall“) · br-01-weizenbrot.md › plans.nacht.steps[7].text | Topf 50 min bei 250 °C vorheizen, einschneiden, 20 min mit Deckel bei 250 °C, 20–25 min ohne Deckel bei 220 °C. | Entwurf |
| Arbeitsplan „Über Nacht“ · 080 · Dauer · br-01-weizenbrot.md › plans.nacht.steps[7].duration | 1,5 h | Entwurf |
| Arbeitsplan „Über Nacht“ · 080 · Randnotiz · br-01-weizenbrot.md › plans.nacht.steps[7].note | fertig? laib umdrehen und auf den boden klopfen: klingt hohl. farbe nur grob (nicht zu dunkel), sicher geht das thermometer, vor allem bei großen laiben. | Entwurf |
| Arbeitsplan „Über Nacht“ · 090 · Arbeitsgang · br-01-weizenbrot.md › plans.nacht.steps[8].text | Mindestens 2 h auskühlen lassen. | Entwurf |
| Arbeitsplan „Über Nacht“ · 090 · Dauer · br-01-weizenbrot.md › plans.nacht.steps[8].duration | 2 h | Entwurf |
| Arbeitsplan „An einem Tag“ · Phase ab 010 · br-01-weizenbrot.md › plans.tag.steps[0].phase | Morgens | Entwurf |
| Arbeitsplan „An einem Tag“ · 010 · Arbeitsgang · br-01-weizenbrot.md › plans.tag.steps[0].text | Entwurf: Starter füttern, etwas mehr ansetzen als das Rezept braucht (so bleibt genug für einen frischen Starter übrig), warten bis er verdoppelt ist. | Entwurf |
| Arbeitsplan „An einem Tag“ · 010 · Dauer · br-01-weizenbrot.md › plans.tag.steps[0].duration | 3–4 h | Entwurf |
| Arbeitsplan „An einem Tag“ · 020 · Arbeitsgang · br-01-weizenbrot.md › plans.tag.steps[1].text | Entwurf: Mehl und Wasser mischen (Autolyse). | Entwurf |
| Arbeitsplan „An einem Tag“ · 020 · Dauer · br-01-weizenbrot.md › plans.tag.steps[1].duration | 45 min | Entwurf |
| Arbeitsplan „An einem Tag“ · Phase ab 030 · br-01-weizenbrot.md › plans.tag.steps[2].phase | Mittags | Entwurf |
| Arbeitsplan „An einem Tag“ · 030 · Arbeitsgang · br-01-weizenbrot.md › plans.tag.steps[2].text | Entwurf: Starter und Salz einarbeiten. | Entwurf |
| Arbeitsplan „An einem Tag“ · 030 · Dauer · br-01-weizenbrot.md › plans.tag.steps[2].duration | 10 min | Entwurf |
| Arbeitsplan „An einem Tag“ · 030 · Randnotiz · br-01-weizenbrot.md › plans.tag.steps[2].note | salz kommt bei mir oft erst beim 1. falten rein. merkt keiner. | Entwurf |
| Arbeitsplan „An einem Tag“ · 040 · Arbeitsgang · br-01-weizenbrot.md › plans.tag.steps[3].text | Entwurf: Stockgare bei Raumtemperatur mit 3–4 Mal Dehnen und Falten, bis +50 % Volumen. | Entwurf |
| Arbeitsplan „An einem Tag“ · 040 · Dauer · br-01-weizenbrot.md › plans.tag.steps[3].duration | 4–6 h | Entwurf |
| Arbeitsplan „An einem Tag“ · 040 · Randnotiz · br-01-weizenbrot.md › plans.tag.steps[3].note | klebeband ans gefäß: anfangsstand markieren, dann siehst du die +50 %. | Entwurf |
| Arbeitsplan „An einem Tag“ · Phase ab 050 · br-01-weizenbrot.md › plans.tag.steps[4].phase | Nachmittags | Entwurf |
| Arbeitsplan „An einem Tag“ · 050 · Arbeitsgang · br-01-weizenbrot.md › plans.tag.steps[4].text | Entwurf: Vorformen, 20 min ruhen, straff formen, in den Gärkorb. | Entwurf |
| Arbeitsplan „An einem Tag“ · 050 · Dauer · br-01-weizenbrot.md › plans.tag.steps[4].duration | 40 min | Entwurf |
| Arbeitsplan „An einem Tag“ · Phase ab 060 · br-01-weizenbrot.md › plans.tag.steps[5].phase | Abends | Entwurf |
| Arbeitsplan „An einem Tag“ · 060 · Arbeitsgang · br-01-weizenbrot.md › plans.tag.steps[5].text | Entwurf: Stückgare im Gärkorb bei Raumtemperatur. | Entwurf |
| Arbeitsplan „An einem Tag“ · 060 · Dauer · br-01-weizenbrot.md › plans.tag.steps[5].duration | 1–1,5 h | Entwurf |
| Arbeitsplan „An einem Tag“ · 070 · Arbeitsgang · br-01-weizenbrot.md › plans.tag.steps[6].text | Entwurf: Topf 50 min bei 250 °C vorheizen (Start noch während der Stückgare). | Entwurf |
| Arbeitsplan „An einem Tag“ · 070 · Dauer · br-01-weizenbrot.md › plans.tag.steps[6].duration | 50 min | Entwurf |
| Arbeitsplan „An einem Tag“ · 080 · Arbeitsgang (Backschritt, bekommt bei anderer Menge den Zusatz aus „Überall“) · br-01-weizenbrot.md › plans.tag.steps[7].text | Entwurf: Einschneiden, 20 min mit Deckel bei 250 °C, 20–25 min ohne Deckel bei 220 °C. | Entwurf |
| Arbeitsplan „An einem Tag“ · 080 · Dauer · br-01-weizenbrot.md › plans.tag.steps[7].duration | 40–45 min | Entwurf |
| Arbeitsplan „An einem Tag“ · 080 · Randnotiz · br-01-weizenbrot.md › plans.tag.steps[7].note | fertig? laib umdrehen und auf den boden klopfen: klingt hohl. farbe nur grob (nicht zu dunkel), sicher geht das thermometer, vor allem bei großen laiben. | Entwurf |
| Arbeitsplan „An einem Tag“ · 090 · Arbeitsgang · br-01-weizenbrot.md › plans.tag.steps[8].text | Entwurf: Mindestens 2 h auskühlen lassen. | Entwurf |
| Arbeitsplan „An einem Tag“ · 090 · Dauer · br-01-weizenbrot.md › plans.tag.steps[8].duration | 2 h | Entwurf |
| Zeitplan „Über Nacht“ · Tagesnamen unter der Leiste (aus dem Start vorabend 21:00) · br-01-weizenbrot.md › plans.nacht.schedule.start | vorabend / tag 1 / tag 2 | fertig |
| Zeitplan „Über Nacht“ · Abschnitt 1 (Name / Dauer) · br-01-weizenbrot.md › plans.nacht.schedule.segments[0] | starter / über nacht | Entwurf |
| Zeitplan „Über Nacht“ · Abschnitt 2 (Name / Dauer) · br-01-weizenbrot.md › plans.nacht.schedule.segments[1] | starter / 3–4 h | Entwurf |
| Zeitplan „Über Nacht“ · Abschnitt 3 (Name / Dauer) · br-01-weizenbrot.md › plans.nacht.schedule.segments[2] | autolyse / 45 min | Entwurf |
| Zeitplan „Über Nacht“ · Abschnitt 4 (Name / Dauer) · br-01-weizenbrot.md › plans.nacht.schedule.segments[3] | stockgare / 4–6 h | Entwurf |
| Zeitplan „Über Nacht“ · Abschnitt 5 (Name / Dauer) · br-01-weizenbrot.md › plans.nacht.schedule.segments[4] | formen / 40 min | Entwurf |
| Zeitplan „Über Nacht“ · Abschnitt 6 (Name / Dauer) · br-01-weizenbrot.md › plans.nacht.schedule.segments[5] | kühlschrank / 10–14 h | Entwurf |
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
| Zeitplan „An einem Tag“ · Tagesnamen unter der Leiste (aus dem Start tag 1 07:00) · br-01-weizenbrot.md › plans.tag.schedule.start | tag 1 | fertig |
| Zeitplan „An einem Tag“ · Abschnitt 1 (Name / Dauer) · br-01-weizenbrot.md › plans.tag.schedule.segments[0] | starter / 3–4 h | Entwurf |
| Zeitplan „An einem Tag“ · Abschnitt 2 (Name / Dauer) · br-01-weizenbrot.md › plans.tag.schedule.segments[1] | autolyse / 45 min | Entwurf |
| Zeitplan „An einem Tag“ · Abschnitt 3 (Name / Dauer) · br-01-weizenbrot.md › plans.tag.schedule.segments[2] | stockgare / 4–6 h | Entwurf |
| Zeitplan „An einem Tag“ · Abschnitt 4 (Name / Dauer) · br-01-weizenbrot.md › plans.tag.schedule.segments[3] | formen / 40 min | Entwurf |
| Zeitplan „An einem Tag“ · Abschnitt 5 (Name / Dauer) · br-01-weizenbrot.md › plans.tag.schedule.segments[4] | stückgare / 1–1,5 h | Entwurf |
| Zeitplan „An einem Tag“ · Abschnitt 6 (Name / Dauer) · br-01-weizenbrot.md › plans.tag.schedule.segments[5] | ofen / 40–45 min | Entwurf |
| Zeitplan „An einem Tag“ · Abschnitt 7 (Name / Dauer) · br-01-weizenbrot.md › plans.tag.schedule.segments[6] | auskühlen / 2 h | Entwurf |
| Zeitplan „An einem Tag“ · Handgriff 1 · br-01-weizenbrot.md › plans.tag.schedule.notes[0] | starter füttern | Entwurf |
| Zeitplan „An einem Tag“ · Handgriff 2 · br-01-weizenbrot.md › plans.tag.schedule.notes[1] | mehl + wasser mischen | Entwurf |
| Zeitplan „An einem Tag“ · Handgriff 3 · br-01-weizenbrot.md › plans.tag.schedule.notes[2] | starter + salz rein | Entwurf |
| Zeitplan „An einem Tag“ · Handgriff 4 · br-01-weizenbrot.md › plans.tag.schedule.notes[3] | dehnen & falten | Entwurf |
| Zeitplan „An einem Tag“ · Handgriff 5 · br-01-weizenbrot.md › plans.tag.schedule.notes[4] | formen | Entwurf |
| Zeitplan „An einem Tag“ · Handgriff 6 · br-01-weizenbrot.md › plans.tag.schedule.notes[5] | ofen vorheizen | Entwurf |
| Zeitplan „An einem Tag“ · Handgriff 7 · br-01-weizenbrot.md › plans.tag.schedule.notes[6] | einschneiden, ab in den ofen | Entwurf |
| PDF-Bereich · Vorschaubild, vorgelesen · rezepte/[slug].astro | Vorschau: erste Seite des Rezept-PDFs Weizenbrot | fertig |
| Was ich gelernt habe · Frage 1 · Markierung · br-01-weizenbrot.md › faq[0].tag | ging schief | fertig |
| Was ich gelernt habe · Frage 1 · Frage · br-01-weizenbrot.md › faq[0].question | Der Laib reißt seitlich auf statt nach oben. | Entwurf |
| Was ich gelernt habe · Frage 1 · Antwort · br-01-weizenbrot.md › faq[0].answer | Wahrscheinlich lag der Schnitt zu tief an der Flanke. Er gehört auf die Oberseite: 2–3 cm seitlich der Mitte, etwa 1 cm tief, im flachen Winkel von rund 30°, ohne abzusetzen. | Entwurf |
| Was ich gelernt habe · Frage 2 · Markierung · br-01-weizenbrot.md › faq[1].tag | abkürzung | fertig |
| Was ich gelernt habe · Frage 2 · Frage · br-01-weizenbrot.md › faq[1].question | Der Teig lässt sich warm schlecht einschneiden. | Entwurf |
| Was ich gelernt habe · Frage 2 · Antwort · br-01-weizenbrot.md › faq[1].answer | Den Gärkorb vor dem Einschneiden 20–30 min in den Kühlschrank oder das Gefrierfach stellen. | Entwurf |

## BR-02 Vollkornbrot

Seite /rezepte/br-02-vollkornbrot/. Quelle: br-02-vollkornbrot.md.

110 Texte: 16 fertig, 91 Entwurf, 3 TODO(valentin).

| Ort/Feld | Aktueller Text | Status |
| --- | --- | --- |
| Browser-Tab und Link-Vorschau · Titel · BaseLayout.astro | Vollkornbrot · pH4 | fertig |
| Suchmaschinen und Link-Vorschau · Beschreibung · br-02-vollkornbrot.md › subtitle | TODO(valentin): ein Satz | TODO(valentin) |
| Link-Vorschau-Bild · Code / Titel / Zeile · og/[slug].astro | BR-02 / Vollkornbrot / BR-02 · über nacht · ca. 24 h | fertig |
| Hero · Code · br-02-vollkornbrot.md › code | BR-02 | fertig |
| Hero · Titel (auch Navigation, Rezeptliste, Schriftfeld) · br-02-vollkornbrot.md › title | Vollkornbrot | fertig |
| Hero · Untertitel · br-02-vollkornbrot.md › subtitle | TODO(valentin): ein Satz | TODO(valentin) |
| Hero · Zeile unter dem Untertitel, Plan „Über Nacht“ · br-02-vollkornbrot.md › plans.nacht.duration | ca. 24 h | Entwurf |
| Hero · Zeile unter dem Untertitel, Plan „An einem Tag“ · br-02-vollkornbrot.md › plans.tag.duration | ca. 13 h | Entwurf |
| Hero · Foto, vorgelesen · rezepte/[slug].astro | Vollkornbrot, der ganze Laib | fertig |
| Hero · Maßlinie · br-02-vollkornbrot.md › loaf.lengthCm, loaf.widthCm | 28 × 19 cm | Entwurf |
| Hero · Maßlinie, vorgelesen · rezepte/[slug].astro | Laib etwa 28 cm lang und 19 cm breit | Entwurf |
| Mehl-Variante (nur vorgelesen, Tabellenbeschriftung „Zutaten …“) · br-02-vollkornbrot.md › variants[0].label | Weizenvollkorn 50 % | Entwurf |
| Umschalter plan · Option 1 · br-02-vollkornbrot.md › plans.nacht.label | Über Nacht | fertig |
| Umschalter plan · Option 2 · br-02-vollkornbrot.md › plans.tag.label | An einem Tag | fertig |
| Stückliste · Kopf rechts (Ertrag) · br-02-vollkornbrot.md › loaf.yieldLabel | 1 laib | fertig |
| Stückliste · Pos. 01 (Menge / Zutat) · br-02-vollkornbrot.md › variants[0].ingredients[0] | 290 g / Weizenmehl T65 | Entwurf |
| Stückliste · Pos. 02 (Menge / Zutat) · br-02-vollkornbrot.md › variants[0].ingredients[1] | 290 g / Weizenvollkornmehl | Entwurf |
| Stückliste · Pos. 03 (Menge / Zutat) · br-02-vollkornbrot.md › variants[0].ingredients[2] | 415 g / Wasser | Entwurf |
| Stückliste · Pos. 04 (Menge / Zutat) · br-02-vollkornbrot.md › variants[0].ingredients[3] | 120 g / Starter | Entwurf |
| Stückliste · Pos. 05 (Menge / Zutat) · br-02-vollkornbrot.md › variants[0].ingredients[4] | 11 g / Salz | Entwurf |
| Stückliste · Fußzeile (Gärkorb/Form) · br-02-vollkornbrot.md › loaf.basket | gärkorb oval 30 cm | Entwurf |
| Schriftfeld · plan („Über Nacht“) · br-02-vollkornbrot.md › plans.nacht.label | Über Nacht | fertig |
| Schriftfeld · dauer („Über Nacht“) · br-02-vollkornbrot.md › plans.nacht.duration | ca. 24 h | Entwurf |
| Schriftfeld · plan („An einem Tag“) · br-02-vollkornbrot.md › plans.tag.label | An einem Tag | fertig |
| Schriftfeld · dauer („An einem Tag“) · br-02-vollkornbrot.md › plans.tag.duration | ca. 13 h | Entwurf |
| Schriftfeld · stand (Datum der letzten Änderung, automatisch aus Git) · recipeStand.ts | 12/2026 | fertig |
| Krume · Foto, vorgelesen · rezepte/[slug].astro | Anschnitt von Vollkornbrot | fertig |
| Krume · Bildunterschrift rechts · rezepte/[slug].astro | krume · Vollkornbrot | fertig |
| Arbeitsplan „Über Nacht“ · Phase ab 010 · br-02-vollkornbrot.md › plans.nacht.steps[0].phase | Vorabend | Entwurf |
| Arbeitsplan „Über Nacht“ · 010 · Arbeitsgang · br-02-vollkornbrot.md › plans.nacht.steps[0].text | Starter aus dem Kühlschrank nehmen und füttern. | Entwurf |
| Arbeitsplan „Über Nacht“ · 010 · Dauer · br-02-vollkornbrot.md › plans.nacht.steps[0].duration | 5 min | Entwurf |
| Arbeitsplan „Über Nacht“ · Phase ab 020 · br-02-vollkornbrot.md › plans.nacht.steps[1].phase | Morgens | Entwurf |
| Arbeitsplan „Über Nacht“ · 020 · Arbeitsgang · br-02-vollkornbrot.md › plans.nacht.steps[1].text | Starter füttern, etwas mehr ansetzen als das Rezept braucht (so bleibt genug für einen frischen Starter übrig), warten bis er verdoppelt ist. | Entwurf |
| Arbeitsplan „Über Nacht“ · 020 · Dauer · br-02-vollkornbrot.md › plans.nacht.steps[1].duration | 3–4 h | Entwurf |
| Arbeitsplan „Über Nacht“ · 030 · Arbeitsgang · br-02-vollkornbrot.md › plans.nacht.steps[2].text | Mehl und Wasser mischen (Autolyse). | Entwurf |
| Arbeitsplan „Über Nacht“ · 030 · Dauer · br-02-vollkornbrot.md › plans.nacht.steps[2].duration | 45 min | Entwurf |
| Arbeitsplan „Über Nacht“ · Phase ab 040 · br-02-vollkornbrot.md › plans.nacht.steps[3].phase | Mittags | Entwurf |
| Arbeitsplan „Über Nacht“ · 040 · Arbeitsgang · br-02-vollkornbrot.md › plans.nacht.steps[3].text | Starter und Salz einarbeiten. | Entwurf |
| Arbeitsplan „Über Nacht“ · 040 · Dauer · br-02-vollkornbrot.md › plans.nacht.steps[3].duration | 10 min | Entwurf |
| Arbeitsplan „Über Nacht“ · 050 · Arbeitsgang · br-02-vollkornbrot.md › plans.nacht.steps[4].text | Stockgare mit 3–4 Mal Dehnen und Falten, früh prüfen, bis +30–40 % Volumen. | Entwurf |
| Arbeitsplan „Über Nacht“ · 050 · Dauer · br-02-vollkornbrot.md › plans.nacht.steps[4].duration | 4–6 h | Entwurf |
| Arbeitsplan „Über Nacht“ · Phase ab 060 · br-02-vollkornbrot.md › plans.nacht.steps[5].phase | Nachmittags | Entwurf |
| Arbeitsplan „Über Nacht“ · 060 · Arbeitsgang · br-02-vollkornbrot.md › plans.nacht.steps[5].text | Vorformen, 20 min ruhen, straff formen, in den Gärkorb. | Entwurf |
| Arbeitsplan „Über Nacht“ · 060 · Dauer · br-02-vollkornbrot.md › plans.nacht.steps[5].duration | 40 min | Entwurf |
| Arbeitsplan „Über Nacht“ · Phase ab 070 · br-02-vollkornbrot.md › plans.nacht.steps[6].phase | Abends | Entwurf |
| Arbeitsplan „Über Nacht“ · 070 · Arbeitsgang · br-02-vollkornbrot.md › plans.nacht.steps[6].text | Abgedeckt in den Kühlschrank. | Entwurf |
| Arbeitsplan „Über Nacht“ · 070 · Dauer · br-02-vollkornbrot.md › plans.nacht.steps[6].duration | 10–14 h | Entwurf |
| Arbeitsplan „Über Nacht“ · Phase ab 080 · br-02-vollkornbrot.md › plans.nacht.steps[7].phase | Tag 2 | Entwurf |
| Arbeitsplan „Über Nacht“ · 080 · Arbeitsgang (Backschritt, bekommt bei anderer Menge den Zusatz aus „Überall“) · br-02-vollkornbrot.md › plans.nacht.steps[7].text | Topf 50 min bei 250 °C vorheizen, einschneiden, 20 min mit Deckel bei 250 °C, 20–25 min ohne Deckel bei 220 °C. | Entwurf |
| Arbeitsplan „Über Nacht“ · 080 · Dauer · br-02-vollkornbrot.md › plans.nacht.steps[7].duration | 1,5 h | Entwurf |
| Arbeitsplan „Über Nacht“ · 080 · Randnotiz · br-02-vollkornbrot.md › plans.nacht.steps[7].note | fertig? laib umdrehen und auf den boden klopfen: klingt hohl. farbe nur grob (nicht zu dunkel), sicher geht das thermometer, vor allem bei großen laiben. | Entwurf |
| Arbeitsplan „Über Nacht“ · 090 · Arbeitsgang · br-02-vollkornbrot.md › plans.nacht.steps[8].text | Mindestens 2 h auskühlen lassen. | Entwurf |
| Arbeitsplan „Über Nacht“ · 090 · Dauer · br-02-vollkornbrot.md › plans.nacht.steps[8].duration | 2 h | Entwurf |
| Arbeitsplan „An einem Tag“ · Phase ab 010 · br-02-vollkornbrot.md › plans.tag.steps[0].phase | Morgens | Entwurf |
| Arbeitsplan „An einem Tag“ · 010 · Arbeitsgang · br-02-vollkornbrot.md › plans.tag.steps[0].text | Starter füttern, etwas mehr ansetzen als das Rezept braucht (so bleibt genug für einen frischen Starter übrig), warten bis er verdoppelt ist. | Entwurf |
| Arbeitsplan „An einem Tag“ · 010 · Dauer · br-02-vollkornbrot.md › plans.tag.steps[0].duration | 3–4 h | Entwurf |
| Arbeitsplan „An einem Tag“ · 020 · Arbeitsgang · br-02-vollkornbrot.md › plans.tag.steps[1].text | Mehl und Wasser mischen (Autolyse). | Entwurf |
| Arbeitsplan „An einem Tag“ · 020 · Dauer · br-02-vollkornbrot.md › plans.tag.steps[1].duration | 45 min | Entwurf |
| Arbeitsplan „An einem Tag“ · Phase ab 030 · br-02-vollkornbrot.md › plans.tag.steps[2].phase | Mittags | Entwurf |
| Arbeitsplan „An einem Tag“ · 030 · Arbeitsgang · br-02-vollkornbrot.md › plans.tag.steps[2].text | Starter und Salz einarbeiten. | Entwurf |
| Arbeitsplan „An einem Tag“ · 030 · Dauer · br-02-vollkornbrot.md › plans.tag.steps[2].duration | 10 min | Entwurf |
| Arbeitsplan „An einem Tag“ · 040 · Arbeitsgang · br-02-vollkornbrot.md › plans.tag.steps[3].text | Stockgare bei Raumtemperatur mit 3–4 Mal Dehnen und Falten, früh prüfen, bis +30–40 % Volumen. | Entwurf |
| Arbeitsplan „An einem Tag“ · 040 · Dauer · br-02-vollkornbrot.md › plans.tag.steps[3].duration | 4–6 h | Entwurf |
| Arbeitsplan „An einem Tag“ · Phase ab 050 · br-02-vollkornbrot.md › plans.tag.steps[4].phase | Nachmittags | Entwurf |
| Arbeitsplan „An einem Tag“ · 050 · Arbeitsgang · br-02-vollkornbrot.md › plans.tag.steps[4].text | Vorformen, 20 min ruhen, straff formen, in den Gärkorb. | Entwurf |
| Arbeitsplan „An einem Tag“ · 050 · Dauer · br-02-vollkornbrot.md › plans.tag.steps[4].duration | 40 min | Entwurf |
| Arbeitsplan „An einem Tag“ · Phase ab 060 · br-02-vollkornbrot.md › plans.tag.steps[5].phase | Abends | Entwurf |
| Arbeitsplan „An einem Tag“ · 060 · Arbeitsgang · br-02-vollkornbrot.md › plans.tag.steps[5].text | Stückgare im Gärkorb bei Raumtemperatur. | Entwurf |
| Arbeitsplan „An einem Tag“ · 060 · Dauer · br-02-vollkornbrot.md › plans.tag.steps[5].duration | 1–1,5 h | Entwurf |
| Arbeitsplan „An einem Tag“ · 070 · Arbeitsgang · br-02-vollkornbrot.md › plans.tag.steps[6].text | Topf 50 min bei 250 °C vorheizen (Start noch während der Stückgare). | Entwurf |
| Arbeitsplan „An einem Tag“ · 070 · Dauer · br-02-vollkornbrot.md › plans.tag.steps[6].duration | 50 min | Entwurf |
| Arbeitsplan „An einem Tag“ · 080 · Arbeitsgang (Backschritt, bekommt bei anderer Menge den Zusatz aus „Überall“) · br-02-vollkornbrot.md › plans.tag.steps[7].text | Einschneiden, 20 min mit Deckel bei 250 °C, 20–25 min ohne Deckel bei 220 °C. | Entwurf |
| Arbeitsplan „An einem Tag“ · 080 · Dauer · br-02-vollkornbrot.md › plans.tag.steps[7].duration | 40–45 min | Entwurf |
| Arbeitsplan „An einem Tag“ · 080 · Randnotiz · br-02-vollkornbrot.md › plans.tag.steps[7].note | fertig? laib umdrehen und auf den boden klopfen: klingt hohl. farbe nur grob (nicht zu dunkel), sicher geht das thermometer, vor allem bei großen laiben. | Entwurf |
| Arbeitsplan „An einem Tag“ · 090 · Arbeitsgang · br-02-vollkornbrot.md › plans.tag.steps[8].text | Mindestens 2 h auskühlen lassen. | Entwurf |
| Arbeitsplan „An einem Tag“ · 090 · Dauer · br-02-vollkornbrot.md › plans.tag.steps[8].duration | 2 h | Entwurf |
| Zeitplan „Über Nacht“ · Tagesnamen unter der Leiste (aus dem Start vorabend 21:00) · br-02-vollkornbrot.md › plans.nacht.schedule.start | vorabend / tag 1 / tag 2 | fertig |
| Zeitplan „Über Nacht“ · Abschnitt 1 (Name / Dauer) · br-02-vollkornbrot.md › plans.nacht.schedule.segments[0] | starter / über nacht | Entwurf |
| Zeitplan „Über Nacht“ · Abschnitt 2 (Name / Dauer) · br-02-vollkornbrot.md › plans.nacht.schedule.segments[1] | starter / 3–4 h | Entwurf |
| Zeitplan „Über Nacht“ · Abschnitt 3 (Name / Dauer) · br-02-vollkornbrot.md › plans.nacht.schedule.segments[2] | autolyse / 45 min | Entwurf |
| Zeitplan „Über Nacht“ · Abschnitt 4 (Name / Dauer) · br-02-vollkornbrot.md › plans.nacht.schedule.segments[3] | stockgare / 4–6 h | Entwurf |
| Zeitplan „Über Nacht“ · Abschnitt 5 (Name / Dauer) · br-02-vollkornbrot.md › plans.nacht.schedule.segments[4] | formen / 40 min | Entwurf |
| Zeitplan „Über Nacht“ · Abschnitt 6 (Name / Dauer) · br-02-vollkornbrot.md › plans.nacht.schedule.segments[5] | kühlschrank / 10–14 h | Entwurf |
| Zeitplan „Über Nacht“ · Abschnitt 7 (Name / Dauer) · br-02-vollkornbrot.md › plans.nacht.schedule.segments[6] | ofen / 40–45 min | Entwurf |
| Zeitplan „Über Nacht“ · Abschnitt 8 (Name / Dauer) · br-02-vollkornbrot.md › plans.nacht.schedule.segments[7] | auskühlen / 2 h | Entwurf |
| Zeitplan „Über Nacht“ · Handgriff 1 · br-02-vollkornbrot.md › plans.nacht.schedule.notes[0] | starter raus, füttern | Entwurf |
| Zeitplan „Über Nacht“ · Handgriff 2 · br-02-vollkornbrot.md › plans.nacht.schedule.notes[1] | nochmal füttern | Entwurf |
| Zeitplan „Über Nacht“ · Handgriff 3 · br-02-vollkornbrot.md › plans.nacht.schedule.notes[2] | mehl + wasser mischen | Entwurf |
| Zeitplan „Über Nacht“ · Handgriff 4 · br-02-vollkornbrot.md › plans.nacht.schedule.notes[3] | starter + salz rein | Entwurf |
| Zeitplan „Über Nacht“ · Handgriff 5 · br-02-vollkornbrot.md › plans.nacht.schedule.notes[4] | dehnen & falten | Entwurf |
| Zeitplan „Über Nacht“ · Handgriff 6 · br-02-vollkornbrot.md › plans.nacht.schedule.notes[5] | formen | Entwurf |
| Zeitplan „Über Nacht“ · Handgriff 7 · br-02-vollkornbrot.md › plans.nacht.schedule.notes[6] | ofen vorheizen | Entwurf |
| Zeitplan „Über Nacht“ · Handgriff 8 · br-02-vollkornbrot.md › plans.nacht.schedule.notes[7] | einschneiden, ab in den ofen | Entwurf |
| Zeitplan „An einem Tag“ · Tagesnamen unter der Leiste (aus dem Start tag 1 07:00) · br-02-vollkornbrot.md › plans.tag.schedule.start | tag 1 | fertig |
| Zeitplan „An einem Tag“ · Abschnitt 1 (Name / Dauer) · br-02-vollkornbrot.md › plans.tag.schedule.segments[0] | starter / 3–4 h | Entwurf |
| Zeitplan „An einem Tag“ · Abschnitt 2 (Name / Dauer) · br-02-vollkornbrot.md › plans.tag.schedule.segments[1] | autolyse / 45 min | Entwurf |
| Zeitplan „An einem Tag“ · Abschnitt 3 (Name / Dauer) · br-02-vollkornbrot.md › plans.tag.schedule.segments[2] | stockgare / 4–6 h | Entwurf |
| Zeitplan „An einem Tag“ · Abschnitt 4 (Name / Dauer) · br-02-vollkornbrot.md › plans.tag.schedule.segments[3] | formen / 40 min | Entwurf |
| Zeitplan „An einem Tag“ · Abschnitt 5 (Name / Dauer) · br-02-vollkornbrot.md › plans.tag.schedule.segments[4] | stückgare / 1–1,5 h | Entwurf |
| Zeitplan „An einem Tag“ · Abschnitt 6 (Name / Dauer) · br-02-vollkornbrot.md › plans.tag.schedule.segments[5] | ofen / 40–45 min | Entwurf |
| Zeitplan „An einem Tag“ · Abschnitt 7 (Name / Dauer) · br-02-vollkornbrot.md › plans.tag.schedule.segments[6] | auskühlen / 2 h | Entwurf |
| Zeitplan „An einem Tag“ · Handgriff 1 · br-02-vollkornbrot.md › plans.tag.schedule.notes[0] | starter füttern | Entwurf |
| Zeitplan „An einem Tag“ · Handgriff 2 · br-02-vollkornbrot.md › plans.tag.schedule.notes[1] | mehl + wasser mischen | Entwurf |
| Zeitplan „An einem Tag“ · Handgriff 3 · br-02-vollkornbrot.md › plans.tag.schedule.notes[2] | starter + salz rein | Entwurf |
| Zeitplan „An einem Tag“ · Handgriff 4 · br-02-vollkornbrot.md › plans.tag.schedule.notes[3] | dehnen & falten | Entwurf |
| Zeitplan „An einem Tag“ · Handgriff 5 · br-02-vollkornbrot.md › plans.tag.schedule.notes[4] | formen | Entwurf |
| Zeitplan „An einem Tag“ · Handgriff 6 · br-02-vollkornbrot.md › plans.tag.schedule.notes[5] | ofen vorheizen | Entwurf |
| Zeitplan „An einem Tag“ · Handgriff 7 · br-02-vollkornbrot.md › plans.tag.schedule.notes[6] | einschneiden, ab in den ofen | Entwurf |
| PDF-Bereich · Vorschaubild, vorgelesen · rezepte/[slug].astro | Vorschau: erste Seite des Rezept-PDFs Vollkornbrot | fertig |
| Was ich gelernt habe · keine eigenen Fragen | (keine) | TODO(valentin) |

## BR-03 Roggenmischbrot

Seite /rezepte/br-03-roggenmischbrot/ (noch nicht veröffentlicht, Marke „entwurf“). Quelle: br-03-roggenmischbrot.md.

113 Texte: 17 fertig, 94 Entwurf, 2 TODO(valentin).

| Ort/Feld | Aktueller Text | Status |
| --- | --- | --- |
| Browser-Tab und Link-Vorschau · Titel · BaseLayout.astro | Roggenmischbrot · pH4 | fertig |
| Suchmaschinen und Link-Vorschau · Beschreibung · br-03-roggenmischbrot.md › subtitle | TODO(valentin): ein Satz | TODO(valentin) |
| Link-Vorschau-Bild · Code / Titel / Zeile · og/[slug].astro | BR-03 / Roggenmischbrot / BR-03 · über nacht · ca. 24 h | fertig |
| Hero · Code · br-03-roggenmischbrot.md › code | BR-03 | fertig |
| Hero · Titel (auch Navigation, Rezeptliste, Schriftfeld) · br-03-roggenmischbrot.md › title | Roggenmischbrot | fertig |
| Hero · Untertitel · br-03-roggenmischbrot.md › subtitle | TODO(valentin): ein Satz | TODO(valentin) |
| Hero · Zeile unter dem Untertitel, Plan „Über Nacht“ · br-03-roggenmischbrot.md › plans.nacht.duration | ca. 24 h | Entwurf |
| Hero · Zeile unter dem Untertitel, Plan „An einem Tag“ · br-03-roggenmischbrot.md › plans.tag.duration | ca. 13 h | Entwurf |
| Hero · Foto fehlt noch (Platzhalter) · PhotoPlaceholder.astro | foto folgt | fertig |
| Hero · Maßlinie · br-03-roggenmischbrot.md › loaf.lengthCm, loaf.widthCm | 30 × 20 cm | Entwurf |
| Hero · Maßlinie, vorgelesen · rezepte/[slug].astro | Laib etwa 30 cm lang und 20 cm breit | Entwurf |
| Mehl-Variante (nur vorgelesen, Tabellenbeschriftung „Zutaten …“) · br-03-roggenmischbrot.md › variants[0].label | Roggen 20 % | Entwurf |
| Umschalter plan · Option 1 · br-03-roggenmischbrot.md › plans.nacht.label | Über Nacht | fertig |
| Umschalter plan · Option 2 · br-03-roggenmischbrot.md › plans.tag.label | An einem Tag | fertig |
| Stückliste · Kopf rechts (Ertrag) · br-03-roggenmischbrot.md › loaf.yieldLabel | 1 laib | fertig |
| Stückliste · Pos. 01 (Menge / Zutat) · br-03-roggenmischbrot.md › variants[0].ingredients[0] | 230 g / Weizenmehl T65 | Entwurf |
| Stückliste · Pos. 02 (Menge / Zutat) · br-03-roggenmischbrot.md › variants[0].ingredients[1] | 230 g / Weizenmehl T55 | Entwurf |
| Stückliste · Pos. 03 (Menge / Zutat) · br-03-roggenmischbrot.md › variants[0].ingredients[2] | 115 g / Roggenvollkornmehl | Entwurf |
| Stückliste · Pos. 04 (Menge / Zutat) · br-03-roggenmischbrot.md › variants[0].ingredients[3] | 390 g / Wasser | Entwurf |
| Stückliste · Pos. 05 (Menge / Zutat) · br-03-roggenmischbrot.md › variants[0].ingredients[4] | 120 g / Starter | Entwurf |
| Stückliste · Pos. 06 (Menge / Zutat) · br-03-roggenmischbrot.md › variants[0].ingredients[5] | 11 g / Salz | Entwurf |
| Stückliste · Fußzeile (Gärkorb/Form) · br-03-roggenmischbrot.md › loaf.basket | gärkorb oval 30 cm | Entwurf |
| Schriftfeld · plan („Über Nacht“) · br-03-roggenmischbrot.md › plans.nacht.label | Über Nacht | fertig |
| Schriftfeld · dauer („Über Nacht“) · br-03-roggenmischbrot.md › plans.nacht.duration | ca. 24 h | Entwurf |
| Schriftfeld · plan („An einem Tag“) · br-03-roggenmischbrot.md › plans.tag.label | An einem Tag | fertig |
| Schriftfeld · dauer („An einem Tag“) · br-03-roggenmischbrot.md › plans.tag.duration | ca. 13 h | Entwurf |
| Schriftfeld · stand (Datum der letzten Änderung, automatisch aus Git) · recipeStand.ts | 12/2026 | fertig |
| Krume · Foto fehlt noch (Platzhalter) · PhotoPlaceholder.astro | foto folgt | fertig |
| Krume · Bildunterschrift rechts · rezepte/[slug].astro | krume · Roggenmischbrot | fertig |
| Arbeitsplan „Über Nacht“ · Phase ab 010 · br-03-roggenmischbrot.md › plans.nacht.steps[0].phase | Vorabend | Entwurf |
| Arbeitsplan „Über Nacht“ · 010 · Arbeitsgang · br-03-roggenmischbrot.md › plans.nacht.steps[0].text | Starter aus dem Kühlschrank nehmen und füttern. | Entwurf |
| Arbeitsplan „Über Nacht“ · 010 · Dauer · br-03-roggenmischbrot.md › plans.nacht.steps[0].duration | 5 min | Entwurf |
| Arbeitsplan „Über Nacht“ · Phase ab 020 · br-03-roggenmischbrot.md › plans.nacht.steps[1].phase | Morgens | Entwurf |
| Arbeitsplan „Über Nacht“ · 020 · Arbeitsgang · br-03-roggenmischbrot.md › plans.nacht.steps[1].text | Starter füttern, etwas mehr ansetzen als das Rezept braucht (so bleibt genug für einen frischen Starter übrig), warten bis er verdoppelt ist. | Entwurf |
| Arbeitsplan „Über Nacht“ · 020 · Dauer · br-03-roggenmischbrot.md › plans.nacht.steps[1].duration | 3–4 h | Entwurf |
| Arbeitsplan „Über Nacht“ · 030 · Arbeitsgang · br-03-roggenmischbrot.md › plans.nacht.steps[2].text | Mehl und Wasser mischen (Autolyse). | Entwurf |
| Arbeitsplan „Über Nacht“ · 030 · Dauer · br-03-roggenmischbrot.md › plans.nacht.steps[2].duration | 45 min | Entwurf |
| Arbeitsplan „Über Nacht“ · Phase ab 040 · br-03-roggenmischbrot.md › plans.nacht.steps[3].phase | Mittags | Entwurf |
| Arbeitsplan „Über Nacht“ · 040 · Arbeitsgang · br-03-roggenmischbrot.md › plans.nacht.steps[3].text | Starter und Salz einarbeiten. | Entwurf |
| Arbeitsplan „Über Nacht“ · 040 · Dauer · br-03-roggenmischbrot.md › plans.nacht.steps[3].duration | 10 min | Entwurf |
| Arbeitsplan „Über Nacht“ · 050 · Arbeitsgang · br-03-roggenmischbrot.md › plans.nacht.steps[4].text | Stockgare mit 3–4 Mal Dehnen und Falten, 0,5–1 h kürzer als beim Weizenbrot. | Entwurf |
| Arbeitsplan „Über Nacht“ · 050 · Dauer · br-03-roggenmischbrot.md › plans.nacht.steps[4].duration | 3–5,5 h | Entwurf |
| Arbeitsplan „Über Nacht“ · Phase ab 060 · br-03-roggenmischbrot.md › plans.nacht.steps[5].phase | Nachmittags | Entwurf |
| Arbeitsplan „Über Nacht“ · 060 · Arbeitsgang · br-03-roggenmischbrot.md › plans.nacht.steps[5].text | Vorformen, 20 min ruhen, straff formen, in den Gärkorb. | Entwurf |
| Arbeitsplan „Über Nacht“ · 060 · Dauer · br-03-roggenmischbrot.md › plans.nacht.steps[5].duration | 40 min | Entwurf |
| Arbeitsplan „Über Nacht“ · Phase ab 070 · br-03-roggenmischbrot.md › plans.nacht.steps[6].phase | Abends | Entwurf |
| Arbeitsplan „Über Nacht“ · 070 · Arbeitsgang · br-03-roggenmischbrot.md › plans.nacht.steps[6].text | Abgedeckt in den Kühlschrank. | Entwurf |
| Arbeitsplan „Über Nacht“ · 070 · Dauer · br-03-roggenmischbrot.md › plans.nacht.steps[6].duration | 10–14 h | Entwurf |
| Arbeitsplan „Über Nacht“ · Phase ab 080 · br-03-roggenmischbrot.md › plans.nacht.steps[7].phase | Tag 2 | Entwurf |
| Arbeitsplan „Über Nacht“ · 080 · Arbeitsgang (Backschritt, bekommt bei anderer Menge den Zusatz aus „Überall“) · br-03-roggenmischbrot.md › plans.nacht.steps[7].text | Topf 50 min bei 250 °C vorheizen, einschneiden, 20 min mit Deckel bei 250 °C, 20–25 min ohne Deckel bei 220 °C. | Entwurf |
| Arbeitsplan „Über Nacht“ · 080 · Dauer · br-03-roggenmischbrot.md › plans.nacht.steps[7].duration | 1,5 h | Entwurf |
| Arbeitsplan „Über Nacht“ · 080 · Randnotiz · br-03-roggenmischbrot.md › plans.nacht.steps[7].note | fertig? laib umdrehen und auf den boden klopfen: klingt hohl. farbe nur grob (nicht zu dunkel), sicher geht das thermometer, vor allem bei großen laiben. | Entwurf |
| Arbeitsplan „Über Nacht“ · 090 · Arbeitsgang · br-03-roggenmischbrot.md › plans.nacht.steps[8].text | Mindestens 2 h auskühlen lassen. | Entwurf |
| Arbeitsplan „Über Nacht“ · 090 · Dauer · br-03-roggenmischbrot.md › plans.nacht.steps[8].duration | 2 h | Entwurf |
| Arbeitsplan „An einem Tag“ · Phase ab 010 · br-03-roggenmischbrot.md › plans.tag.steps[0].phase | Morgens | Entwurf |
| Arbeitsplan „An einem Tag“ · 010 · Arbeitsgang · br-03-roggenmischbrot.md › plans.tag.steps[0].text | Starter füttern, etwas mehr ansetzen als das Rezept braucht (so bleibt genug für einen frischen Starter übrig), warten bis er verdoppelt ist. | Entwurf |
| Arbeitsplan „An einem Tag“ · 010 · Dauer · br-03-roggenmischbrot.md › plans.tag.steps[0].duration | 3–4 h | Entwurf |
| Arbeitsplan „An einem Tag“ · 020 · Arbeitsgang · br-03-roggenmischbrot.md › plans.tag.steps[1].text | Mehl und Wasser mischen (Autolyse). | Entwurf |
| Arbeitsplan „An einem Tag“ · 020 · Dauer · br-03-roggenmischbrot.md › plans.tag.steps[1].duration | 45 min | Entwurf |
| Arbeitsplan „An einem Tag“ · Phase ab 030 · br-03-roggenmischbrot.md › plans.tag.steps[2].phase | Mittags | Entwurf |
| Arbeitsplan „An einem Tag“ · 030 · Arbeitsgang · br-03-roggenmischbrot.md › plans.tag.steps[2].text | Starter und Salz einarbeiten. | Entwurf |
| Arbeitsplan „An einem Tag“ · 030 · Dauer · br-03-roggenmischbrot.md › plans.tag.steps[2].duration | 10 min | Entwurf |
| Arbeitsplan „An einem Tag“ · 040 · Arbeitsgang · br-03-roggenmischbrot.md › plans.tag.steps[3].text | Stockgare bei Raumtemperatur mit 3–4 Mal Dehnen und Falten, 0,5–1 h kürzer als beim Weizenbrot. | Entwurf |
| Arbeitsplan „An einem Tag“ · 040 · Dauer · br-03-roggenmischbrot.md › plans.tag.steps[3].duration | 3–5,5 h | Entwurf |
| Arbeitsplan „An einem Tag“ · Phase ab 050 · br-03-roggenmischbrot.md › plans.tag.steps[4].phase | Nachmittags | Entwurf |
| Arbeitsplan „An einem Tag“ · 050 · Arbeitsgang · br-03-roggenmischbrot.md › plans.tag.steps[4].text | Vorformen, 20 min ruhen, straff formen, in den Gärkorb. | Entwurf |
| Arbeitsplan „An einem Tag“ · 050 · Dauer · br-03-roggenmischbrot.md › plans.tag.steps[4].duration | 40 min | Entwurf |
| Arbeitsplan „An einem Tag“ · Phase ab 060 · br-03-roggenmischbrot.md › plans.tag.steps[5].phase | Abends | Entwurf |
| Arbeitsplan „An einem Tag“ · 060 · Arbeitsgang · br-03-roggenmischbrot.md › plans.tag.steps[5].text | Stückgare im Gärkorb bei Raumtemperatur. | Entwurf |
| Arbeitsplan „An einem Tag“ · 060 · Dauer · br-03-roggenmischbrot.md › plans.tag.steps[5].duration | 1–1,5 h | Entwurf |
| Arbeitsplan „An einem Tag“ · 070 · Arbeitsgang · br-03-roggenmischbrot.md › plans.tag.steps[6].text | Topf 50 min bei 250 °C vorheizen (Start noch während der Stückgare). | Entwurf |
| Arbeitsplan „An einem Tag“ · 070 · Dauer · br-03-roggenmischbrot.md › plans.tag.steps[6].duration | 50 min | Entwurf |
| Arbeitsplan „An einem Tag“ · 080 · Arbeitsgang (Backschritt, bekommt bei anderer Menge den Zusatz aus „Überall“) · br-03-roggenmischbrot.md › plans.tag.steps[7].text | Einschneiden, 20 min mit Deckel bei 250 °C, 20–25 min ohne Deckel bei 220 °C. | Entwurf |
| Arbeitsplan „An einem Tag“ · 080 · Dauer · br-03-roggenmischbrot.md › plans.tag.steps[7].duration | 40–45 min | Entwurf |
| Arbeitsplan „An einem Tag“ · 080 · Randnotiz · br-03-roggenmischbrot.md › plans.tag.steps[7].note | fertig? laib umdrehen und auf den boden klopfen: klingt hohl. farbe nur grob (nicht zu dunkel), sicher geht das thermometer, vor allem bei großen laiben. | Entwurf |
| Arbeitsplan „An einem Tag“ · 090 · Arbeitsgang · br-03-roggenmischbrot.md › plans.tag.steps[8].text | Mindestens 2 h auskühlen lassen. | Entwurf |
| Arbeitsplan „An einem Tag“ · 090 · Dauer · br-03-roggenmischbrot.md › plans.tag.steps[8].duration | 2 h | Entwurf |
| Zeitplan „Über Nacht“ · Tagesnamen unter der Leiste (aus dem Start vorabend 21:00) · br-03-roggenmischbrot.md › plans.nacht.schedule.start | vorabend / tag 1 / tag 2 | fertig |
| Zeitplan „Über Nacht“ · Abschnitt 1 (Name / Dauer) · br-03-roggenmischbrot.md › plans.nacht.schedule.segments[0] | starter / über nacht | Entwurf |
| Zeitplan „Über Nacht“ · Abschnitt 2 (Name / Dauer) · br-03-roggenmischbrot.md › plans.nacht.schedule.segments[1] | starter / 3–4 h | Entwurf |
| Zeitplan „Über Nacht“ · Abschnitt 3 (Name / Dauer) · br-03-roggenmischbrot.md › plans.nacht.schedule.segments[2] | autolyse / 45 min | Entwurf |
| Zeitplan „Über Nacht“ · Abschnitt 4 (Name / Dauer) · br-03-roggenmischbrot.md › plans.nacht.schedule.segments[3] | stockgare / 3–5,5 h | Entwurf |
| Zeitplan „Über Nacht“ · Abschnitt 5 (Name / Dauer) · br-03-roggenmischbrot.md › plans.nacht.schedule.segments[4] | formen / 40 min | Entwurf |
| Zeitplan „Über Nacht“ · Abschnitt 6 (Name / Dauer) · br-03-roggenmischbrot.md › plans.nacht.schedule.segments[5] | kühlschrank / 10–14 h | Entwurf |
| Zeitplan „Über Nacht“ · Abschnitt 7 (Name / Dauer) · br-03-roggenmischbrot.md › plans.nacht.schedule.segments[6] | ofen / 40–45 min | Entwurf |
| Zeitplan „Über Nacht“ · Abschnitt 8 (Name / Dauer) · br-03-roggenmischbrot.md › plans.nacht.schedule.segments[7] | auskühlen / 2 h | Entwurf |
| Zeitplan „Über Nacht“ · Handgriff 1 · br-03-roggenmischbrot.md › plans.nacht.schedule.notes[0] | starter raus, füttern | Entwurf |
| Zeitplan „Über Nacht“ · Handgriff 2 · br-03-roggenmischbrot.md › plans.nacht.schedule.notes[1] | nochmal füttern | Entwurf |
| Zeitplan „Über Nacht“ · Handgriff 3 · br-03-roggenmischbrot.md › plans.nacht.schedule.notes[2] | mehl + wasser mischen | Entwurf |
| Zeitplan „Über Nacht“ · Handgriff 4 · br-03-roggenmischbrot.md › plans.nacht.schedule.notes[3] | starter + salz rein | Entwurf |
| Zeitplan „Über Nacht“ · Handgriff 5 · br-03-roggenmischbrot.md › plans.nacht.schedule.notes[4] | dehnen & falten | Entwurf |
| Zeitplan „Über Nacht“ · Handgriff 6 · br-03-roggenmischbrot.md › plans.nacht.schedule.notes[5] | formen | Entwurf |
| Zeitplan „Über Nacht“ · Handgriff 7 · br-03-roggenmischbrot.md › plans.nacht.schedule.notes[6] | ofen vorheizen | Entwurf |
| Zeitplan „Über Nacht“ · Handgriff 8 · br-03-roggenmischbrot.md › plans.nacht.schedule.notes[7] | einschneiden, ab in den ofen | Entwurf |
| Zeitplan „An einem Tag“ · Tagesnamen unter der Leiste (aus dem Start tag 1 07:00) · br-03-roggenmischbrot.md › plans.tag.schedule.start | tag 1 | fertig |
| Zeitplan „An einem Tag“ · Abschnitt 1 (Name / Dauer) · br-03-roggenmischbrot.md › plans.tag.schedule.segments[0] | starter / 3–4 h | Entwurf |
| Zeitplan „An einem Tag“ · Abschnitt 2 (Name / Dauer) · br-03-roggenmischbrot.md › plans.tag.schedule.segments[1] | autolyse / 45 min | Entwurf |
| Zeitplan „An einem Tag“ · Abschnitt 3 (Name / Dauer) · br-03-roggenmischbrot.md › plans.tag.schedule.segments[2] | stockgare / 3–5,5 h | Entwurf |
| Zeitplan „An einem Tag“ · Abschnitt 4 (Name / Dauer) · br-03-roggenmischbrot.md › plans.tag.schedule.segments[3] | formen / 40 min | Entwurf |
| Zeitplan „An einem Tag“ · Abschnitt 5 (Name / Dauer) · br-03-roggenmischbrot.md › plans.tag.schedule.segments[4] | stückgare / 1–1,5 h | Entwurf |
| Zeitplan „An einem Tag“ · Abschnitt 6 (Name / Dauer) · br-03-roggenmischbrot.md › plans.tag.schedule.segments[5] | ofen / 40–45 min | Entwurf |
| Zeitplan „An einem Tag“ · Abschnitt 7 (Name / Dauer) · br-03-roggenmischbrot.md › plans.tag.schedule.segments[6] | auskühlen / 2 h | Entwurf |
| Zeitplan „An einem Tag“ · Handgriff 1 · br-03-roggenmischbrot.md › plans.tag.schedule.notes[0] | starter füttern | Entwurf |
| Zeitplan „An einem Tag“ · Handgriff 2 · br-03-roggenmischbrot.md › plans.tag.schedule.notes[1] | mehl + wasser mischen | Entwurf |
| Zeitplan „An einem Tag“ · Handgriff 3 · br-03-roggenmischbrot.md › plans.tag.schedule.notes[2] | starter + salz rein | Entwurf |
| Zeitplan „An einem Tag“ · Handgriff 4 · br-03-roggenmischbrot.md › plans.tag.schedule.notes[3] | dehnen & falten | Entwurf |
| Zeitplan „An einem Tag“ · Handgriff 5 · br-03-roggenmischbrot.md › plans.tag.schedule.notes[4] | formen | Entwurf |
| Zeitplan „An einem Tag“ · Handgriff 6 · br-03-roggenmischbrot.md › plans.tag.schedule.notes[5] | ofen vorheizen | Entwurf |
| Zeitplan „An einem Tag“ · Handgriff 7 · br-03-roggenmischbrot.md › plans.tag.schedule.notes[6] | einschneiden, ab in den ofen | Entwurf |
| PDF-Bereich · Vorschaubild, vorgelesen · rezepte/[slug].astro | Vorschau: erste Seite des Rezept-PDFs Roggenmischbrot | fertig |
| Was ich gelernt habe · Frage 1 · Markierung · br-03-roggenmischbrot.md › faq[0].tag | ging schief | fertig |
| Was ich gelernt habe · Frage 1 · Frage · br-03-roggenmischbrot.md › faq[0].question | Die Kruste am Ausbund wird fast schwarz. | Entwurf |
| Was ich gelernt habe · Frage 1 · Antwort · br-03-roggenmischbrot.md › faq[0].answer | T65 mit Malz bräunt schneller. Die offene Phase kürzen oder nach dem Deckel etwas kühler weiterbacken. | Entwurf |

## BR-04 Saatenbrot

Seite /rezepte/br-04-saatenbrot/ (noch nicht veröffentlicht, Marke „entwurf“). Quelle: br-04-saatenbrot.md.

122 Texte: 18 fertig, 102 Entwurf, 2 TODO(valentin).

| Ort/Feld | Aktueller Text | Status |
| --- | --- | --- |
| Browser-Tab und Link-Vorschau · Titel · BaseLayout.astro | Saatenbrot · pH4 | fertig |
| Suchmaschinen und Link-Vorschau · Beschreibung · br-04-saatenbrot.md › subtitle | TODO(valentin): ein Satz | TODO(valentin) |
| Link-Vorschau-Bild · Code / Titel / Zeile · og/[slug].astro | BR-04 / Saatenbrot / BR-04 · über nacht · ca. 24 h | fertig |
| Hero · Code · br-04-saatenbrot.md › code | BR-04 | fertig |
| Hero · Titel (auch Navigation, Rezeptliste, Schriftfeld) · br-04-saatenbrot.md › title | Saatenbrot | fertig |
| Hero · Untertitel · br-04-saatenbrot.md › subtitle | TODO(valentin): ein Satz | TODO(valentin) |
| Hero · Zeile unter dem Untertitel, Plan „Über Nacht“ · br-04-saatenbrot.md › plans.nacht.duration | ca. 24 h | Entwurf |
| Hero · Zeile unter dem Untertitel, Plan „An einem Tag“ · br-04-saatenbrot.md › plans.tag.duration | ca. 13 h | Entwurf |
| Hero · Foto fehlt noch (Platzhalter) · PhotoPlaceholder.astro | foto folgt | fertig |
| Hero · Maßlinie · br-04-saatenbrot.md › loaf.lengthCm, loaf.widthCm | 30 × 20 cm | Entwurf |
| Hero · Maßlinie, vorgelesen · rezepte/[slug].astro | Laib etwa 30 cm lang und 20 cm breit | Entwurf |
| Mehl-Variante (nur vorgelesen, Tabellenbeschriftung „Zutaten …“) · br-04-saatenbrot.md › variants[0].label | Standard | Entwurf |
| Umschalter plan · Option 1 · br-04-saatenbrot.md › plans.nacht.label | Über Nacht | fertig |
| Umschalter plan · Option 2 · br-04-saatenbrot.md › plans.tag.label | An einem Tag | fertig |
| Stückliste · Kopf rechts (Ertrag) · br-04-saatenbrot.md › loaf.yieldLabel | 1 laib | fertig |
| Stückliste · Pos. 01 (Menge / Zutat) · br-04-saatenbrot.md › variants[0].ingredients[0] | 350 g / Weizenmehl T65 | Entwurf |
| Stückliste · Pos. 02 (Menge / Zutat) · br-04-saatenbrot.md › variants[0].ingredients[1] | 225 g / Weizenmehl T55 | Entwurf |
| Stückliste · Pos. 03 (Menge / Zutat) · br-04-saatenbrot.md › variants[0].ingredients[2] | 365 g / Wasser | Entwurf |
| Stückliste · Pos. 04 (Menge / Zutat) · br-04-saatenbrot.md › variants[0].ingredients[3] | 120 g / Starter | Entwurf |
| Stückliste · Pos. 05 (Menge / Zutat) · br-04-saatenbrot.md › variants[0].ingredients[4] | 11 g / Salz | Entwurf |
| Stückliste · Pos. 06 (Menge / Zutat) · br-04-saatenbrot.md › variants[0].ingredients[5] | 30 g / Leinsamen (Quellstück) | Entwurf |
| Stückliste · Pos. 07 (Menge / Zutat) · br-04-saatenbrot.md › variants[0].ingredients[6] | 60 g / Wasser, heiß (Quellstück) | Entwurf |
| Stückliste · Pos. 08 (Menge / Zutat) · br-04-saatenbrot.md › variants[0].ingredients[7] | 20 g / Hanfsamen | Entwurf |
| Stückliste · Fußzeile (Gärkorb/Form) · br-04-saatenbrot.md › loaf.basket | gärkorb oval 30 cm | Entwurf |
| Schriftfeld · plan („Über Nacht“) · br-04-saatenbrot.md › plans.nacht.label | Über Nacht | fertig |
| Schriftfeld · dauer („Über Nacht“) · br-04-saatenbrot.md › plans.nacht.duration | ca. 24 h | Entwurf |
| Schriftfeld · plan („An einem Tag“) · br-04-saatenbrot.md › plans.tag.label | An einem Tag | fertig |
| Schriftfeld · dauer („An einem Tag“) · br-04-saatenbrot.md › plans.tag.duration | ca. 13 h | Entwurf |
| Schriftfeld · stand (Datum der letzten Änderung, automatisch aus Git) · recipeStand.ts | 12/2026 | fertig |
| Krume · Foto fehlt noch (Platzhalter) · PhotoPlaceholder.astro | foto folgt | fertig |
| Krume · Bildunterschrift rechts · rezepte/[slug].astro | krume · Saatenbrot | fertig |
| Arbeitsplan „Über Nacht“ · Phase ab 010 · br-04-saatenbrot.md › plans.nacht.steps[0].phase | Vorabend | Entwurf |
| Arbeitsplan „Über Nacht“ · 010 · Arbeitsgang · br-04-saatenbrot.md › plans.nacht.steps[0].text | Starter aus dem Kühlschrank nehmen und füttern. | Entwurf |
| Arbeitsplan „Über Nacht“ · 010 · Dauer · br-04-saatenbrot.md › plans.nacht.steps[0].duration | 5 min | Entwurf |
| Arbeitsplan „Über Nacht“ · 020 · Arbeitsgang · br-04-saatenbrot.md › plans.nacht.steps[1].text | 30 g Leinsamen mit 60 g heißem Wasser übergießen und mindestens 1 h quellen lassen, besser über Nacht oder bis es abgekühlt ist (Quellstück). | Entwurf |
| Arbeitsplan „Über Nacht“ · 020 · Dauer · br-04-saatenbrot.md › plans.nacht.steps[1].duration | 5 min | Entwurf |
| Arbeitsplan „Über Nacht“ · Phase ab 030 · br-04-saatenbrot.md › plans.nacht.steps[2].phase | Morgens | Entwurf |
| Arbeitsplan „Über Nacht“ · 030 · Arbeitsgang · br-04-saatenbrot.md › plans.nacht.steps[2].text | Starter füttern, etwas mehr ansetzen als das Rezept braucht (so bleibt genug für einen frischen Starter übrig), warten bis er verdoppelt ist. | Entwurf |
| Arbeitsplan „Über Nacht“ · 030 · Dauer · br-04-saatenbrot.md › plans.nacht.steps[2].duration | 3–4 h | Entwurf |
| Arbeitsplan „Über Nacht“ · 040 · Arbeitsgang · br-04-saatenbrot.md › plans.nacht.steps[3].text | Mehl und Wasser mischen (Autolyse). | Entwurf |
| Arbeitsplan „Über Nacht“ · 040 · Dauer · br-04-saatenbrot.md › plans.nacht.steps[3].duration | 45 min | Entwurf |
| Arbeitsplan „Über Nacht“ · Phase ab 050 · br-04-saatenbrot.md › plans.nacht.steps[4].phase | Mittags | Entwurf |
| Arbeitsplan „Über Nacht“ · 050 · Arbeitsgang · br-04-saatenbrot.md › plans.nacht.steps[4].text | Starter, Salz, 20 g Hanfsamen und das Quellstück einarbeiten. | Entwurf |
| Arbeitsplan „Über Nacht“ · 050 · Dauer · br-04-saatenbrot.md › plans.nacht.steps[4].duration | 10 min | Entwurf |
| Arbeitsplan „Über Nacht“ · 060 · Arbeitsgang · br-04-saatenbrot.md › plans.nacht.steps[5].text | Stockgare mit 3–4 Mal Dehnen und Falten, bis +30–40 % Volumen. | Entwurf |
| Arbeitsplan „Über Nacht“ · 060 · Dauer · br-04-saatenbrot.md › plans.nacht.steps[5].duration | 4–6 h | Entwurf |
| Arbeitsplan „Über Nacht“ · Phase ab 070 · br-04-saatenbrot.md › plans.nacht.steps[6].phase | Nachmittags | Entwurf |
| Arbeitsplan „Über Nacht“ · 070 · Arbeitsgang · br-04-saatenbrot.md › plans.nacht.steps[6].text | Vorformen, 20 min ruhen, straff formen, in den Gärkorb. | Entwurf |
| Arbeitsplan „Über Nacht“ · 070 · Dauer · br-04-saatenbrot.md › plans.nacht.steps[6].duration | 40 min | Entwurf |
| Arbeitsplan „Über Nacht“ · Phase ab 080 · br-04-saatenbrot.md › plans.nacht.steps[7].phase | Abends | Entwurf |
| Arbeitsplan „Über Nacht“ · 080 · Arbeitsgang · br-04-saatenbrot.md › plans.nacht.steps[7].text | Abgedeckt in den Kühlschrank. | Entwurf |
| Arbeitsplan „Über Nacht“ · 080 · Dauer · br-04-saatenbrot.md › plans.nacht.steps[7].duration | 10–14 h | Entwurf |
| Arbeitsplan „Über Nacht“ · Phase ab 090 · br-04-saatenbrot.md › plans.nacht.steps[8].phase | Tag 2 | Entwurf |
| Arbeitsplan „Über Nacht“ · 090 · Arbeitsgang (Backschritt, bekommt bei anderer Menge den Zusatz aus „Überall“) · br-04-saatenbrot.md › plans.nacht.steps[8].text | Topf 50 min bei 250 °C vorheizen, einschneiden, 20 min mit Deckel bei 250 °C, 25–30 min ohne Deckel bei 220 °C. | Entwurf |
| Arbeitsplan „Über Nacht“ · 090 · Dauer · br-04-saatenbrot.md › plans.nacht.steps[8].duration | 1,5 h | Entwurf |
| Arbeitsplan „Über Nacht“ · 090 · Randnotiz · br-04-saatenbrot.md › plans.nacht.steps[8].note | fertig? laib umdrehen und auf den boden klopfen: klingt hohl. farbe nur grob (nicht zu dunkel), sicher geht das thermometer, vor allem bei großen laiben. | Entwurf |
| Arbeitsplan „Über Nacht“ · 100 · Arbeitsgang · br-04-saatenbrot.md › plans.nacht.steps[9].text | Mindestens 2 h auskühlen lassen. | Entwurf |
| Arbeitsplan „Über Nacht“ · 100 · Dauer · br-04-saatenbrot.md › plans.nacht.steps[9].duration | 2 h | Entwurf |
| Arbeitsplan „An einem Tag“ · Phase ab 010 · br-04-saatenbrot.md › plans.tag.steps[0].phase | Morgens | Entwurf |
| Arbeitsplan „An einem Tag“ · 010 · Arbeitsgang · br-04-saatenbrot.md › plans.tag.steps[0].text | Starter füttern, etwas mehr ansetzen als das Rezept braucht (so bleibt genug für einen frischen Starter übrig), warten bis er verdoppelt ist. | Entwurf |
| Arbeitsplan „An einem Tag“ · 010 · Dauer · br-04-saatenbrot.md › plans.tag.steps[0].duration | 3–4 h | Entwurf |
| Arbeitsplan „An einem Tag“ · 020 · Arbeitsgang · br-04-saatenbrot.md › plans.tag.steps[1].text | 30 g Leinsamen mit 60 g heißem Wasser übergießen und mindestens 1 h quellen lassen (Quellstück). | Entwurf |
| Arbeitsplan „An einem Tag“ · 020 · Dauer · br-04-saatenbrot.md › plans.tag.steps[1].duration | 5 min | Entwurf |
| Arbeitsplan „An einem Tag“ · 030 · Arbeitsgang · br-04-saatenbrot.md › plans.tag.steps[2].text | Mehl und Wasser mischen (Autolyse). | Entwurf |
| Arbeitsplan „An einem Tag“ · 030 · Dauer · br-04-saatenbrot.md › plans.tag.steps[2].duration | 45 min | Entwurf |
| Arbeitsplan „An einem Tag“ · Phase ab 040 · br-04-saatenbrot.md › plans.tag.steps[3].phase | Mittags | Entwurf |
| Arbeitsplan „An einem Tag“ · 040 · Arbeitsgang · br-04-saatenbrot.md › plans.tag.steps[3].text | Starter, Salz, 20 g Hanfsamen und das Quellstück einarbeiten. | Entwurf |
| Arbeitsplan „An einem Tag“ · 040 · Dauer · br-04-saatenbrot.md › plans.tag.steps[3].duration | 10 min | Entwurf |
| Arbeitsplan „An einem Tag“ · 050 · Arbeitsgang · br-04-saatenbrot.md › plans.tag.steps[4].text | Stockgare bei Raumtemperatur mit 3–4 Mal Dehnen und Falten, bis +30–40 % Volumen. | Entwurf |
| Arbeitsplan „An einem Tag“ · 050 · Dauer · br-04-saatenbrot.md › plans.tag.steps[4].duration | 4–6 h | Entwurf |
| Arbeitsplan „An einem Tag“ · Phase ab 060 · br-04-saatenbrot.md › plans.tag.steps[5].phase | Nachmittags | Entwurf |
| Arbeitsplan „An einem Tag“ · 060 · Arbeitsgang · br-04-saatenbrot.md › plans.tag.steps[5].text | Vorformen, 20 min ruhen, straff formen, in den Gärkorb. | Entwurf |
| Arbeitsplan „An einem Tag“ · 060 · Dauer · br-04-saatenbrot.md › plans.tag.steps[5].duration | 40 min | Entwurf |
| Arbeitsplan „An einem Tag“ · Phase ab 070 · br-04-saatenbrot.md › plans.tag.steps[6].phase | Abends | Entwurf |
| Arbeitsplan „An einem Tag“ · 070 · Arbeitsgang · br-04-saatenbrot.md › plans.tag.steps[6].text | Stückgare im Gärkorb bei Raumtemperatur. | Entwurf |
| Arbeitsplan „An einem Tag“ · 070 · Dauer · br-04-saatenbrot.md › plans.tag.steps[6].duration | 1–1,5 h | Entwurf |
| Arbeitsplan „An einem Tag“ · 080 · Arbeitsgang · br-04-saatenbrot.md › plans.tag.steps[7].text | Topf 50 min bei 250 °C vorheizen (Start noch während der Stückgare). | Entwurf |
| Arbeitsplan „An einem Tag“ · 080 · Dauer · br-04-saatenbrot.md › plans.tag.steps[7].duration | 50 min | Entwurf |
| Arbeitsplan „An einem Tag“ · 090 · Arbeitsgang (Backschritt, bekommt bei anderer Menge den Zusatz aus „Überall“) · br-04-saatenbrot.md › plans.tag.steps[8].text | Einschneiden, 20 min mit Deckel bei 250 °C, 25–30 min ohne Deckel bei 220 °C. | Entwurf |
| Arbeitsplan „An einem Tag“ · 090 · Dauer · br-04-saatenbrot.md › plans.tag.steps[8].duration | 45–50 min | Entwurf |
| Arbeitsplan „An einem Tag“ · 090 · Randnotiz · br-04-saatenbrot.md › plans.tag.steps[8].note | fertig? laib umdrehen und auf den boden klopfen: klingt hohl. farbe nur grob (nicht zu dunkel), sicher geht das thermometer, vor allem bei großen laiben. | Entwurf |
| Arbeitsplan „An einem Tag“ · 100 · Arbeitsgang · br-04-saatenbrot.md › plans.tag.steps[9].text | Mindestens 2 h auskühlen lassen. | Entwurf |
| Arbeitsplan „An einem Tag“ · 100 · Dauer · br-04-saatenbrot.md › plans.tag.steps[9].duration | 2 h | Entwurf |
| Zeitplan „Über Nacht“ · Tagesnamen unter der Leiste (aus dem Start vorabend 21:00) · br-04-saatenbrot.md › plans.nacht.schedule.start | vorabend / tag 1 / tag 2 | fertig |
| Zeitplan „Über Nacht“ · Abschnitt 1 (Name / Dauer) · br-04-saatenbrot.md › plans.nacht.schedule.segments[0] | starter / über nacht | Entwurf |
| Zeitplan „Über Nacht“ · Abschnitt 2 (Name / Dauer) · br-04-saatenbrot.md › plans.nacht.schedule.segments[1] | starter / 3–4 h | Entwurf |
| Zeitplan „Über Nacht“ · Abschnitt 3 (Name / Dauer) · br-04-saatenbrot.md › plans.nacht.schedule.segments[2] | autolyse / 45 min | Entwurf |
| Zeitplan „Über Nacht“ · Abschnitt 4 (Name / Dauer) · br-04-saatenbrot.md › plans.nacht.schedule.segments[3] | stockgare / 4–6 h | Entwurf |
| Zeitplan „Über Nacht“ · Abschnitt 5 (Name / Dauer) · br-04-saatenbrot.md › plans.nacht.schedule.segments[4] | formen / 40 min | Entwurf |
| Zeitplan „Über Nacht“ · Abschnitt 6 (Name / Dauer) · br-04-saatenbrot.md › plans.nacht.schedule.segments[5] | kühlschrank / 10–14 h | Entwurf |
| Zeitplan „Über Nacht“ · Abschnitt 7 (Name / Dauer) · br-04-saatenbrot.md › plans.nacht.schedule.segments[6] | ofen / 45–50 min | Entwurf |
| Zeitplan „Über Nacht“ · Abschnitt 8 (Name / Dauer) · br-04-saatenbrot.md › plans.nacht.schedule.segments[7] | auskühlen / 2 h | Entwurf |
| Zeitplan „Über Nacht“ · Handgriff 1 · br-04-saatenbrot.md › plans.nacht.schedule.notes[0] | starter raus, füttern | Entwurf |
| Zeitplan „Über Nacht“ · Handgriff 2 · br-04-saatenbrot.md › plans.nacht.schedule.notes[1] | nochmal füttern | Entwurf |
| Zeitplan „Über Nacht“ · Handgriff 3 · br-04-saatenbrot.md › plans.nacht.schedule.notes[2] | mehl + wasser mischen | Entwurf |
| Zeitplan „Über Nacht“ · Handgriff 4 · br-04-saatenbrot.md › plans.nacht.schedule.notes[3] | starter + salz + saaten rein | Entwurf |
| Zeitplan „Über Nacht“ · Handgriff 5 · br-04-saatenbrot.md › plans.nacht.schedule.notes[4] | dehnen & falten | Entwurf |
| Zeitplan „Über Nacht“ · Handgriff 6 · br-04-saatenbrot.md › plans.nacht.schedule.notes[5] | formen | Entwurf |
| Zeitplan „Über Nacht“ · Handgriff 7 · br-04-saatenbrot.md › plans.nacht.schedule.notes[6] | ofen vorheizen | Entwurf |
| Zeitplan „Über Nacht“ · Handgriff 8 · br-04-saatenbrot.md › plans.nacht.schedule.notes[7] | einschneiden, ab in den ofen | Entwurf |
| Zeitplan „An einem Tag“ · Tagesnamen unter der Leiste (aus dem Start tag 1 07:00) · br-04-saatenbrot.md › plans.tag.schedule.start | tag 1 | fertig |
| Zeitplan „An einem Tag“ · Abschnitt 1 (Name / Dauer) · br-04-saatenbrot.md › plans.tag.schedule.segments[0] | starter / 3–4 h | Entwurf |
| Zeitplan „An einem Tag“ · Abschnitt 2 (Name / Dauer) · br-04-saatenbrot.md › plans.tag.schedule.segments[1] | autolyse / 45 min | Entwurf |
| Zeitplan „An einem Tag“ · Abschnitt 3 (Name / Dauer) · br-04-saatenbrot.md › plans.tag.schedule.segments[2] | stockgare / 4–6 h | Entwurf |
| Zeitplan „An einem Tag“ · Abschnitt 4 (Name / Dauer) · br-04-saatenbrot.md › plans.tag.schedule.segments[3] | formen / 40 min | Entwurf |
| Zeitplan „An einem Tag“ · Abschnitt 5 (Name / Dauer) · br-04-saatenbrot.md › plans.tag.schedule.segments[4] | stückgare / 1–1,5 h | Entwurf |
| Zeitplan „An einem Tag“ · Abschnitt 6 (Name / Dauer) · br-04-saatenbrot.md › plans.tag.schedule.segments[5] | ofen / 45–50 min | Entwurf |
| Zeitplan „An einem Tag“ · Abschnitt 7 (Name / Dauer) · br-04-saatenbrot.md › plans.tag.schedule.segments[6] | auskühlen / 2 h | Entwurf |
| Zeitplan „An einem Tag“ · Handgriff 1 · br-04-saatenbrot.md › plans.tag.schedule.notes[0] | starter füttern | Entwurf |
| Zeitplan „An einem Tag“ · Handgriff 2 · br-04-saatenbrot.md › plans.tag.schedule.notes[1] | mehl + wasser mischen | Entwurf |
| Zeitplan „An einem Tag“ · Handgriff 3 · br-04-saatenbrot.md › plans.tag.schedule.notes[2] | starter + salz + saaten rein | Entwurf |
| Zeitplan „An einem Tag“ · Handgriff 4 · br-04-saatenbrot.md › plans.tag.schedule.notes[3] | dehnen & falten | Entwurf |
| Zeitplan „An einem Tag“ · Handgriff 5 · br-04-saatenbrot.md › plans.tag.schedule.notes[4] | formen | Entwurf |
| Zeitplan „An einem Tag“ · Handgriff 6 · br-04-saatenbrot.md › plans.tag.schedule.notes[5] | ofen vorheizen | Entwurf |
| Zeitplan „An einem Tag“ · Handgriff 7 · br-04-saatenbrot.md › plans.tag.schedule.notes[6] | einschneiden, ab in den ofen | Entwurf |
| PDF-Bereich · Vorschaubild, vorgelesen · rezepte/[slug].astro | Vorschau: erste Seite des Rezept-PDFs Saatenbrot | fertig |
| Was ich gelernt habe · Frage 1 · Markierung · br-04-saatenbrot.md › faq[0].tag | ging schief | fertig |
| Was ich gelernt habe · Frage 1 · Frage · br-04-saatenbrot.md › faq[0].question | Die Stockgare lief 12–16 Stunden. | Entwurf |
| Was ich gelernt habe · Frage 1 · Antwort · br-04-saatenbrot.md › faq[0].answer | Bei Raumtemperatur reichen 4–6 h. Läuft sie viel länger, wird das Glutengerüst schwach und der Teig hält seine Form nicht mehr. | Entwurf |
| Was ich gelernt habe · Frage 2 · Markierung · br-04-saatenbrot.md › faq[1].tag | abkürzung | fertig |
| Was ich gelernt habe · Frage 2 · Frage · br-04-saatenbrot.md › faq[1].question | Wohin mit den Saaten? | Entwurf |
| Was ich gelernt habe · Frage 2 · Antwort · br-04-saatenbrot.md › faq[1].answer | Die Saaten kommen erst mit dem Salz dazu, nicht schon in die Autolyse. Leinsamen vorher als Quellstück quellen lassen. | Entwurf |

## BR-05 Sauerteig-Toast

Seite /rezepte/br-05-sauerteig-toast/. Quelle: br-05-sauerteig-toast.md.

115 Texte: 19 fertig, 86 Entwurf, 10 TODO(valentin).

| Ort/Feld | Aktueller Text | Status |
| --- | --- | --- |
| Browser-Tab und Link-Vorschau · Titel · BaseLayout.astro | Sauerteig-Toast · pH4 | fertig |
| Suchmaschinen und Link-Vorschau · Beschreibung · br-05-sauerteig-toast.md › subtitle | TODO(valentin): ein Satz | TODO(valentin) |
| Link-Vorschau-Bild · Code / Titel / Zeile · og/[slug].astro | BR-05 / Sauerteig-Toast / BR-05 · an einem tag · ca. 12 h | fertig |
| Hero · Code · br-05-sauerteig-toast.md › code | BR-05 | fertig |
| Hero · Titel (auch Navigation, Rezeptliste, Schriftfeld) · br-05-sauerteig-toast.md › title | Sauerteig-Toast | fertig |
| Hero · Untertitel · br-05-sauerteig-toast.md › subtitle | TODO(valentin): ein Satz | TODO(valentin) |
| Hero · Zeile unter dem Untertitel, Plan „An einem Tag“ · br-05-sauerteig-toast.md › plans.tag.duration | ca. 12 h | Entwurf |
| Hero · Zeile unter dem Untertitel, Plan „Über Nacht“ · br-05-sauerteig-toast.md › plans.nacht.duration | ca. 24 h | Entwurf |
| Hero · Foto, vorgelesen · rezepte/[slug].astro | Sauerteig-Toast, der ganze Laib | fertig |
| Hero · Maßlinie · br-05-sauerteig-toast.md › loaf.lengthCm, loaf.widthCm | 25 × 11 cm | Entwurf |
| Hero · Maßlinie, vorgelesen · rezepte/[slug].astro | Laib etwa 25 cm lang und 11 cm breit | Entwurf |
| Umschalter mehl · Option 1 · br-05-sauerteig-toast.md › variants[0].label | Standard | Entwurf |
| Umschalter mehl · Option 2 · br-05-sauerteig-toast.md › variants[1].label | Dinkelvollkorn | Entwurf |
| Umschalter plan · Option 1 · br-05-sauerteig-toast.md › plans.tag.label | An einem Tag | fertig |
| Umschalter plan · Option 2 · br-05-sauerteig-toast.md › plans.nacht.label | Über Nacht | fertig |
| Stückliste · Kopf rechts (Ertrag) · br-05-sauerteig-toast.md › loaf.yieldLabel | 1 toastbrot | Entwurf |
| Stückliste „Standard“ · Pos. 01 (Menge / Zutat) · br-05-sauerteig-toast.md › variants[0].ingredients[0] | 440 g / Weizenmehl T55 | Entwurf |
| Stückliste „Standard“ · Pos. 02 (Menge / Zutat) · br-05-sauerteig-toast.md › variants[0].ingredients[1] | 120 g / Starter | Entwurf |
| Stückliste „Standard“ · Pos. 03 (Menge / Zutat) · br-05-sauerteig-toast.md › variants[0].ingredients[2] | 250 g / Haferdrink | Entwurf |
| Stückliste „Standard“ · Pos. 04 (Menge / Zutat) · br-05-sauerteig-toast.md › variants[0].ingredients[3] | 50 g / Butter | Entwurf |
| Stückliste „Standard“ · Pos. 05 (Menge / Zutat) · br-05-sauerteig-toast.md › variants[0].ingredients[4] | 15 g / Zucker | Entwurf |
| Stückliste „Standard“ · Pos. 06 (Menge / Zutat) · br-05-sauerteig-toast.md › variants[0].ingredients[5] | 9 g / Salz | Entwurf |
| Stückliste „Dinkelvollkorn“ · Pos. 01 (Menge / Zutat) · br-05-sauerteig-toast.md › variants[1].ingredients[0] | 0 g / TODO(valentin) | TODO(valentin) |
| Stückliste · Fußzeile (Gärkorb/Form) · br-05-sauerteig-toast.md › loaf.basket | kastenform mit deckel, TODO(valentin): größe | TODO(valentin) |
| Schriftfeld · plan („An einem Tag“) · br-05-sauerteig-toast.md › plans.tag.label | An einem Tag | fertig |
| Schriftfeld · dauer („An einem Tag“) · br-05-sauerteig-toast.md › plans.tag.duration | ca. 12 h | Entwurf |
| Schriftfeld · plan („Über Nacht“) · br-05-sauerteig-toast.md › plans.nacht.label | Über Nacht | fertig |
| Schriftfeld · dauer („Über Nacht“) · br-05-sauerteig-toast.md › plans.nacht.duration | ca. 24 h | Entwurf |
| Schriftfeld · stand (Datum der letzten Änderung, automatisch aus Git) · recipeStand.ts | 12/2026 | fertig |
| Krume · Foto, vorgelesen · rezepte/[slug].astro | Anschnitt von Sauerteig-Toast | fertig |
| Krume · Bildunterschrift rechts · rezepte/[slug].astro | krume · Sauerteig-Toast | fertig |
| Arbeitsplan „An einem Tag“ · Phase ab 010 · br-05-sauerteig-toast.md › plans.tag.steps[0].phase | Morgens | Entwurf |
| Arbeitsplan „An einem Tag“ · 010 · Arbeitsgang · br-05-sauerteig-toast.md › plans.tag.steps[0].text | Starter füttern, etwas mehr ansetzen als das Rezept braucht (so bleibt genug für einen frischen Starter übrig), warten bis er verdoppelt ist. | Entwurf |
| Arbeitsplan „An einem Tag“ · 010 · Dauer · br-05-sauerteig-toast.md › plans.tag.steps[0].duration | 3–4 h | Entwurf |
| Arbeitsplan „An einem Tag“ · 020 · Arbeitsgang · br-05-sauerteig-toast.md › plans.tag.steps[1].text | Mehl, Haferdrink, Zucker und Starter mischen, Salz zugeben, kräftig kneten bis zum Fenstertest, am Ende die Butter einarbeiten. | Entwurf |
| Arbeitsplan „An einem Tag“ · Phase ab 030 · br-05-sauerteig-toast.md › plans.tag.steps[2].phase | Mittags | Entwurf |
| Arbeitsplan „An einem Tag“ · 030 · Arbeitsgang · br-05-sauerteig-toast.md › plans.tag.steps[2].text | Stockgare bei Raumtemperatur, bis +50 % Volumen. | Entwurf |
| Arbeitsplan „An einem Tag“ · 030 · Dauer · br-05-sauerteig-toast.md › plans.tag.steps[2].duration | 4–6 h | Entwurf |
| Arbeitsplan „An einem Tag“ · Phase ab 040 · br-05-sauerteig-toast.md › plans.tag.steps[3].phase | Nachmittags | Entwurf |
| Arbeitsplan „An einem Tag“ · 040 · Arbeitsgang · br-05-sauerteig-toast.md › plans.tag.steps[3].text | Teig in 3 gleich schwere Stücke teilen, Luft herausdrücken, eng aufrollen, in die Kastenform legen. | Entwurf |
| Arbeitsplan „An einem Tag“ · 040 · Dauer · br-05-sauerteig-toast.md › plans.tag.steps[3].duration | 40 min | Entwurf |
| Arbeitsplan „An einem Tag“ · Phase ab 050 · br-05-sauerteig-toast.md › plans.tag.steps[4].phase | Abends | Entwurf |
| Arbeitsplan „An einem Tag“ · 050 · Arbeitsgang · br-05-sauerteig-toast.md › plans.tag.steps[4].text | Stückgare in der Form, Deckel drauf, sobald der Teig noch 1,5–2 cm unterhalb des Formrands ist. | Entwurf |
| Arbeitsplan „An einem Tag“ · 050 · Dauer · br-05-sauerteig-toast.md › plans.tag.steps[4].duration | 1–1,5 h | Entwurf |
| Arbeitsplan „An einem Tag“ · 060 · Arbeitsgang · br-05-sauerteig-toast.md › plans.tag.steps[5].text | Ofen vorheizen (Start noch während der Stückgare). TODO(valentin): Temperatur. | TODO(valentin) |
| Arbeitsplan „An einem Tag“ · 060 · Dauer · br-05-sauerteig-toast.md › plans.tag.steps[5].duration | 30 min | Entwurf |
| Arbeitsplan „An einem Tag“ · 070 · Arbeitsgang (Backschritt, bekommt bei anderer Menge den Zusatz aus „Überall“) · br-05-sauerteig-toast.md › plans.tag.steps[6].text | Mit Deckel backen. TODO(valentin): Temperatur und Zeit. | TODO(valentin) |
| Arbeitsplan „An einem Tag“ · 080 · Arbeitsgang · br-05-sauerteig-toast.md › plans.tag.steps[7].text | Mindestens 2 h auskühlen lassen. | Entwurf |
| Arbeitsplan „An einem Tag“ · 080 · Dauer · br-05-sauerteig-toast.md › plans.tag.steps[7].duration | 2 h | Entwurf |
| Arbeitsplan „Über Nacht“ · Phase ab 010 · br-05-sauerteig-toast.md › plans.nacht.steps[0].phase | Vorabend | Entwurf |
| Arbeitsplan „Über Nacht“ · 010 · Arbeitsgang · br-05-sauerteig-toast.md › plans.nacht.steps[0].text | Starter aus dem Kühlschrank nehmen und füttern. | Entwurf |
| Arbeitsplan „Über Nacht“ · 010 · Dauer · br-05-sauerteig-toast.md › plans.nacht.steps[0].duration | 5 min | Entwurf |
| Arbeitsplan „Über Nacht“ · Phase ab 020 · br-05-sauerteig-toast.md › plans.nacht.steps[1].phase | Morgens | Entwurf |
| Arbeitsplan „Über Nacht“ · 020 · Arbeitsgang · br-05-sauerteig-toast.md › plans.nacht.steps[1].text | Starter füttern, etwas mehr ansetzen als das Rezept braucht (so bleibt genug für einen frischen Starter übrig), warten bis er verdoppelt ist. | Entwurf |
| Arbeitsplan „Über Nacht“ · 020 · Dauer · br-05-sauerteig-toast.md › plans.nacht.steps[1].duration | 3–4 h | Entwurf |
| Arbeitsplan „Über Nacht“ · 030 · Arbeitsgang · br-05-sauerteig-toast.md › plans.nacht.steps[2].text | Mehl, Haferdrink, Zucker und Starter mischen, Salz zugeben, kräftig kneten bis zum Fenstertest, am Ende die Butter einarbeiten. | Entwurf |
| Arbeitsplan „Über Nacht“ · Phase ab 040 · br-05-sauerteig-toast.md › plans.nacht.steps[3].phase | Mittags | Entwurf |
| Arbeitsplan „Über Nacht“ · 040 · Arbeitsgang · br-05-sauerteig-toast.md › plans.nacht.steps[3].text | Stockgare, bis +50 % Volumen. | Entwurf |
| Arbeitsplan „Über Nacht“ · 040 · Dauer · br-05-sauerteig-toast.md › plans.nacht.steps[3].duration | 4–6 h | Entwurf |
| Arbeitsplan „Über Nacht“ · Phase ab 050 · br-05-sauerteig-toast.md › plans.nacht.steps[4].phase | Nachmittags | Entwurf |
| Arbeitsplan „Über Nacht“ · 050 · Arbeitsgang · br-05-sauerteig-toast.md › plans.nacht.steps[4].text | Teig in 3 gleich schwere Stücke teilen, Luft herausdrücken, eng aufrollen, in die Kastenform legen. | Entwurf |
| Arbeitsplan „Über Nacht“ · 050 · Dauer · br-05-sauerteig-toast.md › plans.nacht.steps[4].duration | 40 min | Entwurf |
| Arbeitsplan „Über Nacht“ · Phase ab 060 · br-05-sauerteig-toast.md › plans.nacht.steps[5].phase | Abends | Entwurf |
| Arbeitsplan „Über Nacht“ · 060 · Arbeitsgang · br-05-sauerteig-toast.md › plans.nacht.steps[5].text | Abgedeckt in den Kühlschrank. | Entwurf |
| Arbeitsplan „Über Nacht“ · 060 · Dauer · br-05-sauerteig-toast.md › plans.nacht.steps[5].duration | 10–14 h | Entwurf |
| Arbeitsplan „Über Nacht“ · Phase ab 070 · br-05-sauerteig-toast.md › plans.nacht.steps[6].phase | Tag 2 | Entwurf |
| Arbeitsplan „Über Nacht“ · 070 · Arbeitsgang · br-05-sauerteig-toast.md › plans.nacht.steps[6].text | Stückgare bei Raumtemperatur, Deckel drauf, sobald der Teig noch 1,5–2 cm unterhalb des Formrands ist. | Entwurf |
| Arbeitsplan „Über Nacht“ · 070 · Dauer · br-05-sauerteig-toast.md › plans.nacht.steps[6].duration | 1–1,5 h | Entwurf |
| Arbeitsplan „Über Nacht“ · 080 · Arbeitsgang · br-05-sauerteig-toast.md › plans.nacht.steps[7].text | Ofen vorheizen (Start noch während der Stückgare). TODO(valentin): Temperatur. | TODO(valentin) |
| Arbeitsplan „Über Nacht“ · 080 · Dauer · br-05-sauerteig-toast.md › plans.nacht.steps[7].duration | 30 min | Entwurf |
| Arbeitsplan „Über Nacht“ · 090 · Arbeitsgang (Backschritt, bekommt bei anderer Menge den Zusatz aus „Überall“) · br-05-sauerteig-toast.md › plans.nacht.steps[8].text | Mit Deckel backen. TODO(valentin): Temperatur und Zeit. | TODO(valentin) |
| Arbeitsplan „Über Nacht“ · 100 · Arbeitsgang · br-05-sauerteig-toast.md › plans.nacht.steps[9].text | Mindestens 2 h auskühlen lassen. | Entwurf |
| Arbeitsplan „Über Nacht“ · 100 · Dauer · br-05-sauerteig-toast.md › plans.nacht.steps[9].duration | 2 h | Entwurf |
| Zeitplan „An einem Tag“ · Tagesnamen unter der Leiste (aus dem Start tag 1 07:00) · br-05-sauerteig-toast.md › plans.tag.schedule.start | tag 1 | fertig |
| Zeitplan „An einem Tag“ · Abschnitt 1 (Name / Dauer) · br-05-sauerteig-toast.md › plans.tag.schedule.segments[0] | starter / 3–4 h | Entwurf |
| Zeitplan „An einem Tag“ · Abschnitt 2 (Name / Dauer) · br-05-sauerteig-toast.md › plans.tag.schedule.segments[1] | kneten / 45 min | Entwurf |
| Zeitplan „An einem Tag“ · Abschnitt 3 (Name / Dauer) · br-05-sauerteig-toast.md › plans.tag.schedule.segments[2] | stockgare / 4–6 h | Entwurf |
| Zeitplan „An einem Tag“ · Abschnitt 4 (Name / Dauer) · br-05-sauerteig-toast.md › plans.tag.schedule.segments[3] | formen / 40 min | Entwurf |
| Zeitplan „An einem Tag“ · Abschnitt 5 (Name / Dauer) · br-05-sauerteig-toast.md › plans.tag.schedule.segments[4] | stückgare / 1–1,5 h | Entwurf |
| Zeitplan „An einem Tag“ · Abschnitt 6 (Name / Dauer) · br-05-sauerteig-toast.md › plans.tag.schedule.segments[5] | ofen / 1 h | Entwurf |
| Zeitplan „An einem Tag“ · Abschnitt 7 (Name / Dauer) · br-05-sauerteig-toast.md › plans.tag.schedule.segments[6] | auskühlen / 2 h | Entwurf |
| Zeitplan „An einem Tag“ · Handgriff 1 · br-05-sauerteig-toast.md › plans.tag.schedule.notes[0] | starter füttern | Entwurf |
| Zeitplan „An einem Tag“ · Handgriff 2 · br-05-sauerteig-toast.md › plans.tag.schedule.notes[1] | kneten, butter rein | Entwurf |
| Zeitplan „An einem Tag“ · Handgriff 3 · br-05-sauerteig-toast.md › plans.tag.schedule.notes[2] | formen | Entwurf |
| Zeitplan „An einem Tag“ · Handgriff 4 · br-05-sauerteig-toast.md › plans.tag.schedule.notes[3] | ofen vorheizen | Entwurf |
| Zeitplan „An einem Tag“ · Handgriff 5 · br-05-sauerteig-toast.md › plans.tag.schedule.notes[4] | deckel drauf, ab in den ofen | Entwurf |
| Zeitplan „Über Nacht“ · Tagesnamen unter der Leiste (aus dem Start vorabend 21:00) · br-05-sauerteig-toast.md › plans.nacht.schedule.start | vorabend / tag 1 / tag 2 | fertig |
| Zeitplan „Über Nacht“ · Abschnitt 1 (Name / Dauer) · br-05-sauerteig-toast.md › plans.nacht.schedule.segments[0] | starter / über nacht | Entwurf |
| Zeitplan „Über Nacht“ · Abschnitt 2 (Name / Dauer) · br-05-sauerteig-toast.md › plans.nacht.schedule.segments[1] | starter / 3–4 h | Entwurf |
| Zeitplan „Über Nacht“ · Abschnitt 3 (Name / Dauer) · br-05-sauerteig-toast.md › plans.nacht.schedule.segments[2] | kneten / 45 min | Entwurf |
| Zeitplan „Über Nacht“ · Abschnitt 4 (Name / Dauer) · br-05-sauerteig-toast.md › plans.nacht.schedule.segments[3] | stockgare / 4–6 h | Entwurf |
| Zeitplan „Über Nacht“ · Abschnitt 5 (Name / Dauer) · br-05-sauerteig-toast.md › plans.nacht.schedule.segments[4] | formen / 40 min | Entwurf |
| Zeitplan „Über Nacht“ · Abschnitt 6 (Name / Dauer) · br-05-sauerteig-toast.md › plans.nacht.schedule.segments[5] | kühlschrank / 10–14 h | Entwurf |
| Zeitplan „Über Nacht“ · Abschnitt 7 (Name / Dauer) · br-05-sauerteig-toast.md › plans.nacht.schedule.segments[6] | stückgare / 1–1,5 h | Entwurf |
| Zeitplan „Über Nacht“ · Abschnitt 8 (Name / Dauer) · br-05-sauerteig-toast.md › plans.nacht.schedule.segments[7] | ofen / 1 h | Entwurf |
| Zeitplan „Über Nacht“ · Abschnitt 9 (Name / Dauer) · br-05-sauerteig-toast.md › plans.nacht.schedule.segments[8] | auskühlen / 2 h | Entwurf |
| Zeitplan „Über Nacht“ · Handgriff 1 · br-05-sauerteig-toast.md › plans.nacht.schedule.notes[0] | starter raus, füttern | Entwurf |
| Zeitplan „Über Nacht“ · Handgriff 2 · br-05-sauerteig-toast.md › plans.nacht.schedule.notes[1] | nochmal füttern | Entwurf |
| Zeitplan „Über Nacht“ · Handgriff 3 · br-05-sauerteig-toast.md › plans.nacht.schedule.notes[2] | kneten, butter rein | Entwurf |
| Zeitplan „Über Nacht“ · Handgriff 4 · br-05-sauerteig-toast.md › plans.nacht.schedule.notes[3] | formen | Entwurf |
| Zeitplan „Über Nacht“ · Handgriff 5 · br-05-sauerteig-toast.md › plans.nacht.schedule.notes[4] | ofen vorheizen | Entwurf |
| Zeitplan „Über Nacht“ · Handgriff 6 · br-05-sauerteig-toast.md › plans.nacht.schedule.notes[5] | deckel drauf, ab in den ofen | Entwurf |
| PDF-Bereich · Vorschaubild, vorgelesen · rezepte/[slug].astro | Vorschau: erste Seite des Rezept-PDFs Sauerteig-Toast | fertig |
| Was ich gelernt habe · Frage 1 · Markierung · br-05-sauerteig-toast.md › faq[0].tag | ging schief | fertig |
| Was ich gelernt habe · Frage 1 · Frage · br-05-sauerteig-toast.md › faq[0].question | TODO(valentin): Frage | TODO(valentin) |
| Was ich gelernt habe · Frage 1 · Antwort · br-05-sauerteig-toast.md › faq[0].answer | TODO(valentin) | TODO(valentin) |
| Was ich gelernt habe · Frage 2 · Markierung · br-05-sauerteig-toast.md › faq[1].tag | abkürzung | fertig |
| Was ich gelernt habe · Frage 2 · Frage · br-05-sauerteig-toast.md › faq[1].question | Wann wird der Toast gebacken, damit er mild bleibt? | Entwurf |
| Was ich gelernt habe · Frage 2 · Antwort · br-05-sauerteig-toast.md › faq[1].answer | Am selben Tag: kräftig kneten (Fenstertest), beim Formen die Luft herausdrücken und eng aufrollen. | Entwurf |
| Was ich gelernt habe · Frage 3 · Markierung · br-05-sauerteig-toast.md › faq[2].tag | abkürzung | fertig |
| Was ich gelernt habe · Frage 3 · Frage · br-05-sauerteig-toast.md › faq[2].question | Der Toast geht in der Form nicht bis zum Deckel auf. | Entwurf |
| Was ich gelernt habe · Frage 3 · Antwort · br-05-sauerteig-toast.md › faq[2].answer | Kein Problem, vorausgesetzt du hast der Gare lange genug Zeit gegeben. Falls der Teig immer noch nicht bis etwa 2 cm unter den Rand der Form geht, kannst du ihn trotzdem backen. Im Ofen geht er nochmal auf. Vielleicht bekommst du dann ein oben abgerundetes Brot statt eines perfekt eckigen, aber das macht keinen Unterschied. | Entwurf |
| Was ich gelernt habe · Frage 4 · Markierung · br-05-sauerteig-toast.md › faq[3].tag | abkürzung | fertig |
| Was ich gelernt habe · Frage 4 · Frage · br-05-sauerteig-toast.md › faq[3].question | Wie bleibt die Krume länger weich? | Entwurf |
| Was ich gelernt habe · Frage 4 · Antwort · br-05-sauerteig-toast.md › faq[3].answer | Mit Kochstück (Tangzhong): Es bindet mehr Wasser. Dafür 25 g T55 und 125 g Haferdrink aus dem Teig nehmen. | Entwurf |

## BR-06 Focaccia

Seite /rezepte/br-06-focaccia/ (noch nicht veröffentlicht, Marke „entwurf“). Quelle: br-06-focaccia.md.

110 Texte: 18 fertig, 81 Entwurf, 11 TODO(valentin).

| Ort/Feld | Aktueller Text | Status |
| --- | --- | --- |
| Browser-Tab und Link-Vorschau · Titel · BaseLayout.astro | Focaccia · pH4 | fertig |
| Suchmaschinen und Link-Vorschau · Beschreibung · br-06-focaccia.md › subtitle | TODO(valentin): ein Satz | TODO(valentin) |
| Link-Vorschau-Bild · Code / Titel / Zeile · og/[slug].astro | BR-06 / Focaccia / BR-06 · über nacht · ca. 24 h | fertig |
| Hero · Code · br-06-focaccia.md › code | BR-06 | fertig |
| Hero · Titel (auch Navigation, Rezeptliste, Schriftfeld) · br-06-focaccia.md › title | Focaccia | fertig |
| Hero · Untertitel · br-06-focaccia.md › subtitle | TODO(valentin): ein Satz | TODO(valentin) |
| Hero · Zeile unter dem Untertitel, Plan „Über Nacht“ · br-06-focaccia.md › plans.nacht.duration | ca. 24 h | Entwurf |
| Hero · Zeile unter dem Untertitel, Plan „An einem Tag“ · br-06-focaccia.md › plans.tag.duration | ca. 13 h | Entwurf |
| Hero · Foto fehlt noch (Platzhalter) · PhotoPlaceholder.astro | foto folgt | fertig |
| Hero · Maßlinie · br-06-focaccia.md › loaf.lengthCm, loaf.widthCm | 35 × 25 cm | Entwurf |
| Hero · Maßlinie, vorgelesen · rezepte/[slug].astro | Laib etwa 35 cm lang und 25 cm breit | Entwurf |
| Mehl-Variante (nur vorgelesen, Tabellenbeschriftung „Zutaten …“) · br-06-focaccia.md › variants[0].label | Standard | Entwurf |
| Umschalter plan · Option 1 · br-06-focaccia.md › plans.nacht.label | Über Nacht | fertig |
| Umschalter plan · Option 2 · br-06-focaccia.md › plans.tag.label | An einem Tag | fertig |
| Stückliste · Kopf rechts (Ertrag) · br-06-focaccia.md › loaf.yieldLabel | 1 laib | fertig |
| Stückliste · Pos. 01 (Menge / Zutat) · br-06-focaccia.md › variants[0].ingredients[0] | 0 g / Weizenmehl, stark, mind. 13 % Eiweiß (TODO(valentin): Menge) | TODO(valentin) |
| Stückliste · Pos. 02 (Menge / Zutat) · br-06-focaccia.md › variants[0].ingredients[1] | 0 g / Wasser, 75–85 % vom Mehl (TODO(valentin): Menge) | TODO(valentin) |
| Stückliste · Pos. 03 (Menge / Zutat) · br-06-focaccia.md › variants[0].ingredients[2] | 0 g / Starter (TODO(valentin): Menge) | TODO(valentin) |
| Stückliste · Pos. 04 (Menge / Zutat) · br-06-focaccia.md › variants[0].ingredients[3] | 0 g / Salz (TODO(valentin): Menge) | TODO(valentin) |
| Stückliste · Fußzeile (Gärkorb/Form) · br-06-focaccia.md › loaf.basket | backform | Entwurf |
| Schriftfeld · plan („Über Nacht“) · br-06-focaccia.md › plans.nacht.label | Über Nacht | fertig |
| Schriftfeld · dauer („Über Nacht“) · br-06-focaccia.md › plans.nacht.duration | ca. 24 h | Entwurf |
| Schriftfeld · plan („An einem Tag“) · br-06-focaccia.md › plans.tag.label | An einem Tag | fertig |
| Schriftfeld · dauer („An einem Tag“) · br-06-focaccia.md › plans.tag.duration | ca. 13 h | Entwurf |
| Schriftfeld · stand (Datum der letzten Änderung, automatisch aus Git) · recipeStand.ts | 12/2026 | fertig |
| Krume · Foto fehlt noch (Platzhalter) · PhotoPlaceholder.astro | foto folgt | fertig |
| Krume · Bildunterschrift rechts · rezepte/[slug].astro | krume · Focaccia | fertig |
| Arbeitsplan „Über Nacht“ · Phase ab 010 · br-06-focaccia.md › plans.nacht.steps[0].phase | Vorabend | Entwurf |
| Arbeitsplan „Über Nacht“ · 010 · Arbeitsgang · br-06-focaccia.md › plans.nacht.steps[0].text | Starter aus dem Kühlschrank nehmen und füttern. | Entwurf |
| Arbeitsplan „Über Nacht“ · 010 · Dauer · br-06-focaccia.md › plans.nacht.steps[0].duration | 5 min | Entwurf |
| Arbeitsplan „Über Nacht“ · Phase ab 020 · br-06-focaccia.md › plans.nacht.steps[1].phase | Morgens | Entwurf |
| Arbeitsplan „Über Nacht“ · 020 · Arbeitsgang · br-06-focaccia.md › plans.nacht.steps[1].text | Starter füttern, etwas mehr ansetzen als das Rezept braucht (so bleibt genug für einen frischen Starter übrig), warten bis er verdoppelt ist. | Entwurf |
| Arbeitsplan „Über Nacht“ · 020 · Dauer · br-06-focaccia.md › plans.nacht.steps[1].duration | 3–4 h | Entwurf |
| Arbeitsplan „Über Nacht“ · 030 · Arbeitsgang · br-06-focaccia.md › plans.nacht.steps[2].text | Mehl und Wasser mischen (Autolyse). | Entwurf |
| Arbeitsplan „Über Nacht“ · 030 · Dauer · br-06-focaccia.md › plans.nacht.steps[2].duration | 45 min | Entwurf |
| Arbeitsplan „Über Nacht“ · Phase ab 040 · br-06-focaccia.md › plans.nacht.steps[3].phase | Mittags | Entwurf |
| Arbeitsplan „Über Nacht“ · 040 · Arbeitsgang · br-06-focaccia.md › plans.nacht.steps[3].text | Starter und Salz einarbeiten. | Entwurf |
| Arbeitsplan „Über Nacht“ · 040 · Dauer · br-06-focaccia.md › plans.nacht.steps[3].duration | 10 min | Entwurf |
| Arbeitsplan „Über Nacht“ · 050 · Arbeitsgang · br-06-focaccia.md › plans.nacht.steps[4].text | Stockgare mit 3–4 Mal Dehnen und Falten, bis +50 % Volumen. | Entwurf |
| Arbeitsplan „Über Nacht“ · 050 · Dauer · br-06-focaccia.md › plans.nacht.steps[4].duration | 4–6 h | Entwurf |
| Arbeitsplan „Über Nacht“ · Phase ab 060 · br-06-focaccia.md › plans.nacht.steps[5].phase | Nachmittags | Entwurf |
| Arbeitsplan „Über Nacht“ · 060 · Arbeitsgang · br-06-focaccia.md › plans.nacht.steps[5].text | In die Form geben, bis in die Ecken dehnen. | Entwurf |
| Arbeitsplan „Über Nacht“ · 060 · Dauer · br-06-focaccia.md › plans.nacht.steps[5].duration | 40 min | Entwurf |
| Arbeitsplan „Über Nacht“ · Phase ab 070 · br-06-focaccia.md › plans.nacht.steps[6].phase | Abends | Entwurf |
| Arbeitsplan „Über Nacht“ · 070 · Arbeitsgang · br-06-focaccia.md › plans.nacht.steps[6].text | Abgedeckt in den Kühlschrank. | Entwurf |
| Arbeitsplan „Über Nacht“ · 070 · Dauer · br-06-focaccia.md › plans.nacht.steps[6].duration | 10–14 h | Entwurf |
| Arbeitsplan „Über Nacht“ · Phase ab 080 · br-06-focaccia.md › plans.nacht.steps[7].phase | Tag 2 | Entwurf |
| Arbeitsplan „Über Nacht“ · 080 · Arbeitsgang (Backschritt, bekommt bei anderer Menge den Zusatz aus „Überall“) · br-06-focaccia.md › plans.nacht.steps[7].text | Ofen vorheizen und backen. TODO(valentin): Temperatur und Zeit. | TODO(valentin) |
| Arbeitsplan „Über Nacht“ · 090 · Arbeitsgang · br-06-focaccia.md › plans.nacht.steps[8].text | Mindestens 2 h auskühlen lassen. | Entwurf |
| Arbeitsplan „Über Nacht“ · 090 · Dauer · br-06-focaccia.md › plans.nacht.steps[8].duration | 2 h | Entwurf |
| Arbeitsplan „An einem Tag“ · Phase ab 010 · br-06-focaccia.md › plans.tag.steps[0].phase | Morgens | Entwurf |
| Arbeitsplan „An einem Tag“ · 010 · Arbeitsgang · br-06-focaccia.md › plans.tag.steps[0].text | Starter füttern, etwas mehr ansetzen als das Rezept braucht (so bleibt genug für einen frischen Starter übrig), warten bis er verdoppelt ist. | Entwurf |
| Arbeitsplan „An einem Tag“ · 010 · Dauer · br-06-focaccia.md › plans.tag.steps[0].duration | 3–4 h | Entwurf |
| Arbeitsplan „An einem Tag“ · 020 · Arbeitsgang · br-06-focaccia.md › plans.tag.steps[1].text | Mehl und Wasser mischen (Autolyse). | Entwurf |
| Arbeitsplan „An einem Tag“ · 020 · Dauer · br-06-focaccia.md › plans.tag.steps[1].duration | 45 min | Entwurf |
| Arbeitsplan „An einem Tag“ · Phase ab 030 · br-06-focaccia.md › plans.tag.steps[2].phase | Mittags | Entwurf |
| Arbeitsplan „An einem Tag“ · 030 · Arbeitsgang · br-06-focaccia.md › plans.tag.steps[2].text | Starter und Salz einarbeiten. | Entwurf |
| Arbeitsplan „An einem Tag“ · 030 · Dauer · br-06-focaccia.md › plans.tag.steps[2].duration | 10 min | Entwurf |
| Arbeitsplan „An einem Tag“ · 040 · Arbeitsgang · br-06-focaccia.md › plans.tag.steps[3].text | Stockgare bei Raumtemperatur mit 3–4 Mal Dehnen und Falten, bis +50 % Volumen. | Entwurf |
| Arbeitsplan „An einem Tag“ · 040 · Dauer · br-06-focaccia.md › plans.tag.steps[3].duration | 4–6 h | Entwurf |
| Arbeitsplan „An einem Tag“ · Phase ab 050 · br-06-focaccia.md › plans.tag.steps[4].phase | Nachmittags | Entwurf |
| Arbeitsplan „An einem Tag“ · 050 · Arbeitsgang · br-06-focaccia.md › plans.tag.steps[4].text | In die Form geben, bis in die Ecken dehnen. | Entwurf |
| Arbeitsplan „An einem Tag“ · 050 · Dauer · br-06-focaccia.md › plans.tag.steps[4].duration | 40 min | Entwurf |
| Arbeitsplan „An einem Tag“ · Phase ab 060 · br-06-focaccia.md › plans.tag.steps[5].phase | Abends | Entwurf |
| Arbeitsplan „An einem Tag“ · 060 · Arbeitsgang · br-06-focaccia.md › plans.tag.steps[5].text | Stückgare in der Form bei Raumtemperatur. | Entwurf |
| Arbeitsplan „An einem Tag“ · 060 · Dauer · br-06-focaccia.md › plans.tag.steps[5].duration | 1–1,5 h | Entwurf |
| Arbeitsplan „An einem Tag“ · 070 · Arbeitsgang · br-06-focaccia.md › plans.tag.steps[6].text | Ofen vorheizen (Start noch während der Stückgare). TODO(valentin): Temperatur. | TODO(valentin) |
| Arbeitsplan „An einem Tag“ · 070 · Dauer · br-06-focaccia.md › plans.tag.steps[6].duration | 50 min | Entwurf |
| Arbeitsplan „An einem Tag“ · 080 · Arbeitsgang (Backschritt, bekommt bei anderer Menge den Zusatz aus „Überall“) · br-06-focaccia.md › plans.tag.steps[7].text | Backen. TODO(valentin): Temperatur und Zeit. | TODO(valentin) |
| Arbeitsplan „An einem Tag“ · 090 · Arbeitsgang · br-06-focaccia.md › plans.tag.steps[8].text | Mindestens 2 h auskühlen lassen. | Entwurf |
| Arbeitsplan „An einem Tag“ · 090 · Dauer · br-06-focaccia.md › plans.tag.steps[8].duration | 2 h | Entwurf |
| Zeitplan „Über Nacht“ · Tagesnamen unter der Leiste (aus dem Start vorabend 21:00) · br-06-focaccia.md › plans.nacht.schedule.start | vorabend / tag 1 / tag 2 | fertig |
| Zeitplan „Über Nacht“ · Abschnitt 1 (Name / Dauer) · br-06-focaccia.md › plans.nacht.schedule.segments[0] | starter / über nacht | Entwurf |
| Zeitplan „Über Nacht“ · Abschnitt 2 (Name / Dauer) · br-06-focaccia.md › plans.nacht.schedule.segments[1] | starter / 3–4 h | Entwurf |
| Zeitplan „Über Nacht“ · Abschnitt 3 (Name / Dauer) · br-06-focaccia.md › plans.nacht.schedule.segments[2] | autolyse / 45 min | Entwurf |
| Zeitplan „Über Nacht“ · Abschnitt 4 (Name / Dauer) · br-06-focaccia.md › plans.nacht.schedule.segments[3] | stockgare / 4–6 h | Entwurf |
| Zeitplan „Über Nacht“ · Abschnitt 5 (Name / Dauer) · br-06-focaccia.md › plans.nacht.schedule.segments[4] | formen / 40 min | Entwurf |
| Zeitplan „Über Nacht“ · Abschnitt 6 (Name / Dauer) · br-06-focaccia.md › plans.nacht.schedule.segments[5] | kühlschrank / 10–14 h | Entwurf |
| Zeitplan „Über Nacht“ · Abschnitt 7 (Name / Dauer) · br-06-focaccia.md › plans.nacht.schedule.segments[6] | ofen / 40–45 min | Entwurf |
| Zeitplan „Über Nacht“ · Abschnitt 8 (Name / Dauer) · br-06-focaccia.md › plans.nacht.schedule.segments[7] | auskühlen / 2 h | Entwurf |
| Zeitplan „Über Nacht“ · Handgriff 1 · br-06-focaccia.md › plans.nacht.schedule.notes[0] | starter raus, füttern | Entwurf |
| Zeitplan „Über Nacht“ · Handgriff 2 · br-06-focaccia.md › plans.nacht.schedule.notes[1] | nochmal füttern | Entwurf |
| Zeitplan „Über Nacht“ · Handgriff 3 · br-06-focaccia.md › plans.nacht.schedule.notes[2] | mehl + wasser mischen | Entwurf |
| Zeitplan „Über Nacht“ · Handgriff 4 · br-06-focaccia.md › plans.nacht.schedule.notes[3] | starter + salz rein | Entwurf |
| Zeitplan „Über Nacht“ · Handgriff 5 · br-06-focaccia.md › plans.nacht.schedule.notes[4] | dehnen & falten | Entwurf |
| Zeitplan „Über Nacht“ · Handgriff 6 · br-06-focaccia.md › plans.nacht.schedule.notes[5] | in die form | Entwurf |
| Zeitplan „Über Nacht“ · Handgriff 7 · br-06-focaccia.md › plans.nacht.schedule.notes[6] | ofen vorheizen | Entwurf |
| Zeitplan „Über Nacht“ · Handgriff 8 · br-06-focaccia.md › plans.nacht.schedule.notes[7] | ab in den ofen | Entwurf |
| Zeitplan „An einem Tag“ · Tagesnamen unter der Leiste (aus dem Start tag 1 07:00) · br-06-focaccia.md › plans.tag.schedule.start | tag 1 | fertig |
| Zeitplan „An einem Tag“ · Abschnitt 1 (Name / Dauer) · br-06-focaccia.md › plans.tag.schedule.segments[0] | starter / 3–4 h | Entwurf |
| Zeitplan „An einem Tag“ · Abschnitt 2 (Name / Dauer) · br-06-focaccia.md › plans.tag.schedule.segments[1] | autolyse / 45 min | Entwurf |
| Zeitplan „An einem Tag“ · Abschnitt 3 (Name / Dauer) · br-06-focaccia.md › plans.tag.schedule.segments[2] | stockgare / 4–6 h | Entwurf |
| Zeitplan „An einem Tag“ · Abschnitt 4 (Name / Dauer) · br-06-focaccia.md › plans.tag.schedule.segments[3] | formen / 40 min | Entwurf |
| Zeitplan „An einem Tag“ · Abschnitt 5 (Name / Dauer) · br-06-focaccia.md › plans.tag.schedule.segments[4] | stückgare / 1–1,5 h | Entwurf |
| Zeitplan „An einem Tag“ · Abschnitt 6 (Name / Dauer) · br-06-focaccia.md › plans.tag.schedule.segments[5] | ofen / 40–45 min | Entwurf |
| Zeitplan „An einem Tag“ · Abschnitt 7 (Name / Dauer) · br-06-focaccia.md › plans.tag.schedule.segments[6] | auskühlen / 2 h | Entwurf |
| Zeitplan „An einem Tag“ · Handgriff 1 · br-06-focaccia.md › plans.tag.schedule.notes[0] | starter füttern | Entwurf |
| Zeitplan „An einem Tag“ · Handgriff 2 · br-06-focaccia.md › plans.tag.schedule.notes[1] | mehl + wasser mischen | Entwurf |
| Zeitplan „An einem Tag“ · Handgriff 3 · br-06-focaccia.md › plans.tag.schedule.notes[2] | starter + salz rein | Entwurf |
| Zeitplan „An einem Tag“ · Handgriff 4 · br-06-focaccia.md › plans.tag.schedule.notes[3] | dehnen & falten | Entwurf |
| Zeitplan „An einem Tag“ · Handgriff 5 · br-06-focaccia.md › plans.tag.schedule.notes[4] | in die form | Entwurf |
| Zeitplan „An einem Tag“ · Handgriff 6 · br-06-focaccia.md › plans.tag.schedule.notes[5] | ofen vorheizen | Entwurf |
| Zeitplan „An einem Tag“ · Handgriff 7 · br-06-focaccia.md › plans.tag.schedule.notes[6] | ab in den ofen | Entwurf |
| PDF-Bereich · Vorschaubild, vorgelesen · rezepte/[slug].astro | Vorschau: erste Seite des Rezept-PDFs Focaccia | fertig |
| Was ich gelernt habe · Frage 1 · Markierung · br-06-focaccia.md › faq[0].tag | ging schief | fertig |
| Was ich gelernt habe · Frage 1 · Frage · br-06-focaccia.md › faq[0].question | Der Teig riss beim Dehnen und war zu flüssig. | Entwurf |
| Was ich gelernt habe · Frage 1 · Antwort · br-06-focaccia.md › faq[0].answer | Zu schwaches Mehl für 80 % Wasser (Tipo 00 mit etwa 9,8 % Eiweiß). Auf den Eiweißwert achten, nicht auf die Type: mindestens 13 %. | Entwurf |
| Was ich gelernt habe · Frage 2 · Markierung · br-06-focaccia.md › faq[1].tag | abkürzung | fertig |
| Was ich gelernt habe · Frage 2 · Frage · br-06-focaccia.md › faq[1].question | TODO(valentin): Frage | TODO(valentin) |
| Was ich gelernt habe · Frage 2 · Antwort · br-06-focaccia.md › faq[1].answer | TODO(valentin) | TODO(valentin) |

## BR-07 Ciabatta

Seite /rezepte/br-07-ciabatta/ (noch nicht veröffentlicht, Marke „entwurf“). Quelle: br-07-ciabatta.md.

107 Texte: 17 fertig, 79 Entwurf, 11 TODO(valentin).

| Ort/Feld | Aktueller Text | Status |
| --- | --- | --- |
| Browser-Tab und Link-Vorschau · Titel · BaseLayout.astro | Ciabatta · pH4 | fertig |
| Suchmaschinen und Link-Vorschau · Beschreibung · br-07-ciabatta.md › subtitle | TODO(valentin): ein Satz | TODO(valentin) |
| Link-Vorschau-Bild · Code / Titel / Zeile · og/[slug].astro | BR-07 / Ciabatta / BR-07 · über nacht · ca. 24 h | fertig |
| Hero · Code · br-07-ciabatta.md › code | BR-07 | fertig |
| Hero · Titel (auch Navigation, Rezeptliste, Schriftfeld) · br-07-ciabatta.md › title | Ciabatta | fertig |
| Hero · Untertitel · br-07-ciabatta.md › subtitle | TODO(valentin): ein Satz | TODO(valentin) |
| Hero · Zeile unter dem Untertitel, Plan „Über Nacht“ · br-07-ciabatta.md › plans.nacht.duration | ca. 24 h | Entwurf |
| Hero · Zeile unter dem Untertitel, Plan „An einem Tag“ · br-07-ciabatta.md › plans.tag.duration | ca. 13 h | Entwurf |
| Hero · Foto fehlt noch (Platzhalter) · PhotoPlaceholder.astro | foto folgt | fertig |
| Hero · Maßlinie · br-07-ciabatta.md › loaf.lengthCm, loaf.widthCm | 30 × 12 cm | Entwurf |
| Hero · Maßlinie, vorgelesen · rezepte/[slug].astro | Laib etwa 30 cm lang und 12 cm breit | Entwurf |
| Mehl-Variante (nur vorgelesen, Tabellenbeschriftung „Zutaten …“) · br-07-ciabatta.md › variants[0].label | Standard | Entwurf |
| Umschalter plan · Option 1 · br-07-ciabatta.md › plans.nacht.label | Über Nacht | fertig |
| Umschalter plan · Option 2 · br-07-ciabatta.md › plans.tag.label | An einem Tag | fertig |
| Stückliste · Kopf rechts (Ertrag) · br-07-ciabatta.md › loaf.yieldLabel | 1 laib | fertig |
| Stückliste · Pos. 01 (Menge / Zutat) · br-07-ciabatta.md › variants[0].ingredients[0] | 0 g / Weizenmehl (TODO(valentin): Sorte und Menge) | TODO(valentin) |
| Stückliste · Pos. 02 (Menge / Zutat) · br-07-ciabatta.md › variants[0].ingredients[1] | 0 g / Wasser (TODO(valentin): Menge) | TODO(valentin) |
| Stückliste · Pos. 03 (Menge / Zutat) · br-07-ciabatta.md › variants[0].ingredients[2] | 0 g / Starter (TODO(valentin): Menge) | TODO(valentin) |
| Stückliste · Pos. 04 (Menge / Zutat) · br-07-ciabatta.md › variants[0].ingredients[3] | 0 g / Salz (TODO(valentin): Menge) | TODO(valentin) |
| Stückliste · Fußzeile (Gärkorb/Form) · br-07-ciabatta.md › loaf.basket | leinentuch | Entwurf |
| Schriftfeld · plan („Über Nacht“) · br-07-ciabatta.md › plans.nacht.label | Über Nacht | fertig |
| Schriftfeld · dauer („Über Nacht“) · br-07-ciabatta.md › plans.nacht.duration | ca. 24 h | Entwurf |
| Schriftfeld · plan („An einem Tag“) · br-07-ciabatta.md › plans.tag.label | An einem Tag | fertig |
| Schriftfeld · dauer („An einem Tag“) · br-07-ciabatta.md › plans.tag.duration | ca. 13 h | Entwurf |
| Schriftfeld · stand (Datum der letzten Änderung, automatisch aus Git) · recipeStand.ts | 12/2026 | fertig |
| Krume · Foto fehlt noch (Platzhalter) · PhotoPlaceholder.astro | foto folgt | fertig |
| Krume · Bildunterschrift rechts · rezepte/[slug].astro | krume · Ciabatta | fertig |
| Arbeitsplan „Über Nacht“ · Phase ab 010 · br-07-ciabatta.md › plans.nacht.steps[0].phase | Vorabend | Entwurf |
| Arbeitsplan „Über Nacht“ · 010 · Arbeitsgang · br-07-ciabatta.md › plans.nacht.steps[0].text | Starter aus dem Kühlschrank nehmen und füttern. | Entwurf |
| Arbeitsplan „Über Nacht“ · 010 · Dauer · br-07-ciabatta.md › plans.nacht.steps[0].duration | 5 min | Entwurf |
| Arbeitsplan „Über Nacht“ · Phase ab 020 · br-07-ciabatta.md › plans.nacht.steps[1].phase | Morgens | Entwurf |
| Arbeitsplan „Über Nacht“ · 020 · Arbeitsgang · br-07-ciabatta.md › plans.nacht.steps[1].text | Starter füttern, etwas mehr ansetzen als das Rezept braucht (so bleibt genug für einen frischen Starter übrig), warten bis er verdoppelt ist. | Entwurf |
| Arbeitsplan „Über Nacht“ · 020 · Dauer · br-07-ciabatta.md › plans.nacht.steps[1].duration | 3–4 h | Entwurf |
| Arbeitsplan „Über Nacht“ · 030 · Arbeitsgang · br-07-ciabatta.md › plans.nacht.steps[2].text | Mehl und Wasser mischen (Autolyse). | Entwurf |
| Arbeitsplan „Über Nacht“ · 030 · Dauer · br-07-ciabatta.md › plans.nacht.steps[2].duration | 45 min | Entwurf |
| Arbeitsplan „Über Nacht“ · Phase ab 040 · br-07-ciabatta.md › plans.nacht.steps[3].phase | Mittags | Entwurf |
| Arbeitsplan „Über Nacht“ · 040 · Arbeitsgang · br-07-ciabatta.md › plans.nacht.steps[3].text | Starter und Salz einarbeiten. | Entwurf |
| Arbeitsplan „Über Nacht“ · 040 · Dauer · br-07-ciabatta.md › plans.nacht.steps[3].duration | 10 min | Entwurf |
| Arbeitsplan „Über Nacht“ · 050 · Arbeitsgang · br-07-ciabatta.md › plans.nacht.steps[4].text | Stockgare mit 3–4 Mal Dehnen und Falten, bis +50 % Volumen. | Entwurf |
| Arbeitsplan „Über Nacht“ · 050 · Dauer · br-07-ciabatta.md › plans.nacht.steps[4].duration | 4–6 h | Entwurf |
| Arbeitsplan „Über Nacht“ · Phase ab 060 · br-07-ciabatta.md › plans.nacht.steps[5].phase | Nachmittags | Entwurf |
| Arbeitsplan „Über Nacht“ · 060 · Arbeitsgang · br-07-ciabatta.md › plans.nacht.steps[5].text | Teig vorsichtig zu Rechtecken formen, nicht straff. | Entwurf |
| Arbeitsplan „Über Nacht“ · 060 · Dauer · br-07-ciabatta.md › plans.nacht.steps[5].duration | 40 min | Entwurf |
| Arbeitsplan „Über Nacht“ · Phase ab 070 · br-07-ciabatta.md › plans.nacht.steps[6].phase | Abends | Entwurf |
| Arbeitsplan „Über Nacht“ · 070 · Arbeitsgang · br-07-ciabatta.md › plans.nacht.steps[6].text | Abgedeckt in den Kühlschrank. | Entwurf |
| Arbeitsplan „Über Nacht“ · 070 · Dauer · br-07-ciabatta.md › plans.nacht.steps[6].duration | 10–14 h | Entwurf |
| Arbeitsplan „Über Nacht“ · Phase ab 080 · br-07-ciabatta.md › plans.nacht.steps[7].phase | Tag 2 | Entwurf |
| Arbeitsplan „Über Nacht“ · 080 · Arbeitsgang (Backschritt, bekommt bei anderer Menge den Zusatz aus „Überall“) · br-07-ciabatta.md › plans.nacht.steps[7].text | Ofen vorheizen und backen. TODO(valentin): Temperatur und Zeit. | TODO(valentin) |
| Arbeitsplan „Über Nacht“ · 090 · Arbeitsgang · br-07-ciabatta.md › plans.nacht.steps[8].text | Mindestens 2 h auskühlen lassen. | Entwurf |
| Arbeitsplan „Über Nacht“ · 090 · Dauer · br-07-ciabatta.md › plans.nacht.steps[8].duration | 2 h | Entwurf |
| Arbeitsplan „An einem Tag“ · Phase ab 010 · br-07-ciabatta.md › plans.tag.steps[0].phase | Morgens | Entwurf |
| Arbeitsplan „An einem Tag“ · 010 · Arbeitsgang · br-07-ciabatta.md › plans.tag.steps[0].text | Starter füttern, etwas mehr ansetzen als das Rezept braucht (so bleibt genug für einen frischen Starter übrig), warten bis er verdoppelt ist. | Entwurf |
| Arbeitsplan „An einem Tag“ · 010 · Dauer · br-07-ciabatta.md › plans.tag.steps[0].duration | 3–4 h | Entwurf |
| Arbeitsplan „An einem Tag“ · 020 · Arbeitsgang · br-07-ciabatta.md › plans.tag.steps[1].text | Mehl und Wasser mischen (Autolyse). | Entwurf |
| Arbeitsplan „An einem Tag“ · 020 · Dauer · br-07-ciabatta.md › plans.tag.steps[1].duration | 45 min | Entwurf |
| Arbeitsplan „An einem Tag“ · Phase ab 030 · br-07-ciabatta.md › plans.tag.steps[2].phase | Mittags | Entwurf |
| Arbeitsplan „An einem Tag“ · 030 · Arbeitsgang · br-07-ciabatta.md › plans.tag.steps[2].text | Starter und Salz einarbeiten. | Entwurf |
| Arbeitsplan „An einem Tag“ · 030 · Dauer · br-07-ciabatta.md › plans.tag.steps[2].duration | 10 min | Entwurf |
| Arbeitsplan „An einem Tag“ · 040 · Arbeitsgang · br-07-ciabatta.md › plans.tag.steps[3].text | Stockgare bei Raumtemperatur mit 3–4 Mal Dehnen und Falten, bis +50 % Volumen. | Entwurf |
| Arbeitsplan „An einem Tag“ · 040 · Dauer · br-07-ciabatta.md › plans.tag.steps[3].duration | 4–6 h | Entwurf |
| Arbeitsplan „An einem Tag“ · Phase ab 050 · br-07-ciabatta.md › plans.tag.steps[4].phase | Nachmittags | Entwurf |
| Arbeitsplan „An einem Tag“ · 050 · Arbeitsgang · br-07-ciabatta.md › plans.tag.steps[4].text | Teig vorsichtig zu Rechtecken formen, nicht straff. | Entwurf |
| Arbeitsplan „An einem Tag“ · 050 · Dauer · br-07-ciabatta.md › plans.tag.steps[4].duration | 40 min | Entwurf |
| Arbeitsplan „An einem Tag“ · Phase ab 060 · br-07-ciabatta.md › plans.tag.steps[5].phase | Abends | Entwurf |
| Arbeitsplan „An einem Tag“ · 060 · Arbeitsgang · br-07-ciabatta.md › plans.tag.steps[5].text | Stückgare auf dem Tuch bei Raumtemperatur. | Entwurf |
| Arbeitsplan „An einem Tag“ · 060 · Dauer · br-07-ciabatta.md › plans.tag.steps[5].duration | 1–1,5 h | Entwurf |
| Arbeitsplan „An einem Tag“ · 070 · Arbeitsgang · br-07-ciabatta.md › plans.tag.steps[6].text | Ofen vorheizen (Start noch während der Stückgare). TODO(valentin): Temperatur. | TODO(valentin) |
| Arbeitsplan „An einem Tag“ · 070 · Dauer · br-07-ciabatta.md › plans.tag.steps[6].duration | 50 min | Entwurf |
| Arbeitsplan „An einem Tag“ · 080 · Arbeitsgang (Backschritt, bekommt bei anderer Menge den Zusatz aus „Überall“) · br-07-ciabatta.md › plans.tag.steps[7].text | Backen. TODO(valentin): Temperatur und Zeit. | TODO(valentin) |
| Arbeitsplan „An einem Tag“ · 090 · Arbeitsgang · br-07-ciabatta.md › plans.tag.steps[8].text | Mindestens 2 h auskühlen lassen. | Entwurf |
| Arbeitsplan „An einem Tag“ · 090 · Dauer · br-07-ciabatta.md › plans.tag.steps[8].duration | 2 h | Entwurf |
| Zeitplan „Über Nacht“ · Tagesnamen unter der Leiste (aus dem Start vorabend 21:00) · br-07-ciabatta.md › plans.nacht.schedule.start | vorabend / tag 1 / tag 2 | fertig |
| Zeitplan „Über Nacht“ · Abschnitt 1 (Name / Dauer) · br-07-ciabatta.md › plans.nacht.schedule.segments[0] | starter / über nacht | Entwurf |
| Zeitplan „Über Nacht“ · Abschnitt 2 (Name / Dauer) · br-07-ciabatta.md › plans.nacht.schedule.segments[1] | starter / 3–4 h | Entwurf |
| Zeitplan „Über Nacht“ · Abschnitt 3 (Name / Dauer) · br-07-ciabatta.md › plans.nacht.schedule.segments[2] | autolyse / 45 min | Entwurf |
| Zeitplan „Über Nacht“ · Abschnitt 4 (Name / Dauer) · br-07-ciabatta.md › plans.nacht.schedule.segments[3] | stockgare / 4–6 h | Entwurf |
| Zeitplan „Über Nacht“ · Abschnitt 5 (Name / Dauer) · br-07-ciabatta.md › plans.nacht.schedule.segments[4] | formen / 40 min | Entwurf |
| Zeitplan „Über Nacht“ · Abschnitt 6 (Name / Dauer) · br-07-ciabatta.md › plans.nacht.schedule.segments[5] | kühlschrank / 10–14 h | Entwurf |
| Zeitplan „Über Nacht“ · Abschnitt 7 (Name / Dauer) · br-07-ciabatta.md › plans.nacht.schedule.segments[6] | ofen / 40–45 min | Entwurf |
| Zeitplan „Über Nacht“ · Abschnitt 8 (Name / Dauer) · br-07-ciabatta.md › plans.nacht.schedule.segments[7] | auskühlen / 2 h | Entwurf |
| Zeitplan „Über Nacht“ · Handgriff 1 · br-07-ciabatta.md › plans.nacht.schedule.notes[0] | starter raus, füttern | Entwurf |
| Zeitplan „Über Nacht“ · Handgriff 2 · br-07-ciabatta.md › plans.nacht.schedule.notes[1] | nochmal füttern | Entwurf |
| Zeitplan „Über Nacht“ · Handgriff 3 · br-07-ciabatta.md › plans.nacht.schedule.notes[2] | mehl + wasser mischen | Entwurf |
| Zeitplan „Über Nacht“ · Handgriff 4 · br-07-ciabatta.md › plans.nacht.schedule.notes[3] | starter + salz rein | Entwurf |
| Zeitplan „Über Nacht“ · Handgriff 5 · br-07-ciabatta.md › plans.nacht.schedule.notes[4] | dehnen & falten | Entwurf |
| Zeitplan „Über Nacht“ · Handgriff 6 · br-07-ciabatta.md › plans.nacht.schedule.notes[5] | formen | Entwurf |
| Zeitplan „Über Nacht“ · Handgriff 7 · br-07-ciabatta.md › plans.nacht.schedule.notes[6] | ofen vorheizen | Entwurf |
| Zeitplan „Über Nacht“ · Handgriff 8 · br-07-ciabatta.md › plans.nacht.schedule.notes[7] | ab in den ofen | Entwurf |
| Zeitplan „An einem Tag“ · Tagesnamen unter der Leiste (aus dem Start tag 1 07:00) · br-07-ciabatta.md › plans.tag.schedule.start | tag 1 | fertig |
| Zeitplan „An einem Tag“ · Abschnitt 1 (Name / Dauer) · br-07-ciabatta.md › plans.tag.schedule.segments[0] | starter / 3–4 h | Entwurf |
| Zeitplan „An einem Tag“ · Abschnitt 2 (Name / Dauer) · br-07-ciabatta.md › plans.tag.schedule.segments[1] | autolyse / 45 min | Entwurf |
| Zeitplan „An einem Tag“ · Abschnitt 3 (Name / Dauer) · br-07-ciabatta.md › plans.tag.schedule.segments[2] | stockgare / 4–6 h | Entwurf |
| Zeitplan „An einem Tag“ · Abschnitt 4 (Name / Dauer) · br-07-ciabatta.md › plans.tag.schedule.segments[3] | formen / 40 min | Entwurf |
| Zeitplan „An einem Tag“ · Abschnitt 5 (Name / Dauer) · br-07-ciabatta.md › plans.tag.schedule.segments[4] | stückgare / 1–1,5 h | Entwurf |
| Zeitplan „An einem Tag“ · Abschnitt 6 (Name / Dauer) · br-07-ciabatta.md › plans.tag.schedule.segments[5] | ofen / 40–45 min | Entwurf |
| Zeitplan „An einem Tag“ · Abschnitt 7 (Name / Dauer) · br-07-ciabatta.md › plans.tag.schedule.segments[6] | auskühlen / 2 h | Entwurf |
| Zeitplan „An einem Tag“ · Handgriff 1 · br-07-ciabatta.md › plans.tag.schedule.notes[0] | starter füttern | Entwurf |
| Zeitplan „An einem Tag“ · Handgriff 2 · br-07-ciabatta.md › plans.tag.schedule.notes[1] | mehl + wasser mischen | Entwurf |
| Zeitplan „An einem Tag“ · Handgriff 3 · br-07-ciabatta.md › plans.tag.schedule.notes[2] | starter + salz rein | Entwurf |
| Zeitplan „An einem Tag“ · Handgriff 4 · br-07-ciabatta.md › plans.tag.schedule.notes[3] | dehnen & falten | Entwurf |
| Zeitplan „An einem Tag“ · Handgriff 5 · br-07-ciabatta.md › plans.tag.schedule.notes[4] | formen | Entwurf |
| Zeitplan „An einem Tag“ · Handgriff 6 · br-07-ciabatta.md › plans.tag.schedule.notes[5] | ofen vorheizen | Entwurf |
| Zeitplan „An einem Tag“ · Handgriff 7 · br-07-ciabatta.md › plans.tag.schedule.notes[6] | ab in den ofen | Entwurf |
| PDF-Bereich · Vorschaubild, vorgelesen · rezepte/[slug].astro | Vorschau: erste Seite des Rezept-PDFs Ciabatta | fertig |
| Was ich gelernt habe · Frage 1 · Markierung · br-07-ciabatta.md › faq[0].tag | ging schief | fertig |
| Was ich gelernt habe · Frage 1 · Frage · br-07-ciabatta.md › faq[0].question | TODO(valentin): Frage | TODO(valentin) |
| Was ich gelernt habe · Frage 1 · Antwort · br-07-ciabatta.md › faq[0].answer | TODO(valentin) | TODO(valentin) |

## BR-08 Baguette

Seite /rezepte/br-08-baguette/ (noch nicht veröffentlicht, Marke „entwurf“). Quelle: br-08-baguette.md.

107 Texte: 17 fertig, 77 Entwurf, 13 TODO(valentin).

| Ort/Feld | Aktueller Text | Status |
| --- | --- | --- |
| Browser-Tab und Link-Vorschau · Titel · BaseLayout.astro | Baguette · pH4 | fertig |
| Suchmaschinen und Link-Vorschau · Beschreibung · br-08-baguette.md › subtitle | TODO(valentin): ein Satz | TODO(valentin) |
| Link-Vorschau-Bild · Code / Titel / Zeile · og/[slug].astro | BR-08 / Baguette / BR-08 · über nacht · ca. 24 h | fertig |
| Hero · Code · br-08-baguette.md › code | BR-08 | fertig |
| Hero · Titel (auch Navigation, Rezeptliste, Schriftfeld) · br-08-baguette.md › title | Baguette | fertig |
| Hero · Untertitel · br-08-baguette.md › subtitle | TODO(valentin): ein Satz | TODO(valentin) |
| Hero · Zeile unter dem Untertitel, Plan „Über Nacht“ · br-08-baguette.md › plans.nacht.duration | ca. 24 h | Entwurf |
| Hero · Zeile unter dem Untertitel, Plan „An einem Tag“ · br-08-baguette.md › plans.tag.duration | ca. 13 h | Entwurf |
| Hero · Foto fehlt noch (Platzhalter) · PhotoPlaceholder.astro | foto folgt | fertig |
| Hero · Maßlinie · br-08-baguette.md › loaf.lengthCm, loaf.widthCm | 40 × 8 cm | Entwurf |
| Hero · Maßlinie, vorgelesen · rezepte/[slug].astro | Laib etwa 40 cm lang und 8 cm breit | Entwurf |
| Mehl-Variante (nur vorgelesen, Tabellenbeschriftung „Zutaten …“) · br-08-baguette.md › variants[0].label | Standard | Entwurf |
| Umschalter plan · Option 1 · br-08-baguette.md › plans.nacht.label | Über Nacht | fertig |
| Umschalter plan · Option 2 · br-08-baguette.md › plans.tag.label | An einem Tag | fertig |
| Stückliste · Kopf rechts (Ertrag) · br-08-baguette.md › loaf.yieldLabel | 1 laib | fertig |
| Stückliste · Pos. 01 (Menge / Zutat) · br-08-baguette.md › variants[0].ingredients[0] | 0 g / Weizenmehl (TODO(valentin): Sorte und Menge) | TODO(valentin) |
| Stückliste · Pos. 02 (Menge / Zutat) · br-08-baguette.md › variants[0].ingredients[1] | 0 g / Wasser (TODO(valentin): Menge) | TODO(valentin) |
| Stückliste · Pos. 03 (Menge / Zutat) · br-08-baguette.md › variants[0].ingredients[2] | 0 g / Starter (TODO(valentin): Menge) | TODO(valentin) |
| Stückliste · Pos. 04 (Menge / Zutat) · br-08-baguette.md › variants[0].ingredients[3] | 0 g / Salz (TODO(valentin): Menge) | TODO(valentin) |
| Stückliste · Fußzeile (Gärkorb/Form) · br-08-baguette.md › loaf.basket | leinentuch | Entwurf |
| Schriftfeld · plan („Über Nacht“) · br-08-baguette.md › plans.nacht.label | Über Nacht | fertig |
| Schriftfeld · dauer („Über Nacht“) · br-08-baguette.md › plans.nacht.duration | ca. 24 h | Entwurf |
| Schriftfeld · plan („An einem Tag“) · br-08-baguette.md › plans.tag.label | An einem Tag | fertig |
| Schriftfeld · dauer („An einem Tag“) · br-08-baguette.md › plans.tag.duration | ca. 13 h | Entwurf |
| Schriftfeld · stand (Datum der letzten Änderung, automatisch aus Git) · recipeStand.ts | 12/2026 | fertig |
| Krume · Foto fehlt noch (Platzhalter) · PhotoPlaceholder.astro | foto folgt | fertig |
| Krume · Bildunterschrift rechts · rezepte/[slug].astro | krume · Baguette | fertig |
| Arbeitsplan „Über Nacht“ · Phase ab 010 · br-08-baguette.md › plans.nacht.steps[0].phase | Vorabend | Entwurf |
| Arbeitsplan „Über Nacht“ · 010 · Arbeitsgang · br-08-baguette.md › plans.nacht.steps[0].text | Starter aus dem Kühlschrank nehmen und füttern. | Entwurf |
| Arbeitsplan „Über Nacht“ · 010 · Dauer · br-08-baguette.md › plans.nacht.steps[0].duration | 5 min | Entwurf |
| Arbeitsplan „Über Nacht“ · Phase ab 020 · br-08-baguette.md › plans.nacht.steps[1].phase | Morgens | Entwurf |
| Arbeitsplan „Über Nacht“ · 020 · Arbeitsgang · br-08-baguette.md › plans.nacht.steps[1].text | Starter füttern, etwas mehr ansetzen als das Rezept braucht (so bleibt genug für einen frischen Starter übrig), warten bis er verdoppelt ist. | Entwurf |
| Arbeitsplan „Über Nacht“ · 020 · Dauer · br-08-baguette.md › plans.nacht.steps[1].duration | 3–4 h | Entwurf |
| Arbeitsplan „Über Nacht“ · 030 · Arbeitsgang · br-08-baguette.md › plans.nacht.steps[2].text | Mehl und Wasser mischen (Autolyse). | Entwurf |
| Arbeitsplan „Über Nacht“ · 030 · Dauer · br-08-baguette.md › plans.nacht.steps[2].duration | 45 min | Entwurf |
| Arbeitsplan „Über Nacht“ · Phase ab 040 · br-08-baguette.md › plans.nacht.steps[3].phase | Mittags | Entwurf |
| Arbeitsplan „Über Nacht“ · 040 · Arbeitsgang · br-08-baguette.md › plans.nacht.steps[3].text | Starter und Salz einarbeiten. | Entwurf |
| Arbeitsplan „Über Nacht“ · 040 · Dauer · br-08-baguette.md › plans.nacht.steps[3].duration | 10 min | Entwurf |
| Arbeitsplan „Über Nacht“ · 050 · Arbeitsgang · br-08-baguette.md › plans.nacht.steps[4].text | Stockgare mit 3–4 Mal Dehnen und Falten, bis +50 % Volumen. | Entwurf |
| Arbeitsplan „Über Nacht“ · 050 · Dauer · br-08-baguette.md › plans.nacht.steps[4].duration | 4–6 h | Entwurf |
| Arbeitsplan „Über Nacht“ · Phase ab 060 · br-08-baguette.md › plans.nacht.steps[5].phase | Nachmittags | Entwurf |
| Arbeitsplan „Über Nacht“ · 060 · Arbeitsgang · br-08-baguette.md › plans.nacht.steps[5].text | Teiglinge länglich formen. TODO(valentin): Formskizze. | TODO(valentin) |
| Arbeitsplan „Über Nacht“ · 060 · Dauer · br-08-baguette.md › plans.nacht.steps[5].duration | 40 min | Entwurf |
| Arbeitsplan „Über Nacht“ · Phase ab 070 · br-08-baguette.md › plans.nacht.steps[6].phase | Abends | Entwurf |
| Arbeitsplan „Über Nacht“ · 070 · Arbeitsgang · br-08-baguette.md › plans.nacht.steps[6].text | Abgedeckt in den Kühlschrank. | Entwurf |
| Arbeitsplan „Über Nacht“ · 070 · Dauer · br-08-baguette.md › plans.nacht.steps[6].duration | 10–14 h | Entwurf |
| Arbeitsplan „Über Nacht“ · Phase ab 080 · br-08-baguette.md › plans.nacht.steps[7].phase | Tag 2 | Entwurf |
| Arbeitsplan „Über Nacht“ · 080 · Arbeitsgang (Backschritt, bekommt bei anderer Menge den Zusatz aus „Überall“) · br-08-baguette.md › plans.nacht.steps[7].text | Ofen vorheizen und backen. TODO(valentin): Temperatur und Zeit. | TODO(valentin) |
| Arbeitsplan „Über Nacht“ · 090 · Arbeitsgang · br-08-baguette.md › plans.nacht.steps[8].text | Mindestens 2 h auskühlen lassen. | Entwurf |
| Arbeitsplan „Über Nacht“ · 090 · Dauer · br-08-baguette.md › plans.nacht.steps[8].duration | 2 h | Entwurf |
| Arbeitsplan „An einem Tag“ · Phase ab 010 · br-08-baguette.md › plans.tag.steps[0].phase | Morgens | Entwurf |
| Arbeitsplan „An einem Tag“ · 010 · Arbeitsgang · br-08-baguette.md › plans.tag.steps[0].text | Starter füttern, etwas mehr ansetzen als das Rezept braucht (so bleibt genug für einen frischen Starter übrig), warten bis er verdoppelt ist. | Entwurf |
| Arbeitsplan „An einem Tag“ · 010 · Dauer · br-08-baguette.md › plans.tag.steps[0].duration | 3–4 h | Entwurf |
| Arbeitsplan „An einem Tag“ · 020 · Arbeitsgang · br-08-baguette.md › plans.tag.steps[1].text | Mehl und Wasser mischen (Autolyse). | Entwurf |
| Arbeitsplan „An einem Tag“ · 020 · Dauer · br-08-baguette.md › plans.tag.steps[1].duration | 45 min | Entwurf |
| Arbeitsplan „An einem Tag“ · Phase ab 030 · br-08-baguette.md › plans.tag.steps[2].phase | Mittags | Entwurf |
| Arbeitsplan „An einem Tag“ · 030 · Arbeitsgang · br-08-baguette.md › plans.tag.steps[2].text | Starter und Salz einarbeiten. | Entwurf |
| Arbeitsplan „An einem Tag“ · 030 · Dauer · br-08-baguette.md › plans.tag.steps[2].duration | 10 min | Entwurf |
| Arbeitsplan „An einem Tag“ · 040 · Arbeitsgang · br-08-baguette.md › plans.tag.steps[3].text | Stockgare bei Raumtemperatur mit 3–4 Mal Dehnen und Falten, bis +50 % Volumen. | Entwurf |
| Arbeitsplan „An einem Tag“ · 040 · Dauer · br-08-baguette.md › plans.tag.steps[3].duration | 4–6 h | Entwurf |
| Arbeitsplan „An einem Tag“ · Phase ab 050 · br-08-baguette.md › plans.tag.steps[4].phase | Nachmittags | Entwurf |
| Arbeitsplan „An einem Tag“ · 050 · Arbeitsgang · br-08-baguette.md › plans.tag.steps[4].text | Teiglinge länglich formen. TODO(valentin): Formskizze. | TODO(valentin) |
| Arbeitsplan „An einem Tag“ · 050 · Dauer · br-08-baguette.md › plans.tag.steps[4].duration | 40 min | Entwurf |
| Arbeitsplan „An einem Tag“ · Phase ab 060 · br-08-baguette.md › plans.tag.steps[5].phase | Abends | Entwurf |
| Arbeitsplan „An einem Tag“ · 060 · Arbeitsgang · br-08-baguette.md › plans.tag.steps[5].text | Stückgare auf dem Tuch bei Raumtemperatur. | Entwurf |
| Arbeitsplan „An einem Tag“ · 060 · Dauer · br-08-baguette.md › plans.tag.steps[5].duration | 1–1,5 h | Entwurf |
| Arbeitsplan „An einem Tag“ · 070 · Arbeitsgang · br-08-baguette.md › plans.tag.steps[6].text | Ofen vorheizen (Start noch während der Stückgare). TODO(valentin): Temperatur. | TODO(valentin) |
| Arbeitsplan „An einem Tag“ · 070 · Dauer · br-08-baguette.md › plans.tag.steps[6].duration | 50 min | Entwurf |
| Arbeitsplan „An einem Tag“ · 080 · Arbeitsgang (Backschritt, bekommt bei anderer Menge den Zusatz aus „Überall“) · br-08-baguette.md › plans.tag.steps[7].text | Backen. TODO(valentin): Temperatur und Zeit. | TODO(valentin) |
| Arbeitsplan „An einem Tag“ · 090 · Arbeitsgang · br-08-baguette.md › plans.tag.steps[8].text | Mindestens 2 h auskühlen lassen. | Entwurf |
| Arbeitsplan „An einem Tag“ · 090 · Dauer · br-08-baguette.md › plans.tag.steps[8].duration | 2 h | Entwurf |
| Zeitplan „Über Nacht“ · Tagesnamen unter der Leiste (aus dem Start vorabend 21:00) · br-08-baguette.md › plans.nacht.schedule.start | vorabend / tag 1 / tag 2 | fertig |
| Zeitplan „Über Nacht“ · Abschnitt 1 (Name / Dauer) · br-08-baguette.md › plans.nacht.schedule.segments[0] | starter / über nacht | Entwurf |
| Zeitplan „Über Nacht“ · Abschnitt 2 (Name / Dauer) · br-08-baguette.md › plans.nacht.schedule.segments[1] | starter / 3–4 h | Entwurf |
| Zeitplan „Über Nacht“ · Abschnitt 3 (Name / Dauer) · br-08-baguette.md › plans.nacht.schedule.segments[2] | autolyse / 45 min | Entwurf |
| Zeitplan „Über Nacht“ · Abschnitt 4 (Name / Dauer) · br-08-baguette.md › plans.nacht.schedule.segments[3] | stockgare / 4–6 h | Entwurf |
| Zeitplan „Über Nacht“ · Abschnitt 5 (Name / Dauer) · br-08-baguette.md › plans.nacht.schedule.segments[4] | formen / 40 min | Entwurf |
| Zeitplan „Über Nacht“ · Abschnitt 6 (Name / Dauer) · br-08-baguette.md › plans.nacht.schedule.segments[5] | kühlschrank / 10–14 h | Entwurf |
| Zeitplan „Über Nacht“ · Abschnitt 7 (Name / Dauer) · br-08-baguette.md › plans.nacht.schedule.segments[6] | ofen / 40–45 min | Entwurf |
| Zeitplan „Über Nacht“ · Abschnitt 8 (Name / Dauer) · br-08-baguette.md › plans.nacht.schedule.segments[7] | auskühlen / 2 h | Entwurf |
| Zeitplan „Über Nacht“ · Handgriff 1 · br-08-baguette.md › plans.nacht.schedule.notes[0] | starter raus, füttern | Entwurf |
| Zeitplan „Über Nacht“ · Handgriff 2 · br-08-baguette.md › plans.nacht.schedule.notes[1] | nochmal füttern | Entwurf |
| Zeitplan „Über Nacht“ · Handgriff 3 · br-08-baguette.md › plans.nacht.schedule.notes[2] | mehl + wasser mischen | Entwurf |
| Zeitplan „Über Nacht“ · Handgriff 4 · br-08-baguette.md › plans.nacht.schedule.notes[3] | starter + salz rein | Entwurf |
| Zeitplan „Über Nacht“ · Handgriff 5 · br-08-baguette.md › plans.nacht.schedule.notes[4] | dehnen & falten | Entwurf |
| Zeitplan „Über Nacht“ · Handgriff 6 · br-08-baguette.md › plans.nacht.schedule.notes[5] | formen | Entwurf |
| Zeitplan „Über Nacht“ · Handgriff 7 · br-08-baguette.md › plans.nacht.schedule.notes[6] | ofen vorheizen | Entwurf |
| Zeitplan „Über Nacht“ · Handgriff 8 · br-08-baguette.md › plans.nacht.schedule.notes[7] | einschneiden, ab in den ofen | Entwurf |
| Zeitplan „An einem Tag“ · Tagesnamen unter der Leiste (aus dem Start tag 1 07:00) · br-08-baguette.md › plans.tag.schedule.start | tag 1 | fertig |
| Zeitplan „An einem Tag“ · Abschnitt 1 (Name / Dauer) · br-08-baguette.md › plans.tag.schedule.segments[0] | starter / 3–4 h | Entwurf |
| Zeitplan „An einem Tag“ · Abschnitt 2 (Name / Dauer) · br-08-baguette.md › plans.tag.schedule.segments[1] | autolyse / 45 min | Entwurf |
| Zeitplan „An einem Tag“ · Abschnitt 3 (Name / Dauer) · br-08-baguette.md › plans.tag.schedule.segments[2] | stockgare / 4–6 h | Entwurf |
| Zeitplan „An einem Tag“ · Abschnitt 4 (Name / Dauer) · br-08-baguette.md › plans.tag.schedule.segments[3] | formen / 40 min | Entwurf |
| Zeitplan „An einem Tag“ · Abschnitt 5 (Name / Dauer) · br-08-baguette.md › plans.tag.schedule.segments[4] | stückgare / 1–1,5 h | Entwurf |
| Zeitplan „An einem Tag“ · Abschnitt 6 (Name / Dauer) · br-08-baguette.md › plans.tag.schedule.segments[5] | ofen / 40–45 min | Entwurf |
| Zeitplan „An einem Tag“ · Abschnitt 7 (Name / Dauer) · br-08-baguette.md › plans.tag.schedule.segments[6] | auskühlen / 2 h | Entwurf |
| Zeitplan „An einem Tag“ · Handgriff 1 · br-08-baguette.md › plans.tag.schedule.notes[0] | starter füttern | Entwurf |
| Zeitplan „An einem Tag“ · Handgriff 2 · br-08-baguette.md › plans.tag.schedule.notes[1] | mehl + wasser mischen | Entwurf |
| Zeitplan „An einem Tag“ · Handgriff 3 · br-08-baguette.md › plans.tag.schedule.notes[2] | starter + salz rein | Entwurf |
| Zeitplan „An einem Tag“ · Handgriff 4 · br-08-baguette.md › plans.tag.schedule.notes[3] | dehnen & falten | Entwurf |
| Zeitplan „An einem Tag“ · Handgriff 5 · br-08-baguette.md › plans.tag.schedule.notes[4] | formen | Entwurf |
| Zeitplan „An einem Tag“ · Handgriff 6 · br-08-baguette.md › plans.tag.schedule.notes[5] | ofen vorheizen | Entwurf |
| Zeitplan „An einem Tag“ · Handgriff 7 · br-08-baguette.md › plans.tag.schedule.notes[6] | einschneiden, ab in den ofen | Entwurf |
| PDF-Bereich · Vorschaubild, vorgelesen · rezepte/[slug].astro | Vorschau: erste Seite des Rezept-PDFs Baguette | fertig |
| Was ich gelernt habe · Frage 1 · Markierung · br-08-baguette.md › faq[0].tag | ging schief | fertig |
| Was ich gelernt habe · Frage 1 · Frage · br-08-baguette.md › faq[0].question | TODO(valentin): Frage | TODO(valentin) |
| Was ich gelernt habe · Frage 1 · Antwort · br-08-baguette.md › faq[0].answer | TODO(valentin) | TODO(valentin) |

## PDF

Das Rezept-PDF (ein A4-Blatt). Pro Rezept gibt es ein Blatt je Plan und Menge (0,5×, 1×, 1,5×, 2×); alle Blätter entstehen aus denselben Daten wie die Rezeptseite. Die Zeilen auf dem Blatt sind automatisch gekürzte Arbeitsgänge (Text bis zum ersten Komma, ein wichtiger Wert, Dauer). Wer eine Zeile ändern will, ändert den Arbeitsgang auf der Rezeptseite. Unten steht pro Rezept das Standard-Blatt (erster Plan, 1×). Bei anderer Menge ändern sich nur die Mengen, die Ertragszeile („2× menge“, „bei 1×: …“) und beim Backschritt der Zusatz aus „Überall“.

199 Texte: 23 fertig, 149 Entwurf, 27 TODO(valentin).

| Ort/Feld | Aktueller Text | Status |
| --- | --- | --- |
| Allgemein · Dateititel · pdf/[sheet].astro | ‹Rezeptname› (PDF) · pH4 | fertig |
| Allgemein · Wortmarke links · pdf/[sheet].astro | pH4 | fertig |
| Allgemein · Stückliste · Überschrift · pdf/[sheet].astro | Stückliste | fertig |
| Allgemein · Notizseite · Überschrift · pdf/[sheet].astro | So mach ich's: | fertig |
| Allgemein · Schlusssatz (klein geschrieben) · site.ts › SITE_NOTES.closing | geh nach dem teig, nicht nach der uhr. | fertig (bestätigen) |
| Allgemein · Tipp · Vorsatz · pdf/[sheet].astro (Tipp = erste Randnotiz des Plans, sonst erste Antwort aus „Was ich gelernt habe“) | tipp: ‹Text› | fertig |
| Allgemein · Unterschrift · pdf/[sheet].astro | – Valentin, ‹MM/JJ› | fertig |
| BR-01 Weizenbrot („Über Nacht“, 1×) · Code / Titel · pdf/[sheet].astro aus br-01-weizenbrot.md | BR-01 / Weizenbrot | fertig |
| BR-01 Weizenbrot („Über Nacht“, 1×) · Stückliste · Zeile 01 (Zutat / Menge) · pdf/[sheet].astro aus br-01-weizenbrot.md | Weizenmehl T65 / 350 g | Entwurf |
| BR-01 Weizenbrot („Über Nacht“, 1×) · Stückliste · Zeile 02 (Zutat / Menge) · pdf/[sheet].astro aus br-01-weizenbrot.md | Weizenmehl T55 / 225 g | Entwurf |
| BR-01 Weizenbrot („Über Nacht“, 1×) · Stückliste · Zeile 03 (Zutat / Menge) · pdf/[sheet].astro aus br-01-weizenbrot.md | Wasser / 365 g | Entwurf |
| BR-01 Weizenbrot („Über Nacht“, 1×) · Stückliste · Zeile 04 (Zutat / Menge) · pdf/[sheet].astro aus br-01-weizenbrot.md | Starter / 120 g | Entwurf |
| BR-01 Weizenbrot („Über Nacht“, 1×) · Stückliste · Zeile 05 (Zutat / Menge) · pdf/[sheet].astro aus br-01-weizenbrot.md | Salz / 11 g | Entwurf |
| BR-01 Weizenbrot („Über Nacht“, 1×) · Zeile unter der Stückliste · pdf/[sheet].astro aus br-01-weizenbrot.md | 1 laib · gärkorb oval 30 cm / über nacht · ca. 24 h | Entwurf |
| BR-01 Weizenbrot („Über Nacht“, 1×) · Tageszeit ab Zeile 1 · pdf/[sheet].astro aus br-01-weizenbrot.md | vorabend | Entwurf |
| BR-01 Weizenbrot („Über Nacht“, 1×) · Zeile 1 (aus Arbeitsgang 010) · pdf/[sheet].astro aus br-01-weizenbrot.md | starter aus dem kühlschrank nehmen + füttern · 5 min | Entwurf |
| BR-01 Weizenbrot („Über Nacht“, 1×) · Tageszeit ab Zeile 2 · pdf/[sheet].astro aus br-01-weizenbrot.md | morgens | Entwurf |
| BR-01 Weizenbrot („Über Nacht“, 1×) · Zeile 2 (aus Arbeitsgang 020) · pdf/[sheet].astro aus br-01-weizenbrot.md | starter füttern, etwas mehr ansetzen, warten bis verdoppelt · 3–4 h | Entwurf |
| BR-01 Weizenbrot („Über Nacht“, 1×) · Zeile 3 (aus Arbeitsgang 030) · pdf/[sheet].astro aus br-01-weizenbrot.md | mehl + wasser mischen (autolyse) · 45 min | Entwurf |
| BR-01 Weizenbrot („Über Nacht“, 1×) · Tageszeit ab Zeile 4 · pdf/[sheet].astro aus br-01-weizenbrot.md | mittags | Entwurf |
| BR-01 Weizenbrot („Über Nacht“, 1×) · Zeile 4 (aus Arbeitsgang 040) · pdf/[sheet].astro aus br-01-weizenbrot.md | starter + salz einarbeiten · 10 min | Entwurf |
| BR-01 Weizenbrot („Über Nacht“, 1×) · Zeile 5 (aus Arbeitsgang 050) · pdf/[sheet].astro aus br-01-weizenbrot.md | stockgare, 3–4× dehnen + falten, bis +50 % volumen · 4–6 h | Entwurf |
| BR-01 Weizenbrot („Über Nacht“, 1×) · Tageszeit ab Zeile 6 · pdf/[sheet].astro aus br-01-weizenbrot.md | nachmittags | Entwurf |
| BR-01 Weizenbrot („Über Nacht“, 1×) · Zeile 6 (aus Arbeitsgang 060) · pdf/[sheet].astro aus br-01-weizenbrot.md | vorformen, 20 min ruhen, straff formen, in den gärkorb · 40 min | Entwurf |
| BR-01 Weizenbrot („Über Nacht“, 1×) · Tageszeit ab Zeile 7 · pdf/[sheet].astro aus br-01-weizenbrot.md | abends | Entwurf |
| BR-01 Weizenbrot („Über Nacht“, 1×) · Zeile 7 (aus Arbeitsgang 070) · pdf/[sheet].astro aus br-01-weizenbrot.md | abgedeckt in den kühlschrank · 10–14 h | Entwurf |
| BR-01 Weizenbrot („Über Nacht“, 1×) · Tageszeit ab Zeile 8 · pdf/[sheet].astro aus br-01-weizenbrot.md | tag 2 | Entwurf |
| BR-01 Weizenbrot („Über Nacht“, 1×) · Zeile 8 (aus Arbeitsgang 080) · pdf/[sheet].astro aus br-01-weizenbrot.md | topf 50 min bei 250 °C vorheizen · einschneiden · 20 min mit deckel 250 °C · 20–25 min ohne deckel 220 °C | Entwurf |
| BR-01 Weizenbrot („Über Nacht“, 1×) · Zeile 9 (aus Arbeitsgang 090) · pdf/[sheet].astro aus br-01-weizenbrot.md | mindestens 2 h auskühlen lassen | Entwurf |
| BR-01 Weizenbrot („Über Nacht“, 1×) · Tipp · pdf/[sheet].astro aus br-01-weizenbrot.md | TODO(valentin): ein kurzer Tipp | TODO(valentin) |
| BR-01 Weizenbrot („Über Nacht“, 1×) · Unterschrift · pdf/[sheet].astro aus br-01-weizenbrot.md | – Valentin, 12/26 | fertig |
| BR-02 Vollkornbrot („Über Nacht“, 1×) · Code / Titel · pdf/[sheet].astro aus br-02-vollkornbrot.md | BR-02 / Vollkornbrot | fertig |
| BR-02 Vollkornbrot („Über Nacht“, 1×) · Stückliste · Zeile 01 (Zutat / Menge) · pdf/[sheet].astro aus br-02-vollkornbrot.md | Weizenmehl T65 / 290 g | Entwurf |
| BR-02 Vollkornbrot („Über Nacht“, 1×) · Stückliste · Zeile 02 (Zutat / Menge) · pdf/[sheet].astro aus br-02-vollkornbrot.md | Weizenvollkornmehl / 290 g | Entwurf |
| BR-02 Vollkornbrot („Über Nacht“, 1×) · Stückliste · Zeile 03 (Zutat / Menge) · pdf/[sheet].astro aus br-02-vollkornbrot.md | Wasser / 415 g | Entwurf |
| BR-02 Vollkornbrot („Über Nacht“, 1×) · Stückliste · Zeile 04 (Zutat / Menge) · pdf/[sheet].astro aus br-02-vollkornbrot.md | Starter / 120 g | Entwurf |
| BR-02 Vollkornbrot („Über Nacht“, 1×) · Stückliste · Zeile 05 (Zutat / Menge) · pdf/[sheet].astro aus br-02-vollkornbrot.md | Salz / 11 g | Entwurf |
| BR-02 Vollkornbrot („Über Nacht“, 1×) · Zeile unter der Stückliste · pdf/[sheet].astro aus br-02-vollkornbrot.md | 1 laib · gärkorb oval 30 cm / über nacht · ca. 24 h | Entwurf |
| BR-02 Vollkornbrot („Über Nacht“, 1×) · Tageszeit ab Zeile 1 · pdf/[sheet].astro aus br-02-vollkornbrot.md | vorabend | Entwurf |
| BR-02 Vollkornbrot („Über Nacht“, 1×) · Zeile 1 (aus Arbeitsgang 010) · pdf/[sheet].astro aus br-02-vollkornbrot.md | starter aus dem kühlschrank nehmen + füttern · 5 min | Entwurf |
| BR-02 Vollkornbrot („Über Nacht“, 1×) · Tageszeit ab Zeile 2 · pdf/[sheet].astro aus br-02-vollkornbrot.md | morgens | Entwurf |
| BR-02 Vollkornbrot („Über Nacht“, 1×) · Zeile 2 (aus Arbeitsgang 020) · pdf/[sheet].astro aus br-02-vollkornbrot.md | starter füttern, etwas mehr ansetzen, warten bis verdoppelt · 3–4 h | Entwurf |
| BR-02 Vollkornbrot („Über Nacht“, 1×) · Zeile 3 (aus Arbeitsgang 030) · pdf/[sheet].astro aus br-02-vollkornbrot.md | mehl + wasser mischen (autolyse) · 45 min | Entwurf |
| BR-02 Vollkornbrot („Über Nacht“, 1×) · Tageszeit ab Zeile 4 · pdf/[sheet].astro aus br-02-vollkornbrot.md | mittags | Entwurf |
| BR-02 Vollkornbrot („Über Nacht“, 1×) · Zeile 4 (aus Arbeitsgang 040) · pdf/[sheet].astro aus br-02-vollkornbrot.md | starter + salz einarbeiten · 10 min | Entwurf |
| BR-02 Vollkornbrot („Über Nacht“, 1×) · Zeile 5 (aus Arbeitsgang 050) · pdf/[sheet].astro aus br-02-vollkornbrot.md | stockgare, 3–4× dehnen + falten, früh prüfen, bis +30–40 % volumen · 4–6 h | Entwurf |
| BR-02 Vollkornbrot („Über Nacht“, 1×) · Tageszeit ab Zeile 6 · pdf/[sheet].astro aus br-02-vollkornbrot.md | nachmittags | Entwurf |
| BR-02 Vollkornbrot („Über Nacht“, 1×) · Zeile 6 (aus Arbeitsgang 060) · pdf/[sheet].astro aus br-02-vollkornbrot.md | vorformen, 20 min ruhen, straff formen, in den gärkorb · 40 min | Entwurf |
| BR-02 Vollkornbrot („Über Nacht“, 1×) · Tageszeit ab Zeile 7 · pdf/[sheet].astro aus br-02-vollkornbrot.md | abends | Entwurf |
| BR-02 Vollkornbrot („Über Nacht“, 1×) · Zeile 7 (aus Arbeitsgang 070) · pdf/[sheet].astro aus br-02-vollkornbrot.md | abgedeckt in den kühlschrank · 10–14 h | Entwurf |
| BR-02 Vollkornbrot („Über Nacht“, 1×) · Tageszeit ab Zeile 8 · pdf/[sheet].astro aus br-02-vollkornbrot.md | tag 2 | Entwurf |
| BR-02 Vollkornbrot („Über Nacht“, 1×) · Zeile 8 (aus Arbeitsgang 080) · pdf/[sheet].astro aus br-02-vollkornbrot.md | topf 50 min bei 250 °C vorheizen · einschneiden · 20 min mit deckel 250 °C · 20–25 min ohne deckel 220 °C | Entwurf |
| BR-02 Vollkornbrot („Über Nacht“, 1×) · Zeile 9 (aus Arbeitsgang 090) · pdf/[sheet].astro aus br-02-vollkornbrot.md | mindestens 2 h auskühlen lassen | Entwurf |
| BR-02 Vollkornbrot („Über Nacht“, 1×) · Tipp · pdf/[sheet].astro aus br-02-vollkornbrot.md | TODO(valentin): ein kurzer Tipp | TODO(valentin) |
| BR-02 Vollkornbrot („Über Nacht“, 1×) · Unterschrift · pdf/[sheet].astro aus br-02-vollkornbrot.md | – Valentin, 12/26 | fertig |
| BR-03 Roggenmischbrot („Über Nacht“, 1×) · Code / Titel · pdf/[sheet].astro aus br-03-roggenmischbrot.md | BR-03 / Roggenmischbrot | fertig |
| BR-03 Roggenmischbrot („Über Nacht“, 1×) · Stückliste · Zeile 01 (Zutat / Menge) · pdf/[sheet].astro aus br-03-roggenmischbrot.md | Weizenmehl T65 / 230 g | Entwurf |
| BR-03 Roggenmischbrot („Über Nacht“, 1×) · Stückliste · Zeile 02 (Zutat / Menge) · pdf/[sheet].astro aus br-03-roggenmischbrot.md | Weizenmehl T55 / 230 g | Entwurf |
| BR-03 Roggenmischbrot („Über Nacht“, 1×) · Stückliste · Zeile 03 (Zutat / Menge) · pdf/[sheet].astro aus br-03-roggenmischbrot.md | Roggenvollkornmehl / 115 g | Entwurf |
| BR-03 Roggenmischbrot („Über Nacht“, 1×) · Stückliste · Zeile 04 (Zutat / Menge) · pdf/[sheet].astro aus br-03-roggenmischbrot.md | Wasser / 390 g | Entwurf |
| BR-03 Roggenmischbrot („Über Nacht“, 1×) · Stückliste · Zeile 05 (Zutat / Menge) · pdf/[sheet].astro aus br-03-roggenmischbrot.md | Starter / 120 g | Entwurf |
| BR-03 Roggenmischbrot („Über Nacht“, 1×) · Stückliste · Zeile 06 (Zutat / Menge) · pdf/[sheet].astro aus br-03-roggenmischbrot.md | Salz / 11 g | Entwurf |
| BR-03 Roggenmischbrot („Über Nacht“, 1×) · Zeile unter der Stückliste · pdf/[sheet].astro aus br-03-roggenmischbrot.md | 1 laib · gärkorb oval 30 cm / über nacht · ca. 24 h | Entwurf |
| BR-03 Roggenmischbrot („Über Nacht“, 1×) · Tageszeit ab Zeile 1 · pdf/[sheet].astro aus br-03-roggenmischbrot.md | vorabend | Entwurf |
| BR-03 Roggenmischbrot („Über Nacht“, 1×) · Zeile 1 (aus Arbeitsgang 010) · pdf/[sheet].astro aus br-03-roggenmischbrot.md | starter aus dem kühlschrank nehmen + füttern · 5 min | Entwurf |
| BR-03 Roggenmischbrot („Über Nacht“, 1×) · Tageszeit ab Zeile 2 · pdf/[sheet].astro aus br-03-roggenmischbrot.md | morgens | Entwurf |
| BR-03 Roggenmischbrot („Über Nacht“, 1×) · Zeile 2 (aus Arbeitsgang 020) · pdf/[sheet].astro aus br-03-roggenmischbrot.md | starter füttern, etwas mehr ansetzen, warten bis verdoppelt · 3–4 h | Entwurf |
| BR-03 Roggenmischbrot („Über Nacht“, 1×) · Zeile 3 (aus Arbeitsgang 030) · pdf/[sheet].astro aus br-03-roggenmischbrot.md | mehl + wasser mischen (autolyse) · 45 min | Entwurf |
| BR-03 Roggenmischbrot („Über Nacht“, 1×) · Tageszeit ab Zeile 4 · pdf/[sheet].astro aus br-03-roggenmischbrot.md | mittags | Entwurf |
| BR-03 Roggenmischbrot („Über Nacht“, 1×) · Zeile 4 (aus Arbeitsgang 040) · pdf/[sheet].astro aus br-03-roggenmischbrot.md | starter + salz einarbeiten · 10 min | Entwurf |
| BR-03 Roggenmischbrot („Über Nacht“, 1×) · Zeile 5 (aus Arbeitsgang 050) · pdf/[sheet].astro aus br-03-roggenmischbrot.md | stockgare, 3–4× dehnen + falten, 0,5–1 h kürzer als beim weizenbrot · 3–5,5 h | Entwurf |
| BR-03 Roggenmischbrot („Über Nacht“, 1×) · Tageszeit ab Zeile 6 · pdf/[sheet].astro aus br-03-roggenmischbrot.md | nachmittags | Entwurf |
| BR-03 Roggenmischbrot („Über Nacht“, 1×) · Zeile 6 (aus Arbeitsgang 060) · pdf/[sheet].astro aus br-03-roggenmischbrot.md | vorformen, 20 min ruhen, straff formen, in den gärkorb · 40 min | Entwurf |
| BR-03 Roggenmischbrot („Über Nacht“, 1×) · Tageszeit ab Zeile 7 · pdf/[sheet].astro aus br-03-roggenmischbrot.md | abends | Entwurf |
| BR-03 Roggenmischbrot („Über Nacht“, 1×) · Zeile 7 (aus Arbeitsgang 070) · pdf/[sheet].astro aus br-03-roggenmischbrot.md | abgedeckt in den kühlschrank · 10–14 h | Entwurf |
| BR-03 Roggenmischbrot („Über Nacht“, 1×) · Tageszeit ab Zeile 8 · pdf/[sheet].astro aus br-03-roggenmischbrot.md | tag 2 | Entwurf |
| BR-03 Roggenmischbrot („Über Nacht“, 1×) · Zeile 8 (aus Arbeitsgang 080) · pdf/[sheet].astro aus br-03-roggenmischbrot.md | topf 50 min bei 250 °C vorheizen · einschneiden · 20 min mit deckel 250 °C · 20–25 min ohne deckel 220 °C | Entwurf |
| BR-03 Roggenmischbrot („Über Nacht“, 1×) · Zeile 9 (aus Arbeitsgang 090) · pdf/[sheet].astro aus br-03-roggenmischbrot.md | mindestens 2 h auskühlen lassen | Entwurf |
| BR-03 Roggenmischbrot („Über Nacht“, 1×) · Tipp · pdf/[sheet].astro aus br-03-roggenmischbrot.md | TODO(valentin): ein kurzer Tipp | TODO(valentin) |
| BR-03 Roggenmischbrot („Über Nacht“, 1×) · Unterschrift · pdf/[sheet].astro aus br-03-roggenmischbrot.md | – Valentin, 12/26 | fertig |
| BR-04 Saatenbrot („Über Nacht“, 1×) · Code / Titel · pdf/[sheet].astro aus br-04-saatenbrot.md | BR-04 / Saatenbrot | fertig |
| BR-04 Saatenbrot („Über Nacht“, 1×) · Stückliste · Zeile 01 (Zutat / Menge) · pdf/[sheet].astro aus br-04-saatenbrot.md | Weizenmehl T65 / 350 g | Entwurf |
| BR-04 Saatenbrot („Über Nacht“, 1×) · Stückliste · Zeile 02 (Zutat / Menge) · pdf/[sheet].astro aus br-04-saatenbrot.md | Weizenmehl T55 / 225 g | Entwurf |
| BR-04 Saatenbrot („Über Nacht“, 1×) · Stückliste · Zeile 03 (Zutat / Menge) · pdf/[sheet].astro aus br-04-saatenbrot.md | Wasser / 365 g | Entwurf |
| BR-04 Saatenbrot („Über Nacht“, 1×) · Stückliste · Zeile 04 (Zutat / Menge) · pdf/[sheet].astro aus br-04-saatenbrot.md | Starter / 120 g | Entwurf |
| BR-04 Saatenbrot („Über Nacht“, 1×) · Stückliste · Zeile 05 (Zutat / Menge) · pdf/[sheet].astro aus br-04-saatenbrot.md | Salz / 11 g | Entwurf |
| BR-04 Saatenbrot („Über Nacht“, 1×) · Stückliste · Zeile 06 (Zutat / Menge) · pdf/[sheet].astro aus br-04-saatenbrot.md | Leinsamen (Quellstück) / 30 g | Entwurf |
| BR-04 Saatenbrot („Über Nacht“, 1×) · Stückliste · Zeile 07 (Zutat / Menge) · pdf/[sheet].astro aus br-04-saatenbrot.md | Wasser, heiß (Quellstück) / 60 g | Entwurf |
| BR-04 Saatenbrot („Über Nacht“, 1×) · Stückliste · Zeile 08 (Zutat / Menge) · pdf/[sheet].astro aus br-04-saatenbrot.md | Hanfsamen / 20 g | Entwurf |
| BR-04 Saatenbrot („Über Nacht“, 1×) · Zeile unter der Stückliste · pdf/[sheet].astro aus br-04-saatenbrot.md | 1 laib · gärkorb oval 30 cm / über nacht · ca. 24 h | Entwurf |
| BR-04 Saatenbrot („Über Nacht“, 1×) · Tageszeit ab Zeile 1 · pdf/[sheet].astro aus br-04-saatenbrot.md | vorabend | Entwurf |
| BR-04 Saatenbrot („Über Nacht“, 1×) · Zeile 1 (aus Arbeitsgang 010) · pdf/[sheet].astro aus br-04-saatenbrot.md | starter aus dem kühlschrank nehmen + füttern · 5 min | Entwurf |
| BR-04 Saatenbrot („Über Nacht“, 1×) · Zeile 2 (aus Arbeitsgang 020) · pdf/[sheet].astro aus br-04-saatenbrot.md | quellstück: 30 g leinsamen mit 60 g heißem wasser übergießen, mind. 1 h quellen, besser über nacht oder bis abgekühlt · 5 min | Entwurf |
| BR-04 Saatenbrot („Über Nacht“, 1×) · Tageszeit ab Zeile 3 · pdf/[sheet].astro aus br-04-saatenbrot.md | morgens | Entwurf |
| BR-04 Saatenbrot („Über Nacht“, 1×) · Zeile 3 (aus Arbeitsgang 030) · pdf/[sheet].astro aus br-04-saatenbrot.md | starter füttern, etwas mehr ansetzen, warten bis verdoppelt · 3–4 h | Entwurf |
| BR-04 Saatenbrot („Über Nacht“, 1×) · Zeile 4 (aus Arbeitsgang 040) · pdf/[sheet].astro aus br-04-saatenbrot.md | mehl + wasser mischen (autolyse) · 45 min | Entwurf |
| BR-04 Saatenbrot („Über Nacht“, 1×) · Tageszeit ab Zeile 5 · pdf/[sheet].astro aus br-04-saatenbrot.md | mittags | Entwurf |
| BR-04 Saatenbrot („Über Nacht“, 1×) · Zeile 5 (aus Arbeitsgang 050) · pdf/[sheet].astro aus br-04-saatenbrot.md | starter, salz, 20 g hanfsamen + quellstück einarbeiten · 10 min | Entwurf |
| BR-04 Saatenbrot („Über Nacht“, 1×) · Zeile 6 (aus Arbeitsgang 060) · pdf/[sheet].astro aus br-04-saatenbrot.md | stockgare, 3–4× dehnen + falten, bis +30–40 % volumen · 4–6 h | Entwurf |
| BR-04 Saatenbrot („Über Nacht“, 1×) · Tageszeit ab Zeile 7 · pdf/[sheet].astro aus br-04-saatenbrot.md | nachmittags | Entwurf |
| BR-04 Saatenbrot („Über Nacht“, 1×) · Zeile 7 (aus Arbeitsgang 070) · pdf/[sheet].astro aus br-04-saatenbrot.md | vorformen, 20 min ruhen, straff formen, in den gärkorb · 40 min | Entwurf |
| BR-04 Saatenbrot („Über Nacht“, 1×) · Tageszeit ab Zeile 8 · pdf/[sheet].astro aus br-04-saatenbrot.md | abends | Entwurf |
| BR-04 Saatenbrot („Über Nacht“, 1×) · Zeile 8 (aus Arbeitsgang 080) · pdf/[sheet].astro aus br-04-saatenbrot.md | abgedeckt in den kühlschrank · 10–14 h | Entwurf |
| BR-04 Saatenbrot („Über Nacht“, 1×) · Tageszeit ab Zeile 9 · pdf/[sheet].astro aus br-04-saatenbrot.md | tag 2 | Entwurf |
| BR-04 Saatenbrot („Über Nacht“, 1×) · Zeile 9 (aus Arbeitsgang 090) · pdf/[sheet].astro aus br-04-saatenbrot.md | topf 50 min bei 250 °C vorheizen · einschneiden · 20 min mit deckel 250 °C · 25–30 min ohne deckel 220 °C | Entwurf |
| BR-04 Saatenbrot („Über Nacht“, 1×) · Zeile 10 (aus Arbeitsgang 100) · pdf/[sheet].astro aus br-04-saatenbrot.md | mindestens 2 h auskühlen lassen | Entwurf |
| BR-04 Saatenbrot („Über Nacht“, 1×) · Tipp · pdf/[sheet].astro aus br-04-saatenbrot.md | TODO(valentin): ein kurzer Tipp | TODO(valentin) |
| BR-04 Saatenbrot („Über Nacht“, 1×) · Unterschrift · pdf/[sheet].astro aus br-04-saatenbrot.md | – Valentin, 12/26 | fertig |
| BR-05 Sauerteig-Toast („An einem Tag“, 1×) · Code / Titel · pdf/[sheet].astro aus br-05-sauerteig-toast.md | BR-05 / Sauerteig-Toast | fertig |
| BR-05 Sauerteig-Toast („An einem Tag“, 1×) · Stückliste · Zeile 01 (Zutat / Menge) · pdf/[sheet].astro aus br-05-sauerteig-toast.md | Weizenmehl T55 / 440 g | Entwurf |
| BR-05 Sauerteig-Toast („An einem Tag“, 1×) · Stückliste · Zeile 02 (Zutat / Menge) · pdf/[sheet].astro aus br-05-sauerteig-toast.md | Starter / 120 g | Entwurf |
| BR-05 Sauerteig-Toast („An einem Tag“, 1×) · Stückliste · Zeile 03 (Zutat / Menge) · pdf/[sheet].astro aus br-05-sauerteig-toast.md | Haferdrink / 250 g | Entwurf |
| BR-05 Sauerteig-Toast („An einem Tag“, 1×) · Stückliste · Zeile 04 (Zutat / Menge) · pdf/[sheet].astro aus br-05-sauerteig-toast.md | Butter / 50 g | Entwurf |
| BR-05 Sauerteig-Toast („An einem Tag“, 1×) · Stückliste · Zeile 05 (Zutat / Menge) · pdf/[sheet].astro aus br-05-sauerteig-toast.md | Zucker / 15 g | Entwurf |
| BR-05 Sauerteig-Toast („An einem Tag“, 1×) · Stückliste · Zeile 06 (Zutat / Menge) · pdf/[sheet].astro aus br-05-sauerteig-toast.md | Salz / 9 g | Entwurf |
| BR-05 Sauerteig-Toast („An einem Tag“, 1×) · Zeile unter der Stückliste · pdf/[sheet].astro aus br-05-sauerteig-toast.md | 1 toastbrot · kastenform mit deckel, TODO(valentin): größe / an einem tag · ca. 12 h | TODO(valentin) |
| BR-05 Sauerteig-Toast („An einem Tag“, 1×) · Tageszeit ab Zeile 1 · pdf/[sheet].astro aus br-05-sauerteig-toast.md | morgens | Entwurf |
| BR-05 Sauerteig-Toast („An einem Tag“, 1×) · Zeile 1 (aus Arbeitsgang 010) · pdf/[sheet].astro aus br-05-sauerteig-toast.md | starter füttern, etwas mehr ansetzen, warten bis verdoppelt · 3–4 h | Entwurf |
| BR-05 Sauerteig-Toast („An einem Tag“, 1×) · Zeile 2 (aus Arbeitsgang 020) · pdf/[sheet].astro aus br-05-sauerteig-toast.md | mehl, haferdrink, zucker + starter mischen, salz rein, kräftig kneten bis zum fenstertest, am ende butter rein | Entwurf |
| BR-05 Sauerteig-Toast („An einem Tag“, 1×) · Tageszeit ab Zeile 3 · pdf/[sheet].astro aus br-05-sauerteig-toast.md | mittags | Entwurf |
| BR-05 Sauerteig-Toast („An einem Tag“, 1×) · Zeile 3 (aus Arbeitsgang 030) · pdf/[sheet].astro aus br-05-sauerteig-toast.md | stockgare bei raumtemperatur bis +50 % volumen · 4–6 h | Entwurf |
| BR-05 Sauerteig-Toast („An einem Tag“, 1×) · Tageszeit ab Zeile 4 · pdf/[sheet].astro aus br-05-sauerteig-toast.md | nachmittags | Entwurf |
| BR-05 Sauerteig-Toast („An einem Tag“, 1×) · Zeile 4 (aus Arbeitsgang 040) · pdf/[sheet].astro aus br-05-sauerteig-toast.md | teig in 3 gleich schwere stücke teilen, luft rausdrücken, eng aufrollen, in die kastenform · 40 min | Entwurf |
| BR-05 Sauerteig-Toast („An einem Tag“, 1×) · Tageszeit ab Zeile 5 · pdf/[sheet].astro aus br-05-sauerteig-toast.md | abends | Entwurf |
| BR-05 Sauerteig-Toast („An einem Tag“, 1×) · Zeile 5 (aus Arbeitsgang 050) · pdf/[sheet].astro aus br-05-sauerteig-toast.md | stückgare in der form, deckel drauf bei 1,5–2 cm unter formrand · 1–1,5 h | Entwurf |
| BR-05 Sauerteig-Toast („An einem Tag“, 1×) · Zeile 6 (aus Arbeitsgang 060) · pdf/[sheet].astro aus br-05-sauerteig-toast.md | ofen vorheizen (während der stückgare). TODO(valentin): Temperatur · 30 min | TODO(valentin) |
| BR-05 Sauerteig-Toast („An einem Tag“, 1×) · Zeile 7 (aus Arbeitsgang 070) · pdf/[sheet].astro aus br-05-sauerteig-toast.md | mit deckel backen. TODO(valentin): Temperatur und Zeit | TODO(valentin) |
| BR-05 Sauerteig-Toast („An einem Tag“, 1×) · Zeile 8 (aus Arbeitsgang 080) · pdf/[sheet].astro aus br-05-sauerteig-toast.md | mindestens 2 h auskühlen lassen | Entwurf |
| BR-05 Sauerteig-Toast („An einem Tag“, 1×) · Tipp · pdf/[sheet].astro aus br-05-sauerteig-toast.md | TODO(valentin): ein kurzer Tipp | TODO(valentin) |
| BR-05 Sauerteig-Toast („An einem Tag“, 1×) · Unterschrift · pdf/[sheet].astro aus br-05-sauerteig-toast.md | – Valentin, 12/26 | fertig |
| BR-06 Focaccia („Über Nacht“, 1×) · Code / Titel · pdf/[sheet].astro aus br-06-focaccia.md | BR-06 / Focaccia | fertig |
| BR-06 Focaccia („Über Nacht“, 1×) · Stückliste · Zeile 01 (Zutat / Menge) · pdf/[sheet].astro aus br-06-focaccia.md | Weizenmehl, stark, mind. 13 % Eiweiß (TODO(valentin): Menge) / 0 g | TODO(valentin) |
| BR-06 Focaccia („Über Nacht“, 1×) · Stückliste · Zeile 02 (Zutat / Menge) · pdf/[sheet].astro aus br-06-focaccia.md | Wasser, 75–85 % vom Mehl (TODO(valentin): Menge) / 0 g | TODO(valentin) |
| BR-06 Focaccia („Über Nacht“, 1×) · Stückliste · Zeile 03 (Zutat / Menge) · pdf/[sheet].astro aus br-06-focaccia.md | Starter (TODO(valentin): Menge) / 0 g | TODO(valentin) |
| BR-06 Focaccia („Über Nacht“, 1×) · Stückliste · Zeile 04 (Zutat / Menge) · pdf/[sheet].astro aus br-06-focaccia.md | Salz (TODO(valentin): Menge) / 0 g | TODO(valentin) |
| BR-06 Focaccia („Über Nacht“, 1×) · Zeile unter der Stückliste · pdf/[sheet].astro aus br-06-focaccia.md | 1 laib · backform / über nacht · ca. 24 h | Entwurf |
| BR-06 Focaccia („Über Nacht“, 1×) · Tageszeit ab Zeile 1 · pdf/[sheet].astro aus br-06-focaccia.md | vorabend | Entwurf |
| BR-06 Focaccia („Über Nacht“, 1×) · Zeile 1 (aus Arbeitsgang 010) · pdf/[sheet].astro aus br-06-focaccia.md | starter aus dem kühlschrank nehmen + füttern · 5 min | Entwurf |
| BR-06 Focaccia („Über Nacht“, 1×) · Tageszeit ab Zeile 2 · pdf/[sheet].astro aus br-06-focaccia.md | morgens | Entwurf |
| BR-06 Focaccia („Über Nacht“, 1×) · Zeile 2 (aus Arbeitsgang 020) · pdf/[sheet].astro aus br-06-focaccia.md | starter füttern, etwas mehr ansetzen, warten bis verdoppelt · 3–4 h | Entwurf |
| BR-06 Focaccia („Über Nacht“, 1×) · Zeile 3 (aus Arbeitsgang 030) · pdf/[sheet].astro aus br-06-focaccia.md | mehl + wasser mischen (autolyse) · 45 min | Entwurf |
| BR-06 Focaccia („Über Nacht“, 1×) · Tageszeit ab Zeile 4 · pdf/[sheet].astro aus br-06-focaccia.md | mittags | Entwurf |
| BR-06 Focaccia („Über Nacht“, 1×) · Zeile 4 (aus Arbeitsgang 040) · pdf/[sheet].astro aus br-06-focaccia.md | starter + salz einarbeiten · 10 min | Entwurf |
| BR-06 Focaccia („Über Nacht“, 1×) · Zeile 5 (aus Arbeitsgang 050) · pdf/[sheet].astro aus br-06-focaccia.md | stockgare, 3–4× dehnen + falten, bis +50 % volumen · 4–6 h | Entwurf |
| BR-06 Focaccia („Über Nacht“, 1×) · Tageszeit ab Zeile 6 · pdf/[sheet].astro aus br-06-focaccia.md | nachmittags | Entwurf |
| BR-06 Focaccia („Über Nacht“, 1×) · Zeile 6 (aus Arbeitsgang 060) · pdf/[sheet].astro aus br-06-focaccia.md | in die form geben, bis in die ecken dehnen · 40 min | Entwurf |
| BR-06 Focaccia („Über Nacht“, 1×) · Tageszeit ab Zeile 7 · pdf/[sheet].astro aus br-06-focaccia.md | abends | Entwurf |
| BR-06 Focaccia („Über Nacht“, 1×) · Zeile 7 (aus Arbeitsgang 070) · pdf/[sheet].astro aus br-06-focaccia.md | abgedeckt in den kühlschrank · 10–14 h | Entwurf |
| BR-06 Focaccia („Über Nacht“, 1×) · Tageszeit ab Zeile 8 · pdf/[sheet].astro aus br-06-focaccia.md | tag 2 | Entwurf |
| BR-06 Focaccia („Über Nacht“, 1×) · Zeile 8 (aus Arbeitsgang 080) · pdf/[sheet].astro aus br-06-focaccia.md | ofen vorheizen + backen. TODO(valentin): Temperatur und Zeit | TODO(valentin) |
| BR-06 Focaccia („Über Nacht“, 1×) · Zeile 9 (aus Arbeitsgang 090) · pdf/[sheet].astro aus br-06-focaccia.md | mindestens 2 h auskühlen lassen | Entwurf |
| BR-06 Focaccia („Über Nacht“, 1×) · Tipp · pdf/[sheet].astro aus br-06-focaccia.md | TODO(valentin): ein kurzer Tipp | TODO(valentin) |
| BR-06 Focaccia („Über Nacht“, 1×) · Unterschrift · pdf/[sheet].astro aus br-06-focaccia.md | – Valentin, 12/26 | fertig |
| BR-07 Ciabatta („Über Nacht“, 1×) · Code / Titel · pdf/[sheet].astro aus br-07-ciabatta.md | BR-07 / Ciabatta | fertig |
| BR-07 Ciabatta („Über Nacht“, 1×) · Stückliste · Zeile 01 (Zutat / Menge) · pdf/[sheet].astro aus br-07-ciabatta.md | Weizenmehl (TODO(valentin): Sorte und Menge) / 0 g | TODO(valentin) |
| BR-07 Ciabatta („Über Nacht“, 1×) · Stückliste · Zeile 02 (Zutat / Menge) · pdf/[sheet].astro aus br-07-ciabatta.md | Wasser (TODO(valentin): Menge) / 0 g | TODO(valentin) |
| BR-07 Ciabatta („Über Nacht“, 1×) · Stückliste · Zeile 03 (Zutat / Menge) · pdf/[sheet].astro aus br-07-ciabatta.md | Starter (TODO(valentin): Menge) / 0 g | TODO(valentin) |
| BR-07 Ciabatta („Über Nacht“, 1×) · Stückliste · Zeile 04 (Zutat / Menge) · pdf/[sheet].astro aus br-07-ciabatta.md | Salz (TODO(valentin): Menge) / 0 g | TODO(valentin) |
| BR-07 Ciabatta („Über Nacht“, 1×) · Zeile unter der Stückliste · pdf/[sheet].astro aus br-07-ciabatta.md | 1 laib · leinentuch / über nacht · ca. 24 h | Entwurf |
| BR-07 Ciabatta („Über Nacht“, 1×) · Tageszeit ab Zeile 1 · pdf/[sheet].astro aus br-07-ciabatta.md | vorabend | Entwurf |
| BR-07 Ciabatta („Über Nacht“, 1×) · Zeile 1 (aus Arbeitsgang 010) · pdf/[sheet].astro aus br-07-ciabatta.md | starter aus dem kühlschrank nehmen + füttern · 5 min | Entwurf |
| BR-07 Ciabatta („Über Nacht“, 1×) · Tageszeit ab Zeile 2 · pdf/[sheet].astro aus br-07-ciabatta.md | morgens | Entwurf |
| BR-07 Ciabatta („Über Nacht“, 1×) · Zeile 2 (aus Arbeitsgang 020) · pdf/[sheet].astro aus br-07-ciabatta.md | starter füttern, etwas mehr ansetzen, warten bis verdoppelt · 3–4 h | Entwurf |
| BR-07 Ciabatta („Über Nacht“, 1×) · Zeile 3 (aus Arbeitsgang 030) · pdf/[sheet].astro aus br-07-ciabatta.md | mehl + wasser mischen (autolyse) · 45 min | Entwurf |
| BR-07 Ciabatta („Über Nacht“, 1×) · Tageszeit ab Zeile 4 · pdf/[sheet].astro aus br-07-ciabatta.md | mittags | Entwurf |
| BR-07 Ciabatta („Über Nacht“, 1×) · Zeile 4 (aus Arbeitsgang 040) · pdf/[sheet].astro aus br-07-ciabatta.md | starter + salz einarbeiten · 10 min | Entwurf |
| BR-07 Ciabatta („Über Nacht“, 1×) · Zeile 5 (aus Arbeitsgang 050) · pdf/[sheet].astro aus br-07-ciabatta.md | stockgare, 3–4× dehnen + falten, bis +50 % volumen · 4–6 h | Entwurf |
| BR-07 Ciabatta („Über Nacht“, 1×) · Tageszeit ab Zeile 6 · pdf/[sheet].astro aus br-07-ciabatta.md | nachmittags | Entwurf |
| BR-07 Ciabatta („Über Nacht“, 1×) · Zeile 6 (aus Arbeitsgang 060) · pdf/[sheet].astro aus br-07-ciabatta.md | teig vorsichtig zu rechtecken formen, nicht straff · 40 min | Entwurf |
| BR-07 Ciabatta („Über Nacht“, 1×) · Tageszeit ab Zeile 7 · pdf/[sheet].astro aus br-07-ciabatta.md | abends | Entwurf |
| BR-07 Ciabatta („Über Nacht“, 1×) · Zeile 7 (aus Arbeitsgang 070) · pdf/[sheet].astro aus br-07-ciabatta.md | abgedeckt in den kühlschrank · 10–14 h | Entwurf |
| BR-07 Ciabatta („Über Nacht“, 1×) · Tageszeit ab Zeile 8 · pdf/[sheet].astro aus br-07-ciabatta.md | tag 2 | Entwurf |
| BR-07 Ciabatta („Über Nacht“, 1×) · Zeile 8 (aus Arbeitsgang 080) · pdf/[sheet].astro aus br-07-ciabatta.md | ofen vorheizen + backen. TODO(valentin): Temperatur und Zeit | TODO(valentin) |
| BR-07 Ciabatta („Über Nacht“, 1×) · Zeile 9 (aus Arbeitsgang 090) · pdf/[sheet].astro aus br-07-ciabatta.md | mindestens 2 h auskühlen lassen | Entwurf |
| BR-07 Ciabatta („Über Nacht“, 1×) · Tipp · pdf/[sheet].astro aus br-07-ciabatta.md | TODO(valentin): ein kurzer Tipp | TODO(valentin) |
| BR-07 Ciabatta („Über Nacht“, 1×) · Unterschrift · pdf/[sheet].astro aus br-07-ciabatta.md | – Valentin, 12/26 | fertig |
| BR-08 Baguette („Über Nacht“, 1×) · Code / Titel · pdf/[sheet].astro aus br-08-baguette.md | BR-08 / Baguette | fertig |
| BR-08 Baguette („Über Nacht“, 1×) · Stückliste · Zeile 01 (Zutat / Menge) · pdf/[sheet].astro aus br-08-baguette.md | Weizenmehl (TODO(valentin): Sorte und Menge) / 0 g | TODO(valentin) |
| BR-08 Baguette („Über Nacht“, 1×) · Stückliste · Zeile 02 (Zutat / Menge) · pdf/[sheet].astro aus br-08-baguette.md | Wasser (TODO(valentin): Menge) / 0 g | TODO(valentin) |
| BR-08 Baguette („Über Nacht“, 1×) · Stückliste · Zeile 03 (Zutat / Menge) · pdf/[sheet].astro aus br-08-baguette.md | Starter (TODO(valentin): Menge) / 0 g | TODO(valentin) |
| BR-08 Baguette („Über Nacht“, 1×) · Stückliste · Zeile 04 (Zutat / Menge) · pdf/[sheet].astro aus br-08-baguette.md | Salz (TODO(valentin): Menge) / 0 g | TODO(valentin) |
| BR-08 Baguette („Über Nacht“, 1×) · Zeile unter der Stückliste · pdf/[sheet].astro aus br-08-baguette.md | 1 laib · leinentuch / über nacht · ca. 24 h | Entwurf |
| BR-08 Baguette („Über Nacht“, 1×) · Tageszeit ab Zeile 1 · pdf/[sheet].astro aus br-08-baguette.md | vorabend | Entwurf |
| BR-08 Baguette („Über Nacht“, 1×) · Zeile 1 (aus Arbeitsgang 010) · pdf/[sheet].astro aus br-08-baguette.md | starter aus dem kühlschrank nehmen + füttern · 5 min | Entwurf |
| BR-08 Baguette („Über Nacht“, 1×) · Tageszeit ab Zeile 2 · pdf/[sheet].astro aus br-08-baguette.md | morgens | Entwurf |
| BR-08 Baguette („Über Nacht“, 1×) · Zeile 2 (aus Arbeitsgang 020) · pdf/[sheet].astro aus br-08-baguette.md | starter füttern, etwas mehr ansetzen, warten bis verdoppelt · 3–4 h | Entwurf |
| BR-08 Baguette („Über Nacht“, 1×) · Zeile 3 (aus Arbeitsgang 030) · pdf/[sheet].astro aus br-08-baguette.md | mehl + wasser mischen (autolyse) · 45 min | Entwurf |
| BR-08 Baguette („Über Nacht“, 1×) · Tageszeit ab Zeile 4 · pdf/[sheet].astro aus br-08-baguette.md | mittags | Entwurf |
| BR-08 Baguette („Über Nacht“, 1×) · Zeile 4 (aus Arbeitsgang 040) · pdf/[sheet].astro aus br-08-baguette.md | starter + salz einarbeiten · 10 min | Entwurf |
| BR-08 Baguette („Über Nacht“, 1×) · Zeile 5 (aus Arbeitsgang 050) · pdf/[sheet].astro aus br-08-baguette.md | stockgare, 3–4× dehnen + falten, bis +50 % volumen · 4–6 h | Entwurf |
| BR-08 Baguette („Über Nacht“, 1×) · Tageszeit ab Zeile 6 · pdf/[sheet].astro aus br-08-baguette.md | nachmittags | Entwurf |
| BR-08 Baguette („Über Nacht“, 1×) · Zeile 6 (aus Arbeitsgang 060) · pdf/[sheet].astro aus br-08-baguette.md | teiglinge länglich formen. TODO(valentin): Formskizze · 40 min | TODO(valentin) |
| BR-08 Baguette („Über Nacht“, 1×) · Tageszeit ab Zeile 7 · pdf/[sheet].astro aus br-08-baguette.md | abends | Entwurf |
| BR-08 Baguette („Über Nacht“, 1×) · Zeile 7 (aus Arbeitsgang 070) · pdf/[sheet].astro aus br-08-baguette.md | abgedeckt in den kühlschrank · 10–14 h | Entwurf |
| BR-08 Baguette („Über Nacht“, 1×) · Tageszeit ab Zeile 8 · pdf/[sheet].astro aus br-08-baguette.md | tag 2 | Entwurf |
| BR-08 Baguette („Über Nacht“, 1×) · Zeile 8 (aus Arbeitsgang 080) · pdf/[sheet].astro aus br-08-baguette.md | ofen vorheizen + backen. TODO(valentin): Temperatur und Zeit | TODO(valentin) |
| BR-08 Baguette („Über Nacht“, 1×) · Zeile 9 (aus Arbeitsgang 090) · pdf/[sheet].astro aus br-08-baguette.md | mindestens 2 h auskühlen lassen | Entwurf |
| BR-08 Baguette („Über Nacht“, 1×) · Tipp · pdf/[sheet].astro aus br-08-baguette.md | TODO(valentin): ein kurzer Tipp | TODO(valentin) |
| BR-08 Baguette („Über Nacht“, 1×) · Unterschrift · pdf/[sheet].astro aus br-08-baguette.md | – Valentin, 12/26 | fertig |

## 404

Seite für Adressen, die es nicht gibt.

6 Texte: 6 fertig, 0 Entwurf, 0 TODO(valentin).

| Ort/Feld | Aktueller Text | Status |
| --- | --- | --- |
| Browser-Tab · 404.astro | Seite nicht gefunden · pH4 | fertig |
| Beschreibung · 404.astro | Diese Seite gibt es nicht. | fertig |
| Große Zahl · 404.astro | 404 | fertig |
| Überschrift · site.ts › SITE_NOTES.notFound.title | Diese Seite ist nicht aufgegangen. | fertig (bestätigen) |
| Text · site.ts › SITE_NOTES.notFound.lead | Passiert mir auch manchmal. Alle Rezepte, die funktionieren, findest du auf der Startseite. | fertig (bestätigen) |
| Knopf · site.ts › SITE_NOTES.notFound.button | Zu allen Rezepten | fertig (bestätigen) |

## Impressum

Seite /impressum/.

13 Texte: 7 fertig, 2 Entwurf, 4 TODO(valentin).

| Ort/Feld | Aktueller Text | Status |
| --- | --- | --- |
| Browser-Tab · impressum.astro | Impressum · pH4 | fertig |
| Beschreibung · impressum.astro | Impressum und Anbieterkennzeichnung von pH4. | Entwurf |
| Hero · Code · impressum.astro | § 5 DDG | fertig |
| Hero · Titel · impressum.astro | Impressum | fertig |
| Hero · Untertitel · impressum.astro | Angaben zum Anbieter dieser Seite. | Entwurf |
| Abschnitt „Anbieter“ · Überschrift · impressum.astro | Anbieter | fertig |
| Abschnitt „Anbieter“ · Text · impressum.astro | TODO(valentin): Vor- und Nachname sowie ladungsfähige Anschrift (Straße, PLZ, Ort). | TODO(valentin) |
| Abschnitt „Kontakt“ · Überschrift · impressum.astro | Kontakt | fertig |
| Abschnitt „Kontakt“ · Text · impressum.astro | TODO(valentin): E-Mail-Adresse und gegebenenfalls Telefonnummer. | TODO(valentin) |
| Abschnitt „Verantwortlich für den Inhalt“ · Überschrift · impressum.astro | Verantwortlich für den Inhalt | fertig |
| Abschnitt „Verantwortlich für den Inhalt“ · Text · impressum.astro | TODO(valentin): Name und Anschrift, falls abweichend vom Anbieter. | TODO(valentin) |
| Abschnitt „Haftung für Inhalte und Links“ · Überschrift · impressum.astro | Haftung für Inhalte und Links | fertig |
| Abschnitt „Haftung für Inhalte und Links“ · Text · impressum.astro | TODO(valentin): Haftungshinweis ergänzen oder streichen (rechtlich prüfen). | TODO(valentin) |

## Datenschutz

Seite /datenschutz/.

13 Texte: 7 fertig, 2 Entwurf, 4 TODO(valentin).

| Ort/Feld | Aktueller Text | Status |
| --- | --- | --- |
| Browser-Tab · datenschutz.astro | Datenschutz · pH4 | fertig |
| Beschreibung · datenschutz.astro | Datenschutzerklärung von pH4. | Entwurf |
| Hero · Code · datenschutz.astro | DSGVO | fertig |
| Hero · Titel · datenschutz.astro | Datenschutz | fertig |
| Hero · Untertitel · datenschutz.astro | Wie diese Seite mit Daten umgeht. | Entwurf |
| Abschnitt „Verantwortlicher“ · Überschrift · datenschutz.astro | Verantwortlicher | fertig |
| Abschnitt „Verantwortlicher“ · Text · datenschutz.astro | TODO(valentin): Name und Kontaktdaten wie im Impressum. | TODO(valentin) |
| Abschnitt „Hosting und Server-Logfiles“ · Überschrift · datenschutz.astro | Hosting und Server-Logfiles | fertig |
| Abschnitt „Hosting und Server-Logfiles“ · Text · datenschutz.astro | TODO(valentin): Angaben zum Hosting-Anbieter und zu dessen Logfiles ergänzen. | TODO(valentin) |
| Abschnitt „Cookies, Tracking und Schriften“ · Überschrift · datenschutz.astro | Cookies, Tracking und Schriften | fertig |
| Abschnitt „Cookies, Tracking und Schriften“ · Text · datenschutz.astro | TODO(valentin): Aussage zu Cookies und Tracking sowie zu lokal eingebundenen Schriften prüfen und formulieren. | TODO(valentin) |
| Abschnitt „Deine Rechte“ · Überschrift · datenschutz.astro | Deine Rechte | fertig |
| Abschnitt „Deine Rechte“ · Text · datenschutz.astro | TODO(valentin): Betroffenenrechte und Beschwerderecht bei der Aufsichtsbehörde ergänzen. | TODO(valentin) |
