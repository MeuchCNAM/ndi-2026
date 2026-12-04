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
import { ChevronDown } from 'lucide-react'
import { useEffect, useId, useState } from 'react'

import { ProjectTimeline } from '@/components/sections/project-timeline'
import { Button } from '@/components/ui/button'
import { OfficialLink } from '@/components/ui/official-link'
import type { Project } from '@/content/types'
import { themeColors } from '@/lib/theme-colors'
import { cn } from '@/lib/utils'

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
        'flex flex-col gap-4 overflow-hidden rounded-card pb-5 focus-ring',
        project.image ? '' : 'pt-5',
        themeColors[project.theme].block,
      )}
    >
      {project.image ? <CardPhoto image={project.image} /> : null}
      <div className="flex flex-col gap-4 px-5">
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
        {project.link ? <OfficialLink link={project.link} className="-my-2" /> : null}
        <div className="flex flex-wrap items-center gap-2">
          <Button
            variant="secondary"
            size="sm"
            aria-expanded={open}
            aria-controls={panelId}
            onClick={toggle}
          >
            <ChevronDown
              aria-hidden
              className={cn(
                'transition-transform duration-200 ease-ui motion-reduce:transition-none',
                open && 'rotate-180 duration-300',
              )}
            />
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
