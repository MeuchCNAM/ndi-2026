// « Et maintenant ? »: the pivot from what we did (2006 → 2026) to what is
// coming (2026 → 2046). A big round arrow marks the turn.
// Entrance (#41), a moment of its own: the colour sweeps in from the right
// (motion/backdrop), the arrow spins in, the past years leave to the left as
// the future ones arrive (the past slips under the arrow), then the title word by word, then the body.
import { ArrowDownRight } from 'lucide-react'

import { cn } from '@/lib/utils'

import { afterWords, delay, START } from '../motion/delay'
import { Words } from '../motion/words'
import { titleSize } from './title-size'
import type { SlideOf } from './types'

const YEARS = 'rounded-full bg-night px-4 py-1.5 text-lg font-bold whitespace-nowrap text-cream'

export function SwitchSlide({ slide }: { slide: SlideOf<'switch'> }) {
  const title = START + 500
  return (
    <>
      <div aria-hidden className="flex items-center gap-4">
        <span
          className="relative z-10 flex size-24 shrink-0 items-center justify-center rounded-full bg-night text-cream motion-safe:animate-spin-in"
          style={delay(START)}
        >
          <ArrowDownRight className="size-14" strokeWidth={2.5} />
        </span>
        {/* Decorative: the body says the years. The past only exists to leave. */}
        <span className="relative">
          <span
            className={cn(
              YEARS,
              'absolute inset-0 hidden motion-safe:block motion-safe:animate-pass',
            )}
            style={delay(START)}
          >
            2006 → 2026
          </span>
          <span
            className={cn(YEARS, 'block motion-safe:animate-in-right')}
            style={delay(START + 400)}
          >
            2026 → 2046
          </span>
        </span>
      </div>
      <h2
        className={cn(
          'font-heading font-black tracking-tight text-balance',
          titleSize(slide.title),
        )}
      >
        <Words text={slide.title} at={title} />
      </h2>
      <p
        className="text-2xl/snug font-semibold text-balance motion-safe:animate-rise"
        style={delay(afterWords(slide.title, title))}
      >
        {slide.body}
      </p>
    </>
  )
}
