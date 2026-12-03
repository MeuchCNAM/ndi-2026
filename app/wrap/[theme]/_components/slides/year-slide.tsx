// A year marker (#52): the year huge, that opens the slides of that year,
// and a line saying what it holds.
// Entrance (#41): the year pops and rolls to its value like a figure, then
// the line rises.
import { delay, START } from '../motion/delay'
import { RollingValue } from '../motion/rolling-value'
import type { SlideOf } from './types'

export function YearSlide({ slide }: { slide: SlideOf<'year'> }) {
  return (
    <>
      <h2
        // Four digits: the figure slide's size for four characters (#46).
        className="origin-left font-heading text-[clamp(5rem,18dvh,8rem)] leading-none font-black tracking-tight motion-safe:animate-pop"
        style={delay(START)}
      >
        <RollingValue value={String(slide.year)} at={START} />
      </h2>
      {slide.line ? (
        <p
          className="text-2xl/snug font-semibold text-balance motion-safe:animate-rise"
          style={delay(START + 550)}
        >
          {slide.line}
        </p>
      ) : null}
    </>
  )
}
