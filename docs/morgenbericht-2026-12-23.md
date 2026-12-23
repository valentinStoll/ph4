# Morgenbericht 2026-12-23

Nichts ist gepusht oder veröffentlicht. Alles liegt auf `design/aesthetik`.

## 1. Was fertig ist

- **Hände:** In allen Arbeitsschritt-Grafiken ist es jetzt eine Hand. Die Regel steht in `docs/SPEC.md` unter „Hands“.
- **FAQ:** Die Startseite zeigt die FAQ jetzt als Laborbuch: Entwurf C mit Zettel 3, vier Arten, Filter und am Handy ein Blatt von unten.
- **Zusammenführung:** Die volle Testsuite ist grün.
  - Die 2×-Zeile „backzeit pro laib wie bei 1×“ ist vollständig.
  - Der Satz des Bäckers steht jetzt auch bei der Focaccia.
  - CONTENT-LICENSE nennt keine erfundene Quelle.
  - Auf der Seite und in den PDFs steht kein „Entwurf“ und kein TODO mehr.
- **Punkt 2, Handy und alle Breiten 360–1512 px:**
  - Starter-Schild ohne Sprung.
  - Kurzer Pfeil oben auf der Startseite am Handy.
  - Laib bleibt am Tablet im ersten Bildschirm.
  - Eine Regel für das Sieb auf der Mehl-Seite.
  - Gleich große Mehltüten.
  - Danach hat der Prüfer 2b gefunden und Fable behoben: Lücke in der FAQ am Handy, leere Überschrift „Erst der Starter“, Starter-Stufen 768–879 px, Umbruch bei „+ Dinkel“.
- **Prüfungen:** Rezepte nachrechnen, Rechtschreibung, Linkvorschau, Ladezeit, Kontrast und Tastatur. Die klaren Fehler sind behoben:
  - Kommas und ein Leerzeichen;
  - Beschreibung des Vorschaubilds;
  - gesperrter FAQ-Reiter;
  - Fokus nach dem Backmodus;
  - zwei Texturen um etwa 70 KB kleiner, ohne sichtbaren Unterschied.
- **README:** Der Entwurf liegt in `docs/readme-entwurf.md`.
- **Konsistenz:** 7 Vorschläge, nur als Patch. Auf der Seite ist davon nichts.
- **Git-Geschichte:** umgeschrieben nach dem Runbook. Die Sicherung und die Liste alt → neu liegen in `.sicherung/` (nicht im Repo). `main` ist unverändert, deshalb ist kein Force-Push nötig.
- **Generalprobe:** bestanden, siehe Abschnitt 6.
- **Testbesucher:** fertig, siehe Abschnitt 7. Seine Fragen sind die Punkte 25–30.

## 2. Was du entscheiden musst

Die Berichte mit den Einzelheiten liegen alle in `docs/nacht/`.

**Handy und Breiten** (Bericht `hp-pruefung.md`)
1. Soll die Starter-Plakette am Handy wegfallen? Sie ist dort 104 px breit und nicht lesbar. Der Prüfer rät ja.
2. Gilt „Tablet“ auch quer? Bei 1024 × 768 mit Touch ist die Laib-Notiz noch zu sehen.
3. Soll der Schriftzug zwischen 900 und 1023 px in die Mitte? Rechts bleiben sonst etwa 250 px frei.
4. Soll das Rezeptfoto zwischen 640 und 767 px kleiner werden? Nur verkleinert, nie beschnitten. Die Leiste der Stückliste verdeckt sonst die Maßlinie.
5. Sollen die Fütterungsbilder ab 360 px zu zweit stehen? Die Zeichnung verliert dafür je 4 px Bodenlinie. Der Prüfer rät ja.
6. Die Sieb-Regel auf der Mehl-Seite: Das Sieb steht immer da, die Zeichnung ab 1200 px, die kleine Hochkant-Zeichnung fällt weg. Der Prüfer findet das gut.

**Hände**

7. Die Hand der Fingerprobe ist etwas kleiner als in der Fassung von G, und die Gelenkstriche sind weg. Passt das?

**Rezepte** (Bericht `rm-rezeptrechnung.md`)

