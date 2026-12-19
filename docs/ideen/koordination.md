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

## Einträge

| Datei | Wer | Grund | Commit |
|---|---|---|---|
