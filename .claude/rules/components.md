---
paths:
  - 'components/**'
  - 'app/**/_sections/**'
  - 'app/**/_components/**'
  - 'app/**/page.tsx'
  - 'app/**/layout.tsx'
---

# Components

## Where a component goes

| It is…                                          | Put it in                                 |
| ----------------------------------------------- | ----------------------------------------- |
| A shadcn component                              | `components/ui/` via `pnpm ui:add <name>` |
| A small design primitive with no page knowledge | `components/ui/<name>.tsx`                |
| Page structure (container, section, heading)    | `components/layout/`                      |
| One section of one page                         | `app/<route>/_sections/<name>.tsx`        |
| Shared by several sections of the same page     | `app/<route>/_components/`                |
| A section used by 2+ pages                      | `components/sections/<name>/`             |

Before writing a new primitive, check `components/ui/` and
`components/layout/`. Before hand-rolling a dialog, tabs, select, toast…,
check whether shadcn has it (`pnpm ui:add <name>`: shadcn add, then the
`cn` import fixed to `@/lib/utils`).

## Shape

- File names kebab-case (`score-card.tsx`), components PascalCase, named
  exports (`export function ScoreCard`). Default exports only where Next
  requires them (`page.tsx`, `layout.tsx`, `loading.tsx`, `error.tsx`).
- One exported component per file. Small private helpers in the same file are
  fine while the file stays under the limit.
- When a section outgrows 200 lines, turn it into a folder:
  `_sections/leaderboard/index.tsx` + `row.tsx` + … Split by visual part, not
  by "logic vs markup".
- Props typed inline or with a local `type XProps`. Primitives that wrap an
  element extend `React.ComponentProps<'div'>` and forward `className`
  through `cn()`.
- Variants via `cva` (see `components/ui/button.tsx`), not conditional class
  soup.

## Server vs client

- Default to Server Components. A section that only renders content stays a
  Server Component.
- Interactivity goes in the smallest possible client component: a static
  section with a form is a Server Component that renders a `'use client'`
  `<Form>` child.
- Mutations are Server Actions (`'use server'`) in `app/<route>/actions.ts`
  or `lib/server/`, validated on the server. No API route when an action
  will do.
- Client state stays local to the section that owns it.

## shadcn components

- Generated files in `components/ui/` are ours to edit, but keep edits to
  theming (variants, sizes, token classes). Behaviour belongs in a wrapper.
- **shadcn variant prefixes win specificity.** Sheet sets widths as
  `data-[side=right]:w-3/4`; a plain `w-130` passed through `className`
  loses. Override with the same prefix.

## Accessibility (not optional: the contest juries check it)

- Interactive things are `<button>` or `<a>`/`<Link>`, never clickable
  `<div>`s.
- Every input has a visible `<label>` (or `aria-label` when the design truly
  has none). Icon-only controls get `aria-label`. Decorative images `alt=""`.
- Keyboard works everywhere: focus visible, order logical, dialogs trap and
  return focus (Radix does it; don't break it).
- Respect `prefers-reduced-motion` (see styling rules).
