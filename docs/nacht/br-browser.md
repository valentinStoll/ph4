# BR: Browser-Check Safari/WebKit und Firefox (Nachtprogramm Punkt 3, Phase 1)

Stand: 2026-12-23, Build von `2dd2864` (eigene Kopie in `$TMPDIR/br`). Nur Lesen und Prüfen, keine Quelldatei geändert.

## Welche Browser liefen

| Browser | Ergebnis |
|---|---|
| Chromium 1259 (`--single-process`) | läuft; voller Durchlauf |
| WebKit 27.2 (playwright webkit-2405) | **startet nicht** in der Sandbox |
| Firefox 162.0 (playwright firefox-1586) | **startet nicht** in der Sandbox |

`npx playwright install firefox webkit` hat geklappt (Netz frei). Beide Builds liegen jetzt im ignorierten Ordner `.playwright-browsers/` des Repos (`firefox-1586`, `webkit-2405`), Valentin muss also nichts mehr herunterladen.

Genaue Fehler:

- **WebKit:** `browserType.launch: Timeout 180000ms exceeded.` mit
  `Playwright[…] Connection Invalid error for service com.apple.hiservices-xpcservice.` /
  `Error received in message reply handler: Connection invalid`. Die Sandbox verweigert die XPC-Dienste; der Browser hängt beim Start. Das ist derselbe Fehler wie früher (siehe Kopf von `scripts/check-safari.mjs`).
- **Firefox:** Der Prozess endet sofort mit `Could not find profile folder.` (Exit 1). Das passiert auch beim direkten Start des Binärs mit `-profile <Ordner in $TMPDIR>`, mit `HOME`, `XRE_PROFILE_PATH` und `XRE_PROFILE_LOCAL_PATH` auf `$TMPDIR` und mit `launchPersistentContext`. Wahrscheinliche Ursache: Firefox fragt unter macOS den Benutzerordner `~/Library/…` über Cocoa ab, und die Sandbox blockt das.

Deshalb gibt es **keinen** Pixelvergleich WebKit/Firefox gegen Chromium. Gemacht wurden:
1. ein vollständiger Chromium-Durchlauf als Vergleichsbasis (Fehler, Screenshots, Bedienung);
2. eine statische Prüfung des gebauten CSS/JS (`dist/_astro`, alle HTML-Seiten) auf Funktionen, die Safari oder Firefox anders oder gar nicht können.

## 1. Chromium-Basis (1280×800 und 390×844, Mobil mit Touch)

Seiten: `/`, `/mehl/`, `/starter/`, `/impressum/`, `/datenschutz/`, 404, `/pdf/br-01-weizenbrot/`, alle 7 Rezepte mit `?plan=nacht` und `?plan=tag`, `br-01 ?menge=0.5`, `br-01 ?menge=2`, `br-06 ?menge=1.5`. Das sind 24 Seiten × 2 Breiten = 48 Läufe.

- Konsolenfehler und Seitenfehler: **keine**. Einzige Meldung: der erwartete `404` beim Laden der 404-Seite selbst.
- Fehlgeschlagene Requests und 4xx: **keine**. Schriftfehler (`FontFace.status = error`): **keine**. Horizontaler Überlauf: **keiner**.
- Bedienung ohne Fehler: Planwechsel (URL wird `?plan=tag`), Menge (Desktop über „andere menge“, Mobil über die Teileleiste und das Sheet → `&menge=1.5`), Mehlvariante, Pfeil der Schrittbilder, MorphNav auf jeder Seite (`aria-expanded=true`), Tabs des FAQ-Laborbuchs (4 Tabs), Frage antippen (Mobil öffnet das Sheet, Desktop nicht), Tab-Reihenfolge (8 Schritte).
- Screenshots: `.shots/nacht/br/chromium/<seite>-<d|m>[-top|-nav|-focus|-sheet|-faq].png`, Rohdaten in `.shots/nacht/br/chromium/report.json`.
- Das Prüfskript liegt in `.shots/nacht/br/sweep.mjs` und kann jede Engine fahren (siehe unten).

