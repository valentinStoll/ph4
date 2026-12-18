# Texte der Seite

Alle Texte, die auf pH4 zu sehen sind oder vorgelesen werden, nach Seiten sortiert. Zum Durchlesen und Umschreiben; geändert wird weiterhin in den Quelldateien. Die Datei steht jeweils im letzten Teil der Spalte „Ort/Feld“ (nach dem letzten „·“), bei Inhaltsdateien mit dem Feld dahinter (nach „›“).

Stand: 2026-12-18. Gesamt: **1533 Texte**, davon **352 fertig**, **1147 Entwurf**, **34 TODO(valentin)**.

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

71 Texte: 65 fertig, 2 Entwurf, 4 TODO(valentin).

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
| FAQ Mehle · Mühlen-Video, Platzhalter im Popup · OriginVideo.astro | video folgt | fertig |
| FAQ Mehle · Mühlen-Video, vorgelesen am Namen · OriginVideo.astro | (Video der Mühle) | fertig |
| Rezept · Link neben dem Mehl-Umschalter · RecipeToggles.astro | welches mehl ergibt welches brot? | fertig |
| Rezept-Foto · Hinweis bei Mehl-Varianten ohne eigenes Foto · rezepte/[slug].astro | foto folgt | fertig |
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

180 Texte: 67 fertig, 111 Entwurf, 2 TODO(valentin).

| Ort/Feld | Aktueller Text | Status |
| --- | --- | --- |
| Browser-Tab und Link-Vorschau · Titel · index.astro | pH4 | fertig |
| Suchmaschinen und Link-Vorschau · Beschreibung · site.ts › META_DESCRIPTIONS.home | Mein persönliches Sauerteig-Notizbuch. Wie ich backe, was ich gelernt habe und was dabei schiefgelaufen ist. | fertig |
| Link-Vorschau-Bild · Titel · site.ts › SITE_NOTES.ogDefault.title (auch für 404, Impressum, Datenschutz) | Sauerteig-Rezepte | fertig (bestätigen) |
| Link-Vorschau-Bild · Zeile · site.ts › SITE_NOTES.ogDefault.meta | stückliste · arbeitsplan · zeitplan | fertig (bestätigen) |
| Link-Vorschau-Bild · Wortmarke · og/[slug].astro | pH4 | fertig |
| Wortmarke oben · index.astro | pH4 | fertig |
| Einleitung · Bereich, vorgelesen · HomeIntro.astro | Einleitung | fertig |
| Wortmarke · Randnotiz mit Pfeil · site.ts › HOME_INTRO.wordmarkNote | pH4 steht für den pH-Wert von Sauerteig | fertig |
| Einleitung · Leitabsatz (groß) · site.ts › HOME_INTRO.lead | pH4 ist mein persönliches Notizbuch, in dem ich meine Rezepte sammle und sie jetzt auch mit dir teilen will. Hier zeige ich dir, wie ich Sauerteigbrote backe, was ich bisher gelernt habe, was bei mir schiefgelaufen ist und welches Equipment und Mehl ich selbst benutze. | fertig |
| Über pH4 · Text (Valentins zweiter Absatz) · site.ts › HOME_INTRO.about | Sobald man sich mit Sauerteig beschäftigt, wird man von allen Seiten mit Infos, Tipps und Rezepten erschlagen. So ging es mir auch, als ich letztes Jahr angefangen habe. Deshalb zeige ich euch hier die Rezepte, die ich selbst verwende, und was für mich funktioniert. Ganz ehrlich, ich halte mich auch nicht immer ans Rezept oder an den Zeitplan, und es klappt trotzdem. Es ist wirklich nicht so deep. Probier's einfach aus. | fertig |
| Starter · Satz unter „Erst der Starter“ · site.ts › HOME_INTRO.starterLead | Da sich hier alles um Sauerteig dreht, brauchen wir zuerst einen Starter. | fertig |
| Einleitung · Laib-Grafik, vorgelesen · OvenSpringLoaf.astro | Gestippelte Grafik meines Laibs, der im Ofen aufgeht | fertig |
| Einleitung · Randnotiz am Laib (zwei Zeilen) · site.ts › SITE_NOTES.loafNote | damit dein brot / genauso aufgeht | fertig |
| Einleitung · Maßlinie unter dem Laib · HomeIntro.astro | Länge × Breite | fertig |
| Starter · Bereich, vorgelesen · index.astro | Starter | fertig |
| Starter · Code · st-00-starter.md › code | ST-00 | fertig |
| Starter · Zeile neben dem Code (Desktop) · st-00-starter.md › feeding.ratio, feeding.schedule | 1:1:1 · am Tag vor dem Backen, sonst alle 5–7 Tage | Entwurf |
| Starter · Überschrift · index.astro | Erst der Starter | fertig |
| Starter · Glas, vorgelesen · StarterJar.astro | ASCII-Glas mit Starter, der aufgeht und wieder fällt. | fertig |
| Starter · Glas-Stufe 1 (Zeit / Text) · st-00-starter.md › jarStages[0] | 0 h / gefüttert | fertig |
| Starter · Glas-Stufe 2 (Zeit / Text) · st-00-starter.md › jarStages[1] | 3–6 h / verdoppelt, jetzt backen | fertig |
| Starter · Glas-Stufe 3 (Zeit / Text) · st-00-starter.md › jarStages[2] | danach / fällt wieder zusammen | fertig |
| Starter · Glas, Skala · StarterJar.astro | start / ×2 | fertig |
| Starter · Knopf (der einzige auf der Startseite) · index.astro | So füttere ich ihn | fertig |
| Rezepte · Überschrift · index.astro | Rezepte | fertig |
| Über pH4 · Überschrift · index.astro | Über pH4 | fertig |
| Rezepte · Zähler · index.astro | 8 brote | fertig |
| Rezepte · Zeile BR-01 (Code / Name / Plan / Dauer) · br-01-weizenbrot.md › code, title, plans[0].label, plans[0].duration | BR-01 / Weizenbrot / Über Nacht / ca. 24 h | Entwurf |
| Rezepte · Zeile BR-02 (Code / Name / Plan / Dauer) · br-02-vollkornbrot.md › code, title, plans[0].label, plans[0].duration | BR-02 / Vollkornbrot / Über Nacht / ca. 23 h | Entwurf |
| Rezepte · Zeile BR-03 (Code / Name / Plan / Dauer) · br-03-roggenmischbrot.md › code, title, plans[0].label, plans[0].duration | BR-03 / Roggenmischbrot / Über Nacht / ca. 23 h | Entwurf |
| Rezepte · Zeile BR-03 · Marke · DraftTag.astro | entwurf | fertig |
| Rezepte · Zeile BR-04 (Code / Name / Plan / Dauer) · br-04-saatenbrot.md › code, title, plans[0].label, plans[0].duration | BR-04 / Saatenbrot / Über Nacht / ca. 25 h | Entwurf |
| Rezepte · Zeile BR-04 · Marke · DraftTag.astro | entwurf | fertig |
| Rezepte · Zeile BR-05 (Code / Name / Plan / Dauer) · br-05-sauerteig-toast.md › code, title, plans[0].label, plans[0].duration | BR-05 / Sauerteig-Toast / An einem Tag / ca. 12 h | Entwurf |
| Rezepte · Zeile BR-06 (Code / Name / Plan / Dauer) · br-06-focaccia.md › code, title, plans[0].label, plans[0].duration | BR-06 / Focaccia / Über Nacht / ca. 24 h | Entwurf |
| Rezepte · Zeile BR-06 · Marke · DraftTag.astro | entwurf | fertig |
| Rezepte · Zeile BR-07 (Code / Name / Plan / Dauer) · br-07-ciabatta.md › code, title, plans[0].label, plans[0].duration | BR-07 / Ciabatta / Über Nacht / ca. 27 h | Entwurf |
| Rezepte · Zeile BR-07 · Marke · DraftTag.astro | entwurf | fertig |
| Rezepte · Zeile BR-08 (Code / Name / Plan / Dauer) · br-08-baguette.md › code, title, plans[0].label, plans[0].duration | BR-08 / Baguette / Über Nacht / ca. 26 h | Entwurf |
| Rezepte · Zeile BR-08 · Marke · DraftTag.astro | entwurf | fertig |
| Mehl-Übersicht · Überschrift · FlourOverview.astro | Welches Mehl ergibt welches Brot? | fertig |
| Mehl-Übersicht · Spaltenköpfe · FlourOverview.astro | variante / mehl / im vergleich zur basis | fertig |
| Mehl-Übersicht · BR-01 „Pain de Campagne“ (Geschmack, gekürzt aus rezept-varianten.md) · br-01-weizenbrot.md › variants[0].taste | basis | fertig |
| Mehl-Übersicht · BR-01 „Weißbrot“ (Geschmack, gekürzt aus rezept-varianten.md) · br-01-weizenbrot.md › variants[1].taste | Hellere, weniger malzige Kruste, milder im Geschmack. | Entwurf |
| Mehl-Übersicht · BR-01 „Landbrot“ (Geschmack, gekürzt aus rezept-varianten.md) · br-01-weizenbrot.md › variants[2].taste | Kräftig gebräunte Kruste, deutlich aromatischer, fast wie ein helles Landbrot. | Entwurf |
| Mehl-Übersicht · BR-02 „Dunkel · Weizen + Dinkel“ (Geschmack, gekürzt aus rezept-varianten.md) · br-02-vollkornbrot.md › variants[0].taste | basis | fertig |
| Mehl-Übersicht · BR-02 „Dunkel · Weizen“ (Geschmack, gekürzt aus rezept-varianten.md) · br-02-vollkornbrot.md › variants[1].taste | Krume ähnlich dunkel und kompakt, kräftig-weizig statt nussig. | Entwurf |
| Mehl-Übersicht · BR-02 „Hell · Weizen + Dinkel“ (Geschmack, gekürzt aus rezept-varianten.md) · br-02-vollkornbrot.md › variants[2].taste | Hellere Krume, weniger kräftige Kruste, die nussige Dinkelnote bleibt. | Entwurf |
| Mehl-Übersicht · BR-02 „Hell · Weizen“ (Geschmack, gekürzt aus rezept-varianten.md) · br-02-vollkornbrot.md › variants[3].taste | Hellere, lockerere Krume, milder und ohne die nussige Dinkelnote. | Entwurf |
| Mehl-Übersicht · BR-03 „Mischbrot“ (Geschmack, gekürzt aus rezept-varianten.md) · br-03-roggenmischbrot.md › variants[0].taste | Hellere Kruste, im Geschmack kaum zu unterscheiden. | Entwurf |
| Mehl-Übersicht · BR-03 „Bauernbrot“ (Geschmack, gekürzt aus rezept-varianten.md) · br-03-roggenmischbrot.md › variants[1].taste | Dunklere, dichtere Krume, deutlich herzhafter, wie ein klassisches Mischbrot vom Bäcker. | Entwurf |
| Mehl-Übersicht · BR-05 „Hell“ (Geschmack, gekürzt aus rezept-varianten.md) · br-05-sauerteig-toast.md › variants[0].taste | basis | fertig |
| Mehl-Übersicht · BR-05 „Dinkelvollkorn“ (Geschmack, gekürzt aus rezept-varianten.md) · br-05-sauerteig-toast.md › variants[1].taste | TODO(valentin): geschmack im Vergleich zu Hell | TODO(valentin) |
| Mehl-Übersicht · BR-05 „Weizenvollkorn“ (Geschmack, gekürzt aus rezept-varianten.md) · br-05-sauerteig-toast.md › variants[2].taste | TODO(valentin): geschmack im Vergleich zu Hell | TODO(valentin) |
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
| Was ich gelernt habe · Thema „Starter“ · Antwort Absatz 1 · general.md › entries[6].answer | Wenn du nicht die Möglichkeit hast, den Starter später zu füttern, kannst du ihn auch einfach in einem höheren Verhältnis wie 1:5:5 füttern. Dadurch hat er mehr Futter und braucht entsprechend länger, bis er an seinem Peak ankommt. Bei so einem Verhältnis würde ich je nach Temperatur grob von 10–16 h ausgehen. Im Sommer schneller, im Winter langsamer. | Entwurf |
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
| Was ich gelernt habe · Thema „Teig & Gare“ · Frage · Markierung · general.md › entries[14].tag | ging schief | fertig |
| Was ich gelernt habe · Thema „Teig & Gare“ · Frage · general.md › entries[14].question | Die Stockgare lief 12–16 Stunden. | Entwurf |
| Was ich gelernt habe · Thema „Teig & Gare“ · Antwort Absatz 1 · general.md › entries[14].answer | Bei Raumtemperatur reichen 4–6 h. Läuft sie viel länger, wird das Glutengerüst schwach und der Teig hält seine Form nicht mehr. | Entwurf |
| Was ich gelernt habe · Thema „Teig & Gare“ · Frage · Markierung · general.md › entries[15].tag | abkürzung | fertig |
| Was ich gelernt habe · Thema „Teig & Gare“ · Frage · general.md › entries[15].question | Wohin mit den Saaten? | Entwurf |
| Was ich gelernt habe · Thema „Teig & Gare“ · Antwort Absatz 1 · general.md › entries[15].answer | Die Saaten kommen erst mit dem Salz dazu, nicht schon in die Autolyse. Leinsamen vorher als Quellstück quellen lassen. | Entwurf |
| Was ich gelernt habe · Thema „Teig & Gare“ · Frage · Markierung · general.md › entries[16].tag | abkürzung | fertig |
| Was ich gelernt habe · Thema „Teig & Gare“ · Frage · general.md › entries[16].question | Geht es beim Toast auch ohne Kochstück? | Entwurf |
| Was ich gelernt habe · Thema „Teig & Gare“ · Antwort Absatz 1 · general.md › entries[16].answer | Das Kochstück kannst du auch weglassen. Dann gibst du die 25 g Mehl und die 125 g Haferdrink einfach direkt mit in den Teig. | Entwurf |
| Was ich gelernt habe · Thema „Teig & Gare“ · Frage · Markierung · general.md › entries[17].tag | abkürzung | fertig |
| Was ich gelernt habe · Thema „Teig & Gare“ · Frage · general.md › entries[17].question | Wann wird der Toast gebacken, damit er mild bleibt? | Entwurf |
| Was ich gelernt habe · Thema „Teig & Gare“ · Antwort Absatz 1 · general.md › entries[17].answer | Am selben Tag. Kräftig kneten (Fenstertest), beim Formen die Luft herausdrücken und eng aufrollen. | Entwurf |
| Was ich gelernt habe · Thema · Überschrift · general.md › topic | Backen & Aufbewahren | fertig |
| Was ich gelernt habe · Thema „Backen & Aufbewahren“ · Frage · Markierung · general.md › entries[18].tag | ging schief | fertig |
| Was ich gelernt habe · Thema „Backen & Aufbewahren“ · Frage · general.md › entries[18].question | Mein Brot geht im Ofen kaum auf. | Entwurf |
| Was ich gelernt habe · Thema „Backen & Aufbewahren“ · Antwort Absatz 1 · general.md › entries[18].answer | Wenn man danach googelt oder TikTok oder eine KI fragt, heißt es immer gleich Übergare oder ein zu inaktiver Starter. Das kann natürlich sein, war bei mir aber in den seltensten Fällen das Problem. | Entwurf |
| Was ich gelernt habe · Thema „Backen & Aufbewahren“ · Antwort Absatz 2 · general.md › entries[18].answer | Bei mir lag es meistens daran, dass mein Teig nicht genug Spannung hatte und im Topf eher in die Breite ging, als schön nach oben aufzugehen. | Entwurf |
| Was ich gelernt habe · Thema „Backen & Aufbewahren“ · Antwort Absatz 3 · general.md › entries[18].answer | Außerdem sollte man gerade bei Broten mit viel Vollkorn oder Saaten nicht zu viel erwarten. Die gehen in der Regel nicht so weit auf wie ein reines Weizenbrot. | Entwurf |
| Was ich gelernt habe · Thema „Backen & Aufbewahren“ · Frage · Markierung · general.md › entries[19].tag | abkürzung | fertig |
| Was ich gelernt habe · Thema „Backen & Aufbewahren“ · Frage · general.md › entries[19].question | Wie viel soll das Brot im Ofen noch aufgehen? | Entwurf |
| Was ich gelernt habe · Thema „Backen & Aufbewahren“ · Antwort Absatz 1 · general.md › entries[19].answer | Je nach Brotsorte etwa 20 bis 50 %. Ein helles Weizenbrot geht eher mehr auf, Brote mit Vollkorn oder Saaten eher weniger. Das meiste passiert direkt in den ersten 15 bis 20 Minuten. Sobald du den Deckel abnimmst, siehst du also direkt, ob es geklappt hat. | Entwurf |
| Was ich gelernt habe · Thema „Backen & Aufbewahren“ · Frage · Markierung · general.md › entries[20].tag | abkürzung | fertig |
| Was ich gelernt habe · Thema „Backen & Aufbewahren“ · Frage · general.md › entries[20].question | Woran erkenne ich, dass das Brot fertig ist? | Entwurf |
| Was ich gelernt habe · Thema „Backen & Aufbewahren“ · Antwort Absatz 1 · general.md › entries[20].answer | Ich drehe den Laib um und klopfe auf den Boden. Klingt er hohl, ist das Brot fertig. Die Farbe ist nur ein grober Hinweis, zu dunkel sollte es nicht werden. Sicher geht es mit einem Thermometer, vor allem bei großen Laiben. | Entwurf |
| Was ich gelernt habe · Thema „Backen & Aufbewahren“ · Frage · Markierung · general.md › entries[21].tag | ging schief | fertig |
| Was ich gelernt habe · Thema „Backen & Aufbewahren“ · Frage · general.md › entries[21].question | Die Krume ist feucht und klebrig, obwohl die Kruste perfekt aussieht. | Entwurf |
| Was ich gelernt habe · Thema „Backen & Aufbewahren“ · Antwort Absatz 1 · general.md › entries[21].answer | Das passiert mir, wenn ich es nicht mehr abwarten kann und das Brot zu früh anschneide. Das Auskühlen ist wirklich wichtig, dabei entweicht noch einiges an Feuchtigkeit aus dem Brot. Falls das nichts bringt, kannst du auch versuchen, den Deckel im Ofen ein paar Minuten früher abzunehmen. Denn solange der Deckel drauf ist, entweicht kaum Feuchtigkeit. | Entwurf |
| Was ich gelernt habe · Thema „Backen & Aufbewahren“ · Frage · Markierung · general.md › entries[22].tag | abkürzung | fertig |
| Was ich gelernt habe · Thema „Backen & Aufbewahren“ · Frage · general.md › entries[22].question | Wie halte ich mein Brot länger frisch? | Entwurf |
| Was ich gelernt habe · Thema „Backen & Aufbewahren“ · Antwort Absatz 1 · general.md › entries[22].answer | Wenn ich mein Brot nicht innerhalb der nächsten 2 bis 3 Tage aufbrauche, schneide ich es in Scheiben und friere sie ein. Dann einfach wieder auftauen, kurz in der Pfanne, im Toaster oder im Airfryer warm machen, und man hat wieder ein (fast) perfektes, frisches Brot. Ich muss allerdings sagen, dass es natürlich nicht 100 % das Gleiche ist wie ein frisch gebackenes Brot. Aber der Unterschied ist wirklich klein, und für den Alltag ist das einfach viel praktischer. | Entwurf |
| Was ich gelernt habe · Thema „Backen & Aufbewahren“ · Frage · Markierung · general.md › entries[23].tag | ging schief | fertig |
| Was ich gelernt habe · Thema „Backen & Aufbewahren“ · Frage · general.md › entries[23].question | Der Laib reißt seitlich auf statt nach oben. | Entwurf |
| Was ich gelernt habe · Thema „Backen & Aufbewahren“ · Antwort Absatz 1 · general.md › entries[23].answer | Wahrscheinlich lag der Schnitt zu tief an der Flanke. Er gehört auf die Oberseite, 2–3 cm seitlich der Mitte, etwa 1 cm tief, im flachen Winkel von rund 30°, ohne abzusetzen. | Entwurf |
| Was ich gelernt habe · Thema „Backen & Aufbewahren“ · Frage · Markierung · general.md › entries[24].tag | abkürzung | fertig |
| Was ich gelernt habe · Thema „Backen & Aufbewahren“ · Frage · general.md › entries[24].question | Der Teig lässt sich warm schlecht einschneiden. | Entwurf |
| Was ich gelernt habe · Thema „Backen & Aufbewahren“ · Antwort Absatz 1 · general.md › entries[24].answer | Den Gärkorb vor dem Einschneiden 20–30 min in den Kühlschrank oder das Gefrierfach stellen. | Entwurf |
| Was ich gelernt habe · Thema „Backen & Aufbewahren“ · Frage · Markierung · general.md › entries[25].tag | ging schief | fertig |
| Was ich gelernt habe · Thema „Backen & Aufbewahren“ · Frage · general.md › entries[25].question | Die Kruste am Ausbund wird fast schwarz. | Entwurf |
| Was ich gelernt habe · Thema „Backen & Aufbewahren“ · Antwort Absatz 1 · general.md › entries[25].answer | Mit Malz im T65 wird die Kruste schneller braun. Die offene Phase kürzen oder nach dem Deckel etwas kühler weiterbacken. | Entwurf |
| Was ich gelernt habe · Thema „Backen & Aufbewahren“ · Frage · Markierung · general.md › entries[26].tag | abkürzung | fertig |
| Was ich gelernt habe · Thema „Backen & Aufbewahren“ · Frage · general.md › entries[26].question | Der Toast geht in der Form nicht bis zum Deckel auf. | Entwurf |
| Was ich gelernt habe · Thema „Backen & Aufbewahren“ · Antwort Absatz 1 · general.md › entries[26].answer | Kein Problem, vorausgesetzt du hast der Gare lange genug Zeit gegeben. Falls der Teig immer noch nicht bis etwa 2 cm unter den Rand der Form geht, kannst du ihn trotzdem backen. Im Ofen geht er nochmal auf. Vielleicht bekommst du dann ein oben abgerundetes Brot statt eines perfekt eckigen, aber das macht keinen Unterschied. | Entwurf |
| Was ich gelernt habe · Thema · Überschrift · general.md › topic | Mehl | fertig |
| Was ich gelernt habe · Thema „Mehl“ · Frage · general.md › entries[27].question | Welche Mehle verwende ich? | Entwurf |
| Was ich gelernt habe · Thema „Mehl“ · Mehltabelle · flours.yaml › intro | Das sind die Mehle, die ich gerade benutze. Alle Werte sind pro 100 g. | Entwurf |
| Was ich gelernt habe · Thema „Mehl“ · Mehltabelle · flours.yaml · Kopfleiste · FlourTable.astro | Mehle | fertig |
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
| Was ich gelernt habe · Thema „Mehl“ · Frage · Markierung · general.md › entries[28].tag | ging schief | fertig |
| Was ich gelernt habe · Thema „Mehl“ · Frage · general.md › entries[28].question | Der Teig riss beim Dehnen und war zu flüssig. | Entwurf |
| Was ich gelernt habe · Thema „Mehl“ · Antwort Absatz 1 · general.md › entries[28].answer | Zu schwaches Mehl für 80 % Wasser (Tipo 00 mit etwa 9,8 % Eiweiß). Auf den Eiweißwert achten, nicht auf die Type. Mindestens 13 %. | Entwurf |
| Was ich gelernt habe · Thema · Überschrift · general.md › topic | Equipment | fertig |
| Was ich gelernt habe · Thema „Equipment“ · Frage · general.md › entries[29].question | Was brauche ich am Anfang? | Entwurf |
| Was ich gelernt habe · Thema „Equipment“ · Antwort Absatz 1 · general.md › entries[29].answer | Ich kann gar nicht genau sagen, was man am Anfang wirklich braucht. Als ich angefangen habe, habe ich direkt ein Sauerteig-Starter-Kit mit Gärkorb, Starterglas, Messer und Topf bekommen. Mehr braucht man definitiv nicht. | Entwurf |
| Was ich gelernt habe · Thema „Equipment“ · Antwort Zwischenüberschrift 2 · general.md › entries[29].answer | Gläser | Entwurf |
| Was ich gelernt habe · Thema „Equipment“ · Antwort Absatz 3 · general.md › entries[29].answer | Was die Arbeit angenehmer macht, sind 2 bis 3 alte Gläser für den Starter, da tun es auch Joghurtgläser. | Entwurf |
| Was ich gelernt habe · Thema „Equipment“ · Antwort Zwischenüberschrift 4 · general.md › entries[29].answer | Topf | Entwurf |
| Was ich gelernt habe · Thema „Equipment“ · Antwort Absatz 5 · general.md › entries[29].answer | Als Topf habe ich mir damals einfach einen Gusseisentopf von Ikea geholt. Der kostet unter 50 € und macht seinen Job wirklich gut. Ich habe ehrlich gesagt keinen Unterschied zu einem Topf von Le Creuset gemerkt, außer dass der deutlich cooler aussieht, haha. | Entwurf |
| Was ich gelernt habe · Thema „Equipment“ · Antwort Zwischenüberschrift 6 · general.md › entries[29].answer | Rühren und Kneten | Entwurf |
| Was ich gelernt habe · Thema „Equipment“ · Antwort Absatz 7 · general.md › entries[29].answer | Den Danish Dough Whisk, also diesen Stab zum Umrühren, finde ich dagegen extrem unpraktisch und verwende ihn kaum. Ich rühre am Anfang lieber alles mit einem Löffel um und knete den Teig dann mit der Hand. | Entwurf |
| Was ich gelernt habe · Thema „Equipment“ · Antwort Absatz 8 · general.md › entries[29].answer | Wenn du eine Küchenmaschine hast, ist das natürlich viel entspannter. Gerade beim Toast, den man eine Weile kneten sollte, erleichtert das den Ablauf enorm. | Entwurf |
| Was ich gelernt habe · Thema „Equipment“ · Antwort Zwischenüberschrift 9 · general.md › entries[29].answer | Für den Anfang | Entwurf |
| Was ich gelernt habe · Thema „Equipment“ · Antwort Absatz 10 · general.md › entries[29].answer | Zusammengefasst tun es für den Anfang ein Gärkorb und ein Glas für den Starter. Einen Gusseisentopf kannst du dir besorgen, wenn du merkst, dass dir das Backen Spaß macht. Vorher reicht auch eine Schale Wasser im Ofen, so wie beim Ciabatta. | Entwurf |

## Starter

Seite /starter/.

41 Texte: 36 fertig, 5 Entwurf, 0 TODO(valentin).

| Ort/Feld | Aktueller Text | Status |
| --- | --- | --- |
| Browser-Tab und Link-Vorschau · Titel · BaseLayout.astro | Starter · pH4 | fertig |
| Suchmaschinen und Link-Vorschau · Beschreibung · site.ts › META_DESCRIPTIONS.starter | Das Herz jedes Sauerteigs. So füttere und lagere ich meinen Starter und halte ihn ohne großen Aufwand fit. | fertig |
| Link-Vorschau-Bild · Code / Titel · st-00-starter.md › code, title | ST-00 / Starter | fertig |
| Link-Vorschau-Bild · Zeile · og/[slug].astro | ST-00 · 1:1:1 · am Tag vor dem Backen, sonst alle 5–7 Tage | Entwurf |
| Hero · Code · st-00-starter.md › code | ST-00 | fertig |
| Hero · Titel · st-00-starter.md › title | Starter | fertig |
| Hero · Untertitel · st-00-starter.md › subtitle | Ein Starter ist Mehl und Wasser, in dem wilde Hefen und Milchsäurebakterien leben. Die Hefen lassen das Brot aufgehen, die Bakterien machen es sauer. | fertig |
| Glas · vorgelesen · StarterJar.astro | ASCII-Glas mit Starter, der aufgeht und wieder fällt. | fertig |
| Glas · Stufe 1 (Zeit / Text) · st-00-starter.md › jarStages[0] | 0 h / gefüttert | fertig |
| Glas · Stufe 2 (Zeit / Text) · st-00-starter.md › jarStages[1] | 3–6 h / verdoppelt, jetzt backen | fertig |
| Glas · Stufe 3 (Zeit / Text) · st-00-starter.md › jarStages[2] | danach / fällt wieder zusammen | fertig |
| Glas · Stufe 2 · Randnotiz · st-00-starter.md › jarStages[1].note | im winter eher 4–6 h | fertig |
| Glas · Skala · StarterJar.astro | start / ×2 | fertig |
| Seitenspalte · vorgelesen · starter.astro | Fütterung, Foto und Schriftfeld | fertig |
| Fütterung · Überschrift · starter.astro | Fütterung | fertig |
| Fütterung · Zeile 01 · starter.astro / st-00-starter.md › feeding.ratio | Verhältnis / 1:1:1 | fertig |
| Fütterung · Zeile 02 · starter.astro / st-00-starter.md › flour | Mehl / Weizenvollkorn | fertig |
| Fütterung · Zeile 03 · starter.astro / st-00-starter.md › feeding.schedule | Rhythmus / am Tag vor dem Backen, sonst alle 5–7 Tage | fertig |
| Fütterung · Zeile 04 · starter.astro / st-00-starter.md › feeding.storage | Lagerung / Kühlschrank | fertig |
| Foto Starterglas · Beschriftung (Kasten / Text) · DetailPhoto.astro / st-00-starter.md › photo.caption | detail / so sieht mein aktiver starter aus (hier mit weizenvollkorn) | fertig |
| Foto Starterglas · Alternativtext, vorgelesen · st-00-starter.md › photo.alt | Aktiver Weizenvollkorn-Starter im Glas, von oben, mit Blasen an der Oberfläche. | fertig |
| Schriftfeld · objekt (nur Desktop) · starter.astro | objekt / Starter | fertig |
| Schriftfeld · blatt · starter.astro | blatt / ST-00 | fertig |
| Hauptteil · Überschrift · starter.astro | So füttere ich ihn | fertig |
| Hauptteil · Abschnitt 1 · Überschrift · st-00-starter.md › sections[0].heading | Was 1:1:1 heißt | Entwurf |
| Hauptteil · Abschnitt 1 · Absatz 1 · st-00-starter.md › sections[0].body[0] | 1:1:1 sind Anteile von Starter, Mehl und Wasser. Zum Beispiel 50 g Starter, 50 g Mehl und 50 g Wasser. Ein höheres Verhältnis, z. B. 1:3:3, füttere ich ab und zu, wenn es sehr warm ist oder ich erst zu einem späteren Zeitpunkt backen will. | fertig |
| Hauptteil · Abschnitt 2 · Überschrift · st-00-starter.md › sections[1].heading | Temperatur und Zeit | Entwurf |
| Hauptteil · Abschnitt 2 · Absatz 1 · st-00-starter.md › sections[1].body[0] | Je wärmer, desto schneller erreicht der Starter seinen Peak. Bei Zimmertemperatur erreicht mein Starter nach etwa 3–6 h sein Maximum. Du wirst aber merken, dass das im Sommer schneller geht als im Winter. | fertig |
| Hauptteil · Abschnitt 2 · Randnotiz · st-00-starter.md › sections[1].note | Wenn es mal schnell gehen soll: Starter in den Ofen und Licht an. Bei 26–28 °C erreicht der Starter oft schon nach 2–3 h seinen Peak. | fertig |
| Hauptteil · Abschnitt 3 · Überschrift · st-00-starter.md › sections[2].heading | Welches Mehl | Entwurf |
| Hauptteil · Abschnitt 3 · Absatz 1 · st-00-starter.md › sections[2].body[0] | Roggenvollkorn ist eigentlich das beste Futter für den Starter. Da ich aber nicht in allen Broten einen Roggenanteil haben will, nehme ich meistens Weizenvollkorn. Das passt für alle meine Rezepte. | fertig |
| Hauptteil · Abschnitt 3 · Randnotiz (Pfeil auf „Roggenanteil“) · st-00-starter.md › sections[2].note | Der Starter, der in deinem Teig landet, besteht ja zur Hälfte aus Mehl. | fertig |
| Hauptteil · Abschnitt 4 · Überschrift · st-00-starter.md › sections[3].heading | Weizen auf Roggen umstellen | Entwurf |
| Hauptteil · Abschnitt 4 · Absatz 1 · st-00-starter.md › sections[3].body[0] | Man kann den Starter auch ganz einfach umstellen. Ich füttere meinen Weizenstarter einfach ein paar Mal mit Roggenmehl. Dann ist der Weizenanteil irgendwann nur noch verschwindend gering, und ich habe einen reinen Roggenstarter. | fertig |
| Merkhilfe · Überschrift · starter.astro | Merkhilfe | fertig |
| Merkhilfe · Spaltenköpfe · starter.astro | wann backen / fütterung / peak nach ca. | fertig |
| Merkhilfe · Zeile 01 · st-00-starter.md › feedGuide[0] | in 3–6 h backen / 1:1:1 / 3–6 h | fertig |
| Merkhilfe · Zeile 02 · st-00-starter.md › feedGuide[1] | nachmittags backen / 1:3:3 / 8–12 h | fertig |
| Merkhilfe · Zeile 03 · st-00-starter.md › feedGuide[2] | nächster Morgen / 1:5:5 (abends) / 10–16 h | fertig |
| Merkhilfe · Zeile darunter · st-00-starter.md › feedGuideNote | im Sommer schneller, im Winter langsamer | fertig |
| Knopf unten · starter.astro | Zu allen Rezepten | fertig |

## BR-01 Weizenbrot

Seite /rezepte/br-01-weizenbrot/. Quelle: br-01-weizenbrot.md.

133 Texte: 19 fertig, 112 Entwurf, 2 TODO(valentin).

