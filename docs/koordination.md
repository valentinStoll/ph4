# Koordination der Agenten

Rule from Valentin (2026-12-19): work in parallel where it is safe. Tasks that only touch their own new files (new drawings as own components, analyses, drafts) may run at the same time. Changes to the same components or pages (e.g. WorkPlan, PartsList, home page, recipe page, BaseLayout, global styles, content files, tests of those) run one after another. Every agent commits only its own files, with a pathspec (`git commit -- <files>`), never `git add -A` or `git commit -a`.

## Rules

1. Before starting, add your row to "Aktiv" below (agent, task, files you will create or change). Commit only this file with a pathspec.
2. A file listed by another active agent is locked. If you need it, write a request under "Anfragen" and wait, or ask the orchestrator.
3. Shared tree: only one agent at a time runs `npm run build`, `npm run build:*` or the full Playwright suite in the repo (the "Bau-Schlüssel" below). Analysis agents use the snapshot build `.shots/aesthetik/stand-dist/` (serve it with `serveDist(context, { distDir: '.shots/aesthetik/stand-dist' })`) and never build in the repo.
4. Never switch branches, stash, reset or checkout files in the shared tree while others work.
5. Temp scripts: `scripts/.tmp-<agent>-*.mjs`; shots: your own folder under `.shots/`. Delete your temp scripts at the end.
6. When done, move your row to "Fertig" with your commit hashes.

## Bau-Schlüssel

Holder: Einbau Teil 2 (commits 17 to 26), until its final report.

## Aktiv

| Agent | Task | Files |
|---|---|---|
| Einbau Teil 2 | Valentin's answers and points A to E, REPORT.md section 16 | src/components, src/lib, src/pages, src/content, src/styles, tests, scripts/export-texts.mjs, REPORT.md, progress.md, docs/TEXTE.md |
| Agent 21 | Ästhetik-Direktor, direction | docs/aesthetik/21-richtung.md (new), .shots/aesthetik/21/ |

## Anfragen

(none)

## Fertig

| Agent | Task | Commits |
|---|---|---|
| Einbau Teil 1 | points 01 to 16, REPORT.md section 15 | 8c34b71 … 76def6f |
