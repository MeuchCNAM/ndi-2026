// A closed card's steps: its newest « Nouvelle étape » on a paper block
// (the one thing to see), then the next step with its countdown, as the
// rail's highlighted block says it (« fin 2030 », then « d’ici 4 ans »).
import type { Project } from '@/content/types'
import { countdown, dayLabel } from '@/lib/timeline'
import { plural } from '@/lib/plural'

type Milestone = Project['milestones'][number]

type CardSummaryProps = { fresh: readonly Milestone[]; next: Milestone | null; today: string }

export function CardSummary({ fresh, next, today }: CardSummaryProps) {
  const [newest] = fresh
  const others = fresh.length - 1
  return (
    <div className="flex flex-col gap-4">
      {newest ? (
        <div className="flex flex-col gap-1 rounded-card border-3 border-ink bg-paper px-4 py-3 text-ink">
          <p className="text-sm/tight font-bold">Nouvelle étape · {dayLabel(newest.date, true)}</p>
          <p className="text-lg/snug font-semibold text-balance">{newest.label}</p>
          {others > 0 ? (
            <p className="text-sm font-semibold">
              et {others} {plural(others, 'autre étape franchie', 'autres étapes franchies')}
            </p>
          ) : null}
        </div>
      ) : null}
      {next ? (
        <div className="flex flex-col gap-1">
          <p className="text-sm/tight font-bold">Prochaine étape · {dayLabel(next.date, true)}</p>
          <p className="font-heading text-3xl/none font-black tracking-tight">
            {countdown(next.date, today)}
          </p>
          <p className="text-base/snug font-semibold text-balance">{next.label}</p>
        </div>
      ) : (
        <p className="text-base font-bold">Toutes les étapes sont franchies</p>
      )}
    </div>
  )
}
