/*
 * The wrap of the day (home, #10): a pure function of the day, the themes the
 * user prefers and the catalogue, so the pick is the same all day, on every
 * render and in every tab, and needs nothing stored.
 *
 *   wrapOfTheDay('2026-12-03', state.themes, catalogue)
 *     → { theme, wrap } | undefined (only when no wrap is written at all)
 *
 * The pool is the preferred themes that have a wrap, or every written wrap
 * when none of them has one yet. Days are counted from the epoch and taken
 * modulo the pool: consecutive days rotate through it, so the pick changes
 * every day as soon as the pool holds two wraps.
 */

type Entry<W> = { readonly theme: { readonly id: string }; readonly wrap: W | null }

const DAY_MS = 24 * 60 * 60 * 1000

/** Days since 1970-01-01 for a `YYYY-MM-DD` day, in UTC so DST can't shift it. */
function dayNumber(day: string): number {
  const [y, m, d] = day.split('-').map(Number)
  return Math.floor(Date.UTC(y, m - 1, d) / DAY_MS)
}

export function wrapOfTheDay<E extends Entry<unknown>>(
  day: string,
  preferred: readonly string[],
  catalogue: readonly E[],
): (E & { wrap: NonNullable<E['wrap']> }) | undefined {
  const written = catalogue.filter(
    (entry): entry is E & { wrap: NonNullable<E['wrap']> } => entry.wrap !== null,
  )
  const favourites = written.filter((entry) => preferred.includes(entry.theme.id))
  const pool = favourites.length > 0 ? favourites : written
  if (pool.length === 0) return undefined
  const n = dayNumber(day)
  // An unreadable day must still give a wrap, never NaN as an index.
  const index = Number.isFinite(n) ? ((n % pool.length) + pool.length) % pool.length : 0
  return pool[index]
}
