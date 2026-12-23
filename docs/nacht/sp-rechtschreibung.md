# SP · Rechtschreibprüfung (Nachtprogramm Punkt 5)

Stand: 2026-12-23, Branch `design/aesthetik`, Commit `7142021`.

## Zusammenfassung

- Geprüft: alle 174 gebauten HTML-Seiten in `dist/` (sichtbarer Text, `alt`, `aria-label`, `title`, Meta-Beschreibungen, OG-Titel) und die 150 PDF-Blätter. Die PDFs werden aus `dist/pdf/*/index.html` gerendert (ohne Kopf- oder Fußzeilen); geprüft wurde dieser Quelltext, weil im Sandbox kein `pdftotext` und keine PDF-Bibliothek verfügbar ist. Zusammen 1716 verschiedene Textzeilen.
- Maschinell geprüft: Bindestrich statt Halbgeviertstrich in Bereichen, Einheitenabstand (`g`, `h`, `min`, `cm`, `°C`, `%`), `x` statt `×`, doppelte Wörter, doppelte Leerzeichen, fehlendes Leerzeichen nach Satzzeichen, gerade Anführungszeichen. Alle Wortformen einzeln durchgesehen.
- Ergebnis: Die Texte sind sehr sauber. Alle Bereiche nutzen den Halbgeviertstrich, die Einheiten haben überall Abstand, `×` ist einheitlich. **4 klare Fehler (a)**: 2 Schreibfehler (einer technisch, ein fehlendes Leerzeichen durch Astro) und 2 fehlende Pflichtkommas; dazu **5 Punkte (b)** für Valentin.
- Bewusster Stil wie die Kleinschreibung in Labels, Blättern und Handnotizen, Codes wie BR-01 und T65, „haha“, „deep“ und „Probier's“ ist nicht als Fehler gezählt.

## (a) Klare Fehler

| Seite / PDF | falsch | richtig | Quelle |
|---|---|---|---|
| `/datenschutz/`, Abschnitt „Verantwortlich“ | „…ist Valentin Stoll.Du erreichst mich…“ (Leerzeichen fehlt im gebauten HTML: Astro entfernt den Umbruch vor dem `{CONTACT_EMAIL && …}`-Block) | „…ist Valentin Stoll. Du erreichst mich…“ | `src/pages/datenschutz.astro:57`: hinter `Stoll.` ein `{' '}` setzen (oder `{' '}` vor `Du erreichst` in Zeile 60) |
| Alle PDFs BR-05 der Varianten Dinkelvollkorn und Weizenvollkorn (Blatttitel und `<title>`, 2 × 10 Blätter) | „Dinkelvollkorn Toast“, „Weizenvollkorn Toast“ (Leerzeichen im Kompositum) | „Dinkelvollkorn-Toast“, „Weizenvollkorn-Toast“ (so schreibt es die Seite schon bei `krume vom dinkelvollkorn-toast`) | `src/lib/sheetModel.ts:172`: `` `${variant.label} ${titleWord}` `` → `` `${variant.label}-${titleWord}` ``. Hinweis: Valentins Vorgabe (Kommentar Zeile 34–36) war „»Dinkelvollkorn Toast« oder so“, also nur zur Bindung des Worts „Toast“, nicht zur Schreibweise. |
| Arbeitsplan-Handnotiz „Stockgare“ (Seite und PDF) bei BR-01, BR-02, BR-03, BR-04, BR-06, beide Pläne | „…coil folds, je nachdem wie weit der teig schon ist.“ | „…coil folds, je nachdem, wie weit der teig schon ist.“ (Pflichtkomma) | `src/content/recipes/br-01-weizenbrot.md:73, 109`; `br-02-halbvollkornbrot.md:99, 135`; `br-03-weizenroggenbrot.md:58, 94`; `br-04-saatenbrot.md:46, 84`; `br-06-focaccia.md:37, 70` |
| Startseite, FAQ 16 „Der Toast geht in der Form nicht bis zum Deckel auf.“ | „Kein Problem, vorausgesetzt du hast der Gare…“ | „Kein Problem, vorausgesetzt, du hast der Gare…“ (Pflichtkomma nach „vorausgesetzt“) | `src/content/faq/general.md:170` |

(Die zwei Kommafehler stehen in Valentins Text; es ist nur das Satzzeichen, der Wortlaut bleibt.)

## (b) Zweifel zu Wortlaut und Grammatik, nur für Valentin

1. **„1 bis 2 Mal die Woche“** (Startseite, FAQ 02; `src/content/faq/general.md:30`). Mit Ziffern schreibt der Duden „1- bis 2-mal“. Auf der Über-Seite steht schon „ein- bis zweimal pro Woche“. Vorschlag: „1- bis 2-mal die Woche“ oder „ein- bis zweimal die Woche“.
2. **„Weizen- + Dinkelvollkorn“** (BR-02, Variantenwahl „Weizen + Dinkel“; `src/content/recipes/br-02-halbvollkornbrot.md:22`). Ergänzungsstrich vor „+“ ist ungewöhnlich; die Mehlseite schreibt „Weizen- und Dinkelvollkorn“.
3. **„Olivenöl und grobes Meersalz darauf geben“** (BR-06, Schritt Backen, beide Pläne; `src/content/recipes/br-06-focaccia.md:39, 73`). Gemeint ist „obendrauf geben“; zusammen („daraufgeben“) oder „drübergeben“ wäre eindeutiger.
4. **„Mit Weizengluten aufgestärkt“** (Mehlseite, T55 Molen de Windotter; `src/content/flours/flours.yaml:22`). „aufgestärkt“ ist kein gängiges Wort; üblich wäre „angereichert“ oder „verstärkt“.
5. **„Statt irgendeinem Industriebrot“** (Über pH4; `src/content/site.ts:69`). Standardsprachlich „statt irgendeines Industriebrots“ (Genitiv); der Dativ ist umgangssprachlich, kann als Stil bleiben.

Nur zur Kenntnis, kein Handlungsbedarf aus Rechtschreibsicht:

- „Gestippelte Grafik meines Laibs“ (Startseite, `aria-label`, `src/components/OvenSpringLoaf.astro:38`): Fachjargon aus dem Englischen („stippling“), Screenreader lesen es so vor; „gepunktete Grafik“ wäre allgemein verständlich.
- „Die aufgerollte Rolle liegt…“ (Bildbeschreibung „Spannen“, `src/components/step-graphics/08-rolle-spannen.astro:227`): doppelt gemoppelt, z. B. „Der aufgerollte Teig liegt…“.
- Handnotiz „starter kommt bei mir direkt mit rein“ (ohne „der“) steht neben der Fassung „der starter kommt…“ in anderen Rezepten; beides als Notizstil vertretbar.
