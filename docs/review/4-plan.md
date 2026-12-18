# Review 4: Plan

Stand: 2026-12-18, Branch `review/agenten`. Grundlage: `1-gesamt.md` (G), `2-baecker.md` (B), `3-usability.md` (U), dazu SPEC, REPORT, `docs/FAQ-REVIEW.md` und der Quelltext. Nichts am Repo geändert außer dieser Datei.

Drei Listen: 15 Punkte „Umsetzen“, 39 Fragen an Valentin, 13 verworfene Punkte. Jede G/B/U-Nummer steht in genau einer Liste, die Zuordnung steht am Ende. Zwei Nummern sind geteilt und dort markiert (B-22, U-11).

Für alle P-Punkte gilt: ein Commit je Punkt, danach `npm run check` und `npm run build` (ohne Warnung, ohne „does not fit“), bei Textänderungen zusätzlich `npm run texte`. Screenshots nach `.shots/review/5-umsetzung/`.

---

## 1. Umsetzen

### FAQ (nur Herkunft „Claude Code“, nach Valentins Vorgabe)

Die Nummern sind die aus `docs/FAQ-REVIEW.md`. Datei jeweils `src/content/faq/general.md`. Alle Fragen und Antworten der Herkunft „Valentin“ bleiben Wort für Wort. Nr. 21 (Klopftest) bleibt, Nr. 17 bleibt unverändert (die Frage passt zur Antwort). `docs/FAQ-REVIEW.md` bleibt als Stand vor der Änderung stehen.

#### P-01 FAQ 15 streichen
- **Quelle:** Valentins Vorgabe (15 eher streichen).
- **vorher:** Frage „Die Stockgare lief 12–16 Stunden.“ (ging schief), Antwort „Bei Raumtemperatur reichen 4–6 h. Läuft sie viel länger, wird das Glutengerüst schwach und der Teig hält seine Form nicht mehr.“
- **nachher:** gestrichen (Eintrag samt Kommentarzeile `# from BR-04 (draft)` entfernen).
- **Grund:** Entwurf von Claude Code, kein Erlebnis aus Valentins Notizen. „4–6 h“ ist eine dritte Zahl neben den Rezepten (3–4 h, ab Starter 5–6 h).
- **Sichtbar:** Startseite, „Teig & Gare“, eine Frage weniger (alle Breiten).
- **Risiko:** gering. Kein Test nennt die Frage.
- **Prüfen:** `tests/faq-accordion.spec.ts`, Screenshot Startseite FAQ offen bei 1512 und 390.

#### P-02 FAQ 16 streichen
- **Quelle:** Valentins Vorgabe (16 streichen oder an seine Methode anpassen).
- **vorher:** Frage „Wohin mit den Saaten?“ (abkürzung), Antwort „Die Saaten kommen erst mit dem Salz dazu, nicht schon in die Autolyse. Leinsamen vorher als Quellstück quellen lassen.“
- **nachher:** gestrichen.
- **Grund:** Beides steht schon im Saatenbrot: Schritt „Salz, das abgekühlte Quellstück und 20 g Hanfsamen einarbeiten“ und die Randnotiz „leinsamen müssen vorher quellen …“. Die Antwort setzt eine Autolyse voraus, die Valentin meistens weglässt. Anpassen hieße nur den Schritt wiederholen.
- **Sichtbar:** Startseite, „Teig & Gare“, eine Frage weniger.
- **Risiko:** gering. `tests/round5.spec.ts` (Zeile 425, „home FAQ has the moved recipe questions“) erwartet die Frage: diese eine Erwartung entfernen, mit Kommentar auf diese Runde.
- **Prüfen:** `tests/round5.spec.ts`, `tests/faq-accordion.spec.ts`.

#### P-03 FAQ 18 streichen
- **Quelle:** G-12, B-22 (nur der Teil zu Nr. 18), Valentins Vorgabe.
- **vorher:** Frage „Wann wird der Toast gebacken, damit er mild bleibt?“ (abkürzung), Antwort „Am selben Tag. Kräftig kneten (Fenstertest), beim Formen die Luft herausdrücken und eng aufrollen.“
- **nachher:** gestrichen.
- **Grund:** Der zweite Satz hat mit „mild“ nichts zu tun und steht im Arbeitsplan. Den ersten Teil sagen schon die Plan-Notizen am Toast („für einen milden, leichten toast“) und FAQ 11 „Mild oder sauer, woran liegt das?“ (Valentin).
- **Sichtbar:** Startseite, „Teig & Gare“ endet mit „Geht es beim Toast auch ohne Kochstück?“.
- **Risiko:** gering.
- **Prüfen:** `tests/faq-accordion.spec.ts`, Screenshot.

