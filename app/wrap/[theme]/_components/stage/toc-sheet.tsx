'use client'
// The table of contents on a tablet (#132): « Sommaire · 5 sur 18 » in the
// stage's top bar opens it as a bottom sheet, like « En savoir plus » (a
// Radix dialog: focus trapped, Escape closes, focus back on the button; it
// drags down to close, D-019). A row jumps to its slide and closes it.
import { ListOrdered } from 'lucide-react'
import { useState } from 'react'

import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { cn } from '@/lib/utils'

import { useDragClose } from '../more/use-drag-close'
import type { TocHalf } from './toc'
import { TocList } from './toc-list'
import { useScrollEdges } from './use-scroll-edges'

type TocSheetProps = {
  halves: readonly TocHalf[]
  index: number
  count: number
  onJump: (index: number) => void
  className?: string
}

export function TocSheet({ halves, index, count, onJump, className }: TocSheetProps) {
  const [open, setOpen] = useState(false)
  const { sheet, body, handlers } = useDragClose(() => setOpen(false))
  // On a short window the rows scroll under the title: fade the cut edge (#154).
  const edges = useScrollEdges(body)
  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="secondary" className={cn('border-ink text-base', className)}>
          <ListOrdered aria-hidden />
          Sommaire · {index + 1} sur {count}
        </Button>
      </SheetTrigger>
      <SheetContent
        side="bottom"
        aria-describedby={undefined}
        ref={sheet}
        {...handlers}
        // Focus lands on the current row, which brings it into view on a short screen.
        onOpenAutoFocus={(event) => {
          const current = body.current?.querySelector<HTMLElement>('[aria-current]')
          if (!current) return
          event.preventDefault()
          current.focus()
        }}
        className={cn(
          'max-h-[85dvh] gap-0 rounded-t-card border-3 border-b-0 border-ink text-base text-ink data-[side=bottom]:border-t-3',
          'data-[side=bottom]:mx-auto data-[side=bottom]:max-w-page-md',
        )}
      >
        <div data-grab aria-hidden className="flex cursor-grab touch-none justify-center pt-3 pb-2">
          <span className="h-1.5 w-12 rounded-full bg-ink/50" />
        </div>
        <SheetHeader className="px-8 pt-1 pb-3">
          <SheetTitle className="pr-12 text-3xl/tight font-black tracking-tight">
            Sommaire
          </SheetTitle>
        </SheetHeader>
        <div
          ref={edges}
          className={cn(
            'scrollbar-thin [scrollbar-color:var(--line)_transparent] overflow-y-auto overscroll-contain px-5 pb-8',
            // Its rows are a finger tall (44px), so the fade is too.
            'scroll-py-16 data-more-above:mask-t-from-[calc(100%-4rem)] data-more-below:mask-b-from-[calc(100%-4rem)]',
          )}
        >
          <TocList
            halves={halves}
            index={index}
            roomy
            onJump={(next) => {
              setOpen(false)
              onJump(next)
            }}
          />
        </div>
      </SheetContent>
    </Sheet>
  )
}
