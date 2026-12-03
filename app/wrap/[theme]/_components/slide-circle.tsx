// The decorative circle of a slide (cute-alism, D-011), in another colour of
// the palette, with a small ink dot beside it. Drawn behind the whole player,
// header included, so the screen's edge cuts it and nothing else does.
// Entrance (#41): the circle drifts in from its corner, overshoots and
// settles; the dot pops after it. Still from then on.
import type { CSSProperties } from 'react'

import { ColorDot } from '@/components/ui/color-dot'
import type { Slide } from '@/content/types'
import { cn } from '@/lib/utils'

import { slideDecoration } from './slide-colors'

/**
 * Where the circle sits, in turn, so consecutive slides don't look the same.
 * The dot keeps to the bottom edge, under the slide's padding, clear of text.
 */
const SPOTS = [
  { circle: '-top-20 -right-24 size-64', dot: 'bottom-3 left-6', from: ['40%', '-40%'] },
  { circle: '-bottom-24 -left-20 size-72', dot: 'bottom-3 left-60', from: ['-40%', '40%'] },
  { circle: '-right-24 -bottom-28 size-64', dot: 'right-48 bottom-3', from: ['40%', '40%'] },
] as const

export function SlideCircle({ color, index }: { color: Slide['color']; index: number }) {
  const spot = SPOTS[index % SPOTS.length]
  const drift = { '--drift-x': spot.from[0], '--drift-y': spot.from[1] } as CSSProperties
  return (
    <>
      <ColorDot
        className={cn(
          'pointer-events-none absolute -z-10 motion-safe:animate-drift motion-safe:delay-in-100',
          spot.circle,
          slideDecoration(color),
        )}
        style={drift}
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
