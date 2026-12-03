/*
 * French plural of a counted word: the singular for 0 and 1 (French counts
 * 0 as singular), the plural from 2. Home's figures read « 1 jour d’affilée »,
 * « 3 projets suivis », « 2 nouvelles étapes ».
 *
 *   plural(1, 'jour', 'jours')  → 'jour'
 *   plural(3, 'jour', 'jours')  → 'jours'
 */
export function plural(count: number, one: string, many: string): string {
  return Math.abs(count) >= 2 ? many : one
}
