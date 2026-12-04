// One side of a card's steps panel (#99): the closed summary or the open
// rail. Both stay in the panel; the one not shown folds to no height (a
// 0fr → 1fr grid row, #97's technique) and fades, so the card's height
// eases from one to the other and they cross-fade. Opening takes 300ms,
// closing 200ms. The folded side is `inert`: out of reach and unread.
// Reduced motion: no transition, the change is instant.
import type { ReactNode } from 'react'

import { cn } from '@/lib/utils'

export function Fold({ shown, children }: { shown: boolean; children: ReactNode }) {
  return (
    <div
      inert={!shown}
      className={cn(
        'grid transition-[grid-template-rows,opacity] ease-ui motion-reduce:transition-none',
        shown
          ? 'grid-rows-[1fr] opacity-100 duration-300'
          : 'grid-rows-[0fr] opacity-0 duration-200',
      )}
    >
      <div className="min-h-0 overflow-hidden">{children}</div>
    </div>
  )
}
