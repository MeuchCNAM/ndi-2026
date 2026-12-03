// A slide's `color` key (content, D-010) → its flat block classes (D-011).
// Full class strings, so Tailwind generates them: never build one from a
// string at runtime. `theme` is the wrap's own theme colour.
import type { Slide, ThemeId } from '@/content/types'
import { themeColors } from '@/lib/theme-colors'

const PALETTE = {
  coral: 'bg-coral text-coral-foreground',
  blue: 'bg-blue text-blue-foreground',
  lime: 'bg-lime text-lime-foreground',
  lavender: 'bg-lavender text-lavender-foreground',
} as const

/** A decorative circle in another colour of the palette, so it shows on the block. */
const DECORATION = {
  theme: 'bg-lavender',
  coral: 'bg-lavender',
  blue: 'bg-lime',
  lime: 'bg-blue',
  lavender: 'bg-coral',
} as const

export function slideBlock(color: Slide['color'], theme: ThemeId): string {
  return color === 'theme' ? themeColors[theme].block : PALETTE[color]
}

export function slideDecoration(color: Slide['color']): string {
  return DECORATION[color]
}
