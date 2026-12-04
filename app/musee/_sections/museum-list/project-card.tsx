'use client'
// One followed project (#11), a block of its theme's colour like home's
// bento: theme, name, who and where, then its steps. Closed, the newest
// « Nouvelle étape » and the next step with its countdown; open
// (« Voir les étapes »), the player's rail (direction A) with every step.
//
// Opening the card is what marks its new steps seen: the rail is where the
// user actually sees them. Seeing the page is not enough, since a card
// lower down may never be looked at, and its badge tells which to open.
// The rail keeps « Nouvelle étape » on them while the card stays open.
import { ChevronDown, MapPin, Users } from 'lucide-react'
import { useId, useState } from 'react'

import { ProjectTimeline } from '@/components/sections/project-timeline'
import { Button } from '@/components/ui/button'
import { Chip } from '@/components/ui/chip'
import { OfficialLink } from '@/components/ui/official-link'
import { themes } from '@/content'
import type { Project } from '@/content/types'
import { plural } from '@/lib/plural'
import { themeColors } from '@/lib/theme-colors'
import { cn } from '@/lib/utils'

import { CardPhoto } from './card-photo'
import { CardSummary } from './card-summary'

type Milestone = Project['milestones'][number]

type ProjectCardProps = {
  project: Project
  next: Milestone | null
  fresh: Milestone[]
  today: string
  onUnfollow: () => void
  onSeen: (milestoneIds: string[]) => void
}

export function ProjectCard({ project, next, fresh, today, onUnfollow, onSeen }: ProjectCardProps) {
  const [open, setOpen] = useState(false)
  // The steps that were new when the card opened, still shown as new.
  const [seenNow, setSeenNow] = useState<ReadonlySet<string>>(new Set())
  const panelId = useId()
  const titleId = useId()
  const theme = themes.find((t) => t.id === project.theme)

  const toggle = () => {
    if (!open && fresh.length > 0) {
      setSeenNow(new Set(fresh.map((m) => m.id)))
      onSeen(fresh.map((m) => m.id))
    }
    setOpen(!open)
  }

  return (
    <article
      id={`projet-${project.id}`}
      tabIndex={-1}
      aria-labelledby={titleId}
      className={cn(
        'flex flex-col gap-4 overflow-hidden rounded-card pb-5 focus-ring',
        project.image ? '' : 'pt-5',
        themeColors[project.theme].block,
      )}
    >
      {project.image ? <CardPhoto image={project.image} /> : null}
      <div className="flex flex-col gap-4 px-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          {theme ? <Chip>{theme.name}</Chip> : null}
          {fresh.length > 0 ? (
            <span className="rounded-full bg-ink px-3 py-1 text-sm font-bold text-on-ink">
              {fresh.length > 1
                ? `${fresh.length} ${plural(fresh.length, 'nouvelle étape', 'nouvelles étapes')}`
                : 'Nouvelle étape'}
            </span>
          ) : null}
        </div>
        <h2
          id={titleId}
          className="font-heading text-3xl/tight font-black tracking-tight text-balance"
        >
          {project.name}
        </h2>
        <dl className="flex flex-col gap-1.5 text-base/snug font-semibold">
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
        <div id={panelId} className="flex flex-col gap-4">
          {open ? (
            <>
              <p className="text-base/snug">{project.summary}</p>
              <ProjectTimeline milestones={project.milestones} fresh={seenNow} />
            </>
          ) : (
            <CardSummary fresh={fresh} next={next} today={today} />
          )}
        </div>
        {project.link ? <OfficialLink link={project.link} className="-my-2" /> : null}
        <div className="flex flex-wrap items-center gap-2">
          <Button
            variant="secondary"
            size="sm"
            aria-expanded={open}
            aria-controls={panelId}
            onClick={toggle}
          >
            <ChevronDown aria-hidden className={cn('transition-transform', open && 'rotate-180')} />
            {/* « Masquer » alone: both buttons stay on one line at 390 wide. */}
            {open ? 'Masquer' : 'Voir les étapes'}
          </Button>
          <Button variant="ghost" size="sm" onClick={onUnfollow}>
            Ne plus suivre
          </Button>
        </div>
      </div>
    </article>
  )
}
