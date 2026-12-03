'use client'
// A project's steps on a vertical rail (#40, direction A): passed steps are
// filled stops with a tick, the next one is the calendar tile (direction D)
// with « Prochaine étape » and a countdown, later ones are outlined and
// quieter. Which step is which comes from lib/timeline.
//
// "Today" comes from useSyncExternalStore: null on the server (Cache
// Components forbids reading the clock while prerendering), the real day in
// the browser. Until then a block of the same rough height holds the place.
import { useSyncExternalStore } from 'react'

import { Chip } from '@/components/ui/chip'
import { Tick } from '@/components/ui/tick'
import type { Project } from '@/content/types'
import { todayIso } from '@/lib/storage/days'
import { countdown, dayLabel, timeline, type TimelineItem } from '@/lib/timeline'
import { cn } from '@/lib/utils'

import { CalendarTile } from './calendar-tile'

type Milestone = Project['milestones'][number]
type Item = TimelineItem<Milestone>

const noSubscription = () => () => {}

function Stop({ item }: { item: Item }) {
  if (item.kind === 'more') {
    return (
      <span aria-hidden className="flex size-8 shrink-0 items-center justify-center">
        <span className="size-3 rounded-full bg-current" />
      </span>
    )
  }
  if (item.state === 'passed')
    return <Tick label="Étape franchie" className="size-8 bg-night text-cream" />
  return (
    <span className="size-8 shrink-0 rounded-full border-4 border-current">
      <span className="sr-only">À venir</span>
    </span>
  )
}

function NextStep({
  milestone,
  today,
  onHighlight,
}: {
  milestone: Milestone
  today: string
  onHighlight: boolean
}) {
  return (
    <>
      <CalendarTile date={milestone.date} onHighlight={onHighlight} />
      <div className="flex min-w-0 flex-col items-start gap-1.5 pt-1">
        <p className="text-sm font-bold">Prochaine étape</p>
        <p className="text-lg/snug font-bold text-balance">{milestone.label}</p>
        <p className="sr-only">{dayLabel(milestone.date)}</p>
        <Chip variant="solid" className="bg-night text-cream">
          {countdown(milestone.date, today)}
        </Chip>
      </div>
    </>
  )
}

function Step({ item, allPassed }: { item: Extract<Item, { kind: 'step' }>; allPassed: boolean }) {
  const passed = item.state === 'passed'
  return (
    <div className="flex min-w-0 flex-col gap-0.5 pt-1">
      <p className={cn('text-sm', passed ? 'font-bold' : 'font-semibold')}>
        {dayLabel(item.milestone.date, passed)}
      </p>
      <p className={cn('text-base/snug', passed ? 'font-semibold' : 'font-medium')}>
        {item.milestone.label}
      </p>
      {allPassed ? (
        <p className="pt-1 text-base font-bold">Toutes les étapes sont franchies</p>
      ) : null}
    </div>
  )
}

type ProjectTimelineProps = { milestones: readonly Milestone[]; onHighlight: boolean }

export function ProjectTimeline({ milestones, onHighlight }: ProjectTimelineProps) {
  const today = useSyncExternalStore(noSubscription, todayIso, () => null)
  if (!today) return <div aria-hidden className="h-64" />

  const { items, next } = timeline(milestones, today)
  return (
    <ol aria-label="Les étapes du projet" className="flex flex-col">
      {items.map((item, i) => {
        const last = i === items.length - 1
        const solid = item.kind === 'step' && item.state === 'passed'
        return (
          <li
            key={item.kind === 'step' ? item.milestone.id : `more-${i}`}
            className={cn('relative flex gap-3', last ? '' : 'pb-5')}
          >
            {last ? null : (
              <span
                aria-hidden
                className={cn(
                  'absolute top-8 bottom-0 left-3.25',
                  solid ? 'w-1.5 bg-current' : 'border-l-6 border-dashed border-current',
                )}
              />
            )}
            {item.kind === 'more' ? (
              <>
                <Stop item={item} />
                <p className="pt-1 text-sm font-semibold">
                  +&nbsp;{item.count} étape{item.count > 1 ? 's' : ''}
                </p>
              </>
            ) : item.state === 'next' ? (
              <NextStep milestone={item.milestone} today={today} onHighlight={onHighlight} />
            ) : (
              <>
                <Stop item={item} />
                <Step item={item} allPassed={next === null && last} />
              </>
            )}
          </li>
        )
      })}
    </ol>
  )
}
