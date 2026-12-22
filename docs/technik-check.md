# Technischer Check und Safari

Stand: 2026-12-22, Agent TS (Opus). Gemessen auf `design/aesthetik` bei Commit `26014b9`, in einer eigenen Kopie (`$TMPDIR/ts`). Die Übernahme der Echtheit (UE) kam erst danach. An `src/` wurde nichts geändert. Das hier ist nur die Analyse. Die Korrekturen kommen in einem späteren Durchgang.

Gebaut wurde zweimal: einmal normal (`dist`) und einmal so wie der Workflow baut (`PH4_SITE=https://valentinstoll.github.io`, `PH4_BASE=/ph4/`). Beide Builds: 150 PDFs, keine Warnung.

## Zusammenfassung

Technisch ist die Seite in gutem Zustand. axe findet auf keiner Seite einen Fehler. Kein Link ist kaputt. Favicon und Vorschaubilder sind überall da. Die Seiten sind leicht (JS höchstens 25 KB).

Die größte Lücke ist Safari: WebKit lässt sich in dieser Umgebung nicht starten. Der Safari-Teil ist deshalb nur eine Code-Prüfung plus ein Skript, das du selbst laufen lässt.

**Blockierend für den Livegang**

- B1. Safari ist nicht im Browser geprüft (Prüflücke, kein gefundener Fehler). Vor dem Livegang einmal `scripts/check-safari.mjs` laufen lassen und am iPhone schauen (Liste unten).

**Sollte behoben werden**

- S1. Vorschaubilder (OG) sind PNG mit je 760 KB. WhatsApp und manche Messenger zeigen so große Bilder oft nicht an.
- S2. Safari kennt die Zeilen-Korrektur der Handschrift nicht (`ascent-override`). Die Randnotizen sitzen dort wahrscheinlich anders als in Chrome.
- S3. Das Mühlen-Video auf /mehl/ lädt am Desktop sofort 3,5 MB.

**Schön zu haben**

- N1 bis N10, siehe unten (kleine Dinge zu Screenreader-Namen, Größe der Rezeptseiten, Fallbacks für alte Safari-Versionen, Manifest, robots.txt).

Zählung: Blockierend 1 (Prüflücke), Sollte 3, Schön 10. Ladezeit 3 Befunde, Barrierefreiheit 4, Links 2, Favicon/OG 3, Safari 4 (einige zählen doppelt, die Nummern oben sind eindeutig).

---

## 1. Ladezeit und Größen

### Wie gemessen

- Lighthouse läuft hier nicht: Es ist nicht installiert, und es braucht einen lokalen Port für Chrome. Ports sind in dieser Umgebung gesperrt.
- Stattdessen: `scripts/check-pages.mjs` (neu). Es lädt jede Seite in Chromium bei 1280 und 390 Pixel Breite, liest jede Datei aus `dist` und zählt die Bytes so, wie GitHub Pages sie schickt (Text gezippt).
- „Erster Aufruf“ = alles, was in den ersten 2,5 Sekunden ohne Scrollen geladen wird. „Ganz gescrollt“ = danach einmal bis unten.
- LCP ohne Netzwerk-Drosselung ist nicht aussagekräftig (50 bis 820 ms, vor allem die Überschrift-Animation). Ich nenne darum nur das LCP-Element.

### Pro Seite

| Seite | 390: erster Aufruf | 390: ganz gescrollt | 1280: erster Aufruf | JS (gzip) | CSS (gzip) | Fonts | Tab-Stopps 1280/390 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| / | 792 KB | 809 KB | 698 KB | 21 KB | 12 KB | 142 KB | 43/43 |
| /datenschutz/ | 264 KB | 264 KB | 264 KB | 15 KB | 8 KB | 61 KB | 5/5 |
| /mehl/ | 451 KB | 3904 KB | **3904 KB** | 18 KB | 12 KB | 131 KB | 48/75 |
| BR-01 Weizenbrot | 513 KB | 592 KB | 592 KB | 25 KB | 20 KB | 131 KB | 21/20 |
| BR-02 Vollkornbrot | 516 KB | 599 KB | 516 KB | 25 KB | 20 KB | 131 KB | 23/22 |
| BR-03 Roggenmischbrot | 537 KB | 619 KB | 630 KB | 25 KB | 20 KB | 131 KB | 20/19 |
| BR-04 Saatenbrot | 513 KB | 606 KB | 513 KB | 25 KB | 20 KB | 131 KB | 19/18 |
| BR-05 Toast | 466 KB | 551 KB | 483 KB | 25 KB | 20 KB | 131 KB | 19/18 |
| BR-06 Focaccia | 443 KB | 510 KB | 510 KB | 25 KB | 20 KB | 131 KB | 15/14 |
| BR-07 Ciabatta | 446 KB | 519 KB | 519 KB | 25 KB | 20 KB | 131 KB | 17/16 |
| /starter/ | 465 KB | 465 KB | 429 KB | 18 KB | 17 KB | 142 KB | 13/13 |
| 404 | 390 KB | 390 KB | 390 KB | 16 KB | 6 KB | 61 KB | 6/6 |

