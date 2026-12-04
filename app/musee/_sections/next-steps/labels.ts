/*
 * A timeline label's wordings (#133), longest first, all from content/
 * (D-010): the project's short name (its name up to « : », « , » or « ( »)
 * and its next step's date, then fewer words, then the short name alone.
 * place.ts takes the first one that fits.
 *
 *   labelVariants('ITER, le réacteur de fusion', '2034-12-31')
 *     → ['ITER · 2034', 'ITER']
 *
 * A deadline (stored as 31 December, content/types.ts) shows as its year;
 * a day shows as its month: « janv. 2027 ».
 */

const MONTH = new Intl.DateTimeFormat('fr-FR', {
  month: 'short',
  year: 'numeric',
  timeZone: 'UTC',
})

export function shortDate(date: string): string {
  if (date.endsWith('-12-31')) return date.slice(0, 4)
  return MONTH.format(new Date(`${date.slice(0, 10)}T00:00:00Z`))
}

export function shortName(name: string): string {
  // \s: content puts a no-break space before « : » (D-005).
  return name.split(/\s:\s|,\s|\s\(/)[0].trim()
}

/** The first `n` words, with « … » when some were cut. */
function words(text: string, n: number): string {
  const all = text.split(' ')
  return all.length <= n ? text : `${all.slice(0, n).join(' ')}…`
}

/** Each label once, longest first. */
export function labelVariants(name: string, date: string): string[] {
  const short = shortName(name)
  // « 30 % de l’océan protégé d’ici 2030 » already says its year.
  const when = short.includes(shortDate(date)) ? '' : ` · ${shortDate(date)}`
  const all = [`${short}${when}`, `${words(short, 3)}${when}`, words(short, 3), words(short, 2)]
  return [...new Set(all)]
}
