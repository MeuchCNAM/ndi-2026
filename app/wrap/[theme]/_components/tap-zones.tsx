// The two tap zones of the stories (Instagram's): the left third goes back,
// the rest goes on. Under the slide (which handles pointer taps itself, see
// player.tsx), these are the named buttons for the keyboard and screen
// readers. At either end they stay focusable (`aria-disabled`, not
// `disabled`), so focus isn't dropped on the body when the last slide comes.
// The player focuses one after a page turn that took the focus away (#59).
// From `lg` the same two turns also show as arrows beside the column (#106).
import { ChevronLeft, ChevronRight } from 'lucide-react'
import type { Ref } from 'react'

import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

type TapZonesProps = {
  atStart: boolean
  atEnd: boolean
  onPrevious: () => void
  onNext: () => void
  /** The two buttons, for the player to focus (#59). */
  previousRef: Ref<HTMLButtonElement>
  nextRef: Ref<HTMLButtonElement>
}

const zone =
  'group flex touch-manipulation items-center px-0.5 outline-none select-none aria-disabled:cursor-default'

// Shown on keyboard focus only, at once (no fade), and carrying the focus
// ring: a ring round the whole zone would cut through the text. A slim tab
// that fits the slide's side margin (px-6) with its ring, so it never covers
// the words (#42); on a phone the whole screen is the target. Faded at either
// end, never hidden, so focus stays visible: the fill fades, the ring doesn't.
const chevron =
  'h-12 w-4 rounded-full bg-ink text-on-ink opacity-0 group-focus-visible:opacity-100 group-focus-visible:outline-2 group-focus-visible:outline-offset-1 group-focus-visible:outline-ring group-focus-visible:outline-solid group-aria-disabled:bg-ink/40 group-aria-disabled:text-on-ink/40'

export function TapZones({
  atStart,
  atEnd,
  onPrevious,
  onNext,
  previousRef,
  nextRef,
}: TapZonesProps) {
  return (
    <>
      <SideArrow side="previous" disabled={atStart} onClick={onPrevious} />
      <SideArrow side="next" disabled={atEnd} onClick={onNext} />
      <div className="absolute inset-0 z-0 flex">
        <button
          ref={previousRef}
          type="button"
          aria-label="Page précédente"
          aria-disabled={atStart}
          onClick={atStart ? undefined : onPrevious}
          className={cn(zone, 'w-1/3 justify-start')}
        >
          <ChevronLeft aria-hidden strokeWidth={3} className={chevron} />
        </button>
        <button
          ref={nextRef}
          type="button"
          aria-label="Page suivante"
          aria-disabled={atEnd}
          onClick={atEnd ? undefined : onNext}
          className={cn(zone, 'flex-1 justify-end')}
        >
          <ChevronRight aria-hidden strokeWidth={3} className={chevron} />
        </button>
      </div>
    </>
  )
}

type SideArrowProps = { side: 'previous' | 'next'; disabled: boolean; onClick: () => void }

/** For the mouse only: the keyboard and screen readers have the zones and the arrow keys. */
function SideArrow({ side, disabled, onClick }: SideArrowProps) {
  const Icon = side === 'previous' ? ChevronLeft : ChevronRight
  return (
    <Button
      variant="secondary"
      size="icon-lg"
      aria-hidden
      tabIndex={-1}
      disabled={disabled}
      onClick={onClick}
      // Never takes the focus from where the keyboard left it.
      onMouseDown={(event) => event.preventDefault()}
      className={cn(
        'fixed top-1/2 hidden lg:inline-flex',
        side === 'previous' ? 'right-[calc(50%+16rem)]' : 'left-[calc(50%+16rem)]',
      )}
    >
      <Icon aria-hidden strokeWidth={3} />
    </Button>
  )
}
