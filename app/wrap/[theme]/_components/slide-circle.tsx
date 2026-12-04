// The decorative circle of a slide (cute-alism, D-011), in another colour of
// the palette, with a small ink dot beside it. Drawn behind the whole player,
// header included, so the screen's edge cuts it and nothing else does.
// Entrance (#41, #50), as `pickMotion` chose: the circle drifts in from its
// corner, spirals in on an arc, grows from its centre, or slides in from the
// edge it hugs; it overshoots and settles, the dot pops after it, at a spot
// clear of the slide's text (#147, dot/). Still from then on.
'use client'
import { type CSSProperties, useRef } from 'react'

import { ColorDot } from '@/components/ui/color-dot'
import type { Slide } from '@/content/types'
import { cn } from '@/lib/utils'

import { useDotSpot } from './dot/use-dot-spot'
import { fly } from './motion/fly'
import type { SlideMotion } from './motion/variants'
import { slideDecoration } from './slide-colors'

/**
 * Where the circle sits, in turn, so consecutive slides don't look the same.
 * The dot keeps to the right edge, off the card's border from `md`, at the
 * first of its heights clear of text and boxes (#147): no height is clear on
 * every slide. Its rounded corners (from `md`) cut the top and bottom quarters.
 * From `md` the slide is a card on a stage (#132): the card's edge cuts it, as
 * the screen's does on a phone.
 */
const SPOTS = [
  { circle: '-top-20 -right-24 size-64', dot: [1 / 3, 1 / 2, 2 / 3], from: ['40%', '-40%'] },
  { circle: '-bottom-24 -left-20 size-72', dot: [1 / 2, 2 / 3, 1 / 3], from: ['-40%', '40%'] },
  { circle: '-right-24 -bottom-28 size-64', dot: [2 / 3, 1 / 2, 1 / 3], from: ['40%', '40%'] },
] as const

/** Then the heights between, before giving up the dot. */
const FALLBACK = [0.42, 0.58, 0.28, 0.75] as const

const DECOR: Record<SlideMotion['decor'], string> = {
  drift: 'motion-safe:animate-drift',
  orbit: 'motion-safe:animate-orbit',
  pop: 'motion-safe:animate-grow',
  slide: 'motion-safe:animate-fly',
}

type SlideCircleProps = { color: Slide['color']; index: number; decor: SlideMotion['decor'] }

export function SlideCircle({ color, index, decor }: SlideCircleProps) {
  const spot = SPOTS[index % SPOTS.length]
  const dot = useRef<HTMLSpanElement>(null)
  const top = useDotSpot(dot, [...spot.dot, ...FALLBACK])
  const [x, y] = spot.from
  const from = {
    '--drift-x': x,
    '--drift-y': y,
    // The edge it hugs, then a third of the way round to it.
    ...fly({ x: x.startsWith('-') ? '-130%' : '130%' }, 100),
  } as CSSProperties
  return (
    <>
      <ColorDot
        className={cn(
          'pointer-events-none absolute -z-10',
          DECOR[decor],
          spot.circle,
          slideDecoration(color),
        )}
        style={from}
      />
      {/* Not on the first slide (it would read as the hint's bullet), nor on a
          short screen, where the slide's content fills the screen. Laid out
          but unseen while measured: it pops once its spot is found. */}
      {index === 0 ? null : (
        <ColorDot
          ref={dot}
          className={cn(
            'pointer-events-none absolute right-2 -z-10 size-4 -translate-y-1/2 md:right-3 short:hidden',
            top === null ? 'invisible' : 'motion-safe:animate-pop motion-safe:delay-in-600',
          )}
          style={{ top: `${(top ?? 0.5) * 100}%` }}
        />
      )}
    </>
  )
}
