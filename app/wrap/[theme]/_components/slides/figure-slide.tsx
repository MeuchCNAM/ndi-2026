// A huge figure (Fraunces), what it means, and its source.
// Entrance (#41, #50): the figure in the way `pickMotion` chose (roll, drop,
// stamp, assemble: motion/huge-value), then the label, then the source.
import { cn } from '@/lib/utils'

import { delay, START } from '../motion/delay'
import { fly } from '../motion/fly'
import { HUGE, HugeValue } from '../motion/huge-value'
import type { SlideMotion } from '../motion/variants'
import { SourceLine } from './source-line'
import type { SlideOf } from './types'

/**
 * The biggest size that still fits 360px wide (« 2/3 » can go larger than
 * « 35,5 % »), and one screen tall (#46): it follows the viewport's height,
 * capped at the scale's 9xl, 8xl and 7xl, and by the width, so enlarged text
 * never pushes it off the side (#86).
 */
function valueSize(value: string): string {
  if (value.length <= 4) return 'text-[min(clamp(5rem,18dvh,8rem),32vw)]'
  if (value.length <= 5) return 'text-[min(clamp(4.5rem,14dvh,6rem),25vw)]'
  return 'text-[min(clamp(3.75rem,11dvh,4.5rem),20vw)]'
}

type FigureSlideProps = { slide: SlideOf<'figure'>; motion: SlideMotion<'figure'> }

export function FigureSlide({ slide, motion }: FigureSlideProps) {
  const entrance = HUGE[motion.entrance]
  const labelAt = START + entrance.labelAt
  return (
    <>
      <p
        className={cn(
          'origin-left font-heading leading-none font-black tracking-tight whitespace-nowrap',
          entrance.value,
          valueSize(slide.value),
        )}
        style={delay(START + entrance.valueAt)}
      >
        <HugeValue value={slide.value} entrance={motion.entrance} />
      </p>
      <p
        className={cn('text-2xl/snug font-semibold text-balance', entrance.label)}
        style={fly({ x: '-2rem' }, labelAt)}
      >
        {slide.label}
      </p>
      <SourceLine
        sources={slide.sources}
        className="motion-safe:animate-rise"
        style={delay(labelAt + 150)}
      />
    </>
  )
}