8. Bei 0,75× springt die Hydration um 1 Punkt, zum Beispiel BR-01 von 69 auf 68 %. Sie wird aus den gerundeten Gramm berechnet, und das ist so gewollt.
9. Bei 2× zählt der Zeitplan nur einen Backvorgang. Der zweite Laib ist spätestens um 21:16 fertig. „der zweite laib wartet im kühlschrank“ steht auch in den Plänen „An einem Tag“.
10. BR-04: „1 Handvoll“ Saaten bleibt bei jeder Menge gleich.
11. Der Hinweis „120 g → 200 g Starter“ wächst nicht mit der Menge.
12. BR-04: „quellstück ansetzen“ steht 15 min vor dem Beginn der Autolyse.

**Wortwahl** (Bericht `sp-rechtschreibung.md`, nichts davon geändert)

13. „Dinkelvollkorn Toast“ oder „Dinkelvollkorn-Toast“?
14. Weitere Stellen: „1 bis 2 Mal die Woche“, „Weizen- + Dinkelvollkorn“, „darauf geben“, „aufgestärkt“, „Statt irgendeinem Industriebrot“.

**Linkvorschau** (Bericht `og-linkvorschau.md`, Bilder in `.shots/nacht/og/`)

15. Die Startseite heißt in der Vorschau nur „pH4“. Vorschlag: „pH4 · Sauerteig-Rezepte“.
16. Alle Rezepte haben dasselbe Vorschaubild mit dem runden Laib.
17. Im Vorschaubild des Starters steht das Datum des Builds.
18. Das Impressum ist für Suchmaschinen gesperrt (noindex), der Datenschutz nicht. Ist das so gewollt?

**Ladezeit und Bedienung** (Bericht `pf-leistung.md`)

19. Am Laptop verschwindet der Fokus bei BR-03, BR-04 und BR-05 unter der hohen Stückliste.
20. Das Mühlenvideo lädt auf /mehl/ 3,45 MB.
21. Die Einblendung des Titels macht die Startseite am Handy langsam: knapp 5 s im langsamen Netz.

**Konsistenz** (Bericht `k-konsistenz.md`, Bilder in `.shots/nacht/k/vergleich.html`)

22. Vorschläge K1–K7 freigeben oder nicht. Jeder lässt sich einzeln anwenden mit `git apply docs/nacht/k-vorschlaege/<nr>-*.patch`.

**Sonstiges**

23. In CLAUDE.md steht noch „React islands“. Die Seite hat aber keine React-Inseln, alles Interaktive läuft über Astro-Skripte. Soll ich das ändern?
24. Die Maße für Focaccia und Ciabatta fehlen noch. Sichtbar ist dadurch nichts, es fehlt nur die Maßlinie.

## 3. Wo du was findest

| Was | Wo |
|---|---|
| Hände vorher/nachher | `.shots/haende/vorher-alle.png`, `nachher-alle.png`, `vergleich-1280.png`, `vergleich-390.png` |
| Hände live | `/rezepte/br-01-weizenbrot/?plan=tag` Schritt 080 (Fingerprobe), `/rezepte/br-06-focaccia/` Schritt 080 (Delle) |
| FAQ Laborbuch | Startseite `/#gelernt`; vorher/nachher `.shots/fehlersuche/fq/live-*` |
| Handy und Breiten | `.shots/nacht-h/vergleich.html` (14 Paare) |
| Konsistenz-Vorschläge | `.shots/nacht/k/vergleich.html`, Patches in `docs/nacht/k-vorschlaege/` |
| Linkvorschau | `.shots/nacht/og/og-home.png`, `og-rezept-br-01.png`, `og-starter.png` |
| 404 mit flachem Laib | `/404` |
| PDF mit Tipps bei den Schritten | auf einer Rezeptseite „PDF“, z. B. BR-01 |
| Alle Berichte der Nacht | `docs/nacht/` |
| README-Entwurf | `docs/readme-entwurf.md` |

## 4. Ansehen auf localhost:4321

```
cd ~/Projects/ph4 && npm run build && npx astro preview --port 4321
```

Dann http://localhost:4321/ öffnen. Das ist der echte Build ohne Ästhetik-Auswahl.

