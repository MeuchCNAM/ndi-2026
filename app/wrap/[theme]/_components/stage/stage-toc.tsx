'use client'
// The table of contents as the desktop stage's left column (#132), on
// paper. It fits a 900px-tall screen whole; on a shorter one it scrolls,
// with a thin scrollbar in the line colour rather than the browser's own,
// and keeps the current row in view.
import { useEffect, useRef } from 'react'

import { cn } from '@/lib/utils'

import type { TocHalf } from './toc'
import { TocList } from './toc-list'

type StageTocProps = {
  halves: readonly TocHalf[]
  index: number
  onJump: (index: number) => void
  className?: string
}

export function StageToc({ halves, index, onJump, className }: StageTocProps) {
  const nav = useRef<HTMLElement>(null)
  useEffect(() => {
    nav.current?.querySelector('[aria-current]')?.scrollIntoView({ block: 'nearest' })
  }, [index])
  return (
    <nav
      ref={nav}
      aria-label="Sommaire du wrap"
      className={cn(
        'flex-col overflow-y-auto overscroll-contain rounded-card bg-paper px-3 py-4.5 text-ink',
        'scrollbar-thin [scrollbar-color:var(--line)_transparent]',
        className,
      )}
    >
      <TocList halves={halves} index={index} onJump={onJump} />
    </nav>
  )
}
