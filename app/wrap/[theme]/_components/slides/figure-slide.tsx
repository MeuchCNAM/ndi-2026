// A huge figure (Fraunces, bouncing in), what it means, and its source.
import { cn } from '@/lib/utils'

import { SourceLine } from './source-line'
import type { SlideOf } from './types'

/** The biggest size that still fits 360px wide: « 2/3 » can go larger than « 35,5 % ». */
function valueSize(value: string): string {
  if (value.length <= 4) return 'text-9xl'
  if (value.length <= 5) return 'text-8xl'
  return 'text-7xl'
}

export function FigureSlide({ slide }: { slide: SlideOf<'figure'> }) {
  return (
    <>
      <p
        className={cn(
          'font-heading leading-none font-black tracking-tight whitespace-nowrap motion-safe:animate-bounce-in',
          valueSize(slide.value),
        )}
      >
        {slide.value}
      </p>
      <p className="text-2xl/snug font-semibold text-balance">{slide.label}</p>
      <SourceLine sources={slide.sources} />
      {/* TODO(#6): the « En savoir plus » button (slide.detail), with `pointer-events-auto`. */}
    </>
  )
}