| Ort/Feld | Aktueller Text | Status |
| --- | --- | --- |
| Browser-Tab und Link-Vorschau · Titel · BaseLayout.astro | Weizenbrot · pH4 | fertig |
| Suchmaschinen und Link-Vorschau · Beschreibung · br-01-weizenbrot.md › subtitle | Krachende Kruste, offene Krume und gerade so viel Säure, dass man es merkt. | Entwurf |
| Link-Vorschau-Bild · Code / Titel / Zeile · og/[slug].astro | BR-01 / Weizenbrot / BR-01 · über nacht · ca. 24 h | fertig |
| Hero · Code · br-01-weizenbrot.md › code | BR-01 | fertig |
| Hero · Titel (auch Navigation, Rezeptliste, Schriftfeld) · br-01-weizenbrot.md › title | Weizenbrot | fertig |
| Hero · Untertitel · br-01-weizenbrot.md › subtitle | Krachende Kruste, offene Krume und gerade so viel Säure, dass man es merkt. | Entwurf |
| Hero · Zeile unter dem Untertitel, Plan „Über Nacht“ · br-01-weizenbrot.md › plans.nacht.duration | ca. 24 h | Entwurf |
| Hero · Zeile unter dem Untertitel, Plan „An einem Tag“ · br-01-weizenbrot.md › plans.tag.duration | ca. 12 h | Entwurf |
| Hero · Foto, vorgelesen · rezepte/[slug].astro | Weizenbrot, der ganze Laib | fertig |
| Hero · Maßlinie · br-01-weizenbrot.md › loaf.sizePlaceholder | TODO(valentin): maße | TODO(valentin) |
| Hero · Maßlinie, vorgelesen · rezepte/[slug].astro | Laib, TODO(valentin): maße | TODO(valentin) |
| Umschalter mehl · Option 1 (Name / Mehle, Name ist Arbeitstitel) · br-01-weizenbrot.md › variants[0].label, flours | Pain de Campagne / T65 + T55 | Entwurf |
| Umschalter mehl · Option 2 (Name / Mehle, Name ist Arbeitstitel) · br-01-weizenbrot.md › variants[1].label, flours | Weißbrot / 550 S-Fit | Entwurf |
| Umschalter mehl · Option 3 (Name / Mehle, Name ist Arbeitstitel) · br-01-weizenbrot.md › variants[2].label, flours | Landbrot / 550 S-Fit + 1050 | Entwurf |
| Mehl-Variante „Weißbrot“ · Marke unter dem Umschalter · rezepte/[slug].astro | noch nicht gebacken | fertig |
| Mehl-Variante „Weißbrot“ · Hinweis unter dem Umschalter · br-01-weizenbrot.md › variants[1].note | 5 g mehr Wasser als die Basis, weil das 550 S-Fit etwas mehr Ballaststoffe hat. Sonst alles wie die Basis. | Entwurf |
| Mehl-Variante „Landbrot“ · Marke unter dem Umschalter · rezepte/[slug].astro | noch nicht gebacken | fertig |
| Mehl-Variante „Landbrot“ · Hinweis unter dem Umschalter · br-01-weizenbrot.md › variants[2].note | 375 g Wasser passt. Fühlt sich der Teig beim ersten Falten fest an, beim Salz 10 g Wasser dazugeben. Stockgare etwas kürzer, eher 4,5–5,5 h, weil das 1050 mehr Nährstoffe hat. | Entwurf |
| Umschalter plan · Option 1 · br-01-weizenbrot.md › plans.nacht.label | Über Nacht | fertig |
| Umschalter plan · Option 2 · br-01-weizenbrot.md › plans.tag.label | An einem Tag | fertig |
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
| Stückliste · Fußzeile (Gärkorb/Form) · br-01-weizenbrot.md › loaf.basket | gärkorb oval 30 cm | Entwurf |
| Schriftfeld · plan, nur Desktop („Über Nacht“) · br-01-weizenbrot.md › plans.nacht.label | Über Nacht | fertig |
| Schriftfeld · dauer, nur Desktop („Über Nacht“) · br-01-weizenbrot.md › plans.nacht.duration | ca. 24 h | Entwurf |
| Schriftfeld · plan, nur Desktop („An einem Tag“) · br-01-weizenbrot.md › plans.tag.label | An einem Tag | fertig |
| Schriftfeld · dauer, nur Desktop („An einem Tag“) · br-01-weizenbrot.md › plans.tag.duration | ca. 12 h | Entwurf |
| Schriftfeld · stand (Datum der letzten Änderung, automatisch aus Git) · recipeStand.ts | 12/2026 | fertig |
| Krume · Foto, vorgelesen · rezepte/[slug].astro | Anschnitt von Weizenbrot | fertig |
| Krume · Bildunterschrift rechts · rezepte/[slug].astro | krume · Weizenbrot | fertig |
| Arbeitsplan „Über Nacht“ · Phase ab 010 · br-01-weizenbrot.md › plans.nacht.steps[0].phase | Vorabend | Entwurf |
| Arbeitsplan „Über Nacht“ · 010 · Arbeitsgang · br-01-weizenbrot.md › plans.nacht.steps[0].text | Starter aus dem Kühlschrank nehmen und füttern. | Entwurf |
| Arbeitsplan „Über Nacht“ · 010 · Dauer · br-01-weizenbrot.md › plans.nacht.steps[0].duration | 5 min | Entwurf |
| Arbeitsplan „Über Nacht“ · Phase ab 020 · br-01-weizenbrot.md › plans.nacht.steps[1].phase | Morgens | Entwurf |
| Arbeitsplan „Über Nacht“ · 020 · Arbeitsgang · br-01-weizenbrot.md › plans.nacht.steps[1].text | Starter füttern, etwas mehr ansetzen als das Rezept braucht (so bleibt genug für einen frischen Starter übrig), warten bis er verdoppelt ist. | Entwurf |
| Arbeitsplan „Über Nacht“ · 020 · Dauer · br-01-weizenbrot.md › plans.nacht.steps[1].duration | 3–6 h | Entwurf |
| Arbeitsplan „Über Nacht“ · Phase ab 030 · br-01-weizenbrot.md › plans.nacht.steps[2].phase | Mittags | Entwurf |
| Arbeitsplan „Über Nacht“ · 030 · Arbeitsgang · br-01-weizenbrot.md › plans.nacht.steps[2].text | Mehl und Wasser mischen und ruhen lassen (Autolyse). Starter und Salz kommen noch nicht dazu. | Entwurf |
| Arbeitsplan „Über Nacht“ · 030 · Dauer · br-01-weizenbrot.md › plans.nacht.steps[2].duration | 45 min | Entwurf |
| Arbeitsplan „Über Nacht“ · 030 · Randnotiz · br-01-weizenbrot.md › plans.nacht.steps[2].note | autolyse lasse ich meistens weg. starter kommt bei mir direkt mit rein. | Entwurf |
| Arbeitsplan „Über Nacht“ · 040 · Arbeitsgang · br-01-weizenbrot.md › plans.nacht.steps[3].text | Starter einarbeiten und 30 min ruhen lassen. | Entwurf |
| Arbeitsplan „Über Nacht“ · 040 · Dauer · br-01-weizenbrot.md › plans.nacht.steps[3].duration | 30 min | Entwurf |
| Arbeitsplan „Über Nacht“ · 050 · Arbeitsgang · br-01-weizenbrot.md › plans.nacht.steps[4].text | Salz einarbeiten und 30 min ruhen lassen. | Entwurf |
| Arbeitsplan „Über Nacht“ · 050 · Dauer · br-01-weizenbrot.md › plans.nacht.steps[4].duration | 30 min | Entwurf |
| Arbeitsplan „Über Nacht“ · 050 · Randnotiz · br-01-weizenbrot.md › plans.nacht.steps[4].note | das salz gebe ich meistens direkt vor dem ersten falten dazu. das verteilt sich dann schon. | Entwurf |
| Arbeitsplan „Über Nacht“ · Phase ab 060 · br-01-weizenbrot.md › plans.nacht.steps[5].phase | Nachmittags | Entwurf |
| Arbeitsplan „Über Nacht“ · 060 · Arbeitsgang · br-01-weizenbrot.md › plans.nacht.steps[5].text | Stockgare mit 3–4 Runden Dehnen und Falten im Abstand von 30 min, pro Runde 4 Züge. Dann weiter gehen lassen bis etwa +50 % Volumen, der Teig ist gewölbt und hat Blasen am Rand. Ab dem Starter gerechnet sind das etwa 5–6 h. | Entwurf |
| Arbeitsplan „Über Nacht“ · 060 · Dauer · br-01-weizenbrot.md › plans.nacht.steps[5].duration | 4–5 h | Entwurf |
| Arbeitsplan „Über Nacht“ · Phase ab 070 · br-01-weizenbrot.md › plans.nacht.steps[6].phase | Abends | Entwurf |
| Arbeitsplan „Über Nacht“ · 070 · Arbeitsgang · br-01-weizenbrot.md › plans.nacht.steps[6].text | Vorformen und 20 min offen ruhen lassen. Dann falten, aufrollen und mit der Naht nach unten auf der unbemehlten Fläche zu dir ziehen, bis die Oberfläche straff ist. Mit der Naht nach oben in den bemehlten Gärkorb legen. | Entwurf |
| Arbeitsplan „Über Nacht“ · 070 · Dauer · br-01-weizenbrot.md › plans.nacht.steps[6].duration | 40 min | Entwurf |
| Arbeitsplan „Über Nacht“ · 070 · Randnotiz · br-01-weizenbrot.md › plans.nacht.steps[6].note | gärkorb großzügig bemehlen | Entwurf |
| Arbeitsplan „Über Nacht“ · 080 · Arbeitsgang · br-01-weizenbrot.md › plans.nacht.steps[7].text | Abgedeckt in den Kühlschrank. | Entwurf |
| Arbeitsplan „Über Nacht“ · 080 · Dauer · br-01-weizenbrot.md › plans.nacht.steps[7].duration | 12–14 h | Entwurf |
| Arbeitsplan „Über Nacht“ · Phase ab 090 · br-01-weizenbrot.md › plans.nacht.steps[8].phase | Tag 2 | Entwurf |
| Arbeitsplan „Über Nacht“ · 090 · Arbeitsgang (Backschritt, bekommt bei anderer Menge den Zusatz aus „Überall“) · br-01-weizenbrot.md › plans.nacht.steps[8].text | Topf 50 min bei 250 °C vorheizen. Den Teig direkt aus dem Kühlschrank stürzen, leicht bemehlen und oben etwa 1 cm tief schräg einschneiden. 20 min mit Deckel bei 250 °C, dann 20–25 min ohne Deckel bei 220 °C. | Entwurf |
| Arbeitsplan „Über Nacht“ · 090 · Dauer · br-01-weizenbrot.md › plans.nacht.steps[8].duration | 1,5 h | Entwurf |
| Arbeitsplan „Über Nacht“ · 100 · Arbeitsgang · br-01-weizenbrot.md › plans.nacht.steps[9].text | Mindestens 2 h auf dem Gitter auskühlen lassen. | Entwurf |
| Arbeitsplan „Über Nacht“ · 100 · Dauer · br-01-weizenbrot.md › plans.nacht.steps[9].duration | 2 h | Entwurf |
| Arbeitsplan „An einem Tag“ · Phase ab 010 · br-01-weizenbrot.md › plans.tag.steps[0].phase | Morgens | Entwurf |
| Arbeitsplan „An einem Tag“ · 010 · Arbeitsgang · br-01-weizenbrot.md › plans.tag.steps[0].text | Starter füttern, etwas mehr ansetzen als das Rezept braucht (so bleibt genug für einen frischen Starter übrig), warten bis er verdoppelt ist. | Entwurf |
| Arbeitsplan „An einem Tag“ · 010 · Dauer · br-01-weizenbrot.md › plans.tag.steps[0].duration | 3–6 h | Entwurf |
| Arbeitsplan „An einem Tag“ · Phase ab 020 · br-01-weizenbrot.md › plans.tag.steps[1].phase | Mittags | Entwurf |
| Arbeitsplan „An einem Tag“ · 020 · Arbeitsgang · br-01-weizenbrot.md › plans.tag.steps[1].text | Mehl und Wasser mischen und ruhen lassen (Autolyse). Starter und Salz kommen noch nicht dazu. | Entwurf |
| Arbeitsplan „An einem Tag“ · 020 · Dauer · br-01-weizenbrot.md › plans.tag.steps[1].duration | 45 min | Entwurf |
| Arbeitsplan „An einem Tag“ · 020 · Randnotiz · br-01-weizenbrot.md › plans.tag.steps[1].note | autolyse lasse ich meistens weg. starter kommt bei mir direkt mit rein. | Entwurf |
| Arbeitsplan „An einem Tag“ · 030 · Arbeitsgang · br-01-weizenbrot.md › plans.tag.steps[2].text | Starter einarbeiten und 30 min ruhen lassen. | Entwurf |
| Arbeitsplan „An einem Tag“ · 030 · Dauer · br-01-weizenbrot.md › plans.tag.steps[2].duration | 30 min | Entwurf |
| Arbeitsplan „An einem Tag“ · 040 · Arbeitsgang · br-01-weizenbrot.md › plans.tag.steps[3].text | Salz einarbeiten und 30 min ruhen lassen. | Entwurf |
| Arbeitsplan „An einem Tag“ · 040 · Dauer · br-01-weizenbrot.md › plans.tag.steps[3].duration | 30 min | Entwurf |
| Arbeitsplan „An einem Tag“ · 040 · Randnotiz · br-01-weizenbrot.md › plans.tag.steps[3].note | das salz gebe ich meistens direkt vor dem ersten falten dazu. das verteilt sich dann schon. | Entwurf |
| Arbeitsplan „An einem Tag“ · Phase ab 050 · br-01-weizenbrot.md › plans.tag.steps[4].phase | Nachmittags | Entwurf |
| Arbeitsplan „An einem Tag“ · 050 · Arbeitsgang · br-01-weizenbrot.md › plans.tag.steps[4].text | Stockgare mit 3–4 Runden Dehnen und Falten im Abstand von 30 min, pro Runde 4 Züge. Dann weiter gehen lassen bis etwa +50 % Volumen, der Teig ist gewölbt und hat Blasen am Rand. Ab dem Starter gerechnet sind das etwa 5–6 h. | Entwurf |
| Arbeitsplan „An einem Tag“ · 050 · Dauer · br-01-weizenbrot.md › plans.tag.steps[4].duration | 4–5 h | Entwurf |
| Arbeitsplan „An einem Tag“ · Phase ab 060 · br-01-weizenbrot.md › plans.tag.steps[5].phase | Abends | Entwurf |
| Arbeitsplan „An einem Tag“ · 060 · Arbeitsgang · br-01-weizenbrot.md › plans.tag.steps[5].text | Vorformen und 20 min offen ruhen lassen. Dann falten, aufrollen und mit der Naht nach unten auf der unbemehlten Fläche zu dir ziehen, bis die Oberfläche straff ist. Mit der Naht nach oben in den bemehlten Gärkorb legen. | Entwurf |
| Arbeitsplan „An einem Tag“ · 060 · Dauer · br-01-weizenbrot.md › plans.tag.steps[5].duration | 40 min | Entwurf |
| Arbeitsplan „An einem Tag“ · 060 · Randnotiz · br-01-weizenbrot.md › plans.tag.steps[5].note | gärkorb großzügig bemehlen | Entwurf |
| Arbeitsplan „An einem Tag“ · 070 · Arbeitsgang · br-01-weizenbrot.md › plans.tag.steps[6].text | Stückgare im Gärkorb, bis eine Delle bei der Fingerprobe langsam zurückfedert. | Entwurf |
| Arbeitsplan „An einem Tag“ · 070 · Dauer · br-01-weizenbrot.md › plans.tag.steps[6].duration | 1–1,5 h | Entwurf |
| Arbeitsplan „An einem Tag“ · 080 · Arbeitsgang · br-01-weizenbrot.md › plans.tag.steps[7].text | Topf 50 min bei 250 °C vorheizen (Start noch während der Stückgare). | Entwurf |
| Arbeitsplan „An einem Tag“ · 080 · Dauer · br-01-weizenbrot.md › plans.tag.steps[7].duration | 50 min | Entwurf |
| Arbeitsplan „An einem Tag“ · 090 · Arbeitsgang (Backschritt, bekommt bei anderer Menge den Zusatz aus „Überall“) · br-01-weizenbrot.md › plans.tag.steps[8].text | Den Teig stürzen, leicht bemehlen und oben etwa 1 cm tief schräg einschneiden. 20 min mit Deckel bei 250 °C, dann 20–25 min ohne Deckel bei 220 °C. | Entwurf |
| Arbeitsplan „An einem Tag“ · 090 · Dauer · br-01-weizenbrot.md › plans.tag.steps[8].duration | 40–45 min | Entwurf |
| Arbeitsplan „An einem Tag“ · 100 · Arbeitsgang · br-01-weizenbrot.md › plans.tag.steps[9].text | Mindestens 2 h auf dem Gitter auskühlen lassen. | Entwurf |
| Arbeitsplan „An einem Tag“ · 100 · Dauer · br-01-weizenbrot.md › plans.tag.steps[9].duration | 2 h | Entwurf |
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
| Zeitplan „An einem Tag“ · Tagesnamen unter der Leiste (aus dem Start tag 1 09:30) · br-01-weizenbrot.md › plans.tag.schedule.start | tag 1 | fertig |
| Zeitplan „An einem Tag“ · Abschnitt 1 (Name / Dauer) · br-01-weizenbrot.md › plans.tag.schedule.segments[0] | starter / 3–6 h | Entwurf |
| Zeitplan „An einem Tag“ · Abschnitt 2 (Name / Dauer) · br-01-weizenbrot.md › plans.tag.schedule.segments[1] | autolyse / 45 min | Entwurf |
| Zeitplan „An einem Tag“ · Abschnitt 3 (Name / Dauer) · br-01-weizenbrot.md › plans.tag.schedule.segments[2] | stockgare / 5–6 h | Entwurf |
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
| Knopf „Was ich gelernt habe“ (Seitenleiste, mobil nach dem Arbeitsplan) · LessonsLink.astro | ? / Was ich gelernt habe → | fertig |

## BR-02 Vollkornbrot

Seite /rezepte/br-02-vollkornbrot/. Quelle: br-02-vollkornbrot.md.

146 Texte: 20 fertig, 124 Entwurf, 2 TODO(valentin).

| Ort/Feld | Aktueller Text | Status |
| --- | --- | --- |
| Browser-Tab und Link-Vorschau · Titel · BaseLayout.astro | Vollkornbrot · pH4 | fertig |
| Suchmaschinen und Link-Vorschau · Beschreibung · br-02-vollkornbrot.md › subtitle | Saftige Krume und volles Getreidearoma. Ein Brot, das lange satt hält und tagelang frisch bleibt. | Entwurf |
| Link-Vorschau-Bild · Code / Titel / Zeile · og/[slug].astro | BR-02 / Vollkornbrot / BR-02 · über nacht · ca. 23 h | fertig |
| Hero · Code · br-02-vollkornbrot.md › code | BR-02 | fertig |
| Hero · Titel (auch Navigation, Rezeptliste, Schriftfeld) · br-02-vollkornbrot.md › title | Vollkornbrot | fertig |
| Hero · Untertitel · br-02-vollkornbrot.md › subtitle | Saftige Krume und volles Getreidearoma. Ein Brot, das lange satt hält und tagelang frisch bleibt. | Entwurf |
| Hero · Zeile unter dem Untertitel, Plan „Über Nacht“ · br-02-vollkornbrot.md › plans.nacht.duration | ca. 23 h | Entwurf |
| Hero · Zeile unter dem Untertitel, Plan „An einem Tag“ · br-02-vollkornbrot.md › plans.tag.duration | ca. 11 h | Entwurf |
| Hero · Foto, vorgelesen · rezepte/[slug].astro | Vollkornbrot, der ganze Laib | fertig |
| Hero · Maßlinie · br-02-vollkornbrot.md › loaf.sizePlaceholder | TODO(valentin): maße | TODO(valentin) |
| Hero · Maßlinie, vorgelesen · rezepte/[slug].astro | Laib, TODO(valentin): maße | TODO(valentin) |
| Umschalter mehl „basis“ · Option 1 (Name / Mehle, Name ist Arbeitstitel) · br-02-vollkornbrot.md › variantAxes.basis.options[0] | Hell / T65 + T55 oder 550 | Entwurf |
| Umschalter mehl „basis“ · Option 2 (Name / Mehle, Name ist Arbeitstitel) · br-02-vollkornbrot.md › variantAxes.basis.options[1] | Dunkel / 1050 | Entwurf |
| Umschalter mehl „vollkorn“ · Option 1 (Name / Mehle, Name ist Arbeitstitel) · br-02-vollkornbrot.md › variantAxes.vollkorn.options[0] | Weizen / Weizenvollkorn | Entwurf |
| Umschalter mehl „vollkorn“ · Option 2 (Name / Mehle, Name ist Arbeitstitel) · br-02-vollkornbrot.md › variantAxes.vollkorn.options[1] | Weizen + Dinkel / Weizen- + Dinkelvollkorn | Entwurf |
| Mehl-Variante „Dunkel · Weizen“ · Marke unter dem Umschalter · rezepte/[slug].astro | noch nicht gebacken | fertig |
| Mehl-Variante „Dunkel · Weizen“ · Hinweis unter dem Umschalter · br-02-vollkornbrot.md › variants[1].note | 5 g mehr Wasser als die Basis, weil Weizenvollkorn etwas mehr bindet als Dinkelvollkorn. 3–4 normale Faltrunden. | Entwurf |
| Mehl-Variante „Hell · Weizen + Dinkel“ · Marke unter dem Umschalter · rezepte/[slug].astro | noch nicht gebacken | fertig |
| Mehl-Variante „Hell · Weizen + Dinkel“ · Hinweis unter dem Umschalter · br-02-vollkornbrot.md › variants[2].note | 10 g weniger Wasser als die Basis, weil T65 und T55 weniger binden als 1050. Weiterhin nur 3 sanfte Faltrunden wegen des Dinkels. Statt T65 und T55 gehen auch 285 g Weizenmehl 550 S-Fit, gleiche Wassermenge. | Entwurf |
| Mehl-Variante „Hell · Weizen“ · Marke unter dem Umschalter · rezepte/[slug].astro | noch nicht gebacken | fertig |
| Mehl-Variante „Hell · Weizen“ · Hinweis unter dem Umschalter · br-02-vollkornbrot.md › variants[3].note | 3–4 normale Faltrunden, ohne Dinkel reißt der Teig weniger. Stockgare und Backzeit wie die Basis. Statt T65 und T55 gehen auch 285 g Weizenmehl 550 S-Fit, gleiche Wassermenge. | Entwurf |
| Umschalter plan · Option 1 · br-02-vollkornbrot.md › plans.nacht.label | Über Nacht | fertig |
| Umschalter plan · Option 2 · br-02-vollkornbrot.md › plans.tag.label | An einem Tag | fertig |
| Stückliste · Kopf rechts (Ertrag) · br-02-vollkornbrot.md › loaf.yieldLabel | 1 laib | fertig |
| Stückliste „Dunkel · Weizen + Dinkel“ · Pos. 01 (Menge / Zutat) · br-02-vollkornbrot.md › variants[0].ingredients[0] | 285 g / Weizenmehl 1050 (oder T65) | Entwurf |
| Stückliste „Dunkel · Weizen + Dinkel“ · Pos. 02 (Menge / Zutat) · br-02-vollkornbrot.md › variants[0].ingredients[1] | 160 g / Weizenvollkornmehl | Entwurf |
| Stückliste „Dunkel · Weizen + Dinkel“ · Pos. 03 (Menge / Zutat) · br-02-vollkornbrot.md › variants[0].ingredients[2] | 130 g / Dinkelvollkornmehl | Entwurf |
| Stückliste „Dunkel · Weizen + Dinkel“ · Pos. 04 (Menge / Zutat) · br-02-vollkornbrot.md › variants[0].ingredients[3] | 400 g / Wasser | Entwurf |
| Stückliste „Dunkel · Weizen + Dinkel“ · Pos. 05 (Menge / Zutat) · br-02-vollkornbrot.md › variants[0].ingredients[4] | 120 g / Starter | Entwurf |
| Stückliste „Dunkel · Weizen + Dinkel“ · Pos. 06 (Menge / Zutat) · br-02-vollkornbrot.md › variants[0].ingredients[5] | 11 g / Salz | Entwurf |
| Stückliste „Dunkel · Weizen“ · Pos. 01 (Menge / Zutat) · br-02-vollkornbrot.md › variants[1].ingredients[0] | 285 g / Weizenmehl Type 1050 | Entwurf |
| Stückliste „Dunkel · Weizen“ · Pos. 02 (Menge / Zutat) · br-02-vollkornbrot.md › variants[1].ingredients[1] | 290 g / Weizenvollkornmehl | Entwurf |
| Stückliste „Dunkel · Weizen“ · Pos. 03 (Menge / Zutat) · br-02-vollkornbrot.md › variants[1].ingredients[2] | 405 g / Wasser | Entwurf |
| Stückliste „Dunkel · Weizen“ · Pos. 04 (Menge / Zutat) · br-02-vollkornbrot.md › variants[1].ingredients[3] | 120 g / Starter | Entwurf |
| Stückliste „Dunkel · Weizen“ · Pos. 05 (Menge / Zutat) · br-02-vollkornbrot.md › variants[1].ingredients[4] | 11 g / Salz | Entwurf |
| Stückliste „Hell · Weizen + Dinkel“ · Pos. 01 (Menge / Zutat) · br-02-vollkornbrot.md › variants[2].ingredients[0] | 175 g / Weizenmehl T65 | Entwurf |
| Stückliste „Hell · Weizen + Dinkel“ · Pos. 02 (Menge / Zutat) · br-02-vollkornbrot.md › variants[2].ingredients[1] | 110 g / Weizenmehl T55 | Entwurf |
| Stückliste „Hell · Weizen + Dinkel“ · Pos. 03 (Menge / Zutat) · br-02-vollkornbrot.md › variants[2].ingredients[2] | 160 g / Weizenvollkornmehl | Entwurf |
| Stückliste „Hell · Weizen + Dinkel“ · Pos. 04 (Menge / Zutat) · br-02-vollkornbrot.md › variants[2].ingredients[3] | 130 g / Dinkelvollkornmehl | Entwurf |
| Stückliste „Hell · Weizen + Dinkel“ · Pos. 05 (Menge / Zutat) · br-02-vollkornbrot.md › variants[2].ingredients[4] | 390 g / Wasser | Entwurf |
| Stückliste „Hell · Weizen + Dinkel“ · Pos. 06 (Menge / Zutat) · br-02-vollkornbrot.md › variants[2].ingredients[5] | 120 g / Starter | Entwurf |
| Stückliste „Hell · Weizen + Dinkel“ · Pos. 07 (Menge / Zutat) · br-02-vollkornbrot.md › variants[2].ingredients[6] | 11 g / Salz | Entwurf |
| Stückliste „Hell · Weizen“ · Pos. 01 (Menge / Zutat) · br-02-vollkornbrot.md › variants[3].ingredients[0] | 175 g / Weizenmehl T65 | Entwurf |
| Stückliste „Hell · Weizen“ · Pos. 02 (Menge / Zutat) · br-02-vollkornbrot.md › variants[3].ingredients[1] | 110 g / Weizenmehl T55 | Entwurf |
| Stückliste „Hell · Weizen“ · Pos. 03 (Menge / Zutat) · br-02-vollkornbrot.md › variants[3].ingredients[2] | 290 g / Weizenvollkornmehl | Entwurf |
| Stückliste „Hell · Weizen“ · Pos. 04 (Menge / Zutat) · br-02-vollkornbrot.md › variants[3].ingredients[3] | 395 g / Wasser | Entwurf |
| Stückliste „Hell · Weizen“ · Pos. 05 (Menge / Zutat) · br-02-vollkornbrot.md › variants[3].ingredients[4] | 120 g / Starter | Entwurf |
| Stückliste „Hell · Weizen“ · Pos. 06 (Menge / Zutat) · br-02-vollkornbrot.md › variants[3].ingredients[5] | 11 g / Salz | Entwurf |
| Stückliste · Fußzeile (Gärkorb/Form) · br-02-vollkornbrot.md › loaf.basket | gärkorb oval 30 cm | Entwurf |
| Schriftfeld · plan, nur Desktop („Über Nacht“) · br-02-vollkornbrot.md › plans.nacht.label | Über Nacht | fertig |
| Schriftfeld · dauer, nur Desktop („Über Nacht“) · br-02-vollkornbrot.md › plans.nacht.duration | ca. 23 h | Entwurf |
| Schriftfeld · plan, nur Desktop („An einem Tag“) · br-02-vollkornbrot.md › plans.tag.label | An einem Tag | fertig |
| Schriftfeld · dauer, nur Desktop („An einem Tag“) · br-02-vollkornbrot.md › plans.tag.duration | ca. 11 h | Entwurf |
| Schriftfeld · stand (Datum der letzten Änderung, automatisch aus Git) · recipeStand.ts | 12/2026 | fertig |
| Krume · Foto, vorgelesen · rezepte/[slug].astro | Anschnitt von Vollkornbrot | fertig |
| Krume · Bildunterschrift rechts · rezepte/[slug].astro | krume · Vollkornbrot | fertig |
| Arbeitsplan „Über Nacht“ · Phase ab 010 · br-02-vollkornbrot.md › plans.nacht.steps[0].phase | Vorabend | Entwurf |
| Arbeitsplan „Über Nacht“ · 010 · Arbeitsgang · br-02-vollkornbrot.md › plans.nacht.steps[0].text | Starter aus dem Kühlschrank nehmen und füttern. | Entwurf |
| Arbeitsplan „Über Nacht“ · 010 · Dauer · br-02-vollkornbrot.md › plans.nacht.steps[0].duration | 5 min | Entwurf |
| Arbeitsplan „Über Nacht“ · Phase ab 020 · br-02-vollkornbrot.md › plans.nacht.steps[1].phase | Morgens | Entwurf |
| Arbeitsplan „Über Nacht“ · 020 · Arbeitsgang · br-02-vollkornbrot.md › plans.nacht.steps[1].text | Starter füttern, etwas mehr ansetzen als das Rezept braucht (so bleibt genug für einen frischen Starter übrig), warten bis er verdoppelt ist. | Entwurf |
| Arbeitsplan „Über Nacht“ · 020 · Dauer · br-02-vollkornbrot.md › plans.nacht.steps[1].duration | 3–6 h | Entwurf |
| Arbeitsplan „Über Nacht“ · Phase ab 030 · br-02-vollkornbrot.md › plans.nacht.steps[2].phase | Mittags | Entwurf |
| Arbeitsplan „Über Nacht“ · 030 · Arbeitsgang · br-02-vollkornbrot.md › plans.nacht.steps[2].text | Mehl und Wasser mischen und ruhen lassen (Autolyse). Starter und Salz kommen noch nicht dazu. | Entwurf |
| Arbeitsplan „Über Nacht“ · 030 · Dauer · br-02-vollkornbrot.md › plans.nacht.steps[2].duration | 45 min | Entwurf |
| Arbeitsplan „Über Nacht“ · 030 · Randnotiz · br-02-vollkornbrot.md › plans.nacht.steps[2].note | autolyse lasse ich meistens weg. starter kommt bei mir direkt mit rein. | Entwurf |
| Arbeitsplan „Über Nacht“ · 040 · Arbeitsgang · br-02-vollkornbrot.md › plans.nacht.steps[3].text | Starter einarbeiten und 30 min ruhen lassen. | Entwurf |
| Arbeitsplan „Über Nacht“ · 040 · Dauer · br-02-vollkornbrot.md › plans.nacht.steps[3].duration | 30 min | Entwurf |
| Arbeitsplan „Über Nacht“ · 050 · Arbeitsgang · br-02-vollkornbrot.md › plans.nacht.steps[4].text | Salz einarbeiten und 30 min ruhen lassen. Wenn der Teig sehr fest ist, gebe ich mit dem Salz noch 10–15 g Wasser dazu. | Entwurf |
| Arbeitsplan „Über Nacht“ · 050 · Dauer · br-02-vollkornbrot.md › plans.nacht.steps[4].duration | 30 min | Entwurf |
| Arbeitsplan „Über Nacht“ · 050 · Randnotiz · br-02-vollkornbrot.md › plans.nacht.steps[4].note | das salz gebe ich meistens direkt vor dem ersten falten dazu. das verteilt sich dann schon. | Entwurf |
| Arbeitsplan „Über Nacht“ · Phase ab 060 · br-02-vollkornbrot.md › plans.nacht.steps[5].phase | Nachmittags | Entwurf |
| Arbeitsplan „Über Nacht“ · 060 · Arbeitsgang · br-02-vollkornbrot.md › plans.nacht.steps[5].text | Stockgare mit 3 sanften Runden Dehnen und Falten im Abstand von 30 min, pro Runde 4 Züge. Dann weiter gehen lassen bis etwa +30–40 % Volumen. Ab dem Starter gerechnet sind das etwa 4–5 h. | Entwurf |
| Arbeitsplan „Über Nacht“ · 060 · Dauer · br-02-vollkornbrot.md › plans.nacht.steps[5].duration | 3–4 h | Entwurf |
| Arbeitsplan „Über Nacht“ · Phase ab 070 · br-02-vollkornbrot.md › plans.nacht.steps[6].phase | Abends | Entwurf |
| Arbeitsplan „Über Nacht“ · 070 · Arbeitsgang · br-02-vollkornbrot.md › plans.nacht.steps[6].text | Vorformen und 20 min offen ruhen lassen. Dann falten, aufrollen und mit der Naht nach unten auf der unbemehlten Fläche zu dir ziehen, bis die Oberfläche straff ist. Mit der Naht nach oben in den bemehlten Gärkorb legen. | Entwurf |
| Arbeitsplan „Über Nacht“ · 070 · Dauer · br-02-vollkornbrot.md › plans.nacht.steps[6].duration | 40 min | Entwurf |
| Arbeitsplan „Über Nacht“ · 070 · Randnotiz · br-02-vollkornbrot.md › plans.nacht.steps[6].note | gärkorb großzügig bemehlen | Entwurf |
| Arbeitsplan „Über Nacht“ · 080 · Arbeitsgang · br-02-vollkornbrot.md › plans.nacht.steps[7].text | Abgedeckt in den Kühlschrank. | Entwurf |
| Arbeitsplan „Über Nacht“ · 080 · Dauer · br-02-vollkornbrot.md › plans.nacht.steps[7].duration | 12–14 h | Entwurf |
| Arbeitsplan „Über Nacht“ · Phase ab 090 · br-02-vollkornbrot.md › plans.nacht.steps[8].phase | Tag 2 | Entwurf |
| Arbeitsplan „Über Nacht“ · 090 · Arbeitsgang (Backschritt, bekommt bei anderer Menge den Zusatz aus „Überall“) · br-02-vollkornbrot.md › plans.nacht.steps[8].text | Topf 50 min bei 250 °C vorheizen. Den Teig direkt aus dem Kühlschrank stürzen, leicht bemehlen und oben etwa 1 cm tief schräg einschneiden. 20 min mit Deckel bei 250 °C, dann 25–30 min ohne Deckel bei 220 °C. | Entwurf |
| Arbeitsplan „Über Nacht“ · 090 · Dauer · br-02-vollkornbrot.md › plans.nacht.steps[8].duration | 1,5 h | Entwurf |
| Arbeitsplan „Über Nacht“ · 100 · Arbeitsgang · br-02-vollkornbrot.md › plans.nacht.steps[9].text | Mindestens 2 h auf dem Gitter auskühlen lassen. | Entwurf |
| Arbeitsplan „Über Nacht“ · 100 · Dauer · br-02-vollkornbrot.md › plans.nacht.steps[9].duration | 2 h | Entwurf |
| Arbeitsplan „An einem Tag“ · Phase ab 010 · br-02-vollkornbrot.md › plans.tag.steps[0].phase | Morgens | Entwurf |
| Arbeitsplan „An einem Tag“ · 010 · Arbeitsgang · br-02-vollkornbrot.md › plans.tag.steps[0].text | Starter füttern, etwas mehr ansetzen als das Rezept braucht (so bleibt genug für einen frischen Starter übrig), warten bis er verdoppelt ist. | Entwurf |
| Arbeitsplan „An einem Tag“ · 010 · Dauer · br-02-vollkornbrot.md › plans.tag.steps[0].duration | 3–6 h | Entwurf |
| Arbeitsplan „An einem Tag“ · Phase ab 020 · br-02-vollkornbrot.md › plans.tag.steps[1].phase | Mittags | Entwurf |
| Arbeitsplan „An einem Tag“ · 020 · Arbeitsgang · br-02-vollkornbrot.md › plans.tag.steps[1].text | Mehl und Wasser mischen und ruhen lassen (Autolyse). Starter und Salz kommen noch nicht dazu. | Entwurf |
| Arbeitsplan „An einem Tag“ · 020 · Dauer · br-02-vollkornbrot.md › plans.tag.steps[1].duration | 45 min | Entwurf |
| Arbeitsplan „An einem Tag“ · 020 · Randnotiz · br-02-vollkornbrot.md › plans.tag.steps[1].note | autolyse lasse ich meistens weg. starter kommt bei mir direkt mit rein. | Entwurf |
| Arbeitsplan „An einem Tag“ · 030 · Arbeitsgang · br-02-vollkornbrot.md › plans.tag.steps[2].text | Starter einarbeiten und 30 min ruhen lassen. | Entwurf |
| Arbeitsplan „An einem Tag“ · 030 · Dauer · br-02-vollkornbrot.md › plans.tag.steps[2].duration | 30 min | Entwurf |
| Arbeitsplan „An einem Tag“ · 040 · Arbeitsgang · br-02-vollkornbrot.md › plans.tag.steps[3].text | Salz einarbeiten und 30 min ruhen lassen. Wenn der Teig sehr fest ist, gebe ich mit dem Salz noch 10–15 g Wasser dazu. | Entwurf |
| Arbeitsplan „An einem Tag“ · 040 · Dauer · br-02-vollkornbrot.md › plans.tag.steps[3].duration | 30 min | Entwurf |
| Arbeitsplan „An einem Tag“ · 040 · Randnotiz · br-02-vollkornbrot.md › plans.tag.steps[3].note | das salz gebe ich meistens direkt vor dem ersten falten dazu. das verteilt sich dann schon. | Entwurf |
| Arbeitsplan „An einem Tag“ · Phase ab 050 · br-02-vollkornbrot.md › plans.tag.steps[4].phase | Nachmittags | Entwurf |
| Arbeitsplan „An einem Tag“ · 050 · Arbeitsgang · br-02-vollkornbrot.md › plans.tag.steps[4].text | Stockgare mit 3 sanften Runden Dehnen und Falten im Abstand von 30 min, pro Runde 4 Züge. Dann weiter gehen lassen bis etwa +30–40 % Volumen. Ab dem Starter gerechnet sind das etwa 4–5 h. | Entwurf |
| Arbeitsplan „An einem Tag“ · 050 · Dauer · br-02-vollkornbrot.md › plans.tag.steps[4].duration | 3–4 h | Entwurf |
| Arbeitsplan „An einem Tag“ · Phase ab 060 · br-02-vollkornbrot.md › plans.tag.steps[5].phase | Abends | Entwurf |
| Arbeitsplan „An einem Tag“ · 060 · Arbeitsgang · br-02-vollkornbrot.md › plans.tag.steps[5].text | Vorformen und 20 min offen ruhen lassen. Dann falten, aufrollen und mit der Naht nach unten auf der unbemehlten Fläche zu dir ziehen, bis die Oberfläche straff ist. Mit der Naht nach oben in den bemehlten Gärkorb legen. | Entwurf |
| Arbeitsplan „An einem Tag“ · 060 · Dauer · br-02-vollkornbrot.md › plans.tag.steps[5].duration | 40 min | Entwurf |
| Arbeitsplan „An einem Tag“ · 060 · Randnotiz · br-02-vollkornbrot.md › plans.tag.steps[5].note | gärkorb großzügig bemehlen | Entwurf |
| Arbeitsplan „An einem Tag“ · 070 · Arbeitsgang · br-02-vollkornbrot.md › plans.tag.steps[6].text | Stückgare im Gärkorb bei Raumtemperatur. Vollkorn gärt schneller, also früh prüfen. | Entwurf |
| Arbeitsplan „An einem Tag“ · 070 · Dauer · br-02-vollkornbrot.md › plans.tag.steps[6].duration | ca. 1 h | Entwurf |
| Arbeitsplan „An einem Tag“ · 080 · Arbeitsgang · br-02-vollkornbrot.md › plans.tag.steps[7].text | Topf 50 min bei 250 °C vorheizen (Start noch während der Stückgare). | Entwurf |
| Arbeitsplan „An einem Tag“ · 080 · Dauer · br-02-vollkornbrot.md › plans.tag.steps[7].duration | 50 min | Entwurf |
| Arbeitsplan „An einem Tag“ · 090 · Arbeitsgang (Backschritt, bekommt bei anderer Menge den Zusatz aus „Überall“) · br-02-vollkornbrot.md › plans.tag.steps[8].text | Den Teig stürzen, leicht bemehlen und oben etwa 1 cm tief schräg einschneiden. 20 min mit Deckel bei 250 °C, dann 25–30 min ohne Deckel bei 220 °C. | Entwurf |
| Arbeitsplan „An einem Tag“ · 090 · Dauer · br-02-vollkornbrot.md › plans.tag.steps[8].duration | 45–50 min | Entwurf |
| Arbeitsplan „An einem Tag“ · 100 · Arbeitsgang · br-02-vollkornbrot.md › plans.tag.steps[9].text | Mindestens 2 h auf dem Gitter auskühlen lassen. | Entwurf |
| Arbeitsplan „An einem Tag“ · 100 · Dauer · br-02-vollkornbrot.md › plans.tag.steps[9].duration | 2 h | Entwurf |
| Zeitplan „Über Nacht“ · Tagesnamen unter der Leiste (aus dem Start vorabend 21:00) · br-02-vollkornbrot.md › plans.nacht.schedule.start | vorabend / tag 1 / tag 2 | fertig |
| Zeitplan „Über Nacht“ · Abschnitt 1 (Name / Dauer) · br-02-vollkornbrot.md › plans.nacht.schedule.segments[0] | starter / über nacht | Entwurf |
| Zeitplan „Über Nacht“ · Abschnitt 2 (Name / Dauer) · br-02-vollkornbrot.md › plans.nacht.schedule.segments[1] | starter / 3–6 h | Entwurf |
| Zeitplan „Über Nacht“ · Abschnitt 3 (Name / Dauer) · br-02-vollkornbrot.md › plans.nacht.schedule.segments[2] | autolyse / 45 min | Entwurf |
| Zeitplan „Über Nacht“ · Abschnitt 4 (Name / Dauer) · br-02-vollkornbrot.md › plans.nacht.schedule.segments[3] | stockgare / 4–5 h | Entwurf |
| Zeitplan „Über Nacht“ · Abschnitt 5 (Name / Dauer) · br-02-vollkornbrot.md › plans.nacht.schedule.segments[4] | formen / 40 min | Entwurf |
| Zeitplan „Über Nacht“ · Abschnitt 6 (Name / Dauer) · br-02-vollkornbrot.md › plans.nacht.schedule.segments[5] | kühlschrank / 12–14 h | Entwurf |
| Zeitplan „Über Nacht“ · Abschnitt 7 (Name / Dauer) · br-02-vollkornbrot.md › plans.nacht.schedule.segments[6] | ofen / 45–50 min | Entwurf |
| Zeitplan „Über Nacht“ · Abschnitt 8 (Name / Dauer) · br-02-vollkornbrot.md › plans.nacht.schedule.segments[7] | auskühlen / 2 h | Entwurf |
| Zeitplan „Über Nacht“ · Handgriff 1 · br-02-vollkornbrot.md › plans.nacht.schedule.notes[0] | starter raus, füttern | Entwurf |
| Zeitplan „Über Nacht“ · Handgriff 2 · br-02-vollkornbrot.md › plans.nacht.schedule.notes[1] | nochmal füttern | Entwurf |
| Zeitplan „Über Nacht“ · Handgriff 3 · br-02-vollkornbrot.md › plans.nacht.schedule.notes[2] | mehl + wasser mischen | Entwurf |
| Zeitplan „Über Nacht“ · Handgriff 4 · br-02-vollkornbrot.md › plans.nacht.schedule.notes[3] | starter + salz rein | Entwurf |
| Zeitplan „Über Nacht“ · Handgriff 5 · br-02-vollkornbrot.md › plans.nacht.schedule.notes[4] | sanft falten | Entwurf |
| Zeitplan „Über Nacht“ · Handgriff 6 · br-02-vollkornbrot.md › plans.nacht.schedule.notes[5] | formen | Entwurf |
| Zeitplan „Über Nacht“ · Handgriff 7 · br-02-vollkornbrot.md › plans.nacht.schedule.notes[6] | ofen vorheizen | Entwurf |
| Zeitplan „Über Nacht“ · Handgriff 8 · br-02-vollkornbrot.md › plans.nacht.schedule.notes[7] | einschneiden, ab in den ofen | Entwurf |
| Zeitplan „An einem Tag“ · Tagesnamen unter der Leiste (aus dem Start tag 1 09:30) · br-02-vollkornbrot.md › plans.tag.schedule.start | tag 1 | fertig |
| Zeitplan „An einem Tag“ · Abschnitt 1 (Name / Dauer) · br-02-vollkornbrot.md › plans.tag.schedule.segments[0] | starter / 3–6 h | Entwurf |
| Zeitplan „An einem Tag“ · Abschnitt 2 (Name / Dauer) · br-02-vollkornbrot.md › plans.tag.schedule.segments[1] | autolyse / 45 min | Entwurf |
| Zeitplan „An einem Tag“ · Abschnitt 3 (Name / Dauer) · br-02-vollkornbrot.md › plans.tag.schedule.segments[2] | stockgare / 4–5 h | Entwurf |
| Zeitplan „An einem Tag“ · Abschnitt 4 (Name / Dauer) · br-02-vollkornbrot.md › plans.tag.schedule.segments[3] | formen / 40 min | Entwurf |
| Zeitplan „An einem Tag“ · Abschnitt 5 (Name / Dauer) · br-02-vollkornbrot.md › plans.tag.schedule.segments[4] | stückgare / ca. 1 h | Entwurf |
| Zeitplan „An einem Tag“ · Abschnitt 6 (Name / Dauer) · br-02-vollkornbrot.md › plans.tag.schedule.segments[5] | ofen / 45–50 min | Entwurf |
| Zeitplan „An einem Tag“ · Abschnitt 7 (Name / Dauer) · br-02-vollkornbrot.md › plans.tag.schedule.segments[6] | auskühlen / 2 h | Entwurf |
| Zeitplan „An einem Tag“ · Handgriff 1 · br-02-vollkornbrot.md › plans.tag.schedule.notes[0] | starter füttern | Entwurf |
| Zeitplan „An einem Tag“ · Handgriff 2 · br-02-vollkornbrot.md › plans.tag.schedule.notes[1] | mehl + wasser mischen | Entwurf |
| Zeitplan „An einem Tag“ · Handgriff 3 · br-02-vollkornbrot.md › plans.tag.schedule.notes[2] | starter + salz rein | Entwurf |
| Zeitplan „An einem Tag“ · Handgriff 4 · br-02-vollkornbrot.md › plans.tag.schedule.notes[3] | sanft falten | Entwurf |
| Zeitplan „An einem Tag“ · Handgriff 5 · br-02-vollkornbrot.md › plans.tag.schedule.notes[4] | formen | Entwurf |
| Zeitplan „An einem Tag“ · Handgriff 6 · br-02-vollkornbrot.md › plans.tag.schedule.notes[5] | ofen vorheizen | Entwurf |
| Zeitplan „An einem Tag“ · Handgriff 7 · br-02-vollkornbrot.md › plans.tag.schedule.notes[6] | einschneiden, ab in den ofen | Entwurf |
| PDF-Bereich · Vorschaubild, vorgelesen · rezepte/[slug].astro | Vorschau: erste Seite des Rezept-PDFs Vollkornbrot | fertig |
| Knopf „Was ich gelernt habe“ (Seitenleiste, mobil nach dem Arbeitsplan) · LessonsLink.astro | ? / Was ich gelernt habe → | fertig |

