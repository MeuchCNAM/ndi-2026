// What the wrap of the day's block shows from `md` (#131), read from the
// wrap's content (D-010), never typed in: the three mini slides (its first
// year, one of its figures, its last year) and the day in words.
import type { Wrap } from '@/content/types'

const SPAN = /(\d{4})\s*→\s*(\d{4})/

const DAY = new Intl.DateTimeFormat('fr-FR', {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
  timeZone: 'UTC',
})

/**
 * The years come from the wrap's own span (« Océans : 2006 → 2046 »), or else
 * its first dated slide and its last milestone. The figure is the shortest
 * of its figure slides: the mini card is 64px wide inside.
 */
export function glimpse(wrap: Pick<Wrap, 'title' | 'slides' | 'projects'>): string[] {
  const span = SPAN.exec(wrap.title)
  const years = wrap.slides.flatMap((s) => ('year' in s && s.year ? [s.year] : []))
  const dates = wrap.projects.flatMap((p) => p.milestones.map((m) => Number(m.date.slice(0, 4))))
  const first = span?.[1] ?? (years.length > 0 ? String(Math.min(...years)) : undefined)
  const last = span?.[2] ?? (dates.length > 0 ? String(Math.max(...dates)) : undefined)
  const figure = wrap.slides
    .flatMap((s) => (s.kind === 'figure' ? [s.value] : []))
    .reduce<string | undefined>(
      (short, v) => (!short || v.length < short.length ? v : short),
      undefined,
    )
  return [first, figure, last].filter((v): v is string => v !== undefined)
}

/** « jeudi 4 décembre » for `2026-12-04`: a local `YYYY-MM-DD`, read as is. */
export function dayLabel(day: string): string {
  return DAY.format(new Date(`${day}T00:00:00Z`))
}
