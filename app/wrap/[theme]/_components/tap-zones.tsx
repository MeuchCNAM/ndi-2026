// The two tap zones of the stories (Instagram's): the left third goes back,
// the rest goes on. Under the slide (which handles pointer taps itself, see
// player.tsx), these are the named buttons for the keyboard and screen
// readers. At either end they stay focusable (`aria-disabled`, not
// `disabled`), so focus isn't dropped on the body when the last slide comes.
import { ChevronLeft, ChevronRight } from 'lucide-react'

import { cn } from '@/lib/utils'

type TapZonesProps = {
  atStart: boolean
  atEnd: boolean
  onPrevious: () => void
  onNext: () => void
}

const zone =
  'group flex touch-manipulation items-center px-0.5 outline-none select-none aria-disabled:cursor-default'

// Shown on keyboard focus only, at once (no fade), and carrying the focus
// ring: a ring round the whole zone would cut through the text. On a phone
// the whole screen is the target. Faded at either end, never hidden, so
// focus stays visible: the fill fades, the ring keeps full strength.
const chevron =
  'size-10 rounded-full bg-night p-2 text-cream opacity-0 group-focus-visible:opacity-100 group-focus-visible:outline-3 group-focus-visible:outline-offset-2 group-focus-visible:outline-ring group-focus-visible:outline-solid group-aria-disabled:bg-night/40 group-aria-disabled:text-cream/40'

export function TapZones({ atStart, atEnd, onPrevious, onNext }: TapZonesProps) {
  return (
    <div className="absolute inset-0 z-0 flex">
      <button
        type="button"
        aria-label="Page précédente"
        aria-disabled={atStart}
        onClick={atStart ? undefined : onPrevious}
        className={cn(zone, 'w-1/3 justify-start')}
      >
        <ChevronLeft aria-hidden className={chevron} />
      </button>
      <button
        type="button"
        aria-label="Page suivante"
        aria-disabled={atEnd}
        onClick={atEnd ? undefined : onNext}
        className={cn(zone, 'flex-1 justify-end')}
      >
        <ChevronRight aria-hidden className={chevron} />
      </button>
    </div>
  )
}
