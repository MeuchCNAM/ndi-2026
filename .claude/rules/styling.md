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
  needs a colour that has no token, add one to `app/globals.css` on `:root`,
  then map it in `@theme inline` (`--color-<name>: var(--<name>)`). Then it
  is `bg-<name>` everywhere.
- One theme, Aube pastel (D-015, replacing D-011's palette): the light
  `ground`, `raised` surfaces, the deep-plum `ink` for all text, `pink`,
  `blue`, `lilac`, the `pop` pink highlight, and a pastel per app theme
  (`bg-theme-oceans`…). New code uses these role names; D-011's names
  (`night`, `cream`, `coral`, `lime`, `lavender`) still work as aliases. No
  light/dark variants, no gradients, no shadows for depth: flat blocks,
  borders, round shapes.
- Every colour block takes the ink (`text-<colour>-foreground`), never white
  text; ratios sit next to each token in `globals.css`. Text reaches 4.5:1
  (body text 7:1 where it can), lines and focus rings 3:1.
- `pop` is a fill behind ink (the main button, the current nav item),
  never a ring, a border or text on the light ground (1.68:1). As text, only
  on an ink block.
- Focus rings are the ink, at full strength (`focus-ring`, or `outline-2
  outline-ring`), never a faded `ring-ring/50`: it drops under 3:1.

## Layout

Mobile-first: design for 360–430 wide, one hand, thumb reach. Touch targets
at least 44×44px. The phone is the reference; wider screens are designed on
top of it (D-023).

- **Under `md` (768px):** the app is a phone-width column (max 30rem),
  centred over the blurred backdrop between `sm` and `md` (D-011).
- **From `md`:** no column. The ground fills the window and content sits in
  the shared container `page-wide` (`app/globals.css`): 756px at `md`,
  1216px at `lg`, centred with a 2rem gutter. Sections inside it take
  `md:px-0` instead of their phone padding. For a block that keeps the
  tablet width on a desktop, use `max-w-page-md` or `max-w-page-lg`.
  Never invent another page width.
- **Navigation:** the bottom bar on a phone, a floating pill bar from `md`,
  and the top bar with the wordmark from `lg`
  (`components/layout/nav-items.ts`, `top-nav.tsx`, `bottom-nav.tsx`).
- **Screens without the nav** (first launch, wrap player) fill the window
  only when their `<main>` carries `data-frame="wide"`. Without it they stay
  a centred story column. Never edit the frame for one screen.

- A component that goes into columns asks its container (`@container`,
  `@2xl:grid-cols-2`), not the viewport; page composition uses `md:` and
  `lg:`.
- Anything made for the mouse (the player's side arrows) is `hidden
  lg:inline-flex`: phones and tablets keep taps and swipes.
- Check at 360×640, 390, 820 and 1440 wide: no sideways scroll, and no wide
  screen that looks like a stretched phone layout.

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
