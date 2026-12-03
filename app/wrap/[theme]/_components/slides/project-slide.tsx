// A project to follow (2026 → 2046): what, who, where, and its next step.
import { MapPin, Users } from 'lucide-react'

import { Chip } from '@/components/ui/chip'
import { ColorDot } from '@/components/ui/color-dot'
import type { Project } from '@/content/types'

import { NextMilestone } from './next-milestone'

export function ProjectSlide({ project }: { project: Project }) {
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
      <p className="text-lg/snug">{project.summary}</p>
      <NextMilestone milestones={project.milestones} />
      {/* TODO(#7): the « Suivre » button, with `pointer-events-auto`. */}
    </>
  )
}
