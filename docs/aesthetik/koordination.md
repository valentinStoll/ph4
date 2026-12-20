# Koordination der Ästhetik-Runde (Technik)

Die Technik baut Agent 20 im Commit `feat(aesthetik-infra)`, nach dem Vorbild der Ideen-Runde (Commit a84b51e). Wer eine gemeinsame Datei ändert, trägt Datei, Grund und Commit unten unter „Einträge“ ein. Die Belegung der Dateien pro Agent steht weiter in `docs/koordination.md`.

## Grundregel

Ohne Schalter ist die Seite pixelgleich wie heute. Der normale Build (`npm run build`, `dist/`) enthält nichts aus dieser Runde: gleiche Dateiliste, gleiche Prüfsummen aller HTML-, CSS- und JS-Dateien wie am Tag `sicherung-vor-aesthetik`. Nur `astro dev` und der Ästhetik-Build (`npm run build:aesthetik`, `dist-aesthetik/`) enthalten Varianten, Bedienfeld und Galerie.

## Die Teile

| Teil | Datei |
|---|---|
| Schalter zur Build-Zeit, Listen | `src/lib/aesthetik.ts` (`AESTHETIK_ENABLED`, `STYLE_PROPOSALS`, `COLOUR_THEMES`) |
| Verzeichnisse der Vorschläge | `src/aesthetik/registry-a.ts` (Umsetzer 26), `src/aesthetik/registry-b.ts` (Umsetzer 27), Typen in `src/aesthetik/types.ts` |
| Schalter-Probe `?stil=0a` | `src/aesthetik/registry-probe.ts` (nur für Tests und Bedienfeld, nicht in der Galerie) |
| Farbthemen | `src/aesthetik/themes.ts` (Liste), `src/aesthetik/themes/thema-1.css` bis `thema-3.css` (Paletten), gebündelt von `src/aesthetik/AesthetikThemes.astro` |
| Laufzeit-Skript `?stil=`, `?thema=` | `src/aesthetik/AesthetikRuntime.astro` (im `<head>` von `BaseLayout`) |
| Bedienfeld | `src/aesthetik/AesthetikPanel.astro` (am Ende von `BaseLayout`) |
| Galerie `/aesthetik/` | `src/aesthetik/gallery/AesthetikPage.astro`, Richtung in drei Sätzen in `src/aesthetik/direction.ts` |
| Ästhetik-Build, Videos, Abschalten im normalen Build | `scripts/aesthetik-integration.mjs` |
| Leere Komponente im normalen Build | `src/lib/AesthetikOff.astro` |
| Tests | `tests/aesthetik-infra.spec.ts`, `tests/aesthetik-fixtures.ts` (`aesthetikTest`), Prüfsummen `tests/aesthetik-normal-build.json` |
| Pixel-Basis | `scripts/aesthetik-baseline.mjs`, `scripts/aesthetik-compare.mjs`, siehe `docs/aesthetik/20-basis.md` |

## Warum der normale Build gleich bleibt

- `AESTHETIK_ENABLED` ist im normalen Build `false`. `{AESTHETIK_ENABLED && <… />}` rendert dann nichts.
- Zusätzlich ersetzt der normale Build **jede `.astro`-Datei unter `src/aesthetik/`** durch die leere `src/lib/AesthetikOff.astro`. So kommen auch CSS und Skripte einer Variante nicht in `dist/`. Das gilt nur für `.astro`-Dateien.
- Deshalb die Regel: **Vorhandene Komponenten importieren aus `src/aesthetik/` nur `.astro`-Komponenten.** CSS, TypeScript und Daten einer Variante werden nur von Dateien unter `src/aesthetik/` importiert. Ein `import '../aesthetik/x.css'` oder `import … from '../aesthetik/data/x'` in einer vorhandenen Komponente landet im normalen Build.
- Die Route `/aesthetik/` wird von `scripts/aesthetik-integration.mjs` nur im Dev-Modus und im Ästhetik-Build angemeldet. Keine Datei in `src/pages/` anlegen: sie ergäbe auch im normalen Build eine Seite.

## Einen Vorschlag anmelden (Umsetzer 26 und 27)

