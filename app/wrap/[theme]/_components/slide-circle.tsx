// The decorative circle of a slide (cute-alism, D-011), in another colour of
// the palette, with a small ink dot beside it. Drawn behind the whole player,
// header included, so the screen's edge cuts it and nothing else does.
// Entrance (#41, #50), as `pickMotion` chose: the circle drifts in from its
// corner, spirals in on an arc, grows from its centre, or slides in from the
// edge it hugs; it overshoots and settles, the dot pops after it. Still from
// then on.
import type { CSSProperties } from 'react'

import { ColorDot } from '@/components/ui/color-dot'
import type { Slide } from '@/content/types'
import { cn } from '@/lib/utils'

import { fly } from './motion/fly'
import type { SlideMotion } from './motion/variants'
import { slideDecoration } from './slide-colors'

/**
 * Where the circle sits, in turn, so consecutive slides don't look the same.
 * The dot keeps to the right edge, inside the slide's side padding: clear of
 * text, and of the footer (« En savoir plus », « Suivre ce projet ») at the bottom.
 * From `md` the sides of the story column are the slide's colour too (D-023),
 * so the circle stays inside the column: only the screen's edge may cut it.
 */
const SPOTS = [
  { circle: '-top-20 -right-24 size-64 md:right-0', dot: 'top-1/3 right-1', from: ['40%', '-40%'] },
  {
    circle: '-bottom-24 -left-20 size-72 md:left-0',
    dot: 'top-1/2 right-1',
    from: ['-40%', '40%'],
  },
  {
    circle: '-right-24 -bottom-28 size-64 md:right-0',
    dot: 'top-2/3 right-1',
    from: ['40%', '40%'],
  },
] as const

const DECOR: Record<SlideMotion['decor'], string> = {
  drift: 'motion-safe:animate-drift',
  orbit: 'motion-safe:animate-orbit',
  pop: 'motion-safe:animate-grow',
  slide: 'motion-safe:animate-fly',
}

type SlideCircleProps = { color: Slide['color']; index: number; decor: SlideMotion['decor'] }

export function SlideCircle({ color, index, decor }: SlideCircleProps) {
  const spot = SPOTS[index % SPOTS.length]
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
          short screen, where the slide's content reaches the bottom edge. */}
      {index === 0 ? null : (
        <ColorDot
          className={cn(
            'pointer-events-none absolute -z-10 size-5 motion-safe:animate-pop motion-safe:delay-in-250 short:hidden',
            spot.dot,
          )}
        />
      )}
    </>
  )
}
