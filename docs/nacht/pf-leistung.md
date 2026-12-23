# PF: Ladezeit, Bildgrößen, Kontrast, Tastatur (Nachtprogramm Punkt 6, Phase 1)

Stand: 2026-12-23, Agent PF (Opus). Build von `54b6bfb` als Domain-Build (`PH4_SITE=https://ph4-sauerteig.de PH4_BASE=/`) in einer eigenen Kopie (`$TMPDIR/pf`). Build ohne Warnung. Ich habe nur gelesen und gemessen, keine Quelldatei geändert. H arbeitet parallel am Responsive-Durchgang. Die Korrekturen kommen danach.

## Zusammenfassung

- **Gewicht:** Beim ersten Aufruf am Handy (390) sind es 460 KB (Rechtliches) bis 1,17 MB (Startseite). Den größten festen Posten machen die vier Texturen aus, die jede Seite lädt (377 KB). JS bleibt bei höchstens 33 KB (gzip), alles als `type="module"`. Render-blockierend ist nur CSS (10 bis 22 KB gzip). Schriften: alle mit `swap`, die 4 Preloads stimmen.
- **Bilder:** Alle sind AVIF/WebP mit `width`/`height`. Was unterhalb des ersten Bildes liegt, lädt lazy. Bei DPR 2 ist kein Bild deutlich zu groß. Zu klein (leicht weich auf Retina) sind die PDF-Vorschau, der 404-Laib und die Toast-Fotos (Grenze des Originalfotos).
- **Größter unsichtbarer Gewinn:** Zwei Papier-Texturen sind als AVIF *größer* als ihr WebP. Neu kodiert spart das 68 KB auf jeder Seite und 35 KB mehr auf jeder Rezeptseite (P1). Die Punktdaten von Laib und Filmen (`.bin`, 391 KB auf der Startseite) gehen wohl ungezippt raus (P2).
- **Lighthouse:** Läuft hier nicht (`listen EPERM`: die Sandbox verbietet lokale Ports). Ersatz: Playwright mit simuliertem langsamem 4G und 4× CPU. CLS ist überall ≤ 0,008, TBT 0 ms. Das LCP liegt auf der Startseite (390) und auf /mehl/ (1280) bei etwa 4,6 bis 4,9 s. Das kommt vom Einblenden der Überschrift (Gestaltung), nicht vom Netz.
- **Kontrast:** Kein Fließtext unter AA, auf keiner Seite und in keiner Breite. Ein Fehler gefunden: Ein leer gefilterter FAQ-Reiter steht mit 2,2:1 da (C1).
- **Tastatur:** „Zum Inhalt“ steht überall an erster Stelle und funktioniert. Es gibt keine Falle, der Fokus ist überall sichtbar. Escape schließt Menü, FAQ-Blatt, Stückliste, Krumen-Overlay und Backmodus. Ein Fehler: Bei 1280 × 800 landet der Fokus auf BR-03/04/05 auf „Noch Fragen? →“ unterhalb des Bildschirms (K1, nur mit Layout lösbar).

Zählung: (a) unsichtbar behebbar: 5. (b) für Valentin: 6. Dazu Infos ohne Handlungsbedarf.

---

## 1. Gewicht pro Seite

Gemessen mit `scripts/check-pages.mjs`: Chromium, Text so gezählt, wie GitHub Pages ihn schickt (gzip). „Erster Aufruf“ heißt alles in den ersten 2,5 s ohne Scrollen. KB.

