# Koordination der Ideen-Umsetzung

Gemeinsame Dateien werden nur nach einem Eintrag hier geändert. Wer eine gemeinsame Datei ändert, trägt Datei, Grund und Commit ein.

## Technik (verbindlich, baut Agent 18 als ersten Commit)

- Schalter zur Build-Zeit: `IDEAS_ENABLED = import.meta.env.DEV || process.env.PH4_IDEEN === '1'`, an einer Stelle (z. B. `src/lib/ideas.ts`). Ist er aus, rendert keine Idee Markup, CSS oder JS, und es gibt keine Route `/ideen`. Der normale Build muss pixelgleich bleiben, und das HTML soll sich möglichst nicht ändern.
- Zur Laufzeit liest ein kleines Skript (nur bei `IDEAS_ENABLED`) `?idee=` und setzt am `<html>` z. B. `data-idee-3="b"`. Ideen hängen ihr CSS und JS an diese Attribute. Die gewählten Ideen bleiben beim Seitenwechsel erhalten (sessionStorage oder Weitergabe des Parameters).
- Ideen-Schalter: kleines Bedienfeld, nur bei `IDEAS_ENABLED`, listet alle Ideen und Fassungen.
- Ideen-Build: `npm run build:ideen` (setzt `PH4_IDEEN=1`, Ausgabe `dist-ideen/`, in `.gitignore`). `serveDist(context, { distDir })` in `scripts/serve-dist.mjs` nimmt schon einen anderen Ordner an; Prüfungen und Videos liefern damit den Ideen-Build aus.
- Galerie `/ideen` (nur bei `IDEAS_ENABLED`): oben das Ästhetik-Leitbild in drei Sätzen; pro Idee Titel, ein Satz was und warum, Videos der Fassungen, Links `?idee=…`. Videos liegen in `.shots/ideen/`; sie kommen nicht in Git und nicht in den normalen Build.
- Ideen-Nummern und Fassungen stehen in einer Datei (z. B. `src/lib/ideas.ts`), die Galerie und Schalter lesen.

## Bereiche

- A (Agent 18): Startseite, Navigation, Seitenwechsel, globale Elemente.
- B (Agent 19): Rezeptseiten, Starter-Seite, PDF.

## So ist die Technik gebaut (Agent 18)

Die Technik steht im Commit `feat(ideen-infra)`. Abweichungen von der Planung oben:

- Die Galerie liegt nicht in `src/pages/ideen.astro`, sondern in `src/ideas/gallery/IdeenPage.astro`. Die Route `/ideen/` wird von `scripts/ideas-integration.mjs` nur im Dev-Modus und im Ideen-Build angemeldet. Eine Datei in `src/pages/` würde auch im normalen Build eine Seite ergeben.
- Die Tests liegen in `tests/ideen-a.spec.ts` (Bereich A) und `tests/ideen-b.spec.ts` (Bereich B, legt Agent 19 an), wie in `17-auswahl.md`.

### Die Teile

| Teil | Datei |
|---|---|
| Schalter zur Build-Zeit, Liste aller Ideen | `src/lib/ideas.ts` (`IDEAS_ENABLED`, `IDEAS`) |
| Verzeichnisse | `src/ideas/registry-a.ts`, `src/ideas/registry-b.ts`, Typen in `src/ideas/types.ts` |
| Laufzeit-Skript `?idee=` | `src/ideas/IdeasRuntime.astro` (im `<head>` von `BaseLayout`) |
| Bedienfeld | `src/ideas/IdeasPanel.astro` (am Ende von `BaseLayout`) |
| Linienarten der Familie „Zeichnung“ | `src/ideas/drawing.css`, Punktraster in `src/ideas/DrawingPatterns.astro` |
| Galerie | `src/ideas/gallery/IdeenPage.astro` |
| Ideen-Build, Videos, Abschalten im normalen Build | `scripts/ideas-integration.mjs` |
| Tests gegen den Ideen-Build | `tests/ideen-fixtures.ts` (`ideasTest`) |

### Warum der normale Build gleich bleibt

- `IDEAS_ENABLED` ist im normalen Build `false`. `{IDEAS_ENABLED && <… />}` rendert dann nichts.
- Zusätzlich ersetzt der normale Build **jede `.astro`-Datei unter `src/ideas/`** durch die leere `src/lib/IdeaOff.astro`. So kommen auch CSS und Skripte einer Idee nicht in `dist/`. Das gilt nur für `.astro`-Dateien.
- Deshalb die Regel: **Vorhandene Komponenten importieren aus `src/ideas/` nur `.astro`-Komponenten.** CSS, TypeScript und Daten einer Idee werden nur von Dateien unter `src/ideas/` importiert. Ein `import '../ideas/x.css'` oder `import … from '../ideas/data/x'` in einer vorhandenen Komponente landet im normalen Build.
- `tests/ideen-a.spec.ts` prüft das: gleiche Dateiliste, gleiche Prüfsummen aller HTML-, CSS- und JS-Dateien wie am Tag `sicherung-vor-ideen` (`tests/ideen-normal-build.json`), keine Spur von `data-idee` oder `/ideen/`.

