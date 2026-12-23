# Generalprobe 2 vor dem Livegang

Stand: 2026-12-23, Agent GP2 (Opus). Geprüft auf `design/aesthetik` bei `481a5233` (alle Änderungen von heute: Hände v2, FAQ als aufgeschlagenes Buch, Starterseite ohne Fragenliste, K1–K6, Morgenpunkte 1–6, mb-Rest, Equipment-Blatt, Überlappungs-Fixes). Gearbeitet in eigenen Kopien unter `$TMPDIR/gp2` (`git archive`), Vergleichsstand `ac1aab2e` (Morgenbericht) in einer zweiten Kopie. Nichts gepusht, nichts deployt, GitHub nicht angefasst.

## Ergebnis

**Bereit.** Die Seite baut für `https://ph4-sauerteig.de/` sauber und ohne Warnung. Alle Links und alle 150 PDFs gehen, die 404 greift. Kein „entwurf“, kein TODO, keine Testseite und keine Ästhetik-Auswahl im Ergebnis, auch nicht in den PDFs. Die neuen Punkte von heute wirken im gebauten Ergebnis.

Gefunden habe ich drei veraltete Tests, alle auf Ästhetik-Testseiten, nicht auf der Seite. Sie erwarteten noch den Stand von heute Morgen; die Änderungen dahinter hast du freigegeben. Korrigiert in `fix(gp2): …` (`275bd627`). An der Seite, an Texten und am Design ist nichts geändert.

## Prüfungen

| Prüfung | Ergebnis |
|---|---|
| `npm ci` (Netz zu registry.npmjs.org, eigener leerer Cache, frische Kopie) | läuft, Exit 0 |
| `npm run check` | 0 Fehler, 0 Warnungen, 0 Hinweise |
| `npm run test:content` | alle Fehlerfälle werden wie gewollt abgelehnt, Exit 0 |
| `npm run build` mit `PH4_SITE=https://ph4-sauerteig.de`, `PH4_BASE=/` | Exit 0; im Log kein `does not fit`, `failed`, `error`, `warn` |
| Build mit Basis `/ph4/` | Exit 0, Log sauber, 150 PDFs, `check-links` 0 kaputt |
| `npm run build:aesthetik` | Exit 0, Log sauber (in einer Kopie ohne `dist/` nur der erwartete Hinweis „dist/ is missing“) |
| Lösch-Schritt `rm dist/assets/grade-sprite.jpg` | Datei war da, gelöscht |
| PDFs | **150**, alle mit `%PDF-`-Kopf und `%%EOF`, keins unter 10 KB |
| `check-links.mjs dist --base / --site https://ph4-sauerteig.de` | 174 HTML-Dateien, 2138 interne Verweise, 63 Anker: **0 kaputt**. Nur der Hinweis „no web manifest (optional)“ wie bisher |
| PDF-Links | Im Browser jede Kombination aus Variante, Plan und Menge auf allen 7 Rezepten aufgerufen: 150 Kombinationen, 150 verschiedene PDF-Adressen, **jede Datei da** |
| 404 | `/gibt-es-nicht/`, `/rezepte/gibt-es-nicht/`, `/mehl/x/y/z`, `/aesthetik/`, `/test/`, `/starter/fragen/`: Status 404, „Diese Seite ist nicht aufgegangen.“, `noindex`, keine Anfrage schlägt fehl |
| `robots.txt` | `Allow: /`, `Sitemap: https://ph4-sauerteig.de/sitemap-index.xml` |
| Sitemap | 11 Seiten, alle mit `https://ph4-sauerteig.de/`. Impressum, 404, `/og/`, `/pdf/` sind nicht drin |
| canonical, `og:url`, `og:image` | auf allen 11 Seiten absolut mit der Domain, alle 10 OG-Bilder vorhanden (1200 × 630). Impressum und 404: `noindex`, ohne canonical |
| Favicons | `/favicon.ico`, `/favicon.svg`, `/apple-touch-icon.png`: absolut, Dateien da |
| „entwurf“ im Ergebnis (HTML, JS, CSS, XML, TXT, JSON) | **keins** |
| „TODO“ im Ergebnis | **keins im Text.** Nur Code wie bisher: der reguläre Ausdruck, der ein `TODO(valentin):`-Präfix entfernt, und der Klassenname `parts-list__todo` |
| Testseiten, Ästhetik-Auswahl | kein `/aesthetik/`, kein `/test/`, kein `?stil=`, kein `AESTHETIK`-Markup |
| PDF-Text (pdfjs, alle 150) | kein TODO, kein „entwurf“, kein `localhost`/`ph4.test`/`example.org`, keins ohne Text |
| Private Dateien | keine Source-Maps, keine `.md`/`.ts`/`.mjs`, kein `.DS_Store`, kein `/Users/`, kein `valentinstoll.github.io`, keine Rohnotizen |
| Größe | 59 MB, 660 Dateien (Pages-Grenze 1 GB) |
| Workflow `.github/workflows/deploy.yml` | nur `workflow_dispatch`; Ablauf `npm ci` → Chromium → `check` → `test:content` → `build` → Sprite löschen → Upload, wie in `docs/livegang.md` beschrieben |

