// One theme in « Tous les wraps »: a colour block linking to its wrap, or a
// quiet « Bientôt » card when the wrap isn't written yet. Both carry the
// theme's emoji on a round badge, as the theme chooser does, so the colour
// shows once and the name gets the card's whole width. A favourite gets the
// round tick onboarding uses for a chosen theme, announced after the name.
import Link from 'next/link'

import { Chip } from '@/components/ui/chip'
import { Tick } from '@/components/ui/tick'
import type { Theme } from '@/content/types'
import { themeColors } from '@/lib/theme-colors'
import { cn } from '@/lib/utils'

type ThemeCardProps = { theme: Theme; written: boolean; favourite: boolean }

const CARD = 'flex min-h-36 w-full flex-col justify-between gap-3 rounded-card p-4'
const BADGE = 'flex size-11 items-center justify-center rounded-full text-2xl'
// « Alimentation » only just fits a 360px phone's half column: hyphenate it
// (French rules, from <html lang="fr">) rather than overflow.
const NAME = 'min-w-0 font-heading text-xl/tight font-bold hyphens-auto wrap-break-word'

// Read after the name: « Océans, dans tes thèmes ».
const favouriteLabel = <span className="sr-only">, dans tes thèmes</span>

export function ThemeCard({ theme, written, favourite }: ThemeCardProps) {
  const colors = themeColors[theme.id]
  if (!written) {
    return (
      <div className={cn(CARD, 'border-2 bg-card text-card-foreground')}>
        <div className="flex items-start justify-between gap-2">
          <span aria-hidden className={cn(BADGE, colors.dot)}>
            {theme.emoji}
          </span>
          {favourite ? <Tick /> : null}
        </div>
        <div className="flex flex-col items-start gap-2">
          <span className={NAME}>
            {theme.name}
            {favourite ? favouriteLabel : null}
          </span>
          <Chip className="text-muted-foreground">Bientôt</Chip>
        </div>
      </div>
    )
  }
  return (
    <Link
      href={`/wrap/${theme.id}`}
      // A linked card lifts 2px on hover and sinks on press (D-014), and its
      // border darkens a step, which is what shows under reduced motion. No
      // `on-color`: its focus ring is drawn outside it, on the night blue.
      className={cn(
        CARD,
        colors.block,
        'tap border-2 border-transparent focus-ring tap-lift hover:border-night/25 active:border-night/45',
      )}
    >
      <span className="flex items-start justify-between gap-2">
        <span aria-hidden className={cn(BADGE, 'bg-night/15')}>
          {theme.emoji}
        </span>
        {favourite ? <Tick className="bg-night text-cream" /> : null}
      </span>
      <span className="flex flex-col items-start gap-2">
        <span className={NAME}>
          {theme.name}
          {favourite ? favouriteLabel : null}
        </span>
        {/* Lines up with the « Bientôt » chip of the cards next to it. */}
        <Chip>2006&nbsp;→&nbsp;2046</Chip>
      </span>
    </Link>
  )
}
