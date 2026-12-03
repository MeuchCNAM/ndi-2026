// Then and now (#52): two sourced values side by side, an arrow between
// them, each under its year (« 2010 → 2026 »).
// Entrance (#41): the title word by word, then the past rises and rolls,
// the arrow slides in, then the present pops and rolls, larger: it is the news.
import { ArrowRight } from 'lucide-react'

import type { Figure } from '@/content/types'
import { cn } from '@/lib/utils'

import { afterWords, delay, START } from '../motion/delay'
import { RollingValue } from '../motion/rolling-value'
import { Words } from '../motion/words'
import { SourceLine } from './source-line'
import { titleSize } from './title-size'
import type { SlideOf } from './types'

type SideProps = { side: Figure & { year: number }; at: number; now?: boolean }

function Side({ side, at, now }: SideProps) {
  return (
    <div className="flex min-w-0 flex-1 flex-col gap-1.5">
      <p
        className="self-start rounded-full bg-ink px-3 py-0.5 text-base font-bold text-on-ink tabular-nums motion-safe:animate-pop"
        style={delay(at)}
      >
        {side.year}
      </p>
      <p
        className={cn(
          'origin-left font-heading leading-none font-black tracking-tight whitespace-nowrap motion-safe:animate-pop',
          now ? 'text-6xl short:text-5xl' : 'text-5xl short:text-4xl',
        )}
        style={delay(at + 60)}
      >
        <RollingValue value={side.value} at={at + 60} />
      </p>
      <p className="text-lg/snug font-semibold motion-safe:animate-rise" style={delay(at + 300)}>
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

export function CompareSlide({ slide }: { slide: SlideOf<'compare'> }) {
  const after = afterWords(slide.title, START)
  return (
    <>
      <h2
        className={cn(
          'font-heading font-black tracking-tight text-balance',
          titleSize(slide.title),
        )}
      >
        <Words text={slide.title} at={START} />
      </h2>
      <div className="flex items-start gap-3">
        <Side side={slide.past} at={after} />
        <ArrowRight
          aria-hidden
          strokeWidth={2.5}
          className="mt-12 size-8 shrink-0 motion-safe:animate-in-right short:mt-10"
          style={delay(after + 300)}
        />
        <Side side={slide.now} at={after + 450} now />
      </div>
    </>
  )
}
