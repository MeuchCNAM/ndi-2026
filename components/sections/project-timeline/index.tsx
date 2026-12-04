'use client'
// A project's steps on a vertical rail (#40, direction A; #46): the team's
// design for next steps, shared by the player's project slide and Mon musée
// (#11). Which step is which comes from lib/timeline; each row from rows.tsx.
//
// The player folds the rail to fit one screen and stages its entrance
// (`fold`, `motion`); Mon musée scrolls, shows it at rest, and marks its
// « Nouvelle étape » (`fresh`).
//
// "Today" is null on the server (Cache Components forbids reading the clock
// while prerendering), the real day in the browser. Until then a block of
// the same rough height holds the place.
import type { CSSProperties } from 'react'

import type { Project } from '@/content/types'
import { useToday } from '@/hooks/use-today'
import { timeline } from '@/lib/timeline'
import { cn } from '@/lib/utils'

import { fold as foldItems } from './fold'
import { Row } from './rows'

type Part = { className: string; style?: CSSProperties }

type ProjectTimelineProps = {
  milestones: readonly Project['milestones'][number][]
  /** On a `pop` block the next step turns to paper. */
  onHighlight?: boolean
  /** Fold to fit one screen (the player, #46). */
  fold?: boolean
  /** Row `i`'s entrance and its rail segment's (the player, #50). */
  motion?: (i: number) => { step: Part; rail: Part }
  /** Ids of passed steps shown as « Nouvelle étape ». */
  fresh?: ReadonlySet<string>
}

const AT_REST = { step: { className: '' }, rail: { className: '' } }

export function ProjectTimeline({
  milestones,
  onHighlight = false,
  fold = false,
  motion = () => AT_REST,
  fresh,
}: ProjectTimelineProps) {
  const today = useToday()
  if (!today) return <div aria-hidden className="h-48" />

  const { items: all, next } = timeline(milestones, today)
  const items = fold ? foldItems(all) : all
  const nextAt = items.findIndex((item) => item.kind === 'step' && item.state === 'next')
  return (
    <ol aria-label="Les étapes du projet" className="flex flex-col">
      {items.map((item, i) => {
        const last = i === items.length - 1
        const done = nextAt === -1 || i < nextAt
        const { step, rail } = motion(i)
        return (
          <li
            key={item.kind === 'step' ? item.milestone.id : `more-${i}`}
            className={cn('relative flex gap-3', step.className, last ? '' : 'pb-3 short:pb-2')}
            style={step.style}
          >
            {last ? null : (
              <span
                aria-hidden
                className={cn(
                  'absolute bottom-0 left-3.25',
                  // A fold's dot is small: its line starts at the dot.
                  item.kind === 'more' ? 'top-5' : 'top-8',
                  done ? 'w-1.5 bg-current' : 'border-l-6 border-dashed border-current',
                  rail.className,
                )}
                style={rail.style}
              />
            )}
            <Row
              item={item}
              today={today}
              onHighlight={onHighlight}
              done={done}
              allPassed={next === null && last}
              fresh={item.kind === 'step' && (fresh?.has(item.milestone.id) ?? false)}
            />
          </li>
        )
      })}
    </ol>
  )
}
