# Nuit de l'Info 2026

Our entry for the [Nuit de l'Info](https://www.nuitdelinfo.com) 2026: one
night (from the subject's reveal at sunset to 8 a.m.) to build an app on a
subject we don't know yet, plus the partner challenges ("défis") we pick.
One **Next.js** app, written mostly by coding agents working in parallel.
Local only for now: no remote and no hosting yet; GitHub Actions CI is
ready for when it is pushed (`.github/workflows/`, D-007).

Everything here exists so that several agents can work at once at 3 a.m.
without breaking each other's work: small files, tokens only, one checked
recipe. **Prefer adding a file to growing one.**

## Where things live

| What                                           | Where                                  |
| ---------------------------------------------- | -------------------------------------- |
| The subject and the challenges we're going for | [docs/subject.md](docs/subject.md)     |
| Work: tasks, who has them, what's done         | [docs/backlog.md](docs/backlog.md)     |
| Decisions that bind future work, and why       | [docs/decisions.md](docs/decisions.md) |
| Why one change was built the way it is         | its squash commit's body (`git log`)   |

## Stack

Next.js 16 (App Router, React 19, Cache Components on), TypeScript strict,
Tailwind v4 + shadcn/ui (Radix, `nova`), next-themes (light/dark), lucide
icons. oxlint + oxfmt, fallow (unused code), Vitest, Playwright.

## Layout

```
app/
  layout.tsx             # html/body, fonts, theme provider. Nothing page-specific.
  globals.css            # ALL design tokens (colours, radii, fonts, keyframes)
  <route>/
    page.tsx             # composition only: imports sections, renders them in order
    actions.ts           # this route's Server Actions
    _sections/           # one file per page section (or a folder if it needs several)
    _components/         # pieces shared by several sections of this page only
    _content/            # static content for this page, one file per section
components/
  ui/                    # primitives: shadcn-generated + our own
  layout/                # page structure (container, header, footer)
  sections/              # sections used by more than one page
  theme/                 # theme provider + toggle
hooks/                   # client hooks
lib/                     # framework-free code (cn, game rules, validation…)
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
(components, styling, content, tests).

## Limits (enforced by oxlint, D-003: split the code, don't disable the rule)

- 200 lines per file (300 for `_content/` data and tests)
- 120 lines per function component
- No CSS modules, no `.scss`, no hard-coded colours in classes: tokens only
- Type and spacing on Tailwind's scales; only valid, non-conflicting classes
- `cn` comes from `@/lib/utils`
- No unused files, exports or dependencies: delete what a change replaces
  (fallow)

## Working on a task

Every change starts from a task in [docs/backlog.md](docs/backlog.md)
(`T-07`). If there is none, add it first (next free number, one line, the
challenge it serves if any).

1. **Claim it:** put your name or agent id in the task's Owner column, so two
   agents don't build the same thing. Read the task, its section of
   `docs/subject.md`, and the `docs/decisions.md` entries it touches.
2. **Work in your own worktree** when other agents are active
   (`claude --worktree T-07`, or the EnterWorktree tool): branch
   `type/T-07` (`feat/T-07`, `fix/T-07`, `chore/T-07`). Run the dev server on
   a free port (`PORT=3107 pnpm dev`) so you don't fight the others for
   :3026.
3. **Keep it small:** one task, one concern. If you find a second problem,
   add a task rather than fixing it on the side.
4. **Finish:** `pnpm check` passes and the definition of done is met. Then
   merge it into `main` yourself, from the main checkout:
   `git merge --squash type/T-07 && git commit` with the message
   `type(T-07): summary` and a body saying what and why (the alternatives
   you dropped, what a later agent should know). If `main` moved, rebase the
   branch on it first and re-run `pnpm check`. Mark the task done in the
   backlog in the same commit.

**Decision or commit body?** Ask: would the next task need to know this? If
yes, add or amend an entry in `docs/decisions.md` in the same commit. If no,
it belongs in the commit body.

## Commands

```sh
pnpm dev                 # Next.js on :3026 (PORT=N pnpm dev in another worktree)
pnpm check               # lint + suppressions + unused + typecheck + format + unit tests: before every merge
pnpm lint:fix | format | test | test:watch | test:e2e | build
pnpm ui:add <component>   # shadcn add, with the cn import fixed for our lint
```

Git hooks (lefthook, installed by `pnpm install`): commitlint checks every
commit message; oxlint + oxfmt fix staged files on commit. Don't bypass them
(`--no-verify` and `LEFTHOOK=0` are denied, D-004); fix what they report. A
suppression (`oxlint-disable-next-line`) names the rule and says why after
`--`.

## Definition of done

1. `pnpm check` passes (a Stop hook runs typecheck + lint for you; the commit
   hook formats and fixes what it can, and blocks on the rest).
2. UI changes are looked at in a browser at phone (390), tablet (1024) and
   desktop (1440) widths, light and dark: the `visual-check` subagent does it
   with the Playwright MCP server (headless). The `ux-review` subagent then
   reviews it. Apply its musts and in-scope shoulds without asking, then run
   it once more (once only). Out-of-scope items become backlog tasks.
3. The main user flow, and any behaviour a challenge is judged on, has a
   Playwright spec in `e2e/`.
4. `pnpm build` still passes when the change touches routing, data, config
   or dependencies: the demo runs the production build.

## Conventions

- **Commits:** `type(scope): summary`, types `feat`, `fix`, `chore`,
  `refactor`, `test`, `docs`; the scope is the task (`T-07`) or the area
  (`deps`, `agents`). Enforced by commitlint (`commitlint.config.mjs`).
- **Server Components by default.** `'use client'` only on the component that
  needs state or effects, as low in the tree as possible. Mutations are
  Server Actions, validated on the server.
- **Read the Next.js docs** in `node_modules/next/dist/docs/` before using an
  API you haven't used in this repo (see the block below): this is Next.js 16
  with Cache Components, not the version in your training data.
- **Comments** say why, not what: the reason, the constraint, the decision
  (`D-003`) behind code that would otherwise look wrong. A short comment at
  the top of a file says what it is for. No commented-out code, no `TODO`
  without its task (`TODO(T-07): …`).
- **UI copy in French** (D-005), with correct typography (accents, `’`, a
  non-breaking space before `: ; ! ?`).
- Secrets and environment-specific config come from the environment
  (`.env.local`, never committed; document names in `.env.example`).

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
