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
//
// Opening eases (#99): the summary and the rail cross-fade while the card's
// height follows (fold.tsx), and the rail's steps arrive one by one
// (motion.ts). The rail unmounts once closed, so its entrance plays again.
//
// From md (#133) the card fills its grid row: a 120px band (card-band.tsx)
// or the photograph on top, the buttons at its foot, and the official link
// only once open, so the closed cards stay short.
import { useEffect, useId, useState } from 'react'

import { ProjectTimeline } from '@/components/sections/project-timeline'
import { OfficialLink } from '@/components/ui/official-link'
import type { Project } from '@/content/types'
import { themeColors } from '@/lib/theme-colors'
import { cn } from '@/lib/utils'

import { CardActions } from './card-actions'
import { CardBand } from './card-band'
import { CardCredit } from './card-credit'
import { CardHead } from './card-head'
import { CardPhoto } from './card-photo'
import { CardSummary } from './card-summary'
import { Fold } from './fold'
import { CLOSE_MS, stepIn } from './motion'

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
  // The rail stays mounted while the panel closes.
  const [railShown, setRailShown] = useState(false)
  // The steps that were new when the card opened, still shown as new.
  const [seenNow, setSeenNow] = useState<ReadonlySet<string>>(new Set())
  const panelId = useId()
  const titleId = useId()

  const toggle = () => {
    if (!open && fresh.length > 0) {
      setSeenNow(new Set(fresh.map((m) => m.id)))
      onSeen(fresh.map((m) => m.id))
    }
    if (!open) setRailShown(true)
    setOpen(!open)
  }
  useEffect(() => {
    if (open) return
    const timer = setTimeout(() => setRailShown(false), CLOSE_MS)
    return () => clearTimeout(timer)
  }, [open])

  return (
    <article
      id={`projet-${project.id}`}
      tabIndex={-1}
      aria-labelledby={titleId}
      className={cn(
        'flex flex-col gap-4 overflow-hidden rounded-card pb-5 focus-ring md:gap-3',
        project.image ? '' : 'pt-5 md:pt-0',
        themeColors[project.theme].block,
      )}
    >
      {project.image ? (
        <CardPhoto image={project.image} />
      ) : (
        <CardBand className="hidden h-30 md:block" />
      )}
      <div className="flex flex-col gap-4 px-5 md:flex-1 md:gap-3 md:pt-1.5">
        <CardHead project={project} freshCount={fresh.length} titleId={titleId} />
        <div id={panelId} className="flex flex-col">
          <Fold shown={!open}>
            <CardSummary fresh={fresh} next={next} today={today} />
          </Fold>
          <Fold shown={open}>
            {railShown ? (
              <div className="flex flex-col gap-4">
                <p className="text-base/snug">{project.summary}</p>
                <ProjectTimeline
                  milestones={project.milestones}
                  fresh={seenNow}
                  motion={stepIn(project.milestones.length)}
                />
              </div>
            ) : null}
          </Fold>
        </div>
        {project.link ? (
          <OfficialLink link={project.link} className={cn('-my-2', !open && 'md:hidden')} />
        ) : null}
        <CardActions
          name={project.name}
          open={open}
          panelId={panelId}
          onToggle={toggle}
          onUnfollow={onUnfollow}
        />
        {project.image ? (
          <CardCredit image={project.image} className="-mt-1 -mb-3 hidden md:inline-flex" />
        ) : null}
      </div>
    </article>
  )
}
