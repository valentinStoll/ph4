# Livegang-Generalprobe

Stand: 2026-12-22, Agent G (Opus). Geprüft auf `design/aesthetik` bei Commit `978b351`. Gearbeitet in einer eigenen Kopie: `$TMPDIR/g-probe` (= `/tmp/claude-501/g-probe`, ein `git clone` mit voller Geschichte, damit das „stand“-Datum wie im Workflow aus `git log` kommt). Am Repo wurde nichts geändert außer diesem Dokument. Nichts gepusht, nichts deployt, GitHub nicht angefasst.

Baut auf `docs/livegang.md` (LG) und `docs/technik-check.md` (TS) auf.

## Ergebnis in einem Satz

Die Seite würde technisch sauber live gehen. Was blockiert, sind Inhalte und Entscheidungen von dir: Impressum, Mailadresse, Datenschutz-Ergänzungen, die 12 „entwurf“-Texte und die Frage, wie das Repo öffentlich wird.

## Kurzfassung

| Prüfung | Ergebnis |
|---|---|
| `npm ci` (frischer Cache, Netz zu registry.npmjs.org) | läuft, 292 Pakete in 8 s |
| `npm run check` | 0 Fehler, 0 Warnungen, 0 Hinweise (441 Dateien) |
| `npm run test:content` | alle Fehlerfälle werden wie gewollt abgelehnt, Exit 0 |
| `npm run build` für `https://valentinstoll.github.io/ph4/` | läuft, 150 PDFs, **3 Vite-Warnungen** (siehe B1, harmlos) |
| `npm run build` für eigene Domain (`https://brot.example.com/`, Basis `/`) | läuft, 150 PDFs, keine Warnung |
| Links (`check-links.mjs`, beide Builds) | 173 HTML-Dateien, 28 773 interne Verweise, 59 Anker: **0 kaputt** |
| canonical, og:url, og:image | überall absolut und richtig, mit `/ph4/` |
| 404 | greift auch bei tiefen Pfaden, alle Bilder und Links laden unter `/ph4/` |
| Sitemap, robots.txt | richtig (11 Seiten, keine Test-, PDF-, OG- oder Ästhetik-Seiten) |
| Private Dateien | keine Rohnotizen, keine Source-Maps, keine lokalen Pfade, keine Mailadresse im Ergebnis |
| Sichtbares TODO | **keins**, auch nicht nach Klick auf alle Knöpfe aller Rezepte (1280 und 390) |
| „entwurf“ | 12, unverändert seit LG (Start 3, Mehl 8, Starter 1) |
| Lighthouse Barrierefreiheit | **100** auf allen 6 geprüften Seiten, Handy und Desktop |

## 1. Build wie im Workflow

Der Workflow (`.github/workflows/deploy.yml`) macht: `npm ci`, Chromium installieren, `npm run check`, `npm run test:content`, `npm run build`, dann `dist/test` und `dist/assets/grade-sprite.jpg` löschen und hochladen. Ohne Eingaben setzt er `PH4_SITE=https://valentinstoll.github.io` und `PH4_BASE=/ph4/` (Besitzer klein geschrieben, Repo-Name als Pfad).

Genau das habe ich in der Kopie nachgestellt, mit denselben Variablen und `PLAYWRIGHT_BROWSERS_PATH=.playwright-browsers`. Der Lösch-Schritt hat funktioniert (beide Pfade gab es).

Unterschiede zum echten Lauf:

- **Node-Version:** lokal Node 26.3.1, im Workflow Node 22. Astro 7.5 verlangt Node ≥ 22.23.4. `setup-node` holt die neueste 22er-Version, das sollte reichen. Prüfen konnte ich Node 22 hier nicht.
- **Chromium:** lokal aus `.playwright-browsers` (Mac), im Workflow frisch für Linux. Gleiche Playwright-Version, also gleiche Chromium-Version.
- `npm ci` lief mit Netz und leerem Cache, also wie auf GitHub. Hinweis von npm: `fsevents` hat ein Install-Skript, das nicht freigegeben ist. Das betrifft nur den Mac, auf Linux wird es gar nicht installiert.