## BR-03 Roggenmischbrot

Seite /rezepte/br-03-roggenmischbrot/ (noch nicht veröffentlicht, Marke „entwurf“). Quelle: br-03-roggenmischbrot.md.

130 Texte: 19 fertig, 109 Entwurf, 2 TODO(valentin).

| Ort/Feld | Aktueller Text | Status |
| --- | --- | --- |
| Browser-Tab und Link-Vorschau · Titel · BaseLayout.astro | Roggenmischbrot · pH4 | fertig |
| Suchmaschinen und Link-Vorschau · Beschreibung · br-03-roggenmischbrot.md › subtitle | 20 % Roggen. Etwas säuerlicher, kräftiger und bleibt länger frisch. | Entwurf |
| Link-Vorschau-Bild · Code / Titel / Zeile · og/[slug].astro | BR-03 / Roggenmischbrot / BR-03 · über nacht · ca. 23 h | fertig |
| Hero · Code · br-03-roggenmischbrot.md › code | BR-03 | fertig |
| Hero · Titel (auch Navigation, Rezeptliste, Schriftfeld) · br-03-roggenmischbrot.md › title | Roggenmischbrot | fertig |
| Hero · Untertitel · br-03-roggenmischbrot.md › subtitle | 20 % Roggen. Etwas säuerlicher, kräftiger und bleibt länger frisch. | Entwurf |
| Hero · Zeile unter dem Untertitel, Plan „Über Nacht“ · br-03-roggenmischbrot.md › plans.nacht.duration | ca. 23 h | Entwurf |
| Hero · Zeile unter dem Untertitel, Plan „An einem Tag“ · br-03-roggenmischbrot.md › plans.tag.duration | ca. 11 h | Entwurf |
| Hero · Foto fehlt noch (Platzhalter) · PhotoPlaceholder.astro | foto folgt | fertig |
| Hero · Maßlinie · br-03-roggenmischbrot.md › loaf.sizePlaceholder | TODO(valentin): maße | TODO(valentin) |
| Hero · Maßlinie, vorgelesen · rezepte/[slug].astro | Laib, TODO(valentin): maße | TODO(valentin) |
| Umschalter mehl · Option 1 (Name / Mehle, Name ist Arbeitstitel) · br-03-roggenmischbrot.md › variants[0].label, flours | Mischbrot / 550 S-Fit | Entwurf |
| Umschalter mehl · Option 2 (Name / Mehle, Name ist Arbeitstitel) · br-03-roggenmischbrot.md › variants[1].label, flours | Bauernbrot / 1050 | Entwurf |
| Mehl-Variante „Mischbrot“ · Marke unter dem Umschalter · rezepte/[slug].astro | noch nicht gebacken | fertig |
| Mehl-Variante „Mischbrot“ · Hinweis unter dem Umschalter · br-03-roggenmischbrot.md › variants[0].note | Geht auch mit 230 g Weizenmehl T65 und 230 g Weizenmehl T55, gleiche Wassermenge. | Entwurf |
| Mehl-Variante „Bauernbrot“ · Marke unter dem Umschalter · rezepte/[slug].astro | noch nicht gebacken | fertig |
| Mehl-Variante „Bauernbrot“ · Hinweis unter dem Umschalter · br-03-roggenmischbrot.md › variants[1].note | 10 g mehr Wasser, weil das 1050 mehr bindet. Stockgare eher 4–4,5 h, 1050 und Roggen gären zusammen schneller. Früh die Fingerprobe machen. | Entwurf |
| Umschalter plan · Option 1 · br-03-roggenmischbrot.md › plans.nacht.label | Über Nacht | fertig |
| Umschalter plan · Option 2 · br-03-roggenmischbrot.md › plans.tag.label | An einem Tag | fertig |
| Stückliste · Kopf rechts (Ertrag) · br-03-roggenmischbrot.md › loaf.yieldLabel | 1 laib | fertig |
| Stückliste „Mischbrot“ · Pos. 01 (Menge / Zutat) · br-03-roggenmischbrot.md › variants[0].ingredients[0] | 460 g / Weizenmehl 550 S-Fit | Entwurf |
| Stückliste „Mischbrot“ · Pos. 02 (Menge / Zutat) · br-03-roggenmischbrot.md › variants[0].ingredients[1] | 115 g / Roggenvollkornmehl | Entwurf |
| Stückliste „Mischbrot“ · Pos. 03 (Menge / Zutat) · br-03-roggenmischbrot.md › variants[0].ingredients[2] | 390 g / Wasser | Entwurf |
| Stückliste „Mischbrot“ · Pos. 04 (Menge / Zutat) · br-03-roggenmischbrot.md › variants[0].ingredients[3] | 120 g / Starter | Entwurf |
| Stückliste „Mischbrot“ · Pos. 05 (Menge / Zutat) · br-03-roggenmischbrot.md › variants[0].ingredients[4] | 11 g / Salz | Entwurf |
| Stückliste „Bauernbrot“ · Pos. 01 (Menge / Zutat) · br-03-roggenmischbrot.md › variants[1].ingredients[0] | 460 g / Weizenmehl Type 1050 | Entwurf |
| Stückliste „Bauernbrot“ · Pos. 02 (Menge / Zutat) · br-03-roggenmischbrot.md › variants[1].ingredients[1] | 115 g / Roggenvollkornmehl | Entwurf |
| Stückliste „Bauernbrot“ · Pos. 03 (Menge / Zutat) · br-03-roggenmischbrot.md › variants[1].ingredients[2] | 400 g / Wasser | Entwurf |
| Stückliste „Bauernbrot“ · Pos. 04 (Menge / Zutat) · br-03-roggenmischbrot.md › variants[1].ingredients[3] | 120 g / Starter | Entwurf |
| Stückliste „Bauernbrot“ · Pos. 05 (Menge / Zutat) · br-03-roggenmischbrot.md › variants[1].ingredients[4] | 11 g / Salz | Entwurf |
| Stückliste · Fußzeile (Gärkorb/Form) · br-03-roggenmischbrot.md › loaf.basket | gärkorb oval 30 cm | Entwurf |
| Schriftfeld · plan, nur Desktop („Über Nacht“) · br-03-roggenmischbrot.md › plans.nacht.label | Über Nacht | fertig |
| Schriftfeld · dauer, nur Desktop („Über Nacht“) · br-03-roggenmischbrot.md › plans.nacht.duration | ca. 23 h | Entwurf |
| Schriftfeld · plan, nur Desktop („An einem Tag“) · br-03-roggenmischbrot.md › plans.tag.label | An einem Tag | fertig |
| Schriftfeld · dauer, nur Desktop („An einem Tag“) · br-03-roggenmischbrot.md › plans.tag.duration | ca. 11 h | Entwurf |
| Schriftfeld · stand (Datum der letzten Änderung, automatisch aus Git) · recipeStand.ts | 12/2026 | fertig |
| Krume · Foto fehlt noch (Platzhalter) · PhotoPlaceholder.astro | foto folgt | fertig |
| Krume · Bildunterschrift rechts · rezepte/[slug].astro | krume · Roggenmischbrot | fertig |
| Arbeitsplan „Über Nacht“ · Phase ab 010 · br-03-roggenmischbrot.md › plans.nacht.steps[0].phase | Vorabend | Entwurf |
| Arbeitsplan „Über Nacht“ · 010 · Arbeitsgang · br-03-roggenmischbrot.md › plans.nacht.steps[0].text | Starter aus dem Kühlschrank nehmen und füttern. | Entwurf |
| Arbeitsplan „Über Nacht“ · 010 · Dauer · br-03-roggenmischbrot.md › plans.nacht.steps[0].duration | 5 min | Entwurf |
| Arbeitsplan „Über Nacht“ · Phase ab 020 · br-03-roggenmischbrot.md › plans.nacht.steps[1].phase | Morgens | Entwurf |
| Arbeitsplan „Über Nacht“ · 020 · Arbeitsgang · br-03-roggenmischbrot.md › plans.nacht.steps[1].text | Starter füttern, etwas mehr ansetzen als das Rezept braucht (so bleibt genug für einen frischen Starter übrig), warten bis er verdoppelt ist. | Entwurf |
| Arbeitsplan „Über Nacht“ · 020 · Dauer · br-03-roggenmischbrot.md › plans.nacht.steps[1].duration | 3–6 h | Entwurf |
| Arbeitsplan „Über Nacht“ · Phase ab 030 · br-03-roggenmischbrot.md › plans.nacht.steps[2].phase | Mittags | Entwurf |
| Arbeitsplan „Über Nacht“ · 030 · Arbeitsgang · br-03-roggenmischbrot.md › plans.nacht.steps[2].text | Mehl und Wasser mischen und ruhen lassen (Autolyse). Starter und Salz kommen noch nicht dazu. | Entwurf |
| Arbeitsplan „Über Nacht“ · 030 · Dauer · br-03-roggenmischbrot.md › plans.nacht.steps[2].duration | 45 min | Entwurf |
| Arbeitsplan „Über Nacht“ · 030 · Randnotiz · br-03-roggenmischbrot.md › plans.nacht.steps[2].note | autolyse lasse ich meistens weg. starter kommt bei mir direkt mit rein. | Entwurf |
| Arbeitsplan „Über Nacht“ · 040 · Arbeitsgang · br-03-roggenmischbrot.md › plans.nacht.steps[3].text | Starter einarbeiten und 30 min ruhen lassen. | Entwurf |
| Arbeitsplan „Über Nacht“ · 040 · Dauer · br-03-roggenmischbrot.md › plans.nacht.steps[3].duration | 30 min | Entwurf |
| Arbeitsplan „Über Nacht“ · 050 · Arbeitsgang · br-03-roggenmischbrot.md › plans.nacht.steps[4].text | Salz einarbeiten und 30 min ruhen lassen. | Entwurf |
| Arbeitsplan „Über Nacht“ · 050 · Dauer · br-03-roggenmischbrot.md › plans.nacht.steps[4].duration | 30 min | Entwurf |
| Arbeitsplan „Über Nacht“ · 050 · Randnotiz · br-03-roggenmischbrot.md › plans.nacht.steps[4].note | das salz gebe ich meistens direkt vor dem ersten falten dazu. das verteilt sich dann schon. | Entwurf |
| Arbeitsplan „Über Nacht“ · Phase ab 060 · br-03-roggenmischbrot.md › plans.nacht.steps[5].phase | Nachmittags | Entwurf |
| Arbeitsplan „Über Nacht“ · 060 · Arbeitsgang · br-03-roggenmischbrot.md › plans.nacht.steps[5].text | Stockgare mit 3–4 sanften Runden Dehnen und Falten im Abstand von 30 min, pro Runde 4 Züge. Ab dem Starter gerechnet dauert sie etwa 4,5–5 h, also 30–60 min kürzer als beim Weizenbrot. Der Teig riecht säuerlicher, das ist normal. | Entwurf |
| Arbeitsplan „Über Nacht“ · 060 · Dauer · br-03-roggenmischbrot.md › plans.nacht.steps[5].duration | 3,5–4 h | Entwurf |
| Arbeitsplan „Über Nacht“ · 060 · Randnotiz · br-03-roggenmischbrot.md › plans.nacht.steps[5].note | mit nassen händen arbeiten, roggen macht den teig klebriger. | Entwurf |
| Arbeitsplan „Über Nacht“ · Phase ab 070 · br-03-roggenmischbrot.md › plans.nacht.steps[6].phase | Abends | Entwurf |
| Arbeitsplan „Über Nacht“ · 070 · Arbeitsgang · br-03-roggenmischbrot.md › plans.nacht.steps[6].text | Vorformen und 20 min offen ruhen lassen. Dann falten, aufrollen und mit der Naht nach unten auf der unbemehlten Fläche zu dir ziehen, bis die Oberfläche straff ist. Mit der Naht nach oben in den bemehlten Gärkorb legen. | Entwurf |
| Arbeitsplan „Über Nacht“ · 070 · Dauer · br-03-roggenmischbrot.md › plans.nacht.steps[6].duration | 40 min | Entwurf |
| Arbeitsplan „Über Nacht“ · 070 · Randnotiz · br-03-roggenmischbrot.md › plans.nacht.steps[6].note | gärkorb großzügig bemehlen | Entwurf |
| Arbeitsplan „Über Nacht“ · 080 · Arbeitsgang · br-03-roggenmischbrot.md › plans.nacht.steps[7].text | Abgedeckt in den Kühlschrank. | Entwurf |
| Arbeitsplan „Über Nacht“ · 080 · Dauer · br-03-roggenmischbrot.md › plans.nacht.steps[7].duration | 12–14 h | Entwurf |
| Arbeitsplan „Über Nacht“ · Phase ab 090 · br-03-roggenmischbrot.md › plans.nacht.steps[8].phase | Tag 2 | Entwurf |
| Arbeitsplan „Über Nacht“ · 090 · Arbeitsgang (Backschritt, bekommt bei anderer Menge den Zusatz aus „Überall“) · br-03-roggenmischbrot.md › plans.nacht.steps[8].text | Topf 50 min bei 250 °C vorheizen. Den Teig direkt aus dem Kühlschrank stürzen, leicht bemehlen und oben etwa 1 cm tief schräg einschneiden. 15–20 min mit Deckel bei 250 °C, dann 25–30 min ohne Deckel bei 220 °C. Die letzten 10 min backe ich ohne Topf direkt auf dem Rost. | Entwurf |
| Arbeitsplan „Über Nacht“ · 090 · Dauer · br-03-roggenmischbrot.md › plans.nacht.steps[8].duration | 1,5 h | Entwurf |
| Arbeitsplan „Über Nacht“ · 100 · Arbeitsgang · br-03-roggenmischbrot.md › plans.nacht.steps[9].text | Mindestens 2 h auf dem Gitter auskühlen lassen. | Entwurf |
| Arbeitsplan „Über Nacht“ · 100 · Dauer · br-03-roggenmischbrot.md › plans.nacht.steps[9].duration | 2 h | Entwurf |
| Arbeitsplan „An einem Tag“ · Phase ab 010 · br-03-roggenmischbrot.md › plans.tag.steps[0].phase | Morgens | Entwurf |
| Arbeitsplan „An einem Tag“ · 010 · Arbeitsgang · br-03-roggenmischbrot.md › plans.tag.steps[0].text | Starter füttern, etwas mehr ansetzen als das Rezept braucht (so bleibt genug für einen frischen Starter übrig), warten bis er verdoppelt ist. | Entwurf |
| Arbeitsplan „An einem Tag“ · 010 · Dauer · br-03-roggenmischbrot.md › plans.tag.steps[0].duration | 3–6 h | Entwurf |
| Arbeitsplan „An einem Tag“ · Phase ab 020 · br-03-roggenmischbrot.md › plans.tag.steps[1].phase | Mittags | Entwurf |
| Arbeitsplan „An einem Tag“ · 020 · Arbeitsgang · br-03-roggenmischbrot.md › plans.tag.steps[1].text | Mehl und Wasser mischen und ruhen lassen (Autolyse). Starter und Salz kommen noch nicht dazu. | Entwurf |
| Arbeitsplan „An einem Tag“ · 020 · Dauer · br-03-roggenmischbrot.md › plans.tag.steps[1].duration | 45 min | Entwurf |
| Arbeitsplan „An einem Tag“ · 020 · Randnotiz · br-03-roggenmischbrot.md › plans.tag.steps[1].note | autolyse lasse ich meistens weg. starter kommt bei mir direkt mit rein. | Entwurf |
| Arbeitsplan „An einem Tag“ · 030 · Arbeitsgang · br-03-roggenmischbrot.md › plans.tag.steps[2].text | Starter einarbeiten und 30 min ruhen lassen. | Entwurf |
| Arbeitsplan „An einem Tag“ · 030 · Dauer · br-03-roggenmischbrot.md › plans.tag.steps[2].duration | 30 min | Entwurf |
| Arbeitsplan „An einem Tag“ · 040 · Arbeitsgang · br-03-roggenmischbrot.md › plans.tag.steps[3].text | Salz einarbeiten und 30 min ruhen lassen. | Entwurf |
| Arbeitsplan „An einem Tag“ · 040 · Dauer · br-03-roggenmischbrot.md › plans.tag.steps[3].duration | 30 min | Entwurf |
| Arbeitsplan „An einem Tag“ · 040 · Randnotiz · br-03-roggenmischbrot.md › plans.tag.steps[3].note | das salz gebe ich meistens direkt vor dem ersten falten dazu. das verteilt sich dann schon. | Entwurf |
| Arbeitsplan „An einem Tag“ · Phase ab 050 · br-03-roggenmischbrot.md › plans.tag.steps[4].phase | Nachmittags | Entwurf |
| Arbeitsplan „An einem Tag“ · 050 · Arbeitsgang · br-03-roggenmischbrot.md › plans.tag.steps[4].text | Stockgare mit 3–4 sanften Runden Dehnen und Falten im Abstand von 30 min, pro Runde 4 Züge. Ab dem Starter gerechnet dauert sie etwa 4,5–5 h, also 30–60 min kürzer als beim Weizenbrot. Der Teig riecht säuerlicher, das ist normal. | Entwurf |
| Arbeitsplan „An einem Tag“ · 050 · Dauer · br-03-roggenmischbrot.md › plans.tag.steps[4].duration | 3,5–4 h | Entwurf |
| Arbeitsplan „An einem Tag“ · 050 · Randnotiz · br-03-roggenmischbrot.md › plans.tag.steps[4].note | mit nassen händen arbeiten, roggen macht den teig klebriger. | Entwurf |
| Arbeitsplan „An einem Tag“ · Phase ab 060 · br-03-roggenmischbrot.md › plans.tag.steps[5].phase | Abends | Entwurf |
| Arbeitsplan „An einem Tag“ · 060 · Arbeitsgang · br-03-roggenmischbrot.md › plans.tag.steps[5].text | Vorformen und 20 min offen ruhen lassen. Dann falten, aufrollen und mit der Naht nach unten auf der unbemehlten Fläche zu dir ziehen, bis die Oberfläche straff ist. Mit der Naht nach oben in den bemehlten Gärkorb legen. | Entwurf |
| Arbeitsplan „An einem Tag“ · 060 · Dauer · br-03-roggenmischbrot.md › plans.tag.steps[5].duration | 40 min | Entwurf |
| Arbeitsplan „An einem Tag“ · 060 · Randnotiz · br-03-roggenmischbrot.md › plans.tag.steps[5].note | gärkorb großzügig bemehlen | Entwurf |
| Arbeitsplan „An einem Tag“ · 070 · Arbeitsgang · br-03-roggenmischbrot.md › plans.tag.steps[6].text | Stückgare im Gärkorb bei Raumtemperatur. | Entwurf |
| Arbeitsplan „An einem Tag“ · 070 · Dauer · br-03-roggenmischbrot.md › plans.tag.steps[6].duration | ca. 1 h | Entwurf |
| Arbeitsplan „An einem Tag“ · 080 · Arbeitsgang · br-03-roggenmischbrot.md › plans.tag.steps[7].text | Topf 50 min bei 250 °C vorheizen (Start noch während der Stückgare). | Entwurf |
| Arbeitsplan „An einem Tag“ · 080 · Dauer · br-03-roggenmischbrot.md › plans.tag.steps[7].duration | 50 min | Entwurf |
| Arbeitsplan „An einem Tag“ · 090 · Arbeitsgang (Backschritt, bekommt bei anderer Menge den Zusatz aus „Überall“) · br-03-roggenmischbrot.md › plans.tag.steps[8].text | Den Teig stürzen, leicht bemehlen und oben etwa 1 cm tief schräg einschneiden. 15–20 min mit Deckel bei 250 °C, dann 25–30 min ohne Deckel bei 220 °C. Die letzten 10 min backe ich ohne Topf direkt auf dem Rost. | Entwurf |
| Arbeitsplan „An einem Tag“ · 090 · Dauer · br-03-roggenmischbrot.md › plans.tag.steps[8].duration | 40–50 min | Entwurf |
| Arbeitsplan „An einem Tag“ · 100 · Arbeitsgang · br-03-roggenmischbrot.md › plans.tag.steps[9].text | Mindestens 2 h auf dem Gitter auskühlen lassen. | Entwurf |
| Arbeitsplan „An einem Tag“ · 100 · Dauer · br-03-roggenmischbrot.md › plans.tag.steps[9].duration | 2 h | Entwurf |
| Zeitplan „Über Nacht“ · Tagesnamen unter der Leiste (aus dem Start vorabend 21:00) · br-03-roggenmischbrot.md › plans.nacht.schedule.start | vorabend / tag 1 / tag 2 | fertig |
| Zeitplan „Über Nacht“ · Abschnitt 1 (Name / Dauer) · br-03-roggenmischbrot.md › plans.nacht.schedule.segments[0] | starter / über nacht | Entwurf |
| Zeitplan „Über Nacht“ · Abschnitt 2 (Name / Dauer) · br-03-roggenmischbrot.md › plans.nacht.schedule.segments[1] | starter / 3–6 h | Entwurf |
| Zeitplan „Über Nacht“ · Abschnitt 3 (Name / Dauer) · br-03-roggenmischbrot.md › plans.nacht.schedule.segments[2] | autolyse / 45 min | Entwurf |
| Zeitplan „Über Nacht“ · Abschnitt 4 (Name / Dauer) · br-03-roggenmischbrot.md › plans.nacht.schedule.segments[3] | stockgare / 4,5–5 h | Entwurf |
| Zeitplan „Über Nacht“ · Abschnitt 5 (Name / Dauer) · br-03-roggenmischbrot.md › plans.nacht.schedule.segments[4] | formen / 40 min | Entwurf |
| Zeitplan „Über Nacht“ · Abschnitt 6 (Name / Dauer) · br-03-roggenmischbrot.md › plans.nacht.schedule.segments[5] | kühlschrank / 12–14 h | Entwurf |
| Zeitplan „Über Nacht“ · Abschnitt 7 (Name / Dauer) · br-03-roggenmischbrot.md › plans.nacht.schedule.segments[6] | ofen / 40–50 min | Entwurf |
| Zeitplan „Über Nacht“ · Abschnitt 8 (Name / Dauer) · br-03-roggenmischbrot.md › plans.nacht.schedule.segments[7] | auskühlen / 2 h | Entwurf |
| Zeitplan „Über Nacht“ · Handgriff 1 · br-03-roggenmischbrot.md › plans.nacht.schedule.notes[0] | starter raus, füttern | Entwurf |
| Zeitplan „Über Nacht“ · Handgriff 2 · br-03-roggenmischbrot.md › plans.nacht.schedule.notes[1] | nochmal füttern | Entwurf |
| Zeitplan „Über Nacht“ · Handgriff 3 · br-03-roggenmischbrot.md › plans.nacht.schedule.notes[2] | mehl + wasser mischen | Entwurf |
| Zeitplan „Über Nacht“ · Handgriff 4 · br-03-roggenmischbrot.md › plans.nacht.schedule.notes[3] | starter + salz rein | Entwurf |
| Zeitplan „Über Nacht“ · Handgriff 5 · br-03-roggenmischbrot.md › plans.nacht.schedule.notes[4] | sanft falten | Entwurf |
| Zeitplan „Über Nacht“ · Handgriff 6 · br-03-roggenmischbrot.md › plans.nacht.schedule.notes[5] | formen | Entwurf |
| Zeitplan „Über Nacht“ · Handgriff 7 · br-03-roggenmischbrot.md › plans.nacht.schedule.notes[6] | ofen vorheizen | Entwurf |
| Zeitplan „Über Nacht“ · Handgriff 8 · br-03-roggenmischbrot.md › plans.nacht.schedule.notes[7] | einschneiden, ab in den ofen | Entwurf |
| Zeitplan „An einem Tag“ · Tagesnamen unter der Leiste (aus dem Start tag 1 09:30) · br-03-roggenmischbrot.md › plans.tag.schedule.start | tag 1 | fertig |
| Zeitplan „An einem Tag“ · Abschnitt 1 (Name / Dauer) · br-03-roggenmischbrot.md › plans.tag.schedule.segments[0] | starter / 3–6 h | Entwurf |
| Zeitplan „An einem Tag“ · Abschnitt 2 (Name / Dauer) · br-03-roggenmischbrot.md › plans.tag.schedule.segments[1] | autolyse / 45 min | Entwurf |
| Zeitplan „An einem Tag“ · Abschnitt 3 (Name / Dauer) · br-03-roggenmischbrot.md › plans.tag.schedule.segments[2] | stockgare / 4,5–5 h | Entwurf |
| Zeitplan „An einem Tag“ · Abschnitt 4 (Name / Dauer) · br-03-roggenmischbrot.md › plans.tag.schedule.segments[3] | formen / 40 min | Entwurf |
| Zeitplan „An einem Tag“ · Abschnitt 5 (Name / Dauer) · br-03-roggenmischbrot.md › plans.tag.schedule.segments[4] | stückgare / ca. 1 h | Entwurf |
| Zeitplan „An einem Tag“ · Abschnitt 6 (Name / Dauer) · br-03-roggenmischbrot.md › plans.tag.schedule.segments[5] | ofen / 40–50 min | Entwurf |
| Zeitplan „An einem Tag“ · Abschnitt 7 (Name / Dauer) · br-03-roggenmischbrot.md › plans.tag.schedule.segments[6] | auskühlen / 2 h | Entwurf |
| Zeitplan „An einem Tag“ · Handgriff 1 · br-03-roggenmischbrot.md › plans.tag.schedule.notes[0] | starter füttern | Entwurf |
| Zeitplan „An einem Tag“ · Handgriff 2 · br-03-roggenmischbrot.md › plans.tag.schedule.notes[1] | mehl + wasser mischen | Entwurf |
| Zeitplan „An einem Tag“ · Handgriff 3 · br-03-roggenmischbrot.md › plans.tag.schedule.notes[2] | starter + salz rein | Entwurf |
| Zeitplan „An einem Tag“ · Handgriff 4 · br-03-roggenmischbrot.md › plans.tag.schedule.notes[3] | sanft falten | Entwurf |
| Zeitplan „An einem Tag“ · Handgriff 5 · br-03-roggenmischbrot.md › plans.tag.schedule.notes[4] | formen | Entwurf |
| Zeitplan „An einem Tag“ · Handgriff 6 · br-03-roggenmischbrot.md › plans.tag.schedule.notes[5] | ofen vorheizen | Entwurf |
| Zeitplan „An einem Tag“ · Handgriff 7 · br-03-roggenmischbrot.md › plans.tag.schedule.notes[6] | einschneiden, ab in den ofen | Entwurf |
| PDF-Bereich · Vorschaubild, vorgelesen · rezepte/[slug].astro | Vorschau: erste Seite des Rezept-PDFs Roggenmischbrot | fertig |
| Knopf „Was ich gelernt habe“ (Seitenleiste, mobil nach dem Arbeitsplan) · LessonsLink.astro | ? / Was ich gelernt habe → | fertig |