## Neue Punkte von heute im gebauten Ergebnis

| Punkt | Ergebnis |
|---|---|
| Teilen-Titel der Startseite | `og:title` „pH4 Sauerteig-Rezepte“ |
| Vorschaubild Starter | Schild ohne „gefüttert“ (Bild angesehen: mehl, fütterung, rhythmus, lagerung) |
| `viewport-fit=cover` | auf allen Seiten im Kopf |
| Mühlen-Video | lädt nichts, bevor es im Blick ist (`mb-entscheidungen`, grün) |
| Startseiten-Titel am Handy | steht sofort, ohne Reveal (`mb-entscheidungen`, grün) |
| Starterseite ohne Fragenliste | kein `#fragen-zur-seite`, kein „Noch Fragen?“-Kasten dort; kein Link auf `#fragen-zur-seite` oder `/#fragen-starter`. Die Rezepte verlinken `/#gelernt` |
| 21 FAQ-Anker | jeder `#frage-…` frisch geladen in allen 6 Projekten (Desktop, Laptop, Handy, je mit und ohne Bewegung), zweimal: genau seine Antwort sichtbar, im Bild, die richtige Zeile markiert |

## Volle Test-Suite (Domain-Build, mit `dist-aesthetik/`)

Diesmal lag auch `dist-aesthetik/` in der Kopie, die Ästhetik-Specs liefen also mit (bei Generalprobe 1 übersprungen).

Lauf 1: 8789 Tests, **6697 bestanden, 19 fehlgeschlagen**, 2073 übersprungen, 23,9 min.

- 18 der 19 waren drei Tests auf Ästhetik-Testseiten, in jedem Projekt. Alle drei liefen auf `ac1aab2e` grün, kamen also von heute, und waren veraltete Erwartungen:
  - `aesthetik-2309.spec.ts:47` (Fokus-Ecken): Der FAQ-Umbau hatte den Test vom Starter-FAQ auf den „Noch Fragen?“-Kasten eines Rezepts umgestellt. Der Kasten ist aber ein `.viewfinder`-Knopf; dessen Ecken bleiben stehen und wandern per Übergang, die Animation `viewfinder-in` läuft dort nie (`focus.css`, schon immer so). Jetzt misst der Test an einem einfachen Textlink des Rezepts.
  - `nacht-details.spec.ts:76` (N9-01): Im Zustand „heute“ zeigt die Testseite das Schild der Seite; dort steht seit `abd13dd9` „gefüttert“ (deine Entscheidung). Erwartung angepasst.
  - `nacht-zwanzig-prozent.spec.ts:163` (Z-03): Seit K4 bricht die Seite den Schritttext selbst mit `text-wrap: pretty` um (freigegeben: „die ausgeglichenen Umbrüche passen“), ohne Hebel bleibt es also `pretty`. Erwartung angepasst.
- Der 19. war `nacht-handy.spec.ts:151` (Testseite, Zeitüberschreitung): allein fiel er in einem anderen Projekt aus, auf `ac1aab2e` ebenso. Bekannter Wackler auf einer Testseite.