### B1. Drei Vite-Warnungen nur im `/ph4/`-Build (sollte)

```
/ph4/assets/wear-fine.png referenced in /ph4/assets/wear-fine.png didn't resolve at build time
/ph4/assets/wear-coarse.png … (gleich)
/ph4/assets/paper-fine.jpg … (gleich)
```

- Ursache: CSS mit `url('/assets/…')` auf Dateien aus `public/` (`src/styles/base.css:244`, `src/components/ObjectTag.astro:210/240`, `src/pages/index.astro:220`, `src/pages/test/texture.astro`). Vite setzt `/ph4/` davor und findet die Datei dann beim Bauen nicht.
- Folge: keine. Im Ergebnis steht richtig `url(/ph4/assets/…)`, die Dateien sind da, der Link-Check ist grün.
- Aber: Die Definition of Done verlangt „no warnings“. Im Root-Build (lokal, eigene Domain) gibt es sie nicht, deshalb hat TS sie nicht gesehen.
- Vorschlag: die Bilder relativ aus `src/` importieren oder den Pfad per `import.meta.env.BASE_URL` setzen. Aufwand 30 min. Kein Blocker.

## 2. Ausgabe so, wie GitHub Pages sie ausliefert

### Links und Kopf-Angaben

- `node scripts/check-links.mjs dist --base /ph4/ --site https://valentinstoll.github.io`: 0 kaputt. Gleich mit `--base / --site https://brot.example.com`: 0 kaputt.
- Einziger externer Link: `https://github.com/valentinStoll` (Footer).
- canonical und `og:url` je Seite absolut, z. B. `https://valentinstoll.github.io/ph4/rezepte/br-01-weizenbrot/`. Die 404 hat bewusst keine canonical und trägt `noindex`.
- `og:image` absolut, jetzt **JPEG mit 107 bis 111 KB** (TS-Befund S1 ist erledigt).
- Favicon: `favicon.ico`, `favicon.svg`, `apple-touch-icon.png`, alle mit `/ph4/`. Kein Web-Manifest (optional, `icon-512.png` wird gebaut, aber nirgends verlinkt).

### 404

Geprüft mit `https://valentinstoll.github.io/ph4/impressum/`, `/ph4/rezepte/gibt-es-nicht/` und `/ph4/mehl/x/y/z` (Antwort 404 mit `404.html`, wie GitHub Pages es macht). Überall: Überschrift „Diese Seite ist nicht aufgegangen.“, Laib, Footer. Alle Bilder, Schriften und Skripte laden, weil die 404 nur absolute `/ph4/`-Pfade nutzt. Keine JS-Fehler. Links: Start, `#rezepte`, Datenschutz, GitHub.

**`/impressum/` führt auf die 404.** Es gibt keine Impressum-Seite und keinen Link im Footer. Footer heute: `datenschutz`, `github`.

### Sitemap und robots.txt

- `sitemap-index.xml` zeigt auf `sitemap-0.xml` mit 11 Seiten: Start, Datenschutz, Mehl, Starter, BR-01 bis BR-07.
- `robots.txt` unter `/ph4/`: `Allow: /`, `Disallow: /ph4/test/`, `Sitemap: https://valentinstoll.github.io/ph4/sitemap-index.xml`. Unter `/ph4/` lesen Suchmaschinen sie nicht (nur am Host-Anfang). Mit eigener Domain wirkt sie (`Disallow: /test/`).

### Was nicht ins Ergebnis darf

