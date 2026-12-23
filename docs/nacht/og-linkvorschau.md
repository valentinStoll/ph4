# OG / Linkvorschau – Audit (Nacht, Punkt 7)

Stand: 2026-12-23, Commit `1fc7735`, Build mit `PH4_SITE=https://ph4-sauerteig.de PH4_BASE=/`. Nur geprüft, nichts geändert.

## Zusammenfassung

**Technische Fehler (eindeutig, ohne Textentscheidung):** keine harten Fehler. Domain, absolute URLs, Canonical, `lang="de"`, Bildgrößen stimmen überall.

Kleine technische Lücken (Fix ohne neue Wortwahl möglich):

| # | Datei | Änderung |
|---|---|---|
| T1 | `src/layouts/BaseLayout.astro` | `og:image:alt` und `twitter:image:alt` fehlen. Ergänzen; Inhalt rein technisch aus dem Seitentitel (`fullTitle`), siehe Vorschlag V4 für eine bessere Formulierung. |
| T2 | `src/layouts/BaseLayout.astro` | Optional: `og:image:type` = `image/jpeg` ergänzen (alle OG-Bilder sind JPEG). |
| T3 | `dist/icon-512.png` (aus `scripts/build-icons.mjs`) | Wird gebaut, aber von keiner Seite referenziert (kein Web-Manifest). Entweder nicht mehr erzeugen oder per Manifest verlinken; beides rein technisch, niedrige Priorität. |
| T4 | `src/pages/og/[slug].astro`, `src/pages/pdf/[sheet].astro` | Hilfsseiten (11 × `/og/…/`, 150 × `/pdf/…/`) landen im Deploy. Sie tragen `noindex` und stehen nicht in der Sitemap, also unkritisch. Optional nach dem Bildrendern aus `dist/` entfernen. |

**Vorschläge für Valentin (Text/Gestaltung, deine Entscheidung):**

- **V1 Titel Startseite** ist nur „pH4“. In jeder Vorschau steht dann als Überschrift nur „pH4“. *Vorschlag:* „pH4 · Sauerteig-Rezepte“ (die Wortmarke „Sauerteig-Rezepte“ steht schon im OG-Bild).
- **V2 Datenschutz-Beschreibung** ist kurz (32 Zeichen): „Wie pH4 mit deinen Daten umgeht.“ Für eine Rechtsseite reicht das. *Optionaler Vorschlag:* „Wie pH4 mit deinen Daten umgeht: kein Tracking, keine Cookies, …“, aber nur, wenn das zum Inhalt der Seite passt.
- **V3 OG-Bilder der Rezepte zeigen alle dieselbe runde Kruste**, auch bei Focaccia, Ciabatta und Toast (siehe `dist/og/br-06-focaccia.jpg`). Für Ciabatta, Toast und Focaccia wirkt das unpassend. *Vorschlag:* eigene Zeichnung je Brotform (Fable-Aufgabe) oder Brotformen aus den Rezeptseiten wiederverwenden.
- **V4 Alt-Text des Vorschaubilds** (zu T1). *Vorschlag:* „Vorschaubild: {Titel}, Zeichnung eines Brots auf Beton“ bzw. bei Starter „… Typenschild des Starters“, bei Mehl „… drei Mehltüten“.
- **V5 Starter-OG-Bild friert das Datum ein:** Auf der Seite zeigt das Typenschild bei „angesetzt“ das heutige Datum (per Skript), im OG-Bild steht das Build-Datum (heute 23.12.2026) fest im Bild. Messenger cachen das Bild lange, das Datum wirkt dann veraltet. *Vorschlag:* das Feld im OG-Render leer lassen oder nur „angesetzt“ ohne Datum zeigen.
- **V6 Quadratischer Ausschnitt:** WhatsApp (kompakte Ansicht) und manche Clients schneiden das Bild mittig quadratisch zu. Dann bleibt nur ein Stück Titel und Brotkante übrig (siehe Shots, Spalte „kompakt“). *Vorschlag:* Marke oder Brot in die Bildmitte (Safe Zone ca. 630 × 630 px) legen. Gestaltungsfrage.
- **V7 Impressum** hat `noindex`, Datenschutz nicht. Das ist rechtlich in Ordnung, aber uneinheitlich. Vermutlich gewollt (Name/Adresse nicht in Suchmaschinen), bitte nur bestätigen.
- Hinweis: Die Startseite des OG-Bilds (Meta-Zeile unten links) wird in der großen X-Karte vom Domain-Etikett überdeckt. Kein Fehler, nur zur Kenntnis.

