// « Et maintenant ? »: the pivot from what we did (2006 → 2026) to what is
// coming (2026 → 2046). A big round arrow marks the turn.
import { ArrowDownRight } from 'lucide-react'

import { cn } from '@/lib/utils'

import { titleSize } from './title-size'
import type { SlideOf } from './types'

export function SwitchSlide({ slide }: { slide: SlideOf<'switch'> }) {
  return (
    <>
      <span
        aria-hidden
        className="flex size-24 items-center justify-center rounded-full bg-night text-cream motion-safe:animate-bounce-in"
      >
        <ArrowDownRight className="size-14" strokeWidth={2.5} />
      </span>
      <h2
        className={cn(
          'font-heading font-black tracking-tight text-balance',
          titleSize(slide.title),
        )}
      >
        {slide.title}
      </h2>
      <p className="text-2xl/snug font-semibold text-balance">{slide.body}</p>
    </>
  )
}
