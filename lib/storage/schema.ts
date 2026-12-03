/*
 * The shape of everything the app keeps in localStorage (D-009), and the
 * validation that turns whatever is stored into a safe value.
 *
 *   StoreState    { themes, followed, visits, seenMilestones }: string arrays
 *   DEFAULT_STATE the empty state (first visit, server render, broken value)
 *   STORAGE_KEY   'ndi:v1': bump the version if the shape changes
 *   parseState(raw)  never throws: anything unexpected falls back to defaults
 *
 * Ids (themes, projects, milestones) are plain strings: this module doesn't
 * know the content (D-010), so an id the content no longer has is simply
 * never matched.
 */

export const STORAGE_KEY = 'ndi:v1'

export type StoreState = {
  /** Theme ids the user picked, in the order picked. */
  readonly themes: readonly string[]
  /** Project ids the user follows (Mon musée), in the order saved. */
  readonly followed: readonly string[]
  /** Days the app was opened, local calendar `YYYY-MM-DD`, sorted ascending. */
  readonly visits: readonly string[]
  /** Milestones already shown as "Nouvelle étape", as `milestoneKey()` values. */
  readonly seenMilestones: readonly string[]
}

export const DEFAULT_STATE: StoreState = Object.freeze({
  themes: Object.freeze([]),
  followed: Object.freeze([]),
  visits: Object.freeze([]),
  seenMilestones: Object.freeze([]),
})

const ISO_DAY = /^\d{4}-\d{2}-\d{2}$/

/** Keeps the unique, non-empty strings of a value that should be a string array. */
function stringList(value: unknown, accept: (s: string) => boolean = () => true): string[] {
  if (!Array.isArray(value)) return []
  const kept = value.filter((v): v is string => typeof v === 'string' && v !== '' && accept(v))
  return [...new Set(kept)]
}

/** Reads a stored value. `null` (nothing stored), bad JSON or a wrong shape give the defaults. */
export function parseState(raw: string | null): StoreState {
  if (raw === null) return DEFAULT_STATE
  let data: unknown
  try {
    data = JSON.parse(raw)
  } catch {
    return DEFAULT_STATE
  }
  if (typeof data !== 'object' || data === null || Array.isArray(data)) return DEFAULT_STATE
  const record = data as Record<string, unknown>
  return {
    themes: stringList(record.themes),
    followed: stringList(record.followed),
    visits: stringList(record.visits, (s) => ISO_DAY.test(s)).toSorted(),
    seenMilestones: stringList(record.seenMilestones),
  }
}

export function serializeState(state: StoreState): string {
  return JSON.stringify(state)
}
