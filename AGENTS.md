# Nuit de l'Info 2026

Our entry for the [Nuit de l'Info](https://www.nuitdelinfo.com) 2026: one
night (from the subject's reveal at sunset to 8 a.m.) to build an app on a
subject we don't know yet, plus the partner challenges ("défis") we pick.
One **Next.js** app, written mostly by coding agents working in parallel.
Work is tracked in GitHub issues and lands through PRs, merged by their
author once local checks pass (D-008, D-020). Hosted on Vercel, deployed
only on a release (D-021).

Everything here exists so that several agents can work at once at 3 a.m.
without breaking each other's work: small files, tokens only, one checked
recipe. **Prefer adding a file to growing one.**

## Where things live

| What                                           | Where                                  |
| ---------------------------------------------- | -------------------------------------- |
| The subject and the challenges we're going for | [docs/subject.md](docs/subject.md)     |
| Work: tasks, who has them, what's done         | GitHub issues (`gh issue list`)        |
| Decisions that bind future work, and why       | [docs/decisions.md](docs/decisions.md) |
| Why one change was built the way it is         | its PR body (`git log` → PR number)    |

## Stack

Next.js 16 (App Router, React 19, Cache Components on), TypeScript strict,
Tailwind v4 + shadcn/ui (Radix, `nova`), one light pastel theme (D-011, D-015), lucide
icons. oxlint + oxfmt, fallow (unused code), Vitest, Playwright.

## Layout

```
app/
  layout.tsx             # html/body, fonts, the app frame. Nothing page-specific.
  globals.css            # ALL design tokens (colours, radii, fonts, keyframes)
  <route>/
    page.tsx             # composition only: imports sections, renders them in order
    actions.ts           # this route's Server Actions
    _sections/           # one file per page section (or a folder if it needs several)
    _components/         # pieces shared by several sections of this page only
    _content/            # static content for this page, one file per section
content/                 # the wraps: typed data, one folder per theme, + the editorial test (D-010)
components/
  ui/                    # primitives: shadcn-generated + our own
  layout/                # page structure (app frame, header, footer)
  sections/              # sections used by more than one page
hooks/                   # client hooks
lib/                     # framework-free code (cn, dates, wrap of the day…)
  storage/               # the one owner of localStorage (D-009)
  server/                # server-only code (data, storage): import 'server-only'
public/                  # static files, images under public/img/<section>/
e2e/                     # Playwright specs (behaviour and accessibility)
*.test.ts                # Vitest unit tests, next to the file they test
```

**Promotion rule:** code starts next to the one page that uses it
(`_sections`, `_components`). Move it to `components/` the moment a second
page needs it, not before. Never import from `app/` (lint enforces this).

**Dependency direction:** `components/ui` ← `components/layout` ← sections ←
`app/`. `lib/` and `hooks/` never import components.

More specific rules load from `.claude/rules/` when you touch matching files
(components, styling, content, tests, taste).

**Taste:** every UI or content change uses the `design-taste-frontend` skill
(`.claude/skills/`), in scope: `.claude/rules/taste.md` says which parts
apply, and the subject wins where they clash (D-014).

## Limits (enforced by oxlint, D-003: split the code, don't disable the rule)

- 200 lines per file (300 for `_content/` and `content/` data, and tests)
- 120 lines per function component
- No CSS modules, no `.scss`, no hard-coded colours in classes: tokens only
- Type and spacing on Tailwind's scales; only valid, non-conflicting classes
- `cn` comes from `@/lib/utils`
- No unused files, exports or dependencies: delete what a change replaces
  (fallow)

## Working on a task

Every change starts from a GitHub issue (the repo's one-time setup, run by a
person: `scripts/github-setup.sh`). If there is none, search first
(`gh issue list --search <words>`), then create one with `gh issue create`:
a title saying the outcome, and a body with the sections of
`.github/ISSUE_TEMPLATE/task.yml` (`## What`, `## Why`, `## Done when`; `gh`
doesn't fill issue forms). Add the `challenge:<name>` label if it serves a
challenge (`gh label create` it when filling `docs/subject.md`).

1. **Read it:** `gh issue view 12 --comments`, its section of
   `docs/subject.md`, and the `docs/decisions.md` entries it touches.
2. **Claim it**, so two agents don't build the same thing. Skip the issue if
   it has the `in progress` label or a linked branch or PR
   (`gh pr list --search 12`, `git branch -a | grep /12-`). Otherwise:
   `gh issue edit 12 --add-label "in progress" --add-assignee @me`, then
   `gh issue comment 12 --body "Claimed by <your worktree name>"`. For
   non-trivial work, put your plan in that comment.
3. **Work in your own worktree** (`claude --worktree 12-short-name`, or the
   EnterWorktree tool), on a branch `type/12-short-name` (`feat/12-scores`,
   `fix/12-mobile-menu`) from an up-to-date `main`. Run the dev server on a
   free port (`PORT=3112 pnpm dev`) so you don't fight the others for :3026.
4. **Keep it small:** one issue, one concern. If you find a second problem,
   open an issue rather than fixing it on the side.
5. **Open the PR** once `pnpm check` passes and the definition of done is
   met: `gh pr create`, following `.github/pull_request_template.md` (title
   `type(scope): summary`, at most 100 characters, body `Fixes #12`). There
   is no CI (D-020): merge it yourself right away with
   `gh pr merge <n> --squash` (auto-merge never fires without a status
   check). If it conflicts with `main`, rebase on `origin/main`, re-run
   `pnpm check`, push with `--force-with-lease`, then merge. Remove the
   `in progress` label once merged. Merging is when your work first meets
   everyone else's: run `pnpm test` on `main` right after, and fix it at once
   if it went red.
6. **Move on:** once it's merged, remove your worktree and take the next
   issue. Waiting for CI is not a reason to stop: claim another issue
   meanwhile.

**Decision or PR body?** Ask: would the next issue need to know this? If
yes, add or amend an entry in `docs/decisions.md` in the same PR. If no, it
belongs in the PR body's Approach. Never leave a decision only in an issue
comment.

## Commands

```sh
pnpm dev                 # Next.js on :3026 (PORT=N pnpm dev in another worktree)
pnpm check               # lint + suppressions + unused + typecheck + format + unit tests: before every PR
pnpm lint:fix | format | test | test:watch | test:e2e | build
pnpm ui:add <component>   # shadcn add, with the cn import fixed for our lint
pnpm release             # main to production (D-021): only when a person asks
```

Git hooks (lefthook, installed by `pnpm install`): commitlint checks every
commit message; oxlint + oxfmt fix staged files on commit; typecheck, unit
tests and fallow run on push. There is no CI (D-020): these hooks and
`pnpm check` are the only gate, so run them. Don't bypass them
(`--no-verify` and `LEFTHOOK=0` are denied, D-004); fix what they report. A
suppression (`oxlint-disable-next-line`) names the rule and says why after
`--`.

## Definition of done

1. `pnpm check` passes (a Stop hook runs typecheck + lint for you; the commit
   hook formats and fixes what it can, and blocks on the rest).
2. UI changes are looked at in a browser at phone (390), tablet (820) and
   desktop (1440) widths (D-011: one theme; D-023: no phone column from
   `md`): the `visual-check` subagent does it
   with the Playwright MCP server (headless). The `ux-review` subagent then
   reviews it. Apply its musts and in-scope shoulds without asking, then run
   it once more (once only). Out-of-scope items become issues.
3. Playwright is not run (D-018): ship fast. Existing specs stay in `e2e/`;
   don't add new ones or run `pnpm test:e2e` unless asked.
4. `pnpm build` still passes when the change touches routing, data, config
   or dependencies: the demo runs the production build.

## Conventions

- **Commits and PR titles:** `type(scope): summary`, types `feat`, `fix`,
  `chore`, `refactor`, `test`, `docs`; the scope is the area (`scores`,
  `deps`, `ci`), optional. Enforced by commitlint (`commitlint.config.mjs`),
  on commit and on the PR title in CI. PRs are squash-merged, so the title is
  what lands on main, and the issue link goes in the body (`Fixes #12`).
- **One PR per concern;** a PR needs green CI to merge.
- **Server Components by default.** `'use client'` only on the component that
  needs state or effects, as low in the tree as possible. Mutations are
  Server Actions, validated on the server.
- **Read the Next.js docs** in `node_modules/next/dist/docs/` before using an
  API you haven't used in this repo (see the block below): this is Next.js 16
  with Cache Components, not the version in your training data.
- **Comments** say why, not what: the reason, the constraint, the decision
  (`D-003`) behind code that would otherwise look wrong. A short comment at
  the top of a file says what it is for. No commented-out code, no `TODO`
  without its issue (`TODO(#12): …`).
- **UI copy in French** (D-005), with correct typography (accents, `’`, a
  non-breaking space before `: ; ! ?`).
- Secrets and environment-specific config come from the environment
  (`.env.local`, never committed; document names in `.env.example`).

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
