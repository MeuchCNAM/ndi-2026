// The slide change (#41, #50): the new slide's colour wipes in over the
// previous slide's, in the way `pickMotion` chose (the circle from the tap,
// a diagonal cut, bands closing in, a growing pill, a split from the middle;
// « Et maintenant ? » sweeps in from the right). Clip-path or transform only.
// On the first slide, and under reduced motion, the colour is simply there.
import type { CSSProperties } from 'react'

import type { Slide, ThemeId } from '@/content/types'
import { cn } from '@/lib/utils'

import { slideFill } from '../slide-colors'
import { delay } from './delay'
import type { SlideMotion } from './variants'

/** Where the change came from, as CSS lengths in the player (`'85%'`). */
export type Origin = { x: string; y: string }

type Wipe = NonNullable<SlideMotion['wipe']>

const WIPE: Record<Exclude<Wipe, 'bands'>, string> = {
  iris: 'motion-safe:animate-iris',
  sweep: 'motion-safe:animate-sweep',
  diagonal: 'motion-safe:animate-wipe-diagonal',
  pill: 'motion-safe:animate-wipe-pill',
  split: 'motion-safe:animate-wipe-split',
}

/** Five bands, each from its own side, 45ms apart. */
const BANDS = ['origin-left', 'origin-right', 'origin-left', 'origin-right', 'origin-left']

type BackdropProps = {
  index: number
  slide: Slide
  wipe: SlideMotion['wipe']
  /** The previous slide's colour, or null on arrival. */
  from: Slide['color'] | null
  origin: Origin
  theme: ThemeId
}

export function Backdrop({ index, slide, wipe, from, origin, theme }: BackdropProps) {
  const fill = slideFill(slide.color, theme)
  const layer = 'absolute inset-0 -z-20'
  return (
    <>
      {from ? (
        <div aria-hidden className={cn('absolute inset-0 -z-30', slideFill(from, theme))} />
      ) : null}
      {from && wipe === 'bands' ? (
        // `-mb-px`: the bands overlap by a pixel, so no seam of the old colour shows.
        <div key={index} aria-hidden className={cn(layer, 'flex flex-col')}>
          {BANDS.map((origin, i) => (
            <div
              key={i}
              data-wipe
              className={cn('-mb-px flex-1 motion-safe:animate-wipe-band', origin, fill)}
              style={delay(i * 45)}
            />
          ))}
        </div>
      ) : (
        <div
          key={index}
          aria-hidden
          data-wipe
          className={cn(layer, fill, from && wipe && wipe !== 'bands' && WIPE[wipe])}
          style={{ '--iris-x': origin.x, '--iris-y': origin.y } as CSSProperties}
        />
      )}
    </>
  )
}
