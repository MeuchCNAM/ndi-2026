// Série's week row (#131): the seven days of this week, Monday first (the
// French week), each visited, missed (gone without a visit) or still to come.
// Pure: the caller passes today, read in the browser only (Cache Components).

export type DayMark = 'visited' | 'missed' | 'future'

const pad = (n: number) => String(n).padStart(2, '0')

/** UTC arithmetic on calendar days, so daylight saving can't skip one. */
function shift(day: string, by: number): string {
  const [y, m, d] = day.split('-').map(Number)
  const date = new Date(Date.UTC(y, m - 1, d + by))
  return `${date.getUTCFullYear()}-${pad(date.getUTCMonth() + 1)}-${pad(date.getUTCDate())}`
}

export function weekMarks(visits: readonly string[], today: string): DayMark[] {
  const [y, m, d] = today.split('-').map(Number)
  const sinceMonday = (new Date(Date.UTC(y, m - 1, d)).getUTCDay() + 6) % 7
  const monday = shift(today, -sinceMonday)
  return Array.from({ length: 7 }, (_, i) => {
    const day = shift(monday, i)
    if (visits.includes(day)) return 'visited'
    return day > today ? 'future' : 'missed'
  })
}
