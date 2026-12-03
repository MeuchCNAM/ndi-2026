'use client'
// The wrap of the day, across both columns: the theme's colour, its name
// huge, how many slides it holds, and « Lancer le wrap ». The whole block is
// the link. Picked by lib/wrap-of-the-day (same all day) once the store is
// ready; until then, a calm block of the same size.
import { Play } from 'lucide-react'
import Link from 'next/link'

import { ColorDot } from '@/components/ui/color-dot'
import { plural } from '@/lib/plural'
import { themeColors } from '@/lib/theme-colors'
import { cn } from '@/lib/utils'

import { useTodayPick } from '../../_components/use-today-pick'
import { BLOCK, LABEL, LINKED } from './block'

const TODAY = cn(BLOCK, 'col-span-2 min-h-57.5 p-5')

// The decorative circle takes another palette colour than the block's own.
const circleColor = (themeId: string) => (themeId === 'espace' ? 'bg-coral' : 'bg-lavender')

export function TodayBlock() {
  const { pick, ready } = useTodayPick()

  if (ready && !pick) return null
  if (!pick) {
    return <div aria-hidden data-testid="today-placeholder" className={cn(TODAY, 'bg-card')} />
  }
  const slides = pick.wrap.slides.length
  return (
    <Link
      href={`/wrap/${pick.theme.id}`}
      className={cn(TODAY, LINKED, themeColors[pick.theme.id].block)}
    >
      <ColorDot
        className={cn('absolute -top-12 -right-12 -z-10 size-40', circleColor(pick.theme.id))}
      />
      <h2 className={LABEL}>Le wrap du jour</h2>
      <p className="mt-auto font-heading text-6xl/none font-black tracking-tight">
        {pick.theme.name}
      </p>
      <p className="mt-1 text-base font-semibold">
        {slides} {plural(slides, 'histoire', 'histoires')}
      </p>
      {/* The look of the ink button, not a button: the block is the link. */}
      <span className="mt-4 inline-flex h-11 items-center gap-2 self-start rounded-full bg-night px-5 text-base font-semibold text-cream">
        <Play aria-hidden className="size-4 fill-current" />
        Lancer le wrap
      </span>
    </Link>
  )
}
