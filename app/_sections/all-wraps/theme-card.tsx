// One theme in « Tous les wraps »: a colour block linking to its wrap, or a
// quiet « Bientôt » card when the wrap isn't written yet. A favourite gets
// the round tick onboarding uses for a chosen theme, announced after the name.
import Link from 'next/link'

import { Chip } from '@/components/ui/chip'
import { ColorDot } from '@/components/ui/color-dot'
import { Tick } from '@/components/ui/tick'
import type { Theme } from '@/content/types'
import { themeColors } from '@/lib/theme-colors'
import { cn } from '@/lib/utils'

type ThemeCardProps = { theme: Theme; written: boolean; favourite: boolean }

const CARD = 'flex min-h-32 w-full flex-col justify-between gap-3 rounded-3xl p-4'

// Read after the name: « Océans, dans tes thèmes ».
const favouriteLabel = <span className="sr-only">, dans tes thèmes</span>

export function ThemeCard({ theme, written, favourite }: ThemeCardProps) {
  if (!written) {
    return (
      <div className={cn(CARD, 'border-2 bg-card text-card-foreground')}>
        <div className="flex items-center justify-between gap-2">
          <span aria-hidden className="text-3xl opacity-60">
            {theme.emoji}
          </span>
          {favourite ? <Tick /> : null}
        </div>
        <div className="flex flex-col items-start gap-2">
          <span className="flex items-center gap-2 font-heading text-xl font-bold tracking-tight">
            <ColorDot className={themeColors[theme.id].dot} />
            {theme.name}
            {favourite ? favouriteLabel : null}
          </span>
          <Chip className="px-2 py-0 text-xs text-muted-foreground">Bientôt</Chip>
        </div>
      </div>
    )
  }
  return (
    <Link
      href={`/wrap/${theme.id}`}
      className={cn(
        CARD,
        themeColors[theme.id].block,
        'transition-transform outline-none focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ring focus-visible:outline-solid active:scale-95',
      )}
    >
      <span className="flex items-center justify-between gap-2">
        <span aria-hidden className="text-3xl">
          {theme.emoji}
        </span>
        {favourite ? <Tick className="bg-night text-cream" /> : null}
      </span>
      <span className="font-heading text-xl font-bold tracking-tight">
        {theme.name}
        {favourite ? favouriteLabel : null}
      </span>
    </Link>
  )
}
