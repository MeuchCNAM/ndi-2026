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
 * A figure or a text of the first half shows its year above it and its
 * official link under its sources (#52), without either renderer knowing.
 */
function Dated({ slide, children }: { slide: SlideOf<'figure' | 'text'>; children: ReactNode }) {
  return (
    <>
      {slide.year ? <YearTag year={slide.year} /> : null}
      {children}
      {slide.link ? (
        <OfficialLink
          link={slide.link}
          className="-mt-3 motion-safe:animate-rise short:-mt-2"
          style={delay(START + 800)}
        />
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
  // `pickMotion` picked from this slide's kind, so its entrance is one of the kind's.
  const of = <K extends Slide['kind']>() => motion as SlideMotion<K>
  switch (slide.kind) {
    case 'figure':
      return (
        <Dated slide={slide}>
          <FigureSlide slide={slide} motion={of<'figure'>()} />
        </Dated>
      )
    case 'text':
      return (
        <Dated slide={slide}>
          <TextSlide slide={slide} motion={of<'text'>()} />
        </Dated>
      )
    case 'photo':
      return <PhotoSlide slide={slide} theme={wrap.theme} motion={of<'photo'>()} />
    case 'compare':
      return <CompareSlide slide={slide} motion={of<'compare'>()} />
    case 'year':
      return <YearSlide slide={slide} motion={of<'year'>()} />
    case 'switch':
      return <SwitchSlide slide={slide} motion={of<'switch'>()} />
    case 'project': {
      const project = wrap.projects.find((p) => p.id === slide.projectId)
      // The content test guarantees it; a stale id shows an empty slide, not a crash.
      if (!project) return null
      return (
        <>
          <ProjectSlide project={project} color={slide.color} motion={of<'project'>()} />
          {/* Under 700px tall the timeline needs the room (#46): the link
              waits for the « En savoir plus » panel there (#6). */}
          {project.link ? (
            <OfficialLink
              link={project.link}
              className="-mt-3 motion-safe:animate-rise short:hidden"
              style={delay(START + 1100)}
            />
          ) : null}
        </>
      )
    }
    case 'remains':
      return <RemainsSlide slide={slide} motion={of<'remains'>()} />
    case 'recap':
      return <RecapSlide slide={slide} wrap={wrap} written={written} motion={of<'recap'>()} />
  }
}

export function SlideView({ slide, wrap, index, written, motion }: SlideViewProps) {
  return (
    <div
      data-kind={slide.kind}
      className={cn(
        'relative flex min-h-0 grow flex-col justify-center gap-5 px-6 pt-2 short:gap-3',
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
