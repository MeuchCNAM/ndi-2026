'use client'
// « Tous les wraps »: every theme, the user's themes first. On a phone, rows,
// without today's wrap (it leads the bento); from `md` (#131), colour tiles
// on 2 then 4 columns, today's wrap among them with an ink border. Themes
// whose wrap isn't written yet say « Bientôt ». The order and the theme left
// out depend on the saved themes, so until the store is ready, calm shapes
// of the same size hold the place.
import Link from 'next/link'

import { catalogue } from '@/content'
import { useStore } from '@/hooks/use-store'
import { cn } from '@/lib/utils'

import { useTodayPick } from '@/hooks/use-today-pick'
import { ROW, ThemeRow } from './theme-row'
import { ThemeTile, TILE } from './theme-tile'

export function AllWraps() {
  const { state } = useStore()
  const { pick, ready } = useTodayPick()
  const isFavourite = (id: string) => state.themes.includes(id)
  // Stable sort: favourites first, each group in the catalogue's order.
  const entries = catalogue.toSorted(
    (a, b) => Number(isFavourite(b.theme.id)) - Number(isFavourite(a.theme.id)),
  )

  return (
    <section aria-labelledby="all-title" className="flex flex-col gap-3 px-5 md:gap-5 md:px-0">
      <div className="flex items-center justify-between gap-4">
        <h2
          id="all-title"
          className="font-heading text-2xl font-bold md:text-4xl md:font-black md:tracking-tight"
        >
          Tous les wraps
        </h2>
        <Link
          href="/themes"
          className="-mr-2 flex h-11 items-center rounded-full px-2 text-sm font-semibold link-line focus-ring md:text-base"
        >
          <span className="md:hidden">Mes thèmes</span>
          <span className="hidden md:inline">Changer mes thèmes</span>
        </Link>
      </div>
      <ul className="flex flex-col gap-2 md:grid md:grid-cols-2 md:gap-3 lg:grid-cols-4 lg:gap-4">
        {ready
          ? entries.map(({ theme, wrap }) => {
              const today = theme.id === pick?.theme.id
              const favourite = isFavourite(theme.id)
              return (
                <li key={theme.id} className={cn(today && 'hidden md:block')}>
                  <div className="md:hidden">
                    <ThemeRow theme={theme} written={wrap !== null} favourite={favourite} />
                  </div>
                  <div className="hidden md:block">
                    <ThemeTile theme={theme} wrap={wrap} favourite={favourite} today={today} />
                  </div>
                </li>
              )
            })
          : catalogue.map(({ theme }, i) => (
              <li key={theme.id} aria-hidden className={cn(i === 0 && 'hidden md:block')}>
                <div className={cn(ROW, 'opacity-60 md:hidden')} />
                <div className={cn(TILE, 'hidden border-transparent bg-card opacity-60 md:flex')} />
              </li>
            ))}
      </ul>
    </section>
  )
}