- Auf jeder Seite kommen die zwei Beton-Texturen dazu (AVIF, 90 + 87 KB). Sie sind der größte feste Posten.
- Startseite: 400 KB (Laib V-B, seit 22.12.), davon sind die Punktdaten des Laibs (`loaf-oven-spring.bin`). Das ist gewollt.
- LCP-Element: auf den meisten Seiten die große Überschrift (`span.reveal__sharp`), auf BR-03 und BR-05 das Kopffoto, auf dem Handy oft der erste Absatz. Das Kopffoto lädt mit `fetchpriority="high"`. Gut so.

### Bilder

- Alle 32 sichtbaren Bilder sind AVIF oder WebP und haben `width` und `height`. Nichts springt beim Laden.
- Kein Bild ist mehr als doppelt so groß wie angezeigt. Die Zeilenfotos auf der Startseite sind 280 × 210 für 149 × 112 Pixel. Das ist genau 2×, also richtig für Retina.
- Deine Fotos in `src/assets/photos` habe ich nicht angefasst.

### Befunde

**S3. Mühlen-Video lädt am Desktop sofort 3,5 MB** (sollte)
- Seite: /mehl/, 1280. Beleg: erster Aufruf 3904 KB, davon 3453 KB `media/muehle-windotter.mp4`.
- Ursache: Das Video lädt erst, wenn es in die Nähe des Bildschirms kommt. Am Desktop steht es aber schon im ersten Bild. Die Datei ist 1080 × 1424, 10 s, 2,8 Mbit/s, H.264.
- Vorschlag: neu kodieren auf 720 Pixel Breite, etwa 1 Mbit/s (ergibt ca. 1,2 MB). Das Poster bleibt. Es ist dein Material, also deine Entscheidung. Aufwand 15 min. Datei: `public/media/muehle-windotter.mp4`.

**N4. Rezeptseiten sind 550 KB HTML** (schön)
- Seite: BR-01 bis BR-04. Beleg: BR-01 548 KB roh, 114 KB gezippt. Davon sind 400 KB eingebettete SVG-Zeichnungen.
- Ursache: Die Schritt-Zeichnungen stehen für jede Variante und jeden Plan einzeln im HTML.
- Vorschlag: gleiche Zeichnungen einmal als `<symbol>` ablegen und mit `<use>` wiederholen. Aufwand 2 bis 4 h. Dateien: `src/components/StepDrawings.astro`, `src/lib/stepDrawings.ts`.

**N6. Der Build ist 85 MB groß** (schön, kein Problem für Pages)
- Aufteilung: `_astro` 29 MB (Bildvarianten: JPEG 14 MB, WebP 8,5 MB, AVIF 3,3 MB), `pdf` 33 MB (150 PDFs mit je ca. 200 KB = 29 MB, dazu Vorschaubilder), `og` 7,6 MB, `assets` 5,7 MB, `media` 3,4 MB.
- In `_astro` liegen auch die Original-JPEGs deiner Fotos (bis 814 KB). Keine Seite verlinkt sie. Astro legt sie trotzdem ab.
- Das stört nicht: GitHub Pages erlaubt 1 GB. Besucher laden nur, was die Seite braucht. Es macht nur das Hochladen etwas langsamer. Nichts zu tun.

---

## 2. Barrierefreiheit

### axe (WCAG 2.2 AA und Best Practice)

- Alle 12 Seiten (Start, Mehl, Starter, 7 Rezepte, Datenschutz, 404), je bei 1280 und 390: **0 Verstöße**.
- Kontrast: axe kann ihn auf dem Beton nicht selbst rechnen. Das macht der eigene Test in `tests/accessibility.spec.ts`. Er ist grün.
- Dazu liefen `tests/accessibility.spec.ts`, `tests/focus.spec.ts` und `tests/faq-accordion.spec.ts` für Desktop, Handy und Handy mit reduzierter Bewegung: 87 von 87 bestanden.
- Lighthouse-Wert: hier nicht messbar (siehe oben). Lighthouse prüft Barrierefreiheit mit axe. Bei 0 Verstößen ist ≥ 95 zu erwarten. Bitte einmal in Chrome DevTools nachmessen (Startseite und BR-01).