| Seite | 390 erster Aufruf | 390 ganz gescrollt | 1280 erster Aufruf | HTML | CSS | JS | Fonts | Bilder | Sonst (bin/Video) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| / | 1172 | 1179 | 1079 | 52.6 | 15.3 | 21.6 | 131.5 | 493 | 458 |
| /datenschutz/ | 466 | 466 | 466 | 5.0 | 9.7 | 12.7 | 61.4 | 377 | 0 |
| /impressum/ | 464 | 464 | 464 | 3.8 | 9.7 | 12.7 | 61.4 | 377 | 0 |
| /mehl/ | 837 | 4290 | **4290** | 43.5 | 14.7 | 16.9 | 131.2 | 461 | 170 (+3453 Video) |
| BR-01 | 815 | 975 | 938 | 125.5 | 21.5 | 33.3 | 131.2 | 503 | 0 (1280: 124) |
| BR-02 | 815 | 976 | 815 | 125.4 | 21.5 | 33.3 | 131.2 | 503 | 0 |
| BR-03 | 839 | 997 | 851 | 125.5 | 21.5 | 33.3 | 131.2 | 528 | 0 |
| BR-04 | 828 | 993 | 828 | 138.9 | 21.5 | 33.3 | 131.2 | 503 | 0 |
| BR-05 | 759 | 845 | 776 | 44.6 | 21.5 | 31.3 | 131.2 | 531 | 0 |
| BR-06 | 737 | 816 | 816 | 49.6 | 21.5 | 31.3 | 131.2 | 503 | 0 |
| BR-07 | 738 | 815 | 738 | 50.4 | 21.5 | 31.3 | 131.2 | 503 | 0 |
| /starter/ | 823 | 823 | 774 | 22.8 | 16.3 | 17.5 | 131.2 | 568 | 68 |
| 404 | 552 | 552 | 552 | 4.2 | 8.2 | 12.2 | 61.4 | 466 | 0 |

Feste Posten auf jeder Seite: `concrete-a.avif` 87, `concrete-b.avif` 90, `textures/ink-iron.avif` 87 (Gusseisen-Titel, über dem Falz) und `textures/sheet-flour.avif` 113. Letztere hängt am Footer, lädt also auch dort, wo kein Blatt über dem Falz liegt. Rezeptseiten laden dazu `sheet-kraft.avif` 81 und `ink-flour-dust.avif` 29. Auf der Startseite kommen `loaf-oven-spring.bin` 391 und `films/starter.bin` 67 dazu, auf /mehl/ `films/sieb.bin` 170.

Seit `docs/technik-check.md` (22.12.) sind die Seiten um etwa 200 KB schwerer geworden, durch die Texturen der Ästhetik-Runde (Gusseisen, Mehlstaub, Papier).

### Render-Blockade, JS, Schriften

- Blockierend ist nur CSS: 2 bis 4 Dateien pro Seite, zusammen 10 bis 22 KB gzip. Im `<head>` steht ein Inline-Skript mit 363 Byte (Bewegung/Theme). Alle anderen Skripte sind `type="module"`, also verzögert. Es gibt keine Framework-Laufzeit.
- JS nur dort, wo es gebraucht wird: Rechtliches und 404 laden 12 bis 13 KB (Router, Menü, Einblenden, Seitenwechsel). /pdf/ und /og/ laden kein JS.
- Schriften: Alle 26 `@font-face` haben `font-display: swap`. latin-ext wird über `unicode-range` nur bei Bedarf geladen. Die Preloads (Stencil 900, Display 900, Schibsted 400, Martian Mono 400) werden auf jeder Seite über dem Falz gebraucht. Handschrift (45 KB), Schibsted 500 und Kursiv laden später und ohne Preload. Das ist richtig so.
- PDFs: 150 Dateien, 124 bis 154 KB (Median 128 KB), zusammen 19 MB. Die Schriften sind als Teilmenge eingebettet, pro Blatt ein Bild mit etwa 50 KB. In Ordnung (früher waren es etwa 200 KB).

### Ladezeit-Schätzung (Ersatz für Lighthouse)

Eigenes Skript: jede Antwort über eine gemeinsame Leitung mit 150 ms RTT und 1,6 Mbit/s (Text gzip), dazu 4× CPU-Drosselung, Median aus 3 Läufen. Die Leitung bedient der Reihe nach (FIFO) und kennt keine Prioritäten. Das ist eher pessimistisch.

| Seite | Breite | FCP | LCP | CLS | TBT | LCP-Element |
| --- | --- | --- | --- | --- | --- | --- |
| / | 390 | 1,09 s | **4,85 s** | 0,001 | 0 | Wortmarke `span.reveal__sharp` (Gusseisen) |
| / | 1280 | 1,13 s | 1,13 s | 0,008 | 0 | `p.home-intro__lead` |
| BR-01 | 390 | 1,47 s | 3,20 s | 0,001 | 0 | `div.loaf-sheet` (Papier `sheet-flour`) |
| BR-01 | 1280 | 1,53 s | 3,29 s | 0,000 | 0 | `div.loaf-sheet` |
| BR-03 | 390 / 1280 | 1,47 s | 1,63 / 1,68 s | 0,001 | 0 | Kopffoto (AVIF, `fetchpriority=high`) |
| /mehl/ | 390 | 1,09 s | 1,09 s | 0,001 | 0 | `p.flour-page__intro` |
| /mehl/ | 1280 | 1,07 s | **4,57 s** | 0,000 | 0 | Titel `span.reveal__sharp` |
| /starter/ | 390 | 0,91 s | 0,91 s | 0 | 0 | `p.page-hero__subtitle` |
| /starter/ | 1280 | 0,91 s | 2,52 s | 0 | 0 | Typenschild `div.type-plate__face` (Gusseisen) |

