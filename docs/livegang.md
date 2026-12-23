# Livegang, Rechtliches, Repo

Stand: 2026-12-22, Agent LG (Opus). Geprüft auf `design/aesthetik` bei Commit ca75f57. Gebaut in einer eigenen Kopie (`$TMPDIR/lg`), am Repo wurde nichts geändert außer diesem Dokument.

Ich bin kein Anwalt. Teil 2 ist eine Recherche, keine Rechtsberatung.

## Livegang: Reihenfolge (Stand 2026-12-23 abends)

Diese Liste ersetzt die verstreuten Schritte weiter unten. Die Abschnitte darunter bleiben als Hintergrund.

0. **Prüfen, was auf GitHub liegt:**
   ```
   cd ~/Projects/ph4
   git ls-remote origin
   ```
   Die Ausgabe darf nur `c4c0847…` zeigen (für `main` und `build/overnight`). Steht dort etwas anderes, nicht pushen. Ein Force-Push ist nie nötig.
1. **`main` nachziehen und pushen** (Fast-Forward, `main` ist Vorfahr von `design/aesthetik`):
   ```
   git switch main
   git merge --ff-only design/aesthetik
   git push origin main
   git switch design/aesthetik
   ```
   Nur `main` pushen, keine anderen Zweige und keine Tags.
2. **Repo öffentlich stellen, bevor du Pages einschaltest.** GitHub Pages gibt es mit einem kostenlosen Konto nur für öffentliche Repos. Repo › Settings › General › ganz unten „Danger Zone“ › „Change repository visibility“ › „Make public“. Damit ist die ganze gepushte Geschichte öffentlich (so entschieden, siehe „Stand der Entscheidungen“).
3. **Pages-Quelle:** Repo › Settings › Pages › Source: „GitHub Actions“.
4. **Custom domain:** Settings › Pages › Custom domain: `ph4-sauerteig.de` eintragen, Save. GitHub prüft das DNS (bestätigt am 23.12.).
5. **Workflow starten:** Actions › „Deploy to GitHub Pages“ › Run workflow vom Zweig `main`, Felder leer lassen. Der Workflow startet nur von Hand und baut mit den Repo-Variablen `PH4_SITE=https://ph4-sauerteig.de` und `PH4_BASE=/`.
6. **„Enforce HTTPS“** in Settings › Pages anhaken, sobald es geht (das Zertifikat kann bis zu 24 h dauern).
7. **Prüfen:** `https://ph4-sauerteig.de/` lädt; `https://www.ph4-sauerteig.de/` und `https://valentinstoll.github.io/ph4/` leiten um; `robots.txt` und `sitemap-index.xml` nennen die Domain. Beim ersten Lauf darauf achten, dass `npm ci` und die Chromium-Installation unter Linux grün sind (ließ sich lokal nicht prüfen).
8. **About-Feld** (Beschreibung, Website, Themen) setzt du selbst.

Die MX- und SPF-Einträge bei INWX bleiben dabei unverändert.

## Stand der Entscheidungen (2026-12-22, Agent L)

Deine Entscheidungen zum Livegang stehen wörtlich in `progress.md`, Abschnitt „Go-live decisions (Valentin, 2026-12-22, verbatim)“. Was daraus umgesetzt ist und was offen bleibt:

| Punkt | Entscheidung | Stand |
| --- | --- | --- |
| Repo | ganze Geschichte öffentlich, `valentinStoll/ph4` gibt es noch, gepusht ist nichts | Privatsphäre-Prüfung der Geschichte läuft getrennt (Agent P, nur Bericht). Teil 3 „Wege, falls die Geschichte nicht öffentlich sein soll“ ist damit erledigt |
| Uni-Mail in den Commits | darf bleiben | nichts zu tun |
| Domain | `ph4-sauerteig.de`, gekauft bei INWX (22.12.); bei GitHub bestätigt, DNS gesetzt, Repo-Variablen gesetzt (23.12.) | Mit `PH4_SITE=https://ph4-sauerteig.de` und `PH4_BASE=/` baut der Workflow jetzt für die Domain. Offen: Schritt 4 bis 7 im Abschnitt „Domain“ unten |
| Lizenz | Code MIT, Texte, Fotos, Zeichnungen und Handschrift ausgenommen | `LICENSE` (MIT, mit Hinweis auf den Geltungsbereich), `CONTENT-LICENSE.md` (alle Rechte vorbehalten, fremde Schriften und Texturen), Lizenztexte in `licenses/`, README-Abschnitt „Licence“ |
| Mailadresse | `kontakt@ph4-sauerteig.de` (22.12.), Weiterleitung über ein INWX-Mail-Paket | `CONTACT_EMAIL` in `src/config.ts` ist gesetzt: Mail-Link auf Datenschutz und Impressum. Die MX-Einträge der Domain müssen bleiben (siehe „Domain“) |
| Impressum | „Ich gebe vorerst keine Anschrift an … die Seite mit noindex und die Adresse als Bild statt als Text.“ | `/impressum/` gebaut: Name, Kontakt-Hinweis, noindex, nicht in der Sitemap, Link im Footer. Platz für die Anschrift als Bild vorbereitet (siehe „Anschrift einfügen“) |
| `valentin.jpg` | von dir bzw. deiner Freundin, passt | erledigt |
| Maße Focaccia und Ciabatta | kommen noch | offen, nichts Sichtbares (ohne Maße keine Maßlinie) |

