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
// « Alimentation » is wider than a 360px phone's half column: hyphenate it
// (French rules, from <html lang="fr">) rather than overflow.
const NAME = 'min-w-0 font-heading text-lg/tight font-bold hyphens-auto wrap-break-word'
const SMALL_CHIP = 'px-2.5 py-0.5 text-xs'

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
          <span className="flex min-w-0 items-center gap-2">
            <ColorDot className={themeColors[theme.id].dot} />
            <span className={NAME}>
              {theme.name}
              {favourite ? favouriteLabel : null}
            </span>
          </span>
          <Chip className={cn(SMALL_CHIP, 'text-muted-foreground')}>Bientôt</Chip>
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
      <span className="flex flex-col items-start gap-2">
        <span className={NAME}>
          {theme.name}
          {favourite ? favouriteLabel : null}
        </span>
        {/* Lines up with the « Bientôt » chip of the cards next to it. */}
        <Chip className={SMALL_CHIP}>2006&nbsp;→&nbsp;2046</Chip>
      </span>
    </Link>
  )
}
