/*
 * The two figures of Mon musée at a glance (home's bento, #38): how many
 * projects the user follows, and how many « Nouvelle étape » wait among
 * them (D-010). Pure: the caller passes the content's projects and today.
 *
 *   museumCounts(state, projects, todayIso())  → { followed: 2, newSteps: 1 }
 *
 * A followed id the content no longer has is not counted: the figure must
 * match what Mon musée can show.
 */
import { newMilestones } from './storage/milestones'
import type { StoreState } from './storage/schema'

type ProjectMilestones = Parameters<typeof newMilestones>[1][number]

export function museumCounts(
  state: StoreState,
  projects: readonly ProjectMilestones[],
  today: string,
): { followed: number; newSteps: number } {
  const known = new Set(projects.map((p) => p.id))
  return {
    followed: state.followed.filter((id) => known.has(id)).length,
    newSteps: newMilestones(state, projects, today).length,
  }
}