### Tastatur

- Erster Tab-Stopp ist überall „Zum Inhalt“, dann Logo und „rezepte +“. Danach folgt der Inhalt von oben nach unten, am Ende der Footer.
- Keine Falle: Auf allen Seiten verlässt der Fokus am Ende die Seite wieder.
- Fokus sichtbar: Die Sucher-Ecken erscheinen auch auf den Rezeptzeilen der Startseite (an der Überschrift, nicht am ganzen Link). Beleg: `.shots/technik/fokus/home-1280-karte-br03.png`, `.shots/technik/fokus/br04-1280-tab15.png`.
- Reihenfolge Rezept (390): Logo, Menü, drei Varianten-Knöpfe, „welches mehl …“, Über Nacht / An einem Tag, drei Bilder-Karussells, „Noch Fragen?“, „PDF laden“, Stückliste-Leiste, Footer.
- Reihenfolge Startseite: Logo, Menü, Starter, Mehl, fünf Mehltüten, sieben Rezepte, drei Filter, 22 Fragen, Footer.

### Screenreader

- Jede Seite hat `header`, `nav` „Hauptnavigation“, `main`, `footer` und `nav` „Rechtliches und Quellcode“. Rezeptseiten haben dazu ein `aside` „Stückliste und Schriftfeld“, der Starter ein `aside` mit Fütterung und Foto.
- Überschriften: genau eine h1, keine Stufe übersprungen (auch vom Test geprüft).
- Alt-Texte: kein Bild ohne `alt`. Keine große SVG ohne Namen.
- Akkordeon: echtes `details`/`summary`. Der Test prüft, dass der offene Zustand ankommt.
- Filter: drei Checkboxen mit Label in einem `fieldset`.
- Varianten, Menge, Plan: `button` mit `aria-pressed`. Menü: `aria-expanded`. Stückliste am Handy: `aria-haspopup="dialog"`.
- Laib (Canvas): Der Rahmen ist `role="img"` mit Beschreibung, das Canvas selbst ist `aria-hidden`. Gut so.
- Starterglas (ASCII): `pre` mit `role="img"` und Beschreibung. Gut so.

### Befunde

**N1. „foto folgt“ steht im Namen von Links und Überschriften** (schön)
- Seiten: Startseite (Rezeptliste: „BR-04 Saatenbrot foto folgt“), /mehl/ (h3 „Focaccia foto folgt“, „Saatenbrot fehlt: Weizenvollkorn foto folgt“).
- Ein Screenreader liest den Platzhalter mit. Erledigt sich, sobald die Fotos da sind.
- Vorschlag: Platzhalter-Text mit `aria-hidden="true"` versehen. Aufwand 10 min. Dateien: `src/components/RecipeList.astro`, `src/components/flour-finder/BreadList.astro`, ggf. `PhotoPlaceholder.astro`.

**N2. Drei Karussells mit gleichen Knopf-Namen** (schön)
- Seite: alle Rezepte. Beleg: dreimal „Vorheriges Bild“ / „Nächstes Bild“.
- Vorschlag: Schrittnummer in den Namen, z. B. „Schritt 110: nächstes Bild“. Aufwand 15 min. Datei: `src/components/StepCarousel.astro`.

**N3. Der Fragen-Filter sagt nicht, was er getan hat** (schön)
- Seite: Startseite. Nach dem Filtern gibt es keine Ansage, wie viele Fragen übrig sind.
- Vorschlag: eine unsichtbare `aria-live`-Zeile „7 Fragen“. Aufwand 20 min. Datei: `src/components/HomeLessons.astro`.