- **Keine `/aesthetik/`-Seiten**, kein Verweis darauf. **Keine `/test/`-Seiten** nach dem Lösch-Schritt.
- `/og/…/index.html` (11) und `/pdf/…/index.html` (150) sind im Ergebnis. Das sind die Vorlagen für Vorschaubilder und PDFs. Alle tragen `noindex` und stehen nicht in der Sitemap. Gewollt.
- **Keine Source-Maps** (25 JS-Dateien, keine mit `sourceMappingURL`, keine `.map`-Datei).
- Keine `.md`-, `.ts`-, `.mjs`-Dateien, kein `.DS_Store`, keine HEIC/MOV.
- Kein `/Users/`, keine Mailadresse, kein `example.org`, kein `localhost` im Ergebnis.
- **Rohnotizen:** `git log --all -- content/rohmaterial-aus-chat.md` ist leer (auch mit `*rohmaterial*`). Die Datei steht in `.gitignore`. Im Ergebnis keine Datei mit dem Namen und keine einzige Folge von 10 Wörtern aus den Notizen.

### TODO

- **Sichtbar: keins.** Geprüft im Text aller öffentlichen Seiten und nach dem Klick auf jeden Knopf (Variante, Plan, Menge) auf allen 7 Rezepten, bei 1280 und 390.
- Unsichtbar, aber im Quelltext lesbar (wer „Seitenquelltext anzeigen“ öffnet, sieht es):
  - HTML-Kommentar `<!-- TODO(valentin): … -->` auf allen 7 Rezepten und dem Starter.
  - Im Rezept-Skript (`_astro/_slug_…js`) die Backzeit-Hinweise mit Präfix: `TODO(valentin): backzeit grob 10–15 min kürzer` usw. Auf der Seite wird das Präfix entfernt (`src/lib/recipeControls.ts`).
- Inhaltlich offen dazu: Diese Backzeit-Hinweise bei 0,5×, 0,75×, 1,5× und 2× sind **unbestätigte Schätzungen** (`src/content/site.ts`, `BAKE_TIME_HINTS`) und stehen ohne Markierung auf der Seite. Bitte bestätigen oder ändern.

### „entwurf“ (unverändert seit LG)

| Seite | Anzahl | Wo |
|---|---|---|
| Startseite | 3 | Mehl-Block („Alles zum Mehl“), Fragen-Einleitung („Für den Anfang …“), Frage „Welches Equipment benutze ich?“ |
| /mehl/ | 8 | Einleitung, „zuerst das mehl“, Kapitel 01 „Woher meine Mehle kommen“ (2), Mehl-Liste, Kapitel 02 „Was ich daraus backe“ (2: Kopf und „Weizenbrot T65 + T55“), Kapitel 03 „Was kannst du heute backen“ mit „ich habe zu hause“ |
| /starter/ | 1 | „So füttere ich ihn“ |

„foto folgt“: Start 3, Mehl 18, BR-02 6, alle anderen Rezepte je 2.

### Größen

Ergebnis für `/ph4/` nach dem Lösch-Schritt: **73,9 MB, 698 Dateien** (Pages-Grenze 1 GB).

| Ordner | MB |
|---|---|
| `pdf` (150 PDFs + Vorschauen + Vorlagen) | 34,3 |
| `_astro` (Bildvarianten, JS, CSS, Schriften) | 26,5 |
| `media` (Mühlen-Video) | 3,6 |
| `assets` (Texturen, Laib-Daten) | 3,5 |
| `rezepte` (HTML) | 3,0 |
| `og` | 1,2 |
| `photos` | 1,0 |

Größte Dateien: Mühlen-Video 3,5 MB, `assets/stipple-sprite.png` 1,3 MB, dann die Original-JPEGs (814, 774, 636 KB), die Rezept-HTMLs (je ca. 550 KB, gezippt ca. 115 KB), die Beton-JPEGs (je 550 KB, nur Fallback).

### Ungenutzte Dateien

Im vollen Build (vor dem Lösch-Schritt) verweist keine Seite auf diese 8 Dateien:

