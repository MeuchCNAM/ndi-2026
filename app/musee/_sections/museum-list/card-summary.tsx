// A closed card's steps: its newest « Nouvelle étape » on a paper block
// (the one thing to see; the card's pill already counts the others), then the next step with its countdown, as the
// rail's highlighted block says it (« fin 2030 », then « d’ici 4 ans »).
// A size smaller in the grid's narrower cards, from md (#133).
import type { Project } from '@/content/types'
import { countdown, dayLabel } from '@/lib/timeline'

type Milestone = Project['milestones'][number]

type CardSummaryProps = { fresh: readonly Milestone[]; next: Milestone | null; today: string }

export function CardSummary({ fresh, next, today }: CardSummaryProps) {
  const [newest] = fresh
  return (
    <div className="flex flex-col gap-4 md:gap-3">
      {newest ? (
        <div className="flex flex-col gap-1 rounded-card border-3 border-ink bg-paper px-4 py-3 text-ink md:rounded-2xl md:border-2 md:px-3 md:py-2.5">
          <p className="text-sm/tight font-bold">
            Nouvelle étape ·{' '}
            <span className="whitespace-nowrap">{dayLabel(newest.date, true)}</span>
          </p>
          <p className="text-lg/snug font-semibold text-balance md:text-base/snug">
            {newest.label}
          </p>
        </div>
      ) : null}
      {next ? (
        <div className="flex flex-col gap-1">
          <p className="text-sm/tight font-bold">
            Prochaine étape · <span className="whitespace-nowrap">{dayLabel(next.date, true)}</span>
          </p>
          <p className="font-heading text-3xl/none font-black tracking-tight md:text-2xl/none">
            {countdown(next.date, today)}
          </p>
          <p className="text-base/snug font-semibold text-balance md:text-sm/snug">{next.label}</p>
        </div>
      ) : (
        <p className="text-base font-bold">Toutes les étapes sont franchies</p>
      )}
    </div>
  )
}
