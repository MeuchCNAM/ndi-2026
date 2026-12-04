// Mon musée's timings (#99): how long a change eases, and when each step of
// an opened card's rail arrives. Classes and keyframes live in globals.css
// (`--animate-step-in`, `rail-in`, `arrive`, `rows-in`, `rows-out`).
import type { CSSProperties } from 'react'

/**
 * When a list item's motion is over (`rows-in` 300ms, `rows-out` 250ms, with
 * a margin): a closed item then leaves the DOM, an opened one drops its class.
 */
export const SETTLE_MS = 350

/** A card's steps panel closing (200ms) is over: the rail unmounts, to replay its entrance next time. */
export const CLOSE_MS = 250

/** Between two cards arriving on the page, and at most this many staggered. */
const ARRIVE_STEP = 50
const ARRIVE_MAX = 6

/** Card `i`'s arrival delay on page load. */
export function arriveDelay(i: number): CSSProperties {
  return { animationDelay: `${Math.min(i, ARRIVE_MAX) * ARRIVE_STEP}ms` }
}

/**
 * The rail's entrance when a card opens: the player's `rail` (each step pops
 * in beside the rail, then its segment draws down), spread over 200ms
 * whatever the number of steps, so the rail is in by about 450ms.
 */
export function stepIn(count: number) {
  const gap = Math.min(50, 200 / Math.max(count - 1, 1))
  return (i: number) => {
    const at = 40 + i * gap
    return {
      step: {
        className: 'motion-safe:animate-step-in',
        style: { '--fly-x': '-1rem', '--fly-s': 0.6, animationDelay: `${at}ms` } as CSSProperties,
      },
      rail: {
        className: 'origin-top motion-safe:animate-rail-in',
        style: { animationDelay: `${at + 80}ms` },
      },
    }
  }
}
