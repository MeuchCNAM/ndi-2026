# Decision log

One entry per decision that binds future work. A working direction, not a
contract: when the night shows a better way, add an entry that supersedes the
old one, so the history stays readable. Only decide what the current task
needs.

| ID    | Decision                                                                                                  | Status   |
| ----- | --------------------------------------------------------------------------------------------------------- | -------- |
| D-001 | One Next.js app at the repo root; no separate backend unless the subject needs one                        | agreed   |
| D-002 | Agent-driven workflow: backlog tasks, one worktree and branch per task, squash-merged (replaced by D-008) | replaced |
| D-003 | Structure enforced by lint (file and component size, tokens only, import direction)                       | agreed   |
| D-004 | Agent guardrails are deny rules plus lint and git hooks, not PreToolUse hooks                             | agreed   |
| D-005 | UI copy in French                                                                                         | agreed   |
| D-006 | Local only for now: no remote, CI or hosting until a deliverable needs one (replaced by D-008)            | replaced |
| D-007 | GitHub Actions CI: `pnpm check`, commit messages, production build and Playwright                         | agreed   |
| D-008 | GitHub issues for the work, PRs that merge themselves when CI passes; no GitHub Project                   | agreed   |

---

### D-001 One Next.js app at the repo root

**Agreed 2026-12-02.** Next.js 16 (App Router, Server Components, Server
Actions, Cache Components) covers a UI and a small backend in one process,
which is what a one-night app needs. Data storage is decided once the
subject is known (a new entry): start with the simplest thing that works
for the demo.

### D-002 Agent-driven workflow

**Replaced by D-008 (2026-12-03).** Was: Tasks live in `docs/backlog.md`, not an issue
tracker: nothing to set up, and agents read and claim them like any file.
Several agents work at once, each in its own git worktree
(`.claude/worktrees/`) on `type/T-07`, merged into `main` with
`git merge --squash` once `pnpm check` passes. The squash commit's body
carries the why, as a PR body would.

### D-003 Structure enforced by lint

**Agreed 2026-12-02.** 200 lines per file, 120 per component, tokens only,
import direction `ui ← layout ← sections ← app`, no unused code (fallow).
Agents follow what a tool checks, and forget what a doc asks. When a rule fires, split the code.

### D-004 Agent guardrails

**Agreed 2026-12-02.** `.claude/settings.json` denies `--no-verify`,
`LEFTHOOK=0`, reading `.env*` and editing the lockfile; a Stop hook runs
typecheck and lint when code changed. Lint suppressions must name the rule
and a reason (`scripts/check-suppressions.sh`).

### D-005 UI copy in French

**Agreed 2026-12-02.** The contest and its juries are French. Revisit if the
subject or a challenge asks for another language (or for i18n).

### D-006 Local only for now

**Replaced by D-008 (2026-12-03): the repo goes on GitHub.** Was: No GitHub remote, no CI, no hosting yet. When the
deliverables call for a public repo or a deployed URL, add a decision for
where, and a CI running `pnpm check` + `pnpm build`.

### D-007 GitHub Actions CI

**Agreed 2026-12-03.** Prepared before the repo goes on GitHub, so the first
push is checked (amends D-006 for CI; hosting is still open). Two parallel
jobs: `static` (what `pnpm check` runs, the commit messages pushed, and
fallow's audit on PRs) and `e2e` (`pnpm build`, then Playwright against
`pnpm start`). `gate` sums them up: once on GitHub, require it on `main`.
A PR's title is checked by commitlint too, since squash-merging makes it
the commit. No path filters or draft gating: the whole run is a few
minutes and the repo lives for one night.

### D-008 GitHub issues and self-merging PRs

**Agreed 2026-12-03.** Replaces D-002 and D-006. The work is in GitHub
issues: agents read, create and claim them with `gh`, and claiming one
touches no file, so parallel agents never conflict on a task list (the flaw
of `docs/backlog.md`). Claiming is the `in progress` label plus a comment
naming the worktree, since every agent may share one GitHub account. Each
issue lands as one PR (`Fixes #12`) with auto-merge on (squash): CI's
`CI passed` check is the gate, not an agent's word that it ran
`pnpm check`. The PR body carries the why. Agents may create, comment and
label issues, open PRs and turn on auto-merge; `--admin`, repo settings and
rulesets are denied to them (`.claude/settings.json`). `main` is protected (no direct
push, `CI passed` required; `scripts/github-setup.sh`).
_No GitHub Project:_ agents don't need it (issues, labels and PRs say what
is open, taken and done), and editing Project fields from `gh` is
error-prone. A board can be added later for people without changing this.
_Still open:_ hosting, decided when a deliverable needs a URL.