## BR-04 Saatenbrot

Seite /rezepte/br-04-saatenbrot/ (noch nicht veröffentlicht, Marke „entwurf“). Quelle: br-04-saatenbrot.md.

132 Texte: 17 fertig, 113 Entwurf, 2 TODO(valentin).

| Ort/Feld | Aktueller Text | Status |
| --- | --- | --- |
| Browser-Tab und Link-Vorschau · Titel · BaseLayout.astro | Saatenbrot · pH4 | fertig |
| Suchmaschinen und Link-Vorschau · Beschreibung · br-04-saatenbrot.md › subtitle | Hanf und Leinsamen. Nussiges Aroma, saftige Krume und knusprige Leinsamen auf der Kruste. | Entwurf |
| Link-Vorschau-Bild · Code / Titel / Zeile · og/[slug].astro | BR-04 / Saatenbrot / BR-04 · über nacht · ca. 25 h | fertig |
| Hero · Code · br-04-saatenbrot.md › code | BR-04 | fertig |
| Hero · Titel (auch Navigation, Rezeptliste, Schriftfeld) · br-04-saatenbrot.md › title | Saatenbrot | fertig |
| Hero · Untertitel · br-04-saatenbrot.md › subtitle | Hanf und Leinsamen. Nussiges Aroma, saftige Krume und knusprige Leinsamen auf der Kruste. | Entwurf |
| Hero · Zeile unter dem Untertitel, Plan „Über Nacht“ · br-04-saatenbrot.md › plans.nacht.duration | ca. 25 h | Entwurf |
| Hero · Zeile unter dem Untertitel, Plan „An einem Tag“ · br-04-saatenbrot.md › plans.tag.duration | ca. 13 h | Entwurf |
| Hero · Foto fehlt noch (Platzhalter) · PhotoPlaceholder.astro | foto folgt | fertig |
| Hero · Maßlinie · br-04-saatenbrot.md › loaf.sizePlaceholder | TODO(valentin): maße | TODO(valentin) |
| Hero · Maßlinie, vorgelesen · rezepte/[slug].astro | Laib, TODO(valentin): maße | TODO(valentin) |
| Mehl-Variante (nur vorgelesen, Tabellenbeschriftung „Zutaten …“) · br-04-saatenbrot.md › variants[0].label | Standard | Entwurf |
| Umschalter plan · Option 1 · br-04-saatenbrot.md › plans.nacht.label | Über Nacht | fertig |
| Umschalter plan · Option 2 · br-04-saatenbrot.md › plans.tag.label | An einem Tag | fertig |
| Stückliste · Kopf rechts (Ertrag) · br-04-saatenbrot.md › loaf.yieldLabel | 1 laib | fertig |
| Stückliste · Pos. 01 (Menge / Zutat) · br-04-saatenbrot.md › variants[0].ingredients[0] | 475 g / Weizenmehl T65 | Entwurf |
| Stückliste · Pos. 02 (Menge / Zutat) · br-04-saatenbrot.md › variants[0].ingredients[1] | 100 g / Weizenvollkornmehl | Entwurf |
| Stückliste · Pos. 03 (Menge / Zutat) · br-04-saatenbrot.md › variants[0].ingredients[2] | 385 g / Wasser | Entwurf |
| Stückliste · Pos. 04 (Menge / Zutat) · br-04-saatenbrot.md › variants[0].ingredients[3] | 120 g / Starter | Entwurf |
| Stückliste · Pos. 05 (Menge / Zutat) · br-04-saatenbrot.md › variants[0].ingredients[4] | 11 g / Salz | Entwurf |
| Stückliste · Pos. 06 (Menge / Zutat) · br-04-saatenbrot.md › variants[0].ingredients[5] | 30 g / Leinsamen (Quellstück) | Entwurf |
| Stückliste · Pos. 07 (Menge / Zutat) · br-04-saatenbrot.md › variants[0].ingredients[6] | 60 g / Wasser, kochend (Quellstück) | Entwurf |
| Stückliste · Pos. 08 (Menge / Zutat) · br-04-saatenbrot.md › variants[0].ingredients[7] | 20 g / Hanfsamen | Entwurf |
| Stückliste · Pos. 09 (Menge / Zutat) · br-04-saatenbrot.md › variants[0].ingredients[8] | 1 Handvoll / Leinsamen für die Kruste | Entwurf |
| Stückliste · Fußzeile (Gärkorb/Form) · br-04-saatenbrot.md › loaf.basket | gärkorb oval 30 cm | Entwurf |
| Schriftfeld · plan, nur Desktop („Über Nacht“) · br-04-saatenbrot.md › plans.nacht.label | Über Nacht | fertig |
| Schriftfeld · dauer, nur Desktop („Über Nacht“) · br-04-saatenbrot.md › plans.nacht.duration | ca. 25 h | Entwurf |
| Schriftfeld · plan, nur Desktop („An einem Tag“) · br-04-saatenbrot.md › plans.tag.label | An einem Tag | fertig |
| Schriftfeld · dauer, nur Desktop („An einem Tag“) · br-04-saatenbrot.md › plans.tag.duration | ca. 13 h | Entwurf |
| Schriftfeld · stand (Datum der letzten Änderung, automatisch aus Git) · recipeStand.ts | 12/2026 | fertig |
| Krume · Foto fehlt noch (Platzhalter) · PhotoPlaceholder.astro | foto folgt | fertig |
| Krume · Bildunterschrift rechts · rezepte/[slug].astro | krume · Saatenbrot | fertig |
| Arbeitsplan „Über Nacht“ · Phase ab 010 · br-04-saatenbrot.md › plans.nacht.steps[0].phase | Vorabend | Entwurf |
| Arbeitsplan „Über Nacht“ · 010 · Arbeitsgang · br-04-saatenbrot.md › plans.nacht.steps[0].text | Starter aus dem Kühlschrank nehmen und füttern. | Entwurf |
| Arbeitsplan „Über Nacht“ · 010 · Dauer · br-04-saatenbrot.md › plans.nacht.steps[0].duration | 5 min | Entwurf |
| Arbeitsplan „Über Nacht“ · 020 · Arbeitsgang · br-04-saatenbrot.md › plans.nacht.steps[1].text | 30 g Leinsamen mit 60 g kochendem Wasser übergießen und quellen lassen (Quellstück). Es braucht mindestens 2 h und muss vor dem Einarbeiten komplett abgekühlt sein. | Entwurf |
| Arbeitsplan „Über Nacht“ · 020 · Dauer · br-04-saatenbrot.md › plans.nacht.steps[1].duration | 5 min | Entwurf |
| Arbeitsplan „Über Nacht“ · 020 · Randnotiz · br-04-saatenbrot.md › plans.nacht.steps[1].note | leinsamen müssen vorher quellen, sonst ziehen sie dem teig das wasser. | Entwurf |
| Arbeitsplan „Über Nacht“ · Phase ab 030 · br-04-saatenbrot.md › plans.nacht.steps[2].phase | Morgens | Entwurf |
| Arbeitsplan „Über Nacht“ · 030 · Arbeitsgang · br-04-saatenbrot.md › plans.nacht.steps[2].text | Starter füttern, etwas mehr ansetzen als das Rezept braucht (so bleibt genug für einen frischen Starter übrig), warten bis er verdoppelt ist. | Entwurf |
| Arbeitsplan „Über Nacht“ · 030 · Dauer · br-04-saatenbrot.md › plans.nacht.steps[2].duration | 3–6 h | Entwurf |
| Arbeitsplan „Über Nacht“ · Phase ab 040 · br-04-saatenbrot.md › plans.nacht.steps[3].phase | Mittags | Entwurf |
| Arbeitsplan „Über Nacht“ · 040 · Arbeitsgang · br-04-saatenbrot.md › plans.nacht.steps[3].text | Mehl und Wasser mischen und ruhen lassen (Autolyse). Starter und Salz kommen noch nicht dazu. | Entwurf |
| Arbeitsplan „Über Nacht“ · 040 · Dauer · br-04-saatenbrot.md › plans.nacht.steps[3].duration | 45 min | Entwurf |
| Arbeitsplan „Über Nacht“ · 040 · Randnotiz · br-04-saatenbrot.md › plans.nacht.steps[3].note | autolyse lasse ich meistens weg. starter kommt bei mir direkt mit rein. | Entwurf |
| Arbeitsplan „Über Nacht“ · 050 · Arbeitsgang · br-04-saatenbrot.md › plans.nacht.steps[4].text | Starter einarbeiten und 30 min ruhen lassen. | Entwurf |
| Arbeitsplan „Über Nacht“ · 050 · Dauer · br-04-saatenbrot.md › plans.nacht.steps[4].duration | 30 min | Entwurf |
| Arbeitsplan „Über Nacht“ · 060 · Arbeitsgang · br-04-saatenbrot.md › plans.nacht.steps[5].text | Salz, das abgekühlte Quellstück und 20 g Hanfsamen einarbeiten und 30 min ruhen lassen. Der Teig wirkt kurz zerrissen, das gibt sich beim Falten. | Entwurf |
| Arbeitsplan „Über Nacht“ · 060 · Dauer · br-04-saatenbrot.md › plans.nacht.steps[5].duration | 30 min | Entwurf |
| Arbeitsplan „Über Nacht“ · 060 · Randnotiz · br-04-saatenbrot.md › plans.nacht.steps[5].note | das salz gebe ich meistens direkt vor dem ersten falten dazu. das verteilt sich dann schon. | Entwurf |
| Arbeitsplan „Über Nacht“ · Phase ab 070 · br-04-saatenbrot.md › plans.nacht.steps[6].phase | Nachmittags | Entwurf |
| Arbeitsplan „Über Nacht“ · 070 · Arbeitsgang · br-04-saatenbrot.md › plans.nacht.steps[6].text | Stockgare mit 3–4 Runden Dehnen und Falten im Abstand von 30 min, pro Runde 4 Züge. Dann weiter gehen lassen bis etwa +30–40 % Volumen. Ab dem Starter gerechnet sind das etwa 5–6 h. | Entwurf |
| Arbeitsplan „Über Nacht“ · 070 · Dauer · br-04-saatenbrot.md › plans.nacht.steps[6].duration | 4–5 h | Entwurf |
| Arbeitsplan „Über Nacht“ · Phase ab 080 · br-04-saatenbrot.md › plans.nacht.steps[7].phase | Abends | Entwurf |
| Arbeitsplan „Über Nacht“ · 080 · Arbeitsgang · br-04-saatenbrot.md › plans.nacht.steps[7].text | Vorformen und 20 min offen ruhen lassen. Dann straff formen. Statt Gärkorb geht auch eine Schüssel mit Tuch, sie sollte aber höchstens zu zwei Dritteln voll sein. | Entwurf |
| Arbeitsplan „Über Nacht“ · 080 · Dauer · br-04-saatenbrot.md › plans.nacht.steps[7].duration | 35 min | Entwurf |
| Arbeitsplan „Über Nacht“ · 090 · Arbeitsgang · br-04-saatenbrot.md › plans.nacht.steps[8].text | Den geformten Teigling oben kurz anfeuchten, in eine Schüssel mit Leinsamen drücken und mit der Saatenseite nach unten in den Gärkorb legen. | Entwurf |
| Arbeitsplan „Über Nacht“ · 090 · Dauer · br-04-saatenbrot.md › plans.nacht.steps[8].duration | 5 min | Entwurf |
| Arbeitsplan „Über Nacht“ · 090 · Randnotiz · br-04-saatenbrot.md › plans.nacht.steps[8].note | gärkorb großzügig bemehlen | Entwurf |
| Arbeitsplan „Über Nacht“ · 100 · Arbeitsgang · br-04-saatenbrot.md › plans.nacht.steps[9].text | Abgedeckt in den Kühlschrank. | Entwurf |
| Arbeitsplan „Über Nacht“ · 100 · Dauer · br-04-saatenbrot.md › plans.nacht.steps[9].duration | 12–14 h | Entwurf |
| Arbeitsplan „Über Nacht“ · Phase ab 110 · br-04-saatenbrot.md › plans.nacht.steps[10].phase | Tag 2 | Entwurf |
| Arbeitsplan „Über Nacht“ · 110 · Arbeitsgang (Backschritt, bekommt bei anderer Menge den Zusatz aus „Überall“) · br-04-saatenbrot.md › plans.nacht.steps[10].text | Topf 50 min bei 250 °C vorheizen. Den Teig direkt aus dem Kühlschrank stürzen, leicht bemehlen und oben etwa 1 cm tief schräg einschneiden. 20 min mit Deckel bei 250 °C, dann 25–30 min ohne Deckel bei 220 °C. | Entwurf |
| Arbeitsplan „Über Nacht“ · 110 · Dauer · br-04-saatenbrot.md › plans.nacht.steps[10].duration | 1,5 h | Entwurf |
| Arbeitsplan „Über Nacht“ · 120 · Arbeitsgang · br-04-saatenbrot.md › plans.nacht.steps[11].text | Mindestens 2 h auf dem Gitter auskühlen lassen. | Entwurf |
| Arbeitsplan „Über Nacht“ · 120 · Dauer · br-04-saatenbrot.md › plans.nacht.steps[11].duration | 2 h | Entwurf |
| Arbeitsplan „An einem Tag“ · Phase ab 010 · br-04-saatenbrot.md › plans.tag.steps[0].phase | Morgens | Entwurf |
| Arbeitsplan „An einem Tag“ · 010 · Arbeitsgang · br-04-saatenbrot.md › plans.tag.steps[0].text | Starter füttern, etwas mehr ansetzen als das Rezept braucht (so bleibt genug für einen frischen Starter übrig), warten bis er verdoppelt ist. | Entwurf |
| Arbeitsplan „An einem Tag“ · 010 · Dauer · br-04-saatenbrot.md › plans.tag.steps[0].duration | 3–6 h | Entwurf |
| Arbeitsplan „An einem Tag“ · 020 · Arbeitsgang · br-04-saatenbrot.md › plans.tag.steps[1].text | 30 g Leinsamen mit 60 g kochendem Wasser übergießen und quellen lassen (Quellstück). Es braucht mindestens 2 h und muss vor dem Einarbeiten komplett abgekühlt sein. | Entwurf |
| Arbeitsplan „An einem Tag“ · 020 · Dauer · br-04-saatenbrot.md › plans.tag.steps[1].duration | 5 min | Entwurf |
| Arbeitsplan „An einem Tag“ · 020 · Randnotiz · br-04-saatenbrot.md › plans.tag.steps[1].note | leinsamen müssen vorher quellen, sonst ziehen sie dem teig das wasser. | Entwurf |
| Arbeitsplan „An einem Tag“ · Phase ab 030 · br-04-saatenbrot.md › plans.tag.steps[2].phase | Mittags | Entwurf |
| Arbeitsplan „An einem Tag“ · 030 · Arbeitsgang · br-04-saatenbrot.md › plans.tag.steps[2].text | Mehl und Wasser mischen und ruhen lassen (Autolyse). Starter und Salz kommen noch nicht dazu. | Entwurf |
| Arbeitsplan „An einem Tag“ · 030 · Dauer · br-04-saatenbrot.md › plans.tag.steps[2].duration | 45 min | Entwurf |
| Arbeitsplan „An einem Tag“ · 030 · Randnotiz · br-04-saatenbrot.md › plans.tag.steps[2].note | autolyse lasse ich meistens weg. starter kommt bei mir direkt mit rein. | Entwurf |
| Arbeitsplan „An einem Tag“ · 040 · Arbeitsgang · br-04-saatenbrot.md › plans.tag.steps[3].text | Starter einarbeiten und 30 min ruhen lassen. | Entwurf |
| Arbeitsplan „An einem Tag“ · 040 · Dauer · br-04-saatenbrot.md › plans.tag.steps[3].duration | 30 min | Entwurf |
| Arbeitsplan „An einem Tag“ · 050 · Arbeitsgang · br-04-saatenbrot.md › plans.tag.steps[4].text | Salz, das abgekühlte Quellstück und 20 g Hanfsamen einarbeiten und 30 min ruhen lassen. Der Teig wirkt kurz zerrissen, das gibt sich beim Falten. | Entwurf |
| Arbeitsplan „An einem Tag“ · 050 · Dauer · br-04-saatenbrot.md › plans.tag.steps[4].duration | 30 min | Entwurf |
| Arbeitsplan „An einem Tag“ · 050 · Randnotiz · br-04-saatenbrot.md › plans.tag.steps[4].note | das salz gebe ich meistens direkt vor dem ersten falten dazu. das verteilt sich dann schon. | Entwurf |
| Arbeitsplan „An einem Tag“ · Phase ab 060 · br-04-saatenbrot.md › plans.tag.steps[5].phase | Nachmittags | Entwurf |
| Arbeitsplan „An einem Tag“ · 060 · Arbeitsgang · br-04-saatenbrot.md › plans.tag.steps[5].text | Stockgare mit 3–4 Runden Dehnen und Falten im Abstand von 30 min, pro Runde 4 Züge. Dann weiter gehen lassen bis etwa +30–40 % Volumen. Ab dem Starter gerechnet sind das etwa 5–6 h. | Entwurf |
| Arbeitsplan „An einem Tag“ · 060 · Dauer · br-04-saatenbrot.md › plans.tag.steps[5].duration | 4–5 h | Entwurf |
| Arbeitsplan „An einem Tag“ · Phase ab 070 · br-04-saatenbrot.md › plans.tag.steps[6].phase | Abends | Entwurf |
| Arbeitsplan „An einem Tag“ · 070 · Arbeitsgang · br-04-saatenbrot.md › plans.tag.steps[6].text | Vorformen und 20 min offen ruhen lassen. Dann straff formen. Statt Gärkorb geht auch eine Schüssel mit Tuch, sie sollte aber höchstens zu zwei Dritteln voll sein. | Entwurf |
| Arbeitsplan „An einem Tag“ · 070 · Dauer · br-04-saatenbrot.md › plans.tag.steps[6].duration | 35 min | Entwurf |
| Arbeitsplan „An einem Tag“ · 080 · Arbeitsgang · br-04-saatenbrot.md › plans.tag.steps[7].text | Den geformten Teigling oben kurz anfeuchten, in eine Schüssel mit Leinsamen drücken und mit der Saatenseite nach unten in den Gärkorb legen. | Entwurf |
| Arbeitsplan „An einem Tag“ · 080 · Dauer · br-04-saatenbrot.md › plans.tag.steps[7].duration | 5 min | Entwurf |
| Arbeitsplan „An einem Tag“ · 080 · Randnotiz · br-04-saatenbrot.md › plans.tag.steps[7].note | gärkorb großzügig bemehlen | Entwurf |
| Arbeitsplan „An einem Tag“ · 090 · Arbeitsgang · br-04-saatenbrot.md › plans.tag.steps[8].text | Stückgare im Gärkorb bei Raumtemperatur. | Entwurf |
| Arbeitsplan „An einem Tag“ · 090 · Dauer · br-04-saatenbrot.md › plans.tag.steps[8].duration | 1–1,5 h | Entwurf |
| Arbeitsplan „An einem Tag“ · 100 · Arbeitsgang · br-04-saatenbrot.md › plans.tag.steps[9].text | Topf 50 min bei 250 °C vorheizen (Start noch während der Stückgare). | Entwurf |
| Arbeitsplan „An einem Tag“ · 100 · Dauer · br-04-saatenbrot.md › plans.tag.steps[9].duration | 50 min | Entwurf |
| Arbeitsplan „An einem Tag“ · 110 · Arbeitsgang (Backschritt, bekommt bei anderer Menge den Zusatz aus „Überall“) · br-04-saatenbrot.md › plans.tag.steps[10].text | Den Teig stürzen, leicht bemehlen und oben etwa 1 cm tief schräg einschneiden. 20 min mit Deckel bei 250 °C, dann 25–30 min ohne Deckel bei 220 °C. | Entwurf |
| Arbeitsplan „An einem Tag“ · 110 · Dauer · br-04-saatenbrot.md › plans.tag.steps[10].duration | 45–50 min | Entwurf |
| Arbeitsplan „An einem Tag“ · 120 · Arbeitsgang · br-04-saatenbrot.md › plans.tag.steps[11].text | Mindestens 2 h auf dem Gitter auskühlen lassen. | Entwurf |
| Arbeitsplan „An einem Tag“ · 120 · Dauer · br-04-saatenbrot.md › plans.tag.steps[11].duration | 2 h | Entwurf |
| Zeitplan „Über Nacht“ · Tagesnamen unter der Leiste (aus dem Start vorabend 21:00) · br-04-saatenbrot.md › plans.nacht.schedule.start | vorabend / tag 1 / tag 2 | fertig |
| Zeitplan „Über Nacht“ · Abschnitt 1 (Name / Dauer) · br-04-saatenbrot.md › plans.nacht.schedule.segments[0] | starter / über nacht | Entwurf |
| Zeitplan „Über Nacht“ · Abschnitt 2 (Name / Dauer) · br-04-saatenbrot.md › plans.nacht.schedule.segments[1] | starter / 3–6 h | Entwurf |
| Zeitplan „Über Nacht“ · Abschnitt 3 (Name / Dauer) · br-04-saatenbrot.md › plans.nacht.schedule.segments[2] | autolyse / 45 min | Entwurf |
| Zeitplan „Über Nacht“ · Abschnitt 4 (Name / Dauer) · br-04-saatenbrot.md › plans.nacht.schedule.segments[3] | stockgare / 5–6 h | Entwurf |
| Zeitplan „Über Nacht“ · Abschnitt 5 (Name / Dauer) · br-04-saatenbrot.md › plans.nacht.schedule.segments[4] | formen / 40 min | Entwurf |
| Zeitplan „Über Nacht“ · Abschnitt 6 (Name / Dauer) · br-04-saatenbrot.md › plans.nacht.schedule.segments[5] | kühlschrank / 12–14 h | Entwurf |
| Zeitplan „Über Nacht“ · Abschnitt 7 (Name / Dauer) · br-04-saatenbrot.md › plans.nacht.schedule.segments[6] | ofen / 45–50 min | Entwurf |
| Zeitplan „Über Nacht“ · Abschnitt 8 (Name / Dauer) · br-04-saatenbrot.md › plans.nacht.schedule.segments[7] | auskühlen / 2 h | Entwurf |
| Zeitplan „Über Nacht“ · Handgriff 1 · br-04-saatenbrot.md › plans.nacht.schedule.notes[0] | starter füttern, quellstück ansetzen | Entwurf |
| Zeitplan „Über Nacht“ · Handgriff 2 · br-04-saatenbrot.md › plans.nacht.schedule.notes[1] | nochmal füttern | Entwurf |
| Zeitplan „Über Nacht“ · Handgriff 3 · br-04-saatenbrot.md › plans.nacht.schedule.notes[2] | mehl + wasser mischen | Entwurf |
| Zeitplan „Über Nacht“ · Handgriff 4 · br-04-saatenbrot.md › plans.nacht.schedule.notes[3] | starter + salz + saaten rein | Entwurf |
| Zeitplan „Über Nacht“ · Handgriff 5 · br-04-saatenbrot.md › plans.nacht.schedule.notes[4] | dehnen & falten | Entwurf |
| Zeitplan „Über Nacht“ · Handgriff 6 · br-04-saatenbrot.md › plans.nacht.schedule.notes[5] | formen | Entwurf |
| Zeitplan „Über Nacht“ · Handgriff 7 · br-04-saatenbrot.md › plans.nacht.schedule.notes[6] | ofen vorheizen | Entwurf |
| Zeitplan „Über Nacht“ · Handgriff 8 · br-04-saatenbrot.md › plans.nacht.schedule.notes[7] | einschneiden, ab in den ofen | Entwurf |
| Zeitplan „An einem Tag“ · Tagesnamen unter der Leiste (aus dem Start tag 1 09:30) · br-04-saatenbrot.md › plans.tag.schedule.start | tag 1 | fertig |
| Zeitplan „An einem Tag“ · Abschnitt 1 (Name / Dauer) · br-04-saatenbrot.md › plans.tag.schedule.segments[0] | starter / 3–6 h | Entwurf |
| Zeitplan „An einem Tag“ · Abschnitt 2 (Name / Dauer) · br-04-saatenbrot.md › plans.tag.schedule.segments[1] | autolyse / 45 min | Entwurf |
| Zeitplan „An einem Tag“ · Abschnitt 3 (Name / Dauer) · br-04-saatenbrot.md › plans.tag.schedule.segments[2] | stockgare / 5–6 h | Entwurf |
| Zeitplan „An einem Tag“ · Abschnitt 4 (Name / Dauer) · br-04-saatenbrot.md › plans.tag.schedule.segments[3] | formen / 40 min | Entwurf |
| Zeitplan „An einem Tag“ · Abschnitt 5 (Name / Dauer) · br-04-saatenbrot.md › plans.tag.schedule.segments[4] | stückgare / 1–1,5 h | Entwurf |
| Zeitplan „An einem Tag“ · Abschnitt 6 (Name / Dauer) · br-04-saatenbrot.md › plans.tag.schedule.segments[5] | ofen / 45–50 min | Entwurf |
| Zeitplan „An einem Tag“ · Abschnitt 7 (Name / Dauer) · br-04-saatenbrot.md › plans.tag.schedule.segments[6] | auskühlen / 2 h | Entwurf |
| Zeitplan „An einem Tag“ · Handgriff 1 · br-04-saatenbrot.md › plans.tag.schedule.notes[0] | starter füttern, quellstück ansetzen | Entwurf |
| Zeitplan „An einem Tag“ · Handgriff 2 · br-04-saatenbrot.md › plans.tag.schedule.notes[1] | mehl + wasser mischen | Entwurf |
| Zeitplan „An einem Tag“ · Handgriff 3 · br-04-saatenbrot.md › plans.tag.schedule.notes[2] | starter + salz + saaten rein | Entwurf |
| Zeitplan „An einem Tag“ · Handgriff 4 · br-04-saatenbrot.md › plans.tag.schedule.notes[3] | dehnen & falten | Entwurf |
| Zeitplan „An einem Tag“ · Handgriff 5 · br-04-saatenbrot.md › plans.tag.schedule.notes[4] | formen | Entwurf |
| Zeitplan „An einem Tag“ · Handgriff 6 · br-04-saatenbrot.md › plans.tag.schedule.notes[5] | ofen vorheizen | Entwurf |
| Zeitplan „An einem Tag“ · Handgriff 7 · br-04-saatenbrot.md › plans.tag.schedule.notes[6] | einschneiden, ab in den ofen | Entwurf |
| PDF-Bereich · Vorschaubild, vorgelesen · rezepte/[slug].astro | Vorschau: erste Seite des Rezept-PDFs Saatenbrot | fertig |
| Knopf „Was ich gelernt habe“ (Seitenleiste, mobil nach dem Arbeitsplan) · LessonsLink.astro | ? / Was ich gelernt habe → | fertig |

## BR-05 Sauerteig-Toast

Seite /rezepte/br-05-sauerteig-toast/. Quelle: br-05-sauerteig-toast.md.

137 Texte: 18 fertig, 116 Entwurf, 3 TODO(valentin).

