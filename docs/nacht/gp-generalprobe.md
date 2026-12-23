# Generalprobe vor dem Livegang (Nachtplan Punkt 10)

Stand: 2026-12-23, Agent GP (Opus). Geprüft auf `design/aesthetik` bei `f0326bb4` (nach dem Umschreiben der Geschichte). Gearbeitet in einer frischen Kopie `$TMPDIR/gp`, einem `git clone --no-local`. Der Baum ist also genau das, was committet ist, mit voller Geschichte wie bei `fetch-depth: 0` im Workflow. Nichts gepusht, nichts deployt, GitHub nicht angefasst.

## Ergebnis

**Bereit.** Die Seite baut für `https://ph4-sauerteig.de/` sauber und ohne Warnung. Alle Links und alle 150 PDFs gehen, die 404 greift an der Wurzel. Kein „entwurf“, kein TODO, keine Testseite und keine Ästhetik-Auswahl im Ergebnis, auch nicht in den PDFs.

Gefunden habe ich zwei Fehler, beide nur in den Tests, nicht auf der Seite. Beide sind behoben (siehe unten). Der Deploy-Workflow startet Playwright nicht, er war also nie betroffen.

## Prüfungen

| Prüfung | Ergebnis |
|---|---|
| `npm ci` (Netz zu registry.npmjs.org, eigener leerer Cache) | läuft |
| `npm run check` | 0 Fehler, 0 Warnungen, 0 Hinweise |
| `npm run test:content` | alle Fehlerfälle werden wie gewollt abgelehnt, Exit 0 |
| `npm run build` mit `PH4_SITE=https://ph4-sauerteig.de`, `PH4_BASE=/`, `PLAYWRIGHT_BROWSERS_PATH=.playwright-browsers` | Exit 0; im Log kein `does not fit`, `failed`, `error`, `warn` |
| Lösch-Schritt `rm dist/assets/grade-sprite.jpg` | Datei war da, gelöscht |
| PDFs | **150**, alle mit `%PDF-`-Kopf und `%%EOF`, keins unter 10 KB |
| `check-links.mjs dist --base / --site https://ph4-sauerteig.de` | 174 HTML-Dateien, 2139 interne Verweise, 64 Anker: **0 kaputt**. Hinweis „no web manifest (optional)“ wie bisher |
| PDF-Links | Im Browser jede Kombination aus Variante, Plan und Menge auf allen 7 Rezepten durchgeklickt (bei BR-02 alle 4 Achsen-Kombinationen): 150 Kombinationen, 150 verschiedene PDF-Adressen, **jede Datei da**, kein PDF bleibt unerreichbar |
| 404 | `/gibt-es-nicht/`, `/rezepte/gibt-es-nicht/`, `/mehl/x/y/z`, `/aesthetik/`, `/test/`: Status 404, „Diese Seite ist nicht aufgegangen.“, `noindex`, alle Bilder laden, keine Anfrage schlägt fehl. `404.html` nutzt nur absolute Pfade |
| CNAME | keine Datei, so gewollt (Workflow und `docs/livegang.md`: bei einem Actions-Deploy ignoriert GitHub sie) |
| `robots.txt` | `Allow: /`, `Sitemap: https://ph4-sauerteig.de/sitemap-index.xml` |
| Sitemap | 11 Seiten, alle mit `https://ph4-sauerteig.de/` (Start, Datenschutz, Mehl, Starter, BR-01 bis BR-07). Impressum, 404, `/og/`, `/pdf/` sind nicht drin |
| canonical, `og:image` | auf allen 11 Seiten absolut mit der Domain, alle OG-Bilder vorhanden. Impressum und 404: `noindex`, ohne canonical |
| Favicons | `/favicon.ico`, `/favicon.svg`, `/apple-touch-icon.png`: absolut, Dateien da |
| „entwurf“ im Ergebnis (HTML, JS, CSS, XML, TXT) | **keins** |
| „TODO“ im Ergebnis | **keins im Text.** Nur Code: ein regulärer Ausdruck in einem Skript, der ein `TODO(valentin):`-Präfix entfernt, und der CSS-Klassenname `parts-list__todo`. Beides sieht niemand |
| Sichtbarer Text nach jedem Klick (alle Rezept-Kombinationen, 1280) | kein TODO, kein „entwurf“ |
| Testseiten, Ästhetik-Auswahl | kein `/aesthetik/`, kein `/test/`, kein `?stil=`, kein `AESTHETIK`-Markup, kein Verweis darauf |
| PDF-Text (pdfjs, alle 150) | kein TODO, kein „entwurf“, kein `localhost`/`ph4.test`/`example.org`, keins ohne Text |
| Private Dateien | keine Rohnotizen (auch nicht in der Geschichte), keine Source-Maps, keine `.md`/`.ts`/`.mjs`, kein `.DS_Store`, kein `/Users/`, kein `valentinstoll.github.io` |
| Größe | 60 MB, 660 Dateien (Pages-Grenze 1 GB) |
| Volle Playwright-Suite | siehe nächster Abschnitt |

