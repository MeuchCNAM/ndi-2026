// The band across the top of a Mon musée card (#133): the card's theme colour
// a shade deeper, with a round of paper in its corner. It is the card's top
// from md when the project has no photograph, and what shows under a
// photograph until it arrives, so a card never opens on a plain grey block.
import type { ReactNode } from 'react'

import { ColorDot } from '@/components/ui/color-dot'
import { cn } from '@/lib/utils'

export function CardBand({ className, children }: { className?: string; children?: ReactNode }) {
  return (
    <div
      aria-hidden={children ? undefined : true}
      className={cn('relative overflow-hidden', className)}
    >
      <div className="absolute inset-0 bg-ink/5" />
      <ColorDot className="absolute -top-7.5 -right-7.5 size-30 bg-paper/50" />
      {children}
    </div>
  )
}
