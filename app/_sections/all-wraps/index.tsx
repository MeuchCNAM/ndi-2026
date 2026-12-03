'use client'
// Every wrap by theme: the user's themes first, marked with a tick; themes
// whose wrap isn't written yet show as « Bientôt ».
import Link from 'next/link'

import { Button } from '@/components/ui/button'
import { Tick } from '@/components/ui/tick'
import { catalogue } from '@/content'
import { useStore } from '@/hooks/use-store'

import { ThemeCard } from './theme-card'

export function AllWraps() {
  const { state } = useStore()
  const isFavourite = (id: string) => state.themes.includes(id)
  // Stable sort: favourites first, each group in the catalogue's order.
  const entries = catalogue.toSorted(
    (a, b) => Number(isFavourite(b.theme.id)) - Number(isFavourite(a.theme.id)),
  )

  return (
    <section aria-labelledby="all-title" className="flex flex-col gap-3 px-4">
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 px-2">
        <h2 id="all-title" className="font-heading text-2xl font-bold">
          Tous les wraps
        </h2>
        <Button asChild variant="outline" size="sm">
          <Link href="/themes">Modifier mes thèmes</Link>
        </Button>
      </div>
      {state.themes.length > 0 ? (
        <p className="flex items-center gap-2 px-2 text-sm text-muted-foreground">
          <Tick />
          Tes thèmes en premier
        </p>
      ) : null}
      <ul className="grid grid-cols-2 gap-3">
        {entries.map(({ theme, wrap }) => (
          <li key={theme.id} className="flex">
            <ThemeCard theme={theme} written={wrap !== null} favourite={isFavourite(theme.id)} />
          </li>
        ))}
      </ul>
    </section>
  )
}
