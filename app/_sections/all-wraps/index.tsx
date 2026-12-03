'use client'
// « Tous les wraps »: every theme but today's wrap (it leads the bento), as
// rows, the user's themes first. Themes whose wrap isn't written yet say
// « Bientôt ». The order and the theme left out depend on the saved themes,
// so until the store is ready, calm rows of the same size hold the place.
import Link from 'next/link'

import { catalogue } from '@/content'
import { useStore } from '@/hooks/use-store'
import { cn } from '@/lib/utils'

import { useTodayPick } from '../../_components/use-today-pick'
import { ROW, ThemeRow } from './theme-row'

export function AllWraps() {
  const { state } = useStore()
  const { pick, ready } = useTodayPick()
  const isFavourite = (id: string) => state.themes.includes(id)
  // Stable sort: favourites first, each group in the catalogue's order.
  const entries = catalogue
    .filter(({ theme }) => theme.id !== pick?.theme.id)
    .toSorted((a, b) => Number(isFavourite(b.theme.id)) - Number(isFavourite(a.theme.id)))

  return (
    <section aria-labelledby="all-title" className="flex flex-col gap-3 px-5">
      <div className="flex items-center justify-between gap-4">
        <h2 id="all-title" className="font-heading text-2xl font-bold">
          Tous les wraps
        </h2>
        <Link
          href="/themes"
          className="-mr-2 flex h-11 items-center rounded-full px-2 text-sm font-semibold link-line focus-ring"
        >
          Mes thèmes
        </Link>
      </div>
      <ul className="flex flex-col gap-2">
        {ready
          ? entries.map(({ theme, wrap }) => (
              <li key={theme.id}>
                <ThemeRow theme={theme} written={wrap !== null} favourite={isFavourite(theme.id)} />
              </li>
            ))
          : catalogue.slice(1).map(({ theme }) => (
              <li key={theme.id} aria-hidden>
                <div className={cn(ROW, 'opacity-60')} />
              </li>
            ))}
      </ul>
    </section>
  )
}