### Was außer den echten Seiten ausgeliefert wird

- `/og/<seite>/` (11): Vorlagen für die Vorschaubilder, alle `noindex`, nicht in der Sitemap.
- `/pdf/<blatt>/` (150): Druckvorlagen der PDFs, alle `noindex`, nicht in der Sitemap; dazu die 150 PDFs und die Vorschaubilder.
- `/impressum/` und `/404.html`: echte Seiten, `noindex`.
- `icon-512.png`: gebaut, aber nirgends verlinkt (wie bisher, harmlos).

## Volle Test-Suite

Lauf 1 (vor der Korrektur): 8483 Tests, **5618 bestanden, 212 fehlgeschlagen**, 2653 übersprungen, 17,5 min.

- 210 davon waren Ästhetik- und Nacht-Testseiten-Specs. Ursache: `tests/aesthetik-fixtures.ts` setzte das Überspringen ohne `dist-aesthetik/` als `beforeEach` auf oberster Ebene. Playwright hängt so einen Haken nur an die erste Testdatei, die das Modul in einem Worker lädt. Alle späteren Dateien liefen deshalb gegen den normalen Build und scheiterten. Das fällt nur auf, wenn `dist-aesthetik/` fehlt, also in jeder frischen Kopie.
- `bugs-k.spec.ts:152` (mobile, mobile-reduced): Der Test maß auch die versteckten FAQ-Themen. Auf dem Handy nehmen sie seit den HP-Korrekturen keinen Platz mehr ein und haben Abstand 0. Die sichtbaren Zeilen stehen alle in einer Spalte. Der Fehler lag also im Test. `design.spec.ts` war schon so angepasst, dieser Test war übersehen.
- Die übrigen Fehlschläge waren bekannte Wackler und liefen allein grün: `tag-swing:143`, `faq-accordion:131` (Handy), `reveal` (2), `fehlersuche-fq` (1).

Nach der Korrektur liefen alle 33 betroffenen Spec-Dateien allein noch einmal: alle grün bis auf `bugs-k:152`, das nach der zweiten Korrektur ebenfalls grün ist.

Lauf 2 (nach beiden Korrekturen, volle Suite): 8483 Tests, **5427 bestanden, 1 fehlgeschlagen**, 3055 übersprungen, 13,3 min. Der eine Fehlschlag ist der bekannte Wackler `faq-accordion:131` (Handy); allein dreimal hintereinander grün. Mehr Tests werden jetzt übersprungen (3055 statt 2653), weil die Ästhetik-Specs ohne `dist-aesthetik/` nicht mehr gegen den falschen Build laufen. Sonst ist die Suite grün.

## Was behoben ist

`fix(gp): …` (`092962c5`), nur Tests:

- `tests/aesthetik-fixtures.ts`: Das Überspringen ist jetzt eine automatische Fixture und greift in jeder Datei.
- `tests/bugs-k.spec.ts`: B-096 misst nur Zeilen, die Platz einnehmen, wie `design.spec.ts`.

An der Seite, an Texten und am Design ist nichts geändert.

## Offen für dich

1. **Live schalten:** die Schritte 4 bis 7 in `docs/livegang.md`, „Domain“ (Custom domain eintragen, Workflow von `main` starten, „Enforce HTTPS“, prüfen). Vorher `main` per Fast-Forward nachziehen und nur `main` pushen.
2. **`docs/livegang.md` ist an einer Stelle veraltet:** Dort steht, die Adresse im PDF komme nur mit `PH4_SITE`. Seit dem Zeichnungsblatt A (einbau-e3, deine Wahl) steht keine Adresse mehr im PDF. Das ist so gewollt und kein Fehler, nur die Notiz stimmt nicht mehr.
3. **Nicht prüfbar hier:** Node 22 (lokal läuft Node 26) und Chromium für Linux mit `--with-deps`. Beim ersten echten Lauf darauf achten, dass `npm ci` und `npx playwright install` grün sind.
4. **Ästhetik-Tests ohne `dist-aesthetik/`:** Sie werden jetzt überall übersprungen. Wer sie laufen lassen will, braucht vorher `npm run build:aesthetik`.
