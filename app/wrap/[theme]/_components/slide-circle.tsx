// The decorative circle of a slide (cute-alism, D-011), in another colour of
// the palette. Drawn behind the whole player, header included, so the
// screen's edge cuts it and nothing else does.
import { ColorDot } from '@/components/ui/color-dot'
import type { Slide } from '@/content/types'
import { cn } from '@/lib/utils'

import { slideDecoration } from './slide-colors'

/** Where the circle sits, in turn, so consecutive slides don't look the same. */
const SPOTS = [
  '-top-20 -right-24 size-64',
  '-bottom-24 -left-20 size-72',
  '-right-24 -bottom-28 size-64',
] as const

export function SlideCircle({ color, index }: { color: Slide['color']; index: number }) {
  return (
    <ColorDot
      className={cn(
        'pointer-events-none absolute -z-10 motion-safe:animate-bounce-in',
        SPOTS[index % SPOTS.length],
        slideDecoration(color),
      )}
    />
  )
}
