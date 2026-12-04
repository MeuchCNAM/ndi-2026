'use client'
// Mon musée's filters (#133): every project, those with a « Nouvelle étape »
// (« Du nouveau »: the figure beside the title counts steps, this counts
// projects), or one theme. Client state, local to the list.
//
// « Nouvelles étapes » keeps the projects it showed when chosen: opening a
// card marks its steps seen (D-009), and the card must not vanish from
// under the pointer. A theme whose last project was just unfollowed keeps
// its pill (« · 0 ») while « Annuler » can bring it back (`pending`); then
// its filter falls back to every project.
import { useState } from 'react'

import { themes } from '@/content'
import type { Project, ThemeId } from '@/content/types'

type Filter =
  | { kind: 'all' }
  | { kind: 'fresh'; ids: ReadonlySet<string> }
  | { kind: 'theme'; theme: ThemeId }

type Card = { project: Project; fresh: readonly unknown[] }

export type FilterOption = {
  key: string
  label: string
  count: number
  pressed: boolean
  theme?: ThemeId
  choose: () => void
}

const ALL: Filter = { kind: 'all' }

export function useFilter(cards: readonly Card[], pending?: ThemeId) {
  const [chosen, setChosen] = useState<Filter>(ALL)
  const followedThemes = themes.filter(
    (t) => t.id === pending || cards.some((c) => c.project.theme === t.id),
  )
  const filter =
    chosen.kind === 'theme' && !followedThemes.some((t) => t.id === chosen.theme) ? ALL : chosen

  const withFresh = cards.filter((c) => c.fresh.length > 0)
  const options: FilterOption[] = [
    {
      key: 'all',
      label: 'Tous',
      count: cards.length,
      pressed: filter.kind === 'all',
      choose: () => setChosen(ALL),
    },
  ]
  if (withFresh.length > 0 || filter.kind === 'fresh') {
    options.push({
      key: 'fresh',
      label: 'Du nouveau',
      count: withFresh.length,
      pressed: filter.kind === 'fresh',
      choose: () => setChosen({ kind: 'fresh', ids: new Set(withFresh.map((c) => c.project.id)) }),
    })
  }
  for (const t of followedThemes) {
    options.push({
      key: t.id,
      label: t.name,
      count: cards.filter((c) => c.project.theme === t.id).length,
      pressed: filter.kind === 'theme' && filter.theme === t.id,
      theme: t.id,
      choose: () => setChosen({ kind: 'theme', theme: t.id }),
    })
  }

  /** Whether a project's card shows under the current filter. */
  const shows = (project: Project) =>
    filter.kind === 'all' ||
    (filter.kind === 'fresh' && filter.ids.has(project.id)) ||
    (filter.kind === 'theme' && filter.theme === project.theme)

  return { options, shows }
}
