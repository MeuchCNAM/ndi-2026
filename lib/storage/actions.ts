/*
 * Pure state transitions: each takes a StoreState and returns the next one
 * (the same object when nothing changes, so the store skips the write).
 * The hook (hooks/use-store.ts) wraps them; tests call them directly.
 *
 *   setThemes(state, ids)        replace the chosen themes (onboarding)
 *   toggleTheme(state, id)       add or remove one theme
 *   toggleFollow(state, id)      follow or unfollow a project (Mon musée)
 *   followAt(state, id, index)   follow again at a place in the list (undo)
 *   recordVisit(state, today)    add today to the visit days (streak)
 *   markMilestonesSeen(state, milestones)  "Nouvelle étape" acknowledged
 *   currentStreak(visits, today) consecutive days ending today, or yesterday
 *                                if today isn't recorded yet; 0 otherwise
 */

import { previousDay } from './days'
import { milestoneKey, type NewMilestone } from './milestones'
import type { StoreState } from './schema'

function toggle(list: readonly string[], id: string): string[] {
  return list.includes(id) ? list.filter((x) => x !== id) : [...list, id]
}

export function setThemes(state: StoreState, ids: readonly string[]): StoreState {
  return { ...state, themes: [...new Set(ids)] }
}

export function toggleTheme(state: StoreState, id: string): StoreState {
  return { ...state, themes: toggle(state.themes, id) }
}

export function toggleFollow(state: StoreState, projectId: string): StoreState {
  return { ...state, followed: toggle(state.followed, projectId) }
}

/** Undo of an unfollow (Mon musée): the project goes back where it was. */
export function followAt(state: StoreState, projectId: string, index: number): StoreState {
  if (state.followed.includes(projectId)) return state
  const followed = [...state.followed]
  followed.splice(Math.max(0, index), 0, projectId)
  return { ...state, followed }
}

export function recordVisit(state: StoreState, today: string): StoreState {
  if (state.visits.includes(today)) return state
  return { ...state, visits: [...state.visits, today].toSorted() }
}

export function markMilestonesSeen(
  state: StoreState,
  milestones: readonly Pick<NewMilestone, 'projectId' | 'id'>[],
): StoreState {
  const keys = milestones.map(milestoneKey).filter((k) => !state.seenMilestones.includes(k))
  if (keys.length === 0) return state
  return { ...state, seenMilestones: [...state.seenMilestones, ...new Set(keys)] }
}

export function currentStreak(visits: readonly string[], today: string): number {
  const days = new Set(visits)
  let day = days.has(today) ? today : previousDay(today)
  let streak = 0
  while (days.has(day)) {
    streak += 1
    day = previousDay(day)
  }
  return streak
}
