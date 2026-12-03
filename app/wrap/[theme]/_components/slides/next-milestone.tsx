'use client'
// A project's next dated step, or its last one once all have passed.
// "Today" comes from useSyncExternalStore: null on the server (Cache
// Components forbids reading the clock while prerendering), the real day in
// the browser. Project slides are never the first slide, so in practice
// this always renders in the browser.
import { useSyncExternalStore } from 'react'

import type { Project } from '@/content/types'
import { todayIso } from '@/lib/storage/days'

type Milestone = Project['milestones'][number]

const noSubscription = () => () => {}

const dayFormat = new Intl.DateTimeFormat('fr-FR', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
})

/** A 31 December stands for « d’ici <year> » (content/types.ts): never show it as a day. */
function formatDay(iso: string): string {
  if (iso.endsWith('-12-31')) return `d’ici fin ${iso.slice(0, 4)}`
  return dayFormat.format(new Date(`${iso}T00:00:00Z`))
}

export function NextMilestone({ milestones }: { milestones: readonly Milestone[] }) {
  const today = useSyncExternalStore(noSubscription, todayIso, () => null)
  if (!today || milestones.length === 0) return null

  const sorted = [...milestones].sort((a, b) => a.date.localeCompare(b.date))
  const next = sorted.find((m) => m.date > today)
  const shown = next ?? sorted[sorted.length - 1]

  return (
    <div className="flex flex-col gap-1 rounded-3xl bg-night px-5 py-4 text-cream">
      <p className="text-sm font-semibold text-lime">
        {next ? 'Prochaine étape' : 'Dernière étape'}
      </p>
      <p className="text-lg/snug font-semibold">{shown.label}</p>
      <p className="text-sm text-muted-foreground">{formatDay(shown.date)}</p>
    </div>
  )
}
