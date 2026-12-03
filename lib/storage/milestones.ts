/*
 * "Nouvelle étape" (D-010): a milestone of a followed project whose date has
 * passed and that the user hasn't seen yet. Pure: the caller passes the
 * projects' milestones (from content/), so this module stays content-free.
 *
 *   newMilestones(state, projects, today)  the new steps, oldest first
 *   milestoneKey(m)  how a milestone is stored in seenMilestones
 *
 * Pass every project or only the followed ones: unfollowed projects are
 * filtered out either way.
 */

import type { StoreState } from './schema'

type ProjectMilestones = {
  readonly id: string
  readonly milestones: readonly { readonly id: string; readonly date: string }[]
}

export type NewMilestone = {
  readonly projectId: string
  readonly id: string
  /** ISO date (`YYYY-MM-DD`, or a full ISO timestamp: only the day counts). */
  readonly date: string
}

/** Project id + milestone id, so milestone ids need only be unique within a project. */
export function milestoneKey(m: Pick<NewMilestone, 'projectId' | 'id'>): string {
  return `${m.projectId}/${m.id}`
}

export function newMilestones(
  state: StoreState,
  projects: readonly ProjectMilestones[],
  today: string,
): NewMilestone[] {
  const seen = new Set(state.seenMilestones)
  return projects
    .filter((p) => state.followed.includes(p.id))
    .flatMap((p) => p.milestones.map((m) => ({ projectId: p.id, id: m.id, date: m.date })))
    .filter((m) => m.date.slice(0, 10) <= today && !seen.has(milestoneKey(m)))
    .toSorted((a, b) => a.date.localeCompare(b.date))
}