Gegenproben:
- /mehl/ 1280 mit gesperrtem Video: LCP 4,59 s, also unverändert. Die Zeit kommt vom Einblenden des Titels (Reveal), nicht vom Video.
- Preload `ink-iron.avif`: Starter 1280 verbessert sich von 2,52 auf 1,37 s. Die Startseite 390 bleibt bei 4,88 s (Reveal). Der FCP wird überall etwa 0,4 s später.
- Preload `sheet-flour.avif` auf BR-01: LCP 3,2 → 2,1 s, FCP aber 1,5 → 2,1 s. Lohnt erst, wenn die Datei klein ist (P1). Danach mit echtem Lighthouse nachmessen.

## 2. Bilder

Geprüft mit DPR 2 bei 1280 und 390. Ich habe die echte Pixelbreite der geladenen Datei gegen die angezeigte Breite × 2 verglichen. Die Zahlen von `naturalWidth` bei `srcset` mit w-Angaben sind dichte-korrigiert und dafür unbrauchbar.

- Alle Fotos sind `<picture>` mit AVIF, WebP und JPEG-Fallback, alle mit `width`/`height` und `sizes`. Kein `<img>` ohne `alt`. Das Kopffoto (BR-03, BR-05) lädt `eager` mit `fetchpriority="high"`, der Rest `lazy`. `photoCut.ts` schaltet kurz vor dem Sichtbereich auf `eager`, das ist gewollt.
- Zu groß (über 1,5×) ist nichts Nennenswertes. Die Rezeptzeilen-Fotos der Startseite stehen bei 1280 mit 1,83× da (560w für 153 px), das Porträt mit 1,77× (800w für 226 px). Kleinere Varianten gibt es im `srcset` nicht. Der Gewinn läge unter 10 KB, nicht nötig.
- Zu klein bei DPR 2, also leicht weich auf Retina:

| Bild | Seite/Breite | Datei | angezeigt | Faktor | Ursache |
| --- | --- | --- | --- | --- | --- |
| `br-0x-…-preview.webp` (PDF-Vorschau) | alle Rezepte, 1280 | 794 × 1123 | 549 × 750 | 0,72× | Vorschau wird nur in einer Größe gebaut |
| `loaf-flat.webp` | 404, 1280 | 785 × 530 | 512 × 346 | 0,77× | eine Größe |
| `toast.jpg` (Kopffoto) | BR-05, 1280 | 900 × 675 | 555 × 416 | 0,81× | **Originalfoto** ist nur 900 px breit |
| `toastscheibe-quadrat.jpg` | BR-05, 1280 | 675 × 675 | 377 × 377 | 0,90× | **Originalfoto** ist nur 675 px |

- Video /mehl/: `muehle-windotter.mp4` 3,45 MB, `preload="none"`. Es wird erst nahe am Bildschirm geladen, steht bei 1280 aber schon im ersten Bild. Das Poster ist JPEG mit 73 KB. Beides ist Valentins Material, siehe P5.

## 3. Kontrast