### Anschrift einfügen (wenn du so weit bist)

1. `npm run impressum:anschrift -- "Straße Nr" "PLZ Ort"` (jede Zeile ein Argument). Das Skript setzt die Zeilen in der Schrift der Seite (Schibsted Grotesk, 19 px, Tinte) auf transparentem Grund, doppelt aufgelöst, und schreibt `src/assets/imprint/anschrift.png`. Es läuft lokal mit dem Chromium aus `.playwright-browsers`, nichts geht ins Netz.
2. In `src/config.ts`: `IMPRINT_ADDRESS_IMAGE = 'anschrift.png'`.
3. Bild und `config.ts` committen (der Workflow baut aus dem Repo). Fehlt die Datei, bricht der Build mit einer klaren Meldung ab.

Bedenke: Das Bild liegt dann im öffentlichen Repo und auf der Seite. Es schützt vor einfachem Auslesen durch Programme, nicht vor Menschen und nicht vor Texterkennung.

**Alternativtext:** absichtlich allgemein, `Postanschrift von Valentin Stoll, als Bild` (`IMPRINT_ADDRESS_ALT`, Entwurf). Ein Alternativtext mit der Anschrift würde das Bild sinnlos machen, denn er steht als Text im HTML. Ein allgemeiner Text lässt Menschen mit Screenreader ohne Anschrift. Deshalb steht neben dem Bild der Satz „Die Anschrift steht oben als Bild; als Text schicke ich sie dir gern per E-Mail.“ (Entwurf, erscheint nur mit Bild und Mailadresse). Das ist der vorsichtige Weg, solange du die Anschrift nicht als Text zeigen willst. Ob ein Impressum nur als Bild „leicht erkennbar“ im Sinn von § 18 MStV ist, ist umstritten; der rechtlich sicherste Weg bleibt die Anschrift als Text.

### Domain

`ph4-sauerteig.de` ist seit dem 22.12. bei INWX gekauft. Die Seite ist trotzdem so gebaut, dass es heute auf github.io geht und später mit wenigen Schritten umschaltet:

- **Workflow:** Seit dem 23.12. sind die Repo-Variablen `PH4_SITE=https://ph4-sauerteig.de` und `PH4_BASE=/` gesetzt, der Workflow baut also ohne Eingaben für die Domain. Ohne die Variablen baute er für `https://valentinstoll.github.io/ph4/`.
- **`astro.config.mjs`:** Der Standard ohne `PH4_SITE` ist jetzt `https://ph4-sauerteig.de` mit Basis `/` (vorher `https://example.org`). Er wirkt nur auf die Sitemap lokaler Builds. Canonical, `og:url` und die Sitemap-Zeile in `robots.txt` kommen weiter nur, wenn `PH4_SITE` gesetzt ist, also im Workflow. Im PDF steht seit dem Zeichnungsblatt A (einbau-e3) keine Adresse mehr; das ist so gewollt. So wirbt kein lokaler Build für eine Adresse, die noch nicht antwortet.
- **Keine `CNAME`-Datei.** GitHub schreibt: Bei einem Deploy mit eigenem Actions-Workflow „no `CNAME` file is created, and any existing `CNAME` file is ignored and is not required“. Die Domain steht nur in den Pages-Einstellungen.

**Umschalten (Reihenfolge so).** Stand 23.12.: Schritt 1 bis 3 erledigt, offen sind Schritt 4 bis 7.


1. **Erledigt (23.12.):** `ph4-sauerteig.de` ist bei GitHub bestätigt. Domain bestätigen (empfohlen, schützt vor Übernahme): GitHub › dein Profil › Settings › Pages › „Add a domain“, `ph4-sauerteig.de` eintragen, den angezeigten TXT-Eintrag (`_github-pages-challenge-valentinStoll.ph4-sauerteig.de`) beim Domain-Anbieter anlegen, dann „Verify“.
2. **Erledigt (23.12.):** bei INWX stehen die vier A- und vier AAAA-Einträge für den Apex und `www` als CNAME auf `valentinstoll.github.io`; die Mail-Einträge sind unverändert, die Mail kommt an. DNS beim Anbieter (INWX). **Wichtig: Die MX-Einträge (und ein vorhandener SPF-TXT-Eintrag) des INWX-Mail-Pakets bleiben unverändert stehen**, sonst kommt an `kontakt@ph4-sauerteig.de` keine Mail mehr an. Nur die A-/AAAA-Einträge des Apex und `www` ändern; vorhandene A-/AAAA-/CNAME-Einträge von INWX (z. B. Parkseite) für Apex und `www` ersetzen, alles andere lassen:
   - Apex `ph4-sauerteig.de`: vier A-Einträge `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153` und vier AAAA-Einträge `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153`.
   - `www`: CNAME auf `valentinstoll.github.io` (ohne `/ph4`).
   - Alte A-, AAAA- oder Weiterleitungs-Einträge des Anbieters für diese Namen löschen.
