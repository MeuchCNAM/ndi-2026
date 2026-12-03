// How a project's steps arrive down the rail (#50), by the project slide's
// entrance: `rail` each step pops beside the rail and the rail draws itself
// down to the next; `cascade` each rises in turn (#46); `side` each slides in
// from the right.
import type { CSSProperties } from 'react'

import { delay } from './delay'
import { fly } from './fly'
import type { SlideMotion } from './variants'

type Entrance = SlideMotion<'project'>['entrance']

/** Between two steps. */
const STEP_DELAY = 60

type Part = { className: string; style?: CSSProperties }

/** Step `i`'s motion and its rail segment's, the first step starting at `at`. */
export function stepMotion(entrance: Entrance, i: number, at: number): { step: Part; rail: Part } {
  const start = at + i * (entrance === 'rail' ? STEP_DELAY + 20 : STEP_DELAY)
  const step: Record<Entrance, Part> = {
    rail: { className: 'motion-safe:animate-fly', style: fly({ x: '-1rem', s: 0.6 }, start) },
    cascade: { className: 'motion-safe:animate-rise', style: delay(start) },
    side: { className: 'motion-safe:animate-fly', style: fly({ x: '3rem' }, start) },
  }
  // The rail draws down once its step is in.
  const rail: Part =
    entrance === 'rail'
      ? { className: 'origin-top motion-safe:animate-grow-y', style: delay(start + 120) }
      : { className: '' }
  return { step: step[entrance], rail }
}
