// Then and now (#52): two sourced values side by side, an arrow between
// them, each under its year (« 2010 → 2026 »).
// Entrance (#41, #50): the title word by word, then the past, the arrow
// sliding in, then the present, as `pickMotion` chose: `cascade` each value
// pops and rolls; `sides` the past comes in from the left and the present
// from the right, rolling; `stamp` each value lands from nearly twice its
// size. Same size on both sides, so the labels and sources line up. When the
// text is enlarged too much for two columns, they stack (#86).
import { ArrowRight } from 'lucide-react'

import type { Figure } from '@/content/types'
import { cn } from '@/lib/utils'

import { afterWords, delay, START } from '../motion/delay'
import { fly } from '../motion/fly'
import { RollingValue } from '../motion/rolling-value'
import type { SlideMotion } from '../motion/variants'
import { Words } from '../motion/words'
import { SourceLine } from './source-line'
import { titleSize } from './title-size'
import type { SlideOf } from './types'

type Entrance = SlideMotion<'compare'>['entrance']

type SideProps = {
  side: Figure & { year: number }
  at: number
  entrance: Entrance
  /** Where `sides` brings it from: -1 the left, 1 the right. */
  from: -1 | 1
  /** A value of six characters or more (« 17,6 % »): both sides step down. */
  long: boolean
}

function Side({ side, at, entrance, from, long }: SideProps) {
  return (
    <div
      className={cn(
        'flex min-w-0 flex-1 flex-col gap-1.5',
        entrance === 'sides' && 'motion-safe:animate-fly',
      )}
      style={fly({ x: `${from * 3}rem` }, at)}
    >
      <p
        className="self-start rounded-full bg-ink px-3 py-0.5 text-base font-bold text-on-ink tabular-nums motion-safe:animate-pop"
        style={delay(at)}
      >
        {side.year}
      </p>
      <p
        className={cn(
          'origin-left font-heading leading-none font-black tracking-tight whitespace-nowrap',
          entrance === 'stamp' ? 'motion-safe:animate-slam' : 'motion-safe:animate-pop',
          long ? 'text-[min(3rem,11.5vw)]' : 'text-[min(3.75rem,18vw)] short:text-[min(3rem,18vw)]',
        )}
        style={delay(at + 60)}
      >
        {entrance === 'stamp' ? side.value : <RollingValue value={side.value} at={at + 60} />}
      </p>
      <p
        className="text-lg/snug font-semibold motion-safe:animate-rise max-md:short:text-base/snug"
        style={delay(at + 300)}
      >
        {side.label}
      </p>
      <SourceLine
        sources={side.sources}
        className="motion-safe:animate-rise"
        style={delay(at + 400)}
      />
    </div>
  )
}

type CompareSlideProps = {
  slide: SlideOf<'compare'>
  motion: SlideMotion<'compare'>
}

export function CompareSlide({ slide, motion }: CompareSlideProps) {
  const { entrance } = motion
  const after = afterWords(slide.title, START)
  const long = Math.max(slide.past.value.length, slide.now.value.length) > 5
  return (
    <>
      <h2
        className={cn(
          'font-heading font-black tracking-tight text-balance',
          titleSize(slide.title),
          // A title of four lines at 48px and two three-line labels overfill
          // a short phone (#160): one step down there, as the other slides
          // do. Up to 22 characters it takes two lines and fits as it is.
          slide.title.length > 22 && 'max-md:short:text-4xl/tight',
        )}
      >
        <Words text={slide.title} at={START} title={motion.title} />
      </h2>
      <div className="@container md:short:pt-3">
        <div className="flex items-start gap-3 @max-3xs:flex-col @max-3xs:items-stretch">
          <Side side={slide.past} at={after} entrance={entrance} from={-1} long={long} />
          <ArrowRight
            aria-hidden
            strokeWidth={2.5}
            className="mt-12 size-8 shrink-0 motion-safe:animate-in-right @max-3xs:mt-0 @max-3xs:rotate-90 @max-3xs:self-center short:mt-10"
            style={delay(after + 300)}
          />
          <Side side={slide.now} at={after + 450} entrance={entrance} from={1} long={long} />
        </div>
      </div>
    </>
  )
}