| Ort/Feld | Aktueller Text | Status |
| --- | --- | --- |
| Browser-Tab und Link-Vorschau · Titel · BaseLayout.astro | Sauerteig-Toast · pH4 | fertig |
| Suchmaschinen und Link-Vorschau · Beschreibung · br-05-sauerteig-toast.md › subtitle | Duftet schon im Ofen nach Butter. Goldbraun, fluffig und so, wie Toast eigentlich schmecken sollte. | Entwurf |
| Link-Vorschau-Bild · Code / Titel / Zeile · og/[slug].astro | BR-05 / Sauerteig-Toast / BR-05 · an einem tag · ca. 12 h | fertig |
| Hero · Code · br-05-sauerteig-toast.md › code | BR-05 | fertig |
| Hero · Titel (auch Navigation, Rezeptliste, Schriftfeld) · br-05-sauerteig-toast.md › title | Sauerteig-Toast | fertig |
| Hero · Untertitel · br-05-sauerteig-toast.md › subtitle | Duftet schon im Ofen nach Butter. Goldbraun, fluffig und so, wie Toast eigentlich schmecken sollte. | Entwurf |
| Hero · Zeile unter dem Untertitel, Plan „An einem Tag“ · br-05-sauerteig-toast.md › plans.tag.duration | ca. 12 h | Entwurf |
| Hero · Zeile unter dem Untertitel, Plan „Über Nacht“ · br-05-sauerteig-toast.md › plans.nacht.duration | ca. 28 h | Entwurf |
| Hero · Foto, vorgelesen · rezepte/[slug].astro | Sauerteig-Toast | fertig |
| Hero · Maßlinie · br-05-sauerteig-toast.md › loaf.sizePlaceholder | TODO(valentin): maße | TODO(valentin) |
| Hero · Maßlinie, vorgelesen · rezepte/[slug].astro | Sauerteig-Toast, TODO(valentin): maße | TODO(valentin) |
| Umschalter mehl · Option 1 (Name / Mehle, Name ist Arbeitstitel) · br-05-sauerteig-toast.md › variants[0].label, flours | Hell / T55 | Entwurf |
| Umschalter mehl · Option 2 (Name / Mehle, Name ist Arbeitstitel) · br-05-sauerteig-toast.md › variants[1].label, flours | Dinkelvollkorn / T55 + Dinkelvollkorn | Entwurf |
| Umschalter mehl · Option 3 (Name / Mehle, Name ist Arbeitstitel) · br-05-sauerteig-toast.md › variants[2].label, flours | Weizenvollkorn / T55 + Weizenvollkorn | Entwurf |
| Mehl-Variante „Dinkelvollkorn“ · Marke unter dem Umschalter · rezepte/[slug].astro | noch nicht gebacken | fertig |
| Mehl-Variante „Dinkelvollkorn“ · Hinweis unter dem Umschalter · br-05-sauerteig-toast.md › variants[1].note | Nur 6–8 min kneten. Die Stockgare ist kürzer, eher 2,5–3,5 h. | Entwurf |
| Mehl-Variante „Weizenvollkorn“ · Marke unter dem Umschalter · rezepte/[slug].astro | noch nicht gebacken | fertig |
| Mehl-Variante „Weizenvollkorn“ · Hinweis unter dem Umschalter · br-05-sauerteig-toast.md › variants[2].note | Gleiche Mengen wie mit Dinkelvollkorn, aber normal 10 min kneten. | Entwurf |
| Umschalter plan · Option 1 · br-05-sauerteig-toast.md › plans.tag.label | An einem Tag | fertig |
| Umschalter plan · Option 2 · br-05-sauerteig-toast.md › plans.nacht.label | Über Nacht | fertig |
| Stückliste · Kopf rechts (Ertrag) · br-05-sauerteig-toast.md › loaf.yieldLabel | 1 toastbrot | Entwurf |
| Stückliste „Hell“ · Pos. 01 (Menge / Zutat) · br-05-sauerteig-toast.md › variants[0].ingredients[0] | 25 g / Weizenmehl T55 (Kochstück) | Entwurf |
| Stückliste „Hell“ · Pos. 02 (Menge / Zutat) · br-05-sauerteig-toast.md › variants[0].ingredients[1] | 125 g / Haferdrink (Kochstück) | Entwurf |
| Stückliste „Hell“ · Pos. 03 (Menge / Zutat) · br-05-sauerteig-toast.md › variants[0].ingredients[2] | 415 g / Weizenmehl T55 | Entwurf |
| Stückliste „Hell“ · Pos. 04 (Menge / Zutat) · br-05-sauerteig-toast.md › variants[0].ingredients[3] | 125 g / Haferdrink | Entwurf |
| Stückliste „Hell“ · Pos. 05 (Menge / Zutat) · br-05-sauerteig-toast.md › variants[0].ingredients[4] | 120 g / Starter | Entwurf |
| Stückliste „Hell“ · Pos. 06 (Menge / Zutat) · br-05-sauerteig-toast.md › variants[0].ingredients[5] | 15 g / Zucker | Entwurf |
| Stückliste „Hell“ · Pos. 07 (Menge / Zutat) · br-05-sauerteig-toast.md › variants[0].ingredients[6] | 9 g / Salz | Entwurf |
| Stückliste „Hell“ · Pos. 08 (Menge / Zutat) · br-05-sauerteig-toast.md › variants[0].ingredients[7] | 50 g / Butter, weich | Entwurf |
| Stückliste „Dinkelvollkorn“ · Pos. 01 (Menge / Zutat) · br-05-sauerteig-toast.md › variants[1].ingredients[0] | 25 g / Weizenmehl T55 (Kochstück) | Entwurf |
| Stückliste „Dinkelvollkorn“ · Pos. 02 (Menge / Zutat) · br-05-sauerteig-toast.md › variants[1].ingredients[1] | 125 g / Haferdrink (Kochstück) | Entwurf |
| Stückliste „Dinkelvollkorn“ · Pos. 03 (Menge / Zutat) · br-05-sauerteig-toast.md › variants[1].ingredients[2] | 265 g / Weizenmehl T55 | Entwurf |
| Stückliste „Dinkelvollkorn“ · Pos. 04 (Menge / Zutat) · br-05-sauerteig-toast.md › variants[1].ingredients[3] | 150 g / Dinkelvollkornmehl | Entwurf |
| Stückliste „Dinkelvollkorn“ · Pos. 05 (Menge / Zutat) · br-05-sauerteig-toast.md › variants[1].ingredients[4] | 140 g / Haferdrink | Entwurf |
| Stückliste „Dinkelvollkorn“ · Pos. 06 (Menge / Zutat) · br-05-sauerteig-toast.md › variants[1].ingredients[5] | 120 g / Starter | Entwurf |
| Stückliste „Dinkelvollkorn“ · Pos. 07 (Menge / Zutat) · br-05-sauerteig-toast.md › variants[1].ingredients[6] | 15 g / Zucker | Entwurf |
| Stückliste „Dinkelvollkorn“ · Pos. 08 (Menge / Zutat) · br-05-sauerteig-toast.md › variants[1].ingredients[7] | 9 g / Salz | Entwurf |
| Stückliste „Dinkelvollkorn“ · Pos. 09 (Menge / Zutat) · br-05-sauerteig-toast.md › variants[1].ingredients[8] | 50 g / Butter, weich | Entwurf |
| Stückliste „Weizenvollkorn“ · Pos. 01 (Menge / Zutat) · br-05-sauerteig-toast.md › variants[2].ingredients[0] | 25 g / Weizenmehl T55 (Kochstück) | Entwurf |
| Stückliste „Weizenvollkorn“ · Pos. 02 (Menge / Zutat) · br-05-sauerteig-toast.md › variants[2].ingredients[1] | 125 g / Haferdrink (Kochstück) | Entwurf |
| Stückliste „Weizenvollkorn“ · Pos. 03 (Menge / Zutat) · br-05-sauerteig-toast.md › variants[2].ingredients[2] | 265 g / Weizenmehl T55 | Entwurf |
| Stückliste „Weizenvollkorn“ · Pos. 04 (Menge / Zutat) · br-05-sauerteig-toast.md › variants[2].ingredients[3] | 150 g / Weizenvollkornmehl | Entwurf |
| Stückliste „Weizenvollkorn“ · Pos. 05 (Menge / Zutat) · br-05-sauerteig-toast.md › variants[2].ingredients[4] | 140 g / Haferdrink | Entwurf |
| Stückliste „Weizenvollkorn“ · Pos. 06 (Menge / Zutat) · br-05-sauerteig-toast.md › variants[2].ingredients[5] | 120 g / Starter | Entwurf |
| Stückliste „Weizenvollkorn“ · Pos. 07 (Menge / Zutat) · br-05-sauerteig-toast.md › variants[2].ingredients[6] | 15 g / Zucker | Entwurf |
| Stückliste „Weizenvollkorn“ · Pos. 08 (Menge / Zutat) · br-05-sauerteig-toast.md › variants[2].ingredients[7] | 9 g / Salz | Entwurf |
| Stückliste „Weizenvollkorn“ · Pos. 09 (Menge / Zutat) · br-05-sauerteig-toast.md › variants[2].ingredients[8] | 50 g / Butter, weich | Entwurf |
| Stückliste · Fußzeile (Gärkorb/Form) · br-05-sauerteig-toast.md › loaf.basket | kastenform mit deckel, TODO(valentin): größe | TODO(valentin) |
| Schriftfeld · plan, nur Desktop („An einem Tag“) · br-05-sauerteig-toast.md › plans.tag.label | An einem Tag | fertig |
| Schriftfeld · dauer, nur Desktop („An einem Tag“) · br-05-sauerteig-toast.md › plans.tag.duration | ca. 12 h | Entwurf |
| Schriftfeld · plan, nur Desktop („Über Nacht“) · br-05-sauerteig-toast.md › plans.nacht.label | Über Nacht | fertig |
| Schriftfeld · dauer, nur Desktop („Über Nacht“) · br-05-sauerteig-toast.md › plans.nacht.duration | ca. 28 h | Entwurf |
| Schriftfeld · stand (Datum der letzten Änderung, automatisch aus Git) · recipeStand.ts | 12/2026 | fertig |
| Krume · Foto, vorgelesen · rezepte/[slug].astro | Anschnitt von Sauerteig-Toast | fertig |
| Krume · Bildunterschrift rechts · rezepte/[slug].astro | krume · Sauerteig-Toast | fertig |
| Arbeitsplan „An einem Tag“ · Phase ab 010 · br-05-sauerteig-toast.md › plans.tag.steps[0].phase | Morgens | Entwurf |
| Arbeitsplan „An einem Tag“ · 010 · Arbeitsgang · br-05-sauerteig-toast.md › plans.tag.steps[0].text | Starter füttern, etwas mehr ansetzen als das Rezept braucht (so bleibt genug für einen frischen Starter übrig), warten bis er verdoppelt ist. | Entwurf |
| Arbeitsplan „An einem Tag“ · 010 · Dauer · br-05-sauerteig-toast.md › plans.tag.steps[0].duration | 3–6 h | Entwurf |
| Arbeitsplan „An einem Tag“ · 020 · Arbeitsgang · br-05-sauerteig-toast.md › plans.tag.steps[1].text | 25 g Mehl und 125 g Haferdrink unter Rühren erhitzen, bis eine dicke Paste entsteht (Kochstück). Abkühlen lassen. Das geht auch schon am Vorabend. | Entwurf |
| Arbeitsplan „An einem Tag“ · 020 · Dauer · br-05-sauerteig-toast.md › plans.tag.steps[1].duration | 1 h | Entwurf |
| Arbeitsplan „An einem Tag“ · 030 · Arbeitsgang · br-05-sauerteig-toast.md › plans.tag.steps[2].text | Das Kochstück mit Mehl, Haferdrink, Starter und Zucker mischen und 30 min ruhen lassen. | Entwurf |
| Arbeitsplan „An einem Tag“ · 030 · Dauer · br-05-sauerteig-toast.md › plans.tag.steps[2].duration | 30 min | Entwurf |
| Arbeitsplan „An einem Tag“ · 030 · Randnotiz · br-05-sauerteig-toast.md › plans.tag.steps[2].note | autolyse lasse ich meistens weg. starter kommt bei mir direkt mit rein. | Entwurf |
| Arbeitsplan „An einem Tag“ · 040 · Arbeitsgang · br-05-sauerteig-toast.md › plans.tag.steps[3].text | Salz zugeben und 10 min kneten. Mit Dinkelvollkorn knete ich nur 6–8 min. Dann die Butter stückweise einkneten, bis der Teig den Fenstertest besteht. | Entwurf |
| Arbeitsplan „An einem Tag“ · 040 · Randnotiz · br-05-sauerteig-toast.md › plans.tag.steps[3].note | das salz gebe ich meistens direkt vor dem ersten falten dazu. das verteilt sich dann schon. | Entwurf |
| Arbeitsplan „An einem Tag“ · Phase ab 050 · br-05-sauerteig-toast.md › plans.tag.steps[4].phase | Mittags | Entwurf |
| Arbeitsplan „An einem Tag“ · 050 · Arbeitsgang · br-05-sauerteig-toast.md › plans.tag.steps[4].text | Stockgare warm, bis der Teig etwa +50 % Volumen hat. Mit Dinkelvollkorn geht es schneller, dann sind es eher 2,5–3,5 h. | Entwurf |
| Arbeitsplan „An einem Tag“ · 050 · Dauer · br-05-sauerteig-toast.md › plans.tag.steps[4].duration | 3–4 h | Entwurf |
| Arbeitsplan „An einem Tag“ · Phase ab 060 · br-05-sauerteig-toast.md › plans.tag.steps[5].phase | Nachmittags | Entwurf |
| Arbeitsplan „An einem Tag“ · 060 · Arbeitsgang · br-05-sauerteig-toast.md › plans.tag.steps[5].text | Den Teig in 3 gleich schwere Stücke teilen, rund formen und 15 min ruhen lassen. Dann flach drücken, die Luft herausdrücken, eng aufrollen und mit der Naht nach unten in die gefettete Form legen. | Entwurf |
| Arbeitsplan „An einem Tag“ · 060 · Dauer · br-05-sauerteig-toast.md › plans.tag.steps[5].duration | 30 min | Entwurf |
| Arbeitsplan „An einem Tag“ · 070 · Arbeitsgang · br-05-sauerteig-toast.md › plans.tag.steps[6].text | Stückgare in der Form. Wenn zum Rand nur noch 1,5–2 cm fehlen, kommt der Deckel drauf. | Entwurf |
| Arbeitsplan „An einem Tag“ · 070 · Dauer · br-05-sauerteig-toast.md › plans.tag.steps[6].duration | 3–4 h | Entwurf |
| Arbeitsplan „An einem Tag“ · Phase ab 080 · br-05-sauerteig-toast.md › plans.tag.steps[7].phase | Abends | Entwurf |
| Arbeitsplan „An einem Tag“ · 080 · Arbeitsgang · br-05-sauerteig-toast.md › plans.tag.steps[7].text | Den Ofen auf 200 °C vorheizen. Den Toast mit Deckel 35–40 min bei 200 °C backen. | Entwurf |
| Arbeitsplan „An einem Tag“ · 080 · Dauer · br-05-sauerteig-toast.md › plans.tag.steps[7].duration | 35–40 min | Entwurf |
| Arbeitsplan „An einem Tag“ · 090 · Arbeitsgang · br-05-sauerteig-toast.md › plans.tag.steps[8].text | Sofort aus der Form stürzen und 2 h auskühlen lassen. | Entwurf |
| Arbeitsplan „An einem Tag“ · 090 · Dauer · br-05-sauerteig-toast.md › plans.tag.steps[8].duration | 2 h | Entwurf |
| Arbeitsplan „Über Nacht“ · Phase ab 010 · br-05-sauerteig-toast.md › plans.nacht.steps[0].phase | Vorabend | Entwurf |
| Arbeitsplan „Über Nacht“ · 010 · Arbeitsgang · br-05-sauerteig-toast.md › plans.nacht.steps[0].text | Starter aus dem Kühlschrank nehmen und füttern. | Entwurf |
| Arbeitsplan „Über Nacht“ · 010 · Dauer · br-05-sauerteig-toast.md › plans.nacht.steps[0].duration | 5 min | Entwurf |
| Arbeitsplan „Über Nacht“ · Phase ab 020 · br-05-sauerteig-toast.md › plans.nacht.steps[1].phase | Morgens | Entwurf |
| Arbeitsplan „Über Nacht“ · 020 · Arbeitsgang · br-05-sauerteig-toast.md › plans.nacht.steps[1].text | Starter füttern, etwas mehr ansetzen als das Rezept braucht (so bleibt genug für einen frischen Starter übrig), warten bis er verdoppelt ist. | Entwurf |
| Arbeitsplan „Über Nacht“ · 020 · Dauer · br-05-sauerteig-toast.md › plans.nacht.steps[1].duration | 3–6 h | Entwurf |
| Arbeitsplan „Über Nacht“ · 030 · Arbeitsgang · br-05-sauerteig-toast.md › plans.nacht.steps[2].text | 25 g Mehl und 125 g Haferdrink unter Rühren erhitzen, bis eine dicke Paste entsteht (Kochstück). Abkühlen lassen. Das geht auch schon am Vorabend. | Entwurf |
| Arbeitsplan „Über Nacht“ · 030 · Dauer · br-05-sauerteig-toast.md › plans.nacht.steps[2].duration | 1 h | Entwurf |
| Arbeitsplan „Über Nacht“ · 040 · Arbeitsgang · br-05-sauerteig-toast.md › plans.nacht.steps[3].text | Das Kochstück mit Mehl, Haferdrink, Starter und Zucker mischen und 30 min ruhen lassen. | Entwurf |
| Arbeitsplan „Über Nacht“ · 040 · Dauer · br-05-sauerteig-toast.md › plans.nacht.steps[3].duration | 30 min | Entwurf |
| Arbeitsplan „Über Nacht“ · 040 · Randnotiz · br-05-sauerteig-toast.md › plans.nacht.steps[3].note | autolyse lasse ich meistens weg. starter kommt bei mir direkt mit rein. | Entwurf |
| Arbeitsplan „Über Nacht“ · 050 · Arbeitsgang · br-05-sauerteig-toast.md › plans.nacht.steps[4].text | Salz zugeben und 10 min kneten. Mit Dinkelvollkorn knete ich nur 6–8 min. Dann die Butter stückweise einkneten, bis der Teig den Fenstertest besteht. | Entwurf |
| Arbeitsplan „Über Nacht“ · 050 · Randnotiz · br-05-sauerteig-toast.md › plans.nacht.steps[4].note | das salz gebe ich meistens direkt vor dem ersten falten dazu. das verteilt sich dann schon. | Entwurf |
| Arbeitsplan „Über Nacht“ · Phase ab 060 · br-05-sauerteig-toast.md › plans.nacht.steps[5].phase | Mittags | Entwurf |
| Arbeitsplan „Über Nacht“ · 060 · Arbeitsgang · br-05-sauerteig-toast.md › plans.nacht.steps[5].text | Stockgare warm, bis der Teig etwa +50 % Volumen hat. Mit Dinkelvollkorn geht es schneller, dann sind es eher 2,5–3,5 h. | Entwurf |
| Arbeitsplan „Über Nacht“ · 060 · Dauer · br-05-sauerteig-toast.md › plans.nacht.steps[5].duration | 3–4 h | Entwurf |
| Arbeitsplan „Über Nacht“ · Phase ab 070 · br-05-sauerteig-toast.md › plans.nacht.steps[6].phase | Nachmittags | Entwurf |
| Arbeitsplan „Über Nacht“ · 070 · Arbeitsgang · br-05-sauerteig-toast.md › plans.nacht.steps[6].text | Den Teig in 3 gleich schwere Stücke teilen, rund formen und 15 min ruhen lassen. Dann flach drücken, die Luft herausdrücken, eng aufrollen und mit der Naht nach unten in die gefettete Form legen. | Entwurf |
| Arbeitsplan „Über Nacht“ · 070 · Dauer · br-05-sauerteig-toast.md › plans.nacht.steps[6].duration | 30 min | Entwurf |
| Arbeitsplan „Über Nacht“ · 080 · Arbeitsgang · br-05-sauerteig-toast.md › plans.nacht.steps[7].text | Die Form abdecken und direkt in den Kühlschrank stellen. Über Nacht wird der Toast etwas säuerlicher. | Entwurf |
| Arbeitsplan „Über Nacht“ · 080 · Dauer · br-05-sauerteig-toast.md › plans.nacht.steps[7].duration | über nacht | Entwurf |
| Arbeitsplan „Über Nacht“ · Phase ab 090 · br-05-sauerteig-toast.md › plans.nacht.steps[8].phase | Tag 2 | Entwurf |
| Arbeitsplan „Über Nacht“ · 090 · Arbeitsgang · br-05-sauerteig-toast.md › plans.nacht.steps[8].text | Morgens 1–2 h bei Raumtemperatur stehen lassen. Wenn zum Rand nur noch 1,5–2 cm fehlen, kommt der Deckel drauf. | Entwurf |
| Arbeitsplan „Über Nacht“ · 090 · Dauer · br-05-sauerteig-toast.md › plans.nacht.steps[8].duration | 1–2 h | Entwurf |
| Arbeitsplan „Über Nacht“ · 100 · Arbeitsgang · br-05-sauerteig-toast.md › plans.nacht.steps[9].text | Den Ofen auf 200 °C vorheizen. Den Toast mit Deckel 35–40 min bei 200 °C backen. | Entwurf |
| Arbeitsplan „Über Nacht“ · 100 · Dauer · br-05-sauerteig-toast.md › plans.nacht.steps[9].duration | 35–40 min | Entwurf |
| Arbeitsplan „Über Nacht“ · 110 · Arbeitsgang · br-05-sauerteig-toast.md › plans.nacht.steps[10].text | Sofort aus der Form stürzen und 2 h auskühlen lassen. | Entwurf |
| Arbeitsplan „Über Nacht“ · 110 · Dauer · br-05-sauerteig-toast.md › plans.nacht.steps[10].duration | 2 h | Entwurf |
| Zeitplan „An einem Tag“ · Tagesnamen unter der Leiste (aus dem Start tag 1 06:30) · br-05-sauerteig-toast.md › plans.tag.schedule.start | tag 1 | fertig |
| Zeitplan „An einem Tag“ · Abschnitt 1 (Name / Dauer) · br-05-sauerteig-toast.md › plans.tag.schedule.segments[0] | starter / 3–6 h | Entwurf |
| Zeitplan „An einem Tag“ · Abschnitt 2 (Name / Dauer) · br-05-sauerteig-toast.md › plans.tag.schedule.segments[1] | mischen / 30 min | Entwurf |
| Zeitplan „An einem Tag“ · Abschnitt 3 (Name / Dauer) · br-05-sauerteig-toast.md › plans.tag.schedule.segments[2] | stockgare / 3–4 h | Entwurf |
| Zeitplan „An einem Tag“ · Abschnitt 4 (Name / Dauer) · br-05-sauerteig-toast.md › plans.tag.schedule.segments[3] | formen / 30 min | Entwurf |
| Zeitplan „An einem Tag“ · Abschnitt 5 (Name / Dauer) · br-05-sauerteig-toast.md › plans.tag.schedule.segments[4] | stückgare / 3–4 h | Entwurf |
| Zeitplan „An einem Tag“ · Abschnitt 6 (Name / Dauer) · br-05-sauerteig-toast.md › plans.tag.schedule.segments[5] | ofen / 35–40 min | Entwurf |
| Zeitplan „An einem Tag“ · Abschnitt 7 (Name / Dauer) · br-05-sauerteig-toast.md › plans.tag.schedule.segments[6] | auskühlen / 2 h | Entwurf |
| Zeitplan „An einem Tag“ · Handgriff 1 · br-05-sauerteig-toast.md › plans.tag.schedule.notes[0] | starter füttern | Entwurf |
| Zeitplan „An einem Tag“ · Handgriff 2 · br-05-sauerteig-toast.md › plans.tag.schedule.notes[1] | kochstück kochen | Entwurf |
| Zeitplan „An einem Tag“ · Handgriff 3 · br-05-sauerteig-toast.md › plans.tag.schedule.notes[2] | kneten, butter rein | Entwurf |
| Zeitplan „An einem Tag“ · Handgriff 4 · br-05-sauerteig-toast.md › plans.tag.schedule.notes[3] | formen | Entwurf |
| Zeitplan „An einem Tag“ · Handgriff 5 · br-05-sauerteig-toast.md › plans.tag.schedule.notes[4] | deckel drauf, ab in den ofen | Entwurf |
| Zeitplan „Über Nacht“ · Tagesnamen unter der Leiste (aus dem Start vorabend 18:00) · br-05-sauerteig-toast.md › plans.nacht.schedule.start | vorabend / tag 1 / tag 2 | fertig |
| Zeitplan „Über Nacht“ · Abschnitt 1 (Name / Dauer) · br-05-sauerteig-toast.md › plans.nacht.schedule.segments[0] | starter / über nacht | Entwurf |
| Zeitplan „Über Nacht“ · Abschnitt 2 (Name / Dauer) · br-05-sauerteig-toast.md › plans.nacht.schedule.segments[1] | mischen / 30 min | Entwurf |
| Zeitplan „Über Nacht“ · Abschnitt 3 (Name / Dauer) · br-05-sauerteig-toast.md › plans.nacht.schedule.segments[2] | stockgare / 3–4 h | Entwurf |
| Zeitplan „Über Nacht“ · Abschnitt 4 (Name / Dauer) · br-05-sauerteig-toast.md › plans.nacht.schedule.segments[3] | formen / 30 min | Entwurf |
| Zeitplan „Über Nacht“ · Abschnitt 5 (Name / Dauer) · br-05-sauerteig-toast.md › plans.nacht.schedule.segments[4] | kühlschrank / über nacht | Entwurf |
| Zeitplan „Über Nacht“ · Abschnitt 6 (Name / Dauer) · br-05-sauerteig-toast.md › plans.nacht.schedule.segments[5] | stückgare / 1–2 h | Entwurf |
| Zeitplan „Über Nacht“ · Abschnitt 7 (Name / Dauer) · br-05-sauerteig-toast.md › plans.nacht.schedule.segments[6] | ofen / 35–40 min | Entwurf |
| Zeitplan „Über Nacht“ · Abschnitt 8 (Name / Dauer) · br-05-sauerteig-toast.md › plans.nacht.schedule.segments[7] | auskühlen / 2 h | Entwurf |
| Zeitplan „Über Nacht“ · Handgriff 1 · br-05-sauerteig-toast.md › plans.nacht.schedule.notes[0] | starter raus, füttern | Entwurf |
| Zeitplan „Über Nacht“ · Handgriff 2 · br-05-sauerteig-toast.md › plans.nacht.schedule.notes[1] | nochmal füttern | Entwurf |
| Zeitplan „Über Nacht“ · Handgriff 3 · br-05-sauerteig-toast.md › plans.nacht.schedule.notes[2] | kochstück kochen | Entwurf |
| Zeitplan „Über Nacht“ · Handgriff 4 · br-05-sauerteig-toast.md › plans.nacht.schedule.notes[3] | kneten, butter rein | Entwurf |
| Zeitplan „Über Nacht“ · Handgriff 5 · br-05-sauerteig-toast.md › plans.nacht.schedule.notes[4] | formen, kühlschrank | Entwurf |
| Zeitplan „Über Nacht“ · Handgriff 6 · br-05-sauerteig-toast.md › plans.nacht.schedule.notes[5] | raus aus dem kühlschrank | Entwurf |
| Zeitplan „Über Nacht“ · Handgriff 7 · br-05-sauerteig-toast.md › plans.nacht.schedule.notes[6] | deckel drauf, ab in den ofen | Entwurf |
| PDF-Bereich · Vorschaubild, vorgelesen · rezepte/[slug].astro | Vorschau: erste Seite des Rezept-PDFs Sauerteig-Toast | fertig |
| Knopf „Was ich gelernt habe“ (Seitenleiste, mobil nach dem Arbeitsplan) · LessonsLink.astro | ? / Was ich gelernt habe → | fertig |

## BR-06 Focaccia

Seite /rezepte/br-06-focaccia/ (noch nicht veröffentlicht, Marke „entwurf“). Quelle: br-06-focaccia.md.

94 Texte: 16 fertig, 78 Entwurf, 0 TODO(valentin).

| Ort/Feld | Aktueller Text | Status |
| --- | --- | --- |
| Browser-Tab und Link-Vorschau · Titel · BaseLayout.astro | Focaccia · pH4 | fertig |
| Suchmaschinen und Link-Vorschau · Beschreibung · br-06-focaccia.md › subtitle | Viel Wasser, gutes Olivenöl und Meersalz. Außen knusprig, innen luftig mit großen Poren. | Entwurf |
| Link-Vorschau-Bild · Code / Titel / Zeile · og/[slug].astro | BR-06 / Focaccia / BR-06 · über nacht · ca. 24 h | fertig |
| Hero · Code · br-06-focaccia.md › code | BR-06 | fertig |
| Hero · Titel (auch Navigation, Rezeptliste, Schriftfeld) · br-06-focaccia.md › title | Focaccia | fertig |
| Hero · Untertitel · br-06-focaccia.md › subtitle | Viel Wasser, gutes Olivenöl und Meersalz. Außen knusprig, innen luftig mit großen Poren. | Entwurf |
| Hero · Zeile unter dem Untertitel, Plan „Über Nacht“ · br-06-focaccia.md › plans.nacht.duration | ca. 24 h | Entwurf |
| Hero · Zeile unter dem Untertitel, Plan „An einem Tag“ · br-06-focaccia.md › plans.tag.duration | ca. 10 h | Entwurf |
| Hero · Foto fehlt noch (Platzhalter) · PhotoPlaceholder.astro | foto folgt | fertig |
| Hero · Maßlinie · br-06-focaccia.md › loaf.lengthCm, loaf.widthCm | 30 × 20 cm | Entwurf |
| Hero · Maßlinie, vorgelesen · rezepte/[slug].astro | Focaccia etwa 30 cm lang und 20 cm breit | Entwurf |
| Mehl-Variante (nur vorgelesen, Tabellenbeschriftung „Zutaten …“) · br-06-focaccia.md › variants[0].label | Standard | Entwurf |
| Umschalter plan · Option 1 · br-06-focaccia.md › plans.nacht.label | Über Nacht | fertig |
| Umschalter plan · Option 2 · br-06-focaccia.md › plans.tag.label | An einem Tag | fertig |
| Stückliste · Kopf rechts (Ertrag) · br-06-focaccia.md › loaf.yieldLabel | 1 blech | Entwurf |
| Stückliste · Pos. 01 (Menge / Zutat) · br-06-focaccia.md › variants[0].ingredients[0] | 500 g / Weizenmehl T55, mind. 12 % Eiweiß | Entwurf |
| Stückliste · Pos. 02 (Menge / Zutat) · br-06-focaccia.md › variants[0].ingredients[1] | 390 g / Wasser | Entwurf |
| Stückliste · Pos. 03 (Menge / Zutat) · br-06-focaccia.md › variants[0].ingredients[2] | 120 g / Starter | Entwurf |
| Stückliste · Pos. 04 (Menge / Zutat) · br-06-focaccia.md › variants[0].ingredients[3] | 15 ml / Olivenöl (im Teig) | Entwurf |
| Stückliste · Pos. 05 (Menge / Zutat) · br-06-focaccia.md › variants[0].ingredients[4] | 10 g / Salz | Entwurf |
| Stückliste · Fußzeile (Gärkorb/Form) · br-06-focaccia.md › loaf.basket | backform, ca. 30 × 20 cm | Entwurf |
| Schriftfeld · plan, nur Desktop („Über Nacht“) · br-06-focaccia.md › plans.nacht.label | Über Nacht | fertig |
| Schriftfeld · dauer, nur Desktop („Über Nacht“) · br-06-focaccia.md › plans.nacht.duration | ca. 24 h | Entwurf |
| Schriftfeld · plan, nur Desktop („An einem Tag“) · br-06-focaccia.md › plans.tag.label | An einem Tag | fertig |
| Schriftfeld · dauer, nur Desktop („An einem Tag“) · br-06-focaccia.md › plans.tag.duration | ca. 10 h | Entwurf |
| Schriftfeld · stand (Datum der letzten Änderung, automatisch aus Git) · recipeStand.ts | 12/2026 | fertig |
| Krume · Foto fehlt noch (Platzhalter) · PhotoPlaceholder.astro | foto folgt | fertig |
| Krume · Bildunterschrift rechts · rezepte/[slug].astro | krume · Focaccia | fertig |
| Arbeitsplan „Über Nacht“ · Phase ab 010 · br-06-focaccia.md › plans.nacht.steps[0].phase | Vorabend | Entwurf |
| Arbeitsplan „Über Nacht“ · 010 · Arbeitsgang · br-06-focaccia.md › plans.nacht.steps[0].text | Starter aus dem Kühlschrank nehmen und füttern. | Entwurf |
| Arbeitsplan „Über Nacht“ · 010 · Dauer · br-06-focaccia.md › plans.nacht.steps[0].duration | 5 min | Entwurf |
| Arbeitsplan „Über Nacht“ · Phase ab 020 · br-06-focaccia.md › plans.nacht.steps[1].phase | Morgens | Entwurf |
| Arbeitsplan „Über Nacht“ · 020 · Arbeitsgang · br-06-focaccia.md › plans.nacht.steps[1].text | Starter füttern, etwas mehr ansetzen als das Rezept braucht (so bleibt genug für einen frischen Starter übrig), warten bis er verdoppelt ist. | Entwurf |
| Arbeitsplan „Über Nacht“ · 020 · Dauer · br-06-focaccia.md › plans.nacht.steps[1].duration | 3–6 h | Entwurf |
| Arbeitsplan „Über Nacht“ · Phase ab 030 · br-06-focaccia.md › plans.nacht.steps[2].phase | Mittags | Entwurf |
| Arbeitsplan „Über Nacht“ · 030 · Arbeitsgang · br-06-focaccia.md › plans.nacht.steps[2].text | Mehl, Wasser und Starter mischen. Dann Salz und 15 ml Olivenöl einarbeiten. | Entwurf |
| Arbeitsplan „Über Nacht“ · 030 · Randnotiz · br-06-focaccia.md › plans.nacht.steps[2].note | autolyse lasse ich meistens weg. starter kommt bei mir direkt mit rein. | Entwurf |
| Arbeitsplan „Über Nacht“ · 040 · Arbeitsgang · br-06-focaccia.md › plans.nacht.steps[3].text | Stockgare mit 3–4 Runden Dehnen und Falten im Abstand von 30 min. Nur falten, nie kneten. | Entwurf |
| Arbeitsplan „Über Nacht“ · 040 · Dauer · br-06-focaccia.md › plans.nacht.steps[3].duration | 3–4 h | Entwurf |
| Arbeitsplan „Über Nacht“ · Phase ab 050 · br-06-focaccia.md › plans.nacht.steps[4].phase | Nachmittags | Entwurf |
| Arbeitsplan „Über Nacht“ · 050 · Arbeitsgang · br-06-focaccia.md › plans.nacht.steps[4].text | Die Form mit Backpapier auslegen und reichlich Olivenöl hineingeben. Den Teig in die Form geben, abdecken und in den Kühlschrank stellen. | Entwurf |
| Arbeitsplan „Über Nacht“ · 050 · Dauer · br-06-focaccia.md › plans.nacht.steps[4].duration | 12–16 h | Entwurf |
| Arbeitsplan „Über Nacht“ · Phase ab 060 · br-06-focaccia.md › plans.nacht.steps[5].phase | Tag 2 | Entwurf |
| Arbeitsplan „Über Nacht“ · 060 · Arbeitsgang · br-06-focaccia.md › plans.nacht.steps[5].text | Den Teig bei Raumtemperatur stehen lassen, bis er weich und blasig ist. Mit geölten Fingern in die Ecken schieben, nicht mehr falten. | Entwurf |
| Arbeitsplan „Über Nacht“ · 060 · Dauer · br-06-focaccia.md › plans.nacht.steps[5].duration | 1,5–2 h | Entwurf |
| Arbeitsplan „Über Nacht“ · 060 · Randnotiz · br-06-focaccia.md › plans.nacht.steps[5].note | mit geölten fingern in die ecken schieben und kleine kuhlen in den teig drücken. | Entwurf |
| Arbeitsplan „Über Nacht“ · 070 · Arbeitsgang · br-06-focaccia.md › plans.nacht.steps[6].text | Den Ofen auf 220 °C vorheizen. Mit geölten Fingern Dellen in den Teig drücken, Olivenöl und grobes Meersalz darauf geben, dazu Belag nach Wahl. Auf der untersten Schiene 22–25 min bei 220 °C backen. | Entwurf |
| Arbeitsplan „Über Nacht“ · 070 · Dauer · br-06-focaccia.md › plans.nacht.steps[6].duration | 22–25 min | Entwurf |
| Arbeitsplan „Über Nacht“ · 080 · Arbeitsgang · br-06-focaccia.md › plans.nacht.steps[7].text | Sofort aus der Form nehmen und 15–20 min auskühlen lassen. | Entwurf |
| Arbeitsplan „Über Nacht“ · 080 · Dauer · br-06-focaccia.md › plans.nacht.steps[7].duration | 15–20 min | Entwurf |
| Arbeitsplan „An einem Tag“ · Phase ab 010 · br-06-focaccia.md › plans.tag.steps[0].phase | Morgens | Entwurf |
| Arbeitsplan „An einem Tag“ · 010 · Arbeitsgang · br-06-focaccia.md › plans.tag.steps[0].text | Starter füttern, etwas mehr ansetzen als das Rezept braucht (so bleibt genug für einen frischen Starter übrig), warten bis er verdoppelt ist. | Entwurf |
| Arbeitsplan „An einem Tag“ · 010 · Dauer · br-06-focaccia.md › plans.tag.steps[0].duration | 3–6 h | Entwurf |
| Arbeitsplan „An einem Tag“ · Phase ab 020 · br-06-focaccia.md › plans.tag.steps[1].phase | Mittags | Entwurf |
| Arbeitsplan „An einem Tag“ · 020 · Arbeitsgang · br-06-focaccia.md › plans.tag.steps[1].text | Mehl, Wasser und Starter mischen. Dann Salz und 15 ml Olivenöl einarbeiten. | Entwurf |
| Arbeitsplan „An einem Tag“ · 020 · Randnotiz · br-06-focaccia.md › plans.tag.steps[1].note | autolyse lasse ich meistens weg. starter kommt bei mir direkt mit rein. | Entwurf |
| Arbeitsplan „An einem Tag“ · Phase ab 030 · br-06-focaccia.md › plans.tag.steps[2].phase | Nachmittags | Entwurf |
| Arbeitsplan „An einem Tag“ · 030 · Arbeitsgang · br-06-focaccia.md › plans.tag.steps[2].text | Stockgare mit 3–4 Runden Dehnen und Falten im Abstand von 30 min. Nur falten, nie kneten. Ab dem Starter gerechnet dauert die Stockgare etwa 5 h. | Entwurf |
| Arbeitsplan „An einem Tag“ · 030 · Dauer · br-06-focaccia.md › plans.tag.steps[2].duration | ca. 5 h | Entwurf |
| Arbeitsplan „An einem Tag“ · Phase ab 040 · br-06-focaccia.md › plans.tag.steps[3].phase | Abends | Entwurf |
| Arbeitsplan „An einem Tag“ · 040 · Arbeitsgang · br-06-focaccia.md › plans.tag.steps[3].text | Die Form mit Backpapier auslegen und reichlich Olivenöl hineingeben. Den Teig hineingeben, mit geölten Fingern in die Ecken schieben und 45 min ruhen lassen. Nicht mehr falten. | Entwurf |
| Arbeitsplan „An einem Tag“ · 040 · Dauer · br-06-focaccia.md › plans.tag.steps[3].duration | 45 min | Entwurf |
| Arbeitsplan „An einem Tag“ · 040 · Randnotiz · br-06-focaccia.md › plans.tag.steps[3].note | mit geölten fingern in die ecken schieben und kleine kuhlen in den teig drücken. | Entwurf |
| Arbeitsplan „An einem Tag“ · 050 · Arbeitsgang · br-06-focaccia.md › plans.tag.steps[4].text | Den Ofen auf 220 °C vorheizen. Mit geölten Fingern Dellen in den Teig drücken, Olivenöl und grobes Meersalz darauf geben, dazu Belag nach Wahl. Auf der untersten Schiene 22–25 min bei 220 °C backen. | Entwurf |
| Arbeitsplan „An einem Tag“ · 050 · Dauer · br-06-focaccia.md › plans.tag.steps[4].duration | 22–25 min | Entwurf |
| Arbeitsplan „An einem Tag“ · 060 · Arbeitsgang · br-06-focaccia.md › plans.tag.steps[5].text | Sofort aus der Form nehmen und 15–20 min auskühlen lassen. | Entwurf |
| Arbeitsplan „An einem Tag“ · 060 · Dauer · br-06-focaccia.md › plans.tag.steps[5].duration | 15–20 min | Entwurf |
| Zeitplan „Über Nacht“ · Tagesnamen unter der Leiste (aus dem Start vorabend 21:00) · br-06-focaccia.md › plans.nacht.schedule.start | vorabend / tag 1 / tag 2 | fertig |
| Zeitplan „Über Nacht“ · Abschnitt 1 (Name / Dauer) · br-06-focaccia.md › plans.nacht.schedule.segments[0] | starter / über nacht | Entwurf |
| Zeitplan „Über Nacht“ · Abschnitt 2 (Name / Dauer) · br-06-focaccia.md › plans.nacht.schedule.segments[1] | stockgare / 3–4 h | Entwurf |
| Zeitplan „Über Nacht“ · Abschnitt 3 (Name / Dauer) · br-06-focaccia.md › plans.nacht.schedule.segments[2] | kühlschrank / 12–16 h | Entwurf |
| Zeitplan „Über Nacht“ · Abschnitt 4 (Name / Dauer) · br-06-focaccia.md › plans.nacht.schedule.segments[3] | gare / 1,5–2 h | Entwurf |
| Zeitplan „Über Nacht“ · Abschnitt 5 (Name / Dauer) · br-06-focaccia.md › plans.nacht.schedule.segments[4] | ofen / 22–25 min | Entwurf |
| Zeitplan „Über Nacht“ · Abschnitt 6 (Name / Dauer) · br-06-focaccia.md › plans.nacht.schedule.segments[5] | auskühlen / 15–20 min | Entwurf |
| Zeitplan „Über Nacht“ · Handgriff 1 · br-06-focaccia.md › plans.nacht.schedule.notes[0] | starter raus, füttern | Entwurf |
| Zeitplan „Über Nacht“ · Handgriff 2 · br-06-focaccia.md › plans.nacht.schedule.notes[1] | nochmal füttern | Entwurf |
| Zeitplan „Über Nacht“ · Handgriff 3 · br-06-focaccia.md › plans.nacht.schedule.notes[2] | mischen, salz + öl rein | Entwurf |
| Zeitplan „Über Nacht“ · Handgriff 4 · br-06-focaccia.md › plans.nacht.schedule.notes[3] | dehnen & falten | Entwurf |
| Zeitplan „Über Nacht“ · Handgriff 5 · br-06-focaccia.md › plans.nacht.schedule.notes[4] | in die form, kühlschrank | Entwurf |
| Zeitplan „Über Nacht“ · Handgriff 6 · br-06-focaccia.md › plans.nacht.schedule.notes[5] | raus aus dem kühlschrank | Entwurf |
| Zeitplan „Über Nacht“ · Handgriff 7 · br-06-focaccia.md › plans.nacht.schedule.notes[6] | dellen, ab in den ofen | Entwurf |
| Zeitplan „An einem Tag“ · Tagesnamen unter der Leiste (aus dem Start tag 1 09:30) · br-06-focaccia.md › plans.tag.schedule.start | tag 1 | fertig |
| Zeitplan „An einem Tag“ · Abschnitt 1 (Name / Dauer) · br-06-focaccia.md › plans.tag.schedule.segments[0] | starter / 3–6 h | Entwurf |
| Zeitplan „An einem Tag“ · Abschnitt 2 (Name / Dauer) · br-06-focaccia.md › plans.tag.schedule.segments[1] | stockgare / ca. 5 h | Entwurf |
| Zeitplan „An einem Tag“ · Abschnitt 3 (Name / Dauer) · br-06-focaccia.md › plans.tag.schedule.segments[2] | in der form / 45 min | Entwurf |
| Zeitplan „An einem Tag“ · Abschnitt 4 (Name / Dauer) · br-06-focaccia.md › plans.tag.schedule.segments[3] | ofen / 22–25 min | Entwurf |
| Zeitplan „An einem Tag“ · Abschnitt 5 (Name / Dauer) · br-06-focaccia.md › plans.tag.schedule.segments[4] | auskühlen / 15–20 min | Entwurf |
| Zeitplan „An einem Tag“ · Handgriff 1 · br-06-focaccia.md › plans.tag.schedule.notes[0] | starter füttern | Entwurf |
| Zeitplan „An einem Tag“ · Handgriff 2 · br-06-focaccia.md › plans.tag.schedule.notes[1] | mischen, salz + öl rein | Entwurf |
| Zeitplan „An einem Tag“ · Handgriff 3 · br-06-focaccia.md › plans.tag.schedule.notes[2] | dehnen & falten | Entwurf |
| Zeitplan „An einem Tag“ · Handgriff 4 · br-06-focaccia.md › plans.tag.schedule.notes[3] | in die form | Entwurf |
| Zeitplan „An einem Tag“ · Handgriff 5 · br-06-focaccia.md › plans.tag.schedule.notes[4] | dellen, ab in den ofen | Entwurf |
| PDF-Bereich · Vorschaubild, vorgelesen · rezepte/[slug].astro | Vorschau: erste Seite des Rezept-PDFs Focaccia | fertig |
| Knopf „Was ich gelernt habe“ (Seitenleiste, mobil nach dem Arbeitsplan) · LessonsLink.astro | ? / Was ich gelernt habe → | fertig |

