// The moved state a `fly` entrance starts from (#50, `--animate-fly` in
// globals.css): CSS variables, set inline because they come from an index
// (a word's, an item's), with the delay. Unset ones stay at rest.
import type { CSSProperties } from 'react'

import { delay } from './delay'

type From = { x?: string; y?: string; r?: string; s?: number }

export function fly(from: From, at: number): CSSProperties {
  return {
    '--fly-x': from.x,
    '--fly-y': from.y,
    '--fly-r': from.r,
    '--fly-s': from.s,
    ...delay(at),
  } as CSSProperties
}

/** -1, 1, -1…: alternate sides by index. */
export function side(i: number): -1 | 1 {
  return i % 2 === 0 ? -1 : 1
}