Lauf 2 (nach der Korrektur, volle Suite, gleiche Umgebung): 8789 Tests, **6712 bestanden, 4 fehlgeschlagen**, 2073 übersprungen, 23,9 min. Die drei korrigierten Tests sind grün. Die vier roten sind bekannte Wackler, keiner von heute:

- `schedule:391` (Laptop) und `tag-swing:143` (Handy): allein dreimal grün.
- `reveal:76` (reduzierte Bewegung) und `nacht-handy:151` (Testseite, reduzierte Bewegung): auch allein immer wieder rot, auf `ac1aab2e` ebenso, also schon vor heute. Bei `reveal:76` zählt der Test direkt nach dem Laden die laufenden Animationen; das sind die 0,01-ms-Reste der globalen Regel für reduzierte Bewegung, sichtbar bewegt sich nichts. Vorschlag für später (nur Test): vor dem Zählen warten, bis die Liste leer ist. Nicht geändert, weil es nicht von heute kommt.

Wichtig für jeden weiteren Lauf: die Suite gegen den Domain-Build mit `PH4_SITE=https://ph4-sauerteig.de PH4_BASE=/` starten. Ohne diese Variablen fallen `icons:102` (erwartet das `og:image` der lokalen Adresse) und `aesthetik-infra:83` (vergleicht mit dem Manifest des lokalen Builds) aus; das ist so gewollt und kein Fehler.

## Die nachgefragten Fehlschläge

Jeder Test dreimal auf HEAD und dreimal auf `ac1aab2e`, alle Projekte:

| Test | HEAD | `ac1aab2e` | Urteil |
|---|---|---|---|
| `nacht-bewegung:118` (n5-02c, Testseite) | 1 von 3 rot (Desktop, Balkenende 1,45 px statt < 1) | 2 von 3 rot (Laptop) | Wackler, schon vor heute; nur Testseite |
| `reveal:128` (Sweep ohne lange Tasks) | grün; in Lauf 1 grün | grün | Wackler unter Last |
| `reveal:76` (reduzierte Bewegung) | 1 von 3 rot (3 laufende Animationen) | 2 von 3 rot | Wackler, schon vor heute. Die gezählten Animationen sind 0,01-ms-Reste der globalen Regel für reduzierte Bewegung (Schriftwechsel am Titel, das Einrücken der Antwort), nichts davon sichtbar |
| `transition:542` | grün | grün | Wackler unter Last |
| `einbau-e4:253` | grün | grün | Wackler unter Last |
| `schedule:66`, `schedule:391` | grün | grün | Wackler unter Last |
| `tool-wall:237` | grün | grün | Wackler unter Last |
| `anpassung-a1:114` | grün | grün | Zeitüberschreitung unter Last |

Keiner davon ist von heute verursacht, keiner zeigt einen Fehler der Seite. Nichts geändert.

## Was behoben ist

`fix(gp2): three test-page specs follow today's approved changes` (`275bd627`), nur Tests: `tests/aesthetik-2309.spec.ts`, `tests/nacht-details.spec.ts`, `tests/nacht-zwanzig-prozent.spec.ts`. Alle drei Dateien laufen danach grün (168 bestanden, 24 übersprungen). Da an der Seite nichts geändert ist, braucht das Manifest des normalen Builds kein Update.

## Ansehen

Der geprüfte Domain-Build liegt in `/tmp/claude-501/gp2/head/dist`. Im eigenen Terminal (die Sandbox hier darf keinen Port öffnen):

```sh
cd /tmp/claude-501/gp2/head && npx astro preview
```

Dann `http://localhost:4321/` öffnen.

## Offen für dich

1. **Live schalten:** die Schritte 4 bis 7 in `docs/livegang.md`, „Domain“. Vorher `main` per Fast-Forward nachziehen und nur `main` pushen.
2. **`docs/livegang.md` ist an zwei Stellen veraltet** (kein Fehler, nur die Notiz; die Datei hat dieser Agent nicht angefasst): Die Adresse im PDF gibt es seit dem Zeichnungsblatt A nicht mehr, und die Größe ist heute 59 MB statt 80 MB.
3. **Nicht prüfbar hier:** Node 22 (lokal Node 26) und Chromium für Linux mit `--with-deps`. Beim ersten echten Lauf darauf achten, dass `npm ci` und `npx playwright install` grün sind.