Methode: axe (WCAG 2.2 AA, `scripts/check-pages.mjs`) auf allen 13 Seiten in beiden Breiten. Dazu eine eigene Rechnung für jeden sichtbaren Textknoten: gegen den nächsten deckenden Hintergrund oder das dunkelste Betonpixel (#9b9a98). Diesmal habe ich die Deckkraft eingerechnet (der Test im Repo überspringt Text unter 0,99 Deckkraft) und SVG-Text über `fill` geprüft. Zustände: Menü offen, Rezeptzeile mit Fokus, Werkzeugwand, FAQ-Reiter 2 und 4, FAQ-Filter, FAQ-Blatt am Handy, Mengenwahl offen, Zeitplan, Laib-Blatt, Stückliste-Blatt am Handy, Mehl-Finder, Tabelle, Speisekarte, Starter-FAQ offen.

- axe: **0 Verstöße** auf allen Seiten. `color-contrast` steht wegen der Betontextur auf „needs review“, das war erwartet.
- Eigene Rechnung, Grundzustand: **kein Fehler**. Die Treffer auf Gusseisen-Text (`background-clip: text`) sind Messartefakte meines Skripts. Diesen Fall prüft `tests/accessibility.spec.ts` richtig gegen den Elternhintergrund. Dasselbe gilt für `bag__name` auf dem Etikettfeld der Mehltüte.

| # | Element | Seite | Wert | nötig | Einordnung |
| --- | --- | --- | --- | --- | --- |
| C1 | leer gefilterter FAQ-Reiter: `.lessons-tab__name` (30 px), `.lessons-tab__count` „0 fragen“ (10 px), Nummer | /, 1280 + 390, sobald ein Filter einen Reiter leert | 2,22:1 (Deckkraft 0,35) | 3 / 4,5 | Fehler, siehe Fixliste |
| – | Pfeil „←“ mit Deckkraft 0,3 (Startseite, FAQ-Blatt am Handy) | / | 1,8 bis 2,0:1 | – | `aria-hidden`, Zierde, ausgenommen |

## 4. Tastatur

Methode: Auf jeder Seite einmal Tab bis zum Ende, bei 1280 und 390 mit reduzierter Bewegung. Für jeden Halt habe ich den Bildausschnitt mit und ohne Fokus verglichen (Pixel-Differenz), dazu Reihenfolge, Halte außerhalb des Bildes und Fallen geprüft. Danach eigene Abläufe für jedes Bedienelement.

| Prüfung | Ergebnis |
| --- | --- |
| Erster Halt | überall „Zum Inhalt“. Enter, dann Tab: der nächste Halt liegt in `<main>` (alle 13 Seiten, beide Breiten) |
| Fallen | keine. Auf jeder Seite verlässt der Fokus am Ende die Seite |
| Fokus sichtbar | jeder Halt mit sichtbarer Änderung. Einzige Auffälligkeit (Werkzeugwand, Radio `visually-hidden`): die Sucherecken sitzen am Label, per Bild bestätigt |
| Menü „rezepte +“ (1280, 390) | Enter öffnet, `aria-expanded=true`, Fokus bleibt 25 Tabs lang im Menü, Shift+Tab geht rückwärts, Esc schließt, Fokus zurück auf „rezepte +“ |
| FAQ-Laborbuch 1280 | Reiter mit wanderndem `tabindex` (0/−1). → wechselt Reiter und Fokus, Home und End gehen. Tab führt in die Fragenliste. Enter auf eine Frage setzt `aria-current`, danach kommen „Vorherige Frage“ und „Nächste Frage“ |
| FAQ-Blatt 390 | Enter auf eine Frage öffnet das `<dialog>`, der Fokus steht auf „schließen ×“ und bleibt im Blatt. Esc schließt, der Fokus geht zurück auf die Frage |
| Varianten / Plan | `aria-pressed` wechselt, die URL bekommt `?plan=tag`, der Fokus bleibt |
| Menge | „andere menge“ `aria-expanded=true`, dann 0,5× bis 2×, Enter setzt `&menge=1.5` |
| Schritt-Karussell | Enter, ←/→, Home und End wechseln die Position (1/8 ↔ 8/8) |
| Zeitplan-Leiste | keine Bedienelemente (nur Anzeige), richtig so |
| Stückliste-Blatt 390 | Enter auf die Leiste öffnet, Fokus im Blatt. Esc schließt, der Fokus geht zurück auf die Leiste |
| Krume ansehen (/mehl/ 390) | Enter öffnet das Overlay, Fokus auf „Schließen“. Esc schließt, der Fokus geht zurück auf den Knopf |
| Backmodus (390 → 844 × 390 quer) | öffnet beim Drehen, Fokus auf der Schrittgruppe, ←/→ auf der Gruppe blättern. Esc schließt, **der Fokus landet aber auf `body`** (K3) |
| Reihenfolge | folgt dem Bild, mit einer Ausnahme auf den Rezeptseiten bei 1280: nach Varianten und „welches mehl“ kommt erst die Stückliste links (ST-00, andere menge, Noch Fragen?), dann zurück nach oben zum Plan-Schalter (etwa 1000 px Sprung). Am Handy steht die Stückliste-Leiste nach „PDF laden“ und vor dem Footer, gut so |

**K1. Fokus außerhalb des Bildes** (bei 1280 × 800)
- „Noch Fragen? →“ (`a[href="/#gelernt"]`) in der klebenden Stückliste (`aside`, `position: sticky; top: 24px`) auf BR-03, BR-04 und BR-05. Die Spalte ist höher als das Fenster (BR-03: 867 px bei 800 px Fenster), deshalb kann der Browser den Link nicht ins Bild scrollen. Beim Fokus steht er bei y = 833 bis 987. BR-01 passt (749 px).
- Das verletzt WCAG 2.4.11 (Fokus nicht verdeckt). Lösbar nur über das Layout, also für Valentin bzw. nach H's Responsive-Durchgang.

---

## Fixliste

### (a) Unsichtbar, kann ein Agent einbauen

| # | Was | Datei / Änderung | Gewinn | Aufwand |
| --- | --- | --- | --- | --- |
| P1 | `sheet-flour.avif` (113 KB) und `sheet-kraft.avif` (81 KB) sind größer als ihr WebP (99 / 72 KB). Neu als AVIF q70: 45 / 46 KB. Mittlere Pixelabweichung zur jetzigen AVIF 1,48/255, also kleiner als die Abweichung, die das WebP-Fallback heute schon hat (1,51 / 1,71) | `public/assets/textures/sheet-flour.avif` und `sheet-kraft.avif` mit sharp aus der jetzigen AVIF neu kodieren (`avif({ quality: 70, effort: 7 })`, so gemessen), dazu `src/aesthetik/nacht/texturen/make-textures.mjs` für beide `quality: 80` → `70`, damit ein neuer Lauf es nicht zurückdreht. Das Skript schreibt nach `src/aesthetik/nacht/texturen/assets/`, die Kopie in `public/` mitziehen. **Vorher A/B-Bild** eines Blattes bei 1512 und 390 (`scripts/aesthetik-compare.mjs`). Wenn ein Unterschied sichtbar ist, wird es (b) | −68 KB jede Seite, −35 KB mehr auf Rezeptseiten; LCP der Rezeptseiten (Laib-Blatt) früher | 30 min |
| P2 | Punktdaten als `application/octet-stream`: Laib 391 KB, Filme sieb 170, krume 124, schnitt 77, starter 67 KB. GitHub Pages komprimiert diesen Typ nach meinem Stand nicht. gzip spart 18 bis 35 % (Laib 391 → 288 KB) | Build-Schritt legt `*.bin.gz` ab. In `src/components/OvenSpringLoaf.astro` (`fetchDots`) und `src/components/StippleFilm.astro` (`fetchFilm`) `response.body.pipeThrough(new DecompressionStream('gzip'))` lesen, mit Fallback auf `.bin`. `src/lib/loafHole.ts` liest weiter das Original. Alternativ nach dem Livegang mit `curl -sI -H 'Accept-Encoding: gzip' …/loaf-oven-spring.bin` prüfen, ob Pages schon zippt. Dann entfällt der Punkt | −100 KB Startseite, −30 bis −50 KB /mehl/ und Rezepte | 1 h |
| C1 | Leer gefilterter FAQ-Reiter mit 2,2:1. Er bleibt bedienbar und gilt deshalb nicht als „inaktiv“ | `src/lib/homeLessons.ts` (`applyFilter`, bei `data-lessons-empty`): zusätzlich `aria-disabled="true"` setzen und den Reiter bei Pfeiltasten überspringen bzw. nicht wählbar machen. Damit ist er formal inaktiv und von 1.4.3 ausgenommen. Das Aussehen bleibt gleich | AA-konform | 30 min |
| K3 | Backmodus: nach Esc oder „zur seite“ steht der Fokus auf `body` | `src/lib/bakeMode.ts` `leave()`: nach `dialog.close()` den Lesezeichen-Knopf der Zeile des aktuellen Schritts fokussieren (`row.querySelector('button')?.focus({ preventScroll: true })`) | Fokus geht nicht verloren | 15 min |
| P7 | Rezept-HTML BR-01 bis BR-04 hat 125 bis 139 KB gzip (bis 670 KB roh). Davon sind 500 KB SVG, 117 KB davon exakte Doppelungen (alt: N4 in `technik-check.md`) | gleiche Schrittzeichnungen einmal als `<symbol>` ablegen und mit `<use>` wiederholen: `src/components/StepDrawings.astro`, `src/lib/stepDrawings.ts`. Danach Vergleichsbilder | −20 bis −40 KB gzip je Rezept | 2–4 h |

Optional, erst nach P1 und mit echtem Lighthouse: `<link rel="preload" as="image" type="image/avif">` für die LCP-Textur (Rezepte: `sheet-flour`, Starter: `ink-iron`) in `src/layouts/BaseLayout.astro`. In der Simulation bringt das 1,1 s LCP, kostet aber 0,4 bis 0,6 s FCP. Deshalb jetzt nicht empfohlen.

### (b) Würde das Aussehen ändern: für Valentin

| # | Was | Vorschlag |
| --- | --- | --- |
| K1 | Fokus auf „Noch Fragen? →“ unter dem Fensterrand (BR-03/04/05, 1280 × 800), weil die klebende Stückliste höher ist als das Fenster | Stückliste nur kleben lassen, wenn sie ins Fenster passt (`@media (min-height: …)` oder `max-height: calc(100vh - 48px)` mit eigenem Scrollen), oder „Noch Fragen?“ aus der Spalte nehmen. Mit H abstimmen (Responsive) |
| P5 | Mühlen-Video lädt bei 1280 sofort 3,45 MB. Poster JPEG 73 KB | Dein Material: neu kodieren auf 720 px, etwa 1 Mbit/s (≈ 1,2 MB). Poster als WebP (≈ 25 KB). Offen seit S3 |
| P6 | LCP 4,6 bis 4,9 s (simuliert) auf Startseite 390 und /mehl/ 1280 durch das Einblenden der großen Überschrift | Gestaltung. Nur wenn Lighthouse am echten Gerät „rot“ zeigt: Reveal kürzer oder erst nach dem ersten Bild starten |
| B1 | PDF-Vorschau-Bilder (794 px) und 404-Laib (785 px) bei 1280 mit DPR 2 nur 0,72× bis 0,77×, also leicht weich auf Retina | in doppelter Größe bauen (`srcset` 1×/2×). Das Bild wird schärfer, also eine sichtbare Änderung. Kosten: etwa +80 KB je Rezept, aber lazy |
| B2 | BR-05: Kopffoto (900 px) und Toastscheibe (675 px) sind kleiner als für Retina nötig (0,81× / 0,90×) | Grenze der Originalfotos `src/assets/photos/toast.jpg` und `toastscheibe-quadrat.jpg`. Wenn gewünscht, die Fotos größer exportieren und `npm run fotos` laufen lassen. Ich habe nichts angefasst |
| K2 | Rezeptseiten 1280: Tab geht nach den Varianten erst durch die Stückliste, dann zurück nach oben zum Plan-Schalter | Reihenfolge im DOM ändern (Stückliste nach dem Plan) bei gleicher Grid-Position. Das sieht gleich aus, berührt aber Layout und Sticky. Erst nach H, mit Vergleichsbild |

### Weiter offen aus `technik-check.md` (nicht neu geprüft)

N1 („foto folgt“ im Linknamen der Rezeptzeilen BR-04/06/07, im Tab-Lauf bestätigt) und N3 (Ansage nach dem FAQ-Filter: Es gibt jetzt `aria-live` am Antwortfeld, eine Zählansage fehlt weiter).

## Mess-Skripte

Liegen nur in der Arbeitskopie `$TMPDIR/pf/pf-tools/` (nicht im Repo): `throttled.mjs` (4G-Simulation, `PF_PRELOAD`, `PF_BLOCK`), `images-contrast.mjs`, `contrast-states.mjs`, `tabwalk.mjs` (Fokus-Pixelvergleich), `widgets.mjs`, `resources.mjs`, `realsize.mjs`. Rohdaten: `$TMPDIR/pf/pages.json` (`scripts/check-pages.mjs`), `$TMPDIR/pf/pf-tools/*.json`. Die Kopie kann nach der Fix-Runde weg: `rm -rf $TMPDIR/pf`.
