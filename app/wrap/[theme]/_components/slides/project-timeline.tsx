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
import { plural } from '@/lib/plural'
import { cn } from '@/lib/utils'

import { stepMotion } from '../motion/steps'
import type { SlideMotion } from '../motion/variants'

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
 * The next step, the rail's highlighted block: « Prochaine étape », its day,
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
        {/* « fin 2030 », not « d’ici fin 2030 »: the countdown already says « d’ici ». */}
        <p className="text-sm/tight font-bold">
          Prochaine étape
          <br />
          {dayLabel(milestone.date, true)}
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
  /** When the first step arrives (#41); the others follow down the rail. */
  at: number
  /** How they arrive (#50, motion/steps). */
  entrance: SlideMotion<'project'>['entrance']
}

/** Folds a run of items into one « + n étapes » (counting folds already there). */
function folded(items: Item[]): Item {
  return { kind: 'more', count: items.reduce((n, i) => n + (i.kind === 'more' ? i.count : 1), 0) }
}

/**
 * One screen (#46): around the next step, only the last passed step and the
 * first later one show; the others fold into « + n étapes ».
 */
function fold(items: Item[]): Item[] {
  const at = items.findIndex((item) => item.kind === 'step' && item.state === 'next')
  if (at === -1) return items
  const before = at < 2 ? items.slice(0, at) : [folded(items.slice(0, at - 1)), items[at - 1]]
  const after =
    items.length - at > 3 ? [items[at + 1], folded(items.slice(at + 2))] : items.slice(at + 1)
  return [...before, items[at], ...after]
}

/** « + n étapes », read « 2 étapes franchies » or « à venir ». */
function Fold({ count, done }: { count: number; done: boolean }) {
  return (
    <p className="pt-1 text-sm font-semibold">
      <span aria-hidden>
        +&nbsp;{count} étape{count > 1 ? 's' : ''}
      </span>
      <span className="sr-only">
        {count} {plural(count, 'étape', 'étapes')}{' '}
        {done ? plural(count, 'franchie', 'franchies') : 'à venir'}
      </span>
    </p>
  )
}

type RowProps = {
  item: Item
  today: string
  onHighlight: boolean
  done: boolean
  allPassed: boolean
}

/** One row's stop and text. `done`: before the next step, or every step passed. */
function Row({ item, today, onHighlight, done, allPassed }: RowProps) {
  if (item.kind === 'step' && item.state === 'next')
    return <NextStep milestone={item.milestone} today={today} onHighlight={onHighlight} />
  return (
    <>
      <Stop item={item} />
      {item.kind === 'more' ? (
        <Fold count={item.count} done={done} />
      ) : (
        <Step item={item} allPassed={allPassed} />
      )}
    </>
  )
}

export function ProjectTimeline({ milestones, onHighlight, at, entrance }: ProjectTimelineProps) {
  const today = useSyncExternalStore(noSubscription, todayIso, () => null)
  if (!today) return <div aria-hidden className="h-48" />

  const { items: all, next } = timeline(milestones, today)
  const items = fold(all)
  const nextAt = items.findIndex((item) => item.kind === 'step' && item.state === 'next')
  return (
    <ol aria-label="Les étapes du projet" className="flex flex-col">
      {items.map((item, i) => {
        const last = i === items.length - 1
        const done = nextAt === -1 || i < nextAt
        const { step, rail } = stepMotion(entrance, i, at)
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
            />
          </li>
        )
      })}
    </ol>
  )
}
