'use client'
// The « Nouvelle étape » dot on the bottom nav's Mon musée (#11): there while
// any followed project has a passed step not seen yet (D-010), gone once its
// card is opened in Mon musée (D-009). It sits before the label in the link,
// so its text makes the link read « Nouvelle étape dans Mon musée ». Nothing until the store is ready: today and the saved
// state are only read in the browser.
import { catalogue } from '@/content'
import { useStore } from '@/hooks/use-store'
import { useToday } from '@/hooks/use-today'
import { museumCounts } from '@/lib/museum-counts'

const projects = catalogue.flatMap(({ wrap }) => wrap?.projects ?? [])

export function MuseeBadge() {
  const { state, ready } = useStore()
  const today = useToday()
  if (!ready || !today || museumCounts(state, projects, today).newSteps === 0) return null
  return (
    // A ring of the nav's colour keeps the dot apart from the icon it overlaps.
    <span
      data-testid="musee-badge"
      className="absolute top-0 right-3 size-3 rounded-full bg-ink ring-2 ring-raised"
    >
      <span className="sr-only">Nouvelle étape dans </span>
    </span>
  )
}
