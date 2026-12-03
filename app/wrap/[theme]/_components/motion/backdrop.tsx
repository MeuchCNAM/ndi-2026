// The slide change (#41): the new slide's colour grows as a circle from
// where the tap landed, over the previous slide's colour; « Et maintenant ? »
// sweeps in from the right instead (the past pushed out). Clip-path only.
// On the first slide, and under reduced motion, the colour is simply there.
import type { CSSProperties } from 'react'

import type { Slide, ThemeId } from '@/content/types'
import { cn } from '@/lib/utils'

import { slideFill } from '../slide-colors'

/** Where the change came from, as CSS lengths in the player (`'85%'`). */
export type Origin = { x: string; y: string }

type BackdropProps = {
  index: number
  slide: Slide
  /** The previous slide's colour, or null on arrival. */
  from: Slide['color'] | null
  origin: Origin
  theme: ThemeId
}

export function Backdrop({ index, slide, from, origin, theme }: BackdropProps) {
  const wipe = slide.kind === 'switch' ? 'motion-safe:animate-sweep' : 'motion-safe:animate-iris'
  return (
    <>
      {from ? (
        <div aria-hidden className={cn('absolute inset-0 -z-30', slideFill(from, theme))} />
      ) : null}
      <div
        key={index}
        aria-hidden
        data-wipe
        className={cn('absolute inset-0 -z-20', slideFill(slide.color, theme), from && wipe)}
        style={{ '--iris-x': origin.x, '--iris-y': origin.y } as CSSProperties}
      />
    </>
  )
}
