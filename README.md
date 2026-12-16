# pH4

Personal sourdough recipe site (Astro, static output). Content is German, code is English.

## Local

    npm ci
    PLAYWRIGHT_BROWSERS_PATH=.playwright-browsers npx playwright install chromium   # once, for PDFs/icons/tests
    npm run build    # astro build + recipe PDFs + icons/OG images
    npm run check

## Deploy to GitHub Pages (manual)

The workflow `.github/workflows/deploy.yml` runs only via `workflow_dispatch`; nothing deploys automatically.

1. Repository Settings, Pages, Source: **GitHub Actions** (once).
2. Optional, Settings, Secrets and variables, Actions, Variables: `PH4_SITE` (origin, e.g. `https://user.github.io` or a custom domain) and `PH4_BASE` (e.g. `/ph4/`, or `/` for a custom domain).
   Defaults: site `https://<owner>.github.io`, base `/<repo-name>/` (`/` when the repository is named `<owner>.github.io`). Site and base are validated (`https://host[:port]`, `/segment/`); invalid values fail the run.
3. Actions, "Deploy to GitHub Pages", Run workflow (optionally override site/base as inputs; input beats variable beats default).

The build installs Chromium via Playwright (needed for the PDFs and icons), runs `npm run check`, `npm run test:content` and `npm run build`, then removes `dist/test/` and `dist/assets/grade-sprite.jpg` (test-only) and uploads `dist/`. No `.nojekyll` is needed: `actions/deploy-pages` does not run Jekyll.
