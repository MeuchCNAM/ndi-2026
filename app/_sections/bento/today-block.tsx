'use client'
// The wrap of the day, across both columns: the theme's colour, its name
// huge, how many slides it holds, and « Lancer le wrap ». The whole block is
// the link. Picked by lib/wrap-of-the-day (same all day) once the store is
// ready; until then, a calm block of the same size.
// From `md` (#131) it splits in two columns of its own: the name across the
// top, then the chips and the button on the left and three mini slides on the
// right, in rows below the name so they can never cover it.
import { Play } from 'lucide-react'
import Link from 'next/link'

import { ColorDot } from '@/components/ui/color-dot'
import { Chip } from '@/components/ui/chip'
import { useToday } from '@/hooks/use-today'
import { plural } from '@/lib/plural'
import { themeColors } from '@/lib/theme-colors'
import { cn } from '@/lib/utils'

import { useTodayPick } from '@/hooks/use-today-pick'
import { BLOCK, LABEL, LINKED } from './block'
import { dayLabel, glimpse } from './glimpse'
import { MiniSlides } from './mini-slides'

const TODAY = cn(
  BLOCK,
  '@container col-span-2 min-h-57.5 p-5',
  'md:grid md:h-95 md:grid-cols-[minmax(0,1fr)_auto] md:grid-rows-[auto_auto_auto_1fr] md:gap-x-8 md:px-9 md:py-8',
  'lg:col-span-8 lg:row-span-2 lg:h-100 lg:px-10 lg:py-9',
)

// The decorative circle takes another palette colour than the block's own.
const circleColor = (themeId: string) => (themeId === 'espace' ? 'bg-coral' : 'bg-lavender')

export function TodayBlock() {
  const { pick, ready } = useTodayPick()
  const today = useToday()

  if (ready && !pick) return null
  if (!pick) {
    return <div aria-hidden data-testid="today-placeholder" className={cn(TODAY, 'bg-card')} />
  }
  const slides = pick.wrap.slides.length
  const projects = pick.wrap.projects.length
  // A long name (« Alimentation », #144) must hold one line: on a phone it
  // follows the block's width (15cqi keeps its ~6.3em inside the padding at
  // 360), capped at the short names' 6xl; from `lg` it steps down one size.
  const long = pick.theme.name.length > 8
  return (
    <Link
      href={`/wrap/${pick.theme.id}`}
      className={cn(TODAY, LINKED, themeColors[pick.theme.id].block)}
    >
      <ColorDot
        className={cn(
          'absolute -top-12 -right-12 -z-10 size-40 md:-top-20 md:-right-20 md:size-60 lg:size-65',
          circleColor(pick.theme.id),
        )}
      />
      <h2 className={cn(LABEL, 'md:col-span-2 md:text-base')}>
        Le wrap du jour
        {today ? <span className="hidden md:inline"> · {dayLabel(today)}</span> : null}
      </h2>
      <p
        className={cn(
          'mt-auto font-heading font-black tracking-tight md:col-span-2 md:mt-7 md:text-7xl/none',
          long ? 'text-[min(3.75rem,15cqi)]/none' : 'text-6xl/none lg:text-8xl/none',
        )}
      >
        {pick.theme.name}
      </p>
      <p className="mt-1 text-base font-semibold md:hidden">
        {slides} {plural(slides, 'histoire', 'histoires')}
      </p>
      <p className="hidden flex-wrap gap-2 md:col-start-1 md:mt-4 md:flex">
        <Chip>
          {slides} {plural(slides, 'histoire', 'histoires')}
        </Chip>
        <Chip>
          {projects} {plural(projects, 'projet à suivre', 'projets à suivre')}
        </Chip>
      </p>
      {/* The look of the ink button, not a button: the block is the link. */}
      <span className="mt-4 inline-flex h-11 items-center gap-2 self-start rounded-full bg-night px-5 text-base font-semibold text-cream md:col-start-1 md:row-start-4 md:h-14 md:self-end md:justify-self-start md:px-7 md:text-lg">
        <Play aria-hidden className="size-4 fill-current" />
        Lancer le wrap
      </span>
      <MiniSlides
        values={glimpse(pick.wrap)}
        className="hidden md:col-start-2 md:row-span-2 md:row-start-3 md:flex md:self-end"
      />
    </Link>
  )
}
