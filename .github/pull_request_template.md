<!-- Title: type(scope): summary. It becomes the commit on main. -->

Fixes #

## What and why

<!-- What changes for the people using the app, and why. The issue holds the discussion. -->

## Approach

<!-- How it is built, and the alternatives you dropped. This is where a later
reader (or agent) finds why the code looks this way. -->

## How it was verified

- [ ] `pnpm check`
- [ ] UI changes looked at in a browser: 390 and 1440 wide
- [ ] `ux-review` run: musts and in-scope shoulds applied (listed below), out-of-scope ones opened as issues
- [ ] Behaviour that matters has a Playwright spec; `pnpm test:e2e` passes locally (CI doesn't run it)
- [ ] `pnpm build`, if routing, data, config or dependencies changed

## Decisions

<!-- A new or changed entry in docs/decisions.md (D-0xx), or "None": this PR
binds no future issue. -->

None
