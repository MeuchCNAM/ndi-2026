# Decision log

One entry per decision that binds future work. A working direction, not a
contract: when the night shows a better way, add an entry that supersedes the
old one, so the history stays readable. Only decide what the current task
needs.

| ID    | Decision                                                                                                            | Status   |
| ----- | ------------------------------------------------------------------------------------------------------------------- | -------- |
| D-001 | One Next.js app at the repo root; no separate backend unless the subject needs one                                  | agreed   |
| D-002 | Agent-driven workflow: backlog tasks, one worktree and branch per task, squash-merged (replaced by D-008)           | replaced |
| D-003 | Structure enforced by lint (file and component size, tokens only, import direction)                                 | agreed   |
| D-004 | Agent guardrails are deny rules plus lint and git hooks, not PreToolUse hooks                                       | agreed   |
| D-005 | UI copy in French                                                                                                   | agreed   |
| D-006 | Local only for now: no remote, CI or hosting until a deliverable needs one (replaced by D-008)                      | replaced |
| D-007 | GitHub Actions CI: `pnpm check`, commit messages, production build (Playwright dropped by D-013)                    | agreed   |
| D-008 | GitHub issues for the work, PRs that merge themselves when CI passes; no GitHub Project                             | agreed   |
| D-009 | No backend: preferences, saved projects, streak and seen milestones in localStorage, behind one typed store         | agreed   |
| D-010 | Content is typed data in `content/`, one folder per theme; the editorial rule is a unit test                        | agreed   |
| D-011 | Cute-alism design: one night-blue theme (no light/dark), a colour per theme, Fraunces + Geist, a phone-width column | amended  |
| D-012 | Hosting for the demo URL                                                                                            | agreed   |
| D-013 | Playwright runs locally only, not in CI                                                                             | agreed   |
| D-014 | The design-taste-frontend skill guides every UI and copy change, in scope: our subject wins, its scripts removed    | agreed   |
| D-015 | Aube pastel palette: a light lilac ground, plum ink, pastel blocks; replaces D-011's night-blue palette             | agreed   |
| D-016 | Wrap motion: CSS keyframes that end on the resting style, finished by the Web Animations API; no motion library     | agreed   |
| D-017 | Photographs allowed: real, openly licensed, credited on the slide, light files (amends D-011)                       | agreed   |
| D-018 | Ship fast: Playwright is not run, neither in CI nor locally (amends D-013)                                          | agreed   |
| D-019 | Touch gestures with Pointer Events, our own drag on the Radix sheet; no gesture library, no vaul                    | agreed   |
| D-020 | No CI: local checks only, PRs merged by their author (replaces D-007)                                               | agreed   |
| D-021 | Production on Vercel from the `release` branch only, moved by `pnpm release` with a `prod-*` tag                    | agreed   |
| D-022 | The app is called Munch, tagline « Le musée vivant des réussites, 2006 → 2046 »                                     | agreed   |
| D-023 | No phone column from `md`: full-width frame, one shared container, top bar at `lg`, pill bar at `md`                | agreed   |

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
The deny patterns match anywhere in a command (`*--no-verify*`), not only
at its start: agents run `cd <worktree> && git commit …`, which a
`git * --no-verify*` pattern never sees (one slipped through, #50).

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
_Amended by D-013: the `e2e` job is now `build`, without Playwright._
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

### D-009 No backend: everything in localStorage

**Agreed 2026-12-03.** The subject says no account; the content ships with
the app (D-010), so nothing needs a server. One module, `lib/storage/`,
owns every key the app stores (chosen themes, saved projects, streak days,
milestones seen), under one versioned key (`ndi:v1`), validated on read
(anything unexpected falls back to defaults: a broken value must never
crash the app). Components read it through one hook built on
`useSyncExternalStore`, so every part of the screen updates together and
the server render shows the empty state without a hydration mismatch.
Nothing else touches `localStorage`.
_Amended 2026-12-04 (#11):_ a « Nouvelle étape » is **seen when its card is
opened** in Mon musée (« Voir les étapes »), not when the page or the card
is merely shown: a card lower down may never be looked at, and the badge
says which to open. Opening marks every fresh step of that project at once
(`markMilestonesSeen`); the open rail keeps their label until it closes.
The nav's dot (`components/layout/musee-badge.tsx`) and home's count go
away with the last one. Unfollowing doesn't mark anything seen.
_Amended 2026-12-04 (#66):_ **following** a project marks its steps already
passed that day as seen (`toggleFollow`): « Nouvelle étape » means something
happened since the visitor started following. Undoing an unfollow
(`followAt`) marks nothing, so the project comes back as it was.

### D-010 Content is typed data; the editorial rule is a test

**Agreed 2026-12-03.** Wraps are TypeScript data in `content/`, one folder
per theme (`content/oceans/`), typed by `content/types.ts`: a theme, its
wrap as an ordered list of slides (a union by `kind`: big figure, text,
"Et maintenant ?" switch, project, what remains to be done, recap), the
projects with dated milestones, and sources (title, publisher, year, URL).
Static data needs no server, is reviewed in PRs like code, and lets a test
enforce the editorial rule: `content/content.test.ts` fails when a figure
has no source, a source has no URL, a wrap has no "what remains to be done"
slide, or a recap doesn't have exactly 3 figures. A project's "Nouvelle
étape" is a milestone whose date has passed and that the user hasn't seen
(D-009). Content issues research real facts (with web search) and never
invent a figure, a date or a project.
_Amended 2026-12-03 (#3):_ one **folder** per theme, `content/<id>/`
(`index.ts` for the slides, `projects.ts`, `sources.ts`), so a wrap stays
under the 300-line limit for `content/**`. Every theme's folder exists from
the start (a `null` stub until written) and `content/index.ts` already
imports all eight, so theme agents never edit a shared file. Slides and
projects cite `Source` objects, not ids (a typo is a type error); slides
point at projects by id, which Mon musée stores. Each slide carries a
`color` key (`theme`, `coral`, `blue`, `lime`, `lavender`) that the player
maps to tokens. The test also checks 10–14 slides, 2+ projects with 2+
dated, sourced milestones, unique ids, and French typography (`’`,
non-breaking spaces).
_Amended 2026-12-04 (#52):_ a wrap tells time. 14 to 18 slides; the first
half (2006 → today) dated (`year`) and in year order, the projects in the
order of their next milestone, no kind twice in a row. New kinds `photo`,
`compare` (then and now), `year` (a year marker); `link` (https) on
figure, text and photo slides and on projects; `image` (D-017) on photo
slides and projects. The test checks all of it.

### D-011 Cute-alism, one theme

**Agreed 2026-12-03. Its palette is replaced by D-015, and D-017 allows photographs** (the night blue,
coral, lime and their ratios below are history); the rest holds: one theme,
a colour per app theme, Fraunces + Geist, flat blocks, the phone column,
bouncing entrances, `on-color`. Replaces "both themes are first-class" in the
styling rules: the subject's palette is a night-blue background with
coral, bright blue, lime green and lavender, so there is one theme and no
light/dark switch. Each app theme (Océans, Énergie…) has a colour token
(`--theme-oceans`…), and each slide of a wrap is a flat block of colour;
text on each colour reaches 4.5:1 (7:1 for body text where it can). Titles
in Fraunces (heavy serif, its soft axis for the round, "cute" side),
everything else in Geist. No gradients, no shadows to fake depth: borders,
blocks and round shapes. The app is a phone-width column (max 30rem),
centred on larger screens; visual checks run at 390 and 1440 wide only.
Animations bounce in (`motion-safe:` only) and stop under reduced motion.
_Built in #2:_ palette tokens `night`, `night-raised`, `cream`, `coral`,
`blue`, `lime`, `lavender` (each bright one with a `-foreground`), theme
pairs `bg-theme-<slug> text-theme-<slug>-foreground`, full class strings per
slug in `lib/theme-colors.ts` (slugs: `oceans`, `energie`, `sante`,
`nature`, `climat`, `espace`, `alimentation`, `villes`). Every bright colour
takes night-blue text (≥ 7:1, ratios in `globals.css`). A colour block gets
the `on-color` class so focus rings inside it turn night blue (lime drops
under 3:1 there). Titles: `font-heading` (Fraunces, SOFT 100). Entrance:
`motion-safe:animate-bounce-in`. Primitives in `components/ui/`: `Button`
(pills: `default` lime, `secondary` cream, `ink` night, `outline` and
`ghost` in the current text colour; default height 48px), `Chip`,
`ColorDot`, `Tick`. The frame is `components/layout/app-frame.tsx`, set
once in the root layout.
_Amended by #106:_ mobile first, but the column is no longer the only
layout. From `lg` (1024px) the screens that have the navigation widen to
64rem: the navigation becomes a top bar, home sets « Tous les wraps »
beside the bento, Mon musée and Mes thèmes use grids (container queries, so
first launch keeps its column). The wrap player stays a story column, with
previous / next arrows beside it for the mouse; first launch stays a column
too. Visual checks add 1024 wide.
_Amended by D-023 (#128):_ from `md` (768px) there is no phone column at
all, and the 64rem width above is gone. Visual checks run at 390, 820 and 1440.

### D-012 Hosting

**Agreed 2026-12-04:** Vercel. The demo URL is
https://meuch-2026.vercel.app/. When it deploys is D-021.

### D-013 Playwright runs locally only

**Agreed 2026-12-03.** CI's Playwright step (browser install, then the
specs against the production build) was the slowest part of every PR, and
with agents merging all night, speed wins. CI keeps the static checks and
`pnpm build`, in parallel. Specs are still written (definition of done) and
run locally with `pnpm test:e2e` before a PR that touches a flow. The risk:
a PR can break a flow and merge green; #21 (the 60-second path) runs the
whole flow before the demo.

### D-014 The taste skill, in scope

**Agreed 2026-12-03.** The team wants the app built with the
`design-taste-frontend` skill (Leonxlnx/taste-skill, installed with
`npx skills add`, pinned in `skills-lock.json`). It is written for
marketing websites and clashes with the subject: it bans lavender (a
required colour), bounce, figure strips and question headlines, and brings
its own CSS kit, page structure and photographs. So it is used in scope:
every UI and content change loads it and applies its taste (copy voice,
motion and press feedback, one system, tap sizes, contrast), and
`.claude/rules/taste.md` lists what applies and where the subject wins.
_Removed from our copy:_ its `assets/` and `scripts/` (40 MB; a headless
Chrome gate, photo and icon fetchers), and the Stop hook in its frontmatter
that ran that gate for up to 10 minutes on every stop. The skills.sh audit
flagged the package (a `library/sites.json` and two blacklisted URLs, and
prompt injection through fetched pages); neither file nor URL is in the
pinned commit, and with the scripts gone agents only read its text. A note
at the top of its `SKILL.md` points here. `npx skills update` would undo
all this: re-apply it after any update.
_Built in #32 (the taste pass):_ the skill's feedback and system rules are
utilities in `app/globals.css`, so every new control gets them by class:
`tap` (hover steps 1px up on a fine pointer, press sinks 1px and scales
.985, nothing moves under reduced motion; pair it with a hover and an
`active:` colour step, which is what reduced motion keeps), `tap-lift` (a
linked card steps 2px), `focus-ring` (2px in `--ring`, 2px off, never
animated), `link-line` (the one link look; not `text-link`, which
tailwind-merge drops as a text colour) and `rounded-card` (the one radius
of cards and panels; controls are `rounded-full`). `Button` and `Chip`
already carry them. Buttons are a verb and what you get (« Lancer le
wrap », « Enregistrer mes thèmes »); no text under 14px.

### D-015 Aube pastel palette

**Agreed 2026-12-03.** Replaces D-011's palette, and **departs from the
subject's** (night-blue background, coral, bright blue, lime, lavender) by
the team's choice: on the design canvas the team picked « Aube pastel », a
soft blue → lilac → pink palette on a light ground, as calmer and closer to
the anti-eco-anxiety intent than a night-blue screen with neon accents.
Everything else in D-011 stands (one theme, no light/dark switch, a colour
per app theme, flat blocks, the phone column). If a jury reads the subject's
palette as a requirement, this is the entry to revisit.
_Built in #37:_ roles in `app/globals.css`, each with its WCAG ratio:
`ground` #f7f3ff (the page), `raised` #ebe3ff (cards, nav, unchosen chips),
`ink` #2a1f4d (deep plum: all text, ink blocks and buttons, every focus
ring), `on-ink` #fdfaff, `paper` #fffafc, `line` #8676c0 (borders, 3.58:1
on the ground), muted text #5a5080 (5.86:1 on raised); accents `pink`
#ffc4dc, `blue` #bcd6ff, `pop` #f7a8d0 (the highlight: the main button, the
current nav item; ticks are ink discs), `lilac` #d8caff; eight theme pastels spread in
lightness as well as hue (relative luminance .32 to .79) so none reads as
another, ink on each 5.33:1 to 12.01:1. Every colour block takes the ink;
nothing takes white text. **The `pop` pink is a fill behind ink, never a
focus ring, a border or text on the light ground** (1.68:1 there); as text
it only goes on ink (8.18:1). Focus rings are the ink everywhere (`--ring`),
≥ 5.33:1 on every block, so `on-color` is now a no-op kept for the hook.
D-011's token names still work as aliases (`night` → ink, `night-raised` →
raised, `cream` → on-ink, `coral` → pink, `lime` → pop, `lavender` → lilac),
so screens built on them keep their meaning; new code uses the role names.
Renaming the old ones away can come later.
_Built in #47 (the desktop sides):_ wider than the column (`sm` and up),
`components/layout/backdrop.tsx` fills the sides with three large `blue`,
`lilac` and `pink` blobs under one heavy blur, drifting over two minutes
(`motion-safe:animate-backdrop-drift`, still under reduced motion), and the
column takes `sm:shadow-column` and a faint `ring-ink/10`. **This is the one
exception to "no shadows, no gradients"**, at the team's request: blur and
shadow live outside the column only, never inside the design. A page tints
the sides with one colour by setting `--backdrop` on `<html>` (85% over the
blobs, crossfading; remove it to go back; a still grain at 8% keeps the
blur from banding into rings); the how-to sits at the top of
`app-frame.tsx`. Cost: the blur sits on a still child of the one moving
(`will-change: transform`) layer, so Chrome draws it once into that layer
and only slides it; blurring the moving layer itself re-ran the blur every
frame (10 fps in a 4× CPU-throttled headless run, 60 fps this way).

### D-016 Wrap motion: CSS that ends at rest, no library

**Agreed 2026-12-03 (#41).** The wrap's choreography (Wrapped's entrances,
the colour wipe between slides) is CSS keyframes in their own block of
`app/globals.css`, used behind `motion-safe:`, plus the Web Animations API
to finish them. Every entrance animates **from** a hidden or moved state
**to the element's resting style**, so the DOM at rest is the final
picture: under reduced motion nothing runs and everything is there, before
hydration the CSS already plays, and a forward tap mid-entrance calls
`finish()` on every running animation of the player (`getAnimations({
subtree: true })`), which lands each on its end. Transform, opacity and
clip-path only. Figures roll as odometer strips (transform), never as
changing text, so screen readers and the slide's live region only ever get
the final value (strips `aria-hidden`, an `sr-only` twin). A library
(`motion`, GSAP) would add tens of kB for what CSS does here, and its
JS-driven start would wait for hydration.
_How a slide kind gets its entrance_ (`app/wrap/[theme]/_components/motion/`):
`<Words>` for a title word by word, `<RollingValue>` for a figure,
`animate-rise` / `animate-pop` / `animate-word` with `delay(ms)` from
`motion/delay.ts` (or the `delay-in-<ms>` utility), starting at `START`;
every kind stages its own (the project slide too, since #46). A slide
looks done by about 1.2 s; a forward tap with 300 ms or less left
completes it and turns the page at once. Nothing auto-advances; nothing loops.
_Amended by #46:_ a slide never scrolls. Every slide fits one screen from
360×640 up: huge figures follow the viewport height (`dvh` clamps), the
`short` variant (under 700px tall) steps type and spacing down, and content
that can't fit is cut by design (the project timeline folds older passed
steps into « + n étapes », facts keep to one line), checked by e2e at five
sizes.
_Amended by #21:_ fitting is still the rule, but the slide area now
scrolls when a slide can't (200 % text or zoom) instead of cutting it: an
accessible museum keeps everything in reach.
_Amended by #50:_ no two neighbouring slides arrive the same way. Every
slide's motion (its colour wipe, its kind's entrance, its title style, its
circle's path) is picked by one pure function, `pickMotion(theme, index,
kind)` in `motion/variants.ts`, and nowhere else: each pool is shuffled once
per wrap by a seed from the theme id, then walked in turn by slide index, so
the same wrap always plays the same way, neighbours never repeat, and every
variant comes up about as often. A new variant is an id in its pool there,
its keyframes in the « Motion variants » block of `globals.css`, and its
case in the renderer; reusable moved states go through `fly` (`motion/fly.ts`:
`--fly-x/-y/-r/-s`) rather than a new keyframe.

### D-017 Photographs, real and openly licensed

**Agreed 2026-12-04 (#52).** Amends D-011 (« flat colour, no photographs »)
and the photographs row of `.claude/rules/taste.md`: the team wants wraps
that show the real thing (a species that came back, a reef, a site), so a
wrap may carry photographs: `photo` slides and a project's `image`. The
rest of D-011 holds: words never sit on a photograph, they sit on a solid
band of the slide's colour (ink on pastel, D-015's ratios), and the slides
around stay flat blocks.
_The licence rule:_ only real photographs of the real subject, from openly
licensed sources (Wikimedia Commons under CC0, CC BY, CC BY-SA or public
domain; NASA, NOAA, ESA, UN or EU media under an open licence), checked on
the file's own page, never stock passed off as the subject and never an
AI-generated image. Each `Image` in `content/` records `alt` (written for
meaning, in French), `credit` (the author as the file page names them),
`licence` (as stated there) and `sourceUrl` (that page); the slide shows
« Photo : author, licence » in small print, linked to the page. The
editorial test fails on a missing field.
_Weight:_ files in `public/img/<theme>/`, WebP or AVIF, at most 1200px on
the long side and 200 KB each (the test checks size and place), shown with
`next/image` and a `sizes` that matches the phone column
(`(max-width: 30rem) 100vw, 30rem` full-bleed). Three to six per wrap.

### D-018 Ship fast: no Playwright runs

**Agreed 2026-12-04.** Amends D-013. With agents limited to 4 at once
(RAM) and the night moving on, the team skips Playwright entirely: agents
neither run `pnpm test:e2e` nor add specs. The gate is `pnpm check` (lint,
typecheck, unit tests incl. the editorial test) and CI's production build;
UI changes are still looked at (screenshots at 390 and 360×640). The
existing specs stay in `e2e/` for a final pass (#21) if time allows.

### D-019 Touch gestures: Pointer Events, no library

**Agreed 2026-12-04 (#83).** The player and the « En savoir plus » sheet
take swipes, as a story player does, written with Pointer Events
(`app/wrap/[theme]/_components/gesture/`, `more/use-drag-close.ts`). A
gesture library (use-gesture, Hammer) would add kB for three drags; the
shadcn Drawer (vaul) was set aside for the sheet: it replaces our Radix
Sheet's markup and animations (D-015, D-016 styling to redo), and our
drag is about 80 lines on the sheet we have, keeping its focus trap,
Escape and focus return as they are.
_The rules every gesture keeps:_ a shortcut only (every action stays a
button); a drag picks its direction after 10px and is then never a tap
(the click after it is swallowed in the capture phase); it commits past a
quarter of the screen (or the sheet's height), or on a flick (over
0.5 px/ms, at least 30px), else it settles back in 200ms on the UI curve;
transform and opacity only, set on the element while the finger moves
(no React render per move); under reduced motion nothing follows the
finger and the change is instant. Gestures starting within 20px of the
left edge are left to iOS's back swipe; mouse pointers are left out of the
player (it has its tap zones). The slide area is `touch-pinch-zoom`, so
pinch-zoom stays the browser's. When a slide can't fit (#21: 200 % text
or zoom) it also gets `touch-pan-y`: vertical moves scroll it, and swiping
down no longer closes (the close button does).

### D-020 No CI: local checks only

**Agreed 2026-12-04.** Replaces D-007 (and the CI part of D-008). CI runs
took too long for the night: the workflows are disabled and `main`'s
ruleset no longer requires the `CI passed` check (it keeps: no deletion,
no force push, changes through a PR). The gate is local: the git hooks
(oxlint, oxfmt, commitlint on commit; typecheck, unit tests, fallow on
push) and `pnpm check` before every PR; `pnpm build` when routing, config
or dependencies change. Without a status check auto-merge never fires, so
the author merges their own PR with `gh pr merge <n> --squash`.
_The risk, already met once:_ PRs merged side by side are never tested
together (the Espace wrap and the colour rule turned `main` red, fixed in
#90). So after merging, run `pnpm test` on `main` and fix it at once.

### D-021 Production only on a release

**Agreed 2026-12-04 (#100).** Deploying every PR and merge hit Vercel's
build rate limit. `vercel.json` turns automatic deployments off for every
branch but `release`, which is the project's Production Branch (set in
Vercel: Settings → Environments → Production → Branch Tracking). A release
is `pnpm release` on an up-to-date `main`: it runs `pnpm check` and
`pnpm build`, tags the commit `prod-<UTC date>-<time>` and pushes `release`
and the tag together. Releases are for big versions, when a person asks:
merging an issue deploys nothing, and there are no preview deployments.
`release` is never forced or committed to; roll back from Vercel's
deployment list.

### D-022 The app is called Munch

**Agreed 2026-12-04 (#104).** Team decision: the app is **Munch**, with the
tagline « Le musée vivant des réussites, 2006 → 2046 » (non-breaking
spaces around the arrow). It replaces « Ça marche. » wherever that was the
app's name; « des preuves que ça marche », the pitch's sentence, stays.

### D-023 Wide screens drop the phone column

**Agreed 2026-12-04 (#128).** Amends D-011's phone column (and #106's 64rem
frame) and D-015's desktop sides. At 1440 the column was a thin strip in a
blur, and a jury may well open the app on a laptop. Mobile first stays: the
phone is the reference, and wider screens are designed on top of it.

- **Under `md` (768px): unchanged.** The column, its ring, shadow and
  blurred blobs still apply between `sm` and `md`.
- **From `md`: no column, ring, shadow or blobs.** The ground fills the
  window. A screen with the navigation puts its content in the `page-wide`
  container from `app/globals.css`, so every screen shares the top bar's
  edges: 756px at `md`, 1216px at `lg` (the 1280px container less its 32px
  gutters). Below `md` it does nothing; from `md` it centres and keeps a
  2rem gutter, so a section inside takes `md:px-0` instead of its phone
  padding. The widths are also tokens (`max-w-page-md`, `max-w-page-lg`),
  for a block that keeps the tablet width on a desktop. From `lg` the top
  bar carries the wordmark, so home's own « Munch » title is `lg:sr-only`.
- **Navigation.** Phone: the bottom bar. `md` to `lg`: the same bar floats
  as a pill bar, centred and sticky 24px above the bottom, 52px pills, the
  current one in `pop`. From `lg`: a top bar (`components/layout/top-nav.tsx`)
  with the « Munch » wordmark and tagline on the left, the pills on the
  right. Mon musée shows a dot on the phone and the count of new steps from
  `md`. The links, and the screens that hide them, live in
  `components/layout/nav-items.ts`.
- **Wrap player and first launch** still own the viewport and hide the nav.
  By default they keep a centred story width (30rem) with no ring or shadow,
  over the plain ground or, for the player, the slide colour
  (`--backdrop`), now solid, without the blobs. A screen opts in to the
  full window by putting `data-frame="wide"` on its `<main>` (#137); the
  frame is never edited for one screen.

Each screen's wide layout is its own issue (#129 to #133); container
queries still serve components that go into columns.