3. **Erledigt (23.12.):** die Variablen sind gesetzt. Repo › Settings › Secrets and variables › Actions › Variables: `PH4_SITE=https://ph4-sauerteig.de` und `PH4_BASE=/`.
4. **Offen.** Repo › Settings › Pages › Custom domain: `ph4-sauerteig.de` eintragen, Save. GitHub prüft das DNS. Die Weiterleitung zwischen `www` und Apex richtet GitHub selbst ein.
5. **Offen.** Workflow neu starten (Actions › „Deploy to GitHub Pages“ › Run workflow, Felder leer). Ohne neuen Build stimmen Pfade und Canonical nicht.
6. **Offen.** „Enforce HTTPS“ in Settings › Pages anhaken, sobald es geht (kann bis zu 24 h dauern, bis das Zertifikat da ist).
7. **Offen.** Prüfen: `https://ph4-sauerteig.de/`, `https://www.ph4-sauerteig.de/` leitet um, `https://valentinstoll.github.io/ph4/` leitet um, `robots.txt` und `sitemap-index.xml` nennen die Domain.

Quelle: GitHub Docs, „Managing a custom domain for your GitHub Pages site“, https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site (abgerufen 2026-12-22).

### Datenschutz: was ergänzt ist

Ergänzt nach Teil 2: Link zum Impressum, Anbieter GitHub B.V., Zweck und Rechtsgrundlage (Art. 6 Abs. 1 lit. f DSGVO), Übermittlung in die USA (Data Privacy Framework, Standardvertragsklauseln), Speicherdauer mit Link auf GitHubs Erklärung, `sessionStorage` (Rezeptzeile und Lesezeichen), deine Rechte (Art. 15 bis 21), Beschwerderecht (Art. 77), Stand-Datum („Dezember 2026“), Mailadresse als Link. Am 23.12. auf Valentins Wunsch: keine Entwurfsmarken mehr, der Absatz „Links“ und die Sätze zu Schriften und Video sind gestrichen, die Überschrift heißt „Cookies und Tracking“; die drei Nullen bleiben.

Der Test-Schalter `?transition=…` mit `localStorage` `ph4-transition` (Übergangsvarianten aus Aufgabe 5.3b) ist ausgebaut (Anpassung A5, 2026-12-22). Die Seite speichert im Browser nur noch, was die Erklärung nennt.

## Zusammenfassung

Die Seite ist technisch fast bereit. Der Build läuft sauber durch (150 PDFs, keine Warnungen). Workflow, 404, robots.txt, Sitemap, Favicons und OG-Bilder sind da.

Es fehlen vor allem Inhalte von dir und ein paar Entscheidungen. Im Repo liegt nichts Geheimes. Die Rohnotizen waren nie in Git. Kein Foto hat GPS-Daten.

Der wichtigste Punkt: GitHub Pages ist mit einem kostenlosen Konto nur für **öffentliche** Repos zu haben. Dann ist die ganze Git-Geschichte öffentlich, mit allen Agenten-Dokumenten und deiner Uni-Mailadresse in jedem Commit. Das musst du bewusst entscheiden (Teil 3).

**Muss vor dem Livegang:**

1. Die laufenden Nachtaufgaben abschließen und integrieren (Laib, Echtheit, Starter, FAQ, Text-Dokument, Gesamt-Durchsicht, Integration I2). Erst dann ist der Stand fertig.
2. Sichtbare Platzhalter weg: `TODO(valentin): maße` steht sichtbar im Kopf von Focaccia und Ciabatta. Die Mailadresse auf der Datenschutzseite ist ein TODO. **Technisch erledigt (TF, 2026-12-22):** Ohne Maße gibt es keine Maßlinie, ohne Mailadresse fehlt der Satz mit der Adresse. Es bleiben deine Angaben: Maße für Focaccia und Ciabatta (`loaf` im Rezept, `sizePlaceholder` raus) und die Mailadresse (`CONTACT_EMAIL` in `src/config.ts`).
3. Die 12 „entwurf“-Marken (Startseite 3, Mehl 8, Starter 1) entweder freigeben oder die Texte ersetzen.
4. ~~Entscheiden: Repo öffentlich mit ganzer Geschichte, oder ein frischer Zweig ohne Geschichte (Teil 3).~~ Entschieden: ganze Geschichte öffentlich.
5. ~~Commit-Mailadresse: entscheiden, ob deine Uni-Adresse öffentlich sein darf.~~ Entschieden: darf bleiben.
6. `.npmrc` mit deinem lokalen Pfad: bricht sehr wahrscheinlich `npm ci` im Workflow (Linux kennt `/Users/...` nicht). **Erledigt (TF):** `.npmrc` ist nicht mehr im Repo und steht in `.gitignore`, siehe „Lokaler npm-Cache“ unten.
7. Rechtliches: **Umgesetzt (L):** `/impressum/` mit Name und Kontakt-Hinweis, Anschrift vorbereitet als Bild (du gibst vorerst keine an); Datenschutz um die Punkte aus Teil 2 ergänzt (Entwürfe). Offen: Mailadresse, Freigabe der Entwürfe, Anschrift wenn du willst.
8. GitHub: Repo anlegen bzw. Sichtbarkeit klären, Pages-Quelle „GitHub Actions“, den Workflow einmal von `main` starten.

