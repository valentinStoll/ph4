# Texte zur Durchsicht

<!-- For agents adding wording proposals: write them as "- **Vorschlag 1:** …" and "- **Vorschlag 2:** …" lines right after the vorschlag marker of a block, only where needed. Do not change ids or the other lines; refresh with node scripts/texte-durchsicht.mjs after npm run build (it keeps proposals and "Deine Fassung" and syncs the .tsv). -->

Stand: 2026-12-22, Build von `b2a1303`. Alle Texte, die man auf pH4 liest oder hört, nach Seiten in Lesereihenfolge. Geändert wird nichts an der Seite; dieses Dokument ist nur zum Durchsehen und Eintragen.

## Wo ich Vorschläge gemacht habe

Vorschläge stehen bei **126 von 1648 Texten**. Viele Sätze stehen wortgleich in mehreren Rezepten, es sind deshalb nur 92 verschiedene Formulierungen. Alle anderen Texte haben keinen Vorschlag, weil ich dort keinen Bedarf sehe.

- Vorschlag 1 ist immer die kleinste Änderung, Vorschlag 2 (wenn es einen gibt) die freiere Fassung.
- ‹deine …› in einem Vorschlag heißt: Hier fehlt ein Wert, den nur du kennst. Ich habe keine Zahl erfunden.
- Mengen, Zeiten und Temperaturen sind in allen Vorschlägen unverändert.
- Wo keine Prüfung etwas gesagt hatte, steht der Grund für den Vorschlag unter „Hinweise“ („Textvorschlag, Grund …“).
- Schnell finden: im Dokument nach „Vorschlag 1:“ suchen, oder in der Tabelle die Spalte `vorschlag_1` filtern.

| Seite | Texte mit Vorschlag | Texte gesamt |
| --- | --- | --- |
| Überall (auf jeder Seite oder jeder Rezeptseite) | 9 | 134 |
| Startseite | 15 | 165 |
| Starter (ST-00) | 2 | 56 |
| Mehl (MH-00) | 14 | 96 |
| BR-01 Weizenbrot | 6 | 143 |
| BR-02 Vollkornbrot | 7 | 160 |
| BR-03 Roggenmischbrot | 19 | 139 |
| BR-04 Saatenbrot | 11 | 139 |
| BR-05 Sauerteig-Toast | 14 | 158 |
| BR-06 Focaccia | 10 | 106 |
| BR-07 Ciabatta | 9 | 140 |
| PDF (Rezept zum Mitnehmen) | 10 | 177 |
| 404 (Seite nicht gefunden) | 0 | 6 |
| Impressum | 0 | 10 |
| Datenschutz | 0 | 19 |

Die 10 wichtigsten:

1. [`ALL.site.site_notes.closing`](#t-all-site-site-notes-closing): Die Küchentemperatur zu deinen Zeiten fehlt (Bäcker-Prüfung, Fund 1). Ein Satz am Schlusssatz löst es für alle Rezepte. Die Zahl setzt du ein.
2. [`BR-01.plans.tag.steps.01.text`](#t-br-01-plans-tag-steps-01-text): Plan „An einem Tag“: Die Fütterung am Vorabend fehlt (Fund 2). Derselbe Vorschlag steht bei allen 7 Rezepten.
3. [`BR-03.title`](#t-br-03-title): „Roggenmischbrot“ ist der einzige Fund mit „falsch“ (Fund 10): Vorschlag „Weizenmischbrot“ oder „Mischbrot mit Roggen“, an allen Stellen mit dem Namen.
4. [`MH-00.mehle.fineprint`](#t-mh-00-mehle-fineprint): Der Leitsatz der Mehl-Seite gilt nur für helles Weizenmehl (Fund 26). Dazu gehört der Satz im Kopf: [`MH-00.site.flour_page.protein`](#t-mh-00-site-flour-page-protein)
5. [`BR-04.plans.nacht.steps.02.text`](#t-br-04-plans-nacht-steps-02-text): Saatenbrot über Nacht: Das Quellstück steht rund 17 h warm (Fund 14). Vorschlag 1 stellt es kühl, Vorschlag 2 setzt es erst morgens an.
6. [`BR-05.plans.tag.steps.02.text`](#t-br-05-plans-tag-steps-02-text): Toast: Das Kochstück vom Vorabend gehört in den Kühlschrank (Fund 17).
7. [`BR-05.plans.nacht.steps.09.text`](#t-br-05-plans-nacht-steps-09-text): Toast über Nacht: 1–2 h am Morgen sind wahrscheinlich knapp (Fund 16). Der Vorschlag stellt die Höhe als Ziel nach vorn und lässt deine Zeit stehen.
8. [`BR-07.plans.tag.steps.05.text`](#t-br-07-plans-tag-steps-05-text): Ciabatta: +70 % in etwa 4 h passen nicht zu den anderen Rezepten (Fund 21). Vorschlag „Stockgare warm“ mit deiner Temperatur.
9. [`START.faq.entries.07.answer`](#t-start-faq-entries-07-answer): Fragen: Es fehlt, wann ein Starter wirklich weg muss (Fund 25). Dazu die Kerntemperatur als Zahl (Fund 29): [`START.faq.entries.21.answer`](#t-start-faq-entries-21-answer)
10. [`BR-06.loaf.sizeplaceholder`](#t-br-06-loaf-sizeplaceholder): Maße von Focaccia und Ciabatta: Seit TF steht auf der Seite keine Maßzeile mehr, solange die Maße fehlen; das TODO steht nur noch in der Rezeptdatei. Deine Maße fehlen weiter. Ebenso fehlt der Tipp in drei PDFs (sie erscheinen bis dahin ohne Tipp): [`BR-07.loaf.sizeplaceholder`](#t-br-07-loaf-sizeplaceholder), [`PDF.br-05-sauerteig-toast-an.tipp`](#t-pdf-br-05-sauerteig-toast-an-tipp), [`PDF.br-06-focaccia-an-einem.tipp`](#t-pdf-br-06-focaccia-an-einem-tipp), [`PDF.br-07-ciabatta-an-einem.tipp`](#t-pdf-br-07-ciabatta-an-einem-tipp)

## So gehst du vor

1. Zuerst die Liste „Heute sichtbare Entwürfe“ unten: Das sind die Texte, die vor dem Livegang freigegeben oder ersetzt werden müssen.
2. Dann Seite für Seite. Jeder Text ist ein kleiner Block:
   - die Kennung in Fett (z. B. `BR-01.plans.nacht.steps.04.text`), der Status, der Ort auf der Seite und die Quelldatei mit Zeile;
   - **Aktuell:** der Text, wie er heute auf der Seite steht (wörtlich; „ / “ trennt Teile, die getrennt angezeigt werden; ‹…› wird automatisch gefüllt);
   - **Vorschlag 1 / 2:** Vorformulierungen, nur wo es nötig schien;
   - **Hinweise:** was die Prüfungen zu diesem Text sagen (Bäcker-Prüfung, Livegang, Notizen im Code);
   - **Deine Fassung:** leer. Schreib hier deinen Text hinter den Doppelpunkt. „ok“ heißt: so lassen. Nichts eintragen heißt: noch nicht angesehen.
3. Wer lieber in einer Tabelle arbeitet: `docs/texte-durchsicht.tsv` hat dieselben Texte mit einer Spalte `deine_fassung`. Beides geht; bei Unterschieden gilt das Dokument.
4. Der Status: **Valentins Text** = von dir oder mit dir abgestimmt. **Entwurf** = noch nicht freigegeben (dabei steht, warum). **technisches Label** = Beschriftungen, Knöpfe, vorgelesene Bezeichnungen und Wörter in Zeichnungen, die beim Bauen entstanden sind.
5. Das Dokument lässt sich neu erzeugen (`npm run build`, dann `node scripts/texte-durchsicht.mjs`). Dabei bleiben deine Fassungen und die Vorschläge erhalten; nur „Aktuell“, Ort, Status und Hinweise werden neu geschrieben.

## Zahlen

- Texte gesamt: **1648** (davon 129 aus dem Build ergänzt, die in der alten Textliste fehlten)
- Valentins Text: 170
- Entwurf: **1159** (davon 14 Platzhalter mit TODO)
- technisches Label: 319
- Texte mit Hinweisen: **195** (davon 128 mit einem Fund der Bäcker-Prüfung oder der Gesamt-Durchsicht)
- heute sichtbare Entwürfe: **24**

Fund 23 der Bäcker-Prüfung (heißes Wasser aufs Blech) betrifft BR-08 Baguette. Das Rezept ist nicht veröffentlicht und steht deshalb nicht in diesem Dokument.

## Heute sichtbare Entwürfe

Texte, die heute mit der Marke „entwurf“ oder mit einem sichtbaren TODO auf der Seite stehen (docs/livegang.md, „Muss vor dem Livegang“). Heute sind es 20 Marken (START 4, ST-00 1, MH-00 7, IM 1, DS 7); eine Marke kann für mehrere Texte stehen, z. B. für alle Wörter einer Zeichnung. Diese zuerst freigeben oder ersetzen.

- [`START.site.flour_page.homeblock.sentence`](#t-start-site-flour-page-homeblock-sentence) · Startseite · Welche Mehle ich benutze, was ich daraus backe und welches Brot mit deinem Mehl geht.
- [`START.faq.entries.02.answer.2`](#t-start-faq-entries-02-answer-2) · Startseite · Abends den Starter rausstellen und direkt füttern, morgens nochmal füttern und am Nachmi …
- [`START.faq.entries.04.answer.10`](#t-start-faq-entries-04-answer-10) · Startseite · Einen Gärkorb würde ich mir von Anfang an besorgen, weil er für die Gare wirklich wichti …
- [`START.faq.entries.05.question`](#t-start-faq-entries-05-question) · Startseite · Welches Equipment benutze ich?
- [`ST-00.culturefield-astro.draft_caption`](#t-st-00-culturefield-astro-draft-caption) · Starter · Weizensauerteig unter dem Mikroskop, als Schema: Hefezellen und Milchsäurebakterien, ung …
- [`ST-00.extra.milchsaeurebakterien`](#t-st-00-extra-milchsaeurebakterien) · Starter · milchsäurebakterien
- [`ST-00.extra.hefe`](#t-st-00-extra-hefe) · Starter · hefe
- [`MH-00.site.flour_page.intro`](#t-mh-00-site-flour-page-intro) · Mehl · Vom Korn zum Brot. Woher meine Mehle kommen, was ich daraus backe und was du mit deinem  …
- [`MH-00.site.flour_page.protein`](#t-mh-00-site-flour-page-protein) · Mehl · Beim Mehl schaue ich vor allem auf den Eiweißgehalt, nicht auf die Type. Deshalb steht e …
- [`MH-00.site.flour_page.transitions.introtoorigin`](#t-mh-00-site-flour-page-transitions-introtoorigin) · Mehl · zuerst das mehl selbst: wo ich es kaufe
- [`MH-00.site.flour_page.chapters.origin.sub`](#t-mh-00-site-flour-page-chapters-origin-sub) · Mehl · wo ich mein Mehl kaufe, jedes Mehl mit seinem Eiweiß und wofür ich es nehme
- [`MH-00.site.flour_page.transitions.origintomenu`](#t-mh-00-site-flour-page-transitions-origintomenu) · Mehl · aus diesen mehlen backe ich meine brote
- [`MH-00.site.flour_page.chapters.menu.sub`](#t-mh-00-site-flour-page-chapters-menu-sub) · Mehl · jede Mehlmischung mit dem Brot, das daraus wird, und wie es schmeckt
- [`MH-00.site.flour_page.transitions.menutofinder`](#t-mh-00-site-flour-page-transitions-menutofinder) · Mehl · und was geht mit dem mehl, das bei dir im schrank steht?
- [`MH-00.site.flour_page.chapters.finder.sub`](#t-mh-00-site-flour-page-chapters-finder-sub) · Mehl · auswählen, welche Mehle zu Hause stehen, und sehen, welche Brote damit gehen
- [`IM.abschnitt-kontakt.text.absatz-2`](#t-im-abschnitt-kontakt-text-absatz-2) · Impressum · Eine E-Mail-Adresse für den Kontakt folgt.
- [`DS.abschnitt-verantwortlich.text.absatz-2`](#t-ds-abschnitt-verantwortlich-text-absatz-2) · Datenschutz · Die Angaben zu mir stehen im Impressum.
- [`DS.abschnitt-hosting.text.absatz-2`](#t-ds-abschnitt-hosting-text-absatz-2) · Datenschutz · Anbieter ist für Nutzer in der EU die GitHub B.V. in Amsterdam. GitHub nutzt die Daten,  …
- [`DS.abschnitt-hosting.text.absatz-3`](#t-ds-abschnitt-hosting-text-absatz-3) · Datenschutz · GitHub verarbeitet Daten auch in den USA und stützt sich dafür auf das EU-US Data Privac …
- [`DS.abschnitt-cookies-tracking-und-schriften.text.absatz-2`](#t-ds-abschnitt-cookies-tracking-und-schriften-text-absatz-2) · Datenschutz · Das gilt auch für das Video auf der Mehlseite. Im Speicher deines Browsers (sessionStora …
- [`DS.abschnitt-links.ueberschrift`](#t-ds-abschnitt-links-ueberschrift) · Datenschutz · Links
- [`DS.abschnitt-links.text`](#t-ds-abschnitt-links-text) · Datenschutz · Links zu anderen Seiten, etwa zu GitHub, übertragen erst Daten, wenn du sie anklickst. D …
- [`DS.abschnitt-deine-rechte.text.absatz-1`](#t-ds-abschnitt-deine-rechte-text-absatz-1) · Datenschutz · Du hast das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung,  …
- [`DS.abschnitt-deine-rechte.text.absatz-2`](#t-ds-abschnitt-deine-rechte-text-absatz-2) · Datenschutz · Stand: Dezember 2026

## Im Build nicht gefunden

Diese Zeilen der alten Textliste stehen so nicht im Build von HEAD. Meist hat sich der Text geändert und die Liste nicht. Den heutigen Text findest du dann meist als eigenen Block „aus dem Build“ auf derselben Seite.

- `IM.config-ts.imprint_address_alt` · Postanschrift von Valentin Stoll, als Bild

## Überall (auf jeder Seite oder jeder Rezeptseite)

134 Texte: 4 Valentins Text, 38 Entwurf, 92 technisches Label.

Notizen im Code, die für viele Entwürfe dieser Seite gelten (englisch, wörtlich):

- TODO(valentin): draft words, one per frame.

### Sprunglink (nur Tastatur)

**`ALL.sprunglink-nur-tastatur`** · Valentins Text · Sprunglink (nur Tastatur) · `src/layouts/BaseLayout.astro:125` <a id="t-all-sprunglink-nur-tastatur"></a>

- **Aktuell:** Zum Inhalt
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

### Browser-Tab, Suchmaschinen und Link-Vorschau

**`ALL.browser-tab-und-link-vorschau.muster-fuer-alle-seiten-ausser`** · technisches Label · Browser-Tab und Link-Vorschau · Muster für alle Seiten außer der Startseite · `src/layouts/BaseLayout.astro` <a id="t-all-browser-tab-und-link-vorschau-muster-fuer-alle-seiten-ausser"></a>

- **Aktuell:** ‹Seitenname› · pH4
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

### Navigation

**`ALL.navigation.wortmarke`** · technisches Label · Navigation · Wortmarke · `src/components/MorphNav.astro:4` <a id="t-all-navigation-wortmarke"></a>

- **Aktuell:** pH4
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`ALL.navigation.wortmarke-vorgelesen`** · technisches Label · Navigation · Wortmarke, vorgelesen · `src/components/MorphNav.astro:48` <a id="t-all-navigation-wortmarke-vorgelesen"></a>

- **Aktuell:** pH4, zur Startseite
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`ALL.navigation.bereich-vorgelesen`** · technisches Label · Navigation · Bereich, vorgelesen · `src/components/MorphNav.astro:44` <a id="t-all-navigation-bereich-vorgelesen"></a>

- **Aktuell:** Hauptnavigation
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`ALL.navigation.knopf-geschlossen`** · technisches Label · Navigation · Knopf geschlossen · `src/components/MorphNav.astro:4` <a id="t-all-navigation-knopf-geschlossen"></a>

- **Aktuell:** rezepte / +
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`ALL.navigation.knopf-offen`** · technisches Label · Navigation · Knopf offen · `src/lib/morphNav.ts:183` <a id="t-all-navigation-knopf-offen"></a>

- **Aktuell:** schließen / ×
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`ALL.navigation.offenes-menue-vorgelesen`** · technisches Label · Navigation · offenes Menü, vorgelesen · `src/lib/morphNav.ts:5` <a id="t-all-navigation-offenes-menue-vorgelesen"></a>

- **Aktuell:** Rezepte
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`ALL.navigation.erster-eintrag`** · technisches Label · Navigation · erster Eintrag · `src/components/MorphNav.astro:4` <a id="t-all-navigation-erster-eintrag"></a>

- **Aktuell:** Start
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`ALL.navigation.weitere-eintraege`** · Valentins Text · Navigation · weitere Einträge · `src/components/MorphNav.astro` <a id="t-all-navigation-weitere-eintraege"></a>

- **Aktuell:** Titel von Starter, Mehl und allen Rezepten (siehe dort)
<!-- vorschlag -->
- **Hinweise:** Erscheint nur in einem Sonderfall und steht heute auf keiner Seite.
- **Deine Fassung:**

**`ALL.navigation.marke-bei-unveroeffentlichten-rezepten`** · technisches Label · Navigation · Marke bei unveröffentlichten Rezepten · `src/components/DraftTag.astro:3` <a id="t-all-navigation-marke-bei-unveroeffentlichten-rezepten"></a>

- **Aktuell:** entwurf
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

### Navigation ohne JavaScript

**`ALL.navigation-ohne-javascript.zusatz-bei-unveroeffentlichten-rezepten`** · technisches Label · Navigation ohne JavaScript · Zusatz bei unveröffentlichten Rezepten · `src/components/MorphNav.astro:89` <a id="t-all-navigation-ohne-javascript-zusatz-bei-unveroeffentlichten-rezepten"></a>

- **Aktuell:** (entwurf)
<!-- vorschlag -->
- **Hinweise:** Erscheint nur in einem Sonderfall und steht heute auf keiner Seite.
- **Deine Fassung:**

### Fußzeile

**`ALL.fusszeile.wortmarke`** · technisches Label · Fußzeile · Wortmarke · `src/components/Footer.astro:19` <a id="t-all-fusszeile-wortmarke"></a>

- **Aktuell:** pH4
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`ALL.fusszeile.wortmarke-vorgelesen`** · technisches Label · Fußzeile · Wortmarke, vorgelesen · `src/components/Footer.astro:19` <a id="t-all-fusszeile-wortmarke-vorgelesen"></a>

- **Aktuell:** pH4, zur Startseite
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`ALL.fusszeile.bereich-vorgelesen`** · technisches Label · Fußzeile · Bereich, vorgelesen · `src/components/Footer.astro:23` <a id="t-all-fusszeile-bereich-vorgelesen"></a>

- **Aktuell:** Rechtliches und Quellcode
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`ALL.fusszeile.link-1`** · technisches Label · Fußzeile · Link 1 · `src/components/Footer.astro:6` <a id="t-all-fusszeile-link-1"></a>

- **Aktuell:** impressum
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`ALL.fusszeile.link-2`** · technisches Label · Fußzeile · Link 2 · `src/components/Footer.astro:6` <a id="t-all-fusszeile-link-2"></a>

- **Aktuell:** datenschutz
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`ALL.fusszeile.link-3`** · technisches Label · Fußzeile · Link 3 · `src/components/Footer.astro:3` <a id="t-all-fusszeile-link-3"></a>

- **Aktuell:** github
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

### Fotoplatzhalter (Rezepte ohne Foto)

**`ALL.fotoplatzhalter-rezepte-ohne-foto`** · technisches Label · Fotoplatzhalter (Rezepte ohne Foto) · `src/components/PhotoPlaceholder.astro:4` <a id="t-all-fotoplatzhalter-rezepte-ohne-foto"></a>

- **Aktuell:** foto folgt
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

### Mehle

**`ALL.mehle.muehlen-video-platzhalter-ohne-datei`** · technisches Label · Mehle · Mühlen-Video, Platzhalter ohne Datei · `src/components/OriginVideo.astro:14` <a id="t-all-mehle-muehlen-video-platzhalter-ohne-datei"></a>

- **Aktuell:** video folgt
<!-- vorschlag -->
- **Hinweise:** Erscheint nur in einem Sonderfall und steht heute auf keiner Seite.
- **Deine Fassung:**

### Rezept

**`ALL.rezept.handschrift-notiz-unter-der-variantenbeschreibung`** · technisches Label · Rezept · Handschrift-Notiz unter der Variantenbeschreibung, kurzer Pfeil auf die Beschreibung, Link zur Übersicht · `src/lib/overviewNote.ts:4` <a id="t-all-rezept-handschrift-notiz-unter-der-variantenbeschreibung"></a>

- **Aktuell:** welches mehl für welches brot
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

### Rezept-Foto

**`ALL.rezept-foto.hinweis-bei-mehl-varianten-ohne`** · technisches Label · Rezept-Foto · Hinweis bei Mehl-Varianten ohne eigenes Foto · `src/pages/rezepte/[slug].astro:77` <a id="t-all-rezept-foto-hinweis-bei-mehl-varianten-ohne"></a>

- **Aktuell:** foto folgt
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

### Fragen

**`ALL.fragen.markierung`** · technisches Label · Fragen · Markierung · `src/components/Tag.astro:5` <a id="t-all-fragen-markierung"></a>

- **Aktuell:** ging schief
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`ALL.fragen.markierung.2`** · technisches Label · Fragen · Markierung · `src/components/Tag.astro:5` <a id="t-all-fragen-markierung-2"></a>

- **Aktuell:** abkürzung
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`ALL.fragen.markierung.3`** · technisches Label · Fragen · Markierung · `src/components/Tag.astro:5` <a id="t-all-fragen-markierung-3"></a>

- **Aktuell:** faustregel
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`ALL.fragen.aufklapp-zeichen`** · technisches Label · Fragen · Aufklapp-Zeichen · `src/components/FaqItem.astro` <a id="t-all-fragen-aufklapp-zeichen"></a>

- **Aktuell:** +
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

### Rezeptseite

**`ALL.rezeptseite.hero.marke-bei-unveroeffentlichten-rezepten`** · technisches Label · Rezeptseite · Hero · Marke bei unveröffentlichten Rezepten · `src/components/DraftTag.astro:3` <a id="t-all-rezeptseite-hero-marke-bei-unveroeffentlichten-rezepten"></a>

- **Aktuell:** entwurf
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`ALL.rezeptseite.umschalter.beschriftung-mehl-nur-bei-mehr`** · technisches Label · Rezeptseite · Umschalter · Beschriftung Mehl (nur bei mehr als einer Mehl-Variante) · `src/components/RecipeToggles.astro:3` <a id="t-all-rezeptseite-umschalter-beschriftung-mehl-nur-bei-mehr"></a>

- **Aktuell:** mehl
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`ALL.rezeptseite.arbeitsplan-kopfzeile.umschalter-beschriftung-plan-nur-bei`** · technisches Label · Rezeptseite · Arbeitsplan-Kopfzeile · Umschalter, Beschriftung Plan (nur bei mehr als einem Plan) · `src/components/PlanToggle.astro:3` <a id="t-all-rezeptseite-arbeitsplan-kopfzeile-umschalter-beschriftung-plan-nur-bei"></a>

- **Aktuell:** plan
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`ALL.rezeptseite.seitenspalte-vorgelesen`** · technisches Label · Rezeptseite · Seitenspalte, vorgelesen · `src/pages/rezepte/[slug].astro:278` <a id="t-all-rezeptseite-seitenspalte-vorgelesen"></a>

- **Aktuell:** Stückliste und Schriftfeld
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`ALL.rezeptseite.stueckliste.ueberschrift`** · technisches Label · Rezeptseite · Stückliste · Überschrift · `src/components/PartsList.astro:3` <a id="t-all-rezeptseite-stueckliste-ueberschrift"></a>

- **Aktuell:** Stückliste
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`ALL.rezeptseite.stueckliste.tabellenbeschriftung-vorgelesen`** · technisches Label · Rezeptseite · Stückliste · Tabellenbeschriftung, vorgelesen · `src/components/PartsList.astro:198` <a id="t-all-rezeptseite-stueckliste-tabellenbeschriftung-vorgelesen"></a>

- **Aktuell:** Zutaten ‹Mehl-Variante›
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`ALL.rezeptseite.stueckliste.spaltenkoepfe-vorgelesen`** · technisches Label · Rezeptseite · Stückliste · Spaltenköpfe, vorgelesen · `src/components/PartsList.astro:5` <a id="t-all-rezeptseite-stueckliste-spaltenkoepfe-vorgelesen"></a>

- **Aktuell:** Pos. / Menge / Zutat
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`ALL.rezeptseite.stueckliste.knopf`** · technisches Label · Rezeptseite · Stückliste · Knopf · `src/components/PartsList.astro:5` <a id="t-all-rezeptseite-stueckliste-knopf"></a>

- **Aktuell:** andere menge
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`ALL.rezeptseite.stueckliste.mengen-auswahl-vorgelesen`** · technisches Label · Rezeptseite · Stückliste · Mengen-Auswahl, vorgelesen · `src/components/PartsList.astro:5` <a id="t-all-rezeptseite-stueckliste-mengen-auswahl-vorgelesen"></a>

- **Aktuell:** Menge
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`ALL.rezeptseite.stueckliste.faktoren`** · technisches Label · Rezeptseite · Stückliste · Faktoren · `src/lib/scaling.ts:54` <a id="t-all-rezeptseite-stueckliste-faktoren"></a>

- **Aktuell:** 0,5× / 0,75× / 1× / 1,5× / 2×
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`ALL.scaling-ts.loaf_yields`** · technisches Label · Rezeptseite · Stückliste · Kopf je Faktor, Laib-Brote (0,5× / 0,75× / 1× / 1,5× / 2×) · `src/lib/scaling.ts:69` <a id="t-all-scaling-ts-loaf-yields"></a>

- **Aktuell:** mini laib / kleiner laib / 1 laib / großer laib / 2 laibe
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`ALL.rezeptseite.stueckliste.kopf-bei-anderem-faktor-form`** · technisches Label · Rezeptseite · Stückliste · Kopf bei anderem Faktor, Form/Blech ohne eigene Wörter (zurzeit keins) · `src/lib/scaling.ts` <a id="t-all-rezeptseite-stueckliste-kopf-bei-anderem-faktor-form"></a>

- **Aktuell:** ‹Faktor› menge (z. B. 2× menge)
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`ALL.rezeptseite.stueckliste.fusszeile-bei-anderem-faktor-form`** · technisches Label · Rezeptseite · Stückliste · Fußzeile bei anderem Faktor, Form/Blech/Tuch · `src/lib/scaling.ts:114` <a id="t-all-rezeptseite-stueckliste-fusszeile-bei-anderem-faktor-form"></a>

- **Aktuell:** bei 1×: ‹Form›
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`ALL.scaling-ts.tin_hints`** · technisches Label · Rezeptseite · Stückliste · Fußzeile Kastenform bei 0,5× und 0,75× · `src/lib/scaling.ts:105` <a id="t-all-scaling-ts-tin-hints"></a>

- **Aktuell:** kleinere form
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`ALL.scaling-ts.tin_hints.2`** · technisches Label · Rezeptseite · Stückliste · Fußzeile Kastenform bei 1,5× · `src/lib/scaling.ts:107` <a id="t-all-scaling-ts-tin-hints-2"></a>

- **Aktuell:** größere form
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`ALL.scaling-ts.tin_hints.3`** · technisches Label · Rezeptseite · Stückliste · Fußzeile Kastenform bei 2× · `src/lib/scaling.ts:108` <a id="t-all-scaling-ts-tin-hints-3"></a>

- **Aktuell:** 2 formen
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`ALL.scaling-ts.basket_hints`** · technisches Label · Rezeptseite · Stückliste · Fußzeile Gärkorb bei 0,5× · `src/lib/scaling.ts:97` <a id="t-all-scaling-ts-basket-hints"></a>

- **Aktuell:** kleinerer gärkorb
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`ALL.scaling-ts.basket_hints.2`** · technisches Label · Rezeptseite · Stückliste · Fußzeile Gärkorb bei 0,75× · `src/lib/scaling.ts:98` <a id="t-all-scaling-ts-basket-hints-2"></a>

- **Aktuell:** gärkorb oval 25 × 15 cm
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`ALL.scaling-ts.basket_hints.3`** · technisches Label · Rezeptseite · Stückliste · Fußzeile Gärkorb bei 1,5× · `src/lib/scaling.ts:99` <a id="t-all-scaling-ts-basket-hints-3"></a>

- **Aktuell:** größerer gärkorb
<!-- vorschlag -->
- **Vorschlag 1:** größerer gärkorb, größerer topf
- **Hinweise:** Bäcker-Prüfung (docs/baecker-pruefung.md), Fund 8 (Geschmackssache): Einschneiden im heißen Topf; bei 1,5× ist der 3-l-Topf zu klein (Vorschlag: zusätzlich „größerer topf“); 50 min Vorheizen sind reichlich.
- **Deine Fassung:**

**`ALL.scaling-ts.basket_hints.4`** · technisches Label · Rezeptseite · Stückliste · Fußzeile Gärkorb bei 2× · `src/lib/scaling.ts:100` <a id="t-all-scaling-ts-basket-hints-4"></a>

- **Aktuell:** 2 gärkörbe
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`ALL.rezeptseite.stueckliste.standard-ertrag-wenn-das-rezept`** · technisches Label · Rezeptseite · Stückliste · Standard-Ertrag, wenn das Rezept keinen eigenen nennt · `src/lib/scaling.ts:60` <a id="t-all-rezeptseite-stueckliste-standard-ertrag-wenn-das-rezept"></a>

- **Aktuell:** 1 laib
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`ALL.rezeptseite.schriftfeld.vorgelesen`** · technisches Label · Rezeptseite · Schriftfeld · vorgelesen · `src/components/TitleBlock.astro:3` <a id="t-all-rezeptseite-schriftfeld-vorgelesen"></a>

- **Aktuell:** Schriftfeld
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`ALL.rezeptseite.schriftfeld.feldnamen`** · technisches Label · Rezeptseite · Schriftfeld · Feldnamen · `src/pages/rezepte/[slug].astro:442` <a id="t-all-rezeptseite-schriftfeld-feldnamen"></a>

- **Aktuell:** objekt / blatt / plan / dauer / stand
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`ALL.rezeptseite.krume.beschriftung-links`** · technisches Label · Rezeptseite · Krume · Beschriftung links · `src/pages/rezepte/[slug].astro:30` <a id="t-all-rezeptseite-krume-beschriftung-links"></a>

- **Aktuell:** detail
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`ALL.rezeptseite.arbeitsplan.ueberschrift`** · technisches Label · Rezeptseite · Arbeitsplan · Überschrift · `src/pages/rezepte/[slug].astro:311` <a id="t-all-rezeptseite-arbeitsplan-ueberschrift"></a>

- **Aktuell:** Arbeitsplan
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`ALL.rezeptseite.arbeitsplan.tabellenbeschriftung-vorgelesen`** · technisches Label · Rezeptseite · Arbeitsplan · Tabellenbeschriftung, vorgelesen · `src/components/WorkPlan.astro:112` <a id="t-all-rezeptseite-arbeitsplan-tabellenbeschriftung-vorgelesen"></a>

- **Aktuell:** Arbeitsplan „‹Plan›“
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`ALL.rezeptseite.arbeitsplan.spaltenkoepfe`** · technisches Label · Rezeptseite · Arbeitsplan · Spaltenköpfe · `src/components/WorkPlan.astro:117` <a id="t-all-rezeptseite-arbeitsplan-spaltenkoepfe"></a>

- **Aktuell:** phase / ag / arbeitsgang / dauer
<!-- vorschlag -->
- **Vorschlag 1:** phase / nr. / arbeitsgang / dauer
- **Hinweise:** Textvorschlag, Grund (unklar): „ag“ steht für die Nummer des Arbeitsgangs. Das Kürzel versteht ein Leser kaum.
- **Deine Fassung:**

**`ALL.site.bake_time_hints`** · Entwurf: Platzhalter: hier fehlt noch dein Text oder Wert (TODO(valentin)). · Rezeptseite · Arbeitsplan · Backschritt · Zusatz bei 0,5× · `src/content/site.ts:11` <a id="t-all-site-bake-time-hints"></a>

- **Aktuell:** TODO(valentin): backzeit grob 10–15 min kürzer · schätzung
<!-- vorschlag -->
- **Vorschlag 1:** backzeit grob 10–15 min kürzer (schätzung)
- **Vorschlag 2:** etwa 10–15 min kürzer backen · geschätzt, nicht getestet
- **Hinweise:** Textvorschlag, Grund (Platzhalter): Die Vorschläge lassen nur das Wort TODO weg. Die Zahlen sind unverändert die Schätzung aus dem Mockup. · Notiz im Code (englisch): TODO(valentin): confirm wording (from mockup)
- **Deine Fassung:**

**`ALL.site.bake_time_hints.2`** · Entwurf: Platzhalter: hier fehlt noch dein Text oder Wert (TODO(valentin)). · Rezeptseite · Arbeitsplan · Backschritt · Zusatz bei 0,75× · `src/content/site.ts:11` <a id="t-all-site-bake-time-hints-2"></a>

- **Aktuell:** TODO(valentin): backzeit etwas kürzer · schätzung
<!-- vorschlag -->
- **Vorschlag 1:** backzeit etwas kürzer (schätzung)
- **Vorschlag 2:** etwas kürzer backen · geschätzt, nicht getestet
- **Hinweise:** Textvorschlag, Grund (Platzhalter): Die Vorschläge lassen nur das Wort TODO weg. Die Zahlen sind unverändert die Schätzung aus dem Mockup. · Notiz im Code (englisch): TODO(valentin): confirm wording (from mockup)
- **Deine Fassung:**

**`ALL.site.bake_time_hints.3`** · Entwurf: Platzhalter: hier fehlt noch dein Text oder Wert (TODO(valentin)). · Rezeptseite · Arbeitsplan · Backschritt · Zusatz bei 1,5× · `src/content/site.ts:11` <a id="t-all-site-bake-time-hints-3"></a>

- **Aktuell:** TODO(valentin): backzeit grob 10 min länger · schätzung
<!-- vorschlag -->
- **Vorschlag 1:** backzeit grob 10 min länger (schätzung)
- **Vorschlag 2:** etwa 10 min länger backen · geschätzt, nicht getestet
- **Hinweise:** Textvorschlag, Grund (Platzhalter): Die Vorschläge lassen nur das Wort TODO weg. Die Zahlen sind unverändert die Schätzung aus dem Mockup. · Notiz im Code (englisch): TODO(valentin): confirm wording (from mockup)
- **Deine Fassung:**

**`ALL.site.bake_time_hints.4`** · Entwurf: Platzhalter: hier fehlt noch dein Text oder Wert (TODO(valentin)). · Rezeptseite · Arbeitsplan · Backschritt · Zusatz bei 2× · `src/content/site.ts:11` <a id="t-all-site-bake-time-hints-4"></a>

- **Aktuell:** TODO(valentin): backzeit grob 15–20 min länger · schätzung
<!-- vorschlag -->
- **Vorschlag 1:** backzeit grob 15–20 min länger (schätzung)
- **Vorschlag 2:** etwa 15–20 min länger backen · geschätzt, nicht getestet
- **Hinweise:** Textvorschlag, Grund (Platzhalter): Die Vorschläge lassen nur das Wort TODO weg. Die Zahlen sind unverändert die Schätzung aus dem Mockup. · Notiz im Code (englisch): TODO(valentin): confirm wording (from mockup)
- **Deine Fassung:**

**`ALL.site.site_notes.closing`** · Entwurf: Aus dem freigegebenen Mockup übernommen, im Code aber noch „bitte bestätigen“. · Rezeptseite · Arbeitsplan · Schlusssatz · `src/content/site.ts:13` <a id="t-all-site-site-notes-closing"></a>

- **Aktuell:** Geh nach dem Teig, nicht nach der Uhr.
<!-- vorschlag -->
- **Vorschlag 1:** Geh nach dem Teig, nicht nach der Uhr. Meine Zeiten gelten bei etwa ‹deine Küchentemperatur› °C in der Küche.
- **Vorschlag 2:** Meine Zeiten gelten bei etwa ‹deine Küchentemperatur› °C in der Küche. Ist es kühler, dauert alles länger. Geh nach dem Teig, nicht nach der Uhr.
- **Hinweise:** Bäcker-Prüfung (docs/baecker-pruefung.md), Fund 1 (missverständlich): Bei keiner Zeit steht, bei welcher Küchentemperatur sie gilt. Vorschlag: ein Satz für alle Rezepte, „Meine Zeiten gelten bei etwa ‹x› °C in der Küche“. · Notiz im Code (englisch): TODO(valentin): confirm wording (from mockup) Closing line under the work steps, on the recipe page and (lowercase) on the PDF. \*/
- **Deine Fassung:**

**`ALL.rezeptseite.zeitplan.ueberschrift`** · technisches Label · Rezeptseite · Zeitplan · Überschrift · `src/pages/rezepte/[slug].astro:5` <a id="t-all-rezeptseite-zeitplan-ueberschrift"></a>

- **Aktuell:** Beispiel-Zeitplan
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`ALL.rezeptseite.zeitplan.ende-der-leiste`** · technisches Label · Rezeptseite · Zeitplan · Ende der Leiste · `src/components/ScheduleBarHorizontal.astro:4` <a id="t-all-rezeptseite-zeitplan-ende-der-leiste"></a>

- **Aktuell:** genießen
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`ALL.rezeptseite.zeitplan.legende`** · technisches Label · Rezeptseite · Zeitplan · Legende · `src/components/ScheduleBar.astro:3` <a id="t-all-rezeptseite-zeitplan-legende"></a>

- **Aktuell:** du
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`ALL.rezeptseite.zeitplan.legende-nur-die-arten-die`** · technisches Label · Rezeptseite · Zeitplan · Legende (nur die Arten, die im Plan vorkommen) · `src/lib/schedule.ts:41` <a id="t-all-rezeptseite-zeitplan-legende-nur-die-arten-die"></a>

- **Aktuell:** starter / teig / kühlschrank / ofen / auskühlen
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`ALL.rezeptseite.zeitplan-mobil.pfeil-vor-jedem-handgriff`** · technisches Label · Rezeptseite · Zeitplan mobil · Pfeil vor jedem Handgriff · `src/components/ScheduleBarVertical.astro` <a id="t-all-rezeptseite-zeitplan-mobil-pfeil-vor-jedem-handgriff"></a>

- **Aktuell:** ← ‹Handgriff›
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`ALL.rezeptseite.zeitplan.platzhalter-solange-ein-plan-keinen`** · Entwurf: Platzhalter: hier fehlt noch dein Text oder Wert (TODO(valentin)). · Rezeptseite · Zeitplan · Platzhalter, solange ein Plan keinen Zeitplan hat · `src/components/ScheduleBar.astro:47` <a id="t-all-rezeptseite-zeitplan-platzhalter-solange-ein-plan-keinen"></a>

- **Aktuell:** zeitplan folgt · TODO(valentin)
<!-- vorschlag -->
- **Vorschlag 1:** zeitplan folgt
- **Hinweise:** Erscheint nur in einem Sonderfall und steht heute auf keiner Seite.
- **Deine Fassung:**

**`ALL.rezeptseite.zeitplan.vorgelesen.titel`** · technisches Label · Rezeptseite · Zeitplan · vorgelesen · Titel · `src/components/ScheduleBar.astro:58` <a id="t-all-rezeptseite-zeitplan-vorgelesen-titel"></a>

- **Aktuell:** Beispiel-Zeitplan „‹Plan›“
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`ALL.rezeptseite.zeitplan.vorgelesen.start`** · technisches Label · Rezeptseite · Zeitplan · vorgelesen · Start · `src/components/ScheduleBar.astro:61` <a id="t-all-rezeptseite-zeitplan-vorgelesen-start"></a>

- **Aktuell:** Start als Beispiel: ‹Tag› ‹Uhrzeit› Uhr.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`ALL.rezeptseite.zeitplan.vorgelesen.je-abschnitt`** · technisches Label · Rezeptseite · Zeitplan · vorgelesen · je Abschnitt · `src/components/ScheduleBar.astro:65` <a id="t-all-rezeptseite-zeitplan-vorgelesen-je-abschnitt"></a>

- **Aktuell:** ‹Abschnitt›, ‹Dauer›: ‹Tag› ‹Uhrzeit› bis ‹Tag› ‹Uhrzeit›
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`ALL.rezeptseite.zeitplan.vorgelesen.letzter-abschnitt`** · technisches Label · Rezeptseite · Zeitplan · vorgelesen · letzter Abschnitt · `src/components/ScheduleBar.astro:69` <a id="t-all-rezeptseite-zeitplan-vorgelesen-letzter-abschnitt"></a>

- **Aktuell:** danach: genießen
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`ALL.rezeptseite.zeitplan.vorgelesen.liste-der-handgriffe`** · technisches Label · Rezeptseite · Zeitplan · vorgelesen · Liste der Handgriffe · `src/components/ScheduleBar.astro:73` <a id="t-all-rezeptseite-zeitplan-vorgelesen-liste-der-handgriffe"></a>

- **Aktuell:** Handgriffe: / ‹Tag› ‹Uhrzeit›: ‹Handgriff›
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`ALL.rezeptseite.zeitplan.tagesnamen`** · technisches Label · Rezeptseite · Zeitplan · Tagesnamen · `src/lib/schedule.ts:5` <a id="t-all-rezeptseite-zeitplan-tagesnamen"></a>

- **Aktuell:** vorabend / tag 1 / tag 2
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`ALL.rezeptseite.pdf-bereich.ueberschrift`** · Valentins Text · Rezeptseite · PDF-Bereich · Überschrift · `src/pages/rezepte/[slug].astro:370` <a id="t-all-rezeptseite-pdf-bereich-ueberschrift"></a>

- **Aktuell:** Rezept zum Mitnehmen
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`ALL.rezeptseite.pdf-bereich.text`** · Entwurf: Neutraler Satz, von Claude ohne Vorlage geschrieben. · Rezeptseite · PDF-Bereich · Text · `src/pages/rezepte/[slug].astro:373` <a id="t-all-rezeptseite-pdf-bereich-text"></a>

- **Aktuell:** Stückliste und Ablauf auf einer Seite, zum Ausdrucken oder Aufhängen in der Küche.
<!-- vorschlag -->
- **Vorschlag 1:** Stückliste und Arbeitsplan auf einer Seite, zum Ausdrucken oder Aufhängen in der Küche.
- **Vorschlag 2:** Stückliste und Arbeitsplan auf einem Blatt. Zum Ausdrucken und Aufhängen in der Küche.
- **Hinweise:** Textvorschlag, Grund (uneinheitlich): Der Ablauf heißt auf der Seite und im PDF sonst „Arbeitsplan“.
- **Deine Fassung:**

**`ALL.rezeptseite.pdf-bereich.knopf`** · technisches Label · Rezeptseite · PDF-Bereich · Knopf · `src/pages/rezepte/[slug].astro:383` <a id="t-all-rezeptseite-pdf-bereich-knopf"></a>

- **Aktuell:** PDF laden
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

### Rezeptseite mobil

**`ALL.rezeptseite-mobil.stueckliste-leiste`** · technisches Label · Rezeptseite mobil · Stückliste-Leiste · `src/components/PartsSheet.astro:3` <a id="t-all-rezeptseite-mobil-stueckliste-leiste"></a>

- **Aktuell:** Stückliste
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`ALL.rezeptseite-mobil.stueckliste-leiste.zaehler`** · technisches Label · Rezeptseite mobil · Stückliste-Leiste · Zähler · `src/lib/scaling.ts:44` <a id="t-all-rezeptseite-mobil-stueckliste-leiste-zaehler"></a>

- **Aktuell:** ‹n› zutaten / 1 zutat
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`ALL.rezeptseite-mobil.stueckliste-leiste.faktor-vor-dem-zaehler-nur`** · technisches Label · Rezeptseite mobil · Stückliste-Leiste · Faktor vor dem Zähler (nur bei anderem Faktor) · `src/lib/recipeControls.ts` <a id="t-all-rezeptseite-mobil-stueckliste-leiste-faktor-vor-dem-zaehler-nur"></a>

- **Aktuell:** ‹Faktor› · (z. B. 2× · )
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`ALL.rezeptseite-mobil.stueckliste-leiste.pfeil`** · technisches Label · Rezeptseite mobil · Stückliste-Leiste · Pfeil · `src/components/PartsSheet.astro` <a id="t-all-rezeptseite-mobil-stueckliste-leiste-pfeil"></a>

- **Aktuell:** ↑
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`ALL.rezeptseite-mobil.offene-stueckliste.kopf`** · Valentins Text · Rezeptseite mobil · offene Stückliste · Kopf · `src/components/PartsSheet.astro:3` <a id="t-all-rezeptseite-mobil-offene-stueckliste-kopf"></a>

- **Aktuell:** Stückliste / ‹Ertrag› · schließen ↓
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

### Zeichnungen und weitere Texte der Rezeptseiten (aus dem Build)

**`ALL.extra.noch-fragen`** · technisches Label · sichtbar · bei „Was ich gelernt habe“ · auf ST-00, BR-01, BR-02, BR-03, BR-04, BR-05, BR-06, BR-07 · `src/components/LessonsLink.astro:32` <a id="t-all-extra-noch-fragen"></a>

- **Aktuell:** Noch Fragen?
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`ALL.extra.hydration`** · technisches Label · sichtbar · bei „Schriftfeld“ · auf BR-01, BR-02, BR-03, BR-04, BR-05, BR-06, BR-07 · `src/lib/bakersFields.ts:78` <a id="t-all-extra-hydration"></a>

- **Aktuell:** hydration
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`ALL.extra.st-00-so-fuettere-ich-den`** · technisches Label · vorgelesen · bei „Stückliste“ · auf BR-01, BR-02, BR-03, BR-04, BR-05, BR-06, BR-07 · `src/content/faq/general.md:90` <a id="t-all-extra-st-00-so-fuettere-ich-den"></a>

- **Aktuell:** ST-00, so füttere ich den Starter
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`ALL.extra.st-00`** · technisches Label · sichtbar · bei „Stückliste und Schriftfeld“ · auf BR-01, BR-02, BR-03, BR-04, BR-05, BR-06, BR-07 · `src/components/PartsList.astro:93` <a id="t-all-extra-st-00"></a>

- **Aktuell:** ST-00
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`ALL.extra.dehnen`** · technisches Label · sichtbar · bei „Arbeitsplan“ · auf BR-01, BR-03, BR-04, BR-05, BR-06, BR-07 · `src/lib/stepDrawings.ts:251` <a id="t-all-extra-dehnen"></a>

- **Aktuell:** Dehnen
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`ALL.extra.rand-greifen`** · technisches Label · sichtbar · bei „Arbeitsplan“ · auf BR-01, BR-02, BR-03, BR-04, BR-05, BR-06, BR-07 · `src/components/step-graphics/01-dehnen-falten.astro:47` <a id="t-all-extra-rand-greifen"></a>

- **Aktuell:** rand greifen
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`ALL.extra.hochziehen`** · technisches Label · sichtbar · bei „Arbeitsplan“ · auf BR-01, BR-02, BR-03, BR-04, BR-05, BR-06, BR-07 · `src/components/step-graphics/01-dehnen-falten.astro:52` <a id="t-all-extra-hochziehen"></a>

- **Aktuell:** hochziehen
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`ALL.extra.ueber-den-teig-legen`** · technisches Label · sichtbar · bei „Arbeitsplan“ · auf BR-01, BR-02, BR-03, BR-04, BR-05, BR-06, BR-07 · `src/components/step-graphics/01-dehnen-falten.astro:58` <a id="t-all-extra-ueber-den-teig-legen"></a>

- **Aktuell:** über den teig legen
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`ALL.extra.dehnen-in-drei-bildern-die-schuessel`** · technisches Label · vorgelesen · bei „Arbeitsplan“ · auf BR-01, BR-02, BR-03, BR-04, BR-05, BR-06, BR-07 · `src/components/step-graphics/01-dehnen-falten.astro:137` <a id="t-all-extra-dehnen-in-drei-bildern-die-schuessel"></a>

- **Aktuell:** Dehnen in drei Bildern, die Schüssel im Schnitt: Den Teig am Rand greifen, hochziehen und über den restlichen Teig legen. Danach die Schüssel um ein Viertel drehen.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`ALL.extra.falten-coil-folds`** · Entwurf: Im Code als Entwurf oder offen markiert. · sichtbar · bei „Arbeitsplan“ · auf BR-01, BR-02, BR-03, BR-04, BR-06, BR-07 · `src/lib/stepDrawings.ts:489` <a id="t-all-extra-falten-coil-folds"></a>

- **Aktuell:** Falten (Coil Folds)
<!-- vorschlag -->
- **Hinweise:** Notiz im Code (englisch):  Label and number of frames of every kind, in the order of the work at one step. The labels of 01 to 09 are the titles Valentin gave the drawings (/test/grafiken); 03 and 03b stand here with his short titles "Einrollen" and "Spannen" (2026-12-20), the check page keeps the long names of the drawings. TODO(valentin): the labels of the small drawings (before: the mono line under each) and "Kneten" are drafts. 
- **Deine Fassung:**

**`ALL.extra.unter-die-mitte`** · technisches Label · sichtbar · bei „Arbeitsplan“ · auf BR-01, BR-02, BR-03, BR-04, BR-06, BR-07 · `src/components/step-graphics/02-coil-fold.astro:66` <a id="t-all-extra-unter-die-mitte"></a>

- **Aktuell:** unter die mitte
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`ALL.extra.anheben`** · technisches Label · sichtbar · bei „Arbeitsplan“ · auf BR-01, BR-02, BR-03, BR-04, BR-06, BR-07 · `src/components/step-graphics/02-coil-fold.astro:71` <a id="t-all-extra-anheben"></a>

- **Aktuell:** anheben
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`ALL.extra.ablegen`** · technisches Label · sichtbar · bei „Arbeitsplan“ · auf BR-01, BR-02, BR-03, BR-04, BR-06, BR-07 · `src/components/step-graphics/02-coil-fold.astro:102` <a id="t-all-extra-ablegen"></a>

- **Aktuell:** ablegen
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`ALL.extra.eingerollt`** · technisches Label · sichtbar · bei „Arbeitsplan“ · auf BR-01, BR-02, BR-03, BR-04, BR-06, BR-07 · `src/components/step-graphics/02-coil-fold.astro:134` <a id="t-all-extra-eingerollt"></a>

- **Aktuell:** eingerollt
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`ALL.extra.falten-coil-folds-in-vier-bildern`** · technisches Label · vorgelesen · bei „Arbeitsplan“ · auf BR-01, BR-02, BR-03, BR-04, BR-06, BR-07 · `src/components/step-graphics/02-coil-fold.astro:224` <a id="t-all-extra-falten-coil-folds-in-vier-bildern"></a>

- **Aktuell:** Falten (Coil Folds) in vier Bildern, das Gefäß von der Seite: Mit beiden Händen mittig unter den Teig greifen, anheben, bis sich die Enden lösen, und so ablegen, dass sich ein Ende unter den Teig rollt. Am Ende liegt der Teig eingerollt im Gefäß.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`ALL.extra.bis-50-volumen`** · Entwurf: Im Code als Entwurf oder offen markiert. · sichtbar · bei „Arbeitsplan“ · auf BR-01, BR-05 · `src/content/recipes/br-01-weizenbrot.md:71` <a id="t-all-extra-bis-50-volumen"></a>

- **Aktuell:** bis +50 % volumen
<!-- vorschlag -->
- **Hinweise:** Notiz im Code (englisch): 2026-12-20 (order point 3): the fold sentence is a margin note now (Valentin's words). TODO(valentin): draft, the Vernähen sentence ("Dann den Teig im Wechsel von links und von rechts über die Naht ziehen.", Valentin 2026-12-20, also at the round basket) and its pdf word in the shaping step. / Grundablauf Laib from incoming/rezepte-sauerteig.md; preheat stays 50 min (round 4 rule), pdf lines: TODO(valentin): prüfen
- **Deine Fassung:**

**`ALL.extra.bilder-zu-schritt-nr`** · technisches Label · vorgelesen · bei „Arbeitsplan“ · auf BR-01, BR-02, BR-03, BR-04, BR-05, BR-06, BR-07 · `src/components/StepCarousel.astro:94` <a id="t-all-extra-bilder-zu-schritt-nr"></a>

- **Aktuell:** Bilder zu Schritt ‹Nr›
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`ALL.extra.vorheriges-bild`** · Entwurf: Im Code als Entwurf oder offen markiert. · vorgelesen · bei „Arbeitsplan“ · auf BR-01, BR-02, BR-03, BR-04, BR-05, BR-06, BR-07 · `src/components/StepCarousel.astro:103` <a id="t-all-extra-vorheriges-bild"></a>

- **Aktuell:** Vorheriges Bild
<!-- vorschlag -->
- **Hinweise:** Notiz im Code (englisch): TODO(valentin): the names of the arrows and the position for screen readers are drafts.
- **Deine Fassung:**

**`ALL.extra.naechstes-bild`** · Entwurf: Im Code als Entwurf oder offen markiert. · vorgelesen · bei „Arbeitsplan“ · auf BR-01, BR-02, BR-03, BR-04, BR-05, BR-06, BR-07 · `src/components/StepCarousel.astro:103` <a id="t-all-extra-naechstes-bild"></a>

- **Aktuell:** Nächstes Bild
<!-- vorschlag -->
- **Hinweise:** Notiz im Code (englisch): TODO(valentin): the names of the arrows and the position for screen readers are drafts.
- **Deine Fassung:**

**`ALL.extra.einrollen`** · Entwurf: Im Code als Entwurf oder offen markiert. · sichtbar · bei „Arbeitsplan“ · auf BR-01, BR-02, BR-03, BR-04 · `src/lib/stepDrawings.ts:491` <a id="t-all-extra-einrollen"></a>

- **Aktuell:** Einrollen
<!-- vorschlag -->
- **Hinweise:** Notiz im Code (englisch):  Label and number of frames of every kind, in the order of the work at one step. The labels of 01 to 09 are the titles Valentin gave the drawings (/test/grafiken); 03 and 03b stand here with his short titles "Einrollen" and "Spannen" (2026-12-20), the check page keeps the long names of the drawings. TODO(valentin): the labels of the small drawings (before: the mono line under each) and "Kneten" are drafts. 
- **Deine Fassung:**

**`ALL.extra.in-die-laenge-ziehen`** · Entwurf: Im Code als Entwurf oder offen markiert. · sichtbar · bei „Arbeitsplan“ · auf BR-01, BR-02, BR-03, BR-04 · `src/components/step-graphics/03-einrollen.astro:282` <a id="t-all-extra-in-die-laenge-ziehen"></a>

- **Aktuell:** in die länge ziehen
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`ALL.extra.links-zur-mitte`** · Entwurf: Im Code als Entwurf oder offen markiert. · sichtbar · bei „Arbeitsplan“ · auf BR-01, BR-02, BR-03, BR-04 · `src/components/step-graphics/03-einrollen.astro:283` <a id="t-all-extra-links-zur-mitte"></a>

- **Aktuell:** links zur mitte
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`ALL.extra.rechts-darueber`** · Entwurf: Im Code als Entwurf oder offen markiert. · sichtbar · bei „Arbeitsplan“ · auf BR-01, BR-02, BR-03, BR-04 · `src/components/step-graphics/03-einrollen.astro:284` <a id="t-all-extra-rechts-darueber"></a>

- **Aktuell:** rechts darüber
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`ALL.extra.aufrollen`** · Entwurf: Im Code als Entwurf oder offen markiert. · sichtbar · bei „Arbeitsplan“ · auf BR-01, BR-02, BR-03, BR-04 · `src/components/step-graphics/03-einrollen.astro:285` <a id="t-all-extra-aufrollen"></a>

- **Aktuell:** aufrollen
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`ALL.extra.aufgerollt`** · Entwurf: Im Code als Entwurf oder offen markiert. · sichtbar · bei „Arbeitsplan“ · auf BR-01, BR-02, BR-03, BR-04 · `src/components/step-graphics/03-einrollen.astro:286` <a id="t-all-extra-aufgerollt"></a>

- **Aktuell:** aufgerollt
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`ALL.extra.einrollen-in-fuenf-bildern-von-oben`** · Entwurf: Im Code als Entwurf oder offen markiert. · vorgelesen · bei „Arbeitsplan“ · auf BR-01, BR-02, BR-03, BR-04 · `src/components/step-graphics/03-einrollen.astro:290` <a id="t-all-extra-einrollen-in-fuenf-bildern-von-oben"></a>

- **Aktuell:** Einrollen in fünf Bildern, von oben gesehen. 1: Die Teigkugel etwas in die Länge ziehen, bis sie eine rechteckige Form hat. 2: Die linke Seite des Teigs zur Mitte schlagen. 3: Die rechte Seite darüberschlagen. 4: Den Teig vom nahen Ende her aufrollen. 5: Der Teig ist aufgerollt, die Naht liegt am hinteren Rand.
<!-- vorschlag -->
- **Hinweise:** Notiz im Code (englisch): TODO(valentin): draft of the text alternative.
- **Deine Fassung:**

**`ALL.extra.spannen`** · Entwurf: Im Code als Entwurf oder offen markiert. · sichtbar · bei „Arbeitsplan“ · auf BR-01, BR-02, BR-03, BR-04 · `src/lib/stepDrawings.ts:492` <a id="t-all-extra-spannen"></a>

- **Aktuell:** Spannen
<!-- vorschlag -->
- **Hinweise:** Notiz im Code (englisch):  Label and number of frames of every kind, in the order of the work at one step. The labels of 01 to 09 are the titles Valentin gave the drawings (/test/grafiken); 03 and 03b stand here with his short titles "Einrollen" and "Spannen" (2026-12-20), the check page keeps the long names of the drawings. TODO(valentin): the labels of the small drawings (before: the mono line under each) and "Kneten" are drafts. 
- **Deine Fassung:**

**`ALL.extra.teig-mit-beiden-haenden-umfassen`** · Entwurf: Im Code als Entwurf oder offen markiert. · sichtbar · bei „Arbeitsplan“ · auf BR-01, BR-02, BR-03, BR-04 · `src/components/step-graphics/08-rolle-spannen.astro:217` <a id="t-all-extra-teig-mit-beiden-haenden-umfassen"></a>

- **Aktuell:** teig mit beiden händen umfassen
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`ALL.extra.ueber-die-flaeche-zu-sich-ziehen`** · Entwurf: Im Code als Entwurf oder offen markiert. · sichtbar · bei „Arbeitsplan“ · auf BR-01, BR-02, BR-03, BR-04 · `src/components/step-graphics/08-rolle-spannen.astro:218` <a id="t-all-extra-ueber-die-flaeche-zu-sich-ziehen"></a>

- **Aktuell:** über die fläche zu sich ziehen
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`ALL.extra.unten-fassen-nach-innen-ziehen`** · Entwurf: Im Code als Entwurf oder offen markiert. · sichtbar · bei „Arbeitsplan“ · auf BR-01, BR-02, BR-03, BR-04 · `src/components/step-graphics/08-rolle-spannen.astro:221` <a id="t-all-extra-unten-fassen-nach-innen-ziehen"></a>

- **Aktuell:** unten fassen, nach innen ziehen
<!-- vorschlag -->
- **Hinweise:** Notiz im Code (englisch): Valentin, 2026-12-20: the old wording was unclear; shortened to two lines like the other captions (the text alternative keeps the long form). Still a draft.
- **Deine Fassung:**

**`ALL.extra.etwas-drehen-wiederholen`** · Entwurf: Im Code als Entwurf oder offen markiert. · sichtbar · bei „Arbeitsplan“ · auf BR-01, BR-02, BR-03, BR-04 · `src/components/step-graphics/08-rolle-spannen.astro:222` <a id="t-all-extra-etwas-drehen-wiederholen"></a>

- **Aktuell:** etwas drehen, wiederholen
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`ALL.extra.runde-kugel-mit-spannung`** · Entwurf: Im Code als Entwurf oder offen markiert. · sichtbar · bei „Arbeitsplan“ · auf BR-01, BR-02, BR-03, BR-04 · `src/components/step-graphics/08-rolle-spannen.astro:223` <a id="t-all-extra-runde-kugel-mit-spannung"></a>

- **Aktuell:** runde kugel mit spannung
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`ALL.extra.den-teig-auf-der-arbeitsflaeche-spannen`** · Entwurf: Im Code als Entwurf oder offen markiert. · vorgelesen · bei „Arbeitsplan“ · auf BR-01, BR-02, BR-03, BR-04 · `src/components/step-graphics/08-rolle-spannen.astro:227` <a id="t-all-extra-den-teig-auf-der-arbeitsflaeche-spannen"></a>

- **Aktuell:** Den Teig auf der Arbeitsfläche spannen, in fünf Bildern, von oben gesehen. 1: Die aufgerollte Rolle liegt auf der Arbeitsfläche, beide Hände umfassen sie unten an der Fläche. 2: Den Teig über die Arbeitsfläche zum Körper ziehen. 3: Den Teig unten fassen und nach innen ziehen, so formt sich die Kugel und die Oberfläche spannt sich. 4: Den Teig etwas drehen und den Zug wiederholen. 5: Am Ende ist der Teig eine runde Kugel mit Spannung.
<!-- vorschlag -->
- **Hinweise:** Notiz im Code (englisch): TODO(valentin): draft of the text alternative.
- **Deine Fassung:**

**`ALL.extra.vernaehen`** · Entwurf: Im Code als Entwurf oder offen markiert. · sichtbar · bei „Arbeitsplan“ · auf BR-01, BR-02, BR-03, BR-04 · `src/lib/stepDrawings.ts:493` <a id="t-all-extra-vernaehen"></a>

- **Aktuell:** Vernähen
<!-- vorschlag -->
- **Hinweise:** Notiz im Code (englisch):  Label and number of frames of every kind, in the order of the work at one step. The labels of 01 to 09 are the titles Valentin gave the drawings (/test/grafiken); 03 and 03b stand here with his short titles "Einrollen" and "Spannen" (2026-12-20), the check page keeps the long names of the drawings. TODO(valentin): the labels of the small drawings (before: the mono line under each) and "Kneten" are drafts. 
- **Deine Fassung:**

**`ALL.extra.von-links`** · technisches Label · sichtbar · bei „Arbeitsplan“ · auf BR-01, BR-02, BR-03, BR-04 · `src/components/step-graphics/04-vernaehen.astro:154` <a id="t-all-extra-von-links"></a>

- **Aktuell:** von links
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`ALL.extra.von-rechts`** · technisches Label · sichtbar · bei „Arbeitsplan“ · auf BR-01, BR-02, BR-03, BR-04 · `src/components/step-graphics/04-vernaehen.astro:155` <a id="t-all-extra-von-rechts"></a>

- **Aktuell:** von rechts
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`ALL.extra.im-wechsel-bis-vorn`** · technisches Label · sichtbar · bei „Arbeitsplan“ · auf BR-01, BR-02, BR-03, BR-04 · `src/components/step-graphics/04-vernaehen.astro:156` <a id="t-all-extra-im-wechsel-bis-vorn"></a>

- **Aktuell:** im wechsel bis vorn
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`ALL.extra.vernaehen-in-drei-bildern-der-laib`** · Entwurf: Im Code als Entwurf oder offen markiert. · vorgelesen · bei „Arbeitsplan“ · auf BR-01, BR-02, BR-03, BR-04 · `src/components/step-graphics/04-vernaehen.astro:160` <a id="t-all-extra-vernaehen-in-drei-bildern-der-laib"></a>

- **Aktuell:** Vernähen in drei Bildern, der Laib im Gärkorb von oben, Naht oben. 1: Am hinteren Ende eine kleine Teiglasche vom linken Rand über die Naht ziehen. 2: Die nächste Lasche vom rechten Rand darüberlegen. 3: Im Wechsel weiter bis zum vorderen Ende, die Laschen überlappen sich im Zickzack.
<!-- vorschlag -->
- **Hinweise:** Notiz im Code (englisch): TODO(valentin): draft of the text alternative.
- **Deine Fassung:**

**`ALL.extra.naht-oben`** · Entwurf: Im Code als Entwurf oder offen markiert. · Wort in der Zeichnung · bei „Arbeitsplan“ · auf BR-01, BR-02, BR-03, BR-04 · `src/components/step-graphics/05-gaerkorb-topf.astro:67` <a id="t-all-extra-naht-oben"></a>

- **Aktuell:** naht oben
<!-- vorschlag -->
- **Hinweise:** Notiz im Code (englisch): TODO(valentin): the words inside the drawing are drafts.
- **Deine Fassung:**

**`ALL.extra.vom-gaerkorb-in-den-topf`** · Entwurf: Im Code als Entwurf oder offen markiert. · sichtbar · bei „Arbeitsplan“ · auf BR-01, BR-02, BR-03, BR-04 · `src/lib/stepDrawings.ts:497` <a id="t-all-extra-vom-gaerkorb-in-den-topf"></a>

- **Aktuell:** Vom Gärkorb in den Topf
<!-- vorschlag -->
- **Hinweise:** Notiz im Code (englisch):  Label and number of frames of every kind, in the order of the work at one step. The labels of 01 to 09 are the titles Valentin gave the drawings (/test/grafiken); 03 and 03b stand here with his short titles "Einrollen" and "Spannen" (2026-12-20), the check page keeps the long names of the drawings. TODO(valentin): the labels of the small drawings (before: the mono line under each) and "Kneten" are drafts. 
- **Deine Fassung:**

**`ALL.extra.laib-im-gaerkorb`** · Entwurf: Im Code als Entwurf oder offen markiert. · sichtbar · bei „Arbeitsplan“ · auf BR-01, BR-02, BR-03, BR-04 · `src/components/step-graphics/05-gaerkorb-topf.astro:70` <a id="t-all-extra-laib-im-gaerkorb"></a>

- **Aktuell:** laib im gärkorb
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`ALL.extra.heiss`** · Entwurf: Im Code als Entwurf oder offen markiert. · Wort in der Zeichnung · bei „Arbeitsplan“ · auf BR-01, BR-02, BR-03, BR-04 · `src/components/step-graphics/05-gaerkorb-topf.astro:67` <a id="t-all-extra-heiss"></a>

- **Aktuell:** heiß
<!-- vorschlag -->
- **Hinweise:** Notiz im Code (englisch): TODO(valentin): the words inside the drawing are drafts.
- **Deine Fassung:**

**`ALL.extra.ueber-dem-topf-umdrehen`** · Entwurf: Im Code als Entwurf oder offen markiert. · sichtbar · bei „Arbeitsplan“ · auf BR-01, BR-02, BR-03, BR-04 · `src/components/step-graphics/05-gaerkorb-topf.astro:71` <a id="t-all-extra-ueber-dem-topf-umdrehen"></a>

- **Aktuell:** über dem topf umdrehen
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`ALL.extra.einschneiden`** · Entwurf: Im Code als Entwurf oder offen markiert. · sichtbar · bei „Arbeitsplan“ · auf BR-01, BR-02, BR-03, BR-04 · `src/components/step-graphics/05-gaerkorb-topf.astro:72` <a id="t-all-extra-einschneiden"></a>

- **Aktuell:** einschneiden
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`ALL.extra.1-cm-tief-schraeg`** · technisches Label · sichtbar · bei „Arbeitsplan“ · auf BR-01, BR-02, BR-03, BR-04 · Quelle nicht gefunden <a id="t-all-extra-1-cm-tief-schraeg"></a>

- **Aktuell:** 1 cm tief, schräg
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`ALL.extra.deckel-drauf`** · Entwurf: Im Code als Entwurf oder offen markiert. · sichtbar · bei „Arbeitsplan“ · auf BR-01, BR-02, BR-03, BR-04 · `src/components/step-graphics/05-gaerkorb-topf.astro:73` <a id="t-all-extra-deckel-drauf"></a>

- **Aktuell:** deckel drauf
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`ALL.extra.fuenf-bilder-der-laib-liegt-mit`** · Entwurf: Im Code als Entwurf oder offen markiert. · vorgelesen · bei „Arbeitsplan“ · auf BR-01, BR-02, BR-03, BR-04 · `src/components/step-graphics/03-einrollen.astro:290` <a id="t-all-extra-fuenf-bilder-der-laib-liegt-mit"></a>

- **Aktuell:** Fünf Bilder: Der Laib liegt mit der Naht nach oben im Gärkorb. Der Korb wird über dem heißen Topf umgedreht, der Laib fällt heraus. Der Laib liegt mit der Naht nach unten im Topf und wird schräg eingeschnitten. Der Schnitt sitzt links neben der Mitte und geht 1 cm tief. Der Deckel kommt drauf.
<!-- vorschlag -->
- **Hinweise:** Notiz im Code (englisch): TODO(valentin): draft of the text alternative.
- **Deine Fassung:**

**`ALL.extra.250-c`** · technisches Label · sichtbar · bei „Arbeitsplan“ · auf BR-01, BR-02, BR-03, BR-04 · Quelle nicht gefunden <a id="t-all-extra-250-c"></a>

- **Aktuell:** 250 °C
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`ALL.extra.backen`** · Entwurf: Im Code als Entwurf oder offen markiert. · sichtbar · bei „Arbeitsplan“ · auf BR-01, BR-02, BR-03, BR-04, BR-05, BR-06, BR-07 · `src/lib/stepDrawings.ts:500` <a id="t-all-extra-backen"></a>

- **Aktuell:** Backen
<!-- vorschlag -->
- **Hinweise:** Notiz im Code (englisch):  Label and number of frames of every kind, in the order of the work at one step. The labels of 01 to 09 are the titles Valentin gave the drawings (/test/grafiken); 03 and 03b stand here with his short titles "Einrollen" and "Spannen" (2026-12-20), the check page keeps the long names of the drawings. TODO(valentin): the labels of the small drawings (before: the mono line under each) and "Kneten" are drafts. 
- **Deine Fassung:**

**`ALL.extra.20-min-mit-deckel`** · technisches Label · sichtbar · bei „Arbeitsplan“ · auf BR-01, BR-02, BR-04 · Quelle nicht gefunden <a id="t-all-extra-20-min-mit-deckel"></a>

- **Aktuell:** 20 min, mit deckel
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`ALL.extra.220-c`** · technisches Label · sichtbar · bei „Arbeitsplan“ · auf BR-01, BR-02, BR-03, BR-04, BR-06 · Quelle nicht gefunden <a id="t-all-extra-220-c"></a>

- **Aktuell:** 220 °C
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`ALL.extra.zwei-toepfe-im-schnitt-links-mit`** · Entwurf: Im Code als Entwurf oder offen markiert. · vorgelesen · bei „Arbeitsplan“ · auf BR-01, BR-02, BR-03, BR-04 · `src/components/step-graphics/06-backen.astro:132` <a id="t-all-extra-zwei-toepfe-im-schnitt-links-mit"></a>

- **Aktuell:** Zwei Töpfe im Schnitt. Links mit Deckel: der eingeschnittene Laib. Rechts ohne Deckel: der Laib ist höher, der Schnitt ist aufgegangen.
<!-- vorschlag -->
- **Hinweise:** Notiz im Code (englisch): TODO(valentin): text alternatives of the drawing, drafts.
- **Deine Fassung:**

**`ALL.extra.vollkorn`** · technisches Label · sichtbar · bei „Schriftfeld“ · auf BR-02, BR-03, BR-04, BR-05 · `src/components/flour-finder/FlourBag.astro:81` <a id="t-all-extra-vollkorn"></a>

- **Aktuell:** vollkorn
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`ALL.extra.davon-dinkel`** · technisches Label · sichtbar · bei „Schriftfeld“ · auf BR-02, BR-05 · `src/lib/bakersFields.ts:130` <a id="t-all-extra-davon-dinkel"></a>

- **Aktuell:** davon dinkel
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`ALL.extra.bis-30-40-volumen`** · Entwurf: Im Code als Entwurf oder offen markiert. · sichtbar · bei „Arbeitsplan“ · auf BR-02, BR-04 · `src/content/recipes/br-01-weizenbrot.md:71` <a id="t-all-extra-bis-30-40-volumen"></a>

- **Aktuell:** bis +30–40 % volumen
<!-- vorschlag -->
- **Hinweise:** Notiz im Code (englisch): 2026-12-20 (order point 3): the fold sentence is a margin note now (Valentin's words). TODO(valentin): draft, the Vernähen sentence ("Dann den Teig im Wechsel von links und von rechts über die Naht ziehen.", Valentin 2026-12-20, also at the round basket) and its pdf word in the shaping step. / Grundablauf Laib from incoming/rezepte-sauerteig.md; preheat stays 50 min (round 4 rule), pdf lines: TODO(valentin): prüfen
- **Deine Fassung:**

**`ALL.extra.25-30-min-ohne-deckel`** · technisches Label · sichtbar · bei „Arbeitsplan“ · auf BR-02, BR-03, BR-04 · Quelle nicht gefunden <a id="t-all-extra-25-30-min-ohne-deckel"></a>

- **Aktuell:** 25–30 min, ohne deckel
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

## Startseite

165 Texte: 32 Valentins Text, 99 Entwurf, 34 technisches Label.

Notizen im Code, die für viele Entwürfe dieser Seite gelten (englisch, wörtlich):

- TODO(valentin): the section "Gärkorb" in this answer is a draft ("Entwurf: "); FQ1 changed "weiter oben" to "weiter unten" (the basket question now stands below).
- TODO(valentin): question, answer and labels are a draft (Arbeitstitel), the measures are yours. Remove \`draft: true\` once you have approved the texts.

### Browser-Tab, Suchmaschinen und Link-Vorschau

**`START.browser-tab-und-link-vorschau.titel`** · technisches Label · Browser-Tab und Link-Vorschau · Titel · `src/pages/index.astro:7` <a id="t-start-browser-tab-und-link-vorschau-titel"></a>

- **Aktuell:** pH4
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`START.site.meta_descriptions.home`** · Valentins Text · Suchmaschinen und Link-Vorschau · Beschreibung · `src/content/site.ts:32` <a id="t-start-site-meta-descriptions-home"></a>

- **Aktuell:** Mein persönliches Sauerteig-Notizbuch. Wie ich backe, was ich gelernt habe und was dabei schiefgelaufen ist.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`START.site.site_notes.ogdefault.title`** · Entwurf: Aus dem freigegebenen Mockup übernommen, im Code aber noch „bitte bestätigen“. · Link-Vorschau-Bild · Titel · `src/content/site.ts:17` <a id="t-start-site-site-notes-ogdefault-title"></a>

- **Aktuell:** Sauerteig-Rezepte
<!-- vorschlag -->
- **Hinweise:** Notiz im Code (englisch): TODO(valentin): confirm wording Link preview card (og/default.jpg) for the home page and pages without own image. \*/ Round 12 ("·" list, 8): one meta part per line.
- **Deine Fassung:**

**`START.site.site_notes.ogdefault.meta`** · Entwurf: Aus dem freigegebenen Mockup übernommen, im Code aber noch „bitte bestätigen“. · Link-Vorschau-Bild · Zeile · `src/content/site.ts:17` <a id="t-start-site-site-notes-ogdefault-meta"></a>

- **Aktuell:** stückliste / arbeitsplan / zeitplan (je eine Zeile)
<!-- vorschlag -->
- **Hinweise:** Notiz im Code (englisch): TODO(valentin): confirm wording Link preview card (og/default.jpg) for the home page and pages without own image. \*/ Round 12 ("·" list, 8): one meta part per line.
- **Deine Fassung:**

**`START.link-vorschau-bild.wortmarke`** · technisches Label · Link-Vorschau-Bild · Wortmarke · `src/pages/og/[slug].astro:93` <a id="t-start-link-vorschau-bild-wortmarke"></a>

- **Aktuell:** pH4
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

### Wortmarke

**`START.wortmarke-oben`** · technisches Label · Wortmarke oben · `src/pages/index.astro:7` <a id="t-start-wortmarke-oben"></a>

- **Aktuell:** pH4
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`START.site.home_intro.wordmarknote`** · Valentins Text · Wortmarke · Randnotiz mit Pfeil · `src/content/site.ts:51` <a id="t-start-site-home-intro-wordmarknote"></a>

- **Aktuell:** pH4 steht für den pH-Wert von Sauerteig
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

### Einleitung

**`START.einleitung.bereich-vorgelesen`** · technisches Label · Einleitung · Bereich, vorgelesen · `src/components/HomeIntro.astro:19` <a id="t-start-einleitung-bereich-vorgelesen"></a>

- **Aktuell:** Einleitung
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`START.site.home_intro.lead`** · Valentins Text · Einleitung · Leitabsatz (groß) · `src/content/site.ts:45` <a id="t-start-site-home-intro-lead"></a>

- **Aktuell:** pH4 ist mein persönliches Notizbuch für Sauerteig-Rezepte. Hier zeige ich dir, wie ich meine Brote backe und was ich bisher in meiner Sauerteig-Journey gelernt habe, was bei mir schiefgelaufen ist und welches Equipment und Mehl ich selbst benutze.
<!-- vorschlag -->
- **Vorschlag 1:** pH4 ist mein persönliches Notizbuch für Sauerteig-Rezepte. Hier zeige ich dir, wie ich meine Brote backe, was ich bisher in meiner Sauerteig-Journey gelernt habe, was bei mir schiefgelaufen ist und welches Equipment und Mehl ich selbst benutze.
- **Vorschlag 2:** pH4 ist mein persönliches Notizbuch für Sauerteig-Rezepte. Hier zeige ich dir, wie ich meine Brote backe, was ich dabei gelernt habe und was bei mir schiefgelaufen ist.
- **Hinweise:** Textvorschlag, Grund (Grammatik): Die Aufzählung hat zweimal „und“. Der fast gleiche Absatz in „Über pH4“ löst sie mit Komma. Beide stehen auf der Startseite.
- **Deine Fassung:**

**`START.einleitung.laib-grafik-vorgelesen`** · technisches Label · Einleitung · Laib-Grafik, vorgelesen · `src/components/OvenSpringLoaf.astro:38` <a id="t-start-einleitung-laib-grafik-vorgelesen"></a>

- **Aktuell:** Gestippelte Grafik meines Laibs, der im Ofen aufgeht
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`START.site.site_notes.loafnote`** · Valentins Text · Einleitung · Randnotiz am Laib (zwei Zeilen) · `src/content/site.ts:10` <a id="t-start-site-site-notes-loafnote"></a>

- **Aktuell:** damit dein brot / genauso aufgeht
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`START.einleitung.masslinie-unter-dem-laib`** · technisches Label · Einleitung · Maßlinie unter dem Laib · `src/components/HomeIntro.astro:51` <a id="t-start-einleitung-masslinie-unter-dem-laib"></a>

- **Aktuell:** ca. 25 × 20 cm
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

### Starter

**`START.site.home_intro.starterlead`** · Valentins Text · Starter · Satz unter „Erst der Starter“ (aktiven kursiv) · `src/content/site.ts:48` <a id="t-start-site-home-intro-starterlead"></a>

- **Aktuell:** Da sich hier alles um Sauerteig dreht, brauchen wir zuerst einen aktiven Starter.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`START.starter.bereich-vorgelesen`** · technisches Label · Starter · Bereich, vorgelesen · `src/pages/index.astro:5` <a id="t-start-starter-bereich-vorgelesen"></a>

- **Aktuell:** Starter
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`START.starter.code`** · technisches Label · Starter · Code · `src/content/starter/st-00-starter.md:2` <a id="t-start-starter-code"></a>

- **Aktuell:** ST-00
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`START.starter.ueberschrift`** · Valentins Text · Starter · Überschrift · `src/pages/index.astro:5` <a id="t-start-starter-ueberschrift"></a>

- **Aktuell:** Erst der Starter
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`START.starter.glas-vorgelesen`** · technisches Label · Starter · Glas, vorgelesen · `src/components/StarterJar.astro:85` <a id="t-start-starter-glas-vorgelesen"></a>

- **Aktuell:** ASCII-Glas mit Starter, der aufgeht und wieder fällt.
<!-- vorschlag -->
- **Vorschlag 1:** Glas mit Starter, der aufgeht und wieder zusammenfällt.
- **Hinweise:** Textvorschlag, Grund (unklar): „ASCII“ ist ein Technikwort und wird hier vorgelesen.
- **Deine Fassung:**

**`START.starter.jarstages.01`** · Valentins Text · Starter · Glas-Stufe 1 (Zeit / Text) · `src/content/starter/st-00-starter.md:12` <a id="t-start-starter-jarstages-01"></a>

- **Aktuell:** 0 h / gefüttert
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`START.starter.jarstages.02`** · Valentins Text · Starter · Glas-Stufe 2 (Zeit / Text) · `src/content/starter/st-00-starter.md:14` <a id="t-start-starter-jarstages-02"></a>

- **Aktuell:** 3–6 h / verdoppelt, jetzt backen
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`START.starter.jarstages.03`** · Valentins Text · Starter · Glas-Stufe 3 (Zeit / Text) · `src/content/starter/st-00-starter.md:19` <a id="t-start-starter-jarstages-03"></a>

- **Aktuell:** danach / fällt wieder zusammen
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`START.starter.glas-skala`** · technisches Label · Starter · Glas, Skala · `src/components/StarterJar.astro:3` <a id="t-start-starter-glas-skala"></a>

- **Aktuell:** start / ×2
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`START.starter.knopf-der-einzige-auf-der`** · Valentins Text · Starter · Knopf (der einzige auf der Startseite) · `src/pages/index.astro:89` <a id="t-start-starter-knopf-der-einzige-auf-der"></a>

- **Aktuell:** So füttere ich ihn
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

### Mehl

**`START.site.flour_page.homeblock.heading`** · Entwurf: Von Claude geschrieben, noch nicht von dir freigegeben. · Mehl · Überschrift · `src/content/site.ts:143` <a id="t-start-site-flour-page-homeblock-heading"></a>

- **Aktuell:** Dann das Mehl
<!-- vorschlag -->
- **Hinweise:** Notiz im Code (englisch): TODO(valentin): draft, in the pattern of "Erst der Starter". /  The flour page /mehl/ (Valentin, 2026-12-21: "Die Seite soll eine flüssige Geschichte erzählen, vom Korn zum Brot"): intro, three numbered chapters, a handwritten transition between two chapters, and the flour block on the home page that leads there.  TODO(valentin): every text here is a draft by the build agent ("entwurf" on the page), except \`title\` (the menu item of the order) and \`homeBlock.link\` (the old sheet head "Alles zum Mehl"). The chapter headings are the words of the order. 
- **Deine Fassung:**

**`START.site.flour_page.homeblock.sentence`** · Entwurf: Von Claude geschrieben, noch nicht von dir freigegeben. · Mehl · Satz (mit Marke „entwurf“) · `src/content/site.ts:146` <a id="t-start-site-flour-page-homeblock-sentence"></a>

- **Aktuell:** Welche Mehle ich benutze, was ich daraus backe und welches Brot mit deinem Mehl geht.
<!-- vorschlag -->
- **Vorschlag 1:** Welche Mehle ich benutze, was ich daraus backe und was du mit deinem Mehl backen kannst.
- **Hinweise:** Livegang (docs/livegang.md): steht heute mit der Marke „entwurf“ auf der Seite. Vor dem Livegang freigeben oder ersetzen. · Notiz im Code (englisch): TODO(valentin): draft. /  The flour page /mehl/ (Valentin, 2026-12-21: "Die Seite soll eine flüssige Geschichte erzählen, vom Korn zum Brot"): intro, three numbered chapters, a handwritten transition between two chapters, and the flour block on the home page that leads there.  TODO(valentin): every text here is a draft by the build agent ("entwurf" on the page), except \`title\` (the menu item of the order) and \`homeBlock.link\` (the old sheet head "Alles zum Mehl"). The chapter headings are the words of the order. 
- **Deine Fassung:**

**`START.site.flour_page.homeblock.link`** · Valentins Text · Mehl · Knopf zur Mehl-Seite · `src/content/site.ts:99` <a id="t-start-site-flour-page-homeblock-link"></a>

- **Aktuell:** Alles zum Mehl
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`START.mehl.tueten-vorgelesen`** · Entwurf: Neutraler Satz, von Claude ohne Vorlage geschrieben. · Mehl · Tüten, vorgelesen · `src/components/HomeFlourBlock.astro:16` <a id="t-start-mehl-tueten-vorgelesen"></a>

- **Aktuell:** Mehle im Mehl-Finder
<!-- vorschlag -->
- **Hinweise:** Notiz im Code (englisch):  The flour block on the home page, between the starter and the recipes (Valentin, 2026-12-21: "links Überschrift, ein kurzer Satz und ein Link zur Mehl-Seite, rechts die Reihe der Mehltüten (wie im Mehl-Finder)"). It replaces the sheet "Alles zum Mehl", which is now the flour page /mehl/.  On its own sheet (HomeSheet), as the flour parts were. Left the heading in the size of "Rezepte", the sentence and the button to the page; right the five bags of the finder on their shelf line. Every bag is a link to the finder on the flour page with that flour chosen (\`?mehl=‹id›#finder\`, FlourFinder.astro). The phone: text first, then the bags in rows of three and two, as in the finder. No client JS.  TODO(valentin): heading and sentence are drafts (FLOUR\_PAGE.homeBlock), and
- **Deine Fassung:**

**`START.mehl.tueten-je-ein-link-zum`** · Valentins Text · Mehl · Tüten (je ein Link zum Mehl-Finder mit diesem Mehl) · `src/lib/flourMixes.ts` <a id="t-start-mehl-tueten-je-ein-link-zum"></a>

- **Aktuell:** Etiketten wie im Mehl-Finder (siehe Mehl)
<!-- vorschlag -->
- **Hinweise:** Erscheint nur in einem Sonderfall und steht heute auf keiner Seite.
- **Deine Fassung:**

### Rezepte

**`START.rezepte.ueberschrift`** · technisches Label · Rezepte · Überschrift · `src/pages/index.astro:97` <a id="t-start-rezepte-ueberschrift"></a>

- **Aktuell:** Rezepte
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`START.rezepte.zaehler`** · technisches Label · Rezepte · Zähler · `src/pages/index.astro` <a id="t-start-rezepte-zaehler"></a>

- **Aktuell:** 7 brote
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`START.br-01.code+title`** · Valentins Text · Rezepte · Zeile BR-01 (Code / Name) · `src/content/recipes/br-01-weizenbrot.md:2` <a id="t-start-br-01-code-title"></a>

- **Aktuell:** BR-01 / Weizenbrot
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`START.br-02.code+title`** · Valentins Text · Rezepte · Zeile BR-02 (Code / Name) · `src/content/recipes/br-02-vollkornbrot.md:2` <a id="t-start-br-02-code-title"></a>

- **Aktuell:** BR-02 / Vollkornbrot
<!-- vorschlag -->
- **Vorschlag 1:** BR-02 / Vollkorn-Mischbrot
- **Hinweise:** Bäcker-Prüfung (docs/baecker-pruefung.md), Fund 9 (missverständlich): Nach den Leitsätzen heißt ein Brot erst ab 90 % Vollkorn „Vollkornbrot“, hier 55 %. So lassen oder z. B. „Vollkorn-Mischbrot“.
- **Deine Fassung:**

**`START.br-03.code+title`** · Valentins Text · Rezepte · Zeile BR-03 (Code / Name) · `src/content/recipes/br-03-roggenmischbrot.md:2` <a id="t-start-br-03-code-title"></a>

- **Aktuell:** BR-03 / Roggenmischbrot
<!-- vorschlag -->
- **Vorschlag 1:** BR-03 / Weizenmischbrot
- **Vorschlag 2:** BR-03 / Mischbrot mit Roggen
- **Hinweise:** Bäcker-Prüfung (docs/baecker-pruefung.md), Fund 10 (falsch): „Roggenmischbrot“ heißt nach den Leitsätzen mehr als 50 % Roggen; dieses hat 20 %, ist also ein Weizenmischbrot. Vorschlag: „Weizenmischbrot“ oder „Mischbrot mit Roggen“.
- **Deine Fassung:**

**`START.br-04.code+title`** · Valentins Text · Rezepte · Zeile BR-04 (Code / Name) · `src/content/recipes/br-04-saatenbrot.md:2` <a id="t-start-br-04-code-title"></a>

- **Aktuell:** BR-04 / Saatenbrot
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`START.br-05.code+title`** · Valentins Text · Rezepte · Zeile BR-05 (Code / Name) · `src/content/recipes/br-05-sauerteig-toast.md:2` <a id="t-start-br-05-code-title"></a>

- **Aktuell:** BR-05 / Sauerteig-Toast
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`START.br-06.code+title`** · Valentins Text · Rezepte · Zeile BR-06 (Code / Name) · `src/content/recipes/br-06-focaccia.md:2` <a id="t-start-br-06-code-title"></a>

- **Aktuell:** BR-06 / Focaccia
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`START.br-07.code+title`** · Valentins Text · Rezepte · Zeile BR-07 (Code / Name) · `src/content/recipes/br-07-ciabatta.md:2` <a id="t-start-br-07-code-title"></a>

- **Aktuell:** BR-07 / Ciabatta
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

### Was ich gelernt habe

**`START.was-ich-gelernt-habe.ueberschrift`** · Valentins Text · Was ich gelernt habe · Überschrift · `src/components/HomeLessons.astro:3` <a id="t-start-was-ich-gelernt-habe-ueberschrift"></a>

- **Aktuell:** Was ich gelernt habe
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`START.faq.topic`** · Valentins Text · Was ich gelernt habe · Thema · Überschrift · `src/content/faq/general.md:11` <a id="t-start-faq-topic"></a>

- **Aktuell:** Erste Schritte
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`START.faq.topic.2`** · Valentins Text · Was ich gelernt habe · Thema · Überschrift · `src/content/faq/general.md:22` <a id="t-start-faq-topic-2"></a>

- **Aktuell:** Starter
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`START.faq.topic.3`** · Valentins Text · Was ich gelernt habe · Thema · Überschrift · `src/content/faq/general.md:123` <a id="t-start-faq-topic-3"></a>

- **Aktuell:** Teig & Gare
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`START.faq.topic.4`** · Valentins Text · Was ich gelernt habe · Thema · Überschrift · `src/content/faq/general.md:163` <a id="t-start-faq-topic-4"></a>

- **Aktuell:** Backen & Aufbewahren
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

### Was ich gelernt habe · Thema „Erste Schritte“

**`START.faq.entries.01.question`** · Entwurf: Deine Fragen und Antworten, wörtlich übernommen, aber noch nicht bestätigt (draft: true). · Was ich gelernt habe · Thema „Erste Schritte“ · Frage · `src/content/faq/general.md:19` <a id="t-start-faq-entries-01-question"></a>

- **Aktuell:** Ich will anfangen. Was sollte ich wissen?
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`START.faq.entries.01.answer`** · Entwurf: Deine Fragen und Antworten, wörtlich übernommen, aber noch nicht bestätigt (draft: true). · Was ich gelernt habe · Thema „Erste Schritte“ · Antwort Absatz 1 · `src/content/faq/general.md:20` <a id="t-start-faq-entries-01-answer"></a>

- **Aktuell:** Probier es einfach aus. Es ist wirklich gar nicht so schwer, und du hast schnell Erfolge. Bei mir hat tatsächlich schon das allererste Brot richtig gut geklappt. Die ganzen Feinheiten lernst du im Prozess, und du entwickelst langsam ein Verständnis dafür, worauf es wirklich ankommt.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`START.faq.entries.02.question`** · Entwurf: Deine Fragen und Antworten, wörtlich übernommen, aber noch nicht bestätigt (draft: true). · Was ich gelernt habe · Thema „Erste Schritte“ · Frage · `src/content/faq/general.md:27` <a id="t-start-faq-entries-02-question"></a>

- **Aktuell:** Wie oft backe ich, und passt das in den Alltag?
<!-- vorschlag -->
- **Hinweise:** Notiz im Code (englisch): TODO(valentin): draft (2026-12-22). The feeding sentence follows your rule ("Wenn man den Starter aus dem Kühlschrank nimmt, füttert man direkt. Wenn man dann am nächsten Tag backt, füttert man morgens ein paar Stunden vorher nochmal."). Was: "Abends den Starter rausstellen, morgens füttern und am Nachmittag einmal kurz den Teig machen." The "Entwurf: " marks the paragraph.
- **Deine Fassung:**

**`START.faq.entries.02.answer`** · Entwurf: Deine Fragen und Antworten, wörtlich übernommen, aber noch nicht bestätigt (draft: true). · Was ich gelernt habe · Thema „Erste Schritte“ · Antwort Absatz 1 · `src/content/faq/general.md:29` <a id="t-start-faq-entries-02-answer"></a>

- **Aktuell:** Ich backe in der Regel 1 bis 2 Mal die Woche, meistens direkt 2 Brote auf einmal. Das lässt sich eigentlich gut in den Alltag integrieren, gerade wenn man mal einen Nachmittag in der Woche von zu Hause aus lernen oder arbeiten kann.
<!-- vorschlag -->
- **Hinweise:** Notiz im Code (englisch): TODO(valentin): draft (2026-12-22). The feeding sentence follows your rule ("Wenn man den Starter aus dem Kühlschrank nimmt, füttert man direkt. Wenn man dann am nächsten Tag backt, füttert man morgens ein paar Stunden vorher nochmal."). Was: "Abends den Starter rausstellen, morgens füttern und am Nachmittag einmal kurz den Teig machen." The "Entwurf: " marks the paragraph.
- **Deine Fassung:**

**`START.faq.entries.02.answer.2`** · Entwurf: Im Text als „Entwurf:“ markiert; auf der Seite mit der Marke „entwurf“. · Was ich gelernt habe · Thema „Erste Schritte“ · Antwort Absatz 2 · `src/content/faq/general.md:31` <a id="t-start-faq-entries-02-answer-2"></a>

- **Aktuell:** Abends den Starter rausstellen und direkt füttern, morgens nochmal füttern und am Nachmittag einmal kurz den Teig machen. Dann lerne ich meistens weiter und gehe alle 30 Minuten kurz in die Küche, um den Teig zu falten.
<!-- vorschlag -->
- **Vorschlag 1:** Abends den Starter rausnehmen und füttern, morgens nochmal füttern und am Nachmittag einmal kurz den Teig machen. Dann lerne ich meistens weiter und gehe alle 30 Minuten kurz in die Küche, um den Teig zu falten.
- **Hinweise:** Bäcker-Prüfung (docs/baecker-pruefung.md), Fund 3 (erledigt): Valentin, 22.12.: Aus dem Kühlschrank direkt füttern, am Backtag morgens ein paar Stunden vorher nochmal. Die Antwort in den Fragen ist daran angeglichen, als Entwurf. Früher (missverständlich): Die Fütterung am Vorabend hat kein Verhältnis, und die Frage „Wie oft backe ich …“ sagt „abends rausstellen, morgens füttern“. · Livegang (docs/livegang.md): steht heute mit der Marke „entwurf“ auf der Seite. Vor dem Livegang freigeben oder ersetzen. · Notiz im Code (englisch): TODO(valentin): draft (2026-12-22). The feeding sentence follows your rule ("Wenn man den Starter aus dem Kühlschrank nimmt, füttert man direkt. Wenn man dann am nächsten Tag backt, füttert man morgens ein paar Stunden vorher nochmal."). Was: "Abends den Starter rausstellen, morgens füttern und am Nachmittag einmal kurz den Teig machen." The "Entwurf: " marks the paragraph.
- **Deine Fassung:**

**`START.faq.entries.02.answer.3`** · Entwurf: Deine Fragen und Antworten, wörtlich übernommen, aber noch nicht bestätigt (draft: true). · Was ich gelernt habe · Thema „Erste Schritte“ · Antwort Absatz 3 · `src/content/faq/general.md:33` <a id="t-start-faq-entries-02-answer-3"></a>

- **Aktuell:** Auf den ersten Blick wirkt das alles sehr aufwendig, aber die meiste Zeit wartest du einfach und lässt den Teig arbeiten.
<!-- vorschlag -->
- **Hinweise:** Notiz im Code (englisch): TODO(valentin): draft (2026-12-22). The feeding sentence follows your rule ("Wenn man den Starter aus dem Kühlschrank nimmt, füttert man direkt. Wenn man dann am nächsten Tag backt, füttert man morgens ein paar Stunden vorher nochmal."). Was: "Abends den Starter rausstellen, morgens füttern und am Nachmittag einmal kurz den Teig machen." The "Entwurf: " marks the paragraph.
- **Deine Fassung:**

**`START.faq.entries.03.question`** · Entwurf: Deine Fragen und Antworten, wörtlich übernommen, aber noch nicht bestätigt (draft: true). · Was ich gelernt habe · Thema „Erste Schritte“ · Frage · `src/content/faq/general.md:36` <a id="t-start-faq-entries-03-question"></a>

- **Aktuell:** Was ist dein Lieblingsbrot?
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`START.faq.entries.03.answer`** · Entwurf: Deine Fragen und Antworten, wörtlich übernommen, aber noch nicht bestätigt (draft: true). · Was ich gelernt habe · Thema „Erste Schritte“ · Antwort Absatz 1 · `src/content/faq/general.md:37` <a id="t-start-faq-entries-03-answer"></a>

- **Aktuell:** Momentan ist mein Lieblingsbrot das Saatenbrot. Aber ein klassisches, reines Weizenbrot ist auch immer richtig gut.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`START.faq.entries.04.question`** · Entwurf: Deine Fragen und Antworten, wörtlich übernommen, aber noch nicht bestätigt (draft: true). · Was ich gelernt habe · Thema „Erste Schritte“ · Frage · `src/content/faq/general.md:41` <a id="t-start-faq-entries-04-question"></a>

- **Aktuell:** Was brauche ich am Anfang?
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`START.faq.entries.04.answer`** · Entwurf: Deine Fragen und Antworten, wörtlich übernommen, aber noch nicht bestätigt (draft: true). · Was ich gelernt habe · Thema „Erste Schritte“ · Antwort Absatz 1 · `src/content/faq/general.md:43` <a id="t-start-faq-entries-04-answer"></a>

- **Aktuell:** Ich kann gar nicht genau sagen, was man am Anfang wirklich braucht. Als ich angefangen habe, habe ich direkt ein Sauerteig-Starter-Kit mit Gärkorb, Starterglas, Messer und Topf bekommen. Mehr braucht man definitiv nicht.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`START.faq.entries.04.answer.2`** · Entwurf: Deine Fragen und Antworten, wörtlich übernommen, aber noch nicht bestätigt (draft: true). · Was ich gelernt habe · Thema „Erste Schritte“ · Antwort Zwischenüberschrift 2 · `src/content/faq/general.md:45` <a id="t-start-faq-entries-04-answer-2"></a>

- **Aktuell:** Gläser
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`START.faq.entries.04.answer.3`** · Entwurf: Deine Fragen und Antworten, wörtlich übernommen, aber noch nicht bestätigt (draft: true). · Was ich gelernt habe · Thema „Erste Schritte“ · Antwort Absatz 3 · `src/content/faq/general.md:47` <a id="t-start-faq-entries-04-answer-3"></a>

- **Aktuell:** Was die Arbeit angenehmer macht, sind 2 bis 3 alte Gläser für den Starter, da tun es auch Joghurtgläser.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`START.faq.entries.04.answer.4`** · Entwurf: Deine Fragen und Antworten, wörtlich übernommen, aber noch nicht bestätigt (draft: true). · Was ich gelernt habe · Thema „Erste Schritte“ · Antwort Zwischenüberschrift 4 · `src/content/faq/general.md:43` <a id="t-start-faq-entries-04-answer-4"></a>

- **Aktuell:** Topf
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`START.faq.entries.04.answer.5`** · Entwurf: Deine Fragen und Antworten, wörtlich übernommen, aber noch nicht bestätigt (draft: true). · Was ich gelernt habe · Thema „Erste Schritte“ · Antwort Absatz 5 · `src/content/faq/general.md:51` <a id="t-start-faq-entries-04-answer-5"></a>

- **Aktuell:** Als Topf habe ich mir damals einfach einen Gusseisentopf von Ikea geholt. Der kostet unter 50 € und macht seinen Job wirklich gut. Ich habe ehrlich gesagt keinen Unterschied zu einem Topf von Le Creuset gemerkt, außer dass der deutlich cooler aussieht, haha.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`START.faq.entries.04.answer.6`** · Entwurf: Deine Fragen und Antworten, wörtlich übernommen, aber noch nicht bestätigt (draft: true). · Was ich gelernt habe · Thema „Erste Schritte“ · Antwort Zwischenüberschrift 6 · `src/content/faq/general.md:53` <a id="t-start-faq-entries-04-answer-6"></a>

- **Aktuell:** Rühren und Kneten
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`START.faq.entries.04.answer.7`** · Entwurf: Deine Fragen und Antworten, wörtlich übernommen, aber noch nicht bestätigt (draft: true). · Was ich gelernt habe · Thema „Erste Schritte“ · Antwort Absatz 7 · `src/content/faq/general.md:55` <a id="t-start-faq-entries-04-answer-7"></a>

- **Aktuell:** Den Danish Dough Whisk, also diesen Stab zum Umrühren, finde ich dagegen extrem unpraktisch und verwende ihn kaum. Ich rühre am Anfang lieber alles mit einem Löffel um und knete den Teig dann mit der Hand.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`START.faq.entries.04.answer.8`** · Entwurf: Deine Fragen und Antworten, wörtlich übernommen, aber noch nicht bestätigt (draft: true). · Was ich gelernt habe · Thema „Erste Schritte“ · Antwort Absatz 8 · `src/content/faq/general.md:57` <a id="t-start-faq-entries-04-answer-8"></a>

- **Aktuell:** Wenn du eine Küchenmaschine hast, ist das natürlich viel entspannter. Gerade beim Toast, den man eine Weile kneten sollte, erleichtert das den Ablauf enorm.
<!-- vorschlag -->
- **Vorschlag 1:** Wenn du eine Knetmaschine hast, ist das natürlich viel entspannter. Gerade beim Toast, den man eine Weile kneten sollte, erleichtert das den Ablauf enorm.
- **Hinweise:** Textvorschlag, Grund (uneinheitlich): Hier „Küchenmaschine“, in der nächsten Frage und im Equipment „Knetmaschine“.
- **Deine Fassung:**

**`START.faq.entries.04.answer.9`** · Entwurf: Deine Fragen und Antworten, wörtlich übernommen, aber noch nicht bestätigt (draft: true). · Was ich gelernt habe · Thema „Erste Schritte“ · Antwort Zwischenüberschrift 9 · `src/content/faq/general.md:43` <a id="t-start-faq-entries-04-answer-9"></a>

- **Aktuell:** Gärkorb
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`START.faq.entries.04.answer.10`** · Entwurf: Im Text als „Entwurf:“ markiert; auf der Seite mit der Marke „entwurf“. · Was ich gelernt habe · Thema „Erste Schritte“ · Antwort Absatz 10 · `src/content/faq/general.md:61` <a id="t-start-faq-entries-04-answer-10"></a>

- **Aktuell:** Einen Gärkorb würde ich mir von Anfang an besorgen, weil er für die Gare wirklich wichtig ist. Im Notfall geht am Anfang aber auch eine Schüssel. Was du dabei beachten solltest, steht weiter unten bei der Frage zum zu kleinen Gärkorb.
<!-- vorschlag -->
- **Vorschlag 1:** Einen Gärkorb würde ich mir von Anfang an besorgen, weil er für die Gare wirklich wichtig ist. Im Notfall geht am Anfang aber auch eine Schüssel. Was du dabei beachten solltest, steht weiter unten bei „Mein Gärkorb ist eigentlich zu klein.“
- **Vorschlag 2:** Einen Gärkorb würde ich mir von Anfang an besorgen, er ist für die Gare wirklich wichtig. Zur Not geht am Anfang auch eine Schüssel. Mehr dazu weiter unten bei „Mein Gärkorb ist eigentlich zu klein.“
- **Hinweise:** Livegang (docs/livegang.md): steht heute mit der Marke „entwurf“ auf der Seite. Vor dem Livegang freigeben oder ersetzen.
- **Deine Fassung:**

**`START.faq.entries.04.answer.11`** · Entwurf: Deine Fragen und Antworten, wörtlich übernommen, aber noch nicht bestätigt (draft: true). · Was ich gelernt habe · Thema „Erste Schritte“ · Antwort Zwischenüberschrift 11 · `src/content/faq/general.md:63` <a id="t-start-faq-entries-04-answer-11"></a>

- **Aktuell:** Für den Anfang
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`START.faq.entries.04.answer.12`** · Entwurf: Deine Fragen und Antworten, wörtlich übernommen, aber noch nicht bestätigt (draft: true). · Was ich gelernt habe · Thema „Erste Schritte“ · Antwort Absatz 12 · `src/content/faq/general.md:65` <a id="t-start-faq-entries-04-answer-12"></a>

- **Aktuell:** Zusammengefasst tun es für den Anfang ein Gärkorb und ein Glas für den Starter. Einen Gusseisentopf kannst du dir besorgen, wenn du merkst, dass dir das Backen Spaß macht. Vorher reicht auch eine Schale Wasser im Ofen, so wie beim Ciabatta.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`START.faq.entries.05.question`** · Entwurf: Deine Fragen und Antworten, wörtlich übernommen, aber noch nicht bestätigt (draft: true). · Was ich gelernt habe · Thema „Erste Schritte“ · Frage · `src/content/faq/general.md:76` <a id="t-start-faq-entries-05-question"></a>

- **Aktuell:** Welches Equipment benutze ich?
<!-- vorschlag -->
- **Hinweise:** Livegang (docs/livegang.md): steht heute mit der Marke „entwurf“ auf der Seite. Vor dem Livegang freigeben oder ersetzen.
- **Deine Fassung:**

**`START.faq.entries.05.answer`** · Entwurf: Deine Fragen und Antworten, wörtlich übernommen, aber noch nicht bestätigt (draft: true). · Was ich gelernt habe · Thema „Erste Schritte“ · Antwort Absatz 1 · `src/content/faq/general.md:77` <a id="t-start-faq-entries-05-answer"></a>

- **Aktuell:** Das sind die Sachen, mit denen ich backe. Die Knetmaschine hilft und macht es entspannter, vor allem beim Toast, den man länger kneten muss.
<!-- vorschlag -->
- **Vorschlag 1:** Das sind die Sachen, mit denen ich backe.
- **Hinweise:** Textvorschlag, Grund (Doppelung): Der zweite Satz sagt dasselbe wie der Absatz „Rühren und Kneten“ in der Frage davor.
- **Deine Fassung:**

**`START.faq.entries.05.equipment.01.name`** · Entwurf: Deine Fragen und Antworten, wörtlich übernommen, aber noch nicht bestätigt (draft: true). · Was ich gelernt habe · Thema „Erste Schritte“ · Equipment-Blatt · Teil 1 · Name · `src/content/faq/general.md:79` <a id="t-start-faq-entries-05-equipment-01-name"></a>

- **Aktuell:** Gärkorb rund
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`START.faq.entries.05.equipment.01.width`** · Entwurf: Deine Fragen und Antworten, wörtlich übernommen, aber noch nicht bestätigt (draft: true). · Was ich gelernt habe · Thema „Erste Schritte“ · Equipment-Blatt · Teil 1 · Maß (Breite) · `src/content/faq/general.md:79` <a id="t-start-faq-entries-05-equipment-01-width"></a>

- **Aktuell:** ø 22 cm
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`START.faq.entries.05.equipment.01.height`** · Entwurf: Deine Fragen und Antworten, wörtlich übernommen, aber noch nicht bestätigt (draft: true). · Was ich gelernt habe · Thema „Erste Schritte“ · Equipment-Blatt · Teil 1 · Maß (Höhe) · `src/content/faq/general.md:79` <a id="t-start-faq-entries-05-equipment-01-height"></a>

- **Aktuell:** 9,5 cm
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`START.faq.entries.05.equipment.02.name`** · Entwurf: Deine Fragen und Antworten, wörtlich übernommen, aber noch nicht bestätigt (draft: true). · Was ich gelernt habe · Thema „Erste Schritte“ · Equipment-Blatt · Teil 2 · Name · `src/content/faq/general.md:80` <a id="t-start-faq-entries-05-equipment-02-name"></a>

- **Aktuell:** Gärkorb oval
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`START.faq.entries.05.equipment.02.width`** · Entwurf: Deine Fragen und Antworten, wörtlich übernommen, aber noch nicht bestätigt (draft: true). · Was ich gelernt habe · Thema „Erste Schritte“ · Equipment-Blatt · Teil 2 · Maß (Breite) · `src/content/faq/general.md:80` <a id="t-start-faq-entries-05-equipment-02-width"></a>

- **Aktuell:** 25 cm
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`START.faq.entries.05.equipment.02.height`** · Entwurf: Deine Fragen und Antworten, wörtlich übernommen, aber noch nicht bestätigt (draft: true). · Was ich gelernt habe · Thema „Erste Schritte“ · Equipment-Blatt · Teil 2 · Maß (Höhe) · `src/content/faq/general.md:80` <a id="t-start-faq-entries-05-equipment-02-height"></a>

- **Aktuell:** 15 cm
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`START.faq.entries.05.equipment.02.detail`** · Entwurf: Deine Fragen und Antworten, wörtlich übernommen, aber noch nicht bestätigt (draft: true). · Was ich gelernt habe · Thema „Erste Schritte“ · Equipment-Blatt · Teil 2 · Zusatzzeile · `src/content/faq/general.md:80` <a id="t-start-faq-entries-05-equipment-02-detail"></a>

- **Aktuell:** 8 cm hoch
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`START.faq.entries.05.equipment.03.name`** · Entwurf: Deine Fragen und Antworten, wörtlich übernommen, aber noch nicht bestätigt (draft: true). · Was ich gelernt habe · Thema „Erste Schritte“ · Equipment-Blatt · Teil 3 · Name · `src/content/faq/general.md:81` <a id="t-start-faq-entries-05-equipment-03-name"></a>

- **Aktuell:** Ikea VARDAGEN Topf
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`START.faq.entries.05.equipment.03.width`** · Entwurf: Deine Fragen und Antworten, wörtlich übernommen, aber noch nicht bestätigt (draft: true). · Was ich gelernt habe · Thema „Erste Schritte“ · Equipment-Blatt · Teil 3 · Maß (Breite) · `src/content/faq/general.md:81` <a id="t-start-faq-entries-05-equipment-03-width"></a>

- **Aktuell:** ø 22 cm
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`START.faq.entries.05.equipment.03.height`** · Entwurf: Deine Fragen und Antworten, wörtlich übernommen, aber noch nicht bestätigt (draft: true). · Was ich gelernt habe · Thema „Erste Schritte“ · Equipment-Blatt · Teil 3 · Maß (Höhe) · `src/content/faq/general.md:81` <a id="t-start-faq-entries-05-equipment-03-height"></a>

- **Aktuell:** 11 cm
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`START.faq.entries.05.equipment.03.detail`** · Entwurf: Deine Fragen und Antworten, wörtlich übernommen, aber noch nicht bestätigt (draft: true). · Was ich gelernt habe · Thema „Erste Schritte“ · Equipment-Blatt · Teil 3 · Zusatzzeile · `src/content/faq/general.md:81` <a id="t-start-faq-entries-05-equipment-03-detail"></a>

- **Aktuell:** gusseisen, 3 l
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`START.faq.entries.05.equipment.04.name`** · Entwurf: Deine Fragen und Antworten, wörtlich übernommen, aber noch nicht bestätigt (draft: true). · Was ich gelernt habe · Thema „Erste Schritte“ · Equipment-Blatt · Teil 4 · Name · `src/content/faq/general.md:82` <a id="t-start-faq-entries-05-equipment-04-name"></a>

- **Aktuell:** Le Creuset ovaler Bräter
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`START.faq.entries.05.equipment.04.width`** · Entwurf: Deine Fragen und Antworten, wörtlich übernommen, aber noch nicht bestätigt (draft: true). · Was ich gelernt habe · Thema „Erste Schritte“ · Equipment-Blatt · Teil 4 · Maß (Breite) · `src/content/faq/general.md:82` <a id="t-start-faq-entries-05-equipment-04-width"></a>

- **Aktuell:** 29 cm
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`START.faq.entries.05.equipment.04.detail`** · Entwurf: Deine Fragen und Antworten, wörtlich übernommen, aber noch nicht bestätigt (draft: true). · Was ich gelernt habe · Thema „Erste Schritte“ · Equipment-Blatt · Teil 4 · Zusatzzeile · `src/content/faq/general.md:82` <a id="t-start-faq-entries-05-equipment-04-detail"></a>

- **Aktuell:** gusseisen, 4,7 l
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`START.faq.entries.05.equipment.05.name`** · Entwurf: Deine Fragen und Antworten, wörtlich übernommen, aber noch nicht bestätigt (draft: true). · Was ich gelernt habe · Thema „Erste Schritte“ · Equipment-Blatt · Teil 5 · Name · `src/content/faq/general.md:83` <a id="t-start-faq-entries-05-equipment-05-name"></a>

- **Aktuell:** Städter Brotbackform mit Deckel
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`START.faq.entries.05.equipment.05.width`** · Entwurf: Deine Fragen und Antworten, wörtlich übernommen, aber noch nicht bestätigt (draft: true). · Was ich gelernt habe · Thema „Erste Schritte“ · Equipment-Blatt · Teil 5 · Maß (Breite) · `src/content/faq/general.md:83` <a id="t-start-faq-entries-05-equipment-05-width"></a>

- **Aktuell:** 21,5 cm
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`START.faq.entries.05.equipment.05.height`** · Entwurf: Deine Fragen und Antworten, wörtlich übernommen, aber noch nicht bestätigt (draft: true). · Was ich gelernt habe · Thema „Erste Schritte“ · Equipment-Blatt · Teil 5 · Maß (Höhe) · `src/content/faq/general.md:83` <a id="t-start-faq-entries-05-equipment-05-height"></a>

- **Aktuell:** 11 cm
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`START.faq.entries.05.equipment.05.detail`** · Entwurf: Deine Fragen und Antworten, wörtlich übernommen, aber noch nicht bestätigt (draft: true). · Was ich gelernt habe · Thema „Erste Schritte“ · Equipment-Blatt · Teil 5 · Zusatzzeile · `src/content/faq/general.md:83` <a id="t-start-faq-entries-05-equipment-05-detail"></a>

- **Aktuell:** edelstahl, 12 cm breit, 2,36 l
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`START.faq.entries.05.equipment.06.name`** · Entwurf: Deine Fragen und Antworten, wörtlich übernommen, aber noch nicht bestätigt (draft: true). · Was ich gelernt habe · Thema „Erste Schritte“ · Equipment-Blatt · Teil 6 · Name · `src/content/faq/general.md:84` <a id="t-start-faq-entries-05-equipment-06-name"></a>

- **Aktuell:** Starterglas
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`START.faq.entries.05.equipment.07.name`** · Entwurf: Deine Fragen und Antworten, wörtlich übernommen, aber noch nicht bestätigt (draft: true). · Was ich gelernt habe · Thema „Erste Schritte“ · Equipment-Blatt · Teil 7 · Name · `src/content/faq/general.md:85` <a id="t-start-faq-entries-05-equipment-07-name"></a>

- **Aktuell:** Klinge
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`START.faq.entries.05.equipment.08.name`** · Entwurf: Deine Fragen und Antworten, wörtlich übernommen, aber noch nicht bestätigt (draft: true). · Was ich gelernt habe · Thema „Erste Schritte“ · Equipment-Blatt · Teil 8 · Name · `src/content/faq/general.md:86` <a id="t-start-faq-entries-05-equipment-08-name"></a>

- **Aktuell:** Knetmaschine
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

### Was ich gelernt habe · Thema „Starter“

**`START.faq.entries.06.tag`** · technisches Label · Was ich gelernt habe · Thema „Starter“ · Frage · Markierung · `src/content/faq/general.md:89` <a id="t-start-faq-entries-06-tag"></a>

- **Aktuell:** abkürzung
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`START.faq.entries.06.question`** · Entwurf: Deine Fragen und Antworten, wörtlich übernommen, aber noch nicht bestätigt (draft: true). · Was ich gelernt habe · Thema „Starter“ · Frage · `src/content/faq/general.md:91` <a id="t-start-faq-entries-06-question"></a>

- **Aktuell:** Woher bekomme ich einen Starter?
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`START.faq.entries.06.answer`** · Entwurf: Deine Fragen und Antworten, wörtlich übernommen, aber noch nicht bestätigt (draft: true). · Was ich gelernt habe · Thema „Starter“ · Antwort Absatz 1 · `src/content/faq/general.md:93` <a id="t-start-faq-entries-06-answer"></a>

- **Aktuell:** Ich habe meinen Starter bei der KEEK Bakkerij in Utrecht gekauft. Der Starter ist bereits über 10 Jahre alt. Das ist der einfachste und schnellste Weg, um an eine schon richtig aktive Sauerteigkultur zu kommen.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`START.faq.entries.06.answer.2`** · Entwurf: Deine Fragen und Antworten, wörtlich übernommen, aber noch nicht bestätigt (draft: true). · Was ich gelernt habe · Thema „Starter“ · Antwort Absatz 2 · `src/content/faq/general.md:95` <a id="t-start-faq-entries-06-answer-2"></a>

- **Aktuell:** Ehrlich gesagt habe ich keine andere Möglichkeit getestet. Ich habe einfach einmal einen gekauft und pflege ihn seitdem. Ich würde dir also empfehlen, bei deiner Bäckerei vor Ort oder bei Freunden nachzufragen.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`START.faq.entries.07.tag`** · technisches Label · Was ich gelernt habe · Thema „Starter“ · Frage · Markierung · `src/content/faq/general.md:97` <a id="t-start-faq-entries-07-tag"></a>

- **Aktuell:** ging schief
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`START.faq.entries.07.question`** · Entwurf: Deine Fragen und Antworten, wörtlich übernommen, aber noch nicht bestätigt (draft: true). · Was ich gelernt habe · Thema „Starter“ · Frage · `src/content/faq/general.md:99` <a id="t-start-faq-entries-07-question"></a>

- **Aktuell:** Da steht Flüssigkeit auf meinem Starter. Ist der kaputt?
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`START.faq.entries.07.answer`** · Entwurf: Deine Fragen und Antworten, wörtlich übernommen, aber noch nicht bestätigt (draft: true). · Was ich gelernt habe · Thema „Starter“ · Antwort Absatz 1 · `src/content/faq/general.md:100` <a id="t-start-faq-entries-07-answer"></a>

- **Aktuell:** Das ist ganz normal. Der Starter wurde einfach länger nicht gefüttert. Ich schütte die Flüssigkeit weg und füttere ihn wie gewohnt. Es kann ein paar Fütterungen dauern, bis er wieder bei alter Stärke ist.
<!-- vorschlag -->
- **Vorschlag 1:** Das ist ganz normal. Der Starter wurde einfach länger nicht gefüttert. Ich schütte die Flüssigkeit weg und füttere ihn wie gewohnt. Es kann ein paar Fütterungen dauern, bis er wieder bei alter Stärke ist. Nur bei Schimmel oder rosa und orangen Stellen kommt er weg.
- **Hinweise:** Bäcker-Prüfung (docs/baecker-pruefung.md), Fund 25 (missverständlich): Es fehlt, wann ein Starter weg muss. Vorschlag: „Nur bei Schimmel oder rosa und orangen Stellen kommt er weg.“
- **Deine Fassung:**

**`START.faq.entries.08.tag`** · technisches Label · Was ich gelernt habe · Thema „Starter“ · Frage · Markierung · `src/content/faq/general.md:102` <a id="t-start-faq-entries-08-tag"></a>

- **Aktuell:** abkürzung
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`START.faq.entries.08.question`** · Entwurf: Deine Fragen und Antworten, wörtlich übernommen, aber noch nicht bestätigt (draft: true). · Was ich gelernt habe · Thema „Starter“ · Frage · `src/content/faq/general.md:104` <a id="t-start-faq-entries-08-question"></a>

- **Aktuell:** Mein Starter ist zu früh fertig.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`START.faq.entries.08.answer`** · Entwurf: Deine Fragen und Antworten, wörtlich übernommen, aber noch nicht bestätigt (draft: true). · Was ich gelernt habe · Thema „Starter“ · Antwort Absatz 1 · `src/content/faq/general.md:105` <a id="t-start-faq-entries-08-answer"></a>

- **Aktuell:** Wenn du nicht die Möglichkeit hast, den Starter später zu füttern, kannst du ihn auch einfach in einem höheren Verhältnis wie 1:5:5 füttern. Dadurch hat er mehr Futter und braucht entsprechend länger, bis er an seinem Peak ankommt. Bei so einem Verhältnis würde ich je nach Temperatur grob von 10–16 h ausgehen. Im Sommer schneller, im Winter langsamer.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`START.faq.entries.09.tag`** · technisches Label · Was ich gelernt habe · Thema „Starter“ · Frage · Markierung · `src/content/faq/general.md:111` <a id="t-start-faq-entries-09-tag"></a>

- **Aktuell:** faustregel
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`START.faq.entries.09.question`** · Entwurf: Deine Fragen und Antworten, wörtlich übernommen, aber noch nicht bestätigt (draft: true). · Was ich gelernt habe · Thema „Starter“ · Frage · `src/content/faq/general.md:113` <a id="t-start-faq-entries-09-question"></a>

- **Aktuell:** Was ist Discard, und muss ich den wegwerfen?
<!-- vorschlag -->
- **Hinweise:** Notiz im Code (englisch): Valentin's own wording, restored from before FQ1 (Valentin, 2026-12-22). Discard comes off at feeding, so it stands between feeding and putting back. TODO(valentin): tag "faustregel" chosen by the build-in (every Starter question needs one kind; before FQ1 it had none).
- **Deine Fassung:**

**`START.faq.entries.09.answer`** · Entwurf: Deine Fragen und Antworten, wörtlich übernommen, aber noch nicht bestätigt (draft: true). · Was ich gelernt habe · Thema „Starter“ · Antwort Absatz 1 · `src/content/faq/general.md:115` <a id="t-start-faq-entries-09-answer"></a>

- **Aktuell:** Discard ist der Teil, der jedes Mal beim Füttern des Starters übrig bleibt. Man muss ihn nicht wegschmeißen, man kann ihn auch sammeln und für andere Rezepte verwenden. Damit habe ich allerdings selbst noch keine Erfahrung gemacht.
<!-- vorschlag -->
- **Hinweise:** Notiz im Code (englisch): Valentin's own wording, restored from before FQ1 (Valentin, 2026-12-22). Discard comes off at feeding, so it stands between feeding and putting back. TODO(valentin): tag "faustregel" chosen by the build-in (every Starter question needs one kind; before FQ1 it had none).
- **Deine Fassung:**

**`START.faq.entries.09.answer.2`** · Entwurf: Deine Fragen und Antworten, wörtlich übernommen, aber noch nicht bestätigt (draft: true). · Was ich gelernt habe · Thema „Starter“ · Antwort Absatz 2 · `src/content/faq/general.md:117` <a id="t-start-faq-entries-09-answer-2"></a>

- **Aktuell:** Schau einfach mal auf TikTok oder in Instagram-Reels. Das ist immer eine gute Inspirationsquelle für neue und ausgefallene Sauerteig-Rezepte.
<!-- vorschlag -->
- **Hinweise:** Notiz im Code (englisch): Valentin's own wording, restored from before FQ1 (Valentin, 2026-12-22). Discard comes off at feeding, so it stands between feeding and putting back. TODO(valentin): tag "faustregel" chosen by the build-in (every Starter question needs one kind; before FQ1 it had none).
- **Deine Fassung:**

**`START.faq.entries.10.tag`** · technisches Label · Was ich gelernt habe · Thema „Starter“ · Frage · Markierung · `src/content/faq/general.md:119` <a id="t-start-faq-entries-10-tag"></a>

- **Aktuell:** abkürzung
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`START.faq.entries.10.question`** · Entwurf: Deine Fragen und Antworten, wörtlich übernommen, aber noch nicht bestätigt (draft: true). · Was ich gelernt habe · Thema „Starter“ · Frage · `src/content/faq/general.md:121` <a id="t-start-faq-entries-10-question"></a>

- **Aktuell:** Welcher Teil des Starters kommt zurück in den Kühlschrank?
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`START.faq.entries.10.answer`** · Entwurf: Deine Fragen und Antworten, wörtlich übernommen, aber noch nicht bestätigt (draft: true). · Was ich gelernt habe · Thema „Starter“ · Antwort Absatz 1 · `src/content/faq/general.md:122` <a id="t-start-faq-entries-10-answer"></a>

- **Aktuell:** Ich möchte immer einen möglichst aktiven und gesunden Starter behalten. Deshalb nehme ich direkt beim Teigmischen eine kleine Menge vom aktiven Starter und füttere sie nochmal im Verhältnis 1:1:1. Dann lasse ich sie noch 1 h bei Zimmertemperatur stehen, bevor sie in den Kühlschrank kommt. Dort lasse ich den Starter bis zu einer Woche, aber meistens brauche ich ihn eh schon vorher wieder.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

### Was ich gelernt habe · Thema „Teig & Gare“

**`START.faq.entries.11.tag`** · technisches Label · Was ich gelernt habe · Thema „Teig & Gare“ · Frage · Markierung · `src/content/faq/general.md:126` <a id="t-start-faq-entries-11-tag"></a>

- **Aktuell:** abkürzung
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`START.faq.entries.11.question`** · Entwurf: Deine Fragen und Antworten, wörtlich übernommen, aber noch nicht bestätigt (draft: true). · Was ich gelernt habe · Thema „Teig & Gare“ · Frage · `src/content/faq/general.md:128` <a id="t-start-faq-entries-11-question"></a>

- **Aktuell:** Geht es beim Toast auch ohne Kochstück?
<!-- vorschlag -->
- **Hinweise:** Notiz im Code (englisch): Teig & Gare: mixing, bulk, basket; then what changes the bread. From BR-05 (draft question; the answer is Valentin's text).
- **Deine Fassung:**

**`START.faq.entries.11.answer`** · Entwurf: Deine Fragen und Antworten, wörtlich übernommen, aber noch nicht bestätigt (draft: true). · Was ich gelernt habe · Thema „Teig & Gare“ · Antwort Absatz 1 · `src/content/faq/general.md:129` <a id="t-start-faq-entries-11-answer"></a>

- **Aktuell:** Das Kochstück kannst du auch weglassen. Dann gibst du die 25 g Mehl und die 125 g Haferdrink einfach direkt mit in den Teig.
<!-- vorschlag -->
- **Hinweise:** Notiz im Code (englisch): Teig & Gare: mixing, bulk, basket; then what changes the bread. From BR-05 (draft question; the answer is Valentin's text).
- **Deine Fassung:**

**`START.faq.entries.12.tag`** · technisches Label · Was ich gelernt habe · Thema „Teig & Gare“ · Frage · Markierung · `src/content/faq/general.md:131` <a id="t-start-faq-entries-12-tag"></a>

- **Aktuell:** faustregel
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`START.faq.entries.12.question`** · Entwurf: Deine Fragen und Antworten, wörtlich übernommen, aber noch nicht bestätigt (draft: true). · Was ich gelernt habe · Thema „Teig & Gare“ · Frage · `src/content/faq/general.md:132` <a id="t-start-faq-entries-12-question"></a>

- **Aktuell:** Woran erkenne ich, dass die Stockgare fertig ist?
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`START.faq.entries.12.answer`** · Entwurf: Deine Fragen und Antworten, wörtlich übernommen, aber noch nicht bestätigt (draft: true). · Was ich gelernt habe · Thema „Teig & Gare“ · Antwort Absatz 1 · `src/content/faq/general.md:133` <a id="t-start-faq-entries-12-answer"></a>

- **Aktuell:** Vor allem am Volumen. Bei hellem Teig sind es etwa 50 % mehr, bei Vollkorn oder Saaten eher 30 bis 40 %. Am einfachsten markierst du dir den Anfangsstand mit einem Klebeband am Gefäß. Außerdem ist der Teig dann schön gewölbt und hat am Rand und an der Oberfläche Blasen.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`START.faq.entries.13.tag`** · technisches Label · Was ich gelernt habe · Thema „Teig & Gare“ · Frage · Markierung · `src/content/faq/general.md:135` <a id="t-start-faq-entries-13-tag"></a>

- **Aktuell:** abkürzung
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`START.faq.entries.13.question`** · Entwurf: Deine Fragen und Antworten, wörtlich übernommen, aber noch nicht bestätigt (draft: true). · Was ich gelernt habe · Thema „Teig & Gare“ · Frage · `src/content/faq/general.md:136` <a id="t-start-faq-entries-13-question"></a>

- **Aktuell:** Mein Gärkorb ist eigentlich zu klein.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`START.faq.entries.13.answer`** · Entwurf: Deine Fragen und Antworten, wörtlich übernommen, aber noch nicht bestätigt (draft: true). · Was ich gelernt habe · Thema „Teig & Gare“ · Antwort Absatz 1 · `src/content/faq/general.md:138` <a id="t-start-faq-entries-13-answer"></a>

- **Aktuell:** Wenn der Gärkorb schon von Beginn an mehr als zu zwei Dritteln gefüllt ist, wäre ich vorsichtig. Der Teig geht im Kühlschrank nochmal ein bisschen auf, und übergelaufener Teig im Kühlschrank macht keinen Spaß.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`START.faq.entries.13.answer.2`** · Entwurf: Deine Fragen und Antworten, wörtlich übernommen, aber noch nicht bestätigt (draft: true). · Was ich gelernt habe · Thema „Teig & Gare“ · Antwort Absatz 2 · `src/content/faq/general.md:140` <a id="t-start-faq-entries-13-answer-2"></a>

- **Aktuell:** Du kannst dir aber auch einen Gärkorb aus einem Nudelsieb und einem gut bemehlten Küchentuch bauen. Das funktioniert genauso.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`START.faq.entries.13.answer.3`** · Entwurf: Deine Fragen und Antworten, wörtlich übernommen, aber noch nicht bestätigt (draft: true). · Was ich gelernt habe · Thema „Teig & Gare“ · Antwort Absatz 3 · `src/content/faq/general.md:142` <a id="t-start-faq-entries-13-answer-3"></a>

- **Aktuell:** Zur Not kannst du den Teig auch einfach über Nacht in eine Schüssel geben, so habe ich auch angefangen. Allerdings kommt dann keine Luft an den Teig, und er bleibt klebrig und lässt sich schlecht stürzen und einschneiden.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`START.faq.entries.14.tag`** · technisches Label · Was ich gelernt habe · Thema „Teig & Gare“ · Frage · Markierung · `src/content/faq/general.md:144` <a id="t-start-faq-entries-14-tag"></a>

- **Aktuell:** ging schief
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`START.faq.entries.14.question`** · Entwurf: Deine Fragen und Antworten, wörtlich übernommen, aber noch nicht bestätigt (draft: true). · Was ich gelernt habe · Thema „Teig & Gare“ · Frage · `src/content/faq/general.md:145` <a id="t-start-faq-entries-14-question"></a>

- **Aktuell:** Der Teig klebt am Gärkorb fest.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`START.faq.entries.14.answer`** · Entwurf: Deine Fragen und Antworten, wörtlich übernommen, aber noch nicht bestätigt (draft: true). · Was ich gelernt habe · Thema „Teig & Gare“ · Antwort Absatz 1 · `src/content/faq/general.md:147` <a id="t-start-faq-entries-14-answer"></a>

- **Aktuell:** Ich würde auf jeden Fall empfehlen, das Gärkörbchen richtig großzügig zu bemehlen, genauso wie den Topf. Hau lieber etwas zu viel Mehl drauf, es darf gerne überall eine richtige Schicht sein.
<!-- vorschlag -->
- **Vorschlag 1:** Ich würde auf jeden Fall empfehlen, den Gärkorb richtig großzügig zu bemehlen, genauso wie den Topf. Hau lieber etwas zu viel Mehl drauf, es darf gerne überall eine richtige Schicht sein.
- **Hinweise:** Bäcker-Prüfung (docs/baecker-pruefung.md), Fund 31 (Geschmackssache): Reismehl, Roggenmehl oder Stärke kleben weniger als Weizenmehl; den Topf zu bemehlen ist unüblich. So lassen. · Textvorschlag, Grund (uneinheitlich): Sonst heißt er überall „Gärkorb“, hier einmal „Gärkörbchen“.
- **Deine Fassung:**

**`START.faq.entries.14.answer.2`** · Entwurf: Deine Fragen und Antworten, wörtlich übernommen, aber noch nicht bestätigt (draft: true). · Was ich gelernt habe · Thema „Teig & Gare“ · Antwort Absatz 2 · `src/content/faq/general.md:149` <a id="t-start-faq-entries-14-answer-2"></a>

- **Aktuell:** Durch die Feuchtigkeit im Kühlschrank ist die Gefahr groß, dass der Teig am Gärkorb hängen bleibt. Und nichts ist ärgerlicher, als wenn ein perfektes Brot im letzten Schritt beim Stürzen in den Topf aufreißt.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`START.faq.entries.14.answer.3`** · Entwurf: Deine Fragen und Antworten, wörtlich übernommen, aber noch nicht bestätigt (draft: true). · Was ich gelernt habe · Thema „Teig & Gare“ · Antwort Absatz 3 · `src/content/faq/general.md:151` <a id="t-start-faq-entries-14-answer-3"></a>

- **Aktuell:** Hab keine Angst vor zu viel Mehl. Nach dem Backen kannst du es ganz einfach wieder abklopfen.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`START.faq.entries.15.tag`** · technisches Label · Was ich gelernt habe · Thema „Teig & Gare“ · Frage · Markierung · `src/content/faq/general.md:153` <a id="t-start-faq-entries-15-tag"></a>

- **Aktuell:** faustregel
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`START.faq.entries.15.question`** · Entwurf: Deine Fragen und Antworten, wörtlich übernommen, aber noch nicht bestätigt (draft: true). · Was ich gelernt habe · Thema „Teig & Gare“ · Frage · `src/content/faq/general.md:154` <a id="t-start-faq-entries-15-question"></a>

- **Aktuell:** Mild oder sauer, woran liegt das?
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`START.faq.entries.15.answer`** · Entwurf: Deine Fragen und Antworten, wörtlich übernommen, aber noch nicht bestätigt (draft: true). · Was ich gelernt habe · Thema „Teig & Gare“ · Antwort Absatz 1 · `src/content/faq/general.md:155` <a id="t-start-faq-entries-15-answer"></a>

- **Aktuell:** Es kommt immer darauf an. Als grobe Regel kann man sich aber merken, dass ein Teig, der warm und kurz geht, eher mild wird. Geht er lange und kalt, zum Beispiel über Nacht im Kühlschrank, wird das Brot saurer und aromatischer.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`START.faq.entries.16.tag`** · technisches Label · Was ich gelernt habe · Thema „Teig & Gare“ · Frage · Markierung · `src/content/faq/general.md:159` <a id="t-start-faq-entries-16-tag"></a>

- **Aktuell:** faustregel
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`START.faq.entries.16.question`** · Entwurf: Deine Fragen und Antworten, wörtlich übernommen, aber noch nicht bestätigt (draft: true). · Was ich gelernt habe · Thema „Teig & Gare“ · Frage · `src/content/faq/general.md:161` <a id="t-start-faq-entries-16-question"></a>

- **Aktuell:** Wie wird das Brot fluffiger?
<!-- vorschlag -->
- **Hinweise:** Notiz im Code (englisch): TODO(valentin): "weiter oben" points to the flour block above the FAQ; the flours themselves are on /mehl/ (MH-00) now.
- **Deine Fassung:**

**`START.faq.entries.16.answer`** · Entwurf: Deine Fragen und Antworten, wörtlich übernommen, aber noch nicht bestätigt (draft: true). · Was ich gelernt habe · Thema „Teig & Gare“ · Antwort Absatz 1 · `src/content/faq/general.md:162` <a id="t-start-faq-entries-16-answer"></a>

- **Aktuell:** Da gibt es viele Einflussfaktoren. Den größten Effekt hat bei mir ein eiweißreicheres Mehl gebracht. Welche Mehle ich benutze, findest du weiter oben.
<!-- vorschlag -->
- **Vorschlag 1:** Da gibt es viele Einflussfaktoren. Den größten Effekt hat bei mir ein eiweißreicheres Mehl gebracht. Welche Mehle ich benutze, steht auf der Mehl-Seite.
- **Hinweise:** Notiz im Code (englisch): TODO(valentin): "weiter oben" points to the flour block above the FAQ; the flours themselves are on /mehl/ (MH-00) now.
- **Deine Fassung:**

### Was ich gelernt habe · Thema „Backen & Aufbewahren“

**`START.faq.entries.17.tag`** · technisches Label · Was ich gelernt habe · Thema „Backen & Aufbewahren“ · Frage · Markierung · `src/content/faq/general.md:166` <a id="t-start-faq-entries-17-tag"></a>

- **Aktuell:** ging schief
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`START.faq.entries.17.question`** · Entwurf: Deine Fragen und Antworten, wörtlich übernommen, aber noch nicht bestätigt (draft: true). · Was ich gelernt habe · Thema „Backen & Aufbewahren“ · Frage · `src/content/faq/general.md:168` <a id="t-start-faq-entries-17-question"></a>

- **Aktuell:** Der Toast geht in der Form nicht bis zum Deckel auf.
<!-- vorschlag -->
- **Hinweise:** Notiz im Code (englisch): Backen & Aufbewahren: last proof in the tin, scoring, oven, cooling, keeping. From BR-05 (draft question; the answer is Valentin's text).
- **Deine Fassung:**

**`START.faq.entries.17.answer`** · Entwurf: Deine Fragen und Antworten, wörtlich übernommen, aber noch nicht bestätigt (draft: true). · Was ich gelernt habe · Thema „Backen & Aufbewahren“ · Antwort Absatz 1 · `src/content/faq/general.md:169` <a id="t-start-faq-entries-17-answer"></a>

- **Aktuell:** Kein Problem, vorausgesetzt du hast der Gare lange genug Zeit gegeben. Falls der Teig immer noch nicht bis etwa 2 cm unter den Rand der Form geht, kannst du ihn trotzdem backen. Im Ofen geht er nochmal auf. Vielleicht bekommst du dann ein oben abgerundetes Brot statt eines perfekt eckigen, aber das macht keinen Unterschied.
<!-- vorschlag -->
- **Hinweise:** Notiz im Code (englisch): Backen & Aufbewahren: last proof in the tin, scoring, oven, cooling, keeping. From BR-05 (draft question; the answer is Valentin's text).
- **Deine Fassung:**

**`START.faq.entries.18.tag`** · technisches Label · Was ich gelernt habe · Thema „Backen & Aufbewahren“ · Frage · Markierung · `src/content/faq/general.md:172` <a id="t-start-faq-entries-18-tag"></a>

- **Aktuell:** ging schief
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`START.faq.entries.18.question`** · Entwurf: Deine Fragen und Antworten, wörtlich übernommen, aber noch nicht bestätigt (draft: true). · Was ich gelernt habe · Thema „Backen & Aufbewahren“ · Frage · `src/content/faq/general.md:174` <a id="t-start-faq-entries-18-question"></a>

- **Aktuell:** Der Schnitt saß zu weit an der Seite.
<!-- vorschlag -->
- **Hinweise:** Notiz im Code (englisch): Rewritten in the review round from Valentin's note on the first Vollkornbrot (draft).
- **Deine Fassung:**

**`START.faq.entries.18.answer`** · Entwurf: Deine Fragen und Antworten, wörtlich übernommen, aber noch nicht bestätigt (draft: true). · Was ich gelernt habe · Thema „Backen & Aufbewahren“ · Antwort Absatz 1 · `src/content/faq/general.md:175` <a id="t-start-faq-entries-18-answer"></a>

- **Aktuell:** Das ist mir bei meinem ersten Vollkornbrot passiert. Der Laib ist dadurch etwas breit gelaufen. Seitdem schneide ich oben auf dem Laib ein und forme ihn straffer.
<!-- vorschlag -->
- **Hinweise:** Bäcker-Prüfung (docs/baecker-pruefung.md), Fund 9 (missverständlich): Nach den Leitsätzen heißt ein Brot erst ab 90 % Vollkorn „Vollkornbrot“, hier 55 %. So lassen oder z. B. „Vollkorn-Mischbrot“. · Notiz im Code (englisch): Rewritten in the review round from Valentin's note on the first Vollkornbrot (draft).
- **Deine Fassung:**

**`START.faq.entries.19.tag`** · technisches Label · Was ich gelernt habe · Thema „Backen & Aufbewahren“ · Frage · Markierung · `src/content/faq/general.md:177` <a id="t-start-faq-entries-19-tag"></a>

- **Aktuell:** faustregel
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`START.faq.entries.19.question`** · Entwurf: Deine Fragen und Antworten, wörtlich übernommen, aber noch nicht bestätigt (draft: true). · Was ich gelernt habe · Thema „Backen & Aufbewahren“ · Frage · `src/content/faq/general.md:178` <a id="t-start-faq-entries-19-question"></a>

- **Aktuell:** Wie viel soll das Brot im Ofen noch aufgehen?
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`START.faq.entries.19.answer`** · Entwurf: Deine Fragen und Antworten, wörtlich übernommen, aber noch nicht bestätigt (draft: true). · Was ich gelernt habe · Thema „Backen & Aufbewahren“ · Antwort Absatz 1 · `src/content/faq/general.md:179` <a id="t-start-faq-entries-19-answer"></a>

- **Aktuell:** Je nach Brotsorte etwa 20 bis 50 %. Ein helles Weizenbrot geht eher mehr auf, Brote mit Vollkorn oder Saaten eher weniger. Das meiste passiert direkt in den ersten 15 bis 20 Minuten. Sobald du den Deckel abnimmst, siehst du also direkt, ob es geklappt hat.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`START.faq.entries.20.tag`** · technisches Label · Was ich gelernt habe · Thema „Backen & Aufbewahren“ · Frage · Markierung · `src/content/faq/general.md:184` <a id="t-start-faq-entries-20-tag"></a>

- **Aktuell:** ging schief
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`START.faq.entries.20.question`** · Entwurf: Deine Fragen und Antworten, wörtlich übernommen, aber noch nicht bestätigt (draft: true). · Was ich gelernt habe · Thema „Backen & Aufbewahren“ · Frage · `src/content/faq/general.md:185` <a id="t-start-faq-entries-20-question"></a>

- **Aktuell:** Mein Brot geht im Ofen kaum auf.
<!-- vorschlag -->
- **Hinweise:** Notiz im Code (englisch): TODO(valentin): FQ1 merged "Welcher Fehler ist mir am häufigsten passiert?" in here: its last sentence ("Deshalb forme ich ihn erst vor …") closes the second paragraph, its first two sentences said the same as that paragraph. Words unchanged.
- **Deine Fassung:**

**`START.faq.entries.20.answer`** · Entwurf: Deine Fragen und Antworten, wörtlich übernommen, aber noch nicht bestätigt (draft: true). · Was ich gelernt habe · Thema „Backen & Aufbewahren“ · Antwort Absatz 1 · `src/content/faq/general.md:187` <a id="t-start-faq-entries-20-answer"></a>

- **Aktuell:** Wenn man danach googelt oder TikTok oder eine KI fragt, heißt es immer gleich Übergare oder ein zu inaktiver Starter. Das kann natürlich sein, war bei mir aber in den seltensten Fällen das Problem.
<!-- vorschlag -->
- **Hinweise:** Notiz im Code (englisch): TODO(valentin): FQ1 merged "Welcher Fehler ist mir am häufigsten passiert?" in here: its last sentence ("Deshalb forme ich ihn erst vor …") closes the second paragraph, its first two sentences said the same as that paragraph. Words unchanged.
- **Deine Fassung:**

**`START.faq.entries.20.answer.2`** · Entwurf: Deine Fragen und Antworten, wörtlich übernommen, aber noch nicht bestätigt (draft: true). · Was ich gelernt habe · Thema „Backen & Aufbewahren“ · Antwort Absatz 2 · `src/content/faq/general.md:189` <a id="t-start-faq-entries-20-answer-2"></a>

- **Aktuell:** Bei mir lag es meistens daran, dass mein Teig nicht genug Spannung hatte und im Topf eher in die Breite ging, als schön nach oben aufzugehen. Deshalb forme ich ihn erst vor, lasse ihn kurz ruhen und forme ihn dann richtig straff.
<!-- vorschlag -->
- **Hinweise:** Notiz im Code (englisch): TODO(valentin): FQ1 merged "Welcher Fehler ist mir am häufigsten passiert?" in here: its last sentence ("Deshalb forme ich ihn erst vor …") closes the second paragraph, its first two sentences said the same as that paragraph. Words unchanged.
- **Deine Fassung:**

**`START.faq.entries.20.answer.3`** · Entwurf: Deine Fragen und Antworten, wörtlich übernommen, aber noch nicht bestätigt (draft: true). · Was ich gelernt habe · Thema „Backen & Aufbewahren“ · Antwort Absatz 3 · `src/content/faq/general.md:191` <a id="t-start-faq-entries-20-answer-3"></a>

- **Aktuell:** Außerdem sollte man gerade bei Broten mit viel Vollkorn oder Saaten nicht zu viel erwarten. Die gehen in der Regel nicht so weit auf wie ein reines Weizenbrot.
<!-- vorschlag -->
- **Hinweise:** Notiz im Code (englisch): TODO(valentin): FQ1 merged "Welcher Fehler ist mir am häufigsten passiert?" in here: its last sentence ("Deshalb forme ich ihn erst vor …") closes the second paragraph, its first two sentences said the same as that paragraph. Words unchanged.
- **Deine Fassung:**

**`START.faq.entries.21.tag`** · technisches Label · Was ich gelernt habe · Thema „Backen & Aufbewahren“ · Frage · Markierung · `src/content/faq/general.md:195` <a id="t-start-faq-entries-21-tag"></a>

- **Aktuell:** faustregel
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`START.faq.entries.21.question`** · Entwurf: Deine Fragen und Antworten, wörtlich übernommen, aber noch nicht bestätigt (draft: true). · Was ich gelernt habe · Thema „Backen & Aufbewahren“ · Frage · `src/content/faq/general.md:196` <a id="t-start-faq-entries-21-question"></a>

- **Aktuell:** Woran erkenne ich, dass das Brot fertig ist?
<!-- vorschlag -->
- **Hinweise:** Notiz im Code (englisch): From the recipe margin note (round 5, block 18), written by Claude from Valentin's note: draft. TODO(valentin): baker review, finding 29: core temperature as a number?
- **Deine Fassung:**

**`START.faq.entries.21.answer`** · Entwurf: Deine Fragen und Antworten, wörtlich übernommen, aber noch nicht bestätigt (draft: true). · Was ich gelernt habe · Thema „Backen & Aufbewahren“ · Antwort Absatz 1 · `src/content/faq/general.md:197` <a id="t-start-faq-entries-21-answer"></a>

- **Aktuell:** Ich drehe den Laib um und klopfe auf den Boden. Klingt er hohl, ist das Brot fertig. Die Farbe ist nur ein grober Hinweis, zu dunkel sollte es nicht werden. Sicher geht es mit einem Thermometer, vor allem bei großen Laiben.
<!-- vorschlag -->
- **Vorschlag 1:** Ich drehe den Laib um und klopfe auf den Boden. Klingt er hohl, ist das Brot fertig. Die Farbe ist nur ein grober Hinweis, zu dunkel sollte es nicht werden. Sicher geht es mit einem Thermometer, vor allem bei großen Laiben: im Kern etwa ‹deine Kerntemperatur› °C.
- **Hinweise:** Bäcker-Prüfung (docs/baecker-pruefung.md), Fund 29 (missverständlich): Das Thermometer hat keine Zahl. Vorschlag: „… mit einem Thermometer: im Kern etwa 96–98 °C.“ · Notiz im Code (englisch): From the recipe margin note (round 5, block 18), written by Claude from Valentin's note: draft. TODO(valentin): baker review, finding 29: core temperature as a number?
- **Deine Fassung:**

**`START.faq.entries.22.tag`** · technisches Label · Was ich gelernt habe · Thema „Backen & Aufbewahren“ · Frage · Markierung · `src/content/faq/general.md:199` <a id="t-start-faq-entries-22-tag"></a>

- **Aktuell:** ging schief
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`START.faq.entries.22.question`** · Entwurf: Deine Fragen und Antworten, wörtlich übernommen, aber noch nicht bestätigt (draft: true). · Was ich gelernt habe · Thema „Backen & Aufbewahren“ · Frage · `src/content/faq/general.md:200` <a id="t-start-faq-entries-22-question"></a>

- **Aktuell:** Die Krume ist feucht und klebrig, obwohl die Kruste perfekt aussieht.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`START.faq.entries.22.answer`** · Entwurf: Deine Fragen und Antworten, wörtlich übernommen, aber noch nicht bestätigt (draft: true). · Was ich gelernt habe · Thema „Backen & Aufbewahren“ · Antwort Absatz 1 · `src/content/faq/general.md:201` <a id="t-start-faq-entries-22-answer"></a>

- **Aktuell:** Das passiert mir, wenn ich es nicht mehr abwarten kann und das Brot zu früh anschneide. Das Auskühlen ist wirklich wichtig, dabei entweicht noch einiges an Feuchtigkeit aus dem Brot. Falls das nichts bringt, kannst du auch versuchen, den Deckel im Ofen ein paar Minuten früher abzunehmen. Denn solange der Deckel drauf ist, entweicht kaum Feuchtigkeit.
<!-- vorschlag -->
- **Vorschlag 1:** Das passiert mir, wenn ich es nicht mehr abwarten kann und das Brot zu früh anschneide, oder wenn es noch nicht ganz durch war. Das Auskühlen ist wirklich wichtig, dabei entweicht noch einiges an Feuchtigkeit aus dem Brot. Falls das nichts bringt, kannst du auch versuchen, den Deckel im Ofen ein paar Minuten früher abzunehmen. Denn solange der Deckel drauf ist, entweicht kaum Feuchtigkeit.
- **Hinweise:** Bäcker-Prüfung (docs/baecker-pruefung.md), Fund 30 (Geschmackssache): Klebrige Krume kommt öfter von zu kurzer Gare oder nicht durchgebackenem Brot. Höchstens: „oder das Brot war noch nicht ganz durch“.
- **Deine Fassung:**

**`START.faq.entries.23.tag`** · technisches Label · Was ich gelernt habe · Thema „Backen & Aufbewahren“ · Frage · Markierung · `src/content/faq/general.md:203` <a id="t-start-faq-entries-23-tag"></a>

- **Aktuell:** abkürzung
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`START.faq.entries.23.question`** · Entwurf: Deine Fragen und Antworten, wörtlich übernommen, aber noch nicht bestätigt (draft: true). · Was ich gelernt habe · Thema „Backen & Aufbewahren“ · Frage · `src/content/faq/general.md:204` <a id="t-start-faq-entries-23-question"></a>

- **Aktuell:** Wie halte ich mein Brot länger frisch?
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`START.faq.entries.23.answer`** · Entwurf: Deine Fragen und Antworten, wörtlich übernommen, aber noch nicht bestätigt (draft: true). · Was ich gelernt habe · Thema „Backen & Aufbewahren“ · Antwort Absatz 1 · `src/content/faq/general.md:205` <a id="t-start-faq-entries-23-answer"></a>

- **Aktuell:** Wenn ich mein Brot nicht innerhalb der nächsten 2 bis 3 Tage aufbrauche, schneide ich es in Scheiben und friere sie ein. Dann einfach wieder auftauen, kurz in der Pfanne, im Toaster oder im Airfryer warm machen, und man hat wieder ein (fast) perfektes, frisches Brot. Ich muss allerdings sagen, dass es natürlich nicht 100 % das Gleiche ist wie ein frisch gebackenes Brot. Aber der Unterschied ist wirklich klein, und für den Alltag ist das einfach viel praktischer.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

### Über pH4

**`START.site.about.intro`** · Valentins Text · Über pH4 · Absatz 1 · `src/content/site.ts:45` <a id="t-start-site-about-intro"></a>

- **Aktuell:** pH4 ist mein persönliches Notizbuch für Sauerteig-Rezepte. Hier zeige ich dir, wie ich meine Brote backe, was ich bisher in meiner Sauerteig-Journey gelernt habe, was bei mir schiefgelaufen ist und welches Equipment und Mehl ich selbst benutze.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`START.site.about.intro.2`** · Valentins Text · Über pH4 · Absatz 2 · `src/content/site.ts:62` <a id="t-start-site-about-intro-2"></a>

- **Aktuell:** Entstanden ist die Seite, weil ich meine selbst erprobten Rezepte festhalten und mit Freunden und Familie teilen wollte. Ich bekomme oft Fragen, wie genau ich vorgehe, was bei dem Thema auch absolut verständlich ist. Sobald man sich mit Sauerteig beschäftigt, wird man von allen Seiten mit Infos, Tipps und Rezepten erschlagen. So ging es mir am Anfang auch. Hier stehen jetzt all meine Kniffe und Tricks an einem Ort.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`START.site.about.intro.3`** · Valentins Text · Über pH4 · Absatz 3 · `src/content/site.ts:63` <a id="t-start-site-about-intro-3"></a>

- **Aktuell:** Außerdem ist die Seite nicht ganz uneigennützig entstanden, denn ich hatte es satt, ständig in meiner Galerie nach den richtigen Screenshots zu suchen. Jetzt reicht ein Blick auf die Seite und ich habe alle Rezepte direkt griffbereit.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`START.site.about.subheading`** · Valentins Text · Über pH4 · Zwischenüberschrift · `src/content/site.ts:65` <a id="t-start-site-about-subheading"></a>

- **Aktuell:** Wie alles angefangen hat
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`START.site.about.story`** · Valentins Text · Über pH4 · Absatz 4 · `src/content/site.ts:67` <a id="t-start-site-about-story"></a>

- **Aktuell:** Die Motivation, mich mit Sauerteig zu beschäftigen, hatte einen ganz pragmatischen Grund. Ich war gerade in mein Auslandssemester in den Niederlanden gestartet und vom Brot aus dem Supermarkt dort enttäuscht. Außerdem habe ich eine neue Challenge gesucht, ein Hobby, in das ich einmal wieder richtig eintauchen kann. Da ich eh gerne koche (und obwohl Backen eigentlich gar nicht mein Ding ist), hat mich das traditionelle Bäckerhandwerk interessiert.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`START.site.about.story.2`** · Valentins Text · Über pH4 · Absatz 5 · `src/content/site.ts:68` <a id="t-start-site-about-story-2"></a>

- **Aktuell:** Dazu kommt, dass ich mich gerne bewusst ernähre. Statt irgendeinem Industriebrot habe ich jetzt immer frisches, selbstgebackenes Brot zu Hause, das auch noch viel besser verträglich ist. Heute backe ich meistens ein- bis zweimal pro Woche, und das lässt sich super in den Alltag integrieren.
<!-- vorschlag -->
- **Vorschlag 1:** Dazu kommt, dass ich mich gerne bewusst ernähre. Statt irgendeinem Industriebrot habe ich jetzt immer frisches, selbstgebackenes Brot zu Hause, das ich auch noch viel besser vertrage. Heute backe ich meistens ein- bis zweimal pro Woche, und das lässt sich super in den Alltag integrieren.
- **Hinweise:** Bäcker-Prüfung (docs/baecker-pruefung.md), Fund 4 (missverständlich): „bessere Verträglichkeit“ ist eine Gesundheitsaussage; für die Nacht im Kühlschrank nicht belegt. Vorschlag: nur „für mehr aroma“, in „Über pH4“ als eigene Erfahrung.
- **Deine Fassung:**

**`START.site.about.story.3`** · Valentins Text · Über pH4 · Absatz 6 · `src/content/site.ts:69` <a id="t-start-site-about-story-3"></a>

- **Aktuell:** Und ganz ehrlich, ich halte mich auch nicht immer ans Rezept oder an den Zeitplan, und es klappt trotzdem. Es ist wirklich nicht so deep. Probier's einfach aus.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`START.ueber-ph4.foto-von-valentin-src-assets`** · technisches Label · Über pH4 · Foto von Valentin (src/assets/photos/valentin.jpg), bis dahin · `src/components/DetailPhoto.astro:7` <a id="t-start-ueber-ph4-foto-von-valentin-src-assets"></a>

- **Aktuell:** foto folgt
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`START.ueber-ph4.ueberschrift`** · Valentins Text · Über pH4 · Überschrift · `src/pages/index.astro:7` <a id="t-start-ueber-ph4-ueberschrift"></a>

- **Aktuell:** Über pH4
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

### Weitere Texte aus dem Build (Zeichnungen, vorgelesene Texte)

**`START.extra.laib-etwa-25-cm-lang-und`** · technisches Label · sichtbar · bei „Einleitung“ · `src/components/HomeIntro.astro:52` <a id="t-start-extra-laib-etwa-25-cm-lang-und"></a>

- **Aktuell:** Laib etwa 25 cm lang und 20 cm breit
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`START.extra.fragen-filtern`** · technisches Label · vorgelesen · bei „Was ich gelernt habe“ · `src/components/HomeLessons.astro:62` <a id="t-start-extra-fragen-filtern"></a>

- **Aktuell:** Fragen filtern
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`START.extra.gaerkorb-rund-22-cm-9-5`** · Entwurf: Im Code als Entwurf oder offen markiert. · vorgelesen · bei „Erste Schritte“ · `src/content/faq/general.md:79` <a id="t-start-extra-gaerkorb-rund-22-cm-9-5"></a>

- **Aktuell:** Gärkorb rund, ø 22 cm, 9,5 cm
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`START.extra.gaerkorb-oval-25-cm-15-cm`** · Entwurf: Im Code als Entwurf oder offen markiert. · vorgelesen · bei „Erste Schritte“ · `src/content/faq/general.md:80` <a id="t-start-extra-gaerkorb-oval-25-cm-15-cm"></a>

- **Aktuell:** Gärkorb oval, 25 cm, 15 cm
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`START.extra.ikea-vardagen-topf-22-cm-11`** · Entwurf: Im Code als Entwurf oder offen markiert. · vorgelesen · bei „Erste Schritte“ · `src/content/faq/general.md:81` <a id="t-start-extra-ikea-vardagen-topf-22-cm-11"></a>

- **Aktuell:** Ikea VARDAGEN Topf, ø 22 cm, 11 cm
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`START.extra.le-creuset-ovaler-braeter-29-cm`** · Entwurf: Im Code als Entwurf oder offen markiert. · vorgelesen · bei „Erste Schritte“ · `src/content/faq/general.md:82` <a id="t-start-extra-le-creuset-ovaler-braeter-29-cm"></a>

- **Aktuell:** Le Creuset ovaler Bräter, 29 cm
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`START.extra.staedter-brotbackform-mit-deckel-21-5`** · Entwurf: Im Code als Entwurf oder offen markiert. · vorgelesen · bei „Erste Schritte“ · `src/content/faq/general.md:83` <a id="t-start-extra-staedter-brotbackform-mit-deckel-21-5"></a>

- **Aktuell:** Städter Brotbackform mit Deckel, 21,5 cm, 11 cm
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`START.extra.mh-00`** · Entwurf: Im Code als Entwurf oder offen markiert. · sichtbar · bei „Teig & Gare“ · `src/content/site.ts:104` <a id="t-start-extra-mh-00"></a>

- **Aktuell:** MH-00
<!-- vorschlag -->
- **Hinweise:** Notiz im Code (englisch):  The flour page /mehl/ (Valentin, 2026-12-21: "Die Seite soll eine flüssige Geschichte erzählen, vom Korn zum Brot"): intro, three numbered chapters, a handwritten transition between two chapters, and the flour block on the home page that leads there.  TODO(valentin): every text here is a draft by the build agent ("entwurf" on the page), except \`title\` (the menu item of the order) and \`homeBlock.link\` (the old sheet head "Alles zum Mehl"). The chapter headings are the words of the order. 
- **Deine Fassung:**

**`START.extra.valentin`** · technisches Label · vorgelesen · bei „Über pH4“ · `src/content/site.ts:73` <a id="t-start-extra-valentin"></a>

- **Aktuell:** Valentin
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

## Starter (ST-00)

56 Texte: 24 Valentins Text, 14 Entwurf, 18 technisches Label.

### Browser-Tab, Suchmaschinen und Link-Vorschau

**`ST-00.browser-tab-und-link-vorschau.titel`** · technisches Label · Browser-Tab und Link-Vorschau · Titel · `src/layouts/BaseLayout.astro` <a id="t-st-00-browser-tab-und-link-vorschau-titel"></a>

- **Aktuell:** Starter · pH4
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`ST-00.site.meta_descriptions.starter`** · Valentins Text · Suchmaschinen und Link-Vorschau · Beschreibung · `src/content/site.ts:34` <a id="t-st-00-site-meta-descriptions-starter"></a>

- **Aktuell:** Das Herz jedes Sauerteigs. So füttere und lagere ich meinen Starter und halte ihn ohne großen Aufwand fit.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`ST-00.code+title`** · technisches Label · Link-Vorschau-Bild · Code / Titel · `src/content/starter/st-00-starter.md:2` <a id="t-st-00-code-title"></a>

- **Aktuell:** ST-00 / Starter
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`ST-00.link-vorschau-bild.zeile`** · Entwurf: Neutraler Satz, von Claude ohne Vorlage geschrieben. · Link-Vorschau-Bild · Zeile · `src/pages/og/[slug].astro` <a id="t-st-00-link-vorschau-bild-zeile"></a>

- **Aktuell:** ST-00 · 1:1:1 · am Tag vor dem Backen, sonst alle 5–7 Tage
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

### Hero

**`ST-00.code`** · technisches Label · Hero · Code · `src/content/starter/st-00-starter.md:2` <a id="t-st-00-code"></a>

- **Aktuell:** ST-00
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`ST-00.title`** · Valentins Text · Hero · Titel · `src/content/starter/st-00-starter.md:3` <a id="t-st-00-title"></a>

- **Aktuell:** Starter
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`ST-00.subtitle`** · Valentins Text · Hero · Untertitel · `src/content/starter/st-00-starter.md:4` <a id="t-st-00-subtitle"></a>

- **Aktuell:** Ein Starter ist Mehl und Wasser, in dem wilde Hefen und Milchsäurebakterien leben. Die Hefen lassen das Brot aufgehen, die Bakterien machen es sauer.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

### Glas

**`ST-00.glas.vorgelesen`** · technisches Label · Glas · vorgelesen · `src/components/StarterJar.astro:85` <a id="t-st-00-glas-vorgelesen"></a>

- **Aktuell:** ASCII-Glas mit Starter, der aufgeht und wieder fällt.
<!-- vorschlag -->
- **Vorschlag 1:** Glas mit Starter, der aufgeht und wieder zusammenfällt.
- **Hinweise:** Textvorschlag, Grund (unklar): „ASCII“ ist ein Technikwort und wird hier vorgelesen.
- **Deine Fassung:**

**`ST-00.jarstages.01`** · Valentins Text · Glas · Stufe 1 (Zeit / Text) · `src/content/starter/st-00-starter.md:12` <a id="t-st-00-jarstages-01"></a>

- **Aktuell:** 0 h / gefüttert
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`ST-00.jarstages.02`** · Valentins Text · Glas · Stufe 2 (Zeit / Text) · `src/content/starter/st-00-starter.md:14` <a id="t-st-00-jarstages-02"></a>

- **Aktuell:** 3–6 h / verdoppelt, jetzt backen
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`ST-00.jarstages.03`** · Valentins Text · Glas · Stufe 3 (Zeit / Text) · `src/content/starter/st-00-starter.md:19` <a id="t-st-00-jarstages-03"></a>

- **Aktuell:** danach / fällt wieder zusammen
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`ST-00.jarstages.02.note`** · Valentins Text · Glas · Stufe 2 · Randnotiz · `src/content/starter/st-00-starter.md:17` <a id="t-st-00-jarstages-02-note"></a>

- **Aktuell:** im winter eher 4–6 h
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`ST-00.glas.skala`** · technisches Label · Glas · Skala · `src/components/StarterJar.astro:3` <a id="t-st-00-glas-skala"></a>

- **Aktuell:** start / ×2
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

### Seitenspalte

**`ST-00.seitenspalte.vorgelesen`** · technisches Label · Seitenspalte · vorgelesen · `src/pages/starter.astro:100` <a id="t-st-00-seitenspalte-vorgelesen"></a>

- **Aktuell:** Fütterung, Foto, Schriftfeld und Kultur
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

### Fütterung

**`ST-00.fuetterung.ueberschrift`** · technisches Label · Fütterung · Überschrift · `src/pages/starter.astro:6` <a id="t-st-00-fuetterung-ueberschrift"></a>

- **Aktuell:** Fütterung
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`ST-00.feeding.ratio`** · Valentins Text · Fütterung · Zeile 01 · `src/content/starter/st-00-starter.md:8` <a id="t-st-00-feeding-ratio"></a>

- **Aktuell:** Verhältnis / 1:1:1
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`ST-00.flour`** · Valentins Text · Fütterung · Zeile 02 · `src/content/starter/st-00-starter.md:5` <a id="t-st-00-flour"></a>

- **Aktuell:** Mehl / Weizenvollkorn
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`ST-00.feeding.schedule`** · Valentins Text · Fütterung · Zeile 03 · `src/content/starter/st-00-starter.md:9` <a id="t-st-00-feeding-schedule"></a>

- **Aktuell:** Rhythmus / am Tag vor dem Backen, sonst alle 5–7 Tage
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`ST-00.feeding.storage`** · Valentins Text · Fütterung · Zeile 04 · `src/content/starter/st-00-starter.md:10` <a id="t-st-00-feeding-storage"></a>

- **Aktuell:** Lagerung / Kühlschrank
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

### Foto Starterglas

**`ST-00.photo.caption`** · Valentins Text · Foto Starterglas · Beschriftung (Kasten / Text) · `src/content/starter/st-00-starter.md:50` <a id="t-st-00-photo-caption"></a>

- **Aktuell:** detail / So sieht mein aktiver Starter vor dem Backen aus (hier als Weizenvollkorn-Starter).
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`ST-00.photo.alt`** · technisches Label · Foto Starterglas · Alternativtext, vorgelesen · `src/content/starter/st-00-starter.md:49` <a id="t-st-00-photo-alt"></a>

- **Aktuell:** Aktiver Weizenvollkorn-Starter im Glas, von oben, mit Blasen an der Oberfläche.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

### Schriftfeld

**`ST-00.schriftfeld.objekt-nur-desktop`** · technisches Label · Schriftfeld · objekt (nur Desktop) · `src/pages/starter.astro:3` <a id="t-st-00-schriftfeld-objekt-nur-desktop"></a>

- **Aktuell:** objekt / Starter
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`ST-00.schriftfeld.blatt`** · technisches Label · Schriftfeld · blatt · `src/pages/starter.astro:61` <a id="t-st-00-schriftfeld-blatt"></a>

- **Aktuell:** blatt / ST-00
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

### Typenschild

**`ST-00.typeplate-astro.kind`** · technisches Label · Typenschild · Art (zwei Zeilen) · `src/components/starter/TypePlate.astro:24` <a id="t-st-00-typeplate-astro-kind"></a>

- **Aktuell:** sauerteigkultur / weizen
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`ST-00.typeplate-astro.field_labels`** · technisches Label · Typenschild · Feldnamen · `src/components/starter/TypePlate.astro:80` <a id="t-st-00-typeplate-astro-field-labels"></a>

- **Aktuell:** angesetzt / mehl / fütterung / lagerung
<!-- vorschlag -->
- **Hinweise:** Durchsicht (docs/durchsicht.md, Gesamt-Durchsicht GD), Texte 2 (erledigt): Valentin, 22.12.: „angesetzt“ mit dem heutigen Datum passt so. Das Feld ist freigegeben. Früher (missverständlich): „angesetzt“ mit dem heutigen Datum liest sich, als sei der Starter heute angesetzt worden. Das Datum war dein Wunsch, das Wort ist noch ein Entwurf.
- **Deine Fassung:**

**`ST-00.typeplate-astro.draft_name`** · Entwurf: Neutraler Satz, von Claude ohne Vorlage geschrieben. · Typenschild · vorgelesen · `src/components/starter/TypePlate.astro` <a id="t-st-00-typeplate-astro-draft-name"></a>

- **Aktuell:** Typenschild ST-00
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

### Kultur (Mikroskop-Bild)

**`ST-00.culturefield-astro.draft_caption`** · Entwurf: Neutraler Satz, von Claude ohne Vorlage geschrieben. · Kultur (Mikroskop-Bild) · Bildunterschrift · `src/components/starter/CultureField.astro:50` <a id="t-st-00-culturefield-astro-draft-caption"></a>

- **Aktuell:** Weizensauerteig unter dem Mikroskop, als Schema: Hefezellen und Milchsäurebakterien, ungefähr im echten Größenverhältnis.
<!-- vorschlag -->
- **Hinweise:** Livegang (docs/livegang.md): steht heute mit der Marke „entwurf“ auf der Seite. Vor dem Livegang freigeben oder ersetzen. · Notiz im Code (englisch): TODO(valentin): draft, the caption under the drawing.
- **Deine Fassung:**

### Hauptteil

**`ST-00.hauptteil.ueberschrift`** · Valentins Text · Hauptteil · Überschrift · `src/pages/starter.astro:25` <a id="t-st-00-hauptteil-ueberschrift"></a>

- **Aktuell:** So füttere ich ihn
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`ST-00.sections.01.heading`** · Entwurf: Startertext, noch nicht von dir freigegeben. · Hauptteil · Abschnitt 1 · Überschrift · `src/content/starter/st-00-starter.md:22` <a id="t-st-00-sections-01-heading"></a>

- **Aktuell:** Was 1:1:1 heißt
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`ST-00.sections.01.body.01`** · Valentins Text · Hauptteil · Abschnitt 1 · Absatz 1 · `src/content/starter/st-00-starter.md:24` <a id="t-st-00-sections-01-body-01"></a>

- **Aktuell:** 1:1:1 sind Anteile von Starter, Mehl und Wasser. Zum Beispiel 50 g Starter, 50 g Mehl und 50 g Wasser. Ein höheres Verhältnis, z. B. 1:3:3, füttere ich ab und zu, wenn es sehr warm ist oder ich erst zu einem späteren Zeitpunkt backen will.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`ST-00.sections.02.heading`** · Entwurf: Startertext, noch nicht von dir freigegeben. · Hauptteil · Abschnitt 2 · Überschrift · `src/content/starter/st-00-starter.md:25` <a id="t-st-00-sections-02-heading"></a>

- **Aktuell:** Temperatur und Zeit
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`ST-00.sections.02.body.01`** · Valentins Text · Hauptteil · Abschnitt 2 · Absatz 1 · `src/content/starter/st-00-starter.md:27` <a id="t-st-00-sections-02-body-01"></a>

- **Aktuell:** Je wärmer, desto schneller erreicht der Starter seinen Peak. Bei Zimmertemperatur erreicht mein Starter nach etwa 3–6 h sein Maximum. Du wirst aber merken, dass das im Sommer schneller geht als im Winter.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`ST-00.sections.02.note`** · Valentins Text · Hauptteil · Abschnitt 2 · Randnotiz (Pfeil auf die Mitte des Absatzes) · `src/content/starter/st-00-starter.md:29` <a id="t-st-00-sections-02-note"></a>

- **Aktuell:** Wenn es mal schnell gehen soll: Starter in den Ofen und Licht an. Bei 26–28 °C erreicht der Starter oft schon nach 2–3 h seinen Peak.
<!-- vorschlag -->
- **Vorschlag 1:** Wenn es mal schnell gehen soll: Starter in den Ofen und Licht an. Bei 26–28 °C erreicht der Starter oft schon nach 2–3 h seinen Peak. Einmal mit dem Thermometer prüfen, und einen Zettel an den Ofen.
- **Vorschlag 2:** Wenn es mal schnell gehen soll: Starter in den Ofen und Licht an. Bei 26–28 °C erreicht der Starter oft schon nach 2–3 h seinen Peak. Miss einmal nach, wie warm dein Ofen mit Licht wird, und häng einen Zettel dran, damit ihn niemand vorheizt.
- **Hinweise:** Bäcker-Prüfung (docs/baecker-pruefung.md), Fund 24 (missverständlich): Die Ofenlampe macht je nach Ofen 35–40 °C, und man vergisst das Glas beim Vorheizen. Vorschlag: „einmal mit dem Thermometer prüfen, und einen Zettel an den Ofen.“
- **Deine Fassung:**

**`ST-00.sections.03.heading`** · Entwurf: Startertext, noch nicht von dir freigegeben. · Hauptteil · Abschnitt 3 · Überschrift · `src/content/starter/st-00-starter.md:30` <a id="t-st-00-sections-03-heading"></a>

- **Aktuell:** Welches Mehl
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`ST-00.sections.03.body.01`** · Valentins Text · Hauptteil · Abschnitt 3 · Absatz 1 · `src/content/starter/st-00-starter.md:32` <a id="t-st-00-sections-03-body-01"></a>

- **Aktuell:** Roggenvollkorn ist eigentlich das beste Futter für den Starter. Da ich aber nicht in allen Broten einen Roggenanteil haben will, nehme ich meistens Weizenvollkorn. Das passt für alle meine Rezepte.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`ST-00.sections.03.note`** · Valentins Text · Hauptteil · Abschnitt 3 · Randnotiz (Pfeil auf die Mitte des Absatzes) · `src/content/starter/st-00-starter.md:34` <a id="t-st-00-sections-03-note"></a>

- **Aktuell:** Der Starter, der in deinem Teig landet, besteht ja zur Hälfte aus Mehl.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`ST-00.sections.04.heading`** · Entwurf: Startertext, noch nicht von dir freigegeben. · Hauptteil · Abschnitt 4 · Überschrift · `src/content/starter/st-00-starter.md:35` <a id="t-st-00-sections-04-heading"></a>

- **Aktuell:** Weizen auf Roggen umstellen
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`ST-00.sections.04.body.01`** · Valentins Text · Hauptteil · Abschnitt 4 · Absatz 1 · `src/content/starter/st-00-starter.md:37` <a id="t-st-00-sections-04-body-01"></a>

- **Aktuell:** Man kann den Starter auch ganz einfach umstellen. Ich füttere meinen Weizenstarter einfach ein paar Mal mit Roggenmehl. Dann ist der Weizenanteil irgendwann nur noch verschwindend gering, und ich habe einen reinen Roggenstarter.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

### Merkhilfe

**`ST-00.merkhilfe.ueberschrift`** · technisches Label · Merkhilfe · Überschrift · `src/pages/starter.astro:185` <a id="t-st-00-merkhilfe-ueberschrift"></a>

- **Aktuell:** Merkhilfe
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`ST-00.merkhilfe.spaltenkoepfe`** · technisches Label · Merkhilfe · Spaltenköpfe · `src/pages/starter.astro:186` <a id="t-st-00-merkhilfe-spaltenkoepfe"></a>

- **Aktuell:** wann backen / fütterung / peak nach ca.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`ST-00.feedguide.01`** · Valentins Text · Merkhilfe · Zeile 01 · `src/content/starter/st-00-starter.md:42` <a id="t-st-00-feedguide-01"></a>

- **Aktuell:** bald backen / 1:1:1 / 3–6 h
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`ST-00.feedguide.02`** · Valentins Text · Merkhilfe · Zeile 02 · `src/content/starter/st-00-starter.md:43` <a id="t-st-00-feedguide-02"></a>

- **Aktuell:** nachmittags backen / 1:3:3 / 8–12 h
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`ST-00.feedguide.03`** · Valentins Text · Merkhilfe · Zeile 03 · `src/content/starter/st-00-starter.md:44` <a id="t-st-00-feedguide-03"></a>

- **Aktuell:** nächster Morgen / 1:5:5 / 10–16 h
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`ST-00.feedguidenote`** · Valentins Text · Merkhilfe · Zeile darunter · `src/content/starter/st-00-starter.md:45` <a id="t-st-00-feedguidenote"></a>

- **Aktuell:** im Sommer schneller, im Winter langsamer
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

### Knopf unten

**`ST-00.knopf-unten`** · Valentins Text · Knopf unten · `src/pages/starter.astro:202` <a id="t-st-00-knopf-unten"></a>

- **Aktuell:** Zu allen Rezepten
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

### Weitere Texte aus dem Build (Zeichnungen, vorgelesene Texte)

**`ST-00.extra.rest-im-glas`** · technisches Label · sichtbar · bei „Schriftfeld“ · `src/components/step-graphics/07-starter-fuettern.astro:49` <a id="t-st-00-extra-rest-im-glas"></a>

- **Aktuell:** rest im glas
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`ST-00.extra.wasser`** · Entwurf: Im Code als Entwurf oder offen markiert. · Wort in der Zeichnung · bei „Schriftfeld“ · `src/components/step-graphics/07-starter-fuettern.astro:44` <a id="t-st-00-extra-wasser"></a>

- **Aktuell:** wasser
<!-- vorschlag -->
- **Hinweise:** Notiz im Code (englisch): TODO(valentin): all words in and under this drawing are drafts.
- **Deine Fassung:**

**`ST-00.extra.gleiche-teile`** · technisches Label · sichtbar · bei „Schriftfeld“ · `src/components/step-graphics/07-starter-fuettern.astro:50` <a id="t-st-00-extra-gleiche-teile"></a>

- **Aktuell:** gleiche teile,
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`ST-00.extra.umruehren`** · technisches Label · sichtbar · bei „Schriftfeld“ · `src/components/step-graphics/07-starter-fuettern.astro:51` <a id="t-st-00-extra-umruehren"></a>

- **Aktuell:** umrühren
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`ST-00.extra.gummiband-an-den-stand-warten-bis`** · technisches Label · sichtbar · bei „Schriftfeld“ · `src/components/step-graphics/07-starter-fuettern.astro:52` <a id="t-st-00-extra-gummiband-an-den-stand-warten-bis"></a>

- **Aktuell:** gummiband an den stand, warten bis ×2
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`ST-00.extra.der-starter-unter-dem-mikroskop-als`** · Entwurf: Im Code als Entwurf oder offen markiert. · vorgelesen · bei „Fütterung“ · `src/components/starter/CultureField.astro:53` <a id="t-st-00-extra-der-starter-unter-dem-mikroskop-als"></a>

- **Aktuell:** Der Starter unter dem Mikroskop, als Schema: wenige große, ovale Hefezellen zwischen vielen kleinen Stäbchen, den Milchsäurebakterien. Hefe lässt das Brot aufgehen, Milchsäurebakterien machen es sauer. Maßstab: 10 µm.
<!-- vorschlag -->
- **Hinweise:** Notiz im Code (englisch): TODO(valentin): draft, read by screen readers only.
- **Deine Fassung:**

**`ST-00.extra.milchsaeurebakterien`** · Entwurf: Steht auf der Seite mit der Marke „entwurf“. · Wort in der Zeichnung · bei „Fütterung, Foto, Schriftfeld und Kultur“ · `src/components/starter/CultureField.astro:46` <a id="t-st-00-extra-milchsaeurebakterien"></a>

- **Aktuell:** milchsäurebakterien
<!-- vorschlag -->
- **Hinweise:** Livegang (docs/livegang.md): steht heute mit der Marke „entwurf“ auf der Seite. Vor dem Livegang freigeben oder ersetzen. · Notiz im Code (englisch): TODO(valentin): drafts, the words in the drawing.
- **Deine Fassung:**

**`ST-00.extra.machen-es-sauer`** · Entwurf: Im Code als Entwurf oder offen markiert. · Wort in der Zeichnung · bei „Fütterung, Foto, Schriftfeld und Kultur“ · `src/components/starter/CultureField.astro:46` <a id="t-st-00-extra-machen-es-sauer"></a>

- **Aktuell:** machen es sauer
<!-- vorschlag -->
- **Hinweise:** Notiz im Code (englisch): TODO(valentin): drafts, the words in the drawing.
- **Deine Fassung:**

**`ST-00.extra.hefe`** · Entwurf: Steht auf der Seite mit der Marke „entwurf“. · Wort in der Zeichnung · bei „Fütterung, Foto, Schriftfeld und Kultur“ · `src/components/starter/CultureField.astro:45` <a id="t-st-00-extra-hefe"></a>

- **Aktuell:** hefe
<!-- vorschlag -->
- **Hinweise:** Livegang (docs/livegang.md): steht heute mit der Marke „entwurf“ auf der Seite. Vor dem Livegang freigeben oder ersetzen. · Notiz im Code (englisch): TODO(valentin): drafts, the words in the drawing.
- **Deine Fassung:**

**`ST-00.extra.laesst-das-brot-aufgehen`** · Entwurf: Im Code als Entwurf oder offen markiert. · Wort in der Zeichnung · bei „Fütterung, Foto, Schriftfeld und Kultur“ · `src/components/starter/CultureField.astro:45` <a id="t-st-00-extra-laesst-das-brot-aufgehen"></a>

- **Aktuell:** lässt das brot aufgehen
<!-- vorschlag -->
- **Hinweise:** Notiz im Code (englisch): TODO(valentin): drafts, the words in the drawing.
- **Deine Fassung:**

**`ST-00.extra.10-m`** · Entwurf: Im Code als Entwurf oder offen markiert. · Wort in der Zeichnung · bei „Fütterung, Foto, Schriftfeld und Kultur“ · `src/components/starter/CultureField.astro:54` <a id="t-st-00-extra-10-m"></a>

- **Aktuell:** 10 µm
<!-- vorschlag -->
- **Hinweise:** Notiz im Code (englisch): TODO(valentin): draft, read by screen readers only.
- **Deine Fassung:**

## Mehl (MH-00)

96 Texte: 51 Valentins Text, 25 Entwurf, 20 technisches Label.

Notizen im Code, die für viele Entwürfe dieser Seite gelten (englisch, wörtlich):

-  The flour page /mehl/ (Valentin, 2026-12-21: "Die Seite soll eine flüssige Geschichte erzählen, vom Korn zum Brot"): intro, three numbered chapters, a handwritten transition between two chapters, and the flour block on the home page that leads there.  TODO(valentin): every text here is a draft by the build agent ("entwurf" on the page), except \`title\` (the menu item of the order) and \`homeBlock.link\` (the old sheet head "Alles zum Mehl"). The chapter headings are the words of the order. 

### Browser-Tab, Suchmaschinen und Link-Vorschau

**`MH-00.browser-tab-und-link-vorschau.titel`** · technisches Label · Browser-Tab und Link-Vorschau · Titel · `src/pages/mehl.astro` <a id="t-mh-00-browser-tab-und-link-vorschau-titel"></a>

- **Aktuell:** Mehl · pH4
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`MH-00.site.meta_descriptions.mehl`** · Entwurf: Von Claude geschrieben, noch nicht von dir freigegeben. · Suchmaschinen und Link-Vorschau · Beschreibung · `src/content/site.ts:36` <a id="t-mh-00-site-meta-descriptions-mehl"></a>

- **Aktuell:** Woher meine Mehle kommen, welche Brote ich daraus backe und was du mit deinem Mehl heute backen kannst.
<!-- vorschlag -->
- **Hinweise:** Notiz im Code (englisch): TODO(valentin): draft (Mehl-Seite, 2026-12-21).
- **Deine Fassung:**

**`MH-00.link-vorschau-bild.code-titel-zeile`** · Entwurf: Neutraler Satz, von Claude ohne Vorlage geschrieben. · Link-Vorschau-Bild · Code / Titel / Zeile · `src/pages/og/[slug].astro:45` <a id="t-mh-00-link-vorschau-bild-code-titel-zeile"></a>

- **Aktuell:** MH-00 / Mehl / MH-00 / mühlen und marken / mehl-finder
<!-- vorschlag -->
- **Hinweise:** Notiz im Code (englisch): The flour page: its chapters, one per line. TODO(valentin): the words are drafts.
- **Deine Fassung:**

### Navigation

**`MH-00.navigation.eintrag`** · technisches Label · Navigation · Eintrag · `src/components/MorphNav.astro:5` <a id="t-mh-00-navigation-eintrag"></a>

- **Aktuell:** Mehl
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

### Kopf

**`MH-00.site.flour_page.code`** · Entwurf: Von Claude geschrieben, noch nicht von dir freigegeben. · Kopf · Code · `src/content/site.ts:104` <a id="t-mh-00-site-flour-page-code"></a>

- **Aktuell:** MH-00
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`MH-00.site.flour_page.title`** · Valentins Text · Kopf · Überschrift · `src/content/site.ts:35` <a id="t-mh-00-site-flour-page-title"></a>

- **Aktuell:** Mehl
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`MH-00.site.flour_page.intro`** · Entwurf: Von Claude geschrieben, noch nicht von dir freigegeben. · Kopf · Einleitung (mit Marke „entwurf“) · `src/content/site.ts:108` <a id="t-mh-00-site-flour-page-intro"></a>

- **Aktuell:** Vom Korn zum Brot. Woher meine Mehle kommen, was ich daraus backe und was du mit deinem Mehl heute backen kannst.
<!-- vorschlag -->
- **Vorschlag 1:** Vom Korn zum Brot. Meine Mehle, meine Brote und was du mit deinem Mehl heute backen kannst.
- **Hinweise:** Livegang (docs/livegang.md): steht heute mit der Marke „entwurf“ auf der Seite. Vor dem Livegang freigeben oder ersetzen. · Notiz im Code (englisch): TODO(valentin): draft.
- **Deine Fassung:**

**`MH-00.site.flour_page.protein`** · Entwurf: Von Claude geschrieben, noch nicht von dir freigegeben. · Kopf · Satz zum Eiweiß, nach der Einleitung (eine Marke „entwurf“ für beide) · `src/content/site.ts:112` <a id="t-mh-00-site-flour-page-protein"></a>

- **Aktuell:** Beim Mehl schaue ich vor allem auf den Eiweißgehalt, nicht auf die Type. Deshalb steht er bei jedem Mehl dabei.
<!-- vorschlag -->
- **Vorschlag 1:** Bei hellem Weizenmehl schaue ich vor allem auf den Eiweißgehalt, nicht auf die Type. Er steht bei jedem Mehl dabei.
- **Vorschlag 2:** Beim Mehl schaue ich vor allem auf den Eiweißgehalt, nicht auf die Type. Deshalb steht er bei jedem Mehl dabei. Bei Vollkorn, Dinkel und Roggen sagt die Zahl weniger.
- **Hinweise:** Bäcker-Prüfung (docs/baecker-pruefung.md), Fund 26 (missverständlich): Das Eiweiß zeigt die Backstärke nur bei hellem Weizenmehl. Vorschlag: „Wie stark ein helles Weizenmehl ist, …“, dazu „Bei Vollkorn, Dinkel und Roggen sagt die Zahl weniger.“ · Livegang (docs/livegang.md): steht heute mit der Marke „entwurf“ auf der Seite. Vor dem Livegang freigeben oder ersetzen. · Notiz im Code (englisch): TODO(valentin): draft (round 2: "oben kurz sagen, dass ich auf den Eiweißgehalt achte, damit man weiß, warum ich ihn angebe").
- **Deine Fassung:**

**`MH-00.kopf.kapitelliste-vorgelesen`** · Entwurf: Neutraler Satz, von Claude ohne Vorlage geschrieben. · Kopf · Kapitelliste, vorgelesen · `src/pages/mehl.astro:54` <a id="t-mh-00-kopf-kapitelliste-vorgelesen"></a>

- **Aktuell:** Kapitel
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`MH-00.kopf.kapitelliste-nummer-und-ueberschrift-je`** · Entwurf: Neutraler Satz, von Claude ohne Vorlage geschrieben. · Kopf · Kapitelliste (Nummer und Überschrift, je ein Link) · `src/pages/mehl.astro:13` <a id="t-mh-00-kopf-kapitelliste-nummer-und-ueberschrift-je"></a>

- **Aktuell:** 01 Woher meine Mehle kommen / 02 Was ich daraus backe / 03 Was kannst du heute backen?
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

### Übergang Einleitung → 01 (Handschrift, mit Marke „entwurf“)

**`MH-00.site.flour_page.transitions.introtoorigin`** · Entwurf: Von Claude geschrieben, noch nicht von dir freigegeben. · Übergang Einleitung → 01 (Handschrift, mit Marke „entwurf“) · `src/content/site.ts:136` <a id="t-mh-00-site-flour-page-transitions-introtoorigin"></a>

- **Aktuell:** zuerst das mehl selbst: wo ich es kaufe
<!-- vorschlag -->
- **Vorschlag 1:** zuerst das mehl selbst
- **Hinweise:** Textvorschlag, Grund (Doppelung): Der Halbsatz direkt darunter beginnt auch mit „wo ich mein Mehl kaufe“. · Livegang (docs/livegang.md): steht heute mit der Marke „entwurf“ auf der Seite. Vor dem Livegang freigeben oder ersetzen. · Notiz im Code (englisch): TODO(valentin): drafts, in the hand (the transitions: intro → 01 → 02 → 03).
- **Deine Fassung:**

### Kapitel 01

**`MH-00.site.flour_page.chapters.origin.title`** · Entwurf: Von Claude geschrieben, noch nicht von dir freigegeben. · Kapitel 01 · Überschrift · `src/content/site.ts:36` <a id="t-mh-00-site-flour-page-chapters-origin-title"></a>

- **Aktuell:** Woher meine Mehle kommen
<!-- vorschlag -->
- **Hinweise:** Notiz im Code (englisch): TODO(valentin): draft (Mehl-Seite, 2026-12-21).
- **Deine Fassung:**

**`MH-00.site.flour_page.chapters.origin.sub`** · Entwurf: Von Claude geschrieben, noch nicht von dir freigegeben. · Kapitel 01 · Halbsatz (mit Marke „entwurf“) · `src/content/site.ts:119` <a id="t-mh-00-site-flour-page-chapters-origin-sub"></a>

- **Aktuell:** wo ich mein Mehl kaufe, jedes Mehl mit seinem Eiweiß und wofür ich es nehme
<!-- vorschlag -->
- **Vorschlag 1:** wo ich mein Mehl kaufe, wie viel Eiweiß es hat und wofür ich es nehme
- **Hinweise:** Livegang (docs/livegang.md): steht heute mit der Marke „entwurf“ auf der Seite. Vor dem Livegang freigeben oder ersetzen. · Notiz im Code (englisch): TODO(valentin): headings from the order, half sentences drafts.
- **Deine Fassung:**

### Mehle

**`MH-00.mehle.intro`** · Entwurf: Mehl-Liste, noch als Entwurf markiert (draft: true). · Mehle · `src/content/flours/flours.yaml:9` <a id="t-mh-00-mehle-intro"></a>

- **Aktuell:** Das sind die Mehle, die ich gerade benutze. Alle Werte sind pro 100 g.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`MH-00.mehle.groups.01.heading`** · Valentins Text · Mehle · `src/content/flours/flours.yaml:15` <a id="t-mh-00-mehle-groups-01-heading"></a>

- **Aktuell:** MOLEN DE WINDOTTER
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`MH-00.mehle.groups.01.flours.01`** · Valentins Text · Mehle · `src/content/flours/flours.yaml:18` <a id="t-mh-00-mehle-groups-01-flours-01"></a>

- **Aktuell:** T55 / 14,1 g Eiweiß
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`MH-00.mehle.groups.01.flours.01.description`** · Valentins Text · Mehle · `src/content/flours/flours.yaml:21` <a id="t-mh-00-mehle-groups-01-flours-01-description"></a>

- **Aktuell:** Mit Weizengluten aufgestärkt, mein stärkstes Mehl. Gut für Ciabatta, Focaccia und Toast.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`MH-00.mehle.groups.01.flours.02`** · Valentins Text · Mehle · `src/content/flours/flours.yaml:22` <a id="t-mh-00-mehle-groups-01-flours-02"></a>

- **Aktuell:** T65 / 11,1 g Eiweiß
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`MH-00.mehle.groups.01.flours.02.description`** · Valentins Text · Mehle · `src/content/flours/flours.yaml:25` <a id="t-mh-00-mehle-groups-01-flours-02-description"></a>

- **Aktuell:** Mit Malz, bräunt gut und schmeckt kräftig. Gut für Baguette, Landbrot und Standardbrot.
<!-- vorschlag -->
- **Vorschlag 1:** Mit Malz, bräunt gut und schmeckt kräftig. Gut für Baguette und Pain de Campagne.
- **Hinweise:** Textvorschlag, Grund (uneinheitlich): Ein „Standardbrot“ gibt es auf der Seite nicht, und das Landbrot ist im Rezept 550 S-Fit + 1050, nicht T65.
- **Deine Fassung:**

**`MH-00.mehle.groups.02.heading`** · Valentins Text · Mehle · `src/content/flours/flours.yaml:26` <a id="t-mh-00-mehle-groups-02-heading"></a>

- **Aktuell:** HEIMATSMÜHLE
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`MH-00.mehle.groups.02.flours.01`** · Valentins Text · Mehle · `src/content/flours/flours.yaml:28` <a id="t-mh-00-mehle-groups-02-flours-01"></a>

- **Aktuell:** 550 S-Fit / 12 g Eiweiß
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`MH-00.mehle.groups.02.flours.01.description`** · Valentins Text · Mehle · `src/content/flours/flours.yaml:31` <a id="t-mh-00-mehle-groups-02-flours-01-description"></a>

- **Aktuell:** Für ein deutsches 550 sehr backstark. Gut für Weißbrot, gern 50/50 mit 1050.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`MH-00.mehle.groups.02.flours.02`** · Valentins Text · Mehle · `src/content/flours/flours.yaml:32` <a id="t-mh-00-mehle-groups-02-flours-02"></a>

- **Aktuell:** 1050 / 12 g Eiweiß
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`MH-00.mehle.groups.02.flours.02.description`** · Valentins Text · Mehle · `src/content/flours/flours.yaml:35` <a id="t-mh-00-mehle-groups-02-flours-02-description"></a>

- **Aktuell:** Kein Vollkorn, aber kräftiger und dunkler. Gut für Landbrot und Mischungen.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`MH-00.mehle.groups.02.flours.03`** · Valentins Text · Mehle · `src/content/flours/flours.yaml:36` <a id="t-mh-00-mehle-groups-02-flours-03"></a>

- **Aktuell:** Weizenvollkorn / 11 g Eiweiß
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`MH-00.mehle.groups.02.flours.03.description`** · Valentins Text · Mehle · `src/content/flours/flours.yaml:39` <a id="t-mh-00-mehle-groups-02-flours-03-description"></a>

- **Aktuell:** Bindet mehr Wasser und gärt schneller.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`MH-00.mehle.groups.02.flours.04`** · Valentins Text · Mehle · `src/content/flours/flours.yaml:40` <a id="t-mh-00-mehle-groups-02-flours-04"></a>

- **Aktuell:** Dinkelvollkorn / 12 g Eiweiß
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`MH-00.mehle.groups.02.flours.04.description`** · Valentins Text · Mehle · `src/content/flours/flours.yaml:43` <a id="t-mh-00-mehle-groups-02-flours-04-description"></a>

- **Aktuell:** Empfindliches Gluten, sanft falten. Bis ca. 30 % im Brot.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`MH-00.mehle.groups.03.heading`** · Valentins Text · Mehle · `src/content/flours/flours.yaml:44` <a id="t-mh-00-mehle-groups-03-heading"></a>

- **Aktuell:** LUNA E TERRA
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`MH-00.mehle.groups.03.flours.01`** · Valentins Text · Mehle · `src/content/flours/flours.yaml:46` <a id="t-mh-00-mehle-groups-03-flours-01"></a>

- **Aktuell:** Weizenvollkorn / 10,6 g Eiweiß
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`MH-00.mehle.groups.03.flours.01.description`** · Valentins Text · Mehle · `src/content/flours/flours.yaml:49` <a id="t-mh-00-mehle-groups-03-flours-01-description"></a>

- **Aktuell:** Für den Vollkornanteil im Brot.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`MH-00.mehle.groups.03.flours.02`** · Valentins Text · Mehle · `src/content/flours/flours.yaml:50` <a id="t-mh-00-mehle-groups-03-flours-02"></a>

- **Aktuell:** Dinkelvollkorn / 14,2 g Eiweiß
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`MH-00.mehle.groups.03.flours.02.description`** · Valentins Text · Mehle · `src/content/flours/flours.yaml:53` <a id="t-mh-00-mehle-groups-03-flours-02-description"></a>

- **Aktuell:** Bis ca. 30 % im Brot.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`MH-00.mehle.groups.03.flours.03`** · Valentins Text · Mehle · `src/content/flours/flours.yaml:54` <a id="t-mh-00-mehle-groups-03-flours-03"></a>

- **Aktuell:** Roggenvollkorn / 9,5 g Eiweiß
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`MH-00.mehle.groups.03.flours.03.description`** · Valentins Text · Mehle · `src/content/flours/flours.yaml:57` <a id="t-mh-00-mehle-groups-03-flours-03-description"></a>

- **Aktuell:** Viel Aroma, hält das Brot lange saftig. Zum Füttern vom Starter und für 10–20 % im Brot.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`MH-00.mehle.fineprint`** · Entwurf: Mehl-Liste, noch als Entwurf markiert (draft: true). · Mehle · `src/content/flours/flours.yaml:60` <a id="t-mh-00-mehle-fineprint"></a>

- **Aktuell:** Wie stark ein Mehl ist, zeigt das Eiweiß und nicht die Type. Für Brot nehme ich Mehle ab 11 g, für eine höhere Hydration 12 bis 14 g. Vollkorn zieht mehr Wasser und gärt schneller, deshalb gebe ich dort ein paar Gramm Wasser mehr dazu.
<!-- vorschlag -->
- **Vorschlag 1:** Wie stark ein helles Weizenmehl ist, zeigt das Eiweiß und nicht die Type. Für Brot nehme ich helle Mehle ab 11 g, für eine höhere Hydration 12 bis 14 g. Vollkorn zieht mehr Wasser und gärt schneller, deshalb gebe ich dort ein paar Gramm Wasser mehr dazu.
- **Vorschlag 2:** Wie stark ein helles Weizenmehl ist, zeigt das Eiweiß und nicht die Type. Für Brot nehme ich helle Mehle ab 11 g, für eine höhere Hydration 12 bis 14 g. Bei Vollkorn, Dinkel und Roggen sagt die Zahl weniger. Vollkorn zieht mehr Wasser und gärt schneller, deshalb gebe ich dort ein paar Gramm Wasser mehr dazu.
- **Hinweise:** Bäcker-Prüfung (docs/baecker-pruefung.md), Fund 26 (missverständlich): Das Eiweiß zeigt die Backstärke nur bei hellem Weizenmehl. Vorschlag: „Wie stark ein helles Weizenmehl ist, …“, dazu „Bei Vollkorn, Dinkel und Roggen sagt die Zahl weniger.“
- **Deine Fassung:**

**`MH-00.mehle.notiz-neben-dem-muehlen-video`** · technisches Label · Mehle · Notiz neben dem Mühlen-Video · `src/components/FlourTable.astro:58` <a id="t-mh-00-mehle-notiz-neben-dem-muehlen-video"></a>

- **Aktuell:** hier wird das mehl noch ganz traditionell gemahlen
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

### Sieb-Zeichnung

**`MH-00.sievediagram-astro.part_labels-sievediagram.ts`** · technisches Label · Sieb-Zeichnung · Wörter · `src/components/flour-page/SieveDiagram.astro:25` <a id="t-mh-00-sievediagram-astro-part-labels-sievediagram-ts"></a>

- **Aktuell:** mehlkörper / schale / keimling / gemahlen / fein gesiebt / grob gesiebt / ungesiebt
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

### Übergang 01 → 02 (Handschrift, mit Marke „entwurf“)

**`MH-00.site.flour_page.transitions.origintomenu`** · Entwurf: Von Claude geschrieben, noch nicht von dir freigegeben. · Übergang 01 → 02 (Handschrift, mit Marke „entwurf“) · `src/content/site.ts:137` <a id="t-mh-00-site-flour-page-transitions-origintomenu"></a>

- **Aktuell:** aus diesen mehlen backe ich meine brote
<!-- vorschlag -->
- **Vorschlag 1:** und das backe ich daraus
- **Hinweise:** Livegang (docs/livegang.md): steht heute mit der Marke „entwurf“ auf der Seite. Vor dem Livegang freigeben oder ersetzen. · Notiz im Code (englisch): TODO(valentin): drafts, in the hand (the transitions: intro → 01 → 02 → 03).
- **Deine Fassung:**

### Kapitel 02

**`MH-00.site.flour_page.chapters.menu.title`** · Entwurf: Von Claude geschrieben, noch nicht von dir freigegeben. · Kapitel 02 · Überschrift · `src/content/site.ts:108` <a id="t-mh-00-site-flour-page-chapters-menu-title"></a>

- **Aktuell:** Was ich daraus backe
<!-- vorschlag -->
- **Hinweise:** Notiz im Code (englisch): TODO(valentin): draft.
- **Deine Fassung:**

**`MH-00.site.flour_page.chapters.menu.sub`** · Entwurf: Von Claude geschrieben, noch nicht von dir freigegeben. · Kapitel 02 · Halbsatz (mit Marke „entwurf“) · `src/content/site.ts:125` <a id="t-mh-00-site-flour-page-chapters-menu-sub"></a>

- **Aktuell:** jede Mehlmischung mit dem Brot, das daraus wird, und wie es schmeckt
<!-- vorschlag -->
- **Vorschlag 1:** welche Mischung welches Brot ergibt und wie es schmeckt
- **Hinweise:** Livegang (docs/livegang.md): steht heute mit der Marke „entwurf“ auf der Seite. Vor dem Livegang freigeben oder ersetzen.
- **Deine Fassung:**

### Mehl-Übersicht

**`MH-00.br-01.title`** · Valentins Text · Mehl-Übersicht · Karte BR-01 · Überschrift · `src/content/recipes/br-01-weizenbrot.md:3` <a id="t-mh-00-br-01-title"></a>

- **Aktuell:** WEIZENBROT
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`MH-00.br-01.variants.01.flours`** · Valentins Text · Mehl-Übersicht · BR-01 „Pain de Campagne“ · Mehl · `src/content/recipes/br-01-weizenbrot.md:18` <a id="t-mh-00-br-01-variants-01-flours"></a>

- **Aktuell:** T65 + T55
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`MH-00.br-01.variants.01.taste`** · Valentins Text · Mehl-Übersicht · BR-01 „Pain de Campagne“ · Beschreibung · `src/content/recipes/br-01-weizenbrot.md:19` <a id="t-mh-00-br-01-variants-01-taste"></a>

- **Aktuell:** Krachende Kruste, offene Krume und eine feine Säure.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`MH-00.br-01.variants.02.flours`** · Valentins Text · Mehl-Übersicht · BR-01 „Weißbrot“ · Mehl · `src/content/recipes/br-01-weizenbrot.md:33` <a id="t-mh-00-br-01-variants-02-flours"></a>

- **Aktuell:** 550 S-Fit
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`MH-00.br-01.variants.02.taste`** · Valentins Text · Mehl-Übersicht · BR-01 „Weißbrot“ · Beschreibung · `src/content/recipes/br-01-weizenbrot.md:32` <a id="t-mh-00-br-01-variants-02-taste"></a>

- **Aktuell:** Hellere Kruste und ein milder, runder Geschmack.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`MH-00.br-01.variants.03.flours`** · Valentins Text · Mehl-Übersicht · BR-01 „Landbrot“ · Mehl · `src/content/recipes/br-01-weizenbrot.md:46` <a id="t-mh-00-br-01-variants-03-flours"></a>

- **Aktuell:** 550 S-Fit + 1050
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`MH-00.br-01.variants.03.taste`** · Valentins Text · Mehl-Übersicht · BR-01 „Landbrot“ · Beschreibung · `src/content/recipes/br-01-weizenbrot.md:45` <a id="t-mh-00-br-01-variants-03-taste"></a>

- **Aktuell:** Kräftig gebräunte Kruste, cremefarbene Krume und deutlich mehr Aroma.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`MH-00.br-02.title`** · Valentins Text · Mehl-Übersicht · Karte BR-02 · Überschrift · `src/content/recipes/br-02-vollkornbrot.md:3` <a id="t-mh-00-br-02-title"></a>

- **Aktuell:** VOLLKORNBROT
<!-- vorschlag -->
- **Vorschlag 1:** VOLLKORN-MISCHBROT
- **Hinweise:** –
- **Deine Fassung:**

**`MH-00.br-02.variants.01.flours`** · Valentins Text · Mehl-Übersicht · BR-02 „Dunkel mit Weizen + Dinkel“ · Mehl · `src/content/recipes/br-02-vollkornbrot.md:30` <a id="t-mh-00-br-02-variants-01-flours"></a>

- **Aktuell:** 1050 + Weizen- und Dinkelvollkorn
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`MH-00.br-02.variants.01.taste`** · Valentins Text · Mehl-Übersicht · BR-02 „Dunkel mit Weizen + Dinkel“ · Beschreibung · `src/content/recipes/br-02-vollkornbrot.md:31` <a id="t-mh-00-br-02-variants-01-taste"></a>

- **Aktuell:** Volles Getreidearoma mit nussiger Dinkelnote.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`MH-00.br-02.variants.02.flours`** · Valentins Text · Mehl-Übersicht · BR-02 „Dunkel mit Weizen“ · Mehl · `src/content/recipes/br-02-vollkornbrot.md:43` <a id="t-mh-00-br-02-variants-02-flours"></a>

- **Aktuell:** 1050 + Weizenvollkorn
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`MH-00.br-02.variants.02.taste`** · Valentins Text · Mehl-Übersicht · BR-02 „Dunkel mit Weizen“ · Beschreibung · `src/content/recipes/br-02-vollkornbrot.md:42` <a id="t-mh-00-br-02-variants-02-taste"></a>

- **Aktuell:** Dunkle Krume und ein kräftiger, weiziger Geschmack.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`MH-00.br-02.variants.03.flours`** · Valentins Text · Mehl-Übersicht · BR-02 „Hell mit Weizen + Dinkel“ · Mehl · `src/content/recipes/br-02-vollkornbrot.md:55` <a id="t-mh-00-br-02-variants-03-flours"></a>

- **Aktuell:** T65/T55/550 S-Fit + Weizen- und Dinkelvollkorn
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`MH-00.br-02.variants.03.taste`** · Valentins Text · Mehl-Übersicht · BR-02 „Hell mit Weizen + Dinkel“ · Beschreibung · `src/content/recipes/br-02-vollkornbrot.md:54` <a id="t-mh-00-br-02-variants-03-taste"></a>

- **Aktuell:** Helle Krume, zartere Kruste und die nussige Note vom Dinkel.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`MH-00.br-02.variants.04.flours`** · Valentins Text · Mehl-Übersicht · BR-02 „Hell mit Weizen“ · Mehl · `src/content/recipes/br-02-vollkornbrot.md:69` <a id="t-mh-00-br-02-variants-04-flours"></a>

- **Aktuell:** T65/T55/550 S-Fit + Weizenvollkorn
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`MH-00.br-02.variants.04.taste`** · Valentins Text · Mehl-Übersicht · BR-02 „Hell mit Weizen“ · Beschreibung · `src/content/recipes/br-02-vollkornbrot.md:68` <a id="t-mh-00-br-02-variants-04-taste"></a>

- **Aktuell:** Helle, lockere Krume. Mild und weizig.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`MH-00.br-03.title`** · Valentins Text · Mehl-Übersicht · Karte BR-03 · Überschrift · `src/content/recipes/br-03-roggenmischbrot.md:3` <a id="t-mh-00-br-03-title"></a>

- **Aktuell:** ROGGENMISCHBROT
<!-- vorschlag -->
- **Vorschlag 1:** WEIZENMISCHBROT
- **Vorschlag 2:** MISCHBROT MIT ROGGEN
- **Hinweise:** Bäcker-Prüfung (docs/baecker-pruefung.md), Fund 10 (falsch): „Roggenmischbrot“ heißt nach den Leitsätzen mehr als 50 % Roggen; dieses hat 20 %, ist also ein Weizenmischbrot. Vorschlag: „Weizenmischbrot“ oder „Mischbrot mit Roggen“.
- **Deine Fassung:**

**`MH-00.br-03.variants.01.flours`** · Valentins Text · Mehl-Übersicht · BR-03 „Mischbrot“ · Mehl · `src/content/recipes/br-03-roggenmischbrot.md:19` <a id="t-mh-00-br-03-variants-01-flours"></a>

- **Aktuell:** T65/T55/550 S-Fit + Roggenvollkorn
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`MH-00.br-03.variants.01.taste`** · Valentins Text · Mehl-Übersicht · BR-03 „Mischbrot“ · Beschreibung · `src/content/recipes/br-03-roggenmischbrot.md:18` <a id="t-mh-00-br-03-variants-01-taste"></a>

- **Aktuell:** Feine Roggensäure, helle Kruste und lange frisch.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`MH-00.br-03.variants.02.flours`** · Valentins Text · Mehl-Übersicht · BR-03 „Bauernbrot“ · Mehl · `src/content/recipes/br-03-roggenmischbrot.md:31` <a id="t-mh-00-br-03-variants-02-flours"></a>

- **Aktuell:** 1050 + Roggenvollkorn
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`MH-00.br-03.variants.02.taste`** · Valentins Text · Mehl-Übersicht · BR-03 „Bauernbrot“ · Beschreibung · `src/content/recipes/br-03-roggenmischbrot.md:30` <a id="t-mh-00-br-03-variants-02-taste"></a>

- **Aktuell:** Dunkle Krume, kräftige Kruste und herzhaft wie vom Bäcker.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`MH-00.br-05.overviewtitle`** · Valentins Text · Mehl-Übersicht · Karte BR-05 · Überschrift · `src/content/recipes/br-05-sauerteig-toast.md:4` <a id="t-mh-00-br-05-overviewtitle"></a>

- **Aktuell:** TOAST
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`MH-00.br-05.variants.01.flours`** · Valentins Text · Mehl-Übersicht · BR-05 „Buttertoast“ · Mehl · `src/content/recipes/br-05-sauerteig-toast.md:20` <a id="t-mh-00-br-05-variants-01-flours"></a>

- **Aktuell:** T65/T55/550 S-Fit
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`MH-00.br-05.variants.01.taste`** · Valentins Text · Mehl-Übersicht · BR-05 „Buttertoast“ · Beschreibung · `src/content/recipes/br-05-sauerteig-toast.md:21` <a id="t-mh-00-br-05-variants-01-taste"></a>

- **Aktuell:** Der Klassiker. Weich, fluffig und goldbraun aus der Form.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`MH-00.br-05.variants.02.flours`** · Valentins Text · Mehl-Übersicht · BR-05 „Dinkelvollkorn“ · Mehl · `src/content/recipes/br-05-sauerteig-toast.md:39` <a id="t-mh-00-br-05-variants-02-flours"></a>

- **Aktuell:** T65/T55/550 S-Fit + Dinkelvollkorn
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`MH-00.br-05.variants.02.taste`** · Valentins Text · Mehl-Übersicht · BR-05 „Dinkelvollkorn“ · Beschreibung · `src/content/recipes/br-05-sauerteig-toast.md:38` <a id="t-mh-00-br-05-variants-02-taste"></a>

- **Aktuell:** Etwas kerniger als der Klassiker, mit nussiger Dinkelnote.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`MH-00.br-05.variants.03.flours`** · Valentins Text · Mehl-Übersicht · BR-05 „Weizenvollkorn“ · Mehl · `src/content/recipes/br-05-sauerteig-toast.md:54` <a id="t-mh-00-br-05-variants-03-flours"></a>

- **Aktuell:** T65/T55/550 S-Fit + Weizenvollkorn
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`MH-00.br-05.variants.03.taste`** · Valentins Text · Mehl-Übersicht · BR-05 „Weizenvollkorn“ · Beschreibung · `src/content/recipes/br-05-sauerteig-toast.md:53` <a id="t-mh-00-br-05-variants-03-taste"></a>

- **Aktuell:** Herzhafter und kräftiger im Geschmack, mit vollem Getreidearoma.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`MH-00.mehl-uebersicht.augen-symbol-touch-vorgelesen`** · technisches Label · Mehl-Übersicht · Augen-Symbol (Touch), vorgelesen · `src/components/FlourOverview.astro:142` <a id="t-mh-00-mehl-uebersicht-augen-symbol-touch-vorgelesen"></a>

- **Aktuell:** Krume von ‹brot› ansehen
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`MH-00.mehl-uebersicht.foto-overlay-name-vorgelesen`** · technisches Label · Mehl-Übersicht · Foto-Overlay, Name (vorgelesen) · `src/lib/crumbOverlay.ts:28` <a id="t-mh-00-mehl-uebersicht-foto-overlay-name-vorgelesen"></a>

- **Aktuell:** Krume: ‹brot›
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`MH-00.mehl-uebersicht.foto-overlay-foto-vorgelesen`** · technisches Label · Mehl-Übersicht · Foto-Overlay, Foto (vorgelesen) · `src/lib/crumbOverlay.ts:31` <a id="t-mh-00-mehl-uebersicht-foto-overlay-foto-vorgelesen"></a>

- **Aktuell:** Anschnitt von ‹brot›
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`MH-00.mehl-uebersicht.foto-overlay-x-vorgelesen`** · technisches Label · Mehl-Übersicht · Foto-Overlay, X (vorgelesen) · `src/components/FlourOverview.astro:197` <a id="t-mh-00-mehl-uebersicht-foto-overlay-x-vorgelesen"></a>

- **Aktuell:** Schließen
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`MH-00.mehl-uebersicht.foto-overlay-ohne-foto`** · technisches Label · Mehl-Übersicht · Foto-Overlay ohne Foto · `src/components/PhotoPlaceholder.astro:4` <a id="t-mh-00-mehl-uebersicht-foto-overlay-ohne-foto"></a>

- **Aktuell:** foto folgt
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

### Übergang 02 → 03 (Handschrift, mit Marke „entwurf“)

**`MH-00.site.flour_page.transitions.menutofinder`** · Entwurf: Von Claude geschrieben, noch nicht von dir freigegeben. · Übergang 02 → 03 (Handschrift, mit Marke „entwurf“) · `src/content/site.ts:138` <a id="t-mh-00-site-flour-page-transitions-menutofinder"></a>

- **Aktuell:** und was geht mit dem mehl, das bei dir im schrank steht?
<!-- vorschlag -->
- **Hinweise:** Durchsicht (docs/durchsicht.md, Gesamt-Durchsicht GD), Texte 3 (Darstellung): In der Handschrift sitzt das „?“ zu hoch und zu weit links und ragt in die Zeile darüber. Das liegt an der Schriftdatei, nicht am Text. · Livegang (docs/livegang.md): steht heute mit der Marke „entwurf“ auf der Seite. Vor dem Livegang freigeben oder ersetzen. · Notiz im Code (englisch): TODO(valentin): drafts, in the hand (the transitions: intro → 01 → 02 → 03).
- **Deine Fassung:**

### Kapitel 03

**`MH-00.site.flour_page.chapters.finder.title`** · Entwurf: Von Claude geschrieben, noch nicht von dir freigegeben. · Kapitel 03 · Überschrift · `src/content/site.ts:130` <a id="t-mh-00-site-flour-page-chapters-finder-title"></a>

- **Aktuell:** Was kannst du heute backen?
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`MH-00.site.flour_page.chapters.finder.sub`** · Entwurf: Von Claude geschrieben, noch nicht von dir freigegeben. · Kapitel 03 · Halbsatz (mit Marke „entwurf“) · `src/content/site.ts:131` <a id="t-mh-00-site-flour-page-chapters-finder-sub"></a>

- **Aktuell:** auswählen, welche Mehle zu Hause stehen, und sehen, welche Brote damit gehen
<!-- vorschlag -->
- **Vorschlag 1:** Mehle antippen, die du zu Hause hast, und sehen, welche Brote damit gehen
- **Hinweise:** Livegang (docs/livegang.md): steht heute mit der Marke „entwurf“ auf der Seite. Vor dem Livegang freigeben oder ersetzen.
- **Deine Fassung:**

### Mehl-Vorrat

**`MH-00.mehl-vorrat.ueber-den-tueten`** · Entwurf: Neutraler Satz, von Claude ohne Vorlage geschrieben. · Mehl-Vorrat · Über den Tüten · `src/components/FlourFinder.astro:35` <a id="t-mh-00-mehl-vorrat-ueber-den-tueten"></a>

- **Aktuell:** ich habe zu hause
<!-- vorschlag -->
- **Vorschlag 1:** du hast zu hause
- **Hinweise:** Textvorschlag, Grund (uneinheitlich): Hier spricht der Leser als „ich“. Überall sonst bist du „ich“, und die Überschrift fragt „Was kannst du heute backen?“.
- **Deine Fassung:**

**`MH-00.mehl-vorrat.tueten-etiketten-auch-im-mehl`** · Valentins Text · Mehl-Vorrat · Tüten, Etiketten (auch im Mehl-Block der Startseite) · `src/lib/flourMixes.ts:11` <a id="t-mh-00-mehl-vorrat-tueten-etiketten-auch-im-mehl"></a>

- **Aktuell:** T55/T65/550 S-Fit / 1050 / Weizenvollkorn / Dinkelvollkorn / Roggenvollkorn
<!-- vorschlag -->
- **Hinweise:** Bäcker-Prüfung (docs/baecker-pruefung.md), Fund 20 (missverständlich): Die Stückliste sagt „T55, mind. 12 % Eiweiß“, der Finder wirft alle hellen Mehle in eine Tüte. So lassen oder im Finder bei Focaccia und Ciabatta „mind. 12 % eiweiß“.
- **Deine Fassung:**

**`MH-00.mehl-vorrat.zaehlzeile-vorgelesen`** · Entwurf: Neutraler Satz, von Claude ohne Vorlage geschrieben. · Mehl-Vorrat · Zählzeile (vorgelesen) · `src/components/FlourFinder.astro:36` <a id="t-mh-00-mehl-vorrat-zaehlzeile-vorgelesen"></a>

- **Aktuell:** kann ich backen: ‹n› von ‹alle›
<!-- vorschlag -->
- **Vorschlag 1:** kannst du backen: ‹n› von ‹alle›
- **Hinweise:** Textvorschlag, Grund (uneinheitlich): Hier spricht der Leser als „ich“. Überall sonst bist du „ich“, und die Überschrift fragt „Was kannst du heute backen?“. · Notiz im Code (englisch):  The flour finder, "Was kann ich heute backen?"; since 2026-12-21 the content of chapter 03 of the flour page /mehl/ ("Was kannst du heute backen?"), the chapter brings the heading (FlourChapter.astro). "I have flour at home or want to buy some: what can I bake with it?" Version 05 "Tüten neu" of the check page, built in on Valentin's word of 2026-12-20 ("Fassung 05 passt (Grauton und Toast-Ecken so lassen). Bitte jetzt auf der fertigen Seite einbauen, anstelle der bisherigen Fassung."); it replaces the flour bars of FlourPantry (point E, 2026-12-19).  On top the shelf with the five flours to have at home, each a bag (flour-finder/FlourBag.astro: "die Tüte von Vorschlag B, aber das, was auf der Tüte ist, von Vorschlag C, auch mit dem Mehlhaufen davor"); below it the breads as drawings with their variants (flour-finder/BreadList.astro: "Liste: A.", the photo at the name, greyed breads). Choosing bags marks which variants work: the script sets \`data-state\` (\`works\` / \`missing\`) on every name and on every bread (a bread works when one of its variants does) and the text for screen readers.  Which variant needs which flours comes from the recipes (src/lib/flourFinderRows.ts: the dough's own flours, no starter; an unknown flour name stops the build). The light flour is chosen when the page loads, unless the address names another one: the bags of the home flour block link here with \`?mehl=‹id›#finder\` (FLOUR\_PARAM), and the script then chooses that flour alone.  Shown a little smaller since 2026-12-20 (Valentin: "Insgesamt etwas kleiner darstellen. Auf dem Handy darf alles kleiner wirken."): bags 108px wide (88px on the phone), each place as wide as its bag and gutter.  Without JavaScript every bread stands there, every name is a link and the bags are a plain drawing (their checkboxes are disabled and mark nothing). Motion is colour, opacity and transform only; nothing changes size (CLS 0).  TODO(valentin): drafts are the legend "ich habe zu hause" and the hidden
- **Deine Fassung:**

**`MH-00.mehl-vorrat.variante-geht-nicht-vorgelesen`** · Entwurf: Neutraler Satz, von Claude ohne Vorlage geschrieben. · Mehl-Vorrat · Variante geht nicht (vorgelesen) · `src/components/FlourFinder.astro:36` <a id="t-mh-00-mehl-vorrat-variante-geht-nicht-vorgelesen"></a>

- **Aktuell:** fehlt: ‹mehle›
<!-- vorschlag -->
- **Hinweise:** Notiz im Code (englisch):  The flour finder, "Was kann ich heute backen?"; since 2026-12-21 the content of chapter 03 of the flour page /mehl/ ("Was kannst du heute backen?"), the chapter brings the heading (FlourChapter.astro). "I have flour at home or want to buy some: what can I bake with it?" Version 05 "Tüten neu" of the check page, built in on Valentin's word of 2026-12-20 ("Fassung 05 passt (Grauton und Toast-Ecken so lassen). Bitte jetzt auf der fertigen Seite einbauen, anstelle der bisherigen Fassung."); it replaces the flour bars of FlourPantry (point E, 2026-12-19).  On top the shelf with the five flours to have at home, each a bag (flour-finder/FlourBag.astro: "die Tüte von Vorschlag B, aber das, was auf der Tüte ist, von Vorschlag C, auch mit dem Mehlhaufen davor"); below it the breads as drawings with their variants (flour-finder/BreadList.astro: "Liste: A.", the photo at the name, greyed breads). Choosing bags marks which variants work: the script sets \`data-state\` (\`works\` / \`missing\`) on every name and on every bread (a bread works when one of its variants does) and the text for screen readers.  Which variant needs which flours comes from the recipes (src/lib/flourFinderRows.ts: the dough's own flours, no starter; an unknown flour name stops the build). The light flour is chosen when the page loads, unless the address names another one: the bags of the home flour block link here with \`?mehl=‹id›#finder\` (FLOUR\_PARAM), and the script then chooses that flour alone.  Shown a little smaller since 2026-12-20 (Valentin: "Insgesamt etwas kleiner darstellen. Auf dem Handy darf alles kleiner wirken."): bags 108px wide (88px on the phone), each place as wide as its bag and gutter.  Without JavaScript every bread stands there, every name is a link and the bags are a plain drawing (their checkboxes are disabled and mark nothing). Motion is colour, opacity and transform only; nothing changes size (CLS 0).  TODO(valentin): drafts are the legend "ich habe zu hause" and the hidden
- **Deine Fassung:**

**`MH-00.mehl-vorrat.augen-symbol-touch-vorgelesen`** · Entwurf: Neutraler Satz, von Claude ohne Vorlage geschrieben. · Mehl-Vorrat · Augen-Symbol (Touch), vorgelesen · `src/components/flour-finder/BreadList.astro:56` <a id="t-mh-00-mehl-vorrat-augen-symbol-touch-vorgelesen"></a>

- **Aktuell:** Foto von ‹brot› ansehen
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`MH-00.mehl-vorrat.foto-overlay-foto-vorgelesen`** · Entwurf: Neutraler Satz, von Claude ohne Vorlage geschrieben. · Mehl-Vorrat · Foto-Overlay, Foto (vorgelesen) · `src/lib/breadPhotoOverlay.ts:31` <a id="t-mh-00-mehl-vorrat-foto-overlay-foto-vorgelesen"></a>

- **Aktuell:** Foto: ‹brot›
<!-- vorschlag -->
- **Hinweise:** Notiz im Code (englisch): TODO(valentin): "Foto: …" is a draft (screen readers only).
- **Deine Fassung:**

**`MH-00.mehl-vorrat.foto-overlay-x-vorgelesen`** · Entwurf: Neutraler Satz, von Claude ohne Vorlage geschrieben. · Mehl-Vorrat · Foto-Overlay, X (vorgelesen) · `src/components/flour-finder/BreadList.astro:57` <a id="t-mh-00-mehl-vorrat-foto-overlay-x-vorgelesen"></a>

- **Aktuell:** Schließen
<!-- vorschlag -->
- **Hinweise:** Notiz im Code (englisch):  The breads of "Was kann ich mit meinem Mehl backen?": every bread as its drawing (BreadDrawing.astro; no photos, no line under them), with its recipe code, its name and the names of its variants.  The photo at the name (Valentin, 2026-12-20: "Liste 1 (Foto erscheint am Namen). Dabei jeweils das richtige Foto, also das, das auch auf der Rezeptseite kommt. […] Brote ohne Foto zeigen 'foto folgt', wie sonst überall auf der Website. Der Rezept-Code (BR-01 …) über dem Namen bleibt."): with a mouse, hovering a variant name (or reaching it with the keyboard) shows, framed at the name, the photo the recipe page shows for that variant (src/lib/variantPhotos.ts), or the "foto folgt" area. On a touch device an eye at the name opens the same over the page, with the X in the corner (src/lib/breadPhotoOverlay.ts).  Titles and names (Valentin, 2026-12-20: "Foto nur bei den Variantennamen. Die Brottitel ('Weizenbrot', 'Vollkornbrot' …) sind einfach ein Link zur normalen Rezeptseite. Ein Klick auf einen Variantennamen führt zur Rezeptseite mit genau dieser Variante ausgewählt."): the title of a bread with variants is the plain link to its recipe, without a photo and without an eye. A variant name always carries its variant in the link (\`?variante=…\`, src/lib/flourFinderRows.ts).  A bread with one recipe (Valentin, 2026-12-20: "Saatenbrot, Focaccia, Ciabatta: keine Fotozeile, sondern das Vorschaubild beim Hover über die Überschrift."): it has no variant names and gets no row for a photo. Its title, still the plain link to the recipe, shows the same framed photo on hover and on keyboard focus; on a touch device the eye stands at the title.  Sizes (same word: "Insgesamt etwas kleiner darstellen. Auf dem Handy darf alles kleiner wirken. […] Schriftgrößen außerhalb der Skala (Variantennamen) anpassen"): titles and names take sizes of the type scale (--fs-display-sub, --fs-table with the leading of tables; --fs-body on the phone).  How the list is written and shown (Valentin, 2026-12-20: "Liste: A."): the four loaves in one row, toast, focaccia and ciabatta in the next; the drawing above, large names below, each on one line. Before a variant stands its sign: a filled square = works, a dashed square = a flour is missing.  States (\`data-state\` on a name and on the bread, set by the host's script, FlourFinder.astro): works or missing. A variant says it with its square and its tone, never with colour alone. A bread that cannot be baked (Valentin: "Die Brot-Grafik wird trotzdem ganz normal gezeigt, nur ausgegraut. Ein Laib mit mehreren Varianten wird nur ausgegraut, wenn keine seiner Varianten geht. […] Focaccia und Ciabatta werden genauso ausgegraut.") keeps its whole drawing, greyed out, with its code and name in the muted tone; screen readers get "fehlt: …" at the name.  Without JavaScript every name is a link and the hover photo works (CSS); the eyes are not there. What changes is colour and opacity only; nothing moves or changes size (CLS 0).  TODO(valentin): drafts are the label of the eye ("Foto von … ansehen"),
- **Deine Fassung:**

**`MH-00.mehl-vorrat.foto-am-namen-ohne-foto`** · technisches Label · Mehl-Vorrat · Foto am Namen ohne Foto · `src/components/PhotoPlaceholder.astro:4` <a id="t-mh-00-mehl-vorrat-foto-am-namen-ohne-foto"></a>

- **Aktuell:** foto folgt
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

### Weitere Texte aus dem Build (Zeichnungen, vorgelesene Texte)

**`MH-00.extra.vom-korn-in-die-tuete-das`** · Entwurf: Im Code als Entwurf oder offen markiert. · vorgelesen · bei „Mehl“ · `src/components/flour-page/SieveDiagram.astro:47` <a id="t-mh-00-extra-vom-korn-in-die-tuete-das"></a>

- **Aktuell:** Vom Korn in die Tüte: Das Weizenkorn hat drei Teile, Mehlkörper, Schale und Keimling. Es wird gemahlen und dann gesiebt. Fein gesiebt bleiben Schale und Keimling im Sieb, nur der Mehlkörper fällt durch: das helle Mehl, T55, T65 und 550 S-Fit. Grob gesiebt fällt ein Teil der Schale mit durch, der Keimling bleibt im Sieb: 1050. Ungesiebt kommt das ganze Korn in die Tüte, mit Schale und Keimling: Weizenvollkorn.
<!-- vorschlag -->
- **Vorschlag 1:** Vom Korn in die Tüte: Das Weizenkorn hat drei Teile, Mehlkörper, Schale und Keimling. Es wird gemahlen und dann gesiebt. Fein gesiebt bleiben Schale und Keimling im Sieb, fast nur der Mehlkörper fällt durch: das helle Mehl, T55, T65 und 550 S-Fit. Grob gesiebt fällt ein Teil der Schale mit durch, der Keimling bleibt im Sieb: 1050. Ungesiebt kommt das ganze Korn in die Tüte, mit Schale und Keimling: Weizenvollkorn.
- **Hinweise:** Bäcker-Prüfung (docs/baecker-pruefung.md), Fund 27 (Geschmackssache): Die Sieb-Grafik vereinfacht (auch 550 hat feine Schalenteile). Vorschlag nur für den vorgelesenen Text: „fast nur der Mehlkörper“. · Notiz im Code (englisch): TODO(valentin): draft, read by screen readers only.
- **Deine Fassung:**

**`MH-00.extra.fein`** · technisches Label · Wort in der Zeichnung · bei „Mehl“ · `src/lib/sieveDiagram.ts:222` <a id="t-mh-00-extra-fein"></a>

- **Aktuell:** fein
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`MH-00.extra.gesiebt`** · technisches Label · Wort in der Zeichnung · bei „Mehl“ · `src/lib/sieveDiagram.ts:222` <a id="t-mh-00-extra-gesiebt"></a>

- **Aktuell:** gesiebt
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`MH-00.extra.grob`** · technisches Label · Wort in der Zeichnung · bei „Mehl“ · `src/lib/sieveDiagram.ts:223` <a id="t-mh-00-extra-grob"></a>

- **Aktuell:** grob
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`MH-00.extra.die-muehle-von-molen-de-windotter`** · technisches Label · vorgelesen · bei „Molen de Windotter“ · Quelle nicht gefunden <a id="t-mh-00-extra-die-muehle-von-molen-de-windotter"></a>

- **Aktuell:** Die Mühle von Molen de Windotter
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`MH-00.extra.hell-mit-weizen`** · technisches Label · sichtbar · bei „Vollkornbrot“ · `src/content/recipes/br-02-vollkornbrot.md:53` <a id="t-mh-00-extra-hell-mit-weizen"></a>

- **Aktuell:** Hell mit Weizen
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`MH-00.extra.hell-mit-weizen-dinkel`** · technisches Label · sichtbar · bei „Vollkornbrot“ · `src/content/recipes/br-02-vollkornbrot.md:53` <a id="t-mh-00-extra-hell-mit-weizen-dinkel"></a>

- **Aktuell:** Hell mit Weizen + Dinkel
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`MH-00.extra.dunkel-mit-weizen`** · technisches Label · sichtbar · bei „Vollkornbrot“ · `src/content/recipes/br-02-vollkornbrot.md:25` <a id="t-mh-00-extra-dunkel-mit-weizen"></a>

- **Aktuell:** Dunkel mit Weizen
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`MH-00.extra.dunkel-mit-weizen-dinkel`** · technisches Label · sichtbar · bei „Vollkornbrot“ · `src/content/recipes/br-02-vollkornbrot.md:25` <a id="t-mh-00-extra-dunkel-mit-weizen-dinkel"></a>

- **Aktuell:** Dunkel mit Weizen + Dinkel
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`MH-00.extra.krume`** · technisches Label · vorgelesen · bei „Toast“ · `src/components/FlourOverview.astro:188` <a id="t-mh-00-extra-krume"></a>

- **Aktuell:** Krume
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`MH-00.extra.foto`** · technisches Label · vorgelesen · bei „Ciabattafoto folgt“ · `src/components/flour-finder/BreadList.astro:240` <a id="t-mh-00-extra-foto"></a>

- **Aktuell:** Foto
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

## BR-01 Weizenbrot

143 Texte: 8 Valentins Text, 117 Entwurf, 18 technisches Label.

Notizen im Code, die für viele Entwürfe dieser Seite gelten (englisch, wörtlich):

- 2026-12-20 (order point 3): the fold sentence is a margin note now (Valentin's words). TODO(valentin): draft, the Vernähen sentence ("Dann den Teig im Wechsel von links und von rechts über die Naht ziehen.", Valentin 2026-12-20, also at the round basket) and its pdf word in the shaping step.
- Grundablauf Laib from incoming/rezepte-sauerteig.md; preheat stays 50 min (round 4 rule), pdf lines: TODO(valentin): prüfen

### Browser-Tab, Suchmaschinen und Link-Vorschau

**`BR-01.browser-tab-und-link-vorschau.titel`** · technisches Label · Browser-Tab und Link-Vorschau · Titel · `src/layouts/BaseLayout.astro` <a id="t-br-01-browser-tab-und-link-vorschau-titel"></a>

- **Aktuell:** Weizenbrot · pH4
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-01.subtitle`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Suchmaschinen und Link-Vorschau · Beschreibung · `src/content/recipes/br-01-weizenbrot.md:4` <a id="t-br-01-subtitle"></a>

- **Aktuell:** Krachende Kruste, offene Krume und gerade so viel Säure, dass man es merkt.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-01.link-vorschau-bild.code-titel-zeile`** · technisches Label · Link-Vorschau-Bild · Code / Titel / Zeile · `src/pages/og/[slug].astro` <a id="t-br-01-link-vorschau-bild-code-titel-zeile"></a>

- **Aktuell:** BR-01 / Weizenbrot / BR-01 · über nacht · ca. 24 h
<!-- vorschlag -->
- **Hinweise:** Bäcker-Prüfung (docs/baecker-pruefung.md), Fund 6 (missverständlich): „ca. 24 h“ zählt ab der Fütterung am Morgen, der Zeitplan läuft ab dem Vorabend (gut 36 h). So lassen oder „ab dem Morgen“ ergänzen.
- **Deine Fassung:**

### Hero

**`BR-01.code`** · technisches Label · Hero · Code · `src/content/recipes/br-01-weizenbrot.md:2` <a id="t-br-01-code"></a>

- **Aktuell:** BR-01
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-01.title`** · Valentins Text · Hero · Titel (auch Navigation, Rezeptliste, Schriftfeld) · `src/content/recipes/br-01-weizenbrot.md:3` <a id="t-br-01-title"></a>

- **Aktuell:** Weizenbrot
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-01.subtitle.2`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Hero · Untertitel · `src/content/recipes/br-01-weizenbrot.md:4` <a id="t-br-01-subtitle-2"></a>

- **Aktuell:** Krachende Kruste, offene Krume und gerade so viel Säure, dass man es merkt.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-01.plans.nacht.duration`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Hero · Zeile unter dem Untertitel, Plan „Über Nacht“ · `src/content/recipes/br-01-weizenbrot.md:64` <a id="t-br-01-plans-nacht-duration"></a>

- **Aktuell:** ca. 24 h
<!-- vorschlag -->
- **Hinweise:** Bäcker-Prüfung (docs/baecker-pruefung.md), Fund 6 (missverständlich): „ca. 24 h“ zählt ab der Fütterung am Morgen, der Zeitplan läuft ab dem Vorabend (gut 36 h). So lassen oder „ab dem Morgen“ ergänzen.
- **Deine Fassung:**

**`BR-01.plans.tag.duration`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Hero · Zeile unter dem Untertitel, Plan „An einem Tag“ · `src/content/recipes/br-01-weizenbrot.md:100` <a id="t-br-01-plans-tag-duration"></a>

- **Aktuell:** ca. 12 h
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-01.hero.pain-de-campagne.foto-fehlt-noch-platzhalter`** · technisches Label · Hero · „Pain de Campagne“ · Foto fehlt noch (Platzhalter) · `src/components/PhotoPlaceholder.astro:4` <a id="t-br-01-hero-pain-de-campagne-foto-fehlt-noch-platzhalter"></a>

- **Aktuell:** foto folgt
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-01.hero.foto-vorgelesen`** · technisches Label · Hero · Foto, vorgelesen · `src/pages/rezepte/[slug].astro` <a id="t-br-01-hero-foto-vorgelesen"></a>

- **Aktuell:** Weizenbrot, Weißbrot
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-01.hero.foto-vorgelesen.2`** · technisches Label · Hero · Foto, vorgelesen · `src/pages/rezepte/[slug].astro` <a id="t-br-01-hero-foto-vorgelesen-2"></a>

- **Aktuell:** Weizenbrot, Landbrot
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-01.loaf.lengthcm+loaf.widthcm`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Hero · Maßlinie · `src/content/recipes/br-01-weizenbrot.md:6` <a id="t-br-01-loaf-lengthcm-loaf-widthcm"></a>

- **Aktuell:** ca. 25 × 20 cm, höhe ca. 10 cm
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-01.hero.masslinie-vorgelesen`** · Entwurf: Neutraler Satz, von Claude ohne Vorlage geschrieben. · Hero · Maßlinie, vorgelesen · `src/pages/rezepte/[slug].astro:153` <a id="t-br-01-hero-masslinie-vorgelesen"></a>

- **Aktuell:** Laib etwa 25 cm lang, 20 cm breit und etwa 10 cm hoch
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

### Umschalter mehl

**`BR-01.variants.01.label+flours`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Umschalter mehl · Option 1 (Name / Mehle, Name ist Arbeitstitel) · `src/content/recipes/br-01-weizenbrot.md:16` <a id="t-br-01-variants-01-label-flours"></a>

- **Aktuell:** Pain de Campagne / T65 + T55
<!-- vorschlag -->
- **Hinweise:** Bäcker-Prüfung (docs/baecker-pruefung.md), Fund 28 (Geschmackssache): Ein Pain de Campagne hat klassisch etwas Roggen oder Vollkorn. So lassen, der Name ist ein Arbeitstitel.
- **Deine Fassung:**

**`BR-01.variants.02.label+flours`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Umschalter mehl · Option 2 (Name / Mehle, Name ist Arbeitstitel) · `src/content/recipes/br-01-weizenbrot.md:27` <a id="t-br-01-variants-02-label-flours"></a>

- **Aktuell:** Weißbrot / 550 S-Fit
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-01.variants.03.label+flours`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Umschalter mehl · Option 3 (Name / Mehle, Name ist Arbeitstitel) · `src/content/recipes/br-01-weizenbrot.md:41` <a id="t-br-01-variants-03-label-flours"></a>

- **Aktuell:** Landbrot / 550 S-Fit + 1050
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

### Mehl-Variante „Pain de Campagne“

**`BR-01.variants.01.note`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Mehl-Variante „Pain de Campagne“ · Hinweis unter dem Umschalter · `src/content/recipes/br-01-weizenbrot.md:17` <a id="t-br-01-variants-01-note"></a>

- **Aktuell:** Das T65 hat Malz und bräunt dadurch schön kräftig.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

### Mehl-Variante „Weißbrot“

**`BR-01.variants.02.note`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Mehl-Variante „Weißbrot“ · Hinweis unter dem Umschalter · `src/content/recipes/br-01-weizenbrot.md:34` <a id="t-br-01-variants-02-note"></a>

- **Aktuell:** Das 550 S-Fit nimmt etwas mehr Wasser auf, deshalb kommt hier ein bisschen mehr rein.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

### Mehl-Variante „Landbrot“

**`BR-01.variants.03.note`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Mehl-Variante „Landbrot“ · Hinweis unter dem Umschalter · `src/content/recipes/br-01-weizenbrot.md:47` <a id="t-br-01-variants-03-note"></a>

- **Aktuell:** Das 1050 bindet mehr Wasser, deshalb kommt hier etwas mehr rein. Dafür bekommt das Brot eine kräftige Kruste und deutlich mehr Aroma.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

### Umschalter plan

**`BR-01.plans.nacht.label`** · Valentins Text · Umschalter plan · Option 1 · `src/content/recipes/br-01-weizenbrot.md:62` <a id="t-br-01-plans-nacht-label"></a>

- **Aktuell:** Über Nacht
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-01.plans.nacht.choicenote`** · Valentins Text · Umschalter plan · Notiz bei Hover/Antippen (empfohlen: erste Zeile „meine empfehlung“, PlanToggle.astro) · `src/content/recipes/br-01-weizenbrot.md:63` <a id="t-br-01-plans-nacht-choicenote"></a>

- **Aktuell:** meine empfehlung / für mehr aroma und bessere verträglichkeit
<!-- vorschlag -->
- **Vorschlag 1:** meine empfehlung / für mehr aroma
- **Vorschlag 2:** meine empfehlung / für mehr aroma, und ich vertrage es besser
- **Hinweise:** Bäcker-Prüfung (docs/baecker-pruefung.md), Fund 4 (missverständlich): „bessere Verträglichkeit“ ist eine Gesundheitsaussage; für die Nacht im Kühlschrank nicht belegt. Vorschlag: nur „für mehr aroma“, in „Über pH4“ als eigene Erfahrung.
- **Deine Fassung:**

**`BR-01.plans.tag.label`** · Valentins Text · Umschalter plan · Option 2 · `src/content/recipes/br-01-weizenbrot.md:98` <a id="t-br-01-plans-tag-label"></a>

- **Aktuell:** An einem Tag
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-01.plans.tag.choicenote`** · Valentins Text · Umschalter plan · Notiz bei Hover/Antippen · `src/content/recipes/br-01-weizenbrot.md:99` <a id="t-br-01-plans-tag-choicenote"></a>

- **Aktuell:** wenn's mal schnell gehen muss
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

### Stückliste

**`BR-01.loaf.yieldlabel`** · Valentins Text · Stückliste · Kopf rechts (Ertrag) · `src/content/recipes/br-01-weizenbrot.md` <a id="t-br-01-loaf-yieldlabel"></a>

- **Aktuell:** 1 laib
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-01.loaf.basket`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Stückliste · Fußzeile (Gärkorb/Form) · `src/content/recipes/br-01-weizenbrot.md:6` <a id="t-br-01-loaf-basket"></a>

- **Aktuell:** gärkorb rund ø 22 cm
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

### Stückliste „Pain de Campagne“

**`BR-01.variants.01.ingredients.01`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Stückliste „Pain de Campagne“ · Pos. 01 (Menge / Zutat) · `src/content/recipes/br-01-weizenbrot.md:21` <a id="t-br-01-variants-01-ingredients-01"></a>

- **Aktuell:** 290 g / Weizenmehl T65
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-01.variants.01.ingredients.02`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Stückliste „Pain de Campagne“ · Pos. 02 (Menge / Zutat) · `src/content/recipes/br-01-weizenbrot.md:22` <a id="t-br-01-variants-01-ingredients-02"></a>

- **Aktuell:** 285 g / Weizenmehl T55
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-01.variants.01.ingredients.03`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Stückliste „Pain de Campagne“ · Pos. 03 (Menge / Zutat) · `src/content/recipes/br-01-weizenbrot.md:23` <a id="t-br-01-variants-01-ingredients-03"></a>

- **Aktuell:** 365 g / Wasser
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-01.variants.01.ingredients.04`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Stückliste „Pain de Campagne“ · Pos. 04 (Menge / Zutat) · `src/content/recipes/br-01-weizenbrot.md:24` <a id="t-br-01-variants-01-ingredients-04"></a>

- **Aktuell:** 120 g / Starter
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-01.variants.01.ingredients.05`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Stückliste „Pain de Campagne“ · Pos. 05 (Menge / Zutat) · `src/content/recipes/br-01-weizenbrot.md:25` <a id="t-br-01-variants-01-ingredients-05"></a>

- **Aktuell:** 11 g / Salz
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

### Stückliste „Weißbrot“

**`BR-01.variants.02.ingredients.01`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Stückliste „Weißbrot“ · Pos. 01 (Menge / Zutat) · `src/content/recipes/br-01-weizenbrot.md:36` <a id="t-br-01-variants-02-ingredients-01"></a>

- **Aktuell:** 575 g / Weizenmehl 550 S-Fit
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-01.variants.02.ingredients.02`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Stückliste „Weißbrot“ · Pos. 02 (Menge / Zutat) · `src/content/recipes/br-01-weizenbrot.md:37` <a id="t-br-01-variants-02-ingredients-02"></a>

- **Aktuell:** 370 g / Wasser
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-01.variants.02.ingredients.03`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Stückliste „Weißbrot“ · Pos. 03 (Menge / Zutat) · `src/content/recipes/br-01-weizenbrot.md:38` <a id="t-br-01-variants-02-ingredients-03"></a>

- **Aktuell:** 120 g / Starter
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-01.variants.02.ingredients.04`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Stückliste „Weißbrot“ · Pos. 04 (Menge / Zutat) · `src/content/recipes/br-01-weizenbrot.md:39` <a id="t-br-01-variants-02-ingredients-04"></a>

- **Aktuell:** 11 g / Salz
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

### Stückliste „Landbrot“

**`BR-01.variants.03.ingredients.01`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Stückliste „Landbrot“ · Pos. 01 (Menge / Zutat) · `src/content/recipes/br-01-weizenbrot.md:49` <a id="t-br-01-variants-03-ingredients-01"></a>

- **Aktuell:** 290 g / Weizenmehl 550 S-Fit
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-01.variants.03.ingredients.02`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Stückliste „Landbrot“ · Pos. 02 (Menge / Zutat) · `src/content/recipes/br-01-weizenbrot.md:50` <a id="t-br-01-variants-03-ingredients-02"></a>

- **Aktuell:** 285 g / Weizenmehl Type 1050
<!-- vorschlag -->
- **Vorschlag 1:** 285 g / Weizenmehl 1050
- **Hinweise:** Textvorschlag, Grund (uneinheitlich): BR-02 schreibt „Weizenmehl 1050“ und die Mehl-Seite „1050“, hier steht „Type 1050“.
- **Deine Fassung:**

**`BR-01.variants.03.ingredients.03`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Stückliste „Landbrot“ · Pos. 03 (Menge / Zutat) · `src/content/recipes/br-01-weizenbrot.md:51` <a id="t-br-01-variants-03-ingredients-03"></a>

- **Aktuell:** 375 g / Wasser
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-01.variants.03.ingredients.04`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Stückliste „Landbrot“ · Pos. 04 (Menge / Zutat) · `src/content/recipes/br-01-weizenbrot.md:52` <a id="t-br-01-variants-03-ingredients-04"></a>

- **Aktuell:** 120 g / Starter
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-01.variants.03.ingredients.05`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Stückliste „Landbrot“ · Pos. 05 (Menge / Zutat) · `src/content/recipes/br-01-weizenbrot.md:53` <a id="t-br-01-variants-03-ingredients-05"></a>

- **Aktuell:** 11 g / Salz
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

### Schriftfeld

**`BR-01.plans.nacht.label.2`** · Valentins Text · Schriftfeld · plan, nur Desktop („Über Nacht“) · `src/content/recipes/br-01-weizenbrot.md:62` <a id="t-br-01-plans-nacht-label-2"></a>

- **Aktuell:** Über Nacht
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-01.plans.nacht.duration.2`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Schriftfeld · dauer, nur Desktop („Über Nacht“) · `src/content/recipes/br-01-weizenbrot.md:64` <a id="t-br-01-plans-nacht-duration-2"></a>

- **Aktuell:** ca. 24 h
<!-- vorschlag -->
- **Hinweise:** Bäcker-Prüfung (docs/baecker-pruefung.md), Fund 6 (missverständlich): „ca. 24 h“ zählt ab der Fütterung am Morgen, der Zeitplan läuft ab dem Vorabend (gut 36 h). So lassen oder „ab dem Morgen“ ergänzen.
- **Deine Fassung:**

**`BR-01.plans.tag.label.2`** · Valentins Text · Schriftfeld · plan, nur Desktop („An einem Tag“) · `src/content/recipes/br-01-weizenbrot.md:98` <a id="t-br-01-plans-tag-label-2"></a>

- **Aktuell:** An einem Tag
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-01.plans.tag.duration.2`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Schriftfeld · dauer, nur Desktop („An einem Tag“) · `src/content/recipes/br-01-weizenbrot.md:100` <a id="t-br-01-plans-tag-duration-2"></a>

- **Aktuell:** ca. 12 h
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-01.schriftfeld.stand-datum-der-letzten-aenderung`** · technisches Label · Schriftfeld · stand (Datum der letzten Änderung, automatisch aus Git) · `src/lib/recipeStand.ts:26` <a id="t-br-01-schriftfeld-stand-datum-der-letzten-aenderung"></a>

- **Aktuell:** 12/2026
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

### Krume

**`BR-01.krume.pain-de-campagne.foto-fehlt-noch-platzhalter`** · technisches Label · Krume · „Pain de Campagne“ · Foto fehlt noch (Platzhalter) · `src/components/PhotoPlaceholder.astro:4` <a id="t-br-01-krume-pain-de-campagne-foto-fehlt-noch-platzhalter"></a>

- **Aktuell:** foto folgt
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-01.krume.weissbrot.foto-vorgelesen`** · technisches Label · Krume · „Weißbrot“ · Foto, vorgelesen · `src/pages/rezepte/[slug].astro` <a id="t-br-01-krume-weissbrot-foto-vorgelesen"></a>

- **Aktuell:** Anschnitt von Weizenbrot
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-01.krume.landbrot.foto-vorgelesen`** · technisches Label · Krume · „Landbrot“ · Foto, vorgelesen · `src/pages/rezepte/[slug].astro` <a id="t-br-01-krume-landbrot-foto-vorgelesen"></a>

- **Aktuell:** Anschnitt von Weizenbrot
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-01.krume.pain-de-campagne.bildunterschrift-rechts`** · technisches Label · Krume · „Pain de Campagne“ · Bildunterschrift rechts · `src/pages/rezepte/[slug].astro` <a id="t-br-01-krume-pain-de-campagne-bildunterschrift-rechts"></a>

- **Aktuell:** krume vom pain de campagne
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-01.krume.weissbrot.bildunterschrift-rechts`** · technisches Label · Krume · „Weißbrot“ · Bildunterschrift rechts · `src/pages/rezepte/[slug].astro` <a id="t-br-01-krume-weissbrot-bildunterschrift-rechts"></a>

- **Aktuell:** krume vom weißbrot
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-01.krume.landbrot.bildunterschrift-rechts`** · technisches Label · Krume · „Landbrot“ · Bildunterschrift rechts · `src/pages/rezepte/[slug].astro` <a id="t-br-01-krume-landbrot-bildunterschrift-rechts"></a>

- **Aktuell:** krume vom landbrot
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

### Arbeitsplan „Über Nacht“

**`BR-01.plans.nacht.steps.01.phase`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · Phase ab 010 · `src/content/recipes/br-01-weizenbrot.md:66` <a id="t-br-01-plans-nacht-steps-01-phase"></a>

- **Aktuell:** Vorabend
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-01.plans.nacht.steps.01.text`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 010 · Arbeitsgang · `src/content/recipes/br-01-weizenbrot.md:66` <a id="t-br-01-plans-nacht-steps-01-text"></a>

- **Aktuell:** Starter aus dem Kühlschrank nehmen und füttern.
<!-- vorschlag -->
- **Vorschlag 1:** Starter aus dem Kühlschrank nehmen und im Verhältnis ‹dein Verhältnis am Vorabend› füttern.
- **Hinweise:** Bäcker-Prüfung (docs/baecker-pruefung.md), Fund 3 (erledigt): Valentin, 22.12.: Aus dem Kühlschrank direkt füttern, am Backtag morgens ein paar Stunden vorher nochmal. Die Antwort in den Fragen ist daran angeglichen, als Entwurf. Früher (missverständlich): Die Fütterung am Vorabend hat kein Verhältnis, und die Frage „Wie oft backe ich …“ sagt „abends rausstellen, morgens füttern“.
- **Deine Fassung:**

**`BR-01.plans.nacht.steps.01.duration`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 010 · Dauer · `src/content/recipes/br-01-weizenbrot.md:66` <a id="t-br-01-plans-nacht-steps-01-duration"></a>

- **Aktuell:** 5 min
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-01.plans.nacht.steps.02.phase`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · Phase ab 020 · `src/content/recipes/br-01-weizenbrot.md:67` <a id="t-br-01-plans-nacht-steps-02-phase"></a>

- **Aktuell:** Morgens
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-01.plans.nacht.steps.02.text`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 020 · Arbeitsgang · `src/content/recipes/br-01-weizenbrot.md:67` <a id="t-br-01-plans-nacht-steps-02-text"></a>

- **Aktuell:** Starter füttern, etwas mehr ansetzen als das Rezept braucht (so bleibt genug für einen frischen Starter übrig), warten bis er verdoppelt ist.
<!-- vorschlag -->
- **Vorschlag 1:** Starter füttern, etwas mehr ansetzen als das Rezept braucht (so bleibt genug für einen frischen Starter übrig), warten, bis er verdoppelt ist.
- **Vorschlag 2:** Starter füttern, bei mir je ‹deine Menge› g Starter, Mehl und Wasser. Das ist etwas mehr, als das Rezept braucht, so bleibt genug für einen frischen Starter übrig. Warten, bis er verdoppelt ist.
- **Hinweise:** Bäcker-Prüfung (docs/baecker-pruefung.md), Lücke 4 (fehlt): Unklar, wie viel Starter man ansetzt (das Rezept braucht 120 g). Vorschlag: ein Halbsatz wie „je 50 g“ bei „etwas mehr ansetzen“. · Textvorschlag, Grund (Grammatik): Vor „bis“ fehlt ein Komma („warten, bis er verdoppelt ist“).
- **Deine Fassung:**

**`BR-01.plans.nacht.steps.02.duration`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 020 · Dauer · `src/content/recipes/br-01-weizenbrot.md:67` <a id="t-br-01-plans-nacht-steps-02-duration"></a>

- **Aktuell:** 3–6 h
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-01.plans.nacht.steps.03.phase`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · Phase ab 030 · `src/content/recipes/br-01-weizenbrot.md:68` <a id="t-br-01-plans-nacht-steps-03-phase"></a>

- **Aktuell:** Mittags
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-01.plans.nacht.steps.03.text`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 030 · Arbeitsgang · `src/content/recipes/br-01-weizenbrot.md:68` <a id="t-br-01-plans-nacht-steps-03-text"></a>

- **Aktuell:** Mehl und Wasser mischen und ruhen lassen (Autolyse). Starter und Salz kommen noch nicht dazu.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-01.plans.nacht.steps.03.duration`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 030 · Dauer · `src/content/recipes/br-01-weizenbrot.md:68` <a id="t-br-01-plans-nacht-steps-03-duration"></a>

- **Aktuell:** 45 min
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-01.plans.nacht.steps.03.note`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 030 · Randnotiz · `src/content/recipes/br-01-weizenbrot.md:68` <a id="t-br-01-plans-nacht-steps-03-note"></a>

- **Aktuell:** autolyse lasse ich meistens weg. starter kommt bei mir direkt mit rein.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-01.plans.nacht.steps.04.text`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 040 · Arbeitsgang · `src/content/recipes/br-01-weizenbrot.md:69` <a id="t-br-01-plans-nacht-steps-04-text"></a>

- **Aktuell:** Starter einarbeiten und 30 min ruhen lassen.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-01.plans.nacht.steps.04.duration`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 040 · Dauer · `src/content/recipes/br-01-weizenbrot.md:69` <a id="t-br-01-plans-nacht-steps-04-duration"></a>

- **Aktuell:** 30 min
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-01.plans.nacht.steps.05.text`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 050 · Arbeitsgang · `src/content/recipes/br-01-weizenbrot.md:70` <a id="t-br-01-plans-nacht-steps-05-text"></a>

- **Aktuell:** Salz einarbeiten und 30 min ruhen lassen.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-01.plans.nacht.steps.05.duration`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 050 · Dauer · `src/content/recipes/br-01-weizenbrot.md:70` <a id="t-br-01-plans-nacht-steps-05-duration"></a>

- **Aktuell:** 30 min
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-01.plans.nacht.steps.05.note`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 050 · Randnotiz · `src/content/recipes/br-01-weizenbrot.md:70` <a id="t-br-01-plans-nacht-steps-05-note"></a>

- **Aktuell:** das salz gebe ich meistens direkt vor dem ersten falten dazu. das verteilt sich dann schon.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-01.plans.nacht.steps.06.phase`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · Phase ab 060 · `src/content/recipes/br-01-weizenbrot.md:71` <a id="t-br-01-plans-nacht-steps-06-phase"></a>

- **Aktuell:** Nachmittags
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-01.plans.nacht.steps.06.text`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 060 · Arbeitsgang · `src/content/recipes/br-01-weizenbrot.md:71` <a id="t-br-01-plans-nacht-steps-06-text"></a>

- **Aktuell:** Stockgare mit 3–4 Runden Dehnen und Falten im Abstand von 30 min, pro Runde 4 Züge. Dann weiter gehen lassen bis etwa +50 % Volumen, der Teig ist gewölbt und hat Blasen am Rand. Ab dem Starter gerechnet sind das etwa 5–6 h.
<!-- vorschlag -->
- **Hinweise:** Bäcker-Prüfung (docs/baecker-pruefung.md), Fund 1 (missverständlich): Bei keiner Zeit steht, bei welcher Küchentemperatur sie gilt. Vorschlag: ein Satz für alle Rezepte, „Meine Zeiten gelten bei etwa ‹x› °C in der Küche“.
- **Deine Fassung:**

**`BR-01.plans.nacht.steps.06.duration`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 060 · Dauer · `src/content/recipes/br-01-weizenbrot.md:71` <a id="t-br-01-plans-nacht-steps-06-duration"></a>

- **Aktuell:** 4–5 h
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-01.plans.nacht.steps.06.note`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 060 · Randnotiz · `src/content/recipes/br-01-weizenbrot.md:71` <a id="t-br-01-plans-nacht-steps-06-note"></a>

- **Aktuell:** meistens ist die erste runde nur dehnen, danach mache ich coil folds, je nachdem wie weit der teig schon ist.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-01.plans.nacht.steps.07.phase`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · Phase ab 070 · `src/content/recipes/br-01-weizenbrot.md:72` <a id="t-br-01-plans-nacht-steps-07-phase"></a>

- **Aktuell:** Abends
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-01.plans.nacht.steps.07.text`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 070 · Arbeitsgang · `src/content/recipes/br-01-weizenbrot.md:72` <a id="t-br-01-plans-nacht-steps-07-text"></a>

- **Aktuell:** Vorformen und 20 min offen ruhen lassen. Dann falten, aufrollen und mit der Naht nach unten auf der unbemehlten Fläche zu dir ziehen, bis die Oberfläche straff ist. Mit der Naht nach oben in den bemehlten Gärkorb legen. Dann den Teig im Wechsel von links und von rechts über die Naht ziehen.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-01.plans.nacht.steps.07.duration`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 070 · Dauer · `src/content/recipes/br-01-weizenbrot.md:72` <a id="t-br-01-plans-nacht-steps-07-duration"></a>

- **Aktuell:** 40 min
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-01.plans.nacht.steps.07.note`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 070 · Randnotiz · `src/content/recipes/br-01-weizenbrot.md:72` <a id="t-br-01-plans-nacht-steps-07-note"></a>

- **Aktuell:** gärkorb großzügig bemehlen
<!-- vorschlag -->
- **Hinweise:** Bäcker-Prüfung (docs/baecker-pruefung.md), Fund 31 (Geschmackssache): Reismehl, Roggenmehl oder Stärke kleben weniger als Weizenmehl; den Topf zu bemehlen ist unüblich. So lassen.
- **Deine Fassung:**

**`BR-01.plans.nacht.steps.08.text`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 080 · Arbeitsgang · `src/content/recipes/br-01-weizenbrot.md:73` <a id="t-br-01-plans-nacht-steps-08-text"></a>

- **Aktuell:** Abgedeckt in den Kühlschrank.
<!-- vorschlag -->
- **Vorschlag 1:** Abgedeckt in den Kühlschrank. Meiner hat ‹deine Kühlschrank-Temperatur› °C.
- **Hinweise:** Bäcker-Prüfung (docs/baecker-pruefung.md), Fund 7 (Geschmackssache): Der Kühlschrank hat keine Temperatur. Höchstens eine Randnotiz „mein kühlschrank hat ‹x› °C“.
- **Deine Fassung:**

**`BR-01.plans.nacht.steps.08.duration`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 080 · Dauer · `src/content/recipes/br-01-weizenbrot.md:73` <a id="t-br-01-plans-nacht-steps-08-duration"></a>

- **Aktuell:** 12–14 h
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-01.plans.nacht.steps.09.phase`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · Phase ab 090 · `src/content/recipes/br-01-weizenbrot.md:74` <a id="t-br-01-plans-nacht-steps-09-phase"></a>

- **Aktuell:** Tag 2
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-01.plans.nacht.steps.09.text`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 090 · Arbeitsgang (Backschritt, bekommt bei anderer Menge den Zusatz aus „Überall“) · `src/content/recipes/br-01-weizenbrot.md:74` <a id="t-br-01-plans-nacht-steps-09-text"></a>

- **Aktuell:** Topf 50 min bei 250 °C vorheizen. Den Teig direkt aus dem Kühlschrank stürzen, leicht bemehlen und oben etwa 1 cm tief schräg einschneiden. 20 min mit Deckel bei 250 °C, dann 20–25 min ohne Deckel bei 220 °C.
<!-- vorschlag -->
- **Hinweise:** Bäcker-Prüfung (docs/baecker-pruefung.md), Fund 8 (Geschmackssache): Einschneiden im heißen Topf; bei 1,5× ist der 3-l-Topf zu klein (Vorschlag: zusätzlich „größerer topf“); 50 min Vorheizen sind reichlich.
- **Deine Fassung:**

**`BR-01.plans.nacht.steps.09.duration`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 090 · Dauer · `src/content/recipes/br-01-weizenbrot.md:74` <a id="t-br-01-plans-nacht-steps-09-duration"></a>

- **Aktuell:** 1,5 h
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-01.plans.nacht.steps.10.text`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 100 · Arbeitsgang · `src/content/recipes/br-01-weizenbrot.md:75` <a id="t-br-01-plans-nacht-steps-10-text"></a>

- **Aktuell:** Mindestens 2 h auf dem Gitter auskühlen lassen.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-01.plans.nacht.steps.10.duration`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 100 · Dauer · `src/content/recipes/br-01-weizenbrot.md:75` <a id="t-br-01-plans-nacht-steps-10-duration"></a>

- **Aktuell:** 2 h
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

### Arbeitsplan „An einem Tag“

**`BR-01.plans.tag.steps.01.phase`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · Phase ab 010 · `src/content/recipes/br-01-weizenbrot.md:102` <a id="t-br-01-plans-tag-steps-01-phase"></a>

- **Aktuell:** Morgens
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-01.plans.tag.steps.01.text`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · 010 · Arbeitsgang · `src/content/recipes/br-01-weizenbrot.md:102` <a id="t-br-01-plans-tag-steps-01-text"></a>

- **Aktuell:** Starter füttern, etwas mehr ansetzen als das Rezept braucht (so bleibt genug für einen frischen Starter übrig), warten bis er verdoppelt ist.
<!-- vorschlag -->
- **Vorschlag 1:** Starter füttern, etwas mehr ansetzen als das Rezept braucht (so bleibt genug für einen frischen Starter übrig), warten, bis er verdoppelt ist. War er länger im Kühlschrank, füttere ich ihn am Vorabend schon einmal.
- **Vorschlag 2:** Starter füttern, bei mir je ‹deine Menge› g Starter, Mehl und Wasser. Das ist etwas mehr, als das Rezept braucht, so bleibt genug für einen frischen Starter übrig. Warten, bis er verdoppelt ist. War er länger im Kühlschrank, füttere ich ihn am Vorabend schon einmal.
- **Hinweise:** Bäcker-Prüfung (docs/baecker-pruefung.md), Fund 2 (missverständlich): Im Plan „An einem Tag“ fehlt die Fütterung am Vorabend; ein Starter direkt aus dem Kühlschrank verdoppelt in 3–6 h oft nicht. · Bäcker-Prüfung (docs/baecker-pruefung.md), Lücke 4 (fehlt): Unklar, wie viel Starter man ansetzt (das Rezept braucht 120 g). Vorschlag: ein Halbsatz wie „je 50 g“ bei „etwas mehr ansetzen“. · Textvorschlag, Grund (Grammatik): Vor „bis“ fehlt ein Komma („warten, bis er verdoppelt ist“).
- **Deine Fassung:**

**`BR-01.plans.tag.steps.01.duration`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · 010 · Dauer · `src/content/recipes/br-01-weizenbrot.md:102` <a id="t-br-01-plans-tag-steps-01-duration"></a>

- **Aktuell:** 3–6 h
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-01.plans.tag.steps.02.phase`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · Phase ab 020 · `src/content/recipes/br-01-weizenbrot.md:103` <a id="t-br-01-plans-tag-steps-02-phase"></a>

- **Aktuell:** Mittags
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-01.plans.tag.steps.02.text`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · 020 · Arbeitsgang · `src/content/recipes/br-01-weizenbrot.md:103` <a id="t-br-01-plans-tag-steps-02-text"></a>

- **Aktuell:** Mehl und Wasser mischen und ruhen lassen (Autolyse). Starter und Salz kommen noch nicht dazu.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-01.plans.tag.steps.02.duration`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · 020 · Dauer · `src/content/recipes/br-01-weizenbrot.md:103` <a id="t-br-01-plans-tag-steps-02-duration"></a>

- **Aktuell:** 45 min
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-01.plans.tag.steps.02.note`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · 020 · Randnotiz · `src/content/recipes/br-01-weizenbrot.md:103` <a id="t-br-01-plans-tag-steps-02-note"></a>

- **Aktuell:** autolyse lasse ich meistens weg. starter kommt bei mir direkt mit rein.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-01.plans.tag.steps.03.text`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · 030 · Arbeitsgang · `src/content/recipes/br-01-weizenbrot.md:104` <a id="t-br-01-plans-tag-steps-03-text"></a>

- **Aktuell:** Starter einarbeiten und 30 min ruhen lassen.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-01.plans.tag.steps.03.duration`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · 030 · Dauer · `src/content/recipes/br-01-weizenbrot.md:104` <a id="t-br-01-plans-tag-steps-03-duration"></a>

- **Aktuell:** 30 min
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-01.plans.tag.steps.04.text`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · 040 · Arbeitsgang · `src/content/recipes/br-01-weizenbrot.md:105` <a id="t-br-01-plans-tag-steps-04-text"></a>

- **Aktuell:** Salz einarbeiten und 30 min ruhen lassen.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-01.plans.tag.steps.04.duration`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · 040 · Dauer · `src/content/recipes/br-01-weizenbrot.md:105` <a id="t-br-01-plans-tag-steps-04-duration"></a>

- **Aktuell:** 30 min
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-01.plans.tag.steps.04.note`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · 040 · Randnotiz · `src/content/recipes/br-01-weizenbrot.md:105` <a id="t-br-01-plans-tag-steps-04-note"></a>

- **Aktuell:** das salz gebe ich meistens direkt vor dem ersten falten dazu. das verteilt sich dann schon.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-01.plans.tag.steps.05.phase`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · Phase ab 050 · `src/content/recipes/br-01-weizenbrot.md:106` <a id="t-br-01-plans-tag-steps-05-phase"></a>

- **Aktuell:** Nachmittags
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-01.plans.tag.steps.05.text`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · 050 · Arbeitsgang · `src/content/recipes/br-01-weizenbrot.md:106` <a id="t-br-01-plans-tag-steps-05-text"></a>

- **Aktuell:** Stockgare mit 3–4 Runden Dehnen und Falten im Abstand von 30 min, pro Runde 4 Züge. Dann weiter gehen lassen bis etwa +50 % Volumen, der Teig ist gewölbt und hat Blasen am Rand. Ab dem Starter gerechnet sind das etwa 5–6 h.
<!-- vorschlag -->
- **Hinweise:** Bäcker-Prüfung (docs/baecker-pruefung.md), Fund 1 (missverständlich): Bei keiner Zeit steht, bei welcher Küchentemperatur sie gilt. Vorschlag: ein Satz für alle Rezepte, „Meine Zeiten gelten bei etwa ‹x› °C in der Küche“.
- **Deine Fassung:**

**`BR-01.plans.tag.steps.05.duration`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · 050 · Dauer · `src/content/recipes/br-01-weizenbrot.md:106` <a id="t-br-01-plans-tag-steps-05-duration"></a>

- **Aktuell:** 4–5 h
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-01.plans.tag.steps.05.note`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · 050 · Randnotiz · `src/content/recipes/br-01-weizenbrot.md:106` <a id="t-br-01-plans-tag-steps-05-note"></a>

- **Aktuell:** meistens ist die erste runde nur dehnen, danach mache ich coil folds, je nachdem wie weit der teig schon ist.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-01.plans.tag.steps.06.phase`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · Phase ab 060 · `src/content/recipes/br-01-weizenbrot.md:107` <a id="t-br-01-plans-tag-steps-06-phase"></a>

- **Aktuell:** Abends
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-01.plans.tag.steps.06.text`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · 060 · Arbeitsgang · `src/content/recipes/br-01-weizenbrot.md:107` <a id="t-br-01-plans-tag-steps-06-text"></a>

- **Aktuell:** Vorformen und 20 min offen ruhen lassen. Dann falten, aufrollen und mit der Naht nach unten auf der unbemehlten Fläche zu dir ziehen, bis die Oberfläche straff ist. Mit der Naht nach oben in den bemehlten Gärkorb legen. Dann den Teig im Wechsel von links und von rechts über die Naht ziehen.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-01.plans.tag.steps.06.duration`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · 060 · Dauer · `src/content/recipes/br-01-weizenbrot.md:107` <a id="t-br-01-plans-tag-steps-06-duration"></a>

- **Aktuell:** 40 min
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-01.plans.tag.steps.06.note`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · 060 · Randnotiz · `src/content/recipes/br-01-weizenbrot.md:107` <a id="t-br-01-plans-tag-steps-06-note"></a>

- **Aktuell:** gärkorb großzügig bemehlen
<!-- vorschlag -->
- **Hinweise:** Bäcker-Prüfung (docs/baecker-pruefung.md), Fund 31 (Geschmackssache): Reismehl, Roggenmehl oder Stärke kleben weniger als Weizenmehl; den Topf zu bemehlen ist unüblich. So lassen.
- **Deine Fassung:**

**`BR-01.plans.tag.steps.07.text`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · 070 · Arbeitsgang · `src/content/recipes/br-01-weizenbrot.md:108` <a id="t-br-01-plans-tag-steps-07-text"></a>

- **Aktuell:** Stückgare im Gärkorb, bis eine Delle bei der Fingerprobe langsam zurückfedert.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-01.plans.tag.steps.07.duration`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · 070 · Dauer · `src/content/recipes/br-01-weizenbrot.md:108` <a id="t-br-01-plans-tag-steps-07-duration"></a>

- **Aktuell:** 1–1,5 h
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-01.plans.tag.steps.08.text`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · 080 · Arbeitsgang · `src/content/recipes/br-01-weizenbrot.md:109` <a id="t-br-01-plans-tag-steps-08-text"></a>

- **Aktuell:** Topf 50 min bei 250 °C vorheizen (Start noch während der Stückgare).
<!-- vorschlag -->
- **Hinweise:** Bäcker-Prüfung (docs/baecker-pruefung.md), Fund 8 (Geschmackssache): Einschneiden im heißen Topf; bei 1,5× ist der 3-l-Topf zu klein (Vorschlag: zusätzlich „größerer topf“); 50 min Vorheizen sind reichlich.
- **Deine Fassung:**

**`BR-01.plans.tag.steps.08.duration`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · 080 · Dauer · `src/content/recipes/br-01-weizenbrot.md:109` <a id="t-br-01-plans-tag-steps-08-duration"></a>

- **Aktuell:** 50 min
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-01.plans.tag.steps.09.text`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · 090 · Arbeitsgang (Backschritt, bekommt bei anderer Menge den Zusatz aus „Überall“) · `src/content/recipes/br-01-weizenbrot.md:110` <a id="t-br-01-plans-tag-steps-09-text"></a>

- **Aktuell:** Den Teig stürzen, leicht bemehlen und oben etwa 1 cm tief schräg einschneiden. 20 min mit Deckel bei 250 °C, dann 20–25 min ohne Deckel bei 220 °C.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-01.plans.tag.steps.09.duration`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · 090 · Dauer · `src/content/recipes/br-01-weizenbrot.md:110` <a id="t-br-01-plans-tag-steps-09-duration"></a>

- **Aktuell:** 40–45 min
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-01.plans.tag.steps.10.text`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · 100 · Arbeitsgang · `src/content/recipes/br-01-weizenbrot.md:111` <a id="t-br-01-plans-tag-steps-10-text"></a>

- **Aktuell:** Mindestens 2 h auf dem Gitter auskühlen lassen.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-01.plans.tag.steps.10.duration`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · 100 · Dauer · `src/content/recipes/br-01-weizenbrot.md:111` <a id="t-br-01-plans-tag-steps-10-duration"></a>

- **Aktuell:** 2 h
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

### Zeitplan „Über Nacht“

**`BR-01.plans.nacht.schedule.start`** · technisches Label · Zeitplan „Über Nacht“ · Tagesnamen unter der Leiste (aus dem Start vorabend 21:00) · `src/content/recipes/br-01-weizenbrot.md:77` <a id="t-br-01-plans-nacht-schedule-start"></a>

- **Aktuell:** vorabend / tag 1 / tag 2
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-01.plans.nacht.schedule.segments.01`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „Über Nacht“ · Abschnitt 1 (Name / Dauer) · `src/content/recipes/br-01-weizenbrot.md:79` <a id="t-br-01-plans-nacht-schedule-segments-01"></a>

- **Aktuell:** starter / über nacht
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-01.plans.nacht.schedule.segments.02`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „Über Nacht“ · Abschnitt 2 (Name / Dauer) · `src/content/recipes/br-01-weizenbrot.md:80` <a id="t-br-01-plans-nacht-schedule-segments-02"></a>

- **Aktuell:** starter / 3–6 h
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-01.plans.nacht.schedule.segments.03`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „Über Nacht“ · Abschnitt 3 (Name / Dauer) · `src/content/recipes/br-01-weizenbrot.md:81` <a id="t-br-01-plans-nacht-schedule-segments-03"></a>

- **Aktuell:** autolyse / 45 min
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-01.plans.nacht.schedule.segments.04`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „Über Nacht“ · Abschnitt 4 (Name / Dauer) · `src/content/recipes/br-01-weizenbrot.md:82` <a id="t-br-01-plans-nacht-schedule-segments-04"></a>

- **Aktuell:** stockgare / 5–6 h
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-01.plans.nacht.schedule.segments.05`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „Über Nacht“ · Abschnitt 5 (Name / Dauer) · `src/content/recipes/br-01-weizenbrot.md:83` <a id="t-br-01-plans-nacht-schedule-segments-05"></a>

- **Aktuell:** formen / 40 min
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-01.plans.nacht.schedule.segments.06`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „Über Nacht“ · Abschnitt 6 (Name / Dauer) · `src/content/recipes/br-01-weizenbrot.md:84` <a id="t-br-01-plans-nacht-schedule-segments-06"></a>

- **Aktuell:** kühlschrank / 12–14 h
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-01.plans.nacht.schedule.segments.07`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „Über Nacht“ · Abschnitt 7 (Name / Dauer) · `src/content/recipes/br-01-weizenbrot.md:85` <a id="t-br-01-plans-nacht-schedule-segments-07"></a>

- **Aktuell:** ofen / 40–45 min
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-01.plans.nacht.schedule.segments.08`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „Über Nacht“ · Abschnitt 8 (Name / Dauer) · `src/content/recipes/br-01-weizenbrot.md:86` <a id="t-br-01-plans-nacht-schedule-segments-08"></a>

- **Aktuell:** auskühlen / 2 h
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-01.plans.nacht.schedule.notes.01`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „Über Nacht“ · Handgriff 1 · `src/content/recipes/br-01-weizenbrot.md:89` <a id="t-br-01-plans-nacht-schedule-notes-01"></a>

- **Aktuell:** starter raus, füttern
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-01.plans.nacht.schedule.notes.02`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „Über Nacht“ · Handgriff 2 · `src/content/recipes/br-01-weizenbrot.md:90` <a id="t-br-01-plans-nacht-schedule-notes-02"></a>

- **Aktuell:** nochmal füttern
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-01.plans.nacht.schedule.notes.03`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „Über Nacht“ · Handgriff 3 · `src/content/recipes/br-01-weizenbrot.md:91` <a id="t-br-01-plans-nacht-schedule-notes-03"></a>

- **Aktuell:** mehl + wasser mischen
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-01.plans.nacht.schedule.notes.04`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „Über Nacht“ · Handgriff 4 · `src/content/recipes/br-01-weizenbrot.md:92` <a id="t-br-01-plans-nacht-schedule-notes-04"></a>

- **Aktuell:** starter + salz rein
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-01.plans.nacht.schedule.notes.05`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „Über Nacht“ · Handgriff 5 · `src/content/recipes/br-01-weizenbrot.md:93` <a id="t-br-01-plans-nacht-schedule-notes-05"></a>

- **Aktuell:** dehnen & falten
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-01.plans.nacht.schedule.notes.06`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „Über Nacht“ · Handgriff 6 · `src/content/recipes/br-01-weizenbrot.md:94` <a id="t-br-01-plans-nacht-schedule-notes-06"></a>

- **Aktuell:** formen
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-01.plans.nacht.schedule.notes.07`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „Über Nacht“ · Handgriff 7 · `src/content/recipes/br-01-weizenbrot.md:95` <a id="t-br-01-plans-nacht-schedule-notes-07"></a>

- **Aktuell:** ofen vorheizen
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-01.plans.nacht.schedule.notes.08`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „Über Nacht“ · Handgriff 8 · `src/content/recipes/br-01-weizenbrot.md:96` <a id="t-br-01-plans-nacht-schedule-notes-08"></a>

- **Aktuell:** einschneiden, ab in den ofen
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

### Zeitplan „An einem Tag“

**`BR-01.plans.tag.schedule.start`** · technisches Label · Zeitplan „An einem Tag“ · Tagesnamen unter der Leiste (aus dem Start tag 1 09:30) · `src/content/recipes/br-01-weizenbrot.md:113` <a id="t-br-01-plans-tag-schedule-start"></a>

- **Aktuell:** tag 1
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-01.plans.tag.schedule.segments.01`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „An einem Tag“ · Abschnitt 1 (Name / Dauer) · `src/content/recipes/br-01-weizenbrot.md:115` <a id="t-br-01-plans-tag-schedule-segments-01"></a>

- **Aktuell:** starter / 3–6 h
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-01.plans.tag.schedule.segments.02`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „An einem Tag“ · Abschnitt 2 (Name / Dauer) · `src/content/recipes/br-01-weizenbrot.md:116` <a id="t-br-01-plans-tag-schedule-segments-02"></a>

- **Aktuell:** autolyse / 45 min
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-01.plans.tag.schedule.segments.03`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „An einem Tag“ · Abschnitt 3 (Name / Dauer) · `src/content/recipes/br-01-weizenbrot.md:117` <a id="t-br-01-plans-tag-schedule-segments-03"></a>

- **Aktuell:** stockgare / 5–6 h
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-01.plans.tag.schedule.segments.04`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „An einem Tag“ · Abschnitt 4 (Name / Dauer) · `src/content/recipes/br-01-weizenbrot.md:118` <a id="t-br-01-plans-tag-schedule-segments-04"></a>

- **Aktuell:** formen / 40 min
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-01.plans.tag.schedule.segments.05`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „An einem Tag“ · Abschnitt 5 (Name / Dauer) · `src/content/recipes/br-01-weizenbrot.md:119` <a id="t-br-01-plans-tag-schedule-segments-05"></a>

- **Aktuell:** stückgare / 1–1,5 h
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-01.plans.tag.schedule.segments.06`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „An einem Tag“ · Abschnitt 6 (Name / Dauer) · `src/content/recipes/br-01-weizenbrot.md:120` <a id="t-br-01-plans-tag-schedule-segments-06"></a>

- **Aktuell:** ofen / 40–45 min
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-01.plans.tag.schedule.segments.07`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „An einem Tag“ · Abschnitt 7 (Name / Dauer) · `src/content/recipes/br-01-weizenbrot.md:121` <a id="t-br-01-plans-tag-schedule-segments-07"></a>

- **Aktuell:** auskühlen / 2 h
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-01.plans.tag.schedule.notes.01`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „An einem Tag“ · Handgriff 1 · `src/content/recipes/br-01-weizenbrot.md:124` <a id="t-br-01-plans-tag-schedule-notes-01"></a>

- **Aktuell:** starter füttern
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-01.plans.tag.schedule.notes.02`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „An einem Tag“ · Handgriff 2 · `src/content/recipes/br-01-weizenbrot.md:125` <a id="t-br-01-plans-tag-schedule-notes-02"></a>

- **Aktuell:** mehl + wasser mischen
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-01.plans.tag.schedule.notes.03`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „An einem Tag“ · Handgriff 3 · `src/content/recipes/br-01-weizenbrot.md:126` <a id="t-br-01-plans-tag-schedule-notes-03"></a>

- **Aktuell:** starter + salz rein
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-01.plans.tag.schedule.notes.04`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „An einem Tag“ · Handgriff 4 · `src/content/recipes/br-01-weizenbrot.md:127` <a id="t-br-01-plans-tag-schedule-notes-04"></a>

- **Aktuell:** dehnen & falten
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-01.plans.tag.schedule.notes.05`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „An einem Tag“ · Handgriff 5 · `src/content/recipes/br-01-weizenbrot.md:128` <a id="t-br-01-plans-tag-schedule-notes-05"></a>

- **Aktuell:** formen
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-01.plans.tag.schedule.notes.06`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „An einem Tag“ · Handgriff 6 · `src/content/recipes/br-01-weizenbrot.md:129` <a id="t-br-01-plans-tag-schedule-notes-06"></a>

- **Aktuell:** ofen vorheizen
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-01.plans.tag.schedule.notes.07`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „An einem Tag“ · Handgriff 7 · `src/content/recipes/br-01-weizenbrot.md:130` <a id="t-br-01-plans-tag-schedule-notes-07"></a>

- **Aktuell:** einschneiden, ab in den ofen
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

### PDF-Bereich

**`BR-01.pdf-bereich.vorschaubild-vorgelesen`** · technisches Label · PDF-Bereich · Vorschaubild, vorgelesen · `src/pages/rezepte/[slug].astro:362` <a id="t-br-01-pdf-bereich-vorschaubild-vorgelesen"></a>

- **Aktuell:** Vorschau: erste Seite des Rezept-PDFs Weizenbrot
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

### Knopf zur FAQ der Startseite (Seitenleiste, mobil nach dem Arbeitsplan)

**`BR-01.knopf-zur-faq-der-startseite`** · technisches Label · Knopf zur FAQ der Startseite (Seitenleiste, mobil nach dem Arbeitsplan) · `src/components/LessonsLink.astro` <a id="t-br-01-knopf-zur-faq-der-startseite"></a>

- **Aktuell:** ? / Noch Fragen? →
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

### Weitere Texte aus dem Build (Zeichnungen, vorgelesene Texte)

**`BR-01.extra.20-25-min-ohne-deckel`** · technisches Label · sichtbar · bei „Arbeitsplan“ · Quelle nicht gefunden <a id="t-br-01-extra-20-25-min-ohne-deckel"></a>

- **Aktuell:** 20–25 min, ohne deckel
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

## BR-02 Vollkornbrot

160 Texte: 8 Valentins Text, 129 Entwurf, 23 technisches Label.

Notizen im Code, die für viele Entwürfe dieser Seite gelten (englisch, wörtlich):

- 2026-12-20 (order point 3): the fold sentence is a margin note now (Valentin's words). TODO(valentin): draft, the Vernähen sentence ("Dann den Teig im Wechsel von links und von rechts über die Naht ziehen.", Valentin 2026-12-20, also at the round basket) and its pdf word in the shaping step.
- Entwurf aus incoming/rezepte-sauerteig.md (Grundablauf Laib), pdf lines: TODO(valentin): prüfen

### Browser-Tab, Suchmaschinen und Link-Vorschau

**`BR-02.browser-tab-und-link-vorschau.titel`** · technisches Label · Browser-Tab und Link-Vorschau · Titel · `src/layouts/BaseLayout.astro` <a id="t-br-02-browser-tab-und-link-vorschau-titel"></a>

- **Aktuell:** Vollkornbrot · pH4
<!-- vorschlag -->
- **Hinweise:** Bäcker-Prüfung (docs/baecker-pruefung.md), Fund 9 (missverständlich): Nach den Leitsätzen heißt ein Brot erst ab 90 % Vollkorn „Vollkornbrot“, hier 55 %. So lassen oder z. B. „Vollkorn-Mischbrot“.
- **Deine Fassung:**

**`BR-02.subtitle`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Suchmaschinen und Link-Vorschau · Beschreibung · `src/content/recipes/br-02-vollkornbrot.md:4` <a id="t-br-02-subtitle"></a>

- **Aktuell:** Saftige Krume und volles Getreidearoma. Ein Brot, das lange satt hält und tagelang frisch bleibt.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-02.link-vorschau-bild.code-titel-zeile`** · technisches Label · Link-Vorschau-Bild · Code / Titel / Zeile · `src/pages/og/[slug].astro` <a id="t-br-02-link-vorschau-bild-code-titel-zeile"></a>

- **Aktuell:** BR-02 / Vollkornbrot / BR-02 · über nacht · ca. 23 h
<!-- vorschlag -->
- **Hinweise:** Bäcker-Prüfung (docs/baecker-pruefung.md), Fund 9 (missverständlich): Nach den Leitsätzen heißt ein Brot erst ab 90 % Vollkorn „Vollkornbrot“, hier 55 %. So lassen oder z. B. „Vollkorn-Mischbrot“.
- **Deine Fassung:**

### Hero

**`BR-02.code`** · technisches Label · Hero · Code · `src/content/recipes/br-02-vollkornbrot.md:2` <a id="t-br-02-code"></a>

- **Aktuell:** BR-02
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-02.title`** · Valentins Text · Hero · Titel (auch Navigation, Rezeptliste, Schriftfeld) · `src/content/recipes/br-02-vollkornbrot.md:3` <a id="t-br-02-title"></a>

- **Aktuell:** Vollkornbrot
<!-- vorschlag -->
- **Vorschlag 1:** Vollkorn-Mischbrot
- **Hinweise:** Bäcker-Prüfung (docs/baecker-pruefung.md), Fund 9 (missverständlich): Nach den Leitsätzen heißt ein Brot erst ab 90 % Vollkorn „Vollkornbrot“, hier 55 %. So lassen oder z. B. „Vollkorn-Mischbrot“.
- **Deine Fassung:**

**`BR-02.subtitle.2`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Hero · Untertitel · `src/content/recipes/br-02-vollkornbrot.md:4` <a id="t-br-02-subtitle-2"></a>

- **Aktuell:** Saftige Krume und volles Getreidearoma. Ein Brot, das lange satt hält und tagelang frisch bleibt.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-02.plans.nacht.duration`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Hero · Zeile unter dem Untertitel, Plan „Über Nacht“ · `src/content/recipes/br-02-vollkornbrot.md:88` <a id="t-br-02-plans-nacht-duration"></a>

- **Aktuell:** ca. 23 h
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-02.plans.tag.duration`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Hero · Zeile unter dem Untertitel, Plan „An einem Tag“ · `src/content/recipes/br-02-vollkornbrot.md:124` <a id="t-br-02-plans-tag-duration"></a>

- **Aktuell:** ca. 11 h
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-02.hero.foto-vorgelesen`** · technisches Label · Hero · Foto, vorgelesen · `src/pages/rezepte/[slug].astro` <a id="t-br-02-hero-foto-vorgelesen"></a>

- **Aktuell:** Vollkornbrot, Dunkel mit Weizen + Dinkel
<!-- vorschlag -->
- **Hinweise:** Bäcker-Prüfung (docs/baecker-pruefung.md), Fund 9 (missverständlich): Nach den Leitsätzen heißt ein Brot erst ab 90 % Vollkorn „Vollkornbrot“, hier 55 %. So lassen oder z. B. „Vollkorn-Mischbrot“.
- **Deine Fassung:**

**`BR-02.hero.dunkel-mit-weizen.foto-fehlt-noch-platzhalter`** · technisches Label · Hero · „Dunkel mit Weizen“ · Foto fehlt noch (Platzhalter) · `src/components/PhotoPlaceholder.astro:4` <a id="t-br-02-hero-dunkel-mit-weizen-foto-fehlt-noch-platzhalter"></a>

- **Aktuell:** foto folgt
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-02.hero.hell-mit-weizen-dinkel.foto-fehlt-noch-platzhalter`** · technisches Label · Hero · „Hell mit Weizen + Dinkel“ · Foto fehlt noch (Platzhalter) · `src/components/PhotoPlaceholder.astro:4` <a id="t-br-02-hero-hell-mit-weizen-dinkel-foto-fehlt-noch-platzhalter"></a>

- **Aktuell:** foto folgt
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-02.hero.hell-mit-weizen.foto-fehlt-noch-platzhalter`** · technisches Label · Hero · „Hell mit Weizen“ · Foto fehlt noch (Platzhalter) · `src/components/PhotoPlaceholder.astro:4` <a id="t-br-02-hero-hell-mit-weizen-foto-fehlt-noch-platzhalter"></a>

- **Aktuell:** foto folgt
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-02.loaf.lengthcm+loaf.widthcm`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Hero · Maßlinie · `src/content/recipes/br-02-vollkornbrot.md:6` <a id="t-br-02-loaf-lengthcm-loaf-widthcm"></a>

- **Aktuell:** ca. 25 × 20 cm, höhe ca. 10 cm
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-02.hero.masslinie-vorgelesen`** · Entwurf: Neutraler Satz, von Claude ohne Vorlage geschrieben. · Hero · Maßlinie, vorgelesen · `src/pages/rezepte/[slug].astro:153` <a id="t-br-02-hero-masslinie-vorgelesen"></a>

- **Aktuell:** Laib etwa 25 cm lang, 20 cm breit und etwa 10 cm hoch
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

### Umschalter mehl „basis“

**`BR-02.variantaxes.basis.options.01`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Umschalter mehl „basis“ · Option 1 (Name / Mehle, Name ist Arbeitstitel) · `src/content/recipes/br-02-vollkornbrot.md:16` <a id="t-br-02-variantaxes-basis-options-01"></a>

- **Aktuell:** Hell / T65/T55/550 S-Fit
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-02.variantaxes.basis.options.02`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Umschalter mehl „basis“ · Option 2 (Name / Mehle, Name ist Arbeitstitel) · `src/content/recipes/br-02-vollkornbrot.md:17` <a id="t-br-02-variantaxes-basis-options-02"></a>

- **Aktuell:** Dunkel / 1050
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

### Umschalter mehl „vollkorn“

**`BR-02.variantaxes.vollkorn.options.01`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Umschalter mehl „vollkorn“ · Option 1 (Name / Mehle, Name ist Arbeitstitel) · `src/content/recipes/br-02-vollkornbrot.md:21` <a id="t-br-02-variantaxes-vollkorn-options-01"></a>

- **Aktuell:** Weizen / Weizenvollkorn
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-02.variantaxes.vollkorn.options.02`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Umschalter mehl „vollkorn“ · Option 2 (Name / Mehle, Name ist Arbeitstitel) · `src/content/recipes/br-02-vollkornbrot.md:22` <a id="t-br-02-variantaxes-vollkorn-options-02"></a>

- **Aktuell:** Weizen + Dinkel / Weizen- + Dinkelvollkorn
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

### Mehl-Variante „Dunkel mit Weizen + Dinkel“

**`BR-02.variants.01.note`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Mehl-Variante „Dunkel mit Weizen + Dinkel“ · Hinweis unter dem Umschalter · `src/content/recipes/br-02-vollkornbrot.md:26` <a id="t-br-02-variants-01-note"></a>

- **Aktuell:** Etwas vorsichtiger kneten und falten, der Dinkel reißt schneller.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

### Mehl-Variante „Dunkel mit Weizen“

**`BR-02.variants.02.note`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Mehl-Variante „Dunkel mit Weizen“ · Hinweis unter dem Umschalter · `src/content/recipes/br-02-vollkornbrot.md:45` <a id="t-br-02-variants-02-note"></a>

- **Aktuell:** Etwas mehr Flüssigkeit, das 1050 und Weizenvollkorn ziehen beide Wasser.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

### Mehl-Variante „Hell mit Weizen + Dinkel“

**`BR-02.variants.03.note`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Mehl-Variante „Hell mit Weizen + Dinkel“ · Hinweis unter dem Umschalter · `src/content/recipes/br-02-vollkornbrot.md:57` <a id="t-br-02-variants-03-note"></a>

- **Aktuell:** Etwas vorsichtiger kneten und falten, der Dinkel reißt schneller.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

### Mehl-Variante „Hell mit Weizen“

**`BR-02.variants.04.note`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Mehl-Variante „Hell mit Weizen“ · Hinweis unter dem Umschalter · `src/content/recipes/br-02-vollkornbrot.md:71` <a id="t-br-02-variants-04-note"></a>

- **Aktuell:** Schön locker und mild, lässt sich gut formen.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

### Umschalter plan

**`BR-02.plans.nacht.label`** · Valentins Text · Umschalter plan · Option 1 · `src/content/recipes/br-02-vollkornbrot.md:86` <a id="t-br-02-plans-nacht-label"></a>

- **Aktuell:** Über Nacht
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-02.plans.nacht.choicenote`** · Valentins Text · Umschalter plan · Notiz bei Hover/Antippen (empfohlen: erste Zeile „meine empfehlung“, PlanToggle.astro) · `src/content/recipes/br-02-vollkornbrot.md:87` <a id="t-br-02-plans-nacht-choicenote"></a>

- **Aktuell:** meine empfehlung / für mehr aroma und bessere verträglichkeit
<!-- vorschlag -->
- **Vorschlag 1:** meine empfehlung / für mehr aroma
- **Vorschlag 2:** meine empfehlung / für mehr aroma, und ich vertrage es besser
- **Hinweise:** Bäcker-Prüfung (docs/baecker-pruefung.md), Fund 4 (missverständlich): „bessere Verträglichkeit“ ist eine Gesundheitsaussage; für die Nacht im Kühlschrank nicht belegt. Vorschlag: nur „für mehr aroma“, in „Über pH4“ als eigene Erfahrung.
- **Deine Fassung:**

**`BR-02.plans.tag.label`** · Valentins Text · Umschalter plan · Option 2 · `src/content/recipes/br-02-vollkornbrot.md:122` <a id="t-br-02-plans-tag-label"></a>

- **Aktuell:** An einem Tag
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-02.plans.tag.choicenote`** · Valentins Text · Umschalter plan · Notiz bei Hover/Antippen · `src/content/recipes/br-02-vollkornbrot.md:123` <a id="t-br-02-plans-tag-choicenote"></a>

- **Aktuell:** wenn's mal schnell gehen muss
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

### Stückliste

**`BR-02.loaf.yieldlabel`** · Valentins Text · Stückliste · Kopf rechts (Ertrag) · `src/content/recipes/br-02-vollkornbrot.md` <a id="t-br-02-loaf-yieldlabel"></a>

- **Aktuell:** 1 laib
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-02.loaf.basket`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Stückliste · Fußzeile (Gärkorb/Form) · `src/content/recipes/br-02-vollkornbrot.md:6` <a id="t-br-02-loaf-basket"></a>

- **Aktuell:** gärkorb rund ø 22 cm
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

### Stückliste „Dunkel mit Weizen + Dinkel“

**`BR-02.variants.01.ingredients.01`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Stückliste „Dunkel mit Weizen + Dinkel“ · Pos. 01 (Menge / Zutat) · `src/content/recipes/br-02-vollkornbrot.md:34` <a id="t-br-02-variants-01-ingredients-01"></a>

- **Aktuell:** 285 g / Weizenmehl 1050
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-02.variants.01.ingredients.02`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Stückliste „Dunkel mit Weizen + Dinkel“ · Pos. 02 (Menge / Zutat) · `src/content/recipes/br-02-vollkornbrot.md:35` <a id="t-br-02-variants-01-ingredients-02"></a>

- **Aktuell:** 160 g / Weizenvollkornmehl
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-02.variants.01.ingredients.03`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Stückliste „Dunkel mit Weizen + Dinkel“ · Pos. 03 (Menge / Zutat) · `src/content/recipes/br-02-vollkornbrot.md:36` <a id="t-br-02-variants-01-ingredients-03"></a>

- **Aktuell:** 130 g / Dinkelvollkornmehl
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-02.variants.01.ingredients.04`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Stückliste „Dunkel mit Weizen + Dinkel“ · Pos. 04 (Menge / Zutat) · `src/content/recipes/br-02-vollkornbrot.md:37` <a id="t-br-02-variants-01-ingredients-04"></a>

- **Aktuell:** 400 g / Wasser
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-02.variants.01.ingredients.05`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Stückliste „Dunkel mit Weizen + Dinkel“ · Pos. 05 (Menge / Zutat) · `src/content/recipes/br-02-vollkornbrot.md:38` <a id="t-br-02-variants-01-ingredients-05"></a>

- **Aktuell:** 120 g / Starter
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-02.variants.01.ingredients.06`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Stückliste „Dunkel mit Weizen + Dinkel“ · Pos. 06 (Menge / Zutat) · `src/content/recipes/br-02-vollkornbrot.md:39` <a id="t-br-02-variants-01-ingredients-06"></a>

- **Aktuell:** 11 g / Salz
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

### Stückliste „Dunkel mit Weizen“

**`BR-02.variants.02.ingredients.01`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Stückliste „Dunkel mit Weizen“ · Pos. 01 (Menge / Zutat) · `src/content/recipes/br-02-vollkornbrot.md:47` <a id="t-br-02-variants-02-ingredients-01"></a>

- **Aktuell:** 285 g / Weizenmehl 1050
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-02.variants.02.ingredients.02`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Stückliste „Dunkel mit Weizen“ · Pos. 02 (Menge / Zutat) · `src/content/recipes/br-02-vollkornbrot.md:48` <a id="t-br-02-variants-02-ingredients-02"></a>

- **Aktuell:** 290 g / Weizenvollkornmehl
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-02.variants.02.ingredients.03`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Stückliste „Dunkel mit Weizen“ · Pos. 03 (Menge / Zutat) · `src/content/recipes/br-02-vollkornbrot.md:49` <a id="t-br-02-variants-02-ingredients-03"></a>

- **Aktuell:** 405 g / Wasser
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-02.variants.02.ingredients.04`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Stückliste „Dunkel mit Weizen“ · Pos. 04 (Menge / Zutat) · `src/content/recipes/br-02-vollkornbrot.md:50` <a id="t-br-02-variants-02-ingredients-04"></a>

- **Aktuell:** 120 g / Starter
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-02.variants.02.ingredients.05`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Stückliste „Dunkel mit Weizen“ · Pos. 05 (Menge / Zutat) · `src/content/recipes/br-02-vollkornbrot.md:51` <a id="t-br-02-variants-02-ingredients-05"></a>

- **Aktuell:** 11 g / Salz
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

### Stückliste „Hell mit Weizen + Dinkel“

**`BR-02.variants.03.ingredients.01`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Stückliste „Hell mit Weizen + Dinkel“ · Pos. 01 (Menge / Zutat) · `src/content/recipes/br-02-vollkornbrot.md:60` <a id="t-br-02-variants-03-ingredients-01"></a>

- **Aktuell:** 285 g / Weizenmehl T65/T55/550 S-Fit
<!-- vorschlag -->
- **Hinweise:** Notiz im Code (englisch): Round 6, block 35: one light flour row (was 175 g T65 + 110 g T55); amounts confirmed round 7
- **Deine Fassung:**

**`BR-02.variants.03.ingredients.02`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Stückliste „Hell mit Weizen + Dinkel“ · Pos. 02 (Menge / Zutat) · `src/content/recipes/br-02-vollkornbrot.md:61` <a id="t-br-02-variants-03-ingredients-02"></a>

- **Aktuell:** 160 g / Weizenvollkornmehl
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-02.variants.03.ingredients.03`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Stückliste „Hell mit Weizen + Dinkel“ · Pos. 03 (Menge / Zutat) · `src/content/recipes/br-02-vollkornbrot.md:62` <a id="t-br-02-variants-03-ingredients-03"></a>

- **Aktuell:** 130 g / Dinkelvollkornmehl
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-02.variants.03.ingredients.04`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Stückliste „Hell mit Weizen + Dinkel“ · Pos. 04 (Menge / Zutat) · `src/content/recipes/br-02-vollkornbrot.md:63` <a id="t-br-02-variants-03-ingredients-04"></a>

- **Aktuell:** 390 g / Wasser
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-02.variants.03.ingredients.05`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Stückliste „Hell mit Weizen + Dinkel“ · Pos. 05 (Menge / Zutat) · `src/content/recipes/br-02-vollkornbrot.md:64` <a id="t-br-02-variants-03-ingredients-05"></a>

- **Aktuell:** 120 g / Starter
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-02.variants.03.ingredients.06`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Stückliste „Hell mit Weizen + Dinkel“ · Pos. 06 (Menge / Zutat) · `src/content/recipes/br-02-vollkornbrot.md:65` <a id="t-br-02-variants-03-ingredients-06"></a>

- **Aktuell:** 11 g / Salz
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

### Stückliste „Hell mit Weizen“

**`BR-02.variants.04.ingredients.01`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Stückliste „Hell mit Weizen“ · Pos. 01 (Menge / Zutat) · `src/content/recipes/br-02-vollkornbrot.md:74` <a id="t-br-02-variants-04-ingredients-01"></a>

- **Aktuell:** 285 g / Weizenmehl T65/T55/550 S-Fit
<!-- vorschlag -->
- **Hinweise:** Notiz im Code (englisch): Round 6, block 35: one light flour row (was 175 g T65 + 110 g T55); amounts confirmed round 7
- **Deine Fassung:**

**`BR-02.variants.04.ingredients.02`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Stückliste „Hell mit Weizen“ · Pos. 02 (Menge / Zutat) · `src/content/recipes/br-02-vollkornbrot.md:75` <a id="t-br-02-variants-04-ingredients-02"></a>

- **Aktuell:** 290 g / Weizenvollkornmehl
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-02.variants.04.ingredients.03`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Stückliste „Hell mit Weizen“ · Pos. 03 (Menge / Zutat) · `src/content/recipes/br-02-vollkornbrot.md:76` <a id="t-br-02-variants-04-ingredients-03"></a>

- **Aktuell:** 395 g / Wasser
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-02.variants.04.ingredients.04`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Stückliste „Hell mit Weizen“ · Pos. 04 (Menge / Zutat) · `src/content/recipes/br-02-vollkornbrot.md:77` <a id="t-br-02-variants-04-ingredients-04"></a>

- **Aktuell:** 120 g / Starter
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-02.variants.04.ingredients.05`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Stückliste „Hell mit Weizen“ · Pos. 05 (Menge / Zutat) · `src/content/recipes/br-02-vollkornbrot.md:78` <a id="t-br-02-variants-04-ingredients-05"></a>

- **Aktuell:** 11 g / Salz
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

### Schriftfeld

**`BR-02.plans.nacht.label.2`** · Valentins Text · Schriftfeld · plan, nur Desktop („Über Nacht“) · `src/content/recipes/br-02-vollkornbrot.md:86` <a id="t-br-02-plans-nacht-label-2"></a>

- **Aktuell:** Über Nacht
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-02.plans.nacht.duration.2`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Schriftfeld · dauer, nur Desktop („Über Nacht“) · `src/content/recipes/br-02-vollkornbrot.md:88` <a id="t-br-02-plans-nacht-duration-2"></a>

- **Aktuell:** ca. 23 h
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-02.plans.tag.label.2`** · Valentins Text · Schriftfeld · plan, nur Desktop („An einem Tag“) · `src/content/recipes/br-02-vollkornbrot.md:122` <a id="t-br-02-plans-tag-label-2"></a>

- **Aktuell:** An einem Tag
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-02.plans.tag.duration.2`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Schriftfeld · dauer, nur Desktop („An einem Tag“) · `src/content/recipes/br-02-vollkornbrot.md:124` <a id="t-br-02-plans-tag-duration-2"></a>

- **Aktuell:** ca. 11 h
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-02.schriftfeld.stand-datum-der-letzten-aenderung`** · technisches Label · Schriftfeld · stand (Datum der letzten Änderung, automatisch aus Git) · `src/lib/recipeStand.ts:26` <a id="t-br-02-schriftfeld-stand-datum-der-letzten-aenderung"></a>

- **Aktuell:** 12/2026
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

### Krume

**`BR-02.krume.dunkel-mit-weizen-dinkel.foto-vorgelesen`** · technisches Label · Krume · „Dunkel mit Weizen + Dinkel“ · Foto, vorgelesen · `src/pages/rezepte/[slug].astro` <a id="t-br-02-krume-dunkel-mit-weizen-dinkel-foto-vorgelesen"></a>

- **Aktuell:** Anschnitt von Vollkornbrot
<!-- vorschlag -->
- **Hinweise:** Bäcker-Prüfung (docs/baecker-pruefung.md), Fund 9 (missverständlich): Nach den Leitsätzen heißt ein Brot erst ab 90 % Vollkorn „Vollkornbrot“, hier 55 %. So lassen oder z. B. „Vollkorn-Mischbrot“.
- **Deine Fassung:**

**`BR-02.krume.dunkel-mit-weizen.foto-fehlt-noch-platzhalter`** · technisches Label · Krume · „Dunkel mit Weizen“ · Foto fehlt noch (Platzhalter) · `src/components/PhotoPlaceholder.astro:4` <a id="t-br-02-krume-dunkel-mit-weizen-foto-fehlt-noch-platzhalter"></a>

- **Aktuell:** foto folgt
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-02.krume.hell-mit-weizen-dinkel.foto-fehlt-noch-platzhalter`** · technisches Label · Krume · „Hell mit Weizen + Dinkel“ · Foto fehlt noch (Platzhalter) · `src/components/PhotoPlaceholder.astro:4` <a id="t-br-02-krume-hell-mit-weizen-dinkel-foto-fehlt-noch-platzhalter"></a>

- **Aktuell:** foto folgt
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-02.krume.hell-mit-weizen.foto-fehlt-noch-platzhalter`** · technisches Label · Krume · „Hell mit Weizen“ · Foto fehlt noch (Platzhalter) · `src/components/PhotoPlaceholder.astro:4` <a id="t-br-02-krume-hell-mit-weizen-foto-fehlt-noch-platzhalter"></a>

- **Aktuell:** foto folgt
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-02.krume.dunkel-mit-weizen-dinkel.bildunterschrift-rechts`** · technisches Label · Krume · „Dunkel mit Weizen + Dinkel“ · Bildunterschrift rechts · `src/pages/rezepte/[slug].astro` <a id="t-br-02-krume-dunkel-mit-weizen-dinkel-bildunterschrift-rechts"></a>

- **Aktuell:** krume vom vollkornbrot, dunkel mit weizen + dinkel
<!-- vorschlag -->
- **Hinweise:** Bäcker-Prüfung (docs/baecker-pruefung.md), Fund 9 (missverständlich): Nach den Leitsätzen heißt ein Brot erst ab 90 % Vollkorn „Vollkornbrot“, hier 55 %. So lassen oder z. B. „Vollkorn-Mischbrot“.
- **Deine Fassung:**

**`BR-02.krume.dunkel-mit-weizen.bildunterschrift-rechts`** · technisches Label · Krume · „Dunkel mit Weizen“ · Bildunterschrift rechts · `src/pages/rezepte/[slug].astro` <a id="t-br-02-krume-dunkel-mit-weizen-bildunterschrift-rechts"></a>

- **Aktuell:** krume vom vollkornbrot, dunkel mit weizen
<!-- vorschlag -->
- **Hinweise:** Bäcker-Prüfung (docs/baecker-pruefung.md), Fund 9 (missverständlich): Nach den Leitsätzen heißt ein Brot erst ab 90 % Vollkorn „Vollkornbrot“, hier 55 %. So lassen oder z. B. „Vollkorn-Mischbrot“.
- **Deine Fassung:**

**`BR-02.krume.hell-mit-weizen-dinkel.bildunterschrift-rechts`** · technisches Label · Krume · „Hell mit Weizen + Dinkel“ · Bildunterschrift rechts · `src/pages/rezepte/[slug].astro` <a id="t-br-02-krume-hell-mit-weizen-dinkel-bildunterschrift-rechts"></a>

- **Aktuell:** krume vom vollkornbrot, hell mit weizen + dinkel
<!-- vorschlag -->
- **Hinweise:** Bäcker-Prüfung (docs/baecker-pruefung.md), Fund 9 (missverständlich): Nach den Leitsätzen heißt ein Brot erst ab 90 % Vollkorn „Vollkornbrot“, hier 55 %. So lassen oder z. B. „Vollkorn-Mischbrot“.
- **Deine Fassung:**

**`BR-02.krume.hell-mit-weizen.bildunterschrift-rechts`** · technisches Label · Krume · „Hell mit Weizen“ · Bildunterschrift rechts · `src/pages/rezepte/[slug].astro` <a id="t-br-02-krume-hell-mit-weizen-bildunterschrift-rechts"></a>

- **Aktuell:** krume vom vollkornbrot, hell mit weizen
<!-- vorschlag -->
- **Hinweise:** Bäcker-Prüfung (docs/baecker-pruefung.md), Fund 9 (missverständlich): Nach den Leitsätzen heißt ein Brot erst ab 90 % Vollkorn „Vollkornbrot“, hier 55 %. So lassen oder z. B. „Vollkorn-Mischbrot“.
- **Deine Fassung:**

### Arbeitsplan „Über Nacht“

**`BR-02.plans.nacht.steps.01.phase`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · Phase ab 010 · `src/content/recipes/br-02-vollkornbrot.md:90` <a id="t-br-02-plans-nacht-steps-01-phase"></a>

- **Aktuell:** Vorabend
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-02.plans.nacht.steps.01.text`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 010 · Arbeitsgang · `src/content/recipes/br-02-vollkornbrot.md:90` <a id="t-br-02-plans-nacht-steps-01-text"></a>

- **Aktuell:** Starter aus dem Kühlschrank nehmen und füttern.
<!-- vorschlag -->
- **Vorschlag 1:** Starter aus dem Kühlschrank nehmen und im Verhältnis ‹dein Verhältnis am Vorabend› füttern.
- **Hinweise:** Bäcker-Prüfung (docs/baecker-pruefung.md), Fund 3 (erledigt): Valentin, 22.12.: Aus dem Kühlschrank direkt füttern, am Backtag morgens ein paar Stunden vorher nochmal. Die Antwort in den Fragen ist daran angeglichen, als Entwurf. Früher (missverständlich): Die Fütterung am Vorabend hat kein Verhältnis, und die Frage „Wie oft backe ich …“ sagt „abends rausstellen, morgens füttern“.
- **Deine Fassung:**

**`BR-02.plans.nacht.steps.01.duration`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 010 · Dauer · `src/content/recipes/br-02-vollkornbrot.md:90` <a id="t-br-02-plans-nacht-steps-01-duration"></a>

- **Aktuell:** 5 min
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-02.plans.nacht.steps.02.phase`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · Phase ab 020 · `src/content/recipes/br-02-vollkornbrot.md:91` <a id="t-br-02-plans-nacht-steps-02-phase"></a>

- **Aktuell:** Morgens
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-02.plans.nacht.steps.02.text`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 020 · Arbeitsgang · `src/content/recipes/br-02-vollkornbrot.md:91` <a id="t-br-02-plans-nacht-steps-02-text"></a>

- **Aktuell:** Starter füttern, etwas mehr ansetzen als das Rezept braucht (so bleibt genug für einen frischen Starter übrig), warten bis er verdoppelt ist.
<!-- vorschlag -->
- **Vorschlag 1:** Starter füttern, etwas mehr ansetzen als das Rezept braucht (so bleibt genug für einen frischen Starter übrig), warten, bis er verdoppelt ist.
- **Vorschlag 2:** Starter füttern, bei mir je ‹deine Menge› g Starter, Mehl und Wasser. Das ist etwas mehr, als das Rezept braucht, so bleibt genug für einen frischen Starter übrig. Warten, bis er verdoppelt ist.
- **Hinweise:** Bäcker-Prüfung (docs/baecker-pruefung.md), Lücke 4 (fehlt): Unklar, wie viel Starter man ansetzt (das Rezept braucht 120 g). Vorschlag: ein Halbsatz wie „je 50 g“ bei „etwas mehr ansetzen“. · Textvorschlag, Grund (Grammatik): Vor „bis“ fehlt ein Komma („warten, bis er verdoppelt ist“).
- **Deine Fassung:**

**`BR-02.plans.nacht.steps.02.duration`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 020 · Dauer · `src/content/recipes/br-02-vollkornbrot.md:91` <a id="t-br-02-plans-nacht-steps-02-duration"></a>

- **Aktuell:** 3–6 h
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-02.plans.nacht.steps.03.phase`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · Phase ab 030 · `src/content/recipes/br-02-vollkornbrot.md:92` <a id="t-br-02-plans-nacht-steps-03-phase"></a>

- **Aktuell:** Mittags
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-02.plans.nacht.steps.03.text`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 030 · Arbeitsgang · `src/content/recipes/br-02-vollkornbrot.md:92` <a id="t-br-02-plans-nacht-steps-03-text"></a>

- **Aktuell:** Mehl und Wasser mischen und ruhen lassen (Autolyse). Starter und Salz kommen noch nicht dazu.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-02.plans.nacht.steps.03.duration`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 030 · Dauer · `src/content/recipes/br-02-vollkornbrot.md:92` <a id="t-br-02-plans-nacht-steps-03-duration"></a>

- **Aktuell:** 45 min
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-02.plans.nacht.steps.03.note`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 030 · Randnotiz · `src/content/recipes/br-02-vollkornbrot.md:92` <a id="t-br-02-plans-nacht-steps-03-note"></a>

- **Aktuell:** autolyse lasse ich meistens weg. starter kommt bei mir direkt mit rein.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-02.plans.nacht.steps.04.text`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 040 · Arbeitsgang · `src/content/recipes/br-02-vollkornbrot.md:93` <a id="t-br-02-plans-nacht-steps-04-text"></a>

- **Aktuell:** Starter einarbeiten und 30 min ruhen lassen.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-02.plans.nacht.steps.04.duration`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 040 · Dauer · `src/content/recipes/br-02-vollkornbrot.md:93` <a id="t-br-02-plans-nacht-steps-04-duration"></a>

- **Aktuell:** 30 min
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-02.plans.nacht.steps.05.text`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 050 · Arbeitsgang · `src/content/recipes/br-02-vollkornbrot.md:94` <a id="t-br-02-plans-nacht-steps-05-text"></a>

- **Aktuell:** Salz einarbeiten und 30 min ruhen lassen. Wenn der Teig sehr fest ist, gebe ich mit dem Salz noch 10–15 g Wasser dazu.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-02.plans.nacht.steps.05.duration`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 050 · Dauer · `src/content/recipes/br-02-vollkornbrot.md:94` <a id="t-br-02-plans-nacht-steps-05-duration"></a>

- **Aktuell:** 30 min
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-02.plans.nacht.steps.05.note`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 050 · Randnotiz · `src/content/recipes/br-02-vollkornbrot.md:94` <a id="t-br-02-plans-nacht-steps-05-note"></a>

- **Aktuell:** das salz gebe ich meistens direkt vor dem ersten falten dazu. das verteilt sich dann schon.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-02.plans.nacht.steps.06.phase`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · Phase ab 060 · `src/content/recipes/br-02-vollkornbrot.md:95` <a id="t-br-02-plans-nacht-steps-06-phase"></a>

- **Aktuell:** Nachmittags
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-02.plans.nacht.steps.06.text`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 060 · Arbeitsgang · `src/content/recipes/br-02-vollkornbrot.md:95` <a id="t-br-02-plans-nacht-steps-06-text"></a>

- **Aktuell:** Stockgare mit 3 sanften Runden Dehnen und Falten im Abstand von 30 min, pro Runde 4 Züge. Dann weiter gehen lassen bis etwa +30–40 % Volumen. Ab dem Starter gerechnet sind das etwa 4–5 h.
<!-- vorschlag -->
- **Hinweise:** Bäcker-Prüfung (docs/baecker-pruefung.md), Fund 1 (missverständlich): Bei keiner Zeit steht, bei welcher Küchentemperatur sie gilt. Vorschlag: ein Satz für alle Rezepte, „Meine Zeiten gelten bei etwa ‹x› °C in der Küche“.
- **Deine Fassung:**

**`BR-02.plans.nacht.steps.06.duration`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 060 · Dauer · `src/content/recipes/br-02-vollkornbrot.md:95` <a id="t-br-02-plans-nacht-steps-06-duration"></a>

- **Aktuell:** 3–4 h
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-02.plans.nacht.steps.06.note`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 060 · Randnotiz · `src/content/recipes/br-02-vollkornbrot.md:95` <a id="t-br-02-plans-nacht-steps-06-note"></a>

- **Aktuell:** meistens ist die erste runde nur dehnen, danach mache ich coil folds, je nachdem wie weit der teig schon ist.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-02.plans.nacht.steps.06.extranote`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 060 · zweite Randnotiz (nur bei standard, mild-weizen-dinkel) · `src/content/recipes/br-02-vollkornbrot.md:95` <a id="t-br-02-plans-nacht-steps-06-extranote"></a>

- **Aktuell:** dinkel reißt schneller, beim dehnen und falten vorsichtiger sein.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-02.plans.nacht.steps.07.phase`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · Phase ab 070 · `src/content/recipes/br-02-vollkornbrot.md:96` <a id="t-br-02-plans-nacht-steps-07-phase"></a>

- **Aktuell:** Abends
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-02.plans.nacht.steps.07.text`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 070 · Arbeitsgang · `src/content/recipes/br-02-vollkornbrot.md:96` <a id="t-br-02-plans-nacht-steps-07-text"></a>

- **Aktuell:** Vorformen und 20 min offen ruhen lassen. Dann falten, aufrollen und mit der Naht nach unten auf der unbemehlten Fläche zu dir ziehen, bis die Oberfläche straff ist. Mit der Naht nach oben in den bemehlten Gärkorb legen. Dann den Teig im Wechsel von links und von rechts über die Naht ziehen.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-02.plans.nacht.steps.07.duration`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 070 · Dauer · `src/content/recipes/br-02-vollkornbrot.md:96` <a id="t-br-02-plans-nacht-steps-07-duration"></a>

- **Aktuell:** 40 min
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-02.plans.nacht.steps.07.note`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 070 · Randnotiz · `src/content/recipes/br-02-vollkornbrot.md:96` <a id="t-br-02-plans-nacht-steps-07-note"></a>

- **Aktuell:** gärkorb großzügig bemehlen
<!-- vorschlag -->
- **Hinweise:** Bäcker-Prüfung (docs/baecker-pruefung.md), Fund 31 (Geschmackssache): Reismehl, Roggenmehl oder Stärke kleben weniger als Weizenmehl; den Topf zu bemehlen ist unüblich. So lassen.
- **Deine Fassung:**

**`BR-02.plans.nacht.steps.08.text`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 080 · Arbeitsgang · `src/content/recipes/br-02-vollkornbrot.md:97` <a id="t-br-02-plans-nacht-steps-08-text"></a>

- **Aktuell:** Abgedeckt in den Kühlschrank.
<!-- vorschlag -->
- **Vorschlag 1:** Abgedeckt in den Kühlschrank. Meiner hat ‹deine Kühlschrank-Temperatur› °C.
- **Hinweise:** Bäcker-Prüfung (docs/baecker-pruefung.md), Fund 7 (Geschmackssache): Der Kühlschrank hat keine Temperatur. Höchstens eine Randnotiz „mein kühlschrank hat ‹x› °C“.
- **Deine Fassung:**

**`BR-02.plans.nacht.steps.08.duration`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 080 · Dauer · `src/content/recipes/br-02-vollkornbrot.md:97` <a id="t-br-02-plans-nacht-steps-08-duration"></a>

- **Aktuell:** 12–14 h
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-02.plans.nacht.steps.09.phase`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · Phase ab 090 · `src/content/recipes/br-02-vollkornbrot.md:98` <a id="t-br-02-plans-nacht-steps-09-phase"></a>

- **Aktuell:** Tag 2
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-02.plans.nacht.steps.09.text`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 090 · Arbeitsgang (Backschritt, bekommt bei anderer Menge den Zusatz aus „Überall“) · `src/content/recipes/br-02-vollkornbrot.md:98` <a id="t-br-02-plans-nacht-steps-09-text"></a>

- **Aktuell:** Topf 50 min bei 250 °C vorheizen. Den Teig direkt aus dem Kühlschrank stürzen, leicht bemehlen und oben etwa 1 cm tief schräg einschneiden. 20 min mit Deckel bei 250 °C, dann 25–30 min ohne Deckel bei 220 °C.
<!-- vorschlag -->
- **Hinweise:** Bäcker-Prüfung (docs/baecker-pruefung.md), Fund 8 (Geschmackssache): Einschneiden im heißen Topf; bei 1,5× ist der 3-l-Topf zu klein (Vorschlag: zusätzlich „größerer topf“); 50 min Vorheizen sind reichlich.
- **Deine Fassung:**

**`BR-02.plans.nacht.steps.09.duration`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 090 · Dauer · `src/content/recipes/br-02-vollkornbrot.md:98` <a id="t-br-02-plans-nacht-steps-09-duration"></a>

- **Aktuell:** 1,5 h
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-02.plans.nacht.steps.10.text`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 100 · Arbeitsgang · `src/content/recipes/br-02-vollkornbrot.md:99` <a id="t-br-02-plans-nacht-steps-10-text"></a>

- **Aktuell:** Mindestens 2 h auf dem Gitter auskühlen lassen.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-02.plans.nacht.steps.10.duration`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 100 · Dauer · `src/content/recipes/br-02-vollkornbrot.md:99` <a id="t-br-02-plans-nacht-steps-10-duration"></a>

- **Aktuell:** 2 h
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

### Arbeitsplan „An einem Tag“

**`BR-02.plans.tag.steps.01.phase`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · Phase ab 010 · `src/content/recipes/br-02-vollkornbrot.md:126` <a id="t-br-02-plans-tag-steps-01-phase"></a>

- **Aktuell:** Morgens
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-02.plans.tag.steps.01.text`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · 010 · Arbeitsgang · `src/content/recipes/br-02-vollkornbrot.md:126` <a id="t-br-02-plans-tag-steps-01-text"></a>

- **Aktuell:** Starter füttern, etwas mehr ansetzen als das Rezept braucht (so bleibt genug für einen frischen Starter übrig), warten bis er verdoppelt ist.
<!-- vorschlag -->
- **Vorschlag 1:** Starter füttern, etwas mehr ansetzen als das Rezept braucht (so bleibt genug für einen frischen Starter übrig), warten, bis er verdoppelt ist. War er länger im Kühlschrank, füttere ich ihn am Vorabend schon einmal.
- **Vorschlag 2:** Starter füttern, bei mir je ‹deine Menge› g Starter, Mehl und Wasser. Das ist etwas mehr, als das Rezept braucht, so bleibt genug für einen frischen Starter übrig. Warten, bis er verdoppelt ist. War er länger im Kühlschrank, füttere ich ihn am Vorabend schon einmal.
- **Hinweise:** Bäcker-Prüfung (docs/baecker-pruefung.md), Fund 2 (missverständlich): Im Plan „An einem Tag“ fehlt die Fütterung am Vorabend; ein Starter direkt aus dem Kühlschrank verdoppelt in 3–6 h oft nicht. · Bäcker-Prüfung (docs/baecker-pruefung.md), Lücke 4 (fehlt): Unklar, wie viel Starter man ansetzt (das Rezept braucht 120 g). Vorschlag: ein Halbsatz wie „je 50 g“ bei „etwas mehr ansetzen“. · Textvorschlag, Grund (Grammatik): Vor „bis“ fehlt ein Komma („warten, bis er verdoppelt ist“).
- **Deine Fassung:**

**`BR-02.plans.tag.steps.01.duration`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · 010 · Dauer · `src/content/recipes/br-02-vollkornbrot.md:126` <a id="t-br-02-plans-tag-steps-01-duration"></a>

- **Aktuell:** 3–6 h
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-02.plans.tag.steps.02.phase`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · Phase ab 020 · `src/content/recipes/br-02-vollkornbrot.md:127` <a id="t-br-02-plans-tag-steps-02-phase"></a>

- **Aktuell:** Mittags
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-02.plans.tag.steps.02.text`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · 020 · Arbeitsgang · `src/content/recipes/br-02-vollkornbrot.md:127` <a id="t-br-02-plans-tag-steps-02-text"></a>

- **Aktuell:** Mehl und Wasser mischen und ruhen lassen (Autolyse). Starter und Salz kommen noch nicht dazu.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-02.plans.tag.steps.02.duration`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · 020 · Dauer · `src/content/recipes/br-02-vollkornbrot.md:127` <a id="t-br-02-plans-tag-steps-02-duration"></a>

- **Aktuell:** 45 min
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-02.plans.tag.steps.02.note`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · 020 · Randnotiz · `src/content/recipes/br-02-vollkornbrot.md:127` <a id="t-br-02-plans-tag-steps-02-note"></a>

- **Aktuell:** autolyse lasse ich meistens weg. starter kommt bei mir direkt mit rein.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-02.plans.tag.steps.03.text`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · 030 · Arbeitsgang · `src/content/recipes/br-02-vollkornbrot.md:128` <a id="t-br-02-plans-tag-steps-03-text"></a>

- **Aktuell:** Starter einarbeiten und 30 min ruhen lassen.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-02.plans.tag.steps.03.duration`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · 030 · Dauer · `src/content/recipes/br-02-vollkornbrot.md:128` <a id="t-br-02-plans-tag-steps-03-duration"></a>

- **Aktuell:** 30 min
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-02.plans.tag.steps.04.text`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · 040 · Arbeitsgang · `src/content/recipes/br-02-vollkornbrot.md:129` <a id="t-br-02-plans-tag-steps-04-text"></a>

- **Aktuell:** Salz einarbeiten und 30 min ruhen lassen. Wenn der Teig sehr fest ist, gebe ich mit dem Salz noch 10–15 g Wasser dazu.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-02.plans.tag.steps.04.duration`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · 040 · Dauer · `src/content/recipes/br-02-vollkornbrot.md:129` <a id="t-br-02-plans-tag-steps-04-duration"></a>

- **Aktuell:** 30 min
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-02.plans.tag.steps.04.note`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · 040 · Randnotiz · `src/content/recipes/br-02-vollkornbrot.md:129` <a id="t-br-02-plans-tag-steps-04-note"></a>

- **Aktuell:** das salz gebe ich meistens direkt vor dem ersten falten dazu. das verteilt sich dann schon.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-02.plans.tag.steps.05.phase`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · Phase ab 050 · `src/content/recipes/br-02-vollkornbrot.md:130` <a id="t-br-02-plans-tag-steps-05-phase"></a>

- **Aktuell:** Nachmittags
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-02.plans.tag.steps.05.text`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · 050 · Arbeitsgang · `src/content/recipes/br-02-vollkornbrot.md:130` <a id="t-br-02-plans-tag-steps-05-text"></a>

- **Aktuell:** Stockgare mit 3 sanften Runden Dehnen und Falten im Abstand von 30 min, pro Runde 4 Züge. Dann weiter gehen lassen bis etwa +30–40 % Volumen. Ab dem Starter gerechnet sind das etwa 4–5 h.
<!-- vorschlag -->
- **Hinweise:** Bäcker-Prüfung (docs/baecker-pruefung.md), Fund 1 (missverständlich): Bei keiner Zeit steht, bei welcher Küchentemperatur sie gilt. Vorschlag: ein Satz für alle Rezepte, „Meine Zeiten gelten bei etwa ‹x› °C in der Küche“.
- **Deine Fassung:**

**`BR-02.plans.tag.steps.05.duration`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · 050 · Dauer · `src/content/recipes/br-02-vollkornbrot.md:130` <a id="t-br-02-plans-tag-steps-05-duration"></a>

- **Aktuell:** 3–4 h
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-02.plans.tag.steps.05.note`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · 050 · Randnotiz · `src/content/recipes/br-02-vollkornbrot.md:130` <a id="t-br-02-plans-tag-steps-05-note"></a>

- **Aktuell:** meistens ist die erste runde nur dehnen, danach mache ich coil folds, je nachdem wie weit der teig schon ist.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-02.plans.tag.steps.05.extranote`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · 050 · zweite Randnotiz (nur bei standard, mild-weizen-dinkel) · `src/content/recipes/br-02-vollkornbrot.md:130` <a id="t-br-02-plans-tag-steps-05-extranote"></a>

- **Aktuell:** dinkel reißt schneller, beim dehnen und falten vorsichtiger sein.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-02.plans.tag.steps.06.phase`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · Phase ab 060 · `src/content/recipes/br-02-vollkornbrot.md:131` <a id="t-br-02-plans-tag-steps-06-phase"></a>

- **Aktuell:** Abends
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-02.plans.tag.steps.06.text`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · 060 · Arbeitsgang · `src/content/recipes/br-02-vollkornbrot.md:131` <a id="t-br-02-plans-tag-steps-06-text"></a>

- **Aktuell:** Vorformen und 20 min offen ruhen lassen. Dann falten, aufrollen und mit der Naht nach unten auf der unbemehlten Fläche zu dir ziehen, bis die Oberfläche straff ist. Mit der Naht nach oben in den bemehlten Gärkorb legen. Dann den Teig im Wechsel von links und von rechts über die Naht ziehen.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-02.plans.tag.steps.06.duration`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · 060 · Dauer · `src/content/recipes/br-02-vollkornbrot.md:131` <a id="t-br-02-plans-tag-steps-06-duration"></a>

- **Aktuell:** 40 min
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-02.plans.tag.steps.06.note`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · 060 · Randnotiz · `src/content/recipes/br-02-vollkornbrot.md:131` <a id="t-br-02-plans-tag-steps-06-note"></a>

- **Aktuell:** gärkorb großzügig bemehlen
<!-- vorschlag -->
- **Hinweise:** Bäcker-Prüfung (docs/baecker-pruefung.md), Fund 31 (Geschmackssache): Reismehl, Roggenmehl oder Stärke kleben weniger als Weizenmehl; den Topf zu bemehlen ist unüblich. So lassen.
- **Deine Fassung:**

**`BR-02.plans.tag.steps.07.text`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · 070 · Arbeitsgang · `src/content/recipes/br-02-vollkornbrot.md:132` <a id="t-br-02-plans-tag-steps-07-text"></a>

- **Aktuell:** Stückgare im Gärkorb bei Raumtemperatur. Vollkorn gärt schneller, also früh prüfen.
<!-- vorschlag -->
- **Vorschlag 1:** Stückgare im Gärkorb bei Zimmertemperatur. Vollkorn gärt schneller, also früh prüfen.
- **Hinweise:** Textvorschlag, Grund (uneinheitlich): Die Starter-Seite und die Fragen sagen „Zimmertemperatur“, die Rezepte „Raumtemperatur“. Gemeint ist dasselbe.
- **Deine Fassung:**

**`BR-02.plans.tag.steps.07.duration`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · 070 · Dauer · `src/content/recipes/br-02-vollkornbrot.md:132` <a id="t-br-02-plans-tag-steps-07-duration"></a>

- **Aktuell:** ca. 1 h
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-02.plans.tag.steps.08.text`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · 080 · Arbeitsgang · `src/content/recipes/br-02-vollkornbrot.md:133` <a id="t-br-02-plans-tag-steps-08-text"></a>

- **Aktuell:** Topf 50 min bei 250 °C vorheizen (Start noch während der Stückgare).
<!-- vorschlag -->
- **Hinweise:** Bäcker-Prüfung (docs/baecker-pruefung.md), Fund 8 (Geschmackssache): Einschneiden im heißen Topf; bei 1,5× ist der 3-l-Topf zu klein (Vorschlag: zusätzlich „größerer topf“); 50 min Vorheizen sind reichlich.
- **Deine Fassung:**

**`BR-02.plans.tag.steps.08.duration`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · 080 · Dauer · `src/content/recipes/br-02-vollkornbrot.md:133` <a id="t-br-02-plans-tag-steps-08-duration"></a>

- **Aktuell:** 50 min
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-02.plans.tag.steps.09.text`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · 090 · Arbeitsgang (Backschritt, bekommt bei anderer Menge den Zusatz aus „Überall“) · `src/content/recipes/br-02-vollkornbrot.md:134` <a id="t-br-02-plans-tag-steps-09-text"></a>

- **Aktuell:** Den Teig stürzen, leicht bemehlen und oben etwa 1 cm tief schräg einschneiden. 20 min mit Deckel bei 250 °C, dann 25–30 min ohne Deckel bei 220 °C.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-02.plans.tag.steps.09.duration`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · 090 · Dauer · `src/content/recipes/br-02-vollkornbrot.md:134` <a id="t-br-02-plans-tag-steps-09-duration"></a>

- **Aktuell:** 45–50 min
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-02.plans.tag.steps.10.text`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · 100 · Arbeitsgang · `src/content/recipes/br-02-vollkornbrot.md:135` <a id="t-br-02-plans-tag-steps-10-text"></a>

- **Aktuell:** Mindestens 2 h auf dem Gitter auskühlen lassen.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-02.plans.tag.steps.10.duration`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · 100 · Dauer · `src/content/recipes/br-02-vollkornbrot.md:135` <a id="t-br-02-plans-tag-steps-10-duration"></a>

- **Aktuell:** 2 h
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

### Zeitplan „Über Nacht“

**`BR-02.plans.nacht.schedule.start`** · technisches Label · Zeitplan „Über Nacht“ · Tagesnamen unter der Leiste (aus dem Start vorabend 21:00) · `src/content/recipes/br-02-vollkornbrot.md:101` <a id="t-br-02-plans-nacht-schedule-start"></a>

- **Aktuell:** vorabend / tag 1 / tag 2
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-02.plans.nacht.schedule.segments.01`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „Über Nacht“ · Abschnitt 1 (Name / Dauer) · `src/content/recipes/br-02-vollkornbrot.md:103` <a id="t-br-02-plans-nacht-schedule-segments-01"></a>

- **Aktuell:** starter / über nacht
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-02.plans.nacht.schedule.segments.02`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „Über Nacht“ · Abschnitt 2 (Name / Dauer) · `src/content/recipes/br-02-vollkornbrot.md:104` <a id="t-br-02-plans-nacht-schedule-segments-02"></a>

- **Aktuell:** starter / 3–6 h
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-02.plans.nacht.schedule.segments.03`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „Über Nacht“ · Abschnitt 3 (Name / Dauer) · `src/content/recipes/br-02-vollkornbrot.md:105` <a id="t-br-02-plans-nacht-schedule-segments-03"></a>

- **Aktuell:** autolyse / 45 min
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-02.plans.nacht.schedule.segments.04`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „Über Nacht“ · Abschnitt 4 (Name / Dauer) · `src/content/recipes/br-02-vollkornbrot.md:106` <a id="t-br-02-plans-nacht-schedule-segments-04"></a>

- **Aktuell:** stockgare / 4–5 h
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-02.plans.nacht.schedule.segments.05`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „Über Nacht“ · Abschnitt 5 (Name / Dauer) · `src/content/recipes/br-02-vollkornbrot.md:107` <a id="t-br-02-plans-nacht-schedule-segments-05"></a>

- **Aktuell:** formen / 40 min
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-02.plans.nacht.schedule.segments.06`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „Über Nacht“ · Abschnitt 6 (Name / Dauer) · `src/content/recipes/br-02-vollkornbrot.md:108` <a id="t-br-02-plans-nacht-schedule-segments-06"></a>

- **Aktuell:** kühlschrank / 12–14 h
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-02.plans.nacht.schedule.segments.07`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „Über Nacht“ · Abschnitt 7 (Name / Dauer) · `src/content/recipes/br-02-vollkornbrot.md:109` <a id="t-br-02-plans-nacht-schedule-segments-07"></a>

- **Aktuell:** ofen / 45–50 min
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-02.plans.nacht.schedule.segments.08`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „Über Nacht“ · Abschnitt 8 (Name / Dauer) · `src/content/recipes/br-02-vollkornbrot.md:110` <a id="t-br-02-plans-nacht-schedule-segments-08"></a>

- **Aktuell:** auskühlen / 2 h
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-02.plans.nacht.schedule.notes.01`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „Über Nacht“ · Handgriff 1 · `src/content/recipes/br-02-vollkornbrot.md:113` <a id="t-br-02-plans-nacht-schedule-notes-01"></a>

- **Aktuell:** starter raus, füttern
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-02.plans.nacht.schedule.notes.02`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „Über Nacht“ · Handgriff 2 · `src/content/recipes/br-02-vollkornbrot.md:114` <a id="t-br-02-plans-nacht-schedule-notes-02"></a>

- **Aktuell:** nochmal füttern
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-02.plans.nacht.schedule.notes.03`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „Über Nacht“ · Handgriff 3 · `src/content/recipes/br-02-vollkornbrot.md:115` <a id="t-br-02-plans-nacht-schedule-notes-03"></a>

- **Aktuell:** mehl + wasser mischen
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-02.plans.nacht.schedule.notes.04`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „Über Nacht“ · Handgriff 4 · `src/content/recipes/br-02-vollkornbrot.md:116` <a id="t-br-02-plans-nacht-schedule-notes-04"></a>

- **Aktuell:** starter + salz rein
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-02.plans.nacht.schedule.notes.05`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „Über Nacht“ · Handgriff 5 · `src/content/recipes/br-02-vollkornbrot.md:117` <a id="t-br-02-plans-nacht-schedule-notes-05"></a>

- **Aktuell:** sanft falten
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-02.plans.nacht.schedule.notes.06`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „Über Nacht“ · Handgriff 6 · `src/content/recipes/br-02-vollkornbrot.md:118` <a id="t-br-02-plans-nacht-schedule-notes-06"></a>

- **Aktuell:** formen
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-02.plans.nacht.schedule.notes.07`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „Über Nacht“ · Handgriff 7 · `src/content/recipes/br-02-vollkornbrot.md:119` <a id="t-br-02-plans-nacht-schedule-notes-07"></a>

- **Aktuell:** ofen vorheizen
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-02.plans.nacht.schedule.notes.08`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „Über Nacht“ · Handgriff 8 · `src/content/recipes/br-02-vollkornbrot.md:120` <a id="t-br-02-plans-nacht-schedule-notes-08"></a>

- **Aktuell:** einschneiden, ab in den ofen
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

### Zeitplan „An einem Tag“

**`BR-02.plans.tag.schedule.start`** · technisches Label · Zeitplan „An einem Tag“ · Tagesnamen unter der Leiste (aus dem Start tag 1 09:30) · `src/content/recipes/br-02-vollkornbrot.md:137` <a id="t-br-02-plans-tag-schedule-start"></a>

- **Aktuell:** tag 1
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-02.plans.tag.schedule.segments.01`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „An einem Tag“ · Abschnitt 1 (Name / Dauer) · `src/content/recipes/br-02-vollkornbrot.md:139` <a id="t-br-02-plans-tag-schedule-segments-01"></a>

- **Aktuell:** starter / 3–6 h
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-02.plans.tag.schedule.segments.02`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „An einem Tag“ · Abschnitt 2 (Name / Dauer) · `src/content/recipes/br-02-vollkornbrot.md:140` <a id="t-br-02-plans-tag-schedule-segments-02"></a>

- **Aktuell:** autolyse / 45 min
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-02.plans.tag.schedule.segments.03`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „An einem Tag“ · Abschnitt 3 (Name / Dauer) · `src/content/recipes/br-02-vollkornbrot.md:141` <a id="t-br-02-plans-tag-schedule-segments-03"></a>

- **Aktuell:** stockgare / 4–5 h
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-02.plans.tag.schedule.segments.04`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „An einem Tag“ · Abschnitt 4 (Name / Dauer) · `src/content/recipes/br-02-vollkornbrot.md:142` <a id="t-br-02-plans-tag-schedule-segments-04"></a>

- **Aktuell:** formen / 40 min
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-02.plans.tag.schedule.segments.05`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „An einem Tag“ · Abschnitt 5 (Name / Dauer) · `src/content/recipes/br-02-vollkornbrot.md:143` <a id="t-br-02-plans-tag-schedule-segments-05"></a>

- **Aktuell:** stückgare / ca. 1 h
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-02.plans.tag.schedule.segments.06`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „An einem Tag“ · Abschnitt 6 (Name / Dauer) · `src/content/recipes/br-02-vollkornbrot.md:144` <a id="t-br-02-plans-tag-schedule-segments-06"></a>

- **Aktuell:** ofen / 45–50 min
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-02.plans.tag.schedule.segments.07`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „An einem Tag“ · Abschnitt 7 (Name / Dauer) · `src/content/recipes/br-02-vollkornbrot.md:145` <a id="t-br-02-plans-tag-schedule-segments-07"></a>

- **Aktuell:** auskühlen / 2 h
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-02.plans.tag.schedule.notes.01`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „An einem Tag“ · Handgriff 1 · `src/content/recipes/br-02-vollkornbrot.md:148` <a id="t-br-02-plans-tag-schedule-notes-01"></a>

- **Aktuell:** starter füttern
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-02.plans.tag.schedule.notes.02`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „An einem Tag“ · Handgriff 2 · `src/content/recipes/br-02-vollkornbrot.md:149` <a id="t-br-02-plans-tag-schedule-notes-02"></a>

- **Aktuell:** mehl + wasser mischen
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-02.plans.tag.schedule.notes.03`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „An einem Tag“ · Handgriff 3 · `src/content/recipes/br-02-vollkornbrot.md:150` <a id="t-br-02-plans-tag-schedule-notes-03"></a>

- **Aktuell:** starter + salz rein
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-02.plans.tag.schedule.notes.04`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „An einem Tag“ · Handgriff 4 · `src/content/recipes/br-02-vollkornbrot.md:151` <a id="t-br-02-plans-tag-schedule-notes-04"></a>

- **Aktuell:** sanft falten
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-02.plans.tag.schedule.notes.05`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „An einem Tag“ · Handgriff 5 · `src/content/recipes/br-02-vollkornbrot.md:152` <a id="t-br-02-plans-tag-schedule-notes-05"></a>

- **Aktuell:** formen
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-02.plans.tag.schedule.notes.06`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „An einem Tag“ · Handgriff 6 · `src/content/recipes/br-02-vollkornbrot.md:153` <a id="t-br-02-plans-tag-schedule-notes-06"></a>

- **Aktuell:** ofen vorheizen
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-02.plans.tag.schedule.notes.07`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „An einem Tag“ · Handgriff 7 · `src/content/recipes/br-02-vollkornbrot.md:154` <a id="t-br-02-plans-tag-schedule-notes-07"></a>

- **Aktuell:** einschneiden, ab in den ofen
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

### PDF-Bereich

**`BR-02.pdf-bereich.vorschaubild-vorgelesen`** · technisches Label · PDF-Bereich · Vorschaubild, vorgelesen · `src/pages/rezepte/[slug].astro:362` <a id="t-br-02-pdf-bereich-vorschaubild-vorgelesen"></a>

- **Aktuell:** Vorschau: erste Seite des Rezept-PDFs Vollkornbrot
<!-- vorschlag -->
- **Hinweise:** Bäcker-Prüfung (docs/baecker-pruefung.md), Fund 9 (missverständlich): Nach den Leitsätzen heißt ein Brot erst ab 90 % Vollkorn „Vollkornbrot“, hier 55 %. So lassen oder z. B. „Vollkorn-Mischbrot“.
- **Deine Fassung:**

### Knopf zur FAQ der Startseite (Seitenleiste, mobil nach dem Arbeitsplan)

**`BR-02.knopf-zur-faq-der-startseite`** · technisches Label · Knopf zur FAQ der Startseite (Seitenleiste, mobil nach dem Arbeitsplan) · `src/components/LessonsLink.astro` <a id="t-br-02-knopf-zur-faq-der-startseite"></a>

- **Aktuell:** ? / Noch Fragen? →
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

### Weitere Texte aus dem Build (Zeichnungen, vorgelesene Texte)

**`BR-02.extra.ca-55`** · technisches Label · sichtbar · bei „Schriftfeld“ · Quelle nicht gefunden <a id="t-br-02-extra-ca-55"></a>

- **Aktuell:** ca. 55 %
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-02.extra.ca-20`** · technisches Label · sichtbar · bei „Schriftfeld“ · Quelle nicht gefunden <a id="t-br-02-extra-ca-20"></a>

- **Aktuell:** ca. 20 %
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-02.extra.basis`** · technisches Label · sichtbar · bei „Vollkornbrot“ · `src/content/recipes/br-02-vollkornbrot.md:13` <a id="t-br-02-extra-basis"></a>

- **Aktuell:** basis
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

## BR-03 Roggenmischbrot

139 Texte: 8 Valentins Text, 113 Entwurf, 18 technisches Label.

Notizen im Code, die für viele Entwürfe dieser Seite gelten (englisch, wörtlich):

- 2026-12-20 (order point 3): the fold sentence is a margin note now (Valentin's words). TODO(valentin): draft, the Vernähen sentence ("Dann den Teig im Wechsel von links und von rechts über die Naht ziehen.", Valentin 2026-12-20, also at the round basket) and its pdf word in the shaping step.
- Entwurf aus incoming/rezepte-sauerteig.md (Grundablauf Laib), pdf lines: TODO(valentin): prüfen

### Browser-Tab, Suchmaschinen und Link-Vorschau

**`BR-03.browser-tab-und-link-vorschau.titel`** · technisches Label · Browser-Tab und Link-Vorschau · Titel · `src/layouts/BaseLayout.astro` <a id="t-br-03-browser-tab-und-link-vorschau-titel"></a>

- **Aktuell:** Roggenmischbrot · pH4
<!-- vorschlag -->
- **Vorschlag 1:** Weizenmischbrot · pH4
- **Vorschlag 2:** Mischbrot mit Roggen · pH4
- **Hinweise:** Bäcker-Prüfung (docs/baecker-pruefung.md), Fund 10 (falsch): „Roggenmischbrot“ heißt nach den Leitsätzen mehr als 50 % Roggen; dieses hat 20 %, ist also ein Weizenmischbrot. Vorschlag: „Weizenmischbrot“ oder „Mischbrot mit Roggen“.
- **Deine Fassung:**

**`BR-03.subtitle`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Suchmaschinen und Link-Vorschau · Beschreibung · `src/content/recipes/br-03-roggenmischbrot.md:4` <a id="t-br-03-subtitle"></a>

- **Aktuell:** 20 % Roggen. Etwas säuerlicher, kräftiger und bleibt länger frisch.
<!-- vorschlag -->
- **Vorschlag 1:** Knapp 20 % Roggen. Etwas säuerlicher, kräftiger und bleibt länger frisch.
- **Vorschlag 2:** Mit Roggen. Etwas säuerlicher, kräftiger und länger frisch.
- **Hinweise:** Bäcker-Prüfung (docs/baecker-pruefung.md), Fund 11 (missverständlich): „20 % Roggen“ im Untertitel und „ca. 18 %“ im Schriftfeld sehen nebeneinander wie ein Fehler aus. Vorschlag: „knapp 20 % Roggen“ oder nur „Mit Roggen.“
- **Deine Fassung:**

**`BR-03.link-vorschau-bild.code-titel-zeile`** · technisches Label · Link-Vorschau-Bild · Code / Titel / Zeile · `src/pages/og/[slug].astro:67` <a id="t-br-03-link-vorschau-bild-code-titel-zeile"></a>

- **Aktuell:** BR-03 / Roggenmischbrot / BR-03 · über nacht · ca. 23 h
<!-- vorschlag -->
- **Vorschlag 1:** BR-03 / Weizenmischbrot / BR-03 · über nacht · ca. 23 h
- **Vorschlag 2:** BR-03 / Mischbrot mit Roggen / BR-03 · über nacht · ca. 23 h
- **Hinweise:** Bäcker-Prüfung (docs/baecker-pruefung.md), Fund 10 (falsch): „Roggenmischbrot“ heißt nach den Leitsätzen mehr als 50 % Roggen; dieses hat 20 %, ist also ein Weizenmischbrot. Vorschlag: „Weizenmischbrot“ oder „Mischbrot mit Roggen“.
- **Deine Fassung:**

### Hero

**`BR-03.code`** · technisches Label · Hero · Code · `src/content/recipes/br-03-roggenmischbrot.md:2` <a id="t-br-03-code"></a>

- **Aktuell:** BR-03
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-03.title`** · Valentins Text · Hero · Titel (auch Navigation, Rezeptliste, Schriftfeld) · `src/content/recipes/br-03-roggenmischbrot.md:3` <a id="t-br-03-title"></a>

- **Aktuell:** Roggenmischbrot
<!-- vorschlag -->
- **Vorschlag 1:** Weizenmischbrot
- **Vorschlag 2:** Mischbrot mit Roggen
- **Hinweise:** Bäcker-Prüfung (docs/baecker-pruefung.md), Fund 10 (falsch): „Roggenmischbrot“ heißt nach den Leitsätzen mehr als 50 % Roggen; dieses hat 20 %, ist also ein Weizenmischbrot. Vorschlag: „Weizenmischbrot“ oder „Mischbrot mit Roggen“.
- **Deine Fassung:**

**`BR-03.subtitle.2`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Hero · Untertitel · `src/content/recipes/br-03-roggenmischbrot.md:4` <a id="t-br-03-subtitle-2"></a>

- **Aktuell:** 20 % Roggen. Etwas säuerlicher, kräftiger und bleibt länger frisch.
<!-- vorschlag -->
- **Vorschlag 1:** Knapp 20 % Roggen. Etwas säuerlicher, kräftiger und bleibt länger frisch.
- **Vorschlag 2:** Mit Roggen. Etwas säuerlicher, kräftiger und länger frisch.
- **Hinweise:** Bäcker-Prüfung (docs/baecker-pruefung.md), Fund 11 (missverständlich): „20 % Roggen“ im Untertitel und „ca. 18 %“ im Schriftfeld sehen nebeneinander wie ein Fehler aus. Vorschlag: „knapp 20 % Roggen“ oder nur „Mit Roggen.“
- **Deine Fassung:**

**`BR-03.plans.nacht.duration`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Hero · Zeile unter dem Untertitel, Plan „Über Nacht“ · `src/content/recipes/br-03-roggenmischbrot.md:48` <a id="t-br-03-plans-nacht-duration"></a>

- **Aktuell:** ca. 23 h
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-03.plans.tag.duration`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Hero · Zeile unter dem Untertitel, Plan „An einem Tag“ · `src/content/recipes/br-03-roggenmischbrot.md:84` <a id="t-br-03-plans-tag-duration"></a>

- **Aktuell:** ca. 11 h
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-03.hero.foto-vorgelesen`** · technisches Label · Hero · Foto, vorgelesen · `src/pages/rezepte/[slug].astro` <a id="t-br-03-hero-foto-vorgelesen"></a>

- **Aktuell:** Roggenmischbrot, Mischbrot
<!-- vorschlag -->
- **Vorschlag 1:** Weizenmischbrot, Mischbrot
- **Vorschlag 2:** Mischbrot mit Roggen, Mischbrot
- **Hinweise:** Bäcker-Prüfung (docs/baecker-pruefung.md), Fund 10 (falsch): „Roggenmischbrot“ heißt nach den Leitsätzen mehr als 50 % Roggen; dieses hat 20 %, ist also ein Weizenmischbrot. Vorschlag: „Weizenmischbrot“ oder „Mischbrot mit Roggen“.
- **Deine Fassung:**

**`BR-03.hero.bauernbrot.foto-fehlt-noch-platzhalter`** · technisches Label · Hero · „Bauernbrot“ · Foto fehlt noch (Platzhalter) · `src/components/PhotoPlaceholder.astro:4` <a id="t-br-03-hero-bauernbrot-foto-fehlt-noch-platzhalter"></a>

- **Aktuell:** foto folgt
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-03.loaf.lengthcm+loaf.widthcm`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Hero · Maßlinie · `src/content/recipes/br-03-roggenmischbrot.md:6` <a id="t-br-03-loaf-lengthcm-loaf-widthcm"></a>

- **Aktuell:** ca. 25 × 20 cm, höhe ca. 10 cm
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-03.hero.masslinie-vorgelesen`** · Entwurf: Neutraler Satz, von Claude ohne Vorlage geschrieben. · Hero · Maßlinie, vorgelesen · `src/pages/rezepte/[slug].astro:153` <a id="t-br-03-hero-masslinie-vorgelesen"></a>

- **Aktuell:** Laib etwa 25 cm lang, 20 cm breit und etwa 10 cm hoch
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

### Umschalter mehl

**`BR-03.variants.01.label+flours`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Umschalter mehl · Option 1 (Name / Mehle, Name ist Arbeitstitel) · `src/content/recipes/br-03-roggenmischbrot.md:14` <a id="t-br-03-variants-01-label-flours"></a>

- **Aktuell:** Mischbrot / T65/T55/550 S-Fit + Roggenvollkorn
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-03.variants.02.label+flours`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Umschalter mehl · Option 2 (Name / Mehle, Name ist Arbeitstitel) · `src/content/recipes/br-03-roggenmischbrot.md:29` <a id="t-br-03-variants-02-label-flours"></a>

- **Aktuell:** Bauernbrot / 1050 + Roggenvollkorn
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

### Mehl-Variante „Mischbrot“

**`BR-03.variants.01.note`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Mehl-Variante „Mischbrot“ · Hinweis unter dem Umschalter · `src/content/recipes/br-03-roggenmischbrot.md:20` <a id="t-br-03-variants-01-note"></a>

- **Aktuell:** Der Roggen bringt eine feine Säure und hält das Brot länger frisch.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

### Mehl-Variante „Bauernbrot“

**`BR-03.variants.02.note`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Mehl-Variante „Bauernbrot“ · Hinweis unter dem Umschalter · `src/content/recipes/br-03-roggenmischbrot.md:32` <a id="t-br-03-variants-02-note"></a>

- **Aktuell:** Das 1050 bindet mehr Wasser, deshalb kommt hier etwas mehr rein.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

### Umschalter plan

**`BR-03.plans.nacht.label`** · Valentins Text · Umschalter plan · Option 1 · `src/content/recipes/br-03-roggenmischbrot.md:46` <a id="t-br-03-plans-nacht-label"></a>

- **Aktuell:** Über Nacht
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-03.plans.nacht.choicenote`** · Valentins Text · Umschalter plan · Notiz bei Hover/Antippen (empfohlen: erste Zeile „meine empfehlung“, PlanToggle.astro) · `src/content/recipes/br-03-roggenmischbrot.md:47` <a id="t-br-03-plans-nacht-choicenote"></a>

- **Aktuell:** meine empfehlung / für mehr aroma und bessere verträglichkeit
<!-- vorschlag -->
- **Vorschlag 1:** meine empfehlung / für mehr aroma
- **Vorschlag 2:** meine empfehlung / für mehr aroma, und ich vertrage es besser
- **Hinweise:** Bäcker-Prüfung (docs/baecker-pruefung.md), Fund 4 (missverständlich): „bessere Verträglichkeit“ ist eine Gesundheitsaussage; für die Nacht im Kühlschrank nicht belegt. Vorschlag: nur „für mehr aroma“, in „Über pH4“ als eigene Erfahrung.
- **Deine Fassung:**

**`BR-03.plans.tag.label`** · Valentins Text · Umschalter plan · Option 2 · `src/content/recipes/br-03-roggenmischbrot.md:82` <a id="t-br-03-plans-tag-label"></a>

- **Aktuell:** An einem Tag
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-03.plans.tag.choicenote`** · Valentins Text · Umschalter plan · Notiz bei Hover/Antippen · `src/content/recipes/br-03-roggenmischbrot.md:83` <a id="t-br-03-plans-tag-choicenote"></a>

- **Aktuell:** wenn's mal schnell gehen muss
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

### Stückliste

**`BR-03.loaf.yieldlabel`** · Valentins Text · Stückliste · Kopf rechts (Ertrag) · `src/content/recipes/br-03-roggenmischbrot.md` <a id="t-br-03-loaf-yieldlabel"></a>

- **Aktuell:** 1 laib
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-03.loaf.basket`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Stückliste · Fußzeile (Gärkorb/Form) · `src/content/recipes/br-03-roggenmischbrot.md:6` <a id="t-br-03-loaf-basket"></a>

- **Aktuell:** gärkorb rund ø 22 cm
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

### Stückliste „Mischbrot“

**`BR-03.variants.01.ingredients.01`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Stückliste „Mischbrot“ · Pos. 01 (Menge / Zutat) · `src/content/recipes/br-03-roggenmischbrot.md:23` <a id="t-br-03-variants-01-ingredients-01"></a>

- **Aktuell:** 460 g / Weizenmehl T65/T55/550 S-Fit
<!-- vorschlag -->
- **Hinweise:** Notiz im Code (englisch): Round 6, block 35: T65, T55 and 550 S-Fit count as one light flour; amounts confirmed round 7 (550 S-Fit water)
- **Deine Fassung:**

**`BR-03.variants.01.ingredients.02`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Stückliste „Mischbrot“ · Pos. 02 (Menge / Zutat) · `src/content/recipes/br-03-roggenmischbrot.md:24` <a id="t-br-03-variants-01-ingredients-02"></a>

- **Aktuell:** 115 g / Roggenvollkornmehl
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-03.variants.01.ingredients.03`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Stückliste „Mischbrot“ · Pos. 03 (Menge / Zutat) · `src/content/recipes/br-03-roggenmischbrot.md:25` <a id="t-br-03-variants-01-ingredients-03"></a>

- **Aktuell:** 390 g / Wasser
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-03.variants.01.ingredients.04`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Stückliste „Mischbrot“ · Pos. 04 (Menge / Zutat) · `src/content/recipes/br-03-roggenmischbrot.md:26` <a id="t-br-03-variants-01-ingredients-04"></a>

- **Aktuell:** 120 g / Starter
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-03.variants.01.ingredients.05`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Stückliste „Mischbrot“ · Pos. 05 (Menge / Zutat) · `src/content/recipes/br-03-roggenmischbrot.md:27` <a id="t-br-03-variants-01-ingredients-05"></a>

- **Aktuell:** 11 g / Salz
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

### Stückliste „Bauernbrot“

**`BR-03.variants.02.ingredients.01`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Stückliste „Bauernbrot“ · Pos. 01 (Menge / Zutat) · `src/content/recipes/br-03-roggenmischbrot.md:34` <a id="t-br-03-variants-02-ingredients-01"></a>

- **Aktuell:** 460 g / Weizenmehl Type 1050
<!-- vorschlag -->
- **Vorschlag 1:** 460 g / Weizenmehl 1050
- **Hinweise:** Textvorschlag, Grund (uneinheitlich): BR-02 schreibt „Weizenmehl 1050“ und die Mehl-Seite „1050“, hier steht „Type 1050“.
- **Deine Fassung:**

**`BR-03.variants.02.ingredients.02`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Stückliste „Bauernbrot“ · Pos. 02 (Menge / Zutat) · `src/content/recipes/br-03-roggenmischbrot.md:35` <a id="t-br-03-variants-02-ingredients-02"></a>

- **Aktuell:** 115 g / Roggenvollkornmehl
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-03.variants.02.ingredients.03`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Stückliste „Bauernbrot“ · Pos. 03 (Menge / Zutat) · `src/content/recipes/br-03-roggenmischbrot.md:36` <a id="t-br-03-variants-02-ingredients-03"></a>

- **Aktuell:** 400 g / Wasser
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-03.variants.02.ingredients.04`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Stückliste „Bauernbrot“ · Pos. 04 (Menge / Zutat) · `src/content/recipes/br-03-roggenmischbrot.md:37` <a id="t-br-03-variants-02-ingredients-04"></a>

- **Aktuell:** 120 g / Starter
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-03.variants.02.ingredients.05`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Stückliste „Bauernbrot“ · Pos. 05 (Menge / Zutat) · `src/content/recipes/br-03-roggenmischbrot.md:38` <a id="t-br-03-variants-02-ingredients-05"></a>

- **Aktuell:** 11 g / Salz
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

### Schriftfeld

**`BR-03.plans.nacht.label.2`** · Valentins Text · Schriftfeld · plan, nur Desktop („Über Nacht“) · `src/content/recipes/br-03-roggenmischbrot.md:46` <a id="t-br-03-plans-nacht-label-2"></a>

- **Aktuell:** Über Nacht
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-03.plans.nacht.duration.2`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Schriftfeld · dauer, nur Desktop („Über Nacht“) · `src/content/recipes/br-03-roggenmischbrot.md:48` <a id="t-br-03-plans-nacht-duration-2"></a>

- **Aktuell:** ca. 23 h
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-03.plans.tag.label.2`** · Valentins Text · Schriftfeld · plan, nur Desktop („An einem Tag“) · `src/content/recipes/br-03-roggenmischbrot.md:82` <a id="t-br-03-plans-tag-label-2"></a>

- **Aktuell:** An einem Tag
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-03.plans.tag.duration.2`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Schriftfeld · dauer, nur Desktop („An einem Tag“) · `src/content/recipes/br-03-roggenmischbrot.md:84` <a id="t-br-03-plans-tag-duration-2"></a>

- **Aktuell:** ca. 11 h
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-03.schriftfeld.stand-datum-der-letzten-aenderung`** · technisches Label · Schriftfeld · stand (Datum der letzten Änderung, automatisch aus Git) · `src/lib/recipeStand.ts:26` <a id="t-br-03-schriftfeld-stand-datum-der-letzten-aenderung"></a>

- **Aktuell:** 12/2026
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

### Krume

**`BR-03.krume.mischbrot.foto-vorgelesen`** · technisches Label · Krume · „Mischbrot“ · Foto, vorgelesen · `src/pages/rezepte/[slug].astro` <a id="t-br-03-krume-mischbrot-foto-vorgelesen"></a>

- **Aktuell:** Anschnitt von Roggenmischbrot
<!-- vorschlag -->
- **Vorschlag 1:** Anschnitt von Weizenmischbrot
- **Vorschlag 2:** Anschnitt von Mischbrot mit Roggen
- **Hinweise:** Bäcker-Prüfung (docs/baecker-pruefung.md), Fund 10 (falsch): „Roggenmischbrot“ heißt nach den Leitsätzen mehr als 50 % Roggen; dieses hat 20 %, ist also ein Weizenmischbrot. Vorschlag: „Weizenmischbrot“ oder „Mischbrot mit Roggen“.
- **Deine Fassung:**

**`BR-03.krume.bauernbrot.foto-fehlt-noch-platzhalter`** · technisches Label · Krume · „Bauernbrot“ · Foto fehlt noch (Platzhalter) · `src/components/PhotoPlaceholder.astro:4` <a id="t-br-03-krume-bauernbrot-foto-fehlt-noch-platzhalter"></a>

- **Aktuell:** foto folgt
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-03.krume.mischbrot.bildunterschrift-rechts`** · technisches Label · Krume · „Mischbrot“ · Bildunterschrift rechts · `src/pages/rezepte/[slug].astro` <a id="t-br-03-krume-mischbrot-bildunterschrift-rechts"></a>

- **Aktuell:** krume vom mischbrot
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-03.krume.bauernbrot.bildunterschrift-rechts`** · technisches Label · Krume · „Bauernbrot“ · Bildunterschrift rechts · `src/pages/rezepte/[slug].astro` <a id="t-br-03-krume-bauernbrot-bildunterschrift-rechts"></a>

- **Aktuell:** krume vom bauernbrot
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

### Arbeitsplan „Über Nacht“

**`BR-03.plans.nacht.steps.01.phase`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · Phase ab 010 · `src/content/recipes/br-03-roggenmischbrot.md:50` <a id="t-br-03-plans-nacht-steps-01-phase"></a>

- **Aktuell:** Vorabend
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-03.plans.nacht.steps.01.text`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 010 · Arbeitsgang · `src/content/recipes/br-03-roggenmischbrot.md:50` <a id="t-br-03-plans-nacht-steps-01-text"></a>

- **Aktuell:** Starter aus dem Kühlschrank nehmen und füttern.
<!-- vorschlag -->
- **Vorschlag 1:** Starter aus dem Kühlschrank nehmen und im Verhältnis ‹dein Verhältnis am Vorabend› füttern.
- **Hinweise:** Bäcker-Prüfung (docs/baecker-pruefung.md), Fund 3 (erledigt): Valentin, 22.12.: Aus dem Kühlschrank direkt füttern, am Backtag morgens ein paar Stunden vorher nochmal. Die Antwort in den Fragen ist daran angeglichen, als Entwurf. Früher (missverständlich): Die Fütterung am Vorabend hat kein Verhältnis, und die Frage „Wie oft backe ich …“ sagt „abends rausstellen, morgens füttern“.
- **Deine Fassung:**

**`BR-03.plans.nacht.steps.01.duration`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 010 · Dauer · `src/content/recipes/br-03-roggenmischbrot.md:50` <a id="t-br-03-plans-nacht-steps-01-duration"></a>

- **Aktuell:** 5 min
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-03.plans.nacht.steps.02.phase`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · Phase ab 020 · `src/content/recipes/br-03-roggenmischbrot.md:51` <a id="t-br-03-plans-nacht-steps-02-phase"></a>

- **Aktuell:** Morgens
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-03.plans.nacht.steps.02.text`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 020 · Arbeitsgang · `src/content/recipes/br-03-roggenmischbrot.md:51` <a id="t-br-03-plans-nacht-steps-02-text"></a>

- **Aktuell:** Starter füttern, etwas mehr ansetzen als das Rezept braucht (so bleibt genug für einen frischen Starter übrig), warten bis er verdoppelt ist.
<!-- vorschlag -->
- **Vorschlag 1:** Starter füttern, etwas mehr ansetzen als das Rezept braucht (so bleibt genug für einen frischen Starter übrig), warten, bis er verdoppelt ist.
- **Vorschlag 2:** Starter füttern, bei mir je ‹deine Menge› g Starter, Mehl und Wasser. Das ist etwas mehr, als das Rezept braucht, so bleibt genug für einen frischen Starter übrig. Warten, bis er verdoppelt ist.
- **Hinweise:** Bäcker-Prüfung (docs/baecker-pruefung.md), Lücke 4 (fehlt): Unklar, wie viel Starter man ansetzt (das Rezept braucht 120 g). Vorschlag: ein Halbsatz wie „je 50 g“ bei „etwas mehr ansetzen“. · Textvorschlag, Grund (Grammatik): Vor „bis“ fehlt ein Komma („warten, bis er verdoppelt ist“).
- **Deine Fassung:**

**`BR-03.plans.nacht.steps.02.duration`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 020 · Dauer · `src/content/recipes/br-03-roggenmischbrot.md:51` <a id="t-br-03-plans-nacht-steps-02-duration"></a>

- **Aktuell:** 3–6 h
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-03.plans.nacht.steps.03.phase`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · Phase ab 030 · `src/content/recipes/br-03-roggenmischbrot.md:52` <a id="t-br-03-plans-nacht-steps-03-phase"></a>

- **Aktuell:** Mittags
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-03.plans.nacht.steps.03.text`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 030 · Arbeitsgang · `src/content/recipes/br-03-roggenmischbrot.md:52` <a id="t-br-03-plans-nacht-steps-03-text"></a>

- **Aktuell:** Mehl und Wasser mischen und ruhen lassen (Autolyse). Starter und Salz kommen noch nicht dazu.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-03.plans.nacht.steps.03.duration`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 030 · Dauer · `src/content/recipes/br-03-roggenmischbrot.md:52` <a id="t-br-03-plans-nacht-steps-03-duration"></a>

- **Aktuell:** 45 min
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-03.plans.nacht.steps.03.note`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 030 · Randnotiz · `src/content/recipes/br-03-roggenmischbrot.md:52` <a id="t-br-03-plans-nacht-steps-03-note"></a>

- **Aktuell:** autolyse lasse ich meistens weg. starter kommt bei mir direkt mit rein.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-03.plans.nacht.steps.04.text`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 040 · Arbeitsgang · `src/content/recipes/br-03-roggenmischbrot.md:53` <a id="t-br-03-plans-nacht-steps-04-text"></a>

- **Aktuell:** Starter einarbeiten und 30 min ruhen lassen.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-03.plans.nacht.steps.04.duration`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 040 · Dauer · `src/content/recipes/br-03-roggenmischbrot.md:53` <a id="t-br-03-plans-nacht-steps-04-duration"></a>

- **Aktuell:** 30 min
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-03.plans.nacht.steps.05.text`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 050 · Arbeitsgang · `src/content/recipes/br-03-roggenmischbrot.md:54` <a id="t-br-03-plans-nacht-steps-05-text"></a>

- **Aktuell:** Salz einarbeiten und 30 min ruhen lassen.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-03.plans.nacht.steps.05.duration`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 050 · Dauer · `src/content/recipes/br-03-roggenmischbrot.md:54` <a id="t-br-03-plans-nacht-steps-05-duration"></a>

- **Aktuell:** 30 min
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-03.plans.nacht.steps.05.note`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 050 · Randnotiz · `src/content/recipes/br-03-roggenmischbrot.md:54` <a id="t-br-03-plans-nacht-steps-05-note"></a>

- **Aktuell:** das salz gebe ich meistens direkt vor dem ersten falten dazu. das verteilt sich dann schon.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-03.plans.nacht.steps.06.phase`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · Phase ab 060 · `src/content/recipes/br-03-roggenmischbrot.md:55` <a id="t-br-03-plans-nacht-steps-06-phase"></a>

- **Aktuell:** Nachmittags
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-03.plans.nacht.steps.06.text`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 060 · Arbeitsgang · `src/content/recipes/br-03-roggenmischbrot.md:55` <a id="t-br-03-plans-nacht-steps-06-text"></a>

- **Aktuell:** Stockgare mit 3–4 sanften Runden Dehnen und Falten im Abstand von 30 min, pro Runde 4 Züge. Ab dem Starter gerechnet dauert sie etwa 4,5–5 h, also 30–60 min kürzer als beim Weizenbrot. Der Teig riecht säuerlicher, das ist normal.
<!-- vorschlag -->
- **Vorschlag 1:** Stockgare mit 3–4 sanften Runden Dehnen und Falten im Abstand von 30 min, pro Runde 4 Züge. Dann weiter gehen lassen bis etwa +‹dein Ziel› % Volumen. Ab dem Starter gerechnet dauert sie etwa 4,5–5 h, also 30–60 min kürzer als beim Weizenbrot. Der Teig riecht säuerlicher, das ist normal.
- **Hinweise:** Bäcker-Prüfung (docs/baecker-pruefung.md), Fund 1 (missverständlich): Bei keiner Zeit steht, bei welcher Küchentemperatur sie gilt. Vorschlag: ein Satz für alle Rezepte, „Meine Zeiten gelten bei etwa ‹x› °C in der Küche“. · Bäcker-Prüfung (docs/baecker-pruefung.md), Fund 12 (missverständlich): Die Stockgare hat kein Volumenziel (die anderen Laibe nennen eins). Üblich wären etwa +40 %.
- **Deine Fassung:**

**`BR-03.plans.nacht.steps.06.duration`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 060 · Dauer · `src/content/recipes/br-03-roggenmischbrot.md:55` <a id="t-br-03-plans-nacht-steps-06-duration"></a>

- **Aktuell:** 3,5–4 h
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-03.plans.nacht.steps.06.note`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 060 · Randnotiz · `src/content/recipes/br-03-roggenmischbrot.md:55` <a id="t-br-03-plans-nacht-steps-06-note"></a>

- **Aktuell:** mit nassen händen arbeiten, roggen macht den teig klebriger.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-03.plans.nacht.steps.06.extranote`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 060 · zweite Randnotiz · `src/content/recipes/br-03-roggenmischbrot.md:55` <a id="t-br-03-plans-nacht-steps-06-extranote"></a>

- **Aktuell:** meistens ist die erste runde nur dehnen, danach mache ich coil folds, je nachdem wie weit der teig schon ist.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-03.plans.nacht.steps.07.phase`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · Phase ab 070 · `src/content/recipes/br-03-roggenmischbrot.md:56` <a id="t-br-03-plans-nacht-steps-07-phase"></a>

- **Aktuell:** Abends
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-03.plans.nacht.steps.07.text`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 070 · Arbeitsgang · `src/content/recipes/br-03-roggenmischbrot.md:56` <a id="t-br-03-plans-nacht-steps-07-text"></a>

- **Aktuell:** Vorformen und 20 min offen ruhen lassen. Dann falten, aufrollen und mit der Naht nach unten auf der unbemehlten Fläche zu dir ziehen, bis die Oberfläche straff ist. Mit der Naht nach oben in den bemehlten Gärkorb legen. Dann den Teig im Wechsel von links und von rechts über die Naht ziehen.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-03.plans.nacht.steps.07.duration`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 070 · Dauer · `src/content/recipes/br-03-roggenmischbrot.md:56` <a id="t-br-03-plans-nacht-steps-07-duration"></a>

- **Aktuell:** 40 min
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-03.plans.nacht.steps.07.note`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 070 · Randnotiz · `src/content/recipes/br-03-roggenmischbrot.md:56` <a id="t-br-03-plans-nacht-steps-07-note"></a>

- **Aktuell:** gärkorb großzügig bemehlen
<!-- vorschlag -->
- **Hinweise:** Bäcker-Prüfung (docs/baecker-pruefung.md), Fund 31 (Geschmackssache): Reismehl, Roggenmehl oder Stärke kleben weniger als Weizenmehl; den Topf zu bemehlen ist unüblich. So lassen.
- **Deine Fassung:**

**`BR-03.plans.nacht.steps.08.text`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 080 · Arbeitsgang · `src/content/recipes/br-03-roggenmischbrot.md:57` <a id="t-br-03-plans-nacht-steps-08-text"></a>

- **Aktuell:** Abgedeckt in den Kühlschrank.
<!-- vorschlag -->
- **Vorschlag 1:** Abgedeckt in den Kühlschrank. Meiner hat ‹deine Kühlschrank-Temperatur› °C.
- **Hinweise:** Bäcker-Prüfung (docs/baecker-pruefung.md), Fund 7 (Geschmackssache): Der Kühlschrank hat keine Temperatur. Höchstens eine Randnotiz „mein kühlschrank hat ‹x› °C“.
- **Deine Fassung:**

**`BR-03.plans.nacht.steps.08.duration`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 080 · Dauer · `src/content/recipes/br-03-roggenmischbrot.md:57` <a id="t-br-03-plans-nacht-steps-08-duration"></a>

- **Aktuell:** 12–14 h
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-03.plans.nacht.steps.09.phase`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · Phase ab 090 · `src/content/recipes/br-03-roggenmischbrot.md:58` <a id="t-br-03-plans-nacht-steps-09-phase"></a>

- **Aktuell:** Tag 2
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-03.plans.nacht.steps.09.text`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 090 · Arbeitsgang (Backschritt, bekommt bei anderer Menge den Zusatz aus „Überall“) · `src/content/recipes/br-03-roggenmischbrot.md:58` <a id="t-br-03-plans-nacht-steps-09-text"></a>

- **Aktuell:** Topf 50 min bei 250 °C vorheizen. Den Teig direkt aus dem Kühlschrank stürzen, leicht bemehlen und oben etwa 1 cm tief schräg einschneiden. 15–20 min mit Deckel bei 250 °C, dann 25–30 min ohne Deckel bei 220 °C. Die letzten 10 min backe ich ohne Topf direkt auf dem Rost.
<!-- vorschlag -->
- **Vorschlag 1:** Topf 50 min bei 250 °C vorheizen. Den Teig direkt aus dem Kühlschrank stürzen, leicht bemehlen und oben etwa 1 cm tief schräg einschneiden. 15–20 min mit Deckel bei 250 °C, dann 25–30 min ohne Deckel bei 220 °C. Davon die letzten 10 min ohne Topf direkt auf dem Rost.
- **Hinweise:** Bäcker-Prüfung (docs/baecker-pruefung.md), Fund 8 (Geschmackssache): Einschneiden im heißen Topf; bei 1,5× ist der 3-l-Topf zu klein (Vorschlag: zusätzlich „größerer topf“); 50 min Vorheizen sind reichlich. · Bäcker-Prüfung (docs/baecker-pruefung.md), Fund 13 (missverständlich): Unklar, ob die letzten 10 min in den 25–30 min stecken. Vorschlag: „Davon die letzten 10 min ohne Topf direkt auf dem Rost.“
- **Deine Fassung:**

**`BR-03.plans.nacht.steps.09.duration`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 090 · Dauer · `src/content/recipes/br-03-roggenmischbrot.md:58` <a id="t-br-03-plans-nacht-steps-09-duration"></a>

- **Aktuell:** 1,5 h
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-03.plans.nacht.steps.10.text`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 100 · Arbeitsgang · `src/content/recipes/br-03-roggenmischbrot.md:59` <a id="t-br-03-plans-nacht-steps-10-text"></a>

- **Aktuell:** Mindestens 2 h auf dem Gitter auskühlen lassen.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-03.plans.nacht.steps.10.duration`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 100 · Dauer · `src/content/recipes/br-03-roggenmischbrot.md:59` <a id="t-br-03-plans-nacht-steps-10-duration"></a>

- **Aktuell:** 2 h
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

### Arbeitsplan „An einem Tag“

**`BR-03.plans.tag.steps.01.phase`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · Phase ab 010 · `src/content/recipes/br-03-roggenmischbrot.md:86` <a id="t-br-03-plans-tag-steps-01-phase"></a>

- **Aktuell:** Morgens
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-03.plans.tag.steps.01.text`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · 010 · Arbeitsgang · `src/content/recipes/br-03-roggenmischbrot.md:86` <a id="t-br-03-plans-tag-steps-01-text"></a>

- **Aktuell:** Starter füttern, etwas mehr ansetzen als das Rezept braucht (so bleibt genug für einen frischen Starter übrig), warten bis er verdoppelt ist.
<!-- vorschlag -->
- **Vorschlag 1:** Starter füttern, etwas mehr ansetzen als das Rezept braucht (so bleibt genug für einen frischen Starter übrig), warten, bis er verdoppelt ist. War er länger im Kühlschrank, füttere ich ihn am Vorabend schon einmal.
- **Vorschlag 2:** Starter füttern, bei mir je ‹deine Menge› g Starter, Mehl und Wasser. Das ist etwas mehr, als das Rezept braucht, so bleibt genug für einen frischen Starter übrig. Warten, bis er verdoppelt ist. War er länger im Kühlschrank, füttere ich ihn am Vorabend schon einmal.
- **Hinweise:** Bäcker-Prüfung (docs/baecker-pruefung.md), Fund 2 (missverständlich): Im Plan „An einem Tag“ fehlt die Fütterung am Vorabend; ein Starter direkt aus dem Kühlschrank verdoppelt in 3–6 h oft nicht. · Bäcker-Prüfung (docs/baecker-pruefung.md), Lücke 4 (fehlt): Unklar, wie viel Starter man ansetzt (das Rezept braucht 120 g). Vorschlag: ein Halbsatz wie „je 50 g“ bei „etwas mehr ansetzen“. · Textvorschlag, Grund (Grammatik): Vor „bis“ fehlt ein Komma („warten, bis er verdoppelt ist“).
- **Deine Fassung:**

**`BR-03.plans.tag.steps.01.duration`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · 010 · Dauer · `src/content/recipes/br-03-roggenmischbrot.md:86` <a id="t-br-03-plans-tag-steps-01-duration"></a>

- **Aktuell:** 3–6 h
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-03.plans.tag.steps.02.phase`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · Phase ab 020 · `src/content/recipes/br-03-roggenmischbrot.md:87` <a id="t-br-03-plans-tag-steps-02-phase"></a>

- **Aktuell:** Mittags
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-03.plans.tag.steps.02.text`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · 020 · Arbeitsgang · `src/content/recipes/br-03-roggenmischbrot.md:87` <a id="t-br-03-plans-tag-steps-02-text"></a>

- **Aktuell:** Mehl und Wasser mischen und ruhen lassen (Autolyse). Starter und Salz kommen noch nicht dazu.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-03.plans.tag.steps.02.duration`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · 020 · Dauer · `src/content/recipes/br-03-roggenmischbrot.md:87` <a id="t-br-03-plans-tag-steps-02-duration"></a>

- **Aktuell:** 45 min
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-03.plans.tag.steps.02.note`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · 020 · Randnotiz · `src/content/recipes/br-03-roggenmischbrot.md:87` <a id="t-br-03-plans-tag-steps-02-note"></a>

- **Aktuell:** autolyse lasse ich meistens weg. starter kommt bei mir direkt mit rein.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-03.plans.tag.steps.03.text`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · 030 · Arbeitsgang · `src/content/recipes/br-03-roggenmischbrot.md:88` <a id="t-br-03-plans-tag-steps-03-text"></a>

- **Aktuell:** Starter einarbeiten und 30 min ruhen lassen.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-03.plans.tag.steps.03.duration`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · 030 · Dauer · `src/content/recipes/br-03-roggenmischbrot.md:88` <a id="t-br-03-plans-tag-steps-03-duration"></a>

- **Aktuell:** 30 min
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-03.plans.tag.steps.04.text`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · 040 · Arbeitsgang · `src/content/recipes/br-03-roggenmischbrot.md:89` <a id="t-br-03-plans-tag-steps-04-text"></a>

- **Aktuell:** Salz einarbeiten und 30 min ruhen lassen.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-03.plans.tag.steps.04.duration`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · 040 · Dauer · `src/content/recipes/br-03-roggenmischbrot.md:89` <a id="t-br-03-plans-tag-steps-04-duration"></a>

- **Aktuell:** 30 min
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-03.plans.tag.steps.04.note`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · 040 · Randnotiz · `src/content/recipes/br-03-roggenmischbrot.md:89` <a id="t-br-03-plans-tag-steps-04-note"></a>

- **Aktuell:** das salz gebe ich meistens direkt vor dem ersten falten dazu. das verteilt sich dann schon.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-03.plans.tag.steps.05.phase`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · Phase ab 050 · `src/content/recipes/br-03-roggenmischbrot.md:90` <a id="t-br-03-plans-tag-steps-05-phase"></a>

- **Aktuell:** Nachmittags
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-03.plans.tag.steps.05.text`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · 050 · Arbeitsgang · `src/content/recipes/br-03-roggenmischbrot.md:90` <a id="t-br-03-plans-tag-steps-05-text"></a>

- **Aktuell:** Stockgare mit 3–4 sanften Runden Dehnen und Falten im Abstand von 30 min, pro Runde 4 Züge. Ab dem Starter gerechnet dauert sie etwa 4,5–5 h, also 30–60 min kürzer als beim Weizenbrot. Der Teig riecht säuerlicher, das ist normal.
<!-- vorschlag -->
- **Vorschlag 1:** Stockgare mit 3–4 sanften Runden Dehnen und Falten im Abstand von 30 min, pro Runde 4 Züge. Dann weiter gehen lassen bis etwa +‹dein Ziel› % Volumen. Ab dem Starter gerechnet dauert sie etwa 4,5–5 h, also 30–60 min kürzer als beim Weizenbrot. Der Teig riecht säuerlicher, das ist normal.
- **Hinweise:** Bäcker-Prüfung (docs/baecker-pruefung.md), Fund 1 (missverständlich): Bei keiner Zeit steht, bei welcher Küchentemperatur sie gilt. Vorschlag: ein Satz für alle Rezepte, „Meine Zeiten gelten bei etwa ‹x› °C in der Küche“. · Bäcker-Prüfung (docs/baecker-pruefung.md), Fund 12 (missverständlich): Die Stockgare hat kein Volumenziel (die anderen Laibe nennen eins). Üblich wären etwa +40 %.
- **Deine Fassung:**

**`BR-03.plans.tag.steps.05.duration`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · 050 · Dauer · `src/content/recipes/br-03-roggenmischbrot.md:90` <a id="t-br-03-plans-tag-steps-05-duration"></a>

- **Aktuell:** 3,5–4 h
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-03.plans.tag.steps.05.note`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · 050 · Randnotiz · `src/content/recipes/br-03-roggenmischbrot.md:90` <a id="t-br-03-plans-tag-steps-05-note"></a>

- **Aktuell:** mit nassen händen arbeiten, roggen macht den teig klebriger.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-03.plans.tag.steps.05.extranote`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · 050 · zweite Randnotiz · `src/content/recipes/br-03-roggenmischbrot.md:90` <a id="t-br-03-plans-tag-steps-05-extranote"></a>

- **Aktuell:** meistens ist die erste runde nur dehnen, danach mache ich coil folds, je nachdem wie weit der teig schon ist.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-03.plans.tag.steps.06.phase`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · Phase ab 060 · `src/content/recipes/br-03-roggenmischbrot.md:91` <a id="t-br-03-plans-tag-steps-06-phase"></a>

- **Aktuell:** Abends
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-03.plans.tag.steps.06.text`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · 060 · Arbeitsgang · `src/content/recipes/br-03-roggenmischbrot.md:91` <a id="t-br-03-plans-tag-steps-06-text"></a>

- **Aktuell:** Vorformen und 20 min offen ruhen lassen. Dann falten, aufrollen und mit der Naht nach unten auf der unbemehlten Fläche zu dir ziehen, bis die Oberfläche straff ist. Mit der Naht nach oben in den bemehlten Gärkorb legen. Dann den Teig im Wechsel von links und von rechts über die Naht ziehen.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-03.plans.tag.steps.06.duration`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · 060 · Dauer · `src/content/recipes/br-03-roggenmischbrot.md:91` <a id="t-br-03-plans-tag-steps-06-duration"></a>

- **Aktuell:** 40 min
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-03.plans.tag.steps.06.note`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · 060 · Randnotiz · `src/content/recipes/br-03-roggenmischbrot.md:91` <a id="t-br-03-plans-tag-steps-06-note"></a>

- **Aktuell:** gärkorb großzügig bemehlen
<!-- vorschlag -->
- **Hinweise:** Bäcker-Prüfung (docs/baecker-pruefung.md), Fund 31 (Geschmackssache): Reismehl, Roggenmehl oder Stärke kleben weniger als Weizenmehl; den Topf zu bemehlen ist unüblich. So lassen.
- **Deine Fassung:**

**`BR-03.plans.tag.steps.07.text`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · 070 · Arbeitsgang · `src/content/recipes/br-03-roggenmischbrot.md:92` <a id="t-br-03-plans-tag-steps-07-text"></a>

- **Aktuell:** Stückgare im Gärkorb bei Raumtemperatur.
<!-- vorschlag -->
- **Vorschlag 1:** Stückgare im Gärkorb bei Zimmertemperatur.
- **Hinweise:** Textvorschlag, Grund (uneinheitlich): Die Starter-Seite und die Fragen sagen „Zimmertemperatur“, die Rezepte „Raumtemperatur“. Gemeint ist dasselbe.
- **Deine Fassung:**

**`BR-03.plans.tag.steps.07.duration`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · 070 · Dauer · `src/content/recipes/br-03-roggenmischbrot.md:92` <a id="t-br-03-plans-tag-steps-07-duration"></a>

- **Aktuell:** ca. 1 h
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-03.plans.tag.steps.08.text`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · 080 · Arbeitsgang · `src/content/recipes/br-03-roggenmischbrot.md:93` <a id="t-br-03-plans-tag-steps-08-text"></a>

- **Aktuell:** Topf 50 min bei 250 °C vorheizen (Start noch während der Stückgare).
<!-- vorschlag -->
- **Hinweise:** Bäcker-Prüfung (docs/baecker-pruefung.md), Fund 8 (Geschmackssache): Einschneiden im heißen Topf; bei 1,5× ist der 3-l-Topf zu klein (Vorschlag: zusätzlich „größerer topf“); 50 min Vorheizen sind reichlich.
- **Deine Fassung:**

**`BR-03.plans.tag.steps.08.duration`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · 080 · Dauer · `src/content/recipes/br-03-roggenmischbrot.md:93` <a id="t-br-03-plans-tag-steps-08-duration"></a>

- **Aktuell:** 50 min
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-03.plans.tag.steps.09.text`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · 090 · Arbeitsgang (Backschritt, bekommt bei anderer Menge den Zusatz aus „Überall“) · `src/content/recipes/br-03-roggenmischbrot.md:94` <a id="t-br-03-plans-tag-steps-09-text"></a>

- **Aktuell:** Den Teig stürzen, leicht bemehlen und oben etwa 1 cm tief schräg einschneiden. 15–20 min mit Deckel bei 250 °C, dann 25–30 min ohne Deckel bei 220 °C. Die letzten 10 min backe ich ohne Topf direkt auf dem Rost.
<!-- vorschlag -->
- **Vorschlag 1:** Den Teig stürzen, leicht bemehlen und oben etwa 1 cm tief schräg einschneiden. 15–20 min mit Deckel bei 250 °C, dann 25–30 min ohne Deckel bei 220 °C. Davon die letzten 10 min ohne Topf direkt auf dem Rost.
- **Hinweise:** Bäcker-Prüfung (docs/baecker-pruefung.md), Fund 13 (missverständlich): Unklar, ob die letzten 10 min in den 25–30 min stecken. Vorschlag: „Davon die letzten 10 min ohne Topf direkt auf dem Rost.“
- **Deine Fassung:**

**`BR-03.plans.tag.steps.09.duration`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · 090 · Dauer · `src/content/recipes/br-03-roggenmischbrot.md:94` <a id="t-br-03-plans-tag-steps-09-duration"></a>

- **Aktuell:** 40–50 min
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-03.plans.tag.steps.10.text`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · 100 · Arbeitsgang · `src/content/recipes/br-03-roggenmischbrot.md:95` <a id="t-br-03-plans-tag-steps-10-text"></a>

- **Aktuell:** Mindestens 2 h auf dem Gitter auskühlen lassen.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-03.plans.tag.steps.10.duration`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · 100 · Dauer · `src/content/recipes/br-03-roggenmischbrot.md:95` <a id="t-br-03-plans-tag-steps-10-duration"></a>

- **Aktuell:** 2 h
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

### Zeitplan „Über Nacht“

**`BR-03.plans.nacht.schedule.start`** · technisches Label · Zeitplan „Über Nacht“ · Tagesnamen unter der Leiste (aus dem Start vorabend 21:00) · `src/content/recipes/br-03-roggenmischbrot.md:61` <a id="t-br-03-plans-nacht-schedule-start"></a>

- **Aktuell:** vorabend / tag 1 / tag 2
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-03.plans.nacht.schedule.segments.01`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „Über Nacht“ · Abschnitt 1 (Name / Dauer) · `src/content/recipes/br-03-roggenmischbrot.md:63` <a id="t-br-03-plans-nacht-schedule-segments-01"></a>

- **Aktuell:** starter / über nacht
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-03.plans.nacht.schedule.segments.02`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „Über Nacht“ · Abschnitt 2 (Name / Dauer) · `src/content/recipes/br-03-roggenmischbrot.md:64` <a id="t-br-03-plans-nacht-schedule-segments-02"></a>

- **Aktuell:** starter / 3–6 h
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-03.plans.nacht.schedule.segments.03`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „Über Nacht“ · Abschnitt 3 (Name / Dauer) · `src/content/recipes/br-03-roggenmischbrot.md:65` <a id="t-br-03-plans-nacht-schedule-segments-03"></a>

- **Aktuell:** autolyse / 45 min
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-03.plans.nacht.schedule.segments.04`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „Über Nacht“ · Abschnitt 4 (Name / Dauer) · `src/content/recipes/br-03-roggenmischbrot.md:66` <a id="t-br-03-plans-nacht-schedule-segments-04"></a>

- **Aktuell:** stockgare / 4,5–5 h
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-03.plans.nacht.schedule.segments.05`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „Über Nacht“ · Abschnitt 5 (Name / Dauer) · `src/content/recipes/br-03-roggenmischbrot.md:67` <a id="t-br-03-plans-nacht-schedule-segments-05"></a>

- **Aktuell:** formen / 40 min
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-03.plans.nacht.schedule.segments.06`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „Über Nacht“ · Abschnitt 6 (Name / Dauer) · `src/content/recipes/br-03-roggenmischbrot.md:68` <a id="t-br-03-plans-nacht-schedule-segments-06"></a>

- **Aktuell:** kühlschrank / 12–14 h
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-03.plans.nacht.schedule.segments.07`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „Über Nacht“ · Abschnitt 7 (Name / Dauer) · `src/content/recipes/br-03-roggenmischbrot.md:69` <a id="t-br-03-plans-nacht-schedule-segments-07"></a>

- **Aktuell:** ofen / 40–50 min
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-03.plans.nacht.schedule.segments.08`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „Über Nacht“ · Abschnitt 8 (Name / Dauer) · `src/content/recipes/br-03-roggenmischbrot.md:70` <a id="t-br-03-plans-nacht-schedule-segments-08"></a>

- **Aktuell:** auskühlen / 2 h
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-03.plans.nacht.schedule.notes.01`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „Über Nacht“ · Handgriff 1 · `src/content/recipes/br-03-roggenmischbrot.md:73` <a id="t-br-03-plans-nacht-schedule-notes-01"></a>

- **Aktuell:** starter raus, füttern
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-03.plans.nacht.schedule.notes.02`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „Über Nacht“ · Handgriff 2 · `src/content/recipes/br-03-roggenmischbrot.md:74` <a id="t-br-03-plans-nacht-schedule-notes-02"></a>

- **Aktuell:** nochmal füttern
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-03.plans.nacht.schedule.notes.03`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „Über Nacht“ · Handgriff 3 · `src/content/recipes/br-03-roggenmischbrot.md:75` <a id="t-br-03-plans-nacht-schedule-notes-03"></a>

- **Aktuell:** mehl + wasser mischen
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-03.plans.nacht.schedule.notes.04`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „Über Nacht“ · Handgriff 4 · `src/content/recipes/br-03-roggenmischbrot.md:76` <a id="t-br-03-plans-nacht-schedule-notes-04"></a>

- **Aktuell:** starter + salz rein
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-03.plans.nacht.schedule.notes.05`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „Über Nacht“ · Handgriff 5 · `src/content/recipes/br-03-roggenmischbrot.md:77` <a id="t-br-03-plans-nacht-schedule-notes-05"></a>

- **Aktuell:** sanft falten
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-03.plans.nacht.schedule.notes.06`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „Über Nacht“ · Handgriff 6 · `src/content/recipes/br-03-roggenmischbrot.md:78` <a id="t-br-03-plans-nacht-schedule-notes-06"></a>

- **Aktuell:** formen
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-03.plans.nacht.schedule.notes.07`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „Über Nacht“ · Handgriff 7 · `src/content/recipes/br-03-roggenmischbrot.md:79` <a id="t-br-03-plans-nacht-schedule-notes-07"></a>

- **Aktuell:** ofen vorheizen
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-03.plans.nacht.schedule.notes.08`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „Über Nacht“ · Handgriff 8 · `src/content/recipes/br-03-roggenmischbrot.md:80` <a id="t-br-03-plans-nacht-schedule-notes-08"></a>

- **Aktuell:** einschneiden, ab in den ofen
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

### Zeitplan „An einem Tag“

**`BR-03.plans.tag.schedule.start`** · technisches Label · Zeitplan „An einem Tag“ · Tagesnamen unter der Leiste (aus dem Start tag 1 09:30) · `src/content/recipes/br-03-roggenmischbrot.md:97` <a id="t-br-03-plans-tag-schedule-start"></a>

- **Aktuell:** tag 1
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-03.plans.tag.schedule.segments.01`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „An einem Tag“ · Abschnitt 1 (Name / Dauer) · `src/content/recipes/br-03-roggenmischbrot.md:99` <a id="t-br-03-plans-tag-schedule-segments-01"></a>

- **Aktuell:** starter / 3–6 h
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-03.plans.tag.schedule.segments.02`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „An einem Tag“ · Abschnitt 2 (Name / Dauer) · `src/content/recipes/br-03-roggenmischbrot.md:100` <a id="t-br-03-plans-tag-schedule-segments-02"></a>

- **Aktuell:** autolyse / 45 min
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-03.plans.tag.schedule.segments.03`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „An einem Tag“ · Abschnitt 3 (Name / Dauer) · `src/content/recipes/br-03-roggenmischbrot.md:101` <a id="t-br-03-plans-tag-schedule-segments-03"></a>

- **Aktuell:** stockgare / 4,5–5 h
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-03.plans.tag.schedule.segments.04`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „An einem Tag“ · Abschnitt 4 (Name / Dauer) · `src/content/recipes/br-03-roggenmischbrot.md:102` <a id="t-br-03-plans-tag-schedule-segments-04"></a>

- **Aktuell:** formen / 40 min
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-03.plans.tag.schedule.segments.05`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „An einem Tag“ · Abschnitt 5 (Name / Dauer) · `src/content/recipes/br-03-roggenmischbrot.md:103` <a id="t-br-03-plans-tag-schedule-segments-05"></a>

- **Aktuell:** stückgare / ca. 1 h
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-03.plans.tag.schedule.segments.06`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „An einem Tag“ · Abschnitt 6 (Name / Dauer) · `src/content/recipes/br-03-roggenmischbrot.md:104` <a id="t-br-03-plans-tag-schedule-segments-06"></a>

- **Aktuell:** ofen / 40–50 min
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-03.plans.tag.schedule.segments.07`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „An einem Tag“ · Abschnitt 7 (Name / Dauer) · `src/content/recipes/br-03-roggenmischbrot.md:105` <a id="t-br-03-plans-tag-schedule-segments-07"></a>

- **Aktuell:** auskühlen / 2 h
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-03.plans.tag.schedule.notes.01`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „An einem Tag“ · Handgriff 1 · `src/content/recipes/br-03-roggenmischbrot.md:108` <a id="t-br-03-plans-tag-schedule-notes-01"></a>

- **Aktuell:** starter füttern
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-03.plans.tag.schedule.notes.02`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „An einem Tag“ · Handgriff 2 · `src/content/recipes/br-03-roggenmischbrot.md:109` <a id="t-br-03-plans-tag-schedule-notes-02"></a>

- **Aktuell:** mehl + wasser mischen
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-03.plans.tag.schedule.notes.03`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „An einem Tag“ · Handgriff 3 · `src/content/recipes/br-03-roggenmischbrot.md:110` <a id="t-br-03-plans-tag-schedule-notes-03"></a>

- **Aktuell:** starter + salz rein
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-03.plans.tag.schedule.notes.04`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „An einem Tag“ · Handgriff 4 · `src/content/recipes/br-03-roggenmischbrot.md:111` <a id="t-br-03-plans-tag-schedule-notes-04"></a>

- **Aktuell:** sanft falten
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-03.plans.tag.schedule.notes.05`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „An einem Tag“ · Handgriff 5 · `src/content/recipes/br-03-roggenmischbrot.md:112` <a id="t-br-03-plans-tag-schedule-notes-05"></a>

- **Aktuell:** formen
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-03.plans.tag.schedule.notes.06`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „An einem Tag“ · Handgriff 6 · `src/content/recipes/br-03-roggenmischbrot.md:113` <a id="t-br-03-plans-tag-schedule-notes-06"></a>

- **Aktuell:** ofen vorheizen
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-03.plans.tag.schedule.notes.07`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „An einem Tag“ · Handgriff 7 · `src/content/recipes/br-03-roggenmischbrot.md:114` <a id="t-br-03-plans-tag-schedule-notes-07"></a>

- **Aktuell:** einschneiden, ab in den ofen
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

### PDF-Bereich

**`BR-03.pdf-bereich.vorschaubild-vorgelesen`** · technisches Label · PDF-Bereich · Vorschaubild, vorgelesen · `src/pages/rezepte/[slug].astro:362` <a id="t-br-03-pdf-bereich-vorschaubild-vorgelesen"></a>

- **Aktuell:** Vorschau: erste Seite des Rezept-PDFs Roggenmischbrot
<!-- vorschlag -->
- **Vorschlag 1:** Vorschau: erste Seite des Rezept-PDFs Weizenmischbrot
- **Vorschlag 2:** Vorschau: erste Seite des Rezept-PDFs Mischbrot mit Roggen
- **Hinweise:** Bäcker-Prüfung (docs/baecker-pruefung.md), Fund 10 (falsch): „Roggenmischbrot“ heißt nach den Leitsätzen mehr als 50 % Roggen; dieses hat 20 %, ist also ein Weizenmischbrot. Vorschlag: „Weizenmischbrot“ oder „Mischbrot mit Roggen“.
- **Deine Fassung:**

### Knopf zur FAQ der Startseite (Seitenleiste, mobil nach dem Arbeitsplan)

**`BR-03.knopf-zur-faq-der-startseite`** · technisches Label · Knopf zur FAQ der Startseite (Seitenleiste, mobil nach dem Arbeitsplan) · `src/components/LessonsLink.astro` <a id="t-br-03-knopf-zur-faq-der-startseite"></a>

- **Aktuell:** ? / Noch Fragen? →
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

### Weitere Texte aus dem Build (Zeichnungen, vorgelesene Texte)

**`BR-03.extra.ca-28`** · technisches Label · sichtbar · bei „Schriftfeld“ · Quelle nicht gefunden <a id="t-br-03-extra-ca-28"></a>

- **Aktuell:** ca. 28 %
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-03.extra.davon-roggen`** · technisches Label · sichtbar · bei „Schriftfeld“ · `src/lib/bakersFields.ts:131` <a id="t-br-03-extra-davon-roggen"></a>

- **Aktuell:** davon roggen
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-03.extra.ca-18`** · technisches Label · sichtbar · bei „Schriftfeld“ · Quelle nicht gefunden <a id="t-br-03-extra-ca-18"></a>

- **Aktuell:** ca. 18 %
<!-- vorschlag -->
- **Hinweise:** Bäcker-Prüfung (docs/baecker-pruefung.md), Fund 11 (missverständlich): „20 % Roggen“ im Untertitel und „ca. 18 %“ im Schriftfeld sehen nebeneinander wie ein Fehler aus. Vorschlag: „knapp 20 % Roggen“ oder nur „Mit Roggen.“
- **Deine Fassung:**

**`BR-03.extra.15-20-min-mit-deckel`** · technisches Label · sichtbar · bei „Arbeitsplan“ · Quelle nicht gefunden <a id="t-br-03-extra-15-20-min-mit-deckel"></a>

- **Aktuell:** 15–20 min, mit deckel
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

## BR-04 Saatenbrot

139 Texte: 8 Valentins Text, 117 Entwurf, 14 technisches Label.

Notizen im Code, die für viele Entwürfe dieser Seite gelten (englisch, wörtlich):

- 2026-12-20 (order point 3): the fold sentence is a margin note now (Valentin's words); the shaping step uses the sentences of BR-01 to BR-03. TODO(valentin): draft, the Vernähen sentence ("Dann den Teig im Wechsel von links und von rechts über die Naht ziehen.", Valentin 2026-12-20, also at the round basket) and its pdf word at the basket step.
- Entwurf aus incoming/rezepte-sauerteig.md (Grundablauf Laib), pdf lines: TODO(valentin): prüfen
- photos: TODO(valentin): loaf + crumb photo in src/assets/photos, then set published: true
- Entwurf aus incoming/rezepte-sauerteig.md (normale Größe), TODO(valentin): prüfen

### Browser-Tab, Suchmaschinen und Link-Vorschau

**`BR-04.browser-tab-und-link-vorschau.titel`** · technisches Label · Browser-Tab und Link-Vorschau · Titel · `src/layouts/BaseLayout.astro` <a id="t-br-04-browser-tab-und-link-vorschau-titel"></a>

- **Aktuell:** Saatenbrot · pH4
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-04.subtitle`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Suchmaschinen und Link-Vorschau · Beschreibung · `src/content/recipes/br-04-saatenbrot.md:4` <a id="t-br-04-subtitle"></a>

- **Aktuell:** Hanf und Leinsamen. Nussiges Aroma, saftige Krume und knusprige Leinsamen auf der Kruste.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-04.link-vorschau-bild.code-titel-zeile`** · technisches Label · Link-Vorschau-Bild · Code / Titel / Zeile · `src/pages/og/[slug].astro` <a id="t-br-04-link-vorschau-bild-code-titel-zeile"></a>

- **Aktuell:** BR-04 / Saatenbrot / BR-04 · über nacht · ca. 25 h
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

### Hero

**`BR-04.code`** · technisches Label · Hero · Code · `src/content/recipes/br-04-saatenbrot.md:2` <a id="t-br-04-code"></a>

- **Aktuell:** BR-04
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-04.title`** · Valentins Text · Hero · Titel (auch Navigation, Rezeptliste, Schriftfeld) · `src/content/recipes/br-04-saatenbrot.md:3` <a id="t-br-04-title"></a>

- **Aktuell:** Saatenbrot
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-04.subtitle.2`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Hero · Untertitel · `src/content/recipes/br-04-saatenbrot.md:4` <a id="t-br-04-subtitle-2"></a>

- **Aktuell:** Hanf und Leinsamen. Nussiges Aroma, saftige Krume und knusprige Leinsamen auf der Kruste.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-04.plans.nacht.duration`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Hero · Zeile unter dem Untertitel, Plan „Über Nacht“ · `src/content/recipes/br-04-saatenbrot.md:32` <a id="t-br-04-plans-nacht-duration"></a>

- **Aktuell:** ca. 25 h
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-04.plans.tag.duration`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Hero · Zeile unter dem Untertitel, Plan „An einem Tag“ · `src/content/recipes/br-04-saatenbrot.md:70` <a id="t-br-04-plans-tag-duration"></a>

- **Aktuell:** ca. 13 h
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-04.hero.foto-fehlt-noch-platzhalter`** · technisches Label · Hero · Foto fehlt noch (Platzhalter) · `src/components/PhotoPlaceholder.astro:4` <a id="t-br-04-hero-foto-fehlt-noch-platzhalter"></a>

- **Aktuell:** foto folgt
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-04.loaf.lengthcm+loaf.widthcm`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Hero · Maßlinie · `src/content/recipes/br-04-saatenbrot.md:6` <a id="t-br-04-loaf-lengthcm-loaf-widthcm"></a>

- **Aktuell:** ca. 25 × 20 cm, höhe ca. 10 cm
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-04.hero.masslinie-vorgelesen`** · Entwurf: Neutraler Satz, von Claude ohne Vorlage geschrieben. · Hero · Maßlinie, vorgelesen · `src/pages/rezepte/[slug].astro:153` <a id="t-br-04-hero-masslinie-vorgelesen"></a>

- **Aktuell:** Laib etwa 25 cm lang, 20 cm breit und etwa 10 cm hoch
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

### Mehl-Variante (nur vorgelesen, Tabellenbeschriftung „Zutaten …“)

**`BR-04.variants.01.label`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Mehl-Variante (nur vorgelesen, Tabellenbeschriftung „Zutaten …“) · `src/content/recipes/br-04-saatenbrot.md:10` <a id="t-br-04-variants-01-label"></a>

- **Aktuell:** Standard
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

### Umschalter plan

**`BR-04.plans.nacht.label`** · Valentins Text · Umschalter plan · Option 1 · `src/content/recipes/br-04-saatenbrot.md:30` <a id="t-br-04-plans-nacht-label"></a>

- **Aktuell:** Über Nacht
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-04.plans.nacht.choicenote`** · Valentins Text · Umschalter plan · Notiz bei Hover/Antippen (empfohlen: erste Zeile „meine empfehlung“, PlanToggle.astro) · `src/content/recipes/br-04-saatenbrot.md:31` <a id="t-br-04-plans-nacht-choicenote"></a>

- **Aktuell:** meine empfehlung / für mehr aroma und bessere verträglichkeit
<!-- vorschlag -->
- **Vorschlag 1:** meine empfehlung / für mehr aroma
- **Vorschlag 2:** meine empfehlung / für mehr aroma, und ich vertrage es besser
- **Hinweise:** Bäcker-Prüfung (docs/baecker-pruefung.md), Fund 4 (missverständlich): „bessere Verträglichkeit“ ist eine Gesundheitsaussage; für die Nacht im Kühlschrank nicht belegt. Vorschlag: nur „für mehr aroma“, in „Über pH4“ als eigene Erfahrung.
- **Deine Fassung:**

**`BR-04.plans.tag.label`** · Valentins Text · Umschalter plan · Option 2 · `src/content/recipes/br-04-saatenbrot.md:68` <a id="t-br-04-plans-tag-label"></a>

- **Aktuell:** An einem Tag
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-04.plans.tag.choicenote`** · Valentins Text · Umschalter plan · Notiz bei Hover/Antippen · `src/content/recipes/br-04-saatenbrot.md:69` <a id="t-br-04-plans-tag-choicenote"></a>

- **Aktuell:** wenn's mal schnell gehen muss
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

### Stückliste

**`BR-04.loaf.yieldlabel`** · Valentins Text · Stückliste · Kopf rechts (Ertrag) · `src/content/recipes/br-04-saatenbrot.md` <a id="t-br-04-loaf-yieldlabel"></a>

- **Aktuell:** 1 laib
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-04.variants.01.ingredients.01`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Stückliste · Pos. 01 (Menge / Zutat) · `src/content/recipes/br-04-saatenbrot.md:13` <a id="t-br-04-variants-01-ingredients-01"></a>

- **Aktuell:** 475 g / Weizenmehl T65/T55/550 S-Fit
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-04.variants.01.ingredients.02`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Stückliste · Pos. 02 (Menge / Zutat) · `src/content/recipes/br-04-saatenbrot.md:14` <a id="t-br-04-variants-01-ingredients-02"></a>

- **Aktuell:** 100 g / Weizenvollkornmehl
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-04.variants.01.ingredients.03`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Stückliste · Pos. 03 (Menge / Zutat) · `src/content/recipes/br-04-saatenbrot.md:15` <a id="t-br-04-variants-01-ingredients-03"></a>

- **Aktuell:** 385 g / Wasser
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-04.variants.01.ingredients.04`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Stückliste · Pos. 04 (Menge / Zutat) · `src/content/recipes/br-04-saatenbrot.md:16` <a id="t-br-04-variants-01-ingredients-04"></a>

- **Aktuell:** 120 g / Starter
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-04.variants.01.ingredients.05`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Stückliste · Pos. 05 (Menge / Zutat) · `src/content/recipes/br-04-saatenbrot.md:17` <a id="t-br-04-variants-01-ingredients-05"></a>

- **Aktuell:** 11 g / Salz
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-04.variants.01.ingredients.06`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Stückliste · Pos. 06 (Menge / Zutat) · `src/content/recipes/br-04-saatenbrot.md:18` <a id="t-br-04-variants-01-ingredients-06"></a>

- **Aktuell:** 30 g / Leinsamen (Quellstück)
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-04.variants.01.ingredients.07`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Stückliste · Pos. 07 (Menge / Zutat) · `src/content/recipes/br-04-saatenbrot.md:19` <a id="t-br-04-variants-01-ingredients-07"></a>

- **Aktuell:** 60 g / Wasser, kochend (Quellstück)
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-04.variants.01.ingredients.08`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Stückliste · Pos. 08 (Menge / Zutat) · `src/content/recipes/br-04-saatenbrot.md:20` <a id="t-br-04-variants-01-ingredients-08"></a>

- **Aktuell:** 20 g / Hanfsamen
<!-- vorschlag -->
- **Vorschlag 1:** 20 g / Hanfsamen, ‹geschält oder ungeschält›
- **Hinweise:** Bäcker-Prüfung (docs/baecker-pruefung.md), Fund 15 (Geschmackssache): „leicht bemehlen“ passt nicht auf die Saatenkruste; bei den Hanfsamen fehlt, ob sie geschält sind.
- **Deine Fassung:**

**`BR-04.variants.01.ingredients.09`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Stückliste · Pos. 09 (Menge / Zutat) · `src/content/recipes/br-04-saatenbrot.md:21` <a id="t-br-04-variants-01-ingredients-09"></a>

- **Aktuell:** 1 Handvoll / Leinsamen für die Kruste
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-04.loaf.basket`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Stückliste · Fußzeile (Gärkorb/Form) · `src/content/recipes/br-04-saatenbrot.md:6` <a id="t-br-04-loaf-basket"></a>

- **Aktuell:** gärkorb rund ø 22 cm
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

### Schriftfeld

**`BR-04.plans.nacht.label.2`** · Valentins Text · Schriftfeld · plan, nur Desktop („Über Nacht“) · `src/content/recipes/br-04-saatenbrot.md:30` <a id="t-br-04-plans-nacht-label-2"></a>

- **Aktuell:** Über Nacht
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-04.plans.nacht.duration.2`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Schriftfeld · dauer, nur Desktop („Über Nacht“) · `src/content/recipes/br-04-saatenbrot.md:32` <a id="t-br-04-plans-nacht-duration-2"></a>

- **Aktuell:** ca. 25 h
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-04.plans.tag.label.2`** · Valentins Text · Schriftfeld · plan, nur Desktop („An einem Tag“) · `src/content/recipes/br-04-saatenbrot.md:68` <a id="t-br-04-plans-tag-label-2"></a>

- **Aktuell:** An einem Tag
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-04.plans.tag.duration.2`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Schriftfeld · dauer, nur Desktop („An einem Tag“) · `src/content/recipes/br-04-saatenbrot.md:70` <a id="t-br-04-plans-tag-duration-2"></a>

- **Aktuell:** ca. 13 h
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-04.schriftfeld.stand-datum-der-letzten-aenderung`** · technisches Label · Schriftfeld · stand (Datum der letzten Änderung, automatisch aus Git) · `src/lib/recipeStand.ts:26` <a id="t-br-04-schriftfeld-stand-datum-der-letzten-aenderung"></a>

- **Aktuell:** 12/2026
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

### Krume

**`BR-04.krume.foto-fehlt-noch-platzhalter`** · technisches Label · Krume · Foto fehlt noch (Platzhalter) · `src/components/PhotoPlaceholder.astro:4` <a id="t-br-04-krume-foto-fehlt-noch-platzhalter"></a>

- **Aktuell:** foto folgt
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-04.krume.bildunterschrift-rechts`** · technisches Label · Krume · Bildunterschrift rechts · `src/pages/rezepte/[slug].astro` <a id="t-br-04-krume-bildunterschrift-rechts"></a>

- **Aktuell:** krume vom saatenbrot
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

### Arbeitsplan „Über Nacht“

**`BR-04.plans.nacht.steps.01.phase`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · Phase ab 010 · `src/content/recipes/br-04-saatenbrot.md:34` <a id="t-br-04-plans-nacht-steps-01-phase"></a>

- **Aktuell:** Vorabend
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-04.plans.nacht.steps.01.text`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 010 · Arbeitsgang · `src/content/recipes/br-04-saatenbrot.md:34` <a id="t-br-04-plans-nacht-steps-01-text"></a>

- **Aktuell:** Starter aus dem Kühlschrank nehmen und füttern.
<!-- vorschlag -->
- **Vorschlag 1:** Starter aus dem Kühlschrank nehmen und im Verhältnis ‹dein Verhältnis am Vorabend› füttern.
- **Hinweise:** Bäcker-Prüfung (docs/baecker-pruefung.md), Fund 3 (erledigt): Valentin, 22.12.: Aus dem Kühlschrank direkt füttern, am Backtag morgens ein paar Stunden vorher nochmal. Die Antwort in den Fragen ist daran angeglichen, als Entwurf. Früher (missverständlich): Die Fütterung am Vorabend hat kein Verhältnis, und die Frage „Wie oft backe ich …“ sagt „abends rausstellen, morgens füttern“.
- **Deine Fassung:**

**`BR-04.plans.nacht.steps.01.duration`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 010 · Dauer · `src/content/recipes/br-04-saatenbrot.md:34` <a id="t-br-04-plans-nacht-steps-01-duration"></a>

- **Aktuell:** 5 min
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-04.plans.nacht.steps.02.text`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 020 · Arbeitsgang · `src/content/recipes/br-04-saatenbrot.md:35` <a id="t-br-04-plans-nacht-steps-02-text"></a>

- **Aktuell:** 30 g Leinsamen mit 60 g kochendem Wasser übergießen und quellen lassen (Quellstück). Es braucht mindestens 2 h und muss vor dem Einarbeiten komplett abgekühlt sein.
<!-- vorschlag -->
- **Vorschlag 1:** 30 g Leinsamen mit 60 g kochendem Wasser übergießen und quellen lassen (Quellstück). Es braucht mindestens 2 h. Wenn es abgekühlt ist, kommt es abgedeckt über Nacht in den Kühlschrank.
- **Vorschlag 2:** Erst am nächsten Morgen, mit der zweiten Fütterung: 30 g Leinsamen mit 60 g kochendem Wasser übergießen und quellen lassen (Quellstück). Es braucht mindestens 2 h und muss vor dem Einarbeiten komplett abgekühlt sein.
- **Hinweise:** Bäcker-Prüfung (docs/baecker-pruefung.md), Fund 14 (missverständlich): Das Quellstück steht im Über-Nacht-Plan rund 17 h bei Raumtemperatur. Vorschlag: erst morgens ansetzen oder abgekühlt in den Kühlschrank.
- **Deine Fassung:**

**`BR-04.plans.nacht.steps.02.duration`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 020 · Dauer · `src/content/recipes/br-04-saatenbrot.md:35` <a id="t-br-04-plans-nacht-steps-02-duration"></a>

- **Aktuell:** 5 min
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-04.plans.nacht.steps.02.note`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 020 · Randnotiz · `src/content/recipes/br-04-saatenbrot.md:35` <a id="t-br-04-plans-nacht-steps-02-note"></a>

- **Aktuell:** leinsamen müssen vorher quellen, sonst ziehen sie dem teig das wasser.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-04.plans.nacht.steps.03.phase`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · Phase ab 030 · `src/content/recipes/br-04-saatenbrot.md:36` <a id="t-br-04-plans-nacht-steps-03-phase"></a>

- **Aktuell:** Morgens
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-04.plans.nacht.steps.03.text`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 030 · Arbeitsgang · `src/content/recipes/br-04-saatenbrot.md:36` <a id="t-br-04-plans-nacht-steps-03-text"></a>

- **Aktuell:** Starter füttern, etwas mehr ansetzen als das Rezept braucht (so bleibt genug für einen frischen Starter übrig), warten bis er verdoppelt ist.
<!-- vorschlag -->
- **Vorschlag 1:** Starter füttern, etwas mehr ansetzen als das Rezept braucht (so bleibt genug für einen frischen Starter übrig), warten, bis er verdoppelt ist.
- **Vorschlag 2:** Starter füttern, bei mir je ‹deine Menge› g Starter, Mehl und Wasser. Das ist etwas mehr, als das Rezept braucht, so bleibt genug für einen frischen Starter übrig. Warten, bis er verdoppelt ist.
- **Hinweise:** Bäcker-Prüfung (docs/baecker-pruefung.md), Lücke 4 (fehlt): Unklar, wie viel Starter man ansetzt (das Rezept braucht 120 g). Vorschlag: ein Halbsatz wie „je 50 g“ bei „etwas mehr ansetzen“. · Textvorschlag, Grund (Grammatik): Vor „bis“ fehlt ein Komma („warten, bis er verdoppelt ist“).
- **Deine Fassung:**

**`BR-04.plans.nacht.steps.03.duration`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 030 · Dauer · `src/content/recipes/br-04-saatenbrot.md:36` <a id="t-br-04-plans-nacht-steps-03-duration"></a>

- **Aktuell:** 3–6 h
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-04.plans.nacht.steps.04.phase`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · Phase ab 040 · `src/content/recipes/br-04-saatenbrot.md:37` <a id="t-br-04-plans-nacht-steps-04-phase"></a>

- **Aktuell:** Mittags
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-04.plans.nacht.steps.04.text`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 040 · Arbeitsgang · `src/content/recipes/br-04-saatenbrot.md:37` <a id="t-br-04-plans-nacht-steps-04-text"></a>

- **Aktuell:** Mehl und Wasser mischen und ruhen lassen (Autolyse). Starter und Salz kommen noch nicht dazu.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-04.plans.nacht.steps.04.duration`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 040 · Dauer · `src/content/recipes/br-04-saatenbrot.md:37` <a id="t-br-04-plans-nacht-steps-04-duration"></a>

- **Aktuell:** 45 min
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-04.plans.nacht.steps.04.note`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 040 · Randnotiz · `src/content/recipes/br-04-saatenbrot.md:37` <a id="t-br-04-plans-nacht-steps-04-note"></a>

- **Aktuell:** autolyse lasse ich meistens weg. starter kommt bei mir direkt mit rein.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-04.plans.nacht.steps.05.text`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 050 · Arbeitsgang · `src/content/recipes/br-04-saatenbrot.md:38` <a id="t-br-04-plans-nacht-steps-05-text"></a>

- **Aktuell:** Starter einarbeiten und 30 min ruhen lassen.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-04.plans.nacht.steps.05.duration`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 050 · Dauer · `src/content/recipes/br-04-saatenbrot.md:38` <a id="t-br-04-plans-nacht-steps-05-duration"></a>

- **Aktuell:** 30 min
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-04.plans.nacht.steps.06.text`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 060 · Arbeitsgang · `src/content/recipes/br-04-saatenbrot.md:39` <a id="t-br-04-plans-nacht-steps-06-text"></a>

- **Aktuell:** Salz, das abgekühlte Quellstück und 20 g Hanfsamen einarbeiten und 30 min ruhen lassen. Der Teig wirkt kurz zerrissen, das gibt sich beim Falten.
<!-- vorschlag -->
- **Hinweise:** Bäcker-Prüfung (docs/baecker-pruefung.md), Fund 15 (Geschmackssache): „leicht bemehlen“ passt nicht auf die Saatenkruste; bei den Hanfsamen fehlt, ob sie geschält sind.
- **Deine Fassung:**

**`BR-04.plans.nacht.steps.06.duration`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 060 · Dauer · `src/content/recipes/br-04-saatenbrot.md:39` <a id="t-br-04-plans-nacht-steps-06-duration"></a>

- **Aktuell:** 30 min
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-04.plans.nacht.steps.06.note`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 060 · Randnotiz · `src/content/recipes/br-04-saatenbrot.md:39` <a id="t-br-04-plans-nacht-steps-06-note"></a>

- **Aktuell:** das salz gebe ich meistens direkt vor dem ersten falten dazu. das verteilt sich dann schon.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-04.plans.nacht.steps.07.phase`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · Phase ab 070 · `src/content/recipes/br-04-saatenbrot.md:40` <a id="t-br-04-plans-nacht-steps-07-phase"></a>

- **Aktuell:** Nachmittags
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-04.plans.nacht.steps.07.text`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 070 · Arbeitsgang · `src/content/recipes/br-04-saatenbrot.md:40` <a id="t-br-04-plans-nacht-steps-07-text"></a>

- **Aktuell:** Stockgare mit 3–4 Runden Dehnen und Falten im Abstand von 30 min, pro Runde 4 Züge. Dann weiter gehen lassen bis etwa +30–40 % Volumen. Ab dem Starter gerechnet sind das etwa 5–6 h.
<!-- vorschlag -->
- **Hinweise:** Bäcker-Prüfung (docs/baecker-pruefung.md), Fund 1 (missverständlich): Bei keiner Zeit steht, bei welcher Küchentemperatur sie gilt. Vorschlag: ein Satz für alle Rezepte, „Meine Zeiten gelten bei etwa ‹x› °C in der Küche“.
- **Deine Fassung:**

**`BR-04.plans.nacht.steps.07.duration`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 070 · Dauer · `src/content/recipes/br-04-saatenbrot.md:40` <a id="t-br-04-plans-nacht-steps-07-duration"></a>

- **Aktuell:** 4–5 h
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-04.plans.nacht.steps.07.note`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 070 · Randnotiz · `src/content/recipes/br-04-saatenbrot.md:40` <a id="t-br-04-plans-nacht-steps-07-note"></a>

- **Aktuell:** meistens ist die erste runde nur dehnen, danach mache ich coil folds, je nachdem wie weit der teig schon ist.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-04.plans.nacht.steps.08.phase`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · Phase ab 080 · `src/content/recipes/br-04-saatenbrot.md:41` <a id="t-br-04-plans-nacht-steps-08-phase"></a>

- **Aktuell:** Abends
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-04.plans.nacht.steps.08.text`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 080 · Arbeitsgang · `src/content/recipes/br-04-saatenbrot.md:41` <a id="t-br-04-plans-nacht-steps-08-text"></a>

- **Aktuell:** Vorformen und 20 min offen ruhen lassen. Dann falten, aufrollen und mit der Naht nach unten auf der unbemehlten Fläche zu dir ziehen, bis die Oberfläche straff ist. Statt Gärkorb geht auch eine Schüssel mit Tuch, sie sollte aber höchstens zu zwei Dritteln voll sein.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-04.plans.nacht.steps.08.duration`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 080 · Dauer · `src/content/recipes/br-04-saatenbrot.md:41` <a id="t-br-04-plans-nacht-steps-08-duration"></a>

- **Aktuell:** 35 min
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-04.plans.nacht.steps.09.text`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 090 · Arbeitsgang · `src/content/recipes/br-04-saatenbrot.md:42` <a id="t-br-04-plans-nacht-steps-09-text"></a>

- **Aktuell:** Den geformten Teigling oben kurz anfeuchten, in eine Schüssel mit Leinsamen drücken und mit der Saatenseite nach unten in den Gärkorb legen. Dann den Teig im Wechsel von links und von rechts über die Naht ziehen.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-04.plans.nacht.steps.09.duration`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 090 · Dauer · `src/content/recipes/br-04-saatenbrot.md:42` <a id="t-br-04-plans-nacht-steps-09-duration"></a>

- **Aktuell:** 5 min
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-04.plans.nacht.steps.09.note`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 090 · Randnotiz · `src/content/recipes/br-04-saatenbrot.md:42` <a id="t-br-04-plans-nacht-steps-09-note"></a>

- **Aktuell:** gärkorb großzügig bemehlen
<!-- vorschlag -->
- **Hinweise:** Bäcker-Prüfung (docs/baecker-pruefung.md), Fund 31 (Geschmackssache): Reismehl, Roggenmehl oder Stärke kleben weniger als Weizenmehl; den Topf zu bemehlen ist unüblich. So lassen.
- **Deine Fassung:**

**`BR-04.plans.nacht.steps.10.text`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 100 · Arbeitsgang · `src/content/recipes/br-04-saatenbrot.md:43` <a id="t-br-04-plans-nacht-steps-10-text"></a>

- **Aktuell:** Abgedeckt in den Kühlschrank.
<!-- vorschlag -->
- **Vorschlag 1:** Abgedeckt in den Kühlschrank. Meiner hat ‹deine Kühlschrank-Temperatur› °C.
- **Hinweise:** Bäcker-Prüfung (docs/baecker-pruefung.md), Fund 7 (Geschmackssache): Der Kühlschrank hat keine Temperatur. Höchstens eine Randnotiz „mein kühlschrank hat ‹x› °C“.
- **Deine Fassung:**

**`BR-04.plans.nacht.steps.10.duration`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 100 · Dauer · `src/content/recipes/br-04-saatenbrot.md:43` <a id="t-br-04-plans-nacht-steps-10-duration"></a>

- **Aktuell:** 12–14 h
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-04.plans.nacht.steps.11.phase`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · Phase ab 110 · `src/content/recipes/br-04-saatenbrot.md:44` <a id="t-br-04-plans-nacht-steps-11-phase"></a>

- **Aktuell:** Tag 2
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-04.plans.nacht.steps.11.text`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 110 · Arbeitsgang (Backschritt, bekommt bei anderer Menge den Zusatz aus „Überall“) · `src/content/recipes/br-04-saatenbrot.md:44` <a id="t-br-04-plans-nacht-steps-11-text"></a>

- **Aktuell:** Topf 50 min bei 250 °C vorheizen. Den Teig direkt aus dem Kühlschrank stürzen, leicht bemehlen und oben etwa 1 cm tief schräg einschneiden. 20 min mit Deckel bei 250 °C, dann 25–30 min ohne Deckel bei 220 °C.
<!-- vorschlag -->
- **Vorschlag 1:** Topf 50 min bei 250 °C vorheizen. Den Teig direkt aus dem Kühlschrank stürzen und oben etwa 1 cm tief schräg einschneiden. 20 min mit Deckel bei 250 °C, dann 25–30 min ohne Deckel bei 220 °C.
- **Hinweise:** Bäcker-Prüfung (docs/baecker-pruefung.md), Fund 8 (Geschmackssache): Einschneiden im heißen Topf; bei 1,5× ist der 3-l-Topf zu klein (Vorschlag: zusätzlich „größerer topf“); 50 min Vorheizen sind reichlich. · Bäcker-Prüfung (docs/baecker-pruefung.md), Fund 15 (Geschmackssache): „leicht bemehlen“ passt nicht auf die Saatenkruste; bei den Hanfsamen fehlt, ob sie geschält sind.
- **Deine Fassung:**

**`BR-04.plans.nacht.steps.11.duration`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 110 · Dauer · `src/content/recipes/br-04-saatenbrot.md:44` <a id="t-br-04-plans-nacht-steps-11-duration"></a>

- **Aktuell:** 1,5 h
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-04.plans.nacht.steps.12.text`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 120 · Arbeitsgang · `src/content/recipes/br-04-saatenbrot.md:45` <a id="t-br-04-plans-nacht-steps-12-text"></a>

- **Aktuell:** Mindestens 2 h auf dem Gitter auskühlen lassen.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-04.plans.nacht.steps.12.duration`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 120 · Dauer · `src/content/recipes/br-04-saatenbrot.md:45` <a id="t-br-04-plans-nacht-steps-12-duration"></a>

- **Aktuell:** 2 h
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

### Arbeitsplan „An einem Tag“

**`BR-04.plans.tag.steps.01.phase`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · Phase ab 010 · `src/content/recipes/br-04-saatenbrot.md:72` <a id="t-br-04-plans-tag-steps-01-phase"></a>

- **Aktuell:** Morgens
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-04.plans.tag.steps.01.text`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · 010 · Arbeitsgang · `src/content/recipes/br-04-saatenbrot.md:72` <a id="t-br-04-plans-tag-steps-01-text"></a>

- **Aktuell:** Starter füttern, etwas mehr ansetzen als das Rezept braucht (so bleibt genug für einen frischen Starter übrig), warten bis er verdoppelt ist.
<!-- vorschlag -->
- **Vorschlag 1:** Starter füttern, etwas mehr ansetzen als das Rezept braucht (so bleibt genug für einen frischen Starter übrig), warten, bis er verdoppelt ist. War er länger im Kühlschrank, füttere ich ihn am Vorabend schon einmal.
- **Vorschlag 2:** Starter füttern, bei mir je ‹deine Menge› g Starter, Mehl und Wasser. Das ist etwas mehr, als das Rezept braucht, so bleibt genug für einen frischen Starter übrig. Warten, bis er verdoppelt ist. War er länger im Kühlschrank, füttere ich ihn am Vorabend schon einmal.
- **Hinweise:** Bäcker-Prüfung (docs/baecker-pruefung.md), Fund 2 (missverständlich): Im Plan „An einem Tag“ fehlt die Fütterung am Vorabend; ein Starter direkt aus dem Kühlschrank verdoppelt in 3–6 h oft nicht. · Bäcker-Prüfung (docs/baecker-pruefung.md), Lücke 4 (fehlt): Unklar, wie viel Starter man ansetzt (das Rezept braucht 120 g). Vorschlag: ein Halbsatz wie „je 50 g“ bei „etwas mehr ansetzen“. · Textvorschlag, Grund (Grammatik): Vor „bis“ fehlt ein Komma („warten, bis er verdoppelt ist“).
- **Deine Fassung:**

**`BR-04.plans.tag.steps.01.duration`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · 010 · Dauer · `src/content/recipes/br-04-saatenbrot.md:72` <a id="t-br-04-plans-tag-steps-01-duration"></a>

- **Aktuell:** 3–6 h
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-04.plans.tag.steps.02.text`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · 020 · Arbeitsgang · `src/content/recipes/br-04-saatenbrot.md:73` <a id="t-br-04-plans-tag-steps-02-text"></a>

- **Aktuell:** 30 g Leinsamen mit 60 g kochendem Wasser übergießen und quellen lassen (Quellstück). Es braucht mindestens 2 h und muss vor dem Einarbeiten komplett abgekühlt sein.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-04.plans.tag.steps.02.duration`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · 020 · Dauer · `src/content/recipes/br-04-saatenbrot.md:73` <a id="t-br-04-plans-tag-steps-02-duration"></a>

- **Aktuell:** 5 min
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-04.plans.tag.steps.02.note`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · 020 · Randnotiz · `src/content/recipes/br-04-saatenbrot.md:73` <a id="t-br-04-plans-tag-steps-02-note"></a>

- **Aktuell:** leinsamen müssen vorher quellen, sonst ziehen sie dem teig das wasser.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-04.plans.tag.steps.03.phase`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · Phase ab 030 · `src/content/recipes/br-04-saatenbrot.md:74` <a id="t-br-04-plans-tag-steps-03-phase"></a>

- **Aktuell:** Mittags
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-04.plans.tag.steps.03.text`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · 030 · Arbeitsgang · `src/content/recipes/br-04-saatenbrot.md:74` <a id="t-br-04-plans-tag-steps-03-text"></a>

- **Aktuell:** Mehl und Wasser mischen und ruhen lassen (Autolyse). Starter und Salz kommen noch nicht dazu.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-04.plans.tag.steps.03.duration`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · 030 · Dauer · `src/content/recipes/br-04-saatenbrot.md:74` <a id="t-br-04-plans-tag-steps-03-duration"></a>

- **Aktuell:** 45 min
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-04.plans.tag.steps.03.note`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · 030 · Randnotiz · `src/content/recipes/br-04-saatenbrot.md:74` <a id="t-br-04-plans-tag-steps-03-note"></a>

- **Aktuell:** autolyse lasse ich meistens weg. starter kommt bei mir direkt mit rein.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-04.plans.tag.steps.04.text`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · 040 · Arbeitsgang · `src/content/recipes/br-04-saatenbrot.md:75` <a id="t-br-04-plans-tag-steps-04-text"></a>

- **Aktuell:** Starter einarbeiten und 30 min ruhen lassen.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-04.plans.tag.steps.04.duration`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · 040 · Dauer · `src/content/recipes/br-04-saatenbrot.md:75` <a id="t-br-04-plans-tag-steps-04-duration"></a>

- **Aktuell:** 30 min
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-04.plans.tag.steps.05.text`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · 050 · Arbeitsgang · `src/content/recipes/br-04-saatenbrot.md:76` <a id="t-br-04-plans-tag-steps-05-text"></a>

- **Aktuell:** Salz, das abgekühlte Quellstück und 20 g Hanfsamen einarbeiten und 30 min ruhen lassen. Der Teig wirkt kurz zerrissen, das gibt sich beim Falten.
<!-- vorschlag -->
- **Hinweise:** Bäcker-Prüfung (docs/baecker-pruefung.md), Fund 15 (Geschmackssache): „leicht bemehlen“ passt nicht auf die Saatenkruste; bei den Hanfsamen fehlt, ob sie geschält sind.
- **Deine Fassung:**

**`BR-04.plans.tag.steps.05.duration`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · 050 · Dauer · `src/content/recipes/br-04-saatenbrot.md:76` <a id="t-br-04-plans-tag-steps-05-duration"></a>

- **Aktuell:** 30 min
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-04.plans.tag.steps.05.note`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · 050 · Randnotiz · `src/content/recipes/br-04-saatenbrot.md:76` <a id="t-br-04-plans-tag-steps-05-note"></a>

- **Aktuell:** das salz gebe ich meistens direkt vor dem ersten falten dazu. das verteilt sich dann schon.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-04.plans.tag.steps.06.phase`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · Phase ab 060 · `src/content/recipes/br-04-saatenbrot.md:77` <a id="t-br-04-plans-tag-steps-06-phase"></a>

- **Aktuell:** Nachmittags
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-04.plans.tag.steps.06.text`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · 060 · Arbeitsgang · `src/content/recipes/br-04-saatenbrot.md:77` <a id="t-br-04-plans-tag-steps-06-text"></a>

- **Aktuell:** Stockgare mit 3–4 Runden Dehnen und Falten im Abstand von 30 min, pro Runde 4 Züge. Dann weiter gehen lassen bis etwa +30–40 % Volumen. Ab dem Starter gerechnet sind das etwa 5–6 h.
<!-- vorschlag -->
- **Hinweise:** Bäcker-Prüfung (docs/baecker-pruefung.md), Fund 1 (missverständlich): Bei keiner Zeit steht, bei welcher Küchentemperatur sie gilt. Vorschlag: ein Satz für alle Rezepte, „Meine Zeiten gelten bei etwa ‹x› °C in der Küche“.
- **Deine Fassung:**

**`BR-04.plans.tag.steps.06.duration`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · 060 · Dauer · `src/content/recipes/br-04-saatenbrot.md:77` <a id="t-br-04-plans-tag-steps-06-duration"></a>

- **Aktuell:** 4–5 h
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-04.plans.tag.steps.06.note`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · 060 · Randnotiz · `src/content/recipes/br-04-saatenbrot.md:77` <a id="t-br-04-plans-tag-steps-06-note"></a>

- **Aktuell:** meistens ist die erste runde nur dehnen, danach mache ich coil folds, je nachdem wie weit der teig schon ist.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-04.plans.tag.steps.07.phase`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · Phase ab 070 · `src/content/recipes/br-04-saatenbrot.md:78` <a id="t-br-04-plans-tag-steps-07-phase"></a>

- **Aktuell:** Abends
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-04.plans.tag.steps.07.text`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · 070 · Arbeitsgang · `src/content/recipes/br-04-saatenbrot.md:78` <a id="t-br-04-plans-tag-steps-07-text"></a>

- **Aktuell:** Vorformen und 20 min offen ruhen lassen. Dann falten, aufrollen und mit der Naht nach unten auf der unbemehlten Fläche zu dir ziehen, bis die Oberfläche straff ist. Statt Gärkorb geht auch eine Schüssel mit Tuch, sie sollte aber höchstens zu zwei Dritteln voll sein.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-04.plans.tag.steps.07.duration`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · 070 · Dauer · `src/content/recipes/br-04-saatenbrot.md:78` <a id="t-br-04-plans-tag-steps-07-duration"></a>

- **Aktuell:** 35 min
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-04.plans.tag.steps.08.text`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · 080 · Arbeitsgang · `src/content/recipes/br-04-saatenbrot.md:79` <a id="t-br-04-plans-tag-steps-08-text"></a>

- **Aktuell:** Den geformten Teigling oben kurz anfeuchten, in eine Schüssel mit Leinsamen drücken und mit der Saatenseite nach unten in den Gärkorb legen. Dann den Teig im Wechsel von links und von rechts über die Naht ziehen.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-04.plans.tag.steps.08.duration`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · 080 · Dauer · `src/content/recipes/br-04-saatenbrot.md:79` <a id="t-br-04-plans-tag-steps-08-duration"></a>

- **Aktuell:** 5 min
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-04.plans.tag.steps.08.note`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · 080 · Randnotiz · `src/content/recipes/br-04-saatenbrot.md:79` <a id="t-br-04-plans-tag-steps-08-note"></a>

- **Aktuell:** gärkorb großzügig bemehlen
<!-- vorschlag -->
- **Hinweise:** Bäcker-Prüfung (docs/baecker-pruefung.md), Fund 31 (Geschmackssache): Reismehl, Roggenmehl oder Stärke kleben weniger als Weizenmehl; den Topf zu bemehlen ist unüblich. So lassen.
- **Deine Fassung:**

**`BR-04.plans.tag.steps.09.text`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · 090 · Arbeitsgang · `src/content/recipes/br-04-saatenbrot.md:80` <a id="t-br-04-plans-tag-steps-09-text"></a>

- **Aktuell:** Stückgare im Gärkorb bei Raumtemperatur.
<!-- vorschlag -->
- **Vorschlag 1:** Stückgare im Gärkorb bei Zimmertemperatur.
- **Hinweise:** Textvorschlag, Grund (uneinheitlich): Die Starter-Seite und die Fragen sagen „Zimmertemperatur“, die Rezepte „Raumtemperatur“. Gemeint ist dasselbe.
- **Deine Fassung:**

**`BR-04.plans.tag.steps.09.duration`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · 090 · Dauer · `src/content/recipes/br-04-saatenbrot.md:80` <a id="t-br-04-plans-tag-steps-09-duration"></a>

- **Aktuell:** 1–1,5 h
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-04.plans.tag.steps.10.text`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · 100 · Arbeitsgang · `src/content/recipes/br-04-saatenbrot.md:81` <a id="t-br-04-plans-tag-steps-10-text"></a>

- **Aktuell:** Topf 50 min bei 250 °C vorheizen (Start noch während der Stückgare).
<!-- vorschlag -->
- **Hinweise:** Bäcker-Prüfung (docs/baecker-pruefung.md), Fund 8 (Geschmackssache): Einschneiden im heißen Topf; bei 1,5× ist der 3-l-Topf zu klein (Vorschlag: zusätzlich „größerer topf“); 50 min Vorheizen sind reichlich.
- **Deine Fassung:**

**`BR-04.plans.tag.steps.10.duration`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · 100 · Dauer · `src/content/recipes/br-04-saatenbrot.md:81` <a id="t-br-04-plans-tag-steps-10-duration"></a>

- **Aktuell:** 50 min
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-04.plans.tag.steps.11.text`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · 110 · Arbeitsgang (Backschritt, bekommt bei anderer Menge den Zusatz aus „Überall“) · `src/content/recipes/br-04-saatenbrot.md:82` <a id="t-br-04-plans-tag-steps-11-text"></a>

- **Aktuell:** Den Teig stürzen, leicht bemehlen und oben etwa 1 cm tief schräg einschneiden. 20 min mit Deckel bei 250 °C, dann 25–30 min ohne Deckel bei 220 °C.
<!-- vorschlag -->
- **Vorschlag 1:** Den Teig stürzen und oben etwa 1 cm tief schräg einschneiden. 20 min mit Deckel bei 250 °C, dann 25–30 min ohne Deckel bei 220 °C.
- **Hinweise:** Bäcker-Prüfung (docs/baecker-pruefung.md), Fund 15 (Geschmackssache): „leicht bemehlen“ passt nicht auf die Saatenkruste; bei den Hanfsamen fehlt, ob sie geschält sind.
- **Deine Fassung:**

**`BR-04.plans.tag.steps.11.duration`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · 110 · Dauer · `src/content/recipes/br-04-saatenbrot.md:82` <a id="t-br-04-plans-tag-steps-11-duration"></a>

- **Aktuell:** 45–50 min
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-04.plans.tag.steps.12.text`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · 120 · Arbeitsgang · `src/content/recipes/br-04-saatenbrot.md:83` <a id="t-br-04-plans-tag-steps-12-text"></a>

- **Aktuell:** Mindestens 2 h auf dem Gitter auskühlen lassen.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-04.plans.tag.steps.12.duration`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · 120 · Dauer · `src/content/recipes/br-04-saatenbrot.md:83` <a id="t-br-04-plans-tag-steps-12-duration"></a>

- **Aktuell:** 2 h
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

### Zeitplan „Über Nacht“

**`BR-04.plans.nacht.schedule.start`** · technisches Label · Zeitplan „Über Nacht“ · Tagesnamen unter der Leiste (aus dem Start vorabend 21:00) · `src/content/recipes/br-04-saatenbrot.md:47` <a id="t-br-04-plans-nacht-schedule-start"></a>

- **Aktuell:** vorabend / tag 1 / tag 2
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-04.plans.nacht.schedule.segments.01`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „Über Nacht“ · Abschnitt 1 (Name / Dauer) · `src/content/recipes/br-04-saatenbrot.md:49` <a id="t-br-04-plans-nacht-schedule-segments-01"></a>

- **Aktuell:** starter / über nacht
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-04.plans.nacht.schedule.segments.02`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „Über Nacht“ · Abschnitt 2 (Name / Dauer) · `src/content/recipes/br-04-saatenbrot.md:50` <a id="t-br-04-plans-nacht-schedule-segments-02"></a>

- **Aktuell:** starter / 3–6 h
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-04.plans.nacht.schedule.segments.03`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „Über Nacht“ · Abschnitt 3 (Name / Dauer) · `src/content/recipes/br-04-saatenbrot.md:51` <a id="t-br-04-plans-nacht-schedule-segments-03"></a>

- **Aktuell:** autolyse / 45 min
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-04.plans.nacht.schedule.segments.04`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „Über Nacht“ · Abschnitt 4 (Name / Dauer) · `src/content/recipes/br-04-saatenbrot.md:52` <a id="t-br-04-plans-nacht-schedule-segments-04"></a>

- **Aktuell:** stockgare / 5–6 h
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-04.plans.nacht.schedule.segments.05`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „Über Nacht“ · Abschnitt 5 (Name / Dauer) · `src/content/recipes/br-04-saatenbrot.md:53` <a id="t-br-04-plans-nacht-schedule-segments-05"></a>

- **Aktuell:** formen / 40 min
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-04.plans.nacht.schedule.segments.06`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „Über Nacht“ · Abschnitt 6 (Name / Dauer) · `src/content/recipes/br-04-saatenbrot.md:54` <a id="t-br-04-plans-nacht-schedule-segments-06"></a>

- **Aktuell:** kühlschrank / 12–14 h
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-04.plans.nacht.schedule.segments.07`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „Über Nacht“ · Abschnitt 7 (Name / Dauer) · `src/content/recipes/br-04-saatenbrot.md:55` <a id="t-br-04-plans-nacht-schedule-segments-07"></a>

- **Aktuell:** ofen / 45–50 min
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-04.plans.nacht.schedule.segments.08`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „Über Nacht“ · Abschnitt 8 (Name / Dauer) · `src/content/recipes/br-04-saatenbrot.md:56` <a id="t-br-04-plans-nacht-schedule-segments-08"></a>

- **Aktuell:** auskühlen / 2 h
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-04.plans.nacht.schedule.notes.01`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „Über Nacht“ · Handgriff 1 · `src/content/recipes/br-04-saatenbrot.md:59` <a id="t-br-04-plans-nacht-schedule-notes-01"></a>

- **Aktuell:** starter füttern, quellstück ansetzen
<!-- vorschlag -->
- **Vorschlag 1:** starter füttern, quellstück ansetzen und kühl stellen
- **Vorschlag 2:** starter raus, füttern
- **Hinweise:** Bäcker-Prüfung (docs/baecker-pruefung.md), Fund 14 (missverständlich): Das Quellstück steht im Über-Nacht-Plan rund 17 h bei Raumtemperatur. Vorschlag: erst morgens ansetzen oder abgekühlt in den Kühlschrank.
- **Deine Fassung:**

**`BR-04.plans.nacht.schedule.notes.02`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „Über Nacht“ · Handgriff 2 · `src/content/recipes/br-04-saatenbrot.md:60` <a id="t-br-04-plans-nacht-schedule-notes-02"></a>

- **Aktuell:** nochmal füttern
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-04.plans.nacht.schedule.notes.03`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „Über Nacht“ · Handgriff 3 · `src/content/recipes/br-04-saatenbrot.md:61` <a id="t-br-04-plans-nacht-schedule-notes-03"></a>

- **Aktuell:** mehl + wasser mischen
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-04.plans.nacht.schedule.notes.04`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „Über Nacht“ · Handgriff 4 · `src/content/recipes/br-04-saatenbrot.md:62` <a id="t-br-04-plans-nacht-schedule-notes-04"></a>

- **Aktuell:** starter + salz + saaten rein
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-04.plans.nacht.schedule.notes.05`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „Über Nacht“ · Handgriff 5 · `src/content/recipes/br-04-saatenbrot.md:63` <a id="t-br-04-plans-nacht-schedule-notes-05"></a>

- **Aktuell:** dehnen & falten
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-04.plans.nacht.schedule.notes.06`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „Über Nacht“ · Handgriff 6 · `src/content/recipes/br-04-saatenbrot.md:64` <a id="t-br-04-plans-nacht-schedule-notes-06"></a>

- **Aktuell:** formen
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-04.plans.nacht.schedule.notes.07`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „Über Nacht“ · Handgriff 7 · `src/content/recipes/br-04-saatenbrot.md:65` <a id="t-br-04-plans-nacht-schedule-notes-07"></a>

- **Aktuell:** ofen vorheizen
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-04.plans.nacht.schedule.notes.08`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „Über Nacht“ · Handgriff 8 · `src/content/recipes/br-04-saatenbrot.md:66` <a id="t-br-04-plans-nacht-schedule-notes-08"></a>

- **Aktuell:** einschneiden, ab in den ofen
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

### Zeitplan „An einem Tag“

**`BR-04.plans.tag.schedule.start`** · technisches Label · Zeitplan „An einem Tag“ · Tagesnamen unter der Leiste (aus dem Start tag 1 09:30) · `src/content/recipes/br-04-saatenbrot.md:85` <a id="t-br-04-plans-tag-schedule-start"></a>

- **Aktuell:** tag 1
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-04.plans.tag.schedule.segments.01`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „An einem Tag“ · Abschnitt 1 (Name / Dauer) · `src/content/recipes/br-04-saatenbrot.md:87` <a id="t-br-04-plans-tag-schedule-segments-01"></a>

- **Aktuell:** starter / 3–6 h
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-04.plans.tag.schedule.segments.02`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „An einem Tag“ · Abschnitt 2 (Name / Dauer) · `src/content/recipes/br-04-saatenbrot.md:88` <a id="t-br-04-plans-tag-schedule-segments-02"></a>

- **Aktuell:** autolyse / 45 min
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-04.plans.tag.schedule.segments.03`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „An einem Tag“ · Abschnitt 3 (Name / Dauer) · `src/content/recipes/br-04-saatenbrot.md:89` <a id="t-br-04-plans-tag-schedule-segments-03"></a>

- **Aktuell:** stockgare / 5–6 h
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-04.plans.tag.schedule.segments.04`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „An einem Tag“ · Abschnitt 4 (Name / Dauer) · `src/content/recipes/br-04-saatenbrot.md:90` <a id="t-br-04-plans-tag-schedule-segments-04"></a>

- **Aktuell:** formen / 40 min
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-04.plans.tag.schedule.segments.05`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „An einem Tag“ · Abschnitt 5 (Name / Dauer) · `src/content/recipes/br-04-saatenbrot.md:91` <a id="t-br-04-plans-tag-schedule-segments-05"></a>

- **Aktuell:** stückgare / 1–1,5 h
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-04.plans.tag.schedule.segments.06`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „An einem Tag“ · Abschnitt 6 (Name / Dauer) · `src/content/recipes/br-04-saatenbrot.md:92` <a id="t-br-04-plans-tag-schedule-segments-06"></a>

- **Aktuell:** ofen / 45–50 min
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-04.plans.tag.schedule.segments.07`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „An einem Tag“ · Abschnitt 7 (Name / Dauer) · `src/content/recipes/br-04-saatenbrot.md:93` <a id="t-br-04-plans-tag-schedule-segments-07"></a>

- **Aktuell:** auskühlen / 2 h
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-04.plans.tag.schedule.notes.01`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „An einem Tag“ · Handgriff 1 · `src/content/recipes/br-04-saatenbrot.md:96` <a id="t-br-04-plans-tag-schedule-notes-01"></a>

- **Aktuell:** starter füttern, quellstück ansetzen
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-04.plans.tag.schedule.notes.02`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „An einem Tag“ · Handgriff 2 · `src/content/recipes/br-04-saatenbrot.md:97` <a id="t-br-04-plans-tag-schedule-notes-02"></a>

- **Aktuell:** mehl + wasser mischen
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-04.plans.tag.schedule.notes.03`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „An einem Tag“ · Handgriff 3 · `src/content/recipes/br-04-saatenbrot.md:98` <a id="t-br-04-plans-tag-schedule-notes-03"></a>

- **Aktuell:** starter + salz + saaten rein
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-04.plans.tag.schedule.notes.04`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „An einem Tag“ · Handgriff 4 · `src/content/recipes/br-04-saatenbrot.md:99` <a id="t-br-04-plans-tag-schedule-notes-04"></a>

- **Aktuell:** dehnen & falten
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-04.plans.tag.schedule.notes.05`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „An einem Tag“ · Handgriff 5 · `src/content/recipes/br-04-saatenbrot.md:100` <a id="t-br-04-plans-tag-schedule-notes-05"></a>

- **Aktuell:** formen
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-04.plans.tag.schedule.notes.06`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „An einem Tag“ · Handgriff 6 · `src/content/recipes/br-04-saatenbrot.md:101` <a id="t-br-04-plans-tag-schedule-notes-06"></a>

- **Aktuell:** ofen vorheizen
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-04.plans.tag.schedule.notes.07`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „An einem Tag“ · Handgriff 7 · `src/content/recipes/br-04-saatenbrot.md:102` <a id="t-br-04-plans-tag-schedule-notes-07"></a>

- **Aktuell:** einschneiden, ab in den ofen
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

### PDF-Bereich

**`BR-04.pdf-bereich.vorschaubild-vorgelesen`** · technisches Label · PDF-Bereich · Vorschaubild, vorgelesen · `src/pages/rezepte/[slug].astro:362` <a id="t-br-04-pdf-bereich-vorschaubild-vorgelesen"></a>

- **Aktuell:** Vorschau: erste Seite des Rezept-PDFs Saatenbrot
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

### Knopf zur FAQ der Startseite (Seitenleiste, mobil nach dem Arbeitsplan)

**`BR-04.knopf-zur-faq-der-startseite`** · technisches Label · Knopf zur FAQ der Startseite (Seitenleiste, mobil nach dem Arbeitsplan) · `src/components/LessonsLink.astro` <a id="t-br-04-knopf-zur-faq-der-startseite"></a>

- **Aktuell:** ? / Noch Fragen? →
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

### Weitere Texte aus dem Build (Zeichnungen, vorgelesene Texte)

**`BR-04.extra.ca-25`** · technisches Label · sichtbar · bei „Schriftfeld“ · Quelle nicht gefunden <a id="t-br-04-extra-ca-25"></a>

- **Aktuell:** ca. 25 %
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-04.extra.saaten`** · technisches Label · sichtbar · bei „Schriftfeld“ · `src/lib/bakersFields.ts:132` <a id="t-br-04-extra-saaten"></a>

- **Aktuell:** saaten
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-04.extra.ca-8`** · technisches Label · sichtbar · bei „Schriftfeld“ · Quelle nicht gefunden <a id="t-br-04-extra-ca-8"></a>

- **Aktuell:** ca. 8 %
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

## BR-05 Sauerteig-Toast

158 Texte: 7 Valentins Text, 125 Entwurf, 26 technisches Label.

Notizen im Code, die für viele Entwürfe dieser Seite gelten (englisch, wörtlich):

- 2026-12-20 (order point 3): the salt note is gone from the toast. 2026-12-20 (order point 4): the sugar stays in the mixing step (Valentin), so the kneading note names salt and butter only. TODO(valentin): drafts, the kneading note (salt and butter in 3 portions), the sentence and pdf words "ab dem Ende des Knetens" in the Stockgare, and the relativized Buttertoast note.
- Entwurf aus incoming/rezepte-sauerteig.md, pdf lines: TODO(valentin): prüfen
- Round 6, block 35: one light flour entry; round 7, block 41: written "T65/T55/550 S-Fit"; amounts confirmed round 7 (550 S-Fit water)

### Browser-Tab, Suchmaschinen und Link-Vorschau

**`BR-05.browser-tab-und-link-vorschau.titel`** · technisches Label · Browser-Tab und Link-Vorschau · Titel · `src/layouts/BaseLayout.astro` <a id="t-br-05-browser-tab-und-link-vorschau-titel"></a>

- **Aktuell:** Sauerteig-Toast · pH4
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-05.subtitle`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Suchmaschinen und Link-Vorschau · Beschreibung · `src/content/recipes/br-05-sauerteig-toast.md:5` <a id="t-br-05-subtitle"></a>

- **Aktuell:** Duftet schon im Ofen nach Butter. Goldbraun, fluffig und so, wie Toast eigentlich schmecken sollte.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-05.link-vorschau-bild.code-titel-zeile`** · technisches Label · Link-Vorschau-Bild · Code / Titel / Zeile · `src/pages/og/[slug].astro` <a id="t-br-05-link-vorschau-bild-code-titel-zeile"></a>

- **Aktuell:** BR-05 / Sauerteig-Toast / BR-05 · an einem tag · ca. 12 h
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

### Hero

**`BR-05.code`** · technisches Label · Hero · Code · `src/content/recipes/br-05-sauerteig-toast.md:2` <a id="t-br-05-code"></a>

- **Aktuell:** BR-05
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-05.title`** · Valentins Text · Hero · Titel (auch Navigation, Rezeptliste, Schriftfeld) · `src/content/recipes/br-05-sauerteig-toast.md:3` <a id="t-br-05-title"></a>

- **Aktuell:** Sauerteig-Toast
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-05.subtitle.2`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Hero · Untertitel · `src/content/recipes/br-05-sauerteig-toast.md:5` <a id="t-br-05-subtitle-2"></a>

- **Aktuell:** Duftet schon im Ofen nach Butter. Goldbraun, fluffig und so, wie Toast eigentlich schmecken sollte.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-05.plans.tag.duration`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Hero · Zeile unter dem Untertitel, Plan „An einem Tag“ · `src/content/recipes/br-05-sauerteig-toast.md:78` <a id="t-br-05-plans-tag-duration"></a>

- **Aktuell:** ca. 12 h
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-05.plans.nacht.duration`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Hero · Zeile unter dem Untertitel, Plan „Über Nacht“ · `src/content/recipes/br-05-sauerteig-toast.md:110` <a id="t-br-05-plans-nacht-duration"></a>

- **Aktuell:** ca. 28 h
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-05.hero.foto-vorgelesen`** · technisches Label · Hero · Foto, vorgelesen · `src/pages/rezepte/[slug].astro` <a id="t-br-05-hero-foto-vorgelesen"></a>

- **Aktuell:** Sauerteig-Toast, Buttertoast
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-05.hero.foto-vorgelesen.2`** · technisches Label · Hero · Foto, vorgelesen · `src/pages/rezepte/[slug].astro` <a id="t-br-05-hero-foto-vorgelesen-2"></a>

- **Aktuell:** Sauerteig-Toast, Dinkelvollkorn
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-05.hero.weizenvollkorn.foto-fehlt-noch-platzhalter`** · technisches Label · Hero · „Weizenvollkorn“ · Foto fehlt noch (Platzhalter) · `src/components/PhotoPlaceholder.astro:4` <a id="t-br-05-hero-weizenvollkorn-foto-fehlt-noch-platzhalter"></a>

- **Aktuell:** foto folgt
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-05.loaf.lengthcm+loaf.widthcm`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Hero · Maßlinie · `src/content/recipes/br-05-sauerteig-toast.md:7` <a id="t-br-05-loaf-lengthcm-loaf-widthcm"></a>

- **Aktuell:** form 21,5 × 12 cm, höhe 11 cm
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-05.hero.masslinie-vorgelesen`** · Entwurf: Neutraler Satz, von Claude ohne Vorlage geschrieben. · Hero · Maßlinie, vorgelesen · `src/pages/rezepte/[slug].astro:139` <a id="t-br-05-hero-masslinie-vorgelesen"></a>

- **Aktuell:** Form 21,5 cm lang, 12 cm breit und 11 cm hoch
<!-- vorschlag -->
- **Hinweise:** Notiz im Code (englisch): Placeholder sizes are never shown (B-110; go-live: no TODO text visible to readers): without measures the hero has no dimension line. The TODO(valentin) stays in the recipe file (\`sizePlaceholder: true\`). Valentin's measures (2026-12-19): "ca. 25 × 20 cm, höhe ca. 10 cm" for a loaf, the tin of the
- **Deine Fassung:**

### Umschalter mehl

**`BR-05.variants.01.label+flours`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Umschalter mehl · Option 1 (Name / Mehle, Name ist Arbeitstitel) · `src/content/recipes/br-05-sauerteig-toast.md:14` <a id="t-br-05-variants-01-label-flours"></a>

- **Aktuell:** Buttertoast / T65/T55/550 S-Fit
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-05.variants.02.label+flours`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Umschalter mehl · Option 2 (Name / Mehle, Name ist Arbeitstitel) · `src/content/recipes/br-05-sauerteig-toast.md:32` <a id="t-br-05-variants-02-label-flours"></a>

- **Aktuell:** Dinkelvollkorn / T65/T55/550 S-Fit + Dinkelvollkorn
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-05.variants.03.label+flours`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Umschalter mehl · Option 3 (Name / Mehle, Name ist Arbeitstitel) · `src/content/recipes/br-05-sauerteig-toast.md:52` <a id="t-br-05-variants-03-label-flours"></a>

- **Aktuell:** Weizenvollkorn / T65/T55/550 S-Fit + Weizenvollkorn
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

### Mehl-Variante „Buttertoast“

**`BR-05.variants.01.note`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Mehl-Variante „Buttertoast“ · Hinweis unter dem Umschalter · `src/content/recipes/br-05-sauerteig-toast.md:19` <a id="t-br-05-variants-01-note"></a>

- **Aktuell:** Hier wird hauptsächlich geknetet, das Dehnen danach ist nur ein kleiner Zusatzschritt. Die Butter erst einkneten, wenn der Teig schon glatt ist.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

### Mehl-Variante „Dinkelvollkorn“

**`BR-05.variants.02.note`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Mehl-Variante „Dinkelvollkorn“ · Hinweis unter dem Umschalter · `src/content/recipes/br-05-sauerteig-toast.md:40` <a id="t-br-05-variants-02-note"></a>

- **Aktuell:** Etwas mehr Haferdrink, weil das Vollkorn mehr aufnimmt. Kürzer kneten als beim hellen, der Dinkel verträgt nicht so viel.
<!-- vorschlag -->
- **Vorschlag 1:** Etwas mehr Haferdrink, weil das Vollkorn mehr aufnimmt. Kürzer kneten als beim Buttertoast, der Dinkel verträgt nicht so viel.
- **Hinweise:** Textvorschlag, Grund (Grammatik): „beim hellen“ steht ohne Hauptwort. Gemeint ist der Buttertoast.
- **Deine Fassung:**

### Mehl-Variante „Weizenvollkorn“

**`BR-05.variants.03.note`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Mehl-Variante „Weizenvollkorn“ · Hinweis unter dem Umschalter · `src/content/recipes/br-05-sauerteig-toast.md:55` <a id="t-br-05-variants-03-note"></a>

- **Aktuell:** Etwas mehr Haferdrink, weil das Vollkorn mehr aufnimmt.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

### Umschalter plan

**`BR-05.plans.tag.label`** · Valentins Text · Umschalter plan · Option 1 · `src/content/recipes/br-05-sauerteig-toast.md:76` <a id="t-br-05-plans-tag-label"></a>

- **Aktuell:** An einem Tag
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-05.plans.tag.choicenote`** · Valentins Text · Umschalter plan · Notiz bei Hover/Antippen (empfohlen: erste Zeile „meine empfehlung“, PlanToggle.astro) · `src/content/recipes/br-05-sauerteig-toast.md:77` <a id="t-br-05-plans-tag-choicenote"></a>

- **Aktuell:** meine empfehlung / für einen milden, leichten toast
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-05.plans.nacht.label`** · Valentins Text · Umschalter plan · Option 2 · `src/content/recipes/br-05-sauerteig-toast.md:108` <a id="t-br-05-plans-nacht-label"></a>

- **Aktuell:** Über Nacht
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-05.plans.nacht.choicenote`** · Valentins Text · Umschalter plan · Notiz bei Hover/Antippen · `src/content/recipes/br-05-sauerteig-toast.md:109` <a id="t-br-05-plans-nacht-choicenote"></a>

- **Aktuell:** für bessere verträglichkeit und eine sauerteig-note
<!-- vorschlag -->
- **Vorschlag 1:** für eine deutlichere sauerteig-note
- **Vorschlag 2:** für mehr sauerteig-note, und ich vertrage ihn besser
- **Hinweise:** Bäcker-Prüfung (docs/baecker-pruefung.md), Fund 4 (missverständlich): „bessere Verträglichkeit“ ist eine Gesundheitsaussage; für die Nacht im Kühlschrank nicht belegt. Vorschlag: nur „für mehr aroma“, in „Über pH4“ als eigene Erfahrung.
- **Deine Fassung:**

### Stückliste

**`BR-05.loaf.yieldlabel`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Stückliste · Kopf rechts (Ertrag) · `src/content/recipes/br-05-sauerteig-toast.md:7` <a id="t-br-05-loaf-yieldlabel"></a>

- **Aktuell:** 1 Toastbrot
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-05.loaf.scaledyields`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Stückliste · Kopf bei 0,5× / 0,75× / 1,5× / 2× · `src/content/recipes/br-05-sauerteig-toast.md:7` <a id="t-br-05-loaf-scaledyields"></a>

- **Aktuell:** mini Toast / kleiner Toast / großer Toast / 2 Toastbrote
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-05.loaf.basket`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Stückliste · Fußzeile (Gärkorb/Form) · `src/content/recipes/br-05-sauerteig-toast.md:7` <a id="t-br-05-loaf-basket"></a>

- **Aktuell:** kastenform 21,5 × 12 cm
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

### Stückliste „Buttertoast“

**`BR-05.variants.01.ingredients.01`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Stückliste „Buttertoast“ · Pos. 01 (Menge / Zutat) · `src/content/recipes/br-05-sauerteig-toast.md:23` <a id="t-br-05-variants-01-ingredients-01"></a>

- **Aktuell:** 25 g / Weizenmehl T65/T55/550 S-Fit (Kochstück)
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-05.variants.01.ingredients.02`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Stückliste „Buttertoast“ · Pos. 02 (Menge / Zutat) · `src/content/recipes/br-05-sauerteig-toast.md:24` <a id="t-br-05-variants-01-ingredients-02"></a>

- **Aktuell:** 125 g / Haferdrink (Kochstück)
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-05.variants.01.ingredients.03`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Stückliste „Buttertoast“ · Pos. 03 (Menge / Zutat) · `src/content/recipes/br-05-sauerteig-toast.md:25` <a id="t-br-05-variants-01-ingredients-03"></a>

- **Aktuell:** 415 g / Weizenmehl T65/T55/550 S-Fit
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-05.variants.01.ingredients.04`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Stückliste „Buttertoast“ · Pos. 04 (Menge / Zutat) · `src/content/recipes/br-05-sauerteig-toast.md:26` <a id="t-br-05-variants-01-ingredients-04"></a>

- **Aktuell:** 125 g / Haferdrink
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-05.variants.01.ingredients.05`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Stückliste „Buttertoast“ · Pos. 05 (Menge / Zutat) · `src/content/recipes/br-05-sauerteig-toast.md:27` <a id="t-br-05-variants-01-ingredients-05"></a>

- **Aktuell:** 120 g / Starter
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-05.variants.01.ingredients.06`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Stückliste „Buttertoast“ · Pos. 06 (Menge / Zutat) · `src/content/recipes/br-05-sauerteig-toast.md:28` <a id="t-br-05-variants-01-ingredients-06"></a>

- **Aktuell:** 15 g / Zucker
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-05.variants.01.ingredients.07`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Stückliste „Buttertoast“ · Pos. 07 (Menge / Zutat) · `src/content/recipes/br-05-sauerteig-toast.md:29` <a id="t-br-05-variants-01-ingredients-07"></a>

- **Aktuell:** 9 g / Salz
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-05.variants.01.ingredients.08`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Stückliste „Buttertoast“ · Pos. 08 (Menge / Zutat) · `src/content/recipes/br-05-sauerteig-toast.md:30` <a id="t-br-05-variants-01-ingredients-08"></a>

- **Aktuell:** 50 g / Butter, weich
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

### Stückliste „Dinkelvollkorn“

**`BR-05.variants.02.ingredients.01`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Stückliste „Dinkelvollkorn“ · Pos. 01 (Menge / Zutat) · `src/content/recipes/br-05-sauerteig-toast.md:42` <a id="t-br-05-variants-02-ingredients-01"></a>

- **Aktuell:** 25 g / Weizenmehl T65/T55/550 S-Fit (Kochstück)
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-05.variants.02.ingredients.02`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Stückliste „Dinkelvollkorn“ · Pos. 02 (Menge / Zutat) · `src/content/recipes/br-05-sauerteig-toast.md:43` <a id="t-br-05-variants-02-ingredients-02"></a>

- **Aktuell:** 125 g / Haferdrink (Kochstück)
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-05.variants.02.ingredients.03`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Stückliste „Dinkelvollkorn“ · Pos. 03 (Menge / Zutat) · `src/content/recipes/br-05-sauerteig-toast.md:44` <a id="t-br-05-variants-02-ingredients-03"></a>

- **Aktuell:** 265 g / Weizenmehl T65/T55/550 S-Fit
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-05.variants.02.ingredients.04`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Stückliste „Dinkelvollkorn“ · Pos. 04 (Menge / Zutat) · `src/content/recipes/br-05-sauerteig-toast.md:45` <a id="t-br-05-variants-02-ingredients-04"></a>

- **Aktuell:** 150 g / Dinkelvollkornmehl
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-05.variants.02.ingredients.05`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Stückliste „Dinkelvollkorn“ · Pos. 05 (Menge / Zutat) · `src/content/recipes/br-05-sauerteig-toast.md:46` <a id="t-br-05-variants-02-ingredients-05"></a>

- **Aktuell:** 140 g / Haferdrink
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-05.variants.02.ingredients.06`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Stückliste „Dinkelvollkorn“ · Pos. 06 (Menge / Zutat) · `src/content/recipes/br-05-sauerteig-toast.md:47` <a id="t-br-05-variants-02-ingredients-06"></a>

- **Aktuell:** 120 g / Starter
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-05.variants.02.ingredients.07`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Stückliste „Dinkelvollkorn“ · Pos. 07 (Menge / Zutat) · `src/content/recipes/br-05-sauerteig-toast.md:48` <a id="t-br-05-variants-02-ingredients-07"></a>

- **Aktuell:** 15 g / Zucker
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-05.variants.02.ingredients.08`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Stückliste „Dinkelvollkorn“ · Pos. 08 (Menge / Zutat) · `src/content/recipes/br-05-sauerteig-toast.md:49` <a id="t-br-05-variants-02-ingredients-08"></a>

- **Aktuell:** 9 g / Salz
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-05.variants.02.ingredients.09`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Stückliste „Dinkelvollkorn“ · Pos. 09 (Menge / Zutat) · `src/content/recipes/br-05-sauerteig-toast.md:50` <a id="t-br-05-variants-02-ingredients-09"></a>

- **Aktuell:** 50 g / Butter, weich
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

### Stückliste „Weizenvollkorn“

**`BR-05.variants.03.ingredients.01`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Stückliste „Weizenvollkorn“ · Pos. 01 (Menge / Zutat) · `src/content/recipes/br-05-sauerteig-toast.md:57` <a id="t-br-05-variants-03-ingredients-01"></a>

- **Aktuell:** 25 g / Weizenmehl T65/T55/550 S-Fit (Kochstück)
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-05.variants.03.ingredients.02`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Stückliste „Weizenvollkorn“ · Pos. 02 (Menge / Zutat) · `src/content/recipes/br-05-sauerteig-toast.md:58` <a id="t-br-05-variants-03-ingredients-02"></a>

- **Aktuell:** 125 g / Haferdrink (Kochstück)
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-05.variants.03.ingredients.03`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Stückliste „Weizenvollkorn“ · Pos. 03 (Menge / Zutat) · `src/content/recipes/br-05-sauerteig-toast.md:59` <a id="t-br-05-variants-03-ingredients-03"></a>

- **Aktuell:** 265 g / Weizenmehl T65/T55/550 S-Fit
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-05.variants.03.ingredients.04`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Stückliste „Weizenvollkorn“ · Pos. 04 (Menge / Zutat) · `src/content/recipes/br-05-sauerteig-toast.md:60` <a id="t-br-05-variants-03-ingredients-04"></a>

- **Aktuell:** 150 g / Weizenvollkornmehl
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-05.variants.03.ingredients.05`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Stückliste „Weizenvollkorn“ · Pos. 05 (Menge / Zutat) · `src/content/recipes/br-05-sauerteig-toast.md:61` <a id="t-br-05-variants-03-ingredients-05"></a>

- **Aktuell:** 140 g / Haferdrink
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-05.variants.03.ingredients.06`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Stückliste „Weizenvollkorn“ · Pos. 06 (Menge / Zutat) · `src/content/recipes/br-05-sauerteig-toast.md:62` <a id="t-br-05-variants-03-ingredients-06"></a>

- **Aktuell:** 120 g / Starter
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-05.variants.03.ingredients.07`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Stückliste „Weizenvollkorn“ · Pos. 07 (Menge / Zutat) · `src/content/recipes/br-05-sauerteig-toast.md:63` <a id="t-br-05-variants-03-ingredients-07"></a>

- **Aktuell:** 15 g / Zucker
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-05.variants.03.ingredients.08`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Stückliste „Weizenvollkorn“ · Pos. 08 (Menge / Zutat) · `src/content/recipes/br-05-sauerteig-toast.md:64` <a id="t-br-05-variants-03-ingredients-08"></a>

- **Aktuell:** 9 g / Salz
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-05.variants.03.ingredients.09`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Stückliste „Weizenvollkorn“ · Pos. 09 (Menge / Zutat) · `src/content/recipes/br-05-sauerteig-toast.md:65` <a id="t-br-05-variants-03-ingredients-09"></a>

- **Aktuell:** 50 g / Butter, weich
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

### Schriftfeld

**`BR-05.plans.tag.label.2`** · Valentins Text · Schriftfeld · plan, nur Desktop („An einem Tag“) · `src/content/recipes/br-05-sauerteig-toast.md:76` <a id="t-br-05-plans-tag-label-2"></a>

- **Aktuell:** An einem Tag
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-05.plans.tag.duration.2`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Schriftfeld · dauer, nur Desktop („An einem Tag“) · `src/content/recipes/br-05-sauerteig-toast.md:78` <a id="t-br-05-plans-tag-duration-2"></a>

- **Aktuell:** ca. 12 h
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-05.plans.nacht.label.2`** · Valentins Text · Schriftfeld · plan, nur Desktop („Über Nacht“) · `src/content/recipes/br-05-sauerteig-toast.md:108` <a id="t-br-05-plans-nacht-label-2"></a>

- **Aktuell:** Über Nacht
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-05.plans.nacht.duration.2`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Schriftfeld · dauer, nur Desktop („Über Nacht“) · `src/content/recipes/br-05-sauerteig-toast.md:110` <a id="t-br-05-plans-nacht-duration-2"></a>

- **Aktuell:** ca. 28 h
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-05.schriftfeld.stand-datum-der-letzten-aenderung`** · technisches Label · Schriftfeld · stand (Datum der letzten Änderung, automatisch aus Git) · `src/lib/recipeStand.ts:26` <a id="t-br-05-schriftfeld-stand-datum-der-letzten-aenderung"></a>

- **Aktuell:** 12/2026
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

### Krume

**`BR-05.krume.buttertoast.foto-vorgelesen`** · technisches Label · Krume · „Buttertoast“ · Foto, vorgelesen · `src/pages/rezepte/[slug].astro` <a id="t-br-05-krume-buttertoast-foto-vorgelesen"></a>

- **Aktuell:** Anschnitt von Sauerteig-Toast
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-05.krume.dinkelvollkorn.foto-vorgelesen`** · technisches Label · Krume · „Dinkelvollkorn“ · Foto, vorgelesen · `src/pages/rezepte/[slug].astro` <a id="t-br-05-krume-dinkelvollkorn-foto-vorgelesen"></a>

- **Aktuell:** Anschnitt von Sauerteig-Toast
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-05.krume.weizenvollkorn.foto-fehlt-noch-platzhalter`** · technisches Label · Krume · „Weizenvollkorn“ · Foto fehlt noch (Platzhalter) · `src/components/PhotoPlaceholder.astro:4` <a id="t-br-05-krume-weizenvollkorn-foto-fehlt-noch-platzhalter"></a>

- **Aktuell:** foto folgt
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-05.krume.buttertoast.bildunterschrift-rechts`** · technisches Label · Krume · „Buttertoast“ · Bildunterschrift rechts · `src/pages/rezepte/[slug].astro` <a id="t-br-05-krume-buttertoast-bildunterschrift-rechts"></a>

- **Aktuell:** krume vom buttertoast
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-05.krume.dinkelvollkorn.bildunterschrift-rechts`** · technisches Label · Krume · „Dinkelvollkorn“ · Bildunterschrift rechts · `src/pages/rezepte/[slug].astro` <a id="t-br-05-krume-dinkelvollkorn-bildunterschrift-rechts"></a>

- **Aktuell:** krume vom dinkelvollkorn
<!-- vorschlag -->
- **Vorschlag 1:** krume vom dinkelvollkorn-toast
- **Hinweise:** Textvorschlag, Grund (unklar): Liest sich wie die Krume vom Mehl, gemeint ist der Toast.
- **Deine Fassung:**

**`BR-05.krume.weizenvollkorn.bildunterschrift-rechts`** · technisches Label · Krume · „Weizenvollkorn“ · Bildunterschrift rechts · `src/pages/rezepte/[slug].astro` <a id="t-br-05-krume-weizenvollkorn-bildunterschrift-rechts"></a>

- **Aktuell:** krume vom weizenvollkorn
<!-- vorschlag -->
- **Vorschlag 1:** krume vom weizenvollkorn-toast
- **Hinweise:** Textvorschlag, Grund (unklar): Liest sich wie die Krume vom Mehl, gemeint ist der Toast.
- **Deine Fassung:**

### Arbeitsplan „An einem Tag“

**`BR-05.plans.tag.steps.01.phase`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · Phase ab 010 · `src/content/recipes/br-05-sauerteig-toast.md:80` <a id="t-br-05-plans-tag-steps-01-phase"></a>

- **Aktuell:** Morgens
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-05.plans.tag.steps.01.text`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · 010 · Arbeitsgang · `src/content/recipes/br-05-sauerteig-toast.md:80` <a id="t-br-05-plans-tag-steps-01-text"></a>

- **Aktuell:** Starter füttern, etwas mehr ansetzen als das Rezept braucht (so bleibt genug für einen frischen Starter übrig), warten bis er verdoppelt ist.
<!-- vorschlag -->
- **Vorschlag 1:** Starter füttern, etwas mehr ansetzen als das Rezept braucht (so bleibt genug für einen frischen Starter übrig), warten, bis er verdoppelt ist. War er länger im Kühlschrank, füttere ich ihn am Vorabend schon einmal.
- **Vorschlag 2:** Starter füttern, bei mir je ‹deine Menge› g Starter, Mehl und Wasser. Das ist etwas mehr, als das Rezept braucht, so bleibt genug für einen frischen Starter übrig. Warten, bis er verdoppelt ist. War er länger im Kühlschrank, füttere ich ihn am Vorabend schon einmal.
- **Hinweise:** Bäcker-Prüfung (docs/baecker-pruefung.md), Fund 2 (missverständlich): Im Plan „An einem Tag“ fehlt die Fütterung am Vorabend; ein Starter direkt aus dem Kühlschrank verdoppelt in 3–6 h oft nicht. · Bäcker-Prüfung (docs/baecker-pruefung.md), Lücke 4 (fehlt): Unklar, wie viel Starter man ansetzt (das Rezept braucht 120 g). Vorschlag: ein Halbsatz wie „je 50 g“ bei „etwas mehr ansetzen“. · Textvorschlag, Grund (Grammatik): Vor „bis“ fehlt ein Komma („warten, bis er verdoppelt ist“).
- **Deine Fassung:**

**`BR-05.plans.tag.steps.01.duration`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · 010 · Dauer · `src/content/recipes/br-05-sauerteig-toast.md:80` <a id="t-br-05-plans-tag-steps-01-duration"></a>

- **Aktuell:** 3–6 h
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-05.plans.tag.steps.02.text`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · 020 · Arbeitsgang · `src/content/recipes/br-05-sauerteig-toast.md:81` <a id="t-br-05-plans-tag-steps-02-text"></a>

- **Aktuell:** 25 g Mehl und 125 g Haferdrink unter Rühren erhitzen, bis eine dicke Paste entsteht (Kochstück). Abkühlen lassen. Das geht auch schon am Vorabend.
<!-- vorschlag -->
- **Vorschlag 1:** 25 g Mehl und 125 g Haferdrink unter Rühren erhitzen, bis eine dicke Paste entsteht (Kochstück). Abkühlen lassen. Das geht auch schon am Vorabend, dann abgedeckt in den Kühlschrank.
- **Hinweise:** Bäcker-Prüfung (docs/baecker-pruefung.md), Fund 17 (missverständlich): Das Kochstück vom Vorabend gehört in den Kühlschrank. Vorschlag: „Das geht auch schon am Vorabend, dann abgedeckt in den Kühlschrank.“
- **Deine Fassung:**

**`BR-05.plans.tag.steps.02.duration`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · 020 · Dauer · `src/content/recipes/br-05-sauerteig-toast.md:81` <a id="t-br-05-plans-tag-steps-02-duration"></a>

- **Aktuell:** 1 h
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-05.plans.tag.steps.03.text`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · 030 · Arbeitsgang · `src/content/recipes/br-05-sauerteig-toast.md:82` <a id="t-br-05-plans-tag-steps-03-text"></a>

- **Aktuell:** Das Kochstück mit Mehl, Haferdrink, Starter und Zucker mischen und 30 min ruhen lassen.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-05.plans.tag.steps.03.duration`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · 030 · Dauer · `src/content/recipes/br-05-sauerteig-toast.md:82` <a id="t-br-05-plans-tag-steps-03-duration"></a>

- **Aktuell:** 30 min
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-05.plans.tag.steps.04.text`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · 040 · Arbeitsgang · `src/content/recipes/br-05-sauerteig-toast.md:83` <a id="t-br-05-plans-tag-steps-04-text"></a>

- **Aktuell:** Salz zugeben und 10 min kneten. Mit Dinkelvollkorn knete ich nur 6–8 min. Dann die Butter stückweise einkneten.
<!-- vorschlag -->
- **Vorschlag 1:** Salz zugeben und 10 min kneten, bis der Teig glatt ist. Mit Dinkelvollkorn knete ich nur 6–8 min. Dann die Butter stückweise einkneten.
- **Vorschlag 2:** Salz zugeben und kneten, bis der Teig glatt ist. In der Maschine sind das bei mir 10 min, mit Dinkelvollkorn nur 6–8 min. Dann die Butter stückweise einkneten.
- **Hinweise:** Bäcker-Prüfung (docs/baecker-pruefung.md), Fund 18 (missverständlich): „warm“ ist keine Angabe (gemeint wohl 26–28 °C); beim Kneten zählt das Ergebnis („bis der Teig glatt ist“), nicht die Minuten.
- **Deine Fassung:**

**`BR-05.plans.tag.steps.04.note`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · 040 · Randnotiz · `src/content/recipes/br-05-sauerteig-toast.md:83` <a id="t-br-05-plans-tag-steps-04-note"></a>

- **Aktuell:** salz und butter gebe ich meistens jeweils in 3 häppchen dazu, während alles knetet.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-05.plans.tag.steps.05.phase`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · Phase ab 050 · `src/content/recipes/br-05-sauerteig-toast.md:84` <a id="t-br-05-plans-tag-steps-05-phase"></a>

- **Aktuell:** Mittags
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-05.plans.tag.steps.05.text`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · 050 · Arbeitsgang · `src/content/recipes/br-05-sauerteig-toast.md:84` <a id="t-br-05-plans-tag-steps-05-text"></a>

- **Aktuell:** Stockgare warm, bis der Teig etwa +50 % Volumen hat. Ab dem Ende des Knetens gerechnet sind das etwa 3–4 h. Nach den ersten 30 min mache ich eine Runde Dehnen. Mit Dinkelvollkorn geht es schneller, dann sind es eher 2,5–3,5 h.
<!-- vorschlag -->
- **Vorschlag 1:** Stockgare warm (bei mir ‹deine Temperatur› °C), bis der Teig etwa +50 % Volumen hat. Ab dem Ende des Knetens gerechnet sind das etwa 3–4 h. Nach den ersten 30 min mache ich eine Runde Dehnen. Mit Dinkelvollkorn geht es schneller, dann sind es eher 2,5–3,5 h.
- **Hinweise:** Bäcker-Prüfung (docs/baecker-pruefung.md), Fund 18 (missverständlich): „warm“ ist keine Angabe (gemeint wohl 26–28 °C); beim Kneten zählt das Ergebnis („bis der Teig glatt ist“), nicht die Minuten.
- **Deine Fassung:**

**`BR-05.plans.tag.steps.05.duration`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · 050 · Dauer · `src/content/recipes/br-05-sauerteig-toast.md:84` <a id="t-br-05-plans-tag-steps-05-duration"></a>

- **Aktuell:** 3–4 h
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-05.plans.tag.steps.06.phase`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · Phase ab 060 · `src/content/recipes/br-05-sauerteig-toast.md:85` <a id="t-br-05-plans-tag-steps-06-phase"></a>

- **Aktuell:** Nachmittags
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-05.plans.tag.steps.06.text`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · 060 · Arbeitsgang · `src/content/recipes/br-05-sauerteig-toast.md:85` <a id="t-br-05-plans-tag-steps-06-text"></a>

- **Aktuell:** Den Teig in 3 gleich schwere Stücke teilen, rund formen und 15 min ruhen lassen. Dann flach drücken, die Luft herausdrücken, eng aufrollen und mit der Naht nach unten in die gefettete Form legen.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-05.plans.tag.steps.06.duration`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · 060 · Dauer · `src/content/recipes/br-05-sauerteig-toast.md:85` <a id="t-br-05-plans-tag-steps-06-duration"></a>

- **Aktuell:** 30 min
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-05.plans.tag.steps.07.text`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · 070 · Arbeitsgang · `src/content/recipes/br-05-sauerteig-toast.md:86` <a id="t-br-05-plans-tag-steps-07-text"></a>

- **Aktuell:** Stückgare in der Form. Wenn zum Rand nur noch 1,5–2 cm fehlen, kommt der Deckel drauf.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-05.plans.tag.steps.07.duration`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · 070 · Dauer · `src/content/recipes/br-05-sauerteig-toast.md:86` <a id="t-br-05-plans-tag-steps-07-duration"></a>

- **Aktuell:** 3–4 h
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-05.plans.tag.steps.08.phase`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · Phase ab 080 · `src/content/recipes/br-05-sauerteig-toast.md:87` <a id="t-br-05-plans-tag-steps-08-phase"></a>

- **Aktuell:** Abends
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-05.plans.tag.steps.08.text`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · 080 · Arbeitsgang · `src/content/recipes/br-05-sauerteig-toast.md:87` <a id="t-br-05-plans-tag-steps-08-text"></a>

- **Aktuell:** Den Ofen auf 200 °C vorheizen. Den Toast mit Deckel 35–40 min bei 200 °C backen.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-05.plans.tag.steps.08.duration`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · 080 · Dauer · `src/content/recipes/br-05-sauerteig-toast.md:87` <a id="t-br-05-plans-tag-steps-08-duration"></a>

- **Aktuell:** 35–40 min
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-05.plans.tag.steps.09.text`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · 090 · Arbeitsgang · `src/content/recipes/br-05-sauerteig-toast.md:88` <a id="t-br-05-plans-tag-steps-09-text"></a>

- **Aktuell:** Sofort aus der Form stürzen und 2 h auskühlen lassen.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-05.plans.tag.steps.09.duration`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · 090 · Dauer · `src/content/recipes/br-05-sauerteig-toast.md:88` <a id="t-br-05-plans-tag-steps-09-duration"></a>

- **Aktuell:** 2 h
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

### Arbeitsplan „Über Nacht“

**`BR-05.plans.nacht.steps.01.phase`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · Phase ab 010 · `src/content/recipes/br-05-sauerteig-toast.md:112` <a id="t-br-05-plans-nacht-steps-01-phase"></a>

- **Aktuell:** Vorabend
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-05.plans.nacht.steps.01.text`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 010 · Arbeitsgang · `src/content/recipes/br-05-sauerteig-toast.md:112` <a id="t-br-05-plans-nacht-steps-01-text"></a>

- **Aktuell:** Starter aus dem Kühlschrank nehmen und füttern.
<!-- vorschlag -->
- **Vorschlag 1:** Starter aus dem Kühlschrank nehmen und im Verhältnis ‹dein Verhältnis am Vorabend› füttern.
- **Hinweise:** Bäcker-Prüfung (docs/baecker-pruefung.md), Fund 3 (erledigt): Valentin, 22.12.: Aus dem Kühlschrank direkt füttern, am Backtag morgens ein paar Stunden vorher nochmal. Die Antwort in den Fragen ist daran angeglichen, als Entwurf. Früher (missverständlich): Die Fütterung am Vorabend hat kein Verhältnis, und die Frage „Wie oft backe ich …“ sagt „abends rausstellen, morgens füttern“.
- **Deine Fassung:**

**`BR-05.plans.nacht.steps.01.duration`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 010 · Dauer · `src/content/recipes/br-05-sauerteig-toast.md:112` <a id="t-br-05-plans-nacht-steps-01-duration"></a>

- **Aktuell:** 5 min
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-05.plans.nacht.steps.02.phase`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · Phase ab 020 · `src/content/recipes/br-05-sauerteig-toast.md:113` <a id="t-br-05-plans-nacht-steps-02-phase"></a>

- **Aktuell:** Morgens
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-05.plans.nacht.steps.02.text`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 020 · Arbeitsgang · `src/content/recipes/br-05-sauerteig-toast.md:113` <a id="t-br-05-plans-nacht-steps-02-text"></a>

- **Aktuell:** Starter füttern, etwas mehr ansetzen als das Rezept braucht (so bleibt genug für einen frischen Starter übrig), warten bis er verdoppelt ist.
<!-- vorschlag -->
- **Vorschlag 1:** Starter füttern, etwas mehr ansetzen als das Rezept braucht (so bleibt genug für einen frischen Starter übrig), warten, bis er verdoppelt ist.
- **Vorschlag 2:** Starter füttern, bei mir je ‹deine Menge› g Starter, Mehl und Wasser. Das ist etwas mehr, als das Rezept braucht, so bleibt genug für einen frischen Starter übrig. Warten, bis er verdoppelt ist.
- **Hinweise:** Bäcker-Prüfung (docs/baecker-pruefung.md), Lücke 4 (fehlt): Unklar, wie viel Starter man ansetzt (das Rezept braucht 120 g). Vorschlag: ein Halbsatz wie „je 50 g“ bei „etwas mehr ansetzen“. · Textvorschlag, Grund (Grammatik): Vor „bis“ fehlt ein Komma („warten, bis er verdoppelt ist“).
- **Deine Fassung:**

**`BR-05.plans.nacht.steps.02.duration`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 020 · Dauer · `src/content/recipes/br-05-sauerteig-toast.md:113` <a id="t-br-05-plans-nacht-steps-02-duration"></a>

- **Aktuell:** 3–6 h
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-05.plans.nacht.steps.03.text`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 030 · Arbeitsgang · `src/content/recipes/br-05-sauerteig-toast.md:114` <a id="t-br-05-plans-nacht-steps-03-text"></a>

- **Aktuell:** 25 g Mehl und 125 g Haferdrink unter Rühren erhitzen, bis eine dicke Paste entsteht (Kochstück). Abkühlen lassen. Das geht auch schon am Vorabend.
<!-- vorschlag -->
- **Vorschlag 1:** 25 g Mehl und 125 g Haferdrink unter Rühren erhitzen, bis eine dicke Paste entsteht (Kochstück). Abkühlen lassen. Das geht auch schon am Vorabend, dann abgedeckt in den Kühlschrank.
- **Hinweise:** Bäcker-Prüfung (docs/baecker-pruefung.md), Fund 17 (missverständlich): Das Kochstück vom Vorabend gehört in den Kühlschrank. Vorschlag: „Das geht auch schon am Vorabend, dann abgedeckt in den Kühlschrank.“
- **Deine Fassung:**

**`BR-05.plans.nacht.steps.03.duration`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 030 · Dauer · `src/content/recipes/br-05-sauerteig-toast.md:114` <a id="t-br-05-plans-nacht-steps-03-duration"></a>

- **Aktuell:** 1 h
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-05.plans.nacht.steps.04.text`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 040 · Arbeitsgang · `src/content/recipes/br-05-sauerteig-toast.md:115` <a id="t-br-05-plans-nacht-steps-04-text"></a>

- **Aktuell:** Das Kochstück mit Mehl, Haferdrink, Starter und Zucker mischen und 30 min ruhen lassen.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-05.plans.nacht.steps.04.duration`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 040 · Dauer · `src/content/recipes/br-05-sauerteig-toast.md:115` <a id="t-br-05-plans-nacht-steps-04-duration"></a>

- **Aktuell:** 30 min
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-05.plans.nacht.steps.05.text`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 050 · Arbeitsgang · `src/content/recipes/br-05-sauerteig-toast.md:116` <a id="t-br-05-plans-nacht-steps-05-text"></a>

- **Aktuell:** Salz zugeben und 10 min kneten. Mit Dinkelvollkorn knete ich nur 6–8 min. Dann die Butter stückweise einkneten.
<!-- vorschlag -->
- **Vorschlag 1:** Salz zugeben und 10 min kneten, bis der Teig glatt ist. Mit Dinkelvollkorn knete ich nur 6–8 min. Dann die Butter stückweise einkneten.
- **Vorschlag 2:** Salz zugeben und kneten, bis der Teig glatt ist. In der Maschine sind das bei mir 10 min, mit Dinkelvollkorn nur 6–8 min. Dann die Butter stückweise einkneten.
- **Hinweise:** Bäcker-Prüfung (docs/baecker-pruefung.md), Fund 18 (missverständlich): „warm“ ist keine Angabe (gemeint wohl 26–28 °C); beim Kneten zählt das Ergebnis („bis der Teig glatt ist“), nicht die Minuten.
- **Deine Fassung:**

**`BR-05.plans.nacht.steps.05.note`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 050 · Randnotiz · `src/content/recipes/br-05-sauerteig-toast.md:116` <a id="t-br-05-plans-nacht-steps-05-note"></a>

- **Aktuell:** salz und butter gebe ich meistens jeweils in 3 häppchen dazu, während alles knetet.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-05.plans.nacht.steps.06.phase`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · Phase ab 060 · `src/content/recipes/br-05-sauerteig-toast.md:117` <a id="t-br-05-plans-nacht-steps-06-phase"></a>

- **Aktuell:** Mittags
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-05.plans.nacht.steps.06.text`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 060 · Arbeitsgang · `src/content/recipes/br-05-sauerteig-toast.md:117` <a id="t-br-05-plans-nacht-steps-06-text"></a>

- **Aktuell:** Stockgare warm, bis der Teig etwa +50 % Volumen hat. Ab dem Ende des Knetens gerechnet sind das etwa 3–4 h. Nach den ersten 30 min mache ich eine Runde Dehnen. Mit Dinkelvollkorn geht es schneller, dann sind es eher 2,5–3,5 h.
<!-- vorschlag -->
- **Vorschlag 1:** Stockgare warm (bei mir ‹deine Temperatur› °C), bis der Teig etwa +50 % Volumen hat. Ab dem Ende des Knetens gerechnet sind das etwa 3–4 h. Nach den ersten 30 min mache ich eine Runde Dehnen. Mit Dinkelvollkorn geht es schneller, dann sind es eher 2,5–3,5 h.
- **Hinweise:** Bäcker-Prüfung (docs/baecker-pruefung.md), Fund 18 (missverständlich): „warm“ ist keine Angabe (gemeint wohl 26–28 °C); beim Kneten zählt das Ergebnis („bis der Teig glatt ist“), nicht die Minuten.
- **Deine Fassung:**

**`BR-05.plans.nacht.steps.06.duration`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 060 · Dauer · `src/content/recipes/br-05-sauerteig-toast.md:117` <a id="t-br-05-plans-nacht-steps-06-duration"></a>

- **Aktuell:** 3–4 h
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-05.plans.nacht.steps.07.phase`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · Phase ab 070 · `src/content/recipes/br-05-sauerteig-toast.md:118` <a id="t-br-05-plans-nacht-steps-07-phase"></a>

- **Aktuell:** Nachmittags
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-05.plans.nacht.steps.07.text`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 070 · Arbeitsgang · `src/content/recipes/br-05-sauerteig-toast.md:118` <a id="t-br-05-plans-nacht-steps-07-text"></a>

- **Aktuell:** Den Teig in 3 gleich schwere Stücke teilen, rund formen und 15 min ruhen lassen. Dann flach drücken, die Luft herausdrücken, eng aufrollen und mit der Naht nach unten in die gefettete Form legen.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-05.plans.nacht.steps.07.duration`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 070 · Dauer · `src/content/recipes/br-05-sauerteig-toast.md:118` <a id="t-br-05-plans-nacht-steps-07-duration"></a>

- **Aktuell:** 30 min
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-05.plans.nacht.steps.08.text`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 080 · Arbeitsgang · `src/content/recipes/br-05-sauerteig-toast.md:119` <a id="t-br-05-plans-nacht-steps-08-text"></a>

- **Aktuell:** Die Form abdecken und direkt in den Kühlschrank stellen. Über Nacht wird der Toast etwas säuerlicher.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-05.plans.nacht.steps.08.duration`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 080 · Dauer · `src/content/recipes/br-05-sauerteig-toast.md:119` <a id="t-br-05-plans-nacht-steps-08-duration"></a>

- **Aktuell:** über nacht
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-05.plans.nacht.steps.09.phase`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · Phase ab 090 · `src/content/recipes/br-05-sauerteig-toast.md:120` <a id="t-br-05-plans-nacht-steps-09-phase"></a>

- **Aktuell:** Tag 2
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-05.plans.nacht.steps.09.text`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 090 · Arbeitsgang · `src/content/recipes/br-05-sauerteig-toast.md:120` <a id="t-br-05-plans-nacht-steps-09-text"></a>

- **Aktuell:** Morgens 1–2 h bei Raumtemperatur stehen lassen. Wenn zum Rand nur noch 1,5–2 cm fehlen, kommt der Deckel drauf.
<!-- vorschlag -->
- **Vorschlag 1:** Morgens bei Zimmertemperatur stehen lassen, bis zum Rand nur noch 1,5–2 cm fehlen. Dann kommt der Deckel drauf. Bei mir dauert das 1–2 h, direkt aus dem Kühlschrank kann es auch länger dauern.
- **Vorschlag 2:** Morgens bei Zimmertemperatur stehen lassen, bis zum Rand nur noch 1,5–2 cm fehlen. Dann kommt der Deckel drauf. Geh hier nach der Höhe, nicht nach der Uhr: Bei mir sind es 1–2 h.
- **Hinweise:** Bäcker-Prüfung (docs/baecker-pruefung.md), Fund 16 (missverständlich): Über Nacht: 1–2 h am Morgen sind für den kalten Toast wahrscheinlich zu kurz. Vorschlag: die Höhe als Ziel, „das kann 1–4 h dauern“. · Textvorschlag, Grund (uneinheitlich): Die Starter-Seite und die Fragen sagen „Zimmertemperatur“, die Rezepte „Raumtemperatur“. Gemeint ist dasselbe.
- **Deine Fassung:**

**`BR-05.plans.nacht.steps.09.duration`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 090 · Dauer · `src/content/recipes/br-05-sauerteig-toast.md:120` <a id="t-br-05-plans-nacht-steps-09-duration"></a>

- **Aktuell:** 1–2 h
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-05.plans.nacht.steps.10.text`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 100 · Arbeitsgang · `src/content/recipes/br-05-sauerteig-toast.md:121` <a id="t-br-05-plans-nacht-steps-10-text"></a>

- **Aktuell:** Den Ofen auf 200 °C vorheizen. Den Toast mit Deckel 35–40 min bei 200 °C backen.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-05.plans.nacht.steps.10.duration`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 100 · Dauer · `src/content/recipes/br-05-sauerteig-toast.md:121` <a id="t-br-05-plans-nacht-steps-10-duration"></a>

- **Aktuell:** 35–40 min
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-05.plans.nacht.steps.11.text`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 110 · Arbeitsgang · `src/content/recipes/br-05-sauerteig-toast.md:122` <a id="t-br-05-plans-nacht-steps-11-text"></a>

- **Aktuell:** Sofort aus der Form stürzen und 2 h auskühlen lassen.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-05.plans.nacht.steps.11.duration`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 110 · Dauer · `src/content/recipes/br-05-sauerteig-toast.md:122` <a id="t-br-05-plans-nacht-steps-11-duration"></a>

- **Aktuell:** 2 h
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

### Zeitplan „An einem Tag“

**`BR-05.plans.tag.schedule.start`** · technisches Label · Zeitplan „An einem Tag“ · Tagesnamen unter der Leiste (aus dem Start tag 1 06:30) · `src/content/recipes/br-05-sauerteig-toast.md:90` <a id="t-br-05-plans-tag-schedule-start"></a>

- **Aktuell:** tag 1
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-05.plans.tag.schedule.segments.01`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „An einem Tag“ · Abschnitt 1 (Name / Dauer) · `src/content/recipes/br-05-sauerteig-toast.md:92` <a id="t-br-05-plans-tag-schedule-segments-01"></a>

- **Aktuell:** starter / 3–6 h
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-05.plans.tag.schedule.segments.02`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „An einem Tag“ · Abschnitt 2 (Name / Dauer) · `src/content/recipes/br-05-sauerteig-toast.md:93` <a id="t-br-05-plans-tag-schedule-segments-02"></a>

- **Aktuell:** mischen / 30 min
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-05.plans.tag.schedule.segments.03`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „An einem Tag“ · Abschnitt 3 (Name / Dauer) · `src/content/recipes/br-05-sauerteig-toast.md:94` <a id="t-br-05-plans-tag-schedule-segments-03"></a>

- **Aktuell:** stockgare / 3–4 h
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-05.plans.tag.schedule.segments.04`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „An einem Tag“ · Abschnitt 4 (Name / Dauer) · `src/content/recipes/br-05-sauerteig-toast.md:95` <a id="t-br-05-plans-tag-schedule-segments-04"></a>

- **Aktuell:** formen / 30 min
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-05.plans.tag.schedule.segments.05`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „An einem Tag“ · Abschnitt 5 (Name / Dauer) · `src/content/recipes/br-05-sauerteig-toast.md:96` <a id="t-br-05-plans-tag-schedule-segments-05"></a>

- **Aktuell:** stückgare / 3–4 h
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-05.plans.tag.schedule.segments.06`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „An einem Tag“ · Abschnitt 6 (Name / Dauer) · `src/content/recipes/br-05-sauerteig-toast.md:97` <a id="t-br-05-plans-tag-schedule-segments-06"></a>

- **Aktuell:** ofen / 35–40 min
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-05.plans.tag.schedule.segments.07`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „An einem Tag“ · Abschnitt 7 (Name / Dauer) · `src/content/recipes/br-05-sauerteig-toast.md:98` <a id="t-br-05-plans-tag-schedule-segments-07"></a>

- **Aktuell:** auskühlen / 2 h
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-05.plans.tag.schedule.notes.01`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „An einem Tag“ · Handgriff 1 · `src/content/recipes/br-05-sauerteig-toast.md:101` <a id="t-br-05-plans-tag-schedule-notes-01"></a>

- **Aktuell:** starter füttern
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-05.plans.tag.schedule.notes.02`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „An einem Tag“ · Handgriff 2 · `src/content/recipes/br-05-sauerteig-toast.md:102` <a id="t-br-05-plans-tag-schedule-notes-02"></a>

- **Aktuell:** kochstück kochen
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-05.plans.tag.schedule.notes.03`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „An einem Tag“ · Handgriff 3 · `src/content/recipes/br-05-sauerteig-toast.md:103` <a id="t-br-05-plans-tag-schedule-notes-03"></a>

- **Aktuell:** kneten, butter rein
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-05.plans.tag.schedule.notes.04`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „An einem Tag“ · Handgriff 4 · `src/content/recipes/br-05-sauerteig-toast.md:104` <a id="t-br-05-plans-tag-schedule-notes-04"></a>

- **Aktuell:** einmal dehnen
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-05.plans.tag.schedule.notes.05`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „An einem Tag“ · Handgriff 5 · `src/content/recipes/br-05-sauerteig-toast.md:105` <a id="t-br-05-plans-tag-schedule-notes-05"></a>

- **Aktuell:** formen
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-05.plans.tag.schedule.notes.06`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „An einem Tag“ · Handgriff 6 · `src/content/recipes/br-05-sauerteig-toast.md:106` <a id="t-br-05-plans-tag-schedule-notes-06"></a>

- **Aktuell:** deckel drauf, ab in den ofen
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

### Zeitplan „Über Nacht“

**`BR-05.plans.nacht.schedule.start`** · technisches Label · Zeitplan „Über Nacht“ · Tagesnamen unter der Leiste (aus dem Start vorabend 18:00) · `src/content/recipes/br-05-sauerteig-toast.md:124` <a id="t-br-05-plans-nacht-schedule-start"></a>

- **Aktuell:** vorabend / tag 1 / tag 2
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-05.plans.nacht.schedule.segments.01`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „Über Nacht“ · Abschnitt 1 (Name / Dauer) · `src/content/recipes/br-05-sauerteig-toast.md:127` <a id="t-br-05-plans-nacht-schedule-segments-01"></a>

- **Aktuell:** starter / über nacht
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-05.plans.nacht.schedule.segments.02`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „Über Nacht“ · Abschnitt 2 (Name / Dauer) · `src/content/recipes/br-05-sauerteig-toast.md:128` <a id="t-br-05-plans-nacht-schedule-segments-02"></a>

- **Aktuell:** starter / 3–6 h
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-05.plans.nacht.schedule.segments.03`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „Über Nacht“ · Abschnitt 3 (Name / Dauer) · `src/content/recipes/br-05-sauerteig-toast.md:129` <a id="t-br-05-plans-nacht-schedule-segments-03"></a>

- **Aktuell:** mischen / 30 min
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-05.plans.nacht.schedule.segments.04`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „Über Nacht“ · Abschnitt 4 (Name / Dauer) · `src/content/recipes/br-05-sauerteig-toast.md:130` <a id="t-br-05-plans-nacht-schedule-segments-04"></a>

- **Aktuell:** stockgare / 3–4 h
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-05.plans.nacht.schedule.segments.05`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „Über Nacht“ · Abschnitt 5 (Name / Dauer) · `src/content/recipes/br-05-sauerteig-toast.md:131` <a id="t-br-05-plans-nacht-schedule-segments-05"></a>

- **Aktuell:** formen / 30 min
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-05.plans.nacht.schedule.segments.06`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „Über Nacht“ · Abschnitt 6 (Name / Dauer) · `src/content/recipes/br-05-sauerteig-toast.md:132` <a id="t-br-05-plans-nacht-schedule-segments-06"></a>

- **Aktuell:** kühlschrank / über nacht
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-05.plans.nacht.schedule.segments.07`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „Über Nacht“ · Abschnitt 7 (Name / Dauer) · `src/content/recipes/br-05-sauerteig-toast.md:133` <a id="t-br-05-plans-nacht-schedule-segments-07"></a>

- **Aktuell:** stückgare / 1–2 h
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-05.plans.nacht.schedule.segments.08`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „Über Nacht“ · Abschnitt 8 (Name / Dauer) · `src/content/recipes/br-05-sauerteig-toast.md:134` <a id="t-br-05-plans-nacht-schedule-segments-08"></a>

- **Aktuell:** ofen / 35–40 min
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-05.plans.nacht.schedule.segments.09`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „Über Nacht“ · Abschnitt 9 (Name / Dauer) · `src/content/recipes/br-05-sauerteig-toast.md:135` <a id="t-br-05-plans-nacht-schedule-segments-09"></a>

- **Aktuell:** auskühlen / 2 h
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-05.plans.nacht.schedule.notes.01`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „Über Nacht“ · Handgriff 1 · `src/content/recipes/br-05-sauerteig-toast.md:138` <a id="t-br-05-plans-nacht-schedule-notes-01"></a>

- **Aktuell:** starter raus, füttern
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-05.plans.nacht.schedule.notes.02`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „Über Nacht“ · Handgriff 2 · `src/content/recipes/br-05-sauerteig-toast.md:139` <a id="t-br-05-plans-nacht-schedule-notes-02"></a>

- **Aktuell:** nochmal füttern
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-05.plans.nacht.schedule.notes.03`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „Über Nacht“ · Handgriff 3 · `src/content/recipes/br-05-sauerteig-toast.md:140` <a id="t-br-05-plans-nacht-schedule-notes-03"></a>

- **Aktuell:** kochstück kochen
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-05.plans.nacht.schedule.notes.04`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „Über Nacht“ · Handgriff 4 · `src/content/recipes/br-05-sauerteig-toast.md:141` <a id="t-br-05-plans-nacht-schedule-notes-04"></a>

- **Aktuell:** kneten, butter rein
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-05.plans.nacht.schedule.notes.05`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „Über Nacht“ · Handgriff 5 · `src/content/recipes/br-05-sauerteig-toast.md:142` <a id="t-br-05-plans-nacht-schedule-notes-05"></a>

- **Aktuell:** einmal dehnen
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-05.plans.nacht.schedule.notes.06`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „Über Nacht“ · Handgriff 6 · `src/content/recipes/br-05-sauerteig-toast.md:143` <a id="t-br-05-plans-nacht-schedule-notes-06"></a>

- **Aktuell:** formen, kühlschrank
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-05.plans.nacht.schedule.notes.07`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „Über Nacht“ · Handgriff 7 · `src/content/recipes/br-05-sauerteig-toast.md:144` <a id="t-br-05-plans-nacht-schedule-notes-07"></a>

- **Aktuell:** raus aus dem kühlschrank
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-05.plans.nacht.schedule.notes.08`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „Über Nacht“ · Handgriff 8 · `src/content/recipes/br-05-sauerteig-toast.md:145` <a id="t-br-05-plans-nacht-schedule-notes-08"></a>

- **Aktuell:** deckel drauf, ab in den ofen
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

### PDF-Bereich

**`BR-05.pdf-bereich.vorschaubild-vorgelesen`** · technisches Label · PDF-Bereich · Vorschaubild, vorgelesen · `src/pages/rezepte/[slug].astro:362` <a id="t-br-05-pdf-bereich-vorschaubild-vorgelesen"></a>

- **Aktuell:** Vorschau: erste Seite des Rezept-PDFs Sauerteig-Toast
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

### Knopf zur FAQ der Startseite (Seitenleiste, mobil nach dem Arbeitsplan)

**`BR-05.knopf-zur-faq-der-startseite`** · technisches Label · Knopf zur FAQ der Startseite (Seitenleiste, mobil nach dem Arbeitsplan) · `src/components/LessonsLink.astro` <a id="t-br-05-knopf-zur-faq-der-startseite"></a>

- **Aktuell:** ? / Noch Fragen? →
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

### Weitere Texte aus dem Build (Zeichnungen, vorgelesene Texte)

**`BR-05.extra.ca-10`** · technisches Label · sichtbar · bei „Schriftfeld“ · Quelle nicht gefunden <a id="t-br-05-extra-ca-10"></a>

- **Aktuell:** ca. 10 %
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-05.extra.ca-42`** · technisches Label · sichtbar · bei „Schriftfeld“ · Quelle nicht gefunden <a id="t-br-05-extra-ca-42"></a>

- **Aktuell:** ca. 42 %
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-05.extra.ca-30`** · technisches Label · sichtbar · bei „Schriftfeld“ · Quelle nicht gefunden <a id="t-br-05-extra-ca-30"></a>

- **Aktuell:** ca. 30 %
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-05.extra.kneten`** · technisches Label · sichtbar · bei „Arbeitsplan“ · `src/lib/stepDrawings.ts:262` <a id="t-br-05-extra-kneten"></a>

- **Aktuell:** Kneten
<!-- vorschlag -->
- **Hinweise:** Durchsicht (docs/durchsicht.md, Gesamt-Durchsicht GD), Texte 5 (fehlt): Der dunkle Streifen des Bildes „Kneten“ hat nur den Titel, die zweite Zeile ist leer. Bei den anderen Bildern steht dort ein Stichwort.
- **Deine Fassung:**

**`BR-05.extra.die-knetmaschine-mit-schuessel-und-knethaken`** · technisches Label · vorgelesen · bei „Arbeitsplan“ · `src/components/step-graphics/09-knetmaschine.astro:35` <a id="t-br-05-extra-die-knetmaschine-mit-schuessel-und-knethaken"></a>

- **Aktuell:** Die Knetmaschine mit Schüssel und Knethaken: Hier wird der Teig geknetet.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-05.extra.naht-unten`** · Entwurf: Im Code als Entwurf oder offen markiert. · Wort in der Zeichnung · bei „Arbeitsplan“ · `src/components/StepDrawings.astro:542` <a id="t-br-05-extra-naht-unten"></a>

- **Aktuell:** naht unten
<!-- vorschlag -->
- **Hinweise:** Notiz im Code (englisch): TODO(valentin): drafts, Einbau 24: the words inside the drawings. \*/
- **Deine Fassung:**

**`BR-05.extra.3-stuecke-eng-aufrollen`** · Entwurf: Im Code als Entwurf oder offen markiert. · sichtbar · bei „Arbeitsplan“ · `src/components/StepDrawings.astro:555` <a id="t-br-05-extra-3-stuecke-eng-aufrollen"></a>

- **Aktuell:** 3 stücke eng aufrollen
<!-- vorschlag -->
- **Hinweise:** Notiz im Code (englisch):  TODO(valentin): drafts, the words in the dark strip under each frame, one line each (24 signs fit). They follow the words of the step: "in 3 gleich schwere Stücke teilen … eng aufrollen", "Wenn zum Rand nur noch 1,5–2 cm fehlen", "Mit geölten Fingern Dellen in den Teig drücken", "In 2 Streifen teilen, auf Backpapier heben" (src/lib/stepDrawings.ts checks them). "bis zum boden" and "federt zurück" stood inside the drawing before. 
- **Deine Fassung:**

**`BR-05.extra.1-5-2-cm`** · technisches Label · Wort in der Zeichnung · bei „Arbeitsplan“ · `src/lib/stepDrawings.ts:54` <a id="t-br-05-extra-1-5-2-cm"></a>

- **Aktuell:** 1,5–2 cm
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-05.extra.1-5-2-cm-luft-zum`** · technisches Label · sichtbar · bei „Arbeitsplan“ · Quelle nicht gefunden <a id="t-br-05-extra-1-5-2-cm-luft-zum"></a>

- **Aktuell:** 1,5–2 cm luft zum rand
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-05.extra.200-c`** · technisches Label · sichtbar · bei „Arbeitsplan“ · Quelle nicht gefunden <a id="t-br-05-extra-200-c"></a>

- **Aktuell:** 200 °C
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-05.extra.35-40-min-mit-deckel`** · technisches Label · sichtbar · bei „Arbeitsplan“ · Quelle nicht gefunden <a id="t-br-05-extra-35-40-min-mit-deckel"></a>

- **Aktuell:** 35–40 min, mit deckel
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-05.extra.die-toastform-mit-deckel-von-der`** · Entwurf: Im Code als Entwurf oder offen markiert. · vorgelesen · bei „Arbeitsplan“ · `src/components/step-graphics/06-backen.astro:133` <a id="t-br-05-extra-die-toastform-mit-deckel-von-der"></a>

- **Aktuell:** Die Toastform mit Deckel von der langen Seite.
<!-- vorschlag -->
- **Hinweise:** Notiz im Code (englisch): TODO(valentin): text alternatives of the drawing, drafts.
- **Deine Fassung:**

## BR-06 Focaccia

106 Texte: 7 Valentins Text, 88 Entwurf, 11 technisches Label.

Notizen im Code, die für viele Entwürfe dieser Seite gelten (englisch, wörtlich):

- Entwurf aus incoming/rezepte-sauerteig.md, pdf lines: TODO(valentin): prüfen

### Browser-Tab, Suchmaschinen und Link-Vorschau

**`BR-06.browser-tab-und-link-vorschau.titel`** · technisches Label · Browser-Tab und Link-Vorschau · Titel · `src/layouts/BaseLayout.astro` <a id="t-br-06-browser-tab-und-link-vorschau-titel"></a>

- **Aktuell:** Focaccia · pH4
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-06.subtitle`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Suchmaschinen und Link-Vorschau · Beschreibung · `src/content/recipes/br-06-focaccia.md:4` <a id="t-br-06-subtitle"></a>

- **Aktuell:** Viel Wasser, gutes Olivenöl und Meersalz. Außen knusprig, innen luftig mit großen Poren.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-06.link-vorschau-bild.code-titel-zeile`** · technisches Label · Link-Vorschau-Bild · Code / Titel / Zeile · `src/pages/og/[slug].astro` <a id="t-br-06-link-vorschau-bild-code-titel-zeile"></a>

- **Aktuell:** BR-06 / Focaccia / BR-06 · an einem tag · ca. 10 h
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

### Hero

**`BR-06.code`** · technisches Label · Hero · Code · `src/content/recipes/br-06-focaccia.md:2` <a id="t-br-06-code"></a>

- **Aktuell:** BR-06
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-06.title`** · Valentins Text · Hero · Titel (auch Navigation, Rezeptliste, Schriftfeld) · `src/content/recipes/br-06-focaccia.md:3` <a id="t-br-06-title"></a>

- **Aktuell:** Focaccia
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-06.subtitle.2`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Hero · Untertitel · `src/content/recipes/br-06-focaccia.md:4` <a id="t-br-06-subtitle-2"></a>

- **Aktuell:** Viel Wasser, gutes Olivenöl und Meersalz. Außen knusprig, innen luftig mit großen Poren.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-06.plans.tag.duration`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Hero · Zeile unter dem Untertitel, Plan „An einem Tag“ · `src/content/recipes/br-06-focaccia.md:25` <a id="t-br-06-plans-tag-duration"></a>

- **Aktuell:** ca. 10 h
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-06.plans.nacht.duration`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Hero · Zeile unter dem Untertitel, Plan „Über Nacht“ · `src/content/recipes/br-06-focaccia.md:51` <a id="t-br-06-plans-nacht-duration"></a>

- **Aktuell:** ca. 24 h
<!-- vorschlag -->
- **Hinweise:** Bäcker-Prüfung (docs/baecker-pruefung.md), Fund 6 (missverständlich): „ca. 24 h“ zählt ab der Fütterung am Morgen, der Zeitplan läuft ab dem Vorabend (gut 36 h). So lassen oder „ab dem Morgen“ ergänzen.
- **Deine Fassung:**

**`BR-06.hero.foto-fehlt-noch-platzhalter`** · technisches Label · Hero · Foto fehlt noch (Platzhalter) · `src/components/PhotoPlaceholder.astro:4` <a id="t-br-06-hero-foto-fehlt-noch-platzhalter"></a>

- **Aktuell:** foto folgt
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-06.loaf.sizeplaceholder`** · Entwurf: Platzhalter: hier fehlt noch dein Text oder Wert (TODO(valentin)). · Hero · Maßlinie · `src/content/recipes/br-06-focaccia.md:6` <a id="t-br-06-loaf-sizeplaceholder"></a>

- **Aktuell:** TODO(valentin): maße
<!-- vorschlag -->
- **Vorschlag 1:** maße folgen
- **Hinweise:** Textvorschlag, Grund (Platzhalter): Ein Übergang im Muster von „foto folgt“, bis du die Maße nachreichst. · Steht heute nicht auf der Seite: Solange dein Text oder Wert fehlt, lässt der Build die Stelle weg (kein sichtbares TODO). Was du hier einträgst, kommt an diese Stelle. · Notiz im Code (englisch): TODO(valentin): Form und Maße (Valentin, 2026-12-19: reiche ich nach); 30 × 20 from incoming/rezepte-sauerteig.md is not shown as a measure
- **Deine Fassung:**

**`BR-06.hero.masslinie-vorgelesen`** · Entwurf: Platzhalter: hier fehlt noch dein Text oder Wert (TODO(valentin)). · Hero · Maßlinie, vorgelesen · `src/pages/rezepte/[slug].astro:132` <a id="t-br-06-hero-masslinie-vorgelesen"></a>

- **Aktuell:** Focaccia, TODO(valentin): maße
<!-- vorschlag -->
- **Vorschlag 1:** Focaccia, Maße folgen
- **Hinweise:** Textvorschlag, Grund (Platzhalter): Ein Übergang im Muster von „foto folgt“, bis du die Maße nachreichst. · Steht heute nicht auf der Seite: Solange dein Text oder Wert fehlt, lässt der Build die Stelle weg (kein sichtbares TODO). Was du hier einträgst, kommt an diese Stelle.
- **Deine Fassung:**

### Mehl-Variante (nur vorgelesen, Tabellenbeschriftung „Zutaten …“)

**`BR-06.variants.01.label`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Mehl-Variante (nur vorgelesen, Tabellenbeschriftung „Zutaten …“) · `src/content/recipes/br-06-focaccia.md:10` <a id="t-br-06-variants-01-label"></a>

- **Aktuell:** Standard
<!-- vorschlag -->
- **Hinweise:** Notiz im Code (englisch): photos: TODO(valentin): loaf + crumb photo in src/assets/photos, then set published: true
- **Deine Fassung:**

### Umschalter plan

**`BR-06.plans.tag.label`** · Valentins Text · Umschalter plan · Option 1 · `src/content/recipes/br-06-focaccia.md:23` <a id="t-br-06-plans-tag-label"></a>

- **Aktuell:** An einem Tag
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-06.plans.tag.choicenote`** · Valentins Text · Umschalter plan · Notiz bei Hover/Antippen (empfohlen: erste Zeile „meine empfehlung“, PlanToggle.astro) · `src/content/recipes/br-06-focaccia.md:24` <a id="t-br-06-plans-tag-choicenote"></a>

- **Aktuell:** meine empfehlung / mild und frisch, mit wenig säure
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-06.plans.nacht.label`** · Valentins Text · Umschalter plan · Option 2 · `src/content/recipes/br-06-focaccia.md:49` <a id="t-br-06-plans-nacht-label"></a>

- **Aktuell:** Über Nacht
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-06.plans.nacht.choicenote`** · Valentins Text · Umschalter plan · Notiz bei Hover/Antippen · `src/content/recipes/br-06-focaccia.md:50` <a id="t-br-06-plans-nacht-choicenote"></a>

- **Aktuell:** für ein stärkeres sauerteig-aroma
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

### Stückliste

**`BR-06.loaf.yieldlabel`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Stückliste · Kopf rechts (Ertrag) · `src/content/recipes/br-06-focaccia.md:6` <a id="t-br-06-loaf-yieldlabel"></a>

- **Aktuell:** 1 Focaccia
<!-- vorschlag -->
- **Hinweise:** Notiz im Code (englisch): TODO(valentin): Form und Maße (Valentin, 2026-12-19: reiche ich nach); 30 × 20 from incoming/rezepte-sauerteig.md is not shown as a measure
- **Deine Fassung:**

**`BR-06.loaf.scaledyields`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Stückliste · Kopf bei 0,5× / 0,75× / 1,5× / 2× · `src/content/recipes/br-06-focaccia.md:6` <a id="t-br-06-loaf-scaledyields"></a>

- **Aktuell:** mini Focaccia / kleines Focaccia / großes Focaccia / 2 Focaccias
<!-- vorschlag -->
- **Vorschlag 1:** mini Focaccia / kleine Focaccia / große Focaccia / 2 Focaccias
- **Vorschlag 2:** mini Focaccia / kleine Focaccia / große Focaccia / 2 Focacce
- **Hinweise:** Textvorschlag, Grund (uneinheitlich): Sonst heißt es überall „die Focaccia“ und „die Ciabatta“ (z. B. „krume von der focaccia“), hier „kleines“ und „großes“. · Notiz im Code (englisch): TODO(valentin): Form und Maße (Valentin, 2026-12-19: reiche ich nach); 30 × 20 from incoming/rezepte-sauerteig.md is not shown as a measure
- **Deine Fassung:**

**`BR-06.variants.01.ingredients.01`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Stückliste · Pos. 01 (Menge / Zutat) · `src/content/recipes/br-06-focaccia.md:12` <a id="t-br-06-variants-01-ingredients-01"></a>

- **Aktuell:** 500 g / Weizenmehl T55, mind. 12 % Eiweiß
<!-- vorschlag -->
- **Hinweise:** Bäcker-Prüfung (docs/baecker-pruefung.md), Fund 20 (missverständlich): Die Stückliste sagt „T55, mind. 12 % Eiweiß“, der Finder wirft alle hellen Mehle in eine Tüte. So lassen oder im Finder bei Focaccia und Ciabatta „mind. 12 % eiweiß“. · Notiz im Code (englisch): Entwurf aus incoming/rezepte-sauerteig.md (80 % Hydration), TODO(valentin): prüfen / photos: TODO(valentin): loaf + crumb photo in src/assets/photos, then set published: true
- **Deine Fassung:**

**`BR-06.variants.01.ingredients.02`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Stückliste · Pos. 02 (Menge / Zutat) · `src/content/recipes/br-06-focaccia.md:13` <a id="t-br-06-variants-01-ingredients-02"></a>

- **Aktuell:** 390 g / Wasser
<!-- vorschlag -->
- **Hinweise:** Notiz im Code (englisch): Entwurf aus incoming/rezepte-sauerteig.md (80 % Hydration), TODO(valentin): prüfen / photos: TODO(valentin): loaf + crumb photo in src/assets/photos, then set published: true
- **Deine Fassung:**

**`BR-06.variants.01.ingredients.03`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Stückliste · Pos. 03 (Menge / Zutat) · `src/content/recipes/br-06-focaccia.md:14` <a id="t-br-06-variants-01-ingredients-03"></a>

- **Aktuell:** 120 g / Starter
<!-- vorschlag -->
- **Hinweise:** Notiz im Code (englisch): Entwurf aus incoming/rezepte-sauerteig.md (80 % Hydration), TODO(valentin): prüfen / photos: TODO(valentin): loaf + crumb photo in src/assets/photos, then set published: true
- **Deine Fassung:**

**`BR-06.variants.01.ingredients.04`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Stückliste · Pos. 04 (Menge / Zutat) · `src/content/recipes/br-06-focaccia.md:15` <a id="t-br-06-variants-01-ingredients-04"></a>

- **Aktuell:** 15 ml / Olivenöl (im Teig)
<!-- vorschlag -->
- **Hinweise:** Notiz im Code (englisch): Entwurf aus incoming/rezepte-sauerteig.md (80 % Hydration), TODO(valentin): prüfen / photos: TODO(valentin): loaf + crumb photo in src/assets/photos, then set published: true
- **Deine Fassung:**

**`BR-06.variants.01.ingredients.05`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Stückliste · Pos. 05 (Menge / Zutat) · `src/content/recipes/br-06-focaccia.md:16` <a id="t-br-06-variants-01-ingredients-05"></a>

- **Aktuell:** 10 g / Salz
<!-- vorschlag -->
- **Hinweise:** Notiz im Code (englisch): Entwurf aus incoming/rezepte-sauerteig.md (80 % Hydration), TODO(valentin): prüfen / photos: TODO(valentin): loaf + crumb photo in src/assets/photos, then set published: true
- **Deine Fassung:**

**`BR-06.loaf.basket`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Stückliste · Fußzeile (Gärkorb/Form) · `src/content/recipes/br-06-focaccia.md:6` <a id="t-br-06-loaf-basket"></a>

- **Aktuell:** backform, ca. 30 × 20 cm
<!-- vorschlag -->
- **Hinweise:** Bäcker-Prüfung (docs/baecker-pruefung.md), Fund 19 (Geschmackssache): 45 min in der Form sind kurz (üblich 1,5–3 h, bis der Teig blasig ist); 1 kg Teig auf 30 × 20 cm wird sehr hoch. Form bitte prüfen. · Notiz im Code (englisch): TODO(valentin): Form und Maße (Valentin, 2026-12-19: reiche ich nach); 30 × 20 from incoming/rezepte-sauerteig.md is not shown as a measure
- **Deine Fassung:**

### Schriftfeld

**`BR-06.plans.tag.label.2`** · Valentins Text · Schriftfeld · plan, nur Desktop („An einem Tag“) · `src/content/recipes/br-06-focaccia.md:23` <a id="t-br-06-plans-tag-label-2"></a>

- **Aktuell:** An einem Tag
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-06.plans.tag.duration.2`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Schriftfeld · dauer, nur Desktop („An einem Tag“) · `src/content/recipes/br-06-focaccia.md:25` <a id="t-br-06-plans-tag-duration-2"></a>

- **Aktuell:** ca. 10 h
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-06.plans.nacht.label.2`** · Valentins Text · Schriftfeld · plan, nur Desktop („Über Nacht“) · `src/content/recipes/br-06-focaccia.md:49` <a id="t-br-06-plans-nacht-label-2"></a>

- **Aktuell:** Über Nacht
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-06.plans.nacht.duration.2`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Schriftfeld · dauer, nur Desktop („Über Nacht“) · `src/content/recipes/br-06-focaccia.md:51` <a id="t-br-06-plans-nacht-duration-2"></a>

- **Aktuell:** ca. 24 h
<!-- vorschlag -->
- **Hinweise:** Bäcker-Prüfung (docs/baecker-pruefung.md), Fund 6 (missverständlich): „ca. 24 h“ zählt ab der Fütterung am Morgen, der Zeitplan läuft ab dem Vorabend (gut 36 h). So lassen oder „ab dem Morgen“ ergänzen.
- **Deine Fassung:**

**`BR-06.schriftfeld.stand-datum-der-letzten-aenderung`** · technisches Label · Schriftfeld · stand (Datum der letzten Änderung, automatisch aus Git) · `src/lib/recipeStand.ts:26` <a id="t-br-06-schriftfeld-stand-datum-der-letzten-aenderung"></a>

- **Aktuell:** 12/2026
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

### Krume

**`BR-06.krume.foto-fehlt-noch-platzhalter`** · technisches Label · Krume · Foto fehlt noch (Platzhalter) · `src/components/PhotoPlaceholder.astro:4` <a id="t-br-06-krume-foto-fehlt-noch-platzhalter"></a>

- **Aktuell:** foto folgt
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-06.krume.bildunterschrift-rechts`** · technisches Label · Krume · Bildunterschrift rechts · `src/pages/rezepte/[slug].astro` <a id="t-br-06-krume-bildunterschrift-rechts"></a>

- **Aktuell:** krume von der focaccia
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

### Arbeitsplan „An einem Tag“

**`BR-06.plans.tag.steps.01.phase`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · Phase ab 010 · `src/content/recipes/br-06-focaccia.md:27` <a id="t-br-06-plans-tag-steps-01-phase"></a>

- **Aktuell:** Morgens
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-06.plans.tag.steps.01.text`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · 010 · Arbeitsgang · `src/content/recipes/br-06-focaccia.md:27` <a id="t-br-06-plans-tag-steps-01-text"></a>

- **Aktuell:** Starter füttern, etwas mehr ansetzen als das Rezept braucht (so bleibt genug für einen frischen Starter übrig), warten bis er verdoppelt ist.
<!-- vorschlag -->
- **Vorschlag 1:** Starter füttern, etwas mehr ansetzen als das Rezept braucht (so bleibt genug für einen frischen Starter übrig), warten, bis er verdoppelt ist. War er länger im Kühlschrank, füttere ich ihn am Vorabend schon einmal.
- **Vorschlag 2:** Starter füttern, bei mir je ‹deine Menge› g Starter, Mehl und Wasser. Das ist etwas mehr, als das Rezept braucht, so bleibt genug für einen frischen Starter übrig. Warten, bis er verdoppelt ist. War er länger im Kühlschrank, füttere ich ihn am Vorabend schon einmal.
- **Hinweise:** Bäcker-Prüfung (docs/baecker-pruefung.md), Fund 2 (missverständlich): Im Plan „An einem Tag“ fehlt die Fütterung am Vorabend; ein Starter direkt aus dem Kühlschrank verdoppelt in 3–6 h oft nicht. · Bäcker-Prüfung (docs/baecker-pruefung.md), Lücke 4 (fehlt): Unklar, wie viel Starter man ansetzt (das Rezept braucht 120 g). Vorschlag: ein Halbsatz wie „je 50 g“ bei „etwas mehr ansetzen“. · Textvorschlag, Grund (Grammatik): Vor „bis“ fehlt ein Komma („warten, bis er verdoppelt ist“).
- **Deine Fassung:**

**`BR-06.plans.tag.steps.01.duration`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · 010 · Dauer · `src/content/recipes/br-06-focaccia.md:27` <a id="t-br-06-plans-tag-steps-01-duration"></a>

- **Aktuell:** 3–6 h
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-06.plans.tag.steps.02.phase`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · Phase ab 020 · `src/content/recipes/br-06-focaccia.md:28` <a id="t-br-06-plans-tag-steps-02-phase"></a>

- **Aktuell:** Mittags
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-06.plans.tag.steps.02.text`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · 020 · Arbeitsgang · `src/content/recipes/br-06-focaccia.md:28` <a id="t-br-06-plans-tag-steps-02-text"></a>

- **Aktuell:** Mehl, Wasser und Starter mischen. Dann Salz und 15 ml Olivenöl einarbeiten.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-06.plans.tag.steps.02.extranote`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · 020 · zweite Randnotiz · `src/content/recipes/br-06-focaccia.md:28` <a id="t-br-06-plans-tag-steps-02-extranote"></a>

- **Aktuell:** das salz gebe ich meistens direkt vor dem ersten falten dazu. das verteilt sich dann schon.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-06.plans.tag.steps.03.phase`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · Phase ab 030 · `src/content/recipes/br-06-focaccia.md:29` <a id="t-br-06-plans-tag-steps-03-phase"></a>

- **Aktuell:** Nachmittags
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-06.plans.tag.steps.03.text`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · 030 · Arbeitsgang · `src/content/recipes/br-06-focaccia.md:29` <a id="t-br-06-plans-tag-steps-03-text"></a>

- **Aktuell:** Stockgare mit 3–4 Runden Dehnen und Falten im Abstand von 30 min. Nur falten, nie kneten. Ab dem Starter gerechnet dauert die Stockgare etwa 5 h.
<!-- vorschlag -->
- **Hinweise:** Bäcker-Prüfung (docs/baecker-pruefung.md), Fund 1 (missverständlich): Bei keiner Zeit steht, bei welcher Küchentemperatur sie gilt. Vorschlag: ein Satz für alle Rezepte, „Meine Zeiten gelten bei etwa ‹x› °C in der Küche“.
- **Deine Fassung:**

**`BR-06.plans.tag.steps.03.duration`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · 030 · Dauer · `src/content/recipes/br-06-focaccia.md:29` <a id="t-br-06-plans-tag-steps-03-duration"></a>

- **Aktuell:** ca. 5 h
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-06.plans.tag.steps.03.note`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · 030 · Randnotiz · `src/content/recipes/br-06-focaccia.md:29` <a id="t-br-06-plans-tag-steps-03-note"></a>

- **Aktuell:** meistens ist die erste runde nur dehnen, danach mache ich coil folds, je nachdem wie weit der teig schon ist.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-06.plans.tag.steps.04.phase`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · Phase ab 040 · `src/content/recipes/br-06-focaccia.md:30` <a id="t-br-06-plans-tag-steps-04-phase"></a>

- **Aktuell:** Abends
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-06.plans.tag.steps.04.text`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · 040 · Arbeitsgang · `src/content/recipes/br-06-focaccia.md:30` <a id="t-br-06-plans-tag-steps-04-text"></a>

- **Aktuell:** Die Form mit Backpapier auslegen und reichlich Olivenöl hineingeben. Den Teig hineingeben, mit geölten Fingern in die Ecken schieben und 45 min ruhen lassen. Nicht mehr falten.
<!-- vorschlag -->
- **Vorschlag 1:** Die Form mit Backpapier auslegen und reichlich Olivenöl hineingeben. Den Teig hineingeben, mit geölten Fingern in die Ecken schieben und 45 min ruhen lassen, bis er blasig ist. Nicht mehr falten.
- **Hinweise:** Bäcker-Prüfung (docs/baecker-pruefung.md), Fund 19 (Geschmackssache): 45 min in der Form sind kurz (üblich 1,5–3 h, bis der Teig blasig ist); 1 kg Teig auf 30 × 20 cm wird sehr hoch. Form bitte prüfen.
- **Deine Fassung:**

**`BR-06.plans.tag.steps.04.duration`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · 040 · Dauer · `src/content/recipes/br-06-focaccia.md:30` <a id="t-br-06-plans-tag-steps-04-duration"></a>

- **Aktuell:** 45 min
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-06.plans.tag.steps.04.note`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · 040 · Randnotiz · `src/content/recipes/br-06-focaccia.md:30` <a id="t-br-06-plans-tag-steps-04-note"></a>

- **Aktuell:** mit geölten fingern in die ecken schieben und kleine kuhlen in den teig drücken.
<!-- vorschlag -->
- **Vorschlag 1:** mit geölten fingern in die ecken schieben und kleine dellen in den teig drücken.
- **Vorschlag 2:** mit geölten fingern in die ecken schieben. die dellen kommen erst vor dem backen.
- **Hinweise:** Textvorschlag, Grund (uneinheitlich): Im Schritt, in der Zeichnung und im Zeitplan heißen sie „Dellen“, hier „Kuhlen“.
- **Deine Fassung:**

**`BR-06.plans.tag.steps.05.text`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · 050 · Arbeitsgang · `src/content/recipes/br-06-focaccia.md:31` <a id="t-br-06-plans-tag-steps-05-text"></a>

- **Aktuell:** Den Ofen auf 220 °C vorheizen. Mit geölten Fingern Dellen in den Teig drücken, Olivenöl und grobes Meersalz darauf geben, dazu Belag nach Wahl. Auf der untersten Schiene 22–25 min bei 220 °C backen.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-06.plans.tag.steps.05.duration`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · 050 · Dauer · `src/content/recipes/br-06-focaccia.md:31` <a id="t-br-06-plans-tag-steps-05-duration"></a>

- **Aktuell:** 22–25 min
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-06.plans.tag.steps.06.text`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · 060 · Arbeitsgang · `src/content/recipes/br-06-focaccia.md:32` <a id="t-br-06-plans-tag-steps-06-text"></a>

- **Aktuell:** Sofort aus der Form nehmen und 15–20 min auskühlen lassen.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-06.plans.tag.steps.06.duration`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · 060 · Dauer · `src/content/recipes/br-06-focaccia.md:32` <a id="t-br-06-plans-tag-steps-06-duration"></a>

- **Aktuell:** 15–20 min
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

### Arbeitsplan „Über Nacht“

**`BR-06.plans.nacht.steps.01.phase`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · Phase ab 010 · `src/content/recipes/br-06-focaccia.md:53` <a id="t-br-06-plans-nacht-steps-01-phase"></a>

- **Aktuell:** Vorabend
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-06.plans.nacht.steps.01.text`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 010 · Arbeitsgang · `src/content/recipes/br-06-focaccia.md:53` <a id="t-br-06-plans-nacht-steps-01-text"></a>

- **Aktuell:** Starter aus dem Kühlschrank nehmen und füttern.
<!-- vorschlag -->
- **Vorschlag 1:** Starter aus dem Kühlschrank nehmen und im Verhältnis ‹dein Verhältnis am Vorabend› füttern.
- **Hinweise:** Bäcker-Prüfung (docs/baecker-pruefung.md), Fund 3 (erledigt): Valentin, 22.12.: Aus dem Kühlschrank direkt füttern, am Backtag morgens ein paar Stunden vorher nochmal. Die Antwort in den Fragen ist daran angeglichen, als Entwurf. Früher (missverständlich): Die Fütterung am Vorabend hat kein Verhältnis, und die Frage „Wie oft backe ich …“ sagt „abends rausstellen, morgens füttern“.
- **Deine Fassung:**

**`BR-06.plans.nacht.steps.01.duration`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 010 · Dauer · `src/content/recipes/br-06-focaccia.md:53` <a id="t-br-06-plans-nacht-steps-01-duration"></a>

- **Aktuell:** 5 min
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-06.plans.nacht.steps.02.phase`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · Phase ab 020 · `src/content/recipes/br-06-focaccia.md:54` <a id="t-br-06-plans-nacht-steps-02-phase"></a>

- **Aktuell:** Morgens
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-06.plans.nacht.steps.02.text`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 020 · Arbeitsgang · `src/content/recipes/br-06-focaccia.md:54` <a id="t-br-06-plans-nacht-steps-02-text"></a>

- **Aktuell:** Starter füttern, etwas mehr ansetzen als das Rezept braucht (so bleibt genug für einen frischen Starter übrig), warten bis er verdoppelt ist.
<!-- vorschlag -->
- **Vorschlag 1:** Starter füttern, etwas mehr ansetzen als das Rezept braucht (so bleibt genug für einen frischen Starter übrig), warten, bis er verdoppelt ist.
- **Vorschlag 2:** Starter füttern, bei mir je ‹deine Menge› g Starter, Mehl und Wasser. Das ist etwas mehr, als das Rezept braucht, so bleibt genug für einen frischen Starter übrig. Warten, bis er verdoppelt ist.
- **Hinweise:** Bäcker-Prüfung (docs/baecker-pruefung.md), Lücke 4 (fehlt): Unklar, wie viel Starter man ansetzt (das Rezept braucht 120 g). Vorschlag: ein Halbsatz wie „je 50 g“ bei „etwas mehr ansetzen“. · Textvorschlag, Grund (Grammatik): Vor „bis“ fehlt ein Komma („warten, bis er verdoppelt ist“).
- **Deine Fassung:**

**`BR-06.plans.nacht.steps.02.duration`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 020 · Dauer · `src/content/recipes/br-06-focaccia.md:54` <a id="t-br-06-plans-nacht-steps-02-duration"></a>

- **Aktuell:** 3–6 h
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-06.plans.nacht.steps.03.phase`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · Phase ab 030 · `src/content/recipes/br-06-focaccia.md:55` <a id="t-br-06-plans-nacht-steps-03-phase"></a>

- **Aktuell:** Mittags
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-06.plans.nacht.steps.03.text`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 030 · Arbeitsgang · `src/content/recipes/br-06-focaccia.md:55` <a id="t-br-06-plans-nacht-steps-03-text"></a>

- **Aktuell:** Mehl, Wasser und Starter mischen. Dann Salz und 15 ml Olivenöl einarbeiten.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-06.plans.nacht.steps.03.extranote`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 030 · zweite Randnotiz · `src/content/recipes/br-06-focaccia.md:55` <a id="t-br-06-plans-nacht-steps-03-extranote"></a>

- **Aktuell:** das salz gebe ich meistens direkt vor dem ersten falten dazu. das verteilt sich dann schon.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-06.plans.nacht.steps.04.text`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 040 · Arbeitsgang · `src/content/recipes/br-06-focaccia.md:56` <a id="t-br-06-plans-nacht-steps-04-text"></a>

- **Aktuell:** Stockgare mit 3–4 Runden Dehnen und Falten im Abstand von 30 min. Nur falten, nie kneten.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-06.plans.nacht.steps.04.duration`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 040 · Dauer · `src/content/recipes/br-06-focaccia.md:56` <a id="t-br-06-plans-nacht-steps-04-duration"></a>

- **Aktuell:** 3–4 h
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-06.plans.nacht.steps.04.note`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 040 · Randnotiz · `src/content/recipes/br-06-focaccia.md:56` <a id="t-br-06-plans-nacht-steps-04-note"></a>

- **Aktuell:** meistens ist die erste runde nur dehnen, danach mache ich coil folds, je nachdem wie weit der teig schon ist.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-06.plans.nacht.steps.05.phase`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · Phase ab 050 · `src/content/recipes/br-06-focaccia.md:57` <a id="t-br-06-plans-nacht-steps-05-phase"></a>

- **Aktuell:** Nachmittags
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-06.plans.nacht.steps.05.text`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 050 · Arbeitsgang · `src/content/recipes/br-06-focaccia.md:57` <a id="t-br-06-plans-nacht-steps-05-text"></a>

- **Aktuell:** Die Form mit Backpapier auslegen und reichlich Olivenöl hineingeben. Den Teig in die Form geben, abdecken und in den Kühlschrank stellen.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-06.plans.nacht.steps.05.duration`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 050 · Dauer · `src/content/recipes/br-06-focaccia.md:57` <a id="t-br-06-plans-nacht-steps-05-duration"></a>

- **Aktuell:** 12–16 h
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-06.plans.nacht.steps.06.phase`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · Phase ab 060 · `src/content/recipes/br-06-focaccia.md:58` <a id="t-br-06-plans-nacht-steps-06-phase"></a>

- **Aktuell:** Tag 2
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-06.plans.nacht.steps.06.text`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 060 · Arbeitsgang · `src/content/recipes/br-06-focaccia.md:58` <a id="t-br-06-plans-nacht-steps-06-text"></a>

- **Aktuell:** Den Teig bei Raumtemperatur stehen lassen, bis er weich und blasig ist. Mit geölten Fingern in die Ecken schieben, nicht mehr falten.
<!-- vorschlag -->
- **Vorschlag 1:** Den Teig bei Zimmertemperatur stehen lassen, bis er weich und blasig ist. Mit geölten Fingern in die Ecken schieben, nicht mehr falten.
- **Hinweise:** Textvorschlag, Grund (uneinheitlich): Die Starter-Seite und die Fragen sagen „Zimmertemperatur“, die Rezepte „Raumtemperatur“. Gemeint ist dasselbe.
- **Deine Fassung:**

**`BR-06.plans.nacht.steps.06.duration`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 060 · Dauer · `src/content/recipes/br-06-focaccia.md:58` <a id="t-br-06-plans-nacht-steps-06-duration"></a>

- **Aktuell:** 1,5–2 h
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-06.plans.nacht.steps.06.note`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 060 · Randnotiz · `src/content/recipes/br-06-focaccia.md:58` <a id="t-br-06-plans-nacht-steps-06-note"></a>

- **Aktuell:** mit geölten fingern in die ecken schieben und kleine kuhlen in den teig drücken.
<!-- vorschlag -->
- **Vorschlag 1:** mit geölten fingern in die ecken schieben und kleine dellen in den teig drücken.
- **Vorschlag 2:** mit geölten fingern in die ecken schieben. die dellen kommen erst vor dem backen.
- **Hinweise:** Textvorschlag, Grund (uneinheitlich): Im Schritt, in der Zeichnung und im Zeitplan heißen sie „Dellen“, hier „Kuhlen“.
- **Deine Fassung:**

**`BR-06.plans.nacht.steps.07.text`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 070 · Arbeitsgang · `src/content/recipes/br-06-focaccia.md:59` <a id="t-br-06-plans-nacht-steps-07-text"></a>

- **Aktuell:** Den Ofen auf 220 °C vorheizen. Mit geölten Fingern Dellen in den Teig drücken, Olivenöl und grobes Meersalz darauf geben, dazu Belag nach Wahl. Auf der untersten Schiene 22–25 min bei 220 °C backen.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-06.plans.nacht.steps.07.duration`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 070 · Dauer · `src/content/recipes/br-06-focaccia.md:59` <a id="t-br-06-plans-nacht-steps-07-duration"></a>

- **Aktuell:** 22–25 min
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-06.plans.nacht.steps.08.text`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 080 · Arbeitsgang · `src/content/recipes/br-06-focaccia.md:60` <a id="t-br-06-plans-nacht-steps-08-text"></a>

- **Aktuell:** Sofort aus der Form nehmen und 15–20 min auskühlen lassen.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-06.plans.nacht.steps.08.duration`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 080 · Dauer · `src/content/recipes/br-06-focaccia.md:60` <a id="t-br-06-plans-nacht-steps-08-duration"></a>

- **Aktuell:** 15–20 min
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

### Zeitplan „An einem Tag“

**`BR-06.plans.tag.schedule.start`** · technisches Label · Zeitplan „An einem Tag“ · Tagesnamen unter der Leiste (aus dem Start tag 1 09:30) · `src/content/recipes/br-06-focaccia.md:34` <a id="t-br-06-plans-tag-schedule-start"></a>

- **Aktuell:** tag 1
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-06.plans.tag.schedule.segments.01`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „An einem Tag“ · Abschnitt 1 (Name / Dauer) · `src/content/recipes/br-06-focaccia.md:36` <a id="t-br-06-plans-tag-schedule-segments-01"></a>

- **Aktuell:** starter / 3–6 h
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-06.plans.tag.schedule.segments.02`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „An einem Tag“ · Abschnitt 2 (Name / Dauer) · `src/content/recipes/br-06-focaccia.md:37` <a id="t-br-06-plans-tag-schedule-segments-02"></a>

- **Aktuell:** stockgare / ca. 5 h
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-06.plans.tag.schedule.segments.03`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „An einem Tag“ · Abschnitt 3 (Name / Dauer) · `src/content/recipes/br-06-focaccia.md:38` <a id="t-br-06-plans-tag-schedule-segments-03"></a>

- **Aktuell:** in der form / 45 min
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-06.plans.tag.schedule.segments.04`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „An einem Tag“ · Abschnitt 4 (Name / Dauer) · `src/content/recipes/br-06-focaccia.md:39` <a id="t-br-06-plans-tag-schedule-segments-04"></a>

- **Aktuell:** ofen / 22–25 min
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-06.plans.tag.schedule.segments.05`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „An einem Tag“ · Abschnitt 5 (Name / Dauer) · `src/content/recipes/br-06-focaccia.md:40` <a id="t-br-06-plans-tag-schedule-segments-05"></a>

- **Aktuell:** auskühlen / 15–20 min
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-06.plans.tag.schedule.notes.01`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „An einem Tag“ · Handgriff 1 · `src/content/recipes/br-06-focaccia.md:43` <a id="t-br-06-plans-tag-schedule-notes-01"></a>

- **Aktuell:** starter füttern
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-06.plans.tag.schedule.notes.02`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „An einem Tag“ · Handgriff 2 · `src/content/recipes/br-06-focaccia.md:44` <a id="t-br-06-plans-tag-schedule-notes-02"></a>

- **Aktuell:** mischen, salz + öl rein
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-06.plans.tag.schedule.notes.03`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „An einem Tag“ · Handgriff 3 · `src/content/recipes/br-06-focaccia.md:45` <a id="t-br-06-plans-tag-schedule-notes-03"></a>

- **Aktuell:** dehnen & falten
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-06.plans.tag.schedule.notes.04`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „An einem Tag“ · Handgriff 4 · `src/content/recipes/br-06-focaccia.md:46` <a id="t-br-06-plans-tag-schedule-notes-04"></a>

- **Aktuell:** in die form
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-06.plans.tag.schedule.notes.05`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „An einem Tag“ · Handgriff 5 · `src/content/recipes/br-06-focaccia.md:47` <a id="t-br-06-plans-tag-schedule-notes-05"></a>

- **Aktuell:** dellen, ab in den ofen
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

### Zeitplan „Über Nacht“

**`BR-06.plans.nacht.schedule.start`** · technisches Label · Zeitplan „Über Nacht“ · Tagesnamen unter der Leiste (aus dem Start vorabend 21:00) · `src/content/recipes/br-06-focaccia.md:62` <a id="t-br-06-plans-nacht-schedule-start"></a>

- **Aktuell:** vorabend / tag 1 / tag 2
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-06.plans.nacht.schedule.segments.01`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „Über Nacht“ · Abschnitt 1 (Name / Dauer) · `src/content/recipes/br-06-focaccia.md:65` <a id="t-br-06-plans-nacht-schedule-segments-01"></a>

- **Aktuell:** starter / über nacht
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-06.plans.nacht.schedule.segments.02`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „Über Nacht“ · Abschnitt 2 (Name / Dauer) · `src/content/recipes/br-06-focaccia.md:66` <a id="t-br-06-plans-nacht-schedule-segments-02"></a>

- **Aktuell:** starter / 3–6 h
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-06.plans.nacht.schedule.segments.03`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „Über Nacht“ · Abschnitt 3 (Name / Dauer) · `src/content/recipes/br-06-focaccia.md:67` <a id="t-br-06-plans-nacht-schedule-segments-03"></a>

- **Aktuell:** stockgare / 3–4 h
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-06.plans.nacht.schedule.segments.04`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „Über Nacht“ · Abschnitt 4 (Name / Dauer) · `src/content/recipes/br-06-focaccia.md:68` <a id="t-br-06-plans-nacht-schedule-segments-04"></a>

- **Aktuell:** kühlschrank / 12–16 h
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-06.plans.nacht.schedule.segments.05`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „Über Nacht“ · Abschnitt 5 (Name / Dauer) · `src/content/recipes/br-06-focaccia.md:69` <a id="t-br-06-plans-nacht-schedule-segments-05"></a>

- **Aktuell:** gare / 1,5–2 h
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-06.plans.nacht.schedule.segments.06`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „Über Nacht“ · Abschnitt 6 (Name / Dauer) · `src/content/recipes/br-06-focaccia.md:70` <a id="t-br-06-plans-nacht-schedule-segments-06"></a>

- **Aktuell:** ofen / 22–25 min
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-06.plans.nacht.schedule.segments.07`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „Über Nacht“ · Abschnitt 7 (Name / Dauer) · `src/content/recipes/br-06-focaccia.md:71` <a id="t-br-06-plans-nacht-schedule-segments-07"></a>

- **Aktuell:** auskühlen / 15–20 min
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-06.plans.nacht.schedule.notes.01`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „Über Nacht“ · Handgriff 1 · `src/content/recipes/br-06-focaccia.md:74` <a id="t-br-06-plans-nacht-schedule-notes-01"></a>

- **Aktuell:** starter raus, füttern
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-06.plans.nacht.schedule.notes.02`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „Über Nacht“ · Handgriff 2 · `src/content/recipes/br-06-focaccia.md:75` <a id="t-br-06-plans-nacht-schedule-notes-02"></a>

- **Aktuell:** nochmal füttern
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-06.plans.nacht.schedule.notes.03`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „Über Nacht“ · Handgriff 3 · `src/content/recipes/br-06-focaccia.md:76` <a id="t-br-06-plans-nacht-schedule-notes-03"></a>

- **Aktuell:** mischen, salz + öl rein
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-06.plans.nacht.schedule.notes.04`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „Über Nacht“ · Handgriff 4 · `src/content/recipes/br-06-focaccia.md:77` <a id="t-br-06-plans-nacht-schedule-notes-04"></a>

- **Aktuell:** dehnen & falten
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-06.plans.nacht.schedule.notes.05`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „Über Nacht“ · Handgriff 5 · `src/content/recipes/br-06-focaccia.md:78` <a id="t-br-06-plans-nacht-schedule-notes-05"></a>

- **Aktuell:** in die form, kühlschrank
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-06.plans.nacht.schedule.notes.06`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „Über Nacht“ · Handgriff 6 · `src/content/recipes/br-06-focaccia.md:79` <a id="t-br-06-plans-nacht-schedule-notes-06"></a>

- **Aktuell:** raus aus dem kühlschrank
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-06.plans.nacht.schedule.notes.07`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „Über Nacht“ · Handgriff 7 · `src/content/recipes/br-06-focaccia.md:80` <a id="t-br-06-plans-nacht-schedule-notes-07"></a>

- **Aktuell:** dellen, ab in den ofen
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

### PDF-Bereich

**`BR-06.pdf-bereich.vorschaubild-vorgelesen`** · technisches Label · PDF-Bereich · Vorschaubild, vorgelesen · `src/pages/rezepte/[slug].astro:362` <a id="t-br-06-pdf-bereich-vorschaubild-vorgelesen"></a>

- **Aktuell:** Vorschau: erste Seite des Rezept-PDFs Focaccia
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

### Knopf zur FAQ der Startseite (Seitenleiste, mobil nach dem Arbeitsplan)

**`BR-06.knopf-zur-faq-der-startseite`** · technisches Label · Knopf zur FAQ der Startseite (Seitenleiste, mobil nach dem Arbeitsplan) · `src/components/LessonsLink.astro` <a id="t-br-06-knopf-zur-faq-der-startseite"></a>

- **Aktuell:** ? / Noch Fragen? →
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

### Weitere Texte aus dem Build (Zeichnungen, vorgelesene Texte)

**`BR-06.extra.dellen`** · Entwurf: Im Code als Entwurf oder offen markiert. · sichtbar · bei „Arbeitsplan“ · `src/lib/stepDrawings.ts:498` <a id="t-br-06-extra-dellen"></a>

- **Aktuell:** Dellen
<!-- vorschlag -->
- **Hinweise:** Notiz im Code (englisch):  Label and number of frames of every kind, in the order of the work at one step. The labels of 01 to 09 are the titles Valentin gave the drawings (/test/grafiken); 03 and 03b stand here with his short titles "Einrollen" and "Spannen" (2026-12-20), the check page keeps the long names of the drawings. TODO(valentin): the labels of the small drawings (before: the mono line under each) and "Kneten" are drafts. 
- **Deine Fassung:**

**`BR-06.extra.delle-im-schnitt`** · Entwurf: Im Code als Entwurf oder offen markiert. · sichtbar · bei „Arbeitsplan“ · `src/lib/stepDrawings.ts:499` <a id="t-br-06-extra-delle-im-schnitt"></a>

- **Aktuell:** Delle im Schnitt
<!-- vorschlag -->
- **Hinweise:** Notiz im Code (englisch):  Label and number of frames of every kind, in the order of the work at one step. The labels of 01 to 09 are the titles Valentin gave the drawings (/test/grafiken); 03 and 03b stand here with his short titles "Einrollen" and "Spannen" (2026-12-20), the check page keeps the long names of the drawings. TODO(valentin): the labels of the small drawings (before: the mono line under each) and "Kneten" are drafts. 
- **Deine Fassung:**

**`BR-06.extra.bis-zum-boden`** · Entwurf: Im Code als Entwurf oder offen markiert. · sichtbar · bei „Arbeitsplan“ · `src/components/StepDrawings.astro:563` <a id="t-br-06-extra-bis-zum-boden"></a>

- **Aktuell:** bis zum boden
<!-- vorschlag -->
- **Hinweise:** Notiz im Code (englisch):  TODO(valentin): drafts, the words in the dark strip under each frame, one line each (24 signs fit). They follow the words of the step: "in 3 gleich schwere Stücke teilen … eng aufrollen", "Wenn zum Rand nur noch 1,5–2 cm fehlen", "Mit geölten Fingern Dellen in den Teig drücken", "In 2 Streifen teilen, auf Backpapier heben" (src/lib/stepDrawings.ts checks them). "bis zum boden" and "federt zurück" stood inside the drawing before. 
- **Deine Fassung:**

**`BR-06.extra.federt-zurueck`** · Entwurf: Im Code als Entwurf oder offen markiert. · sichtbar · bei „Arbeitsplan“ · `src/components/StepDrawings.astro:564` <a id="t-br-06-extra-federt-zurueck"></a>

- **Aktuell:** federt zurück
<!-- vorschlag -->
- **Hinweise:** Notiz im Code (englisch):  TODO(valentin): drafts, the words in the dark strip under each frame, one line each (24 signs fit). They follow the words of the step: "in 3 gleich schwere Stücke teilen … eng aufrollen", "Wenn zum Rand nur noch 1,5–2 cm fehlen", "Mit geölten Fingern Dellen in den Teig drücken", "In 2 Streifen teilen, auf Backpapier heben" (src/lib/stepDrawings.ts checks them). "bis zum boden" and "federt zurück" stood inside the drawing before. 
- **Deine Fassung:**

**`BR-06.extra.22-25-min-unterste-schiene`** · Entwurf: Im Code als Entwurf oder offen markiert. · sichtbar · bei „Arbeitsplan“ · `src/content/recipes/br-06-focaccia.md:31` <a id="t-br-06-extra-22-25-min-unterste-schiene"></a>

- **Aktuell:** 22–25 min, unterste schiene
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-06.extra.die-form-im-schnitt-von-der`** · Entwurf: Im Code als Entwurf oder offen markiert. · vorgelesen · bei „Arbeitsplan“ · `src/components/step-graphics/06-backen.astro:134` <a id="t-br-06-extra-die-form-im-schnitt-von-der"></a>

- **Aktuell:** Die Form im Schnitt von der Seite, darin die Focaccia mit ihren Dellen.
<!-- vorschlag -->
- **Hinweise:** Notiz im Code (englisch): TODO(valentin): text alternatives of the drawing, drafts.
- **Deine Fassung:**

## BR-07 Ciabatta

140 Texte: 7 Valentins Text, 119 Entwurf, 14 technisches Label.

Notizen im Code, die für viele Entwürfe dieser Seite gelten (englisch, wörtlich):

- Entwurf aus incoming/rezepte-sauerteig.md, pdf lines: TODO(valentin): prüfen

### Browser-Tab, Suchmaschinen und Link-Vorschau

**`BR-07.browser-tab-und-link-vorschau.titel`** · technisches Label · Browser-Tab und Link-Vorschau · Titel · `src/layouts/BaseLayout.astro` <a id="t-br-07-browser-tab-und-link-vorschau-titel"></a>

- **Aktuell:** Ciabatta · pH4
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-07.subtitle`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Suchmaschinen und Link-Vorschau · Beschreibung · `src/content/recipes/br-07-ciabatta.md:4` <a id="t-br-07-subtitle"></a>

- **Aktuell:** Dünne, splittrige Kruste und eine offene, glänzende Krume. Zum Belegen oder einfach mit Olivenöl.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-07.link-vorschau-bild.code-titel-zeile`** · technisches Label · Link-Vorschau-Bild · Code / Titel / Zeile · `src/pages/og/[slug].astro` <a id="t-br-07-link-vorschau-bild-code-titel-zeile"></a>

- **Aktuell:** BR-07 / Ciabatta / BR-07 · an einem tag · ca. 10 h
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

### Hero

**`BR-07.code`** · technisches Label · Hero · Code · `src/content/recipes/br-07-ciabatta.md:2` <a id="t-br-07-code"></a>

- **Aktuell:** BR-07
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-07.title`** · Valentins Text · Hero · Titel (auch Navigation, Rezeptliste, Schriftfeld) · `src/content/recipes/br-07-ciabatta.md:3` <a id="t-br-07-title"></a>

- **Aktuell:** Ciabatta
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-07.subtitle.2`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Hero · Untertitel · `src/content/recipes/br-07-ciabatta.md:4` <a id="t-br-07-subtitle-2"></a>

- **Aktuell:** Dünne, splittrige Kruste und eine offene, glänzende Krume. Zum Belegen oder einfach mit Olivenöl.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-07.plans.tag.duration`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Hero · Zeile unter dem Untertitel, Plan „An einem Tag“ · `src/content/recipes/br-07-ciabatta.md:34` <a id="t-br-07-plans-tag-duration"></a>

- **Aktuell:** ca. 10 h
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-07.plans.nacht.duration`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Hero · Zeile unter dem Untertitel, Plan „Über Nacht“ · `src/content/recipes/br-07-ciabatta.md:64` <a id="t-br-07-plans-nacht-duration"></a>

- **Aktuell:** ca. 27 h
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-07.hero.foto-fehlt-noch-platzhalter`** · technisches Label · Hero · Foto fehlt noch (Platzhalter) · `src/components/PhotoPlaceholder.astro:4` <a id="t-br-07-hero-foto-fehlt-noch-platzhalter"></a>

- **Aktuell:** foto folgt
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-07.loaf.sizeplaceholder`** · Entwurf: Platzhalter: hier fehlt noch dein Text oder Wert (TODO(valentin)). · Hero · Maßlinie · `src/content/recipes/br-07-ciabatta.md:6` <a id="t-br-07-loaf-sizeplaceholder"></a>

- **Aktuell:** TODO(valentin): maße
<!-- vorschlag -->
- **Vorschlag 1:** maße folgen
- **Hinweise:** Textvorschlag, Grund (Platzhalter): Ein Übergang im Muster von „foto folgt“, bis du die Maße nachreichst. · Steht heute nicht auf der Seite: Solange dein Text oder Wert fehlt, lässt der Build die Stelle weg (kein sichtbares TODO). Was du hier einträgst, kommt an diese Stelle. · Notiz im Code (englisch): TODO(valentin): echte Maße
- **Deine Fassung:**

**`BR-07.hero.masslinie-vorgelesen`** · Entwurf: Platzhalter: hier fehlt noch dein Text oder Wert (TODO(valentin)). · Hero · Maßlinie, vorgelesen · `src/pages/rezepte/[slug].astro:132` <a id="t-br-07-hero-masslinie-vorgelesen"></a>

- **Aktuell:** Ciabatta, TODO(valentin): maße
<!-- vorschlag -->
- **Vorschlag 1:** Ciabatta, Maße folgen
- **Hinweise:** Textvorschlag, Grund (Platzhalter): Ein Übergang im Muster von „foto folgt“, bis du die Maße nachreichst. · Steht heute nicht auf der Seite: Solange dein Text oder Wert fehlt, lässt der Build die Stelle weg (kein sichtbares TODO). Was du hier einträgst, kommt an diese Stelle.
- **Deine Fassung:**

### Mehl-Variante (nur vorgelesen, Tabellenbeschriftung „Zutaten …“)

**`BR-07.variants.01.label`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Mehl-Variante (nur vorgelesen, Tabellenbeschriftung „Zutaten …“) · `src/content/recipes/br-07-ciabatta.md:14` <a id="t-br-07-variants-01-label"></a>

- **Aktuell:** Standard
<!-- vorschlag -->
- **Hinweise:** Notiz im Code (englisch): photos: TODO(valentin): loaf + crumb photo in src/assets/photos, then set published: true Round 8, block 52 and 2026-12-19: header per factor 1 / 1 großes / 2 / 3 / 4 Ciabatta. TODO(valentin): noch nicht final bestätigt. Valentin, 2026-12-19: the pieces follow the amount (0,5× and 0,75×: 1, not divided; 1×: 2; 1,5×: 3; 2×: 4). The dividing step says so per factor (textByFactor, pdfByFactor); "Nicht teilen" / "nicht teilen" at one piece is a draft, TODO(valentin). Its margin note "nur teilen" and the schedule note "teilen" show only where the dough is divided (noteFactors / factors: 1×, 1,5×, 2×; Valentin, 2026-12-20).
- **Deine Fassung:**

### Umschalter plan

**`BR-07.plans.tag.label`** · Valentins Text · Umschalter plan · Option 1 · `src/content/recipes/br-07-ciabatta.md:32` <a id="t-br-07-plans-tag-label"></a>

- **Aktuell:** An einem Tag
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-07.plans.tag.choicenote`** · Valentins Text · Umschalter plan · Notiz bei Hover/Antippen (empfohlen: erste Zeile „meine empfehlung“, PlanToggle.astro) · `src/content/recipes/br-07-ciabatta.md:33` <a id="t-br-07-plans-tag-choicenote"></a>

- **Aktuell:** meine empfehlung / mild und frisch, mit wenig säure
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-07.plans.nacht.label`** · Valentins Text · Umschalter plan · Option 2 · `src/content/recipes/br-07-ciabatta.md:62` <a id="t-br-07-plans-nacht-label"></a>

- **Aktuell:** Über Nacht
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-07.plans.nacht.choicenote`** · Valentins Text · Umschalter plan · Notiz bei Hover/Antippen · `src/content/recipes/br-07-ciabatta.md:63` <a id="t-br-07-plans-nacht-choicenote"></a>

- **Aktuell:** für ein stärkeres sauerteig-aroma
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

### Stückliste

**`BR-07.loaf.yieldlabel`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Stückliste · Kopf rechts (Ertrag) · `src/content/recipes/br-07-ciabatta.md:6` <a id="t-br-07-loaf-yieldlabel"></a>

- **Aktuell:** 2 Ciabatta
<!-- vorschlag -->
- **Hinweise:** Notiz im Code (englisch): TODO(valentin): echte Maße
- **Deine Fassung:**

**`BR-07.loaf.scaledyields`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Stückliste · Kopf bei 0,5× / 0,75× / 1,5× / 2× · `src/content/recipes/br-07-ciabatta.md:6` <a id="t-br-07-loaf-scaledyields"></a>

- **Aktuell:** 1 Ciabatta / 1 großes Ciabatta / 3 Ciabatta / 4 Ciabatta
<!-- vorschlag -->
- **Vorschlag 1:** 1 Ciabatta / 1 große Ciabatta / 3 Ciabatta / 4 Ciabatta
- **Hinweise:** Textvorschlag, Grund (uneinheitlich): Sonst heißt es überall „die Focaccia“ und „die Ciabatta“ (z. B. „krume von der focaccia“), hier „kleines“ und „großes“. · Notiz im Code (englisch): TODO(valentin): echte Maße
- **Deine Fassung:**

**`BR-07.variants.01.ingredients.01`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Stückliste · Pos. 01 (Menge / Zutat) · `src/content/recipes/br-07-ciabatta.md:16` <a id="t-br-07-variants-01-ingredients-01"></a>

- **Aktuell:** 500 g / Weizenmehl T55, mind. 12 % Eiweiß
<!-- vorschlag -->
- **Hinweise:** Bäcker-Prüfung (docs/baecker-pruefung.md), Fund 20 (missverständlich): Die Stückliste sagt „T55, mind. 12 % Eiweiß“, der Finder wirft alle hellen Mehle in eine Tüte. So lassen oder im Finder bei Focaccia und Ciabatta „mind. 12 % eiweiß“. · Notiz im Code (englisch): Entwurf aus incoming/rezepte-sauerteig.md (82 % Hydration, gerechnet; kein Öl), TODO(valentin): prüfen / photos: TODO(valentin): loaf + crumb photo in src/assets/photos, then set published: true Round 8, block 52 and 2026-12-19: header per factor 1 / 1 großes / 2 / 3 / 4 Ciabatta. TODO(valentin): noch nicht final bestätigt. Valentin, 2026-12-19: the pieces follow the amount (0,5× and 0,75×: 1, not divided; 1×: 2; 1,5×: 3; 2×: 4). The dividing step says so per factor (textByFactor, pdfByFactor); "Nicht teilen" / "nicht teilen" at one piece is a draft, TODO(valentin). Its margin note "nur teilen" and the schedule note "teilen" show only where the dough is divided (noteFactors / factors: 1×, 1,5×, 2×; Valentin, 2026-12-20).
- **Deine Fassung:**

**`BR-07.variants.01.ingredients.02`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Stückliste · Pos. 02 (Menge / Zutat) · `src/content/recipes/br-07-ciabatta.md:17` <a id="t-br-07-variants-01-ingredients-02"></a>

- **Aktuell:** 370 g / Wasser
<!-- vorschlag -->
- **Hinweise:** Notiz im Code (englisch): Entwurf aus incoming/rezepte-sauerteig.md (82 % Hydration, gerechnet; kein Öl), TODO(valentin): prüfen / photos: TODO(valentin): loaf + crumb photo in src/assets/photos, then set published: true Round 8, block 52 and 2026-12-19: header per factor 1 / 1 großes / 2 / 3 / 4 Ciabatta. TODO(valentin): noch nicht final bestätigt. Valentin, 2026-12-19: the pieces follow the amount (0,5× and 0,75×: 1, not divided; 1×: 2; 1,5×: 3; 2×: 4). The dividing step says so per factor (textByFactor, pdfByFactor); "Nicht teilen" / "nicht teilen" at one piece is a draft, TODO(valentin). Its margin note "nur teilen" and the schedule note "teilen" show only where the dough is divided (noteFactors / factors: 1×, 1,5×, 2×; Valentin, 2026-12-20).
- **Deine Fassung:**

**`BR-07.variants.01.ingredients.03`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Stückliste · Pos. 03 (Menge / Zutat) · `src/content/recipes/br-07-ciabatta.md:18` <a id="t-br-07-variants-01-ingredients-03"></a>

- **Aktuell:** 30 g / Wasser (mit dem Salz)
<!-- vorschlag -->
- **Hinweise:** Notiz im Code (englisch): Entwurf aus incoming/rezepte-sauerteig.md (82 % Hydration, gerechnet; kein Öl), TODO(valentin): prüfen / photos: TODO(valentin): loaf + crumb photo in src/assets/photos, then set published: true Round 8, block 52 and 2026-12-19: header per factor 1 / 1 großes / 2 / 3 / 4 Ciabatta. TODO(valentin): noch nicht final bestätigt. Valentin, 2026-12-19: the pieces follow the amount (0,5× and 0,75×: 1, not divided; 1×: 2; 1,5×: 3; 2×: 4). The dividing step says so per factor (textByFactor, pdfByFactor); "Nicht teilen" / "nicht teilen" at one piece is a draft, TODO(valentin). Its margin note "nur teilen" and the schedule note "teilen" show only where the dough is divided (noteFactors / factors: 1×, 1,5×, 2×; Valentin, 2026-12-20).
- **Deine Fassung:**

**`BR-07.variants.01.ingredients.04`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Stückliste · Pos. 04 (Menge / Zutat) · `src/content/recipes/br-07-ciabatta.md:19` <a id="t-br-07-variants-01-ingredients-04"></a>

- **Aktuell:** 120 g / Starter
<!-- vorschlag -->
- **Hinweise:** Notiz im Code (englisch): Entwurf aus incoming/rezepte-sauerteig.md (82 % Hydration, gerechnet; kein Öl), TODO(valentin): prüfen / photos: TODO(valentin): loaf + crumb photo in src/assets/photos, then set published: true Round 8, block 52 and 2026-12-19: header per factor 1 / 1 großes / 2 / 3 / 4 Ciabatta. TODO(valentin): noch nicht final bestätigt. Valentin, 2026-12-19: the pieces follow the amount (0,5× and 0,75×: 1, not divided; 1×: 2; 1,5×: 3; 2×: 4). The dividing step says so per factor (textByFactor, pdfByFactor); "Nicht teilen" / "nicht teilen" at one piece is a draft, TODO(valentin). Its margin note "nur teilen" and the schedule note "teilen" show only where the dough is divided (noteFactors / factors: 1×, 1,5×, 2×; Valentin, 2026-12-20).
- **Deine Fassung:**

**`BR-07.variants.01.ingredients.05`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Stückliste · Pos. 05 (Menge / Zutat) · `src/content/recipes/br-07-ciabatta.md:20` <a id="t-br-07-variants-01-ingredients-05"></a>

- **Aktuell:** 10 g / Salz
<!-- vorschlag -->
- **Hinweise:** Notiz im Code (englisch): Entwurf aus incoming/rezepte-sauerteig.md (82 % Hydration, gerechnet; kein Öl), TODO(valentin): prüfen / photos: TODO(valentin): loaf + crumb photo in src/assets/photos, then set published: true Round 8, block 52 and 2026-12-19: header per factor 1 / 1 großes / 2 / 3 / 4 Ciabatta. TODO(valentin): noch nicht final bestätigt. Valentin, 2026-12-19: the pieces follow the amount (0,5× and 0,75×: 1, not divided; 1×: 2; 1,5×: 3; 2×: 4). The dividing step says so per factor (textByFactor, pdfByFactor); "Nicht teilen" / "nicht teilen" at one piece is a draft, TODO(valentin). Its margin note "nur teilen" and the schedule note "teilen" show only where the dough is divided (noteFactors / factors: 1×, 1,5×, 2×; Valentin, 2026-12-20).
- **Deine Fassung:**

**`BR-07.loaf.basket`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Stückliste · Fußzeile (Gärkorb/Form) · `src/content/recipes/br-07-ciabatta.md:6` <a id="t-br-07-loaf-basket"></a>

- **Aktuell:** blech mit backpapier
<!-- vorschlag -->
- **Hinweise:** Notiz im Code (englisch): TODO(valentin): echte Maße
- **Deine Fassung:**

### Schriftfeld

**`BR-07.plans.tag.label.2`** · Valentins Text · Schriftfeld · plan, nur Desktop („An einem Tag“) · `src/content/recipes/br-07-ciabatta.md:32` <a id="t-br-07-plans-tag-label-2"></a>

- **Aktuell:** An einem Tag
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-07.plans.tag.duration.2`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Schriftfeld · dauer, nur Desktop („An einem Tag“) · `src/content/recipes/br-07-ciabatta.md:34` <a id="t-br-07-plans-tag-duration-2"></a>

- **Aktuell:** ca. 10 h
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-07.plans.nacht.label.2`** · Valentins Text · Schriftfeld · plan, nur Desktop („Über Nacht“) · `src/content/recipes/br-07-ciabatta.md:62` <a id="t-br-07-plans-nacht-label-2"></a>

- **Aktuell:** Über Nacht
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-07.plans.nacht.duration.2`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Schriftfeld · dauer, nur Desktop („Über Nacht“) · `src/content/recipes/br-07-ciabatta.md:64` <a id="t-br-07-plans-nacht-duration-2"></a>

- **Aktuell:** ca. 27 h
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-07.schriftfeld.stand-datum-der-letzten-aenderung`** · technisches Label · Schriftfeld · stand (Datum der letzten Änderung, automatisch aus Git) · `src/lib/recipeStand.ts:26` <a id="t-br-07-schriftfeld-stand-datum-der-letzten-aenderung"></a>

- **Aktuell:** 12/2026
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

### Krume

**`BR-07.krume.foto-fehlt-noch-platzhalter`** · technisches Label · Krume · Foto fehlt noch (Platzhalter) · `src/components/PhotoPlaceholder.astro:4` <a id="t-br-07-krume-foto-fehlt-noch-platzhalter"></a>

- **Aktuell:** foto folgt
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-07.krume.bildunterschrift-rechts`** · technisches Label · Krume · Bildunterschrift rechts · `src/pages/rezepte/[slug].astro` <a id="t-br-07-krume-bildunterschrift-rechts"></a>

- **Aktuell:** krume von der ciabatta
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

### Arbeitsplan „An einem Tag“

**`BR-07.plans.tag.steps.01.phase`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · Phase ab 010 · `src/content/recipes/br-07-ciabatta.md:36` <a id="t-br-07-plans-tag-steps-01-phase"></a>

- **Aktuell:** Morgens
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-07.plans.tag.steps.01.text`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · 010 · Arbeitsgang · `src/content/recipes/br-07-ciabatta.md:36` <a id="t-br-07-plans-tag-steps-01-text"></a>

- **Aktuell:** Starter füttern, etwas mehr ansetzen als das Rezept braucht (so bleibt genug für einen frischen Starter übrig), warten bis er verdoppelt ist.
<!-- vorschlag -->
- **Vorschlag 1:** Starter füttern, etwas mehr ansetzen als das Rezept braucht (so bleibt genug für einen frischen Starter übrig), warten, bis er verdoppelt ist. War er länger im Kühlschrank, füttere ich ihn am Vorabend schon einmal.
- **Vorschlag 2:** Starter füttern, bei mir je ‹deine Menge› g Starter, Mehl und Wasser. Das ist etwas mehr, als das Rezept braucht, so bleibt genug für einen frischen Starter übrig. Warten, bis er verdoppelt ist. War er länger im Kühlschrank, füttere ich ihn am Vorabend schon einmal.
- **Hinweise:** Bäcker-Prüfung (docs/baecker-pruefung.md), Fund 2 (missverständlich): Im Plan „An einem Tag“ fehlt die Fütterung am Vorabend; ein Starter direkt aus dem Kühlschrank verdoppelt in 3–6 h oft nicht. · Bäcker-Prüfung (docs/baecker-pruefung.md), Lücke 4 (fehlt): Unklar, wie viel Starter man ansetzt (das Rezept braucht 120 g). Vorschlag: ein Halbsatz wie „je 50 g“ bei „etwas mehr ansetzen“. · Textvorschlag, Grund (Grammatik): Vor „bis“ fehlt ein Komma („warten, bis er verdoppelt ist“).
- **Deine Fassung:**

**`BR-07.plans.tag.steps.01.duration`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · 010 · Dauer · `src/content/recipes/br-07-ciabatta.md:36` <a id="t-br-07-plans-tag-steps-01-duration"></a>

- **Aktuell:** 3–6 h
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-07.plans.tag.steps.02.text`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · 020 · Arbeitsgang · `src/content/recipes/br-07-ciabatta.md:37` <a id="t-br-07-plans-tag-steps-02-text"></a>

- **Aktuell:** Mehl mit 370 g Wasser mischen und ruhen lassen (Autolyse). Starter und Salz kommen noch nicht dazu.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-07.plans.tag.steps.02.duration`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · 020 · Dauer · `src/content/recipes/br-07-ciabatta.md:37` <a id="t-br-07-plans-tag-steps-02-duration"></a>

- **Aktuell:** 45 min
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-07.plans.tag.steps.02.note`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · 020 · Randnotiz · `src/content/recipes/br-07-ciabatta.md:37` <a id="t-br-07-plans-tag-steps-02-note"></a>

- **Aktuell:** autolyse lasse ich meistens weg. starter kommt bei mir direkt mit rein.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-07.plans.tag.steps.03.text`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · 030 · Arbeitsgang · `src/content/recipes/br-07-ciabatta.md:38` <a id="t-br-07-plans-tag-steps-03-text"></a>

- **Aktuell:** Starter einarbeiten und 30 min ruhen lassen.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-07.plans.tag.steps.03.duration`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · 030 · Dauer · `src/content/recipes/br-07-ciabatta.md:38` <a id="t-br-07-plans-tag-steps-03-duration"></a>

- **Aktuell:** 30 min
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-07.plans.tag.steps.04.text`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · 040 · Arbeitsgang · `src/content/recipes/br-07-ciabatta.md:39` <a id="t-br-07-plans-tag-steps-04-text"></a>

- **Aktuell:** Salz mit den restlichen 30 g Wasser einarbeiten und 30 min ruhen lassen.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-07.plans.tag.steps.04.duration`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · 040 · Dauer · `src/content/recipes/br-07-ciabatta.md:39` <a id="t-br-07-plans-tag-steps-04-duration"></a>

- **Aktuell:** 30 min
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-07.plans.tag.steps.04.note`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · 040 · Randnotiz · `src/content/recipes/br-07-ciabatta.md:39` <a id="t-br-07-plans-tag-steps-04-note"></a>

- **Aktuell:** das salz gebe ich meistens direkt vor dem ersten falten dazu. das verteilt sich dann schon.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-07.plans.tag.steps.05.phase`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · Phase ab 050 · `src/content/recipes/br-07-ciabatta.md:40` <a id="t-br-07-plans-tag-steps-05-phase"></a>

- **Aktuell:** Mittags
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-07.plans.tag.steps.05.text`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · 050 · Arbeitsgang · `src/content/recipes/br-07-ciabatta.md:40` <a id="t-br-07-plans-tag-steps-05-text"></a>

- **Aktuell:** Stockgare mit 4–5 Runden Dehnen und Falten im Abstand von 30 min, mit nassen Händen. Dann weiter gehen lassen, bis der Teig etwa +70 % Volumen hat.
<!-- vorschlag -->
- **Vorschlag 1:** Stockgare warm (bei mir ‹deine Temperatur› °C) mit 4–5 Runden Dehnen und Falten im Abstand von 30 min, mit nassen Händen. Dann weiter gehen lassen, bis der Teig etwa +70 % Volumen hat.
- **Vorschlag 2:** Stockgare mit 4–5 Runden Dehnen und Falten im Abstand von 30 min, mit nassen Händen. Dann weiter gehen lassen, bis der Teig etwa +70 % Volumen hat. Das Volumen zählt, nicht die Uhr: Ist es kühl, dauert es länger.
- **Hinweise:** Bäcker-Prüfung (docs/baecker-pruefung.md), Fund 21 (missverständlich): +70 % in etwa 4 h passt nicht zu den anderen Rezepten. Vorschlag: „Stockgare warm“ wie beim Baguette oder 5–6 h ab dem Starter.
- **Deine Fassung:**

**`BR-07.plans.tag.steps.05.duration`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · 050 · Dauer · `src/content/recipes/br-07-ciabatta.md:40` <a id="t-br-07-plans-tag-steps-05-duration"></a>

- **Aktuell:** ca. 3 h
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-07.plans.tag.steps.05.note`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · 050 · Randnotiz · `src/content/recipes/br-07-ciabatta.md:40` <a id="t-br-07-plans-tag-steps-05-note"></a>

- **Aktuell:** nasse hände, sonst klebt alles.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-07.plans.tag.steps.05.extranote`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · 050 · zweite Randnotiz · `src/content/recipes/br-07-ciabatta.md:40` <a id="t-br-07-plans-tag-steps-05-extranote"></a>

- **Aktuell:** meistens ist die erste runde nur dehnen, danach mache ich coil folds, je nachdem wie weit der teig schon ist.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-07.plans.tag.steps.06.phase`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · Phase ab 060 · `src/content/recipes/br-07-ciabatta.md:41` <a id="t-br-07-plans-tag-steps-06-phase"></a>

- **Aktuell:** Nachmittags
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-07.plans.tag.steps.06.text`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · 060 · Arbeitsgang · `src/content/recipes/br-07-ciabatta.md:41` <a id="t-br-07-plans-tag-steps-06-text"></a>

- **Aktuell:** Den Teig auf eine stark bemehlte Fläche kippen und nicht entgasen. In 2 Streifen teilen, auf Backpapier heben und leicht in die Länge ziehen. 30–40 min ruhen lassen.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-07.plans.tag.steps.06.textbyfactor`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · 060 · Arbeitsgang bei 2× · `src/content/recipes/br-07-ciabatta.md:41` <a id="t-br-07-plans-tag-steps-06-textbyfactor"></a>

- **Aktuell:** Den Teig auf eine stark bemehlte Fläche kippen und nicht entgasen. In 4 Streifen teilen, auf Backpapier heben und leicht in die Länge ziehen. 30–40 min ruhen lassen.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-07.plans.tag.steps.06.textbyfactor.2`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · 060 · Arbeitsgang bei 0,5× · `src/content/recipes/br-07-ciabatta.md:41` <a id="t-br-07-plans-tag-steps-06-textbyfactor-2"></a>

- **Aktuell:** Den Teig auf eine stark bemehlte Fläche kippen und nicht entgasen. Nicht teilen, auf Backpapier heben und leicht in die Länge ziehen. 30–40 min ruhen lassen.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-07.plans.tag.steps.06.textbyfactor.3`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · 060 · Arbeitsgang bei 0,75× · `src/content/recipes/br-07-ciabatta.md:41` <a id="t-br-07-plans-tag-steps-06-textbyfactor-3"></a>

- **Aktuell:** Den Teig auf eine stark bemehlte Fläche kippen und nicht entgasen. Nicht teilen, auf Backpapier heben und leicht in die Länge ziehen. 30–40 min ruhen lassen.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-07.plans.tag.steps.06.textbyfactor.4`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · 060 · Arbeitsgang bei 1,5× · `src/content/recipes/br-07-ciabatta.md:41` <a id="t-br-07-plans-tag-steps-06-textbyfactor-4"></a>

- **Aktuell:** Den Teig auf eine stark bemehlte Fläche kippen und nicht entgasen. In 3 Streifen teilen, auf Backpapier heben und leicht in die Länge ziehen. 30–40 min ruhen lassen.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-07.plans.tag.steps.06.duration`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · 060 · Dauer · `src/content/recipes/br-07-ciabatta.md:41` <a id="t-br-07-plans-tag-steps-06-duration"></a>

- **Aktuell:** 30–40 min
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-07.plans.tag.steps.06.note`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · 060 · Randnotiz (nur bei 1×, 1,5×, 2×) · `src/content/recipes/br-07-ciabatta.md:41` <a id="t-br-07-plans-tag-steps-06-note"></a>

- **Aktuell:** nicht mehr formen, nur teilen. die luft soll im teig bleiben.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-07.plans.tag.steps.07.text`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · 070 · Arbeitsgang · `src/content/recipes/br-07-ciabatta.md:42` <a id="t-br-07-plans-tag-steps-07-text"></a>

- **Aktuell:** Den Ofen mit Blech und einer Schale Wasser auf 240 °C vorheizen, am besten schon während der Ruhezeit. Die Ciabatta mit dem Backpapier aufs heiße Blech setzen und 10 min mit Dampf backen. Dann die Wasserschale herausnehmen und 10–15 min fertig backen.
<!-- vorschlag -->
- **Hinweise:** Bäcker-Prüfung (docs/baecker-pruefung.md), Fund 22 (Geschmackssache): Backpapier ist meist nur bis etwa 220 °C freigegeben. So lassen, höchstens knapp zuschneiden.
- **Deine Fassung:**

**`BR-07.plans.tag.steps.07.duration`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · 070 · Dauer · `src/content/recipes/br-07-ciabatta.md:42` <a id="t-br-07-plans-tag-steps-07-duration"></a>

- **Aktuell:** 20–25 min
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-07.plans.tag.steps.08.text`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · 080 · Arbeitsgang · `src/content/recipes/br-07-ciabatta.md:43` <a id="t-br-07-plans-tag-steps-08-text"></a>

- **Aktuell:** 30–40 min auskühlen lassen.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-07.plans.tag.steps.08.duration`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „An einem Tag“ · 080 · Dauer · `src/content/recipes/br-07-ciabatta.md:43` <a id="t-br-07-plans-tag-steps-08-duration"></a>

- **Aktuell:** 30–40 min
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

### Arbeitsplan „Über Nacht“

**`BR-07.plans.nacht.steps.01.phase`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · Phase ab 010 · `src/content/recipes/br-07-ciabatta.md:66` <a id="t-br-07-plans-nacht-steps-01-phase"></a>

- **Aktuell:** Vorabend
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-07.plans.nacht.steps.01.text`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 010 · Arbeitsgang · `src/content/recipes/br-07-ciabatta.md:66` <a id="t-br-07-plans-nacht-steps-01-text"></a>

- **Aktuell:** Starter aus dem Kühlschrank nehmen und füttern.
<!-- vorschlag -->
- **Vorschlag 1:** Starter aus dem Kühlschrank nehmen und im Verhältnis ‹dein Verhältnis am Vorabend› füttern.
- **Hinweise:** Bäcker-Prüfung (docs/baecker-pruefung.md), Fund 3 (erledigt): Valentin, 22.12.: Aus dem Kühlschrank direkt füttern, am Backtag morgens ein paar Stunden vorher nochmal. Die Antwort in den Fragen ist daran angeglichen, als Entwurf. Früher (missverständlich): Die Fütterung am Vorabend hat kein Verhältnis, und die Frage „Wie oft backe ich …“ sagt „abends rausstellen, morgens füttern“.
- **Deine Fassung:**

**`BR-07.plans.nacht.steps.01.duration`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 010 · Dauer · `src/content/recipes/br-07-ciabatta.md:66` <a id="t-br-07-plans-nacht-steps-01-duration"></a>

- **Aktuell:** 5 min
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-07.plans.nacht.steps.02.phase`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · Phase ab 020 · `src/content/recipes/br-07-ciabatta.md:67` <a id="t-br-07-plans-nacht-steps-02-phase"></a>

- **Aktuell:** Morgens
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-07.plans.nacht.steps.02.text`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 020 · Arbeitsgang · `src/content/recipes/br-07-ciabatta.md:67` <a id="t-br-07-plans-nacht-steps-02-text"></a>

- **Aktuell:** Starter füttern, etwas mehr ansetzen als das Rezept braucht (so bleibt genug für einen frischen Starter übrig), warten bis er verdoppelt ist.
<!-- vorschlag -->
- **Vorschlag 1:** Starter füttern, etwas mehr ansetzen als das Rezept braucht (so bleibt genug für einen frischen Starter übrig), warten, bis er verdoppelt ist.
- **Vorschlag 2:** Starter füttern, bei mir je ‹deine Menge› g Starter, Mehl und Wasser. Das ist etwas mehr, als das Rezept braucht, so bleibt genug für einen frischen Starter übrig. Warten, bis er verdoppelt ist.
- **Hinweise:** Bäcker-Prüfung (docs/baecker-pruefung.md), Lücke 4 (fehlt): Unklar, wie viel Starter man ansetzt (das Rezept braucht 120 g). Vorschlag: ein Halbsatz wie „je 50 g“ bei „etwas mehr ansetzen“. · Textvorschlag, Grund (Grammatik): Vor „bis“ fehlt ein Komma („warten, bis er verdoppelt ist“).
- **Deine Fassung:**

**`BR-07.plans.nacht.steps.02.duration`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 020 · Dauer · `src/content/recipes/br-07-ciabatta.md:67` <a id="t-br-07-plans-nacht-steps-02-duration"></a>

- **Aktuell:** 3–6 h
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-07.plans.nacht.steps.03.text`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 030 · Arbeitsgang · `src/content/recipes/br-07-ciabatta.md:68` <a id="t-br-07-plans-nacht-steps-03-text"></a>

- **Aktuell:** Mehl mit 370 g Wasser mischen und ruhen lassen (Autolyse). Starter und Salz kommen noch nicht dazu.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-07.plans.nacht.steps.03.duration`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 030 · Dauer · `src/content/recipes/br-07-ciabatta.md:68` <a id="t-br-07-plans-nacht-steps-03-duration"></a>

- **Aktuell:** 45 min
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-07.plans.nacht.steps.03.note`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 030 · Randnotiz · `src/content/recipes/br-07-ciabatta.md:68` <a id="t-br-07-plans-nacht-steps-03-note"></a>

- **Aktuell:** autolyse lasse ich meistens weg. starter kommt bei mir direkt mit rein.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-07.plans.nacht.steps.04.text`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 040 · Arbeitsgang · `src/content/recipes/br-07-ciabatta.md:69` <a id="t-br-07-plans-nacht-steps-04-text"></a>

- **Aktuell:** Starter einarbeiten und 30 min ruhen lassen.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-07.plans.nacht.steps.04.duration`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 040 · Dauer · `src/content/recipes/br-07-ciabatta.md:69` <a id="t-br-07-plans-nacht-steps-04-duration"></a>

- **Aktuell:** 30 min
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-07.plans.nacht.steps.05.text`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 050 · Arbeitsgang · `src/content/recipes/br-07-ciabatta.md:70` <a id="t-br-07-plans-nacht-steps-05-text"></a>

- **Aktuell:** Salz mit den restlichen 30 g Wasser einarbeiten und 30 min ruhen lassen.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-07.plans.nacht.steps.05.duration`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 050 · Dauer · `src/content/recipes/br-07-ciabatta.md:70` <a id="t-br-07-plans-nacht-steps-05-duration"></a>

- **Aktuell:** 30 min
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-07.plans.nacht.steps.05.note`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 050 · Randnotiz · `src/content/recipes/br-07-ciabatta.md:70` <a id="t-br-07-plans-nacht-steps-05-note"></a>

- **Aktuell:** das salz gebe ich meistens direkt vor dem ersten falten dazu. das verteilt sich dann schon.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-07.plans.nacht.steps.06.phase`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · Phase ab 060 · `src/content/recipes/br-07-ciabatta.md:71` <a id="t-br-07-plans-nacht-steps-06-phase"></a>

- **Aktuell:** Mittags
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-07.plans.nacht.steps.06.text`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 060 · Arbeitsgang · `src/content/recipes/br-07-ciabatta.md:71` <a id="t-br-07-plans-nacht-steps-06-text"></a>

- **Aktuell:** 4–5 Runden Dehnen und Falten im Abstand von 30 min, mit nassen Händen. Die Stockgare läuft hier nur bis etwa +40 % Volumen.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-07.plans.nacht.steps.06.duration`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 060 · Dauer · `src/content/recipes/br-07-ciabatta.md:71` <a id="t-br-07-plans-nacht-steps-06-duration"></a>

- **Aktuell:** 2–3 h
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-07.plans.nacht.steps.06.note`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 060 · Randnotiz · `src/content/recipes/br-07-ciabatta.md:71` <a id="t-br-07-plans-nacht-steps-06-note"></a>

- **Aktuell:** nasse hände, sonst klebt alles.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-07.plans.nacht.steps.06.extranote`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 060 · zweite Randnotiz · `src/content/recipes/br-07-ciabatta.md:71` <a id="t-br-07-plans-nacht-steps-06-extranote"></a>

- **Aktuell:** meistens ist die erste runde nur dehnen, danach mache ich coil folds, je nachdem wie weit der teig schon ist.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-07.plans.nacht.steps.07.text`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 070 · Arbeitsgang · `src/content/recipes/br-07-ciabatta.md:72` <a id="t-br-07-plans-nacht-steps-07-text"></a>

- **Aktuell:** Den Teig in eine geölte Dose geben und in den Kühlschrank stellen.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-07.plans.nacht.steps.07.duration`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 070 · Dauer · `src/content/recipes/br-07-ciabatta.md:72` <a id="t-br-07-plans-nacht-steps-07-duration"></a>

- **Aktuell:** 12–16 h
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-07.plans.nacht.steps.08.phase`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · Phase ab 080 · `src/content/recipes/br-07-ciabatta.md:73` <a id="t-br-07-plans-nacht-steps-08-phase"></a>

- **Aktuell:** Tag 2
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-07.plans.nacht.steps.08.text`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 080 · Arbeitsgang · `src/content/recipes/br-07-ciabatta.md:73` <a id="t-br-07-plans-nacht-steps-08-text"></a>

- **Aktuell:** Den Teig 1–2 h bei Raumtemperatur akklimatisieren lassen.
<!-- vorschlag -->
- **Vorschlag 1:** Den Teig 1–2 h bei Zimmertemperatur stehen lassen.
- **Vorschlag 2:** Den Teig aus dem Kühlschrank nehmen und 1–2 h bei Zimmertemperatur stehen lassen, damit er nicht mehr kalt ist.
- **Hinweise:** Textvorschlag, Grund (uneinheitlich): Die Starter-Seite und die Fragen sagen „Zimmertemperatur“, die Rezepte „Raumtemperatur“. Gemeint ist dasselbe. · Textvorschlag, Grund (uneinheitlich): Die Focaccia nennt dieselbe Phase nach dem Kühlschrank „gare“ und „stehen lassen“.
- **Deine Fassung:**

**`BR-07.plans.nacht.steps.08.duration`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 080 · Dauer · `src/content/recipes/br-07-ciabatta.md:73` <a id="t-br-07-plans-nacht-steps-08-duration"></a>

- **Aktuell:** 1–2 h
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-07.plans.nacht.steps.09.text`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 090 · Arbeitsgang · `src/content/recipes/br-07-ciabatta.md:74` <a id="t-br-07-plans-nacht-steps-09-text"></a>

- **Aktuell:** Den Teig auf eine stark bemehlte Fläche kippen und nicht entgasen. In 2 Streifen teilen, auf Backpapier heben und leicht in die Länge ziehen. 30–40 min ruhen lassen.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-07.plans.nacht.steps.09.textbyfactor`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 090 · Arbeitsgang bei 2× · `src/content/recipes/br-07-ciabatta.md:74` <a id="t-br-07-plans-nacht-steps-09-textbyfactor"></a>

- **Aktuell:** Den Teig auf eine stark bemehlte Fläche kippen und nicht entgasen. In 4 Streifen teilen, auf Backpapier heben und leicht in die Länge ziehen. 30–40 min ruhen lassen.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-07.plans.nacht.steps.09.textbyfactor.2`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 090 · Arbeitsgang bei 0,5× · `src/content/recipes/br-07-ciabatta.md:74` <a id="t-br-07-plans-nacht-steps-09-textbyfactor-2"></a>

- **Aktuell:** Den Teig auf eine stark bemehlte Fläche kippen und nicht entgasen. Nicht teilen, auf Backpapier heben und leicht in die Länge ziehen. 30–40 min ruhen lassen.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-07.plans.nacht.steps.09.textbyfactor.3`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 090 · Arbeitsgang bei 0,75× · `src/content/recipes/br-07-ciabatta.md:74` <a id="t-br-07-plans-nacht-steps-09-textbyfactor-3"></a>

- **Aktuell:** Den Teig auf eine stark bemehlte Fläche kippen und nicht entgasen. Nicht teilen, auf Backpapier heben und leicht in die Länge ziehen. 30–40 min ruhen lassen.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-07.plans.nacht.steps.09.textbyfactor.4`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 090 · Arbeitsgang bei 1,5× · `src/content/recipes/br-07-ciabatta.md:74` <a id="t-br-07-plans-nacht-steps-09-textbyfactor-4"></a>

- **Aktuell:** Den Teig auf eine stark bemehlte Fläche kippen und nicht entgasen. In 3 Streifen teilen, auf Backpapier heben und leicht in die Länge ziehen. 30–40 min ruhen lassen.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-07.plans.nacht.steps.09.duration`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 090 · Dauer · `src/content/recipes/br-07-ciabatta.md:74` <a id="t-br-07-plans-nacht-steps-09-duration"></a>

- **Aktuell:** 30–40 min
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-07.plans.nacht.steps.09.note`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 090 · Randnotiz (nur bei 1×, 1,5×, 2×) · `src/content/recipes/br-07-ciabatta.md:74` <a id="t-br-07-plans-nacht-steps-09-note"></a>

- **Aktuell:** nicht mehr formen, nur teilen. die luft soll im teig bleiben.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-07.plans.nacht.steps.10.text`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 100 · Arbeitsgang · `src/content/recipes/br-07-ciabatta.md:75` <a id="t-br-07-plans-nacht-steps-10-text"></a>

- **Aktuell:** Den Ofen mit Blech und einer Schale Wasser auf 240 °C vorheizen, am besten schon während der Ruhezeit. Die Ciabatta mit dem Backpapier aufs heiße Blech setzen und 10 min mit Dampf backen. Dann die Wasserschale herausnehmen und 10–15 min fertig backen.
<!-- vorschlag -->
- **Hinweise:** Bäcker-Prüfung (docs/baecker-pruefung.md), Fund 22 (Geschmackssache): Backpapier ist meist nur bis etwa 220 °C freigegeben. So lassen, höchstens knapp zuschneiden.
- **Deine Fassung:**

**`BR-07.plans.nacht.steps.10.duration`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 100 · Dauer · `src/content/recipes/br-07-ciabatta.md:75` <a id="t-br-07-plans-nacht-steps-10-duration"></a>

- **Aktuell:** 20–25 min
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-07.plans.nacht.steps.11.text`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 110 · Arbeitsgang · `src/content/recipes/br-07-ciabatta.md:76` <a id="t-br-07-plans-nacht-steps-11-text"></a>

- **Aktuell:** 30–40 min auskühlen lassen.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-07.plans.nacht.steps.11.duration`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Arbeitsplan „Über Nacht“ · 110 · Dauer · `src/content/recipes/br-07-ciabatta.md:76` <a id="t-br-07-plans-nacht-steps-11-duration"></a>

- **Aktuell:** 30–40 min
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

### Zeitplan „An einem Tag“

**`BR-07.plans.tag.schedule.start`** · technisches Label · Zeitplan „An einem Tag“ · Tagesnamen unter der Leiste (aus dem Start tag 1 06:30) · `src/content/recipes/br-07-ciabatta.md:45` <a id="t-br-07-plans-tag-schedule-start"></a>

- **Aktuell:** tag 1
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-07.plans.tag.schedule.segments.01`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „An einem Tag“ · Abschnitt 1 (Name / Dauer) · `src/content/recipes/br-07-ciabatta.md:47` <a id="t-br-07-plans-tag-schedule-segments-01"></a>

- **Aktuell:** starter / 3–6 h
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-07.plans.tag.schedule.segments.02`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „An einem Tag“ · Abschnitt 2 (Name / Dauer) · `src/content/recipes/br-07-ciabatta.md:48` <a id="t-br-07-plans-tag-schedule-segments-02"></a>

- **Aktuell:** autolyse / 45 min
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-07.plans.tag.schedule.segments.03`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „An einem Tag“ · Abschnitt 3 (Name / Dauer) · `src/content/recipes/br-07-ciabatta.md:49` <a id="t-br-07-plans-tag-schedule-segments-03"></a>

- **Aktuell:** stockgare / ca. 4 h
<!-- vorschlag -->
- **Hinweise:** Bäcker-Prüfung (docs/baecker-pruefung.md), Fund 21 (missverständlich): +70 % in etwa 4 h passt nicht zu den anderen Rezepten. Vorschlag: „Stockgare warm“ wie beim Baguette oder 5–6 h ab dem Starter.
- **Deine Fassung:**

**`BR-07.plans.tag.schedule.segments.04`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „An einem Tag“ · Abschnitt 4 (Name / Dauer) · `src/content/recipes/br-07-ciabatta.md:50` <a id="t-br-07-plans-tag-schedule-segments-04"></a>

- **Aktuell:** ruhen / 30–40 min
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-07.plans.tag.schedule.segments.05`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „An einem Tag“ · Abschnitt 5 (Name / Dauer) · `src/content/recipes/br-07-ciabatta.md:51` <a id="t-br-07-plans-tag-schedule-segments-05"></a>

- **Aktuell:** ofen / 20–25 min
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-07.plans.tag.schedule.segments.06`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „An einem Tag“ · Abschnitt 6 (Name / Dauer) · `src/content/recipes/br-07-ciabatta.md:52` <a id="t-br-07-plans-tag-schedule-segments-06"></a>

- **Aktuell:** auskühlen / 30–40 min
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-07.plans.tag.schedule.notes.01`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „An einem Tag“ · Handgriff 1 · `src/content/recipes/br-07-ciabatta.md:55` <a id="t-br-07-plans-tag-schedule-notes-01"></a>

- **Aktuell:** starter füttern
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-07.plans.tag.schedule.notes.02`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „An einem Tag“ · Handgriff 2 · `src/content/recipes/br-07-ciabatta.md:56` <a id="t-br-07-plans-tag-schedule-notes-02"></a>

- **Aktuell:** mehl + wasser mischen
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-07.plans.tag.schedule.notes.03`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „An einem Tag“ · Handgriff 3 · `src/content/recipes/br-07-ciabatta.md:57` <a id="t-br-07-plans-tag-schedule-notes-03"></a>

- **Aktuell:** starter + salz rein
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-07.plans.tag.schedule.notes.04`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „An einem Tag“ · Handgriff 4 · `src/content/recipes/br-07-ciabatta.md:58` <a id="t-br-07-plans-tag-schedule-notes-04"></a>

- **Aktuell:** falten, nasse hände
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-07.plans.tag.schedule.notes.05`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „An einem Tag“ · Handgriff 5 (nur bei 1×, 1,5×, 2×) · `src/content/recipes/br-07-ciabatta.md:59` <a id="t-br-07-plans-tag-schedule-notes-05"></a>

- **Aktuell:** teilen
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-07.plans.tag.schedule.notes.06`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „An einem Tag“ · Handgriff 6 · `src/content/recipes/br-07-ciabatta.md:60` <a id="t-br-07-plans-tag-schedule-notes-06"></a>

- **Aktuell:** ab in den ofen
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

### Zeitplan „Über Nacht“

**`BR-07.plans.nacht.schedule.start`** · technisches Label · Zeitplan „Über Nacht“ · Tagesnamen unter der Leiste (aus dem Start vorabend 18:00) · `src/content/recipes/br-07-ciabatta.md:78` <a id="t-br-07-plans-nacht-schedule-start"></a>

- **Aktuell:** vorabend / tag 1 / tag 2
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-07.plans.nacht.schedule.segments.01`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „Über Nacht“ · Abschnitt 1 (Name / Dauer) · `src/content/recipes/br-07-ciabatta.md:81` <a id="t-br-07-plans-nacht-schedule-segments-01"></a>

- **Aktuell:** starter / über nacht
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-07.plans.nacht.schedule.segments.02`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „Über Nacht“ · Abschnitt 2 (Name / Dauer) · `src/content/recipes/br-07-ciabatta.md:82` <a id="t-br-07-plans-nacht-schedule-segments-02"></a>

- **Aktuell:** starter / 3–6 h
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-07.plans.nacht.schedule.segments.03`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „Über Nacht“ · Abschnitt 3 (Name / Dauer) · `src/content/recipes/br-07-ciabatta.md:83` <a id="t-br-07-plans-nacht-schedule-segments-03"></a>

- **Aktuell:** autolyse / 45 min
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-07.plans.nacht.schedule.segments.04`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „Über Nacht“ · Abschnitt 4 (Name / Dauer) · `src/content/recipes/br-07-ciabatta.md:84` <a id="t-br-07-plans-nacht-schedule-segments-04"></a>

- **Aktuell:** stockgare / 3–4 h
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-07.plans.nacht.schedule.segments.05`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „Über Nacht“ · Abschnitt 5 (Name / Dauer) · `src/content/recipes/br-07-ciabatta.md:85` <a id="t-br-07-plans-nacht-schedule-segments-05"></a>

- **Aktuell:** kühlschrank / 12–16 h
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-07.plans.nacht.schedule.segments.06`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „Über Nacht“ · Abschnitt 6 (Name / Dauer) · `src/content/recipes/br-07-ciabatta.md:86` <a id="t-br-07-plans-nacht-schedule-segments-06"></a>

- **Aktuell:** akklimatisieren / 1–2 h
<!-- vorschlag -->
- **Vorschlag 1:** gare / 1–2 h
- **Vorschlag 2:** stehen lassen / 1–2 h
- **Hinweise:** Textvorschlag, Grund (uneinheitlich): Die Focaccia nennt dieselbe Phase nach dem Kühlschrank „gare“ und „stehen lassen“.
- **Deine Fassung:**

**`BR-07.plans.nacht.schedule.segments.07`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „Über Nacht“ · Abschnitt 7 (Name / Dauer) · `src/content/recipes/br-07-ciabatta.md:87` <a id="t-br-07-plans-nacht-schedule-segments-07"></a>

- **Aktuell:** ruhen / 30–40 min
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-07.plans.nacht.schedule.segments.08`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „Über Nacht“ · Abschnitt 8 (Name / Dauer) · `src/content/recipes/br-07-ciabatta.md:88` <a id="t-br-07-plans-nacht-schedule-segments-08"></a>

- **Aktuell:** ofen / 20–25 min
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-07.plans.nacht.schedule.segments.09`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „Über Nacht“ · Abschnitt 9 (Name / Dauer) · `src/content/recipes/br-07-ciabatta.md:89` <a id="t-br-07-plans-nacht-schedule-segments-09"></a>

- **Aktuell:** auskühlen / 30–40 min
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-07.plans.nacht.schedule.notes.01`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „Über Nacht“ · Handgriff 1 · `src/content/recipes/br-07-ciabatta.md:92` <a id="t-br-07-plans-nacht-schedule-notes-01"></a>

- **Aktuell:** starter raus, füttern
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-07.plans.nacht.schedule.notes.02`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „Über Nacht“ · Handgriff 2 · `src/content/recipes/br-07-ciabatta.md:93` <a id="t-br-07-plans-nacht-schedule-notes-02"></a>

- **Aktuell:** nochmal füttern
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-07.plans.nacht.schedule.notes.03`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „Über Nacht“ · Handgriff 3 · `src/content/recipes/br-07-ciabatta.md:94` <a id="t-br-07-plans-nacht-schedule-notes-03"></a>

- **Aktuell:** mehl + wasser mischen
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-07.plans.nacht.schedule.notes.04`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „Über Nacht“ · Handgriff 4 · `src/content/recipes/br-07-ciabatta.md:95` <a id="t-br-07-plans-nacht-schedule-notes-04"></a>

- **Aktuell:** starter + salz rein
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-07.plans.nacht.schedule.notes.05`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „Über Nacht“ · Handgriff 5 · `src/content/recipes/br-07-ciabatta.md:96` <a id="t-br-07-plans-nacht-schedule-notes-05"></a>

- **Aktuell:** falten, nasse hände
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-07.plans.nacht.schedule.notes.06`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „Über Nacht“ · Handgriff 6 · `src/content/recipes/br-07-ciabatta.md:97` <a id="t-br-07-plans-nacht-schedule-notes-06"></a>

- **Aktuell:** in die dose, kühlschrank
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-07.plans.nacht.schedule.notes.07`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „Über Nacht“ · Handgriff 7 (nur bei 1×, 1,5×, 2×) · `src/content/recipes/br-07-ciabatta.md:98` <a id="t-br-07-plans-nacht-schedule-notes-07"></a>

- **Aktuell:** teilen
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-07.plans.nacht.schedule.notes.08`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · Zeitplan „Über Nacht“ · Handgriff 8 · `src/content/recipes/br-07-ciabatta.md:99` <a id="t-br-07-plans-nacht-schedule-notes-08"></a>

- **Aktuell:** ab in den ofen
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

### PDF-Bereich

**`BR-07.pdf-bereich.vorschaubild-vorgelesen`** · technisches Label · PDF-Bereich · Vorschaubild, vorgelesen · `src/pages/rezepte/[slug].astro:362` <a id="t-br-07-pdf-bereich-vorschaubild-vorgelesen"></a>

- **Aktuell:** Vorschau: erste Seite des Rezept-PDFs Ciabatta
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

### Knopf zur FAQ der Startseite (Seitenleiste, mobil nach dem Arbeitsplan)

**`BR-07.knopf-zur-faq-der-startseite`** · technisches Label · Knopf zur FAQ der Startseite (Seitenleiste, mobil nach dem Arbeitsplan) · `src/components/LessonsLink.astro` <a id="t-br-07-knopf-zur-faq-der-startseite"></a>

- **Aktuell:** ? / Noch Fragen? →
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

### Weitere Texte aus dem Build (Zeichnungen, vorgelesene Texte)

**`BR-07.extra.bis-70-volumen`** · Entwurf: Im Code als Entwurf oder offen markiert. · sichtbar · bei „Arbeitsplan“ · `src/content/recipes/br-01-weizenbrot.md:71` <a id="t-br-07-extra-bis-70-volumen"></a>

- **Aktuell:** bis +70 % volumen
<!-- vorschlag -->
- **Hinweise:** Bäcker-Prüfung (docs/baecker-pruefung.md), Fund 21 (missverständlich): +70 % in etwa 4 h passt nicht zu den anderen Rezepten. Vorschlag: „Stockgare warm“ wie beim Baguette oder 5–6 h ab dem Starter. · Notiz im Code (englisch): 2026-12-20 (order point 3): the fold sentence is a margin note now (Valentin's words). TODO(valentin): draft, the Vernähen sentence ("Dann den Teig im Wechsel von links und von rechts über die Naht ziehen.", Valentin 2026-12-20, also at the round basket) and its pdf word in the shaping step. / Grundablauf Laib from incoming/rezepte-sauerteig.md; preheat stays 50 min (round 4 rule), pdf lines: TODO(valentin): prüfen
- **Deine Fassung:**

**`BR-07.extra.teigkarte`** · Entwurf: Im Code als Entwurf oder offen markiert. · Wort in der Zeichnung · bei „Arbeitsplan“ · `src/components/StepDrawings.astro:543` <a id="t-br-07-extra-teigkarte"></a>

- **Aktuell:** teigkarte
<!-- vorschlag -->
- **Hinweise:** Notiz im Code (englisch): TODO(valentin): drafts, Einbau 24: the words inside the drawings. \*/
- **Deine Fassung:**

**`BR-07.extra.in-2-streifen`** · Entwurf: Im Code als Entwurf oder offen markiert. · sichtbar · bei „Arbeitsplan“ · `src/content/recipes/br-07-ciabatta.md:41` <a id="t-br-07-extra-in-2-streifen"></a>

- **Aktuell:** in 2 streifen
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-07.extra.in-4-streifen`** · Entwurf: Im Code als Entwurf oder offen markiert. · sichtbar · bei „Arbeitsplan“ · `src/content/recipes/br-07-ciabatta.md:41` <a id="t-br-07-extra-in-4-streifen"></a>

- **Aktuell:** in 4 streifen
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-07.extra.nicht-teilen`** · Entwurf: Im Code als Entwurf oder offen markiert. · sichtbar · bei „Arbeitsplan“ · `src/components/StepDrawings.astro:567` <a id="t-br-07-extra-nicht-teilen"></a>

- **Aktuell:** nicht teilen
<!-- vorschlag -->
- **Hinweise:** Notiz im Code (englisch):  TODO(valentin): drafts, the words in the dark strip under each frame, one line each (24 signs fit). They follow the words of the step: "in 3 gleich schwere Stücke teilen … eng aufrollen", "Wenn zum Rand nur noch 1,5–2 cm fehlen", "Mit geölten Fingern Dellen in den Teig drücken", "In 2 Streifen teilen, auf Backpapier heben" (src/lib/stepDrawings.ts checks them). "bis zum boden" and "federt zurück" stood inside the drawing before. 
- **Deine Fassung:**

**`BR-07.extra.in-3-streifen`** · Entwurf: Im Code als Entwurf oder offen markiert. · sichtbar · bei „Arbeitsplan“ · `src/content/recipes/br-07-ciabatta.md:41` <a id="t-br-07-extra-in-3-streifen"></a>

- **Aktuell:** in 3 streifen
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-07.extra.abstand`** · Entwurf: Im Code als Entwurf oder offen markiert. · Wort in der Zeichnung · bei „Arbeitsplan“ · `src/components/StepDrawings.astro:544` <a id="t-br-07-extra-abstand"></a>

- **Aktuell:** abstand
<!-- vorschlag -->
- **Hinweise:** Notiz im Code (englisch): TODO(valentin): drafts, Einbau 24: the words inside the drawings. \*/
- **Deine Fassung:**

**`BR-07.extra.auf-backpapier-heben`** · Entwurf: Im Code als Entwurf oder offen markiert. · sichtbar · bei „Arbeitsplan“ · `src/components/StepDrawings.astro:568` <a id="t-br-07-extra-auf-backpapier-heben"></a>

- **Aktuell:** auf backpapier heben
<!-- vorschlag -->
- **Hinweise:** Notiz im Code (englisch):  TODO(valentin): drafts, the words in the dark strip under each frame, one line each (24 signs fit). They follow the words of the step: "in 3 gleich schwere Stücke teilen … eng aufrollen", "Wenn zum Rand nur noch 1,5–2 cm fehlen", "Mit geölten Fingern Dellen in den Teig drücken", "In 2 Streifen teilen, auf Backpapier heben" (src/lib/stepDrawings.ts checks them). "bis zum boden" and "federt zurück" stood inside the drawing before. 
- **Deine Fassung:**

**`BR-07.extra.240-c`** · technisches Label · sichtbar · bei „Arbeitsplan“ · Quelle nicht gefunden <a id="t-br-07-extra-240-c"></a>

- **Aktuell:** 240 °C
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-07.extra.10-min-mit-dampf`** · technisches Label · sichtbar · bei „Arbeitsplan“ · Quelle nicht gefunden <a id="t-br-07-extra-10-min-mit-dampf"></a>

- **Aktuell:** 10 min, mit dampf
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-07.extra.10-15-min-fertig-backen`** · technisches Label · sichtbar · bei „Arbeitsplan“ · Quelle nicht gefunden <a id="t-br-07-extra-10-15-min-fertig-backen"></a>

- **Aktuell:** 10–15 min, fertig backen
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`BR-07.extra.das-blech-im-schnitt-von-der`** · Entwurf: Im Code als Entwurf oder offen markiert. · vorgelesen · bei „Arbeitsplan“ · `src/components/step-graphics/06-backen.astro:135` <a id="t-br-07-extra-das-blech-im-schnitt-von-der"></a>

- **Aktuell:** Das Blech im Schnitt von der Seite, darauf ein Stück Ciabatta. Im ersten Bild steht darunter die Wasserschale, Dampf steigt auf. Im zweiten Bild ist die Schale weg und das Stück ist höher.
<!-- vorschlag -->
- **Hinweise:** Notiz im Code (englisch): TODO(valentin): text alternatives of the drawing, drafts.
- **Deine Fassung:**

**`BR-07.extra.bis-40-volumen`** · Entwurf: Im Code als Entwurf oder offen markiert. · sichtbar · bei „Arbeitsplan“ · `src/content/recipes/br-01-weizenbrot.md:71` <a id="t-br-07-extra-bis-40-volumen"></a>

- **Aktuell:** bis +40 % volumen
<!-- vorschlag -->
- **Hinweise:** Notiz im Code (englisch): 2026-12-20 (order point 3): the fold sentence is a margin note now (Valentin's words). TODO(valentin): draft, the Vernähen sentence ("Dann den Teig im Wechsel von links und von rechts über die Naht ziehen.", Valentin 2026-12-20, also at the round basket) and its pdf word in the shaping step. / Grundablauf Laib from incoming/rezepte-sauerteig.md; preheat stays 50 min (round 4 rule), pdf lines: TODO(valentin): prüfen
- **Deine Fassung:**

## PDF (Rezept zum Mitnehmen)

177 Texte: 1 Valentins Text, 157 Entwurf, 19 technisches Label.

Notizen im Code, die für viele Entwürfe dieser Seite gelten (englisch, wörtlich):

- 2026-12-20 (order point 3): the fold sentence is a margin note now (Valentin's words). TODO(valentin): draft, the Vernähen sentence ("Dann den Teig im Wechsel von links und von rechts über die Naht ziehen.", Valentin 2026-12-20, also at the round basket) and its pdf word in the shaping step.
- Grundablauf Laib from incoming/rezepte-sauerteig.md; preheat stays 50 min (round 4 rule), pdf lines: TODO(valentin): prüfen
- Entwurf aus incoming/rezepte-sauerteig.md (Grundablauf Laib), pdf lines: TODO(valentin): prüfen
- Entwurf aus incoming/rezepte-sauerteig.md (normale Größe), TODO(valentin): prüfen
- photos: TODO(valentin): loaf + crumb photo in src/assets/photos, then set published: true
- 2026-12-20 (order point 3): the fold sentence is a margin note now (Valentin's words); the shaping step uses the sentences of BR-01 to BR-03. TODO(valentin): draft, the Vernähen sentence ("Dann den Teig im Wechsel von links und von rechts über die Naht ziehen.", Valentin 2026-12-20, also at the round basket) and its pdf word at the basket step.
- Round 6, block 35: one light flour entry; round 7, block 41: written "T65/T55/550 S-Fit"; amounts confirmed round 7 (550 S-Fit water)
- 2026-12-20 (order point 3): the salt note is gone from the toast. 2026-12-20 (order point 4): the sugar stays in the mixing step (Valentin), so the kneading note names salt and butter only. TODO(valentin): drafts, the kneading note (salt and butter in 3 portions), the sentence and pdf words "ab dem Ende des Knetens" in the Stockgare, and the relativized Buttertoast note.
- Entwurf aus incoming/rezepte-sauerteig.md, pdf lines: TODO(valentin): prüfen

### Allgemein

**`PDF.allgemein.dateititel`** · technisches Label · Allgemein · Dateititel · `src/pages/pdf/[sheet].astro` <a id="t-pdf-allgemein-dateititel"></a>

- **Aktuell:** ‹Rezeptname› (PDF) · pH4
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`PDF.allgemein.wortmarke-links`** · technisches Label · Allgemein · Wortmarke links · `src/pages/pdf/[sheet].astro:99` <a id="t-pdf-allgemein-wortmarke-links"></a>

- **Aktuell:** pH4
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`PDF.allgemein.stueckliste.ueberschrift`** · technisches Label · Allgemein · Stückliste · Überschrift · `src/pages/pdf/[sheet].astro:126` <a id="t-pdf-allgemein-stueckliste-ueberschrift"></a>

- **Aktuell:** Stückliste
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`PDF.allgemein.notizseite.ueberschrift`** · Valentins Text · Allgemein · Notizseite · Überschrift · `src/pages/pdf/[sheet].astro:159` <a id="t-pdf-allgemein-notizseite-ueberschrift"></a>

- **Aktuell:** So mach ich's:
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`PDF.site.site_notes.closing`** · Entwurf: Aus dem freigegebenen Mockup übernommen, im Code aber noch „bitte bestätigen“. · Allgemein · Schlusssatz (klein geschrieben) · `src/content/site.ts:13` <a id="t-pdf-site-site-notes-closing"></a>

- **Aktuell:** geh nach dem teig, nicht nach der uhr.
<!-- vorschlag -->
- **Vorschlag 1:** geh nach dem teig, nicht nach der uhr. meine zeiten gelten bei ca. ‹deine küchentemperatur› °C.
- **Hinweise:** Bäcker-Prüfung (docs/baecker-pruefung.md), Fund 1 (missverständlich): Bei keiner Zeit steht, bei welcher Küchentemperatur sie gilt. Vorschlag: ein Satz für alle Rezepte, „Meine Zeiten gelten bei etwa ‹x› °C in der Küche“. · Notiz im Code (englisch): TODO(valentin): confirm wording (from mockup) Closing line under the work steps, on the recipe page and (lowercase) on the PDF. \*/
- **Deine Fassung:**

**`PDF.allgemein.tipp.vorsatz`** · technisches Label · Allgemein · Tipp · Vorsatz · `src/pages/pdf/[sheet].astro` <a id="t-pdf-allgemein-tipp-vorsatz"></a>

- **Aktuell:** tipp: ‹Text›
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`PDF.allgemein.unterschrift`** · technisches Label · Allgemein · Unterschrift · `src/pages/pdf/[sheet].astro:199` <a id="t-pdf-allgemein-unterschrift"></a>

- **Aktuell:** – Valentin, ‹MM/JJ›
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

### BR-01 Weizenbrot („Über Nacht“, 1×)

**`PDF.br-01-weizenbrot-ueber-nacht.code-titel`** · technisches Label · BR-01 Weizenbrot („Über Nacht“, 1×) · Code / Titel · `src/content/recipes/br-01-weizenbrot.md:3` <a id="t-pdf-br-01-weizenbrot-ueber-nacht-code-titel"></a>

- **Aktuell:** BR-01 / Weizenbrot
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`PDF.br-01-weizenbrot-ueber-nacht.stueckliste.zeile-01-zutat-menge`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · BR-01 Weizenbrot („Über Nacht“, 1×) · Stückliste · Zeile 01 (Zutat / Menge) · `src/content/recipes/br-01-weizenbrot.md:21` <a id="t-pdf-br-01-weizenbrot-ueber-nacht-stueckliste-zeile-01-zutat-menge"></a>

- **Aktuell:** Weizenmehl T65 / 290 g
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`PDF.br-01-weizenbrot-ueber-nacht.stueckliste.zeile-02-zutat-menge`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · BR-01 Weizenbrot („Über Nacht“, 1×) · Stückliste · Zeile 02 (Zutat / Menge) · `src/content/recipes/br-01-weizenbrot.md:22` <a id="t-pdf-br-01-weizenbrot-ueber-nacht-stueckliste-zeile-02-zutat-menge"></a>

- **Aktuell:** Weizenmehl T55 / 285 g
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`PDF.br-01-weizenbrot-ueber-nacht.stueckliste.zeile-03-zutat-menge`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · BR-01 Weizenbrot („Über Nacht“, 1×) · Stückliste · Zeile 03 (Zutat / Menge) · `src/content/recipes/br-01-weizenbrot.md:23` <a id="t-pdf-br-01-weizenbrot-ueber-nacht-stueckliste-zeile-03-zutat-menge"></a>

- **Aktuell:** Wasser / 365 g
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`PDF.br-01-weizenbrot-ueber-nacht.stueckliste.zeile-04-zutat-menge`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · BR-01 Weizenbrot („Über Nacht“, 1×) · Stückliste · Zeile 04 (Zutat / Menge) · `src/content/recipes/br-01-weizenbrot.md:24` <a id="t-pdf-br-01-weizenbrot-ueber-nacht-stueckliste-zeile-04-zutat-menge"></a>

- **Aktuell:** Starter / 120 g
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`PDF.br-01-weizenbrot-ueber-nacht.stueckliste.zeile-05-zutat-menge`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · BR-01 Weizenbrot („Über Nacht“, 1×) · Stückliste · Zeile 05 (Zutat / Menge) · `src/content/recipes/br-01-weizenbrot.md:25` <a id="t-pdf-br-01-weizenbrot-ueber-nacht-stueckliste-zeile-05-zutat-menge"></a>

- **Aktuell:** Salz / 11 g
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`PDF.br-01-weizenbrot-ueber-nacht.zeile-unter-der-stueckliste`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · BR-01 Weizenbrot („Über Nacht“, 1×) · Zeile unter der Stückliste · `src/content/recipes/br-01-weizenbrot.md:13` <a id="t-pdf-br-01-weizenbrot-ueber-nacht-zeile-unter-der-stueckliste"></a>

- **Aktuell:** Pain de Campagne / 1 laib, gärkorb rund ø 22 cm / über nacht, ca. 24 h
<!-- vorschlag -->
- **Hinweise:** Bäcker-Prüfung (docs/baecker-pruefung.md), Fund 6 (missverständlich): „ca. 24 h“ zählt ab der Fütterung am Morgen, der Zeitplan läuft ab dem Vorabend (gut 36 h). So lassen oder „ab dem Morgen“ ergänzen.
- **Deine Fassung:**

**`PDF.br-01-weizenbrot-ueber-nacht.tageszeit-ab-zeile-1`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · BR-01 Weizenbrot („Über Nacht“, 1×) · Tageszeit ab Zeile 1 · `src/content/recipes/br-01-weizenbrot.md:66` <a id="t-pdf-br-01-weizenbrot-ueber-nacht-tageszeit-ab-zeile-1"></a>

- **Aktuell:** vorabend
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`PDF.br-01-weizenbrot-ueber-nacht.zeile-1-aus-arbeitsgang-010`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · BR-01 Weizenbrot („Über Nacht“, 1×) · Zeile 1 (aus Arbeitsgang 010) · `src/content/recipes/br-01-weizenbrot.md` <a id="t-pdf-br-01-weizenbrot-ueber-nacht-zeile-1-aus-arbeitsgang-010"></a>

- **Aktuell:** 5 minstarter raus, füttern
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`PDF.br-01-weizenbrot-ueber-nacht.tageszeit-ab-zeile-2`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · BR-01 Weizenbrot („Über Nacht“, 1×) · Tageszeit ab Zeile 2 · `src/content/recipes/br-01-weizenbrot.md:67` <a id="t-pdf-br-01-weizenbrot-ueber-nacht-tageszeit-ab-zeile-2"></a>

- **Aktuell:** morgens
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`PDF.br-01-weizenbrot-ueber-nacht.zeile-2-aus-arbeitsgang-020`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · BR-01 Weizenbrot („Über Nacht“, 1×) · Zeile 2 (aus Arbeitsgang 020) · `src/content/recipes/br-01-weizenbrot.md` <a id="t-pdf-br-01-weizenbrot-ueber-nacht-zeile-2-aus-arbeitsgang-020"></a>

- **Aktuell:** 3–6 hstarter füttern, etwas mehr ansetzen, bis verdoppelt
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`PDF.br-01-weizenbrot-ueber-nacht.tageszeit-ab-zeile-3`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · BR-01 Weizenbrot („Über Nacht“, 1×) · Tageszeit ab Zeile 3 · `src/content/recipes/br-01-weizenbrot.md:68` <a id="t-pdf-br-01-weizenbrot-ueber-nacht-tageszeit-ab-zeile-3"></a>

- **Aktuell:** mittags
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`PDF.br-01-weizenbrot-ueber-nacht.zeile-3-aus-arbeitsgang-030`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · BR-01 Weizenbrot („Über Nacht“, 1×) · Zeile 3 (aus Arbeitsgang 030) · `src/content/recipes/br-01-weizenbrot.md:68` <a id="t-pdf-br-01-weizenbrot-ueber-nacht-zeile-3-aus-arbeitsgang-030"></a>

- **Aktuell:** 45 minmehl + wasser mischen (autolyse), noch ohne starter + salz
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`PDF.br-01-weizenbrot-ueber-nacht.zeile-4-aus-arbeitsgang-040`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · BR-01 Weizenbrot („Über Nacht“, 1×) · Zeile 4 (aus Arbeitsgang 040) · `src/content/recipes/br-01-weizenbrot.md:69` <a id="t-pdf-br-01-weizenbrot-ueber-nacht-zeile-4-aus-arbeitsgang-040"></a>

- **Aktuell:** starter einarbeiten, 30 min ruhen
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`PDF.br-01-weizenbrot-ueber-nacht.zeile-5-aus-arbeitsgang-050`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · BR-01 Weizenbrot („Über Nacht“, 1×) · Zeile 5 (aus Arbeitsgang 050) · `src/content/recipes/br-01-weizenbrot.md:70` <a id="t-pdf-br-01-weizenbrot-ueber-nacht-zeile-5-aus-arbeitsgang-050"></a>

- **Aktuell:** salz einarbeiten, 30 min ruhen
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`PDF.br-01-weizenbrot-ueber-nacht.tageszeit-ab-zeile-6`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · BR-01 Weizenbrot („Über Nacht“, 1×) · Tageszeit ab Zeile 6 · `src/content/recipes/br-01-weizenbrot.md:71` <a id="t-pdf-br-01-weizenbrot-ueber-nacht-tageszeit-ab-zeile-6"></a>

- **Aktuell:** nachmittags
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`PDF.br-01-weizenbrot-ueber-nacht.zeile-6-aus-arbeitsgang-060`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · BR-01 Weizenbrot („Über Nacht“, 1×) · Zeile 6 (aus Arbeitsgang 060) · `src/content/recipes/br-01-weizenbrot.md:71` <a id="t-pdf-br-01-weizenbrot-ueber-nacht-zeile-6-aus-arbeitsgang-060"></a>

- **Aktuell:** 4–5 hstockgare, 3–4× falten alle 30 min (dehnen, dann coil folds), bis +50 % (5–6 h ab starter)
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`PDF.br-01-weizenbrot-ueber-nacht.tageszeit-ab-zeile-7`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · BR-01 Weizenbrot („Über Nacht“, 1×) · Tageszeit ab Zeile 7 · `src/content/recipes/br-01-weizenbrot.md:72` <a id="t-pdf-br-01-weizenbrot-ueber-nacht-tageszeit-ab-zeile-7"></a>

- **Aktuell:** abends
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`PDF.br-01-weizenbrot-ueber-nacht.zeile-7-aus-arbeitsgang-070`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · BR-01 Weizenbrot („Über Nacht“, 1×) · Zeile 7 (aus Arbeitsgang 070) · `src/content/recipes/br-01-weizenbrot.md:72` <a id="t-pdf-br-01-weizenbrot-ueber-nacht-zeile-7-aus-arbeitsgang-070"></a>

- **Aktuell:** 40 minvorformen, 20 min ruhen, straff formen, naht oben in den gärkorb, vernähen
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`PDF.br-01-weizenbrot-ueber-nacht.zeile-8-aus-arbeitsgang-080`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · BR-01 Weizenbrot („Über Nacht“, 1×) · Zeile 8 (aus Arbeitsgang 080) · `src/content/recipes/br-01-weizenbrot.md` <a id="t-pdf-br-01-weizenbrot-ueber-nacht-zeile-8-aus-arbeitsgang-080"></a>

- **Aktuell:** 12–14 habgedeckt in den kühlschrank
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`PDF.br-01-weizenbrot-ueber-nacht.tageszeit-ab-zeile-9`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · BR-01 Weizenbrot („Über Nacht“, 1×) · Tageszeit ab Zeile 9 · `src/content/recipes/br-01-weizenbrot.md:74` <a id="t-pdf-br-01-weizenbrot-ueber-nacht-tageszeit-ab-zeile-9"></a>

- **Aktuell:** tag 2
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`PDF.br-01-weizenbrot-ueber-nacht.zeile-9-aus-arbeitsgang-090`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · BR-01 Weizenbrot („Über Nacht“, 1×) · Zeile 9 (aus Arbeitsgang 090) · `src/content/recipes/br-01-weizenbrot.md:74` <a id="t-pdf-br-01-weizenbrot-ueber-nacht-zeile-9-aus-arbeitsgang-090"></a>

- **Aktuell:** topf 50 min auf 250 °C vorheizen / kalt stürzen, bemehlen, 1 cm einschneiden / 20 min mit deckel 250 °C / 20–25 min ohne deckel 220 °C
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`PDF.br-01-weizenbrot-ueber-nacht.zeile-10-aus-arbeitsgang-100`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · BR-01 Weizenbrot („Über Nacht“, 1×) · Zeile 10 (aus Arbeitsgang 100) · `src/content/recipes/br-01-weizenbrot.md:75` <a id="t-pdf-br-01-weizenbrot-ueber-nacht-zeile-10-aus-arbeitsgang-100"></a>

- **Aktuell:** mind. 2 h auf dem gitter auskühlen
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`PDF.br-01-weizenbrot-ueber-nacht.tipp`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · BR-01 Weizenbrot („Über Nacht“, 1×) · Tipp · `src/content/recipes/br-01-weizenbrot.md:72` <a id="t-pdf-br-01-weizenbrot-ueber-nacht-tipp"></a>

- **Aktuell:** tipp: gärkorb großzügig bemehlen
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`PDF.br-01-weizenbrot-ueber-nacht.unterschrift`** · technisches Label · BR-01 Weizenbrot („Über Nacht“, 1×) · Unterschrift · `src/pages/pdf/[sheet].astro:199` <a id="t-pdf-br-01-weizenbrot-ueber-nacht-unterschrift"></a>

- **Aktuell:** – Valentin, 12/26
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

### BR-02 Vollkornbrot („Über Nacht“, 1×)

**`PDF.br-02-vollkornbrot-ueber-nacht.code-titel`** · technisches Label · BR-02 Vollkornbrot („Über Nacht“, 1×) · Code / Titel · `src/content/recipes/br-02-vollkornbrot.md:3` <a id="t-pdf-br-02-vollkornbrot-ueber-nacht-code-titel"></a>

- **Aktuell:** BR-02 / Vollkornbrot
<!-- vorschlag -->
- **Vorschlag 1:** BR-02 / Vollkorn-Mischbrot
- **Hinweise:** –
- **Deine Fassung:**

**`PDF.br-02-vollkornbrot-ueber-nacht.stueckliste.zeile-01-zutat-menge`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · BR-02 Vollkornbrot („Über Nacht“, 1×) · Stückliste · Zeile 01 (Zutat / Menge) · `src/content/recipes/br-02-vollkornbrot.md:60` <a id="t-pdf-br-02-vollkornbrot-ueber-nacht-stueckliste-zeile-01-zutat-menge"></a>

- **Aktuell:** Weizenmehl T65/T55/550 S-Fit / 285 g
<!-- vorschlag -->
- **Hinweise:** Notiz im Code (englisch): Round 6, block 35: one light flour row (was 175 g T65 + 110 g T55); amounts confirmed round 7
- **Deine Fassung:**

**`PDF.br-02-vollkornbrot-ueber-nacht.stueckliste.zeile-02-zutat-menge`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · BR-02 Vollkornbrot („Über Nacht“, 1×) · Stückliste · Zeile 02 (Zutat / Menge) · `src/content/recipes/br-02-vollkornbrot.md:35` <a id="t-pdf-br-02-vollkornbrot-ueber-nacht-stueckliste-zeile-02-zutat-menge"></a>

- **Aktuell:** Weizenvollkornmehl / 290 g
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`PDF.br-02-vollkornbrot-ueber-nacht.stueckliste.zeile-03-zutat-menge`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · BR-02 Vollkornbrot („Über Nacht“, 1×) · Stückliste · Zeile 03 (Zutat / Menge) · `src/content/recipes/br-02-vollkornbrot.md:37` <a id="t-pdf-br-02-vollkornbrot-ueber-nacht-stueckliste-zeile-03-zutat-menge"></a>

- **Aktuell:** Wasser / 395 g
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`PDF.br-02-vollkornbrot-ueber-nacht.stueckliste.zeile-04-zutat-menge`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · BR-02 Vollkornbrot („Über Nacht“, 1×) · Stückliste · Zeile 04 (Zutat / Menge) · `src/content/recipes/br-02-vollkornbrot.md:38` <a id="t-pdf-br-02-vollkornbrot-ueber-nacht-stueckliste-zeile-04-zutat-menge"></a>

- **Aktuell:** Starter / 120 g
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`PDF.br-02-vollkornbrot-ueber-nacht.stueckliste.zeile-05-zutat-menge`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · BR-02 Vollkornbrot („Über Nacht“, 1×) · Stückliste · Zeile 05 (Zutat / Menge) · `src/content/recipes/br-02-vollkornbrot.md:39` <a id="t-pdf-br-02-vollkornbrot-ueber-nacht-stueckliste-zeile-05-zutat-menge"></a>

- **Aktuell:** Salz / 11 g
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`PDF.br-02-vollkornbrot-ueber-nacht.zeile-unter-der-stueckliste`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · BR-02 Vollkornbrot („Über Nacht“, 1×) · Zeile unter der Stückliste · `src/content/recipes/br-02-vollkornbrot.md:53` <a id="t-pdf-br-02-vollkornbrot-ueber-nacht-zeile-unter-der-stueckliste"></a>

- **Aktuell:** Hell mit Weizen / 1 laib, gärkorb rund ø 22 cm / über nacht, ca. 23 h
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`PDF.br-02-vollkornbrot-ueber-nacht.tageszeit-ab-zeile-1`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · BR-02 Vollkornbrot („Über Nacht“, 1×) · Tageszeit ab Zeile 1 · `src/content/recipes/br-02-vollkornbrot.md:90` <a id="t-pdf-br-02-vollkornbrot-ueber-nacht-tageszeit-ab-zeile-1"></a>

- **Aktuell:** vorabend
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`PDF.br-02-vollkornbrot-ueber-nacht.zeile-1-aus-arbeitsgang-010`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · BR-02 Vollkornbrot („Über Nacht“, 1×) · Zeile 1 (aus Arbeitsgang 010) · `src/content/recipes/br-02-vollkornbrot.md` <a id="t-pdf-br-02-vollkornbrot-ueber-nacht-zeile-1-aus-arbeitsgang-010"></a>

- **Aktuell:** 5 minstarter raus, füttern
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`PDF.br-02-vollkornbrot-ueber-nacht.tageszeit-ab-zeile-2`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · BR-02 Vollkornbrot („Über Nacht“, 1×) · Tageszeit ab Zeile 2 · `src/content/recipes/br-02-vollkornbrot.md:91` <a id="t-pdf-br-02-vollkornbrot-ueber-nacht-tageszeit-ab-zeile-2"></a>

- **Aktuell:** morgens
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`PDF.br-02-vollkornbrot-ueber-nacht.zeile-2-aus-arbeitsgang-020`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · BR-02 Vollkornbrot („Über Nacht“, 1×) · Zeile 2 (aus Arbeitsgang 020) · `src/content/recipes/br-02-vollkornbrot.md` <a id="t-pdf-br-02-vollkornbrot-ueber-nacht-zeile-2-aus-arbeitsgang-020"></a>

- **Aktuell:** 3–6 hstarter füttern, etwas mehr ansetzen, bis verdoppelt
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`PDF.br-02-vollkornbrot-ueber-nacht.tageszeit-ab-zeile-3`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · BR-02 Vollkornbrot („Über Nacht“, 1×) · Tageszeit ab Zeile 3 · `src/content/recipes/br-02-vollkornbrot.md:92` <a id="t-pdf-br-02-vollkornbrot-ueber-nacht-tageszeit-ab-zeile-3"></a>

- **Aktuell:** mittags
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`PDF.br-02-vollkornbrot-ueber-nacht.zeile-3-aus-arbeitsgang-030`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · BR-02 Vollkornbrot („Über Nacht“, 1×) · Zeile 3 (aus Arbeitsgang 030) · `src/content/recipes/br-02-vollkornbrot.md:92` <a id="t-pdf-br-02-vollkornbrot-ueber-nacht-zeile-3-aus-arbeitsgang-030"></a>

- **Aktuell:** 45 minmehl + wasser mischen (autolyse), noch ohne starter + salz
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`PDF.br-02-vollkornbrot-ueber-nacht.zeile-4-aus-arbeitsgang-040`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · BR-02 Vollkornbrot („Über Nacht“, 1×) · Zeile 4 (aus Arbeitsgang 040) · `src/content/recipes/br-02-vollkornbrot.md:93` <a id="t-pdf-br-02-vollkornbrot-ueber-nacht-zeile-4-aus-arbeitsgang-040"></a>

- **Aktuell:** starter einarbeiten, 30 min ruhen
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`PDF.br-02-vollkornbrot-ueber-nacht.zeile-5-aus-arbeitsgang-050`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · BR-02 Vollkornbrot („Über Nacht“, 1×) · Zeile 5 (aus Arbeitsgang 050) · `src/content/recipes/br-02-vollkornbrot.md:94` <a id="t-pdf-br-02-vollkornbrot-ueber-nacht-zeile-5-aus-arbeitsgang-050"></a>

- **Aktuell:** salz einarbeiten, 30 min ruhen, teig sehr fest? 10–15 g wasser dazu
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`PDF.br-02-vollkornbrot-ueber-nacht.tageszeit-ab-zeile-6`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · BR-02 Vollkornbrot („Über Nacht“, 1×) · Tageszeit ab Zeile 6 · `src/content/recipes/br-02-vollkornbrot.md:95` <a id="t-pdf-br-02-vollkornbrot-ueber-nacht-tageszeit-ab-zeile-6"></a>

- **Aktuell:** nachmittags
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`PDF.br-02-vollkornbrot-ueber-nacht.zeile-6-aus-arbeitsgang-060`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · BR-02 Vollkornbrot („Über Nacht“, 1×) · Zeile 6 (aus Arbeitsgang 060) · `src/content/recipes/br-02-vollkornbrot.md:95` <a id="t-pdf-br-02-vollkornbrot-ueber-nacht-zeile-6-aus-arbeitsgang-060"></a>

- **Aktuell:** 3–4 hstockgare, 3× sanft falten alle 30 min (dehnen, dann coil folds), bis +30–40 % (4–5 h ab starter)
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`PDF.br-02-vollkornbrot-ueber-nacht.tageszeit-ab-zeile-7`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · BR-02 Vollkornbrot („Über Nacht“, 1×) · Tageszeit ab Zeile 7 · `src/content/recipes/br-02-vollkornbrot.md:96` <a id="t-pdf-br-02-vollkornbrot-ueber-nacht-tageszeit-ab-zeile-7"></a>

- **Aktuell:** abends
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`PDF.br-02-vollkornbrot-ueber-nacht.zeile-7-aus-arbeitsgang-070`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · BR-02 Vollkornbrot („Über Nacht“, 1×) · Zeile 7 (aus Arbeitsgang 070) · `src/content/recipes/br-02-vollkornbrot.md:96` <a id="t-pdf-br-02-vollkornbrot-ueber-nacht-zeile-7-aus-arbeitsgang-070"></a>

- **Aktuell:** 40 minvorformen, 20 min ruhen, straff formen, naht oben in den gärkorb, vernähen
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`PDF.br-02-vollkornbrot-ueber-nacht.zeile-8-aus-arbeitsgang-080`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · BR-02 Vollkornbrot („Über Nacht“, 1×) · Zeile 8 (aus Arbeitsgang 080) · `src/content/recipes/br-02-vollkornbrot.md` <a id="t-pdf-br-02-vollkornbrot-ueber-nacht-zeile-8-aus-arbeitsgang-080"></a>

- **Aktuell:** 12–14 habgedeckt in den kühlschrank
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`PDF.br-02-vollkornbrot-ueber-nacht.tageszeit-ab-zeile-9`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · BR-02 Vollkornbrot („Über Nacht“, 1×) · Tageszeit ab Zeile 9 · `src/content/recipes/br-02-vollkornbrot.md:98` <a id="t-pdf-br-02-vollkornbrot-ueber-nacht-tageszeit-ab-zeile-9"></a>

- **Aktuell:** tag 2
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`PDF.br-02-vollkornbrot-ueber-nacht.zeile-9-aus-arbeitsgang-090`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · BR-02 Vollkornbrot („Über Nacht“, 1×) · Zeile 9 (aus Arbeitsgang 090) · `src/content/recipes/br-02-vollkornbrot.md:98` <a id="t-pdf-br-02-vollkornbrot-ueber-nacht-zeile-9-aus-arbeitsgang-090"></a>

- **Aktuell:** topf 50 min auf 250 °C vorheizen / kalt stürzen, bemehlen, 1 cm einschneiden / 20 min mit deckel 250 °C / 25–30 min ohne deckel 220 °C
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`PDF.br-02-vollkornbrot-ueber-nacht.zeile-10-aus-arbeitsgang-100`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · BR-02 Vollkornbrot („Über Nacht“, 1×) · Zeile 10 (aus Arbeitsgang 100) · `src/content/recipes/br-02-vollkornbrot.md:99` <a id="t-pdf-br-02-vollkornbrot-ueber-nacht-zeile-10-aus-arbeitsgang-100"></a>

- **Aktuell:** mind. 2 h auf dem gitter auskühlen
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`PDF.br-02-vollkornbrot-ueber-nacht.tipp`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · BR-02 Vollkornbrot („Über Nacht“, 1×) · Tipp · `src/content/recipes/br-02-vollkornbrot.md:96` <a id="t-pdf-br-02-vollkornbrot-ueber-nacht-tipp"></a>

- **Aktuell:** tipp: gärkorb großzügig bemehlen
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`PDF.br-02-vollkornbrot-ueber-nacht.unterschrift`** · technisches Label · BR-02 Vollkornbrot („Über Nacht“, 1×) · Unterschrift · `src/pages/pdf/[sheet].astro:199` <a id="t-pdf-br-02-vollkornbrot-ueber-nacht-unterschrift"></a>

- **Aktuell:** – Valentin, 12/26
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

### BR-03 Roggenmischbrot („Über Nacht“, 1×)

**`PDF.br-03-roggenmischbrot-ueber-nacht.code-titel`** · technisches Label · BR-03 Roggenmischbrot („Über Nacht“, 1×) · Code / Titel · `src/content/recipes/br-03-roggenmischbrot.md:3` <a id="t-pdf-br-03-roggenmischbrot-ueber-nacht-code-titel"></a>

- **Aktuell:** BR-03 / Roggenmischbrot
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`PDF.br-03-roggenmischbrot-ueber-nacht.stueckliste.zeile-01-zutat-menge`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · BR-03 Roggenmischbrot („Über Nacht“, 1×) · Stückliste · Zeile 01 (Zutat / Menge) · `src/content/recipes/br-03-roggenmischbrot.md:23` <a id="t-pdf-br-03-roggenmischbrot-ueber-nacht-stueckliste-zeile-01-zutat-menge"></a>

- **Aktuell:** Weizenmehl T65/T55/550 S-Fit / 460 g
<!-- vorschlag -->
- **Hinweise:** Notiz im Code (englisch): Round 6, block 35: T65, T55 and 550 S-Fit count as one light flour; amounts confirmed round 7 (550 S-Fit water)
- **Deine Fassung:**

**`PDF.br-03-roggenmischbrot-ueber-nacht.stueckliste.zeile-02-zutat-menge`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · BR-03 Roggenmischbrot („Über Nacht“, 1×) · Stückliste · Zeile 02 (Zutat / Menge) · `src/content/recipes/br-03-roggenmischbrot.md:24` <a id="t-pdf-br-03-roggenmischbrot-ueber-nacht-stueckliste-zeile-02-zutat-menge"></a>

- **Aktuell:** Roggenvollkornmehl / 115 g
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`PDF.br-03-roggenmischbrot-ueber-nacht.stueckliste.zeile-03-zutat-menge`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · BR-03 Roggenmischbrot („Über Nacht“, 1×) · Stückliste · Zeile 03 (Zutat / Menge) · `src/content/recipes/br-03-roggenmischbrot.md:25` <a id="t-pdf-br-03-roggenmischbrot-ueber-nacht-stueckliste-zeile-03-zutat-menge"></a>

- **Aktuell:** Wasser / 390 g
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`PDF.br-03-roggenmischbrot-ueber-nacht.stueckliste.zeile-04-zutat-menge`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · BR-03 Roggenmischbrot („Über Nacht“, 1×) · Stückliste · Zeile 04 (Zutat / Menge) · `src/content/recipes/br-03-roggenmischbrot.md:26` <a id="t-pdf-br-03-roggenmischbrot-ueber-nacht-stueckliste-zeile-04-zutat-menge"></a>

- **Aktuell:** Starter / 120 g
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`PDF.br-03-roggenmischbrot-ueber-nacht.stueckliste.zeile-05-zutat-menge`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · BR-03 Roggenmischbrot („Über Nacht“, 1×) · Stückliste · Zeile 05 (Zutat / Menge) · `src/content/recipes/br-03-roggenmischbrot.md:27` <a id="t-pdf-br-03-roggenmischbrot-ueber-nacht-stueckliste-zeile-05-zutat-menge"></a>

- **Aktuell:** Salz / 11 g
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`PDF.br-03-roggenmischbrot-ueber-nacht.zeile-unter-der-stueckliste`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · BR-03 Roggenmischbrot („Über Nacht“, 1×) · Zeile unter der Stückliste · `src/content/recipes/br-03-roggenmischbrot.md:3` <a id="t-pdf-br-03-roggenmischbrot-ueber-nacht-zeile-unter-der-stueckliste"></a>

- **Aktuell:** Mischbrot / 1 laib, gärkorb rund ø 22 cm / über nacht, ca. 23 h
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`PDF.br-03-roggenmischbrot-ueber-nacht.tageszeit-ab-zeile-1`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · BR-03 Roggenmischbrot („Über Nacht“, 1×) · Tageszeit ab Zeile 1 · `src/content/recipes/br-03-roggenmischbrot.md:50` <a id="t-pdf-br-03-roggenmischbrot-ueber-nacht-tageszeit-ab-zeile-1"></a>

- **Aktuell:** vorabend
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`PDF.br-03-roggenmischbrot-ueber-nacht.zeile-1-aus-arbeitsgang-010`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · BR-03 Roggenmischbrot („Über Nacht“, 1×) · Zeile 1 (aus Arbeitsgang 010) · `src/content/recipes/br-03-roggenmischbrot.md` <a id="t-pdf-br-03-roggenmischbrot-ueber-nacht-zeile-1-aus-arbeitsgang-010"></a>

- **Aktuell:** 5 minstarter raus, füttern
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`PDF.br-03-roggenmischbrot-ueber-nacht.tageszeit-ab-zeile-2`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · BR-03 Roggenmischbrot („Über Nacht“, 1×) · Tageszeit ab Zeile 2 · `src/content/recipes/br-03-roggenmischbrot.md:51` <a id="t-pdf-br-03-roggenmischbrot-ueber-nacht-tageszeit-ab-zeile-2"></a>

- **Aktuell:** morgens
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`PDF.br-03-roggenmischbrot-ueber-nacht.zeile-2-aus-arbeitsgang-020`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · BR-03 Roggenmischbrot („Über Nacht“, 1×) · Zeile 2 (aus Arbeitsgang 020) · `src/content/recipes/br-03-roggenmischbrot.md` <a id="t-pdf-br-03-roggenmischbrot-ueber-nacht-zeile-2-aus-arbeitsgang-020"></a>

- **Aktuell:** 3–6 hstarter füttern, etwas mehr ansetzen, bis verdoppelt
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`PDF.br-03-roggenmischbrot-ueber-nacht.tageszeit-ab-zeile-3`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · BR-03 Roggenmischbrot („Über Nacht“, 1×) · Tageszeit ab Zeile 3 · `src/content/recipes/br-03-roggenmischbrot.md:52` <a id="t-pdf-br-03-roggenmischbrot-ueber-nacht-tageszeit-ab-zeile-3"></a>

- **Aktuell:** mittags
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`PDF.br-03-roggenmischbrot-ueber-nacht.zeile-3-aus-arbeitsgang-030`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · BR-03 Roggenmischbrot („Über Nacht“, 1×) · Zeile 3 (aus Arbeitsgang 030) · `src/content/recipes/br-03-roggenmischbrot.md:52` <a id="t-pdf-br-03-roggenmischbrot-ueber-nacht-zeile-3-aus-arbeitsgang-030"></a>

- **Aktuell:** 45 minmehl + wasser mischen (autolyse), noch ohne starter + salz
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`PDF.br-03-roggenmischbrot-ueber-nacht.zeile-4-aus-arbeitsgang-040`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · BR-03 Roggenmischbrot („Über Nacht“, 1×) · Zeile 4 (aus Arbeitsgang 040) · `src/content/recipes/br-03-roggenmischbrot.md:53` <a id="t-pdf-br-03-roggenmischbrot-ueber-nacht-zeile-4-aus-arbeitsgang-040"></a>

- **Aktuell:** starter einarbeiten, 30 min ruhen
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`PDF.br-03-roggenmischbrot-ueber-nacht.zeile-5-aus-arbeitsgang-050`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · BR-03 Roggenmischbrot („Über Nacht“, 1×) · Zeile 5 (aus Arbeitsgang 050) · `src/content/recipes/br-03-roggenmischbrot.md:54` <a id="t-pdf-br-03-roggenmischbrot-ueber-nacht-zeile-5-aus-arbeitsgang-050"></a>

- **Aktuell:** salz einarbeiten, 30 min ruhen
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`PDF.br-03-roggenmischbrot-ueber-nacht.tageszeit-ab-zeile-6`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · BR-03 Roggenmischbrot („Über Nacht“, 1×) · Tageszeit ab Zeile 6 · `src/content/recipes/br-03-roggenmischbrot.md:55` <a id="t-pdf-br-03-roggenmischbrot-ueber-nacht-tageszeit-ab-zeile-6"></a>

- **Aktuell:** nachmittags
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`PDF.br-03-roggenmischbrot-ueber-nacht.zeile-6-aus-arbeitsgang-060`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · BR-03 Roggenmischbrot („Über Nacht“, 1×) · Zeile 6 (aus Arbeitsgang 060) · `src/content/recipes/br-03-roggenmischbrot.md:55` <a id="t-pdf-br-03-roggenmischbrot-ueber-nacht-zeile-6-aus-arbeitsgang-060"></a>

- **Aktuell:** 3,5–4 hstockgare, 3–4× sanft falten alle 30 min (dehnen, dann coil folds, 4,5–5 h ab starter)
<!-- vorschlag -->
- **Vorschlag 1:** 3,5–4 h / stockgare, 3–4× sanft falten alle 30 min (dehnen, dann coil folds), bis +‹dein ziel› % (4,5–5 h ab starter)
- **Vorschlag 2:** 3,5–4 h / stockgare, 3–4× sanft falten alle 30 min (dehnen, dann coil folds), 4,5–5 h ab starter
- **Hinweise:** Textvorschlag, Grund (Grammatik): Die Klammer schließt anders als in den anderen PDFs: dort „(dehnen, dann coil folds), bis +… % (… ab starter)“.
- **Deine Fassung:**

**`PDF.br-03-roggenmischbrot-ueber-nacht.tageszeit-ab-zeile-7`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · BR-03 Roggenmischbrot („Über Nacht“, 1×) · Tageszeit ab Zeile 7 · `src/content/recipes/br-03-roggenmischbrot.md:56` <a id="t-pdf-br-03-roggenmischbrot-ueber-nacht-tageszeit-ab-zeile-7"></a>

- **Aktuell:** abends
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`PDF.br-03-roggenmischbrot-ueber-nacht.zeile-7-aus-arbeitsgang-070`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · BR-03 Roggenmischbrot („Über Nacht“, 1×) · Zeile 7 (aus Arbeitsgang 070) · `src/content/recipes/br-03-roggenmischbrot.md:56` <a id="t-pdf-br-03-roggenmischbrot-ueber-nacht-zeile-7-aus-arbeitsgang-070"></a>

- **Aktuell:** 40 minvorformen, 20 min ruhen, straff formen, naht oben in den gärkorb, vernähen
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`PDF.br-03-roggenmischbrot-ueber-nacht.zeile-8-aus-arbeitsgang-080`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · BR-03 Roggenmischbrot („Über Nacht“, 1×) · Zeile 8 (aus Arbeitsgang 080) · `src/content/recipes/br-03-roggenmischbrot.md` <a id="t-pdf-br-03-roggenmischbrot-ueber-nacht-zeile-8-aus-arbeitsgang-080"></a>

- **Aktuell:** 12–14 habgedeckt in den kühlschrank
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`PDF.br-03-roggenmischbrot-ueber-nacht.tageszeit-ab-zeile-9`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · BR-03 Roggenmischbrot („Über Nacht“, 1×) · Tageszeit ab Zeile 9 · `src/content/recipes/br-03-roggenmischbrot.md:58` <a id="t-pdf-br-03-roggenmischbrot-ueber-nacht-tageszeit-ab-zeile-9"></a>

- **Aktuell:** tag 2
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`PDF.br-03-roggenmischbrot-ueber-nacht.zeile-9-aus-arbeitsgang-090`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · BR-03 Roggenmischbrot („Über Nacht“, 1×) · Zeile 9 (aus Arbeitsgang 090) · `src/content/recipes/br-03-roggenmischbrot.md:58` <a id="t-pdf-br-03-roggenmischbrot-ueber-nacht-zeile-9-aus-arbeitsgang-090"></a>

- **Aktuell:** topf 50 min auf 250 °C vorheizen / kalt stürzen, bemehlen, 1 cm einschneiden / 15–20 min mit deckel 250 °C / 25–30 min ohne deckel 220 °C, letzte 10 min ohne topf aufs rost
<!-- vorschlag -->
- **Vorschlag 1:** topf 50 min auf 250 °C vorheizen / kalt stürzen, bemehlen, 1 cm einschneiden / 15–20 min mit deckel 250 °C / 25–30 min ohne deckel 220 °C, davon die letzten 10 min ohne topf auf dem rost
- **Hinweise:** Textvorschlag, Grund (Grammatik): Es heißt „der Rost“, also „auf dem rost“.
- **Deine Fassung:**

**`PDF.br-03-roggenmischbrot-ueber-nacht.zeile-10-aus-arbeitsgang-100`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · BR-03 Roggenmischbrot („Über Nacht“, 1×) · Zeile 10 (aus Arbeitsgang 100) · `src/content/recipes/br-03-roggenmischbrot.md:59` <a id="t-pdf-br-03-roggenmischbrot-ueber-nacht-zeile-10-aus-arbeitsgang-100"></a>

- **Aktuell:** mind. 2 h auf dem gitter auskühlen
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`PDF.br-03-roggenmischbrot-ueber-nacht.tipp`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · BR-03 Roggenmischbrot („Über Nacht“, 1×) · Tipp · `src/content/recipes/br-03-roggenmischbrot.md:56` <a id="t-pdf-br-03-roggenmischbrot-ueber-nacht-tipp"></a>

- **Aktuell:** tipp: gärkorb großzügig bemehlen
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`PDF.br-03-roggenmischbrot-ueber-nacht.unterschrift`** · technisches Label · BR-03 Roggenmischbrot („Über Nacht“, 1×) · Unterschrift · `src/pages/pdf/[sheet].astro:199` <a id="t-pdf-br-03-roggenmischbrot-ueber-nacht-unterschrift"></a>

- **Aktuell:** – Valentin, 12/26
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

### BR-04 Saatenbrot („Über Nacht“, 1×)

**`PDF.br-04-saatenbrot-ueber-nacht.code-titel`** · technisches Label · BR-04 Saatenbrot („Über Nacht“, 1×) · Code / Titel · `src/content/recipes/br-04-saatenbrot.md:3` <a id="t-pdf-br-04-saatenbrot-ueber-nacht-code-titel"></a>

- **Aktuell:** BR-04 / Saatenbrot
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`PDF.br-04-saatenbrot-ueber-nacht.stueckliste.zeile-01-zutat-menge`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · BR-04 Saatenbrot („Über Nacht“, 1×) · Stückliste · Zeile 01 (Zutat / Menge) · `src/content/recipes/br-04-saatenbrot.md:13` <a id="t-pdf-br-04-saatenbrot-ueber-nacht-stueckliste-zeile-01-zutat-menge"></a>

- **Aktuell:** Weizenmehl T65/T55/550 S-Fit / 475 g
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`PDF.br-04-saatenbrot-ueber-nacht.stueckliste.zeile-02-zutat-menge`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · BR-04 Saatenbrot („Über Nacht“, 1×) · Stückliste · Zeile 02 (Zutat / Menge) · `src/content/recipes/br-04-saatenbrot.md:14` <a id="t-pdf-br-04-saatenbrot-ueber-nacht-stueckliste-zeile-02-zutat-menge"></a>

- **Aktuell:** Weizenvollkornmehl / 100 g
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`PDF.br-04-saatenbrot-ueber-nacht.stueckliste.zeile-03-zutat-menge`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · BR-04 Saatenbrot („Über Nacht“, 1×) · Stückliste · Zeile 03 (Zutat / Menge) · `src/content/recipes/br-04-saatenbrot.md:15` <a id="t-pdf-br-04-saatenbrot-ueber-nacht-stueckliste-zeile-03-zutat-menge"></a>

- **Aktuell:** Wasser / 385 g
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`PDF.br-04-saatenbrot-ueber-nacht.stueckliste.zeile-04-zutat-menge`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · BR-04 Saatenbrot („Über Nacht“, 1×) · Stückliste · Zeile 04 (Zutat / Menge) · `src/content/recipes/br-04-saatenbrot.md:16` <a id="t-pdf-br-04-saatenbrot-ueber-nacht-stueckliste-zeile-04-zutat-menge"></a>

- **Aktuell:** Starter / 120 g
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`PDF.br-04-saatenbrot-ueber-nacht.stueckliste.zeile-05-zutat-menge`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · BR-04 Saatenbrot („Über Nacht“, 1×) · Stückliste · Zeile 05 (Zutat / Menge) · `src/content/recipes/br-04-saatenbrot.md:17` <a id="t-pdf-br-04-saatenbrot-ueber-nacht-stueckliste-zeile-05-zutat-menge"></a>

- **Aktuell:** Salz / 11 g
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`PDF.br-04-saatenbrot-ueber-nacht.stueckliste.zeile-06-zutat-menge`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · BR-04 Saatenbrot („Über Nacht“, 1×) · Stückliste · Zeile 06 (Zutat / Menge) · `src/content/recipes/br-04-saatenbrot.md:18` <a id="t-pdf-br-04-saatenbrot-ueber-nacht-stueckliste-zeile-06-zutat-menge"></a>

- **Aktuell:** Leinsamen (Quellstück) / 30 g
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`PDF.br-04-saatenbrot-ueber-nacht.stueckliste.zeile-07-zutat-menge`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · BR-04 Saatenbrot („Über Nacht“, 1×) · Stückliste · Zeile 07 (Zutat / Menge) · `src/content/recipes/br-04-saatenbrot.md:19` <a id="t-pdf-br-04-saatenbrot-ueber-nacht-stueckliste-zeile-07-zutat-menge"></a>

- **Aktuell:** Wasser, kochend (Quellstück) / 60 g
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`PDF.br-04-saatenbrot-ueber-nacht.stueckliste.zeile-08-zutat-menge`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · BR-04 Saatenbrot („Über Nacht“, 1×) · Stückliste · Zeile 08 (Zutat / Menge) · `src/content/recipes/br-04-saatenbrot.md:20` <a id="t-pdf-br-04-saatenbrot-ueber-nacht-stueckliste-zeile-08-zutat-menge"></a>

- **Aktuell:** Hanfsamen / 20 g
<!-- vorschlag -->
- **Vorschlag 1:** Hanfsamen, ‹geschält oder ungeschält› / 20 g
- **Hinweise:** –
- **Deine Fassung:**

**`PDF.br-04-saatenbrot-ueber-nacht.stueckliste.zeile-09-zutat-menge`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · BR-04 Saatenbrot („Über Nacht“, 1×) · Stückliste · Zeile 09 (Zutat / Menge) · `src/content/recipes/br-04-saatenbrot.md:21` <a id="t-pdf-br-04-saatenbrot-ueber-nacht-stueckliste-zeile-09-zutat-menge"></a>

- **Aktuell:** Leinsamen für die Kruste / 1 Handvoll
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`PDF.br-04-saatenbrot-ueber-nacht.zeile-unter-der-stueckliste`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · BR-04 Saatenbrot („Über Nacht“, 1×) · Zeile unter der Stückliste · `src/content/recipes/br-04-saatenbrot.md` <a id="t-pdf-br-04-saatenbrot-ueber-nacht-zeile-unter-der-stueckliste"></a>

- **Aktuell:** 1 laib, gärkorb rund ø 22 cm / über nacht, ca. 25 h
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`PDF.br-04-saatenbrot-ueber-nacht.tageszeit-ab-zeile-1`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · BR-04 Saatenbrot („Über Nacht“, 1×) · Tageszeit ab Zeile 1 · `src/content/recipes/br-04-saatenbrot.md:34` <a id="t-pdf-br-04-saatenbrot-ueber-nacht-tageszeit-ab-zeile-1"></a>

- **Aktuell:** vorabend
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`PDF.br-04-saatenbrot-ueber-nacht.zeile-1-aus-arbeitsgang-010`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · BR-04 Saatenbrot („Über Nacht“, 1×) · Zeile 1 (aus Arbeitsgang 010) · `src/content/recipes/br-04-saatenbrot.md` <a id="t-pdf-br-04-saatenbrot-ueber-nacht-zeile-1-aus-arbeitsgang-010"></a>

- **Aktuell:** 5 minstarter raus, füttern
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`PDF.br-04-saatenbrot-ueber-nacht.zeile-2-aus-arbeitsgang-020`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · BR-04 Saatenbrot („Über Nacht“, 1×) · Zeile 2 (aus Arbeitsgang 020) · `src/content/recipes/br-04-saatenbrot.md:35` <a id="t-pdf-br-04-saatenbrot-ueber-nacht-zeile-2-aus-arbeitsgang-020"></a>

- **Aktuell:** 5 min30 g leinsamen mit 60 g kochendem wasser (quellstück), mind. 2 h, ganz abkühlen
<!-- vorschlag -->
- **Vorschlag 1:** 5 min / 30 g leinsamen mit 60 g kochendem wasser (quellstück), mind. 2 h, abgekühlt über nacht in den kühlschrank
- **Hinweise:** –
- **Deine Fassung:**

**`PDF.br-04-saatenbrot-ueber-nacht.tageszeit-ab-zeile-3`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · BR-04 Saatenbrot („Über Nacht“, 1×) · Tageszeit ab Zeile 3 · `src/content/recipes/br-04-saatenbrot.md:36` <a id="t-pdf-br-04-saatenbrot-ueber-nacht-tageszeit-ab-zeile-3"></a>

- **Aktuell:** morgens
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`PDF.br-04-saatenbrot-ueber-nacht.zeile-3-aus-arbeitsgang-030`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · BR-04 Saatenbrot („Über Nacht“, 1×) · Zeile 3 (aus Arbeitsgang 030) · `src/content/recipes/br-04-saatenbrot.md` <a id="t-pdf-br-04-saatenbrot-ueber-nacht-zeile-3-aus-arbeitsgang-030"></a>

- **Aktuell:** 3–6 hstarter füttern, etwas mehr ansetzen, bis verdoppelt
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`PDF.br-04-saatenbrot-ueber-nacht.tageszeit-ab-zeile-4`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · BR-04 Saatenbrot („Über Nacht“, 1×) · Tageszeit ab Zeile 4 · `src/content/recipes/br-04-saatenbrot.md:37` <a id="t-pdf-br-04-saatenbrot-ueber-nacht-tageszeit-ab-zeile-4"></a>

- **Aktuell:** mittags
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`PDF.br-04-saatenbrot-ueber-nacht.zeile-4-aus-arbeitsgang-040`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · BR-04 Saatenbrot („Über Nacht“, 1×) · Zeile 4 (aus Arbeitsgang 040) · `src/content/recipes/br-04-saatenbrot.md:37` <a id="t-pdf-br-04-saatenbrot-ueber-nacht-zeile-4-aus-arbeitsgang-040"></a>

- **Aktuell:** 45 minmehl + wasser mischen (autolyse), noch ohne starter + salz
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`PDF.br-04-saatenbrot-ueber-nacht.zeile-5-aus-arbeitsgang-050`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · BR-04 Saatenbrot („Über Nacht“, 1×) · Zeile 5 (aus Arbeitsgang 050) · `src/content/recipes/br-04-saatenbrot.md:38` <a id="t-pdf-br-04-saatenbrot-ueber-nacht-zeile-5-aus-arbeitsgang-050"></a>

- **Aktuell:** starter einarbeiten, 30 min ruhen
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`PDF.br-04-saatenbrot-ueber-nacht.zeile-6-aus-arbeitsgang-060`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · BR-04 Saatenbrot („Über Nacht“, 1×) · Zeile 6 (aus Arbeitsgang 060) · `src/content/recipes/br-04-saatenbrot.md:39` <a id="t-pdf-br-04-saatenbrot-ueber-nacht-zeile-6-aus-arbeitsgang-060"></a>

- **Aktuell:** salz, quellstück + 20 g hanfsamen einarbeiten, 30 min ruhen
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`PDF.br-04-saatenbrot-ueber-nacht.tageszeit-ab-zeile-7`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · BR-04 Saatenbrot („Über Nacht“, 1×) · Tageszeit ab Zeile 7 · `src/content/recipes/br-04-saatenbrot.md:40` <a id="t-pdf-br-04-saatenbrot-ueber-nacht-tageszeit-ab-zeile-7"></a>

- **Aktuell:** nachmittags
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`PDF.br-04-saatenbrot-ueber-nacht.zeile-7-aus-arbeitsgang-070`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · BR-04 Saatenbrot („Über Nacht“, 1×) · Zeile 7 (aus Arbeitsgang 070) · `src/content/recipes/br-04-saatenbrot.md:40` <a id="t-pdf-br-04-saatenbrot-ueber-nacht-zeile-7-aus-arbeitsgang-070"></a>

- **Aktuell:** 4–5 hstockgare, 3–4× falten alle 30 min (dehnen, dann coil folds), bis +30–40 % (5–6 h ab starter)
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`PDF.br-04-saatenbrot-ueber-nacht.tageszeit-ab-zeile-8`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · BR-04 Saatenbrot („Über Nacht“, 1×) · Tageszeit ab Zeile 8 · `src/content/recipes/br-04-saatenbrot.md:41` <a id="t-pdf-br-04-saatenbrot-ueber-nacht-tageszeit-ab-zeile-8"></a>

- **Aktuell:** abends
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`PDF.br-04-saatenbrot-ueber-nacht.zeile-8-aus-arbeitsgang-080`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · BR-04 Saatenbrot („Über Nacht“, 1×) · Zeile 8 (aus Arbeitsgang 080) · `src/content/recipes/br-04-saatenbrot.md:41` <a id="t-pdf-br-04-saatenbrot-ueber-nacht-zeile-8-aus-arbeitsgang-080"></a>

- **Aktuell:** 35 minvorformen, 20 min ruhen, straff formen
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`PDF.br-04-saatenbrot-ueber-nacht.zeile-9-aus-arbeitsgang-090`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · BR-04 Saatenbrot („Über Nacht“, 1×) · Zeile 9 (aus Arbeitsgang 090) · `src/content/recipes/br-04-saatenbrot.md` <a id="t-pdf-br-04-saatenbrot-ueber-nacht-zeile-9-aus-arbeitsgang-090"></a>

- **Aktuell:** 5 minoben anfeuchten, in leinsamen, saatenseite unten in gärkorb, vernähen
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`PDF.br-04-saatenbrot-ueber-nacht.zeile-10-aus-arbeitsgang-100`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · BR-04 Saatenbrot („Über Nacht“, 1×) · Zeile 10 (aus Arbeitsgang 100) · `src/content/recipes/br-04-saatenbrot.md` <a id="t-pdf-br-04-saatenbrot-ueber-nacht-zeile-10-aus-arbeitsgang-100"></a>

- **Aktuell:** 12–14 habgedeckt in kühlschrank
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`PDF.br-04-saatenbrot-ueber-nacht.tageszeit-ab-zeile-11`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · BR-04 Saatenbrot („Über Nacht“, 1×) · Tageszeit ab Zeile 11 · `src/content/recipes/br-04-saatenbrot.md:44` <a id="t-pdf-br-04-saatenbrot-ueber-nacht-tageszeit-ab-zeile-11"></a>

- **Aktuell:** tag 2
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`PDF.br-04-saatenbrot-ueber-nacht.zeile-11-aus-arbeitsgang-110`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · BR-04 Saatenbrot („Über Nacht“, 1×) · Zeile 11 (aus Arbeitsgang 110) · `src/content/recipes/br-04-saatenbrot.md:44` <a id="t-pdf-br-04-saatenbrot-ueber-nacht-zeile-11-aus-arbeitsgang-110"></a>

- **Aktuell:** topf 50 min auf 250 °C vorheizen / kalt stürzen, bemehlen, 1 cm einschneiden / 20 min mit deckel 250 °C / 25–30 min ohne deckel 220 °C
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`PDF.br-04-saatenbrot-ueber-nacht.zeile-12-aus-arbeitsgang-120`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · BR-04 Saatenbrot („Über Nacht“, 1×) · Zeile 12 (aus Arbeitsgang 120) · `src/content/recipes/br-04-saatenbrot.md:45` <a id="t-pdf-br-04-saatenbrot-ueber-nacht-zeile-12-aus-arbeitsgang-120"></a>

- **Aktuell:** mind. 2 h auf dem gitter auskühlen
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`PDF.br-04-saatenbrot-ueber-nacht.tipp`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · BR-04 Saatenbrot („Über Nacht“, 1×) · Tipp · `src/content/recipes/br-04-saatenbrot.md:42` <a id="t-pdf-br-04-saatenbrot-ueber-nacht-tipp"></a>

- **Aktuell:** tipp: gärkorb großzügig bemehlen
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`PDF.br-04-saatenbrot-ueber-nacht.unterschrift`** · technisches Label · BR-04 Saatenbrot („Über Nacht“, 1×) · Unterschrift · `src/pages/pdf/[sheet].astro:199` <a id="t-pdf-br-04-saatenbrot-ueber-nacht-unterschrift"></a>

- **Aktuell:** – Valentin, 12/26
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

### BR-05 Sauerteig-Toast („An einem Tag“, 1×)

**`PDF.br-05-sauerteig-toast-an.code-titel`** · technisches Label · BR-05 Sauerteig-Toast („An einem Tag“, 1×) · Code / Titel · `src/content/recipes/br-05-sauerteig-toast.md:3` <a id="t-pdf-br-05-sauerteig-toast-an-code-titel"></a>

- **Aktuell:** BR-05 / Sauerteig-Toast
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`PDF.br-05-sauerteig-toast-an.stueckliste.zeile-01-zutat-menge`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · BR-05 Sauerteig-Toast („An einem Tag“, 1×) · Stückliste · Zeile 01 (Zutat / Menge) · `src/content/recipes/br-05-sauerteig-toast.md:23` <a id="t-pdf-br-05-sauerteig-toast-an-stueckliste-zeile-01-zutat-menge"></a>

- **Aktuell:** Weizenmehl T65/T55/550 S-Fit (Kochstück) / 25 g
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`PDF.br-05-sauerteig-toast-an.stueckliste.zeile-02-zutat-menge`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · BR-05 Sauerteig-Toast („An einem Tag“, 1×) · Stückliste · Zeile 02 (Zutat / Menge) · `src/content/recipes/br-05-sauerteig-toast.md:24` <a id="t-pdf-br-05-sauerteig-toast-an-stueckliste-zeile-02-zutat-menge"></a>

- **Aktuell:** Haferdrink (Kochstück) / 125 g
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`PDF.br-05-sauerteig-toast-an.stueckliste.zeile-03-zutat-menge`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · BR-05 Sauerteig-Toast („An einem Tag“, 1×) · Stückliste · Zeile 03 (Zutat / Menge) · `src/content/recipes/br-05-sauerteig-toast.md:23` <a id="t-pdf-br-05-sauerteig-toast-an-stueckliste-zeile-03-zutat-menge"></a>

- **Aktuell:** Weizenmehl T65/T55/550 S-Fit / 415 g
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`PDF.br-05-sauerteig-toast-an.stueckliste.zeile-04-zutat-menge`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · BR-05 Sauerteig-Toast („An einem Tag“, 1×) · Stückliste · Zeile 04 (Zutat / Menge) · `src/content/recipes/br-05-sauerteig-toast.md:24` <a id="t-pdf-br-05-sauerteig-toast-an-stueckliste-zeile-04-zutat-menge"></a>

- **Aktuell:** Haferdrink / 125 g
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`PDF.br-05-sauerteig-toast-an.stueckliste.zeile-05-zutat-menge`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · BR-05 Sauerteig-Toast („An einem Tag“, 1×) · Stückliste · Zeile 05 (Zutat / Menge) · `src/content/recipes/br-05-sauerteig-toast.md:27` <a id="t-pdf-br-05-sauerteig-toast-an-stueckliste-zeile-05-zutat-menge"></a>

- **Aktuell:** Starter / 120 g
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`PDF.br-05-sauerteig-toast-an.stueckliste.zeile-06-zutat-menge`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · BR-05 Sauerteig-Toast („An einem Tag“, 1×) · Stückliste · Zeile 06 (Zutat / Menge) · `src/content/recipes/br-05-sauerteig-toast.md:28` <a id="t-pdf-br-05-sauerteig-toast-an-stueckliste-zeile-06-zutat-menge"></a>

- **Aktuell:** Zucker / 15 g
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`PDF.br-05-sauerteig-toast-an.stueckliste.zeile-07-zutat-menge`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · BR-05 Sauerteig-Toast („An einem Tag“, 1×) · Stückliste · Zeile 07 (Zutat / Menge) · `src/content/recipes/br-05-sauerteig-toast.md:29` <a id="t-pdf-br-05-sauerteig-toast-an-stueckliste-zeile-07-zutat-menge"></a>

- **Aktuell:** Salz / 9 g
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`PDF.br-05-sauerteig-toast-an.stueckliste.zeile-08-zutat-menge`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · BR-05 Sauerteig-Toast („An einem Tag“, 1×) · Stückliste · Zeile 08 (Zutat / Menge) · `src/content/recipes/br-05-sauerteig-toast.md:30` <a id="t-pdf-br-05-sauerteig-toast-an-stueckliste-zeile-08-zutat-menge"></a>

- **Aktuell:** Butter, weich / 50 g
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`PDF.br-05-sauerteig-toast-an.zeile-unter-der-stueckliste`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · BR-05 Sauerteig-Toast („An einem Tag“, 1×) · Zeile unter der Stückliste · `src/content/recipes/br-05-sauerteig-toast.md:7` <a id="t-pdf-br-05-sauerteig-toast-an-zeile-unter-der-stueckliste"></a>

- **Aktuell:** Buttertoast / 1 Toastbrot, kastenform 21,5 × 12 cm / an einem tag, ca. 12 h
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`PDF.br-05-sauerteig-toast-an.tageszeit-ab-zeile-1`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · BR-05 Sauerteig-Toast („An einem Tag“, 1×) · Tageszeit ab Zeile 1 · `src/content/recipes/br-05-sauerteig-toast.md:80` <a id="t-pdf-br-05-sauerteig-toast-an-tageszeit-ab-zeile-1"></a>

- **Aktuell:** morgens
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`PDF.br-05-sauerteig-toast-an.zeile-1-aus-arbeitsgang-010`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · BR-05 Sauerteig-Toast („An einem Tag“, 1×) · Zeile 1 (aus Arbeitsgang 010) · `src/content/recipes/br-05-sauerteig-toast.md` <a id="t-pdf-br-05-sauerteig-toast-an-zeile-1-aus-arbeitsgang-010"></a>

- **Aktuell:** 3–6 hstarter füttern, etwas mehr ansetzen, bis verdoppelt
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`PDF.br-05-sauerteig-toast-an.zeile-2-aus-arbeitsgang-020`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · BR-05 Sauerteig-Toast („An einem Tag“, 1×) · Zeile 2 (aus Arbeitsgang 020) · `src/content/recipes/br-05-sauerteig-toast.md:81` <a id="t-pdf-br-05-sauerteig-toast-an-zeile-2-aus-arbeitsgang-020"></a>

- **Aktuell:** 1 hkochstück, 25 g mehl + 125 g haferdrink zur dicken paste erhitzen, abkühlen (auch am vorabend)
<!-- vorschlag -->
- **Vorschlag 1:** 1 h / kochstück, 25 g mehl + 125 g haferdrink zur dicken paste erhitzen, abkühlen (auch am vorabend, dann in den kühlschrank)
- **Hinweise:** –
- **Deine Fassung:**

**`PDF.br-05-sauerteig-toast-an.zeile-3-aus-arbeitsgang-030`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · BR-05 Sauerteig-Toast („An einem Tag“, 1×) · Zeile 3 (aus Arbeitsgang 030) · `src/content/recipes/br-05-sauerteig-toast.md:82` <a id="t-pdf-br-05-sauerteig-toast-an-zeile-3-aus-arbeitsgang-030"></a>

- **Aktuell:** kochstück, mehl, haferdrink, starter + zucker mischen, 30 min ruhen
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`PDF.br-05-sauerteig-toast-an.zeile-4-aus-arbeitsgang-040`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · BR-05 Sauerteig-Toast („An einem Tag“, 1×) · Zeile 4 (aus Arbeitsgang 040) · `src/content/recipes/br-05-sauerteig-toast.md:83` <a id="t-pdf-br-05-sauerteig-toast-an-zeile-4-aus-arbeitsgang-040"></a>

- **Aktuell:** salz rein, 10 min kneten (dinkel 6–8 min), butter stückweise rein
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`PDF.br-05-sauerteig-toast-an.tageszeit-ab-zeile-5`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · BR-05 Sauerteig-Toast („An einem Tag“, 1×) · Tageszeit ab Zeile 5 · `src/content/recipes/br-05-sauerteig-toast.md:84` <a id="t-pdf-br-05-sauerteig-toast-an-tageszeit-ab-zeile-5"></a>

- **Aktuell:** mittags
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`PDF.br-05-sauerteig-toast-an.zeile-5-aus-arbeitsgang-050`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · BR-05 Sauerteig-Toast („An einem Tag“, 1×) · Zeile 5 (aus Arbeitsgang 050) · `src/content/recipes/br-05-sauerteig-toast.md:84` <a id="t-pdf-br-05-sauerteig-toast-an-zeile-5-aus-arbeitsgang-050"></a>

- **Aktuell:** stockgare warm bis +50 % (3–4 h ab kneten), nach 30 min einmal dehnen (dinkel 2,5–3,5 h)
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`PDF.br-05-sauerteig-toast-an.tageszeit-ab-zeile-6`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · BR-05 Sauerteig-Toast („An einem Tag“, 1×) · Tageszeit ab Zeile 6 · `src/content/recipes/br-05-sauerteig-toast.md:85` <a id="t-pdf-br-05-sauerteig-toast-an-tageszeit-ab-zeile-6"></a>

- **Aktuell:** nachmittags
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`PDF.br-05-sauerteig-toast-an.zeile-6-aus-arbeitsgang-060`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · BR-05 Sauerteig-Toast („An einem Tag“, 1×) · Zeile 6 (aus Arbeitsgang 060) · `src/content/recipes/br-05-sauerteig-toast.md:85` <a id="t-pdf-br-05-sauerteig-toast-an-zeile-6-aus-arbeitsgang-060"></a>

- **Aktuell:** 30 min3 gleiche stücke, rund formen, 15 min ruhen, flach drücken, eng aufrollen, naht unten in die gefettete form
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`PDF.br-05-sauerteig-toast-an.zeile-7-aus-arbeitsgang-070`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · BR-05 Sauerteig-Toast („An einem Tag“, 1×) · Zeile 7 (aus Arbeitsgang 070) · `src/content/recipes/br-05-sauerteig-toast.md:86` <a id="t-pdf-br-05-sauerteig-toast-an-zeile-7-aus-arbeitsgang-070"></a>

- **Aktuell:** 3–4 hstückgare bis 1,5–2 cm unter den rand, deckel drauf
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`PDF.br-05-sauerteig-toast-an.tageszeit-ab-zeile-8`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · BR-05 Sauerteig-Toast („An einem Tag“, 1×) · Tageszeit ab Zeile 8 · `src/content/recipes/br-05-sauerteig-toast.md:87` <a id="t-pdf-br-05-sauerteig-toast-an-tageszeit-ab-zeile-8"></a>

- **Aktuell:** abends
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`PDF.br-05-sauerteig-toast-an.zeile-8-aus-arbeitsgang-080`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · BR-05 Sauerteig-Toast („An einem Tag“, 1×) · Zeile 8 (aus Arbeitsgang 080) · `src/content/recipes/br-05-sauerteig-toast.md:87` <a id="t-pdf-br-05-sauerteig-toast-an-zeile-8-aus-arbeitsgang-080"></a>

- **Aktuell:** ofen auf 200 °C vorheizen / 35–40 min mit deckel 200 °C
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`PDF.br-05-sauerteig-toast-an.zeile-9-aus-arbeitsgang-090`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · BR-05 Sauerteig-Toast („An einem Tag“, 1×) · Zeile 9 (aus Arbeitsgang 090) · `src/content/recipes/br-05-sauerteig-toast.md:88` <a id="t-pdf-br-05-sauerteig-toast-an-zeile-9-aus-arbeitsgang-090"></a>

- **Aktuell:** sofort stürzen, 2 h auskühlen
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`PDF.br-05-sauerteig-toast-an.tipp`** · Entwurf: Platzhalter: hier fehlt noch dein Text oder Wert (TODO(valentin)). · BR-05 Sauerteig-Toast („An einem Tag“, 1×) · Tipp · `src/content/recipes/br-05-sauerteig-toast.md:71` <a id="t-pdf-br-05-sauerteig-toast-an-tipp"></a>

- **Aktuell:** TODO(valentin): ein kurzer Tipp (bis dahin ohne Tipp)
<!-- vorschlag -->
- **Vorschlag 1:** tipp: salz und butter in je 3 häppchen dazugeben, während alles knetet
- **Vorschlag 2:** tipp: die butter erst einkneten, wenn der teig schon glatt ist
- **Hinweise:** Steht heute nicht auf der Seite: Solange dein Text oder Wert fehlt, lässt der Build die Stelle weg (kein sichtbares TODO). Was du hier einträgst, kommt an diese Stelle.
- **Deine Fassung:**

**`PDF.br-05-sauerteig-toast-an.unterschrift`** · technisches Label · BR-05 Sauerteig-Toast („An einem Tag“, 1×) · Unterschrift · `src/pages/pdf/[sheet].astro:199` <a id="t-pdf-br-05-sauerteig-toast-an-unterschrift"></a>

- **Aktuell:** – Valentin, 12/26
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

### BR-06 Focaccia („An einem Tag“, 1×)

**`PDF.br-06-focaccia-an-einem.code-titel`** · technisches Label · BR-06 Focaccia („An einem Tag“, 1×) · Code / Titel · `src/content/recipes/br-06-focaccia.md:3` <a id="t-pdf-br-06-focaccia-an-einem-code-titel"></a>

- **Aktuell:** BR-06 / Focaccia
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`PDF.br-06-focaccia-an-einem.stueckliste.zeile-01-zutat-menge`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · BR-06 Focaccia („An einem Tag“, 1×) · Stückliste · Zeile 01 (Zutat / Menge) · `src/content/recipes/br-06-focaccia.md:12` <a id="t-pdf-br-06-focaccia-an-einem-stueckliste-zeile-01-zutat-menge"></a>

- **Aktuell:** Weizenmehl T55, mind. 12 % Eiweiß / 500 g
<!-- vorschlag -->
- **Hinweise:** Bäcker-Prüfung (docs/baecker-pruefung.md), Fund 20 (missverständlich): Die Stückliste sagt „T55, mind. 12 % Eiweiß“, der Finder wirft alle hellen Mehle in eine Tüte. So lassen oder im Finder bei Focaccia und Ciabatta „mind. 12 % eiweiß“. · Notiz im Code (englisch): Entwurf aus incoming/rezepte-sauerteig.md (80 % Hydration), TODO(valentin): prüfen
- **Deine Fassung:**

**`PDF.br-06-focaccia-an-einem.stueckliste.zeile-02-zutat-menge`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · BR-06 Focaccia („An einem Tag“, 1×) · Stückliste · Zeile 02 (Zutat / Menge) · `src/content/recipes/br-06-focaccia.md:4` <a id="t-pdf-br-06-focaccia-an-einem-stueckliste-zeile-02-zutat-menge"></a>

- **Aktuell:** Wasser / 390 g
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`PDF.br-06-focaccia-an-einem.stueckliste.zeile-03-zutat-menge`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · BR-06 Focaccia („An einem Tag“, 1×) · Stückliste · Zeile 03 (Zutat / Menge) · `src/content/recipes/br-06-focaccia.md:14` <a id="t-pdf-br-06-focaccia-an-einem-stueckliste-zeile-03-zutat-menge"></a>

- **Aktuell:** Starter / 120 g
<!-- vorschlag -->
- **Hinweise:** Notiz im Code (englisch): Entwurf aus incoming/rezepte-sauerteig.md (80 % Hydration), TODO(valentin): prüfen
- **Deine Fassung:**

**`PDF.br-06-focaccia-an-einem.stueckliste.zeile-04-zutat-menge`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · BR-06 Focaccia („An einem Tag“, 1×) · Stückliste · Zeile 04 (Zutat / Menge) · `src/content/recipes/br-06-focaccia.md:15` <a id="t-pdf-br-06-focaccia-an-einem-stueckliste-zeile-04-zutat-menge"></a>

- **Aktuell:** Olivenöl (im Teig) / 15 ml
<!-- vorschlag -->
- **Hinweise:** Notiz im Code (englisch): Entwurf aus incoming/rezepte-sauerteig.md (80 % Hydration), TODO(valentin): prüfen
- **Deine Fassung:**

**`PDF.br-06-focaccia-an-einem.stueckliste.zeile-05-zutat-menge`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · BR-06 Focaccia („An einem Tag“, 1×) · Stückliste · Zeile 05 (Zutat / Menge) · `src/content/recipes/br-06-focaccia.md:4` <a id="t-pdf-br-06-focaccia-an-einem-stueckliste-zeile-05-zutat-menge"></a>

- **Aktuell:** Salz / 10 g
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`PDF.br-06-focaccia-an-einem.zeile-unter-der-stueckliste`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · BR-06 Focaccia („An einem Tag“, 1×) · Zeile unter der Stückliste · `src/content/recipes/br-06-focaccia.md:6` <a id="t-pdf-br-06-focaccia-an-einem-zeile-unter-der-stueckliste"></a>

- **Aktuell:** 1 Focaccia, backform, ca. 30 × 20 cm / an einem tag, ca. 10 h
<!-- vorschlag -->
- **Hinweise:** Notiz im Code (englisch): TODO(valentin): Form und Maße (Valentin, 2026-12-19: reiche ich nach); 30 × 20 from incoming/rezepte-sauerteig.md is not shown as a measure
- **Deine Fassung:**

**`PDF.br-06-focaccia-an-einem.tageszeit-ab-zeile-1`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · BR-06 Focaccia („An einem Tag“, 1×) · Tageszeit ab Zeile 1 · `src/content/recipes/br-06-focaccia.md:27` <a id="t-pdf-br-06-focaccia-an-einem-tageszeit-ab-zeile-1"></a>

- **Aktuell:** morgens
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`PDF.br-06-focaccia-an-einem.zeile-1-aus-arbeitsgang-010`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · BR-06 Focaccia („An einem Tag“, 1×) · Zeile 1 (aus Arbeitsgang 010) · `src/content/recipes/br-06-focaccia.md` <a id="t-pdf-br-06-focaccia-an-einem-zeile-1-aus-arbeitsgang-010"></a>

- **Aktuell:** 3–6 hstarter füttern, etwas mehr ansetzen, bis verdoppelt
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`PDF.br-06-focaccia-an-einem.tageszeit-ab-zeile-2`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · BR-06 Focaccia („An einem Tag“, 1×) · Tageszeit ab Zeile 2 · `src/content/recipes/br-06-focaccia.md:28` <a id="t-pdf-br-06-focaccia-an-einem-tageszeit-ab-zeile-2"></a>

- **Aktuell:** mittags
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`PDF.br-06-focaccia-an-einem.zeile-2-aus-arbeitsgang-020`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · BR-06 Focaccia („An einem Tag“, 1×) · Zeile 2 (aus Arbeitsgang 020) · `src/content/recipes/br-06-focaccia.md:28` <a id="t-pdf-br-06-focaccia-an-einem-zeile-2-aus-arbeitsgang-020"></a>

- **Aktuell:** mehl, wasser + starter mischen, salz + 15 ml olivenöl rein
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`PDF.br-06-focaccia-an-einem.tageszeit-ab-zeile-3`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · BR-06 Focaccia („An einem Tag“, 1×) · Tageszeit ab Zeile 3 · `src/content/recipes/br-06-focaccia.md:29` <a id="t-pdf-br-06-focaccia-an-einem-tageszeit-ab-zeile-3"></a>

- **Aktuell:** nachmittags
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`PDF.br-06-focaccia-an-einem.zeile-3-aus-arbeitsgang-030`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · BR-06 Focaccia („An einem Tag“, 1×) · Zeile 3 (aus Arbeitsgang 030) · `src/content/recipes/br-06-focaccia.md:29` <a id="t-pdf-br-06-focaccia-an-einem-zeile-3-aus-arbeitsgang-030"></a>

- **Aktuell:** stockgare, 3–4× falten alle 30 min (dehnen, dann coil folds), nie kneten (ca. 5 h ab starter)
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`PDF.br-06-focaccia-an-einem.tageszeit-ab-zeile-4`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · BR-06 Focaccia („An einem Tag“, 1×) · Tageszeit ab Zeile 4 · `src/content/recipes/br-06-focaccia.md:30` <a id="t-pdf-br-06-focaccia-an-einem-tageszeit-ab-zeile-4"></a>

- **Aktuell:** abends
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`PDF.br-06-focaccia-an-einem.zeile-4-aus-arbeitsgang-040`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · BR-06 Focaccia („An einem Tag“, 1×) · Zeile 4 (aus Arbeitsgang 040) · `src/content/recipes/br-06-focaccia.md:30` <a id="t-pdf-br-06-focaccia-an-einem-zeile-4-aus-arbeitsgang-040"></a>

- **Aktuell:** form mit backpapier + viel öl, teig rein, in die ecken schieben, 45 min ruhen
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`PDF.br-06-focaccia-an-einem.zeile-5-aus-arbeitsgang-050`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · BR-06 Focaccia („An einem Tag“, 1×) · Zeile 5 (aus Arbeitsgang 050) · `src/content/recipes/br-06-focaccia.md:31` <a id="t-pdf-br-06-focaccia-an-einem-zeile-5-aus-arbeitsgang-050"></a>

- **Aktuell:** ofen auf 220 °C vorheizen / dellen, öl, grobes meersalz, belag / unten 22–25 min bei 220 °C
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`PDF.br-06-focaccia-an-einem.zeile-6-aus-arbeitsgang-060`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · BR-06 Focaccia („An einem Tag“, 1×) · Zeile 6 (aus Arbeitsgang 060) · `src/content/recipes/br-06-focaccia.md` <a id="t-pdf-br-06-focaccia-an-einem-zeile-6-aus-arbeitsgang-060"></a>

- **Aktuell:** 15–20 minsofort aus der form, auskühlen
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`PDF.br-06-focaccia-an-einem.tipp`** · Entwurf: Platzhalter: hier fehlt noch dein Text oder Wert (TODO(valentin)). · BR-06 Focaccia („An einem Tag“, 1×) · Tipp · `src/content/recipes/br-06-focaccia.md:6` <a id="t-pdf-br-06-focaccia-an-einem-tipp"></a>

- **Aktuell:** TODO(valentin): ein kurzer Tipp (bis dahin ohne Tipp)
<!-- vorschlag -->
- **Vorschlag 1:** tipp: nur falten, nie kneten
- **Vorschlag 2:** tipp: dellen mit geölten fingern bis zum boden drücken
- **Hinweise:** Steht heute nicht auf der Seite: Solange dein Text oder Wert fehlt, lässt der Build die Stelle weg (kein sichtbares TODO). Was du hier einträgst, kommt an diese Stelle. · Notiz im Code (englisch): TODO(valentin): Form und Maße (Valentin, 2026-12-19: reiche ich nach); 30 × 20 from incoming/rezepte-sauerteig.md is not shown as a measure
- **Deine Fassung:**

**`PDF.br-06-focaccia-an-einem.unterschrift`** · technisches Label · BR-06 Focaccia („An einem Tag“, 1×) · Unterschrift · `src/pages/pdf/[sheet].astro:199` <a id="t-pdf-br-06-focaccia-an-einem-unterschrift"></a>

- **Aktuell:** – Valentin, 12/26
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

### BR-07 Ciabatta („An einem Tag“, 1×)

**`PDF.br-07-ciabatta-an-einem.code-titel`** · technisches Label · BR-07 Ciabatta („An einem Tag“, 1×) · Code / Titel · `src/content/recipes/br-07-ciabatta.md:3` <a id="t-pdf-br-07-ciabatta-an-einem-code-titel"></a>

- **Aktuell:** BR-07 / Ciabatta
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`PDF.br-07-ciabatta-an-einem.stueckliste.zeile-01-zutat-menge`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · BR-07 Ciabatta („An einem Tag“, 1×) · Stückliste · Zeile 01 (Zutat / Menge) · `src/content/recipes/br-07-ciabatta.md:16` <a id="t-pdf-br-07-ciabatta-an-einem-stueckliste-zeile-01-zutat-menge"></a>

- **Aktuell:** Weizenmehl T55, mind. 12 % Eiweiß / 500 g
<!-- vorschlag -->
- **Hinweise:** Bäcker-Prüfung (docs/baecker-pruefung.md), Fund 20 (missverständlich): Die Stückliste sagt „T55, mind. 12 % Eiweiß“, der Finder wirft alle hellen Mehle in eine Tüte. So lassen oder im Finder bei Focaccia und Ciabatta „mind. 12 % eiweiß“. · Notiz im Code (englisch): Entwurf aus incoming/rezepte-sauerteig.md (82 % Hydration, gerechnet; kein Öl), TODO(valentin): prüfen / photos: TODO(valentin): loaf + crumb photo in src/assets/photos, then set published: true Round 8, block 52 and 2026-12-19: header per factor 1 / 1 großes / 2 / 3 / 4 Ciabatta. TODO(valentin): noch nicht final bestätigt. Valentin, 2026-12-19: the pieces follow the amount (0,5× and 0,75×: 1, not divided; 1×: 2; 1,5×: 3; 2×: 4). The dividing step says so per factor (textByFactor, pdfByFactor); "Nicht teilen" / "nicht teilen" at one piece is a draft, TODO(valentin). Its margin note "nur teilen" and the schedule note "teilen" show only where the dough is divided (noteFactors / factors: 1×, 1,5×, 2×; Valentin, 2026-12-20).
- **Deine Fassung:**

**`PDF.br-07-ciabatta-an-einem.stueckliste.zeile-02-zutat-menge`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · BR-07 Ciabatta („An einem Tag“, 1×) · Stückliste · Zeile 02 (Zutat / Menge) · `src/content/recipes/br-07-ciabatta.md:17` <a id="t-pdf-br-07-ciabatta-an-einem-stueckliste-zeile-02-zutat-menge"></a>

- **Aktuell:** Wasser / 370 g
<!-- vorschlag -->
- **Hinweise:** Notiz im Code (englisch): Entwurf aus incoming/rezepte-sauerteig.md (82 % Hydration, gerechnet; kein Öl), TODO(valentin): prüfen / photos: TODO(valentin): loaf + crumb photo in src/assets/photos, then set published: true Round 8, block 52 and 2026-12-19: header per factor 1 / 1 großes / 2 / 3 / 4 Ciabatta. TODO(valentin): noch nicht final bestätigt. Valentin, 2026-12-19: the pieces follow the amount (0,5× and 0,75×: 1, not divided; 1×: 2; 1,5×: 3; 2×: 4). The dividing step says so per factor (textByFactor, pdfByFactor); "Nicht teilen" / "nicht teilen" at one piece is a draft, TODO(valentin). Its margin note "nur teilen" and the schedule note "teilen" show only where the dough is divided (noteFactors / factors: 1×, 1,5×, 2×; Valentin, 2026-12-20).
- **Deine Fassung:**

**`PDF.br-07-ciabatta-an-einem.stueckliste.zeile-03-zutat-menge`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · BR-07 Ciabatta („An einem Tag“, 1×) · Stückliste · Zeile 03 (Zutat / Menge) · `src/content/recipes/br-07-ciabatta.md:18` <a id="t-pdf-br-07-ciabatta-an-einem-stueckliste-zeile-03-zutat-menge"></a>

- **Aktuell:** Wasser (mit dem Salz) / 30 g
<!-- vorschlag -->
- **Hinweise:** Notiz im Code (englisch): Entwurf aus incoming/rezepte-sauerteig.md (82 % Hydration, gerechnet; kein Öl), TODO(valentin): prüfen / photos: TODO(valentin): loaf + crumb photo in src/assets/photos, then set published: true Round 8, block 52 and 2026-12-19: header per factor 1 / 1 großes / 2 / 3 / 4 Ciabatta. TODO(valentin): noch nicht final bestätigt. Valentin, 2026-12-19: the pieces follow the amount (0,5× and 0,75×: 1, not divided; 1×: 2; 1,5×: 3; 2×: 4). The dividing step says so per factor (textByFactor, pdfByFactor); "Nicht teilen" / "nicht teilen" at one piece is a draft, TODO(valentin). Its margin note "nur teilen" and the schedule note "teilen" show only where the dough is divided (noteFactors / factors: 1×, 1,5×, 2×; Valentin, 2026-12-20).
- **Deine Fassung:**

**`PDF.br-07-ciabatta-an-einem.stueckliste.zeile-04-zutat-menge`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · BR-07 Ciabatta („An einem Tag“, 1×) · Stückliste · Zeile 04 (Zutat / Menge) · `src/content/recipes/br-07-ciabatta.md:19` <a id="t-pdf-br-07-ciabatta-an-einem-stueckliste-zeile-04-zutat-menge"></a>

- **Aktuell:** Starter / 120 g
<!-- vorschlag -->
- **Hinweise:** Notiz im Code (englisch): Entwurf aus incoming/rezepte-sauerteig.md (82 % Hydration, gerechnet; kein Öl), TODO(valentin): prüfen / photos: TODO(valentin): loaf + crumb photo in src/assets/photos, then set published: true Round 8, block 52 and 2026-12-19: header per factor 1 / 1 großes / 2 / 3 / 4 Ciabatta. TODO(valentin): noch nicht final bestätigt. Valentin, 2026-12-19: the pieces follow the amount (0,5× and 0,75×: 1, not divided; 1×: 2; 1,5×: 3; 2×: 4). The dividing step says so per factor (textByFactor, pdfByFactor); "Nicht teilen" / "nicht teilen" at one piece is a draft, TODO(valentin). Its margin note "nur teilen" and the schedule note "teilen" show only where the dough is divided (noteFactors / factors: 1×, 1,5×, 2×; Valentin, 2026-12-20).
- **Deine Fassung:**

**`PDF.br-07-ciabatta-an-einem.stueckliste.zeile-05-zutat-menge`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · BR-07 Ciabatta („An einem Tag“, 1×) · Stückliste · Zeile 05 (Zutat / Menge) · `src/content/recipes/br-07-ciabatta.md:18` <a id="t-pdf-br-07-ciabatta-an-einem-stueckliste-zeile-05-zutat-menge"></a>

- **Aktuell:** Salz / 10 g
<!-- vorschlag -->
- **Hinweise:** Notiz im Code (englisch): Entwurf aus incoming/rezepte-sauerteig.md (82 % Hydration, gerechnet; kein Öl), TODO(valentin): prüfen / photos: TODO(valentin): loaf + crumb photo in src/assets/photos, then set published: true Round 8, block 52 and 2026-12-19: header per factor 1 / 1 großes / 2 / 3 / 4 Ciabatta. TODO(valentin): noch nicht final bestätigt. Valentin, 2026-12-19: the pieces follow the amount (0,5× and 0,75×: 1, not divided; 1×: 2; 1,5×: 3; 2×: 4). The dividing step says so per factor (textByFactor, pdfByFactor); "Nicht teilen" / "nicht teilen" at one piece is a draft, TODO(valentin). Its margin note "nur teilen" and the schedule note "teilen" show only where the dough is divided (noteFactors / factors: 1×, 1,5×, 2×; Valentin, 2026-12-20).
- **Deine Fassung:**

**`PDF.br-07-ciabatta-an-einem.zeile-unter-der-stueckliste`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · BR-07 Ciabatta („An einem Tag“, 1×) · Zeile unter der Stückliste · `src/content/recipes/br-07-ciabatta.md:6` <a id="t-pdf-br-07-ciabatta-an-einem-zeile-unter-der-stueckliste"></a>

- **Aktuell:** 2 Ciabatta, blech mit backpapier / an einem tag, ca. 10 h
<!-- vorschlag -->
- **Hinweise:** Notiz im Code (englisch): TODO(valentin): echte Maße
- **Deine Fassung:**

**`PDF.br-07-ciabatta-an-einem.tageszeit-ab-zeile-1`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · BR-07 Ciabatta („An einem Tag“, 1×) · Tageszeit ab Zeile 1 · `src/content/recipes/br-07-ciabatta.md:36` <a id="t-pdf-br-07-ciabatta-an-einem-tageszeit-ab-zeile-1"></a>

- **Aktuell:** morgens
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`PDF.br-07-ciabatta-an-einem.zeile-1-aus-arbeitsgang-010`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · BR-07 Ciabatta („An einem Tag“, 1×) · Zeile 1 (aus Arbeitsgang 010) · `src/content/recipes/br-07-ciabatta.md` <a id="t-pdf-br-07-ciabatta-an-einem-zeile-1-aus-arbeitsgang-010"></a>

- **Aktuell:** 3–6 hstarter füttern, etwas mehr ansetzen, bis verdoppelt
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`PDF.br-07-ciabatta-an-einem.zeile-2-aus-arbeitsgang-020`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · BR-07 Ciabatta („An einem Tag“, 1×) · Zeile 2 (aus Arbeitsgang 020) · `src/content/recipes/br-07-ciabatta.md:37` <a id="t-pdf-br-07-ciabatta-an-einem-zeile-2-aus-arbeitsgang-020"></a>

- **Aktuell:** 45 minmehl + 370 g wasser mischen (autolyse)
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`PDF.br-07-ciabatta-an-einem.zeile-3-aus-arbeitsgang-030`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · BR-07 Ciabatta („An einem Tag“, 1×) · Zeile 3 (aus Arbeitsgang 030) · `src/content/recipes/br-07-ciabatta.md:38` <a id="t-pdf-br-07-ciabatta-an-einem-zeile-3-aus-arbeitsgang-030"></a>

- **Aktuell:** starter einarbeiten, 30 min ruhen
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`PDF.br-07-ciabatta-an-einem.zeile-4-aus-arbeitsgang-040`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · BR-07 Ciabatta („An einem Tag“, 1×) · Zeile 4 (aus Arbeitsgang 040) · `src/content/recipes/br-07-ciabatta.md:39` <a id="t-pdf-br-07-ciabatta-an-einem-zeile-4-aus-arbeitsgang-040"></a>

- **Aktuell:** salz + 30 g wasser einarbeiten, 30 min ruhen
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`PDF.br-07-ciabatta-an-einem.tageszeit-ab-zeile-5`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · BR-07 Ciabatta („An einem Tag“, 1×) · Tageszeit ab Zeile 5 · `src/content/recipes/br-07-ciabatta.md:40` <a id="t-pdf-br-07-ciabatta-an-einem-tageszeit-ab-zeile-5"></a>

- **Aktuell:** mittags
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`PDF.br-07-ciabatta-an-einem.zeile-5-aus-arbeitsgang-050`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · BR-07 Ciabatta („An einem Tag“, 1×) · Zeile 5 (aus Arbeitsgang 050) · `src/content/recipes/br-07-ciabatta.md:6` <a id="t-pdf-br-07-ciabatta-an-einem-zeile-5-aus-arbeitsgang-050"></a>

- **Aktuell:** ca. 3 hstockgare, 4–5× falten alle 30 min (dehnen, dann coil folds), nasse hände, bis +70 %
<!-- vorschlag -->
- **Hinweise:** Notiz im Code (englisch): TODO(valentin): echte Maße
- **Deine Fassung:**

**`PDF.br-07-ciabatta-an-einem.tageszeit-ab-zeile-6`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · BR-07 Ciabatta („An einem Tag“, 1×) · Tageszeit ab Zeile 6 · `src/content/recipes/br-07-ciabatta.md:41` <a id="t-pdf-br-07-ciabatta-an-einem-tageszeit-ab-zeile-6"></a>

- **Aktuell:** nachmittags
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`PDF.br-07-ciabatta-an-einem.zeile-6-aus-arbeitsgang-060`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · BR-07 Ciabatta („An einem Tag“, 1×) · Zeile 6 (aus Arbeitsgang 060) · `src/content/recipes/br-07-ciabatta.md:41` <a id="t-pdf-br-07-ciabatta-an-einem-zeile-6-aus-arbeitsgang-060"></a>

- **Aktuell:** 30–40 minauf bemehlte fläche kippen, nicht entgasen, 2 streifen, auf backpapier, leicht lang ziehen, ruhen
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`PDF.br-07-ciabatta-an-einem.zeile-7-aus-arbeitsgang-070`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · BR-07 Ciabatta („An einem Tag“, 1×) · Zeile 7 (aus Arbeitsgang 070) · `src/content/recipes/br-07-ciabatta.md:42` <a id="t-pdf-br-07-ciabatta-an-einem-zeile-7-aus-arbeitsgang-070"></a>

- **Aktuell:** ofen mit blech + wasserschale auf 240 °C vorheizen / mit papier aufs heiße blech, 10 min mit dampf / wasser raus, 10–15 min fertig
<!-- vorschlag -->
- **Hinweise:** Durchsicht (docs/durchsicht.md, Gesamt-Durchsicht GD), Texte 4 (erledigt): Valentin, 22.12.: behoben. Die Ziffern stehen in allen 150 PDFs ohne Lücke („240 °C“). Früher (Darstellung): Im PDF der Ciabatta steht in der Handschrift „24 0 °C“ mit Lücke. Das liegt an der Schriftdatei (Abstand zwischen 4 und 0), nicht am Text.
- **Deine Fassung:**

**`PDF.br-07-ciabatta-an-einem.zeile-8-aus-arbeitsgang-080`** · Entwurf: Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben. · BR-07 Ciabatta („An einem Tag“, 1×) · Zeile 8 (aus Arbeitsgang 080) · `src/content/recipes/br-07-ciabatta.md` <a id="t-pdf-br-07-ciabatta-an-einem-zeile-8-aus-arbeitsgang-080"></a>

- **Aktuell:** 30–40 minauskühlen
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`PDF.br-07-ciabatta-an-einem.tipp`** · Entwurf: Platzhalter: hier fehlt noch dein Text oder Wert (TODO(valentin)). · BR-07 Ciabatta („An einem Tag“, 1×) · Tipp · `src/content/recipes/br-07-ciabatta.md:6` <a id="t-pdf-br-07-ciabatta-an-einem-tipp"></a>

- **Aktuell:** TODO(valentin): ein kurzer Tipp (bis dahin ohne Tipp)
<!-- vorschlag -->
- **Vorschlag 1:** tipp: nasse hände, sonst klebt alles
- **Vorschlag 2:** tipp: nicht mehr formen, nur teilen. die luft soll im teig bleiben
- **Hinweise:** Steht heute nicht auf der Seite: Solange dein Text oder Wert fehlt, lässt der Build die Stelle weg (kein sichtbares TODO). Was du hier einträgst, kommt an diese Stelle. · Notiz im Code (englisch): TODO(valentin): echte Maße
- **Deine Fassung:**

**`PDF.br-07-ciabatta-an-einem.unterschrift`** · technisches Label · BR-07 Ciabatta („An einem Tag“, 1×) · Unterschrift · `src/pages/pdf/[sheet].astro:199` <a id="t-pdf-br-07-ciabatta-an-einem-unterschrift"></a>

- **Aktuell:** – Valentin, 12/26
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

## 404 (Seite nicht gefunden)

6 Texte: 1 Valentins Text, 3 Entwurf, 2 technisches Label.

### Browser-Tab, Suchmaschinen und Link-Vorschau

**`404.browser-tab`** · technisches Label · Browser-Tab · `src/pages/404.astro:15` <a id="t-404-browser-tab"></a>

- **Aktuell:** Seite nicht gefunden · pH4
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

### Beschreibung

**`404.beschreibung`** · Valentins Text · Beschreibung · `src/pages/404.astro:15` <a id="t-404-beschreibung"></a>

- **Aktuell:** Diese Seite gibt es nicht.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

### Große Zahl

**`404.grosse-zahl`** · technisches Label · Große Zahl · `src/pages/404.astro:3` <a id="t-404-grosse-zahl"></a>

- **Aktuell:** 404
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

### Überschrift

**`404.site.site_notes.notfound.title`** · Entwurf: Aus dem freigegebenen Mockup übernommen, im Code aber noch „bitte bestätigen“. · Überschrift · `src/content/site.ts:21` <a id="t-404-site-site-notes-notfound-title"></a>

- **Aktuell:** Diese Seite ist nicht aufgegangen.
<!-- vorschlag -->
- **Hinweise:** Notiz im Code (englisch): TODO(valentin): confirm wording (copied from the approved 404 mockup, variant b) 404 page. \*/
- **Deine Fassung:**

### Text

**`404.site.site_notes.notfound.lead`** · Entwurf: Aus dem freigegebenen Mockup übernommen, im Code aber noch „bitte bestätigen“. · Text · `src/content/site.ts:22` <a id="t-404-site-site-notes-notfound-lead"></a>

- **Aktuell:** Passiert mir auch manchmal. Alle Rezepte, die funktionieren, findest du auf der Startseite.
<!-- vorschlag -->
- **Hinweise:** Notiz im Code (englisch): TODO(valentin): confirm wording (copied from the approved 404 mockup, variant b) 404 page. \*/
- **Deine Fassung:**

### Knopf

**`404.site.site_notes.notfound.button`** · Entwurf: Aus dem freigegebenen Mockup übernommen, im Code aber noch „bitte bestätigen“. · Knopf · `src/content/site.ts:23` <a id="t-404-site-site-notes-notfound-button"></a>

- **Aktuell:** Zu allen Rezepten
<!-- vorschlag -->
- **Hinweise:** Notiz im Code (englisch): TODO(valentin): confirm wording (copied from the approved 404 mockup, variant b) 404 page. \*/
- **Deine Fassung:**

## Impressum

10 Texte: 1 Valentins Text, 4 Entwurf, 5 technisches Label.

### Browser-Tab, Suchmaschinen und Link-Vorschau

**`IM.browser-tab`** · technisches Label · Browser-Tab · `src/pages/impressum.astro:3` <a id="t-im-browser-tab"></a>

- **Aktuell:** Impressum · pH4
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

### Beschreibung

**`IM.beschreibung`** · Valentins Text · Beschreibung · `src/pages/impressum.astro:43` <a id="t-im-beschreibung"></a>

- **Aktuell:** Wer hinter pH4 steht.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

### Hero

**`IM.hero.code`** · technisches Label · Hero · Code · `src/pages/impressum.astro:45` <a id="t-im-hero-code"></a>

- **Aktuell:** MStV
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`IM.hero.titel`** · technisches Label · Hero · Titel · `src/pages/impressum.astro:3` <a id="t-im-hero-titel"></a>

- **Aktuell:** Impressum
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

### Abschnitt „Anbieter“

**`IM.abschnitt-anbieter.ueberschrift`** · technisches Label · Abschnitt „Anbieter“ · Überschrift · `src/pages/impressum.astro:47` <a id="t-im-abschnitt-anbieter-ueberschrift"></a>

- **Aktuell:** Anbieter
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`IM.abschnitt-anbieter.text`** · Entwurf: Neutraler Satz, von Claude ohne Vorlage geschrieben. · Abschnitt „Anbieter“ · Text · `src/pages/impressum.astro:48` <a id="t-im-abschnitt-anbieter-text"></a>

- **Aktuell:** Valentin Stoll
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

### Abschnitt „Kontakt“

**`IM.abschnitt-kontakt.ueberschrift`** · technisches Label · Abschnitt „Kontakt“ · Überschrift · `src/pages/impressum.astro:4` <a id="t-im-abschnitt-kontakt-ueberschrift"></a>

- **Aktuell:** Kontakt
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`IM.abschnitt-kontakt.text.absatz-1`** · Entwurf: Platzhalter: hier fehlt noch dein Text oder Wert (TODO(valentin)). · Abschnitt „Kontakt“ · Text · Absatz 1 · `src/pages/impressum.astro:64` <a id="t-im-abschnitt-kontakt-text-absatz-1"></a>

- **Aktuell:** Du erreichst mich per E-Mail unter TODO(valentin): E-Mail-Adresse. (nur mit Anschrift-Bild:) Die Anschrift steht oben als Bild; als Text schicke ich sie dir gern per E-Mail.
<!-- vorschlag -->
- **Hinweise:** Steht heute nicht auf der Seite: Solange dein Text oder Wert fehlt, lässt der Build die Stelle weg (kein sichtbares TODO). Was du hier einträgst, kommt an diese Stelle.
- **Deine Fassung:**

**`IM.abschnitt-kontakt.text.absatz-2`** · Entwurf: Neutraler Satz, von Claude ohne Vorlage geschrieben. · Abschnitt „Kontakt“ · Text · Absatz 2 · `src/pages/impressum.astro:76` <a id="t-im-abschnitt-kontakt-text-absatz-2"></a>

- **Aktuell:** Eine E-Mail-Adresse für den Kontakt folgt.
<!-- vorschlag -->
- **Hinweise:** Livegang (docs/livegang.md): steht heute mit der Marke „entwurf“ auf der Seite. Vor dem Livegang freigeben oder ersetzen.
- **Deine Fassung:**

### Anschrift als Bild

**`IM.config-ts.imprint_address_alt`** · Entwurf: Neutraler Satz, von Claude ohne Vorlage geschrieben. · Anschrift als Bild · Alternativtext · `src/config.ts:31` <a id="t-im-config-ts-imprint-address-alt"></a>

- **Aktuell:** Postanschrift von Valentin Stoll, als Bild
<!-- vorschlag -->
- **Hinweise:** Im Build von HEAD so nicht gefunden: die Textliste (scripts/export-texts.mjs) ist hier veraltet oder der Text wird anders zusammengesetzt. Bitte an der Seite prüfen. · Notiz im Code (englisch):  Alt text of the address image. Deliberately generic, so the address is never in the HTML as text (that would defeat the image); the contact line beside it is the way to ask for it as text. TODO(valentin): entwurf. 
- **Deine Fassung:**

## Datenschutz

19 Texte: 3 Valentins Text, 11 Entwurf, 5 technisches Label.

### Browser-Tab, Suchmaschinen und Link-Vorschau

**`DS.browser-tab`** · technisches Label · Browser-Tab · `src/pages/datenschutz.astro:3` <a id="t-ds-browser-tab"></a>

- **Aktuell:** Datenschutz · pH4
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

### Beschreibung

**`DS.beschreibung`** · Valentins Text · Beschreibung · `src/pages/datenschutz.astro:26` <a id="t-ds-beschreibung"></a>

- **Aktuell:** Wie pH4 mit deinen Daten umgeht.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

### Hero

**`DS.hero.code`** · technisches Label · Hero · Code · `src/pages/datenschutz.astro:28` <a id="t-ds-hero-code"></a>

- **Aktuell:** DSGVO
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`DS.hero.titel`** · technisches Label · Hero · Titel · `src/pages/datenschutz.astro:3` <a id="t-ds-hero-titel"></a>

- **Aktuell:** Datenschutz
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

### Abschnitt „Verantwortlich“

**`DS.abschnitt-verantwortlich.ueberschrift`** · technisches Label · Abschnitt „Verantwortlich“ · Überschrift · `src/pages/datenschutz.astro:30` <a id="t-ds-abschnitt-verantwortlich-ueberschrift"></a>

- **Aktuell:** Verantwortlich
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`DS.abschnitt-verantwortlich.text.absatz-1`** · Entwurf: Platzhalter: hier fehlt noch dein Text oder Wert (TODO(valentin)). · Abschnitt „Verantwortlich“ · Text · Absatz 1 · `src/pages/datenschutz.astro:32` <a id="t-ds-abschnitt-verantwortlich-text-absatz-1"></a>

- **Aktuell:** Verantwortlich für diese Seite ist Valentin Stoll. Du erreichst mich per E-Mail unter TODO(valentin): E-Mail-Adresse.
<!-- vorschlag -->
- **Hinweise:** Steht heute nicht auf der Seite: Solange dein Text oder Wert fehlt, lässt der Build die Stelle weg (kein sichtbares TODO). Was du hier einträgst, kommt an diese Stelle.
- **Deine Fassung:**

**`DS.abschnitt-verantwortlich.text.absatz-2`** · Entwurf: Neutraler Satz, von Claude ohne Vorlage geschrieben. · Abschnitt „Verantwortlich“ · Text · Absatz 2 · `src/pages/datenschutz.astro` <a id="t-ds-abschnitt-verantwortlich-text-absatz-2"></a>

- **Aktuell:** Die Angaben zu mir stehen im Impressum.
<!-- vorschlag -->
- **Hinweise:** Livegang (docs/livegang.md): steht heute mit der Marke „entwurf“ auf der Seite. Vor dem Livegang freigeben oder ersetzen.
- **Deine Fassung:**

### Abschnitt „Hosting“

**`DS.abschnitt-hosting.ueberschrift`** · technisches Label · Abschnitt „Hosting“ · Überschrift · `src/pages/datenschutz.astro:4` <a id="t-ds-abschnitt-hosting-ueberschrift"></a>

- **Aktuell:** Hosting
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`DS.abschnitt-hosting.text.absatz-1`** · Entwurf: Neutraler Satz, von Claude ohne Vorlage geschrieben. · Abschnitt „Hosting“ · Text · Absatz 1 · `src/pages/datenschutz.astro:47` <a id="t-ds-abschnitt-hosting-text-absatz-1"></a>

- **Aktuell:** Die Seite wird über GitHub Pages ausgeliefert, einen Dienst von GitHub. Wenn du sie aufrufst, speichert GitHub in seinen Server-Logs technische Daten, darunter deine IP-Adresse.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`DS.abschnitt-hosting.text.absatz-2`** · Entwurf: Neutraler Satz, von Claude ohne Vorlage geschrieben. · Abschnitt „Hosting“ · Text · Absatz 2 · `src/pages/datenschutz.astro:52` <a id="t-ds-abschnitt-hosting-text-absatz-2"></a>

- **Aktuell:** Anbieter ist für Nutzer in der EU die GitHub B.V. in Amsterdam. GitHub nutzt die Daten, um die Seite auszuliefern und vor Angriffen zu schützen. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO: Ich habe ein berechtigtes Interesse daran, dass die Seite sicher und zuverlässig erreichbar ist.
<!-- vorschlag -->
- **Hinweise:** Livegang (docs/livegang.md): steht heute mit der Marke „entwurf“ auf der Seite. Vor dem Livegang freigeben oder ersetzen.
- **Deine Fassung:**

**`DS.abschnitt-hosting.text.absatz-3`** · Entwurf: Neutraler Satz, von Claude ohne Vorlage geschrieben. · Abschnitt „Hosting“ · Text · Absatz 3 · `src/pages/datenschutz.astro:59` <a id="t-ds-abschnitt-hosting-text-absatz-3"></a>

- **Aktuell:** GitHub verarbeitet Daten auch in den USA und stützt sich dafür auf das EU-US Data Privacy Framework und auf Standardvertragsklauseln. Ich selbst speichere nichts. Wie lange GitHub die Daten aufbewahrt, steht in der Datenschutzerklärung von GitHub.
<!-- vorschlag -->
- **Hinweise:** Livegang (docs/livegang.md): steht heute mit der Marke „entwurf“ auf der Seite. Vor dem Livegang freigeben oder ersetzen.
- **Deine Fassung:**

### Abschnitt „Cookies, Tracking und Schriften“

**`DS.abschnitt-cookies-tracking-und-schriften.ueberschrift`** · Valentins Text · Abschnitt „Cookies, Tracking und Schriften“ · Überschrift · `src/pages/datenschutz.astro:66` <a id="t-ds-abschnitt-cookies-tracking-und-schriften-ueberschrift"></a>

- **Aktuell:** Cookies, Tracking und Schriften
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`DS.abschnitt-cookies-tracking-und-schriften.text.absatz-1`** · Entwurf: Neutraler Satz, von Claude ohne Vorlage geschrieben. · Abschnitt „Cookies, Tracking und Schriften“ · Text · Absatz 1 · `src/pages/datenschutz.astro:68` <a id="t-ds-abschnitt-cookies-tracking-und-schriften-text-absatz-1"></a>

- **Aktuell:** pH4 setzt keine Cookies und nutzt kein Tracking. Die Schriften liegen auf dieser Seite selbst und werden nicht von fremden Servern geladen.
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`DS.abschnitt-cookies-tracking-und-schriften.text.absatz-2`** · Entwurf: Neutraler Satz, von Claude ohne Vorlage geschrieben. · Abschnitt „Cookies, Tracking und Schriften“ · Text · Absatz 2 · `src/pages/datenschutz.astro:72` <a id="t-ds-abschnitt-cookies-tracking-und-schriften-text-absatz-2"></a>

- **Aktuell:** Das gilt auch für das Video auf der Mehlseite. Im Speicher deines Browsers (sessionStorage) merkt sich die Seite nur, über welche Rezeptzeile du ein Rezept geöffnet hast, damit der Weg zurück dort ansetzt. Das verlässt deinen Browser nicht und ist weg, sobald du den Tab schließt.
<!-- vorschlag -->
- **Hinweise:** Livegang (docs/livegang.md): steht heute mit der Marke „entwurf“ auf der Seite. Vor dem Livegang freigeben oder ersetzen.
- **Deine Fassung:**

### Abschnitt „Links“

**`DS.abschnitt-links.ueberschrift`** · Entwurf: Steht auf der Seite mit der Marke „entwurf“. · Abschnitt „Links“ · Überschrift · `src/pages/datenschutz.astro:11` <a id="t-ds-abschnitt-links-ueberschrift"></a>

- **Aktuell:** Links
<!-- vorschlag -->
- **Hinweise:** Livegang (docs/livegang.md): steht heute mit der Marke „entwurf“ auf der Seite. Vor dem Livegang freigeben oder ersetzen. · Notiz im Code (englisch):  Datenschutz (round 5, block 20): a few whole sentences. Hosting via GitHub Pages with IP addresses in GitHub's server logs, no cookies, no tracking, fonts served from this site. Valentin's e-mail address is still a TODO(valentin) (CONTACT\_EMAIL in src/config.ts); until it is set the sentence with the address is left out, so no TODO text shows.  Go-live (agent L, 2026-12-22): the factual additions from docs/livegang.md, part 2 (provider GitHub B.V., legal basis, transfer to the USA, storage
- **Deine Fassung:**

**`DS.abschnitt-links.text`** · Entwurf: Neutraler Satz, von Claude ohne Vorlage geschrieben. · Abschnitt „Links“ · Text · `src/pages/datenschutz.astro:81` <a id="t-ds-abschnitt-links-text"></a>

- **Aktuell:** Links zu anderen Seiten, etwa zu GitHub, übertragen erst Daten, wenn du sie anklickst. Dann gilt die Datenschutzerklärung der Seite, auf der du landest.
<!-- vorschlag -->
- **Hinweise:** Livegang (docs/livegang.md): steht heute mit der Marke „entwurf“ auf der Seite. Vor dem Livegang freigeben oder ersetzen.
- **Deine Fassung:**

### Abschnitt „Deine Rechte“

**`DS.abschnitt-deine-rechte.ueberschrift`** · Valentins Text · Abschnitt „Deine Rechte“ · Überschrift · `src/pages/datenschutz.astro:86` <a id="t-ds-abschnitt-deine-rechte-ueberschrift"></a>

- **Aktuell:** Deine Rechte
<!-- vorschlag -->
- **Hinweise:** –
- **Deine Fassung:**

**`DS.abschnitt-deine-rechte.text.absatz-1`** · Entwurf: Neutraler Satz, von Claude ohne Vorlage geschrieben. · Abschnitt „Deine Rechte“ · Text · Absatz 1 · `src/pages/datenschutz.astro:88` <a id="t-ds-abschnitt-deine-rechte-text-absatz-1"></a>

- **Aktuell:** Du hast das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung, Datenübertragbarkeit und Widerspruch (Art. 15 bis 21 DSGVO). Außerdem kannst du dich bei einer Datenschutz-Aufsichtsbehörde beschweren (Art. 77 DSGVO).
<!-- vorschlag -->
- **Hinweise:** Livegang (docs/livegang.md): steht heute mit der Marke „entwurf“ auf der Seite. Vor dem Livegang freigeben oder ersetzen.
- **Deine Fassung:**

**`DS.abschnitt-deine-rechte.text.absatz-2`** · Entwurf: Neutraler Satz, von Claude ohne Vorlage geschrieben. · Abschnitt „Deine Rechte“ · Text · Absatz 2 · `src/pages/datenschutz.astro:94` <a id="t-ds-abschnitt-deine-rechte-text-absatz-2"></a>

- **Aktuell:** Stand: Dezember 2026
<!-- vorschlag -->
- **Hinweise:** Livegang (docs/livegang.md): steht heute mit der Marke „entwurf“ auf der Seite. Vor dem Livegang freigeben oder ersetzen.
- **Deine Fassung:**

## Einträge ohne aktuellen Text

Diese Kennungen gibt es nicht mehr (der Text wurde geändert oder entfernt). Deine Einträge bleiben hier stehen.

**`BR-05.plans.tag.steps.03.note`** · nicht mehr im Build

<!-- vorschlag -->
- **Vorschlag 1:** (Notiz hier streichen: in diesem Schritt ist der Starter schon drin)
- **Deine Fassung:**

**`BR-05.plans.nacht.steps.04.note`** · nicht mehr im Build

<!-- vorschlag -->
- **Vorschlag 1:** (Notiz hier streichen: in diesem Schritt ist der Starter schon drin)
- **Deine Fassung:**

**`BR-06.plans.tag.steps.02.note`** · nicht mehr im Build

<!-- vorschlag -->
- **Vorschlag 1:** (Notiz hier streichen: in diesem Schritt ist der Starter schon drin)
- **Deine Fassung:**

**`BR-06.plans.nacht.steps.03.note`** · nicht mehr im Build

<!-- vorschlag -->
- **Vorschlag 1:** (Notiz hier streichen: in diesem Schritt ist der Starter schon drin)
- **Deine Fassung:**
