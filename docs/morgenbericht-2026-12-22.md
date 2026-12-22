# Morgenbericht 22.12.2026

Alles liegt auf dem Zweig `design/aesthetik`. Nichts ist gepusht, nichts ist veröffentlicht.

## So siehst du dir alles an

```
PH4_AESTHETIK=1 npm run dev
```

Dann öffnest du http://localhost:4321/aesthetik/nacht/. Dort sind alle Testseiten der Nacht verlinkt. Fang am besten mit dem **Gesamtbild** an: http://localhost:4321/aesthetik/nacht/gesamtbild/. Es fasst alles zusammen und enthält den Fragebogen.

An der echten Seite haben die Entwürfe nichts geändert. Geändert haben sie nur die Durchsicht und die technischen Korrekturen (siehe Teil B).

## A. Zusatzauftrag: die zehn Punkte

| Punkt | Testseite | Kurz | Top-Empfehlung des Agenten |
|---|---|---|---|
| 1 Texturen | /aesthetik/nacht/texturen/ | 10 CC0-Texturen und 4 Kombinationen, direkt auf deinen echten Seiten. Quellen stehen in `QUELLEN.md` | T-01 Beton mit Korn als Wand, T-09 Stahl am Typenschild |
| 2 Grafiken | /aesthetik/nacht/grafiken/ | 4 Motive im Punkte-Stil mit Animation: Starter im Glas (a steigt, b steigt und fällt), Krume im Schnitt, Sieb, Einschneiden | Krume, fallender Starter, Sieb |
| 3 20 % besser | /aesthetik/nacht/zwanzig-prozent/ | 8 seitenweite Hebel, einzeln oder zusammen schaltbar, heute links und neu rechts | Z-01 eine Plakatgröße, Z-05 Schriftfeld am Fuß, Z-02 Luft am Handy, Z-03 ohne Frage |
| 4 Erster Eindruck | /aesthetik/nacht/erster-eindruck/ | 9 Entwürfe für den ersten Bildschirm jeder Seite, auch Datenschutz und 404 | N4-02 Maßblatt statt leerem Fotorahmen, N4-01 Laib vor dem Logo, N4-04 Dunkelfeld beim Starter |
| 5 Bewegung | /aesthetik/nacht/bewegung/ | Erst eine Diagnose, warum Runde 1 schlecht war. Dann 4 Bewegungen mit je 3 Fassungen | 02c Zeitplan: erst die Nacht, dann der Tag; 03c Lesezeichen; 01b Waage |
| 6 PDF | /aesthetik/nacht/pdf/ | Prüfung der 150 PDFs mit 7 Abweichungen. Dazu 3 Blatt-Entwürfe als echte PDFs zum Laden | A Zeichnungsblatt; „24 0 °C“ sofort beheben |
| 7 Handy | /aesthetik/nacht/handy/ | 7 bedienbare Entwürfe: Backmodus, Uhr im Schritt, Starter-Uhr, „Wann anfangen?“, Griffgrößen | Backmodus (auch quer), Wann anfangen?, Starter-Uhr |
| 8 Equipment | /aesthetik/nacht/equipment/ | Equipment an 3 möglichen Orten, Gefäße im Halbschnitt, Werkzeug unter der Stückliste. Dazu 5 vernachlässigte Stellen, darunter Druckansicht, Link-Vorschau, Menü und Impressum | Halbschnitt, Blatt EQ-00, Druckansicht |
| 9 Details | /aesthetik/nacht/details/ | 12 kleine Überraschungen, jede mit „zeig mir wo“ | Typenschild zählt die Tage, Maßstab, pH-Skala |
| 10 eigene | /aesthetik/nacht/gesamtbild/ | Nächste Fassung auf deinen Seiten, 12 Widersprüche entschieden, Plan in 3 Stufen, Fragebogen mit 87 Fragen | Stufe a vor dem Livegang bauen; nur ein neues Schwarz |

Unter Punkt 10 lief außerdem die Livegang-Generalprobe, siehe Teil B.

**Fragebogen:** Er steht im Gesamtbild unter `#fragen`. Bei jeder Frage ist die Empfehlung blau unterstrichen. Du kreuzt an, drückst „antworten kopieren“ und gibst mir den Text. Die Kreuze bleiben nur in deinem Browser.

## B. Was an der echten Seite passiert ist

- **Gesamt-Durchsicht:** 18 Fehler behoben. Die Liste mit Vorher/Nachher steht in `docs/durchsicht.md`.
  - Die Pfeile der Handnotizen sind neu gezeichnet.
  - Rezepte und Starter stehen bei 768–1023 px in einer Spalte.
  - Dazu Kollisionen auf der Startseite und kleinere Fehler im Zeitplan, im FAQ, in der Stückliste und beim Datenschutz.
- **Technik, Teil 1:**
  - Die Link-Vorschauen sind JPEGs mit 110 statt 780 KB.
  - `.npmrc` ist aus dem Repo.
  - Leser sehen kein TODO mehr.
  - Für den Beton gibt es einen Ersatz für ältere Browser.