### Eine Idee anmelden (Agent 19: I-08 bis I-14)

1. Ordner `src/ideas/i08-time-band/` anlegen, darin eine Komponente, z. B. `TimeBand.astro`. Zusatzdaten nach `src/ideas/data/`.
2. An der Stelle der Idee in der vorhandenen Komponente genau zwei Zeilen: im Kopf `import { IDEAS_ENABLED } from '../lib/ideas';` und `import TimeBand from '../ideas/i08-time-band/TimeBand.astro';`, im Markup `{IDEAS_ENABLED && <TimeBand … />}`.
3. In `src/ideas/registry-b.ts` bei der gebauten Fassung `built: true` setzen. Erst dann nimmt `?idee=8a` sie an, das Bedienfeld gibt sie frei und die Galerie zeigt den Link.
4. Braucht eine Idee nur CSS oder ein Skript an vorhandenem Markup, ist die Komponente trotzdem der Träger: Sie rendert kein Markup, nur `<style is:global>` und `<script>`.

### CSS und JS an die Fassung hängen

- Das Laufzeit-Skript setzt am `<html>` pro gewählter Idee `data-idee-<nr>="<fassung>"`, z. B. `data-idee-8="a"`, dazu die Liste in `data-ideen="8a,10b"`.
- CSS: jede Regel beginnt mit `html[data-idee-8]` (alle Fassungen) oder `html[data-idee-8='b']` (eine Fassung). Das Markup der Idee darf immer im HTML des Ideen-Builds stehen; ohne Attribut ist es mit `display: none` aus. Muster:
  ```css
  .time-band { display: none; }
  html[data-idee-8] .time-band { display: block; }
  ```
  In einer `.astro`-Datei mit eigenem `<style>` steht das Attribut in `:global(...)`: `:global(html[data-idee-8]) .time-band { … }`. Für vorhandenes Markup anderer Komponenten `<style is:global>` nehmen.
- JS: ein normales `<script>` in der Komponente, angemeldet mit `onEachPageLoad` aus `src/lib/pageInit.ts`. Die Fassung zur Laufzeit lesen: `document.documentElement.getAttribute('data-idee-8')` (ist `null`, wenn die Idee aus ist). Wird im Bedienfeld umgeschaltet, kommt am `document` das Ereignis `ph4:ideen`; die Seite lädt dabei nicht neu.
- Beim Seitenwechsel ersetzt der Router die Attribute am `<html>`. Das Laufzeit-Skript setzt sie bei `astro:after-swap` wieder. Die Auswahl liegt in `sessionStorage` (`ph4-ideen`) und gilt für den Tab.
- `?idee=` nennt immer die ganze Auswahl: `?idee=8a,10b` schaltet genau diese zwei ein, `?idee=` oder `?idee=aus` schaltet alles aus.
- Zeichnungen: `import '../drawing.css'` in der Komponente der Idee, Klassen siehe Kopf der Datei. Für das Punktraster einmal pro Seite `<DrawingPatterns />` rendern.

### Bauen, ansehen, testen

- `npm run build` zuerst (normaler Build nach `dist/`), dann `npm run build:ideen` (nach `dist-ideen/`). Der Ideen-Build rendert keine PDFs, Vorschaubilder und Icons selbst, er kopiert sie aus `dist/`.
- Ansehen ohne Server: `serveDist(context, { distDir: 'dist-ideen' })`.
- Tests: `import { ideasTest, expect } from './ideen-fixtures';`. `ideasTest` liefert `dist-ideen/` aus und wird übersprungen, wenn der Ordner fehlt. Pro Idee mindestens: ohne `?idee=` unverändert, mit `?idee=` sichtbar, bei reduzierter Bewegung das Endbild (die Projekte `*-reduced` laufen automatisch mit).
- Bedienfeld für Videos ausblenden: `?ideen-panel=aus` (bleibt für den Tab, `?ideen-panel=an` holt es zurück).
- Videos für die Galerie: `.shots/ideen/20-check/videos/<nr><fassung>-<1512|390>.webm`, z. B. `8a-1512.webm`. Im Dev-Modus liefert sie der Server unter `/ideen-videos/` aus, der Ideen-Build kopiert sie nach `dist-ideen/ideen-videos/`. Nach neuen Videos also `npm run build:ideen` wiederholen. Fehlt ein Video, zeigt die Galerie ein leeres Feld.

## Einträge

