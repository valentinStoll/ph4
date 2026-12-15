# How to run the overnight build (loop)

## Roles (subagents in `.claude/agents/`)
- **builder**: implements one task from `docs/PLAN.md`.
- **verifier**: independent check of that task against its acceptance criteria, SPEC and the reference mockups (runs the tests, takes screenshots, compares). Never edits code. Returns PASS or FAIL with concrete findings.
- **reviewer**: code quality and accessibility review, used in phase 5 and after every phase.

The main session is the **orchestrator**: it picks the next open task, hands it to the builder, then to the verifier, and loops until PASS (max 3 rounds per task; after that: note it as blocked in `progress.md`, move on).

## Start command (paste into Claude Code in the repo)

```
/goal Build the pH4 site as specified in CLAUDE.md, docs/SPEC.md and docs/PLAN.md.
Loop: take the first unchecked task in progress.md → builder subagent implements it →
verifier subagent checks it (tests + screenshots vs. reference mockups) →
on FAIL fix and re-verify (max 3 rounds, then mark BLOCKED with reason) →
on PASS commit "feat(task-X.Y): …" and tick it in progress.md.
After each phase run the reviewer subagent and fix its findings.
Phase 2 tasks marked [P] may run in parallel in git worktrees under .worktrees/ (inside the repo; the sandbox blocks writes outside it), merge afterwards.
Never deploy, never push to main, never invent personal texts (use TODO(valentin)).
Done when every task is ticked or BLOCKED and REPORT.md is written.
```

If `/goal` is not available in your version, start with the same text as a normal prompt plus: "Keep going without asking me; I am asleep. Write questions into progress.md under 'Questions for Valentin'."

## Before going to bed (checklist)
1. Repo created and this package copied in, first commit on `main`, then branch `build/overnight`.
2. `npm` works, Playwright browsers installed (`npx playwright install chromium`).
3. Permissions: allow edits, `npm`, `npx`, `git add/commit` without prompting (e.g. `/permissions` or "accept edits" mode), keep `git push` and network outside npm on ask.
4. Laptop on power, sleep disabled (`caffeinate -dis` on macOS).
5. Start the command above and watch the first task go through once.

## In the morning
Read `REPORT.md` and `progress.md`, run `npm run dev`, look at `.shots/final/`. Then: rewrite texts, choose the Top 5, decide the domain.