**N3b. Gleicher Knopf-Name zweimal auf /mehl/** (schön)
- Beleg: zweimal „Foto von Vollkornbrot, Dunkel mit Weizen ansehen“. Vermutlich zwei Tabellenzeilen zum selben Brot. Kurz prüfen, ob das gewollt ist. Datei: `src/components/flour-finder/BreadList.astro`.

---

## 3. Links

- Neues Skript `scripts/check-links.mjs`, ohne Browser und ohne Netz. Es prüft jedes `href`, `src`, `srcset`, `poster`, `data-src`, `og:image`, jedes `url()` im CSS und jeden Anker.
- Normaler Build: 187 HTML-Dateien, 29 398 interne Verweise, 74 Anker-Links. **0 kaputt.**
- Build wie im Workflow (`/ph4/`): ebenfalls **0 kaputt**. Alle Pfade tragen den Basis-Pfad, auch die im CSS (z. B. die Teig-Punkte im Zeitplan).
- FAQ-Anker: `/#gelernt` (14 ×), `/#fragen-…`, `/mehl/#speisekarte`, `#finder`, `#herkunft` zeigen alle auf eine vorhandene ID. Dass jede Frage eine feste ID `frage-…` hat, prüft `tests/faq-accordion.spec.ts` (grün).
- PDFs: Die Links baut ein Skript je nach Variante, Plan und Menge. Dass es für jede Kombination eine Datei gibt, prüft `tests/pdf.spec.ts`. Die 14 festen PDF-Links im HTML zeigen alle auf eine Datei.
- Externe Links: nur einer, `https://github.com/valentinStoll` (Footer, 23 Seiten). Ein HEAD-Aufruf gab 200.
- Kontaktierte Hosts: `github.com` (ein HEAD), `cdn.playwright.dev` und `playwright.download.prss.microsoft.com` (Download von WebKit, siehe Safari).

**N5. Tote CSS-Verweise auf /mehl/** (schön, harmlos)
- Das gemeinsame CSS der Zeichnungen nennt `url(#ph4-drawing-dots)` usw. Auf /mehl/ gibt es diese Muster nicht, aber auch kein Element, das sie braucht. Nichts kaputt. Nichts zu tun.

---

## 4. Favicon und Vorschaubilder

- Jede öffentliche Seite hat `favicon.ico` (drei Größen), `favicon.svg`, `apple-touch-icon.png` (180 × 180, ohne Transparenz, richtig für iOS), `og:image`, `twitter:image`, `og:title`, `og:description` und `description`.
- Mit `PH4_SITE` sind `og:image` und `canonical` absolut, z. B. `https://valentinstoll.github.io/ph4/og/default.png`. Ohne `PH4_SITE` (lokal) sind sie relativ. Der Workflow setzt `PH4_SITE`. Gut so.
- Es gibt 10 Vorschaubilder: je Rezept eins, dazu Mehl, Starter und ein Standardbild (Start, Datenschutz, 404). Alle sind 1200 × 630, wie angegeben. Drei habe ich angeschaut (BR-01, Mehl, Starter): Logo, Titel, Code und der gestippelte Laib, sauber gesetzt.

**S1. Vorschaubilder sind zu schwer** (sollte)
- Beleg: jedes PNG 754 bis 766 KB.
- WhatsApp zeigt Vorschaubilder über etwa 300 KB oft nicht an. Auch andere Dienste laden dann langsam.
- Vorschlag: als JPEG speichern (Qualität 85). Probe mit BR-01: 109 KB statt 757 KB, sichtbar gleich. Aufwand 30 min. Dateien: `scripts/build-icons.mjs` (Ausgabeformat), `src/config.ts` (`DEFAULT_OG_IMAGE`), die Stelle, die `/og/<slug>.png` je Seite setzt, und die Typangabe (`og:image:type` ist optional).

**N7. `icon-512.png` wird gebaut, aber nirgends verlinkt** (schön)
- Es gibt kein Web-Manifest. Für eine Rezeptseite braucht es keins.
- Vorschlag: entweder ein kleines `manifest.webmanifest` mit diesem Icon („Zum Home-Bildschirm“ bekommt dann Name und Farbe), oder das Icon nicht mehr bauen. Aufwand 15 min. Dateien: `scripts/build-icons.mjs`, `src/layouts/BaseLayout.astro`.

**N8. robots.txt wirkt unter /ph4/ nicht** (schön)
- Suchmaschinen lesen `robots.txt` nur ganz oben auf dem Host (`valentinstoll.github.io/robots.txt`), nicht unter `/ph4/`. Die Regel `Disallow: /test/` hätte außerdem den falschen Pfad. Schadet nicht, weil der Workflow `/test/` sowieso löscht.
- Nichts zu tun, solange die Seite unter `/ph4/` liegt. Mit eigener Domain wirkt sie wieder.

---

## 5. Safari

### Was ging und was nicht

- In `.playwright-browsers` gibt es nur Chromium. Ich habe WebKit nach `$TMPDIR/ts-browsers` geladen (nicht ins Repo, 327 MB). Hosts: `cdn.playwright.dev`, `playwright.download.prss.microsoft.com`.
- WebKit startet hier trotzdem nicht. Die Sandbox verweigert die Hilfsprozesse von WebKit (`Connection invalid … com.apple.hiservices-xpcservice`). Echtes Safari lässt sich aus der Sandbox auch nicht öffnen.
- Deshalb: Code-Prüfung auf Safari-Fallen, Chromium-Vergleichsbilder, und ein fertiges Skript für deinen Mac.
- Wichtig: Auch Playwright-WebKit mit iPhone-Profil ist kein echtes iPhone. Es fehlen die Safari-Leisten, echtes Touch, das iOS-Scrollverhalten und die Schriftglättung von iOS.

### So lässt du den Safari-Lauf selbst laufen

```
npm run build
PLAYWRIGHT_BROWSERS_PATH=.playwright-browsers npx playwright install webkit
PLAYWRIGHT_BROWSERS_PATH=.playwright-browsers node scripts/check-safari.mjs webkit > safari.json
```

Das legt Bilder unter `.shots/technik/safari/webkit/` ab (Start, Rezept, Starter, Mehl; 1512 und 390, am Handy auch mit reduzierter Bewegung). Die Chromium-Bilder zum Vergleich liegen schon unter `.shots/technik/safari/chromium/` (39 Bilder). Im JSON stehen je Seite: geladene Schriften, ob die Handschrift bereit ist, Unterstützung für `:has()`, Masken, `dvh`, `ascent-override`, die Zustände des Laibs (raw → baking → baked), die laufenden Animationen der Hängeschilder, Menü auf und zu, der Fragen-Filter und JS-Fehler.

Chromium-Ergebnis zum Vergleich: alle Schriften geladen, Laib geht von `raw` nach `baking`, die Schilder schwingen (`object-tag-release-string`, `object-tag-release-card`), mit reduzierter Bewegung keine Schild-Animation und der Laib als stilles Bild, Menü öffnet und schließt, Filter blendet von 4 auf 3 Themen, keine JS-Fehler.

### Code-Prüfung: was in Safari passt

- `:has()` (Fragen-Filter, 53 Stellen): Safari ab 15.4.
- Masken: Zeitplan und Hängeschild haben `-webkit-mask` und `mask`. Die Überschrift-Animation und der Seitenwechsel nutzen `mask-image` ohne Präfix, Safari ab 15.4.
- `100dvh`/`100svh` mit `100vh` als Fallback: Safari ab 15.4.
- Laib-Canvas: nur `putImageData` und `requestAnimationFrame`, nichts Exotisches. Breite höchstens 1800 Pixel, am iPhone (3×) also 1170 Pixel. Unkritisch.
- Seitenwechsel: Astro nutzt View Transitions, wenn vorhanden (Safari 18), sonst eine eigene Animation.
- `scrollend` (Rezeptliste) hat einen Zeit-Fallback von 400 ms.
- Schriften: alle 14 Schnitte mit `font-display: swap`. Die Handschrift enthält jedes Zeichen, das auf der Seite in ihr steht (geprüft gegen die Schriftdatei). Nur das unsichtbare Wort-Verbindungszeichen U+2060 fehlt, das zeichnet kein Browser. `calt` und `liga` sind in der Datei und in Safari standardmäßig an.
- `-webkit-text-size-adjust: 100%` ist gesetzt. Querformat am iPhone vergrößert die Schrift also nicht.

### Befunde

**S2. Safari ignoriert die Zeilen-Korrektur der Handschrift** (sollte)
- Seiten: alle mit Randnotizen, „foto folgt“, Zeitplan-Notizen.
- Ursache: `fonts.css` setzt für „Leonie Handschrift“ `ascent-override: 78%`, `descent-override: 42%`, `line-gap-override: 0%`. Nach meinem Stand kann Safari diese drei Angaben nicht. Dann gelten die Werte aus der Datei: 0,999 / 0,508 em, Abstand 0,09. Die Kleinbuchstaben sitzen dann tiefer in der Zeile, und Zeilen mit `line-height: normal` werden etwa ein Drittel höher.
- Das Skript prüft das (`supports.ascentOverride`). Bitte mit deinem Lauf bestätigen.
- Vorschlag: die Werte direkt in die Schriftdatei schreiben (mit fonttools: Ascender 780, Descender −420, LineGap 0, „USE_TYPO_METRICS“ an) und die drei Zeilen aus `fonts.css` streichen. Dann sieht es in allen Browsern gleich aus. Aufwand 1 h. Dateien: `src/assets/fonts/leonie-handschrift-400.woff2`, `src/styles/fonts.css`. Danach PDFs und Bilder neu prüfen.

**N9. `env(safe-area-inset-bottom)` ist am iPhone immer 0** (schön, am Gerät prüfen)
- Die Stückliste-Leiste am Handy und das Blatt nutzen `env(safe-area-inset-bottom)`. Das wirkt nur mit `viewport-fit=cover` im Viewport-Tag. Das fehlt.
- Folge: Die Werte sind 0. Safari hält den Bereich unter dem Home-Balken meist selbst frei. Ob die schwarze Leiste unten sauber aussieht, wenn die Safari-Leiste eingeklappt ist, sieht man nur am Gerät.
- Vorschlag, falls es stört: `viewport-fit=cover` ergänzen und die Leiste prüfen. Aufwand 15 min. Datei: `src/layouts/BaseLayout.astro`.

**N10. Mindestversion Safari 16.4 / 17** (schön, nur zur Info)
- Die Medienabfragen nutzen die neue Schreibweise `(width<=767px)`. Die kennt Safari erst ab 16.4 (iOS 16.4, März 2023). Davor fällt das ganze Handy-Layout weg.
- Der Beton nutzt `image-set(… type("image/avif"))`. Das kennt Safari erst ab 17. Im Quelltext steht davor ein JPEG als Fallback. Der Build wirft diesen Fallback aber weg (der Minifier behält nur die letzte Angabe). Safari 16 zeigt dann nur die Grundfarbe ohne Textur.
- Vorschlag: Fallback über `@supports not (background-image: image-set(url(x.avif) type("image/avif")))` statt doppelter Angabe. Aufwand 15 min. Datei: `src/styles/base.css`. Ansonsten: iOS 17 als Mindestversion akzeptieren.

### Was du am iPhone prüfen solltest

1. Startseite: Geht der Laib beim ersten Hinschauen auf? Ruckelt es? Ein Tipp auf den fertigen Laib backt ihn neu.
2. Rezeptseite: Schwingt das Hängeschild ruhig aus? Sitzt die Fotokante (Schnitt) sauber?
3. Randnotizen und „foto folgt“: Sitzt die Handschrift mittig in ihrer Zeile, oder hängt sie tiefer als am Mac in Chrome (S2)?
4. Menü „rezepte +“: Morph auf und zu, Wischen und Scrollen im offenen Menü, Schließen mit Tipp daneben.
5. Stückliste unten: Leiste beim Scrollen, wenn die Safari-Leiste ein- und ausklappt. Kollidiert sie mit dem Home-Balken (N9)? Blatt öffnen, darin scrollen, schließen.
6. Fragen-Filter auf der Startseite: Filter an und aus, Fragen auf- und zuklappen.
7. Mehl-Seite: Spielt das Video von selbst und stumm? Wie lange dauert es im Mobilfunk?
8. Einstellungen > Bedienungshilfen > Bewegung > „Bewegung reduzieren“ an: Laib als stilles Bild, Schild hängt still, kein Video-Autoplay.
9. Querformat: Bleibt das Handy-Layout, wird die Schrift nicht größer?
10. Eine Rezeptseite per Link in WhatsApp oder iMessage teilen: Kommt das Vorschaubild (S1)?
11. Am Mac in Safari: dieselben Punkte 1 bis 6 bei voller Breite, dazu die Tastatur (Safari braucht Option+Tab für Links, oder in den Einstellungen „Tab hebt alle Elemente hervor“ an).

---

## Neue Prüf-Skripte

Alle nur lesend, sie ändern nichts:

- `scripts/check-links.mjs [dist] [--base /ph4/] [--site https://…]`: Links, Anker, Assets, Kopf-Angaben, Größe der Vorschaubilder.
- `scripts/check-pages.mjs [dist]`: je Seite Bytes, LCP-Element, Bilder, axe, Landmarks, Überschriften, Aria, Tab-Reihenfolge. Mit `--browser webkit` auch für WebKit (außerhalb der Sandbox).
- `scripts/check-safari.mjs webkit|chromium`: der Safari-Vergleich von oben.

## Hinweis

Ein hängender WebKit-Testprozess aus der Sandbox läuft eventuell noch. Falls ja: `pkill -f ts-browsers/webkit` im eigenen Terminal. Der WebKit-Download liegt in `$TMPDIR/ts-browsers` und kann mit der Arbeitskopie weg.
