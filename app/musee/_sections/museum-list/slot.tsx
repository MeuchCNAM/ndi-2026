// One item of Mon musée's list (#99): a card or the undo bar, in a one-row
// grid so it can open to its height (`in`: a card back from « Annuler », the
// bar arriving) or close to nothing (`out`: a card unfollowed, the bar
// going) while the items below slide with it. The gap between items is the
// inner block's padding, so it closes too. The inner block reaches 4px out
// on every side, so a focus ring is never clipped. On page load the cards
// arrive staggered, once (`arrive`). In the grid (md), the inner block takes
// the row's height, so every card of a row is as tall as the tallest, and a
// cell can't close (#165): a closing item is gone at once, so what replaces
// it (the bar, or the card back from « Annuler ») takes its cell, fading in,
// and no other card moves. Reduced motion: nothing moves, and a closing item
// is simply gone.
import type { CSSProperties, ReactNode } from 'react'

import { cn } from '@/lib/utils'

type SlotProps = {
  motion?: 'in' | 'out'
  /** The arrival's delay, on page load only. */
  arrive?: CSSProperties
  /** Hidden by Mon musée's filters (#133), which exist from md only. */
  filteredOut?: boolean
  children: ReactNode
}

export function Slot({ motion, arrive, filteredOut, children }: SlotProps) {
  return (
    <li
      inert={motion === 'out'}
      className={cn(
        'grid grid-rows-[1fr]',
        motion === 'in' && 'motion-safe:animate-rows-in md:motion-safe:animate-cell-in',
        motion === 'out' && 'motion-safe:animate-rows-out motion-reduce:hidden md:hidden',
        filteredOut && 'md:hidden',
      )}
    >
      <div
        className={cn(
          '-m-1 min-h-0 overflow-hidden p-1 pb-4 md:*:h-full',
          arrive && 'motion-safe:animate-arrive',
        )}
        style={arrive}
      >
        {children}
      </div>
    </li>
  )
}
