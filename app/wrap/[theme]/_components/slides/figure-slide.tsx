// A huge figure (Fraunces), what it means, and its source.
// Entrance (#41): the figure pops and rolls digit by digit to its value,
// then the label rises, then the source.
import { cn } from '@/lib/utils'

import { delay, START } from '../motion/delay'
import { RollingValue } from '../motion/rolling-value'
import { SourceLine } from './source-line'
import type { SlideOf } from './types'

/**
 * The biggest size that still fits 360px wide (« 2/3 » can go larger than
 * « 35,5 % »), and one screen tall (#46): it follows the viewport's height,
 * capped at the scale's 9xl, 8xl and 7xl.
 */
function valueSize(value: string): string {
  if (value.length <= 4) return 'text-[clamp(5rem,18dvh,8rem)]'
  if (value.length <= 5) return 'text-[clamp(4.5rem,14dvh,6rem)]'
  return 'text-[clamp(3.75rem,11dvh,4.5rem)]'
}

export function FigureSlide({ slide }: { slide: SlideOf<'figure'> }) {
  return (
    <>
      <p
        className={cn(
          'origin-left font-heading leading-none font-black tracking-tight whitespace-nowrap motion-safe:animate-pop',
          valueSize(slide.value),
        )}
        style={delay(START)}
      >
        <RollingValue value={slide.value} at={START} />
      </p>
      <p
        className="text-2xl/snug font-semibold text-balance motion-safe:animate-rise"
        style={delay(START + 550)}
      >
        {slide.label}
      </p>
      <SourceLine
        sources={slide.sources}
        className="motion-safe:animate-rise"
        style={delay(START + 700)}
      />
      {/* TODO(#6): the « En savoir plus » button (slide.detail), with `pointer-events-auto`. */}
    </>
  )
}