## 2. Befunde aus der statischen Prüfung (Safari/Firefox)

Fast alles ist sauber: `:has()`, `@container` mit Bereichssyntax, `dvh/svh`, `color-mix`, `inert`, `<dialog>.showModal`, `overflow: clip`, AVIF mit WebP-Fallback, Video als H.264 High (`yuvj420p`, läuft in Safari), `-webkit-mask` steht neben `mask`. Unsichere APIs sind abgesichert: `scrollend` hat einen `scroll`-Fallback (BakeMode) bzw. einen Timeout (RecipeList), `navigator.wakeLock` wird vorher geprüft, `startViewTransition` wird vorher geprüft, `video.play()` fängt die Ablehnung ab.

Offene Punkte, nach Gewicht:

**B1. Safe-Area unten auf dem iPhone ohne Wirkung (mittel, nur echtes iPhone)**
- Browser/Seite/Breite: Safari iOS; Rezeptseiten (Teileleiste, Teile-Sheet), Backmodus; 390.
- Was: `PartsSheet.astro` (Z. 105, 113, 222) und `BakeMode.astro` (Z. 86) rechnen mit `env(safe-area-inset-*)`. Das Viewport-Meta hat aber kein `viewport-fit=cover`, deshalb ist `env()` in Safari immer 0. Das Polster ist damit wirkungslos. Ist die Safari-Leiste eingefahren, kann die feste Teileleiste unten am Home-Indikator kleben oder darunter liegen; im Querformat kann der Backmodus an die Notch stoßen.
- Ursache: `src/layouts/BaseLayout.astro:70` `<meta name="viewport" content="width=device-width, initial-scale=1" />`.
- Vorschlag: `content="width=device-width, initial-scale=1, viewport-fit=cover"` in BaseLayout. Danach auf dem iPhone prüfen, ob irgendwo oben oder seitlich Inhalt unter Notch oder Dynamic Island rutscht. `--page-margin` deckt die Seiten im Querformat nicht ab, also bei Bedarf `max(var(--page-margin), env(safe-area-inset-left))`. Ohne echtes Gerät nicht prüfbar, deshalb nicht blind einbauen.

**B2. Zeilenmaße der Handschrift in Safari möglicherweise anders (mittel, prüfen)**
- Browser/Seite: Safari (macOS und iOS); alle Seiten mit Randnotizen bzw. „Leonie Handschrift“.
- Was: `src/styles/fonts.css:40–42` setzt `ascent-override: 78%`, `descent-override: 42%`, `line-gap-override: 0%`. Nach meinem Stand übernimmt Safari diese Descriptoren nicht oder erst in neuen Versionen (nicht verifiziert, weil WebKit hier nicht startet). Ohne Override stehen die Kleinbuchstaben laut Kommentar „far below the middle of a line“. Handnotizen sitzen dann tiefer oder die Zeile ist höher als in Chromium.
- Vorschlag: erst messen. `node scripts/check-safari.mjs webkit` gibt im Probe `ascentOverride: true/false` aus. Ist es `false`: die Metriken direkt in die woff2 schreiben (hhea/OS/2 ascender/descender mit fonttools anpassen), dann braucht es keine Overrides mehr.

**B3. Ältere iPhones (iOS < 16.4) bekommen kein Layout für Breakpoints (niedrig, bewusst entscheiden)**
- Was: Alle Media Queries nutzen die Bereichssyntax (`width<…`, 110 Stellen in 22 Dateien). Safari kann sie erst ab 16.4; Firefox seit Langem. iOS 16.0–16.3 ignoriert damit jede Breakpoint-Regel.
- Vorschlag: so lassen (iOS 16.4 ist von März 2023) und nur notieren. Ein Umbau auf `min-width`/`max-width` wäre groß und betrifft dieselben Dateien wie H.