- die **sechs Original-JPEGs**, die TF gefunden hat: `_astro/weissbrot-4zu3….jpg` (814 KB), `mischbrot-4zu3….jpg` (774 KB), `dinkeltoast-4zu3….jpg` (636 KB), `weizenbrot….jpg` (441 KB), `oval….jpg` (219 KB), `toast….jpg` (165 KB). Zusammen 3 MB. Astro legt die Originale ab, auch wenn nur die Varianten gebraucht werden.
- `assets/stipple-sprite.webp` (373 KB) und `icon-512.png` (242 KB).

**Neu:** Nach dem Lösch-Schritt werden es **90 Dateien mit 17,6 MB**. Das sind Bildvarianten und `photos/*.jpg`, die nur die `/test/`-Seiten nutzen. Der Workflow löscht die Seiten, aber nicht ihre Bilder. Schadet nicht (niemand lädt sie, Hochladen dauert etwas länger). Sauberer wäre, die Test-Seiten im Deploy-Build gar nicht erst zu bauen. Kann später.

## 3. Lighthouse

Lighthouse lief (13.9.1, nur in `$TMPDIR/g-probe/lh-tools` installiert, nicht im Repo). Weil hier kein lokaler Port erlaubt ist, habe ich Chromium (headless shell aus `.playwright-browsers`) über eine Pipe gestartet und die Seiten aus `dist` per Request-Abfangen ausgeliefert, unter der echten Adresse `https://valentinstoll.github.io/ph4/`. Das Skript dazu: `$TMPDIR/g-probe/lh-tools/lh.mjs`. Die vollen Berichte liegen in `$TMPDIR/g-probe/lh-out/*.html`.

| Seite | Handy: Leistung | Barrierefr. | Best Practices | SEO | Desktop: Leistung | Barrierefr. | Best Practices | SEO |
|---|---|---|---|---|---|---|---|---|
| Startseite | 96 | **100** | 100 | 92* | 98 | **100** | 100 | 92* |
| BR-01 Weizenbrot | 68 | **100** | 100 | 92* | 93 | **100** | 100 | 92* |
| BR-03 Roggenmischbrot | 66 | **100** | 100 | 92* | 96 | **100** | 100 | 92* |
| /mehl/ | 91 | **100** | 100 | 92* | 97 | **100** | 100 | 92* |
| /starter/ | 96 | **100** | 100 | 92* | 100 | **100** | 100 | 92* |
| /datenschutz/ | 100 | **100** | 100 | 92* | 100 | **100** | 100 | 92* |

**Die Definition of Done (Barrierefreiheit ≥ 95 auf Start und einer Rezeptseite) ist erfüllt.**

\* SEO 92 kommt nur von „robots.txt“: Lighthouse holt `robots.txt` an der Abfang-Weiche vorbei aus dem Netz, und das ist hier gesperrt („Fetch of robots.txt failed“). Messfehler der Umgebung. Alle anderen SEO-Prüfungen sind grün. Auf `valentinstoll.github.io/robots.txt` gibt es nach dem Livegang vermutlich eine 404, das wertet Lighthouse als „nicht anwendbar“.

Was die Zahlen bedeuten:

- **Leistung ist zu schlecht gemessen.** Meine Weiche schickt alles ungezippt und ohne HTTP/2. GitHub Pages zippt. Die Rezeptseiten sind 550 KB HTML, gezippt 115 KB. Das gedrosselte Handy-Profil rechnet mit den ungezippten Bytes, deshalb FCP 4,6 s und Leistung 66 bis 68 auf den Rezepten. Echt dürfte es deutlich besser sein. Bitte nach dem Livegang einmal auf der echten Adresse messen (Chrome DevTools › Lighthouse, Handy).
- **CLS auf BR-01 (Handy): 0,134**, knapp über der Grenze 0,1. Verschoben wird `div.recipe-body` (einmal). BR-03 hat 0,099. Desktop: 0,001 bis 0,041. Vermutlich der Schrift-Tausch oder der Kopf über dem Rezept. Sollte geprüft werden, ist kein Blocker.
- **Hinweis ohne Gewicht:** Auf /starter/ meldet axe `td-has-header` für die Stückliste (`table.parts-list__table`): einige Datenzellen haben keine Kopfzelle. Zählt bei Lighthouse nicht (Gewicht 0), TS hatte das mit seinem Regelsatz nicht. Aufwand 15 min.

