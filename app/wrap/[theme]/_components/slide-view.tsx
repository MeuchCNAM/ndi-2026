// One slide: the layout every kind shares (a decorative circle, the content
// column) and the switch to its renderer, one file per kind in slides/.
// A new kind, or a new control on one kind, is one file, not a change here.
import { ArrowRight } from 'lucide-react'

import { ColorDot } from '@/components/ui/color-dot'
import type { Slide, Wrap } from '@/content/types'
import { cn } from '@/lib/utils'

import { slideDecoration } from './slide-colors'
import { FigureSlide } from './slides/figure-slide'
import { ProjectSlide } from './slides/project-slide'
import { RecapSlide } from './slides/recap-slide'
import { RemainsSlide } from './slides/remains-slide'
import { SwitchSlide } from './slides/switch-slide'
import { TextSlide } from './slides/text-slide'

/** Where the circle sits, in turn, so consecutive slides don't look the same. */
const CIRCLE_SPOTS = [
  '-top-20 -right-24 size-64',
  '-bottom-24 -left-20 size-72',
  '-right-24 -bottom-28 size-64',
] as const

function SlideContent({ slide, wrap }: { slide: Slide; wrap: Wrap }) {
  switch (slide.kind) {
    case 'figure':
      return <FigureSlide slide={slide} />
    case 'text':
      return <TextSlide slide={slide} />
    case 'switch':
      return <SwitchSlide slide={slide} />
    case 'project': {
      const project = wrap.projects.find((p) => p.id === slide.projectId)
      // The content test guarantees it; a stale id shows an empty slide, not a crash.
      return project ? <ProjectSlide project={project} /> : null
    }
    case 'remains':
      return <RemainsSlide slide={slide} />
    case 'recap':
      return <RecapSlide slide={slide} />
  }
}

type SlideViewProps = { slide: Slide; wrap: Wrap; index: number }

export function SlideView({ slide, wrap, index }: SlideViewProps) {
  return (
    <div className="relative isolate flex shrink-0 grow flex-col justify-center gap-5 overflow-hidden px-6 pt-2 pb-16">
      <ColorDot
        className={cn(
          'absolute -z-10 motion-safe:animate-bounce-in',
          CIRCLE_SPOTS[index % CIRCLE_SPOTS.length],
          slideDecoration(slide.color),
        )}
      />
      <SlideContent slide={slide} wrap={wrap} />
      {index === 0 ? (
        // For touch: screen readers get the named buttons instead.
        <p
          aria-hidden
          className="absolute inset-x-0 bottom-6 flex items-center justify-center gap-2 text-sm font-semibold"
        >
          Touche l’écran pour avancer
          <ArrowRight className="size-4" />
        </p>
      ) : null}
    </div>
  )
}