**B4. Scrollleiste im FAQ-Panel (niedrig, nur Optik)**
- Was: `src/components/HomeLessons.css:427` `scrollbar-width: thin` (mit `scrollbar-color`) kann Safari erst ab 18.2; davor erscheint die System-Scrollleiste. Unter macOS ist sie meist Overlay, also kaum sichtbar. Firefox setzt die Regel um.
- Vorschlag: nichts tun, oder als Fallback `::-webkit-scrollbar { width: 6px }` plus Thumb in `--ink`, wie im Backmodus.

**B5. `text-wrap: pretty` in Firefox ohne Wirkung (niedrig, Optik)**
- Was: `src/styles/type.css:190` und `BakeMode.astro:176`. Firefox bricht dort normal um, einzelne Wörter können allein in der letzten Zeile stehen. `balance` (9 Stellen) läuft in beiden Engines.
- Vorschlag: nichts tun. Es gibt nur ein Fallback ohne Wirkung, kein Fehler.

**B6. Animierte Überschrift (Zeichen-Rects) in Safari (niedrig, prüfen)**
- Was: Der Seitenwechsel in `BaseLayout` (Script) misst jedes Zeichen mit `Range.getClientRects()`, weiches Trennzeichen inklusive, und kopiert `letterSpacing`/`textTransform` in einen Klon mit `viewTransitionName`. WebKit liefert für weiche Trennstriche und Ligaturen andere Rects. Abgesichert ist es: ohne `startViewTransition` (Firefox < 144, ältere Safari) läuft es gar nicht.
- Vorschlag: auf Safari 18+ von Startseite zu Rezept und zurück klicken und auf springende oder doppelte Buchstaben achten.

**B7. Weitere Engine-Unterschiede ohne Handlungsbedarf**
- `mix-blend-mode` (25 Stellen, Papier/Texturen) kann in Safari beim Scrollen über `position: fixed`/sticky Elementen ruckeln: nur von Hand prüfen.
- Bake-Mode `scroll-snap-stop: always` und `overscroll-behavior: contain`: Safari 16+ ok.

## 3. Für Valentin: von Hand prüfen (Safari Mac + iPhone)

WebKit und Firefox sind jetzt installiert. Im eigenen Terminal im Repo:

```sh
npm run build
PLAYWRIGHT_BROWSERS_PATH=.playwright-browsers node .shots/nacht/br/sweep.mjs webkit
PLAYWRIGHT_BROWSERS_PATH=.playwright-browsers node .shots/nacht/br/sweep.mjs firefox
PLAYWRIGHT_BROWSERS_PATH=.playwright-browsers node scripts/check-safari.mjs webkit
```

Die Screenshots landen in `.shots/nacht/br/<browser>/` (gleiche Dateinamen wie `chromium/`), die Konsolen- und Bedienfehler in `report.json`. Danach kann Phase 2 den Pixelvergleich machen.

Auf dem iPhone (Safari, echtes Gerät):
1. Rezeptseite: nach unten scrollen, bis die Safari-Leiste einfährt. Liegt die Teileleiste frei über dem Home-Indikator? Sheet öffnen, Menge 1,5× wählen, schließen. (B1)
2. Backmodus im Querformat: stößt etwas an die Notch? Wischen zwischen Schritten, Knopf „wach bleiben“. (B1)
3. Randnotizen in Handschrift: sitzen sie auf der Linie wie am Mac in Chrome? (B2)
4. Startseite: Laib-Animation, Mühlenvideo (auch im Stromsparmodus: dann bleibt das Standbild stehen, das ist ok), FAQ-Laborbuch: Tab wechseln, Frage antippen, Sheet schließen.
5. Seitenwechsel Start → Rezept → zurück (Wischgeste): springt die Überschrift? (B6)
6. MorphNav öffnen und schließen, auch nach dem Zurückwischen.
7. PDF-Knopf: lädt die Datei, öffnet sich in der Vorschau.

Am Mac in Safari: Tab-Taste (Safari springt nur mit Option-Tab zu Links, außer man stellt es in den Einstellungen unter „Erweitert“ um). Sind die Sucherecken am Fokus sichtbar?
