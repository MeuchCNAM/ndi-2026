/*
 * « Wrap suivant » (#8, #41): after a wrap, the next one to play. A pure
 * function of the wrap just played, the themes the user prefers and the
 * written wraps in catalogue order:
 *
 *   nextWrap('oceans', ['sante', 'oceans', 'nature'], written)
 *     → the next preferred theme after Océans that has a wrap (Nature), and
 *       once the preferred ones are done, the others in catalogue order;
 *       undefined when none is left (the player then goes home).
 *
 * The order is preferred themes first, then the rest, both in catalogue
 * order, so playing « Wrap suivant » again and again visits every wrap once.
 */

type Entry = { readonly id: string }

export function nextWrap<E extends Entry>(
  current: string,
  preferred: readonly string[],
  written: readonly E[],
): E | undefined {
  const isPreferred = (entry: E) => preferred.includes(entry.id)
  const order = [...written.filter(isPreferred), ...written.filter((e) => !isPreferred(e))]
  const at = order.findIndex((entry) => entry.id === current)
  // A wrap outside the list (not written?) starts the list from the top.
  return at === -1 ? order[0] : order[at + 1]
}