## BR-07 Ciabatta

Seite /rezepte/br-07-ciabatta/ (noch nicht veröffentlicht, Marke „entwurf“). Quelle: br-07-ciabatta.md.

113 Texte: 16 fertig, 95 Entwurf, 2 TODO(valentin).

| Ort/Feld | Aktueller Text | Status |
| --- | --- | --- |
| Browser-Tab und Link-Vorschau · Titel · BaseLayout.astro | Ciabatta · pH4 | fertig |
| Suchmaschinen und Link-Vorschau · Beschreibung · br-07-ciabatta.md › subtitle | Dünne, splittrige Kruste und eine offene, glänzende Krume. Zum Belegen oder einfach mit Olivenöl. | Entwurf |
| Link-Vorschau-Bild · Code / Titel / Zeile · og/[slug].astro | BR-07 / Ciabatta / BR-07 · über nacht · ca. 27 h | fertig |
| Hero · Code · br-07-ciabatta.md › code | BR-07 | fertig |
| Hero · Titel (auch Navigation, Rezeptliste, Schriftfeld) · br-07-ciabatta.md › title | Ciabatta | fertig |
| Hero · Untertitel · br-07-ciabatta.md › subtitle | Dünne, splittrige Kruste und eine offene, glänzende Krume. Zum Belegen oder einfach mit Olivenöl. | Entwurf |
| Hero · Zeile unter dem Untertitel, Plan „Über Nacht“ · br-07-ciabatta.md › plans.nacht.duration | ca. 27 h | Entwurf |
| Hero · Zeile unter dem Untertitel, Plan „An einem Tag“ · br-07-ciabatta.md › plans.tag.duration | ca. 10 h | Entwurf |
| Hero · Foto fehlt noch (Platzhalter) · PhotoPlaceholder.astro | foto folgt | fertig |
| Hero · Maßlinie · br-07-ciabatta.md › loaf.sizePlaceholder | TODO(valentin): maße | TODO(valentin) |
| Hero · Maßlinie, vorgelesen · rezepte/[slug].astro | Ciabatta, TODO(valentin): maße | TODO(valentin) |
| Mehl-Variante (nur vorgelesen, Tabellenbeschriftung „Zutaten …“) · br-07-ciabatta.md › variants[0].label | Standard | Entwurf |
| Umschalter plan · Option 1 · br-07-ciabatta.md › plans.nacht.label | Über Nacht | fertig |
| Umschalter plan · Option 2 · br-07-ciabatta.md › plans.tag.label | An einem Tag | fertig |
| Stückliste · Kopf rechts (Ertrag) · br-07-ciabatta.md › loaf.yieldLabel | 4 ciabatta | Entwurf |
| Stückliste · Pos. 01 (Menge / Zutat) · br-07-ciabatta.md › variants[0].ingredients[0] | 500 g / Weizenmehl T55, mind. 12 % Eiweiß | Entwurf |
| Stückliste · Pos. 02 (Menge / Zutat) · br-07-ciabatta.md › variants[0].ingredients[1] | 370 g / Wasser | Entwurf |
| Stückliste · Pos. 03 (Menge / Zutat) · br-07-ciabatta.md › variants[0].ingredients[2] | 30 g / Wasser (mit dem Salz) | Entwurf |
| Stückliste · Pos. 04 (Menge / Zutat) · br-07-ciabatta.md › variants[0].ingredients[3] | 120 g / Starter | Entwurf |
| Stückliste · Pos. 05 (Menge / Zutat) · br-07-ciabatta.md › variants[0].ingredients[4] | 10 g / Salz | Entwurf |
| Stückliste · Fußzeile (Gärkorb/Form) · br-07-ciabatta.md › loaf.basket | blech mit backpapier | Entwurf |
| Schriftfeld · plan, nur Desktop („Über Nacht“) · br-07-ciabatta.md › plans.nacht.label | Über Nacht | fertig |
| Schriftfeld · dauer, nur Desktop („Über Nacht“) · br-07-ciabatta.md › plans.nacht.duration | ca. 27 h | Entwurf |
| Schriftfeld · plan, nur Desktop („An einem Tag“) · br-07-ciabatta.md › plans.tag.label | An einem Tag | fertig |
| Schriftfeld · dauer, nur Desktop („An einem Tag“) · br-07-ciabatta.md › plans.tag.duration | ca. 10 h | Entwurf |
| Schriftfeld · stand (Datum der letzten Änderung, automatisch aus Git) · recipeStand.ts | 12/2026 | fertig |
| Krume · Foto fehlt noch (Platzhalter) · PhotoPlaceholder.astro | foto folgt | fertig |
| Krume · Bildunterschrift rechts · rezepte/[slug].astro | krume · Ciabatta | fertig |
| Arbeitsplan „Über Nacht“ · Phase ab 010 · br-07-ciabatta.md › plans.nacht.steps[0].phase | Vorabend | Entwurf |
| Arbeitsplan „Über Nacht“ · 010 · Arbeitsgang · br-07-ciabatta.md › plans.nacht.steps[0].text | Starter aus dem Kühlschrank nehmen und füttern. | Entwurf |
| Arbeitsplan „Über Nacht“ · 010 · Dauer · br-07-ciabatta.md › plans.nacht.steps[0].duration | 5 min | Entwurf |
| Arbeitsplan „Über Nacht“ · Phase ab 020 · br-07-ciabatta.md › plans.nacht.steps[1].phase | Morgens | Entwurf |
| Arbeitsplan „Über Nacht“ · 020 · Arbeitsgang · br-07-ciabatta.md › plans.nacht.steps[1].text | Starter füttern, etwas mehr ansetzen als das Rezept braucht (so bleibt genug für einen frischen Starter übrig), warten bis er verdoppelt ist. | Entwurf |
| Arbeitsplan „Über Nacht“ · 020 · Dauer · br-07-ciabatta.md › plans.nacht.steps[1].duration | 3–6 h | Entwurf |
| Arbeitsplan „Über Nacht“ · 030 · Arbeitsgang · br-07-ciabatta.md › plans.nacht.steps[2].text | Mehl mit 370 g Wasser mischen und ruhen lassen (Autolyse). Starter und Salz kommen noch nicht dazu. | Entwurf |
| Arbeitsplan „Über Nacht“ · 030 · Dauer · br-07-ciabatta.md › plans.nacht.steps[2].duration | 45 min | Entwurf |
| Arbeitsplan „Über Nacht“ · 030 · Randnotiz · br-07-ciabatta.md › plans.nacht.steps[2].note | autolyse lasse ich meistens weg. starter kommt bei mir direkt mit rein. | Entwurf |
| Arbeitsplan „Über Nacht“ · 040 · Arbeitsgang · br-07-ciabatta.md › plans.nacht.steps[3].text | Starter einarbeiten und 30 min ruhen lassen. | Entwurf |
| Arbeitsplan „Über Nacht“ · 040 · Dauer · br-07-ciabatta.md › plans.nacht.steps[3].duration | 30 min | Entwurf |
| Arbeitsplan „Über Nacht“ · 050 · Arbeitsgang · br-07-ciabatta.md › plans.nacht.steps[4].text | Salz mit den restlichen 30 g Wasser einarbeiten und 30 min ruhen lassen. | Entwurf |
| Arbeitsplan „Über Nacht“ · 050 · Dauer · br-07-ciabatta.md › plans.nacht.steps[4].duration | 30 min | Entwurf |
| Arbeitsplan „Über Nacht“ · 050 · Randnotiz · br-07-ciabatta.md › plans.nacht.steps[4].note | das salz gebe ich meistens direkt vor dem ersten falten dazu. das verteilt sich dann schon. | Entwurf |
| Arbeitsplan „Über Nacht“ · Phase ab 060 · br-07-ciabatta.md › plans.nacht.steps[5].phase | Mittags | Entwurf |
| Arbeitsplan „Über Nacht“ · 060 · Arbeitsgang · br-07-ciabatta.md › plans.nacht.steps[5].text | 4 Runden Dehnen und Falten im Abstand von 30 min, mit nassen Händen. Die Stockgare läuft hier nur bis etwa +40 % Volumen. | Entwurf |
| Arbeitsplan „Über Nacht“ · 060 · Dauer · br-07-ciabatta.md › plans.nacht.steps[5].duration | ca. 2 h | Entwurf |
| Arbeitsplan „Über Nacht“ · 060 · Randnotiz · br-07-ciabatta.md › plans.nacht.steps[5].note | nasse hände, sonst klebt alles. | Entwurf |
| Arbeitsplan „Über Nacht“ · 070 · Arbeitsgang · br-07-ciabatta.md › plans.nacht.steps[6].text | Den Teig in eine geölte Dose geben und in den Kühlschrank stellen. | Entwurf |
| Arbeitsplan „Über Nacht“ · 070 · Dauer · br-07-ciabatta.md › plans.nacht.steps[6].duration | 12–16 h | Entwurf |
| Arbeitsplan „Über Nacht“ · Phase ab 080 · br-07-ciabatta.md › plans.nacht.steps[7].phase | Tag 2 | Entwurf |
| Arbeitsplan „Über Nacht“ · 080 · Arbeitsgang · br-07-ciabatta.md › plans.nacht.steps[7].text | Den Teig 1–2 h bei Raumtemperatur akklimatisieren lassen. | Entwurf |
| Arbeitsplan „Über Nacht“ · 080 · Dauer · br-07-ciabatta.md › plans.nacht.steps[7].duration | 1–2 h | Entwurf |
| Arbeitsplan „Über Nacht“ · 090 · Arbeitsgang · br-07-ciabatta.md › plans.nacht.steps[8].text | Den Teig auf eine stark bemehlte Fläche kippen und nicht entgasen. In 4 Streifen teilen, auf Backpapier heben und leicht in die Länge ziehen. 30–40 min ruhen lassen. | Entwurf |
| Arbeitsplan „Über Nacht“ · 090 · Dauer · br-07-ciabatta.md › plans.nacht.steps[8].duration | 30–40 min | Entwurf |
| Arbeitsplan „Über Nacht“ · 090 · Randnotiz · br-07-ciabatta.md › plans.nacht.steps[8].note | nicht mehr formen, nur teilen. die luft soll im teig bleiben. | Entwurf |
| Arbeitsplan „Über Nacht“ · 100 · Arbeitsgang · br-07-ciabatta.md › plans.nacht.steps[9].text | Den Ofen mit Blech und einer Schale Wasser auf 240 °C vorheizen, am besten schon während der Ruhezeit. Die Ciabatta mit dem Backpapier aufs heiße Blech setzen und 10 min mit Dampf backen. Dann die Wasserschale herausnehmen und 10–15 min fertig backen. | Entwurf |
| Arbeitsplan „Über Nacht“ · 100 · Dauer · br-07-ciabatta.md › plans.nacht.steps[9].duration | 20–25 min | Entwurf |
| Arbeitsplan „Über Nacht“ · 110 · Arbeitsgang · br-07-ciabatta.md › plans.nacht.steps[10].text | 30–40 min auskühlen lassen. | Entwurf |
| Arbeitsplan „Über Nacht“ · 110 · Dauer · br-07-ciabatta.md › plans.nacht.steps[10].duration | 30–40 min | Entwurf |
| Arbeitsplan „An einem Tag“ · Phase ab 010 · br-07-ciabatta.md › plans.tag.steps[0].phase | Morgens | Entwurf |
| Arbeitsplan „An einem Tag“ · 010 · Arbeitsgang · br-07-ciabatta.md › plans.tag.steps[0].text | Starter füttern, etwas mehr ansetzen als das Rezept braucht (so bleibt genug für einen frischen Starter übrig), warten bis er verdoppelt ist. | Entwurf |
| Arbeitsplan „An einem Tag“ · 010 · Dauer · br-07-ciabatta.md › plans.tag.steps[0].duration | 3–6 h | Entwurf |
| Arbeitsplan „An einem Tag“ · 020 · Arbeitsgang · br-07-ciabatta.md › plans.tag.steps[1].text | Mehl mit 370 g Wasser mischen und ruhen lassen (Autolyse). Starter und Salz kommen noch nicht dazu. | Entwurf |
| Arbeitsplan „An einem Tag“ · 020 · Dauer · br-07-ciabatta.md › plans.tag.steps[1].duration | 45 min | Entwurf |
| Arbeitsplan „An einem Tag“ · 020 · Randnotiz · br-07-ciabatta.md › plans.tag.steps[1].note | autolyse lasse ich meistens weg. starter kommt bei mir direkt mit rein. | Entwurf |
| Arbeitsplan „An einem Tag“ · 030 · Arbeitsgang · br-07-ciabatta.md › plans.tag.steps[2].text | Starter einarbeiten und 30 min ruhen lassen. | Entwurf |
| Arbeitsplan „An einem Tag“ · 030 · Dauer · br-07-ciabatta.md › plans.tag.steps[2].duration | 30 min | Entwurf |
| Arbeitsplan „An einem Tag“ · 040 · Arbeitsgang · br-07-ciabatta.md › plans.tag.steps[3].text | Salz mit den restlichen 30 g Wasser einarbeiten und 30 min ruhen lassen. | Entwurf |
| Arbeitsplan „An einem Tag“ · 040 · Dauer · br-07-ciabatta.md › plans.tag.steps[3].duration | 30 min | Entwurf |
| Arbeitsplan „An einem Tag“ · 040 · Randnotiz · br-07-ciabatta.md › plans.tag.steps[3].note | das salz gebe ich meistens direkt vor dem ersten falten dazu. das verteilt sich dann schon. | Entwurf |
| Arbeitsplan „An einem Tag“ · Phase ab 050 · br-07-ciabatta.md › plans.tag.steps[4].phase | Mittags | Entwurf |
| Arbeitsplan „An einem Tag“ · 050 · Arbeitsgang · br-07-ciabatta.md › plans.tag.steps[4].text | Stockgare mit 4 Runden Dehnen und Falten im Abstand von 30 min, mit nassen Händen. Dann weiter gehen lassen, bis der Teig etwa +70 % Volumen hat. | Entwurf |
| Arbeitsplan „An einem Tag“ · 050 · Dauer · br-07-ciabatta.md › plans.tag.steps[4].duration | ca. 3 h | Entwurf |
| Arbeitsplan „An einem Tag“ · 050 · Randnotiz · br-07-ciabatta.md › plans.tag.steps[4].note | nasse hände, sonst klebt alles. | Entwurf |
| Arbeitsplan „An einem Tag“ · Phase ab 060 · br-07-ciabatta.md › plans.tag.steps[5].phase | Nachmittags | Entwurf |
| Arbeitsplan „An einem Tag“ · 060 · Arbeitsgang · br-07-ciabatta.md › plans.tag.steps[5].text | Den Teig auf eine stark bemehlte Fläche kippen und nicht entgasen. In 4 Streifen teilen, auf Backpapier heben und leicht in die Länge ziehen. 30–40 min ruhen lassen. | Entwurf |
| Arbeitsplan „An einem Tag“ · 060 · Dauer · br-07-ciabatta.md › plans.tag.steps[5].duration | 30–40 min | Entwurf |
| Arbeitsplan „An einem Tag“ · 060 · Randnotiz · br-07-ciabatta.md › plans.tag.steps[5].note | nicht mehr formen, nur teilen. die luft soll im teig bleiben. | Entwurf |
| Arbeitsplan „An einem Tag“ · 070 · Arbeitsgang · br-07-ciabatta.md › plans.tag.steps[6].text | Den Ofen mit Blech und einer Schale Wasser auf 240 °C vorheizen, am besten schon während der Ruhezeit. Die Ciabatta mit dem Backpapier aufs heiße Blech setzen und 10 min mit Dampf backen. Dann die Wasserschale herausnehmen und 10–15 min fertig backen. | Entwurf |
| Arbeitsplan „An einem Tag“ · 070 · Dauer · br-07-ciabatta.md › plans.tag.steps[6].duration | 20–25 min | Entwurf |
| Arbeitsplan „An einem Tag“ · 080 · Arbeitsgang · br-07-ciabatta.md › plans.tag.steps[7].text | 30–40 min auskühlen lassen. | Entwurf |
| Arbeitsplan „An einem Tag“ · 080 · Dauer · br-07-ciabatta.md › plans.tag.steps[7].duration | 30–40 min | Entwurf |
| Zeitplan „Über Nacht“ · Tagesnamen unter der Leiste (aus dem Start vorabend 18:00) · br-07-ciabatta.md › plans.nacht.schedule.start | vorabend / tag 1 / tag 2 | fertig |
| Zeitplan „Über Nacht“ · Abschnitt 1 (Name / Dauer) · br-07-ciabatta.md › plans.nacht.schedule.segments[0] | starter / über nacht | Entwurf |
| Zeitplan „Über Nacht“ · Abschnitt 2 (Name / Dauer) · br-07-ciabatta.md › plans.nacht.schedule.segments[1] | autolyse / 45 min | Entwurf |
| Zeitplan „Über Nacht“ · Abschnitt 3 (Name / Dauer) · br-07-ciabatta.md › plans.nacht.schedule.segments[2] | stockgare / ca. 3 h | Entwurf |
| Zeitplan „Über Nacht“ · Abschnitt 4 (Name / Dauer) · br-07-ciabatta.md › plans.nacht.schedule.segments[3] | kühlschrank / 12–16 h | Entwurf |
| Zeitplan „Über Nacht“ · Abschnitt 5 (Name / Dauer) · br-07-ciabatta.md › plans.nacht.schedule.segments[4] | akklimatisieren / 1–2 h | Entwurf |
| Zeitplan „Über Nacht“ · Abschnitt 6 (Name / Dauer) · br-07-ciabatta.md › plans.nacht.schedule.segments[5] | ruhen / 30–40 min | Entwurf |
| Zeitplan „Über Nacht“ · Abschnitt 7 (Name / Dauer) · br-07-ciabatta.md › plans.nacht.schedule.segments[6] | ofen / 20–25 min | Entwurf |
| Zeitplan „Über Nacht“ · Abschnitt 8 (Name / Dauer) · br-07-ciabatta.md › plans.nacht.schedule.segments[7] | auskühlen / 30–40 min | Entwurf |
| Zeitplan „Über Nacht“ · Handgriff 1 · br-07-ciabatta.md › plans.nacht.schedule.notes[0] | starter raus, füttern | Entwurf |
| Zeitplan „Über Nacht“ · Handgriff 2 · br-07-ciabatta.md › plans.nacht.schedule.notes[1] | nochmal füttern | Entwurf |
| Zeitplan „Über Nacht“ · Handgriff 3 · br-07-ciabatta.md › plans.nacht.schedule.notes[2] | mehl + wasser mischen | Entwurf |
| Zeitplan „Über Nacht“ · Handgriff 4 · br-07-ciabatta.md › plans.nacht.schedule.notes[3] | starter + salz rein | Entwurf |
| Zeitplan „Über Nacht“ · Handgriff 5 · br-07-ciabatta.md › plans.nacht.schedule.notes[4] | falten, nasse hände | Entwurf |
| Zeitplan „Über Nacht“ · Handgriff 6 · br-07-ciabatta.md › plans.nacht.schedule.notes[5] | in die dose, kühlschrank | Entwurf |
| Zeitplan „Über Nacht“ · Handgriff 7 · br-07-ciabatta.md › plans.nacht.schedule.notes[6] | teilen | Entwurf |
| Zeitplan „Über Nacht“ · Handgriff 8 · br-07-ciabatta.md › plans.nacht.schedule.notes[7] | ab in den ofen | Entwurf |
| Zeitplan „An einem Tag“ · Tagesnamen unter der Leiste (aus dem Start tag 1 06:30) · br-07-ciabatta.md › plans.tag.schedule.start | tag 1 | fertig |
| Zeitplan „An einem Tag“ · Abschnitt 1 (Name / Dauer) · br-07-ciabatta.md › plans.tag.schedule.segments[0] | starter / 3–6 h | Entwurf |
| Zeitplan „An einem Tag“ · Abschnitt 2 (Name / Dauer) · br-07-ciabatta.md › plans.tag.schedule.segments[1] | autolyse / 45 min | Entwurf |
| Zeitplan „An einem Tag“ · Abschnitt 3 (Name / Dauer) · br-07-ciabatta.md › plans.tag.schedule.segments[2] | stockgare / ca. 4 h | Entwurf |
| Zeitplan „An einem Tag“ · Abschnitt 4 (Name / Dauer) · br-07-ciabatta.md › plans.tag.schedule.segments[3] | ruhen / 30–40 min | Entwurf |
| Zeitplan „An einem Tag“ · Abschnitt 5 (Name / Dauer) · br-07-ciabatta.md › plans.tag.schedule.segments[4] | ofen / 20–25 min | Entwurf |
| Zeitplan „An einem Tag“ · Abschnitt 6 (Name / Dauer) · br-07-ciabatta.md › plans.tag.schedule.segments[5] | auskühlen / 30–40 min | Entwurf |
| Zeitplan „An einem Tag“ · Handgriff 1 · br-07-ciabatta.md › plans.tag.schedule.notes[0] | starter füttern | Entwurf |
| Zeitplan „An einem Tag“ · Handgriff 2 · br-07-ciabatta.md › plans.tag.schedule.notes[1] | mehl + wasser mischen | Entwurf |
| Zeitplan „An einem Tag“ · Handgriff 3 · br-07-ciabatta.md › plans.tag.schedule.notes[2] | starter + salz rein | Entwurf |
| Zeitplan „An einem Tag“ · Handgriff 4 · br-07-ciabatta.md › plans.tag.schedule.notes[3] | falten, nasse hände | Entwurf |
| Zeitplan „An einem Tag“ · Handgriff 5 · br-07-ciabatta.md › plans.tag.schedule.notes[4] | teilen | Entwurf |
| Zeitplan „An einem Tag“ · Handgriff 6 · br-07-ciabatta.md › plans.tag.schedule.notes[5] | ab in den ofen | Entwurf |
| PDF-Bereich · Vorschaubild, vorgelesen · rezepte/[slug].astro | Vorschau: erste Seite des Rezept-PDFs Ciabatta | fertig |
| Knopf „Was ich gelernt habe“ (Seitenleiste, mobil nach dem Arbeitsplan) · LessonsLink.astro | ? / Was ich gelernt habe → | fertig |

## BR-08 Baguette

Seite /rezepte/br-08-baguette/ (noch nicht veröffentlicht, Marke „entwurf“). Quelle: br-08-baguette.md.

116 Texte: 16 fertig, 98 Entwurf, 2 TODO(valentin).