axe als Ersatz war nicht nötig, weil Lighthouse lief (Lighthouse prüft Barrierefreiheit mit axe).

## 4. Fahrplan für den Livegang

Reihenfolge genau so. Schritte 1 bis 3 sind deine Inhalte, danach baut ein Agent ein, dann gehst du live.

Nachgezogen am 2026-12-22 von Agent L auf deine Entscheidungen zum Livegang (`progress.md`, „Go-live decisions“). Ganze Geschichte öffentlich, Uni-Mail bleibt, Repo `valentinStoll/ph4` gibt es, gepusht ist nichts. Domain `ph4-sauerteig.de` (noch nicht gekauft), Lizenz MIT für den Code mit Ausnahmen. Mailadresse und Anschrift kommen später, Maße für Focaccia und Ciabatta auch.

### Blockiert noch (muss vorher)

1. ~~Impressum~~ **gebaut (L):** `/impressum/` mit Name und Kontakt-Hinweis, noindex, nicht in der Sitemap, Link im Footer (`impressum · datenschutz · github`). Anschrift: vorerst keine (deine Entscheidung), Platz als Bild vorbereitet (`docs/livegang.md`, „Anschrift einfügen“).
2. **Mailadresse** für Datenschutz und Impressum: neu anlegen, dann `CONTACT_EMAIL` in `src/config.ts`. Bis dahin: Datenschutz ohne Mail-Satz, Impressum mit „Eine E-Mail-Adresse für den Kontakt folgt.“ (entwurf). Ein Impressum ohne erreichbaren Kontakt ist schwach; besser vor dem Livegang setzen.
3. ~~Datenschutz ergänzen~~ **ergänzt (L), als Entwürfe:** Anbieter, Rechtsgrundlage, USA, Speicherdauer, `sessionStorage`, Links, Rechte, Beschwerderecht, Stand. Bitte lesen und freigeben; dann die „entwurf“-Marken entfernen lassen.
4. **„entwurf“-Texte** freigeben oder ersetzen (Liste oben; dazu jetzt die Entwürfe auf `/impressum/` und `/datenschutz/`).
5. **Backzeit-Hinweise beim Skalieren** bestätigen oder ändern (`BAKE_TIME_HINTS` in `src/content/site.ts`).
6. **Maße für Focaccia und Ciabatta** (`loaf` im Rezept): kommen noch, werden nachgetragen. Nichts Sichtbares fehlt bis dahin.
7. ~~Repo-Entscheidung~~ **entschieden:** ganze Geschichte öffentlich, Uni-Mail bleibt. Vorher den Bericht der Privatsphäre-Prüfung (Agent P) lesen.
8. Laufende Aufgaben fertig, integriert, volle Test-Suite grün.

### Vor dem Push (lokal)

9. Offene Arbeit auf `design/aesthetik` committen. Dann `main` nachziehen. `main` ist Vorfahr (gut 820 Commits voraus, 0 zurück), also reicht:
   ```
   git checkout main
   git merge --ff-only design/aesthetik
   ```
   Beim frischen Zweig stattdessen den vom Agenten vorbereiteten Weg nehmen (dann bitte das „stand“-Datum der Rezepte fest setzen lassen, sonst haben alle dasselbe).
10. Letzte Probe lokal:
    ```
    PH4_SITE=https://valentinstoll.github.io PH4_BASE=/ph4/ npm run build
    node scripts/check-links.mjs dist --base /ph4/ --site https://valentinstoll.github.io
    ```
    Erwartet: `broken: []`. Die drei Vite-Warnungen (B1) sind bekannt und harmlos.

