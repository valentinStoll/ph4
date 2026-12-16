# BUGS

Quality loop (from 2026-12-16): critics add findings, builder fixes in batches, verifier re-checks.
Severity: high (broken, wrong, or Valentin-reported), medium (confusing, visibly off), low (polish).
Screenshots live under `.shots/` (not committed). One row per finding, no duplicates.

| id | severity | route | viewport | what is wrong | screenshot | status |
|----|----------|-------|----------|---------------|------------|--------|
| B-001 | high | /rezepte/* (PDF block), /pdf/* | all | PDF does not work (reported by Valentin). Suspected: PDFs, preview images and the size are generated only by `npm run build` (scripts/build-pdfs.mjs), so in `npm run dev` the link 404s, the preview is missing and `__PDF_SIZE__` shows literally. Must work in dev and in the build: link, preview image, download. **cause:** the built site is fine (valid PDFs, correct href/download/preview/size); it fails only in `npm run dev`, where no PDF/preview exist and `__PDF_SIZE__` showed literally. Fix: dev-only integration scripts/dev-pdf.mjs renders PDF and preview on demand (fallback: redirect to /pdf/<slug>/ and SVG frame); dev size text is plain "pdf" (src/lib/pdfAssets.ts). On-demand rendering could not be run here (no port binding). | .shots/bugs-b1/mobile/rezepte-br-01-weizenbrot.png | fixed |
| B-002 | high | / | 390×844 | Mobile home: the starter jar animation is shown too large. Show it compact, like the small jar in reference/mockups/Final-Mobil-Start, still animated. (Reported by Valentin.) **cause:** artOnly rendered the full 58x36 jar scaled to the box width. Fix: compact 12x7 animated jar (renderCompactJarFrame) in a 120px column right of the text, as in the mockup. | .shots/bugs-b1/mobile/home.png | fixed |
| B-003 | low | /rezepte/* (PDF), /pdf/* | all | PDF footer prints the PH4_SITE default `example.org` in local builds; correct once deployed with PH4_SITE set. Consider showing the configured site only when set, else omit the URL line. | .shots/bugs-b1/mobile/rezepte-br-01-weizenbrot.png | open |
| B-004 | low | / | 390×844 | "ST-00" label in the mobile starter box uses the stencil display font at 14px; Final-Mobil-Start uses Martian Mono 10px. Check against SPEC. | .shots/bugs-b1/mobile/home.png | open |
| B-005 | low | /rezepte/* | dev only | If dev PDF rendering fails, the 302 fallback on a `download` link saves the HTML print page as the download. | – | open |