## 5. Test auf dem echten iPhone (vor dem Livegang)

Safari und Firefox ließen sich hier nicht starten, weil die Sandbox sie blockiert. Deshalb ist dieser Test wichtig.

1. Mac und iPhone müssen im selben WLAN sein.
2. Im Terminal: `cd ~/Projects/ph4 && npm run build && npx astro preview --port 4321 --host`.
3. Die Ausgabe zeigt unter „Network“ eine Adresse wie `http://192.168.x.y:4321/`. Diese Adresse in Safari auf dem iPhone öffnen.
4. Darauf achten:
   - **Startseite:** kurzer Pfeil auf „pH4“, Laib, FAQ-Laborbuch. Eine Frage antippen, das Blatt kommt von unten, „schließen ×“ schließt es.
   - **Rezept, z. B. BR-01:** Menge und Plan umschalten. Die Leiste „Stückliste“ unten öffnen und prüfen, ob sie über der Home-Leiste des iPhones sitzt und nichts verdeckt ist.
   - **Backmodus**, hochkant und quer: Ränder an Notch und Home-Leiste, lange Schritte scrollen.
   - **Handschrift:** Sitzt sie wie am Mac, oder tiefer? In Safari könnte sie tiefer sitzen.
   - **Starter-Seite:** Schild und Fütterungsbilder.
   - **Mehl-Seite:** Sieb, Mehlkarten, Auge neben „Weizen + Dinkel“.
   - **PDF:** Ein PDF öffnen, ist es eine Seite und lesbar?
   - **404:** Eine falsche Adresse eingeben, zum Beispiel `/xyz`.
5. Den Bericht `docs/nacht/br-browser.md` lesen. Zur Ränder-Einstellung `viewport-fit=cover` steht dort: Ohne sie greifen die Abstände an Notch und Home-Leiste in Safari nicht. Das ist noch nicht geändert. Zeigt das iPhone dort ein Problem, ist es der erste Kandidat.

Wenn du außerhalb der Sandbox auch WebKit und Firefox automatisch prüfen willst:
`PLAYWRIGHT_BROWSERS_PATH=.playwright-browsers node .shots/nacht/br/sweep.mjs webkit` (dann `firefox`) und `node scripts/check-safari.mjs webkit`.

## 6. Generalprobe

Bestanden, die Seite ist bereit. Bericht: `docs/nacht/gp-generalprobe.md`.

- Frische Kopie, gebaut genau wie der GitHub-Workflow mit `ph4-sauerteig.de`: `check` 0/0/0, Build ohne Warnung, 150 PDFs.
- 0 kaputte Links. Alle 150 PDF-Kombinationen sind erreichbar und gültig.
- Die 404 funktioniert, auch auf tiefen Pfaden.
- `robots.txt` und Sitemap nennen die Domain.
- Kein „Entwurf“, kein TODO, kein Testschalter.
- Zwei Fehler, beide nur in den Tests, sind behoben. Danach ist die volle Suite grün, bis auf eine bekannte Prüfung am Handy, die ab und zu scheitert.
- In `docs/livegang.md` steht noch, dass das PDF die Adresse der Seite zeigt. Das ist seit dem Zeichenblatt nicht mehr so. Das ist gewollt, nur die Notiz ist veraltet.
- Node 22 und Chromium unter Linux lassen sich erst beim ersten echten Lauf des Workflows prüfen.

## 7. Testbesucher

Er kannte die Seite nicht und hat nur mit ihr versucht zu backen, am Laptop und am Handy. Geändert hat er nichts. Bericht: `docs/nacht/t-testbesucher.md`, Bilder: `.shots/nacht/t/`.

**Fazit:** Mit einem aktiven Starter hätte er BR-01 backen können. Stückliste, Arbeitsplan mit Bildern, Fingerprobe, Zeitplan, FAQ, PDF und Backmodus tragen.

**Wo er hängen geblieben ist.** Das sind Fragen an dich, gebaut ist dazu nichts:

