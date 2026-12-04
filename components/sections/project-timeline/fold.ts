// The player's fold (#46): a slide fits one screen, so around the next step
// only the last passed step and the first later one show; the others fold
// into « + n étapes ». Mon musée scrolls, so it doesn't fold further.
import type { TimelineItem } from '@/lib/timeline'

/** Folds a run of items into one « + n étapes » (counting folds already there). */
function folded<M>(items: TimelineItem<M>[]): TimelineItem<M> {
  return { kind: 'more', count: items.reduce((n, i) => n + (i.kind === 'more' ? i.count : 1), 0) }
}

export function fold<M>(items: TimelineItem<M>[]): TimelineItem<M>[] {
  const at = items.findIndex((item) => item.kind === 'step' && item.state === 'next')
  if (at === -1) return items
  const before = at < 2 ? items.slice(0, at) : [folded(items.slice(0, at - 1)), items[at - 1]]
  const after =
    items.length - at > 3 ? [items[at + 1], folded(items.slice(at + 2))] : items.slice(at + 1)
  return [...before, items[at], ...after]
}
