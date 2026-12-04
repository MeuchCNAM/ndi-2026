// « Et maintenant ? »: the pivot from what we did (2006 → 2026) to what is
// coming (2026 → 2046). A big round arrow marks the turn.
// Entrance (#41, #50), a moment of its own: the colour always sweeps in from
// the right (motion/backdrop); then, as `pickMotion` chose:
//   pass  the arrow spins in, the past years leave left as the future arrive
//   flip  the arrow drops in with a quarter turn; the years flip over like a
//         departure board
//   push  the arrow grows; the future rises from below and pushes the past out
// then the title word by word, then the body.
import { ArrowDownRight } from 'lucide-react'
import type { CSSProperties } from 'react'

import { cn } from '@/lib/utils'

import { afterWords, delay, START } from '../motion/delay'
import { fly } from '../motion/fly'
import type { SlideMotion } from '../motion/variants'
import { Words } from '../motion/words'
import { titleSize } from './title-size'
import type { SlideOf } from './types'

const YEARS = 'rounded-full bg-night px-4 py-1.5 text-lg font-bold whitespace-nowrap text-cream'

type Part = { className: string; style: CSSProperties }
type Moment = { arrow: Part; past: string; future: Part }

const MOMENTS: Record<SlideMotion<'switch'>['entrance'], Moment> = {
  pass: {
    arrow: { className: 'motion-safe:animate-spin-in', style: delay(START) },
    past: 'motion-safe:animate-pass',
    future: { className: 'motion-safe:animate-in-right', style: delay(START + 400) },
  },
  flip: {
    arrow: { className: 'motion-safe:animate-fly', style: fly({ y: '-150%', r: '-90deg' }, START) },
    past: 'motion-safe:animate-flip-out',
    future: { className: 'motion-safe:animate-flip-in', style: delay(START + 420) },
  },
  push: {
    arrow: { className: 'motion-safe:animate-grow', style: delay(START) },
    past: 'motion-safe:animate-push-out',
    future: { className: 'motion-safe:animate-fly', style: fly({ y: '120%' }, START + 330) },
  },
}

type SwitchSlideProps = { slide: SlideOf<'switch'>; motion: SlideMotion<'switch'> }

export function SwitchSlide({ slide, motion }: SwitchSlideProps) {
  const moment = MOMENTS[motion.entrance]
  const title = START + 500
  return (
    <>
      <div aria-hidden className="flex flex-wrap items-center gap-4">
        <span
          className={cn(
            'relative z-10 flex size-24 shrink-0 items-center justify-center rounded-full bg-night text-cream',
            moment.arrow.className,
          )}
          style={moment.arrow.style}
        >
          <ArrowDownRight className="size-14" strokeWidth={2.5} />
        </span>
        {/* Decorative: the body says the years. The past only exists to leave. */}
        <span className="relative">
          <span
            className={cn(YEARS, 'absolute inset-0 hidden motion-safe:block', moment.past)}
            style={delay(START)}
          >
            2006 → 2026
          </span>
          <span className={cn(YEARS, 'block', moment.future.className)} style={moment.future.style}>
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
        <Words text={slide.title} at={title} title={motion.title} />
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