**OK:**
- Alle 13 echten Seiten haben `lang="de"`, `<title>`, Beschreibung, `og:title/description/image/type/locale/site_name`, `twitter:card=summary_large_image` und Favicons (ico mit 16/32/48, SVG, Apple-Touch-Icon 180 × 180).
- Canonical und `og:url` mit `https://ph4-sauerteig.de/…` auf allen indexierten Seiten, korrekt weggelassen bei 404 und Impressum (`noindex`).
- Beschreibungen: deutsch, eindeutig, kein „Entwurf“ oder TODO. Recipe-, Starter- und Mehl-Beschreibungen liegen bei 73–108 Zeichen.
- OG-Bilder: alle vorhanden, absolute URL, 1200 × 630, JPEG 73–112 KB, jede Seite mit eigenem Bild außer Home/Datenschutz/Impressum/404 (`default.jpg`).
- `robots.txt` und Sitemap zeigen auf die Live-Domain. Die Sitemap enthält genau die 11 indexierten Seiten.

## Tabelle je Seite

| Seite | Titel (Zeichen) | Beschreibung (Zeichen) | Canonical / og:url | og:image | Robots |
|---|---|---|---|---|---|
| `/` | pH4 (3) ⚠ V1 | Mein persönliches Sauerteig-Notizbuch. … (108) | ✓ | default.jpg | index |
| `/starter/` | Starter · pH4 | Das Herz jedes Sauerteigs. … (106) | ✓ | starter.jpg ⚠ V5 | index |
| `/mehl/` | Mehl · pH4 | Woher meine Mehle kommen, … (103) | ✓ | mehl.jpg | index |
| `/rezepte/br-01-weizenbrot/` | Weizenbrot · pH4 | Krachende Kruste, … (75) | ✓ | br-01…jpg | index |
| `/rezepte/br-02-halbvollkornbrot/` | Halbvollkornbrot · pH4 | Saftige Krume und … (108) | ✓ | br-02…jpg | index |
| `/rezepte/br-03-weizenroggenbrot/` | Weizenroggenbrot · pH4 | Knapp 20 % Roggen. … (73) | ✓ | br-03…jpg | index |
| `/rezepte/br-04-saatenbrot/` | Saatenbrot · pH4 | Hanf und Leinsamen. … (89) | ✓ | br-04…jpg | index |
| `/rezepte/br-05-sauerteig-toast/` | Sauerteig-Toast · pH4 | Duftet schon im Ofen … (99) | ✓ | br-05…jpg ⚠ V3 | index |
| `/rezepte/br-06-focaccia/` | Focaccia · pH4 | Viel Wasser, gutes Olivenöl … (88) | ✓ | br-06…jpg ⚠ V3 | index |
| `/rezepte/br-07-ciabatta/` | Ciabatta · pH4 | Dünne, splittrige Kruste … (97) | ✓ | br-07…jpg ⚠ V3 | index |
| `/datenschutz/` | Datenschutz · pH4 | Wie pH4 mit deinen Daten umgeht. (32) ⚠ V2 | ✓ | default.jpg | index |
| `/impressum/` | Impressum · pH4 | Wer hinter pH4 steht. (21) | – (noindex) | default.jpg | noindex ⚠ V7 |
| `/404.html` | Seite nicht gefunden · pH4 | Diese Seite gibt es nicht. (26) | – (korrekt) | default.jpg | noindex |
| `/og/*/`, `/pdf/*/` (Hilfsseiten) | „… (OG) · pH4“ / Variantenname „(PDF) · pH4“ | keine (ok) | – | – | noindex, T4 |

Auf allen Seiten fehlt `og:image:alt` (T1). `og:type` ist überall `website`; `article` für Rezepte wäre möglich, ist aber nicht nötig.

Eine Ausrüstungs-Seite gibt es im Produktions-Build nicht (die Testseiten sind nicht enthalten), daher nicht geprüft.

## Vorschau-Shots

Nachgebaute Karten (WhatsApp groß, WhatsApp kompakt mit quadratischem Ausschnitt, iMessage, große Summary-Karte) mit den echten OG-Werten und Bildern:

- `.shots/nacht/og/og-home.png`
- `.shots/nacht/og/og-rezept-br-01.png`
- `.shots/nacht/og/og-starter.png`

Die Karten sind Nachbauten, keine echten Client-Renderings. Die Kürzung nach 2 Zeilen in WhatsApp ist realistisch: Die Beschreibungen von Home und Starter werden dort nach ca. 90 Zeichen abgeschnitten, was in Ordnung ist.