1. Nummer und Fassungen kommen aus `docs/aesthetik/25-auswahl.md`. Die Nummer ist eine ganze Zahl (z. B. `22` oder `2203`, je nach Auswahl), die Fassungen heißen `a` bis `d`, von dezent bis radikal.
2. Eintrag im eigenen Verzeichnis: Umsetzer 26 nur in `registry-a.ts`, Umsetzer 27 nur in `registry-b.ts`. Pro Vorschlag `number`, `title`, `summary` (ein Satz, was und warum), `area`, `tryPath` (Seite, auf der man ihn am besten sieht, z. B. `/rezepte/br-01-weizenbrot/`) und alle Fassungen mit `built: false`. Eine doppelt vergebene Nummer bricht den Build ab.
3. Ordner `src/aesthetik/<nr>-<kurzname>/`, darin die Komponente, z. B. `src/aesthetik/22-concrete-grain/ConcreteGrain.astro`.
4. An der Stelle der Variante in der vorhandenen Komponente genau zwei Importzeilen und eine Zeile Markup:
   ```astro
   import { AESTHETIK_ENABLED } from '../lib/aesthetik';
   import ConcreteGrain from '../aesthetik/22-concrete-grain/ConcreteGrain.astro';
   …
   {AESTHETIK_ENABLED && <ConcreteGrain />}
   ```
   Globale Varianten (Schrift, Oberflächen, Seitenwechsel) brauchen keine Stelle in einer Seite: dann im eigenen Commit eine Zeile in `BaseLayout` neben `AesthetikThemes`, nach Eintrag unten.
5. Im Commit, der eine Fassung baut, bei dieser Fassung `built: true` setzen. Erst dann nimmt `?stil=22a` sie an, das Bedienfeld gibt sie frei und die Galerie zeigt den Link.
6. Braucht eine Variante nur CSS oder ein Skript an vorhandenem Markup, ist die Komponente trotzdem der Träger: Sie rendert kein Markup, nur `<style is:global>` und `<script>`.

## CSS und JS an die Fassung hängen

- Das Laufzeit-Skript setzt am `<html>` pro gewähltem Vorschlag `data-stil-<nr>="<fassung>"`, z. B. `data-stil-22="a"`, dazu die Liste in `data-stil="22a,23b"`.
- **Jede Regel einer Variante beginnt mit dem Attribut:** `html[data-stil-22]` (alle Fassungen) oder `html[data-stil-22='b']` (eine Fassung). Ohne Attribut darf keine Regel greifen. Eigenes Markup der Variante steht im Ästhetik-Build immer im HTML und ist ohne Attribut mit `display: none` aus:
  ```css
  .concrete-grain { display: none; }
  html[data-stil-22] .concrete-grain { display: block; }
  ```
  In einer `.astro`-Datei mit eigenem `<style>` steht das Attribut in `:global(...)`: `:global(html[data-stil-22]) .concrete-grain { … }`. Für vorhandenes Markup anderer Komponenten `<style is:global>` nehmen.
- JS: ein normales `<script>` in der Komponente, angemeldet mit `onEachPageLoad` aus `src/lib/pageInit.ts`. Die Fassung zur Laufzeit lesen: `document.documentElement.getAttribute('data-stil-22')` (`null`, wenn aus). Wird im Bedienfeld umgeschaltet, kommt am `document` das Ereignis `ph4:aesthetik`; die Seite lädt dabei nicht neu. Ein Skript, das ohne Attribut läuft, darf nichts verändern (keine Klassen, keine Stile, keine Listener mit Wirkung).
- Beim Seitenwechsel ersetzt der Router die Attribute am `<html>`. Das Laufzeit-Skript setzt sie bei `astro:after-swap` wieder, bevor die neue Seite gemalt wird. Die Auswahl liegt in `sessionStorage` (`ph4-stil`, `ph4-thema`) und gilt für den Tab.
- `?stil=` nennt immer die ganze Auswahl: `?stil=22a,23b` schaltet genau diese zwei ein, `?stil=` oder `?stil=aus` schaltet alle aus. Unbekannte Nummern und nicht gebaute Fassungen werden übergangen.
- Bewegung: jede Variante respektiert `prefers-reduced-motion` (Endbild statt Bewegung). Sichtbarer Fokus, AA-Kontrast und 44 px Trefferfläche am Telefon gelten in jeder Variante.

## Farbthemen

- `?thema=1` bis `?thema=3` setzt `data-thema="1"` am `<html>`; `?thema=` oder `?thema=aus` nimmt es weg. Das Laufzeit-Skript nimmt alle drei Nummern an, das Bedienfeld und die Galerie geben ein Thema erst frei, wenn es in `src/aesthetik/themes.ts` `built: true` hat.
- **Ein Thema überschreibt nur CSS-Variablen**, und nur unter seinem Selektor, in seiner Datei:
  ```css
  html[data-thema='1'] {
    --paper: …;
    --ink: …;
    --accent: …;
  }
  ```
  Keine Selektoren auf Komponenten, keine Eigenschaften außer Custom Properties. Braucht ein Thema mehr (z. B. eine andere Schrift), ist das ein eigener Vorschlag mit `?stil=`.
