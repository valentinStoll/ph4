# Review 6: Vorher-Bilder

Stand: 2026-12-18, Branch `review/agenten`, Commit d8bc1af, `dist/` wie gebaut. Am Repo nichts geändert außer dieser Datei.

Ordner: `.shots/review/6-check/vorher/` (68 Bilder, 35 MB, dazu `measurements.json` mit allen Messwerten). Breiten: 1512×860, 1280×800, 390×844 (Handy, 2×). PDF-Blätter: Druckseite `/pdf/<blatt>/` bei 794×1123 (A4 wie im Build). Bei den Bildern von Startseite und Reglern ist der feste Kopf („PH4 rezepte +“) ausgeblendet, damit er nichts verdeckt.

Skript für die Nachher-Bilder: `/tmp/claude-501/review-6-shots.mjs`. Nach `scripts/` kopieren und mit Zielordner aufrufen, z. B. `PLAYWRIGHT_BROWSERS_PATH=.playwright-browsers node scripts/.tmp-review-6-shots.mjs .shots/review/6-check/nachher`. Gestrichene FAQ-Fragen meldet es in `measurements.json` als „missing“, statt abzubrechen.

## FAQ (Startseite, „Was ich gelernt habe“)

Kategorien heute: Erste Schritte, Starter, Teig & Gare, Backen & Aufbewahren, Mehl, Equipment.

- **P-01** `P-01-faq-teig-gare-{1512,1280,390}.png`: Thema „Teig & Gare“ (10 Fragen), „Die Stockgare lief 12–16 Stunden.“ offen.
- **P-02** `P-02-faq-teig-gare-{1512,1280,390}.png`: dasselbe Thema, „Wohin mit den Saaten?“ offen.
- **P-03** `P-03-faq-teig-gare-{1512,1280,390}.png`: Thema zu, es endet mit „Wann wird der Toast gebacken, damit er mild bleibt?“ (nachher soll es mit „Geht es beim Toast auch ohne Kochstück?“ enden).
- **P-04** `P-04-faq-backen-aufbewahren-{1512,1280,390}.png`: Thema „Backen & Aufbewahren“ (9 Fragen), „Der Teig lässt sich warm schlecht einschneiden.“ offen.
- **P-05** `P-05-faq-backen-aufbewahren-{1512,1280,390}.png`: dasselbe Thema, „Die Kruste am Ausbund wird fast schwarz.“ offen.
- **P-06** `P-06-faq-backen-bis-equipment-{1512,1280,390}.png`: Ende von „Backen & Aufbewahren“, Überschrift „Mehl“ mit ihrer einzigen Frage (offen), Anfang von „Equipment“.
- **P-07** `P-07-faq-backen-aufbewahren-{1512,1280,390}.png`: Thema „Backen & Aufbewahren“, „Der Laib reißt seitlich auf statt nach oben.“ offen (6. Frage).

## Verhalten und Darstellung

- **P-08** BR-02, Ablauf als Folge, je Breite:
  - `P-08-1-geladen-regler-*`, `P-08-1-geladen-stueckliste-*`: nach dem Laden. Dunkel, Weizen + Dinkel, Über Nacht, 1×, „1 laib“.
  - `P-08-2-gewaehlt-regler-*`, `P-08-2-gewaehlt-stueckliste-*`: nach der Wahl Hell, Weizen, An einem Tag, 2× („andere menge“ offen). „2 laibe“, PDF-Link `br-02-vollkornbrot-mild-weizen-tag-2x.pdf`. Die Adresse bleibt `/rezepte/br-02-vollkornbrot/` ohne Parameter.
  - `P-08-3-starter-*`: `/starter/` nach Klick auf „ST-00 →“ in der Stückliste (am Handy im offenen Blatt).
  - `P-08-4-zurueck-regler-*`, `P-08-4-zurueck-stueckliste-*`: nach „Zurück“. Bei allen drei Breiten wieder Dunkel, Weizen + Dinkel, Über Nacht, 1×, „1 laib“, PDF-Link `br-02-vollkornbrot.pdf`. Die Wahl ist verloren (der Fehler aus U-04).
  - Am Handy zeigt `…-stueckliste-390` die Leiste unten („6 zutaten ↑“); die Menge steht dort nicht.
- **P-09** `P-09-br-02-blatt-40ms-{reduce,no-preference}-390.png` und `P-09-br-02-blatt-offen-{reduce,no-preference}-390.png`: Stückliste am Handy 40 ms und 840 ms nach dem Tippen. Messung mit `reducedMotion: 'reduce'`: `getComputedStyle(dialog, '::backdrop')` ergibt `transition: opacity 0.45s cubic-bezier(0.2, 0.8, 0.2, 1)`. Das Blatt selbst hat 0,00001 s (die globale Regel), der Hintergrund behält die 0,45 s. Ohne reduzierte Bewegung ebenfalls 0,45 s. Auf den Standbildern ist der Unterschied kaum zu sehen; der Messwert ist der Beleg.
- **P-10** `P-10-home-mehl-zeilen-390.png`: Startseite, beide Zeilen zu. Höhe der `summary`: „Mehle“ **34 px**, „Welches Mehl ergibt welches Brot?“ **91,8 px** (die Überschrift bricht in drei Zeilen um, liegt also schon über 44 px). Nur „Mehle“ ist zu niedrig.
- **P-11** `P-11-br-02-regler-390.png`: BR-02 oben, Regler „basis“, „vollkorn“ und „plan“. Schriftgröße gemessen: alle drei **9 px**.
- **P-12** `P-12-br-02-schliessen-390.png`: Kopf des offenen Blatts, „1 laib schließen↓“, kein Leerzeichen vor dem Pfeil.
- **P-13** Stückliste-Kopf:
  - `P-13-br-0{5,6,7}-stueckliste-{1512,1280}.png`: groß geschrieben, „1 Toastbrot“, „1 Focaccia“, „2 Ciabatta“.
  - `P-13-br-0{5,6,7}-blatt-kopf-390.png`: am Handy steht im Kopf des Blatts schon „1 toastbrot“, „1 focaccia“, „2 ciabatta“ (klein). Die Änderung wirkt also nur auf Desktop sichtbar. „kleinere form“ (Toast, 0,5×) habe ich nicht aufgenommen.

## PDF

- **P-14** Druckseiten `P-14-pdf-br-01-weizenbrot.png` (Landbrot), `P-14-pdf-br-01-weizenbrot-mild.png`, `P-14-pdf-br-05-sauerteig-toast.png`. Gemessen: „Weizenmehl 550 S-Fit“ bricht in 2 Zeilen um („550 S-“ / „Fit“), bei BR-05 „Weizenmehl T65/T55/550 S-Fit (Kochstück)“ 3 Zeilen und „Weizenmehl T65/T55/550 S-Fit“ 2 Zeilen. Dazu die Vorschau auf der Rezeptseite: `P-14-br-01-{standard,mild}-pdf-vorschau-{1512,1280}.png`. Die Vorschau ist ein festes Bild je Rezept und wechselt nicht mit der Variante (beide Bilder gleich). Ein Blatt `br-01-weizenbrot-herzhaft-*` gibt es nicht; die Standardvariante heißt `br-01-weizenbrot`.
- **P-15** `P-15-pdf-br-04-saatenbrot-nacht-2x.png`, `P-15-pdf-br-04-saatenbrot-tag-2x.png`. Heute: „abgedeckt in kühlschrank“ (1 Zeile, nur Über Nacht) und „oben anfeuchten, in leinsamen, saatenseite unten in gärkorb“ (3 Zeilen auf beiden Blättern). Die Seite passt (Höhe 1123 px = A4).