25. **Kein Weg zum eigenen Starter (blockiert).** Die Seite sagt „Erst der Starter“, erklärt aber nicht, wie man bei null anfängt und wie lange das dauert. Die FAQ rät nur zu Bäckerei oder Freunden.
26. **Welches Mehl in Deutschland?** T55/T65 und „550 S-Fit“. Ob normales 550 aus dem Supermarkt reicht, steht nirgends.
27. **Schritt 010 sagt nur „füttern“.** Kein Verhältnis (die Starter-Seite nennt 1:5:5), und das Weizenvollkorn zum Füttern fehlt in der Stückliste.
28. **Ohne Gärkorb und Gusseisentopf:** Der Ersatz steht nur verstreut in der FAQ. Darf ein normaler Topf bei 250 °C in den Ofen?
29. **Dauer und Zeitplan:** Oben steht „ca. 11 h“ für „An einem Tag“, aber auch dieser Plan beginnt am Vorabend um 21:00 mit dem Füttern.
30. **Kleiner:**
    - Kein Hinweis, mit welchem Brot man anfängt.
    - „Autolyse“ im Plan, daneben „lasse ich meistens weg“.
    - Die Startzeit 21:00 ist fest.
    - „foto folgt“ kommt mehrmals vor.
    - Das Etikett am Starter zeigt „angesetzt“ mit dem heutigen Datum, obwohl der Starter laut FAQ über zehn Jahre alt ist.

## 8. Livegang, genaue Schritte

Vorher prüfen, dass auf GitHub nur `main` liegt, das sich hier nicht prüfen ließ:
```
cd ~/Projects/ph4
git ls-remote origin
```
Die Ausgabe darf nur `c4c0847…` zeigen. Steht dort etwas anderes, nicht pushen und mir Bescheid sagen. Ein Force-Push ist nie nötig.

1. `main` auf den Stand bringen (Fast-Forward, `main` ist Vorfahr von `design/aesthetik`, 1160 Commits zurück):
   ```
   git switch main
   git merge --ff-only design/aesthetik
   git push origin main
   git switch design/aesthetik
   ```
2. GitHub › Repo › Settings › Pages › Source: „GitHub Actions“ (falls noch nicht gesetzt).
3. Danach `docs/livegang.md`, Abschnitt „Domain“, Schritte 4–7:
   - **Schritt 4:** Settings › Pages › Custom domain: `ph4-sauerteig.de` eintragen, Save.
   - **Schritt 5:** Actions › „Deploy to GitHub Pages“ › Run workflow vom Zweig `main`, Felder leer lassen. Der Workflow startet nur von Hand.
   - **Schritt 6:** „Enforce HTTPS“ anhaken, sobald es geht. Das kann bis zu 24 h dauern.
   - **Schritt 7:** Prüfen: `https://ph4-sauerteig.de/`; `https://www.ph4-sauerteig.de/` und `https://valentinstoll.github.io/ph4/` leiten um; `robots.txt` und `sitemap-index.xml` nennen die Domain.
   - Die MX- und SPF-Einträge bei INWX bleiben unverändert.
4. Repo-Beschreibung, Themen und Website im Feld „About“ setzt du selbst. Vorschlag in `docs/readme-entwurf.md`.

Lässt du danach noch etwas ändern, wiederhole ich vor dem Livegang kurz die Generalprobe.

## 9. Aufräumen

Die Arbeitskopien liegen außerhalb des Repos in `/private/tmp/claude-501`, zusammen etwa 40 GB. Löschen kann ich sie hier nicht, deshalb bitte selbst ausführen, am besten wenn du diese Sitzung beendet hast. Der Befehl lässt die Ordner der Sitzungen und der anderen Projekte stehen:

```
find /private/tmp/claude-501 -mindepth 1 -maxdepth 1 ! -name '-Users-*' ! -name 'bash-edit-diff' ! -name 's' -exec rm -rf {} +
```

Zusätzlich:

- `.shots/nacht-h/` ist 5,6 GB groß. Nach dem Ansehen kann der Ordner weg.
- `.sicherung/` bitte behalten, bis die Seite live und gepusht ist. Darin liegen die Sicherung, die Liste alt → neu, die Regeln und das Runbook. Der Ordner ist nur lokal von Git ausgenommen und kommt nie ins Repo.