| Ort/Feld | Aktueller Text | Status |
| --- | --- | --- |
| Browser-Tab und Link-Vorschau · Titel · BaseLayout.astro | Baguette · pH4 | fertig |
| Suchmaschinen und Link-Vorschau · Beschreibung · br-08-baguette.md › subtitle | Französisches T65, lange geführt. Goldene Kruste mit aufgesprungenen Schnitten, innen weich und aromatisch. | Entwurf |
| Link-Vorschau-Bild · Code / Titel / Zeile · og/[slug].astro | BR-08 / Baguette / BR-08 · über nacht · ca. 26 h | fertig |
| Hero · Code · br-08-baguette.md › code | BR-08 | fertig |
| Hero · Titel (auch Navigation, Rezeptliste, Schriftfeld) · br-08-baguette.md › title | Baguette | fertig |
| Hero · Untertitel · br-08-baguette.md › subtitle | Französisches T65, lange geführt. Goldene Kruste mit aufgesprungenen Schnitten, innen weich und aromatisch. | Entwurf |
| Hero · Zeile unter dem Untertitel, Plan „Über Nacht“ · br-08-baguette.md › plans.nacht.duration | ca. 26 h | Entwurf |
| Hero · Zeile unter dem Untertitel, Plan „An einem Tag“ · br-08-baguette.md › plans.tag.duration | ca. 10 h | Entwurf |
| Hero · Foto fehlt noch (Platzhalter) · PhotoPlaceholder.astro | foto folgt | fertig |
| Hero · Maßlinie · br-08-baguette.md › loaf.sizePlaceholder | TODO(valentin): maße | TODO(valentin) |
| Hero · Maßlinie, vorgelesen · rezepte/[slug].astro | Baguette, TODO(valentin): maße | TODO(valentin) |
| Mehl-Variante (nur vorgelesen, Tabellenbeschriftung „Zutaten …“) · br-08-baguette.md › variants[0].label | Standard | Entwurf |
| Umschalter plan · Option 1 · br-08-baguette.md › plans.nacht.label | Über Nacht | fertig |
| Umschalter plan · Option 2 · br-08-baguette.md › plans.tag.label | An einem Tag | fertig |
| Stückliste · Kopf rechts (Ertrag) · br-08-baguette.md › loaf.yieldLabel | 3 baguettes | Entwurf |
| Stückliste · Pos. 01 (Menge / Zutat) · br-08-baguette.md › variants[0].ingredients[0] | 500 g / Weizenmehl T65 | Entwurf |
| Stückliste · Pos. 02 (Menge / Zutat) · br-08-baguette.md › variants[0].ingredients[1] | 320 g / Wasser | Entwurf |
| Stückliste · Pos. 03 (Menge / Zutat) · br-08-baguette.md › variants[0].ingredients[2] | 20 g / Wasser (mit dem Salz) | Entwurf |
| Stückliste · Pos. 04 (Menge / Zutat) · br-08-baguette.md › variants[0].ingredients[3] | 100 g / Starter | Entwurf |
| Stückliste · Pos. 05 (Menge / Zutat) · br-08-baguette.md › variants[0].ingredients[4] | 10 g / Salz | Entwurf |
| Stückliste · Fußzeile (Gärkorb/Form) · br-08-baguette.md › loaf.basket | bemehltes geschirrtuch | Entwurf |
| Schriftfeld · plan, nur Desktop („Über Nacht“) · br-08-baguette.md › plans.nacht.label | Über Nacht | fertig |
| Schriftfeld · dauer, nur Desktop („Über Nacht“) · br-08-baguette.md › plans.nacht.duration | ca. 26 h | Entwurf |
| Schriftfeld · plan, nur Desktop („An einem Tag“) · br-08-baguette.md › plans.tag.label | An einem Tag | fertig |
| Schriftfeld · dauer, nur Desktop („An einem Tag“) · br-08-baguette.md › plans.tag.duration | ca. 10 h | Entwurf |
| Schriftfeld · stand (Datum der letzten Änderung, automatisch aus Git) · recipeStand.ts | 12/2026 | fertig |
| Krume · Foto fehlt noch (Platzhalter) · PhotoPlaceholder.astro | foto folgt | fertig |
| Krume · Bildunterschrift rechts · rezepte/[slug].astro | krume · Baguette | fertig |
| Arbeitsplan „Über Nacht“ · Phase ab 010 · br-08-baguette.md › plans.nacht.steps[0].phase | Vorabend | Entwurf |
| Arbeitsplan „Über Nacht“ · 010 · Arbeitsgang · br-08-baguette.md › plans.nacht.steps[0].text | Starter aus dem Kühlschrank nehmen und füttern. | Entwurf |
| Arbeitsplan „Über Nacht“ · 010 · Dauer · br-08-baguette.md › plans.nacht.steps[0].duration | 5 min | Entwurf |
| Arbeitsplan „Über Nacht“ · Phase ab 020 · br-08-baguette.md › plans.nacht.steps[1].phase | Morgens | Entwurf |
| Arbeitsplan „Über Nacht“ · 020 · Arbeitsgang · br-08-baguette.md › plans.nacht.steps[1].text | Starter füttern, etwas mehr ansetzen als das Rezept braucht (so bleibt genug für einen frischen Starter übrig), warten bis er verdoppelt ist. | Entwurf |
| Arbeitsplan „Über Nacht“ · 020 · Dauer · br-08-baguette.md › plans.nacht.steps[1].duration | 3–6 h | Entwurf |
| Arbeitsplan „Über Nacht“ · 030 · Arbeitsgang · br-08-baguette.md › plans.nacht.steps[2].text | Mehl mit 320 g Wasser mischen und ruhen lassen (Autolyse). Starter und Salz kommen noch nicht dazu. | Entwurf |
| Arbeitsplan „Über Nacht“ · 030 · Dauer · br-08-baguette.md › plans.nacht.steps[2].duration | 45 min | Entwurf |
| Arbeitsplan „Über Nacht“ · 030 · Randnotiz · br-08-baguette.md › plans.nacht.steps[2].note | autolyse lasse ich meistens weg. starter kommt bei mir direkt mit rein. | Entwurf |
| Arbeitsplan „Über Nacht“ · 040 · Arbeitsgang · br-08-baguette.md › plans.nacht.steps[3].text | Starter einarbeiten und 30 min ruhen lassen. | Entwurf |
| Arbeitsplan „Über Nacht“ · 040 · Dauer · br-08-baguette.md › plans.nacht.steps[3].duration | 30 min | Entwurf |
| Arbeitsplan „Über Nacht“ · 050 · Arbeitsgang · br-08-baguette.md › plans.nacht.steps[4].text | Salz mit den restlichen 20 g Wasser einarbeiten und 30 min ruhen lassen. | Entwurf |
| Arbeitsplan „Über Nacht“ · 050 · Dauer · br-08-baguette.md › plans.nacht.steps[4].duration | 30 min | Entwurf |
| Arbeitsplan „Über Nacht“ · 050 · Randnotiz · br-08-baguette.md › plans.nacht.steps[4].note | das salz gebe ich meistens direkt vor dem ersten falten dazu. das verteilt sich dann schon. | Entwurf |
| Arbeitsplan „Über Nacht“ · Phase ab 060 · br-08-baguette.md › plans.nacht.steps[5].phase | Mittags | Entwurf |
| Arbeitsplan „Über Nacht“ · 060 · Arbeitsgang · br-08-baguette.md › plans.nacht.steps[5].text | 3 Runden Dehnen und Falten im Abstand von 30 min. Die Stockgare läuft hier nur bis etwa +40 % Volumen. | Entwurf |
| Arbeitsplan „Über Nacht“ · 060 · Dauer · br-08-baguette.md › plans.nacht.steps[5].duration | ca. 2 h | Entwurf |
| Arbeitsplan „Über Nacht“ · 070 · Arbeitsgang · br-08-baguette.md › plans.nacht.steps[6].text | Den Teig in einer Dose in den Kühlschrank stellen. | Entwurf |
| Arbeitsplan „Über Nacht“ · 070 · Dauer · br-08-baguette.md › plans.nacht.steps[6].duration | 12–16 h | Entwurf |
| Arbeitsplan „Über Nacht“ · Phase ab 080 · br-08-baguette.md › plans.nacht.steps[7].phase | Tag 2 | Entwurf |
| Arbeitsplan „Über Nacht“ · 080 · Arbeitsgang · br-08-baguette.md › plans.nacht.steps[7].text | Den kalten Teig in 3 Stücke teilen, locker zu Rechtecken vorformen und 30 min ruhen lassen. | Entwurf |
| Arbeitsplan „Über Nacht“ · 080 · Dauer · br-08-baguette.md › plans.nacht.steps[7].duration | 30 min | Entwurf |
| Arbeitsplan „Über Nacht“ · 090 · Arbeitsgang · br-08-baguette.md › plans.nacht.steps[8].text | Jedes Stück zu einem Rechteck von etwa 20 cm flach drücken. Das obere Drittel zur Mitte falten und andrücken, dann das untere Drittel darüber legen und andrücken. Längs zuklappen und die Naht mit dem Handballen fest verschließen. Dann von der Mitte nach außen rollen und zu den Enden hin mehr Druck geben, in 2–3 Durchgängen bis auf etwa 35 cm. Mit der Naht nach oben ins bemehlte Tuch legen, mit einer Falte im Tuch zwischen den Teiglingen. Dann im Tuch gehen lassen (Stückgare). Kalter Teig braucht länger. | Entwurf |
| Arbeitsplan „Über Nacht“ · 090 · Dauer · br-08-baguette.md › plans.nacht.steps[8].duration | 1–1,5 h | Entwurf |
| Arbeitsplan „Über Nacht“ · 090 · Randnotiz · br-08-baguette.md › plans.nacht.steps[8].note | naht richtig fest verschließen. | Entwurf |
| Arbeitsplan „Über Nacht“ · 100 · Arbeitsgang · br-08-baguette.md › plans.nacht.steps[9].text | Die Baguettes auf Backpapier rollen und mit 3–4 Schnitten fast längs einschneiden. Die Klinge liegt dabei flach, etwa 20°, und jeder Schnitt überlappt den nächsten ein wenig. | Entwurf |
| Arbeitsplan „Über Nacht“ · 110 · Arbeitsgang · br-08-baguette.md › plans.nacht.steps[10].text | Den Ofen mit einem Blech und einem leeren Blech am Boden auf 250 °C vorheizen, am besten schon während der Stückgare. Die Baguettes aufs heiße Blech ziehen und eine Tasse heißes Wasser aufs untere Blech gießen. 10 min mit Dampf backen, dann das untere Blech herausnehmen und bei 230 °C etwa 12 min fertig backen. | Entwurf |
| Arbeitsplan „Über Nacht“ · 110 · Dauer · br-08-baguette.md › plans.nacht.steps[10].duration | ca. 22 min | Entwurf |
| Arbeitsplan „Über Nacht“ · 120 · Arbeitsgang · br-08-baguette.md › plans.nacht.steps[11].text | 20 min auskühlen lassen. | Entwurf |
| Arbeitsplan „Über Nacht“ · 120 · Dauer · br-08-baguette.md › plans.nacht.steps[11].duration | 20 min | Entwurf |
| Arbeitsplan „An einem Tag“ · Phase ab 010 · br-08-baguette.md › plans.tag.steps[0].phase | Morgens | Entwurf |
| Arbeitsplan „An einem Tag“ · 010 · Arbeitsgang · br-08-baguette.md › plans.tag.steps[0].text | Starter füttern, etwas mehr ansetzen als das Rezept braucht (so bleibt genug für einen frischen Starter übrig), warten bis er verdoppelt ist. | Entwurf |
| Arbeitsplan „An einem Tag“ · 010 · Dauer · br-08-baguette.md › plans.tag.steps[0].duration | 3–6 h | Entwurf |
| Arbeitsplan „An einem Tag“ · 020 · Arbeitsgang · br-08-baguette.md › plans.tag.steps[1].text | Mehl mit 320 g Wasser mischen und ruhen lassen (Autolyse). Starter und Salz kommen noch nicht dazu. | Entwurf |
| Arbeitsplan „An einem Tag“ · 020 · Dauer · br-08-baguette.md › plans.tag.steps[1].duration | 45 min | Entwurf |
| Arbeitsplan „An einem Tag“ · 020 · Randnotiz · br-08-baguette.md › plans.tag.steps[1].note | autolyse lasse ich meistens weg. starter kommt bei mir direkt mit rein. | Entwurf |
| Arbeitsplan „An einem Tag“ · 030 · Arbeitsgang · br-08-baguette.md › plans.tag.steps[2].text | Starter einarbeiten und 30 min ruhen lassen. | Entwurf |
| Arbeitsplan „An einem Tag“ · 030 · Dauer · br-08-baguette.md › plans.tag.steps[2].duration | 30 min | Entwurf |
| Arbeitsplan „An einem Tag“ · 040 · Arbeitsgang · br-08-baguette.md › plans.tag.steps[3].text | Salz mit den restlichen 20 g Wasser einarbeiten und 30 min ruhen lassen. | Entwurf |
| Arbeitsplan „An einem Tag“ · 040 · Dauer · br-08-baguette.md › plans.tag.steps[3].duration | 30 min | Entwurf |
| Arbeitsplan „An einem Tag“ · 040 · Randnotiz · br-08-baguette.md › plans.tag.steps[3].note | das salz gebe ich meistens direkt vor dem ersten falten dazu. das verteilt sich dann schon. | Entwurf |
| Arbeitsplan „An einem Tag“ · Phase ab 050 · br-08-baguette.md › plans.tag.steps[4].phase | Mittags | Entwurf |
| Arbeitsplan „An einem Tag“ · 050 · Arbeitsgang · br-08-baguette.md › plans.tag.steps[4].text | Stockgare warm mit 3 Runden Dehnen und Falten im Abstand von 30 min, bis der Teig etwa +50–60 % Volumen hat. Ab dem Starter gerechnet sind das etwa 4 h. | Entwurf |
| Arbeitsplan „An einem Tag“ · 050 · Dauer · br-08-baguette.md › plans.tag.steps[4].duration | ca. 3 h | Entwurf |
| Arbeitsplan „An einem Tag“ · Phase ab 060 · br-08-baguette.md › plans.tag.steps[5].phase | Nachmittags | Entwurf |
| Arbeitsplan „An einem Tag“ · 060 · Arbeitsgang · br-08-baguette.md › plans.tag.steps[5].text | Den Teig in 3 Stücke teilen, locker zu Rechtecken vorformen und 20 min ruhen lassen. | Entwurf |
| Arbeitsplan „An einem Tag“ · 060 · Dauer · br-08-baguette.md › plans.tag.steps[5].duration | 20 min | Entwurf |
| Arbeitsplan „An einem Tag“ · 070 · Arbeitsgang · br-08-baguette.md › plans.tag.steps[6].text | Jedes Stück zu einem Rechteck von etwa 20 cm flach drücken. Das obere Drittel zur Mitte falten und andrücken, dann das untere Drittel darüber legen und andrücken. Längs zuklappen und die Naht mit dem Handballen fest verschließen. Dann von der Mitte nach außen rollen und zu den Enden hin mehr Druck geben, in 2–3 Durchgängen bis auf etwa 35 cm. Mit der Naht nach oben ins bemehlte Tuch legen, mit einer Falte im Tuch zwischen den Teiglingen. Dann im Tuch gehen lassen (Stückgare). | Entwurf |
| Arbeitsplan „An einem Tag“ · 070 · Dauer · br-08-baguette.md › plans.tag.steps[6].duration | 45–60 min | Entwurf |
| Arbeitsplan „An einem Tag“ · 070 · Randnotiz · br-08-baguette.md › plans.tag.steps[6].note | naht richtig fest verschließen. | Entwurf |
| Arbeitsplan „An einem Tag“ · 080 · Arbeitsgang · br-08-baguette.md › plans.tag.steps[7].text | Die Baguettes auf Backpapier rollen und mit 3–4 Schnitten fast längs einschneiden. Die Klinge liegt dabei flach, etwa 20°, und jeder Schnitt überlappt den nächsten ein wenig. | Entwurf |
| Arbeitsplan „An einem Tag“ · 090 · Arbeitsgang · br-08-baguette.md › plans.tag.steps[8].text | Den Ofen mit einem Blech und einem leeren Blech am Boden auf 250 °C vorheizen, am besten schon während der Stückgare. Die Baguettes aufs heiße Blech ziehen und eine Tasse heißes Wasser aufs untere Blech gießen. 10 min mit Dampf backen, dann das untere Blech herausnehmen und bei 230 °C etwa 12 min fertig backen. | Entwurf |
| Arbeitsplan „An einem Tag“ · 090 · Dauer · br-08-baguette.md › plans.tag.steps[8].duration | ca. 22 min | Entwurf |
| Arbeitsplan „An einem Tag“ · 100 · Arbeitsgang · br-08-baguette.md › plans.tag.steps[9].text | 20 min auskühlen lassen. | Entwurf |
| Arbeitsplan „An einem Tag“ · 100 · Dauer · br-08-baguette.md › plans.tag.steps[9].duration | 20 min | Entwurf |
| Zeitplan „Über Nacht“ · Tagesnamen unter der Leiste (aus dem Start vorabend 18:00) · br-08-baguette.md › plans.nacht.schedule.start | vorabend / tag 1 / tag 2 | fertig |
| Zeitplan „Über Nacht“ · Abschnitt 1 (Name / Dauer) · br-08-baguette.md › plans.nacht.schedule.segments[0] | starter / über nacht | Entwurf |
| Zeitplan „Über Nacht“ · Abschnitt 2 (Name / Dauer) · br-08-baguette.md › plans.nacht.schedule.segments[1] | autolyse / 45 min | Entwurf |
| Zeitplan „Über Nacht“ · Abschnitt 3 (Name / Dauer) · br-08-baguette.md › plans.nacht.schedule.segments[2] | stockgare / ca. 3 h | Entwurf |
| Zeitplan „Über Nacht“ · Abschnitt 4 (Name / Dauer) · br-08-baguette.md › plans.nacht.schedule.segments[3] | kühlschrank / 12–16 h | Entwurf |
| Zeitplan „Über Nacht“ · Abschnitt 5 (Name / Dauer) · br-08-baguette.md › plans.nacht.schedule.segments[4] | vorformen / 30 min | Entwurf |
| Zeitplan „Über Nacht“ · Abschnitt 6 (Name / Dauer) · br-08-baguette.md › plans.nacht.schedule.segments[5] | stückgare / 1–1,5 h | Entwurf |
| Zeitplan „Über Nacht“ · Abschnitt 7 (Name / Dauer) · br-08-baguette.md › plans.nacht.schedule.segments[6] | ofen / ca. 22 min | Entwurf |
| Zeitplan „Über Nacht“ · Abschnitt 8 (Name / Dauer) · br-08-baguette.md › plans.nacht.schedule.segments[7] | auskühlen / 20 min | Entwurf |
| Zeitplan „Über Nacht“ · Handgriff 1 · br-08-baguette.md › plans.nacht.schedule.notes[0] | starter raus, füttern | Entwurf |
| Zeitplan „Über Nacht“ · Handgriff 2 · br-08-baguette.md › plans.nacht.schedule.notes[1] | nochmal füttern | Entwurf |
| Zeitplan „Über Nacht“ · Handgriff 3 · br-08-baguette.md › plans.nacht.schedule.notes[2] | mehl + wasser mischen | Entwurf |
| Zeitplan „Über Nacht“ · Handgriff 4 · br-08-baguette.md › plans.nacht.schedule.notes[3] | starter + salz rein | Entwurf |
| Zeitplan „Über Nacht“ · Handgriff 5 · br-08-baguette.md › plans.nacht.schedule.notes[4] | dehnen & falten | Entwurf |
| Zeitplan „Über Nacht“ · Handgriff 6 · br-08-baguette.md › plans.nacht.schedule.notes[5] | in die dose, kühlschrank | Entwurf |
| Zeitplan „Über Nacht“ · Handgriff 7 · br-08-baguette.md › plans.nacht.schedule.notes[6] | formen | Entwurf |
| Zeitplan „Über Nacht“ · Handgriff 8 · br-08-baguette.md › plans.nacht.schedule.notes[7] | schneiden, ab in den ofen | Entwurf |
| Zeitplan „An einem Tag“ · Tagesnamen unter der Leiste (aus dem Start tag 1 06:30) · br-08-baguette.md › plans.tag.schedule.start | tag 1 | fertig |
| Zeitplan „An einem Tag“ · Abschnitt 1 (Name / Dauer) · br-08-baguette.md › plans.tag.schedule.segments[0] | starter / 3–6 h | Entwurf |
| Zeitplan „An einem Tag“ · Abschnitt 2 (Name / Dauer) · br-08-baguette.md › plans.tag.schedule.segments[1] | autolyse / 45 min | Entwurf |
| Zeitplan „An einem Tag“ · Abschnitt 3 (Name / Dauer) · br-08-baguette.md › plans.tag.schedule.segments[2] | stockgare / ca. 4 h | Entwurf |
| Zeitplan „An einem Tag“ · Abschnitt 4 (Name / Dauer) · br-08-baguette.md › plans.tag.schedule.segments[3] | vorformen / 20 min | Entwurf |
| Zeitplan „An einem Tag“ · Abschnitt 5 (Name / Dauer) · br-08-baguette.md › plans.tag.schedule.segments[4] | stückgare / 45–60 min | Entwurf |
| Zeitplan „An einem Tag“ · Abschnitt 6 (Name / Dauer) · br-08-baguette.md › plans.tag.schedule.segments[5] | ofen / ca. 22 min | Entwurf |
| Zeitplan „An einem Tag“ · Abschnitt 7 (Name / Dauer) · br-08-baguette.md › plans.tag.schedule.segments[6] | auskühlen / 20 min | Entwurf |
| Zeitplan „An einem Tag“ · Handgriff 1 · br-08-baguette.md › plans.tag.schedule.notes[0] | starter füttern | Entwurf |
| Zeitplan „An einem Tag“ · Handgriff 2 · br-08-baguette.md › plans.tag.schedule.notes[1] | mehl + wasser mischen | Entwurf |
| Zeitplan „An einem Tag“ · Handgriff 3 · br-08-baguette.md › plans.tag.schedule.notes[2] | starter + salz rein | Entwurf |
| Zeitplan „An einem Tag“ · Handgriff 4 · br-08-baguette.md › plans.tag.schedule.notes[3] | dehnen & falten | Entwurf |
| Zeitplan „An einem Tag“ · Handgriff 5 · br-08-baguette.md › plans.tag.schedule.notes[4] | teilen + formen | Entwurf |
| Zeitplan „An einem Tag“ · Handgriff 6 · br-08-baguette.md › plans.tag.schedule.notes[5] | schneiden, ab in den ofen | Entwurf |
| PDF-Bereich · Vorschaubild, vorgelesen · rezepte/[slug].astro | Vorschau: erste Seite des Rezept-PDFs Baguette | fertig |
| Knopf „Was ich gelernt habe“ (Seitenleiste, mobil nach dem Arbeitsplan) · LessonsLink.astro | ? / Was ich gelernt habe → | fertig |

## PDF

Das Rezept-PDF (ein A4-Blatt). Pro Rezept gibt es ein Blatt je Plan und Menge (0,5×, 1×, 1,5×, 2×); alle Blätter entstehen aus denselben Daten wie die Rezeptseite. Die Zeilen auf dem Blatt sind kurze Fassungen der Arbeitsgänge (pro Arbeitsgang die eigene PDF-Zeile „pdf“ im Rezept, nie abgeschnitten; alle Zutaten, Temperaturen und Handgriffe bleiben drin), dazu die Dauer. Unten ein Tipp in einer Zeile. Unten steht pro Rezept das Standard-Blatt (erster Plan, 1×). Bei anderer Menge ändern sich nur die Mengen, die Ertragszeile („2× menge“, „bei 1×: …“) und beim Backschritt der Zusatz aus „Überall“.

