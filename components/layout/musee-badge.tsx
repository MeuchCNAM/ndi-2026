'use client'
// Mon musée's « Nouvelle étape » mark in the navigation (#11): there while
// any followed project has a passed step not seen yet (D-010), gone once its
// card is opened in Mon musée (D-009). Nothing until the store is ready:
// today and the saved state are only read in the browser.
//
// Two looks (D-023): `dot` on the phone bar, on the icon's corner, before the
// label, so the link reads « Nouvelle étape dans Mon musée »; `count` on the
// tablet and desktop pills, after the label: « Mon musée, 3 nouvelles étapes ».
import { catalogue } from '@/content'
import { useStore } from '@/hooks/use-store'
import { useToday } from '@/hooks/use-today'
import { museumCounts } from '@/lib/museum-counts'
import { cn } from '@/lib/utils'

const projects = catalogue.flatMap(({ wrap }) => wrap?.projects ?? [])

type MuseeBadgeProps = { variant?: 'dot' | 'count'; className?: string }

export function MuseeBadge({ variant = 'dot', className }: MuseeBadgeProps) {
  const { state, ready } = useStore()
  const today = useToday()
  const count = ready && today ? museumCounts(state, projects, today).newSteps : 0
  if (count === 0) return null

  if (variant === 'count') {
    return (
      <span
        data-testid="musee-count"
        className={cn(
          'grid h-5.5 min-w-5.5 place-items-center rounded-full bg-ink px-1.5 text-xs font-bold text-on-ink',
          className,
        )}
      >
        <span className="sr-only">, </span>
        {count}
        <span className="sr-only">{count === 1 ? ' nouvelle étape' : ' nouvelles étapes'}</span>
      </span>
    )
  }
  return (
    // A ring of the nav's colour keeps the dot apart from the icon it overlaps.
    <span
      data-testid="musee-badge"
      className={cn(
        'absolute top-0 right-3 size-3 rounded-full bg-ink ring-2 ring-raised',
        className,
      )}
    >
      <span className="sr-only">Nouvelle étape dans </span>
    </span>
  )
}
