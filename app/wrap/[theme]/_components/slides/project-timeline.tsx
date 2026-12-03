'use client'
// A project's steps on a vertical rail (#40, direction A; #46): passed steps
// are filled stops with a tick, the next one is the rail's highlighted block
// (« Prochaine étape », the countdown big), later ones are outlined and
// quieter. Which step is which comes from lib/timeline.
//
// "Today" comes from useSyncExternalStore: null on the server (Cache
// Components forbids reading the clock while prerendering), the real day in
// the browser. Until then a block of the same rough height holds the place.
import { useSyncExternalStore } from 'react'

import { Tick } from '@/components/ui/tick'
import type { Project } from '@/content/types'
import { todayIso } from '@/lib/storage/days'
import { countdown, dayLabel, timeline, type TimelineItem } from '@/lib/timeline'
import { cn } from '@/lib/utils'

import { delay } from '../motion/delay'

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
    return <Tick label="Étape franchie" className="size-8 bg-ink text-on-ink" />
  return (
    <span className="size-8 shrink-0 rounded-full border-4 border-current">
      <span className="sr-only">À venir</span>
    </span>
  )
}

/**
 * The next step, the rail's highlighted block: « Prochaine étape · <day> »,
 * the countdown big in Fraunces, then the step. Pop with an ink border; on a
 * slide that is itself pop it turns to paper, or it would vanish.
 */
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
      <span aria-hidden className="size-8 shrink-0 rounded-full border-4 border-ink bg-on-ink" />
      <div
        className={cn(
          'flex min-w-0 flex-1 flex-col gap-1 rounded-card border-3 border-ink px-4 py-3 text-ink short:py-2',
          onHighlight ? 'bg-paper' : 'bg-pop',
        )}
      >
        <p className="text-sm font-bold">
          Prochaine étape · <span className="whitespace-nowrap">{dayLabel(milestone.date)}</span>
        </p>
        <p className="font-heading text-3xl/none font-black tracking-tight short:text-2xl/none">
          {countdown(milestone.date, today)}
        </p>
        <p className="text-base/snug font-semibold text-balance">{milestone.label}</p>
      </div>
    </>
  )
}

function Step({ item, allPassed }: { item: Extract<Item, { kind: 'step' }>; allPassed: boolean }) {
  const passed = item.state === 'passed'
  return (
    <div className="flex min-w-0 flex-col pt-1">
      <p className="text-sm font-bold">{dayLabel(item.milestone.date, passed)}</p>
      <p className={cn(passed ? 'text-base/snug font-semibold' : 'text-sm/snug font-medium')}>
        {item.milestone.label}
      </p>
      {allPassed ? (
        <p className="pt-1 text-base font-bold">Toutes les étapes sont franchies</p>
      ) : null}
    </div>
  )
}

type ProjectTimelineProps = {
  milestones: readonly Milestone[]
  onHighlight: boolean
  /** When the first step rises (#41); the others follow down the rail. */
  at: number
}

/** Between two steps rising. */
const STEP_DELAY = 90

/**
 * One screen (#46): before the next step, only the last passed one shows;
 * the older ones fold into « + n étapes ».
 */
function fold(items: Item[]): Item[] {
  const nextAt = items.findIndex((item) => item.kind === 'step' && item.state === 'next')
  if (nextAt < 2) return items
  const folded = items
    .slice(0, nextAt - 1)
    .reduce((n, item) => n + (item.kind === 'more' ? item.count : 1), 0)
  return [{ kind: 'more', count: folded }, ...items.slice(nextAt - 1)]
}

export function ProjectTimeline({ milestones, onHighlight, at }: ProjectTimelineProps) {
  const today = useSyncExternalStore(noSubscription, todayIso, () => null)
  if (!today) return <div aria-hidden className="h-48" />

  const { items: all, next } = timeline(milestones, today)
  const items = fold(all)
  return (
    <ol aria-label="Les étapes du projet" className="flex flex-col">
      {items.map((item, i) => {
        const last = i === items.length - 1
        const solid = item.kind === 'step' && item.state === 'passed'
        return (
          <li
            key={item.kind === 'step' ? item.milestone.id : `more-${i}`}
            className={cn(
              'relative flex gap-3 motion-safe:animate-rise',
              last ? '' : 'pb-3 short:pb-2',
            )}
            style={delay(at + i * STEP_DELAY)}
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
