'use client'
// The table of contents as the desktop stage's left column (#132), on
// paper. It fits a 900px-tall screen whole; on a shorter one it scrolls,
// with a thin scrollbar in the line colour rather than the browser's own,
// fades the edge where rows go on (#154), and keeps the current row in
// view, clear of that fade (the scroll padding).
import { useEffect, useRef } from 'react'

import { cn } from '@/lib/utils'

import type { TocHalf } from './toc'
import { TocList } from './toc-list'
import { useScrollEdges } from './use-scroll-edges'

type StageTocProps = {
  halves: readonly TocHalf[]
  index: number
  onJump: (index: number) => void
  className?: string
}

export function StageToc({ halves, index, onJump, className }: StageTocProps) {
  const list = useRef<HTMLDivElement>(null)
  const edges = useScrollEdges(list)
  useEffect(() => {
    list.current?.querySelector('[aria-current]')?.scrollIntoView({ block: 'nearest' })
  }, [index])
  return (
    // The paper card stays whole; only the rows inside it fade at the cut.
    <nav
      aria-label="Sommaire du wrap"
      className={cn('flex-col overflow-hidden rounded-card bg-paper text-ink', className)}
    >
      <div
        ref={edges}
        className={cn(
          'min-h-0 flex-1 overflow-y-auto overscroll-contain px-3 py-4.5',
          'scrollbar-thin [scrollbar-color:var(--line)_transparent]',
          'scroll-py-12 data-more-above:mask-t-from-[calc(100%-3rem)] data-more-below:mask-b-from-[calc(100%-3rem)]',
        )}
      >
        <TocList halves={halves} index={index} onJump={onJump} />
      </div>
    </nav>
  )
}