#### P-04 FAQ 25 streichen
- **Quelle:** Valentins Vorgabe.
- **vorher:** Frage „Der Teig lässt sich warm schlecht einschneiden.“ (abkürzung), Antwort „Den Gärkorb vor dem Einschneiden 20–30 min in den Kühlschrank oder das Gefrierfach stellen.“
- **nachher:** gestrichen.
- **Grund:** Entwurf von Claude Code, nicht aus Valentins Notizen. Die Zahl 20–30 min und das Gefrierfach stehen sonst nirgends.
- **Sichtbar:** Startseite, „Backen & Aufbewahren“, eine Frage weniger.
- **Risiko:** gering.
- **Prüfen:** wie P-01.

#### P-05 FAQ 26 streichen
- **Quelle:** Valentins Vorgabe (nur behalten, wenn es zu seinen Notizen passt).
- **vorher:** Frage „Die Kruste am Ausbund wird fast schwarz.“ (ging schief), Antwort „Mit Malz im T65 wird die Kruste schneller braun. Die offene Phase kürzen oder nach dem Deckel etwas kühler weiterbacken.“
- **nachher:** gestrichen.
- **Grund:** Passt nicht zu den Notizen. Dort steht nur „mit Malz, bräunt gut“ (Mehlübersicht) und „Kruste kräftig gebräunt“ (Varianten), aber kein fast schwarzer Ausbund und keine der beiden Abhilfen. Dass T65 gut bräunt, sagt die Mehlkarte schon.
- **Sichtbar:** Startseite, „Backen & Aufbewahren“, eine Frage weniger.
- **Risiko:** gering.
- **Prüfen:** wie P-01.

