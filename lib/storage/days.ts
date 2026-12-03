/*
 * Calendar days as ISO `YYYY-MM-DD` strings, in the user's local calendar:
 * a streak is about the days the user lives, not UTC days.
 *
 *   toIsoDay(date)  the local calendar day of a Date
 *   todayIso()      today, local (the default "today" everywhere; tests pass their own)
 *   previousDay(day)  the day before, e.g. '2026-03-01' → '2026-02-28'
 */

const pad = (n: number) => String(n).padStart(2, '0')

export function toIsoDay(date: Date): string {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`
}

export function todayIso(): string {
  return toIsoDay(new Date())
}

/** Calendar arithmetic in UTC, so a daylight-saving change can't skip or repeat a day. */
export function previousDay(day: string): string {
  const [y, m, d] = day.split('-').map(Number)
  const date = new Date(Date.UTC(y, m - 1, d - 1))
  return `${date.getUTCFullYear()}-${pad(date.getUTCMonth() + 1)}-${pad(date.getUTCDate())}`
}
