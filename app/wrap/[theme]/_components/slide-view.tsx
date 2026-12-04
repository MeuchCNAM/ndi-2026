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

import type { Link, Project, Slide, Wrap } from '@/content/types'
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
import { FollowButton } from './slides/follow-button'
import { RecapSlide } from './slides/recap-slide'
import { RemainsSlide } from './slides/remains-slide'
import { SwitchSlide } from './slides/switch-slide'
import { TextSlide } from './slides/text-slide'
import type { SlideOf } from './slides/types'
import { YearSlide } from './slides/year-slide'
import { YearTag } from './slides/year-tag'

/** A figure or a text of the first half shows its year above it (#52). */
function Dated({ slide, children }: { slide: SlideOf<'figure' | 'text'>; children: ReactNode }) {
  return (
    <>
      {slide.year ? <YearTag year={slide.year} /> : null}
      {children}
    </>
  )
}

/**
 * The slide's footer: « En savoir plus » (#6) always in the same place, at
 * the bottom left of every slide that has something to tell, and on a
 * project slide « Suivre ce projet » beside it, with room between the two
 * (the team: one place for the pill, coherent from slide to slide).
 */
type FooterProps = { more: More | null; link: Link | null; project: Project | null }

function SlideFooter({ more, link, project }: FooterProps) {
  if (!more && !link && !project) return null
  return (
    // The pill is always the last row, bottom left. A project's « Suivre ce
    // projet » sits above it with room between the two; on short phones the
    // pill is its icon and both share one row, the pill still on the left.
    <div
      className="flex shrink-0 flex-col-reverse items-start gap-5 pt-6 motion-safe:animate-rise short:flex-row short:items-center short:justify-between short:gap-4 short:pt-2"
      style={delay(START + 900)}
    >
      <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
        {more ? <MorePanel more={more} compact={project !== null} /> : null}
        {link ? <OfficialLink link={link} /> : null}
      </div>
      {project ? <FollowButton project={project} /> : null}
    </div>
  )
}

/** A slide's official link, shown in its footer (a project's is in the panel). */
function linkOf(slide: Slide): Link | null {
  return slide.kind === 'figure' || slide.kind === 'text' || slide.kind === 'photo'
    ? (slide.link ?? null)
    : null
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
      // Its official link is in the panel (#6), not hidden on short screens.
      return <ProjectSlide project={project} color={slide.color} motion={of<'project'>()} />
    }
    case 'remains':
      return <RemainsSlide slide={slide} motion={of<'remains'>()} />
    case 'recap':
      return <RecapSlide slide={slide} wrap={wrap} written={written} motion={of<'recap'>()} />
  }
}

export function SlideView({ slide, wrap, index, written, motion }: SlideViewProps) {
  const more = moreOf(slide, wrap.projects)
  const project =
    slide.kind === 'project' ? (wrap.projects.find((p) => p.id === slide.projectId) ?? null) : null
  return (
    <div
      data-kind={slide.kind}
      className={cn(
        'relative flex min-h-0 grow flex-col px-6 pt-2 wrap-break-word',
        // Room for the hint on the first slide only: short phones need the rest.
        index === 0 ? 'pb-16' : 'pb-6 short:pb-4',
      )}
    >
      {/* `safe`: a slide taller than the screen starts at its top, not cut above it. */}
      <div className="flex min-h-0 grow flex-col justify-center-safe gap-5 short:gap-3">
        <SlideContent slide={slide} wrap={wrap} written={written} motion={motion} />
      </div>
      <SlideFooter more={more} link={linkOf(slide)} project={project} />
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