| Datei | Wer | Grund | Commit |
|---|---|---|---|
| `astro.config.mjs` | 18 | Ideen-Integration eingebunden, `outDir` `dist-ideen/` im Ideen-Build, `/ideen/` aus der Sitemap | ideen-infra |
| `package.json` | 18 | Skript `build:ideen` | ideen-infra |
| `.gitignore`, `.prettierignore`, `tsconfig.json` | 18 | `dist-ideen/` ausgenommen | ideen-infra |
| `src/layouts/BaseLayout.astro` | 18 | zwei Zeilen `{IDEAS_ENABLED && …}`: Laufzeit-Skript im Kopf, Bedienfeld am Ende | ideen-infra |
| `src/ideas/registry-b.ts` | 18 | angelegt mit I-08 bis I-14, alle Fassungen offen; gehört ab jetzt Agent 19 | ideen-infra |
| `src/layouts/BaseLayout.astro` | 18 | eine Zeile `{IDEAS_ENABLED && <RowOpens />}` nach dem Bedienfeld (I-02, der Seitenwechsel gilt für jede Seite) | ideen-I-02a |
| `src/components/FaqItem.astro` | 18 | vier Zeilen `{IDEAS_ENABLED && …}`: Laib-Zeichnung vor der ersten Frage der Gruppe und Positionsnummer in der Frage (I-04), Equipment-Zeichnungen unter Zwischentitel und Antwort (I-05). Jede rendert nur bei ihrer einen Frage etwas | ideen-I-04a, ideen-I-05a |
| `src/components/RecipeList.astro`, `HomeIntro.astro`, `FlourOverview.astro`, `src/pages/index.astro`, `src/pages/404.astro` | 18 | je eine oder zwei Zeilen `{IDEAS_ENABLED && …}` (I-03, I-01, I-06, I-07) | je Idee |

Zwei Dinge, die beim Bauen aufgefallen sind (für Agent 19):

- Eine vorhandene Komponente darf aus `src/ideas/` nur `.astro`-Dateien importieren. Ein Import einer `.ts`-Datei von dort (oder ein Haken in `HomeLessons.astro`) hat die Reihenfolge der Stylesheets im normalen Build verändert. Nach jedem neuen Haken `npm run build` und den Test „normal build is untouched“ laufen lassen.
- Ein Haken mitten in Text (`<span>{…}{text}</span>`) verändert Leerzeichen im normalen Build, sobald Prettier umbricht. Den Haken als eigenes Kind daneben setzen und per CSS platzieren.

## Bereich B (Agent 19)

Keine gemeinsame Datei aus Bereich A geändert. Haken (`{IDEAS_ENABLED && …}`) stehen nur in Dateien von Bereich B:

| Datei | Was | Commit |
|---|---|---|
| `src/pages/rezepte/[slug].astro` | Band im Kopf und Schalter „ab jetzt“ (I-08), Zeichnen des Zeitplans (I-09), Zählwerk (I-11), Stückliste liest mit (I-12), Punktraster-Muster und `recipeCode` an den Arbeitsplan (I-13) | je Idee |
| `src/components/PartsList.astro` | Bäckerprozent: Maßstab, Zeilen-Linie, Kopf (I-10); Merkhilfe: Spaltenkopf, Zelle, Block unter der Tabelle (I-14) | ideen-I-10a, I-10b, I-14a |
| `src/components/ScheduleBarHorizontal.astro`, `ScheduleBarVertical.astro` | Marken „ab jetzt“ (I-08 b) | ideen-I-08b |
| `src/components/PartsSheet.astro` | Zeile in der schwarzen Leiste (I-12) | ideen-I-12a |
| `src/components/WorkPlan.astro` | Zeichnung in der Phasen-Spalte und unter dem Schritt-Text, neue Eigenschaft `recipeCode` (I-13) | ideen-I-13a |
| `src/pages/starter.astro` | Glas am Maßstab im Standard-Slot von `StarterJar` (I-14) | ideen-I-14a |

Was beim Bauen aufgefallen ist:

- Ein Haken in `StarterJar.astro` verändert die Reihenfolge der Stylesheets im normalen Build (Startseite, Starterseite, `/test/starter-jar/`), auch wenn er nur `.astro`-Dateien importiert. I-14 hängt deshalb an der Seite (`starter.astro`, Slot) und rechnet die Zeichengröße des Glases selbst nach.
- Zusatzdaten stehen nur unter `src/ideas/data/` (`bakersRoles.ts`, `stepUses.ts`, `stepDrawings.ts`). Jede Tabelle bricht den Ideen-Build ab, wenn sie nicht mehr zum Rezepttext passt.
- I-08 ist von Valentin verworfen (beide Fassungen). Der Code steht noch, I-09 b sperrt nur dessen Schalter, solange gezeichnet wird.
