'use client'
// The stage round the card from `md` (#132, D-023): the whole screen in the
// slide's colour, a top bar, the card between its two arrows. From `xl`,
// three columns: the table of contents, the card, and the right column
// (where « En savoir plus » docks while open, dock.ts). `xl`, not `lg`:
// the three columns need about 1,170px, so a 1024px screen keeps the
// tablet stage (its table of contents in a sheet).
//
// On a phone none of this exists: every wrapper is `display: contents`
// and the arrows, bar and columns are hidden, so the card is the player
// exactly as before.
import { type ReactNode, useMemo, useState } from 'react'

import type { Wrap } from '@/content/types'
import { cn } from '@/lib/utils'

import { slideBlock } from '../slide-colors'
import { DockContext } from './dock'
import { switchIndex, tocOf } from './toc'
import { StageArrow } from './stage-arrow'
import { StageAside } from './stage-aside'
import { StageBar } from './stage-bar'
import { StageToc } from './stage-toc'

type StageProps = {
  wrap: Wrap
  index: number
  onJump: (index: number) => void
  onPrevious: () => void
  onNext: () => void
  /** The card: the player itself. */
  children: ReactNode
}

// While « En savoir plus » is docked, the right column widens to take it.
const columns = cn(
  'xl:grid xl:grid-cols-[17.5rem_minmax(36rem,1fr)_18.75rem] xl:grid-rows-[minmax(0,1fr)] xl:items-stretch xl:gap-6 xl:px-8 xl:pb-8 2xl:gap-8 2xl:px-10',
  'xl:has-[[data-dock]>[role=dialog]]:grid-cols-[17.5rem_minmax(36rem,1fr)_minmax(18.75rem,26.25rem)]',
)

export function Stage({ wrap, index, onJump, onPrevious, onNext, children }: StageProps) {
  const [dock, setDock] = useState<HTMLElement | null>(null)
  const halves = useMemo(() => tocOf(wrap), [wrap])
  const count = wrap.slides.length
  const color = wrap.slides[index].color
  return (
    <DockContext value={dock}>
      <div
        className={cn(
          'contents md:flex md:h-dvh md:flex-col md:overflow-hidden md:transition-colors md:duration-700',
          slideBlock(color, wrap.theme),
        )}
      >
        <StageBar
          title={wrap.title}
          halves={halves}
          index={index}
          count={count}
          onJump={onJump}
          className="hidden md:flex"
        />
        <div
          className={cn(
            'contents md:flex md:min-h-0 md:flex-1 md:items-center md:justify-center md:pb-10',
            columns,
          )}
        >
          <StageToc halves={halves} index={index} onJump={onJump} className="hidden xl:flex" />
          <div className="contents md:flex md:items-center md:justify-center md:gap-7 xl:gap-4">
            <StageArrow side="previous" disabled={index === 0} onClick={onPrevious} />
            {children}
            <StageArrow side="next" disabled={index === count - 1} onClick={onNext} />
          </div>
          <div ref={setDock} data-dock className="group/dock hidden min-h-0 xl:flex xl:flex-col">
            <StageAside
              index={index}
              count={count}
              pivot={switchIndex(wrap)}
              projects={wrap.projects}
              className="flex flex-1 group-has-[[role=dialog]]/dock:hidden"
            />
          </div>
        </div>
      </div>
    </DockContext>
  )
}
