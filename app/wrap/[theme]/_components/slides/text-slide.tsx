// A title card or a sentence without a figure (sources if it states a fact).
import { cn } from '@/lib/utils'

import { SourceLine } from './source-line'
import { titleSize } from './title-size'
import type { SlideOf } from './types'

export function TextSlide({ slide }: { slide: SlideOf<'text'> }) {
  return (
    <>
      <h2
        className={cn(
          'font-heading font-black tracking-tight text-balance motion-safe:animate-bounce-in',
          titleSize(slide.title),
        )}
      >
        {slide.title}
      </h2>
      {slide.body ? <p className="text-2xl/snug font-semibold text-balance">{slide.body}</p> : null}
      {slide.sources ? <SourceLine sources={slide.sources} /> : null}
    </>
  )
}
