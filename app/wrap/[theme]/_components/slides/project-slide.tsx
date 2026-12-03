// A project to follow (2026 → 2046, #40): what, who, where, its steps on a
// timeline with the next one as a calendar tile, and « Suivre ce projet » (#7).
import { MapPin, Users } from 'lucide-react'

import { Chip } from '@/components/ui/chip'
import { ColorDot } from '@/components/ui/color-dot'
import type { Project, Slide } from '@/content/types'

import { FollowButton } from './follow-button'
import { ProjectTimeline } from './project-timeline'

type ProjectSlideProps = { project: Project; color: Slide['color'] }

export function ProjectSlide({ project, color }: ProjectSlideProps) {
  return (
    <>
      <Chip className="self-start">
        <ColorDot />
        Projet à suivre
      </Chip>
      <h2 className="font-heading text-4xl/tight font-black tracking-tight text-balance motion-safe:animate-bounce-in">
        {project.name}
      </h2>
      <dl className="flex flex-col gap-2 text-base/snug font-semibold">
        <div className="flex gap-2">
          <dt className="pt-0.5">
            <Users aria-hidden className="size-5" />
            <span className="sr-only">Qui</span>
          </dt>
          <dd>{project.who}</dd>
        </div>
        <div className="flex gap-2">
          <dt className="pt-0.5">
            <MapPin aria-hidden className="size-5" />
            <span className="sr-only">Où</span>
          </dt>
          <dd>{project.where}</dd>
        </div>
      </dl>
      <ProjectTimeline milestones={project.milestones} onHighlight={color === 'lime'} />
      <FollowButton projectId={project.id} />
    </>
  )
}