#### P-06 FAQ 28 streichen, Kategorie „Mehl“ entfällt
- **Quelle:** G-03, B-10, Valentins Vorgabe (28 widerspricht dem Mehl-Kleingedruckten).
- **vorher:** Kategorie „Mehl“ mit der einzigen Frage „Der Teig riss beim Dehnen und war zu flüssig.“ (ging schief), Antwort „Zu schwaches Mehl für 80 % Wasser (Tipo 00 mit etwa 9,8 % Eiweiß). Auf den Eiweißwert achten, nicht auf die Type. Mindestens 13 %.“
- **nachher:** gestrichen. Kategorien der FAQ: Erste Schritte, Starter, Teig & Gare, Backen & Aufbewahren, Equipment.
- **Dateien:** `src/content/faq/general.md` (Eintrag und die Kommentare „# Mehl …“), `src/lib/faqTopics.ts` (`'Mehl'` aus `GENERAL_FAQ_TOPICS`), `docs/SPEC.md` §4 Punkt 6 (Reihenfolge ohne „Mehl“, mit Vermerk dieser Runde), `tests/faq-accordion.spec.ts` (Liste der Überschriften ohne „Mehl“).
- **Grund:** „Mindestens 13 %“ widerspricht „mind. 12 % Eiweiß“ in den Stücklisten von Focaccia und Ciabatta und „12 bis 14 g“ im Kleingedruckten. Damit ist der Widerspruch aus G-03 und B-10 weg. Das Blatt „Alles zum Mehl“ direkt über der FAQ bleibt, wie es ist.
- **Sichtbar:** Startseite, zwischen „Backen & Aufbewahren“ und „Equipment“ fehlt die Überschrift „Mehl“ mit ihrer Frage (alle Breiten).
- **Risiko:** gering. Das Schema (`z.enum`) schlägt beim Build an, falls noch ein Eintrag `topic: Mehl` hat.
- **Prüfen:** `npm run test:content`, `tests/faq-accordion.spec.ts`, `tests/round12.spec.ts` (Mehl-Blatt, Abstand zur FAQ), Screenshot bei 1512 und 390.

#### P-07 FAQ 24 neu schreiben, aus Valentins Notiz zum ersten Vollkornbrot
- **Quelle:** Valentins Vorgabe. Grundlage: `incoming/rezept-varianten.md`, Variante 6, „Erfahrung vom ersten Backen“ (in der Aufgabe als `content/rezept-varianten.md` genannt, die Datei liegt unter `incoming/`).
- **vorher:** Frage „Der Laib reißt seitlich auf statt nach oben.“ (ging schief), Antwort „Wahrscheinlich lag der Schnitt zu tief an der Flanke. Er gehört auf die Oberseite, 2–3 cm seitlich der Mitte, etwa 1 cm tief, im flachen Winkel von rund 30°, ohne abzusetzen.“
- **nachher:** Frage „Der Schnitt saß zu weit an der Seite.“ (ging schief, Kategorie bleibt „Backen & Aufbewahren“, Platz bleibt), Antwort „Das ist mir bei meinem ersten Vollkornbrot passiert. Der Laib ist dadurch etwas breit gelaufen. Seitdem schneide ich oben auf dem Laib ein und forme ihn straffer.“
- **Datei:** `src/content/faq/general.md`, Kommentar über dem Eintrag: `# rewritten in the review round from Valentin's note on the first Vollkornbrot (draft)`.
- **Grund:** Die alte Antwort nennt Maße (2–3 cm, 30°), die in keiner Notiz stehen. Die neue enthält nur, was die Notiz sagt: Schnitt zu weit seitlich, Laib breit gelaufen, danach oben schneiden und straffer formen.
- **Sichtbar:** Startseite, „Backen & Aufbewahren“, neue Frage und Antwort.
- **Risiko:** gering. Der Text ist von Claude Code in Valentins Ton, bleibt also Entwurf, bis er ihn bestätigt (siehe F-25).
- **Prüfen:** `tests/faq-accordion.spec.ts`, `tests/paraphrase.spec.ts`, Screenshot der offenen Frage bei 1512 und 390.

### Verhalten und Darstellung (nur Code)

#### P-08 Variante, Plan und Menge in der Adresse merken
- **Quelle:** U-04, U-17.
- **Datei:** `src/lib/recipeControls.ts` (dazu ein Test).
- **Zielzustand:**
  - Nach jeder Wahl schreibt `renderRecipeState` den Stand per `history.replaceState(history.state, '', url)` in die Adresse: `?variante=<id>` (gibt es schon beim Lesen), neu `plan=<plan-id>` und `menge=<0.5|1.5|2>`. Standardwerte werden weggelassen, der Hash bleibt. `history.state` wird durchgereicht, damit der Astro-Router seine Scroll-Daten behält.
  - Beim Laden liest `initRecipeControls` alle drei. Unbekannte Werte fallen auf den Standard zurück (wie heute bei `variante`): Plan nur, wenn es ein `[data-plan]` mit dem Wert gibt, Menge nur, wenn es einen Faktor-Knopf mit dem Wert gibt.
  - Ist die Menge nicht 1×, öffnet das Laden den Bereich „andere menge“ (`aria-expanded="true"`), damit der aktive Faktor zu sehen ist.
- **Grund:** Wer nach der Wahl zur Starterseite geht und „Zurück“ drückt, sieht wieder die Standardvariante und wiegt falsch ab. Mit dem Stand in der Adresse reicht „Zurück“, ein neuer Knopf auf der Starterseite ist nicht nötig (U-17).
- **Sichtbar:** kein Umbau. Nur die Adresszeile ändert sich, und nach „Zurück“ steht die Wahl noch (alle Breiten).
- **Risiko:** gering bis mittel, weil es Verhalten ist. Zu beachten: Seitenwechsel über den Astro-Router (`astro:page-load` bindet neu und liest die Adresse), `canonical` bleibt der reine Pfad, die 12 Links aus „Welches Mehl ergibt welches Brot?“ müssen weiter gehen.
- **Prüfen:** neuer Test in `tests/round13.spec.ts` (Desktop und Handy): BR-02 Hell + Weizen, „An einem Tag“, 2× wählen, auf „ST-00 →“ gehen, `page.goBack()`, dann Variante, Plan, Kopf „2 laibe“ und PDF-Link prüfen. Dazu direkter Aufruf mit `?variante=x&plan=y&menge=9` (fällt auf Standard). Bestehend: `tests/recipe.spec.ts`, `tests/round8.spec.ts`, `tests/round12.spec.ts`, `tests/transition.spec.ts`.

#### P-09 Reduzierte Bewegung: Hintergrund des Stücklisten-Blatts ohne Einblenden
- **Quelle:** U-26.
- **Datei:** `src/components/PartsSheet.astro`.
- **Zielzustand:** In `@media (prefers-reduced-motion: reduce)`: `.parts-sheet::backdrop { transition: none; }`. Die globale Regel in `base.css` trifft `*`, `::before` und `::after`, aber nicht `::backdrop`.
- **Grund:** SPEC §7: unter reduzierter Bewegung alles aus oder sofort.
- **Sichtbar:** Handy 390 mit reduzierter Bewegung: das Abdunkeln hinter dem Blatt steht sofort.
- **Risiko:** sehr gering.
- **Prüfen:** `tests/parts-sheet.spec.ts` mit `reducedMotion: 'reduce'`: `getComputedStyle(dialog, '::backdrop').transitionDuration` ist `0s`.

#### P-10 Handy: Zeilen „Mehle“ und „Welches Mehl ergibt welches Brot?“ mindestens 44 px hoch
- **Quelle:** U-25.
- **Datei:** `src/components/HomeFoldSection.astro`.
- **Zielzustand:** Im vorhandenen Handy-Block (`max-width: 767px …`): `.home-fold__summary { min-height: 44px; }`. Optik bleibt, die Zeile wird etwa 10 px höher.
- **Grund:** Tippfläche 34 px liegt unter den 44 px, die sonst überall gelten.
- **Sichtbar:** Startseite 390: Blatt „Alles zum Mehl“ je Zeile etwa 10 px höher.
- **Risiko:** gering. Das Vergleichsbild der Startseite am Handy kann sich ändern: Unterschied ansehen, dann erneuern.
- **Prüfen:** Höhe der `summary` per Test ≥ 44 px bei 390, `tests/round12.spec.ts` (Blatt), Screenshot.

#### P-11 Handy: Beschriftungen „basis“, „vollkorn“, „plan“ von 9 auf 10 px
- **Quelle:** U-06 (deckt auch den 9-px-Teil von U-11 für diese drei Beschriftungen).
- **Dateien:** `src/components/RecipeToggles.astro` (`.recipe-toggles__label`), `src/components/PlanToggle.astro` (`.plan-toggle__label`), jeweils im Handy-Block.
- **Zielzustand:** `font-size: 10px` (SPEC §5, Kicker: Mono 12 px, mobil 10 px). Wortlaut bleibt. Das Schriftfeld (`TitleBlock`, „blatt“ usw.) bleibt bei 9 px, dort ist die Breite knapp (B-063).
- **Grund:** 9 px ist am Handy kaum lesbar. 10 px ist der vorhandene Wert für Kicker.
- **Sichtbar:** Rezeptseiten bei 390: drei Beschriftungen 1 px größer.
- **Risiko:** gering. Die Beschriftungen stehen in einer eigenen Zeile, es kann nichts umbrechen.
- **Prüfen:** Screenshot BR-02 oben bei 390, `tests/round12.spec.ts` (Block 77, Notiz bleibt beim Umschalten stehen).

#### P-12 Handy: Leerzeichen vor „↓“ in „schließen ↓“
- **Quelle:** G-14.
- **Datei:** `src/components/PartsSheet.astro`.
- **Zielzustand:** `<span aria-hidden="true"> ↓</span>` wie beim „ ↑“ der geschlossenen Leiste. Anzeige: „1 laib   schließen ↓“.
- **Grund:** So steht es in der „·“-Entscheidung (REPORT, Runde 12, Nr. 2). Im Code fehlt das Leerzeichen.
- **Sichtbar:** Rezeptseiten bei 390, offene Stückliste.
- **Risiko:** sehr gering.
- **Prüfen:** Screenshot offenes Blatt bei 390, `tests/parts-sheet.spec.ts`.

#### P-13 Stückliste-Kopf überall klein („1 toastbrot“, „2 ciabatta“)
- **Quelle:** G-15.
- **Dateien:** `src/components/PartsList.astro` (`.parts-list__yield`), `src/components/PartsSheet.astro` (`.parts-bar__count [data-yield]`).
- **Zielzustand:** `text-transform: lowercase` an beiden Stellen. Die Wörter im Quelltext (`yieldLabel`, `scaledYields`) bleiben unverändert.
- **Grund:** SPEC §1: Mono-Beschriftungen klein. Die Laib-Rezepte („1 laib“) und alle PDFs sind schon klein, nur Toast, Focaccia und Ciabatta stehen auf der Seite groß.
- **Sichtbar:** BR-05, BR-06, BR-07 bei allen Breiten: „1 toastbrot“, „kleinere form“, „1 focaccia“, „2 ciabatta“.
- **Risiko:** gering. Tests lesen den Text aus dem DOM, der bleibt gleich. Falls ein Vergleichsbild betroffen ist: ansehen, dann erneuern.
- **Prüfen:** Screenshot BR-05 und BR-07 Stückliste bei 1512 und 390, `tests/round8.spec.ts`.

#### P-14 PDF: „S-Fit“ bricht nicht mehr nach dem Bindestrich um
- **Quelle:** G-13.
- **Dateien:** `src/lib/typography.ts` (neue kleine Funktion, z. B. `glueHyphens`: Buchstabe, Bindestrich, Buchstabe bekommen nach dem Bindestrich den vorhandenen `WORD_JOINER`), `src/pages/pdf/[sheet].astro` (Zutatname in der Stückliste, Zeile mit `parts__name`).
- **Zielzustand:** „Weizenmehl 550“ / „S-Fit“ statt „Weizenmehl 550 S-“ / „Fit“. Der Wortlaut bleibt.
- **Grund:** Der Mehlname wird mitten im Wort getrennt.
- **Sichtbar:** PDF-Blätter BR-01 Landbrot und Weißbrot und die PDF-Vorschau auf der Rezeptseite.
- **Risiko:** gering. Zu prüfen: `tests/pdf.spec.ts` vergleicht eventuell den Text „550 S-Fit“. Wenn das unsichtbare Zeichen dort stört, stattdessen „S-Fit“ in ein `span` mit `white-space: nowrap` setzen.
- **Prüfen:** Build ohne „does not fit“, Screenshot `pdf/br-01-weizenbrot-herzhaft-*` und BR-05 (lange Zeile „T65/T55/550 S-Fit“), `tests/pdf.spec.ts`.

#### P-15 PDF Saatenbrot: „in den kühlschrank“, „in den gärkorb“
- **Quelle:** G-17.
- **Datei:** `src/content/recipes/br-04-saatenbrot.md`, nur die drei `pdf:`-Kurzzeilen (Entwürfe von Claude Code, im Rezept mit „pdf lines: TODO(valentin): prüfen“ markiert). Schritttexte, Mengen und Zeiten bleiben.
- **vorher:** „abgedeckt in kühlschrank“ (eine Zeile, Plan „Über Nacht“) und „oben anfeuchten, in leinsamen, saatenseite unten in gärkorb“ (zwei Zeilen, je Plan eine).
- **nachher:** „abgedeckt in den kühlschrank“ und „oben anfeuchten, in leinsamen, saatenseite unten in den gärkorb“.
- **Grund:** Alle anderen Rezepte schreiben die Zeilen mit Artikel.
- **Sichtbar:** die 8 PDF-Blätter des Saatenbrots.
- **Risiko:** gering bis mittel: Das Blatt „Über Nacht“ bei 2× hat am wenigsten Platz. Meldet der Build „does not fit“, nur die Kühlschrank-Zeile ändern und die Gärkorb-Zeile lassen. Abstände im PDF werden dafür nicht angefasst.
- **Prüfen:** Build, Screenshot `pdf/br-04-saatenbrot-nacht-2x` und `-tag-2x`, `tests/pdf.spec.ts`.

---

## 2. Valentin fragen

Alle Punkte hier bleiben unverändert, bis du antwortest. „(a)“ markiert die fachlich riskanten Punkte aus dem Bäcker-Review.

### Rezepte und Zahlen

- **F-01 (a) Ciabatta: wie viele Stücke?** (G-01, B-03) Kopf „2 Ciabatta“, Schritt „In 4 Streifen teilen“, bei jeder Menge. Die Menge ist ohnehin offen, bis du gebacken hast. Optionen: (1) Kopf bei 1× „4 Ciabatta“, (2) Schritt „In 2 Streifen“, (3) der Schritt nennt die Zahl aus dem Kopf und wächst mit der Menge.
- **F-02 (a) Backzeit-Hinweis bei 2×** (B-01): „TODO(valentin): backzeit grob 15–20 min länger“ steht unter „2 laibe“. Zwei normale Laibe brauchen die Zeit von 1×. Optionen: (1) bei 2× „backzeit wie bei 1×, pro laib“, (2) bei 2× kein Hinweis, (3) lassen. Dazu: stimmen „10–15 min kürzer“ (0,5×) und „10 min länger“ (1,5×)?
- **F-03 (a) Zwei Laibe, ein Topf, Plan „An einem Tag“** (B-02): Der zweite Laib wartet nach der Stückgare etwa eine Stunde warm und wird übergar. Wie machst du das? Optionen: (1) Satz bei 2× „zweiten laib in den kühlschrank, bis der erste fertig ist“, (2) „mit zwei töpfen backen“, (3) nichts.
- **F-04 (a) Gärkorb fürs Saatenbrot** (B-04, B-13): 1,2 kg Teig in „oval 25 × 15 cm“ ist mehr als zwei Drittel voll (deine eigene FAQ 12 warnt davor). Bei BR-01 bis BR-03 (rund 1,1 kg) ist der ovale Korb knapp. Nimmst du fürs Saatenbrot denselben Korb? Optionen: (1) eigene Zeile fürs Saatenbrot mit deinem echten Korb, (2) überall das Teiggewicht dazuschreiben, für das der Korb reicht, (3) lassen.
- **F-05 (a) Kochstück „auch schon am Vorabend“** (B-05): Es steht nicht da, wo es über Nacht steht. Mit Haferdrink sollte es in den Kühlschrank. Optionen: (1) Zusatz „dann abgedeckt in den Kühlschrank“ in deinen Worten, (2) den Vorabend-Satz streichen, (3) lassen.
- **F-06 Toast bei 2×** (G-02, B-23): Kopf „2 Toastbrote“, Schritt „in 3 gleich schwere Stücke“. Vorschlag: „je Form in 3 gleich schwere Stücke“, im PDF „je form 3 gleiche stücke“. Ja, oder machst du es bei zwei Broten anders?
- **F-07 Gesamtdauer** (G-20, U-12): „ca. 24 h“ (BR-01) bzw. „ca. 23 h“ (BR-02) zählt ab dem Füttern am Morgen. Der Zeitplan beginnt am Vorabend 21:00 und endet an Tag 2 gegen 11 Uhr. Optionen: (1) Dauer ab Vorabend angeben, (2) lassen, (3) die Dauer bei „Über Nacht“ weglassen.
- **F-08 Stockgare: zwei Zahlen** (U-08, G-24): Schritt „3–4 h“, im Text „ab dem Starter gerechnet etwa 4–5 h“, Zeitplan „4–5 h“. Bei der Ciabatta fehlt der erklärende Halbsatz ganz (Schritt „ca. 2 h“, Zeitplan „ca. 3 h“). Optionen: (1) überall nur die Zahl ab Starter, (2) lassen und bei der Ciabatta den Halbsatz ergänzen, (3) lassen.
- **F-09 Wie viel Starter ansetzen?** (U-16) Rezept: 120 g, bei 1,5× 180 g, „etwas mehr ansetzen“. Starterseite: 50 + 50 + 50 g. Eine Zahl oder Faustregel von dir fehlt. Bekannt offen (B-031).
- **F-10 „Weizenmehl Type 1050“ oder „Weizenmehl 1050“** (G-09): BR-01 Landbrot und BR-03 Bauernbrot schreiben „Type“, BR-02 nicht, daneben steht „550 S-Fit“ ohne „Type“. Vorschlag: überall „Weizenmehl 1050“. Ja oder nein?
- **F-11 Fehlende Bezugswerte** (B-06, B-07, B-08, B-09): Sollen als Randnotiz oder Tipp dazukommen: (a) Teigtemperatur für die Gärzeiten und was „warm“ beim Toast heißt, (b) Kühlschrank 4–5 °C, (c) Verhältnis beim Füttern am Vorabend (1:5:5) und am Morgen (1:1:1), (d) bei „T65/T55/550 S-Fit“ ein Hinweis auf mehr Wasser mit dem T55? SPEC erlaubt Temperaturen nur als Tipp, nicht im Schritt. Je Punkt ja oder nein, der Wortlaut käme von dir.
- **F-12 Saatenbrot nach dem Stürzen** (B-12): Die Saatenseite liegt oben, der Schritt sagt trotzdem „leicht bemehlen“ und einschneiden. Bemehlst du dort wirklich? Und: Hanfsamen geschält oder ungeschält?
- **F-13 Toast über Nacht: „1–2 h“ nach dem Kühlschrank** (B-17): Der Bäcker hält das für knapp (kalter Butterteig). Stimmt die Zeit bei dir, oder eher „1–2 h, oft länger“?
- **F-14 Focaccia: Backzeit und Form** (B-18): 1035 g Teig in „ca. 30 × 20 cm“ wird 4–5 cm hoch, 22–25 min bei 220 °C sind dafür knapp. Stimmen Form und Zeit?
- **F-15 Dampf und Quellstück** (B-19, B-21): (a) Wasserschale schon beim Vorheizen im Ofen: so lassen, oder erst beim Einschießen füllen? (b) Leinsamen-Quellstück über Nacht: im Sommer in den Kühlschrank, als Tipp ja oder nein?
- **F-16 Brotnamen** (B-11, B-26): „Vollkornbrot“ hat 50 % Vollkorn, „Roggenmischbrot“ 20 % Roggen, „Pain de Campagne“ keinen Roggen. Für eine private Seite kein Problem. Namen lassen (Vorschlag), oder bei BR-02 „50 % Vollkorn“ in den Untertitel?
- **F-17 Krumme Zahlen beim Skalieren** (U-09): „10–15 g Wasser“ wird bei 1,5× zu „15–23 g“. Bereiche im Text auf 5 g runden, ja oder nein? Die Stückliste bliebe genau.

### Valentins Texte

- **F-18 Randnotizen bei Toast und Focaccia** (G-04, B-16): „autolyse lasse ich meistens weg …“ und „das salz gebe ich meistens direkt vor dem ersten falten dazu …“ stehen auf deinen Wunsch an allen Rezepten. Der Toast hat keine Autolyse und wird nicht gefaltet, die Focaccia macht schon, was die Notizen sagen. Optionen: (1) bei Toast und Focaccia weglassen, (2) dort eigene Notizen von dir, (3) lassen.
- **F-19 Focaccia-Notiz „mit geölten fingern in die ecken schieben und kleine kuhlen …“** (G-11): Die erste Hälfte steht wörtlich im Schritt, die Kuhlen kommen erst im nächsten Schritt, dort heißen sie „Dellen“. Optionen: (1) Notiz an den nächsten Schritt hängen, (2) weglassen, (3) lassen. „Kuhlen“ oder „Dellen“?
- **F-20 Mehlkarte T65: „Gut für Baguette, Landbrot und Standardbrot“** (G-07): Das Landbrot der Seite hat kein T65, ein „Standardbrot“ gibt es nicht. Neuer Satz von dir, z. B. mit Pain de Campagne und Saatenbrot?
- **F-21 „Dinkelvollkorn: Bis ca. 30 % im Brot“** (G-23): Der Dinkeltoast hat 34 %. Stört dich das?
- **F-22 T55 und T65 für Leser in Deutschland** (B-24): Eine Zeile im Kleingedruckten mit den groben Entsprechungen (T55 etwa 550, T65 zwischen 550 und 812), ja oder nein?
- **F-23 Handschrift mit Großbuchstaben** (G-10): „pH4 steht für den pH-Wert von Sauerteig“, „Geh nach dem Teig, nicht nach der Uhr.“ (im PDF schon klein) und zwei Notizen auf der Starterseite. Alle anderen Handnotizen sind klein. Klein setzen („pH4“ und „pH“ bleiben), ja oder nein?
- **F-24 Mono-Zeilen auf der Starterseite** (G-21): „nächster Morgen“, „im Sommer schneller, im Winter langsamer“ und im Vorschaubild „am Tag vor dem Backen …“ haben Großbuchstaben, alle anderen Mono-Zeilen sind klein. Angleichen?
- **F-25 Neue FAQ-Antwort bestätigen** (zu P-07): „Der Schnitt saß zu weit an der Seite.“ mit der Antwort aus deiner Notiz. Passt der Wortlaut, oder schreibst du ihn selbst?
- **F-26 „die“ oder „das“ Focaccia, „die“ oder „das“ Ciabatta** (G-16): Kopf „kleines Focaccia“, „großes Focaccia“ und FAQ 29 „so wie beim Ciabatta“ gegen „Die Ciabatta … setzen“ und „krume von der focaccia“. Welcher Artikel gilt?
- **F-27 Apostroph** (G-18): „Probier's“, „wenn's“, „So mach ich's:“ mit geradem Strich. Auf den typografischen wechseln („Probier’s“), ja oder nein?
- **F-28 Einleitung steht zweimal** (G-19): oben („… backe und was ich bisher …“) und als erster Absatz von „Über pH4“ („… backe, was ich bisher …“). Gleiche Kommas, oder nur an einer Stelle?
- **F-29 Starterseite** (B-20, U-18): (a) „Starter in den Ofen und Licht an“: Zusatz, dass man ihn vor dem Vorheizen herausnimmt, ja oder nein? (b) „im winter eher 4–6 h“ neben „3–6 h“ liest sich wie ein Widerspruch. Lassen?

### FAQ (Herkunft Valentin, nichts geändert)

- **F-30 FAQ 3 gegen den Arbeitsplan** (G-22): FAQ „Abends den Starter rausstellen, morgens füttern“. Arbeitsplan: Vorabend „aus dem Kühlschrank nehmen und füttern“, morgens noch einmal. Was stimmt?
- **F-31 FAQ 22 und FAQ 13** (B-22, Teil zu Nr. 22 und 13): Bei feuchter Krume hält der Bäcker längeres Backen für wirksamer als den Deckel früher abzunehmen. Mehl im 250 °C heißen Topf kann qualmen, Alternative Grieß oder Backpapier. Deine Texte, nur als Hinweis. Etwas ergänzen?
- **F-32 FAQ 21, Thermometer ohne Zahl** (B-15): „Sicher geht es mit einem Thermometer“ nennt keinen Wert. Vorschlag des Bäckers: 96–98 °C im Kern, Toast 92–95 °C. SPEC: die Zahl nur mit deiner Bestätigung. Aufnehmen?
- **F-33 Frage „Mein Teig geht nicht auf“ fehlt** (U-23): das häufigste Anfängerproblem. Neue Fragen schreibst nur du. Willst du eine?
- **F-34 Etiketten „abkürzung“** (U-24): steht auch an Fragen, die keine Abkürzung sind (z. B. „Woran erkenne ich, dass das Brot fertig ist?“, „Wie halte ich mein Brot länger frisch?“). Zuordnung durchgehen?

### Design

- **F-35 Bildunterschrift unter „foto folgt“** (G-08): REPORT, Runde 12: „Eine Bildunterschrift steht nur noch unter einem eigenen Foto der Variante.“ Auf der Seite steht die Leiste „DETAIL | krume vom …“ weiter unter jedem leeren Rahmen, und die Tests erwarten sie dort (z. B. Saatenbrot, Vollkornbrot). Optionen: (1) Leiste ohne Foto weglassen, (2) Leiste bleibt und der Satz im REPORT wird berichtigt.
- **F-36 Menge leichter finden** (U-05, U-07, U-19): (a) Die Faktoren 0,5× bis 2× immer offen zeigen statt hinter „andere menge“? SPEC nennt es eine „kleine Option“. (b) Den Variantennamen im Kopf des Handy-Blatts sichtbar machen? (c) Unter „PDF laden“ eine Mono-Zeile, die sagt, was im PDF steht (z. B. „hell mit weizen, über nacht, 1,5×“)? Die Vorschau zeigt laut SPEC immer das Standardblatt. Alle drei wären neue sichtbare Elemente.
- **F-37 Zeitplan und Schriftgrößen** (U-13, U-11): (a) Eine sichtbare Zeile unter dem Zeitplan mit dem Ende, z. B. „aus dem ofen: tag 2, ca. 08:55“ (heute nur für Screenreader)? (b) Am Handy die Dauer je Schritt von 10 auf 12 px? Die 9-px-Beschriftungen der Umschalter erledigt P-11, das Schriftfeld bleibt bei 9 px.
- **F-38 Menü und Mehlkarte** (U-22, G-25): (a) Eintrag „Was ich gelernt habe“ im Menü nach den Broten? (b) Karte Molen de Windotter bei 1512 px: links unter T65 bleiben rund 300 px leer, weil das Video die Höhe vorgibt. Stört dich das?

### Technik und Launch

- **F-39 Vor dem Veröffentlichen** (G-06, G-05, U-10, U-20):
  - (a) **Domain:** Mit `PH4_SITE` setzt der Build `canonical`, `og:url`, ein absolutes `og:image`, die Sitemap und die Sitemap-Zeile in `robots.txt` von selbst. Der Code ist fertig, es fehlt nur die Adresse.
  - (b) **Sichtbare `TODO(valentin)`:** Maße unter dem Foto (6 Rezepte), Backzeit-Hinweis bei anderer Menge (BR-01 bis BR-04, Seite und 60 PDF-Blätter), PDF-Tipp (40 Blätter), Größe der Kastenform (Toast), E-Mail im Datenschutz. Nicht sichtbar, aber offen: Satz „Rezept zum Mitnehmen“, Schlusssatz, 404-Text, `pdf`-Zeilen „prüfen“.
  - (c) **PDF am Handy:** Der Link lädt die Datei herunter, statt sie zu öffnen. `download` auf Touch-Geräten weglassen, ja oder nein?

---

## 3. Verworfen

| Nr. | Punkt | Grund |
|---|---|---|
| G-26 | „WEIZEN-BROT“ wird im sehr hohen Fenster getrennt | Kein Fehler: SPEC §5 erlaubt die Trennung als Notlösung, bei 1280 × 800 und 1512 × 860 steht der Name in einer Zeile. |
| G-27 | Overlay-`<img>` ohne Maße | Schon erledigt: `src/lib/crumbOverlay.ts` setzt beim Füllen `width` und `height`. Das leere Bild vorher ist versteckt. |
| B-14 | Topfgröße beim großen Laib | Schon entschieden: SPEC §5 „No pot size anywhere“. Die Kerntemperatur steht in F-32. |
| B-25 | Autolyse und Salz, zwei Wege | Valentins Methode, kein Fehler, kein Vorschlag. |
| B-27 | Kleine Unterschiede FAQ und Rezepte | Doppelt: Schreibweise in F-10 (G-09), 30 % Dinkel in F-21 (G-23). „+70 %“ bei der Ciabatta ist richtig. |
| B-28 | Baguette | Nicht veröffentlicht (`published: false`), außerhalb dieser Runde. |
| U-01 | Erster Bildschirm zeigt nicht, wo die Rezepte sind | Kein Umbau vorgeschlagen, die Pille reicht. Ein Zusatz in der Einleitung wäre Valentins Text und eine neue Entscheidung. |
| U-02 | Eintrag „Start“ fehlt im Menü | Schon entschieden: Runde 6, Block 30, „Start“ ist weg, „pH4“ führt nach Hause. SPEC §3 ist an der Stelle veraltet. |
| U-03 | Ohne JavaScript öffnet „rezepte +“ nichts | Schon gelöst (B-050): Ohne JS gibt es eine Linkliste, die bei Fokus, Hover oder Tippen auf die Pille erscheint, und die Rezepte stehen auf der Startseite. |
| U-14 | „vorabend / tag 1 / tag 2“ ohne Wochentag | Kein eigener Vorschlag, hängt an F-37 (a). SPEC §6 legt die Tagesnamen fest. |
| U-15 | Handgriffe im Zeitplan am Laptop schräg | Absicht: Die Notizen werden gefächert, damit sie sich nicht überdecken (`src/lib/schedule.ts`, `tests/schedule-notes.spec.ts`). Ein Umbau wäre eine Designänderung. |
| U-17 | Kein Weg von der Starterseite zurück zum Rezept | Kein eigener Punkt: mit P-08 reicht „Zurück“. (In P-08 genannt.) |
| U-21 | Im PDF keine Uhrzeit | Nur gelistet, kein Problem. SPEC §8: nur das Wesentliche. |

---

## Zuordnung aller Nummern

- **G:** 01 F-01, 02 F-06, 03 P-06, 04 F-18, 05 F-39, 06 F-39, 07 F-20, 08 F-35, 09 F-10, 10 F-23, 11 F-19, 12 P-03, 13 P-14, 14 P-12, 15 P-13, 16 F-26, 17 P-15, 18 F-27, 19 F-28, 20 F-07, 21 F-24, 22 F-30, 23 F-21, 24 F-08, 25 F-38, 26 verworfen, 27 verworfen
- **B:** 01 F-02, 02 F-03, 03 F-01, 04 F-04, 05 F-05, 06 bis 09 F-11, 10 P-06, 11 F-16, 12 F-12, 13 F-04, 14 verworfen, 15 F-32, 16 F-18, 17 F-13, 18 F-14, 19 F-15, 20 F-29, 21 F-15, 22 F-31 (Teil zu Nr. 18 in P-03), 23 F-06, 24 F-22, 25 verworfen, 26 F-16, 27 verworfen, 28 verworfen
- **U:** 01 bis 03 verworfen, 04 P-08, 05 F-36, 06 P-11, 07 F-36, 08 F-08, 09 F-17, 10 F-39, 11 F-37 (9-px-Teil in P-11), 12 F-07, 13 F-37, 14 verworfen, 15 verworfen, 16 F-09, 17 verworfen (in P-08 gelöst), 18 F-29, 19 F-36, 20 F-39, 21 verworfen, 22 F-38, 23 F-33, 24 F-34, 25 P-10, 26 P-09
