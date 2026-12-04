// One row of the rail (#40, direction A): its stop on the rail and its text.
// Passed steps are filled stops with a tick, the next one is the highlighted
// block (« Prochaine étape », the countdown big), later ones are outlined
// and quieter, folds read « + n étapes ». A passed step the user hasn't
// seen yet (Mon musée, #11) carries « Nouvelle étape ».
import { Tick } from '@/components/ui/tick'
import type { Project } from '@/content/types'
import { plural } from '@/lib/plural'
import { countdown, dayLabel, type TimelineItem } from '@/lib/timeline'
import { cn } from '@/lib/utils'

type Milestone = Project['milestones'][number]
type Item = TimelineItem<Milestone>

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
 * block that is itself pop it turns to paper, or it would vanish.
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
          '@container flex min-w-0 flex-1 flex-col gap-1 rounded-card border-3 border-ink px-[min(1rem,4vw)] py-3 text-ink short:py-2',
          onHighlight ? 'bg-paper' : 'bg-pop',
        )}
      >
        {/* « fin 2030 », not « d’ici fin 2030 »: the countdown already says « d’ici ». */}
        <p className="text-sm/tight font-bold">
          Prochaine étape
          <br />
          {dayLabel(milestone.date, true)}
        </p>
        <p className="font-heading text-[min(1.875rem,10vw)]/none font-black tracking-tight short:text-[min(1.5rem,10vw)]/none">
          {countdown(milestone.date, today)}
        </p>
        <p className="text-base/snug font-semibold text-balance wrap-break-word @max-3xs:hyphens-auto">
          {milestone.label}
        </p>
      </div>
    </>
  )
}

type StepProps = { item: Extract<Item, { kind: 'step' }>; allPassed: boolean; fresh: boolean }

function Step({ item, allPassed, fresh }: StepProps) {
  const passed = item.state === 'passed'
  return (
    <div className="flex min-w-0 flex-col items-start pt-1 wrap-anywhere">
      {fresh ? (
        <p className="mb-1 rounded-full bg-ink px-2.5 py-0.5 text-sm font-bold text-on-ink">
          Nouvelle étape
        </p>
      ) : null}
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
  /** Before the next step, or every step passed. */
  done: boolean
  allPassed: boolean
  fresh: boolean
}

export function Row({ item, today, onHighlight, done, allPassed, fresh }: RowProps) {
  if (item.kind === 'step' && item.state === 'next')
    return <NextStep milestone={item.milestone} today={today} onHighlight={onHighlight} />
  return (
    <>
      <Stop item={item} />
      {item.kind === 'more' ? (
        <Fold count={item.count} done={done} />
      ) : (
        <Step item={item} allPassed={allPassed} fresh={fresh} />
      )}
    </>
  )
}
