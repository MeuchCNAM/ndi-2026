// How one word of a title arrives, by the slide's title style (#50,
// `pickMotion`'s `title`): its class and its inline style (start, delay).
//
//   rise  up half a line with a small tilt (#41)
//   drop  falls half a line from above, tilted the other way, bounces
//   pop   grows from 60% of its size, tilted one way then the other
//         (from smaller, its overshoot closes the gaps between words)
//   side  slides in from alternate sides
//   wipe  revealed left to right, as if written on
import type { CSSProperties } from 'react'

import { delay } from './delay'
import { fly, side } from './fly'
import type { SlideMotion } from './variants'

type WordMotion = { className: string; style: CSSProperties }

export function wordMotion(title: SlideMotion['title'], i: number, at: number): WordMotion {
  switch (title) {
    case 'rise':
      return { className: 'motion-safe:animate-word', style: delay(at) }
    case 'drop':
      return { className: 'motion-safe:animate-fly', style: fly({ y: '-0.7em', r: '5deg' }, at) }
    case 'pop':
      return {
        className: 'motion-safe:animate-fly',
        style: fly({ s: 0.6, r: `${side(i) * 8}deg` }, at),
      }
    case 'side':
      return { className: 'motion-safe:animate-fly', style: fly({ x: `${side(i) * 0.6}em` }, at) }
    case 'wipe':
      return { className: 'motion-safe:animate-reveal', style: delay(at) }
  }
}