- Themen und Vorschläge sind frei kombinierbar: `?thema=2&stil=22a`.

## Bedienfeld

- Unten links, klappbar, listet die drei Farbthemen, jeden angemeldeten Vorschlag mit seinen Fassungen und die Schalter-Probe `0`. Nicht gebaute Einträge sind gestrichelt und gesperrt. Bedienbar mit Tastatur (Tab, Pfeiltasten in einer Gruppe, Leertaste), keine Bewegung.
- `?aesthetik-panel=aus` blendet es für Videos aus (bleibt für den Tab, `?aesthetik-panel=an` holt es zurück). Für Videos und Pixelvergleiche ohne URL-Parameter: vor dem Laden `sessionStorage.setItem('ph4-aesthetik-panel', 'aus')` (so macht es `scripts/aesthetik-baseline.mjs`).

## Bauen, ansehen, testen

- In der eigenen Arbeitskopie (`$TMPDIR/ae-<nr>`), nie im Repo: zuerst `npm run build` (normaler Build nach `dist/`, mit den 150 PDFs), dann `npm run build:aesthetik` (nach `dist-aesthetik/`). Der Ästhetik-Build rendert keine PDFs, Vorschaubilder und Icons selbst, er kopiert sie aus `dist/`.
- Ansehen ohne Server: `serveDist(context, { distDir: 'dist-aesthetik' })` aus `scripts/serve-dist.mjs`.
- Tests: `import { aesthetikTest, expect } from './aesthetik-fixtures';`. `aesthetikTest` liefert `dist-aesthetik/` aus und wird übersprungen, wenn der Ordner fehlt. Pro Fassung mindestens: ohne `?stil=` unverändert, mit `?stil=` sichtbar, bei reduzierter Bewegung das Endbild (die Projekte `*-reduced` laufen automatisch mit), axe ohne Befund.
- Vor jedem Commit: `tests/aesthetik-infra.spec.ts` grün. Der erste Test vergleicht `dist/` mit `tests/aesthetik-normal-build.json`. Schlägt er fehl, ist etwas aus der Runde in den normalen Build gerutscht; die Datei **nicht** neu schreiben, sondern den Import finden.
- Pixelgleichheit ohne Schalter prüft Agent 28 mit der Pixel-Basis (`docs/aesthetik/20-basis.md`).
- Videos für die Galerie: `.shots/aesthetik/28-check/videos/`, Namen `<nr><fassung>-<1512|390>.webm` (z. B. `22a-1512.webm`) und `thema-<n>-<1512|390>.webm`. Im Dev-Modus liefert sie der Server unter `/aesthetik-videos/` aus, der Ästhetik-Build kopiert sie nach `dist-aesthetik/aesthetik-videos/`. Nach neuen Videos `npm run build:aesthetik` wiederholen. Fehlt ein Video, zeigt die Galerie ein leeres Feld.

## Einträge

| Datei | Wer | Grund | Commit |
|---|---|---|---|
| `astro.config.mjs` | 20 | Ästhetik-Integration eingebunden, `outDir` `dist-aesthetik/` im Ästhetik-Build, `/aesthetik/` aus der Sitemap | aesthetik-infra |
| `package.json` | 20 | Skript `build:aesthetik` | aesthetik-infra |
| `.gitignore`, `.prettierignore`, `tsconfig.json` | 20 | `dist-aesthetik/` ausgenommen | aesthetik-infra |
| `src/layouts/BaseLayout.astro` | 20 | drei Zeilen `{AESTHETIK_ENABLED && …}`: Laufzeit-Skript und Themen im Kopf, Bedienfeld am Ende | aesthetik-infra |
| `src/aesthetik/registry-a.ts`, `registry-b.ts` | 20 | leer angelegt; gehören ab jetzt Umsetzer 26 und 27 | aesthetik-infra |
| `src/aesthetik/themes.ts`, `themes/thema-*.css` | 20 | drei leere Themen angelegt; gehören ab jetzt dem, der die Paletten baut | aesthetik-infra |
| `src/aesthetik/direction.ts` | 20 | Platzhalter; die drei Sätze aus `21-richtung.md` trägt der Orchestrator ein | aesthetik-infra |
