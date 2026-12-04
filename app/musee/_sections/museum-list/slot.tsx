// One item of Mon musée's list (#99): a card or the undo bar, in a one-row
// grid so it can open to its height (`in`: a card back from « Annuler », the
// bar arriving) or close to nothing (`out`: a card unfollowed, the bar
// going) while the items below slide with it. The gap between items is the
// inner block's padding, so it closes too. The inner block reaches 4px out
// on every side, so a focus ring is never clipped. On page load the cards
// arrive staggered, once (`arrive`).
// Reduced motion: nothing moves, and a closing item is simply gone.
import type { CSSProperties, ReactNode } from 'react'

import { cn } from '@/lib/utils'

type SlotProps = {
  motion?: 'in' | 'out'
  /** The arrival's delay, on page load only. */
  arrive?: CSSProperties
  children: ReactNode
}

export function Slot({ motion, arrive, children }: SlotProps) {
  return (
    <li
      inert={motion === 'out'}
      className={cn(
        'grid grid-rows-[1fr]',
        motion === 'in' && 'motion-safe:animate-rows-in',
        motion === 'out' && 'motion-safe:animate-rows-out motion-reduce:hidden',
      )}
    >
      <div
        className={cn(
          '-m-1 min-h-0 overflow-hidden p-1 pb-4',
          arrive && 'motion-safe:animate-arrive',
        )}
        style={arrive}
      >
        {children}
      </div>
    </li>
  )
}
