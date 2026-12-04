'use client'
// « En savoir plus » (#6): the pill on a slide, and the bottom sheet it opens
// with the context, every source (a link each, in a new tab), the official
// link and the photo credit. Every figure can be checked in two taps.
//
// The sheet is a Radix dialog: it traps focus, closes on Escape and on the
// dimmed slide, and gives focus back to the pill. The player turns no page
// from inside it: its keys skip `role="dialog"`, and its tap handler ignores
// taps that only bubble to it through the portal (player.tsx). Nothing
// auto-advances, so the story is where it was when the sheet closes.
// From `xl` it docks beside the card instead (#132, more-dock.tsx); on a
// tablet it stays a sheet, as wide as the stage's container. On a phone it drags down to close (#83, use-drag-close.ts), by its grab
// handle (decorative: the « Fermer » button is the named way out).
import { BookOpen } from 'lucide-react'
import { type CSSProperties, useState } from 'react'

import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { cn } from '@/lib/utils'

import { useDock } from '../stage/dock'
import { MoreBody } from './more-body'
import type { More } from './more-content'
import { MoreDock } from './more-dock'
import { useDragClose } from './use-drag-close'

type MorePanelProps = {
  more: More
  className?: string
  style?: CSSProperties
}

export function MorePanel({ more, className, style }: MorePanelProps) {
  const [open, setOpen] = useState(false)
  const { sheet, body, handlers } = useDragClose(() => setOpen(false))
  const dock = useDock()
  return (
    <Sheet open={open} onOpenChange={setOpen} modal={!dock}>
      <SheetTrigger asChild>
        <Button variant="secondary" size="sm" className={className} style={style}>
          <BookOpen aria-hidden />
          En savoir plus
        </Button>
      </SheetTrigger>
      {dock ? (
        <MoreDock more={more} dock={dock} />
      ) : (
        <SheetContent
          side="bottom"
          // The title says what it is; a description would only repeat it.
          aria-describedby={undefined}
          ref={sheet}
          {...handlers}
          className={cn(
            'max-h-[85dvh] gap-0 rounded-t-card border-t-0 text-base text-ink',
            'data-[side=bottom]:mx-auto data-[side=bottom]:max-w-120',
            // A tablet: the stage's sheet width, edged in ink like the card (#132).
            'md:border-3 md:border-b-0 md:border-ink md:data-[side=bottom]:max-w-page-md md:data-[side=bottom]:border-t-3',
          )}
        >
          <div
            data-grab
            aria-hidden
            className="flex cursor-grab touch-none justify-center pt-3 pb-2"
          >
            <span className="h-1.5 w-12 rounded-full bg-ink/50" />
          </div>
          <SheetHeader className="px-6 pt-1 pb-3">
            <SheetTitle className="pr-12 text-3xl/tight font-black tracking-tight">
              En savoir plus
            </SheetTitle>
          </SheetHeader>
          <MoreBody
            ref={body}
            more={more}
            className="overflow-y-auto overscroll-contain px-6 pb-8"
          />
        </SheetContent>
      )}
    </Sheet>
  )
}
