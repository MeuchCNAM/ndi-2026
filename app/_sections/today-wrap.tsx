'use client'
// The wrap of the day: big, first, in its theme's colour, with « Lancer le wrap ».
// Picked from the preferred themes by lib/wrap-of-the-day (same all day).
import { Play } from 'lucide-react'
import Link from 'next/link'

import { Button } from '@/components/ui/button'
import { ColorDot } from '@/components/ui/color-dot'
import { catalogue } from '@/content'
import { useStore } from '@/hooks/use-store'
import { todayIso } from '@/lib/storage/days'
import { themeColors } from '@/lib/theme-colors'
import { cn } from '@/lib/utils'
import { wrapOfTheDay } from '@/lib/wrap-of-the-day'

const CARD = 'relative isolate flex min-h-80 flex-col overflow-hidden rounded-card p-6'

export function TodayWrap() {
  const { state, ready } = useStore()
  // Today is read only once the store is ready, i.e. in the browser: with
  // Cache Components, the current time during the prerender is an error.
  const pick = ready ? wrapOfTheDay(todayIso(), state.themes, catalogue) : undefined
  const fallback = pick !== undefined && !state.themes.includes(pick.theme.id)

  if (ready && !pick) return null
  return (
    <section aria-labelledby="today-title" className="flex flex-col gap-3 px-4">
      <h2 id="today-title" className="px-2 font-heading text-2xl font-bold">
        Le wrap du jour
      </h2>
      {fallback && state.themes.length > 0 ? (
        <p className="px-2 text-base/snug text-muted-foreground">
          Pas encore de wrap pour tes thèmes. En attendant, celui-ci&nbsp;:
        </p>
      ) : null}
      {pick ? (
        <div
          className={cn(
            CARD,
            'on-color motion-safe:animate-bounce-in',
            themeColors[pick.theme.id].block,
          )}
        >
          <ColorDot className="absolute -top-14 -right-14 -z-10 size-44 bg-night/10" />
          <span aria-hidden className="text-5xl">
            {pick.theme.emoji}
          </span>
          <p className="mt-auto font-heading text-6xl/none font-black tracking-tight">
            {pick.theme.name}
          </p>
          {/* Not the wrap's title: it repeats the theme's name just above. */}
          <p className="mt-2 text-lg/snug font-semibold text-pretty">
            Ce qu’on a réussi, ce qui se prépare&nbsp;: 2006&nbsp;→&nbsp;2046.
          </p>
          <Button asChild variant="ink" size="lg" className="mt-6 self-start">
            <Link href={`/wrap/${pick.theme.id}`}>
              <Play aria-hidden className="fill-current" />
              Lancer le wrap
              <span className="sr-only"> {pick.theme.name}</span>
            </Link>
          </Button>
        </div>
      ) : (
        // Until the saved themes are read: a calm block of the same size.
        <div aria-hidden data-testid="today-placeholder" className={cn(CARD, 'bg-card')} />
      )}
    </section>
  )
}
