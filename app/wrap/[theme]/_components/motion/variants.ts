// Which way each slide arrives (#50): the colour wipe, the kind's entrance,
// the title style and the decorative circle's path, picked here and nowhere
// else. Pure and deterministic: the same wrap plays the same way every time
// (and in tests), from (theme, slide index, slide kind) alone.
//
// The rule: each pool is shuffled once per wrap, by a seed from the theme id
// (so two wraps don't share an order), then walked in turn by slide index.
// Walking a pool of n in turn means two neighbouring slides never get the
// same wipe, title or circle, two neighbouring slides of the same kind never
// get the same entrance, and over a wrap every variant comes up as often as
// another, give or take one (two for the wipes: the switch's turn is the sweep's).
//
//   pickMotion('oceans', 3, 'figure') → { wipe: 'bands', entrance: 'stamp', title: 'pop', decor: 'orbit' }
import type { Slide, ThemeId } from '@/content/types'

type Kind = Slide['kind']

/** The colour wipes between slides; « Et maintenant ? » keeps its own `sweep`. */
export const WIPES = ['iris', 'diagonal', 'bands', 'pill', 'split'] as const

/** How a title arrives, word by word. */
export const TITLES = ['rise', 'drop', 'pop', 'side', 'wipe'] as const

/** How a huge value arrives: a figure, a year marker's year (motion/huge-value). */
export const HUGE_ENTRANCES = ['roll', 'drop', 'stamp', 'assemble'] as const

/** Each kind's entrances. A text slide's entrance is its title style. */
export const ENTRANCES = {
  figure: HUGE_ENTRANCES,
  text: TITLES,
  switch: ['pass', 'flip', 'push'],
  remains: ['cascade', 'sides', 'stamp'],
  project: ['rail', 'cascade', 'side'],
  recap: ['pop', 'deal', 'drop'],
  photo: ['rise', 'zoom', 'side'],
  compare: ['cascade', 'sides', 'stamp'],
  year: HUGE_ENTRANCES,
} as const satisfies Record<Kind, readonly string[]>

/** How the decorative circle comes in. */
export const DECORS = ['drift', 'orbit', 'pop', 'slide'] as const

type Wipe = (typeof WIPES)[number] | 'sweep'
type Title = (typeof TITLES)[number]
type Entrance<K extends Kind> = (typeof ENTRANCES)[K][number]
type Decor = (typeof DECORS)[number]

export type SlideMotion<K extends Kind = Kind> = {
  /** Null on the first slide: its colour is simply there. */
  wipe: Wipe | null
  entrance: Entrance<K>
  title: Title
  decor: Decor
}

/** FNV-1a: a small, stable hash of a string. */
function hash(text: string): number {
  let h = 0x811c9dc5
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i)
    h = Math.imul(h, 0x01000193)
  }
  return h >>> 0
}

/** Mulberry32: a seeded generator, numbers in [0, 1). */
function random(seed: number): () => number {
  let state = seed
  return () => {
    state = (state + 0x6d2b79f5) >>> 0
    let t = Math.imul(state ^ (state >>> 15), 1 | state)
    t ^= t + Math.imul(t ^ (t >>> 7), 61 | t)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

/** `pool`, shuffled the same way every time for `seed` (Fisher–Yates). */
function shuffled<T>(pool: readonly T[], seed: string): T[] {
  const next = random(hash(seed))
  const out = [...pool]
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(next() * (i + 1))
    ;[out[i], out[j]] = [out[j], out[i]]
  }
  return out
}

/** The variant of `pool` for slide `index`: the wrap's own order, walked in turn. */
function inTurn<T>(pool: readonly T[], theme: ThemeId, name: string, index: number): T {
  const order = shuffled(pool, `${theme}:${name}`)
  return order[index % order.length]
}

export function pickMotion<K extends Kind>(theme: ThemeId, index: number, kind: K): SlideMotion<K> {
  const title = inTurn(TITLES, theme, 'title', index)
  const wipe =
    index === 0 ? null : kind === 'switch' ? 'sweep' : inTurn(WIPES, theme, 'wipe', index)
  const pool: readonly string[] = ENTRANCES[kind]
  // A text slide is its title: one pick, so the two never disagree.
  const entrance = (kind === 'text' ? title : inTurn(pool, theme, kind, index)) as Entrance<K>
  return { wipe, entrance, title, decor: inTurn(DECORS, theme, 'decor', index) }
}
