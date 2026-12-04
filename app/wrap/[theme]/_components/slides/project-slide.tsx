// A project to follow (2026 → 2046, #40, #46): what, who, where, its steps
// on a timeline with the next one highlighted, and « Suivre ce projet » (#7).
// « En savoir plus » (#6) holds its summary, sources and official link.
// Fits one screen (#46): on a short phone the title shrinks, who keeps to two
// lines and where to one (screen readers still get them whole).
// Entrance (#41, #50): the chip pops, the name arrives word by word, the
// facts rise, the steps arrive one after the other down the rail (as
// `pickMotion` chose, motion/steps), then the button.
import { MapPin, Users } from 'lucide-react'

import { ProjectTimeline } from '@/components/sections/project-timeline'
import { Chip } from '@/components/ui/chip'
import { ColorDot } from '@/components/ui/color-dot'
import type { Project, Slide } from '@/content/types'

import { afterWords, delay, START } from '../motion/delay'
import { stepMotion } from '../motion/steps'
import type { SlideMotion } from '../motion/variants'
import { Words } from '../motion/words'
import type { More } from '../more/more-content'
import { MorePanel } from '../more/more-panel'
import { FollowButton } from './follow-button'

type ProjectSlideProps = {
  project: Project
  color: Slide['color']
  more: More | null
  motion: SlideMotion<'project'>
}

export function ProjectSlide({ project, color, more, motion }: ProjectSlideProps) {
  const after = afterWords(project.name, START + 80)
  return (
    <>
      {/* The pill shares the chip's line (#6): no height of its own. */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Chip className="motion-safe:animate-pop" style={delay(START)}>
          <ColorDot />
          Projet à suivre
        </Chip>
        {more ? (
          <MorePanel more={more} className="motion-safe:animate-pop" style={delay(START + 80)} />
        ) : null}
      </div>
      <h2 className="font-heading text-4xl/tight font-black tracking-tight text-balance short:text-2xl/7">
        <Words text={project.name} at={START + 80} title={motion.title} />
      </h2>
      <dl
        className="flex flex-col gap-1.5 text-base/snug font-semibold motion-safe:animate-rise short:gap-0.5 short:text-sm/snug"
        style={delay(after)}
      >
        <div className="flex gap-2">
          <dt className="pt-0.5">
            <Users aria-hidden className="size-5 short:size-4" />
            <span className="sr-only">Qui</span>
          </dt>
          <dd className="short:line-clamp-2">{project.who}</dd>
        </div>
        <div className="flex gap-2">
          <dt className="pt-0.5">
            <MapPin aria-hidden className="size-5 short:size-4" />
            <span className="sr-only">Où</span>
          </dt>
          <dd className="short:line-clamp-1">{project.where}</dd>
        </div>
      </dl>
      <ProjectTimeline
        milestones={project.milestones}
        onHighlight={color === 'lime'}
        fold
        motion={(i) => stepMotion(motion.entrance, i, after + 50)}
      />
      {/* After the steps: on `rail` they take longer to come down. */}
      <div
        className="motion-safe:animate-rise"
        style={delay(after + (motion.entrance === 'rail' ? 400 : 220))}
      >
        <FollowButton project={project} />
      </div>
    </>
  )
}