---

## Teil 1: Livegang-Checkliste

### Was schon da ist

- **Workflow** `.github/workflows/deploy.yml`: richtig für Astro. Nur von Hand (`workflow_dispatch`). Er setzt `PH4_SITE` und `PH4_BASE`. Ohne Angaben wird es `https://valentinstoll.github.io/ph4/`. Er baut mit Chromium (PDFs, Icons), prüft `npm run check` und `test:content` und wirft `grade-sprite.jpg` (nur für die Referenz-Mockups) aus dem Ergebnis.
- **astro.config.mjs**: `site` und `base` kommen aus der Umgebung, Standard seit L `https://ph4-sauerteig.de` mit `/` (vorher `https://example.org`). Lokal steht deshalb die Domain in der Sitemap. Im Workflow wird es richtig gesetzt.
- **404**: `dist/404.html` mit Laib, `noindex`. GitHub Pages zeigt sie von selbst.
- **robots.txt**: erlaubt alles. Die Sitemap-Zeile kommt nur, wenn `PH4_SITE` gesetzt ist. Gut so.
- **Sitemap**: 11 Seiten (Start, Mehl, Starter, Datenschutz, 7 Rezepte). `/pdf/`, `/og/` und `/aesthetik/` sind draußen.
- **OG und Favicon**: `favicon.ico`, `favicon.svg`, `apple-touch-icon.png`, `icon-512.png` und ein OG-Bild je Seite werden gebaut. `og:image` wird absolut, sobald `PH4_SITE` gesetzt ist.
- **/aesthetik/** ist nicht im normalen Build. Sie geht nicht live.
- **/test/** gibt es nicht mehr (Anpassung A5, 2026-12-22): Testseiten und Test-Schalter sind ausgebaut. `tests/anpassung-a5.spec.ts` prüft das am Build.
- **Keine fremden Server**: Die gebaute Seite lädt nichts von außen. Einziger externer Link: dein GitHub-Profil.
- Größe des Ergebnisses: 59 MB, 660 Dateien (Generalprobe 2, 23.12.). Grenze bei Pages: 1 GB.

### Zählung aus dem Build (öffentliche Seiten)

| Seite | entwurf | foto folgt | TODO sichtbar |
|---|---|---|---|
| Startseite | 3 | 3 | – |
| /mehl/ | 8 | 18 | – |
| /starter/ | 1 | – | – |
| BR-01 Weizenbrot | – | 2 | – |
| BR-02 Vollkornbrot | – | 6 | – |
| BR-03 Roggenmischbrot | – | 2 | – |
| BR-04 Saatenbrot | – | 2 | – |
| BR-05 Toast | – | 2 | – |
| BR-06 Focaccia | – | 2 | 2 („maße“ an der Maßlinie) |
| BR-07 Ciabatta | – | 2 | 2 („maße“ an der Maßlinie) |
| /datenschutz/ | – | – | 1 (Mailadresse) |

„foto folgt“ zählt alle Stellen im HTML. Ein Teil davon wird erst nach dem Umschalten einer Mehl-Variante sichtbar. Die PDF-Druckseiten (`/pdf/…/`) haben je einen TODO nur als HTML-Kommentar. Den sieht man nur im Quelltext. BR-08 Baguette ist nicht veröffentlicht und wird nicht gebaut.

### Muss vor dem Livegang

| Punkt | Wer | Aufwand |
|---|---|---|
| Nachtaufgaben fertig und integriert (I2 mit voller Suite) | Agenten | läuft |
| Maße für Focaccia und Ciabatta liefern (sichtbares TODO im Kopf) | Valentin, dann Agent | 10 min |
| Mailadresse für Datenschutz (und Impressum) | Valentin | 2 min |
| 12 „entwurf“-Texte freigeben oder ersetzen | Valentin (Text-Dokument TX hilft) | 30–60 min |
| Repo öffentlich mit Geschichte oder frischer Zweig (Teil 3) | Valentin entscheidet, Agent bereitet vor | 10 min |
| Commit-Mail: Uni-Adresse öffentlich ja/nein (Teil 3) | Valentin | 5 min |
| ~~`.npmrc` mit `cache=/Users/…`: aus dem Repo nehmen und ignorieren~~ erledigt (TF) | Agent | – |
| Impressum und Datenschutz: gebaut bzw. ergänzt (L). Offen: Mailadresse, Entwürfe freigeben, Anschrift (vorerst keine) | Valentin | 15 min |
| ~~`/test/`-Seiten und Test-Schalter ausbauen~~ erledigt (A5) | Agent | – |
| Merge: `main` ist Vorfahr von `design/aesthetik` (708 Commits voraus). Ein Fast-Forward reicht, kein Merge-Commit nötig | Valentin führt aus | 5 min |
| GitHub: Settings › Pages › Source „GitHub Actions“; Workflow von `main` starten (die Umgebung `github-pages` erlaubt standardmäßig nur den Standardzweig) | Valentin | 10 min |
| Nach dem ersten Lauf: Seite durchklicken, PDFs, 404, Bilder unter `/ph4/` | Valentin oder Agent | 20 min |

### Sollte

| Punkt | Wer | Aufwand |
|---|---|---|
| Domain `ph4-sauerteig.de` umschalten: Schritt 4 bis 7 (1 bis 3 erledigt am 23.12.; Schritte oben, „Domain“; MX bleiben) | Valentin | 30 min (dazu DNS-Wartezeit) |
| README für das Portfolio neu: was pH4 ist, Bild, Link zur Seite, Stack, wie man baut. Heute ist es eine knappe Entwickler-Notiz | Agent schreibt, Valentin gibt frei | 1 h |
| ~~Lizenz festlegen~~ erledigt (L): `LICENSE` MIT für den Code, `CONTENT-LICENSE.md` für die Ausnahmen und fremde Lizenzen | – | – |
| Repo-Beschreibung und Website-Feld auf GitHub, Themen (astro, sourdough) | Valentin | 5 min |
| `.gitignore` ergänzen: `.DS_Store` (liegt heute unversioniert im Repo und in `docs/`) | Agent | 2 min |
| ~~Rock Salt ohne Lizenzdatei~~ erledigt (L): Lizenztext in `licenses/font-rock-salt-Apache-2.0.txt`, dazu die OFL-Texte aller Schriften im Repo | – | – |
| ~~Datenschutz: `sessionStorage` erwähnen~~ erledigt (L, Entwurf) | – | – |
| Interne Dateien im Repo-Wurzelordner (REPORT.md 258 KB, BUGS.md, README-UEBERGABE.md, progress.md 277 KB) nach `docs/` verschieben oder bewusst so lassen | Valentin entscheidet | 10 min |

### Kann später

- Testcode für Übergangsvarianten (`src/lib/pageVariants.ts`, liest `localStorage`) aus der echten Seite entfernen.
- Die alten Zweige lokal aufräumen; nur `main` pushen.
- „foto folgt“ nach und nach durch Fotos ersetzen (dein Schritt mit `npm run fotos`).
- Automatischer Deploy bei Push auf `main` statt nur von Hand.
- Lighthouse auf der echten URL nachmessen.

---

## Teil 2: Rechtliches

Ich bin kein Anwalt. Das ist eine Recherche mit Quellen. Bei Zweifel fragt man einen Anwalt oder die Verbraucherzentrale.

### Impressum

Zwei Gesetze sind wichtig.

**§ 5 DDG** (früher § 5 TMG). Er gilt für „geschäftsmäßige, in der Regel gegen Entgelt angebotene digitale Dienste“. Eine Rezeptseite ohne Werbung, ohne Affiliate-Links, ohne Verkauf und ohne Aufträge ist sehr wahrscheinlich **nicht** geschäftsmäßig. Werbung oder ein einziger bezahlter Link würden das ändern. Verstoß: Ordnungswidrigkeit, bis 50.000 € (§ 33 DDG).

**§ 18 Abs. 1 MStV**. Er gilt für alle Telemedien, die **nicht ausschließlich persönlichen oder familiären Zwecken** dienen. Dann müssen Name und Anschrift leicht erkennbar und ständig verfügbar sein. Geld spielt hier keine Rolle. Verstoß: Ordnungswidrigkeit, bis 50.000 € (§ 115 MStV).

Meine Einschätzung:

- pH4 ist öffentlich, richtet sich an alle Leser („was kannst du heute backen?“) und ist ausdrücklich ein Portfolio-Stück mit Link zu deinem Profil. Das ist eher nicht „ausschließlich persönlich oder familiär“. Typische Beispiele für diese Ausnahme sind Urlaubsfotos für die Familie oder ein Tagebuch.
- Der Portfolio-Zweck (Bewerbung, berufliche Darstellung) spricht zusätzlich gegen die Ausnahme.
- **§ 18 Abs. 2 MStV** (journalistisch-redaktionell, mit „Verantwortlicher“) passt eher nicht. Eine Rezeptsammlung ist keine Berichterstattung und keine Meinungsbildung. Das ist aber eine Grauzone.
- Abmahnungen kommen meist von Wettbewerbern. Als Privatperson ohne Geschäft hast du kaum Wettbewerber. Das Risiko ist klein, aber nicht null (Behörde, Bußgeld).

**Empfehlung:** Eine kleine Seite „Impressum“ mit Name, ladungsfähiger Anschrift und Mailadresse. Das kostet wenig und schließt das Risiko aus § 18 MStV. Eine Postfach-Adresse reicht nicht. Wer die Wohnadresse nicht zeigen will, nutzt eine ladungsfähige Ersatzadresse (z. B. Impressum-Service oder eine Adresse, an der du sicher Post bekommst). Ob ein solcher Dienst reicht, ist umstritten; das prüfst du am besten selbst nach.

### Datenschutzerklärung

**Ja, sie ist nötig.** Auch ohne Tracking verarbeitet die Seite personenbezogene Daten: GitHub speichert beim Aufruf die IP-Adresse („the visitor's IP address is logged and stored for security purposes“). Die Ausnahme für rein private Zwecke (Art. 2 Abs. 2 lit. c DSGVO) gilt laut EuGH nicht, wenn etwas für unbestimmt viele Menschen im Internet steht (Lindqvist, C-101/01).

Was es heute gibt: `/datenschutz/` mit Verantwortlichem (Mail fehlt), Hosting über GitHub mit IP-Logs, keine Cookies, kein Tracking, Schriften lokal. Das ist ein guter Anfang.

Was die Seite tatsächlich macht (geprüft im Build):

- Keine Cookies, kein Tracking, keine Formulare, keine Kommentare.
- Alle Schriften liegen auf der Seite selbst.
- Das Mühlen-Video ist **selbst gehostet** (`/media/muehle-windotter.mp4`), kein YouTube.
- Einziger externer Link: dein GitHub-Profil. Ein Link überträgt erst beim Klick Daten.
- `sessionStorage`: die Navigation merkt sich für die Sitzung eine Zeile. Das ist technisch notwendig und kein Cookie, sollte aber erwähnt werden.

**Struktur für eine vollständige, kurze Erklärung (ENTWURF, kein Rechtstext):**

1. Verantwortlicher: Name, Anschrift, Mail.
2. Hosting: GitHub Pages; Anbieter für Nutzer im EWR ist GitHub B.V. (Amsterdam); welche Daten (IP-Adresse, Zeit, aufgerufene Seite, Browser); Zweck Sicherheit und Auslieferung; Rechtsgrundlage Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse).
3. Übermittlung in die USA: GitHub verarbeitet auch in den USA; GitHub nennt das EU-US Data Privacy Framework und Standardvertragsklauseln. Link auf GitHubs Datenschutzerklärung.
4. Speicherdauer: Verweis auf GitHub (du selbst speicherst nichts).
5. Keine Cookies, kein Tracking, Schriften und Video lokal; `sessionStorage` nur für die Navigation, wird beim Schließen gelöscht.
6. Externe Links: Daten erst beim Klick, dann gilt die Erklärung des Ziels.
7. Deine Rechte: Auskunft, Berichtigung, Löschung, Einschränkung, Widerspruch (Art. 15–21 DSGVO).
8. Beschwerderecht bei einer Aufsichtsbehörde (Art. 77 DSGVO), z. B. dem Landesamt deines Bundeslandes.
9. Stand-Datum.

Punkte 2 bis 4 und 7 bis 8 fehlen heute.

### Fotos

- **valentin.jpg**: Du bist die einzige erkennbare Person. Wenn jemand anderes fotografiert hat, hat diese Person die Rechte am Bild (§ 72 UrhG). Ein kurzes Okay von ihr reicht. Im Hintergrund ist ein großes Wandbild in einem Innenraum. Die Panoramafreiheit (§ 59 UrhG) gilt nur für öffentliche Orte draußen. Als „unwesentliches Beiwerk“ (§ 57 UrhG) geht es nur durch, wenn das Bild nicht ins Gewicht fällt; hier nimmt es viel Fläche ein. Das Risiko ist klein. Wer sicher sein will, nimmt einen engeren Ausschnitt oder ein anderes Foto (dein Schritt).
- **Mühlen-Video und Poster**: laut progress.md dein eigenes Video. Eigene Aufnahmen eines Gebäudes von außen sind unproblematisch. Wenn drinnen gefilmt wurde oder Personen erkennbar sind, kurz prüfen. Der Name „Molen de Windotter“ als Bezugsquelle ist unproblematisch.
- **Brot- und Krumenfotos**: deine eigenen, keine Personen.
- **Texturen** (`concrete-a/b.jpg`, `paper-fine.jpg`, Sprites): kommen aus dem Übergabepaket bzw. dem Design-Canvas. Die Herkunft ist nicht dokumentiert. Bitte bestätigen, dass sie selbst erstellt oder frei sind. Für neue Texturen aus dem Internet (Echtheits-Runde 2): nur CC0 oder eindeutige Lizenz.

### Schriften

- Big Shoulders Display, Big Shoulders Stencil, Martian Mono, Schibsted Grotesk, Caveat, Covered By Your Grace, Reenie Beanie: SIL Open Font License 1.1. Weitergabe und Einbetten erlaubt.
- Rock Salt: Apache 2.0. Weitergabe erlaubt, Lizenztext muss dabei sein (fehlt heute, nur auf der Echtheits-Testseite).
- Leonie Handschrift: mit Calligraphr erstellt. Calligraphr schreibt: „Your fonts are your sole property“, Nutzung „for any purpose, including using them commercially“. Webfont und Weitergabe im Repo sind damit in Ordnung. Wenn andere sie nicht nutzen sollen, das in der Lizenz ausnehmen.

---

## Teil 3: Repo-Prüfung

Nur lesende Git-Befehle. Geprüft wurden alle Zweige (`git log --all`), 711 Commits, 673 Pfade, 202 Bild-Blobs.

### Wichtig vorab

- Es gibt schon ein Remote `origin` = `github.com/valentinStoll/ph4`. Dort liegen `main` und `build/overnight` mit dem ersten Commit („chore: add handoff package“). Ohne Anmeldung liefert GitHub 404. Das Repo ist also privat oder gelöscht.
- GitHub Pages gibt es mit GitHub Free nur für öffentliche Repos. Mit GitHub Pro auch für private. Wenn das Repo öffentlich wird, ist alles in der gepushten Geschichte öffentlich.

### Was gut ist

- **content/rohmaterial-aus-chat.md**: nie committet (`git log --all` leer), in `.gitignore`. Kein Satz daraus steht wörtlich in einer versionierten Datei (Prüfung mit 10-Wort-Folgen).
- **incoming/**: nur `incoming/fotos/.gitkeep` war je versioniert. HEIC, MOV, Referenzen und Handschrift-Rohdateien sind ignoriert.
- **.shots/, dist/, dist-ideen/, dist-aesthetik/, test-results/**: nie versioniert, ignoriert.
- **scripts/.tmp-***: gibt es nicht, nie versioniert.
- **Geheimnisse**: keine Schlüssel, Tokens oder Passwörter gefunden. Keine Telefonnummer, keine Wohnadresse.
- **EXIF und GPS**: Keines der 202 Bilder in der ganzen Geschichte hat EXIF-Daten, also auch keine GPS-Daten. Das Video enthält keine Ortsangabe (`©xyz`).
- **Test-PDFs**: keine PDF-Datei war je versioniert. Die PDFs entstehen nur im Build.
- **Größe**: `.git` 115 MB, größte Datei das Mühlen-Video (3,4 MB). Viele alte Regression-Screenshots (je bis 2,4 MB) in der Geschichte. Kein Problem für GitHub (Warnung erst ab 50 MB pro Datei).

### Was öffentlich würde und bedacht werden sollte

| Was | Wo | Bewertung |
|---|---|---|
| Deine Uni-Mailadresse | Autor und Committer aller 711 Commits | Persönliche Adresse. GitHub zeigt sie in jedem Commit an. Eine spätere Änderung der Git-Einstellung wirkt nur für neue Commits |
| Agenten-Steuerung | `.claude/agents/*`, `.claude/settings.json`, `CLAUDE.md` | Nichts Geheimes. Zeigt, wie die Seite mit KI-Agenten gebaut wurde. Bewusst entscheiden |
| Interne Protokolle mit deinen wörtlichen Anweisungen | `progress.md`, `REPORT.md`, `BUGS.md`, `docs/**` (63 Dateien), `README-UEBERGABE.md` | Nichts Geheimes, aber sehr persönlich und umfangreich (Arbeitsweise, Zitate, Zeiten in der Nacht) |
| Lokaler Pfad mit Benutzernamen | `.npmrc`, `docs/grafik-stil-analyse.md`, `docs/aesthetik/20-basis.md`, einige `$TMPDIR`-Pfade | Harmlos. `.npmrc` stört aber den Workflow |
| Link auf ein privates claude.ai-Artefakt | `reference/README.md` | Harmlos, für andere nicht erreichbar |
| Ästhetik- und Ideen-Varianten | `src/aesthetik/`, früher `src/ideas/` | Viel Code, der nicht live geht. Für ein Portfolio eher Ballast |
| Rock-Salt-Schrift ohne Lizenzdatei | `src/aesthetik/echtheit/assets/` | Siehe Teil 2 |
| Alte Zweige | `build/overnight`, `design/final`, `design/ideen`, `review/agenten` | Nur lokal (bis auf `build/overnight` im alten Remote). Nicht pushen |

### .gitignore

Deckt ab: `node_modules/`, alle `dist*/`, `.shots/`, `.astro/`, Rohnotizen, `.npm-cache/`, `.worktrees/`, `.playwright-browsers/`, Testberichte, `.venv/`, `incoming/` (außer `.gitkeep`).

Vorschläge (nicht umgesetzt, `.gitignore` ist nicht meine Datei):

- `.DS_Store` ergänzen.
- ~~`.npmrc` ignorieren und aus dem Index nehmen~~ erledigt (TF). In alten Commits steht die Datei mit dem Pfad weiter (harmlos).
- Optional `.claude/settings.local.json` und `.claude/*.lock` (heute nicht versioniert, aber zur Sicherheit).

### Lokaler npm-Cache

`.npmrc` ist seit TF nicht mehr versioniert und steht in `.gitignore`. Deine lokale Datei bleibt liegen und gilt weiter, nur für dich:

```
cache=<Pfad zum Projektordner>/.npm-cache
```

Die Agenten-Sandbox darf nur im Projekt schreiben. Deshalb braucht npm dort diesen Cache im Projektordner. Fehlt die Datei einmal (z. B. in einem frischen Klon), entweder sie so neu anlegen oder vor dem Befehl die Umgebungsvariable setzen:

```
export npm_config_cache="$PWD/.npm-cache"
```

`.npm-cache/` ist ebenfalls ignoriert. Auf GitHub Actions gibt es keine `.npmrc`; `npm ci` nutzt dort den normalen Cache, den `actions/setup-node` (`cache: npm`) zwischenspeichert. Der Workflow braucht dafür keine Änderung.

### Wege, falls die Geschichte nicht öffentlich sein soll

Nichts davon ist ausgeführt.

1. **Frischer Zweig ohne Geschichte (einfachster Weg).** Einen neuen Zweig mit `git checkout --orphan` aus dem fertigen Stand erzeugen, unerwünschte Dateien weglassen, einen Commit mit der GitHub-noreply-Adresse machen und nur diesen als `main` in ein neues Repo pushen. Die lokale Geschichte bleibt erhalten. Nachteil: der Workflow holt das „Stand“-Datum der Rezepte aus `git log` (`fetch-depth: 0`). Mit einem Commit hätten alle Rezepte dasselbe Datum.
2. **Ganze Geschichte, aber Mailadresse umschreiben** (`git filter-repo --mailmap`). Ändert alle Commit-IDs. Nur in einer Kopie machen, nie im Arbeitsrepo, solange Agenten laufen.
3. **Ganze Geschichte so pushen.** Die Uni-Adresse bleibt dann in allen alten Commits sichtbar. Die GitHub-Einstellung „Mail privat halten“ ändert daran nichts.
4. **Privates Repo mit GitHub Pro.** Pages läuft dann aus dem privaten Repo, nur die Seite ist öffentlich. Kostet Geld; das Portfolio zeigt dann aber keinen Code.

Mein Vorschlag: Weg 1 mit einem kurzen, aufgeräumten Stand (ohne `.claude/`, Protokolle und Ästhetik-Varianten, oder bewusst mit), wenn du den Code als Portfolio zeigen willst und die Arbeitsgeschichte privat bleiben soll. Das „Stand“-Datum dafür fest im Inhalt setzen (Agent-Aufgabe).

---

## Offene Fragen an dich

Stand 2026-12-22: Fragen 1 bis 4, 6 und 8 hast du beantwortet (siehe „Stand der Entscheidungen“ oben). Frage 5: vorerst keine Anschrift. Offen bleibt Frage 7.

1. Repo öffentlich mit ganzer Geschichte oder frischer Zweig? Sollen `.claude/`, `CLAUDE.md` und die Protokolle mit rein?
2. Darf die Uni-Mailadresse öffentlich sichtbar sein?
3. Eigene Domain oder `valentinstoll.github.io/ph4/`?
4. Welche Lizenz (Code ja, Inhalte nein)?
5. Impressum: welche Anschrift?
6. Wer hat `valentin.jpg` fotografiert, und ist das Wandbild im Hintergrund okay für dich?
7. Woher kommen die Beton- und Papiertexturen?
8. Gibt es das Repo `valentinStoll/ph4` auf GitHub noch (privat), oder wird es neu angelegt?

## Quellen

- § 5 DDG: https://www.gesetze-im-internet.de/ddg/__5.html (abgerufen 2026-12-22)
- § 33 DDG (Bußgeld): https://www.gesetze-im-internet.de/ddg/__33.html (abgerufen 2026-12-22)
- § 18 MStV: https://www.gesetze-bayern.de/Content/Document/MStV-18 (Fassung gilt ab 01.12.2025, abgerufen 2026-12-22)
- § 115 MStV (Bußgeld): https://www.gesetze-bayern.de/Content/Document/MStV-115 (abgerufen 2026-12-22)
- e-recht24, Impressum für die private Homepage (Stand 26.02.2025): https://www.e-recht24.de/impressum/13095-impressum-fuer-die-private-homepage.html
- IT-Recht Kanzlei, 16 Fragen zur Impressumspflicht (Stand 11.01.2026): https://www.it-recht-kanzlei.de/16-fragen-impressumspflicht-antworten-klarheit.html
- e-recht24, Datenschutzerklärung für die private Website: https://www.e-recht24.de/datenschutz/13237-datenschutzerklaerung-private-website.html
- EuGH, Urteil vom 06.11.2003, C-101/01 (Lindqvist): https://curia.europa.eu/juris/liste.jsf?num=C-101/01
- GitHub Docs, About GitHub Pages (IP-Logs der Besucher): https://docs.github.com/en/pages/getting-started-with-github-pages/about-github-pages
- GitHub General Privacy Statement (Stand 27.04.2026; GitHub B.V. für den EWR, DPF): https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement
- GitHub Docs, Commit-Mailadresse: https://docs.github.com/en/account-and-profile/setting-up-and-managing-your-personal-account-on-github/managing-email-preferences/setting-your-commit-email-address
- Calligraphr, Features („Your fonts are your sole property“): https://www.calligraphr.com/en/features/
- SIL Open Font License 1.1: https://openfontlicense.org
- Apache License 2.0: https://www.apache.org/licenses/LICENSE-2.0
