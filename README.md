# pH4

Personal sourdough recipe site (Astro, static output). Content is German, code is English.

## Local

    npm ci
    PLAYWRIGHT_BROWSERS_PATH=.playwright-browsers npx playwright install chromium   # once, for PDFs/icons/tests
    npm run build    # astro build + recipe PDFs + icons/OG images
    npm run check

## Fotos

Valentin's own photos reach the site through `incoming/fotos/` (macOS only, needs `sips`):

1. **Crop** the photo yourself. Nothing crops it later; the frame on the page takes the photo's ratio.
2. **Put it into `incoming/fotos/`**, named like its target on the site, HEIC or JPG: `valentin.HEIC`, `weizenbrot-krume.jpg`.
3. **Run `npm run fotos`**. It converts HEIC to JPG with `sips`, turns the photo upright (camera rotation tag), applies `tools/photo_look.py` (width 1600, strength 0.6) and writes `src/assets/photos/<name>.jpg`. Only photos whose edited version is missing or older are processed; at the end it lists what it did.

Once, before the first run: `python3 -m venv .venv && .venv/bin/pip install numpy pillow`.

## Deploy to GitHub Pages (manual)

The workflow `.github/workflows/deploy.yml` runs only via `workflow_dispatch`; nothing deploys automatically.

1. Repository Settings, Pages, Source: **GitHub Actions** (once).
2. Optional, Settings, Secrets and variables, Actions, Variables: `PH4_SITE` (origin, e.g. `https://user.github.io` or a custom domain) and `PH4_BASE` (e.g. `/ph4/`, or `/` for a custom domain). For the planned domain: `PH4_SITE=https://ph4-sauerteig.de`, `PH4_BASE=/`; DNS and Pages steps in `docs/livegang.md`, section "Domain".
   Defaults: site `https://<owner>.github.io`, base `/<repo-name>/` (`/` when the repository is named `<owner>.github.io`). Site and base are validated (`https://host[:port]`, `/segment/`); invalid values fail the run.
3. Actions, "Deploy to GitHub Pages", Run workflow (optionally override site/base as inputs; input beats variable beats default).

The build installs Chromium via Playwright (needed for the PDFs and icons), runs `npm run check`, `npm run test:content` and `npm run build`, then removes `dist/assets/grade-sprite.jpg` (used only by the reference mockups) and uploads `dist/`. No `.nojekyll` is needed: `actions/deploy-pages` does not run Jekyll.

## Impressum address

The Impressum shows the postal address as an image, never as text. `npm run impressum:anschrift -- "Line 1" "Line 2"` renders the lines in the site's body type into `src/assets/imprint/anschrift.png`; then set `IMPRINT_ADDRESS_IMAGE = 'anschrift.png'` in `src/config.ts`. The contact address is `CONTACT_EMAIL` in the same file.

## Licence

The code is MIT licensed, see `LICENSE`. Texts, photos, video, drawings and the handwriting are excluded (all rights reserved), see `CONTENT-LICENSE.md`, which also lists the third-party fonts and textures with their licences (texts in `licenses/`).