### Auf GitHub (nur du)

11. Repo `valentinStoll/ph4` gibt es (bisher nichts gepusht). Sichtbarkeit auf **öffentlich** stellen (Pages mit GitHub Free nur so).
12. Nur `main` pushen: `git push origin main`. Keine anderen Zweige.
13. Settings › Pages › Build and deployment › Source: **GitHub Actions**.
14. Erst live auf `valentinstoll.github.io/ph4/` gehen. Sobald `ph4-sauerteig.de` gekauft ist: die sieben Schritte in `docs/livegang.md`, „Domain“ (Domain bestätigen, DNS A/AAAA und `www`-CNAME, Variablen `PH4_SITE=https://ph4-sauerteig.de` und `PH4_BASE=/`, Custom domain, neu bauen, „Enforce HTTPS“). Der Root-Build dafür ist geprüft (0 kaputte Links, keine Warnung). Eine `CNAME`-Datei braucht es mit Actions nicht; GitHub ignoriert sie dort.
15. Actions › „Deploy to GitHub Pages“ › Run workflow › Branch `main`, Felder leer lassen. Dauer etwa 5 min (Build ca. 1:20 min, dazu Chromium-Installation).

### Danach prüfen

16. Läuft der Job grün durch? Besonders `npm ci` (Node 22) und `npx playwright install --with-deps chromium`.
17. `https://valentinstoll.github.io/ph4/` öffnen: Laib, Schriften, Beton, Navigation.
18. Ein Rezept: Varianten, Menge, Plan, „PDF laden“ (PDF öffnet sich).
19. `/ph4/mehl/` mit Video, `/ph4/starter/`, `/ph4/datenschutz/`, `/ph4/impressum/`.
20. Eine falsche Adresse, z. B. `/ph4/gibtsnicht/`: kommt die 404 mit Laib?
21. Einen Rezept-Link in WhatsApp oder iMessage teilen: kommt das Vorschaubild?
22. Lighthouse in Chrome DevTools auf Start und BR-01 (Handy). Erwartet: Barrierefreiheit 100, Leistung besser als oben.
23. Das iPhone- und Safari-Programm aus `docs/technik-check.md`, Abschnitt 5 (der Safari-Lauf ist bei TS noch offen).

## Offene Fragen an dich

Stand 2026-12-22: Fragen 1, 2 und 4 sind beantwortet (Impressum ohne Anschrift, Mail kommt; ganze Geschichte öffentlich; eigene Domain). Offen: 3 und 5.

1. Impressum: welcher Name, welche Anschrift, welche Mail?
2. Repo öffentlich mit ganzer Geschichte (inkl. Uni-Mail) oder frischer Zweig?
3. Sind die Backzeit-Hinweise beim Skalieren so richtig?
4. `github.io/ph4/` oder eigene Domain?
5. Sollen die Test-Seiten im Deploy-Build gar nicht erst gebaut werden (spart 17,6 MB ungenutzte Bilder)?

## Aufräumen

Die Kopie und alles Temporäre von G:

```
rm -r /tmp/claude-501/g-probe /tmp/claude-501/g-npm-cache /tmp/claude-501/g-lh-prof-*
rm /tmp/claude-501/g-404.mjs /tmp/claude-501/g-404.png /tmp/claude-501/g-count.mjs /tmp/claude-501/g-raw.mjs /tmp/claude-501/g-unref.mjs /tmp/claude-501/g-alltext.txt /tmp/claude-501/g-build-ph4.log /tmp/claude-501/g-build-root.log /tmp/claude-501/g-content.log /tmp/claude-501/g-links-ph4.json /tmp/claude-501/g-links-root.json
```

Vorher die Lighthouse-Berichte ansehen, falls gewünscht: `/tmp/claude-501/g-probe/lh-out/`.

Kontaktierte Hosts: nur `registry.npmjs.org` (für `npm ci` und Lighthouse).
