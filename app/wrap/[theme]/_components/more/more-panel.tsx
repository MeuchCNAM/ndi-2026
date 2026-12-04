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
// On a desktop it keeps to the phone column (30rem), centred like the player.
// On a phone it drags down to close (#83, use-drag-close.ts), by its grab
// handle (decorative: the « Fermer » button is the named way out).
import { BookOpen } from 'lucide-react'
import { type CSSProperties, useState } from 'react'

import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { cn } from '@/lib/utils'

import { OfficialLink } from '@/components/ui/official-link'
import { PhotoCredit } from '../slides/photo-credit'
import type { More } from './more-content'
import { SourceList } from './source-list'
import { useDragClose } from './use-drag-close'

type MorePanelProps = {
  more: More
  /**
   * The pill is its icon only, so it shares the project slide's row with
   * « Suivre ce projet »; its label slides out on hover and keyboard focus.
   */
  compact?: boolean
  className?: string
  style?: CSSProperties
}

export function MorePanel({ more, compact = false, className, style }: MorePanelProps) {
  const [open, setOpen] = useState(false)
  const { sheet, body, handlers } = useDragClose(() => setOpen(false))
  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button
          variant="secondary"
          size="sm"
          className={cn(compact && 'group/more gap-0', className)}
          style={style}
        >
          <BookOpen aria-hidden />
          {compact ? (
            // Compact: the icon alone, the label slid out on hover or keyboard
            // focus. A 0fr → 1fr column eases its width without a fixed size;
            // the words stay in the DOM, so the button keeps its name.
            <span className="grid grid-cols-[0fr] transition-[grid-template-columns] duration-300 ease-out group-hover/more:grid-cols-[1fr] group-focus-visible/more:grid-cols-[1fr] motion-reduce:transition-none">
              <span className="overflow-hidden whitespace-nowrap">
                <span className="pl-1.5">En savoir plus</span>
              </span>
            </span>
          ) : (
            'En savoir plus'
          )}
        </Button>
      </SheetTrigger>
      <SheetContent
        side="bottom"
        // The title says what it is; a description would only repeat it.
        aria-describedby={undefined}
        ref={sheet}
        {...handlers}
        className={cn(
          'max-h-[85dvh] gap-0 rounded-t-card border-t-0 text-base text-ink',
          'data-[side=bottom]:mx-auto data-[side=bottom]:max-w-120',
        )}
      >
        <div data-grab aria-hidden className="flex cursor-grab touch-none justify-center pt-3 pb-2">
          <span className="h-1.5 w-12 rounded-full bg-ink/50" />
        </div>
        <SheetHeader className="px-6 pt-1 pb-3">
          <SheetTitle className="pr-12 text-3xl/tight font-black tracking-tight">
            En savoir plus
          </SheetTitle>
        </SheetHeader>
        <div
          ref={body}
          className="flex flex-col gap-6 overflow-y-auto overscroll-contain px-6 pb-8"
        >
          {more.detail ? <p className="text-lg/relaxed text-pretty">{more.detail}</p> : null}
          {/* Before the sources: on a short phone a long list would push it out of view. */}
          {more.link || more.image ? (
            <div className="flex flex-col border-b-2 border-dashed border-border pb-3">
              {more.link ? <OfficialLink link={more.link} className="text-base" /> : null}
              {more.image ? <PhotoCredit image={more.image} /> : null}
            </div>
          ) : null}
          <SourceList sources={more.sources} />
        </div>
      </SheetContent>
    </Sheet>
  )
}
