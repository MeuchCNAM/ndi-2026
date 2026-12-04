// A year marker (#52): the year huge, that opens the slides of that year,
// and a line saying what it holds.
// Entrance (#41, #50): the year arrives like a figure, in the way
// `pickMotion` chose (roll, drop, stamp, assemble: motion/huge-value), then
// the line.
import { cn } from '@/lib/utils'

import { delay, START } from '../motion/delay'
import { fly } from '../motion/fly'
import { HUGE, HugeValue } from '../motion/huge-value'
import type { SlideMotion } from '../motion/variants'
import type { SlideOf } from './types'

type YearSlideProps = { slide: SlideOf<'year'>; motion: SlideMotion<'year'> }

export function YearSlide({ slide, motion }: YearSlideProps) {
  const entrance = HUGE[motion.entrance]
  return (
    <>
      <h2
        // Four digits: the figure slide's size for four characters (#46).
        className={cn(
          'origin-left font-heading text-[min(clamp(5rem,18dvh,8rem),32vw)] leading-none font-black tracking-tight',
          entrance.value,
        )}
        style={delay(START + entrance.valueAt)}
      >
        <HugeValue value={String(slide.year)} entrance={motion.entrance} />
      </h2>
      {slide.line ? (
        <p
          className={cn('text-2xl/snug font-semibold text-balance', entrance.label)}
          style={fly({ x: '-2rem' }, START + entrance.labelAt)}
        >
          {slide.line}
        </p>
      ) : null}
    </>
  )
}
