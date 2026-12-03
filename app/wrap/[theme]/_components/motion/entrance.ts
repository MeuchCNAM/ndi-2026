// What the player does with a slide's entrance (#41), in the browser.
//
// finishEntrance(root): a tap while a slide is still arriving completes it at
// once instead of turning the page. Every entrance is a CSS animation (or a
// Web Animation) whose end is the element's resting style, so `finish()`
// lands each one on the final picture. Transitions (hover, press, the
// progress bar) are not entrances and are left alone.
//
// buzz(): a short vibration on a slide change, where the phone has one, and
// never under reduced motion.

/** Finishes the entrance running in `root`; false when nothing was running. */
export function finishEntrance(root: Element | null): boolean {
  if (!root || typeof root.getAnimations !== 'function') return false
  const running = root
    .getAnimations({ subtree: true })
    .filter((a) => a.playState === 'running' && !(a instanceof CSSTransition))
  for (const animation of running) animation.finish()
  return running.length > 0
}

export function buzz() {
  if (typeof navigator.vibrate !== 'function') return
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  navigator.vibrate(8)
}
