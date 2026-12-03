// What the player does with a slide's entrance (#41, D-016), in the browser.
//
// finishEntrance(root): completes every entrance running in `root` at once.
// Every entrance is a CSS animation whose end is the element's resting
// style, so `finish()` lands each one on the final picture. Transitions
// (hover, press, the progress bar) are not entrances and are left alone.
// It says whether the slide was still visibly arriving: in the last 300ms
// only a dot settles or a source finishes rising, the slide looks done, and
// a tap there should complete it and turn the page in one go.
//
// buzz(): a short vibration on a slide change, where the phone has one, and
// never under reduced motion.

/** Under this much left, an entrance counts as done for a tap. */
const LOOKS_DONE_MS = 300

type FinishOptions = { keep?: (target: Element) => boolean }

/** The colour wipe (motion/backdrop) finishes with the rest but never makes a tap wait. */
export const isWipe = (target: Element | null) => target?.hasAttribute('data-wipe') ?? false

/** Finishes the entrance in `root`; true when more than a moment of it was left. */
export function finishEntrance(root: Element | null, { keep }: FinishOptions = {}): boolean {
  if (!root || typeof root.getAnimations !== 'function') return false
  let left = 0
  for (const animation of root.getAnimations({ subtree: true })) {
    if (animation.playState !== 'running' || animation instanceof CSSTransition) continue
    const target = animation.effect instanceof KeyframeEffect ? animation.effect.target : null
    if (keep && target && keep(target)) continue
    if (!isWipe(target)) {
      const timing = animation.effect?.getComputedTiming()
      left = Math.max(left, Number(timing?.endTime ?? 0) - Number(animation.currentTime ?? 0))
    }
    animation.finish()
  }
  return left > LOOKS_DONE_MS
}

export function buzz() {
  if (typeof navigator.vibrate !== 'function') return
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  navigator.vibrate(8)
}
