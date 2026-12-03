// One theme in « Tous les wraps »: a 52px row on the raised surface with its
// colour dot and name. A written wrap makes the whole row a link to it; one
// still being written says « Bientôt ». A favourite gets the round tick
// onboarding uses for a chosen theme, announced after the name.
import { ChevronRight } from 'lucide-react'
import Link from 'next/link'

import { ColorDot } from '@/components/ui/color-dot'
import { Tick } from '@/components/ui/tick'
import type { Theme } from '@/content/types'
import { themeColors } from '@/lib/theme-colors'
import { cn } from '@/lib/utils'

type ThemeRowProps = { theme: Theme; written: boolean; favourite: boolean }

export const ROW =
  'flex h-13 w-full items-center gap-3 rounded-card border-2 border-transparent bg-card px-4 text-card-foreground'

export function ThemeRow({ theme, written, favourite }: ThemeRowProps) {
  const name = (
    <span className="flex min-w-0 flex-1 items-center gap-3">
      <ColorDot className={cn('size-4', themeColors[theme.id].dot)} />
      <span className="truncate text-base font-semibold">
        {theme.name}
        {favourite ? <span className="sr-only">, dans tes thèmes</span> : null}
      </span>
      {favourite ? <Tick className="size-5" /> : null}
    </span>
  )
  if (!written) {
    return (
      <div className={ROW}>
        {name}
        <span className="text-sm text-muted-foreground">Bientôt</span>
      </div>
    )
  }
  return (
    <Link
      href={`/wrap/${theme.id}`}
      className={cn(ROW, 'tap focus-ring tap-lift hover:border-border active:bg-muted')}
    >
      {name}
      <span className="flex items-center gap-1 text-sm font-semibold">
        Lancer
        <ChevronRight aria-hidden className="size-4" />
      </span>
    </Link>
  )
}
