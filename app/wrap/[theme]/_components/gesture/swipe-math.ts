// The numbers of the touch gestures (#83, D-019), pure so they can be tested:
// when a drag picks its direction, when a release commits, how fast a flick is.

/** Gestures starting this close to the left edge are iOS's back swipe, not ours. */
export const EDGE_PX = 20
/** A finger moves this far before a drag picks its direction (and stops being a tap). */
const SLOP_PX = 10
/** A release this fast (px/ms) commits, however short the drag (a flick)… */
const FLICK_SPEED = 0.5
/** …once it has gone at least this far. */
const FLICK_MIN_PX = 30
/** Past this share of the screen, a slow drag commits too. */
const COMMIT_SHARE = 0.25

export type Axis = 'x' | 'down' | 'up'

/** The direction a drag takes, once it has moved past the slop; null before. */
export function lockAxis(dx: number, dy: number): Axis | null {
  if (Math.hypot(dx, dy) < SLOP_PX) return null
  if (Math.abs(dx) > Math.abs(dy)) return 'x'
  return dy > 0 ? 'down' : 'up'
}

/** Whether a release `distance` px along the drag (positive: its way), at `speed` px/ms, commits. */
export function commits(distance: number, size: number, speed: number): boolean {
  if (distance <= 0) return false
  return distance > size * COMMIT_SHARE || (speed > FLICK_SPEED && distance > FLICK_MIN_PX)
}

/** Where there is nothing to go to, the slide gives a little and no more (a rubber band). */
export function rubberBand(d: number): number {
  return Math.sign(d) * Math.min(Math.abs(d) / 4, 40)
}

type Sample = { x: number; y: number; t: number }

/** The finger's recent positions, for its speed at release. */
export type Track = Sample[]

export function track(samples: Track, x: number, y: number, t: number) {
  samples.push({ x, y, t })
  // A flick is the last tenth of a second, not the whole drag.
  while (samples.length > 2 && t - samples[0].t > 100) samples.shift()
}

/** Speed along x and y in px/ms (positive: right, down). */
export function speedOf(samples: Track): { x: number; y: number } {
  const first = samples[0]
  const last = samples.at(-1)
  if (!first || !last || last.t === first.t) return { x: 0, y: 0 }
  const dt = last.t - first.t
  return { x: (last.x - first.x) / dt, y: (last.y - first.y) / dt }
}

export const prefersReducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

/**
 * Moves `el` from where the finger left it to `to` on the UI curve, then
 * calls `then`. Transform (and opacity) only (D-016); under reduced motion,
 * at once.
 */
export function settle(el: HTMLElement | null, to: Keyframe, then?: () => void) {
  if (!el || prefersReducedMotion()) return then?.()
  const from = { transform: el.style.transform || 'none', opacity: el.style.opacity || '1' }
  const animation = el.animate([from, { opacity: '1', ...to }], {
    duration: 200,
    easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)',
    fill: 'forwards',
  })
  void animation.finished.then(() => {
    // Back at rest leaves no transform behind (it would make a containing block).
    el.style.transform = to.transform === 'none' ? '' : String(to.transform ?? '')
    el.style.opacity = String(to.opacity ?? '')
    animation.cancel()
    then?.()
  })
}