210 Texte: 23 fertig, 182 Entwurf, 5 TODO(valentin).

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
| BR-01 Weizenbrot („Über Nacht“, 1×) · Stückliste · Zeile 01 (Zutat / Menge) · pdf/[sheet].astro aus br-01-weizenbrot.md | Weizenmehl T65 / 290 g | Entwurf |
| BR-01 Weizenbrot („Über Nacht“, 1×) · Stückliste · Zeile 02 (Zutat / Menge) · pdf/[sheet].astro aus br-01-weizenbrot.md | Weizenmehl T55 / 285 g | Entwurf |
| BR-01 Weizenbrot („Über Nacht“, 1×) · Stückliste · Zeile 03 (Zutat / Menge) · pdf/[sheet].astro aus br-01-weizenbrot.md | Wasser / 365 g | Entwurf |
| BR-01 Weizenbrot („Über Nacht“, 1×) · Stückliste · Zeile 04 (Zutat / Menge) · pdf/[sheet].astro aus br-01-weizenbrot.md | Starter / 120 g | Entwurf |
| BR-01 Weizenbrot („Über Nacht“, 1×) · Stückliste · Zeile 05 (Zutat / Menge) · pdf/[sheet].astro aus br-01-weizenbrot.md | Salz / 11 g | Entwurf |
| BR-01 Weizenbrot („Über Nacht“, 1×) · Zeile unter der Stückliste · pdf/[sheet].astro aus br-01-weizenbrot.md | Pain de Campagne / 1 laib · gärkorb oval 30 cm / über nacht · ca. 24 h | Entwurf |
| BR-01 Weizenbrot („Über Nacht“, 1×) · Tageszeit ab Zeile 1 · pdf/[sheet].astro aus br-01-weizenbrot.md | vorabend | Entwurf |
| BR-01 Weizenbrot („Über Nacht“, 1×) · Zeile 1 (aus Arbeitsgang 010) · pdf/[sheet].astro aus br-01-weizenbrot.md | starter raus, füttern · 5 min | Entwurf |
| BR-01 Weizenbrot („Über Nacht“, 1×) · Tageszeit ab Zeile 2 · pdf/[sheet].astro aus br-01-weizenbrot.md | morgens | Entwurf |
| BR-01 Weizenbrot („Über Nacht“, 1×) · Zeile 2 (aus Arbeitsgang 020) · pdf/[sheet].astro aus br-01-weizenbrot.md | starter füttern, etwas mehr ansetzen, bis verdoppelt · 3–6 h | Entwurf |
| BR-01 Weizenbrot („Über Nacht“, 1×) · Tageszeit ab Zeile 3 · pdf/[sheet].astro aus br-01-weizenbrot.md | mittags | Entwurf |
| BR-01 Weizenbrot („Über Nacht“, 1×) · Zeile 3 (aus Arbeitsgang 030) · pdf/[sheet].astro aus br-01-weizenbrot.md | mehl + wasser mischen (autolyse), noch ohne starter + salz · 45 min | Entwurf |
| BR-01 Weizenbrot („Über Nacht“, 1×) · Zeile 4 (aus Arbeitsgang 040) · pdf/[sheet].astro aus br-01-weizenbrot.md | starter einarbeiten, 30 min ruhen | Entwurf |
| BR-01 Weizenbrot („Über Nacht“, 1×) · Zeile 5 (aus Arbeitsgang 050) · pdf/[sheet].astro aus br-01-weizenbrot.md | salz einarbeiten, 30 min ruhen | Entwurf |
| BR-01 Weizenbrot („Über Nacht“, 1×) · Tageszeit ab Zeile 6 · pdf/[sheet].astro aus br-01-weizenbrot.md | nachmittags | Entwurf |
| BR-01 Weizenbrot („Über Nacht“, 1×) · Zeile 6 (aus Arbeitsgang 060) · pdf/[sheet].astro aus br-01-weizenbrot.md | stockgare, 3–4× falten alle 30 min, bis +50 % (5–6 h ab starter) · 4–5 h | Entwurf |
| BR-01 Weizenbrot („Über Nacht“, 1×) · Tageszeit ab Zeile 7 · pdf/[sheet].astro aus br-01-weizenbrot.md | abends | Entwurf |
| BR-01 Weizenbrot („Über Nacht“, 1×) · Zeile 7 (aus Arbeitsgang 070) · pdf/[sheet].astro aus br-01-weizenbrot.md | vorformen, 20 min ruhen, straff formen, naht oben in den gärkorb · 40 min | Entwurf |
| BR-01 Weizenbrot („Über Nacht“, 1×) · Zeile 8 (aus Arbeitsgang 080) · pdf/[sheet].astro aus br-01-weizenbrot.md | abgedeckt in den kühlschrank · 12–14 h | Entwurf |
| BR-01 Weizenbrot („Über Nacht“, 1×) · Tageszeit ab Zeile 9 · pdf/[sheet].astro aus br-01-weizenbrot.md | tag 2 | Entwurf |
| BR-01 Weizenbrot („Über Nacht“, 1×) · Zeile 9 (aus Arbeitsgang 090) · pdf/[sheet].astro aus br-01-weizenbrot.md | topf 50 min auf 250 °C · kalt stürzen, bemehlen, 1 cm einschneiden · 20 min mit deckel 250 °C · 20–25 min ohne deckel 220 °C | Entwurf |
| BR-01 Weizenbrot („Über Nacht“, 1×) · Zeile 10 (aus Arbeitsgang 100) · pdf/[sheet].astro aus br-01-weizenbrot.md | mind. 2 h auf dem gitter auskühlen | Entwurf |
| BR-01 Weizenbrot („Über Nacht“, 1×) · Tipp · pdf/[sheet].astro aus br-01-weizenbrot.md | tipp: gärkorb großzügig bemehlen | Entwurf |
| BR-01 Weizenbrot („Über Nacht“, 1×) · Unterschrift · pdf/[sheet].astro aus br-01-weizenbrot.md | – Valentin, 12/26 | fertig |
| BR-02 Vollkornbrot („Über Nacht“, 1×) · Code / Titel · pdf/[sheet].astro aus br-02-vollkornbrot.md | BR-02 / Vollkornbrot | fertig |
| BR-02 Vollkornbrot („Über Nacht“, 1×) · Stückliste · Zeile 01 (Zutat / Menge) · pdf/[sheet].astro aus br-02-vollkornbrot.md | Weizenmehl 1050 (oder T65) / 285 g | Entwurf |
| BR-02 Vollkornbrot („Über Nacht“, 1×) · Stückliste · Zeile 02 (Zutat / Menge) · pdf/[sheet].astro aus br-02-vollkornbrot.md | Weizenvollkornmehl / 160 g | Entwurf |
| BR-02 Vollkornbrot („Über Nacht“, 1×) · Stückliste · Zeile 03 (Zutat / Menge) · pdf/[sheet].astro aus br-02-vollkornbrot.md | Dinkelvollkornmehl / 130 g | Entwurf |
| BR-02 Vollkornbrot („Über Nacht“, 1×) · Stückliste · Zeile 04 (Zutat / Menge) · pdf/[sheet].astro aus br-02-vollkornbrot.md | Wasser / 400 g | Entwurf |
| BR-02 Vollkornbrot („Über Nacht“, 1×) · Stückliste · Zeile 05 (Zutat / Menge) · pdf/[sheet].astro aus br-02-vollkornbrot.md | Starter / 120 g | Entwurf |
| BR-02 Vollkornbrot („Über Nacht“, 1×) · Stückliste · Zeile 06 (Zutat / Menge) · pdf/[sheet].astro aus br-02-vollkornbrot.md | Salz / 11 g | Entwurf |
| BR-02 Vollkornbrot („Über Nacht“, 1×) · Zeile unter der Stückliste · pdf/[sheet].astro aus br-02-vollkornbrot.md | Dunkel · Weizen + Dinkel / 1 laib · gärkorb oval 30 cm / über nacht · ca. 23 h | Entwurf |
| BR-02 Vollkornbrot („Über Nacht“, 1×) · Tageszeit ab Zeile 1 · pdf/[sheet].astro aus br-02-vollkornbrot.md | vorabend | Entwurf |
| BR-02 Vollkornbrot („Über Nacht“, 1×) · Zeile 1 (aus Arbeitsgang 010) · pdf/[sheet].astro aus br-02-vollkornbrot.md | starter raus, füttern · 5 min | Entwurf |
| BR-02 Vollkornbrot („Über Nacht“, 1×) · Tageszeit ab Zeile 2 · pdf/[sheet].astro aus br-02-vollkornbrot.md | morgens | Entwurf |
| BR-02 Vollkornbrot („Über Nacht“, 1×) · Zeile 2 (aus Arbeitsgang 020) · pdf/[sheet].astro aus br-02-vollkornbrot.md | starter füttern, etwas mehr ansetzen, bis verdoppelt · 3–6 h | Entwurf |
| BR-02 Vollkornbrot („Über Nacht“, 1×) · Tageszeit ab Zeile 3 · pdf/[sheet].astro aus br-02-vollkornbrot.md | mittags | Entwurf |
| BR-02 Vollkornbrot („Über Nacht“, 1×) · Zeile 3 (aus Arbeitsgang 030) · pdf/[sheet].astro aus br-02-vollkornbrot.md | mehl + wasser mischen (autolyse), noch ohne starter + salz · 45 min | Entwurf |
| BR-02 Vollkornbrot („Über Nacht“, 1×) · Zeile 4 (aus Arbeitsgang 040) · pdf/[sheet].astro aus br-02-vollkornbrot.md | starter einarbeiten, 30 min ruhen | Entwurf |
| BR-02 Vollkornbrot („Über Nacht“, 1×) · Zeile 5 (aus Arbeitsgang 050) · pdf/[sheet].astro aus br-02-vollkornbrot.md | salz einarbeiten, 30 min ruhen, teig sehr fest? 10–15 g wasser dazu | Entwurf |
| BR-02 Vollkornbrot („Über Nacht“, 1×) · Tageszeit ab Zeile 6 · pdf/[sheet].astro aus br-02-vollkornbrot.md | nachmittags | Entwurf |
| BR-02 Vollkornbrot („Über Nacht“, 1×) · Zeile 6 (aus Arbeitsgang 060) · pdf/[sheet].astro aus br-02-vollkornbrot.md | stockgare, 3× sanft falten alle 30 min, bis +30–40 % (4–5 h ab starter) · 3–4 h | Entwurf |
| BR-02 Vollkornbrot („Über Nacht“, 1×) · Tageszeit ab Zeile 7 · pdf/[sheet].astro aus br-02-vollkornbrot.md | abends | Entwurf |
| BR-02 Vollkornbrot („Über Nacht“, 1×) · Zeile 7 (aus Arbeitsgang 070) · pdf/[sheet].astro aus br-02-vollkornbrot.md | vorformen, 20 min ruhen, straff formen, naht oben in den gärkorb · 40 min | Entwurf |
| BR-02 Vollkornbrot („Über Nacht“, 1×) · Zeile 8 (aus Arbeitsgang 080) · pdf/[sheet].astro aus br-02-vollkornbrot.md | abgedeckt in den kühlschrank · 12–14 h | Entwurf |
| BR-02 Vollkornbrot („Über Nacht“, 1×) · Tageszeit ab Zeile 9 · pdf/[sheet].astro aus br-02-vollkornbrot.md | tag 2 | Entwurf |
| BR-02 Vollkornbrot („Über Nacht“, 1×) · Zeile 9 (aus Arbeitsgang 090) · pdf/[sheet].astro aus br-02-vollkornbrot.md | topf 50 min auf 250 °C · kalt stürzen, bemehlen, 1 cm einschneiden · 20 min mit deckel 250 °C · 25–30 min ohne deckel 220 °C | Entwurf |
| BR-02 Vollkornbrot („Über Nacht“, 1×) · Zeile 10 (aus Arbeitsgang 100) · pdf/[sheet].astro aus br-02-vollkornbrot.md | mind. 2 h auf dem gitter auskühlen | Entwurf |
| BR-02 Vollkornbrot („Über Nacht“, 1×) · Tipp · pdf/[sheet].astro aus br-02-vollkornbrot.md | tipp: gärkorb großzügig bemehlen | Entwurf |
| BR-02 Vollkornbrot („Über Nacht“, 1×) · Unterschrift · pdf/[sheet].astro aus br-02-vollkornbrot.md | – Valentin, 12/26 | fertig |
| BR-03 Roggenmischbrot („Über Nacht“, 1×) · Code / Titel · pdf/[sheet].astro aus br-03-roggenmischbrot.md | BR-03 / Roggenmischbrot | fertig |
| BR-03 Roggenmischbrot („Über Nacht“, 1×) · Stückliste · Zeile 01 (Zutat / Menge) · pdf/[sheet].astro aus br-03-roggenmischbrot.md | Weizenmehl 550 S-Fit / 460 g | Entwurf |
| BR-03 Roggenmischbrot („Über Nacht“, 1×) · Stückliste · Zeile 02 (Zutat / Menge) · pdf/[sheet].astro aus br-03-roggenmischbrot.md | Roggenvollkornmehl / 115 g | Entwurf |
| BR-03 Roggenmischbrot („Über Nacht“, 1×) · Stückliste · Zeile 03 (Zutat / Menge) · pdf/[sheet].astro aus br-03-roggenmischbrot.md | Wasser / 390 g | Entwurf |
| BR-03 Roggenmischbrot („Über Nacht“, 1×) · Stückliste · Zeile 04 (Zutat / Menge) · pdf/[sheet].astro aus br-03-roggenmischbrot.md | Starter / 120 g | Entwurf |
| BR-03 Roggenmischbrot („Über Nacht“, 1×) · Stückliste · Zeile 05 (Zutat / Menge) · pdf/[sheet].astro aus br-03-roggenmischbrot.md | Salz / 11 g | Entwurf |
| BR-03 Roggenmischbrot („Über Nacht“, 1×) · Zeile unter der Stückliste · pdf/[sheet].astro aus br-03-roggenmischbrot.md | Mischbrot / 1 laib · gärkorb oval 30 cm / über nacht · ca. 23 h | Entwurf |
| BR-03 Roggenmischbrot („Über Nacht“, 1×) · Tageszeit ab Zeile 1 · pdf/[sheet].astro aus br-03-roggenmischbrot.md | vorabend | Entwurf |
| BR-03 Roggenmischbrot („Über Nacht“, 1×) · Zeile 1 (aus Arbeitsgang 010) · pdf/[sheet].astro aus br-03-roggenmischbrot.md | starter raus, füttern · 5 min | Entwurf |
| BR-03 Roggenmischbrot („Über Nacht“, 1×) · Tageszeit ab Zeile 2 · pdf/[sheet].astro aus br-03-roggenmischbrot.md | morgens | Entwurf |
| BR-03 Roggenmischbrot („Über Nacht“, 1×) · Zeile 2 (aus Arbeitsgang 020) · pdf/[sheet].astro aus br-03-roggenmischbrot.md | starter füttern, etwas mehr ansetzen, bis verdoppelt · 3–6 h | Entwurf |
| BR-03 Roggenmischbrot („Über Nacht“, 1×) · Tageszeit ab Zeile 3 · pdf/[sheet].astro aus br-03-roggenmischbrot.md | mittags | Entwurf |
| BR-03 Roggenmischbrot („Über Nacht“, 1×) · Zeile 3 (aus Arbeitsgang 030) · pdf/[sheet].astro aus br-03-roggenmischbrot.md | mehl + wasser mischen (autolyse), noch ohne starter + salz · 45 min | Entwurf |
| BR-03 Roggenmischbrot („Über Nacht“, 1×) · Zeile 4 (aus Arbeitsgang 040) · pdf/[sheet].astro aus br-03-roggenmischbrot.md | starter einarbeiten, 30 min ruhen | Entwurf |
| BR-03 Roggenmischbrot („Über Nacht“, 1×) · Zeile 5 (aus Arbeitsgang 050) · pdf/[sheet].astro aus br-03-roggenmischbrot.md | salz einarbeiten, 30 min ruhen | Entwurf |
| BR-03 Roggenmischbrot („Über Nacht“, 1×) · Tageszeit ab Zeile 6 · pdf/[sheet].astro aus br-03-roggenmischbrot.md | nachmittags | Entwurf |
| BR-03 Roggenmischbrot („Über Nacht“, 1×) · Zeile 6 (aus Arbeitsgang 060) · pdf/[sheet].astro aus br-03-roggenmischbrot.md | stockgare, 3–4× sanft falten alle 30 min (4,5–5 h ab starter) · 3,5–4 h | Entwurf |
| BR-03 Roggenmischbrot („Über Nacht“, 1×) · Tageszeit ab Zeile 7 · pdf/[sheet].astro aus br-03-roggenmischbrot.md | abends | Entwurf |
| BR-03 Roggenmischbrot („Über Nacht“, 1×) · Zeile 7 (aus Arbeitsgang 070) · pdf/[sheet].astro aus br-03-roggenmischbrot.md | vorformen, 20 min ruhen, straff formen, naht oben in den gärkorb · 40 min | Entwurf |
| BR-03 Roggenmischbrot („Über Nacht“, 1×) · Zeile 8 (aus Arbeitsgang 080) · pdf/[sheet].astro aus br-03-roggenmischbrot.md | abgedeckt in den kühlschrank · 12–14 h | Entwurf |
| BR-03 Roggenmischbrot („Über Nacht“, 1×) · Tageszeit ab Zeile 9 · pdf/[sheet].astro aus br-03-roggenmischbrot.md | tag 2 | Entwurf |
| BR-03 Roggenmischbrot („Über Nacht“, 1×) · Zeile 9 (aus Arbeitsgang 090) · pdf/[sheet].astro aus br-03-roggenmischbrot.md | topf 50 min auf 250 °C · kalt stürzen, bemehlen, 1 cm einschneiden · 15–20 min mit deckel 250 °C · 25–30 min ohne deckel 220 °C, letzte 10 min ohne topf aufs rost | Entwurf |
| BR-03 Roggenmischbrot („Über Nacht“, 1×) · Zeile 10 (aus Arbeitsgang 100) · pdf/[sheet].astro aus br-03-roggenmischbrot.md | mind. 2 h auf dem gitter auskühlen | Entwurf |
| BR-03 Roggenmischbrot („Über Nacht“, 1×) · Tipp · pdf/[sheet].astro aus br-03-roggenmischbrot.md | tipp: gärkorb großzügig bemehlen | Entwurf |
| BR-03 Roggenmischbrot („Über Nacht“, 1×) · Unterschrift · pdf/[sheet].astro aus br-03-roggenmischbrot.md | – Valentin, 12/26 | fertig |
| BR-04 Saatenbrot („Über Nacht“, 1×) · Code / Titel · pdf/[sheet].astro aus br-04-saatenbrot.md | BR-04 / Saatenbrot | fertig |
| BR-04 Saatenbrot („Über Nacht“, 1×) · Stückliste · Zeile 01 (Zutat / Menge) · pdf/[sheet].astro aus br-04-saatenbrot.md | Weizenmehl T65 / 475 g | Entwurf |
| BR-04 Saatenbrot („Über Nacht“, 1×) · Stückliste · Zeile 02 (Zutat / Menge) · pdf/[sheet].astro aus br-04-saatenbrot.md | Weizenvollkornmehl / 100 g | Entwurf |
| BR-04 Saatenbrot („Über Nacht“, 1×) · Stückliste · Zeile 03 (Zutat / Menge) · pdf/[sheet].astro aus br-04-saatenbrot.md | Wasser / 385 g | Entwurf |
| BR-04 Saatenbrot („Über Nacht“, 1×) · Stückliste · Zeile 04 (Zutat / Menge) · pdf/[sheet].astro aus br-04-saatenbrot.md | Starter / 120 g | Entwurf |
| BR-04 Saatenbrot („Über Nacht“, 1×) · Stückliste · Zeile 05 (Zutat / Menge) · pdf/[sheet].astro aus br-04-saatenbrot.md | Salz / 11 g | Entwurf |
| BR-04 Saatenbrot („Über Nacht“, 1×) · Stückliste · Zeile 06 (Zutat / Menge) · pdf/[sheet].astro aus br-04-saatenbrot.md | Leinsamen (Quellstück) / 30 g | Entwurf |
| BR-04 Saatenbrot („Über Nacht“, 1×) · Stückliste · Zeile 07 (Zutat / Menge) · pdf/[sheet].astro aus br-04-saatenbrot.md | Wasser, kochend (Quellstück) / 60 g | Entwurf |
| BR-04 Saatenbrot („Über Nacht“, 1×) · Stückliste · Zeile 08 (Zutat / Menge) · pdf/[sheet].astro aus br-04-saatenbrot.md | Hanfsamen / 20 g | Entwurf |
| BR-04 Saatenbrot („Über Nacht“, 1×) · Stückliste · Zeile 09 (Zutat / Menge) · pdf/[sheet].astro aus br-04-saatenbrot.md | Leinsamen für die Kruste / 1 Handvoll | Entwurf |
| BR-04 Saatenbrot („Über Nacht“, 1×) · Zeile unter der Stückliste · pdf/[sheet].astro aus br-04-saatenbrot.md | 1 laib · gärkorb oval 30 cm / über nacht · ca. 25 h | Entwurf |
| BR-04 Saatenbrot („Über Nacht“, 1×) · Tageszeit ab Zeile 1 · pdf/[sheet].astro aus br-04-saatenbrot.md | vorabend | Entwurf |
| BR-04 Saatenbrot („Über Nacht“, 1×) · Zeile 1 (aus Arbeitsgang 010) · pdf/[sheet].astro aus br-04-saatenbrot.md | starter raus, füttern · 5 min | Entwurf |
| BR-04 Saatenbrot („Über Nacht“, 1×) · Zeile 2 (aus Arbeitsgang 020) · pdf/[sheet].astro aus br-04-saatenbrot.md | 30 g leinsamen mit 60 g kochendem wasser (quellstück), mind. 2 h, ganz abkühlen · 5 min | Entwurf |
| BR-04 Saatenbrot („Über Nacht“, 1×) · Tageszeit ab Zeile 3 · pdf/[sheet].astro aus br-04-saatenbrot.md | morgens | Entwurf |
| BR-04 Saatenbrot („Über Nacht“, 1×) · Zeile 3 (aus Arbeitsgang 030) · pdf/[sheet].astro aus br-04-saatenbrot.md | starter füttern, etwas mehr ansetzen, bis verdoppelt · 3–6 h | Entwurf |
| BR-04 Saatenbrot („Über Nacht“, 1×) · Tageszeit ab Zeile 4 · pdf/[sheet].astro aus br-04-saatenbrot.md | mittags | Entwurf |
| BR-04 Saatenbrot („Über Nacht“, 1×) · Zeile 4 (aus Arbeitsgang 040) · pdf/[sheet].astro aus br-04-saatenbrot.md | mehl + wasser mischen (autolyse), noch ohne starter + salz · 45 min | Entwurf |
| BR-04 Saatenbrot („Über Nacht“, 1×) · Zeile 5 (aus Arbeitsgang 050) · pdf/[sheet].astro aus br-04-saatenbrot.md | starter einarbeiten, 30 min ruhen | Entwurf |
| BR-04 Saatenbrot („Über Nacht“, 1×) · Zeile 6 (aus Arbeitsgang 060) · pdf/[sheet].astro aus br-04-saatenbrot.md | salz, quellstück + 20 g hanfsamen einarbeiten, 30 min ruhen | Entwurf |
| BR-04 Saatenbrot („Über Nacht“, 1×) · Tageszeit ab Zeile 7 · pdf/[sheet].astro aus br-04-saatenbrot.md | nachmittags | Entwurf |
| BR-04 Saatenbrot („Über Nacht“, 1×) · Zeile 7 (aus Arbeitsgang 070) · pdf/[sheet].astro aus br-04-saatenbrot.md | stockgare, 3–4× falten alle 30 min, bis +30–40 % (5–6 h ab starter) · 4–5 h | Entwurf |
| BR-04 Saatenbrot („Über Nacht“, 1×) · Tageszeit ab Zeile 8 · pdf/[sheet].astro aus br-04-saatenbrot.md | abends | Entwurf |
| BR-04 Saatenbrot („Über Nacht“, 1×) · Zeile 8 (aus Arbeitsgang 080) · pdf/[sheet].astro aus br-04-saatenbrot.md | vorformen, 20 min ruhen, straff formen · 35 min | Entwurf |
| BR-04 Saatenbrot („Über Nacht“, 1×) · Zeile 9 (aus Arbeitsgang 090) · pdf/[sheet].astro aus br-04-saatenbrot.md | oben anfeuchten, in leinsamen, saatenseite unten in gärkorb · 5 min | Entwurf |
| BR-04 Saatenbrot („Über Nacht“, 1×) · Zeile 10 (aus Arbeitsgang 100) · pdf/[sheet].astro aus br-04-saatenbrot.md | abgedeckt in kühlschrank · 12–14 h | Entwurf |
| BR-04 Saatenbrot („Über Nacht“, 1×) · Tageszeit ab Zeile 11 · pdf/[sheet].astro aus br-04-saatenbrot.md | tag 2 | Entwurf |
| BR-04 Saatenbrot („Über Nacht“, 1×) · Zeile 11 (aus Arbeitsgang 110) · pdf/[sheet].astro aus br-04-saatenbrot.md | topf 50 min auf 250 °C · kalt stürzen, bemehlen, 1 cm einschneiden · 20 min mit deckel 250 °C · 25–30 min ohne deckel 220 °C | Entwurf |
| BR-04 Saatenbrot („Über Nacht“, 1×) · Zeile 12 (aus Arbeitsgang 120) · pdf/[sheet].astro aus br-04-saatenbrot.md | mind. 2 h auf dem gitter auskühlen | Entwurf |
| BR-04 Saatenbrot („Über Nacht“, 1×) · Tipp · pdf/[sheet].astro aus br-04-saatenbrot.md | tipp: gärkorb großzügig bemehlen | Entwurf |
| BR-04 Saatenbrot („Über Nacht“, 1×) · Unterschrift · pdf/[sheet].astro aus br-04-saatenbrot.md | – Valentin, 12/26 | fertig |
| BR-05 Sauerteig-Toast („An einem Tag“, 1×) · Code / Titel · pdf/[sheet].astro aus br-05-sauerteig-toast.md | BR-05 / Sauerteig-Toast | fertig |
| BR-05 Sauerteig-Toast („An einem Tag“, 1×) · Stückliste · Zeile 01 (Zutat / Menge) · pdf/[sheet].astro aus br-05-sauerteig-toast.md | Weizenmehl T55 (Kochstück) / 25 g | Entwurf |
| BR-05 Sauerteig-Toast („An einem Tag“, 1×) · Stückliste · Zeile 02 (Zutat / Menge) · pdf/[sheet].astro aus br-05-sauerteig-toast.md | Haferdrink (Kochstück) / 125 g | Entwurf |
| BR-05 Sauerteig-Toast („An einem Tag“, 1×) · Stückliste · Zeile 03 (Zutat / Menge) · pdf/[sheet].astro aus br-05-sauerteig-toast.md | Weizenmehl T55 / 415 g | Entwurf |
| BR-05 Sauerteig-Toast („An einem Tag“, 1×) · Stückliste · Zeile 04 (Zutat / Menge) · pdf/[sheet].astro aus br-05-sauerteig-toast.md | Haferdrink / 125 g | Entwurf |
| BR-05 Sauerteig-Toast („An einem Tag“, 1×) · Stückliste · Zeile 05 (Zutat / Menge) · pdf/[sheet].astro aus br-05-sauerteig-toast.md | Starter / 120 g | Entwurf |
| BR-05 Sauerteig-Toast („An einem Tag“, 1×) · Stückliste · Zeile 06 (Zutat / Menge) · pdf/[sheet].astro aus br-05-sauerteig-toast.md | Zucker / 15 g | Entwurf |
| BR-05 Sauerteig-Toast („An einem Tag“, 1×) · Stückliste · Zeile 07 (Zutat / Menge) · pdf/[sheet].astro aus br-05-sauerteig-toast.md | Salz / 9 g | Entwurf |
| BR-05 Sauerteig-Toast („An einem Tag“, 1×) · Stückliste · Zeile 08 (Zutat / Menge) · pdf/[sheet].astro aus br-05-sauerteig-toast.md | Butter, weich / 50 g | Entwurf |
| BR-05 Sauerteig-Toast („An einem Tag“, 1×) · Zeile unter der Stückliste · pdf/[sheet].astro aus br-05-sauerteig-toast.md | Hell / 1 toastbrot · kastenform mit deckel, TODO(valentin): größe / an einem tag · ca. 12 h | TODO(valentin) |
| BR-05 Sauerteig-Toast („An einem Tag“, 1×) · Tageszeit ab Zeile 1 · pdf/[sheet].astro aus br-05-sauerteig-toast.md | morgens | Entwurf |
| BR-05 Sauerteig-Toast („An einem Tag“, 1×) · Zeile 1 (aus Arbeitsgang 010) · pdf/[sheet].astro aus br-05-sauerteig-toast.md | starter füttern, etwas mehr ansetzen, bis verdoppelt · 3–6 h | Entwurf |
| BR-05 Sauerteig-Toast („An einem Tag“, 1×) · Zeile 2 (aus Arbeitsgang 020) · pdf/[sheet].astro aus br-05-sauerteig-toast.md | kochstück, 25 g mehl + 125 g haferdrink zur dicken paste erhitzen, abkühlen (auch am vorabend) · 1 h | Entwurf |
| BR-05 Sauerteig-Toast („An einem Tag“, 1×) · Zeile 3 (aus Arbeitsgang 030) · pdf/[sheet].astro aus br-05-sauerteig-toast.md | kochstück, mehl, haferdrink, starter + zucker mischen, 30 min ruhen | Entwurf |
| BR-05 Sauerteig-Toast („An einem Tag“, 1×) · Zeile 4 (aus Arbeitsgang 040) · pdf/[sheet].astro aus br-05-sauerteig-toast.md | salz rein, 10 min kneten (dinkel 6–8 min), butter stückweise rein bis zum fenstertest | Entwurf |
| BR-05 Sauerteig-Toast („An einem Tag“, 1×) · Tageszeit ab Zeile 5 · pdf/[sheet].astro aus br-05-sauerteig-toast.md | mittags | Entwurf |
| BR-05 Sauerteig-Toast („An einem Tag“, 1×) · Zeile 5 (aus Arbeitsgang 050) · pdf/[sheet].astro aus br-05-sauerteig-toast.md | stockgare warm bis +50 % (dinkel 2,5–3,5 h) · 3–4 h | Entwurf |
| BR-05 Sauerteig-Toast („An einem Tag“, 1×) · Tageszeit ab Zeile 6 · pdf/[sheet].astro aus br-05-sauerteig-toast.md | nachmittags | Entwurf |
| BR-05 Sauerteig-Toast („An einem Tag“, 1×) · Zeile 6 (aus Arbeitsgang 060) · pdf/[sheet].astro aus br-05-sauerteig-toast.md | 3 gleiche stücke, rund formen, 15 min ruhen, flach drücken, eng aufrollen, naht unten in die gefettete form · 30 min | Entwurf |
| BR-05 Sauerteig-Toast („An einem Tag“, 1×) · Zeile 7 (aus Arbeitsgang 070) · pdf/[sheet].astro aus br-05-sauerteig-toast.md | stückgare bis 1,5–2 cm unter den rand, deckel drauf · 3–4 h | Entwurf |
| BR-05 Sauerteig-Toast („An einem Tag“, 1×) · Tageszeit ab Zeile 8 · pdf/[sheet].astro aus br-05-sauerteig-toast.md | abends | Entwurf |
| BR-05 Sauerteig-Toast („An einem Tag“, 1×) · Zeile 8 (aus Arbeitsgang 080) · pdf/[sheet].astro aus br-05-sauerteig-toast.md | ofen auf 200 °C · 35–40 min mit deckel 200 °C | Entwurf |
| BR-05 Sauerteig-Toast („An einem Tag“, 1×) · Zeile 9 (aus Arbeitsgang 090) · pdf/[sheet].astro aus br-05-sauerteig-toast.md | sofort stürzen, 2 h auskühlen lassen | Entwurf |
| BR-05 Sauerteig-Toast („An einem Tag“, 1×) · Tipp · pdf/[sheet].astro aus br-05-sauerteig-toast.md | TODO(valentin): ein kurzer Tipp | TODO(valentin) |
| BR-05 Sauerteig-Toast („An einem Tag“, 1×) · Unterschrift · pdf/[sheet].astro aus br-05-sauerteig-toast.md | – Valentin, 12/26 | fertig |
| BR-06 Focaccia („Über Nacht“, 1×) · Code / Titel · pdf/[sheet].astro aus br-06-focaccia.md | BR-06 / Focaccia | fertig |
| BR-06 Focaccia („Über Nacht“, 1×) · Stückliste · Zeile 01 (Zutat / Menge) · pdf/[sheet].astro aus br-06-focaccia.md | Weizenmehl T55, mind. 12 % Eiweiß / 500 g | Entwurf |
| BR-06 Focaccia („Über Nacht“, 1×) · Stückliste · Zeile 02 (Zutat / Menge) · pdf/[sheet].astro aus br-06-focaccia.md | Wasser / 390 g | Entwurf |
| BR-06 Focaccia („Über Nacht“, 1×) · Stückliste · Zeile 03 (Zutat / Menge) · pdf/[sheet].astro aus br-06-focaccia.md | Starter / 120 g | Entwurf |
| BR-06 Focaccia („Über Nacht“, 1×) · Stückliste · Zeile 04 (Zutat / Menge) · pdf/[sheet].astro aus br-06-focaccia.md | Olivenöl (im Teig) / 15 ml | Entwurf |
| BR-06 Focaccia („Über Nacht“, 1×) · Stückliste · Zeile 05 (Zutat / Menge) · pdf/[sheet].astro aus br-06-focaccia.md | Salz / 10 g | Entwurf |
| BR-06 Focaccia („Über Nacht“, 1×) · Zeile unter der Stückliste · pdf/[sheet].astro aus br-06-focaccia.md | 1 blech · backform, ca. 30 × 20 cm / über nacht · ca. 24 h | Entwurf |
| BR-06 Focaccia („Über Nacht“, 1×) · Tageszeit ab Zeile 1 · pdf/[sheet].astro aus br-06-focaccia.md | vorabend | Entwurf |
| BR-06 Focaccia („Über Nacht“, 1×) · Zeile 1 (aus Arbeitsgang 010) · pdf/[sheet].astro aus br-06-focaccia.md | starter raus, füttern · 5 min | Entwurf |
| BR-06 Focaccia („Über Nacht“, 1×) · Tageszeit ab Zeile 2 · pdf/[sheet].astro aus br-06-focaccia.md | morgens | Entwurf |
| BR-06 Focaccia („Über Nacht“, 1×) · Zeile 2 (aus Arbeitsgang 020) · pdf/[sheet].astro aus br-06-focaccia.md | starter füttern, etwas mehr ansetzen, bis verdoppelt · 3–6 h | Entwurf |
| BR-06 Focaccia („Über Nacht“, 1×) · Tageszeit ab Zeile 3 · pdf/[sheet].astro aus br-06-focaccia.md | mittags | Entwurf |
| BR-06 Focaccia („Über Nacht“, 1×) · Zeile 3 (aus Arbeitsgang 030) · pdf/[sheet].astro aus br-06-focaccia.md | mehl, wasser + starter mischen, salz + 15 ml olivenöl rein | Entwurf |
| BR-06 Focaccia („Über Nacht“, 1×) · Zeile 4 (aus Arbeitsgang 040) · pdf/[sheet].astro aus br-06-focaccia.md | stockgare, 3–4× falten alle 30 min, nie kneten · 3–4 h | Entwurf |
| BR-06 Focaccia („Über Nacht“, 1×) · Tageszeit ab Zeile 5 · pdf/[sheet].astro aus br-06-focaccia.md | nachmittags | Entwurf |
| BR-06 Focaccia („Über Nacht“, 1×) · Zeile 5 (aus Arbeitsgang 050) · pdf/[sheet].astro aus br-06-focaccia.md | form mit backpapier + viel öl, teig rein, abgedeckt in den kühlschrank · 12–16 h | Entwurf |
| BR-06 Focaccia („Über Nacht“, 1×) · Tageszeit ab Zeile 6 · pdf/[sheet].astro aus br-06-focaccia.md | tag 2 | Entwurf |
| BR-06 Focaccia („Über Nacht“, 1×) · Zeile 6 (aus Arbeitsgang 060) · pdf/[sheet].astro aus br-06-focaccia.md | bei raumtemperatur bis weich + blasig, mit geölten fingern in die ecken · 1,5–2 h | Entwurf |
| BR-06 Focaccia („Über Nacht“, 1×) · Zeile 7 (aus Arbeitsgang 070) · pdf/[sheet].astro aus br-06-focaccia.md | ofen auf 220 °C · dellen, öl, grobes meersalz, belag · unten 22–25 min bei 220 °C | Entwurf |
| BR-06 Focaccia („Über Nacht“, 1×) · Zeile 8 (aus Arbeitsgang 080) · pdf/[sheet].astro aus br-06-focaccia.md | sofort aus der form, auskühlen · 15–20 min | Entwurf |
| BR-06 Focaccia („Über Nacht“, 1×) · Tipp · pdf/[sheet].astro aus br-06-focaccia.md | TODO(valentin): ein kurzer Tipp | TODO(valentin) |
| BR-06 Focaccia („Über Nacht“, 1×) · Unterschrift · pdf/[sheet].astro aus br-06-focaccia.md | – Valentin, 12/26 | fertig |
| BR-07 Ciabatta („Über Nacht“, 1×) · Code / Titel · pdf/[sheet].astro aus br-07-ciabatta.md | BR-07 / Ciabatta | fertig |
| BR-07 Ciabatta („Über Nacht“, 1×) · Stückliste · Zeile 01 (Zutat / Menge) · pdf/[sheet].astro aus br-07-ciabatta.md | Weizenmehl T55, mind. 12 % Eiweiß / 500 g | Entwurf |
| BR-07 Ciabatta („Über Nacht“, 1×) · Stückliste · Zeile 02 (Zutat / Menge) · pdf/[sheet].astro aus br-07-ciabatta.md | Wasser / 370 g | Entwurf |
| BR-07 Ciabatta („Über Nacht“, 1×) · Stückliste · Zeile 03 (Zutat / Menge) · pdf/[sheet].astro aus br-07-ciabatta.md | Wasser (mit dem Salz) / 30 g | Entwurf |
| BR-07 Ciabatta („Über Nacht“, 1×) · Stückliste · Zeile 04 (Zutat / Menge) · pdf/[sheet].astro aus br-07-ciabatta.md | Starter / 120 g | Entwurf |
| BR-07 Ciabatta („Über Nacht“, 1×) · Stückliste · Zeile 05 (Zutat / Menge) · pdf/[sheet].astro aus br-07-ciabatta.md | Salz / 10 g | Entwurf |
| BR-07 Ciabatta („Über Nacht“, 1×) · Zeile unter der Stückliste · pdf/[sheet].astro aus br-07-ciabatta.md | 4 ciabatta · blech mit backpapier / über nacht · ca. 27 h | Entwurf |
| BR-07 Ciabatta („Über Nacht“, 1×) · Tageszeit ab Zeile 1 · pdf/[sheet].astro aus br-07-ciabatta.md | vorabend | Entwurf |
| BR-07 Ciabatta („Über Nacht“, 1×) · Zeile 1 (aus Arbeitsgang 010) · pdf/[sheet].astro aus br-07-ciabatta.md | starter raus, füttern · 5 min | Entwurf |
| BR-07 Ciabatta („Über Nacht“, 1×) · Tageszeit ab Zeile 2 · pdf/[sheet].astro aus br-07-ciabatta.md | morgens | Entwurf |
| BR-07 Ciabatta („Über Nacht“, 1×) · Zeile 2 (aus Arbeitsgang 020) · pdf/[sheet].astro aus br-07-ciabatta.md | starter füttern, etwas mehr ansetzen, bis verdoppelt · 3–6 h | Entwurf |
| BR-07 Ciabatta („Über Nacht“, 1×) · Zeile 3 (aus Arbeitsgang 030) · pdf/[sheet].astro aus br-07-ciabatta.md | mehl + 370 g wasser mischen (autolyse) · 45 min | Entwurf |
| BR-07 Ciabatta („Über Nacht“, 1×) · Zeile 4 (aus Arbeitsgang 040) · pdf/[sheet].astro aus br-07-ciabatta.md | starter einarbeiten, 30 min ruhen | Entwurf |
| BR-07 Ciabatta („Über Nacht“, 1×) · Zeile 5 (aus Arbeitsgang 050) · pdf/[sheet].astro aus br-07-ciabatta.md | salz + 30 g wasser einarbeiten, 30 min ruhen | Entwurf |
| BR-07 Ciabatta („Über Nacht“, 1×) · Tageszeit ab Zeile 6 · pdf/[sheet].astro aus br-07-ciabatta.md | mittags | Entwurf |
| BR-07 Ciabatta („Über Nacht“, 1×) · Zeile 6 (aus Arbeitsgang 060) · pdf/[sheet].astro aus br-07-ciabatta.md | 4× falten alle 30 min, nasse hände, nur bis +40 % · ca. 2 h | Entwurf |
| BR-07 Ciabatta („Über Nacht“, 1×) · Zeile 7 (aus Arbeitsgang 070) · pdf/[sheet].astro aus br-07-ciabatta.md | in geölter dose in den kühlschrank · 12–16 h | Entwurf |
| BR-07 Ciabatta („Über Nacht“, 1×) · Tageszeit ab Zeile 8 · pdf/[sheet].astro aus br-07-ciabatta.md | tag 2 | Entwurf |
| BR-07 Ciabatta („Über Nacht“, 1×) · Zeile 8 (aus Arbeitsgang 080) · pdf/[sheet].astro aus br-07-ciabatta.md | bei raumtemperatur akklimatisieren · 1–2 h | Entwurf |
| BR-07 Ciabatta („Über Nacht“, 1×) · Zeile 9 (aus Arbeitsgang 090) · pdf/[sheet].astro aus br-07-ciabatta.md | auf bemehlte fläche kippen, nicht entgasen, 4 streifen, auf backpapier, leicht lang ziehen, ruhen · 30–40 min | Entwurf |
| BR-07 Ciabatta („Über Nacht“, 1×) · Zeile 10 (aus Arbeitsgang 100) · pdf/[sheet].astro aus br-07-ciabatta.md | 240 °C mit blech + wasserschale · mit papier aufs heiße blech, 10 min mit dampf · wasser raus, 10–15 min fertig | Entwurf |
| BR-07 Ciabatta („Über Nacht“, 1×) · Zeile 11 (aus Arbeitsgang 110) · pdf/[sheet].astro aus br-07-ciabatta.md | auskühlen · 30–40 min | Entwurf |
| BR-07 Ciabatta („Über Nacht“, 1×) · Tipp · pdf/[sheet].astro aus br-07-ciabatta.md | TODO(valentin): ein kurzer Tipp | TODO(valentin) |
| BR-07 Ciabatta („Über Nacht“, 1×) · Unterschrift · pdf/[sheet].astro aus br-07-ciabatta.md | – Valentin, 12/26 | fertig |
| BR-08 Baguette („Über Nacht“, 1×) · Code / Titel · pdf/[sheet].astro aus br-08-baguette.md | BR-08 / Baguette | fertig |
| BR-08 Baguette („Über Nacht“, 1×) · Stückliste · Zeile 01 (Zutat / Menge) · pdf/[sheet].astro aus br-08-baguette.md | Weizenmehl T65 / 500 g | Entwurf |
| BR-08 Baguette („Über Nacht“, 1×) · Stückliste · Zeile 02 (Zutat / Menge) · pdf/[sheet].astro aus br-08-baguette.md | Wasser / 320 g | Entwurf |
| BR-08 Baguette („Über Nacht“, 1×) · Stückliste · Zeile 03 (Zutat / Menge) · pdf/[sheet].astro aus br-08-baguette.md | Wasser (mit dem Salz) / 20 g | Entwurf |
| BR-08 Baguette („Über Nacht“, 1×) · Stückliste · Zeile 04 (Zutat / Menge) · pdf/[sheet].astro aus br-08-baguette.md | Starter / 100 g | Entwurf |
| BR-08 Baguette („Über Nacht“, 1×) · Stückliste · Zeile 05 (Zutat / Menge) · pdf/[sheet].astro aus br-08-baguette.md | Salz / 10 g | Entwurf |
| BR-08 Baguette („Über Nacht“, 1×) · Zeile unter der Stückliste · pdf/[sheet].astro aus br-08-baguette.md | 3 baguettes · bemehltes geschirrtuch / über nacht · ca. 26 h | Entwurf |
| BR-08 Baguette („Über Nacht“, 1×) · Tageszeit ab Zeile 1 · pdf/[sheet].astro aus br-08-baguette.md | vorabend | Entwurf |
| BR-08 Baguette („Über Nacht“, 1×) · Zeile 1 (aus Arbeitsgang 010) · pdf/[sheet].astro aus br-08-baguette.md | starter raus, füttern · 5 min | Entwurf |
| BR-08 Baguette („Über Nacht“, 1×) · Tageszeit ab Zeile 2 · pdf/[sheet].astro aus br-08-baguette.md | morgens | Entwurf |
| BR-08 Baguette („Über Nacht“, 1×) · Zeile 2 (aus Arbeitsgang 020) · pdf/[sheet].astro aus br-08-baguette.md | starter füttern, etwas mehr ansetzen, bis verdoppelt · 3–6 h | Entwurf |
| BR-08 Baguette („Über Nacht“, 1×) · Zeile 3 (aus Arbeitsgang 030) · pdf/[sheet].astro aus br-08-baguette.md | mehl + 320 g wasser mischen (autolyse) · 45 min | Entwurf |
| BR-08 Baguette („Über Nacht“, 1×) · Zeile 4 (aus Arbeitsgang 040) · pdf/[sheet].astro aus br-08-baguette.md | starter einarbeiten, 30 min ruhen | Entwurf |
| BR-08 Baguette („Über Nacht“, 1×) · Zeile 5 (aus Arbeitsgang 050) · pdf/[sheet].astro aus br-08-baguette.md | salz + 20 g wasser einarbeiten, 30 min ruhen | Entwurf |
| BR-08 Baguette („Über Nacht“, 1×) · Tageszeit ab Zeile 6 · pdf/[sheet].astro aus br-08-baguette.md | mittags | Entwurf |
| BR-08 Baguette („Über Nacht“, 1×) · Zeile 6 (aus Arbeitsgang 060) · pdf/[sheet].astro aus br-08-baguette.md | 3× falten alle 30 min, nur bis +40 % · ca. 2 h | Entwurf |
| BR-08 Baguette („Über Nacht“, 1×) · Zeile 7 (aus Arbeitsgang 070) · pdf/[sheet].astro aus br-08-baguette.md | in einer dose in den kühlschrank · 12–16 h | Entwurf |
| BR-08 Baguette („Über Nacht“, 1×) · Tageszeit ab Zeile 8 · pdf/[sheet].astro aus br-08-baguette.md | tag 2 | Entwurf |
| BR-08 Baguette („Über Nacht“, 1×) · Zeile 8 (aus Arbeitsgang 080) · pdf/[sheet].astro aus br-08-baguette.md | kalt in 3 stücke teilen, locker vorformen, ruhen · 30 min | Entwurf |
| BR-08 Baguette („Über Nacht“, 1×) · Zeile 9 (aus Arbeitsgang 090) · pdf/[sheet].astro aus br-08-baguette.md | auf 20 cm flach drücken, drittel falten, längs zu, naht fest, auf 35 cm rollen, naht oben ins tuch, stückgare (kalt länger) · 1–1,5 h | Entwurf |
| BR-08 Baguette („Über Nacht“, 1×) · Zeile 10 (aus Arbeitsgang 100) · pdf/[sheet].astro aus br-08-baguette.md | auf backpapier rollen, 3–4 schnitte fast längs, flach (20°), überlappend | Entwurf |
| BR-08 Baguette („Über Nacht“, 1×) · Zeile 11 (aus Arbeitsgang 110) · pdf/[sheet].astro aus br-08-baguette.md | 250 °C mit leerem blech am boden · aufs heiße blech ziehen, heißes wasser aufs untere blech · 10 min dampf · blech raus, 230 °C, ca. 12 min | Entwurf |
| BR-08 Baguette („Über Nacht“, 1×) · Zeile 12 (aus Arbeitsgang 120) · pdf/[sheet].astro aus br-08-baguette.md | auskühlen · 20 min | Entwurf |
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

12 Texte: 7 fertig, 1 Entwurf, 4 TODO(valentin).

| Ort/Feld | Aktueller Text | Status |
| --- | --- | --- |
| Browser-Tab · impressum.astro | Impressum · pH4 | fertig |
| Beschreibung · impressum.astro | Impressum und Anbieterkennzeichnung von pH4. | Entwurf |
| Hero · Code · impressum.astro | § 5 DDG | fertig |
| Hero · Titel · impressum.astro | Impressum | fertig |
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

12 Texte: 7 fertig, 1 Entwurf, 4 TODO(valentin).

| Ort/Feld | Aktueller Text | Status |
| --- | --- | --- |
| Browser-Tab · datenschutz.astro | Datenschutz · pH4 | fertig |
| Beschreibung · datenschutz.astro | Datenschutzerklärung von pH4. | Entwurf |
| Hero · Code · datenschutz.astro | DSGVO | fertig |
| Hero · Titel · datenschutz.astro | Datenschutz | fertig |
| Abschnitt „Verantwortlicher“ · Überschrift · datenschutz.astro | Verantwortlicher | fertig |
| Abschnitt „Verantwortlicher“ · Text · datenschutz.astro | TODO(valentin): Name und Kontaktdaten wie im Impressum. | TODO(valentin) |
| Abschnitt „Hosting und Server-Logfiles“ · Überschrift · datenschutz.astro | Hosting und Server-Logfiles | fertig |
| Abschnitt „Hosting und Server-Logfiles“ · Text · datenschutz.astro | TODO(valentin): Angaben zum Hosting-Anbieter und zu dessen Logfiles ergänzen. | TODO(valentin) |
| Abschnitt „Cookies, Tracking und Schriften“ · Überschrift · datenschutz.astro | Cookies, Tracking und Schriften | fertig |
| Abschnitt „Cookies, Tracking und Schriften“ · Text · datenschutz.astro | TODO(valentin): Aussage zu Cookies und Tracking sowie zu lokal eingebundenen Schriften prüfen und formulieren. | TODO(valentin) |
| Abschnitt „Deine Rechte“ · Überschrift · datenschutz.astro | Deine Rechte | fertig |
| Abschnitt „Deine Rechte“ · Text · datenschutz.astro | TODO(valentin): Betroffenenrechte und Beschwerderecht bei der Aufsichtsbehörde ergänzen. | TODO(valentin) |
