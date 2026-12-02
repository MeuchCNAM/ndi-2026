---
paths:
  - '**/*.tsx'
  - 'app/globals.css'
---

# Styling

Tailwind v4 utilities only. **All design values live in `app/globals.css`.**

## Tokens

- Colours are shadcn's semantic tokens: `bg-background`, `text-foreground`,
  `bg-card`, `bg-muted`/`text-muted-foreground`, `bg-primary`/
  `text-primary-foreground`, `bg-secondary`, `bg-accent`, `bg-destructive`,
  `border-border`, `ring-ring`, `chart-1…5`.
- Never hex/rgb/oklch in a class (`bg-[#fff]` fails lint). If the design
  needs a colour that has no token, add one to `app/globals.css`: light value
  on `:root`, dark override in `.dark`, then map it in `@theme inline`
  (`--color-<name>: var(--<name>)`). Then it is `bg-<name>` everywhere.
- Both themes are first-class: every screen is checked in light and dark.
- Focus rings at full strength (`ring-2 ring-ring` or `outline-2
  outline-ring`), never a faded `ring-ring/50`: under 3:1 on light
  backgrounds.

## Layout

Mobile-first: write the phone layout first, then add `sm:`/`md:`/`lg:`
overrides (Tailwind's default breakpoints). Check at 390, 1024 and 1440
wide. One-off widths (`min-[560px]:`) sparingly.

## Typography

Tailwind's scale only (`text-sm`…`text-6xl`,
`leading-none|tight|snug|normal|relaxed`, `tracking-tight…`, or the
`text-lg/tight` shorthand). Arbitrary values (`text-[15px]`,
`leading-[1.3]`) fail lint.

## Arbitrary values

Prefer the scale whenever it matches: spacing goes in 4px steps and accepts
fractions (`mt-4.5` = 18px, `w-130` = 520px), so `mt-[18px]` is never needed.
Arbitrary values are for genuine one-offs (`max-w-[92vw]`, a `calc()`).

## Motion

- State changes: a bare `transition-*` class.
- Everything else uses `motion-safe:` / `motion-reduce:` variants; loops stop
  under reduced motion.
- Keyframes go in `globals.css` under `@theme`.

## Never

- CSS modules, `.scss`, `<style>` tags, `style={{…}}` for anything a class
  can express (inline `style` is OK for truly dynamic values, such as a CSS
  variable set from data: `style={{ '--progress': pct }}`).
- `!important` / `!` prefix to win a specificity fight. Fix the cause.
- Element selectors in globals.css (`.foo h2 {}`).
