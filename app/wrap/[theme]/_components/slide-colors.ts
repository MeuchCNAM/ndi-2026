// A slide's `color` key (content, D-010) → its flat block classes (D-011,
// D-015's role names). Full class strings, so Tailwind generates them: never
// build one from a string at runtime. `theme` is the wrap's own theme colour.
import type { Slide, ThemeId } from '@/content/types'
import { themeColors } from '@/lib/theme-colors'

const PALETTE = {
  coral: 'bg-pink text-pink-foreground',
  blue: 'bg-blue text-blue-foreground',
  lime: 'bg-pop text-pop-foreground',
  lavender: 'bg-lilac text-lilac-foreground',
} as const

/** The fill alone, for the colour layers behind the slide (the wipe, #41). */
const FILL = {
  coral: 'bg-pink',
  blue: 'bg-blue',
  lime: 'bg-pop',
  lavender: 'bg-lilac',
} as const

/** The colour token itself, for what sits outside the column (#47's backdrop). */
const TOKEN = {
  coral: 'var(--pink)',
  blue: 'var(--blue)',
  lime: 'var(--pop)',
  lavender: 'var(--lilac)',
} as const

/** A decorative circle in another colour of the palette, so it shows on the block. */
const DECORATION = {
  theme: 'bg-lilac',
  coral: 'bg-lilac',
  blue: 'bg-pop',
  lime: 'bg-blue',
  lavender: 'bg-pink',
} as const

export function slideBlock(color: Slide['color'], theme: ThemeId): string {
  return color === 'theme' ? themeColors[theme].block : PALETTE[color]
}

export function slideFill(color: Slide['color'], theme: ThemeId): string {
  return color === 'theme' ? themeColors[theme].dot : FILL[color]
}

export function slideDecoration(color: Slide['color']): string {
  return DECORATION[color]
}

export function slideToken(color: Slide['color'], theme: ThemeId): string {
  return color === 'theme' ? `var(--theme-${theme})` : TOKEN[color]
}