- **Technik, Teil 2:**
  - Der Build für /ph4/ läuft ohne Warnungen.
  - Der Layout-Sprung am Handy ist weg (CLS 0,134 → 0).
  - Die Starter-Tabelle ist richtig beschriftet.
- **Text-Dokument:** `docs/texte-durchsicht.md` erzeugt die Liste der Vorschläge jetzt selbst. Die Textfunde der Durchsicht stehen dort als Hinweise. Deine Zeilen „Deine Fassung:“ sind leer.
- **Livegang-Generalprobe:** Den Fahrplan mit 23 Schritten findest du in `docs/livegang-probe.md`.
  - Der Workflow lief für github.io/ph4/ und für eine eigene Domain.
  - 0 kaputte Links.
  - Lighthouse-Barrierefreiheit: 100 auf allen geprüften Seiten.
- **Letzter Gesamtlauf (05:20, Stand 80ad764):**
  - Beide Builds sauber, 150 PDFs, keine Warnungen.
  - check 0/0/0, Prettier sauber, Inhaltstests grün.
  - Testsuite: 5857 bestanden. Drei Ausreißer:
    - Zwei bestehen einzeln wiederholt.
    - Der dritte war ein Messfehler im Test. Er ist behoben und lief danach 90-mal grün.

## C. Was den Livegang noch blockiert (nur du kannst es lösen)

1. **Impressum:** Es fehlt, /impressum/ endet auf der 404. Ich brauche deine Angaben, Name und Anschrift.
2. **Mailadresse für den Datenschutz** (`CONTACT_EMAIL`): Ohne sie nennt die Seite keinen Kontakt.
3. **Datenschutz-Ergänzungen** laut `docs/livegang.md`.
4. **Repo:** ganze Geschichte öffentlich oder ein frischer Zweig? Die Uni-Mail steht in allen Commits.
5. **Adresse:** github.io/ph4/ oder eine eigene Domain?
6. **Bestätigen:** die 12 sichtbaren „entwurf“ (Start 3, Mehl 8, Starter 1) und die Backzeit-Hinweise bei 0,5× bis 2×. Diese sind als „schätzung“ markiert.

## D. Offene Fragen aus der Nacht, außerhalb des Fragebogens

- **Durchsicht:** Vier Entscheidungen kannst du kippen:
  - Tablet einspaltig;
  - der Laib-Pfeil zeigt auf die Oberkante des Ohrs;
  - die FAQ-Legende zeigt unter 380 px keine Zahlen;
  - Pfeilstrich 1,8 px.
- **Texte:**
  - BR-05, Schritt 030: Die Notiz „starter kommt bei mir direkt mit rein“ steht unter einem Schritt, der den Starter schon einmischt.
  - „angesetzt“ mit dem heutigen Datum klingt wie heute angesetzt. N9-01 schlägt stattdessen eine Tageszählung vor; dafür brauche ich dein Ansetz-Datum.
  - BR-05, Bild „Kneten“: Die zweite Zeile ist leer.
- **Handschrift-Schrift:** Das „?“ sitzt zu hoch, und „240 °C“ steht im PDF als „24 0“. Für das PDF gibt es eine Abhilfe in einer CSS-Zeile, ohne die Schriftdatei anzufassen (N6-P01).
- **pH-Wert:** Den Wert „reifer Sauerteig etwa pH 4 (3,5–4,3)“ in N9-03 hat der Agent nicht nachgeschlagen. Er ist vor dem Einbau zu prüfen.
- **Test:** `aesthetik-2405` „?stil=2405b, recipe“ war in einem Lauf wiederholt rot. Es ist ein alter Vorschlag und nicht Teil der Nacht, im letzten Gesamtlauf war er grün.
- **Nicht geprüft:** Safari und ein echtes iPhone. WebKit startet in der Sandbox nicht. Bitte schau dir besonders die Bewegungen (N5-04) und das Wachhalten des Bildschirms (N7-01) am Handy an.

## E. Aufräumen

Die Arbeitskopien unter `/private/tmp/claude-501` belegen etwa 34 GB. Unter `k1` liegt auch eine Kopie der Rohnotizen.

Der folgende Befehl löscht alles dort außer dem Scratchpad (`s`), dem Sitzungsordner und dem Ordner eines anderen Projekts. Prüf ihn kurz, bevor du ihn im eigenen Terminal ausführst:

```
cd /private/tmp/claude-501 && find . -mindepth 1 -maxdepth 1 ! -name s ! -name '-Users-valentinstoll-Projects-ph4' ! -name '-Users-valentinstoll-Projects-visual-inspection' -exec rm -rf {} +
```

`ae-30` und `ae-32`, die bleiben sollten, gibt es dort nicht mehr.

Die Bilder der Nacht liegen in `.shots/nacht/` im Repo (git-ignoriert, ein paar große Ganzseiten-Bilder in `.shots/nacht/pdf/`). Laut deiner Regel bleiben nur die aktuelle und die vorige Runde. Was weg darf, sage ich dir, sobald du die Nacht durchgesehen hast.
