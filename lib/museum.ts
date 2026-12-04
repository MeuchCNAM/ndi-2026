/*
 * Mon musée's cards (#11): each followed project the content knows, in the
 * order followed, with its next step and its « Nouvelle étape » (D-010).
 * Pure: the caller passes the content's projects and today (read in the
 * browser only, Cache Components).
 *
 *   museumCards(state, projects, todayIso())
 *     → [{ project, next, fresh: [newest first] }]
 *
 * `fresh` is every passed milestone not seen yet, newest first: the card
 * highlights the first, and opening the card marks them all seen.
 */
import { newMilestones } from './storage/milestones'
import type { StoreState } from './storage/schema'
import { timeline } from './timeline'

type Milestone = { readonly id: string; readonly date: string }
type ProjectLike = { readonly id: string; readonly milestones: readonly Milestone[] }

type MuseumCard<P extends ProjectLike> = {
  project: P
  next: P['milestones'][number] | null
  fresh: P['milestones'][number][]
}

export function museumCards<P extends ProjectLike>(
  state: StoreState,
  projects: readonly P[],
  today: string,
): MuseumCard<P>[] {
  const byId = new Map(projects.map((p) => [p.id, p]))
  const fresh = newMilestones(state, projects, today)
  return state.followed.flatMap((id) => {
    const project = byId.get(id)
    if (!project) return []
    const ids = new Set(fresh.filter((m) => m.projectId === id).map((m) => m.id))
    return [
      {
        project,
        next: timeline(project.milestones, today).next,
        fresh: project.milestones
          .filter((m) => ids.has(m.id))
          .toSorted((a, b) => b.date.localeCompare(a.date)),
      },
    ]
  })
}
