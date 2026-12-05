// The stage's top bar from `md` (#132): the wrap's title, the half the
// story is in (desktop), the table of contents' button (tablet, where it
// has no column) and the close button. On a phone the card's own header
// says all this.
import { X } from 'lucide-react'
import Link from 'next/link'

import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

import type { TocHalf } from './toc'
import { TocSheet } from './toc-sheet'

type StageBarProps = {
  title: string
  halves: readonly TocHalf[]
  index: number
  count: number
  onJump: (index: number) => void
  className?: string
}

export function StageBar({ title, halves, index, count, onJump, className }: StageBarProps) {
  const half = halves.find((h) => h.entries.some((entry) => entry.index === index))
  return (
    <header
      className={cn(
        'h-22 shrink-0 items-center justify-between gap-4 px-8 xl:page-wide xl:h-20 xl:px-0',
        className,
      )}
    >
      <div className="flex min-w-0 items-baseline gap-4">
        <h1 className="truncate font-heading text-2xl font-black">{title}</h1>
        {half ? <p className="hidden shrink-0 font-semibold xl:block">{half.title}</p> : null}
      </div>
      <div className="flex shrink-0 items-center gap-3">
        <TocSheet
          halves={halves}
          index={index}
          count={count}
          onJump={onJump}
          className="xl:hidden"
        />
        <Button asChild variant="ink" size="icon">
          <Link href="/" aria-label="Fermer le wrap">
            <X aria-hidden />
          </Link>
        </Button>
      </div>
    </header>
  )
}
