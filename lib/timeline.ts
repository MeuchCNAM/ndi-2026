/*
 * A project's milestones as a timeline, relative to today (pure: the caller
 * passes `today`, read in the browser only, per Cache Components). Used by
 * the player's project slide; Mon musée (#11) shows the same next step.
 *
 *   timeline(milestones, today)  { items, next }: steps passed / next / later,
 *                                with « + n étapes » gaps past 4 milestones
 *   countdown(date, today)       « aujourd’hui », « demain », « dans 39 jours »,
 *                                « dans 5 mois », « dans 4 ans »;
 *                                in years for a deadline: « d’ici 4 ans »
 *   dayLabel(date, passed)       « 19 juin 2023 », « d’ici fin 2030 », « fin 2025 »
 *   calendarPage(date)           the calendar tile: { band: 'janv. 2027', big: '11' },
 *                                { band: 'fin', big: '2030' } for a deadline
 *
 * A deadline-only date is stored as 31 December (content/types.ts): it never
 * shows as a day. A step dated today is the next one (« aujourd’hui »).
 */

type Dated = { readonly date: string }

export type TimelineItem<M> =
  | { kind: 'step'; state: 'passed' | 'next' | 'later'; milestone: M }
  | { kind: 'more'; count: number }

/** Past this many milestones, only 3 show around the next one. */
const MAX_SHOWN = 4

const isDeadline = (date: string) => date.endsWith('-12-31')
const year = (date: string) => date.slice(0, 4)
const utc = (date: string) => new Date(`${date.slice(0, 10)}T00:00:00Z`)

const DAY = new Intl.DateTimeFormat('fr-FR', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
})
const MONTH = new Intl.DateTimeFormat('fr-FR', {
  month: 'short',
  year: 'numeric',
  timeZone: 'UTC',
})

/** Whole calendar days from `today` to `date` (negative once passed). */
function daysUntil(date: string, today: string): number {
  return Math.round((utc(date).getTime() - utc(today).getTime()) / 86_400_000)
}

export function countdown(date: string, today: string): string {
  const days = daysUntil(date, today)
  if (days <= 0) return 'aujourd’hui'
  if (days === 1) return 'demain'
  if (isDeadline(date)) {
    // « d’ici fin 2030 » is the date (dayLabel, the tile): count years, not days.
    const years = Number(year(date)) - Number(year(today))
    if (years === 0) return 'd’ici la fin de l’année'
    return years === 1 ? 'd’ici un an' : `d’ici ${years} ans`
  }
  // Past two months a day count stops meaning anything: months, then years past three.
  if (days <= 60) return `dans ${days} jours`
  const months = Math.floor(days / 30.44)
  if (months < 36) return `dans ${months} mois`
  return `dans ${Math.floor(days / 365.25)} ans`
}

export function dayLabel(date: string, passed = false): string {
  if (isDeadline(date)) return passed ? `fin ${year(date)}` : `d’ici fin ${year(date)}`
  // French writes the first of the month « 1er » (Intl doesn't).
  return DAY.format(utc(date)).replace(/^1 /, '1er ')
}

export function calendarPage(date: string): { band: string; big: string } {
  if (isDeadline(date)) return { band: 'fin', big: year(date) }
  return { band: MONTH.format(utc(date)), big: String(utc(date).getUTCDate()) }
}

export function timeline<M extends Dated>(
  milestones: readonly M[],
  today: string,
): { items: TimelineItem<M>[]; next: M | null } {
  const sorted = milestones.toSorted((a, b) => a.date.localeCompare(b.date))
  const nextIndex = sorted.findIndex((m) => m.date >= today)
  const steps: TimelineItem<M>[] = sorted.map((milestone, i) => ({
    kind: 'step',
    milestone,
    state: nextIndex === -1 || i < nextIndex ? 'passed' : i === nextIndex ? 'next' : 'later',
  }))
  const next = nextIndex === -1 ? null : sorted[nextIndex]
  if (sorted.length <= MAX_SHOWN) return { items: steps, next }

  // The last passed step, the next and the one after (or the last three).
  const anchor = nextIndex === -1 ? sorted.length - 1 : nextIndex
  const end = Math.min(sorted.length - 1, Math.max(anchor + 1, 2))
  const start = end - 2
  const items: TimelineItem<M>[] = []
  if (start > 0) items.push({ kind: 'more', count: start })
  items.push(...steps.slice(start, end + 1))
  if (end < sorted.length - 1) items.push({ kind: 'more', count: sorted.length - 1 - end })
  return { items, next }
}
