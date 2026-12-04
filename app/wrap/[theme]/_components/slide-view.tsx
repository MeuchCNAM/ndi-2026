// One slide: the layout every kind shares (the content column, the hint on
// the first slide) and the switch to its renderer, one file per kind in slides/.
// A new kind, or a new control on one kind, is one file, not a change here.
//
// Motion (#41): each renderer stages its own entrance (motion/), in the
// variant `pickMotion` chose for this slide (#50).
// One screen (#46): a slide never scrolls; each kind sizes itself to fit
// from 360×640 up (the `short` variant, dvh clamps), never by scrolling.
import { ArrowRight } from 'lucide-react'
import type { ReactNode } from 'react'

import type { Slide, Wrap } from '@/content/types'
import { cn } from '@/lib/utils'

import { delay, START } from './motion/delay'
import { CompareSlide } from './slides/compare-slide'
import type { SlideMotion } from './motion/variants'
import { FigureSlide } from './slides/figure-slide'
import { OfficialLink } from '@/components/ui/official-link'
import { MorePanel } from './more/more-panel'
import { type More, moreOf } from './more/more-content'
import { PhotoSlide } from './slides/photo-slide'
import { ProjectSlide } from './slides/project-slide'
import type { WrittenWrap } from './card-content'
import { RecapSlide } from './slides/recap-slide'
import { RemainsSlide } from './slides/remains-slide'
import { SwitchSlide } from './slides/switch-slide'
import { TextSlide } from './slides/text-slide'
import type { SlideOf } from './slides/types'
import { YearSlide } from './slides/year-slide'
import { YearTag } from './slides/year-tag'

/**
 * A figure or a text of the first half shows its year above it (#52), and
 * under its sources « En savoir plus » (#6) next to its official link, on
 * one line: the link was there already, so the pill costs no height.
 */
function Dated({
  slide,
  more,
  children,
}: {
  slide: SlideOf<'figure' | 'text'>
  more: More | null
  children: ReactNode
}) {
  return (
    <>
      {slide.year ? <YearTag year={slide.year} /> : null}
      {children}
      {more || slide.link ? (
        <div
          className="-mt-2 flex flex-wrap items-center gap-x-5 gap-y-1 motion-safe:animate-rise short:-mt-1"
          style={delay(START + 800)}
        >
          {more ? <MorePanel more={more} /> : null}
          {slide.link ? <OfficialLink link={slide.link} /> : null}
        </div>
      ) : null}
    </>
  )
}

type SlideViewProps = {
  slide: Slide
  wrap: Wrap
  index: number
  written: readonly WrittenWrap[]
  motion: SlideMotion
}

function SlideContent({ slide, wrap, written, motion }: Omit<SlideViewProps, 'index'>) {
  const more = moreOf(slide, wrap.projects)
  // `pickMotion` picked from this slide's kind, so its entrance is one of the kind's.
  const of = <K extends Slide['kind']>() => motion as SlideMotion<K>
  switch (slide.kind) {
    case 'figure':
      return (
        <Dated slide={slide} more={more}>
          <FigureSlide slide={slide} motion={of<'figure'>()} />
        </Dated>
      )
    case 'text':
      return (
        <Dated slide={slide} more={more}>
          <TextSlide slide={slide} motion={of<'text'>()} />
        </Dated>
      )
    case 'photo':
      return <PhotoSlide slide={slide} theme={wrap.theme} more={more} motion={of<'photo'>()} />
    case 'compare':
      return <CompareSlide slide={slide} more={more} motion={of<'compare'>()} />
    case 'year':
      return <YearSlide slide={slide} motion={of<'year'>()} />
    case 'switch':
      return <SwitchSlide slide={slide} motion={of<'switch'>()} />
    case 'project': {
      const project = wrap.projects.find((p) => p.id === slide.projectId)
      // The content test guarantees it; a stale id shows an empty slide, not a crash.
      if (!project) return null
      // Its official link is in the panel (#6), not hidden on short screens.
      return (
        <ProjectSlide project={project} color={slide.color} more={more} motion={of<'project'>()} />
      )
    }
    case 'remains':
      return <RemainsSlide slide={slide} more={more} motion={of<'remains'>()} />
    case 'recap':
      return <RecapSlide slide={slide} wrap={wrap} written={written} motion={of<'recap'>()} />
  }
}

export function SlideView({ slide, wrap, index, written, motion }: SlideViewProps) {
  return (
    <div
      data-kind={slide.kind}
      className={cn(
        // `safe`: a slide taller than the screen starts at its top, not cut above it.
        'relative flex min-h-0 grow flex-col justify-center-safe gap-5 px-6 pt-2 wrap-break-word short:gap-3',
        // Room for the hint on the first slide only: short phones need the rest.
        index === 0 ? 'pb-16' : 'pb-6 short:pb-4',
      )}
    >
      <SlideContent slide={slide} wrap={wrap} written={written} motion={motion} />
      {index === 0 ? (
        // Screen readers get the named buttons instead. Worded for the pointer
        // in hand: a mouse doesn't « touch », a finger has no arrow key.
        <p
          aria-hidden
          className="absolute inset-x-0 bottom-6 flex items-center justify-center gap-2 text-sm font-semibold motion-safe:animate-rise motion-safe:delay-in-1100"
        >
          <span className="pointer-fine:hidden">Touche l’écran pour avancer</span>
          <span className="hidden pointer-fine:inline">Clique ou appuie sur → pour avancer</span>
          <ArrowRight className="size-4 pointer-fine:hidden" />
        </p>
      ) : null}
    </div>
  )
}
