'use client'
// Mon musée's two figures beside its title, from `md` (#133): how many
// projects the user follows (on raised) and how many « Nouvelle étape » wait
// (on ink, shown only when there are some). On a phone the list's own line
// says it. Nothing until the store is ready and today is known (D-009).
import { useStore } from '@/hooks/use-store'
import { useToday } from '@/hooks/use-today'
import { museumCounts } from '@/lib/museum-counts'
import { plural } from '@/lib/plural'

import { projects } from '../_components/projects'

export function Stats() {
  const { state, ready } = useStore()
  const today = useToday()
  if (!ready || !today) return null
  const { followed, newSteps } = museumCounts(state, projects, today)
  if (followed === 0) return null

  return (
    <dl className="hidden shrink-0 gap-3 md:flex">
      <div className="flex flex-row-reverse items-baseline gap-2 rounded-2xl bg-raised px-5 py-3">
        <dt className="text-base font-semibold">
          {plural(followed, 'projet suivi', 'projets suivis')}
        </dt>
        <dd className="font-heading text-3xl/none font-black">{followed}</dd>
      </div>
      {newSteps > 0 ? (
        <div className="flex flex-row-reverse items-baseline gap-2 rounded-2xl bg-ink px-5 py-3 text-on-ink">
          <dt className="text-base font-semibold">
            {plural(newSteps, 'nouvelle étape', 'nouvelles étapes')}
          </dt>
          <dd className="font-heading text-3xl/none font-black">{newSteps}</dd>
        </div>
      ) : null}
    </dl>
  )
}
