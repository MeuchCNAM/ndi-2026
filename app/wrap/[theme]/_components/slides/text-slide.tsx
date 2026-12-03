// A title card or a sentence without a figure (sources if it states a fact).
// Entrance (#41): the title word by word, then the body rises, then the source.
import { cn } from '@/lib/utils'

import { afterWords, delay, START } from '../motion/delay'
import { Words } from '../motion/words'
import { SourceLine } from './source-line'
import { titleSize } from './title-size'
import type { SlideOf } from './types'

export function TextSlide({ slide }: { slide: SlideOf<'text'> }) {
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
      {slide.body ? (
        <p
          className="text-2xl/snug font-semibold text-balance motion-safe:animate-rise"
          style={delay(after)}
        >
          {slide.body}
        </p>
      ) : null}
      {slide.sources ? (
        <SourceLine
          sources={slide.sources}
          className="motion-safe:animate-rise"
          style={delay(after + 150)}
        />
      ) : null}
    </>
  )
}
