/*
 * useStore: the app's saved state (D-009) and the actions that change it.
 * Every component using it re-renders together on a change, in this tab or
 * another. Client Components only.
 *
 *   const { state, streak, toggleTheme, ... } = useStore()
 *
 *   state.themes          chosen theme ids          setThemes(ids), toggleTheme(id)
 *   state.followed        followed project ids      toggleFollow(project),
 *                                                   followAt(projectId, index) (undo)
 *   state.visits          days opened (YYYY-MM-DD)  recordVisit()  (call once on home)
 *   state.seenMilestones  "Nouvelle étape" seen     markMilestonesSeen(milestones)
 *   streak                consecutive days up to today (or yesterday)
 *   ready                 false on the server and the hydration render,
 *                         true once the stored state is read
 *
 * New milestones depend on the content, so compute them with the pure
 * function: `newMilestones(state, projects, todayIso())` from
 * '@/lib/storage/milestones', then pass the result to markMilestonesSeen.
 *
 * The server render and the first client render see the defaults (empty
 * lists, streak 0, ready false); React then re-renders with the stored
 * state. Wait for `ready` before acting on an empty state (e.g. sending a
 * first-time visitor to onboarding), or a returning user gets sent there too.
 * Actions are stable module functions: safe in effect dependency lists.
 */

import { useSyncExternalStore } from 'react'

import * as transitions from '@/lib/storage/actions'
import { todayIso } from '@/lib/storage/days'
import type { NewMilestone } from '@/lib/storage/milestones'
import { store } from '@/lib/storage/store'

const actions = {
  setThemes: (ids: readonly string[]) => store.update((s) => transitions.setThemes(s, ids)),
  toggleTheme: (id: string) => store.update((s) => transitions.toggleTheme(s, id)),
  toggleFollow: (project: Parameters<typeof transitions.toggleFollow>[1]) =>
    store.update((s) => transitions.toggleFollow(s, project, todayIso())),
  followAt: (projectId: string, index: number) =>
    store.update((s) => transitions.followAt(s, projectId, index)),
  // No parameter, so `onClick={recordVisit}` can't pass an event as the day.
  recordVisit: () => store.update((s) => transitions.recordVisit(s, todayIso())),
  markMilestonesSeen: (milestones: readonly Pick<NewMilestone, 'projectId' | 'id'>[]) =>
    store.update((s) => transitions.markMilestonesSeen(s, milestones)),
}

const noSubscription = () => () => {}

export function useStore() {
  const state = useSyncExternalStore(store.subscribe, store.getSnapshot, store.getServerSnapshot)
  const ready = useSyncExternalStore(
    noSubscription,
    () => true,
    () => false,
  )
  // Today is only read in the browser: with Cache Components, `new Date()`
  // during the prerender is an error (blocking-prerender-current-time-client).
  const streak = ready ? transitions.currentStreak(state.visits, todayIso()) : 0
  return { state, ready, streak, ...actions }
}
